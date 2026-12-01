import { Lang, MODULES_META, ProjectCartridge, UI_COPY } from '../data/portfolio';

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
  const copy = UI_COPY[lang];

  return (
    <div className={`cartridge-scene ${isWide ? 'wide' : ''}`}>
      <button
        type="button"
        className={`cartridge-card cartridge-3d ${isSelected ? 'selected' : ''}`}
        onClick={onSelect}
        style={{
          outlineColor: isSelected ? meta.colorVar : undefined,
        }}
      >
        {/* Top Bevel & SNES Grip Ribs */}
        <div className="cartridge-top">
          <div className="cartridge-notch" aria-hidden="true" />
          <div className="grip-ribs" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <span className="cartridge-code-tag">
            {project.code} · ▼ {copy.insertLabel}
          </span>
        </div>

        {/* Molded Side Rails + Glossy Printed Sticker Label */}
        <div className="cartridge-body-shell">
          <div className="cartridge-label">
            <div
              className="cartridge-label-banner"
              style={{ background: meta.colorVar }}
            >
              <span className="label-mod-chip">
                {meta.code} · BTN {meta.buttonLetter}
              </span>
              <span>{project.badge[lang]}</span>
            </div>

            <div className="cartridge-label-body">
              <div className="cartridge-title">{project.title[lang]}</div>
              <p className="cartridge-desc">{project.shortDesc[lang]}</p>

              <div className="stack-list" style={{ marginBottom: 4 }}>
                {project.stack.slice(0, isWide ? 5 : 4).map((tech) => (
                  <span className="stack-pill" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="cartridge-footer-row">
                <span style={{ color: meta.colorVar }}>
                  {isSelected ? '● ACTIVE IN SLOT' : '▶ PLUG IN'}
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

        {/* Recessed Gold Edge Connector (10 Pins) */}
        <div className="edge-connector" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, idx) => (
            <span className="edge-pin" key={idx} />
          ))}
        </div>
      </button>
    </div>
  );
}
