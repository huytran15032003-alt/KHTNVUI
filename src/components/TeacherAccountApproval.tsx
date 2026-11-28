import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserX,
  XCircle,
} from 'lucide-react';
import { GRADE_7_CLASSES, SYSTEM_TEACHER_CONFIG } from '../config/teacherConfig';
import { useAuth } from '../context/AuthContext';
import type { ApprovalStatus } from '../types/lms';
import { Button } from './Button';
import { Card } from './Card';
import { StudentAvatar } from './StudentAvatar';

type StatusFilter = 'all' | ApprovalStatus;

const STATUS_FILTERS: Array<{ value: StatusFilter; label: string }> = [
  { value: 'all', label: 'Tất cả' },
  { value: 'pending', label: 'Chờ duyệt' },
  { value: 'approved', label: 'Đã duyệt' },
  { value: 'rejected', label: 'Từ chối' },
];

export function TeacherAccountApproval() {
  const {
    studentAccounts,
    approveStudentAccount,
    rejectStudentAccount,
    deleteStudentAccount,
  } = useAuth();

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [classFilter, setClassFilter] = useState<string>('Tất cả khối 7');

  const counts = useMemo(() => {
    return {
      all: studentAccounts.length,
      pending: studentAccounts.filter((a) => a.approvalStatus === 'pending').length,
      approved: studentAccounts.filter((a) => a.approvalStatus === 'approved').length,
      rejected: studentAccounts.filter((a) => a.approvalStatus === 'rejected').length,
    };
  }, [studentAccounts]);

  const filteredAccounts = useMemo(() => {
    return studentAccounts.filter((acc) => {
      const matchStatus =
        statusFilter === 'all' || acc.approvalStatus === statusFilter;
      const matchClass =
        classFilter === 'Tất cả khối 7' || acc.className === classFilter;
      return matchStatus && matchClass;
    });
  }, [studentAccounts, statusFilter, classFilter]);

  return (
    <section
      aria-labelledby="teacher-approvals-heading"
      className="space-y-6"
    >
      <div className="space-y-1">
        <h2
          id="teacher-approvals-heading"
          className="text-2xl font-bold text-slate-900"
        >
          Duyệt tài khoản học sinh khối 7
        </h2>
        <p className="text-base text-slate-600">
          Chỉ những tài khoản học sinh khối 7 được giáo viên phê duyệt mới có thể đăng nhập và xuất hiện trên Bảng xếp hạng khối 7.
        </p>
      </div>

      {/* Single teacher policy card */}
      <Card padding="md" className="bg-sky-50/75 border-sky-200">
        <div className="flex items-start gap-3 text-[15px] text-slate-700 leading-relaxed">
          <ShieldCheck
            className="h-5 w-5 text-sky-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-slate-900">
              Chính sách 1 tài khoản giáo viên duy nhất
            </p>
            <p className="text-sm text-slate-600 mt-0.5">
              Hệ thống khóa chức năng đăng ký giáo viên mới. Tài khoản quản trị duy nhất hiện hành:{' '}
              <span className="font-semibold text-slate-800">
                {SYSTEM_TEACHER_CONFIG.fullName}
              </span>{' '}
              (<span className="font-mono text-sky-800">@{SYSTEM_TEACHER_CONFIG.username}</span>).
            </p>
          </div>
        </div>
      </Card>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Lọc theo trạng thái tài khoản"
          className="flex flex-wrap items-center gap-1 p-1 bg-white border border-sky-200/80 rounded-xl"
        >
          {STATUS_FILTERS.map((opt) => {
            const active = statusFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatusFilter(opt.value)}
                aria-pressed={active}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-sky-900'
                }`}
              >
                {opt.label} ({counts[opt.value]})
              </button>
            );
          })}
        </div>

        <div className="relative sm:w-52">
          <label htmlFor="approval-class-filter" className="sr-only">
            Lọc theo lớp khối 7
          </label>
          <select
            id="approval-class-filter"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="w-full min-h-[44px] appearance-none pl-4 pr-10 rounded-xl border border-sky-200 bg-white text-sm font-semibold text-slate-800"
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
      </div>

      {/* Account List */}
      {filteredAccounts.length === 0 ? (
        <Card padding="lg" className="text-center">
          <p className="text-base text-slate-600 py-4">
            Không có tài khoản học sinh khối 7 nào trong bộ lọc hiện tại.
          </p>
        </Card>
      ) : (
        <div className="space-y-3.5" data-testid="teacher-approval-list">
          {filteredAccounts.map((acc) => {
            const isPending = acc.approvalStatus === 'pending';
            const isApproved = acc.approvalStatus === 'approved';
            const isRejected = acc.approvalStatus === 'rejected';

            return (
              <Card
                key={acc.id}
                padding="md"
                className={isPending ? 'border-amber-300 bg-amber-50/35' : ''}
                data-testid={`approval-card-${acc.username}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <StudentAvatar
                      name={acc.fullName}
                      initials={acc.avatarInitials}
                      avatarUrl={acc.avatarUrl}
                      size="md"
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h3 className="text-lg font-bold text-slate-900">
                          {acc.fullName}
                        </h3>
                        <span className="text-sm font-mono text-slate-500">
                          @{acc.username}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
                        <span className="font-semibold text-sky-700">
                          {acc.className}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Đăng ký:{' '}
                          <span className="font-mono tabular-nums">
                            {acc.registeredAt}
                          </span>
                        </span>
                        <span aria-hidden="true">·</span>
                        {isPending && (
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-800">
                            <Clock className="h-4 w-4" aria-hidden="true" />
                            Chờ duyệt
                          </span>
                        )}
                        {isApproved && (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Đã duyệt
                          </span>
                        )}
                        {isRejected && (
                          <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            Từ chối
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {!isApproved && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => approveStudentAccount(acc.id)}
                        aria-label={`Duyệt tài khoản ${acc.fullName}`}
                      >
                        <UserCheck className="h-4 w-4" aria-hidden="true" />
                        <span>Duyệt</span>
                      </Button>
                    )}
                    {!isRejected && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => rejectStudentAccount(acc.id)}
                        aria-label={`Từ chối tài khoản ${acc.fullName}`}
                      >
                        <UserX className="h-4 w-4" aria-hidden="true" />
                        <span>Từ chối</span>
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteStudentAccount(acc.id)}
                      aria-label={`Xóa tài khoản ${acc.fullName}`}
                      className="text-rose-700 hover:bg-rose-50 hover:text-rose-800"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>Xóa</span>
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}
