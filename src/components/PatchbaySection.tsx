import { Lang, MODULES_META, ModuleId, UI_COPY } from '../data/portfolio';

interface Props {
  lang: Lang;
}

const MODS: ModuleId[] = ['mod-01', 'mod-02', 'mod-03'];

export function PatchbaySection({ lang }: Props) {
  const copy = UI_COPY[lang];

  return (
    <section id="patchbay" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker-row">
            <span className="section-kicker">{copy.patchbayKicker}</span>
            <span className="section-line" />
            <span className="serigraphy">I/O MATRIX // SIGNAL INTEGRITY</span>
          </div>
          <h2 className="section-title">{copy.patchbayTitle}</h2>
        </div>

        <div className="patchbay-grid">
          {/* Left: 3-Channel Hardware Rack */}
          <div className="rack-panel">
            <div className="rack-header">
              <span>ENGINEERING_PRINCIPLES // 3 CHANNELS</span>
              <span>[LOCKED]</span>
            </div>
            {copy.principles.map((p) => (
              <div className="rack-channel" key={p.ch}>
                <div className="jack-socket" aria-hidden="true">
                  <div className="jack-hole" />
                </div>
                <div>
                  <div className="channel-code">{p.ch}</div>
                  <div className="channel-title">{p.title}</div>
                  <p className="channel-desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Technical Stack Datasheet */}
          <div className="rack-panel">
            <div className="rack-header">
              <span>MODULE_SPECS // STACK DATASHEET</span>
              <span>REV.26</span>
            </div>
            {MODS.map((modId) => {
              const meta = MODULES_META[modId];
              return (
                <div className="stack-row" key={modId}>
                  <div className="stack-mod-label">
                    <span className="stack-mod-code" style={{ color: meta.colorVar }}>
                      <span className="led" style={{ background: meta.colorVar }} />
                      {meta.code}
                    </span>
                    <span className="stack-mod-name">{meta.shortName[lang]}</span>
                  </div>
                  <div className="stack-list" style={{ marginBottom: 0 }}>
                    {meta.stack.map((tech) => (
                      <span className="stack-pill" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
