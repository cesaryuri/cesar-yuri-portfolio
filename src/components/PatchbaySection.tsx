import { Lang, MODULE_ORDER, MODULES_META, UI_COPY } from '../data/portfolio';
import { SectionHeader } from './ui/SectionHeader';
import { StackPills } from './ui/StackPills';

interface Props {
  lang: Lang;
}

export function PatchbaySection({ lang }: Props) {
  const copy = UI_COPY[lang];

  return (
    <section id="patchbay" className="section">
      <div className="container">
        <SectionHeader
          kicker={copy.patchbayKicker}
          serigraphy="I/O MATRIX // SIGNAL INTEGRITY"
          title={copy.patchbayTitle}
        />

        <div className="patchbay-grid">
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

          <div className="rack-panel">
            <div className="rack-header">
              <span>MODULE_SPECS // STACK DATASHEET</span>
              <span>REV.26</span>
            </div>
            {MODULE_ORDER.map((modId) => {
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
                  <StackPills items={meta.stack} compact />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
