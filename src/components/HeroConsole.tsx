import { ArrowDown, ExternalLink, Github } from 'lucide-react';
import {
  Lang,
  MODULES_META,
  ProjectCartridge,
  SECRET_MARIO_ID,
  SECRET_SYNTH_ID,
  UI_COPY,
} from '../data/portfolio';
import { GameBoyConsole } from './console/GameBoyConsole';
import { KonamiToken } from '../hooks/useKonamiCode';

interface Props {
  lang: Lang;
  projects: ProjectCartridge[];
  activeProject: ProjectCartridge | null;
  onSelectProject: (id: string) => void;
  onEjectProject: () => void;
  onCycleModule: () => void;
  onOpenCase: (project: ProjectCartridge) => void;
  onKonamiInput?: (token: KonamiToken) => void;
  onUnlockMario?: () => void;
  onUnlockSynth?: () => void;
}

export function HeroConsole({
  lang,
  projects,
  activeProject,
  onSelectProject,
  onEjectProject,
  onCycleModule,
  onOpenCase,
  onKonamiInput,
  onUnlockMario,
  onUnlockSynth,
}: Props) {
  const copy = UI_COPY[lang];
  const activeMeta = activeProject ? MODULES_META[activeProject.module] : null;

  const jumpToTray = () => {
    document.getElementById('cartridge-tray')?.scrollIntoView({ behavior: 'smooth' });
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

            {/* Onboarding Prompt when empty, or Active Cartridge Summary once plugged */}
            {activeProject && activeMeta ? (
              <div
                className="hero-active-pak"
                style={{
                  borderLeftColor:
                    activeProject.id === SECRET_MARIO_ID
                      ? '#dc4c4c'
                      : activeProject.id === SECRET_SYNTH_ID
                        ? '#6e7c92'
                        : activeProject.isSecret
                          ? 'var(--mod-lab)'
                          : activeMeta.colorVar,
                }}
              >
                <div className="hero-active-pak-top">
                  <span
                    className="mod-code-pill"
                    style={
                      activeProject.id === SECRET_MARIO_ID
                        ? { background: '#b82c2c', color: '#ffffff' }
                        : activeProject.id === SECRET_SYNTH_ID
                          ? { background: '#4b5a73', color: '#ffffff' }
                          : activeProject.isSecret
                            ? { background: 'var(--mod-lab)', color: '#181816' }
                            : { background: activeMeta.colorVar }
                    }
                  >
                    {activeProject.code} ·{' '}
                    {activeProject.id === SECRET_MARIO_ID
                      ? '1-UP'
                      : activeProject.id === SECRET_SYNTH_ID
                        ? '♪ 8B'
                        : activeProject.isSecret
                          ? 'SYS'
                          : activeMeta.code}
                  </span>
                  <span className="hero-active-pak-badge">
                    {activeProject.badge[lang]}
                  </span>
                </div>
                <div className="hero-active-pak-title">
                  {activeProject.title[lang]}
                </div>
                <div className="hero-active-pak-actions">
                  {activeProject.id !== SECRET_MARIO_ID &&
                    activeProject.id !== SECRET_SYNTH_ID && (
                    <button
                      type="button"
                      className="hw-btn hw-btn-primary hw-btn-sm"
                      style={
                        activeProject.isSecret
                          ? { background: 'var(--mod-lab)', color: '#181816' }
                          : { background: activeMeta.colorVar }
                      }
                      onClick={() => onOpenCase(activeProject)}
                    >
                      <span>▶</span>
                      <span>
                        {activeProject.isSecret
                          ? lang === 'pt'
                            ? 'ABRIR TERMINAL'
                            : 'OPEN SHELL'
                          : copy.inspectCase}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="hw-btn hw-btn-secondary hw-btn-sm"
                    onClick={onEjectProject}
                  >
                    <span>▲</span>
                    <span>{lang === 'pt' ? 'Ejetar' : 'Eject'}</span>
                  </button>
                  <button
                    type="button"
                    className="hw-btn hw-btn-secondary hw-btn-sm"
                    onClick={jumpToTray}
                  >
                    <span>{copy.ctaPrimary}</span>
                    <ArrowDown size={13} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="hero-active-pak hero-empty-pak">
                <div className="hero-active-pak-top">
                  <span className="hero-empty-slot-pill">
                    <span className="led led-standby" />
                    SLOT 01 · STANDBY
                  </span>
                  <span className="hero-active-pak-badge">
                    {lang === 'pt' ? 'AGUARDANDO CARTUCHO' : 'AWAITING CARTRIDGE'}
                  </span>
                </div>
                <div className="hero-active-pak-title">
                  {lang === 'pt'
                    ? 'Explore o console ou abra um projeto direto da bandeja.'
                    : 'Explore the console or open a project directly from the tray.'}
                </div>
                <div className="hero-active-pak-actions">
                  <button
                    type="button"
                    className="hw-btn hw-btn-primary hw-btn-sm"
                    onClick={jumpToTray}
                  >
                    <span>▶</span>
                    <span>{copy.ctaPrimary}</span>
                    <ArrowDown size={13} />
                  </button>
                </div>
              </div>
            )}

            <div className="hero-actions">
              <a
                href="https://github.com/cesaryuri"
                target="_blank"
                rel="noreferrer"
                className="hw-btn hw-btn-secondary hw-btn-sm"
              >
                <Github size={14} />
                <span>{copy.ctaGithub}</span>
              </a>
              <a
                href="https://www.linkedin.com/in/cesar-yuri"
                target="_blank"
                rel="noreferrer"
                className="hero-text-link"
              >
                LinkedIn <ExternalLink size={12} style={{ display: 'inline' }} />
              </a>
            </div>
          </div>

          <GameBoyConsole
            lang={lang}
            projects={projects}
            activeProject={activeProject}
            onSelectProject={onSelectProject}
            onEjectProject={onEjectProject}
            onCycleModule={onCycleModule}
            onOpenCase={onOpenCase}
            onJumpToTray={jumpToTray}
            onKonamiInput={onKonamiInput}
            onUnlockMario={onUnlockMario}
            onUnlockSynth={onUnlockSynth}
          />
        </div>
      </div>
    </section>
  );
}
