import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { pageById, pages, type PageId, type PageInfo } from '../data/routes';
import { available, contact, cvPdfPath } from '../data/site';
import { languageIds, languages, useLanguage, type Language } from '../i18n';
import type { Theme } from '../hooks/useTheme';
import { BUILD_EVENT } from './StackAnimation';

/** Lower case and without accents, so "fooldal" works as well as "főoldal". */
const plain = (text: string): string =>
  text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

/** Every word that opens a page. Page names work in all languages. */
const PAGE_NAMES = new Map<string, PageId>([
  ['whoami', 'about'],
  ['skills', 'about'],
  ['hire', 'contact'],
  ['work', 'projects'],
  ['geomant', 'experience'],
  ...pages.map((p): [string, PageId] => [p.id, p.id]),
  ...languageIds.flatMap((id) => pages.map((p): [string, PageId] => [plain(languages[id].pages[p.id].name), p.id])),
]);

const OUTSIDE = new Map<string, string>([
  ['cv', cvPdfPath],
  ['github', contact.github],
  ['linkedin', contact.linkedin],
  ['mail', `mailto:${contact.email}`],
]);

const history: string[] = [];

interface CommandBarProps {
  page: PageInfo;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export function CommandBar({ page, theme, onThemeChange }: CommandBarProps) {
  const { language, setLanguage, t } = useLanguage();
  const texts = t.commandBar;
  const navigate = useNavigate();
  const [value, setValue] = useState('');
  const [reply, setReply] = useState<{ language: Language; text: string } | null>(null);
  const cursor = useRef(history.length);

  const switchTheme = (next: Theme): string => {
    onThemeChange(next);
    return texts.theme[next];
  };

  const nameOf = (id: PageId): string => t.pages[id].name;

  /** Address of a page as a folder path, for example ~/projects/logic. */
  const pathOf = (info: PageInfo): string =>
    info.parent ? `${pathOf(pageById(info.parent))}/${nameOf(info.id)}` : '~';

  /** Runs one command and returns the answer to show. */
  const run = (input: string): string => {
    const text = plain(input);
    switch (text) {
      case 'help':
        return texts.help(pages.map((p) => nameOf(p.id)).join(', '));
      case 'theme':
        return switchTheme(theme === 'dark' ? 'light' : 'dark');
      case 'light':
      case 'dark':
        return switchTheme(text);
      case 'ls':
        return pages
          .filter((p) => p.parent === (page.id === 'projects' ? 'projects' : 'home'))
          .map((p) => nameOf(p.id) + (p.folder ? '/' : ''))
          .join('  ');
      case 'pwd':
        return pathOf(page);
      case 'status':
        return available ? texts.available : texts.booked;
      case 'clear':
        return '';
      case 'build':
      case 'npm run build':
        if (page.id !== 'home') return texts.buildElsewhere;
        window.dispatchEvent(new Event(BUILD_EVENT));
        return texts.building;
      case 'cd ..':
      case 'back':
      case 'close':
        if (!page.parent) return texts.alreadyHome;
        navigate(pageById(page.parent).path);
        return '';
      case 'cd':
      case 'cd ~':
        navigate('/');
        return page.id === 'home' ? texts.alreadyHome : '';
    }

    const outside = OUTSIDE.get(text);
    if (outside) {
      window.open(outside, '_blank', 'noopener');
      return texts.opening(text);
    }

    const name = text
      .replace(/^(cd|open|cat|ls)\s+/, '')
      .replace(/\/+$/, '')
      // Only the last part of a path matters: ~/projects/logic opens logic.
      .replace(/^.*\//, '');
    const target = pages.find((p) => p.id === (PAGE_NAMES.get(name)));
    if (!target) return texts.unknown(input.trim().slice(0, 24));
    if (target.id === page.id) return texts.alreadyIn(nameOf(target.id));
    navigate(target.path);
    return '';
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!value.trim()) return;
    history.push(value);
    cursor.current = history.length;
    // A command that changes the language answers in the new one.
    const next = languageIds.find((id) => id === plain(value));
    if (next) {
      setLanguage(next);
      setReply({ language: next, text: languages[next].commandBar.language });
    } else {
      setReply({ language, text: run(value) });
    }
    setValue('');
  };

  /** Arrow up and down walk through earlier commands. */
  const onKeyDown = (event: KeyboardEvent) => {
    if ((event.key !== 'ArrowUp' && event.key !== 'ArrowDown') || !history.length) return;
    event.preventDefault();
    cursor.current = Math.max(0, Math.min(history.length, cursor.current + (event.key === 'ArrowUp' ? -1 : 1)));
    setValue(history[cursor.current] ?? '');
  };

  return (
    <div className="command">
      <div className="command__inner">
        <form className="command__form" onSubmit={onSubmit}>
          <label htmlFor="command">$</label>
          {!value && <span className="command__caret" aria-hidden="true" />}
          <input
            id="command"
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label={texts.label}
            placeholder={texts.placeholder}
          />
        </form>
        <p className="command__reply" aria-live="polite">
          {/* An answer in the previous language makes room for the hint. */}
          {reply?.language === language ? reply.text : t.pages[page.id].hint}
        </p>
      </div>
    </div>
  );
}
