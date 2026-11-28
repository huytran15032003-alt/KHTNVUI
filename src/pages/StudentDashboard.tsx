import { useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  PlayCircle,
  Search,
} from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { LessonDetail } from '../components/LessonDetail.jsx';
import { Modal } from '../components/Modal';
import { Navbar, type NavItem } from '../components/Navbar';
import {
  LabFlaskIllustration,
  LeafIllustration,
  LessonCoverImage,
  MicroscopeIllustration,
  SubjectIllustration,
} from '../components/ScienceIllustrations';
import { Sidebar, type SidebarItem } from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { CHAPTER7_META } from '../data/chapter7Data.js';
import type { GradeLevel, Lesson, Quiz, QuizSubmission, SubjectArea } from '../types/lms';
import {
  calculateCompletionRate,
  filterChapter7Lessons,
  filterLessons,
  type Chapter7ReviewGrading,
} from '../utils/lmsLogic';

type StudentTab = 'lessons' | 'quizzes' | 'announcements';
type LessonLibraryView = 'chapter7' | 'general';

const CHAPTER7_CATEGORIES = [
  'Tất cả',
  'Cơ sở chung',
  'Quang hợp',
  'Hô hấp',
  'Trao đổi khí & Nước',
  'Thực hành',
];

const SUBJECT_FILTERS: Array<SubjectArea | 'Tất cả'> = [
  'Tất cả',
  'Sinh học',
  'Hóa học',
  'Vật lí',
];

const GRADE_OPTIONS: Array<{ value: GradeLevel | 'Tất cả'; label: string }> = [
  { value: 'Tất cả', label: 'Tất cả khối lớp' },
  { value: 6, label: 'Lớp 6' },
  { value: 7, label: 'Lớp 7' },
  { value: 8, label: 'Lớp 8' },
  { value: 9, label: 'Lớp 9' },
];

export function StudentDashboard() {
  const { user } = useAuth();
  const {
    lessons,
    chapter7Lessons,
    quizzes,
    announcements,
    submissions,
    getCompletedLessonIds,
    getTrainingPoints,
    getChapter7Attempt,
    toggleLessonCompleted,
    recordChapter7Review,
    submitQuiz,
  } = useData();

  const [activeTab, setActiveTab] = useState<StudentTab>('lessons');
  const [libraryView, setLibraryView] = useState<LessonLibraryView>('chapter7');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Selected Chapter 7 lesson for 4-tab LessonDetail view
  const [activeChapter7Id, setActiveChapter7Id] = useState<string | null>(null);

  // Chapter 7 Filters
  const [ch7Category, setCh7Category] = useState('Tất cả');
  const [ch7Search, setCh7Search] = useState('');

  // General Lessons Filters
  const [selectedSubject, setSelectedSubject] = useState<SubjectArea | 'Tất cả'>('Tất cả');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel | 'Tất cả'>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');

  // Active modals for general lessons & quizzes
  const [readingLesson, setReadingLesson] = useState<Lesson | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizError, setQuizError] = useState<string | null>(null);
  const [latestSubmission, setLatestSubmission] = useState<QuizSubmission | null>(null);

  if (!user) return null;

  const completedLessonIds = getCompletedLessonIds(user.id);
  const trainingPoints = getTrainingPoints(user.id);

  const chapter7Ids = useMemo(
    () => chapter7Lessons.map((l) => l.id),
    [chapter7Lessons],
  );
  const chapter7CompletedCount = completedLessonIds.filter((id) =>
    chapter7Ids.includes(id),
  ).length;
  const chapter7CompletionRate = calculateCompletionRate(
    completedLessonIds,
    chapter7Ids,
  );

  const filteredChapter7 = useMemo(
    () =>
      filterChapter7Lessons(chapter7Lessons, {
        category: ch7Category,
        search: ch7Search,
      }),
    [chapter7Lessons, ch7Category, ch7Search],
  );

  const activeChapter7Index = activeChapter7Id
    ? chapter7Lessons.findIndex((l) => l.id === activeChapter7Id)
    : -1;
  const activeChapter7Lesson =
    activeChapter7Index >= 0 ? chapter7Lessons[activeChapter7Index] : null;

  const mySubmissions = useMemo(
    () => submissions.filter((s) => s.studentId === user.id),
    [submissions, user.id],
  );

  const filteredLessons = useMemo(
    () =>
      filterLessons(lessons, {
        subject: selectedSubject,
        grade: selectedGrade,
        search: searchQuery,
      }),
    [lessons, selectedSubject, selectedGrade, searchQuery],
  );

  const navItems: NavItem[] = [
    { id: 'lessons', label: 'Kho bài giảng' },
    { id: 'quizzes', label: 'Bài kiểm tra' },
    { id: 'announcements', label: 'Thông báo' },
  ];

  const sidebarItems: SidebarItem[] = [
    {
      id: 'lessons',
      label: 'Kho bài giảng KHTN',
      icon: <BookOpen className="h-5 w-5" />,
      count: chapter7Lessons.length + lessons.length,
    },
    {
      id: 'quizzes',
      label: 'Bài kiểm tra nhanh',
      icon: <ClipboardCheck className="h-5 w-5" />,
      count: quizzes.length,
    },
    {
      id: 'announcements',
      label: 'Thông báo lớp học',
      icon: <Bell className="h-5 w-5" />,
      count: announcements.length,
    },
  ];

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId as StudentTab);
    setActiveChapter7Id(null);
  };

  const openQuizModal = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setSelectedAnswers({});
    setQuizError(null);
    setLatestSubmission(null);
  };

  const handleQuizSubmit = () => {
    if (!activeQuiz) return;
    const unansweredCount = activeQuiz.questions.filter(
      (q) => typeof selectedAnswers[q.id] !== 'number',
    ).length;

    if (unansweredCount > 0) {
      setQuizError(
        `Em còn ${unansweredCount} câu chưa chọn đáp án. Hãy hoàn thành đủ các câu trước khi nộp bài nhé.`,
      );
      return;
    }

    setQuizError(null);
    const result = submitQuiz(
      activeQuiz.id,
      user.id,
      user.fullName,
      selectedAnswers,
      user.className,
    );
    if (result) {
      setLatestSubmission(result);
    }
  };

  const getBestScoreForQuiz = (quizId: string): number | null => {
    const matching = mySubmissions.filter((s) => s.quizId === quizId);
    if (matching.length === 0) return null;
    return Math.max(...matching.map((s) => s.score10));
  };

  const handleAdjacentChapter7 = (direction: 'prev' | 'next') => {
    if (activeChapter7Index < 0) return;
    const nextIndex =
      direction === 'next' ? activeChapter7Index + 1 : activeChapter7Index - 1;
    if (nextIndex >= 0 && nextIndex < chapter7Lessons.length) {
      setActiveChapter7Id(chapter7Lessons[nextIndex].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-sky-50/70">
      <Navbar
        navItems={navItems}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
        <Sidebar
          user={user}
          items={sidebarItems}
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 min-w-0 space-y-8">
          {/* Welcome & Student Profile Summary (always visible so training points update live) */}
          <Card padding="lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-sm font-semibold text-sky-700">
                  {user.className} · {CHAPTER7_META.textbook}
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Chào {user.fullName}, hôm nay cùng khám phá bài mới nhé
                </h1>
              </div>

              <div className="grid grid-cols-3 gap-6 sm:gap-8 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-sky-100">
                <div>
                  <p className="text-xs font-medium text-slate-500">Chương VII</p>
                  <p
                    className="mt-1 text-2xl font-bold font-mono tabular-nums text-sky-700"
                    data-testid="student-completed-count"
                  >
                    {chapter7CompletedCount}/{chapter7Lessons.length}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Điểm rèn luyện</p>
                  <p
                    className="mt-1 text-2xl font-bold font-mono tabular-nums text-orange-600"
                    data-testid="student-training-points"
                  >
                    {trainingPoints}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Tiến độ</p>
                  <p
                    className="mt-1 text-2xl font-bold font-mono tabular-nums text-emerald-700"
                    data-testid="student-completion-rate"
                  >
                    {chapter7CompletionRate}%
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <div
                className="h-3 w-full rounded-full bg-sky-100 overflow-hidden"
                role="progressbar"
                aria-valuenow={chapter7CompletionRate}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Tiến độ hoàn thành Chương VII"
              >
                <div
                  className="h-full rounded-full bg-sky-600 transition-all duration-300"
                  style={{ width: `${chapter7CompletionRate}%` }}
                />
              </div>
            </div>
          </Card>

          {/* TAB 1: KHO BÀI GIẢNG */}
          {activeTab === 'lessons' &&
            (activeChapter7Lesson ? (
              <LessonDetail
                lesson={activeChapter7Lesson}
                isCompleted={completedLessonIds.includes(activeChapter7Lesson.id)}
                previousAttempt={getChapter7Attempt(user.id, activeChapter7Lesson.id)}
                onToggleComplete={(lessonId: string) =>
                  toggleLessonCompleted(user.id, lessonId, user.fullName, user.className)
                }
                onSubmitReview={(
                  lessonId: string,
                  _answers: Record<number, number>,
                  grading: Chapter7ReviewGrading,
                ) =>
                  recordChapter7Review(
                    user.id,
                    lessonId,
                    grading,
                    user.fullName,
                    user.className,
                  )
                }
                onBack={() => setActiveChapter7Id(null)}
                onSelectAdjacentLesson={handleAdjacentChapter7}
                hasPrev={activeChapter7Index > 0}
                hasNext={activeChapter7Index < chapter7Lessons.length - 1}
              />
            ) : (
              <section aria-labelledby="heading-lessons" className="space-y-6">
                {/* Library Switcher */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-1">
                    <h2
                      id="heading-lessons"
                      className="text-2xl font-bold text-slate-900"
                    >
                      {libraryView === 'chapter7'
                        ? `${CHAPTER7_META.chapterCode}: ${CHAPTER7_META.chapterTitle}`
                        : 'Bài giảng KHTN mở rộng'}
                    </h2>
                    <p className="text-base text-slate-600">
                      {libraryView === 'chapter7'
                        ? `${CHAPTER7_META.lessonRange} · Đủ video bài giảng, sơ đồ thí nghiệm và 5 câu ôn tập mỗi bài.`
                        : 'Các chuyên đề bổ trợ Vật lí, Hóa học và Sinh học THCS.'}
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Chọn bộ bài giảng"
                    className="inline-flex items-center gap-1 p-1 bg-white border border-sky-200/80 rounded-xl shrink-0"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={libraryView === 'chapter7'}
                      onClick={() => setLibraryView('chapter7')}
                      className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                        libraryView === 'chapter7'
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-600 hover:bg-sky-50'
                      }`}
                    >
                      Chương VII ({chapter7Lessons.length} bài)
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={libraryView === 'general'}
                      onClick={() => setLibraryView('general')}
                      className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                        libraryView === 'general'
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-600 hover:bg-sky-50'
                      }`}
                    >
                      Chuyên đề khác ({lessons.length})
                    </button>
                  </div>
                </div>

                {/* VIEW A: CHAPTER 7 (12 LESSONS: BÀI 21 - BÀI 32) */}
                {libraryView === 'chapter7' && (
                  <div className="space-y-6">
                    <div className="flex flex-col gap-3">
                      <div
                        role="group"
                        aria-label="Lọc bài Chương VII theo nhóm"
                        className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-sky-200/80 rounded-xl"
                      >
                        {CHAPTER7_CATEGORIES.map((category) => {
                          const active = ch7Category === category;
                          return (
                            <button
                              key={category}
                              type="button"
                              onClick={() => setCh7Category(category)}
                              aria-pressed={active}
                              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                                active
                                  ? 'bg-sky-600 text-white'
                                  : 'text-slate-600 hover:bg-sky-50 hover:text-sky-900'
                              }`}
                            >
                              {category}
                            </button>
                          );
                        })}
                      </div>

                      <div className="relative">
                        <Search
                          className="h-5 w-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <label htmlFor="ch7-search" className="sr-only">
                          Tìm bài học Chương VII
                        </label>
                        <input
                          id="ch7-search"
                          type="search"
                          value={ch7Search}
                          onChange={(e) => setCh7Search(e.target.value)}
                          placeholder="Tìm nhanh theo tên bài: Quang hợp, Hô hấp, Khí khổng, Bài 32..."
                          className="w-full min-h-[46px] pl-11 pr-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        />
                      </div>
                    </div>

                    {filteredChapter7.length === 0 ? (
                      <Card padding="lg" className="text-center">
                        <div className="flex flex-col items-center gap-4 py-6">
                          <LabFlaskIllustration className="w-16 h-16" />
                          <div className="space-y-1">
                            <h3 className="text-xl font-bold text-slate-900">
                              Không tìm thấy bài học phù hợp
                            </h3>
                            <p className="text-base text-slate-600">
                              Thử xóa từ khóa hoặc chọn lại mục "Tất cả" để xem đủ 12 bài Chương VII.
                            </p>
                          </div>
                          <Button
                            variant="secondary"
                            onClick={() => {
                              setCh7Category('Tất cả');
                              setCh7Search('');
                            }}
                          >
                            Xem đủ 12 bài Chương VII
                          </Button>
                        </div>
                      </Card>
                    ) : (
                      <div
                        className="grid grid-cols-1 md:grid-cols-2 gap-5"
                        data-testid="chapter7-lesson-grid"
                      >
                        {filteredChapter7.map((lesson) => {
                          const isCompleted = completedLessonIds.includes(lesson.id);
                          const attempt = getChapter7Attempt(user.id, lesson.id);
                          const isLab = lesson.category === 'Thực hành';

                          return (
                            <Card
                              key={lesson.id}
                              padding="md"
                              interactive
                              className="flex flex-col justify-between gap-5"
                            >
                              <div className="flex items-start gap-4">
                                {isLab ? (
                                  <MicroscopeIllustration className="w-14 h-14 shrink-0" />
                                ) : (
                                  <LeafIllustration className="w-14 h-14 shrink-0" />
                                )}
                                <div className="min-w-0 space-y-2">
                                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
                                    <span className="font-semibold text-sky-700">
                                      {lesson.category}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono tabular-nums">
                                      {lesson.durationMinutes} phút
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono tabular-nums">
                                      {lesson.reviewQuestions.length} câu hỏi
                                    </span>
                                    {isCompleted && (
                                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 ml-1">
                                        <CheckCircle2
                                          className="h-4 w-4"
                                          aria-hidden="true"
                                        />
                                        Đã học
                                      </span>
                                    )}
                                  </div>

                                  <h3 className="text-xl font-bold text-slate-900 leading-snug">
                                    {lesson.title}
                                  </h3>

                                  <p className="text-base text-slate-600 leading-relaxed line-clamp-2">
                                    {lesson.summaryPoints[0]?.detail}
                                  </p>
                                </div>
                              </div>

                              <div className="pt-2 border-t border-sky-100 flex flex-wrap items-center justify-between gap-3">
                                <span className="text-sm text-slate-600">
                                  {attempt ? (
                                    <>
                                      Ôn tập:{' '}
                                      <span className="font-mono font-bold tabular-nums text-emerald-700">
                                        {attempt.bestCorrectCount}/{attempt.totalQuestions} câu (+{attempt.earnedPoints}đ)
                                      </span>
                                    </>
                                  ) : (
                                    '4 phần: Video · Trọng tâm · Thí nghiệm · Ôn tập'
                                  )}
                                </span>

                                <Button
                                  variant={isCompleted ? 'secondary' : 'primary'}
                                  size="sm"
                                  onClick={() => {
                                    setActiveChapter7Id(lesson.id);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                  }}
                                  aria-label={`Vào học ${lesson.title}`}
                                >
                                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                                  <span>{isCompleted ? 'Ôn lại bài' : 'Vào học'}</span>
                                </Button>
                              </div>
                            </Card>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* VIEW B: GENERAL LESSONS */}
                {libraryView === 'general' && (
                  <div className="space-y-6">
                    <div className="flex flex-col gap-3">
                      <div
                        role="group"
                        aria-label="Lọc theo phân môn"
                        className="grid grid-cols-4 sm:inline-flex items-center gap-1 p-1 bg-white border border-sky-200/80 rounded-xl self-start"
                      >
                        {SUBJECT_FILTERS.map((subject) => {
                          const active = selectedSubject === subject;
                          return (
                            <button
                              key={subject}
                              type="button"
                              onClick={() => setSelectedSubject(subject)}
                              aria-pressed={active}
                              className={`min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 text-center transition-colors ${
                                active
                                  ? 'bg-sky-600 text-white'
                                  : 'text-slate-600 hover:bg-sky-50 hover:text-sky-900'
                              }`}
                            >
                              {subject}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                          <Search
                            className="h-5 w-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                          <label htmlFor="lesson-search" className="sr-only">
                            Tìm kiếm bài giảng mở rộng
                          </label>
                          <input
                            id="lesson-search"
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Tìm theo tên bài học, ví dụ: Tế bào, Nguyên tử, Ánh sáng..."
                            className="w-full min-h-[46px] pl-11 pr-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                          />
                        </div>
                        <div className="relative sm:w-52">
                          <label htmlFor="lesson-grade-filter" className="sr-only">
                            Lọc theo khối lớp
                          </label>
                          <select
                            id="lesson-grade-filter"
                            value={selectedGrade}
                            onChange={(e) => {
                              const raw = e.target.value;
                              setSelectedGrade(
                                raw === 'Tất cả' ? 'Tất cả' : (Number(raw) as GradeLevel),
                              );
                            }}
                            className="w-full min-h-[46px] appearance-none pl-4 pr-10 rounded-xl border border-sky-200 bg-white text-base text-slate-800 focus:border-sky-500"
                          >
                            {GRADE_OPTIONS.map((opt) => (
                              <option key={String(opt.value)} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="h-4 w-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </div>

                    {filteredLessons.length === 0 ? (
                      <Card padding="lg" className="text-center">
                        <div className="flex flex-col items-center gap-4 py-6">
                          <LabFlaskIllustration className="w-16 h-16" />
                          <div className="space-y-1.5">
                            <h3 className="text-xl font-bold text-slate-900">
                              Không tìm thấy bài giảng phù hợp
                            </h3>
                            <p className="text-base text-slate-600">
                              Thử đổi từ khóa hoặc chọn lại phân môn khác nhé.
                            </p>
                          </div>
                          <Button
                            variant="secondary"
                            onClick={() => {
                              setSelectedSubject('Tất cả');
                              setSelectedGrade('Tất cả');
                              setSearchQuery('');
                            }}
                          >
                            Xem tất cả bài giảng
                          </Button>
                        </div>
                      </Card>
                    ) : (
                      <div
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                        data-testid="student-lesson-grid"
                      >
                        {filteredLessons.map((lesson) => {
                          const isCompleted = completedLessonIds.includes(lesson.id);
                          return (
                            <Card
                              key={lesson.id}
                              padding="none"
                              interactive
                              className="overflow-hidden flex flex-col"
                            >
                              <LessonCoverImage
                                illustrationKey={lesson.illustrationKey}
                                subject={lesson.subject}
                                title={lesson.title}
                              />
                              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                                <div className="space-y-2.5">
                                  <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                                    <span className="font-semibold text-sky-700">
                                      {lesson.subject}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>Lớp {lesson.grade}</span>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono tabular-nums">
                                      {lesson.durationMinutes} phút
                                    </span>
                                    {isCompleted && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                                          <CheckCircle2
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                          />
                                          Đã học
                                        </span>
                                      </>
                                    )}
                                  </div>

                                  <h3 className="text-xl font-bold text-slate-900 leading-snug">
                                    {lesson.title}
                                  </h3>

                                  <p className="text-base text-slate-600 leading-relaxed line-clamp-2">
                                    {lesson.summary}
                                  </p>
                                </div>

                                <div className="pt-2 flex items-center justify-between gap-3">
                                  <Button
                                    variant={isCompleted ? 'secondary' : 'primary'}
                                    onClick={() => setReadingLesson(lesson)}
                                    aria-label={`Mở bài giảng ${lesson.title}`}
                                  >
                                    {isCompleted ? 'Ôn lại bài' : 'Bắt đầu học'}
                                  </Button>
                                </div>
                              </div>
                            </Card>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </section>
            ))}

          {/* TAB 2: QUIZZES */}
          {activeTab === 'quizzes' && (
            <section aria-labelledby="heading-quizzes" className="space-y-6">
              <div className="space-y-1">
                <h2
                  id="heading-quizzes"
                  className="text-2xl font-bold text-slate-900"
                >
                  Bài kiểm tra trắc nghiệm nhanh
                </h2>
                <p className="text-base text-slate-600">
                  Mỗi bài gồm các câu hỏi ngắn gọn kèm giải thích chi tiết ngay sau khi nộp bài.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {quizzes.map((quiz) => {
                  const bestScore = getBestScoreForQuiz(quiz.id);
                  return (
                    <Card
                      key={quiz.id}
                      padding="md"
                      className="flex flex-col justify-between gap-5"
                    >
                      <div className="flex items-start gap-4">
                        <SubjectIllustration
                          subject={quiz.subject}
                          className="w-14 h-14 shrink-0"
                        />
                        <div className="min-w-0 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                            <span className="font-semibold text-sky-700">
                              {quiz.subject}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>Lớp {quiz.grade}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {quiz.questions.length} câu
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {quiz.durationMinutes} phút
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-slate-900 leading-snug">
                            {quiz.title}
                          </h3>
                          <p className="text-sm text-slate-600">
                            {bestScore !== null ? (
                              <>
                                Điểm cao nhất:{' '}
                                <span className="font-mono font-bold tabular-nums text-emerald-700">
                                  {bestScore.toFixed(1)} / 10
                                </span>
                              </>
                            ) : (
                              'Chưa thực hiện'
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-end">
                        <Button
                          variant="accent"
                          onClick={() => openQuizModal(quiz)}
                          aria-label={`Làm bài ${quiz.title}`}
                        >
                          {bestScore !== null ? 'Làm lại bài' : 'Làm bài ngay'}
                        </Button>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </section>
          )}

          {/* TAB 3: ANNOUNCEMENTS */}
          {activeTab === 'announcements' && (
            <section
              aria-labelledby="heading-announcements"
              className="space-y-6"
            >
              <div className="space-y-1">
                <h2
                  id="heading-announcements"
                  className="text-2xl font-bold text-slate-900"
                >
                  Thông báo từ giáo viên
                </h2>
                <p className="text-base text-slate-600">
                  Cập nhật lịch thực hành phòng thí nghiệm và lịch ôn tập môn KHTN.
                </p>
              </div>

              <div className="space-y-4">
                {announcements.map((ann) => (
                  <Card key={ann.id} padding="md">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                        <span className="font-semibold text-sky-700">
                          {ann.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            ann.priority === 'Quan trọng'
                              ? 'font-semibold text-orange-700'
                              : 'text-slate-600'
                          }
                        >
                          Mức độ: {ann.priority}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {ann.createdAt}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{ann.authorName}</span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {ann.title}
                      </h3>
                      <p className="text-base text-slate-700 leading-relaxed max-w-3xl">
                        {ann.content}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>

      {/* GENERAL LESSON READER MODAL */}
      <Modal
        isOpen={Boolean(readingLesson)}
        onClose={() => setReadingLesson(null)}
        title={readingLesson?.title ?? ''}
        subtitle={
          readingLesson
            ? `${readingLesson.subject} · Lớp ${readingLesson.grade} · ${readingLesson.durationMinutes} phút · ${readingLesson.authorName}`
            : undefined
        }
        size="xl"
        footer={
          readingLesson && (
            <>
              <Button variant="secondary" onClick={() => setReadingLesson(null)}>
                Đóng lại
              </Button>
              <Button
                variant={
                  completedLessonIds.includes(readingLesson.id)
                    ? 'secondary'
                    : 'primary'
                }
                onClick={() =>
                  toggleLessonCompleted(
                    user.id,
                    readingLesson.id,
                    user.fullName,
                    user.className,
                  )
                }
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  {completedLessonIds.includes(readingLesson.id)
                    ? 'Bỏ đánh dấu hoàn thành'
                    : 'Đánh dấu đã hoàn thành'}
                </span>
              </Button>
            </>
          )
        }
      >
        {readingLesson && (
          <div className="space-y-6">
            <div className="rounded-xl overflow-hidden border border-sky-100">
              <LessonCoverImage
                illustrationKey={readingLesson.illustrationKey}
                subject={readingLesson.subject}
                title={readingLesson.title}
              />
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {readingLesson.summary}
            </p>

            {readingLesson.keyFormula && (
              <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 space-y-1">
                <p className="text-sm font-semibold text-sky-800">
                  Kiến thức trọng tâm / Công thức
                </p>
                <p className="font-mono text-[15px] text-slate-900 leading-relaxed">
                  {readingLesson.keyFormula}
                </p>
              </div>
            )}

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900">
                Điều em cần nhớ
              </h3>
              <ol className="space-y-2.5 list-decimal list-inside text-base text-slate-700 leading-relaxed">
                {readingLesson.keyTakeaways.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-4 space-y-1">
              <p className="text-sm font-semibold text-amber-900">
                Góc thực hành &amp; Quan sát
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                {readingLesson.experimentNote}
              </p>
            </div>
          </div>
        )}
      </Modal>

      {/* INTERACTIVE QUIZ MODAL */}
      <Modal
        isOpen={Boolean(activeQuiz)}
        onClose={() => setActiveQuiz(null)}
        title={activeQuiz?.title ?? ''}
        subtitle={
          activeQuiz
            ? `${activeQuiz.subject} · Lớp ${activeQuiz.grade} · ${activeQuiz.questions.length} câu hỏi`
            : undefined
        }
        size="xl"
        footer={
          activeQuiz && (
            <>
              <Button variant="secondary" onClick={() => setActiveQuiz(null)}>
                Đóng
              </Button>
              {!latestSubmission ? (
                <Button variant="accent" onClick={handleQuizSubmit}>
                  Nộp bài kiểm tra
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={() => {
                    setSelectedAnswers({});
                    setLatestSubmission(null);
                    setQuizError(null);
                  }}
                >
                  Làm lại bài này
                </Button>
              )}
            </>
          )
        }
      >
        {activeQuiz && (
          <div className="space-y-6">
            {latestSubmission && (
              <div
                className={`rounded-xl p-5 border ${
                  latestSubmission.passed
                    ? 'bg-emerald-50 border-emerald-200'
                    : 'bg-amber-50 border-amber-200'
                }`}
                data-testid="quiz-result-banner"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-700">
                      Kết quả bài làm
                    </p>
                    <p className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                      {latestSubmission.score10.toFixed(1)} / 10 điểm
                    </p>
                  </div>
                  <p className="text-base font-semibold text-slate-800">
                    Đúng {latestSubmission.correctCount}/{latestSubmission.totalQuestions} câu ·{' '}
                    {latestSubmission.passed ? 'Đạt yêu cầu' : 'Cần ôn tập thêm'}
                  </p>
                </div>
              </div>
            )}

            {quizError && (
              <div
                role="alert"
                className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-medium text-rose-700"
              >
                {quizError}
              </div>
            )}

            <div className="space-y-6">
              {activeQuiz.questions.map((question, qIndex) => {
                const chosen = selectedAnswers[question.id];
                const isSubmitted = Boolean(latestSubmission);

                return (
                  <fieldset
                    key={question.id}
                    className="space-y-3 pb-6 border-b border-sky-100 last:border-b-0 last:pb-0"
                  >
                    <legend className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      Câu {qIndex + 1}. {question.prompt}
                    </legend>
                    <div className="grid grid-cols-1 gap-2.5">
                      {question.options.map((option, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isCorrect = question.correctIndex === optIdx;

                        let optionClasses =
                          'border-sky-200 bg-white text-slate-800 hover:bg-sky-50';
                        if (isSubmitted) {
                          if (isCorrect) {
                            optionClasses =
                              'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold';
                          } else if (isSelected && !isCorrect) {
                            optionClasses =
                              'border-rose-400 bg-rose-50 text-rose-950';
                          } else {
                            optionClasses =
                              'border-slate-200 bg-slate-50/70 text-slate-500';
                          }
                        } else if (isSelected) {
                          optionClasses =
                            'border-sky-600 bg-sky-50 text-sky-950 font-semibold';
                        }

                        return (
                          <label
                            key={optIdx}
                            className={`min-h-[48px] px-4 py-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-colors ${optionClasses}`}
                          >
                            <input
                              type="radio"
                              name={question.id}
                              checked={isSelected}
                              disabled={isSubmitted}
                              onChange={() =>
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [question.id]: optIdx,
                                }))
                              }
                              className="h-4 w-4 accent-sky-600 shrink-0"
                            />
                            <span className="text-base">{option}</span>
                          </label>
                        );
                      })}
                    </div>

                    {isSubmitted && (
                      <p className="text-sm text-slate-700 bg-sky-50/80 rounded-xl px-4 py-3">
                        <span className="font-semibold text-sky-900">
                          Giải thích:{' '}
                        </span>
                        {question.explanation}
                      </p>
                    )}
                  </fieldset>
                );
              })}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
