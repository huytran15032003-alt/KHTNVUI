export type UserRole = 'student' | 'teacher';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export type SubjectArea = 'Sinh học' | 'Hóa học' | 'Vật lí';

export type GradeLevel = 7;

export type AvatarPresetId =
  | 'preset:leaf'
  | 'preset:atom'
  | 'preset:microscope'
  | 'preset:flask'
  | 'preset:planet'
  | 'preset:compass';

export interface User {
  id: string;
  username: string;
  fullName: string;
  email?: string;
  password?: string;
  role: UserRole;
  className: string;
  avatarInitials: string;
  /** Có thể là preset ID ("preset:leaf") hoặc chuỗi data URL ảnh tải lên */
  avatarUrl?: string;
  approvalStatus: ApprovalStatus;
  registeredAt: string;
}

export interface Lesson {
  id: string;
  title: string;
  subject: SubjectArea;
  grade: GradeLevel;
  durationMinutes: number;
  summary: string;
  keyFormula?: string;
  keyTakeaways: string[];
  experimentNote: string;
  illustrationKey: 'biology' | 'chemistry' | 'physics';
  authorName: string;
  updatedAt: string;
}

export type CognitiveLevel =
  | 'Nhận biết'
  | 'Thông hiểu'
  | 'Vận dụng'
  | 'Vận dụng cao';

export type NaturalScienceStrand =
  | 'Chất và sự biến đổi của chất'
  | 'Năng lượng và sự biến đổi'
  | 'Vật sống'
  | 'Trái Đất và bầu trời';

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty?: CognitiveLevel;
  strand?: NaturalScienceStrand;
}

export interface Quiz {
  id: string;
  title: string;
  subject: SubjectArea;
  grade: GradeLevel;
  durationMinutes: number;
  lessonId?: string;
  questions: QuizQuestion[];
  createdAt: string;
}

export interface QuizSubmission {
  id: string;
  quizId: string;
  studentId: string;
  studentName: string;
  selectedAnswers: Record<string, number>;
  correctCount: number;
  totalQuestions: number;
  score10: number;
  passed: boolean;
  submittedAt: string;
}

export type AnnouncementPriority = 'Thường' | 'Quan trọng';

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'Lịch học' | 'Thực hành' | 'Kiểm tra';
  priority: AnnouncementPriority;
  authorName: string;
  createdAt: string;
}

export interface StudentRecord {
  id: string;
  fullName: string;
  className: string;
  avatarInitials?: string;
  avatarUrl?: string;
  completedLessonIds: string[];
  averageScore10: number | null;
  /** Tổng điểm XP (từ bài tập + ôn tập Chương VII + Daily Quiz) */
  trainingPoints: number;
  /** Chuỗi ngày học liên tiếp */
  streak: number;
  /** Ngày gần nhất cộng Streak (YYYY-MM-DD) */
  lastStreakDate?: string;
  lastActive: string;
}

export interface DailyQuizQuestion {
  id: string;
  sourceTitle: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DailyQuizCompletion {
  dateKey: string;
  correctCount: number;
  totalQuestions: number;
  earnedXp: number;
  streakAfter: number;
  completedAt: string;
  selectedAnswers: Record<string, number>;
}

export type LeaderboardScope = 'all-grade-7' | 'my-class';
export type LeaderboardMetric = 'xp' | 'streak';

export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  fullName: string;
  username: string;
  className: string;
  avatarInitials: string;
  avatarUrl?: string;
  xp: number;
  streak: number;
  completedLessonsCount: number;
  averageScore10: number | null;
  isCurrentUser: boolean;
}

export interface Chapter7SummaryPoint {
  heading: string;
  detail: string;
}

export interface Chapter7ProcessStep {
  label: string;
  detail: string;
  tone: 'sky' | 'emerald' | 'amber';
}

export interface Chapter7ImageItem {
  id: string;
  title: string;
  caption: string;
  diagramKey: string;
  url?: string;
}

export interface Chapter7ExperimentModel {
  title: string;
  preparation: string[];
  steps: string[];
  phenomenon: string;
  conclusion: string;
}

export interface Chapter7ReviewQuestion {
  level: 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Chapter7Lesson {
  id: string;
  lessonNumber: number;
  title: string;
  shortTopic: string;
  category: string;
  durationMinutes: number;
  youtubeId: string;
  youtubeNote?: string;
  objectives: string[];
  summaryPoints: Chapter7SummaryPoint[];
  processDiagram?: {
    title: string;
    steps: Chapter7ProcessStep[];
  };
  images: Chapter7ImageItem[];
  experimentModel: Chapter7ExperimentModel;
  secondaryExperimentModel?: Chapter7ExperimentModel;
  reviewQuestions: Chapter7ReviewQuestion[];
}

export interface Chapter7ReviewAttempt {
  lessonId: string;
  bestCorrectCount: number;
  totalQuestions: number;
  bestScore10: number;
  earnedPoints: number;
  lastSubmittedAt: string;
}

/**
 * Giao diện lưu trữ trừu tượng giúp dễ dàng thay thế localStorage
 * bằng Firebase Firestore hoặc Supabase trong giai đoạn sau.
 */
export interface StorageAdapter {
  getItem<T>(key: string, fallback: T): T;
  setItem<T>(key: string, value: T): void;
  removeItem(key: string): void;
}
