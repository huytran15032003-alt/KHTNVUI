import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'md' | 'lg';
  interactive?: boolean;
  children: ReactNode;
}

const PADDING_CLASSES = {
  none: '',
  md: 'p-6',
  lg: 'p-7 sm:p-8',
};

export function Card({
  padding = 'md',
  interactive = false,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`bg-white border border-sky-200/80 rounded-2xl ${PADDING_CLASSES[padding]} ${
        interactive
          ? 'transition-transform duration-150 hover:-translate-y-0.5 hover:border-sky-300'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
