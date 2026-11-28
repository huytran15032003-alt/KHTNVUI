import { GRADE_7_CLASSES } from '../config/teacherConfig';
import type {
  Chapter7Lesson,
  DailyQuizQuestion,
  LeaderboardEntry,
  LeaderboardMetric,
  LeaderboardScope,
  Quiz,
  StudentRecord,
  User,
} from '../types/lms';

export const DAILY_QUIZ_COUNT = 5;
export const DAILY_QUIZ_XP_PER_CORRECT = 10;
export const DAILY_QUIZ_MAX_XP = DAILY_QUIZ_COUNT * DAILY_QUIZ_XP_PER_CORRECT;

/**
 * Trả về khóa ngày địa phương dạng YYYY-MM-DD để làm mốc cho Daily Quiz và Streak.
 */
export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Tính số ngày chênh lệch (dateKeyB - dateKeyA) theo lịch dương.
 */
export function diffCalendarDays(dateKeyA: string, dateKeyB: string): number {
  const [yA, mA, dA] = dateKeyA.split('-').map(Number);
  const [yB, mB, dB] = dateKeyB.split('-').map(Number);
  if (!yA || !mA || !dA || !yB || !mB || !dB) return 999;
  const utcA = Date.UTC(yA, mA - 1, dA);
  const utcB = Date.UTC(yB, mB - 1, dB);
  return Math.round((utcB - utcA) / 86_400_000);
}

/**
 * Tính thời gian đếm ngược đến ngày mai (00:00 địa phương).
 */
export function getTimeUntilTomorrow(now: Date = new Date()): {
  hours: number;
  minutes: number;
  label: string;
} {
  const tomorrow = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    0,
    0,
  );
  const remainingMs = Math.max(0, tomorrow.getTime() - now.getTime());
  const totalMinutes = Math.ceil(remainingMs / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return {
    hours,
    minutes,
    label: `${hours} giờ ${String(minutes).padStart(2, '0')} phút`,
  };
}

/**
 * Kiểm tra tên lớp có thuộc khối 7 hợp lệ hay không.
 */
export function isGrade7Class(className: string): boolean {
  const normalized = className.trim().toLowerCase();
  if (!normalized) return false;
  if (GRADE_7_CLASSES.some((c) => c.toLowerCase() === normalized)) {
    return true;
  }
  return /^(lớp\s*)?7[a-z0-9]{1,3}$/i.test(normalized);
}

/**
 * Chuẩn hóa tên lớp khối 7 về dạng "Lớp 7A".
 */
export function normalizeGrade7Class(className: string): string {
  const cleaned = className.trim().replace(/^lớp\s*/i, '');
  if (!cleaned) return 'Lớp 7A';
  return `Lớp ${cleaned.toUpperCase()}`;
}

/**
 * Tổng hợp toàn bộ ngân hàng câu hỏi KHTN khối 7 từ 12 bài Chương VII và các đề kiểm tra khối 7.
 */
export function buildGrade7QuestionBank(
  chapter7Lessons: Chapter7Lesson[],
  quizzes: Quiz[],
): DailyQuizQuestion[] {
  const bank: DailyQuizQuestion[] = [];

  for (const lesson of chapter7Lessons) {
    lesson.reviewQuestions.forEach((q, idx) => {
      bank.push({
        id: `${lesson.id}-q-${idx}`,
        sourceTitle: lesson.title,
        topic: lesson.category,
        question: q.question,
        options: q.options,
        correctIndex: q.correctAnswer,
        explanation: q.explanation,
      });
    });
  }

  for (const quiz of quizzes) {
    if (quiz.grade !== 7) continue;
    quiz.questions.forEach((q) => {
      bank.push({
        id: `quiz-${quiz.id}-${q.id}`,
        sourceTitle: quiz.title,
        topic: quiz.subject,
        question: q.prompt,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      });
    });
  }

  return bank;
}

/**
 * Hàm băm chuỗi FNV-1a 32-bit tạo seed cố định theo ngày.
 */
function hashStringToSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Bộ sinh số giả ngẫu nhiên Mulberry32 đảm bảo cùng 1 ngày ra đúng 1 bộ 5 câu.
 */
function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Rút ngẫu nhiên `count` câu hỏi từ ngân hàng câu hỏi KHTN 7 dựa theo mốc ngày `dateKey`.
 */
export function selectDailyQuizQuestions(
  bank: DailyQuizQuestion[],
  dateKey: string,
  count: number = DAILY_QUIZ_COUNT,
): DailyQuizQuestion[] {
  if (bank.length <= count) {
    return [...bank];
  }

  const rng = createSeededRng(hashStringToSeed(`khtn7-daily-${dateKey}`));
  const pool = [...bank];

  // Fisher-Yates shuffle theo seed ngày
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, count);
}

/**
 * Tính điểm XP và số câu đúng cho phiên Daily Quiz.
 */
export function gradeDailyQuizSession(
  questions: DailyQuizQuestion[],
  selectedAnswers: Record<string, number>,
): {
  correctCount: number;
  totalQuestions: number;
  earnedXp: number;
} {
  let correctCount = 0;
  for (const q of questions) {
    if (selectedAnswers[q.id] === q.correctIndex) {
      correctCount += 1;
    }
  }
  return {
    correctCount,
    totalQuestions: questions.length,
    earnedXp: correctCount * DAILY_QUIZ_XP_PER_CORRECT,
  };
}

/**
 * Cập nhật chuỗi ngày học liên tiếp (Streak) dựa trên ngày hoạt động gần nhất.
 * - Cùng ngày hôm nay: giữ nguyên (không cộng trùng trong 1 ngày).
 * - Ngày hôm qua: tăng +1 ngày Streak.
 * - Cách > 1 ngày hoặc lần đầu: đặt lại thành 1 ngày Streak.
 */
export function computeNextStreak(
  currentStreak: number,
  lastStreakDate: string | undefined,
  todayKey: string,
): { streak: number; lastStreakDate: string; incremented: boolean } {
  if (lastStreakDate === todayKey) {
    return {
      streak: Math.max(1, currentStreak),
      lastStreakDate: todayKey,
      incremented: false,
    };
  }

  if (lastStreakDate && diffCalendarDays(lastStreakDate, todayKey) === 1) {
    return {
      streak: Math.max(0, currentStreak) + 1,
      lastStreakDate: todayKey,
      incremented: true,
    };
  }

  return {
    streak: 1,
    lastStreakDate: todayKey,
    incremented: true,
  };
}

/**
 * Xây dựng Bảng xếp hạng khối 7 chỉ gồm tài khoản học sinh khối 7 đã được giáo viên duyệt.
 */
export function buildGrade7Leaderboard(options: {
  accounts: User[];
  roster: StudentRecord[];
  xpByStudent: Record<string, number>;
  streakByStudent: Record<string, number>;
  completedByStudent: Record<string, string[]>;
  scope: LeaderboardScope;
  metric: LeaderboardMetric;
  filterClassName?: string;
  currentUserId?: string;
}): LeaderboardEntry[] {
  const {
    accounts,
    roster,
    xpByStudent,
    streakByStudent,
    completedByStudent,
    scope,
    metric,
    filterClassName,
    currentUserId,
  } = options;

  const rosterMap = new Map(roster.map((r) => [r.id, r]));

  const approvedGrade7Students = accounts.filter(
    (acc) =>
      acc.role === 'student' &&
      acc.approvalStatus === 'approved' &&
      isGrade7Class(acc.className),
  );

  const normalizedFilterClass = filterClassName?.trim().toLowerCase();
  const scoped = approvedGrade7Students.filter((acc) => {
    if (scope === 'my-class' && normalizedFilterClass) {
      return acc.className.trim().toLowerCase() === normalizedFilterClass;
    }
    return true;
  });

  const mapped = scoped.map((acc) => {
    const rec = rosterMap.get(acc.id);
    const xp = xpByStudent[acc.id] ?? rec?.trainingPoints ?? 0;
    const streak = streakByStudent[acc.id] ?? rec?.streak ?? 0;
    const completed = completedByStudent[acc.id] ?? rec?.completedLessonIds ?? [];

    return {
      rank: 0,
      studentId: acc.id,
      fullName: acc.fullName,
      username: acc.username,
      className: acc.className,
      avatarInitials: acc.avatarInitials,
      avatarUrl: acc.avatarUrl ?? rec?.avatarUrl,
      xp,
      streak,
      completedLessonsCount: completed.length,
      averageScore10: rec?.averageScore10 ?? null,
      isCurrentUser: acc.id === currentUserId,
    };
  });

  mapped.sort((a, b) => {
    if (metric === 'xp') {
      if (b.xp !== a.xp) return b.xp - a.xp;
      if (b.streak !== a.streak) return b.streak - a.streak;
    } else {
      if (b.streak !== a.streak) return b.streak - a.streak;
      if (b.xp !== a.xp) return b.xp - a.xp;
    }
    return a.fullName.localeCompare(b.fullName, 'vi');
  });

  return mapped.map((entry, idx) => ({
    ...entry,
    rank: idx + 1,
  }));
}
