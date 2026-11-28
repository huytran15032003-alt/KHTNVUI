import { useMemo, useState, type FormEvent } from 'react';
import {
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Edit3,
  Flame,
  KeyRound,
  Plus,
  RotateCcw,
  Trash2,
  Trophy,
  UserCheck,
  Users,
  Video,
} from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Grade7Leaderboard } from '../components/Grade7Leaderboard';
import { Modal } from '../components/Modal';
import { Navbar, type NavItem } from '../components/Navbar';
import {
  LeafIllustration,
  LessonCoverImage,
  MicroscopeIllustration,
  SubjectIllustration,
} from '../components/ScienceIllustrations';
import { Sidebar, type SidebarItem } from '../components/Sidebar';
import { StudentAvatar } from '../components/StudentAvatar';
import { TeacherAccountApproval } from '../components/TeacherAccountApproval';
import { TeacherPasswordModal } from '../components/TeacherPasswordModal';
import { GRADE_7_CLASSES } from '../config/teacherConfig';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { CHAPTER7_META } from '../data/chapter7Data.js';
import type {
  AnnouncementPriority,
  Chapter7Lesson,
  SubjectArea,
} from '../types/lms';
import {
  classifyStudentPerformance,
  extractYouTubeId,
  validateAnnouncementInput,
  validateChapter7QuestionInput,
  validateLessonInput,
} from '../utils/lmsLogic';

type TeacherTab =
  | 'lessons'
  | 'quizzes'
  | 'announcements'
  | 'approvals'
  | 'students'
  | 'leaderboard';

export function TeacherDashboard() {
  const { user, studentAccounts } = useAuth();
  const {
    lessons,
    chapter7Lessons,
    quizzes,
    announcements,
    classRoster,
    updateChapter7Youtube,
    addChapter7Question,
    deleteChapter7Question,
    addLesson,
    deleteLesson,
    addQuiz,
    deleteQuiz,
    addAnnouncement,
    deleteAnnouncement,
    resetDemoData,
  } = useData();

  const [activeTab, setActiveTab] = useState<TeacherTab>('lessons');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [rosterClassFilter, setRosterClassFilter] = useState<string>('Tất cả khối 7');

  // Edit Chapter 7 Lesson (YouTube link & review questions) modal state
  const [editingCh7Id, setEditingCh7Id] = useState<string | null>(null);
  const [ytInput, setYtInput] = useState('');
  const [ytStatusMessage, setYtStatusMessage] = useState<string | null>(null);
  const [ytError, setYtError] = useState<string | null>(null);

  const [newQLevel, setNewQLevel] = useState<'Nhận biết' | 'Thông hiểu' | 'Vận dụng'>('Thông hiểu');
  const [newQPrompt, setNewQPrompt] = useState('');
  const [newQOptA, setNewQOptA] = useState('');
  const [newQOptB, setNewQOptB] = useState('');
  const [newQOptC, setNewQOptC] = useState('');
  const [newQOptD, setNewQOptD] = useState('');
  const [newQCorrect, setNewQCorrect] = useState(0);
  const [newQExplanation, setNewQExplanation] = useState('');
  const [newQErrors, setNewQErrors] = useState<Record<string, string>>({});
  const [newQSuccess, setNewQSuccess] = useState<string | null>(null);

  // Create General Grade 7 Lesson modal state
  const [lessonModalOpen, setLessonModalOpen] = useState(false);
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonSubject, setLessonSubject] = useState<SubjectArea>('Sinh học');
  const [lessonDuration, setLessonDuration] = useState(15);
  const [lessonSummary, setLessonSummary] = useState('');
  const [lessonFormula, setLessonFormula] = useState('');
  const [lessonTakeaways, setLessonTakeaways] = useState('');
  const [lessonExperiment, setLessonExperiment] = useState('');
  const [lessonErrors, setLessonErrors] = useState<Record<string, string>>({});

  // Create Announcement modal state
  const [annModalOpen, setAnnModalOpen] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annCategory, setAnnCategory] = useState<'Lịch học' | 'Thực hành' | 'Kiểm tra'>('Thực hành');
  const [annPriority, setAnnPriority] = useState<AnnouncementPriority>('Quan trọng');
  const [annContent, setAnnContent] = useState('');
  const [annErrors, setAnnErrors] = useState<Record<string, string>>({});

  // Create Grade 7 Quiz modal state
  const [quizModalOpen, setQuizModalOpen] = useState(false);
  const [quizTitle, setQuizTitle] = useState('');
  const [quizSubject, setQuizSubject] = useState<SubjectArea>('Vật lí');
  const [quizPrompt, setQuizPrompt] = useState('');
  const [quizOptionA, setQuizOptionA] = useState('');
  const [quizOptionB, setQuizOptionB] = useState('');
  const [quizOptionC, setQuizOptionC] = useState('');
  const [quizCorrectIndex, setQuizCorrectIndex] = useState(0);
  const [quizExplanation, setQuizExplanation] = useState('');
  const [quizFormError, setQuizFormError] = useState<string | null>(null);

  if (!user) return null;

  const editingCh7Lesson: Chapter7Lesson | null =
    chapter7Lessons.find((l) => l.id === editingCh7Id) ?? null;

  const allLessonIds = useMemo(
    () => [...chapter7Lessons.map((l) => l.id), ...lessons.map((l) => l.id)],
    [chapter7Lessons, lessons],
  );

  const pendingAccountsCount = useMemo(
    () => studentAccounts.filter((acc) => acc.approvalStatus === 'pending').length,
    [studentAccounts],
  );

  const totalQuestionBankCount = useMemo(() => {
    const ch7Count = chapter7Lessons.reduce(
      (sum, l) => sum + l.reviewQuestions.length,
      0,
    );
    const quizCount = quizzes.reduce((sum, q) => sum + q.questions.length, 0);
    return ch7Count + quizCount;
  }, [chapter7Lessons, quizzes]);

  const filteredRoster = useMemo(() => {
    if (rosterClassFilter === 'Tất cả khối 7') return classRoster;
    return classRoster.filter((s) => s.className === rosterClassFilter);
  }, [classRoster, rosterClassFilter]);

  const navItems: NavItem[] = [
    { id: 'lessons', label: 'Bài giảng' },
    { id: 'quizzes', label: 'Đề kiểm tra' },
    { id: 'approvals', label: 'Duyệt tài khoản' },
    { id: 'students', label: 'Học sinh' },
    { id: 'leaderboard', label: 'Bảng xếp hạng' },
  ];

  const sidebarItems: SidebarItem[] = [
    {
      id: 'lessons',
      label: 'Quản lý bài giảng 7',
      icon: <BookOpen className="h-5 w-5" />,
      count: chapter7Lessons.length + lessons.length,
    },
    {
      id: 'quizzes',
      label: 'Ngân hàng câu hỏi 7',
      icon: <ClipboardCheck className="h-5 w-5" />,
      count: quizzes.length,
    },
    {
      id: 'approvals',
      label: 'Duyệt tài khoản',
      icon: <UserCheck className="h-5 w-5" />,
      count: pendingAccountsCount,
    },
    {
      id: 'students',
      label: 'Bảng điểm khối 7',
      icon: <Users className="h-5 w-5" />,
      count: classRoster.length,
    },
    {
      id: 'leaderboard',
      label: 'Bảng xếp hạng khối 7',
      icon: <Trophy className="h-5 w-5" />,
    },
    {
      id: 'announcements',
      label: 'Thông báo khối 7',
      icon: <Bell className="h-5 w-5" />,
      count: announcements.length,
    },
  ];

  const openEditCh7Modal = (lesson: Chapter7Lesson) => {
    setEditingCh7Id(lesson.id);
    setYtInput(lesson.youtubeId ? `https://www.youtube.com/watch?v=${lesson.youtubeId}` : '');
    setYtStatusMessage(null);
    setYtError(null);
    setNewQPrompt('');
    setNewQOptA('');
    setNewQOptB('');
    setNewQOptC('');
    setNewQOptD('');
    setNewQCorrect(0);
    setNewQExplanation('');
    setNewQErrors({});
    setNewQSuccess(null);
  };

  const handleSaveYoutubeLink = (event: FormEvent) => {
    event.preventDefault();
    if (!editingCh7Lesson) return;

    const extracted = extractYouTubeId(ytInput);
    if (!extracted) {
      setYtError(
        'Đường dẫn hoặc mã ID YouTube chưa hợp lệ. Hãy dán link dạng https://www.youtube.com/watch?v=... hoặc mã 11 ký tự.',
      );
      setYtStatusMessage(null);
      return;
    }

    setYtError(null);
    updateChapter7Youtube(editingCh7Lesson.id, extracted);
    setYtStatusMessage(`Đã cập nhật video thành công (ID: ${extracted}).`);
  };

  const handleAddCh7Question = (event: FormEvent) => {
    event.preventDefault();
    if (!editingCh7Lesson) return;

    const options = [newQOptA, newQOptB, newQOptC, newQOptD];
    const validation = validateChapter7QuestionInput({
      question: newQPrompt,
      options,
      correctAnswer: newQCorrect,
      explanation: newQExplanation,
    });

    if (!validation.valid) {
      setNewQErrors(validation.errors);
      setNewQSuccess(null);
      return;
    }

    addChapter7Question(editingCh7Lesson.id, {
      level: newQLevel,
      question: newQPrompt.trim(),
      options: options.map((o) => o.trim()),
      correctAnswer: newQCorrect,
      explanation: newQExplanation.trim(),
    });

    setNewQPrompt('');
    setNewQOptA('');
    setNewQOptB('');
    setNewQOptC('');
    setNewQOptD('');
    setNewQCorrect(0);
    setNewQExplanation('');
    setNewQErrors({});
    setNewQSuccess('Đã thêm câu hỏi mới vào Tab Ôn tập nhanh của bài học.');
  };

  const handleCreateLesson = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateLessonInput({
      title: lessonTitle,
      summary: lessonSummary,
      durationMinutes: Number(lessonDuration),
      takeawaysText: lessonTakeaways,
    });

    if (!validation.valid) {
      setLessonErrors(validation.errors);
      return;
    }

    const parsedTakeaways = lessonTakeaways
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    addLesson({
      title: lessonTitle,
      subject: lessonSubject,
      grade: 7,
      durationMinutes: Number(lessonDuration),
      summary: lessonSummary,
      keyFormula: lessonFormula,
      keyTakeaways: parsedTakeaways,
      experimentNote: lessonExperiment,
      authorName: user.fullName,
    });

    setLessonTitle('');
    setLessonSummary('');
    setLessonFormula('');
    setLessonTakeaways('');
    setLessonExperiment('');
    setLessonErrors({});
    setLessonModalOpen(false);
  };

  const handleCreateAnnouncement = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateAnnouncementInput({
      title: annTitle,
      content: annContent,
    });

    if (!validation.valid) {
      setAnnErrors(validation.errors);
      return;
    }

    addAnnouncement({
      title: annTitle,
      content: annContent,
      category: annCategory,
      priority: annPriority,
      authorName: user.fullName,
    });

    setAnnTitle('');
    setAnnContent('');
    setAnnErrors({});
    setAnnModalOpen(false);
  };

  const handleCreateQuiz = (event: FormEvent) => {
    event.preventDefault();
    if (
      quizTitle.trim().length < 5 ||
      quizPrompt.trim().length < 8 ||
      !quizOptionA.trim() ||
      !quizOptionB.trim() ||
      !quizOptionC.trim()
    ) {
      setQuizFormError(
        'Vui lòng nhập đầy đủ tiêu đề đề kiểm tra, câu hỏi và 3 phương án lựa chọn.',
      );
      return;
    }

    addQuiz({
      title: quizTitle,
      subject: quizSubject,
      grade: 7,
      durationMinutes: 10,
      questions: [
        {
          prompt: quizPrompt.trim(),
          options: [quizOptionA.trim(), quizOptionB.trim(), quizOptionC.trim()],
          correctIndex: quizCorrectIndex,
          explanation:
            quizExplanation.trim() ||
            'Ôn lại phần kiến thức trọng tâm trong bài giảng tương ứng.',
        },
      ],
    });

    setQuizTitle('');
    setQuizPrompt('');
    setQuizOptionA('');
    setQuizOptionB('');
    setQuizOptionC('');
    setQuizExplanation('');
    setQuizCorrectIndex(0);
    setQuizFormError(null);
    setQuizModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-sky-50/70">
      <Navbar
        navItems={navItems}
        activeTab={activeTab}
        onSelectTab={(id) => setActiveTab(id as TeacherTab)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
        <Sidebar
          user={user}
          items={sidebarItems}
          activeTab={activeTab}
          onSelectTab={(id) => setActiveTab(id as TeacherTab)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 min-w-0 space-y-8">
          {/* Class Overview Card */}
          <Card padding="lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-sky-100">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-sky-700">
                  Bảng điều khiển giáo viên · {user.className}
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Xin chào {user.fullName}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setPasswordModalOpen(true)}
                  aria-label="Đổi mật khẩu tài khoản Quản lý"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>Đổi mật khẩu</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetDemoData}
                  aria-label="Khôi phục dữ liệu mẫu"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Đặt lại dữ liệu mẫu</span>
                </Button>
              </div>
            </div>

            {/* 4-column tabular KPI strip (Grade 7 focus) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
              <div>
                <p className="text-sm text-slate-600">Bài giảng Chương VII</p>
                <p
                  className="mt-1 text-3xl font-bold font-mono tabular-nums text-sky-700"
                  data-testid="teacher-ch7-count"
                >
                  {chapter7Lessons.length}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Ngân hàng câu hỏi 7</p>
                <p
                  className="mt-1 text-3xl font-bold font-mono tabular-nums text-slate-900"
                  data-testid="teacher-ch7-questions-count"
                >
                  {totalQuestionBankCount}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Học sinh khối 7 duyệt</p>
                <p
                  className="mt-1 text-3xl font-bold font-mono tabular-nums text-emerald-700"
                  data-testid="teacher-approved-students-count"
                >
                  {classRoster.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('approvals')}
                className="text-left group rounded-xl -m-2 p-2 hover:bg-amber-50/70 transition-colors"
                aria-label="Mở danh sách tài khoản chờ duyệt"
              >
                <p className="text-sm text-slate-600 group-hover:text-amber-900">
                  Tài khoản chờ duyệt
                </p>
                <p
                  className="mt-1 text-3xl font-bold font-mono tabular-nums text-amber-700"
                  data-testid="teacher-pending-count"
                >
                  {pendingAccountsCount}
                </p>
              </button>
            </div>
          </Card>

          {/* TAB 1: MANAGE LESSONS */}
          {activeTab === 'lessons' && (
            <div className="space-y-10">
              {/* SECTION A: CHAPTER 7 (12 LESSONS WITH EDIT YOUTUBE / ADD QUESTION) */}
              <section
                aria-labelledby="teacher-ch7-heading"
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h2
                    id="teacher-ch7-heading"
                    className="text-2xl font-bold text-slate-900"
                  >
                    {CHAPTER7_META.chapterCode}: {CHAPTER7_META.chapterTitle}
                  </h2>
                  <p className="text-base text-slate-600">
                    Thầy cô có thể cập nhật trực tiếp đường dẫn YouTube hoặc bổ sung câu hỏi ôn tập cho từng bài (Bài 21 – Bài 32).
                  </p>
                </div>

                <div className="space-y-3.5" data-testid="teacher-ch7-list">
                  {chapter7Lessons.map((lesson) => {
                    const isLab = lesson.category === 'Thực hành';
                    return (
                      <Card key={lesson.id} padding="md">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="flex items-start gap-4 min-w-0">
                            {isLab ? (
                              <MicroscopeIllustration className="w-12 h-12 shrink-0" />
                            ) : (
                              <LeafIllustration className="w-12 h-12 shrink-0" />
                            )}
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                                <span className="font-semibold text-sky-700">
                                  {lesson.category}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">
                                  YouTube ID: {lesson.youtubeId || 'Chưa gắn'}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">
                                  {lesson.reviewQuestions.length} câu ôn tập
                                </span>
                              </div>
                              <h3 className="text-lg font-bold text-slate-900 leading-snug">
                                {lesson.title}
                              </h3>
                            </div>
                          </div>

                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => openEditCh7Modal(lesson)}
                            aria-label={`Sửa link YouTube và thêm câu hỏi cho ${lesson.title}`}
                            className="self-start lg:self-center"
                          >
                            <Edit3 className="h-4 w-4" aria-hidden="true" />
                            <span>Sửa link YouTube / Thêm câu hỏi</span>
                          </Button>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </section>

              {/* SECTION B: GENERAL LESSONS */}
              <section
                aria-labelledby="teacher-lessons-heading"
                className="space-y-5 pt-4 border-t border-sky-200/70"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2
                      id="teacher-lessons-heading"
                      className="text-2xl font-bold text-slate-900"
                    >
                      Bài giảng chuyên đề mở rộng
                    </h2>
                    <p className="text-base text-slate-600 mt-0.5">
                      Bài giảng mới sẽ hiển thị ngay lập tức trong mục Chuyên đề khác của học sinh.
                    </p>
                  </div>
                  <Button
                    variant="accent"
                    onClick={() => setLessonModalOpen(true)}
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Tạo bài giảng mới</span>
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {lessons.map((lesson) => (
                    <Card
                      key={lesson.id}
                      padding="none"
                      className="overflow-hidden flex flex-col"
                    >
                      <LessonCoverImage
                        illustrationKey={lesson.illustrationKey}
                        subject={lesson.subject}
                        title={lesson.title}
                      />
                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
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
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {lesson.updatedAt}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-slate-900 leading-snug">
                            {lesson.title}
                          </h3>
                          <p className="text-base text-slate-600 leading-relaxed line-clamp-2">
                            {lesson.summary}
                          </p>
                        </div>

                        <div className="pt-2 flex items-center justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteLesson(lesson.id)}
                            aria-label={`Xóa bài giảng ${lesson.title}`}
                            className="text-rose-700 hover:bg-rose-50 hover:text-rose-800"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                            <span>Xóa bài</span>
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: MANAGE QUIZZES */}
          {activeTab === 'quizzes' && (
            <section
              aria-labelledby="teacher-quizzes-heading"
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2
                    id="teacher-quizzes-heading"
                    className="text-2xl font-bold text-slate-900"
                  >
                    Ngân hàng bài kiểm tra nhanh
                  </h2>
                  <p className="text-base text-slate-600 mt-0.5">
                    Quản lý câu hỏi trắc nghiệm và đáp án chấm tự động thang điểm 10.
                  </p>
                </div>
                <Button variant="accent" onClick={() => setQuizModalOpen(true)}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Tạo bài kiểm tra</span>
                </Button>
              </div>

              <div className="space-y-4">
                {quizzes.map((quiz) => (
                  <Card key={quiz.id} padding="md">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <SubjectIllustration
                          subject={quiz.subject}
                          className="w-12 h-12 shrink-0"
                        />
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                            <span className="font-semibold text-sky-700">
                              {quiz.subject}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>Lớp {quiz.grade}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {quiz.questions.length} câu hỏi
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {quiz.durationMinutes} phút
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-slate-900">
                            {quiz.title}
                          </h3>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteQuiz(quiz.id)}
                        aria-label={`Xóa bài kiểm tra ${quiz.title}`}
                        className="text-rose-700 hover:bg-rose-50 hover:text-rose-800 self-end sm:self-center"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                        <span>Xóa đề</span>
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* TAB 3: ANNOUNCEMENTS */}
          {activeTab === 'announcements' && (
            <section
              aria-labelledby="teacher-announcements-heading"
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2
                    id="teacher-announcements-heading"
                    className="text-2xl font-bold text-slate-900"
                  >
                    Thông báo lớp học
                  </h2>
                  <p className="text-base text-slate-600 mt-0.5">
                    Gửi dặn dò chuẩn bị dụng cụ thí nghiệm và lịch kiểm tra cho cả lớp.
                  </p>
                </div>
                <Button variant="accent" onClick={() => setAnnModalOpen(true)}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Đăng thông báo mới</span>
                </Button>
              </div>

              <div className="space-y-4">
                {announcements.map((ann) => (
                  <Card key={ann.id} padding="md">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-2 max-w-3xl">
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
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">
                          {ann.title}
                        </h3>
                        <p className="text-base text-slate-700 leading-relaxed">
                          {ann.content}
                        </p>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteAnnouncement(ann.id)}
                        aria-label={`Xóa thông báo ${ann.title}`}
                        className="text-rose-700 hover:bg-rose-50 hover:text-rose-800 shrink-0 self-end sm:self-start"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                        <span>Xóa</span>
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* TAB 4: ACCOUNT APPROVALS */}
          {activeTab === 'approvals' && <TeacherAccountApproval />}

          {/* TAB 5: GRADE 7 STUDENT PROGRESS & GRADEBOOK */}
          {activeTab === 'students' && (
            <section
              aria-labelledby="teacher-students-heading"
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2
                    id="teacher-students-heading"
                    className="text-2xl font-bold text-slate-900"
                  >
                    Bảng điểm &amp; tiến độ học sinh khối 7
                  </h2>
                  <p className="text-base text-slate-600 mt-0.5">
                    Chỉ hiển thị học sinh các lớp khối 7 đã được duyệt · Đồng bộ trực tiếp với điểm XP và Streak.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <label htmlFor="teacher-roster-class" className="sr-only">
                      Lọc theo lớp khối 7
                    </label>
                    <select
                      id="teacher-roster-class"
                      value={rosterClassFilter}
                      onChange={(e) => setRosterClassFilter(e.target.value)}
                      className="min-h-[44px] appearance-none pl-4 pr-10 rounded-xl border border-sky-200 bg-white text-sm font-semibold text-slate-800"
                    >
                      <option value="Tất cả khối 7">Tất cả khối 7</option>
                      {GRADE_7_CLASSES.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="h-4 w-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setActiveTab('leaderboard')}
                  >
                    <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
                    <span>Xem Bảng xếp hạng</span>
                  </Button>
                </div>
              </div>

              <Card padding="none" className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-sky-100 bg-sky-50/70 text-sm font-semibold text-slate-700">
                        <th className="py-4 px-6">Học sinh</th>
                        <th className="py-4 px-4">Lớp</th>
                        <th className="py-4 px-4">Bài đã học</th>
                        <th className="py-4 px-4">Điểm XP</th>
                        <th className="py-4 px-4">Streak</th>
                        <th className="py-4 px-4">Điểm TB</th>
                        <th className="py-4 px-4">Đánh giá</th>
                        <th className="py-4 px-6">Hoạt động</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sky-100 text-[15px]">
                      {filteredRoster.length === 0 ? (
                        <tr>
                          <td
                            colSpan={8}
                            className="py-8 px-6 text-center text-slate-500"
                          >
                            Chưa có học sinh đã duyệt trong lớp này.
                          </td>
                        </tr>
                      ) : (
                        filteredRoster.map((student) => {
                          const completedValid = student.completedLessonIds.filter(
                            (id) => allLessonIds.includes(id),
                          ).length;
                          const status = classifyStudentPerformance(
                            student.averageScore10,
                          );
                          const statusColor =
                            status.tone === 'good'
                              ? 'text-emerald-700'
                              : status.tone === 'ok'
                                ? 'text-sky-700'
                                : status.tone === 'support'
                                  ? 'text-orange-700'
                                  : 'text-slate-500';

                          return (
                            <tr key={student.id} className="hover:bg-sky-50/40">
                              <td className="py-4 px-6">
                                <div className="flex items-center gap-3">
                                  <StudentAvatar
                                    name={student.fullName}
                                    initials={student.avatarInitials ?? 'HS'}
                                    avatarUrl={student.avatarUrl}
                                    size="sm"
                                  />
                                  <span className="font-semibold text-slate-900">
                                    {student.fullName}
                                  </span>
                                </div>
                              </td>
                              <td className="py-4 px-4 text-slate-600 font-medium">
                                {student.className}
                              </td>
                              <td className="py-4 px-4 font-mono tabular-nums text-slate-800">
                                {completedValid} / {allLessonIds.length}
                              </td>
                              <td className="py-4 px-4 font-mono tabular-nums font-bold text-orange-600">
                                {student.trainingPoints ?? 0} XP
                              </td>
                              <td className="py-4 px-4 font-mono tabular-nums font-semibold text-emerald-700">
                                <span className="inline-flex items-center gap-1">
                                  <Flame
                                    className="h-4 w-4 text-orange-500"
                                    aria-hidden="true"
                                  />
                                  {student.streak ?? 0} ngày
                                </span>
                              </td>
                              <td className="py-4 px-4 font-mono tabular-nums font-semibold text-slate-900">
                                {student.averageScore10 !== null
                                  ? student.averageScore10.toFixed(1)
                                  : '—'}
                              </td>
                              <td className={`py-4 px-4 font-semibold ${statusColor}`}>
                                {status.label}
                              </td>
                              <td className="py-4 px-6 text-slate-600">
                                {student.lastActive}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            </section>
          )}

          {/* TAB 6: GRADE 7 LEADERBOARD (TEACHER QUICK VIEW) */}
          {activeTab === 'leaderboard' && (
            <Grade7Leaderboard viewerRole="teacher" />
          )}
        </main>
      </div>

      {/* EDIT CHAPTER 7 YOUTUBE LINK & REVIEW QUESTIONS MODAL */}
      <Modal
        isOpen={Boolean(editingCh7Lesson)}
        onClose={() => setEditingCh7Id(null)}
        title={editingCh7Lesson ? `Sửa video & câu hỏi — ${editingCh7Lesson.title}` : ''}
        subtitle="Mọi thay đổi được lưu ngay vào bộ nhớ hệ thống và hiển thị tức thì cho học sinh."
        size="xl"
        footer={
          <Button variant="secondary" onClick={() => setEditingCh7Id(null)}>
            Đóng lại
          </Button>
        }
      >
        {editingCh7Lesson && (
          <div className="space-y-8">
            {/* Part 1: YouTube Link Editor */}
            <form
              onSubmit={handleSaveYoutubeLink}
              noValidate
              className="space-y-4 pb-6 border-b border-sky-100"
            >
              <div className="flex items-center gap-2">
                <Video className="h-5 w-5 text-sky-600" aria-hidden="true" />
                <h3 className="text-lg font-bold text-slate-900">
                  1. Cập nhật link / mã ID Video YouTube
                </h3>
              </div>

              <div>
                <label
                  htmlFor="edit-ch7-youtube"
                  className="block text-sm font-semibold text-slate-700 mb-1.5"
                >
                  Đường dẫn YouTube hoặc mã ID (11 ký tự)
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="edit-ch7-youtube"
                    type="text"
                    value={ytInput}
                    onChange={(e) => setYtInput(e.target.value)}
                    placeholder="Ví dụ: https://www.youtube.com/watch?v=rqd6Rp-noL0 hoặc rqd6Rp-noL0"
                    className="flex-1 min-h-[46px] px-4 rounded-xl border border-sky-200 text-base font-mono"
                  />
                  <Button type="submit" variant="primary">
                    Lưu link YouTube
                  </Button>
                </div>
                {ytError && (
                  <p className="mt-2 text-sm text-rose-600" role="alert">
                    {ytError}
                  </p>
                )}
                {ytStatusMessage && (
                  <p
                    className="mt-2 text-sm font-semibold text-emerald-700 flex items-center gap-1.5"
                    data-testid="youtube-update-success"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {ytStatusMessage}
                  </p>
                )}
              </div>
            </form>

            {/* Part 2: Existing Review Questions */}
            <div className="space-y-3 pb-6 border-b border-sky-100">
              <h3 className="text-lg font-bold text-slate-900">
                2. Câu hỏi ôn tập hiện có ({editingCh7Lesson.reviewQuestions.length} câu)
              </h3>
              <ul className="space-y-2.5">
                {editingCh7Lesson.reviewQuestions.map((q, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl bg-sky-50/70 border border-sky-100 px-4 py-3 flex items-start justify-between gap-3"
                  >
                    <div className="text-sm text-slate-800 space-y-1">
                      <p className="font-semibold">
                        Câu {idx + 1} ({q.level}): {q.question}
                      </p>
                      <p className="text-slate-600">
                        Đáp án đúng:{' '}
                        <span className="font-semibold text-emerald-700">
                          {String.fromCharCode(65 + q.correctAnswer)}.{' '}
                          {q.options[q.correctAnswer]}
                        </span>
                      </p>
                    </div>
                    {editingCh7Lesson.reviewQuestions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => deleteChapter7Question(editingCh7Lesson.id, idx)}
                        aria-label={`Xóa câu hỏi số ${idx + 1}`}
                        className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Part 3: Add New Review Question */}
            <form
              onSubmit={handleAddCh7Question}
              noValidate
              className="space-y-4"
            >
              <h3 className="text-lg font-bold text-slate-900">
                3. Thêm câu hỏi trắc nghiệm mới
              </h3>

              {newQSuccess && (
                <div
                  className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-800"
                  data-testid="question-added-success"
                >
                  {newQSuccess}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="ch7-new-q-prompt"
                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                  >
                    Nội dung câu hỏi
                  </label>
                  <input
                    id="ch7-new-q-prompt"
                    type="text"
                    value={newQPrompt}
                    onChange={(e) => setNewQPrompt(e.target.value)}
                    placeholder="Nhập câu hỏi trắc nghiệm KHTN 7..."
                    className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 text-base"
                  />
                  {newQErrors.question && (
                    <p className="mt-1 text-sm text-rose-600" role="alert">
                      {newQErrors.question}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="ch7-new-q-level"
                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                  >
                    Mức độ nhận thức
                  </label>
                  <select
                    id="ch7-new-q-level"
                    value={newQLevel}
                    onChange={(e) =>
                      setNewQLevel(
                        e.target.value as 'Nhận biết' | 'Thông hiểu' | 'Vận dụng',
                      )
                    }
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-sky-200 text-base bg-white"
                  >
                    <option value="Nhận biết">Nhận biết</option>
                    <option value="Thông hiểu">Thông hiểu</option>
                    <option value="Vận dụng">Vận dụng</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="ch7-opt-a"
                    className="block text-sm font-semibold text-slate-700 mb-1"
                  >
                    Phương án A
                  </label>
                  <input
                    id="ch7-opt-a"
                    type="text"
                    value={newQOptA}
                    onChange={(e) => setNewQOptA(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-sky-200 text-base"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ch7-opt-b"
                    className="block text-sm font-semibold text-slate-700 mb-1"
                  >
                    Phương án B
                  </label>
                  <input
                    id="ch7-opt-b"
                    type="text"
                    value={newQOptB}
                    onChange={(e) => setNewQOptB(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-sky-200 text-base"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ch7-opt-c"
                    className="block text-sm font-semibold text-slate-700 mb-1"
                  >
                    Phương án C
                  </label>
                  <input
                    id="ch7-opt-c"
                    type="text"
                    value={newQOptC}
                    onChange={(e) => setNewQOptC(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-sky-200 text-base"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ch7-opt-d"
                    className="block text-sm font-semibold text-slate-700 mb-1"
                  >
                    Phương án D
                  </label>
                  <input
                    id="ch7-opt-d"
                    type="text"
                    value={newQOptD}
                    onChange={(e) => setNewQOptD(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-sky-200 text-base"
                  />
                </div>
              </div>
              {newQErrors.options && (
                <p className="text-sm text-rose-600" role="alert">
                  {newQErrors.options}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="ch7-new-q-correct"
                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                  >
                    Đáp án đúng
                  </label>
                  <select
                    id="ch7-new-q-correct"
                    value={newQCorrect}
                    onChange={(e) => setNewQCorrect(Number(e.target.value))}
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-sky-200 text-base bg-white"
                  >
                    <option value={0}>Đáp án A</option>
                    <option value={1}>Đáp án B</option>
                    <option value={2}>Đáp án C</option>
                    <option value={3}>Đáp án D</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="ch7-new-q-explanation"
                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                  >
                    Giải thích ngắn gọn (1–2 dòng)
                  </label>
                  <input
                    id="ch7-new-q-explanation"
                    type="text"
                    value={newQExplanation}
                    onChange={(e) => setNewQExplanation(e.target.value)}
                    placeholder="Giải thích vì sao đáp án đó đúng..."
                    className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 text-base"
                  />
                  {newQErrors.explanation && (
                    <p className="mt-1 text-sm text-rose-600" role="alert">
                      {newQErrors.explanation}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex justify-end">
                <Button type="submit" variant="accent">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Thêm câu hỏi vào bài học</span>
                </Button>
              </div>
            </form>
          </div>
        )}
      </Modal>

      {/* CREATE GENERAL LESSON MODAL */}
      <Modal
        isOpen={lessonModalOpen}
        onClose={() => setLessonModalOpen(false)}
        title="Tạo bài giảng Khoa học tự nhiên mới"
        subtitle="Viết ngắn gọn, rõ ý để học sinh THCS dễ đọc và dễ ghi nhớ."
        size="lg"
      >
        <form onSubmit={handleCreateLesson} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="new-lesson-title"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Tiêu đề bài giảng
            </label>
            <input
              id="new-lesson-title"
              type="text"
              value={lessonTitle}
              onChange={(e) => setLessonTitle(e.target.value)}
              placeholder="Ví dụ: Tốc độ chuyển động và đồ thị quãng đường"
              className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 text-base"
            />
            {lessonErrors.title && (
              <p className="mt-1 text-sm text-rose-600" role="alert">
                {lessonErrors.title}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="new-lesson-subject"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Phân môn
              </label>
              <select
                id="new-lesson-subject"
                value={lessonSubject}
                onChange={(e) => setLessonSubject(e.target.value as SubjectArea)}
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-sky-200 text-base bg-white"
              >
                <option value="Sinh học">Sinh học</option>
                <option value="Hóa học">Hóa học</option>
                <option value="Vật lí">Vật lí</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="new-lesson-grade"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Khối lớp
              </label>
              <input
                id="new-lesson-grade"
                type="text"
                value="Khối 7"
                readOnly
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-sky-200 text-base bg-sky-50/70 text-slate-700 font-semibold"
              />
            </div>
            <div>
              <label
                htmlFor="new-lesson-duration"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Thời lượng (phút)
              </label>
              <input
                id="new-lesson-duration"
                type="number"
                min={5}
                max={90}
                value={lessonDuration}
                onChange={(e) => setLessonDuration(Number(e.target.value))}
                className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 text-base font-mono"
              />
              {lessonErrors.durationMinutes && (
                <p className="mt-1 text-sm text-rose-600" role="alert">
                  {lessonErrors.durationMinutes}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="new-lesson-summary"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Tóm tắt ngắn gọn
            </label>
            <textarea
              id="new-lesson-summary"
              rows={2}
              value={lessonSummary}
              onChange={(e) => setLessonSummary(e.target.value)}
              placeholder="Mô tả nội dung chính học sinh sẽ khám phá trong bài này..."
              className="w-full p-3.5 rounded-xl border border-sky-200 text-base"
            />
            {lessonErrors.summary && (
              <p className="mt-1 text-sm text-rose-600" role="alert">
                {lessonErrors.summary}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="new-lesson-formula"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Công thức / Kiến thức trọng tâm (không bắt buộc)
            </label>
            <input
              id="new-lesson-formula"
              type="text"
              value={lessonFormula}
              onChange={(e) => setLessonFormula(e.target.value)}
              placeholder="Ví dụ: v = s / t (đơn vị: m/s hoặc km/h)"
              className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 text-base font-mono"
            />
          </div>

          <div>
            <label
              htmlFor="new-lesson-takeaways"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Các ý chính cần ghi nhớ (mỗi dòng 1 ý)
            </label>
            <textarea
              id="new-lesson-takeaways"
              rows={3}
              value={lessonTakeaways}
              onChange={(e) => setLessonTakeaways(e.target.value)}
              placeholder={'Ý chính 1\nÝ chính 2'}
              className="w-full p-3.5 rounded-xl border border-sky-200 text-base"
            />
            {lessonErrors.takeawaysText && (
              <p className="mt-1 text-sm text-rose-600" role="alert">
                {lessonErrors.takeawaysText}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="new-lesson-experiment"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Gợi ý thực hành / Quan sát
            </label>
            <input
              id="new-lesson-experiment"
              type="text"
              value={lessonExperiment}
              onChange={(e) => setLessonExperiment(e.target.value)}
              placeholder="Ví dụ: Dùng đồng hồ bấm giờ đo tốc độ đi bộ 10 mét ngoài sân trường."
              className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 text-base"
            />
          </div>

          <div className="pt-3 flex items-center justify-end gap-3">
            <Button
              variant="secondary"
              onClick={() => setLessonModalOpen(false)}
            >
              Hủy
            </Button>
            <Button type="submit" variant="primary">
              Lưu và xuất bản bài giảng
            </Button>
          </div>
        </form>
      </Modal>

      {/* CREATE ANNOUNCEMENT MODAL */}
      <Modal
        isOpen={annModalOpen}
        onClose={() => setAnnModalOpen(false)}
        title="Đăng thông báo lớp học mới"
        subtitle="Thông báo sẽ hiển thị ngay trong mục Thông báo của học sinh."
        size="md"
      >
        <form onSubmit={handleCreateAnnouncement} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="new-ann-title"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Tiêu đề thông báo
            </label>
            <input
              id="new-ann-title"
              type="text"
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
              placeholder="Ví dụ: Dặn dò tiết thực hành Hóa học thứ Sáu"
              className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 text-base"
            />
            {annErrors.title && (
              <p className="mt-1 text-sm text-rose-600" role="alert">
                {annErrors.title}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="new-ann-category"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Phân loại
              </label>
              <select
                id="new-ann-category"
                value={annCategory}
                onChange={(e) =>
                  setAnnCategory(
                    e.target.value as 'Lịch học' | 'Thực hành' | 'Kiểm tra',
                  )
                }
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-sky-200 text-base bg-white"
              >
                <option value="Thực hành">Thực hành</option>
                <option value="Kiểm tra">Kiểm tra</option>
                <option value="Lịch học">Lịch học</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="new-ann-priority"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Mức độ
              </label>
              <select
                id="new-ann-priority"
                value={annPriority}
                onChange={(e) =>
                  setAnnPriority(e.target.value as AnnouncementPriority)
                }
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-sky-200 text-base bg-white"
              >
                <option value="Quan trọng">Quan trọng</option>
                <option value="Thường">Thường</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="new-ann-content"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Nội dung chi tiết
            </label>
            <textarea
              id="new-ann-content"
              rows={4}
              value={annContent}
              onChange={(e) => setAnnContent(e.target.value)}
              placeholder="Nhập lời nhắn rõ ràng, ngắn gọn cho học sinh..."
              className="w-full p-3.5 rounded-xl border border-sky-200 text-base"
            />
            {annErrors.content && (
              <p className="mt-1 text-sm text-rose-600" role="alert">
                {annErrors.content}
              </p>
            )}
          </div>

          <div className="pt-3 flex items-center justify-end gap-3">
            <Button variant="secondary" onClick={() => setAnnModalOpen(false)}>
              Hủy
            </Button>
            <Button type="submit" variant="primary">
              Đăng thông báo
            </Button>
          </div>
        </form>
      </Modal>

      {/* CREATE QUIZ MODAL */}
      <Modal
        isOpen={quizModalOpen}
        onClose={() => setQuizModalOpen(false)}
        title="Tạo bài kiểm tra nhanh"
        subtitle="Thêm câu hỏi trắc nghiệm mới kèm lời giải thích cho học sinh."
        size="lg"
      >
        <form onSubmit={handleCreateQuiz} noValidate className="space-y-4">
          {quizFormError && (
            <div
              role="alert"
              className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-700"
            >
              {quizFormError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="new-quiz-title"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Tên bài kiểm tra
              </label>
              <input
                id="new-quiz-title"
                type="text"
                value={quizTitle}
                onChange={(e) => setQuizTitle(e.target.value)}
                placeholder="Ví dụ: Kiểm tra 10 phút: Tốc độ & Âm thanh"
                className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 text-base"
              />
            </div>
            <div>
              <label
                htmlFor="new-quiz-subject"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Phân môn
              </label>
              <select
                id="new-quiz-subject"
                value={quizSubject}
                onChange={(e) => setQuizSubject(e.target.value as SubjectArea)}
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-sky-200 text-base bg-white"
              >
                <option value="Vật lí">Vật lí</option>
                <option value="Hóa học">Hóa học</option>
                <option value="Sinh học">Sinh học</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="new-quiz-grade"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Khối lớp
              </label>
              <input
                id="new-quiz-grade"
                type="text"
                value="Khối 7"
                readOnly
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-sky-200 text-base bg-sky-50/70 text-slate-700 font-semibold"
              />
            </div>
            <div>
              <label
                htmlFor="new-quiz-correct"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Đáp án đúng
              </label>
              <select
                id="new-quiz-correct"
                value={quizCorrectIndex}
                onChange={(e) => setQuizCorrectIndex(Number(e.target.value))}
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-sky-200 text-base bg-white"
              >
                <option value={0}>Đáp án A</option>
                <option value={1}>Đáp án B</option>
                <option value={2}>Đáp án C</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="new-quiz-prompt"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Nội dung câu hỏi
            </label>
            <input
              id="new-quiz-prompt"
              type="text"
              value={quizPrompt}
              onChange={(e) => setQuizPrompt(e.target.value)}
              placeholder="Ví dụ: Đơn vị đo tốc độ trong hệ SI là gì?"
              className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 text-base"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="new-quiz-opt-a"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Đáp án A
              </label>
              <input
                id="new-quiz-opt-a"
                type="text"
                value={quizOptionA}
                onChange={(e) => setQuizOptionA(e.target.value)}
                placeholder="m/s"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-sky-200 text-base"
              />
            </div>
            <div>
              <label
                htmlFor="new-quiz-opt-b"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Đáp án B
              </label>
              <input
                id="new-quiz-opt-b"
                type="text"
                value={quizOptionB}
                onChange={(e) => setQuizOptionB(e.target.value)}
                placeholder="kg"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-sky-200 text-base"
              />
            </div>
            <div>
              <label
                htmlFor="new-quiz-opt-c"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Đáp án C
              </label>
              <input
                id="new-quiz-opt-c"
                type="text"
                value={quizOptionC}
                onChange={(e) => setQuizOptionC(e.target.value)}
                placeholder="Newton"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-sky-200 text-base"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="new-quiz-explanation"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Giải thích ngắn gọn sau khi học sinh nộp bài
            </label>
            <input
              id="new-quiz-explanation"
              type="text"
              value={quizExplanation}
              onChange={(e) => setQuizExplanation(e.target.value)}
              placeholder="Đơn vị chuẩn của tốc độ là mét trên giây (m/s)."
              className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 text-base"
            />
          </div>

          <div className="pt-3 flex items-center justify-end gap-3">
            <Button variant="secondary" onClick={() => setQuizModalOpen(false)}>
              Hủy
            </Button>
            <Button type="submit" variant="primary">
              Lưu đề kiểm tra
            </Button>
          </div>
        </form>
      </Modal>

      <TeacherPasswordModal
        isOpen={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
      />
    </div>
  );
}
