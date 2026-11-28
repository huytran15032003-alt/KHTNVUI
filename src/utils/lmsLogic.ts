import type {
  GradeLevel,
  Lesson,
  Quiz,
  StorageAdapter,
  SubjectArea,
  UserRole,
} from '../types/lms';

export interface LessonFilterOptions {
  subject: SubjectArea | 'Tất cả';
  grade: GradeLevel | 'Tất cả';
  search: string;
}

export interface QuizGradingResult {
  correctCount: number;
  totalQuestions: number;
  score10: number;
  percentage: number;
  passed: boolean;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

/**
 * Lọc danh sách bài giảng theo phân môn, khối lớp và từ khóa tìm kiếm.
 */
export function filterLessons(
  lessons: Lesson[],
  options: LessonFilterOptions,
): Lesson[] {
  const normalizedQuery = options.search.trim().toLowerCase();

  return lessons.filter((lesson) => {
    const matchesSubject =
      options.subject === 'Tất cả' || lesson.subject === options.subject;
    const matchesGrade =
      options.grade === 'Tất cả' || lesson.grade === options.grade;
    const matchesSearch =
      normalizedQuery.length === 0 ||
      lesson.title.toLowerCase().includes(normalizedQuery) ||
      lesson.summary.toLowerCase().includes(normalizedQuery) ||
      lesson.subject.toLowerCase().includes(normalizedQuery);

    return matchesSubject && matchesGrade && matchesSearch;
  });
}

/**
 * Chấm điểm bài kiểm tra trắc nghiệm KHTN theo thang điểm 10 (làm tròn 1 chữ số thập phân).
 */
export function calculateQuizResult(
  quiz: Quiz,
  selectedAnswers: Record<string, number>,
): QuizGradingResult {
  const totalQuestions = quiz.questions.length;
  if (totalQuestions === 0) {
    return {
      correctCount: 0,
      totalQuestions: 0,
      score10: 0,
      percentage: 0,
      passed: false,
    };
  }

  let correctCount = 0;
  for (const question of quiz.questions) {
    if (selectedAnswers[question.id] === question.correctIndex) {
      correctCount += 1;
    }
  }

  const ratio = correctCount / totalQuestions;
  const score10 = Math.round(ratio * 100) / 10;
  const percentage = Math.round(ratio * 100);
  const passed = score10 >= 5;

  return {
    correctCount,
    totalQuestions,
    score10,
    percentage,
    passed,
  };
}

/**
 * Tính tỉ lệ phần trăm hoàn thành bài giảng (0 - 100).
 */
export function calculateCompletionRate(
  completedIds: string[],
  validLessonIds: string[],
): number {
  if (validLessonIds.length === 0) {
    return 0;
  }
  const validSet = new Set(validLessonIds);
  const uniqueCompleted = new Set(
    completedIds.filter((id) => validSet.has(id)),
  );
  return Math.round((uniqueCompleted.size / validLessonIds.length) * 100);
}

/**
 * Phân loại học lực theo thang điểm 10 THCS (dùng kèm văn bản rõ ràng, không chỉ bằng màu sắc).
 */
export function classifyStudentPerformance(
  score10: number | null,
): { label: string; tone: 'good' | 'ok' | 'support' | 'neutral' } {
  if (score10 === null) {
    return { label: 'Chưa có điểm', tone: 'neutral' };
  }
  if (score10 >= 8) {
    return { label: 'Tốt', tone: 'good' };
  }
  if (score10 >= 5) {
    return { label: 'Đạt', tone: 'ok' };
  }
  return { label: 'Cần hỗ trợ', tone: 'support' };
}

/**
 * Tạo chữ viết tắt đại diện cho avatar từ họ tên tiếng Việt.
 */
export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'KH';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  const first = parts[0][0] ?? '';
  const last = parts[parts.length - 1][0] ?? '';
  return `${first}${last}`.toUpperCase();
}

export function validateAuthInput(
  input: {
    username: string;
    password: string;
    fullName?: string;
    className?: string;
    role?: UserRole;
  },
  mode: 'login' | 'register',
): ValidationResult {
  const errors: Record<string, string> = {};

  const username = input.username.trim();
  if (!username) {
    errors.username = 'Vui lòng nhập tên đăng nhập.';
  } else if (mode === 'register' && !/^[a-zA-Z0-9._-]{4,24}$/.test(username)) {
    errors.username =
      'Tên đăng nhập dài 4–24 ký tự, chỉ gồm chữ cái không dấu, số, dấu chấm hoặc gạch dưới.';
  }

  if (!input.password || input.password.trim().length < 6) {
    errors.password = 'Mật khẩu cần có ít nhất 6 ký tự.';
  }

  if (mode === 'register') {
    if (!input.fullName || input.fullName.trim().length < 2) {
      errors.fullName = 'Vui lòng nhập họ và tên đầy đủ.';
    }
    if (!input.className || !/^(lớp\s*)?7[a-z0-9]{1,3}$/i.test(input.className.trim())) {
      errors.className = 'Vui lòng chọn một lớp thuộc khối 7 (ví dụ: Lớp 7A).';
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

const RESERVED_ADMIN_USERNAMES = new Set([
  'admin',
  'administrator',
  'teacher',
  'giaovien',
  'quanly',
  'gv_khtn7',
]);

/**
 * Kiểm tra tên đăng nhập có trùng với tài khoản Quản lý/Giáo viên duy nhất hoặc từ khóa quản trị bị chặn không.
 */
export function isReservedAdminUsername(
  candidateUsername: string,
  configuredAdminUsername: string,
): boolean {
  const normalized = candidateUsername.trim().toLowerCase();
  const normalizedAdmin = configuredAdminUsername.trim().toLowerCase();
  if (!normalized) return false;
  if (normalized === normalizedAdmin) return true;
  if (RESERVED_ADMIN_USERNAMES.has(normalized)) return true;
  if (normalized.includes('giaovien')) return true;
  return false;
}

/**
 * Kiểm tra hợp lệ khi Quản lý (Giáo viên) tự đổi mật khẩu trên Trang Quản lý.
 */
export function validateAdminPasswordChange(input: {
  currentPassword: string;
  expectedCurrentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.currentPassword) {
    errors.currentPassword = 'Vui lòng nhập mật khẩu hiện tại.';
  } else if (input.currentPassword !== input.expectedCurrentPassword) {
    errors.currentPassword = 'Mật khẩu hiện tại chưa chính xác.';
  }

  if (!input.newPassword || input.newPassword.trim().length < 6) {
    errors.newPassword = 'Mật khẩu mới cần có ít nhất 6 ký tự.';
  } else if (input.newPassword === input.expectedCurrentPassword) {
    errors.newPassword = 'Mật khẩu mới phải khác mật khẩu hiện tại.';
  }

  if (!input.confirmPassword) {
    errors.confirmPassword = 'Vui lòng nhập lại mật khẩu mới để xác nhận.';
  } else if (input.confirmPassword !== input.newPassword) {
    errors.confirmPassword = 'Xác nhận mật khẩu mới chưa khớp.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateLessonInput(input: {
  title: string;
  summary: string;
  durationMinutes: number;
  takeawaysText: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.title.trim() || input.title.trim().length < 5) {
    errors.title = 'Tiêu đề bài giảng cần có ít nhất 5 ký tự.';
  }
  if (!input.summary.trim() || input.summary.trim().length < 10) {
    errors.summary = 'Vui lòng viết tóm tắt ngắn gọn (ít nhất 10 ký tự).';
  }
  if (!Number.isFinite(input.durationMinutes) || input.durationMinutes < 5 || input.durationMinutes > 90) {
    errors.durationMinutes = 'Thời lượng học nên từ 5 đến 90 phút.';
  }
  const takeaways = input.takeawaysText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  if (takeaways.length === 0) {
    errors.takeawaysText = 'Nhập ít nhất 1 ý chính cần ghi nhớ.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateAnnouncementInput(input: {
  title: string;
  content: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.title.trim() || input.title.trim().length < 4) {
    errors.title = 'Tiêu đề thông báo cần có ít nhất 4 ký tự.';
  }
  if (!input.content.trim() || input.content.trim().length < 8) {
    errors.content = 'Nội dung thông báo cần có ít nhất 8 ký tự.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Trích xuất mã YouTube ID (11 ký tự) từ URL đầy đủ hoặc mã ID trực tiếp.
 */
export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  const patterns = [
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /[?&]v=([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) {
      return match[1];
    }
  }

  return null;
}

export interface Chapter7ReviewGrading {
  correctCount: number;
  totalQuestions: number;
  score10: number;
  totalEarnedPoints: number;
  deltaPoints: number;
  passed: boolean;
}

/**
 * Chấm điểm mini-quiz ôn tập nhanh Chương VII và tính điểm rèn luyện cộng thêm.
 * Mỗi câu đúng tương ứng pointsPerCorrect điểm rèn luyện; khi làm lại chỉ cộng thêm phần cải thiện.
 */
export function gradeChapter7Review(
  questions: Array<{ correctAnswer: number }>,
  selectedAnswers: Record<number, number>,
  previousBestCorrect = 0,
  pointsPerCorrect = 10,
): Chapter7ReviewGrading {
  const totalQuestions = questions.length;
  if (totalQuestions === 0) {
    return {
      correctCount: 0,
      totalQuestions: 0,
      score10: 0,
      totalEarnedPoints: 0,
      deltaPoints: 0,
      passed: false,
    };
  }

  let correctCount = 0;
  questions.forEach((q, idx) => {
    if (selectedAnswers[idx] === q.correctAnswer) {
      correctCount += 1;
    }
  });

  const score10 = Math.round((correctCount / totalQuestions) * 100) / 10;
  const totalEarnedPoints = correctCount * pointsPerCorrect;
  const improvedCorrect = Math.max(0, correctCount - previousBestCorrect);
  const deltaPoints = improvedCorrect * pointsPerCorrect;

  return {
    correctCount,
    totalQuestions,
    score10,
    totalEarnedPoints,
    deltaPoints,
    passed: score10 >= 5,
  };
}

/**
 * Lọc danh sách bài học Chương VII theo chủ đề và từ khóa tìm kiếm.
 */
export function filterChapter7Lessons<
  T extends { title: string; shortTopic: string; category: string },
>(lessons: T[], options: { category: string; search: string }): T[] {
  const query = options.search.trim().toLowerCase();
  return lessons.filter((lesson) => {
    const matchesCategory =
      options.category === 'Tất cả' || lesson.category === options.category;
    const matchesQuery =
      query.length === 0 ||
      lesson.title.toLowerCase().includes(query) ||
      lesson.shortTopic.toLowerCase().includes(query) ||
      lesson.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
}

export function validateChapter7QuestionInput(input: {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.question.trim() || input.question.trim().length < 8) {
    errors.question = 'Nội dung câu hỏi cần có ít nhất 8 ký tự.';
  }
  const filledOptions = input.options.map((o) => o.trim());
  if (filledOptions.length < 4 || filledOptions.some((o) => o.length === 0)) {
    errors.options = 'Vui lòng nhập đầy đủ cả 4 phương án A, B, C, D.';
  }
  if (input.correctAnswer < 0 || input.correctAnswer > 3) {
    errors.correctAnswer = 'Vui lòng chọn đáp án đúng hợp lệ.';
  }
  if (!input.explanation.trim() || input.explanation.trim().length < 6) {
    errors.explanation = 'Vui lòng nhập giải thích ngắn gọn (ít nhất 6 ký tự).';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Adapter mặc định dùng localStorage (an toàn cho SSR/Node test).
 */
export const localStorageAdapter: StorageAdapter = {
  getItem<T>(key: string, fallback: T): T {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  },
  setItem<T>(key: string, value: T): void {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Bỏ qua lỗi khi vượt dung lượng bộ nhớ trình duyệt
    }
  },
  removeItem(key: string): void {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Bỏ qua lỗi xóa bộ nhớ
    }
  },
};
