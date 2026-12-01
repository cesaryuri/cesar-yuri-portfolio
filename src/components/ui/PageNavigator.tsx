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
  const labels: Record<PageId, string> = {
    home: copy.nav.home,
    engineering: copy.nav.engineering,
    lab: copy.nav.lab,
    contact: copy.nav.contact,
  };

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
            <span>{prevPage ? labels[prevPage] : copy.paginationPrev}</span>
          </button>

          <div className="page-dots-group">
            <span className="page-counter-label">
              PAGE 0{currentIndex + 1} / 0{totalPages}
            </span>
            {/* Mobile-only quick tabs (Desktop uses TopBar) */}
            <div className="page-dots mobile-only-tabs" role="tablist" aria-label="Mobile page switcher">
              {PAGE_ORDER.map((pageId, idx) => (
                <button
                  key={pageId}
                  type="button"
                  role="tab"
                  aria-selected={activePage === pageId}
                  title={labels[pageId]}
                  className={`page-dot-btn ${activePage === pageId ? 'active' : ''}`}
                  onClick={() => onSelectPage(pageId)}
                >
                  0{idx + 1}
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
            <span>{nextPage ? labels[nextPage] : copy.paginationNext}</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
