import { Link } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from './Button';

export interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  navItems: NavItem[];
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  onOpenMobileMenu?: () => void;
}

export function Navbar({
  navItems,
  activeTab,
  onSelectTab,
  onOpenMobileMenu,
}: NavbarProps) {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-sky-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          {onOpenMobileMenu && (
            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="Mở trình đơn điều hướng"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:bg-sky-50"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
          <Link
            to={user?.role === 'teacher' ? '/teacher' : '/student'}
            className="text-xl font-bold tracking-tight text-sky-900 whitespace-nowrap shrink-0"
          >
            KhoaHọcLab
          </Link>
        </div>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-6"
        >
          {navItems.map((item) => {
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`py-1.5 text-[15px] font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-sky-700 border-sky-600'
                    : 'text-slate-600 border-transparent hover:text-sky-900 hover:border-sky-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <Button
            variant="secondary"
            size="sm"
            onClick={logout}
            aria-label="Đăng xuất khỏi tài khoản"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Đăng xuất</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
