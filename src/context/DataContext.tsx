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
  DailyQuizCompletion,
  DailyQuizQuestion,
  GradeLevel,
  LeaderboardEntry,
  LeaderboardMetric,
  LeaderboardScope,
  Lesson,
  Quiz,
  QuizQuestion,
  QuizSubmission,
  StudentRecord,
  SubjectArea,
} from '../types/lms';
import {
  buildGrade7Leaderboard,
  buildGrade7QuestionBank,
  computeNextStreak,
  getLocalDateKey,
  gradeDailyQuizSession,
  isGrade7Class,
  selectDailyQuizQuestions,
} from '../utils/gamificationLogic';
import {
  calculateQuizResult,
  localStorageAdapter,
  type Chapter7ReviewGrading,
} from '../utils/lmsLogic';
import { useAuth } from './AuthContext';

const DATA_STORAGE_KEY = 'khtn_lms_workspace_data_v3';

interface PersistedLmsState {
  lessons: Lesson[];
  chapter7Lessons: Chapter7Lesson[];
  quizzes: Quiz[];
  announcements: Announcement[];
  completedLessonsByStudent: Record<string, string[]>;
  trainingPointsByStudent: Record<string, number>;
  streakByStudent: Record<string, number>;
  lastStreakDateByStudent: Record<string, string>;
  dailyQuizByStudent: Record<string, Record<string, DailyQuizCompletion>>;
  chapter7AttemptsByStudent: Record<string, Record<string, Chapter7ReviewAttempt>>;
  bestQuizCorrectByStudent: Record<string, Record<string, number>>;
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
  /** Danh sách hồ sơ học tập đã lọc chỉ gồm học sinh khối 7 đã được giáo viên duyệt */
  classRoster: StudentRecord[];
  /** Bộ 5 câu hỏi Daily Quiz của ngày hôm nay */
  todayDateKey: string;
  todayDailyQuestions: DailyQuizQuestion[];
  getCompletedLessonIds: (studentId: string) => string[];
  getTrainingPoints: (studentId: string) => number;
  getStudentStreak: (studentId: string) => number;
  getDailyQuizCompletion: (studentId: string, dateKey?: string) => DailyQuizCompletion | null;
  getChapter7Attempt: (studentId: string, lessonId: string) => Chapter7ReviewAttempt | null;
  getLeaderboard: (options: {
    scope: LeaderboardScope;
    metric: LeaderboardMetric;
    filterClassName?: string;
    currentUserId?: string;
  }) => LeaderboardEntry[];
  completeDailyQuiz: (
    studentId: string,
    selectedAnswers: Record<string, number>,
    studentName?: string,
    className?: string,
  ) => { completion: DailyQuizCompletion; alreadyCompleted: boolean };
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
  ) => (QuizSubmission & { earnedXp: number }) | null;
  addAnnouncement: (input: CreateAnnouncementInput) => Announcement;
  deleteAnnouncement: (announcementId: string) => void;
  resetDemoData: () => void;
}

function buildInitialXpMap(): Record<string, number> {
  return Object.fromEntries(
    INITIAL_CLASS_ROSTER.map((rec) => [rec.id, rec.trainingPoints]),
  );
}

function buildInitialStreakMap(): Record<string, number> {
  return Object.fromEntries(
    INITIAL_CLASS_ROSTER.map((rec) => [rec.id, rec.streak]),
  );
}

function buildInitialLastStreakDateMap(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const rec of INITIAL_CLASS_ROSTER) {
    if (rec.lastStreakDate) {
      map[rec.id] = rec.lastStreakDate;
    }
  }
  return map;
}

function buildInitialCompletedMap(): Record<string, string[]> {
  const map: Record<string, string[]> = {
    'student-1': INITIAL_COMPLETED_LESSONS,
  };
  for (const rec of INITIAL_CLASS_ROSTER) {
    map[rec.id] = rec.completedLessonIds;
  }
  return map;
}

const DEFAULT_STATE: PersistedLmsState = {
  lessons: INITIAL_LESSONS,
  chapter7Lessons: CHAPTER7_LESSONS as Chapter7Lesson[],
  quizzes: INITIAL_QUIZZES,
  announcements: INITIAL_ANNOUNCEMENTS,
  completedLessonsByStudent: buildInitialCompletedMap(),
  trainingPointsByStudent: buildInitialXpMap(),
  streakByStudent: buildInitialStreakMap(),
  lastStreakDateByStudent: buildInitialLastStreakDateMap(),
  dailyQuizByStudent: {},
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
  bestQuizCorrectByStudent: {
    'student-1': {
      'quiz-phys-1': 3,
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

function hydrateState(): PersistedLmsState {
  const loaded = localStorageAdapter.getItem<Partial<PersistedLmsState>>(
    DATA_STORAGE_KEY,
    DEFAULT_STATE,
  );
  return {
    ...DEFAULT_STATE,
    ...loaded,
    lessons:
      Array.isArray(loaded.lessons) && loaded.lessons.length > 0
        ? loaded.lessons.filter((l) => l.grade === 7)
        : DEFAULT_STATE.lessons,
    quizzes:
      Array.isArray(loaded.quizzes) && loaded.quizzes.length > 0
        ? loaded.quizzes.filter((q) => q.grade === 7)
        : DEFAULT_STATE.quizzes,
    chapter7Lessons:
      Array.isArray(loaded.chapter7Lessons) && loaded.chapter7Lessons.length > 0
        ? loaded.chapter7Lessons
        : DEFAULT_STATE.chapter7Lessons,
    trainingPointsByStudent:
      loaded.trainingPointsByStudent ?? DEFAULT_STATE.trainingPointsByStudent,
    streakByStudent:
      loaded.streakByStudent ?? DEFAULT_STATE.streakByStudent,
    lastStreakDateByStudent:
      loaded.lastStreakDateByStudent ?? DEFAULT_STATE.lastStreakDateByStudent,
    dailyQuizByStudent:
      loaded.dailyQuizByStudent ?? DEFAULT_STATE.dailyQuizByStudent,
    chapter7AttemptsByStudent:
      loaded.chapter7AttemptsByStudent ?? DEFAULT_STATE.chapter7AttemptsByStudent,
    bestQuizCorrectByStudent:
      loaded.bestQuizCorrectByStudent ?? DEFAULT_STATE.bestQuizCorrectByStudent,
  };
}

export function DataProvider({ children }: { children: ReactNode }) {
  const { studentAccounts, resetStudentAccounts } = useAuth();
  const [state, setState] = useState<PersistedLmsState>(hydrateState);

  useEffect(() => {
    localStorageAdapter.setItem(DATA_STORAGE_KEY, state);
  }, [state]);

  const todayDateKey = getLocalDateKey();

  const questionBank = useMemo(
    () => buildGrade7QuestionBank(state.chapter7Lessons, state.quizzes),
    [state.chapter7Lessons, state.quizzes],
  );

  const todayDailyQuestions = useMemo(
    () => selectDailyQuizQuestions(questionBank, todayDateKey, 5),
    [questionBank, todayDateKey],
  );

  // Đồng bộ bảng học sinh khối 7 với danh sách tài khoản đã được giáo viên duyệt
  const approvedGrade7Roster = useMemo<StudentRecord[]>(() => {
    const rosterById = new Map(state.classRoster.map((rec) => [rec.id, rec]));

    return studentAccounts
      .filter(
        (acc) =>
          acc.role === 'student' &&
          acc.approvalStatus === 'approved' &&
          isGrade7Class(acc.className),
      )
      .map((acc) => {
        const existing = rosterById.get(acc.id);
        const completed =
          state.completedLessonsByStudent[acc.id] ?? existing?.completedLessonIds ?? [];
        const xp =
          state.trainingPointsByStudent[acc.id] ?? existing?.trainingPoints ?? 0;
        const streak =
          state.streakByStudent[acc.id] ?? existing?.streak ?? 0;

        return {
          id: acc.id,
          fullName: acc.fullName,
          className: acc.className,
          avatarInitials: acc.avatarInitials,
          avatarUrl: acc.avatarUrl,
          completedLessonIds: completed,
          averageScore10: existing?.averageScore10 ?? null,
          trainingPoints: xp,
          streak,
          lastStreakDate:
            state.lastStreakDateByStudent[acc.id] ?? existing?.lastStreakDate,
          lastActive: existing?.lastActive ?? 'Mới duyệt',
        };
      });
  }, [
    studentAccounts,
    state.classRoster,
    state.completedLessonsByStudent,
    state.trainingPointsByStudent,
    state.streakByStudent,
    state.lastStreakDateByStudent,
  ]);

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

  const getStudentStreak = useCallback(
    (studentId: string): number => {
      return state.streakByStudent[studentId] ?? 0;
    },
    [state.streakByStudent],
  );

  const getDailyQuizCompletion = useCallback(
    (studentId: string, dateKey: string = todayDateKey): DailyQuizCompletion | null => {
      return state.dailyQuizByStudent[studentId]?.[dateKey] ?? null;
    },
    [state.dailyQuizByStudent, todayDateKey],
  );

  const getChapter7Attempt = useCallback(
    (studentId: string, lessonId: string): Chapter7ReviewAttempt | null => {
      return state.chapter7AttemptsByStudent[studentId]?.[lessonId] ?? null;
    },
    [state.chapter7AttemptsByStudent],
  );

  const getLeaderboard = useCallback(
    (options: {
      scope: LeaderboardScope;
      metric: LeaderboardMetric;
      filterClassName?: string;
      currentUserId?: string;
    }): LeaderboardEntry[] => {
      return buildGrade7Leaderboard({
        accounts: studentAccounts,
        roster: state.classRoster,
        xpByStudent: state.trainingPointsByStudent,
        streakByStudent: state.streakByStudent,
        completedByStudent: state.completedLessonsByStudent,
        scope: options.scope,
        metric: options.metric,
        filterClassName: options.filterClassName,
        currentUserId: options.currentUserId,
      });
    },
    [
      studentAccounts,
      state.classRoster,
      state.trainingPointsByStudent,
      state.streakByStudent,
      state.completedLessonsByStudent,
    ],
  );

  const completeDailyQuiz = useCallback(
    (
      studentId: string,
      selectedAnswers: Record<string, number>,
      studentName?: string,
      className?: string,
    ): { completion: DailyQuizCompletion; alreadyCompleted: boolean } => {
      const existing = state.dailyQuizByStudent[studentId]?.[todayDateKey];
      if (existing) {
        return { completion: existing, alreadyCompleted: true };
      }

      const graded = gradeDailyQuizSession(todayDailyQuestions, selectedAnswers);
      const currentStreak = state.streakByStudent[studentId] ?? 0;
      const lastStreakDate = state.lastStreakDateByStudent[studentId];
      const streakUpdate = computeNextStreak(currentStreak, lastStreakDate, todayDateKey);

      const completion: DailyQuizCompletion = {
        dateKey: todayDateKey,
        correctCount: graded.correctCount,
        totalQuestions: graded.totalQuestions,
        earnedXp: graded.earnedXp,
        streakAfter: streakUpdate.streak,
        completedAt: new Date().toISOString(),
        selectedAnswers,
      };

      setState((prev) => {
        // Kiểm tra lại trong functional updater để tránh ghi đè trùng trong cùng ngày
        if (prev.dailyQuizByStudent[studentId]?.[todayDateKey]) {
          return prev;
        }

        const prevXp = prev.trainingPointsByStudent[studentId] ?? 0;
        const nextXp = prevXp + graded.earnedXp;

        const rosterExists = prev.classRoster.some((r) => r.id === studentId);
        const updatedRoster = rosterExists
          ? prev.classRoster.map((record) =>
              record.id === studentId
                ? {
                    ...record,
                    trainingPoints: nextXp,
                    streak: streakUpdate.streak,
                    lastStreakDate: streakUpdate.lastStreakDate,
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
                  completedLessonIds: prev.completedLessonsByStudent[studentId] ?? [],
                  averageScore10: null,
                  trainingPoints: nextXp,
                  streak: streakUpdate.streak,
                  lastStreakDate: streakUpdate.lastStreakDate,
                  lastActive: 'Vừa xong',
                },
                ...prev.classRoster,
              ]
            : prev.classRoster;

        return {
          ...prev,
          trainingPointsByStudent: {
            ...prev.trainingPointsByStudent,
            [studentId]: nextXp,
          },
          streakByStudent: {
            ...prev.streakByStudent,
            [studentId]: streakUpdate.streak,
          },
          lastStreakDateByStudent: {
            ...prev.lastStreakDateByStudent,
            [studentId]: streakUpdate.lastStreakDate,
          },
          dailyQuizByStudent: {
            ...prev.dailyQuizByStudent,
            [studentId]: {
              ...(prev.dailyQuizByStudent[studentId] ?? {}),
              [todayDateKey]: completion,
            },
          },
          classRoster: updatedRoster,
        };
      });

      return { completion, alreadyCompleted: false };
    },
    [
      state.dailyQuizByStudent,
      state.streakByStudent,
      state.lastStreakDateByStudent,
      todayDateKey,
      todayDailyQuestions,
    ],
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
                  streak: prev.streakByStudent[studentId] ?? 0,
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
      const todayKey = getLocalDateKey();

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
          lastSubmittedAt: todayKey,
        };

        const currentPoints = prev.trainingPointsByStudent[studentId] ?? 0;
        const nextPoints = currentPoints + grading.deltaPoints;

        const streakUpdate = computeNextStreak(
          prev.streakByStudent[studentId] ?? 0,
          prev.lastStreakDateByStudent[studentId],
          todayKey,
        );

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
                    streak: streakUpdate.streak,
                    lastStreakDate: streakUpdate.lastStreakDate,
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
                  streak: streakUpdate.streak,
                  lastStreakDate: streakUpdate.lastStreakDate,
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
          streakByStudent: {
            ...prev.streakByStudent,
            [studentId]: streakUpdate.streak,
          },
          lastStreakDateByStudent: {
            ...prev.lastStreakDateByStudent,
            [studentId]: streakUpdate.lastStreakDate,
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
      grade: 7,
      durationMinutes: input.durationMinutes,
      summary: input.summary.trim(),
      keyFormula: input.keyFormula?.trim() || undefined,
      keyTakeaways: input.keyTakeaways,
      experimentNote:
        input.experimentNote.trim() ||
        'Quan sát hiện tượng thực tế và ghi lại nhận xét vào vở thực hành KHTN 7.',
      illustrationKey: subjectToIllustration(input.subject),
      authorName: input.authorName,
      updatedAt: getLocalDateKey(),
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
      grade: 7,
      durationMinutes: input.durationMinutes,
      createdAt: getLocalDateKey(),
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
    ): (QuizSubmission & { earnedXp: number }) | null => {
      const targetQuiz = state.quizzes.find((q) => q.id === quizId);
      if (!targetQuiz) return null;

      const todayKey = getLocalDateKey();
      const graded = calculateQuizResult(targetQuiz, selectedAnswers);
      const prevBestCorrect =
        state.bestQuizCorrectByStudent[studentId]?.[quizId] ?? 0;
      const improvedCorrect = Math.max(0, graded.correctCount - prevBestCorrect);
      const earnedXp = improvedCorrect * 10;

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
        submittedAt: todayKey,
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

        const prevBest = prev.bestQuizCorrectByStudent[studentId]?.[quizId] ?? 0;
        const deltaXp = Math.max(0, graded.correctCount - prevBest) * 10;
        const nextXp = (prev.trainingPointsByStudent[studentId] ?? 0) + deltaXp;

        const streakUpdate = computeNextStreak(
          prev.streakByStudent[studentId] ?? 0,
          prev.lastStreakDateByStudent[studentId],
          todayKey,
        );

        const rosterExists = prev.classRoster.some((r) => r.id === studentId);
        const updatedRoster = rosterExists
          ? prev.classRoster.map((record) =>
              record.id === studentId
                ? {
                    ...record,
                    averageScore10: avgScore,
                    trainingPoints: nextXp,
                    streak: streakUpdate.streak,
                    lastStreakDate: streakUpdate.lastStreakDate,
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
                trainingPoints: nextXp,
                streak: streakUpdate.streak,
                lastStreakDate: streakUpdate.lastStreakDate,
                lastActive: 'Vừa xong',
              },
              ...prev.classRoster,
            ];

        return {
          ...prev,
          trainingPointsByStudent: {
            ...prev.trainingPointsByStudent,
            [studentId]: nextXp,
          },
          streakByStudent: {
            ...prev.streakByStudent,
            [studentId]: streakUpdate.streak,
          },
          lastStreakDateByStudent: {
            ...prev.lastStreakDateByStudent,
            [studentId]: streakUpdate.lastStreakDate,
          },
          bestQuizCorrectByStudent: {
            ...prev.bestQuizCorrectByStudent,
            [studentId]: {
              ...(prev.bestQuizCorrectByStudent[studentId] ?? {}),
              [quizId]: Math.max(prevBest, graded.correctCount),
            },
          },
          submissions: nextSubmissions,
          classRoster: updatedRoster,
        };
      });

      return { ...submission, earnedXp };
    },
    [state.quizzes, state.bestQuizCorrectByStudent],
  );

  const addAnnouncement = useCallback((input: CreateAnnouncementInput): Announcement => {
    const newAnnouncement: Announcement = {
      id: `ann-${Date.now()}`,
      title: input.title.trim(),
      content: input.content.trim(),
      category: input.category,
      priority: input.priority,
      authorName: input.authorName,
      createdAt: getLocalDateKey(),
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
    resetStudentAccounts();
  }, [resetStudentAccounts]);

  const value = useMemo<DataContextValue>(
    () => ({
      lessons: state.lessons,
      chapter7Lessons: state.chapter7Lessons,
      quizzes: state.quizzes,
      announcements: state.announcements,
      submissions: state.submissions,
      classRoster: approvedGrade7Roster,
      todayDateKey,
      todayDailyQuestions,
      getCompletedLessonIds,
      getTrainingPoints,
      getStudentStreak,
      getDailyQuizCompletion,
      getChapter7Attempt,
      getLeaderboard,
      completeDailyQuiz,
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
      approvedGrade7Roster,
      todayDateKey,
      todayDailyQuestions,
      getCompletedLessonIds,
      getTrainingPoints,
      getStudentStreak,
      getDailyQuizCompletion,
      getChapter7Attempt,
      getLeaderboard,
      completeDailyQuiz,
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
