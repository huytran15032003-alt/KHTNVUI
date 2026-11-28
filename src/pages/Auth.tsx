import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import {
  AtomIllustration,
  LeafIllustration,
  MicroscopeIllustration,
} from '../components/ScienceIllustrations';
import { AVATAR_PRESETS, StudentAvatar } from '../components/StudentAvatar';
import { GRADE_7_CLASSES } from '../config/teacherConfig';
import { useAuth } from '../context/AuthContext';
import { ILLUSTRATION_ASSETS } from '../data/mockData';
import { getInitials, validateAuthInput } from '../utils/lmsLogic';

export function Auth() {
  const navigate = useNavigate();
  const { user, isAuthenticated, rememberedLogin, login, register } = useAuth();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Login fields
  const [loginUsername, setLoginUsername] = useState(rememberedLogin.username || '');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(rememberedLogin.rememberMe);

  // Register fields (Grade 7 students only)
  const [fullName, setFullName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [className, setClassName] = useState<string>(GRADE_7_CLASSES[0]);
  const [selectedAvatar, setSelectedAvatar] = useState<string>(AVATAR_PRESETS[0].id);
  const [avatarError, setAvatarError] = useState<string | null>(null);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [registerNotice, setRegisterNotice] = useState<string | null>(null);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(user.role === 'teacher' ? '/teacher' : '/student', {
        replace: true,
      });
    }
  }, [isAuthenticated, user, navigate]);

  const switchMode = (nextMode: 'login' | 'register') => {
    setMode(nextMode);
    setFieldErrors({});
    setSubmitError(null);
    setAvatarError(null);
    if (nextMode === 'register') {
      setRegisterNotice(null);
    }
  };

  const handleAvatarUpload = (event: ChangeEvent<HTMLInputElement>) => {
    setAvatarError(null);
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setAvatarError('Vui lòng chọn tệp hình ảnh hợp lệ (PNG, JPG, WebP).');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setAvatarError('Ảnh đại diện cần nhỏ hơn 2MB để lưu mượt trên hệ thống.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedAvatar(reader.result);
      }
    };
    reader.onerror = () => {
      setAvatarError('Không thể đọc tệp ảnh này. Em hãy chọn ảnh khác hoặc dùng Avatar có sẵn.');
    };
    reader.readAsDataURL(file);
  };

  const handleLoginSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);
    setRegisterNotice(null);

    const validation = validateAuthInput(
      { username: loginUsername, password: loginPassword },
      'login',
    );

    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    const result = login({
      username: loginUsername,
      password: loginPassword,
      rememberMe,
    });

    if (!result.ok || !result.user) {
      setSubmitError(result.error ?? 'Không thể đăng nhập. Vui lòng kiểm tra lại.');
      return;
    }

    navigate(result.user.role === 'teacher' ? '/teacher' : '/student', {
      replace: true,
    });
  };

  const handleRegisterSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);
    setRegisterNotice(null);

    const validation = validateAuthInput(
      {
        fullName,
        username: regUsername,
        password: regPassword,
        className,
        role: 'student',
      },
      'register',
    );

    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    const result = register({
      fullName,
      username: regUsername,
      password: regPassword,
      className,
      avatarUrl: selectedAvatar,
    });

    if (!result.ok) {
      setSubmitError(result.error ?? 'Không thể đăng ký tài khoản.');
      return;
    }

    setRegisterNotice(
      result.notice ??
        'Đăng ký thành công! Tài khoản đang ở trạng thái Chờ duyệt. Hãy đợi giáo viên phê duyệt để đăng nhập.',
    );
    setLoginUsername(regUsername.trim().toLowerCase());
    setFullName('');
    setRegUsername('');
    setRegPassword('');
    setClassName(GRADE_7_CLASSES[0]);
    setSelectedAvatar(AVATAR_PRESETS[0].id);
    setMode('login');
  };

  return (
    <div className="min-h-screen bg-sky-50/70 flex flex-col">
      {/* Clean 3-zone Top Bar (no demo quick-login shortcuts) */}
      <header className="bg-white/95 border-b border-sky-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <span className="text-xl font-bold tracking-tight text-sky-900 whitespace-nowrap shrink-0">
            KhoaHọcLab
          </span>
          <nav
            aria-label="Phân môn Khoa học tự nhiên khối 7"
            className="hidden md:flex items-center gap-6 text-[15px] font-medium text-slate-600"
          >
            <a
              href="#gioi-thieu"
              className="hover:text-sky-800 transition-colors whitespace-nowrap shrink-0"
            >
              Vật sống
            </a>
            <a
              href="#gioi-thieu"
              className="hover:text-sky-800 transition-colors whitespace-nowrap shrink-0"
            >
              Chất &amp; Biến đổi
            </a>
            <a
              href="#gioi-thieu"
              className="hover:text-sky-800 transition-colors whitespace-nowrap shrink-0"
            >
              Năng lượng
            </a>
            <a
              href="#gioi-thieu"
              className="hover:text-sky-800 transition-colors whitespace-nowrap shrink-0"
            >
              Trái Đất
            </a>
          </nav>
          <Button
            variant="primary"
            size="sm"
            onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
          >
            {mode === 'login' ? 'Đăng ký học sinh' : 'Về trang đăng nhập'}
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Hero & KHTN 7 Showcase */}
          <section
            id="gioi-thieu"
            className="lg:col-span-6 xl:col-span-7 flex flex-col justify-between gap-8"
          >
            <div className="space-y-4">
              <p className="text-sm font-semibold text-sky-700">
                Hệ thống học tập môn Khoa học Tự nhiên · Khối 7 (GDPT 2018)
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight max-w-2xl">
                Học Khoa học Tự nhiên 7 trực quan, chinh phục thử thách mỗi ngày
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Khám phá 12 bài học Chương VII, làm thử thách 5 câu mỗi ngày để tích lũy điểm XP, giữ chuỗi Streak và thi đua trên Bảng xếp hạng khối 7.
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
                  alt="Minh họa phòng thí nghiệm Khoa học tự nhiên lớp 7 với kính hiển vi, bình cầu, lá cây và mô hình nguyên tử"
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
                  <h2 className="text-base font-bold text-slate-900">Vật sống</h2>
                  <p className="text-sm text-slate-600">Quang hợp &amp; hô hấp</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <AtomIllustration className="w-12 h-12 shrink-0" />
                <div>
                  <h2 className="text-base font-bold text-slate-900">Chất &amp; Biến đổi</h2>
                  <p className="text-sm text-slate-600">Nguyên tử &amp; liên kết</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <MicroscopeIllustration className="w-12 h-12 shrink-0" />
                <div>
                  <h2 className="text-base font-bold text-slate-900">Năng lượng</h2>
                  <p className="text-sm text-slate-600">Ánh sáng &amp; từ trường</p>
                </div>
              </div>
            </div>
          </section>

          {/* Right Auth Form Card */}
          <section className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center">
            <Card padding="lg" className="w-full">
              <div className="space-y-6">
                {/* 2-Mode Switcher */}
                <div
                  role="tablist"
                  aria-label="Chế độ tài khoản"
                  className="grid grid-cols-2 gap-1.5 p-1.5 bg-sky-50 rounded-xl border border-sky-100"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'login'}
                    onClick={() => switchMode('login')}
                    className={`min-h-[44px] rounded-lg text-[15px] font-semibold transition-colors ${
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
                    onClick={() => switchMode('register')}
                    className={`min-h-[44px] rounded-lg text-[15px] font-semibold transition-colors ${
                      mode === 'register'
                        ? 'bg-white text-sky-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Đăng ký
                  </button>
                </div>

                {registerNotice && (
                  <div
                    role="status"
                    className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3.5 text-[15px] text-emerald-900 flex items-start gap-2.5 leading-relaxed"
                    data-testid="register-pending-notice"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{registerNotice}</span>
                  </div>
                )}

                {mode === 'login' ? (
                  <form
                    onSubmit={handleLoginSubmit}
                    noValidate
                    className="space-y-4"
                    data-testid="login-form"
                  >
                    <div className="space-y-1">
                      <h2 className="text-xl font-bold text-slate-900">
                        Đăng nhập hệ thống KHTN 7
                      </h2>
                      <p className="text-sm text-slate-600">
                        Nhập tên đăng nhập và mật khẩu đã được giáo viên phê duyệt (hoặc tài khoản giáo viên hệ thống).
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="login-username"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        Tên đăng nhập
                      </label>
                      <input
                        id="login-username"
                        type="text"
                        autoComplete="username"
                        value={loginUsername}
                        onChange={(e) => setLoginUsername(e.target.value)}
                        placeholder="Nhập tên đăng nhập..."
                        className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      />
                      {fieldErrors.username && (
                        <p className="mt-1.5 text-sm text-rose-600" role="alert">
                          {fieldErrors.username}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="login-password"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        Mật khẩu
                      </label>
                      <input
                        id="login-password"
                        type="password"
                        autoComplete="current-password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Nhập mật khẩu..."
                        className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      />
                      {fieldErrors.password && (
                        <p className="mt-1.5 text-sm text-rose-600" role="alert">
                          {fieldErrors.password}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <label
                        htmlFor="login-remember"
                        className="inline-flex items-center gap-2.5 text-[15px] text-slate-700 cursor-pointer select-none"
                      >
                        <input
                          id="login-remember"
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="h-4 w-4 rounded border-sky-300 text-sky-600 focus:ring-sky-500"
                        />
                        <span>Lưu tài khoản</span>
                      </label>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-[15px] text-rose-800 leading-relaxed"
                        data-testid="auth-error-alert"
                      >
                        {submitError}
                      </div>
                    )}

                    <Button type="submit" variant="primary" size="lg" fullWidth>
                      <span>Đăng nhập</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>

                    <div className="pt-4 border-t border-sky-100 flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                      <ShieldCheck
                        className="h-5 w-5 text-sky-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        Hệ thống kiểm tra tên đăng nhập, mật khẩu và trạng thái duyệt tài khoản học sinh khối 7 trước khi cho vào lớp.
                      </span>
                    </div>
                  </form>
                ) : (
                  <form
                    onSubmit={handleRegisterSubmit}
                    noValidate
                    className="space-y-4"
                    data-testid="register-form"
                  >
                    <div className="space-y-1">
                      <h2 className="text-xl font-bold text-slate-900">
                        Đăng ký tài khoản học sinh khối 7
                      </h2>
                      <p className="text-sm text-slate-600">
                        Tài khoản mới sẽ ở trạng thái Chờ duyệt cho đến khi giáo viên bộ môn KHTN 7 xác nhận.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="reg-fullname"
                          className="block text-sm font-semibold text-slate-700 mb-1.5"
                        >
                          Họ và tên
                        </label>
                        <input
                          id="reg-fullname"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Ví dụ: Trần Minh Đức"
                          className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        />
                        {fieldErrors.fullName && (
                          <p className="mt-1 text-sm text-rose-600" role="alert">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="reg-class"
                          className="block text-sm font-semibold text-slate-700 mb-1.5"
                        >
                          Chọn lớp (Khối 7)
                        </label>
                        <div className="relative">
                          <select
                            id="reg-class"
                            value={className}
                            onChange={(e) => setClassName(e.target.value)}
                            className="w-full min-h-[46px] appearance-none pl-4 pr-10 rounded-xl border border-sky-200 bg-white text-base text-slate-900 focus:border-sky-500"
                          >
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
                        {fieldErrors.className && (
                          <p className="mt-1 text-sm text-rose-600" role="alert">
                            {fieldErrors.className}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="reg-username"
                          className="block text-sm font-semibold text-slate-700 mb-1.5"
                        >
                          Tên đăng nhập
                        </label>
                        <input
                          id="reg-username"
                          type="text"
                          autoComplete="username"
                          value={regUsername}
                          onChange={(e) => setRegUsername(e.target.value)}
                          placeholder="minhduc7a"
                          className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        />
                        {fieldErrors.username && (
                          <p className="mt-1 text-sm text-rose-600" role="alert">
                            {fieldErrors.username}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="reg-password"
                          className="block text-sm font-semibold text-slate-700 mb-1.5"
                        >
                          Mật khẩu
                        </label>
                        <input
                          id="reg-password"
                          type="password"
                          autoComplete="new-password"
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="Ít nhất 6 ký tự"
                          className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        />
                        {fieldErrors.password && (
                          <p className="mt-1 text-sm text-rose-600" role="alert">
                            {fieldErrors.password}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Avatar Picker & Upload */}
                    <fieldset className="space-y-2.5 pt-1">
                      <legend className="text-sm font-semibold text-slate-700">
                        Chọn hoặc tải Avatar của em
                      </legend>

                      <div className="flex flex-wrap items-center gap-3">
                        <StudentAvatar
                          name={fullName || 'Học sinh khối 7'}
                          initials={getInitials(fullName || 'HS')}
                          avatarUrl={selectedAvatar}
                          size="lg"
                        />

                        <div className="flex flex-wrap items-center gap-2">
                          {AVATAR_PRESETS.map((preset) => {
                            const active = selectedAvatar === preset.id;
                            return (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => {
                                  setSelectedAvatar(preset.id);
                                  setAvatarError(null);
                                }}
                                aria-label={`Chọn avatar ${preset.label}`}
                                aria-pressed={active}
                                className={`rounded-full p-0.5 transition-transform ${
                                  active
                                    ? 'ring-2 ring-sky-600 scale-105'
                                    : 'opacity-80 hover:opacity-100'
                                }`}
                              >
                                <StudentAvatar
                                  name={preset.label}
                                  initials=""
                                  avatarUrl={preset.id}
                                  size="sm"
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <input
                          ref={fileInputRef}
                          id="reg-avatar-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarUpload}
                          className="sr-only"
                        />
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Upload className="h-4 w-4" aria-hidden="true" />
                          <span>Tải ảnh từ máy</span>
                        </Button>
                        <span className="text-xs text-slate-500">
                          PNG/JPG tối đa 2MB
                        </span>
                      </div>

                      {avatarError && (
                        <p className="text-sm text-rose-600" role="alert">
                          {avatarError}
                        </p>
                      )}
                    </fieldset>

                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-[15px] text-rose-800 leading-relaxed"
                        data-testid="auth-error-alert"
                      >
                        {submitError}
                      </div>
                    )}

                    <Button type="submit" variant="accent" size="lg" fullWidth>
                      <span>Đăng ký</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </form>
                )}
              </div>
            </Card>
          </section>
        </div>
      </main>
    </div>
  );
}
