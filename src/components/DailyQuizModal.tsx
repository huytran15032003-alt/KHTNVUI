import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { DailyQuizCompletion, DailyQuizQuestion } from '../types/lms';
import { DAILY_QUIZ_XP_PER_CORRECT } from '../utils/gamificationLogic';
import { Button } from './Button';
import { Modal } from './Modal';

interface DailyQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  questions: DailyQuizQuestion[];
  existingCompletion: DailyQuizCompletion | null;
  currentStreak: number;
  onComplete: (selectedAnswers: Record<string, number>) => {
    completion: DailyQuizCompletion;
    alreadyCompleted: boolean;
  };
  onOpenLeaderboard: () => void;
}

export function DailyQuizModal({
  isOpen,
  onClose,
  questions,
  existingCompletion,
  currentStreak,
  onComplete,
  onOpenLeaderboard,
}: DailyQuizModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [finishedResult, setFinishedResult] = useState<DailyQuizCompletion | null>(null);
  const [isReviewOnly, setIsReviewOnly] = useState(false);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      setCurrentIndex(0);
      if (existingCompletion) {
        setSelectedAnswers(existingCompletion.selectedAnswers ?? {});
        setFinishedResult(null);
        setIsReviewOnly(true);
      } else {
        setSelectedAnswers({});
        setFinishedResult(null);
        setIsReviewOnly(false);
      }
    }
    wasOpenRef.current = isOpen;
  }, [isOpen, existingCompletion]);

  const totalQuestions = questions.length;
  const activeQuestion = questions[currentIndex];
  const selectedOption = activeQuestion ? selectedAnswers[activeQuestion.id] : undefined;
  const hasAnsweredCurrent = typeof selectedOption === 'number';
  const isCurrentCorrect =
    hasAnsweredCurrent && activeQuestion
      ? selectedOption === activeQuestion.correctIndex
      : false;

  const earnedSoFar = questions.reduce((sum, q) => {
    return selectedAnswers[q.id] === q.correctIndex
      ? sum + DAILY_QUIZ_XP_PER_CORRECT
      : sum;
  }, 0);

  const handleSelectOption = (optionIndex: number) => {
    if (!activeQuestion || hasAnsweredCurrent || isReviewOnly) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    if (isReviewOnly && existingCompletion) {
      setFinishedResult(existingCompletion);
      return;
    }

    const { completion } = onComplete(selectedAnswers);
    setFinishedResult(completion);
  };

  const progressPercent =
    totalQuestions > 0
      ? Math.round(
          (((finishedResult ? totalQuestions : currentIndex + (hasAnsweredCurrent ? 1 : 0)) /
            totalQuestions) *
            100),
        )
      : 0;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Thử thách KHTN hôm nay"
      subtitle={
        finishedResult
          ? 'Hoàn thành bộ 5 câu hỏi KHTN 7 của ngày hôm nay'
          : isReviewOnly
            ? 'Chế độ xem lại đáp án (hôm nay em đã nhận điểm XP)'
            : `Chọn đáp án đúng để nhận +${DAILY_QUIZ_XP_PER_CORRECT} XP mỗi câu và +1 ngày Streak`
      }
      size="lg"
      footer={
        finishedResult ? (
          <>
            <Button variant="secondary" onClick={onClose}>
              Đóng lại
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                onClose();
                onOpenLeaderboard();
              }}
            >
              <Trophy className="h-4 w-4" aria-hidden="true" />
              <span>Xem Bảng xếp hạng khối 7</span>
            </Button>
          </>
        ) : (
          <div className="w-full flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-medium text-slate-600 font-mono tabular-nums">
              {isReviewOnly
                ? `Câu ${currentIndex + 1}/${totalQuestions}`
                : `XP tạm tính: +${earnedSoFar} XP`}
            </span>
            <div className="flex items-center gap-3">
              <Button variant="secondary" onClick={onClose}>
                Thoát
              </Button>
              <Button
                variant="accent"
                onClick={handleNext}
                disabled={!hasAnsweredCurrent && !isReviewOnly}
              >
                <span>
                  {currentIndex < totalQuestions - 1
                    ? 'Câu tiếp theo'
                    : isReviewOnly
                      ? 'Xem tổng kết'
                      : 'Hoàn thành thử thách'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )
      }
    >
      {totalQuestions === 0 ? (
        <p className="text-base text-slate-600">
          Chưa có đủ câu hỏi trong ngân hàng KHTN 7 để tạo thử thách.
        </p>
      ) : finishedResult ? (
        <div
          className="space-y-6 text-center py-2"
          data-testid="daily-quiz-summary"
        >
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 mx-auto">
            <Trophy className="h-9 w-9" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-900">
              {isReviewOnly
                ? 'Tổng kết thử thách hôm nay'
                : 'Chúc mừng em đã hoàn thành thử thách!'}
            </h3>
            <p className="text-base text-slate-600 max-w-md mx-auto">
              {isReviewOnly
                ? 'Em đã hoàn thành bộ câu hỏi ngày hôm nay. Hẹn gặp lại em vào ngày mai để tiếp tục giữ chuỗi Streak nhé.'
                : 'Điểm XP và chuỗi ngày học của em đã được cộng dồn ngay lập tức lên Bảng xếp hạng khối 7.'}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-4">
              <p className="text-sm text-slate-600">Số câu đúng</p>
              <p
                className="mt-1 text-2xl font-bold font-mono tabular-nums text-sky-800"
                data-testid="daily-summary-correct"
              >
                {finishedResult.correctCount}/{finishedResult.totalQuestions}
              </p>
            </div>
            <div className="rounded-xl bg-orange-50 border border-orange-200 p-4">
              <p className="text-sm text-slate-600">Điểm XP nhận</p>
              <p
                className="mt-1 text-2xl font-bold font-mono tabular-nums text-orange-700"
                data-testid="daily-summary-xp"
              >
                +{finishedResult.earnedXp} XP
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <p className="text-sm text-slate-600">Chuỗi Streak</p>
              <p
                className="mt-1 text-2xl font-bold font-mono tabular-nums text-emerald-700 flex items-center justify-center gap-1"
                data-testid="daily-summary-streak"
              >
                <Flame className="h-5 w-5 text-orange-500" aria-hidden="true" />
                <span>{finishedResult.streakAfter || currentStreak} ngày</span>
              </p>
            </div>
          </div>
        </div>
      ) : (
        activeQuestion && (
          <div className="space-y-6">
            {/* Progress header */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span
                  className="text-sky-800 font-mono tabular-nums"
                  data-testid="daily-quiz-progress-label"
                >
                  Câu {currentIndex + 1}/{totalQuestions}
                </span>
                <span className="text-slate-600 truncate max-w-[70%]">
                  {activeQuestion.topic} · {activeQuestion.sourceTitle}
                </span>
              </div>
              <div
                className="h-2.5 w-full rounded-full bg-sky-100 overflow-hidden"
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Tiến độ thử thách mỗi ngày"
              >
                <div
                  className="h-full rounded-full bg-sky-600 transition-all duration-200"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Question Prompt */}
            <div className="space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {activeQuestion.question}
              </h3>

              <div
                className="space-y-3"
                role="group"
                aria-label={`Các phương án cho câu ${currentIndex + 1}`}
              >
                {activeQuestion.options.map((option, optIdx) => {
                  const letter = String.fromCharCode(65 + optIdx);
                  const isSelected = selectedOption === optIdx;
                  const isCorrectOption = optIdx === activeQuestion.correctIndex;
                  const revealState = hasAnsweredCurrent || isReviewOnly;

                  let buttonClasses =
                    'bg-white border-sky-200 text-slate-800 hover:bg-sky-50 hover:border-sky-400';

                  if (revealState) {
                    if (isCorrectOption) {
                      buttonClasses =
                        'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold';
                    } else if (isSelected && !isCorrectOption) {
                      buttonClasses =
                        'bg-rose-50 border-rose-400 text-rose-950 font-semibold';
                    } else {
                      buttonClasses = 'bg-slate-50/70 border-slate-200 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(optIdx)}
                      disabled={revealState}
                      className={`w-full min-h-[54px] px-4 py-3.5 rounded-xl border text-left text-base leading-relaxed flex items-center justify-between gap-3 transition-colors ${buttonClasses}`}
                    >
                      <span className="flex items-start gap-3">
                        <span className="font-mono font-bold shrink-0">
                          {letter}.
                        </span>
                        <span>{option}</span>
                      </span>

                      {revealState && isCorrectOption && (
                        <CheckCircle2
                          className="h-5 w-5 text-emerald-600 shrink-0"
                          aria-label="Đáp án đúng"
                        />
                      )}
                      {revealState && isSelected && !isCorrectOption && (
                        <XCircle
                          className="h-5 w-5 text-rose-600 shrink-0"
                          aria-label="Đáp án sai"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Instant Feedback & Explanation */}
            {(hasAnsweredCurrent || isReviewOnly) && (
              <div
                className={`rounded-xl p-4 border space-y-1.5 ${
                  isCurrentCorrect
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : isReviewOnly && !hasAnsweredCurrent
                      ? 'bg-sky-50 border-sky-200 text-slate-800'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}
                data-testid="daily-quiz-feedback"
              >
                <p className="text-base font-bold flex items-center gap-2">
                  {isCurrentCorrect ? (
                    <>
                      <CheckCircle2
                        className="h-5 w-5 text-emerald-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Chính xác!{' '}
                        {!isReviewOnly && `+${DAILY_QUIZ_XP_PER_CORRECT} XP`}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle
                        className="h-5 w-5 text-rose-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Chưa chính xác · Đáp án đúng là{' '}
                        {String.fromCharCode(65 + activeQuestion.correctIndex)}
                      </span>
                    </>
                  )}
                </p>
                <p className="text-[15px] leading-relaxed text-slate-800">
                  <strong>Giải thích:</strong> {activeQuestion.explanation}
                </p>
              </div>
            )}
          </div>
        )
      )}
    </Modal>
  );
}
