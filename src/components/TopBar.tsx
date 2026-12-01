import { FileDown, Moon, Sun } from 'lucide-react';
import { Lang, UI_COPY } from '../data/portfolio';
import { Theme } from '../hooks/usePreferences';

interface Props {
  lang: Lang;
  onChangeLang: (l: Lang) => void;
  theme: Theme;
  onChangeTheme: (t: Theme) => void;
}

export function TopBar({ lang, onChangeLang, theme, onChangeTheme }: Props) {
  const copy = UI_COPY[lang];

  return (
    <header className="topbar">
      <div className="container">
        <div className="topbar-inner">
          <div className="brand-group">
            <a href="#" className="brand-logo">
              <span>CESAR_YURI // SYS.v1</span>
              <span className="pixel-tag">16-BIT</span>
            </a>
            <span className="status-pill">
              <span className="led led-online" />
              {copy.status}
            </span>
          </div>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#modulos">{copy.nav.modules}</a>
            <a href="#patchbay">{copy.nav.patchbay}</a>
            <a href="#questlog">{copy.nav.questlog}</a>
            <a href="#lab">{copy.nav.lab}</a>
            <a href="#contato">{copy.nav.contact}</a>
          </nav>

          <div className="topbar-controls">
            {/* PT / EN Hardware Rocker Switch */}
            <div className="rocker-switch" role="group" aria-label="Language switch">
              <button
                type="button"
                className={`rocker-btn ${lang === 'pt' ? 'active' : ''}`}
                onClick={() => onChangeLang('pt')}
              >
                PT
              </button>
              <button
                type="button"
                className={`rocker-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => onChangeLang('en')}
              >
                EN
              </button>
            </div>

            {/* Light / Dark Hardware Rocker Switch */}
            <div className="rocker-switch" role="group" aria-label="Theme switch">
              <button
                type="button"
                className={`rocker-btn ${theme === 'light' ? 'active' : ''}`}
                onClick={() => onChangeTheme('light')}
                title="Light Mode — Warm Hardware"
              >
                <Sun size={12} />
              </button>
              <button
                type="button"
                className={`rocker-btn ${theme === 'dark' ? 'active' : ''}`}
                onClick={() => onChangeTheme('dark')}
                title="Dark Mode — CRT Bancada"
              >
                <Moon size={12} />
              </button>
            </div>

            <a href="#contato" className="hw-btn hw-btn-secondary hw-btn-sm">
              <FileDown size={13} />
              <span>CV.PDF</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
