interface Props {
  label: string;
  text?: string;
  secondaryLabel?: string;
  secondaryText?: string;
  bullets?: string[];
  bulletsLabel?: string;
  accentColor?: string;
  highlight?: boolean;
}

export function CaseSectionSheet({
  label,
  text,
  secondaryLabel,
  secondaryText,
  bullets,
  bulletsLabel,
  accentColor,
  highlight = false,
}: Props) {
  return (
    <section
      className={`modal-sheet ${highlight ? 'modal-decision-sheet' : ''}`}
      style={accentColor ? { borderLeftColor: accentColor } : undefined}
    >
      <div className="modal-section-label">{label}</div>
      {text && (
        <p
          className="modal-sheet-text"
          style={highlight ? { color: 'var(--text-primary)' } : undefined}
        >
          {text}
        </p>
      )}

      {secondaryText && (
        <div className="case-sub-block">
          {secondaryLabel && (
            <div className="modal-section-label">{secondaryLabel}</div>
          )}
          <p className="modal-sheet-text">{secondaryText}</p>
        </div>
      )}

      {bullets && bullets.length > 0 && (
        <div className="case-sub-block">
          {bulletsLabel && (
            <div className="modal-section-label">{bulletsLabel}</div>
          )}
          <ul className="case-bullet-list">
            {bullets.map((item) => (
              <li key={item} className="case-bullet-item">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
