import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { INITIAL_USERS } from '../data/mockData';
import type { User, UserRole } from '../types/lms';
import { getInitials, localStorageAdapter } from '../utils/lmsLogic';

const AUTH_SESSION_KEY = 'khtn_lms_auth_session_v1';
const AUTH_USERS_KEY = 'khtn_lms_registered_users_v1';

export interface LoginPayload {
  email: string;
  password: string;
  role?: UserRole;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
  className: string;
}

export interface AuthActionResult {
  ok: boolean;
  error?: string;
  user?: User;
}

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => AuthActionResult;
  register: (payload: RegisterPayload) => AuthActionResult;
  loginAsDemo: (role: UserRole) => User;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function sanitizeUser(user: User): User {
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(() =>
    localStorageAdapter.getItem<User[]>(AUTH_USERS_KEY, INITIAL_USERS),
  );

  const [user, setUser] = useState<User | null>(() =>
    localStorageAdapter.getItem<User | null>(AUTH_SESSION_KEY, null),
  );

  useEffect(() => {
    localStorageAdapter.setItem(AUTH_USERS_KEY, users);
  }, [users]);

  useEffect(() => {
    if (user) {
      localStorageAdapter.setItem(AUTH_SESSION_KEY, user);
    } else {
      localStorageAdapter.removeItem(AUTH_SESSION_KEY);
    }
  }, [user]);

  const login = useCallback(
    (payload: LoginPayload): AuthActionResult => {
      const normalizedEmail = payload.email.trim().toLowerCase();
      const matched = users.find(
        (candidate) => candidate.email.toLowerCase() === normalizedEmail,
      );

      if (!matched) {
        return {
          ok: false,
          error: 'Không tìm thấy tài khoản với email này. Bạn có thể đăng ký mới hoặc dùng tài khoản mẫu.',
        };
      }

      if (matched.password && matched.password !== payload.password) {
        return {
          ok: false,
          error: 'Mật khẩu chưa chính xác. Vui lòng kiểm tra lại.',
        };
      }

      if (payload.role && matched.role !== payload.role) {
        const expectedRoleLabel = matched.role === 'teacher' ? 'Giáo viên' : 'Học sinh';
        return {
          ok: false,
          error: `Email này thuộc vai trò ${expectedRoleLabel}. Hãy chuyển vai trò tương ứng rồi đăng nhập lại.`,
        };
      }

      const safeUser = sanitizeUser(matched);
      setUser(safeUser);
      return { ok: true, user: safeUser };
    },
    [users],
  );

  const register = useCallback(
    (payload: RegisterPayload): AuthActionResult => {
      const normalizedEmail = payload.email.trim().toLowerCase();
      const exists = users.some(
        (candidate) => candidate.email.toLowerCase() === normalizedEmail,
      );

      if (exists) {
        return {
          ok: false,
          error: 'Email này đã được đăng ký trước đó. Vui lòng đăng nhập.',
        };
      }

      const newUser: User = {
        id: `${payload.role}-${Date.now()}`,
        fullName: payload.fullName.trim(),
        email: normalizedEmail,
        password: payload.password,
        role: payload.role,
        className: payload.className.trim(),
        avatarInitials: getInitials(payload.fullName),
      };

      setUsers((prev) => [...prev, newUser]);
      const safeUser = sanitizeUser(newUser);
      setUser(safeUser);
      return { ok: true, user: safeUser };
    },
    [users],
  );

  const loginAsDemo = useCallback(
    (role: UserRole): User => {
      const fallbackUser =
        INITIAL_USERS.find((u) => u.role === role) ?? INITIAL_USERS[0];
      const safeUser = sanitizeUser(fallbackUser);
      setUser(safeUser);
      return safeUser;
    },
    [],
  );

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      loginAsDemo,
      logout,
    }),
    [user, login, register, loginAsDemo, logout],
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
