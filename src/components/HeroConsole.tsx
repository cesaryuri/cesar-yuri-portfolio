import { ArrowDown, ExternalLink, Github } from 'lucide-react';
import {
  Lang,
  MODULES_META,
  ProjectCartridge,
  UI_COPY,
} from '../data/portfolio';
import { GameBoyConsole } from './console/GameBoyConsole';

interface Props {
  lang: Lang;
  projects: ProjectCartridge[];
  activeProject: ProjectCartridge;
  onSelectProject: (id: string) => void;
  onCycleModule: () => void;
  onOpenCase: (project: ProjectCartridge) => void;
}

export function HeroConsole({
  lang,
  projects,
  activeProject,
  onSelectProject,
  onCycleModule,
  onOpenCase,
}: Props) {
  const copy = UI_COPY[lang];
  const activeMeta = MODULES_META[activeProject.module];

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

            {/* Quick Active Cartridge Summary Strip */}
            <div
              className="hero-active-pak"
              style={{ borderLeftColor: activeMeta.colorVar }}
            >
              <div className="hero-active-pak-top">
                <span
                  className="mod-code-pill"
                  style={{ background: activeMeta.colorVar }}
                >
                  {activeProject.code} · {activeMeta.code}
                </span>
                <span className="hero-active-pak-badge">
                  {activeProject.badge[lang]}
                </span>
              </div>
              <div className="hero-active-pak-title">{activeProject.title[lang]}</div>
              <div className="hero-active-pak-actions">
                <button
                  type="button"
                  className="hw-btn hw-btn-primary hw-btn-sm"
                  style={{ background: activeMeta.colorVar }}
                  onClick={() => onOpenCase(activeProject)}
                >
                  <span>▶</span>
                  <span>{copy.inspectCase}</span>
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
                href="https://www.linkedin.com/in/cesar-yuri/"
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
            onCycleModule={onCycleModule}
            onOpenCase={onOpenCase}
            onJumpToTray={jumpToTray}
          />
        </div>
      </div>
    </section>
  );
}
