import { useEffect, useState } from 'react';
import { ArrowDown, ExternalLink, Github } from 'lucide-react';
import {
  Lang,
  ProjectCartridge,
  SECRET_MARIO_ID,
  SECRET_SYNTH_ID,
  UI_COPY,
} from '../data/portfolio';
import { getCartridgePresentation } from '../data/cartridgePresentation';
import { GameBoyConsole } from './console/GameBoyConsole';
import { ConsoleHardwareState } from '../hooks/useConsoleState';
import { KonamiToken } from '../hooks/useKonamiCode';
import { trackEvent } from '../services/telemetry';

interface Props {
  lang: Lang;
  projects: ProjectCartridge[];
  activeProject: ProjectCartridge | null;
  initialHardwareState?: ConsoleHardwareState;
  onHardwareStateChange?: (next: ConsoleHardwareState) => void;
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
  initialHardwareState,
  onHardwareStateChange,
  onSelectProject,
  onEjectProject,
  onCycleModule,
  onOpenCase,
  onKonamiInput,
  onUnlockMario,
  onUnlockSynth,
}: Props) {
  const copy = UI_COPY[lang];
  const [typedTag, setTypedTag] = useState(copy.heroTag);

  useEffect(() => {
    const fullText = copy.heroTag;
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedTag(fullText);
      return;
    }

    setTypedTag('');
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setTypedTag(fullText.slice(0, idx));
      if (idx >= fullText.length) {
        window.clearInterval(timer);
      }
    }, 36);

    return () => window.clearInterval(timer);
  }, [copy.heroTag]);

  const activePresentation = activeProject
    ? getCartridgePresentation(activeProject)
    : null;

  const jumpToTray = () => {
    document.getElementById('cartridge-tray')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <p className="hero-terminal-line" aria-label={copy.heroTag}>
              <span className="hero-terminal-prompt" aria-hidden="true">&gt; </span>
              <span aria-hidden="true">{typedTag}</span>
              <span className="hero-terminal-cursor" aria-hidden="true">_</span>
            </p>
            <h1 className="hero-h1">{copy.heroTitle}</h1>
            <p className="hero-sub">{copy.heroSub}</p>
            <p className="hero-bio">{copy.heroBio}</p>

            {/* Onboarding Prompt when empty, or Active Cartridge Summary once plugged */}
            {activeProject && activePresentation ? (
              <div
                className="hero-active-pak"
                style={{ borderLeftColor: activePresentation.borderColor }}
              >
                <div className="hero-active-pak-top">
                  <span
                    className="mod-code-pill"
                    style={activePresentation.pillStyle}
                  >
                    {activeProject.code} · {activePresentation.shortCode}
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
                      style={activePresentation.pillStyle}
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
                    ? 'Encaixe um cartucho no console ou abra um projeto direto da bandeja.'
                    : 'Plug a cartridge into the console or open a project directly from the tray.'}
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
                onClick={() => trackEvent('contact_action', { channel: 'github', source: 'hero' })}
              >
                <Github size={14} />
                <span>{copy.ctaGithub}</span>
              </a>
              <a
                href="https://www.linkedin.com/in/cesar-yuri"
                target="_blank"
                rel="noreferrer"
                className="hero-text-link"
                onClick={() => trackEvent('contact_action', { channel: 'linkedin', source: 'hero' })}
              >
                LinkedIn <ExternalLink size={12} style={{ display: 'inline' }} />
              </a>
            </div>
          </div>

          <GameBoyConsole
            lang={lang}
            projects={projects}
            activeProject={activeProject}
            initialHardwareState={initialHardwareState}
            onHardwareStateChange={onHardwareStateChange}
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
