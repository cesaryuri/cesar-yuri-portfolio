import { CSSProperties } from 'react';
import { Lang, MODULES_META, ProjectCartridge, UI_COPY } from '../data/portfolio';
import { useCardTilt3D } from '../hooks/useCardTilt3D';
import { StackPills } from './ui/StackPills';

interface Props {
  project: ProjectCartridge;
  lang: Lang;
  isSelected: boolean;
  isWide: boolean;
  onSelect: () => void;
  onEject: () => void;
  onOpenCase: () => void;
}

export function Cartridge3D({
  project,
  lang,
  isSelected,
  isWide,
  onSelect,
  onEject,
  onOpenCase,
}: Props) {
  const meta = MODULES_META[project.module];
  const copy = UI_COPY[lang];
  const { tiltStyle, onMouseMove, onMouseLeave } = useCardTilt3D();

  // When plugged into the Game Boy, leave an empty recessed slot in the tray
  if (isSelected) {
    return (
      <div className={`cartridge-scene ${isWide ? 'wide' : ''}`}>
        <div
          className="cartridge-empty-slot"
          style={{ borderColor: meta.colorVar }}
        >
          <div className="empty-slot-top">
            <span className="led" style={{ background: meta.colorVar }} />
            <span>
              {project.code} · {copy.pluggedLabel}
            </span>
          </div>
          <div className="empty-slot-title">{project.title[lang]}</div>
          <p className="empty-slot-hint">
            {lang === 'pt'
              ? 'Cartucho encaixado no Game Boy lá em cima.'
              : 'Cartridge currently loaded in the Game Boy above.'}
          </p>
          <div className="empty-slot-actions">
            <button
              type="button"
              className="hw-btn hw-btn-secondary hw-btn-sm"
              onClick={onEject}
            >
              <span>▲</span>
              <span>{lang === 'pt' ? 'Devolver' : 'Eject'}</span>
            </button>
            <button
              type="button"
              className="hw-btn hw-btn-primary hw-btn-sm"
              style={{ background: meta.colorVar }}
              onClick={onOpenCase}
            >
              <span>▶</span>
              <span>{copy.inspectCase}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const cardStyle: CSSProperties = {
    ...tiltStyle,
  };

  const shellClass =
    project.shellColor && project.shellColor !== 'default'
      ? `cartridge-shell-${project.shellColor}`
      : '';

  return (
    <div className={`cartridge-scene ${isWide ? 'wide' : ''}`}>
      <article
        className={`cartridge-card cartridge-gb-3d ${shellClass} ${isSelected ? 'selected' : ''}`}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={cardStyle}
      >
        {/* Game Boy Header: Grip Ribs + Engraved Oval + Corner Notch */}
        <div className="cartridge-top">
          <div className="grip-ribs" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="gb-oval-badge" aria-hidden="true">
            <span>CY-16 PAK</span>
          </div>
          <span className="cartridge-code-tag">{project.code}</span>
        </div>

        {/* Recessed Sticker Label with Subtle Satin Glare */}
        <div className="cartridge-body-shell">
          <div className="cartridge-label-recess">
            <div className="cartridge-label">
              <div className="label-glare" aria-hidden="true" />
              <div
                className="cartridge-label-banner"
                style={{ background: meta.colorVar }}
              >
                <span className="label-mod-chip">{meta.code}</span>
                <span>{project.badge[lang]}</span>
              </div>

              <div className="cartridge-label-body">
                <div className="cartridge-title">{project.title[lang]}</div>
                <p className="cartridge-desc">{project.shortDesc[lang]}</p>

                <StackPills items={project.stack} limit={isWide ? 5 : 4} compact />

                <div className="cartridge-footer-row">
                  <span style={{ color: meta.colorVar }}>
                    {isSelected ? `● ${copy.pluggedLabel}` : `▶ ${copy.insertLabel}`}
                  </span>
                  <button
                    type="button"
                    className="cartridge-case-link"
                    aria-label={`${copy.inspectCase}: ${project.title[lang]}`}
                    onClick={() => {
                      onSelect();
                      onOpenCase();
                    }}
                  >
                    {copy.inspectCase} ↗
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Engraved Down Arrow + Gold Edge Connector Pins */}
        <div className="gb-bottom-guide" aria-hidden="true">
          <span className="gb-insert-triangle" />
        </div>
        <div className="edge-connector" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, idx) => (
            <span className="edge-pin" key={idx} />
          ))}
        </div>
        <button
          type="button"
          className="cartridge-select-overlay"
          aria-label={`${project.title[lang]} — ${
            isSelected ? copy.pluggedLabel : copy.insertLabel
          }`}
          aria-pressed={isSelected}
          onClick={onSelect}
        />
      </article>
    </div>
  );
}
