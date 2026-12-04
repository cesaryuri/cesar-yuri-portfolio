import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  currentPage: number;
  totalPages: number;
  prevLabel: string;
  nextLabel: string;
  bankLabel: string;
  onPageChange: (page: number) => void;
}

export function CartridgePagination({
  currentPage,
  totalPages,
  prevLabel,
  nextLabel,
  bankLabel,
  onPageChange,
}: Props) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const toBankLetter = (n: number) => String.fromCharCode(64 + n);

  return (
    <div className="tray-pagination" role="navigation" aria-label="Cartridge tray pagination">
      <button
        type="button"
        className="hw-btn hw-btn-secondary hw-btn-sm pagination-nav-btn"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft size={14} />
        <span>{prevLabel}</span>
      </button>

      <div className="pagination-bank-group">
        <span className="pagination-bank-label">
          {bankLabel} {toBankLetter(currentPage)} / {toBankLetter(totalPages)}
        </span>
        <div className="pagination-slots">
          {pages.map((page) => {
            const isActive = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                className={`pagination-slot-btn ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onPageChange(page)}
              >
                <span className={`slot-led ${isActive ? 'lit' : ''}`} />
                <span>{toBankLetter(page)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="hw-btn hw-btn-secondary hw-btn-sm pagination-nav-btn"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <span>{nextLabel}</span>
        <ChevronRight size={14} />
      </button>
    </div>
  );
}
