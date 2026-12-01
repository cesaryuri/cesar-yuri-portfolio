import { ArchDiagram } from '../data/portfolio';

interface Props {
  diagram: ArchDiagram;
  code: string;
  accentColor: string;
}

export function ArchDiagramView({ diagram, code, accentColor }: Props) {
  return (
    <div className="pcb-screen">
      <div className="pcb-screen-header">
        <span>PCB // ARCH_FLOW :: {code}</span>
        <span>[SIGNAL OK]</span>
      </div>
      <div className="pcb-flow">
        <div className="pcb-node">
          <div className="pcb-node-title">{diagram.input.label}</div>
          {diagram.input.sub && <div className="pcb-node-sub">{diagram.input.sub}</div>}
        </div>

        <div className="pcb-trace-v" />

        <div
          className="pcb-node accent"
          style={{
            borderColor: accentColor,
            background: `color-mix(in srgb, ${accentColor} 18%, transparent)`,
          }}
        >
          <div className="pcb-node-title">{diagram.core.label}</div>
          {diagram.core.sub && <div className="pcb-node-sub">{diagram.core.sub}</div>}
        </div>

        <div className="pcb-trace-v" />

        <div className="pcb-branches">
          {diagram.branches.map((branch) => (
            <div className="pcb-node" key={branch.label}>
              <div className="pcb-node-title">{branch.label}</div>
              {branch.sub && <div className="pcb-node-sub">{branch.sub}</div>}
            </div>
          ))}
        </div>

        <div className="pcb-trace-v" />

        <div className="pcb-node" style={{ borderColor: 'var(--screen-green)' }}>
          <div className="pcb-node-title" style={{ color: 'var(--screen-green)' }}>
            {diagram.output.label}
          </div>
          {diagram.output.sub && <div className="pcb-node-sub">{diagram.output.sub}</div>}
        </div>
      </div>
    </div>
  );
}
