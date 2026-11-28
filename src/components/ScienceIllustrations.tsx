import { useState } from 'react';
import { ILLUSTRATION_ASSETS } from '../data/mockData';
import type { SubjectArea } from '../types/lms';

interface SvgProps {
  className?: string;
}

/** Minh họa Kính hiển vi quang học (Sinh học) */
export function MicroscopeIllustration({ className = 'w-14 h-14' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="40" cy="40" r="36" fill="#E0F2FE" />
      <rect x="20" y="59" width="40" height="7" rx="3.5" fill="#0284C7" />
      <path
        d="M48 24C56 27 59 38 55 48C52 54 46 58 38 59"
        stroke="#0369A1"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect
        x="34"
        y="17"
        width="10"
        height="24"
        rx="4"
        transform="rotate(24 34 17)"
        fill="#38BDF8"
        stroke="#0369A1"
        strokeWidth="2.5"
      />
      <rect
        x="24"
        y="46"
        width="22"
        height="4.5"
        rx="2.25"
        fill="#0F172A"
      />
      <circle cx="51" cy="36" r="4.5" fill="#F97316" />
      <rect
        x="38"
        y="12"
        width="7"
        height="6"
        rx="2"
        transform="rotate(24 38 12)"
        fill="#0369A1"
      />
    </svg>
  );
}

/** Minh họa Nguyên tử và lớp vỏ electron (Hóa học) */
export function AtomIllustration({ className = 'w-14 h-14' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="40" cy="40" r="36" fill="#FEF3C7" />
      <ellipse
        cx="40"
        cy="40"
        rx="26"
        ry="11"
        transform="rotate(-30 40 40)"
        stroke="#0284C7"
        strokeWidth="2.5"
      />
      <ellipse
        cx="40"
        cy="40"
        rx="26"
        ry="11"
        transform="rotate(30 40 40)"
        stroke="#0284C7"
        strokeWidth="2.5"
      />
      <ellipse
        cx="40"
        cy="40"
        rx="26"
        ry="11"
        transform="rotate(90 40 40)"
        stroke="#0EA5E9"
        strokeWidth="2.5"
      />
      <circle cx="40" cy="40" r="7.5" fill="#EA580C" />
      <circle cx="37.5" cy="37.5" r="2.5" fill="#FDBA74" />
      <circle cx="19" cy="28" r="3.5" fill="#0369A1" />
      <circle cx="61" cy="52" r="3.5" fill="#0369A1" />
      <circle cx="40" cy="14" r="3.5" fill="#D97706" />
    </svg>
  );
}

/** Minh họa Lá cây quang hợp (Sinh học) */
export function LeafIllustration({ className = 'w-14 h-14' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="40" cy="40" r="36" fill="#DCFCE7" />
      <path
        d="M22 57C22 34 36 20 59 20C59 43 45 57 22 57Z"
        fill="#10B981"
        stroke="#047857"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 60L51 29"
        stroke="#065F46"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M34 46L34 35M43 37L43 29M34 46L44 46"
        stroke="#A7F3D0"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Minh họa Bình thí nghiệm (KHTN chung) */
export function LabFlaskIllustration({ className = 'w-14 h-14' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="40" cy="40" r="36" fill="#E0F2FE" />
      <path
        d="M33 19H47V29L58 55C59.3 58 57.1 61 53.8 61H26.2C22.9 61 20.7 58 22 55L33 29V19Z"
        fill="#FFFFFF"
        stroke="#0369A1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 44H52.5L56.5 54C57.3 56 55.8 58 53.6 58H26.4C24.2 58 22.7 56 23.5 54L27.5 44Z"
        fill="#38BDF8"
      />
      <rect x="30" y="15" width="20" height="4" rx="2" fill="#0369A1" />
      <circle cx="36" cy="51" r="2.5" fill="#FFFFFF" />
      <circle cx="45" cy="48" r="2" fill="#FFFFFF" />
      <circle cx="41" cy="35" r="2.2" fill="#0EA5E9" />
    </svg>
  );
}

export function SubjectIllustration({
  subject,
  className = 'w-12 h-12',
}: {
  subject: SubjectArea;
  className?: string;
}) {
  if (subject === 'Sinh học') return <LeafIllustration className={className} />;
  if (subject === 'Hóa học') return <AtomIllustration className={className} />;
  return <MicroscopeIllustration className={className} />;
}

interface LessonCoverImageProps {
  illustrationKey: 'biology' | 'chemistry' | 'physics';
  subject: SubjectArea;
  title: string;
}

export function LessonCoverImage({
  illustrationKey,
  subject,
  title,
}: LessonCoverImageProps) {
  const [failed, setFailed] = useState(false);
  const src = ILLUSTRATION_ASSETS[illustrationKey];

  if (failed || !src) {
    return (
      <div className="aspect-[16/10] w-full bg-sky-100/80 flex flex-col items-center justify-center gap-3 p-4 text-center">
        <SubjectIllustration subject={subject} className="w-16 h-16" />
        <span className="text-sm font-semibold text-sky-900">{subject}</span>
      </div>
    );
  }

  return (
    <div className="aspect-[16/10] w-full overflow-hidden bg-sky-100/60">
      <img
        src={src}
        alt={`Minh họa bài giảng ${title}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
