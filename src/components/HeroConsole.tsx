import { useState } from 'react';
import { ArrowDown, ExternalLink, Github } from 'lucide-react';
import { Lang, MODULES_META, ModuleId, UI_COPY } from '../data/portfolio';

interface Props {
  lang: Lang;
  onSelectModuleFilter: (mod: ModuleId) => void;
}

const MODULE_ORDER: ModuleId[] = ['mod-01', 'mod-02', 'mod-03'];

export function HeroConsole({ lang, onSelectModuleFilter }: Props) {
  const copy = UI_COPY[lang];
  const [selectedMod, setSelectedMod] = useState<ModuleId>('mod-01');

  const handleModuleAction = (mod: ModuleId, jump = false) => {
    setSelectedMod(mod);
    if (jump) {
      onSelectModuleFilter(mod);
      document.getElementById('modulos')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-tag">
              <span className="led led-online" />
              {copy.heroTag}
            </div>
            <h1 className="hero-h1">{copy.heroTitle}</h1>
            <p className="hero-sub">{copy.heroSub}</p>
            <p className="hero-bio">{copy.heroBio}</p>

            <div className="hero-actions">
              <a href="#modulos" className="hw-btn hw-btn-primary">
                <span>▶</span>
                <span>{copy.ctaPrimary}</span>
                <ArrowDown size={15} />
              </a>
              <a
                href="https://github.com/cesaryuri"
                target="_blank"
                rel="noreferrer"
                className="hw-btn hw-btn-secondary"
              >
                <Github size={15} />
                <span>{copy.ctaGithub}</span>
              </a>
              <a
                href="https://www.linkedin.com/in/cesaryuri"
                target="_blank"
                rel="noreferrer"
                className="hero-text-link"
              >
                LinkedIn <ExternalLink size={12} style={{ display: 'inline' }} />
              </a>
            </div>
          </div>

          {/* SNES / Teenage Engineering Interactive Console */}
          <div className="snes-console" aria-label="Interactive Modular Console">
            <div className="console-top-bar">
              <div className="console-title">
                <span className="led led-online" />
                <span>{copy.consoleHeader}</span>
              </div>
              <div className="speaker-grille" aria-hidden="true">
                {Array.from({ length: 18 }).map((_, i) => (
                  <span key={i} />
                ))}
              </div>
            </div>

            {/* Embedded 16-bit RPG Screen */}
            <div className="console-screen-bezel">
              <div className="console-screen">
                <div className="screen-header">
                  <span>CY-SYSTEM 16-BIT // READY</span>
                  <span>3/3 MOUNTED</span>
                </div>
                <div className="screen-menu">
                  {MODULE_ORDER.map((modId, idx) => {
                    const meta = MODULES_META[modId];
                    const isActive = selectedMod === modId;
                    return (
                      <button
                        key={modId}
                        type="button"
                        className={`screen-menu-item ${isActive ? 'active' : ''}`}
                        onClick={() => handleModuleAction(modId, true)}
                      >
                        <span>
                          <span className="screen-cursor">{isActive ? '▶' : ''}</span>
                          0{idx + 1}. {meta.shortName[lang]}
                        </span>
                        <span className="screen-status-tag">[MOUNTED]</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3 Physical Expansion Slots */}
            <div className="console-slots">
              {MODULE_ORDER.map((modId) => {
                const meta = MODULES_META[modId];
                const isActive = selectedMod === modId;
                return (
                  <div
                    key={modId}
                    className="expansion-slot"
                    onClick={() => handleModuleAction(modId, true)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && handleModuleAction(modId, true)}
                    style={{
                      borderColor: isActive ? meta.colorVar : undefined,
                    }}
                  >
                    <div className="slot-cartridge-mini">
                      <span className="slot-color-tab" style={{ background: meta.colorVar }}>
                        {meta.code}
                      </span>
                      <div className="slot-info">
                        <div className="slot-name">{meta.name[lang]}</div>
                        <div className="slot-tags">{meta.tags}</div>
                      </div>
                      <span
                        className="led"
                        style={{
                          background: meta.colorVar,
                          boxShadow: isActive ? `0 0 8px ${meta.colorVar}` : 'none',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Classic Super Famicom / SNES Physical Controls */}
            <div className="snes-controls-strip">
              <div className="dpad" aria-hidden="true">
                <div className="dpad-h" />
                <div className="dpad-v" />
                <div className="dpad-center" />
              </div>

              <div className="select-start">
                <div className="pill-buttons">
                  <span className="snes-pill" />
                  <span className="snes-pill" />
                </div>
                <span className="select-start-label">{copy.consoleHint}</span>
              </div>

              <div className="abxy-cluster">
                <button
                  type="button"
                  className="snes-face-btn"
                  style={{ background: 'var(--mod-be)' }}
                  title="MOD-02 Backend"
                  onClick={() => handleModuleAction('mod-02', true)}
                >
                  X
                </button>
                <button
                  type="button"
                  className="snes-face-btn"
                  style={{ background: 'var(--mod-ai)' }}
                  title="MOD-01 AI & Agents"
                  onClick={() => handleModuleAction('mod-01', true)}
                >
                  A
                </button>
                <button
                  type="button"
                  className="snes-face-btn"
                  style={{ background: 'var(--mod-hw)' }}
                  title="MOD-03 Embedded & IoT"
                  onClick={() => handleModuleAction('mod-03', true)}
                >
                  Y
                </button>
                <button
                  type="button"
                  className="snes-face-btn"
                  style={{ background: 'var(--mod-lab)', color: '#181816' }}
                  title="LAB / Expansion Paks"
                  onClick={() =>
                    document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  B
                </button>
              </div>
            </div>

            {/* Engraved Specs (No college grades) */}
            <div className="console-specs-grid">
              {copy.consoleSpecs.map((spec) => (
                <div className="spec-chip" key={spec.k}>
                  <div className="spec-k">{spec.k}</div>
                  <div className="spec-v">{spec.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
