import type { MouseEvent, ReactNode } from 'react';
import { useHref, useNavigate } from 'react-router-dom';
import { Button } from './ds';

interface ButtonLinkProps {
  to: string;
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

/** Design system button that opens a page of this site. */
export function ButtonLink({ to, variant = 'primary', children }: ButtonLinkProps) {
  const href = useHref(to);
  const navigate = useNavigate();
  const onClick = (event: MouseEvent) => {
    // Leave "open in a new tab" clicks to the browser.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(to);
  };
  return (
    <Button as="a" size="lg" variant={variant} href={href} onClick={onClick}>
      {children}
    </Button>
  );
}
