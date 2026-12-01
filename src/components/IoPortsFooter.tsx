import { FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { Lang, UI_COPY } from '../data/portfolio';

interface Props {
  lang: Lang;
}

export function IoPortsFooter({ lang }: Props) {
  const copy = UI_COPY[lang];

  return (
    <footer id="contato" className="section">
      <div className="container">
        <div className="io-card">
          <div className="section-kicker" style={{ marginBottom: 8 }}>
            {copy.contactKicker}
          </div>
          <h2 className="section-title" style={{ marginBottom: 10 }}>
            {copy.contactTitle}
          </h2>
          <p className="section-sub">{copy.contactSub}</p>

          <div className="io-ports-grid">
            <a
              href="mailto:cesaryurisam@gmail.com"
              className="io-port-btn primary"
            >
              <Mail size={18} />
              <div className="io-port-meta">
                <span className="io-port-code">[PORT 01 · USB-C]</span>
                <span className="io-port-name">Email</span>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/cesaryuri"
              target="_blank"
              rel="noreferrer"
              className="io-port-btn"
            >
              <Linkedin size={18} />
              <div className="io-port-meta">
                <span className="io-port-code">[PORT 02 · NET]</span>
                <span className="io-port-name">LinkedIn ↗</span>
              </div>
            </a>

            <a
              href="https://github.com/cesaryuri"
              target="_blank"
              rel="noreferrer"
              className="io-port-btn"
            >
              <Github size={18} />
              <div className="io-port-meta">
                <span className="io-port-code">[PORT 03 · GIT]</span>
                <span className="io-port-name">GitHub (@cesaryuri) ↗</span>
              </div>
            </a>

            <a href="#contato" className="io-port-btn">
              <FileDown size={18} />
              <div className="io-port-meta">
                <span className="io-port-code">[PORT 04 · ROM]</span>
                <span className="io-port-name">CV.pdf ↓</span>
              </div>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{copy.footerNote}</span>
          <span>CY-SNES26 // LIGHT &amp; DARK MODULAR BUILD</span>
        </div>
      </div>
    </footer>
  );
}
