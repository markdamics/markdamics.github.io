import { useEffect, useState } from 'react';
import { readSetting, saveSetting } from '../lib/storage';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'theme';

function getInitialTheme(): Theme {
  const stored = readSetting(STORAGE_KEY);
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveSetting(STORAGE_KEY, theme);
  }, [theme]);

  return { theme, setTheme };
}
