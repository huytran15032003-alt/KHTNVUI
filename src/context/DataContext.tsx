import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { CHAPTER7_LESSONS } from '../data/chapter7Data.js';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_CLASS_ROSTER,
  INITIAL_COMPLETED_LESSONS,
  INITIAL_LESSONS,
  INITIAL_QUIZZES,
  INITIAL_SUBMISSIONS,
} from '../data/mockData';
import type {
  Announcement,
  AnnouncementPriority,
  Chapter7Lesson,
  Chapter7ReviewAttempt,
  Chapter7ReviewQuestion,
  GradeLevel,
  Lesson,
  Quiz,
  QuizQuestion,
  QuizSubmission,
  StudentRecord,
  SubjectArea,
} from '../types/lms';
import {
  calculateQuizResult,
  localStorageAdapter,
  type Chapter7ReviewGrading,
} from '../utils/lmsLogic';

const DATA_STORAGE_KEY = 'khtn_lms_workspace_data_v2';

interface PersistedLmsState {
  lessons: Lesson[];
  chapter7Lessons: Chapter7Lesson[];
  quizzes: Quiz[];
  announcements: Announcement[];
  completedLessonsByStudent: Record<string, string[]>;
  trainingPointsByStudent: Record<string, number>;
  chapter7AttemptsByStudent: Record<string, Record<string, Chapter7ReviewAttempt>>;
  submissions: QuizSubmission[];
  classRoster: StudentRecord[];
}

export interface CreateLessonInput {
  title: string;
  subject: SubjectArea;
  grade: GradeLevel;
  durationMinutes: number;
  summary: string;
  keyFormula?: string;
  keyTakeaways: string[];
  experimentNote: string;
  authorName: string;
}

export interface CreateAnnouncementInput {
  title: string;
  content: string;
  category: 'Lịch học' | 'Thực hành' | 'Kiểm tra';
  priority: AnnouncementPriority;
  authorName: string;
}

export interface CreateQuizInput {
  title: string;
  subject: SubjectArea;
  grade: GradeLevel;
  durationMinutes: number;
  questions: Omit<QuizQuestion, 'id'>[];
}

interface DataContextValue {
  lessons: Lesson[];
  chapter7Lessons: Chapter7Lesson[];
  quizzes: Quiz[];
  announcements: Announcement[];
  submissions: QuizSubmission[];
  classRoster: StudentRecord[];
  getCompletedLessonIds: (studentId: string) => string[];
  getTrainingPoints: (studentId: string) => number;
  getChapter7Attempt: (studentId: string, lessonId: string) => Chapter7ReviewAttempt | null;
  toggleLessonCompleted: (
    studentId: string,
    lessonId: string,
    studentName?: string,
    className?: string,
  ) => void;
  recordChapter7Review: (
    studentId: string,
    lessonId: string,
    grading: Chapter7ReviewGrading,
    studentName?: string,
    className?: string,
  ) => void;
  updateChapter7Youtube: (lessonId: string, youtubeId: string) => void;
  addChapter7Question: (lessonId: string, question: Chapter7ReviewQuestion) => void;
  deleteChapter7Question: (lessonId: string, questionIndex: number) => void;
  addLesson: (input: CreateLessonInput) => Lesson;
  deleteLesson: (lessonId: string) => void;
  addQuiz: (input: CreateQuizInput) => Quiz;
  deleteQuiz: (quizId: string) => void;
  submitQuiz: (
    quizId: string,
    studentId: string,
    studentName: string,
    selectedAnswers: Record<string, number>,
    className?: string,
  ) => QuizSubmission | null;
  addAnnouncement: (input: CreateAnnouncementInput) => Announcement;
  deleteAnnouncement: (announcementId: string) => void;
  resetDemoData: () => void;
}

const DEFAULT_STATE: PersistedLmsState = {
  lessons: INITIAL_LESSONS,
  chapter7Lessons: CHAPTER7_LESSONS as Chapter7Lesson[],
  quizzes: INITIAL_QUIZZES,
  announcements: INITIAL_ANNOUNCEMENTS,
  completedLessonsByStudent: {
    'student-1': INITIAL_COMPLETED_LESSONS,
  },
  trainingPointsByStudent: {
    'student-1': 50,
    'student-2': 140,
    'student-3': 80,
    'student-4': 30,
  },
  chapter7AttemptsByStudent: {
    'student-1': {
      'ch7-bai-21': {
        lessonId: 'ch7-bai-21',
        bestCorrectCount: 5,
        totalQuestions: 5,
        bestScore10: 10,
        earnedPoints: 50,
        lastSubmittedAt: '2026-11-26',
      },
    },
  },
  submissions: INITIAL_SUBMISSIONS,
  classRoster: INITIAL_CLASS_ROSTER,
};

const DataContext = createContext<DataContextValue | null>(null);

function subjectToIllustration(subject: SubjectArea): 'biology' | 'chemistry' | 'physics' {
  if (subject === 'Sinh học') return 'biology';
  if (subject === 'Hóa học') return 'chemistry';
  return 'physics';
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function hydrateState(): PersistedLmsState {
  const loaded = localStorageAdapter.getItem<Partial<PersistedLmsState>>(
    DATA_STORAGE_KEY,
    DEFAULT_STATE,
  );
  return {
    ...DEFAULT_STATE,
    ...loaded,
    chapter7Lessons:
      Array.isArray(loaded.chapter7Lessons) && loaded.chapter7Lessons.length > 0
        ? loaded.chapter7Lessons
        : DEFAULT_STATE.chapter7Lessons,
    trainingPointsByStudent:
      loaded.trainingPointsByStudent ?? DEFAULT_STATE.trainingPointsByStudent,
    chapter7AttemptsByStudent:
      loaded.chapter7AttemptsByStudent ?? DEFAULT_STATE.chapter7AttemptsByStudent,
  };
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedLmsState>(hydrateState);

  useEffect(() => {
    localStorageAdapter.setItem(DATA_STORAGE_KEY, state);
  }, [state]);

  const getCompletedLessonIds = useCallback(
    (studentId: string): string[] => {
      return state.completedLessonsByStudent[studentId] ?? [];
    },
    [state.completedLessonsByStudent],
  );

  const getTrainingPoints = useCallback(
    (studentId: string): number => {
      return state.trainingPointsByStudent[studentId] ?? 0;
    },
    [state.trainingPointsByStudent],
  );

  const getChapter7Attempt = useCallback(
    (studentId: string, lessonId: string): Chapter7ReviewAttempt | null => {
      return state.chapter7AttemptsByStudent[studentId]?.[lessonId] ?? null;
    },
    [state.chapter7AttemptsByStudent],
  );

  const toggleLessonCompleted = useCallback(
    (studentId: string, lessonId: string, studentName?: string, className?: string) => {
      setState((prev) => {
        const current = prev.completedLessonsByStudent[studentId] ?? [];
        const exists = current.includes(lessonId);
        const updatedIds = exists
          ? current.filter((id) => id !== lessonId)
          : [...current, lessonId];

        const rosterExists = prev.classRoster.some((r) => r.id === studentId);
        const updatedRoster = rosterExists
          ? prev.classRoster.map((record) =>
              record.id === studentId
                ? {
                    ...record,
                    completedLessonIds: updatedIds,
                    lastActive: 'Vừa xong',
                  }
                : record,
            )
          : studentName
            ? [
                {
                  id: studentId,
                  fullName: studentName,
                  className: className ?? 'Lớp 7A',
                  completedLessonIds: updatedIds,
                  averageScore10: null,
                  trainingPoints: prev.trainingPointsByStudent[studentId] ?? 0,
                  lastActive: 'Vừa xong',
                },
                ...prev.classRoster,
              ]
            : prev.classRoster;

        return {
          ...prev,
          completedLessonsByStudent: {
            ...prev.completedLessonsByStudent,
            [studentId]: updatedIds,
          },
          classRoster: updatedRoster,
        };
      });
    },
    [],
  );

  const recordChapter7Review = useCallback(
    (
      studentId: string,
      lessonId: string,
      grading: Chapter7ReviewGrading,
      studentName?: string,
      className?: string,
    ) => {
      setState((prev) => {
        const studentAttempts = prev.chapter7AttemptsByStudent[studentId] ?? {};
        const prevAttempt = studentAttempts[lessonId];

        const bestCorrectCount = Math.max(
          prevAttempt?.bestCorrectCount ?? 0,
          grading.correctCount,
        );
        const bestScore10 = Math.max(
          prevAttempt?.bestScore10 ?? 0,
          grading.score10,
        );
        const updatedAttempt: Chapter7ReviewAttempt = {
          lessonId,
          bestCorrectCount,
          totalQuestions: grading.totalQuestions,
          bestScore10,
          earnedPoints: Math.max(
            prevAttempt?.earnedPoints ?? 0,
            grading.totalEarnedPoints,
          ),
          lastSubmittedAt: getTodayIso(),
        };

        const currentPoints = prev.trainingPointsByStudent[studentId] ?? 0;
        const nextPoints = currentPoints + grading.deltaPoints;

        // Tự động đánh dấu hoàn thành bài nếu đạt >= 5 điểm
        const currentCompleted = prev.completedLessonsByStudent[studentId] ?? [];
        const nextCompleted =
          grading.passed && !currentCompleted.includes(lessonId)
            ? [...currentCompleted, lessonId]
            : currentCompleted;

        const rosterExists = prev.classRoster.some((r) => r.id === studentId);
        const updatedRoster = rosterExists
          ? prev.classRoster.map((record) =>
              record.id === studentId
                ? {
                    ...record,
                    completedLessonIds: nextCompleted,
                    trainingPoints: nextPoints,
                    lastActive: 'Vừa xong',
                  }
                : record,
            )
          : studentName
            ? [
                {
                  id: studentId,
                  fullName: studentName,
                  className: className ?? 'Lớp 7A',
                  completedLessonIds: nextCompleted,
                  averageScore10: grading.score10,
                  trainingPoints: nextPoints,
                  lastActive: 'Vừa xong',
                },
                ...prev.classRoster,
              ]
            : prev.classRoster;

        return {
          ...prev,
          completedLessonsByStudent: {
            ...prev.completedLessonsByStudent,
            [studentId]: nextCompleted,
          },
          trainingPointsByStudent: {
            ...prev.trainingPointsByStudent,
            [studentId]: nextPoints,
          },
          chapter7AttemptsByStudent: {
            ...prev.chapter7AttemptsByStudent,
            [studentId]: {
              ...studentAttempts,
              [lessonId]: updatedAttempt,
            },
          },
          classRoster: updatedRoster,
        };
      });
    },
    [],
  );

  const updateChapter7Youtube = useCallback(
    (lessonId: string, youtubeId: string) => {
      setState((prev) => ({
        ...prev,
        chapter7Lessons: prev.chapter7Lessons.map((lesson) =>
          lesson.id === lessonId
            ? {
                ...lesson,
                youtubeId,
                youtubeNote: 'Đã được giáo viên cập nhật trực tiếp trên hệ thống.',
              }
            : lesson,
        ),
      }));
    },
    [],
  );

  const addChapter7Question = useCallback(
    (lessonId: string, question: Chapter7ReviewQuestion) => {
      setState((prev) => ({
        ...prev,
        chapter7Lessons: prev.chapter7Lessons.map((lesson) =>
          lesson.id === lessonId
            ? {
                ...lesson,
                reviewQuestions: [...lesson.reviewQuestions, question],
              }
            : lesson,
        ),
      }));
    },
    [],
  );

  const deleteChapter7Question = useCallback(
    (lessonId: string, questionIndex: number) => {
      setState((prev) => ({
        ...prev,
        chapter7Lessons: prev.chapter7Lessons.map((lesson) =>
          lesson.id === lessonId
            ? {
                ...lesson,
                reviewQuestions: lesson.reviewQuestions.filter(
                  (_, idx) => idx !== questionIndex,
                ),
              }
            : lesson,
        ),
      }));
    },
    [],
  );

  const addLesson = useCallback((input: CreateLessonInput): Lesson => {
    const newLesson: Lesson = {
      id: `lesson-${Date.now()}`,
      title: input.title.trim(),
      subject: input.subject,
      grade: input.grade,
      durationMinutes: input.durationMinutes,
      summary: input.summary.trim(),
      keyFormula: input.keyFormula?.trim() || undefined,
      keyTakeaways: input.keyTakeaways,
      experimentNote:
        input.experimentNote.trim() ||
        'Quan sát hiện tượng thực tế và ghi lại nhận xét vào vở thực hành KHTN.',
      illustrationKey: subjectToIllustration(input.subject),
      authorName: input.authorName,
      updatedAt: getTodayIso(),
    };

    setState((prev) => ({
      ...prev,
      lessons: [newLesson, ...prev.lessons],
    }));

    return newLesson;
  }, []);

  const deleteLesson = useCallback((lessonId: string) => {
    setState((prev) => ({
      ...prev,
      lessons: prev.lessons.filter((lesson) => lesson.id !== lessonId),
    }));
  }, []);

  const addQuiz = useCallback((input: CreateQuizInput): Quiz => {
    const now = Date.now();
    const newQuiz: Quiz = {
      id: `quiz-${now}`,
      title: input.title.trim(),
      subject: input.subject,
      grade: input.grade,
      durationMinutes: input.durationMinutes,
      createdAt: getTodayIso(),
      questions: input.questions.map((q, index) => ({
        ...q,
        id: `q-${now}-${index + 1}`,
      })),
    };

    setState((prev) => ({
      ...prev,
      quizzes: [newQuiz, ...prev.quizzes],
    }));

    return newQuiz;
  }, []);

  const deleteQuiz = useCallback((quizId: string) => {
    setState((prev) => ({
      ...prev,
      quizzes: prev.quizzes.filter((quiz) => quiz.id !== quizId),
    }));
  }, []);

  const submitQuiz = useCallback(
    (
      quizId: string,
      studentId: string,
      studentName: string,
      selectedAnswers: Record<string, number>,
      className?: string,
    ): QuizSubmission | null => {
      const targetQuiz = state.quizzes.find((q) => q.id === quizId);
      if (!targetQuiz) return null;

      const graded = calculateQuizResult(targetQuiz, selectedAnswers);
      const submission: QuizSubmission = {
        id: `sub-${Date.now()}`,
        quizId,
        studentId,
        studentName,
        selectedAnswers,
        correctCount: graded.correctCount,
        totalQuestions: graded.totalQuestions,
        score10: graded.score10,
        passed: graded.passed,
        submittedAt: getTodayIso(),
      };

      setState((prev) => {
        const nextSubmissions = [submission, ...prev.submissions];
        const studentSubs = nextSubmissions.filter((s) => s.studentId === studentId);
        const avgScore =
          studentSubs.length > 0
            ? Math.round(
                (studentSubs.reduce((sum, s) => sum + s.score10, 0) / studentSubs.length) *
                  10,
              ) / 10
            : null;

        const rosterExists = prev.classRoster.some((r) => r.id === studentId);
        const updatedRoster = rosterExists
          ? prev.classRoster.map((record) =>
              record.id === studentId
                ? {
                    ...record,
                    averageScore10: avgScore,
                    lastActive: 'Vừa xong',
                  }
                : record,
            )
          : [
              {
                id: studentId,
                fullName: studentName,
                className: className ?? 'Lớp 7A',
                completedLessonIds: prev.completedLessonsByStudent[studentId] ?? [],
                averageScore10: avgScore,
                trainingPoints: prev.trainingPointsByStudent[studentId] ?? 0,
                lastActive: 'Vừa xong',
              },
              ...prev.classRoster,
            ];

        return {
          ...prev,
          submissions: nextSubmissions,
          classRoster: updatedRoster,
        };
      });

      return submission;
    },
    [state.quizzes],
  );

  const addAnnouncement = useCallback((input: CreateAnnouncementInput): Announcement => {
    const newAnnouncement: Announcement = {
      id: `ann-${Date.now()}`,
      title: input.title.trim(),
      content: input.content.trim(),
      category: input.category,
      priority: input.priority,
      authorName: input.authorName,
      createdAt: getTodayIso(),
    };

    setState((prev) => ({
      ...prev,
      announcements: [newAnnouncement, ...prev.announcements],
    }));

    return newAnnouncement;
  }, []);

  const deleteAnnouncement = useCallback((announcementId: string) => {
    setState((prev) => ({
      ...prev,
      announcements: prev.announcements.filter((ann) => ann.id !== announcementId),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    setState(DEFAULT_STATE);
    localStorageAdapter.setItem(DATA_STORAGE_KEY, DEFAULT_STATE);
  }, []);

  const value = useMemo<DataContextValue>(
    () => ({
      lessons: state.lessons,
      chapter7Lessons: state.chapter7Lessons,
      quizzes: state.quizzes,
      announcements: state.announcements,
      submissions: state.submissions,
      classRoster: state.classRoster,
      getCompletedLessonIds,
      getTrainingPoints,
      getChapter7Attempt,
      toggleLessonCompleted,
      recordChapter7Review,
      updateChapter7Youtube,
      addChapter7Question,
      deleteChapter7Question,
      addLesson,
      deleteLesson,
      addQuiz,
      deleteQuiz,
      submitQuiz,
      addAnnouncement,
      deleteAnnouncement,
      resetDemoData,
    }),
    [
      state.lessons,
      state.chapter7Lessons,
      state.quizzes,
      state.announcements,
      state.submissions,
      state.classRoster,
      getCompletedLessonIds,
      getTrainingPoints,
      getChapter7Attempt,
      toggleLessonCompleted,
      recordChapter7Review,
      updateChapter7Youtube,
      addChapter7Question,
      deleteChapter7Question,
      addLesson,
      deleteLesson,
      addQuiz,
      deleteQuiz,
      submitQuiz,
      addAnnouncement,
      deleteAnnouncement,
      resetDemoData,
    ],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useData phải được sử dụng bên trong DataProvider.');
  }
  return ctx;
}
