import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Eye, EyeOff, KeyRound, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from './Button';
import { Modal } from './Modal';

interface TeacherPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TeacherPasswordModal({
  isOpen,
  onClose,
}: TeacherPasswordModalProps) {
  const {
    user,
    isCustomTeacherPassword,
    changeTeacherPassword,
    resetTeacherPasswordToDefault,
  } = useAuth();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setShowPasswords(false);
      setFieldErrors({});
      setFormError(null);
      setSuccessNotice(null);
    }
  }, [isOpen]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFormError(null);
    setSuccessNotice(null);

    const result = changeTeacherPassword({
      currentPassword,
      newPassword,
      confirmPassword,
    });

    if (!result.ok) {
      setFieldErrors(result.fieldErrors ?? {});
      if (!result.fieldErrors || Object.keys(result.fieldErrors).length === 0) {
        setFormError(result.error ?? 'Không thể đổi mật khẩu. Vui lòng thử lại.');
      }
      return;
    }

    setFieldErrors({});
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setSuccessNotice(
      result.notice ??
        'Đổi mật khẩu thành công! Mật khẩu mới đã được lưu cho các lần đăng nhập tiếp theo.',
    );
  };

  const handleRestoreDefault = () => {
    resetTeacherPasswordToDefault();
    setFieldErrors({});
    setFormError(null);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setSuccessNotice(
      'Đã khôi phục mật khẩu về giá trị mặc định trong cấu hình hệ thống.',
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Đổi mật khẩu tài khoản Quản lý"
      subtitle={
        user
          ? `Tài khoản giáo viên duy nhất: @${user.username}`
          : 'Cập nhật mật khẩu đăng nhập Trang Quản lý'
      }
      size="md"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
        data-testid="teacher-password-form"
      >
        {successNotice && (
          <div
            role="status"
            data-testid="password-change-success"
            className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-[15px] text-emerald-900 flex items-start gap-2.5 leading-relaxed"
          >
            <CheckCircle2
              className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{successNotice}</span>
          </div>
        )}

        {formError && (
          <div
            role="alert"
            className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-[15px] text-rose-800 leading-relaxed"
          >
            {formError}
          </div>
        )}

        <div>
          <label
            htmlFor="teacher-current-password"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Mật khẩu hiện tại
          </label>
          <input
            id="teacher-current-password"
            type={showPasswords ? 'text' : 'password'}
            autoComplete="current-password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Nhập mật khẩu đang dùng..."
            className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
          />
          {fieldErrors.currentPassword && (
            <p className="mt-1.5 text-sm text-rose-600" role="alert">
              {fieldErrors.currentPassword}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="teacher-new-password"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Mật khẩu mới
          </label>
          <input
            id="teacher-new-password"
            type={showPasswords ? 'text' : 'password'}
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Ít nhất 6 ký tự..."
            className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
          />
          {fieldErrors.newPassword && (
            <p className="mt-1.5 text-sm text-rose-600" role="alert">
              {fieldErrors.newPassword}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="teacher-confirm-password"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Xác nhận mật khẩu mới
          </label>
          <input
            id="teacher-confirm-password"
            type={showPasswords ? 'text' : 'password'}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Nhập lại mật khẩu mới..."
            className="w-full min-h-[46px] px-4 rounded-xl border border-sky-200 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
          />
          {fieldErrors.confirmPassword && (
            <p className="mt-1.5 text-sm text-rose-600" role="alert">
              {fieldErrors.confirmPassword}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => setShowPasswords((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-900"
          >
            {showPasswords ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{showPasswords ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}</span>
          </button>

          {isCustomTeacherPassword && (
            <button
              type="button"
              onClick={handleRestoreDefault}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Về mật khẩu mặc định</span>
            </button>
          )}
        </div>

        <div className="pt-3 border-t border-sky-100 flex items-center justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Đóng
          </Button>
          <Button type="submit" variant="primary">
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            <span>Lưu mật khẩu mới</span>
          </Button>
        </div>
      </form>
    </Modal>
  );
}
