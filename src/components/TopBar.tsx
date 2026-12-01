import { FileDown, Moon, Sun } from 'lucide-react';
import { Lang, Theme, UI_COPY } from '../data/portfolio';
import { RockerSwitch } from './ui/RockerSwitch';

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
            <RockerSwitch<Lang>
              ariaLabel="Language switch"
              value={lang}
              onChange={onChangeLang}
              options={[
                { value: 'pt', label: 'PT' },
                { value: 'en', label: 'EN' },
              ]}
            />

            <RockerSwitch<Theme>
              ariaLabel="Theme switch"
              value={theme}
              onChange={onChangeTheme}
              options={[
                { value: 'light', label: <Sun size={12} />, title: 'Light Mode — Warm Hardware' },
                { value: 'dark', label: <Moon size={12} />, title: 'Dark Mode — Retro Hardware' },
              ]}
            />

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
