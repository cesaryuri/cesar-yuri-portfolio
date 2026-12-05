import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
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

const PILL_LABELS: Record<Lang, Record<PageId, string>> = {
  pt: {
    home: 'CONSOLE',
    engineering: 'TRAJETÓRIA & STACK',
    lab: 'SOBRE & BANCADA',
    contact: 'CONTATO',
  },
  en: {
    home: 'CONSOLE',
    engineering: 'EXPERIENCE & STACK',
    lab: 'ABOUT & BENCH',
    contact: 'CONTACT',
  },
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
  const [isNearBottom, setIsNearBottom] = useState(false);
  const [isHoveringEdge, setIsHoveringEdge] = useState(false);
  const [isManuallyOpened, setIsManuallyOpened] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const checkBottom = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 72;
      setIsNearBottom(atBottom);
      return atBottom;
    };

    lastScrollYRef.current = window.scrollY;
    checkBottom();
    setIsManuallyOpened(false);

    const onScroll = () => {
      const currentY = window.scrollY;
      const moved = Math.abs(currentY - lastScrollYRef.current);
      const reachedBottom = checkBottom();

      // Any deliberate scroll away from the bottom collapses a manually opened dock back to the pill
      if (!reachedBottom && moved > 10) {
        setIsManuallyOpened(false);
      }

      lastScrollYRef.current = currentY;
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

  // Tap/click outside closes a manually opened dock back to the corner pill (great for mobile)
  useEffect(() => {
    if (!isManuallyOpened) return;
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsManuallyOpened(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isManuallyOpened]);

  const isExpanded = isNearBottom || isHoveringEdge || isManuallyOpened;

  const labels: Record<PageId, string> = {
    home: copy.nav.home,
    engineering: copy.nav.engineering,
    lab: copy.nav.lab,
    contact: copy.nav.contact,
  };
  const pillLabel = PILL_LABELS[lang][activePage];

  const prevPage = currentIndex > 0 ? PAGE_ORDER[currentIndex - 1] : null;
  const nextPage = currentIndex < totalPages - 1 ? PAGE_ORDER[currentIndex + 1] : null;

  return (
    <div ref={navRef} className="page-navigator page-navigator-floating">
      {/* Compact side pill — shown at top & mid-page; slides out when full dock opens */}
      <button
        type="button"
        className={`page-nav-pill ${isExpanded ? 'is-hidden' : ''}`}
        onClick={() => setIsManuallyOpened(true)}
        aria-expanded={isExpanded}
        title={
          lang === 'pt'
            ? `Páginas (${currentIndex + 1}/${totalPages} · ${pillLabel}) — clique para abrir`
            : `Pages (${currentIndex + 1}/${totalPages} · ${pillLabel}) — click to expand`
        }
        aria-label={
          lang === 'pt'
            ? `Abrir navegação de páginas (Página ${currentIndex + 1} de ${totalPages}: ${pillLabel})`
            : `Open page navigation (Page ${currentIndex + 1} of ${totalPages}: ${pillLabel})`
        }
      >
        <span className="led led-online" aria-hidden="true" />
        <span className="page-nav-pill-count">
          0{currentIndex + 1}/0{totalPages}
        </span>
        <span className="page-nav-pill-sep" aria-hidden="true">·</span>
        <span className="page-nav-pill-name">{pillLabel}</span>
        <ChevronUp size={13} aria-hidden="true" />
      </button>

      {/* Original Hardware Dock — shown at bottom of page, on pill tap, or bottom-edge hover */}
      <div className={`container page-nav-dock-wrap ${isExpanded ? '' : 'is-collapsed'}`}>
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
