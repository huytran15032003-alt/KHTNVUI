import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Beaker,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Expand,
  ExternalLink,
  FlaskConical,
  Lightbulb,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';
import { Chapter7Diagram } from './Chapter7Diagrams.jsx';
import { Modal } from './Modal';
import { CHAPTER7_META } from '../data/chapter7Data.js';
import { gradeChapter7Review } from '../utils/lmsLogic';

const TABS = [
  { id: 'video', label: '1. Video bài giảng', icon: PlayCircle },
  { id: 'knowledge', label: '2. Kiến thức trọng tâm', icon: BookOpen },
  { id: 'experiment', label: '3. Ảnh & Thí nghiệm', icon: FlaskConical },
  { id: 'review', label: '4. Ôn tập nhanh', icon: ClipboardCheck },
];

const TONE_STYLES = {
  sky: 'bg-sky-50 border-sky-200 text-sky-900',
  emerald: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  amber: 'bg-amber-50 border-amber-200 text-amber-900',
};

/**
 * @param {{
 *   lesson: import('../types/lms').Chapter7Lesson;
 *   isCompleted?: boolean;
 *   previousAttempt?: import('../types/lms').Chapter7ReviewAttempt | null;
 *   onToggleComplete?: (lessonId: string) => void;
 *   onSubmitReview?: (lessonId: string, answers: Record<number, number>, grading: import('../utils/lmsLogic').Chapter7ReviewGrading) => void;
 *   onBack?: () => void;
 *   onSelectAdjacentLesson?: (direction: 'prev' | 'next') => void;
 *   hasPrev?: boolean;
 *   hasNext?: boolean;
 * }} props
 */
export function LessonDetail({
  lesson,
  isCompleted = false,
  previousAttempt = null,
  onToggleComplete,
  onSubmitReview,
  onBack,
  onSelectAdjacentLesson,
  hasPrev = false,
  hasNext = false,
}) {
  const [activeTab, setActiveTab] = useState('video');
  const [zoomedImage, setZoomedImage] = useState(null);
  const [activeExperimentSlot, setActiveExperimentSlot] = useState('primary');

  // Mini-quiz state
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [reviewError, setReviewError] = useState(null);
  const [reviewResult, setReviewResult] = useState(null);

  useEffect(() => {
    setActiveTab('video');
    setZoomedImage(null);
    setActiveExperimentSlot('primary');
    setSelectedAnswers({});
    setReviewError(null);
    setReviewResult(null);
  }, [lesson.id]);

  const activeExperiment =
    activeExperimentSlot === 'secondary' && lesson.secondaryExperimentModel
      ? lesson.secondaryExperimentModel
      : lesson.experimentModel;

  const handleCheckAnswers = () => {
    const unanswered = lesson.reviewQuestions.filter(
      (_, idx) => typeof selectedAnswers[idx] !== 'number',
    ).length;

    if (unanswered > 0) {
      setReviewError(
        `Em còn ${unanswered} câu chưa chọn đáp án. Hãy chọn đủ tất cả các câu rồi bấm "Kiểm tra" nhé.`,
      );
      return;
    }

    setReviewError(null);
    const previousBestCorrect = previousAttempt?.bestCorrectCount ?? 0;
    const graded = gradeChapter7Review(
      lesson.reviewQuestions,
      selectedAnswers,
      previousBestCorrect,
      CHAPTER7_META.pointsPerCorrectAnswer,
    );

    setReviewResult(graded);
    if (onSubmitReview) {
      onSubmitReview(lesson.id, selectedAnswers, graded);
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setReviewError(null);
    setReviewResult(null);
  };

  const youtubeEmbedUrl = lesson.youtubeId
    ? `https://www.youtube.com/embed/${lesson.youtubeId}?rel=0`
    : null;

  return (
    <div className="space-y-6" data-testid="lesson-detail-view">
      {/* Top breadcrumb & quick navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button variant="secondary" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay lại kho bài giảng</span>
        </Button>

        <div className="flex items-center gap-2">
          {hasPrev && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSelectAdjacentLesson?.('prev')}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Bài trước</span>
            </Button>
          )}
          {hasNext && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSelectAdjacentLesson?.('next')}
            >
              <span>Bài tiếp theo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>

      {/* Lesson Header Banner */}
      <Card padding="lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <span className="font-semibold text-sky-700">
                {CHAPTER7_META.chapterCode}
              </span>
              <span aria-hidden="true">·</span>
              <span>{lesson.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {lesson.durationMinutes} phút
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {lesson.reviewQuestions.length} câu ôn tập
              </span>
              {isCompleted && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Đã hoàn thành
                  </span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
              {lesson.title}
            </h1>
          </div>

          <Button
            variant={isCompleted ? 'secondary' : 'primary'}
            onClick={() => onToggleComplete?.(lesson.id)}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>
              {isCompleted ? 'Đã học xong bài này' : 'Đánh dấu đã hoàn thành'}
            </span>
          </Button>
        </div>

        {/* 4-Tab Bar */}
        <div
          role="tablist"
          aria-label="Các phần nội dung bài học"
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 p-1.5 bg-sky-50 border border-sky-200/80 rounded-2xl"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[46px] px-3 py-2 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-700 hover:bg-white hover:text-sky-900'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* TAB 1: VIDEO BÀI GIẢNG */}
      {activeTab === 'video' && (
        <div role="tabpanel" aria-label="Video bài giảng" className="space-y-6">
          <Card padding="lg" className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Video bài giảng KHTN 7
              </h2>
              {lesson.youtubeId && (
                <a
                  href={`https://www.youtube.com/watch?v=${lesson.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 underline-offset-4 hover:underline"
                >
                  <span>Mở trên YouTube</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>

            {/* Responsive 16:9 YouTube iframe */}
            <div className="w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-sky-200">
              {youtubeEmbedUrl ? (
                <iframe
                  title={`Video bài giảng ${lesson.title}`}
                  src={youtubeEmbedUrl}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-sky-100 gap-2">
                  <PlayCircle className="h-12 w-12 text-sky-400" />
                  <p className="text-lg font-semibold">
                    Chưa gắn mã video YouTube cho bài học này
                  </p>
                  <p className="text-sm text-sky-200">
                    Giáo viên có thể dán link YouTube tại bảng điều khiển Giáo viên.
                  </p>
                </div>
              )}
            </div>

            {/* Learning Objectives below video */}
            <div className="pt-2 space-y-4">
              <h3 className="text-xl font-bold text-slate-900">
                Mục tiêu bài học em cần đạt
              </h3>
              <ul className="space-y-3">
                {lesson.objectives.map((objective, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-base sm:text-lg text-slate-700 leading-relaxed"
                  >
                    <span className="h-7 w-7 rounded-full bg-sky-100 text-sky-800 font-mono text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-sky-100 flex justify-end">
              <Button variant="primary" onClick={() => setActiveTab('knowledge')}>
                <span>Sang phần Kiến thức trọng tâm</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 2: KIẾN THỨC TRỌNG TÂM */}
      {activeTab === 'knowledge' && (
        <div role="tabpanel" aria-label="Kiến thức trọng tâm" className="space-y-6">
          {/* Process Flow / Equation Diagram */}
          {lesson.processDiagram && (
            <Card padding="lg" className="space-y-5">
              <div className="flex items-center gap-2.5">
                <Lightbulb className="h-6 w-6 text-amber-600 shrink-0" aria-hidden="true" />
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {lesson.processDiagram.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                {lesson.processDiagram.steps.map((step, index) => (
                  <div
                    key={index}
                    className={`rounded-2xl border p-5 flex flex-col justify-between gap-2 ${
                      TONE_STYLES[step.tone] ?? TONE_STYLES.sky
                    }`}
                  >
                    <p className="text-sm font-mono font-semibold opacity-80">
                      Bước {index + 1}
                    </p>
                    <h3 className="text-lg font-bold leading-snug">{step.label}</h3>
                    <p className="text-base leading-relaxed opacity-90">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Core Knowledge Cards */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Ý chính cần ghi nhớ
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {lesson.summaryPoints.map((point, index) => (
                <Card key={index} padding="lg" className="space-y-2.5">
                  <p className="text-sm font-mono font-bold text-sky-700">
                    Ý chính 0{index + 1}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 leading-snug">
                    {point.heading}
                  </h3>
                  <p className="text-base sm:text-[17px] text-slate-700 leading-relaxed">
                    {point.detail}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <Button variant="primary" onClick={() => setActiveTab('experiment')}>
              <span>Xem Hình ảnh &amp; Thí nghiệm</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}

      {/* TAB 3: HÌNH ẢNH & MÔ HÌNH THÍ NGHIỆM */}
      {activeTab === 'experiment' && (
        <div
          role="tabpanel"
          aria-label="Hình ảnh và mô hình thí nghiệm"
          className="space-y-6"
        >
          {/* Visual Diagrams Gallery with Zoom button */}
          <Card padding="lg" className="space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Hình ảnh &amp; Sơ đồ minh họa
            </h2>

            <div
              className={`grid grid-cols-1 ${
                lesson.images.length > 1 ? 'xl:grid-cols-2' : ''
              } gap-6`}
            >
              {lesson.images.map((item) => (
                <div key={item.id} className="space-y-3">
                  <div className="rounded-2xl overflow-hidden border border-sky-200 bg-sky-50/60 p-3">
                    <Chapter7Diagram diagramKey={item.diagramKey} />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-base text-slate-600 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setZoomedImage(item)}
                      aria-label={`Phóng to hình ${item.title}`}
                    >
                      <Expand className="h-4 w-4" aria-hidden="true" />
                      <span>Phóng to</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* 4-Part Structured Experiment Simulation / Walkthrough */}
          <Card padding="lg" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3">
                <Beaker
                  className="h-6 w-6 text-sky-600 shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-sky-700">
                    Mô hình thí nghiệm trực quan
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {activeExperiment.title}
                  </h2>
                </div>
              </div>

              {lesson.secondaryExperimentModel && (
                <div
                  role="group"
                  aria-label="Chọn thí nghiệm"
                  className="inline-flex items-center gap-1 p-1 bg-sky-50 border border-sky-200 rounded-xl shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => setActiveExperimentSlot('primary')}
                    aria-pressed={activeExperimentSlot === 'primary'}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                      activeExperimentSlot === 'primary'
                        ? 'bg-sky-600 text-white'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    Thí nghiệm 1 (Mạch gỗ)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveExperimentSlot('secondary')}
                    aria-pressed={activeExperimentSlot === 'secondary'}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                      activeExperimentSlot === 'secondary'
                        ? 'bg-sky-600 text-white'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    Thí nghiệm 2 (Thoát hơi nước)
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 1. Chuẩn bị */}
              <div className="rounded-2xl bg-sky-50/70 border border-sky-200/80 p-5 space-y-3">
                <h3 className="text-lg font-bold text-sky-900">
                  1. Dụng cụ &amp; Chuẩn bị
                </h3>
                <ul className="space-y-2 list-disc list-inside text-base text-slate-700 leading-relaxed">
                  {activeExperiment.preparation.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* 2. Cách tiến hành */}
              <div className="rounded-2xl bg-white border border-sky-200/80 p-5 space-y-3">
                <h3 className="text-lg font-bold text-slate-900">
                  2. Cách tiến hành
                </h3>
                <ol className="space-y-2.5 text-base text-slate-700 leading-relaxed">
                  {activeExperiment.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              {/* 3. Hiện tượng */}
              <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-5 space-y-2">
                <h3 className="text-lg font-bold text-amber-950">
                  3. Hiện tượng quan sát được
                </h3>
                <p className="text-base text-slate-800 leading-relaxed">
                  {activeExperiment.phenomenon}
                </p>
              </div>

              {/* 4. Kết luận */}
              <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-5 space-y-2">
                <h3 className="text-lg font-bold text-emerald-950">
                  4. Kết luận rút ra
                </h3>
                <p className="text-base text-slate-800 leading-relaxed">
                  {activeExperiment.conclusion}
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <Button variant="accent" onClick={() => setActiveTab('review')}>
                <span>Làm bài Ôn tập nhanh ({lesson.reviewQuestions.length} câu)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 4: ÔN TẬP NHANH (5 CÂU HỎI) */}
      {activeTab === 'review' && (
        <div role="tabpanel" aria-label="Ôn tập nhanh" className="space-y-6">
          <Card padding="lg" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-sky-100">
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Ôn tập nhanh ({lesson.reviewQuestions.length} câu hỏi)
                </h2>
                <p className="text-base text-slate-600">
                  Mỗi câu trả lời đúng được cộng{' '}
                  <span className="font-mono font-bold text-sky-700">
                    +{CHAPTER7_META.pointsPerCorrectAnswer} điểm rèn luyện
                  </span>{' '}
                  vào hồ sơ học sinh.
                </p>
              </div>

              {previousAttempt && (
                <div className="text-sm text-slate-700 shrink-0">
                  Kỷ lục trước:{' '}
                  <span className="font-mono font-bold tabular-nums text-emerald-700">
                    {previousAttempt.bestCorrectCount}/{previousAttempt.totalQuestions} câu
                  </span>
                </div>
              )}
            </div>

            {reviewResult && (
              <div
                data-testid="chapter7-review-result"
                className={`rounded-2xl p-5 border ${
                  reviewResult.passed
                    ? 'bg-emerald-50 border-emerald-200'
                    : 'bg-amber-50 border-amber-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <Award
                      className={`h-8 w-8 shrink-0 ${
                        reviewResult.passed ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        Kết quả ôn tập nhanh
                      </p>
                      <p className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                        Đúng {reviewResult.correctCount}/{reviewResult.totalQuestions} câu ·{' '}
                        {reviewResult.score10.toFixed(1)}/10 điểm
                      </p>
                    </div>
                  </div>

                  <div className="text-base font-bold text-sky-800 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-orange-600 shrink-0" aria-hidden="true" />
                    <span>
                      {reviewResult.deltaPoints > 0
                        ? `Cộng +${reviewResult.deltaPoints} điểm rèn luyện vào hồ sơ`
                        : 'Đã giữ nguyên kỷ lục điểm rèn luyện cao nhất'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {reviewError && (
              <div
                role="alert"
                className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-base text-rose-700 font-medium"
              >
                {reviewError}
              </div>
            )}

            <div className="space-y-6">
              {lesson.reviewQuestions.map((item, qIdx) => {
                const chosen = selectedAnswers[qIdx];
                const isSubmitted = Boolean(reviewResult);

                return (
                  <fieldset
                    key={qIdx}
                    className="space-y-3 pb-6 border-b border-sky-100 last:border-b-0 last:pb-0"
                  >
                    <legend className="text-lg font-bold text-slate-900 leading-snug">
                      <span className="text-sky-700">Câu {qIdx + 1}.</span>{' '}
                      {item.question}{' '}
                      <span className="text-sm font-medium text-slate-500">
                        ({item.level})
                      </span>
                    </legend>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {item.options.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isCorrect = item.correctAnswer === optIdx;
                        const letter = String.fromCharCode(65 + optIdx);

                        let stateClass =
                          'border-sky-200 bg-white text-slate-800 hover:bg-sky-50';
                        if (isSubmitted) {
                          if (isCorrect) {
                            stateClass =
                              'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                          } else if (isSelected && !isCorrect) {
                            stateClass =
                              'border-rose-400 bg-rose-50 text-rose-950';
                          } else {
                            stateClass =
                              'border-slate-200 bg-slate-50 text-slate-500';
                          }
                        } else if (isSelected) {
                          stateClass =
                            'border-sky-600 bg-sky-50 text-sky-950 font-semibold';
                        }

                        return (
                          <label
                            key={optIdx}
                            className={`min-h-[52px] px-4 py-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-colors ${stateClass}`}
                          >
                            <input
                              type="radio"
                              name={`ch7-q-${lesson.id}-${qIdx}`}
                              checked={isSelected}
                              disabled={isSubmitted}
                              onChange={() =>
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [qIdx]: optIdx,
                                }))
                              }
                              className="h-4 w-4 accent-sky-600 shrink-0"
                            />
                            <span className="text-base leading-snug">
                              <span className="font-mono font-bold mr-1.5">
                                {letter}.
                              </span>
                              {opt}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    {isSubmitted && (
                      <div className="rounded-xl bg-sky-50/90 border border-sky-200/70 px-4 py-3 text-base text-slate-800 leading-relaxed">
                        <span className="font-bold text-sky-900">
                          Giải thích:{' '}
                        </span>
                        {item.explanation}
                      </div>
                    )}
                  </fieldset>
                );
              })}
            </div>

            <div className="pt-4 border-t border-sky-100 flex flex-wrap items-center justify-end gap-3">
              {!reviewResult ? (
                <Button variant="accent" size="lg" onClick={handleCheckAnswers}>
                  Kiểm tra
                </Button>
              ) : (
                <>
                  <Button variant="secondary" onClick={handleResetQuiz}>
                    Làm lại ôn tập
                  </Button>
                  {hasNext && (
                    <Button
                      variant="primary"
                      onClick={() => onSelectAdjacentLesson?.('next')}
                    >
                      <span>Học bài tiếp theo</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  )}
                </>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* LIGHTBOX MODAL FOR ZOOMED IMAGE/DIAGRAM */}
      <Modal
        isOpen={Boolean(zoomedImage)}
        onClose={() => setZoomedImage(null)}
        title={zoomedImage?.title ?? ''}
        subtitle="Chế độ phóng to sơ đồ khoa học · Nhấn Esc hoặc Đóng để quay lại"
        size="xl"
        footer={
          <Button variant="primary" onClick={() => setZoomedImage(null)}>
            Đóng phóng to
          </Button>
        }
      >
        {zoomedImage && (
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden border border-sky-200 bg-white p-3">
              <Chapter7Diagram diagramKey={zoomedImage.diagramKey} />
            </div>
            <p className="text-base text-slate-700 leading-relaxed">
              {zoomedImage.caption}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
