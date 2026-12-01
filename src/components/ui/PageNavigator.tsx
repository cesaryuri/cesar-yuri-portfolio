import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Lang, PageId, UI_COPY } from '../../data/portfolio';
import { PAGE_ORDER } from '../../hooks/usePageNavigation';

interface Props {
  lang: Lang;
  activePage: PageId;
  currentIndex: number;
  totalPages: number;
  onSelectPage: (page: PageId) => void;
  onPrev: () => void;
  onNext: () => void;
}

const PAGE_LABELS: Record<PageId, Record<Lang, string>> = {
  home: { pt: '00. CONSOLE', en: '00. CONSOLE' },
  modules: { pt: '01. MÓDULOS', en: '01. MODULES' },
  patchbay: { pt: '02. PATCHBAY', en: '02. PATCHBAY' },
  questlog: { pt: '03. QUEST LOG', en: '03. QUEST LOG' },
  lab: { pt: '04. LAB', en: '04. LAB' },
  contact: { pt: '05. I/O PORTS', en: '05. I/O PORTS' },
};

export function PageNavigator({
  lang,
  activePage,
  currentIndex,
  totalPages,
  onSelectPage,
  onPrev,
  onNext,
}: Props) {
  const copy = UI_COPY[lang];
  const prevPage = currentIndex > 0 ? PAGE_ORDER[currentIndex - 1] : null;
  const nextPage = currentIndex < totalPages - 1 ? PAGE_ORDER[currentIndex + 1] : null;

  return (
    <div className="page-navigator">
      <div className="container">
        <div className="page-nav-dock">
          <button
            type="button"
            className="hw-btn hw-btn-secondary hw-btn-sm pagination-nav-btn"
            disabled={!prevPage}
            onClick={onPrev}
          >
            <ChevronLeft size={14} />
            <span>{prevPage ? PAGE_LABELS[prevPage][lang] : copy.paginationPrev}</span>
          </button>

          <div className="page-dots-group" role="tablist" aria-label="Page switcher">
            <span className="page-counter-label">
              PAGE 0{currentIndex + 1} / 0{totalPages}
            </span>
            <div className="page-dots">
              {PAGE_ORDER.map((pageId, idx) => (
                <button
                  key={pageId}
                  type="button"
                  role="tab"
                  aria-selected={activePage === pageId}
                  title={PAGE_LABELS[pageId][lang]}
                  className={`page-dot-btn ${activePage === pageId ? 'active' : ''}`}
                  onClick={() => onSelectPage(pageId)}
                >
                  0{idx}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="hw-btn hw-btn-primary hw-btn-sm pagination-nav-btn"
            disabled={!nextPage}
            onClick={onNext}
          >
            <span>{nextPage ? PAGE_LABELS[nextPage][lang] : copy.paginationNext}</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
