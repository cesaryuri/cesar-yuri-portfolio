import { CSSProperties } from 'react';
import { Lang, MODULES_META, ProjectCartridge } from '../data/portfolio';
import { useCardTilt3D } from '../hooks/useCardTilt3D';
import { StackPills } from './ui/StackPills';

interface Props {
  project: ProjectCartridge;
  lang: Lang;
  isSelected: boolean;
  isWide: boolean;
  onSelect: () => void;
  onOpenCase: () => void;
}

export function Cartridge3D({
  project,
  lang,
  isSelected,
  isWide,
  onSelect,
  onOpenCase,
}: Props) {
  const meta = MODULES_META[project.module];
  const { tiltStyle, onMouseMove, onMouseLeave } = useCardTilt3D();

  const cardStyle: CSSProperties = {
    ...tiltStyle,
    outlineColor: isSelected ? meta.colorVar : undefined,
  };

  return (
    <div className={`cartridge-scene ${isWide ? 'wide' : ''}`}>
      <button
        type="button"
        className={`cartridge-card cartridge-gb-3d ${isSelected ? 'selected' : ''}`}
        onClick={onSelect}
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
                    {isSelected ? '● ACTIVE' : '▶ INSERT'}
                  </span>
                  <span
                    className="cartridge-case-link"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect();
                      onOpenCase();
                    }}
                  >
                    CASE ↗
                  </span>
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
      </button>
    </div>
  );
}
