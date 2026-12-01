import { useEffect, useState } from 'react';
import { Lang } from '../data/portfolio';

export type Theme = 'light' | 'dark';

export function usePreferences() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('cy_lang');
    return saved === 'en' ? 'en' : 'pt';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('cy_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem('cy_lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('cy_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return { lang, setLang, theme, setTheme };
}
