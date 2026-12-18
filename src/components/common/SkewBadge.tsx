import type { ReactNode } from 'react';

interface SkewBadgeProps {
  children: ReactNode;
  className?: string;
}

export function SkewBadge({ children, className = '' }: SkewBadgeProps) {
  return (
    <span
      className={`inline-flex -skew-x-12 items-center justify-center rounded-xs px-2.5 py-0.5 text-xs font-bold tracking-wide uppercase ${className}`}
    >
      <span className="skew-x-12">{children}</span>
    </span>
  );
}
