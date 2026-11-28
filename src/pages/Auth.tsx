import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, GraduationCap, UserCheck } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import {
  AtomIllustration,
  LeafIllustration,
  MicroscopeIllustration,
} from '../components/ScienceIllustrations';
import { useAuth } from '../context/AuthContext';
import { ILLUSTRATION_ASSETS } from '../data/mockData';
import type { UserRole } from '../types/lms';
import { validateAuthInput } from '../utils/lmsLogic';

export function Auth() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, isAuthenticated, login, register, loginAsDemo } = useAuth();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<UserRole>('student');
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('Lớp 7A');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(user.role === 'teacher' ? '/teacher' : '/student', {
        replace: true,
      });
      return;
    }

    const autostart = searchParams.get('autostart');
    const demoParam = searchParams.get('demo');
    if (autostart === '1' || demoParam === 'student') {
      loginAsDemo('student');
      navigate('/student', { replace: true });
    } else if (demoParam === 'teacher') {
      loginAsDemo('teacher');
      navigate('/teacher', { replace: true });
    }
  }, [isAuthenticated, user, navigate, searchParams, loginAsDemo]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const validation = validateAuthInput(
      { email, password, fullName, className, role },
      mode,
    );

    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});

    const result =
      mode === 'login'
        ? login({ email, password, role })
        : register({ fullName, email, password, role, className });

    if (!result.ok || !result.user) {
      setSubmitError(result.error ?? 'Đã có lỗi xảy ra. Vui lòng thử lại.');
      return;
    }

    navigate(result.user.role === 'teacher' ? '/teacher' : '/student', {
      replace: true,
    });
  };

  const handleQuickDemo = (demoRole: UserRole) => {
    const demoUser = loginAsDemo(demoRole);
    navigate(demoUser.role === 'teacher' ? '/teacher' : '/student', {
      replace: true,
    });
  };

  return (
    <div className="min-h-screen bg-sky-50/70 flex flex-col">
      {/* Clean 3-zone Top Bar */}
      <header className="bg-white/95 border-b border-sky-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <span className="text-xl font-bold tracking-tight text-sky-900 whitespace-nowrap shrink-0">
            KhoaHọcLab
          </span>
          <nav
            aria-label="Phân môn Khoa học tự nhiên"
            className="hidden md:flex items-center gap-6 text-[15px] font-medium text-slate-600"
          >
            <a
              href="#gioi-thieu"
              className="hover:text-sky-800 transition-colors whitespace-nowrap shrink-0"
            >
              Sinh học
            </a>
            <a
              href="#gioi-thieu"
              className="hover:text-sky-800 transition-colors whitespace-nowrap shrink-0"
            >
              Hóa học
            </a>
            <a
              href="#gioi-thieu"
              className="hover:text-sky-800 transition-colors whitespace-nowrap shrink-0"
            >
              Vật lí
            </a>
          </nav>
          <Button
            variant="accent"
            size="sm"
            onClick={() => handleQuickDemo('student')}
          >
            Vào lớp thử ngay
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Hero & KHTN Visual Showcase */}
          <section
            id="gioi-thieu"
            className="lg:col-span-7 flex flex-col justify-between gap-8"
          >
            <div className="space-y-4">
              <p className="text-sm font-semibold text-sky-700">
                Lớp học trực tuyến môn Khoa học Tự nhiên · Cấp THCS
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight max-w-2xl">
                Học Khoa học Tự nhiên nhẹ nhàng, trực quan mỗi ngày
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Xem bài giảng sinh động, làm trắc nghiệm có giải thích ngay và theo dõi lịch thực hành phòng thí nghiệm cùng thầy cô.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-sky-200/80 bg-white">
              {heroImageFailed ? (
                <div className="aspect-[16/9] bg-sky-100 flex items-center justify-center gap-8 p-8">
                  <MicroscopeIllustration className="w-20 h-20" />
                  <AtomIllustration className="w-20 h-20" />
                  <LeafIllustration className="w-20 h-20" />
                </div>
              ) : (
                <img
                  src={ILLUSTRATION_ASSETS.heroLab}
                  alt="Minh họa phòng thí nghiệm Khoa học tự nhiên THCS với kính hiển vi, bình cầu, lá cây và mô hình nguyên tử"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageFailed(true)}
                  className="w-full aspect-[16/9] object-cover"
                />
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="flex items-center gap-3.5">
                <LeafIllustration className="w-12 h-12 shrink-0" />
                <div>
                  <h2 className="text-base font-bold text-slate-900">Sinh học</h2>
                  <p className="text-sm text-slate-600">Tế bào & quang hợp</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <AtomIllustration className="w-12 h-12 shrink-0" />
                <div>
                  <h2 className="text-base font-bold text-slate-900">Hóa học</h2>
                  <p className="text-sm text-slate-600">Nguyên tử & phản ứng</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <MicroscopeIllustration className="w-12 h-12 shrink-0" />
                <div>
                  <h2 className="text-base font-bold text-slate-900">Vật lí</h2>
                  <p className="text-sm text-slate-600">Ánh sáng & từ trường</p>
                </div>
              </div>
            </div>
          </section>

          {/* Right Auth Form Card */}
          <section className="lg:col-span-5 flex flex-col justify-center">
            <Card padding="lg" className="w-full">
              <div className="space-y-6">
                {/* Mode switcher */}
                <div
                  role="tablist"
                  aria-label="Chế độ xác thực"
                  className="grid grid-cols-2 gap-1.5 p-1.5 bg-sky-50 rounded-xl border border-sky-100"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'login'}
                    onClick={() => {
                      setMode('login');
                      setFieldErrors({});
                      setSubmitError(null);
                    }}
                    className={`min-h-[42px] rounded-lg text-[15px] font-semibold transition-colors ${
                      mode === 'login'
                        ? 'bg-white text-sky-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Đăng nhập
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'register'}
                    onClick={() => {
                      setMode('register');
                      setFieldErrors({});
                      setSubmitError(null);
                    }}
                    className={`min-h-[42px] rounded-lg text-[15px] font-semibold transition-colors ${
                      mode === 'register'
                        ? 'bg-white text-sky-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Đăng ký mới
                  </button>
                </div>

                {/* Role selector */}
                <fieldset className="space-y-2">
                  <legend className="text-sm font-semibold text-slate-700">
                    Bạn tham gia với vai trò
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setRole('student');
                        setClassName('Lớp 7A');
                      }}
                      aria-pressed={role === 'student'}
                      className={`min-h-[48px] px-4 py-2.5 rounded-xl border text-[15px] font-semibold flex items-center justify-center gap-2 transition-colors ${
                        role === 'student'
                          ? 'bg-sky-600 text-white border-sky-600'
                          : 'bg-white text-slate-700 border-sky-200 hover:bg-sky-50'
                      }`}
                    >
                      <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Học sinh</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRole('teacher');
                        setClassName('Tổ KHTN THCS');
                      }}
                      aria-pressed={role === 'teacher'}
                      className={`min-h-[48px] px-4 py-2.5 rounded-xl border text-[15px] font-semibold flex items-center justify-center gap-2 transition-colors ${
                        role === 'teacher'
                          ? 'bg-sky-600 text-white border-sky-600'
                          : 'bg-white text-slate-700 border-sky-200 hover:bg-sky-50'
                      }`}
                    >
                      <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Giáo viên</span>
                    </button>
                  </div>
                </fieldset>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {mode === 'register' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="auth-fullname"
                          className="block text-sm font-semibold text-slate-700 mb-1.5"
                        >
                          Họ và tên
                        </label>
                        <input
                          id="auth-fullname"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Nguyễn Minh Khoa"
                          className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        />
                        {fieldErrors.fullName && (
                          <p className="mt-1.5 text-sm text-rose-600" role="alert">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="auth-class"
                          className="block text-sm font-semibold text-slate-700 mb-1.5"
                        >
                          {role === 'teacher' ? 'Tổ chuyên môn' : 'Lớp học'}
                        </label>
                        <input
                          id="auth-class"
                          type="text"
                          value={className}
                          onChange={(e) => setClassName(e.target.value)}
                          placeholder="Lớp 7A"
                          className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        />
                        {fieldErrors.className && (
                          <p className="mt-1.5 text-sm text-rose-600" role="alert">
                            {fieldErrors.className}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="auth-email"
                      className="block text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      Địa chỉ email
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={
                        role === 'teacher'
                          ? 'co.minhanh@khtn.edu.vn'
                          : 'minh.khoa@khtn.edu.vn'
                      }
                      className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-sm text-rose-600" role="alert">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="auth-password"
                      className="block text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      Mật khẩu
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Nhập ít nhất 6 ký tự"
                      className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                    />
                    {fieldErrors.password && (
                      <p className="mt-1.5 text-sm text-rose-600" role="alert">
                        {fieldErrors.password}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-700"
                    >
                      {submitError}
                    </div>
                  )}

                  <Button type="submit" variant="primary" size="lg" fullWidth>
                    <span>
                      {mode === 'login' ? 'Đăng nhập vào lớp' : 'Tạo tài khoản và vào lớp'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </form>

                {/* Quick Demo Access */}
                <div className="pt-5 border-t border-sky-100 space-y-3">
                  <p className="text-sm font-medium text-slate-600">
                    Hoặc trải nghiệm nhanh với tài khoản mẫu:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      fullWidth
                      onClick={() => handleQuickDemo('student')}
                    >
                      Học sinh (Lớp 7A)
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      fullWidth
                      onClick={() => handleQuickDemo('teacher')}
                    >
                      Giáo viên KHTN
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </section>
        </div>
      </main>
    </div>
  );
}
