import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  ADMIN_PASSWORD_STORAGE_KEY,
  SYSTEM_TEACHER_CONFIG,
} from '../config/teacherConfig';
import {
  INITIAL_STUDENT_USERS,
  SYSTEM_TEACHER_USER,
} from '../data/mockData';
import type { ApprovalStatus, User } from '../types/lms';
import {
  getLocalDateKey,
  isGrade7Class,
  normalizeGrade7Class,
} from '../utils/gamificationLogic';
import {
  getInitials,
  isReservedAdminUsername,
  localStorageAdapter,
  validateAdminPasswordChange,
} from '../utils/lmsLogic';

const AUTH_SESSION_KEY = 'khtn_lms_auth_session_v2';
const AUTH_REMEMBER_KEY = 'khtn_lms_remembered_login_v2';
const AUTH_STUDENTS_KEY = 'khtn_lms_grade7_students_v2';

export interface LoginPayload {
  username: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  fullName: string;
  username: string;
  password: string;
  className: string;
  avatarUrl?: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface AuthActionResult {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  notice?: string;
  user?: User;
}

export interface RememberedCredentials {
  username: string;
  rememberMe: boolean;
}

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  /** Tất cả tài khoản học sinh khối 7 (Chờ duyệt, Đã duyệt, Từ chối) */
  studentAccounts: User[];
  /** Bao gồm 1 tài khoản giáo viên duy nhất + toàn bộ học sinh khối 7 */
  allAccounts: User[];
  rememberedLogin: RememberedCredentials;
  isCustomTeacherPassword: boolean;
  login: (payload: LoginPayload) => AuthActionResult;
  register: (payload: RegisterPayload) => AuthActionResult;
  changeTeacherPassword: (payload: ChangePasswordPayload) => AuthActionResult;
  resetTeacherPasswordToDefault: () => void;
  approveStudentAccount: (studentId: string) => void;
  rejectStudentAccount: (studentId: string) => void;
  deleteStudentAccount: (studentId: string) => void;
  resetStudentAccounts: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function sanitizeUser(user: User): User {
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

function readStoredSession(): User | null {
  if (typeof window === 'undefined') return null;
  try {
    const persistent = window.localStorage.getItem(AUTH_SESSION_KEY);
    if (persistent) {
      return JSON.parse(persistent) as User;
    }
    const ephemeral = window.sessionStorage.getItem(AUTH_SESSION_KEY);
    if (ephemeral) {
      return JSON.parse(ephemeral) as User;
    }
  } catch {
    return null;
  }
  return null;
}

function hydrateStudents(): User[] {
  const stored = localStorageAdapter.getItem<User[]>(
    AUTH_STUDENTS_KEY,
    INITIAL_STUDENT_USERS,
  );
  if (!Array.isArray(stored) || stored.length === 0) {
    return INITIAL_STUDENT_USERS;
  }
  // Đảm bảo không bao giờ lưu nhầm tài khoản giáo viên thứ hai và chỉ giữ học sinh khối 7
  return stored.filter(
    (acc) => acc.role === 'student' && isGrade7Class(acc.className),
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [studentAccounts, setStudentAccounts] = useState<User[]>(hydrateStudents);
  const [user, setUser] = useState<User | null>(readStoredSession);
  const [customTeacherPassword, setCustomTeacherPassword] = useState<string>(() =>
    localStorageAdapter.getItem<string>(ADMIN_PASSWORD_STORAGE_KEY, ''),
  );
  const [rememberedLogin, setRememberedLogin] = useState<RememberedCredentials>(() =>
    localStorageAdapter.getItem<RememberedCredentials>(AUTH_REMEMBER_KEY, {
      username: '',
      rememberMe: false,
    }),
  );

  const activeTeacherPassword =
    customTeacherPassword || SYSTEM_TEACHER_CONFIG.password;

  useEffect(() => {
    localStorageAdapter.setItem(AUTH_STUDENTS_KEY, studentAccounts);
  }, [studentAccounts]);

  // Nếu học sinh đang đăng nhập bị giáo viên từ chối hoặc xóa, tự động đăng xuất
  useEffect(() => {
    if (!user || user.role === 'teacher') return;
    const latest = studentAccounts.find((s) => s.id === user.id);
    if (!latest || latest.approvalStatus !== 'approved') {
      setUser(null);
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(AUTH_SESSION_KEY);
        window.sessionStorage.removeItem(AUTH_SESSION_KEY);
      }
    }
  }, [studentAccounts, user]);

  const persistSession = useCallback((safeUser: User | null, rememberMe: boolean) => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.removeItem(AUTH_SESSION_KEY);
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
      if (safeUser) {
        if (rememberMe) {
          window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(safeUser));
        } else {
          window.sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(safeUser));
        }
      }
    } catch {
      // Bỏ qua lỗi bộ nhớ trình duyệt
    }
  }, []);

  const login = useCallback(
    (payload: LoginPayload): AuthActionResult => {
      const normalizedIdentifier = payload.username.trim().toLowerCase();
      const rawPassword = payload.password;
      const shouldRemember = Boolean(payload.rememberMe);

      if (!normalizedIdentifier || !rawPassword) {
        return {
          ok: false,
          error: 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.',
        };
      }

      // 1. Kiểm tra tài khoản Quản lý (Giáo viên) duy nhất — bỏ qua chọn lớp khối 7 và trạng thái duyệt
      const isTeacherIdentifier =
        normalizedIdentifier === SYSTEM_TEACHER_USER.username.toLowerCase() ||
        (SYSTEM_TEACHER_USER.email &&
          normalizedIdentifier === SYSTEM_TEACHER_USER.email.toLowerCase());

      if (isTeacherIdentifier) {
        if (activeTeacherPassword !== rawPassword) {
          return {
            ok: false,
            error: 'Mật khẩu tài khoản Quản lý chưa chính xác.',
          };
        }

        const safeTeacher = sanitizeUser(SYSTEM_TEACHER_USER);
        setUser(safeTeacher);
        persistSession(safeTeacher, shouldRemember);

        const nextRemember: RememberedCredentials = shouldRemember
          ? { username: SYSTEM_TEACHER_USER.username, rememberMe: true }
          : { username: '', rememberMe: false };
        setRememberedLogin(nextRemember);
        localStorageAdapter.setItem(AUTH_REMEMBER_KEY, nextRemember);

        return { ok: true, user: safeTeacher };
      }

      // 2. Kiểm tra danh sách tài khoản học sinh khối 7 đã đăng ký
      const matchedStudent = studentAccounts.find(
        (candidate) =>
          candidate.username.toLowerCase() === normalizedIdentifier ||
          (candidate.email && candidate.email.toLowerCase() === normalizedIdentifier),
      );

      if (!matchedStudent) {
        return {
          ok: false,
          error:
            'Không tìm thấy tài khoản trong hệ thống. Em hãy kiểm tra lại tên đăng nhập hoặc đăng ký tài khoản học sinh khối 7 mới.',
        };
      }

      if (matchedStudent.password !== rawPassword) {
        return {
          ok: false,
          error: 'Mật khẩu chưa chính xác. Vui lòng thử lại.',
        };
      }

      if (matchedStudent.approvalStatus === 'pending') {
        return {
          ok: false,
          error:
            'Tài khoản của em đang ở trạng thái Chờ duyệt. Hãy đợi giáo viên phê duyệt trước khi đăng nhập vào lớp nhé.',
        };
      }

      if (matchedStudent.approvalStatus === 'rejected') {
        return {
          ok: false,
          error:
            'Tài khoản của em đã bị từ chối phê duyệt. Vui lòng liên hệ giáo viên bộ môn KHTN 7 để được hỗ trợ.',
        };
      }

      const safeStudent = sanitizeUser(matchedStudent);
      setUser(safeStudent);
      persistSession(safeStudent, shouldRemember);

      const nextRemember: RememberedCredentials = shouldRemember
        ? { username: matchedStudent.username, rememberMe: true }
        : { username: '', rememberMe: false };
      setRememberedLogin(nextRemember);
      localStorageAdapter.setItem(AUTH_REMEMBER_KEY, nextRemember);

      return { ok: true, user: safeStudent };
    },
    [studentAccounts, activeTeacherPassword, persistSession],
  );

  const register = useCallback(
    (payload: RegisterPayload): AuthActionResult => {
      const normalizedUsername = payload.username.trim().toLowerCase();

      // Chặn đăng ký trùng tên đăng nhập với tài khoản Quản lý (Giáo viên) duy nhất
      if (isReservedAdminUsername(normalizedUsername, SYSTEM_TEACHER_USER.username)) {
        return {
          ok: false,
          error:
            'Tên đăng nhập này thuộc quyền quản trị hệ thống. Chức năng đăng ký chỉ dành cho học sinh khối 7.',
        };
      }

      if (!isGrade7Class(payload.className)) {
        return {
          ok: false,
          error: 'Chỉ hỗ trợ đăng ký cho học sinh các lớp thuộc khối 7.',
        };
      }

      const exists = studentAccounts.some(
        (candidate) => candidate.username.toLowerCase() === normalizedUsername,
      );

      if (exists) {
        return {
          ok: false,
          error: 'Tên đăng nhập này đã được sử dụng. Em hãy chọn tên đăng nhập khác nhé.',
        };
      }

      const newStudent: User = {
        id: `student-${Date.now()}`,
        username: normalizedUsername,
        fullName: payload.fullName.trim(),
        password: payload.password,
        role: 'student',
        className: normalizeGrade7Class(payload.className),
        avatarInitials: getInitials(payload.fullName),
        avatarUrl: payload.avatarUrl || 'preset:leaf',
        approvalStatus: 'pending',
        registeredAt: getLocalDateKey(),
      };

      setStudentAccounts((prev) => [newStudent, ...prev]);

      return {
        ok: true,
        notice:
          'Đăng ký thành công! Tài khoản của em đã được lưu ở trạng thái Chờ duyệt. Sau khi giáo viên phê duyệt, em có thể đăng nhập vào lớp.',
      };
    },
    [studentAccounts],
  );

  const updateStudentApproval = useCallback(
    (studentId: string, status: ApprovalStatus) => {
      setStudentAccounts((prev) =>
        prev.map((acc) =>
          acc.id === studentId ? { ...acc, approvalStatus: status } : acc,
        ),
      );
    },
    [],
  );

  const approveStudentAccount = useCallback(
    (studentId: string) => updateStudentApproval(studentId, 'approved'),
    [updateStudentApproval],
  );

  const rejectStudentAccount = useCallback(
    (studentId: string) => updateStudentApproval(studentId, 'rejected'),
    [updateStudentApproval],
  );

  const deleteStudentAccount = useCallback((studentId: string) => {
    setStudentAccounts((prev) => prev.filter((acc) => acc.id !== studentId));
  }, []);

  const resetStudentAccounts = useCallback(() => {
    setStudentAccounts(INITIAL_STUDENT_USERS);
    localStorageAdapter.setItem(AUTH_STUDENTS_KEY, INITIAL_STUDENT_USERS);
  }, []);

  const changeTeacherPassword = useCallback(
    (payload: ChangePasswordPayload): AuthActionResult => {
      if (!user || user.role !== 'teacher') {
        return {
          ok: false,
          error: 'Chỉ tài khoản Quản lý (Giáo viên) mới có quyền đổi mật khẩu này.',
        };
      }

      const validation = validateAdminPasswordChange({
        currentPassword: payload.currentPassword,
        expectedCurrentPassword: activeTeacherPassword,
        newPassword: payload.newPassword,
        confirmPassword: payload.confirmPassword,
      });

      if (!validation.valid) {
        return {
          ok: false,
          fieldErrors: validation.errors,
        };
      }

      setCustomTeacherPassword(payload.newPassword);
      localStorageAdapter.setItem(ADMIN_PASSWORD_STORAGE_KEY, payload.newPassword);

      return {
        ok: true,
        notice:
          'Đổi mật khẩu thành công! Mật khẩu mới đã được lưu vào trình duyệt cho các lần đăng nhập tiếp theo.',
      };
    },
    [user, activeTeacherPassword],
  );

  const resetTeacherPasswordToDefault = useCallback(() => {
    setCustomTeacherPassword('');
    localStorageAdapter.removeItem(ADMIN_PASSWORD_STORAGE_KEY);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(AUTH_SESSION_KEY);
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    }
  }, []);

  const allAccounts = useMemo(
    () => [sanitizeUser(SYSTEM_TEACHER_USER), ...studentAccounts.map(sanitizeUser)],
    [studentAccounts],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      studentAccounts,
      allAccounts,
      rememberedLogin,
      isCustomTeacherPassword: Boolean(customTeacherPassword),
      login,
      register,
      changeTeacherPassword,
      resetTeacherPasswordToDefault,
      approveStudentAccount,
      rejectStudentAccount,
      deleteStudentAccount,
      resetStudentAccounts,
      logout,
    }),
    [
      user,
      studentAccounts,
      allAccounts,
      rememberedLogin,
      customTeacherPassword,
      login,
      register,
      changeTeacherPassword,
      resetTeacherPasswordToDefault,
      approveStudentAccount,
      rejectStudentAccount,
      deleteStudentAccount,
      resetStudentAccounts,
      logout,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth phải được sử dụng bên trong AuthProvider.');
  }
  return ctx;
}
