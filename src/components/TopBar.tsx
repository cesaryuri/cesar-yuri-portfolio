import { FileDown, Home, Mail, Moon, Sun } from 'lucide-react';
import { Lang, PageId, Theme, UI_COPY } from '../data/portfolio';
import { RockerSwitch } from './ui/RockerSwitch';
import { trackEvent } from '../services/telemetry';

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

  return (
    <header className="topbar">
      <div className="container">
        <div className="topbar-inner">
          <div className="brand-group">
            <button
              type="button"
              className="brand-logo"
              onClick={() => onSelectPage('home')}
              title={lang === 'pt' ? 'Voltar ao início (Console)' : 'Back to Home (Console)'}
            >
              <span>CESAR_YURI // SYS.v1</span>
              <span className="pixel-tag">16-BIT</span>
            </button>
            <span className="status-pill">
              <span className="led led-online" />
              {copy.status}
            </span>
          </div>

          <div className="topbar-controls">
            {activePage !== 'home' && (
              <button
                type="button"
                className="hw-btn hw-btn-secondary hw-btn-sm"
                onClick={() => onSelectPage('home')}
                title={lang === 'pt' ? 'Voltar ao Console' : 'Back to Console'}
              >
                <Home size={13} />
                <span>{lang === 'pt' ? 'Início' : 'Home'}</span>
              </button>
            )}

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

            <a
              href="/cv/cv-cesar-yuri-geral.pdf"
              target="_blank"
              rel="noreferrer"
              className="hw-btn hw-btn-secondary hw-btn-sm"
              onClick={() => trackEvent('contact_action', { channel: 'cv_pdf', source: 'topbar' })}
            >
              <FileDown size={13} />
              <span>CV.PDF</span>
            </a>

            <button
              type="button"
              className={`hw-btn hw-btn-sm ${
                activePage === 'contact' ? 'hw-btn-secondary' : 'hw-btn-primary'
              }`}
              onClick={() => {
                trackEvent('contact_action', { channel: 'contact_tab', source: 'topbar' });
                onSelectPage('contact');
              }}
            >
              <Mail size={13} />
              <span>{lang === 'pt' ? 'Contato' : 'Contact'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
