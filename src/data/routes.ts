/** Page addresses and menu structure. The names shown to visitors are in src/i18n. */
export type PageId = 'home' | 'projects' | 'logic' | 'devscribe' | 'experience' | 'about' | 'contact';

export interface PageInfo {
  id: PageId;
  path: string;
  /** Has pages below it, so its menu name ends with a slash. */
  folder?: boolean;
  /** Tree branch drawn before the name. */
  branch?: string;
  parent?: PageId;
}

export const pages: PageInfo[] = [
  { id: 'home', path: '/' },
  { id: 'projects', path: '/projects', folder: true, parent: 'home' },
  { id: 'logic', path: '/projects/logic', branch: '├ ', parent: 'projects' },
  { id: 'devscribe', path: '/projects/devscribe', branch: '└ ', parent: 'projects' },
  { id: 'experience', path: '/experience', parent: 'home' },
  { id: 'about', path: '/about', parent: 'home' },
  { id: 'contact', path: '/contact', parent: 'home' },
];

export const pageById = (id: PageId): PageInfo => pages.find((p) => p.id === id)!;
export const pageByPath = (path: string): PageInfo => pages.find((p) => p.path === path) ?? pages[0];
