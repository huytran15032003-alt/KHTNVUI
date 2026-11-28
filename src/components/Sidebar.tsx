import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import type { User } from '../types/lms';
import { LabFlaskIllustration, MicroscopeIllustration } from './ScienceIllustrations';
import { StudentAvatar } from './StudentAvatar';

export interface SidebarItem {
  id: string;
  label: string;
  icon: ReactNode;
  count?: number;
}

interface SidebarProps {
  user: User;
  items: SidebarItem[];
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  user,
  items,
  activeTab,
  onSelectTab,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const roleLabel = user.role === 'teacher' ? 'Giáo viên KHTN 7' : 'Học sinh khối 7';

  const content = (
    <div className="flex flex-col h-full justify-between gap-6">
      <div className="space-y-6">
        <div className="flex items-center gap-3.5 px-2">
          <StudentAvatar
            name={user.fullName}
            initials={user.avatarInitials}
            avatarUrl={user.avatarUrl}
            size="md"
          />
          <div className="min-w-0">
            <p className="text-base font-bold text-slate-900 truncate">
              {user.fullName}
            </p>
            <p className="text-sm text-slate-600 truncate">
              {roleLabel} · {user.className}
            </p>
          </div>
        </div>

        <nav aria-label="Danh mục lớp học" className="space-y-1.5">
          {items.map((item) => {
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left text-[15px] font-semibold transition-colors duration-150 ${
                  isActive
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-700 hover:bg-sky-100/80 hover:text-sky-950'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.count === 'number' && (
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      isActive ? 'text-sky-100' : 'text-slate-500'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-5 border-t border-sky-100 flex items-center gap-3.5 px-1">
        {user.role === 'teacher' ? (
          <LabFlaskIllustration className="w-12 h-12 shrink-0" />
        ) : (
          <MicroscopeIllustration className="w-12 h-12 shrink-0" />
        )}
        <div className="min-w-0">
          <p className="text-sm font-bold text-sky-950">Khoa học tự nhiên</p>
          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
            Vật lí · Hóa học · Sinh học THCS
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop rail */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-24 bg-white border border-sky-200/80 rounded-2xl p-5">
          {content}
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Trình đơn lớp học"
        >
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full p-5 flex flex-col">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-sky-100">
              <span className="text-lg font-bold text-sky-900">KhoaHọcLab</span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Đóng trình đơn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-sky-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{content}</div>
          </div>
        </div>
      )}
    </>
  );
}
