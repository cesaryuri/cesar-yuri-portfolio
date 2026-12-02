import { useEffect, useState } from 'react';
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
  const [isVisible, setIsVisible] = useState(true);
  const [isNearBottom, setIsNearBottom] = useState(false);
  const [isHoveringEdge, setIsHoveringEdge] = useState(false);

  useEffect(() => {
    const checkBottom = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 72;
      setIsNearBottom(atBottom);
      return atBottom;
    };

    const atBottom = checkBottom();
    setIsVisible(atBottom || window.scrollY < 16);

    const onScroll = () => {
      const reachedBottom = checkBottom();
      setIsVisible(reachedBottom);
    };

    const onMouseMove = (e: MouseEvent) => {
      const nearEdge = e.clientY >= window.innerHeight - 72;
      setIsHoveringEdge(nearEdge);
    };

    const onMouseLeave = () => setIsHoveringEdge(false);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', checkBottom, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', checkBottom);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [activePage]);

  const shouldShow = isVisible || isNearBottom || isHoveringEdge;

  const labels: Record<PageId, string> = {
    home: copy.nav.home,
    engineering: copy.nav.engineering,
    lab: copy.nav.lab,
    contact: copy.nav.contact,
  };

  const prevPage = currentIndex > 0 ? PAGE_ORDER[currentIndex - 1] : null;
  const nextPage = currentIndex < totalPages - 1 ? PAGE_ORDER[currentIndex + 1] : null;

  return (
    <div
      className={`page-navigator page-navigator-floating ${
        shouldShow ? '' : 'is-hidden'
      }`}
    >
      <div className="container">
        <div className="page-nav-dock">
          <button
            type="button"
            className="hw-btn hw-btn-secondary hw-btn-sm pagination-nav-btn"
            aria-label={prevPage ? labels[prevPage] : copy.paginationPrev}
            disabled={!prevPage}
            onClick={onPrev}
          >
            <ChevronLeft size={14} />
            <span>{prevPage ? labels[prevPage] : copy.paginationPrev}</span>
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
            aria-label={nextPage ? labels[nextPage] : copy.paginationNext}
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
