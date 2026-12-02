import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { Lang, UI_COPY } from '../data/portfolio';

const EMAIL_ADDRESS = 'cesaryurisam@gmail.com';

interface Props {
  lang: Lang;
}

export function IoPortsFooter({ lang }: Props) {
  const copy = UI_COPY[lang];
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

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

          <div className="availability-strip">
            <span className="led led-online" />
            <span>
              {lang === 'pt'
                ? 'Estágio ou Desenvolvedor Júnior · Remoto ou Pernambuco (PE) · IA Aplicada, Backend & IoT'
                : 'Internship or Junior Engineer · Remote or Pernambuco (BR) · Applied AI, Backend & IoT'}
            </span>
          </div>

          <div className="io-ports-grid">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="io-port-btn primary"
              style={{ textAlign: 'left' }}
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              <div className="io-port-meta">
                <span className="io-port-code">[PORT 01 · EMAIL]</span>
                <span className="io-port-name">
                  {copied
                    ? lang === 'pt'
                      ? 'Copiado!'
                      : 'Copied!'
                    : lang === 'pt'
                      ? 'Copiar E-mail'
                      : 'Copy Email'}
                </span>
              </div>
            </button>

            <a
              href="https://www.linkedin.com/in/cesar-yuri/"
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

            <a href={`mailto:${EMAIL_ADDRESS}`} className="io-port-btn">
              <Mail size={18} />
              <div className="io-port-meta">
                <span className="io-port-code">[PORT 04 · MAILTO]</span>
                <span className="io-port-name">
                  {lang === 'pt' ? 'Abrir E-mail' : 'Send Email'} ↗
                </span>
              </div>
            </a>
          </div>

          <div className="direct-contact-row">
            <Mail size={14} />
            <span>
              {lang === 'pt' ? 'CONTATO DIRETO' : 'DIRECT CONTACT'} · {EMAIL_ADDRESS}
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{copy.footerNote}</span>
          <span>CY-GB26 // LIGHT &amp; MATTE DARK BUILD</span>
        </div>
      </div>
    </footer>
  );
}
