import { useEffect, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { pageByPath, pages } from '../data/routes';
import { languageIds, languageNames, useLanguage } from '../i18n';
import type { Theme } from '../hooks/useTheme';
import { CommandBar } from './CommandBar';
import { Logo } from './Logo';
import { TabBar } from './TabBar';

interface ShellProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  children: ReactNode;
}

/**
 * Frame around every page: top bar, file menu on the left, command bar at the bottom.
 * On phones and tablets the file menu becomes a tab bar and the command bar ends the page.
 */
export function Shell({ theme, onThemeChange, children }: ShellProps) {
  const { language, setLanguage, t } = useLanguage();
  const page = pageByPath(useLocation().pathname);
  const otherTheme: Theme = theme === 'dark' ? 'light' : 'dark';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  useEffect(() => {
    const { title } = t.pages[page.id];
    document.title = page.id === 'home' ? title : `${title} · ${t.name}`;
  }, [page, t]);

  return (
    <div className="shell">
      <header className="topbar">
        <div className="topbar__inner">
          <Link to="/" className="topbar__logo plain-link">
            <Logo />
            <span>{t.name}</span>
          </Link>
          <div className="topbar__actions">
            <div className="languages" role="group" aria-label={t.ui.language}>
              {languageIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  className="text-button"
                  lang={id}
                  aria-label={`${id.toUpperCase()}, ${languageNames[id]}`}
                  aria-pressed={id === language}
                  onClick={() => setLanguage(id)}
                >
                  {id.toUpperCase()}
                </button>
              ))}
            </div>
            <button type="button" className="text-button" onClick={() => onThemeChange(otherTheme)}>
              {t.ui[otherTheme]}
            </button>
          </div>
        </div>
      </header>

      <div className="shell__body">
        <nav className="sidebar" aria-label={t.ui.siteMenu}>
          <ul>
            {pages.map((item) => (
              <li key={item.id}>
                <NavLink to={item.path} end className="sidebar__link plain-link">
                  {item.branch && (
                    <span className="sidebar__branch" aria-hidden="true">
                      {item.branch}
                    </span>
                  )}
                  {t.pages[item.id].name}
                  {item.folder && '/'}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <main className="shell__main">{children}</main>
      </div>

      <CommandBar key={page.id} page={page} theme={theme} onThemeChange={onThemeChange} />
      <TabBar />
    </div>
  );
}
