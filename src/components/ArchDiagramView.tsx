import { ArchDiagram } from '../data/portfolio';

interface Props {
  diagram: ArchDiagram;
  code: string;
  accentColor: string;
}

function HorizontalArrow() {
  return (
    <svg
      className="pcb-connector pcb-connector-h"
      viewBox="0 0 36 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="4" cy="10" r="2.8" fill="var(--pin-gold-bright)" />
      <line x1="6" y1="10" x2="28" y2="10" stroke="var(--pin-gold)" strokeWidth="2" />
      <polygon points="26,5 35,10 26,15" fill="var(--pin-gold-bright)" />
    </svg>
  );
}

function ForkBus({ direction }: { direction: 'split' | 'merge' }) {
  const isSplit = direction === 'split';
  return (
    <svg
      className="pcb-connector pcb-connector-bus"
      viewBox="0 0 34 96"
      fill="none"
      aria-hidden="true"
    >
      {isSplit ? (
        <>
          <circle cx="4" cy="48" r="2.6" fill="var(--pin-gold-bright)" />
          <path
            d="M6 48 H16 V22 H27 M16 48 V74 H27"
            stroke="var(--pin-gold)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon points="25,18 33,22 25,26" fill="var(--pin-gold-bright)" />
          <polygon points="25,70 33,74 25,78" fill="var(--pin-gold-bright)" />
        </>
      ) : (
        <>
          <path
            d="M2 22 H16 V48 H27 M2 74 H16 V48"
            stroke="var(--pin-gold)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="48" r="2.6" fill="var(--pin-gold-bright)" />
          <polygon points="25,44 33,48 25,52" fill="var(--pin-gold-bright)" />
        </>
      )}
    </svg>
  );
}

export function ArchDiagramView({ diagram, code, accentColor }: Props) {
  const hasMultipleBranches = diagram.branches.length > 1;

  return (
    <div className="pcb-screen">
      <div className="pcb-screen-header">
        <span>SCHEMATIC // ARCH_FLOW :: {code}</span>
        <span>[4-STAGE SIGNAL]</span>
      </div>

      <div className="pcb-schematic">
        {/* Stage 01: Input */}
        <div className="pcb-stage">
          <span className="pcb-stage-tag">01 · IN</span>
          <div className="pcb-node">
            <div className="pcb-node-title">{diagram.input.label}</div>
            {diagram.input.sub && (
              <div className="pcb-node-sub">{diagram.input.sub}</div>
            )}
          </div>
        </div>

        <HorizontalArrow />

        {/* Stage 02: Core */}
        <div className="pcb-stage">
          <span className="pcb-stage-tag" style={{ color: accentColor }}>
            02 · CORE
          </span>
          <div
            className="pcb-node pcb-node-core"
            style={{
              borderColor: accentColor,
              background: `color-mix(in srgb, ${accentColor} 16%, transparent)`,
            }}
          >
            <div className="pcb-node-title">{diagram.core.label}</div>
            {diagram.core.sub && (
              <div className="pcb-node-sub">{diagram.core.sub}</div>
            )}
          </div>
        </div>

        {hasMultipleBranches ? <ForkBus direction="split" /> : <HorizontalArrow />}

        {/* Stage 03: Subsystems / Branches */}
        <div className="pcb-stage pcb-stage-branches">
          <span className="pcb-stage-tag">03 · SUBSYSTEMS</span>
          <div className="pcb-branches-col">
            {diagram.branches.map((branch) => (
              <div className="pcb-node pcb-node-branch" key={branch.label}>
                <div className="pcb-node-title">{branch.label}</div>
                {branch.sub && (
                  <div className="pcb-node-sub">{branch.sub}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {hasMultipleBranches ? <ForkBus direction="merge" /> : <HorizontalArrow />}

        {/* Stage 04: Output */}
        <div className="pcb-stage">
          <span className="pcb-stage-tag" style={{ color: 'var(--screen-green)' }}>
            04 · OUT
          </span>
          <div className="pcb-node pcb-node-out">
            <div className="pcb-node-title" style={{ color: 'var(--screen-green)' }}>
              {diagram.output.label}
            </div>
            {diagram.output.sub && (
              <div className="pcb-node-sub">{diagram.output.sub}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
