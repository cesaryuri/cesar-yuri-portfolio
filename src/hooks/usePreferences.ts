import { useEffect, useState } from 'react';
import { Lang, Theme } from '../types/portfolio';
import { defaultStorage, StorageAdapter } from '../services/storage';

const LANG_KEY = 'cy_lang';
const THEME_KEY = 'cy_theme';

export function usePreferences(storage: StorageAdapter = defaultStorage) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = storage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'pt';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = storage.getItem(THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    storage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang, storage]);

  useEffect(() => {
    storage.setItem(THEME_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme, storage]);

  return { lang, setLang, theme, setTheme };
}
