import { useMemo, useState } from 'react';
import { Award, ChevronDown, Crown, Flame, Medal, Trophy, Zap } from 'lucide-react';
import { GRADE_7_CLASSES } from '../config/teacherConfig';
import { useData } from '../context/DataContext';
import type { LeaderboardEntry, LeaderboardMetric, LeaderboardScope } from '../types/lms';
import { Card } from './Card';
import { StudentAvatar } from './StudentAvatar';

interface Grade7LeaderboardProps {
  /** Vai trò người xem: học sinh lọc "Lớp của tôi", giáo viên có thể lọc theo từng lớp 7 */
  viewerRole: 'student' | 'teacher';
  currentUserId?: string;
  currentClassName?: string;
}

function PodiumCard({
  entry,
  metric,
  place,
}: {
  entry: LeaderboardEntry;
  metric: LeaderboardMetric;
  place: 1 | 2 | 3;
}) {
  const styles =
    place === 1
      ? {
          card: 'bg-amber-50/90 border-amber-300 md:-mt-4',
          rankText: 'text-amber-800',
          metricText: 'text-amber-700',
          label: 'Hạng 1 · Vàng',
          icon: <Crown className="h-6 w-6 text-amber-500" aria-hidden="true" />,
          order: 'order-1 md:order-2',
        }
      : place === 2
        ? {
            card: 'bg-slate-50 border-slate-300 md:mt-2',
            rankText: 'text-slate-700',
            metricText: 'text-slate-800',
            label: 'Hạng 2 · Bạc',
            icon: <Medal className="h-5 w-5 text-slate-500" aria-hidden="true" />,
            order: 'order-2 md:order-1',
          }
        : {
            card: 'bg-orange-50/75 border-orange-300 md:mt-4',
            rankText: 'text-orange-800',
            metricText: 'text-orange-700',
            label: 'Hạng 3 · Đồng',
            icon: <Award className="h-5 w-5 text-orange-600" aria-hidden="true" />,
            order: 'order-3',
          };

  return (
    <div
      className={`${styles.order} rounded-2xl border p-5 flex flex-col items-center text-center gap-3 ${styles.card} ${
        entry.isCurrentUser ? 'ring-2 ring-sky-500 ring-offset-2' : ''
      }`}
      data-testid={`podium-rank-${place}`}
    >
      <div className={`inline-flex items-center gap-1.5 text-sm font-bold ${styles.rankText}`}>
        {styles.icon}
        <span>{styles.label}</span>
      </div>

      <StudentAvatar
        name={entry.fullName}
        initials={entry.avatarInitials}
        avatarUrl={entry.avatarUrl}
        size={place === 1 ? 'xl' : 'lg'}
      />

      <div className="space-y-0.5 min-w-0 w-full">
        <p className="text-lg font-bold text-slate-900 truncate">
          {entry.fullName}
          {entry.isCurrentUser && (
            <span className="ml-1.5 text-sm font-bold text-sky-700">(Bạn)</span>
          )}
        </p>
        <p className="text-sm font-medium text-slate-600">{entry.className}</p>
      </div>

      <div className="pt-2 border-t border-black/5 w-full space-y-1">
        <p
          className={`text-2xl font-bold font-mono tabular-nums ${styles.metricText}`}
        >
          {metric === 'xp' ? `${entry.xp} XP` : `${entry.streak} ngày`}
        </p>
        <p className="text-sm text-slate-600 font-mono tabular-nums">
          {metric === 'xp'
            ? `Streak: ${entry.streak} ngày`
            : `Tổng điểm: ${entry.xp} XP`}
        </p>
      </div>
    </div>
  );
}

export function Grade7Leaderboard({
  viewerRole,
  currentUserId,
  currentClassName,
}: Grade7LeaderboardProps) {
  const { getLeaderboard } = useData();

  const [scope, setScope] = useState<LeaderboardScope>('all-grade-7');
  const [teacherSelectedClass, setTeacherSelectedClass] = useState<string>('Tất cả khối 7');
  const [metric, setMetric] = useState<LeaderboardMetric>('xp');

  const effectiveScope: LeaderboardScope =
    viewerRole === 'teacher'
      ? teacherSelectedClass === 'Tất cả khối 7'
        ? 'all-grade-7'
        : 'my-class'
      : scope;

  const effectiveFilterClass =
    viewerRole === 'teacher'
      ? teacherSelectedClass === 'Tất cả khối 7'
        ? undefined
        : teacherSelectedClass
      : currentClassName;

  const entries = useMemo(
    () =>
      getLeaderboard({
        scope: effectiveScope,
        metric,
        filterClassName: effectiveFilterClass,
        currentUserId,
      }),
    [getLeaderboard, effectiveScope, metric, effectiveFilterClass, currentUserId],
  );

  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);
  const currentUserEntry = entries.find((e) => e.isCurrentUser) ?? null;

  return (
    <section aria-labelledby="heading-leaderboard" className="space-y-6">
      {/* Header & Clean Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2
            id="heading-leaderboard"
            className="text-2xl font-bold text-slate-900 flex items-center gap-2.5"
          >
            <Trophy className="h-6 w-6 text-amber-500 shrink-0" aria-hidden="true" />
            <span>Bảng xếp hạng khối 7</span>
          </h2>
          <p className="text-base text-slate-600">
            Xếp hạng các học sinh khối 7 đã được giáo viên duyệt · Cập nhật ngay khi hoàn thành bài tập và thử thách mỗi ngày.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-3">
          {viewerRole === 'student' ? (
            <div
              role="group"
              aria-label="Phạm vi xếp hạng"
              className="inline-flex items-center gap-1 p-1 bg-white border border-sky-200/80 rounded-xl"
            >
              <button
                type="button"
                onClick={() => setScope('all-grade-7')}
                aria-pressed={scope === 'all-grade-7'}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                  scope === 'all-grade-7'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-sky-900'
                }`}
              >
                Toàn khối 7
              </button>
              <button
                type="button"
                onClick={() => setScope('my-class')}
                aria-pressed={scope === 'my-class'}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                  scope === 'my-class'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-sky-900'
                }`}
              >
                Lớp của tôi{currentClassName ? ` (${currentClassName.replace(/^Lớp\s*/i, '')})` : ''}
              </button>
            </div>
          ) : (
            <div className="relative">
              <label htmlFor="teacher-lb-class" className="sr-only">
                Lọc bảng xếp hạng theo lớp khối 7
              </label>
              <select
                id="teacher-lb-class"
                value={teacherSelectedClass}
                onChange={(e) => setTeacherSelectedClass(e.target.value)}
                className="min-h-[44px] appearance-none pl-4 pr-10 rounded-xl border border-sky-200 bg-white text-sm font-semibold text-slate-800"
              >
                <option value="Tất cả khối 7">Toàn khối 7</option>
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
          )}

          <div
            role="group"
            aria-label="Tiêu chí xếp hạng"
            className="inline-flex items-center gap-1 p-1 bg-white border border-sky-200/80 rounded-xl"
          >
            <button
              type="button"
              onClick={() => setMetric('xp')}
              aria-pressed={metric === 'xp'}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap inline-flex items-center gap-1.5 transition-colors ${
                metric === 'xp'
                  ? 'bg-orange-500 text-white'
                  : 'text-slate-600 hover:bg-sky-50 hover:text-sky-900'
              }`}
            >
              <Zap className="h-4 w-4" aria-hidden="true" />
              <span>Điểm XP</span>
            </button>
            <button
              type="button"
              onClick={() => setMetric('streak')}
              aria-pressed={metric === 'streak'}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap inline-flex items-center gap-1.5 transition-colors ${
                metric === 'streak'
                  ? 'bg-orange-500 text-white'
                  : 'text-slate-600 hover:bg-sky-50 hover:text-sky-900'
              }`}
            >
              <Flame className="h-4 w-4" aria-hidden="true" />
              <span>Chuỗi ngày học</span>
            </button>
          </div>
        </div>
      </div>

      {/* Personal Rank Summary Strip (Student only) */}
      {viewerRole === 'student' && currentUserEntry && (
        <Card
          padding="md"
          className="bg-sky-50/90 border-sky-200"
          data-testid="leaderboard-my-rank"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <StudentAvatar
                name={currentUserEntry.fullName}
                initials={currentUserEntry.avatarInitials}
                avatarUrl={currentUserEntry.avatarUrl}
                size="md"
              />
              <div>
                <p className="text-sm text-slate-600">
                  Thứ hạng hiện tại của bạn ({scope === 'all-grade-7' ? 'Toàn khối 7' : currentUserEntry.className})
                </p>
                <p className="text-lg font-bold text-slate-900">
                  Hạng{' '}
                  <span className="font-mono tabular-nums text-sky-700">
                    #{currentUserEntry.rank}
                  </span>{' '}
                  / {entries.length} học sinh
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 font-mono tabular-nums">
              <div>
                <p className="text-xs font-sans text-slate-500">Tổng điểm</p>
                <p className="text-lg font-bold text-orange-600">
                  {currentUserEntry.xp} XP
                </p>
              </div>
              <div>
                <p className="text-xs font-sans text-slate-500">Chuỗi ngày</p>
                <p className="text-lg font-bold text-emerald-700">
                  {currentUserEntry.streak} ngày
                </p>
              </div>
            </div>
          </div>
        </Card>
      )}

      {entries.length === 0 ? (
        <Card padding="lg" className="text-center">
          <p className="text-base text-slate-600 py-6">
            Chưa có học sinh khối 7 nào được giáo viên duyệt trong phạm vi đã chọn.
          </p>
        </Card>
      ) : (
        <>
          {/* TOP 3 PODIUM */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-5 md:items-end pt-2"
            data-testid="leaderboard-podium"
          >
            {top3.map((entry, index) => (
              <PodiumCard
                key={entry.studentId}
                entry={entry}
                metric={metric}
                place={(index + 1) as 1 | 2 | 3}
              />
            ))}
          </div>

          {/* RANK 4+ LIST */}
          {rest.length > 0 && (
            <Card padding="none" className="overflow-hidden">
              <div className="px-6 py-4 border-b border-sky-100 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">
                  Bảng xếp hạng từ hạng 4 trở đi
                </h3>
                <span className="text-sm text-slate-600 font-mono tabular-nums">
                  {entries.length} học sinh khối 7
                </span>
              </div>

              <ul
                className="divide-y divide-sky-100"
                data-testid="leaderboard-list"
              >
                {rest.map((entry) => (
                  <li
                    key={entry.studentId}
                    className={`px-5 sm:px-6 py-4 flex items-center justify-between gap-4 transition-colors ${
                      entry.isCurrentUser
                        ? 'bg-sky-50/95 ring-1 ring-inset ring-sky-300'
                        : 'hover:bg-sky-50/40'
                    }`}
                    data-testid={
                      entry.isCurrentUser
                        ? 'leaderboard-current-user-row'
                        : `leaderboard-row-${entry.rank}`
                    }
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <span
                        className={`w-9 text-center text-base font-bold font-mono tabular-nums shrink-0 ${
                          entry.isCurrentUser ? 'text-sky-700' : 'text-slate-500'
                        }`}
                      >
                        #{entry.rank}
                      </span>

                      <StudentAvatar
                        name={entry.fullName}
                        initials={entry.avatarInitials}
                        avatarUrl={entry.avatarUrl}
                        size="md"
                      />

                      <div className="min-w-0">
                        <p className="text-base font-bold text-slate-900 truncate">
                          {entry.fullName}
                          {entry.isCurrentUser && (
                            <span className="ml-2 text-sm font-bold text-sky-700">
                              · Bạn
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-slate-600">
                          {entry.className}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-6 shrink-0 text-right font-mono tabular-nums">
                      {metric === 'xp' ? (
                        <>
                          <div className="hidden sm:block text-sm text-slate-600">
                            {entry.streak} ngày
                          </div>
                          <div className="text-lg font-bold text-orange-600 min-w-[78px]">
                            {entry.xp} XP
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="hidden sm:block text-sm text-slate-600">
                            {entry.xp} XP
                          </div>
                          <div className="text-lg font-bold text-emerald-700 min-w-[78px]">
                            {entry.streak} ngày
                          </div>
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </>
      )}
    </section>
  );
}
