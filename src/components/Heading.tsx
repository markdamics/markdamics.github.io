import { useEffect, useRef, useState, type ReactNode } from 'react';
import { prefersReducedMotion } from '../lib/storage';

/** The small "$ command" line. It types itself when it scrolls into view. */
export function Command({ children: text }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  /** Number of characters typed so far, or null when the whole text is shown. */
  const [typed, setTyped] = useState<number | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let count = 0;
        setTyped(0);
        timer = window.setInterval(() => {
          count += 1;
          setTyped(count);
          if (count >= text.length) window.clearInterval(timer);
        }, 40);
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      setTyped(null);
    };
  }, [text]);

  return (
    <p ref={ref} className="command-line" aria-hidden="true">
      $ {typed === null ? text : text.slice(0, typed)}
    </p>
  );
}

interface HeadingProps {
  command: string;
  title: string;
  children?: ReactNode;
}

export function PageHeading({ command, title, children }: HeadingProps) {
  return (
    <div className="heading heading--page">
      <Command>{command}</Command>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}

export function SectionHeading({ command, title, children }: HeadingProps) {
  return (
    <div className="heading">
      <Command>{command}</Command>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
