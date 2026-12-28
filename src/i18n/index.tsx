import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { readSetting, saveSetting } from '../lib/storage';
import { en } from './en';
import { hu } from './hu';
import type { Texts } from './types';

/** To add a language: copy en.ts, translate it, and add it here and to `languageNames`. */
export const languages = { en, hu } satisfies Record<string, Texts>;
export type Language = keyof typeof languages;
export const languageNames: Record<Language, string> = { en: 'English', hu: 'Magyar' };
export const languageIds = Object.keys(languages) as Language[];

const STORAGE_KEY = 'language';
const isLanguage = (value: string | null): value is Language => (languageIds as (string | null)[]).includes(value);

/** The visitor's own choice first, then the browser's preferred languages, then English. */
function getInitialLanguage(): Language {
  const stored = readSetting(STORAGE_KEY);
  if (isLanguage(stored)) return stored;
  return navigator.languages.map((tag) => tag.slice(0, 2).toLowerCase()).find(isLanguage) ?? 'en';
}

interface LanguageValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Texts;
}

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const t: Texts = languages[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.metaDescription);
  }, [language, t]);

  const setLanguage = (next: Language) => {
    saveSetting(STORAGE_KEY, next);
    setLanguageState(next);
  };

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage needs a LanguageProvider around it');
  return value;
}

/** All texts in the current language. */
export const useTexts = (): Texts => useLanguage().t;
