import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Flame, Play, Sparkles } from 'lucide-react';
import type { DailyQuizCompletion } from '../types/lms';
import {
  DAILY_QUIZ_COUNT,
  DAILY_QUIZ_MAX_XP,
  getTimeUntilTomorrow,
} from '../utils/gamificationLogic';
import { Button } from './Button';
import { Card } from './Card';

interface DailyQuizCardProps {
  completion: DailyQuizCompletion | null;
  currentStreak: number;
  questionCount?: number;
  onStartQuiz: () => void;
}

export function DailyQuizCard({
  completion,
  currentStreak,
  questionCount = DAILY_QUIZ_COUNT,
  onStartQuiz,
}: DailyQuizCardProps) {
  const [countdownLabel, setCountdownLabel] = useState(() => getTimeUntilTomorrow().label);

  useEffect(() => {
    if (!completion) return;
    const timer = window.setInterval(() => {
      setCountdownLabel(getTimeUntilTomorrow().label);
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [completion]);

  const isCompletedToday = Boolean(completion);

  return (
    <Card
      padding="lg"
      className={
        isCompletedToday
          ? 'bg-emerald-50/70 border-emerald-200'
          : 'bg-gradient-to-r from-white via-sky-50/60 to-amber-50/50 border-sky-200'
      }
      data-testid="daily-quiz-card"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold">
            {isCompletedToday ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Đã hoàn thành hôm nay
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-orange-700">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                Nhiệm vụ KHTN 7 mỗi ngày
              </span>
            )}
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-slate-700 font-mono tabular-nums">
              <Flame className="h-4 w-4 text-orange-500 shrink-0" aria-hidden="true" />
              Chuỗi {currentStreak} ngày
            </span>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 leading-snug">
            Thử thách KHTN hôm nay
          </h2>

          {isCompletedToday && completion ? (
            <div className="space-y-1.5">
              <p className="text-base text-slate-700 leading-relaxed">
                Em đã trả lời đúng{' '}
                <strong className="font-mono tabular-nums text-emerald-800">
                  {completion.correctCount}/{completion.totalQuestions} câu
                </strong>{' '}
                và nhận{' '}
                <strong className="font-mono tabular-nums text-orange-700">
                  +{completion.earnedXp} XP
                </strong>{' '}
                hôm nay.
              </p>
              <p className="text-sm text-slate-600 flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                <span>
                  Quay lại vào ngày mai để nhận bộ 5 câu mới và nối dài Streak (còn{' '}
                  <span className="font-mono tabular-nums font-semibold text-slate-800">
                    {countdownLabel}
                  </span>
                  ).
                </span>
              </p>
            </div>
          ) : (
            <p className="text-base text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900 font-mono tabular-nums">
                {questionCount} câu hỏi
              </span>{' '}
              trắc nghiệm KHTN 7 chọn mới mỗi ngày · Phần thưởng{' '}
              <span className="font-semibold text-orange-700 font-mono tabular-nums">
                +{DAILY_QUIZ_MAX_XP} XP
              </span>{' '}
              và{' '}
              <span className="font-semibold text-sky-700 font-mono tabular-nums">
                +1 ngày Streak
              </span>
              .
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {isCompletedToday ? (
            <Button
              variant="secondary"
              size="md"
              onClick={onStartQuiz}
              aria-label="Xem lại bộ đề thử thách KHTN hôm nay"
            >
              <span>Xem lại bộ đề hôm nay</span>
            </Button>
          ) : (
            <Button
              variant="accent"
              size="lg"
              onClick={onStartQuiz}
              aria-label="Bắt đầu ngay Thử thách KHTN hôm nay"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Bắt đầu ngay</span>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
