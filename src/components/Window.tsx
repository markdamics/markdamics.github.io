import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTexts } from '../i18n';

export interface Crumb {
  label: string;
  to?: string;
}

interface WindowProps {
  /** Path shown in the title bar after "~". */
  path?: Crumb[];
  /** Link on the right of the title bar. */
  action?: { label: string; to: string };
  /** Larger gaps between sections, used when one window is the whole page. */
  spacious?: boolean;
  children: ReactNode;
}

/** A terminal window: title bar with a path, content below. */
export function Window({ path = [], action, spacious, children }: WindowProps) {
  const t = useTexts();
  return (
    <section className="window">
      <div className="window__bar">
        <div className="window__path">
          <Link to="/" className="plain-link" aria-label={t.ui.home}>
            ~
          </Link>
          {path.map((crumb) => (
            <span key={crumb.label} className="window__crumb">
              <span aria-hidden="true">/</span>
              {crumb.to ? (
                <Link to={crumb.to} className="plain-link">
                  {crumb.label}
                </Link>
              ) : (
                <span className="window__here">{crumb.label}</span>
              )}
            </span>
          ))}
        </div>
        {action && (
          <Link to={action.to} className="plain-link">
            {action.label}
          </Link>
        )}
      </div>
      <div className={spacious ? 'window__body window__body--spacious' : 'window__body'}>{children}</div>
    </section>
  );
}
