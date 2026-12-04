import { Lang, MODULE_ORDER, MODULES_META, ModuleId, PROJECTS, UI_COPY } from '../data/portfolio';
import { SectionHeader } from './ui/SectionHeader';
import { StackPills } from './ui/StackPills';

const CHANNEL_ACCENTS = ['var(--mod-ai)', 'var(--mod-be)', 'var(--mod-hw)'];

interface Props {
  lang: Lang;
  onSelectModule?: (moduleId: ModuleId) => void;
}

export function PatchbaySection({ lang, onSelectModule }: Props) {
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
            <div className="rack-body">
              {copy.principles.map((p, idx) => {
                const accent = CHANNEL_ACCENTS[idx % CHANNEL_ACCENTS.length];
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <div
                    className="rack-channel"
                    key={p.ch}
                    style={{ borderLeftColor: accent }}
                  >
                    <div className="channel-unit" aria-hidden="true">
                      <span className="channel-unit-led" style={{ background: accent }} />
                      <span className="channel-unit-num">{num}</span>
                      <span className="channel-unit-dip">
                        <span className="channel-unit-dip-knob" />
                      </span>
                    </div>
                    <div className="channel-content">
                      <div className="channel-top">
                        <span className="channel-code" style={{ color: accent }}>
                          {p.ch}
                        </span>
                        <div className="channel-title">{p.title}</div>
                      </div>
                      <p className="channel-desc">{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rack-panel">
            <div className="rack-header">
              <span>MODULE_SPECS // STACK DATASHEET</span>
              <span>REV.26</span>
            </div>
            <div className="rack-body">
              {MODULE_ORDER.map((modId) => {
                const meta = MODULES_META[modId];
                const projectCount = PROJECTS.filter((p) => p.module === modId).length;
                return (
                  <div
                    className="stack-row"
                    key={modId}
                    style={{ borderLeftColor: meta.colorVar }}
                  >
                    <div className="stack-mod-label">
                      <span className="stack-mod-code" style={{ color: meta.colorVar }}>
                        <span className="led" style={{ background: meta.colorVar }} />
                        {meta.code}
                      </span>
                      <span className="stack-mod-name">{meta.shortName[lang]}</span>
                      {onSelectModule && (
                        <button
                          type="button"
                          className="stack-row-action"
                          style={{ ['--mod-accent' as string]: meta.colorVar }}
                          onClick={() => onSelectModule(modId)}
                        >
                          {copy.viewModuleProjects} ({projectCount}) →
                        </button>
                      )}
                    </div>
                    <StackPills
                      items={lang === 'en' && meta.stackEn ? meta.stackEn : meta.stack}
                      compact
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
