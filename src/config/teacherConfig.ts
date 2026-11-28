/**
 * Cấu hình tài khoản Quản lý (Giáo viên) duy nhất của hệ thống LMS KHTN Khối 7.
 * Đọc từ biến môi trường Vite (VITE_ADMIN_USERNAME, VITE_ADMIN_PASSWORD, VITE_ADMIN_NAME)
 * kèm giá trị dự phòng để chạy local ổn định và không bị mất khi xóa dữ liệu học sinh.
 */
export interface SystemTeacherConfig {
  id: string;
  username: string;
  password: string;
  fullName: string;
  email: string;
  className: string;
  avatarInitials: string;
}

export const ADMIN_PASSWORD_STORAGE_KEY = 'khtn_lms_admin_password_v1';

const env =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env ??
  {};

const resolvedAdminUsername = (
  env.VITE_ADMIN_USERNAME ||
  env.VITE_TEACHER_USERNAME ||
  'gv_khtn7'
)
  .trim()
  .toLowerCase();

const resolvedAdminPassword =
  env.VITE_ADMIN_PASSWORD || env.VITE_TEACHER_PASSWORD || 'Khtn7@2026';

const resolvedAdminName = (
  env.VITE_ADMIN_NAME ||
  env.VITE_TEACHER_NAME ||
  'Thầy Huy'
).trim();

function deriveInitials(displayName: string): string {
  const cleaned = displayName.split(/[—–-]/)[0]?.trim() || displayName;
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'GV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export const SYSTEM_TEACHER_CONFIG: SystemTeacherConfig = {
  id: 'teacher-1',
  username: resolvedAdminUsername,
  password: resolvedAdminPassword,
  fullName: resolvedAdminName,
  email: 'gv.khtn7@khoahoclab.edu.vn',
  className: 'Tổ KHTN',
  avatarInitials: deriveInitials(resolvedAdminName),
};

export const GRADE_7_CLASSES = [
  'Lớp 7A',
  'Lớp 7B',
  'Lớp 7C',
  'Lớp 7D',
  'Lớp 7E',
] as const;

export type Grade7ClassName = (typeof GRADE_7_CLASSES)[number];
