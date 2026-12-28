import type { ReactNode } from 'react';

interface BadgeProps {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
  dot?: boolean;
  children: ReactNode;
}

/** Small uppercase status marker. Two words at most. */
export function Badge({ tone = 'neutral', dot, children }: BadgeProps) {
  return (
    <span className={`maho-badge maho-badge--${tone}`}>
      {dot && <span className="maho-badge__dot" />}
      {children}
    </span>
  );
}
