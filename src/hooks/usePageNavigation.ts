import { useCallback, useEffect, useState } from 'react';
import { PageId } from '../types/portfolio';

export const PAGE_ORDER: PageId[] = [
  'home',
  'modules',
  'patchbay',
  'questlog',
  'lab',
  'contact',
];

function parseHashToPage(): PageId {
  const raw = window.location.hash.replace('#', '').trim() as PageId;
  return PAGE_ORDER.includes(raw) ? raw : 'home';
}

export function usePageNavigation() {
  const [activePage, setActivePage] = useState<PageId>(() => parseHashToPage());

  useEffect(() => {
    const onHashChange = () => setActivePage(parseHashToPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const goToPage = useCallback((page: PageId) => {
    setActivePage(page);
    const targetHash = page === 'home' ? '' : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const currentIndex = PAGE_ORDER.indexOf(activePage);
  const totalPages = PAGE_ORDER.length;

  const goPrev = useCallback(() => {
    if (currentIndex > 0) goToPage(PAGE_ORDER[currentIndex - 1]);
  }, [currentIndex, goToPage]);

  const goNext = useCallback(() => {
    if (currentIndex < totalPages - 1) goToPage(PAGE_ORDER[currentIndex + 1]);
  }, [currentIndex, totalPages, goToPage]);

  return {
    activePage,
    currentIndex,
    totalPages,
    goToPage,
    goPrev,
    goNext,
  };
}
