import { useState } from 'react';
import type { AvatarPresetId } from '../types/lms';

export interface AvatarPresetOption {
  id: AvatarPresetId;
  label: string;
  bgClass: string;
  ringClass: string;
}

export const AVATAR_PRESETS: AvatarPresetOption[] = [
  {
    id: 'preset:leaf',
    label: 'Lá xanh',
    bgClass: 'bg-emerald-100',
    ringClass: 'ring-emerald-400',
  },
  {
    id: 'preset:atom',
    label: 'Nguyên tử',
    bgClass: 'bg-sky-100',
    ringClass: 'ring-sky-400',
  },
  {
    id: 'preset:microscope',
    label: 'Kính hiển vi',
    bgClass: 'bg-indigo-100',
    ringClass: 'ring-indigo-400',
  },
  {
    id: 'preset:flask',
    label: 'Bình thí nghiệm',
    bgClass: 'bg-amber-100',
    ringClass: 'ring-amber-400',
  },
  {
    id: 'preset:planet',
    label: 'Hành tinh',
    bgClass: 'bg-violet-100',
    ringClass: 'ring-violet-400',
  },
  {
    id: 'preset:compass',
    label: 'La bàn',
    bgClass: 'bg-orange-100',
    ringClass: 'ring-orange-400',
  },
];

function PresetSvg({ presetId }: { presetId: AvatarPresetId }) {
  switch (presetId) {
    case 'preset:leaf':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
          <rect width="48" height="48" rx="24" fill="#DCFCE7" />
          <path
            d="M15 33C15 21 24 14 34 14C34 25 27 33 15 33Z"
            fill="#10B981"
          />
          <path
            d="M14 34L27 21"
            stroke="#065F46"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'preset:atom':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
          <rect width="48" height="48" rx="24" fill="#E0F2FE" />
          <ellipse
            cx="24"
            cy="24"
            rx="14"
            ry="6"
            transform="rotate(30 24 24)"
            fill="none"
            stroke="#0284C7"
            strokeWidth="2.2"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="14"
            ry="6"
            transform="rotate(-30 24 24)"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="2.2"
          />
          <circle cx="24" cy="24" r="4" fill="#EA580C" />
        </svg>
      );
    case 'preset:microscope':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
          <rect width="48" height="48" rx="24" fill="#E0E7FF" />
          <path
            d="M25 13L30 17L24 25L19 21L25 13Z"
            fill="#4F46E5"
          />
          <path
            d="M29 19C33 21 34 27 30 32"
            fill="none"
            stroke="#312E81"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <rect x="14" y="33" width="20" height="4" rx="2" fill="#4338CA" />
          <rect x="16" y="27" width="11" height="2.5" rx="1.2" fill="#6366F1" />
        </svg>
      );
    case 'preset:flask':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
          <rect width="48" height="48" rx="24" fill="#FEF3C7" />
          <path
            d="M20 12H28V19L35 32C36 34 34.6 36 32.5 36H15.5C13.4 36 12 34 13 32L20 19V12Z"
            fill="#FFFFFF"
            stroke="#D97706"
            strokeWidth="2.2"
          />
          <path
            d="M16.5 28H31.5L33.5 32C34 33 33.2 34 32 34H16C14.8 34 14 33 14.5 32L16.5 28Z"
            fill="#F59E0B"
          />
          <circle cx="23" cy="24" r="1.8" fill="#0EA5E9" />
          <circle cx="27" cy="21" r="1.4" fill="#10B981" />
        </svg>
      );
    case 'preset:planet':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
          <rect width="48" height="48" rx="24" fill="#EDE9FE" />
          <circle cx="24" cy="24" r="9" fill="#7C3AED" />
          <ellipse
            cx="24"
            cy="24"
            rx="16"
            ry="4.5"
            transform="rotate(-18 24 24)"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.4"
          />
        </svg>
      );
    case 'preset:compass':
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
          <rect width="48" height="48" rx="24" fill="#FFEDD5" />
          <circle
            cx="24"
            cy="24"
            r="12"
            fill="#FFFFFF"
            stroke="#EA580C"
            strokeWidth="2.2"
          />
          <polygon points="24,14 27,24 24,22 21,24" fill="#DC2626" />
          <polygon points="24,34 27,24 24,26 21,24" fill="#0284C7" />
          <circle cx="24" cy="24" r="2" fill="#0F172A" />
        </svg>
      );
  }
}

interface StudentAvatarProps {
  name: string;
  initials: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-9 h-9 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-16 h-16 text-lg',
};

export function StudentAvatar({
  name,
  initials,
  avatarUrl,
  size = 'md',
  className = '',
}: StudentAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const sizeClass = SIZE_MAP[size];

  if (avatarUrl && avatarUrl.startsWith('preset:')) {
    return (
      <div
        className={`${sizeClass} rounded-full overflow-hidden shrink-0 border border-sky-200/80 ${className}`}
        title={name}
      >
        <PresetSvg presetId={avatarUrl as AvatarPresetId} />
      </div>
    );
  }

  if (avatarUrl && !imgFailed) {
    return (
      <img
        src={avatarUrl}
        alt={`Ảnh đại diện của ${name}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${sizeClass} rounded-full object-cover shrink-0 border border-sky-200/80 bg-sky-50 ${className}`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full bg-sky-600 text-white font-bold flex items-center justify-center shrink-0 ${className}`}
      aria-label={`Ảnh đại diện của ${name}`}
    >
      {initials}
    </div>
  );
}
