export type UserRole = 'student' | 'teacher';

export type SubjectArea = 'Sinh học' | 'Hóa học' | 'Vật lí';

export type GradeLevel = 6 | 7 | 8 | 9;

export interface User {
  id: string;
  fullName: string;
  email: string;
  password?: string;
  role: UserRole;
  className: string;
  avatarInitials: string;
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

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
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
  completedLessonIds: string[];
  averageScore10: number | null;
  trainingPoints?: number;
  lastActive: string;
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
