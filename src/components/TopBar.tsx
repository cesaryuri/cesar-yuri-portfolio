import { Mail, Moon, Sun } from 'lucide-react';
import { Lang, PageId, Theme, UI_COPY } from '../data/portfolio';
import { RockerSwitch } from './ui/RockerSwitch';

interface Props {
  lang: Lang;
  onChangeLang: (l: Lang) => void;
  theme: Theme;
  onChangeTheme: (t: Theme) => void;
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
}

export function TopBar({
  lang,
  onChangeLang,
  theme,
  onChangeTheme,
  activePage,
  onSelectPage,
}: Props) {
  const copy = UI_COPY[lang];

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: copy.nav.home },
    { id: 'engineering', label: copy.nav.engineering },
    { id: 'lab', label: copy.nav.lab },
    { id: 'contact', label: copy.nav.contact },
  ];

  return (
    <header className="topbar">
      <div className="container">
        <div className="topbar-inner">
          <div className="brand-group">
            <button
              type="button"
              className="brand-logo"
              onClick={() => onSelectPage('home')}
            >
              <span>CESAR_YURI // SYS.v1</span>
              <span className="pixel-tag">16-BIT</span>
            </button>
            <span className="status-pill">
              <span className="led led-online" />
              {copy.status}
            </span>
          </div>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-tab-btn ${activePage === item.id ? 'active' : ''}`}
                aria-current={activePage === item.id ? 'page' : undefined}
                onClick={() => onSelectPage(item.id)}
              >
                {item.label}
              </button>
            ))}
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
                { value: 'dark', label: <Moon size={12} />, title: 'Dark Mode — Matte Retro-Hardware' },
              ]}
            />

            <button
              type="button"
              className="hw-btn hw-btn-secondary hw-btn-sm"
              onClick={() => onSelectPage('contact')}
              aria-label={lang === 'pt' ? 'Ir para contato' : 'Go to contact'}
            >
              <Mail size={13} />
              <span>{lang === 'pt' ? 'CONTATO' : 'CONTACT'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
