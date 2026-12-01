import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { Lang, ModuleId, PageId, UI_COPY } from '../data/portfolio';
import { GameBoyConsole } from './console/GameBoyConsole';

interface Props {
  lang: Lang;
  onSelectModuleFilter: (mod: ModuleId) => void;
  onNavigatePage: (page: PageId) => void;
}

export function HeroConsole({ lang, onSelectModuleFilter, onNavigatePage }: Props) {
  const copy = UI_COPY[lang];

  const handleConfirmModule = (mod: ModuleId) => {
    onSelectModuleFilter(mod);
    onNavigatePage('modules');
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
              <button
                type="button"
                className="hw-btn hw-btn-primary"
                onClick={() => onNavigatePage('modules')}
              >
                <span>▶</span>
                <span>{copy.ctaPrimary}</span>
                <ArrowRight size={15} />
              </button>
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

            {/* Compact System Highlights (No college grades) */}
            <div className="hero-specs-strip">
              {copy.consoleSpecs.map((spec) => (
                <div className="spec-chip" key={spec.k}>
                  <div className="spec-k">{spec.k}</div>
                  <div className="spec-v">{spec.v}</div>
                </div>
              ))}
            </div>
          </div>

          <GameBoyConsole
            lang={lang}
            onConfirmModule={handleConfirmModule}
            onOpenLab={() => onNavigatePage('lab')}
            onPressStart={() => onNavigatePage('modules')}
          />
        </div>
      </div>
    </section>
  );
}
