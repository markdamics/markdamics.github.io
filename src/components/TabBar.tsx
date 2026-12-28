import { NavLink } from 'react-router-dom';
import { pages } from '../data/routes';
import { useTexts } from '../i18n';

/** Phone and tablet menu at the bottom of the screen. Project pages keep "projects" marked. */
export function TabBar() {
  const t = useTexts();
  return (
    <nav className="tabbar" aria-label={t.ui.siteMenu}>
      {pages
        .filter((page) => page.parent !== 'projects')
        .map((page) => (
          <NavLink key={page.id} to={page.path} end={page.id === 'home'} className="tabbar__link plain-link">
            {t.pages[page.id].name}
          </NavLink>
        ))}
    </nav>
  );
}
