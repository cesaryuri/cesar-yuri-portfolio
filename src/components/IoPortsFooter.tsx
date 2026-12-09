import { useEffect, useRef, useState } from 'react';
import { Check, Copy, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { Lang, UI_COPY } from '../data/portfolio';
import { SectionHeader } from './ui/SectionHeader';
import { trackEvent } from '../services/telemetry';

const EMAIL_ADDRESS = 'cesaryurisam@gmail.com';
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}`;

interface Props {
  lang: Lang;
}

export function IoPortsFooter({ lang }: Props) {
  const copy = UI_COPY[lang];
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    trackEvent('contact_action', { channel: 'copy_email', source: 'contact_page' });
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2200);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const quickSpecs =
    lang === 'pt'
      ? [
          { k: 'OBJETIVO', v: 'Estágio ou Dev Júnior' },
          { k: 'MODALIDADE', v: 'Remoto · Híbrido (PE)' },
          { k: 'ATUAÇÃO', v: 'IA Aplicada · Backend · Embarcados / IoT' },
        ]
      : [
          { k: 'TARGET ROLE', v: 'Internship or Junior Engineer' },
          { k: 'MODALITY', v: 'Remote · Hybrid (PE, BR)' },
          { k: 'FOCUS AREAS', v: 'Applied AI · Backend · Embedded / IoT' },
        ];

  return (
    <footer id="contato" className="section">
      <div className="container">
        <SectionHeader
          kicker={copy.contactKicker}
          serigraphy="REAR PANEL // DIRECT LINK"
          title={copy.contactTitle}
          subtitle={copy.contactSub}
        />

        <div className="rack-panel io-backpanel">
          <div className="rack-header">
            <span>I/O_BACKPANEL // 4 PORTS</span>
            <span className="io-status-indicator">
              <span className="led led-online" />
              <span>{lang === 'pt' ? 'DISPONÍVEL' : 'AVAILABLE'}</span>
            </span>
          </div>

          <div className="io-panel-body">
            <div className="io-specs-grid">
              {quickSpecs.map((spec) => (
                <div className="io-spec-cell" key={spec.k}>
                  <span className="io-spec-k">{spec.k}</span>
                  <span className="io-spec-v">{spec.v}</span>
                </div>
              ))}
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
                onClick={() => trackEvent('contact_action', { channel: 'linkedin', source: 'contact_page' })}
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
                onClick={() => trackEvent('contact_action', { channel: 'github', source: 'contact_page' })}
              >
                <Github size={18} />
                <div className="io-port-meta">
                  <span className="io-port-code">[PORT 03 · GIT]</span>
                  <span className="io-port-name">GitHub (@cesaryuri) ↗</span>
                </div>
              </a>

              <a
                href="/cv/cv-cesar-yuri-geral.pdf"
                target="_blank"
                rel="noreferrer"
                className="io-port-btn"
                onClick={() => trackEvent('contact_action', { channel: 'cv_pdf', source: 'contact_page' })}
              >
                <FileDown size={18} />
                <div className="io-port-meta">
                  <span className="io-port-code">[PORT 04 · DOC]</span>
                  <span className="io-port-name">
                    {lang === 'pt' ? 'Currículo (PDF) ↗' : 'Resume (PDF) ↗'}
                  </span>
                </div>
              </a>
            </div>

            <div className="io-direct-bar">
              <span className="io-direct-line">
                <Mail size={13} />
                <span>{lang === 'pt' ? 'CANAL DIRETO' : 'DIRECT LINE'} ·</span>
                <a
                  href={GMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="io-direct-email"
                  onClick={() => trackEvent('contact_action', { channel: 'email_mailto', source: 'contact_page' })}
                >
                  {EMAIL_ADDRESS}
                </a>
              </span>
              <span className="io-direct-meta">
                {lang === 'pt'
                  ? 'UFRPE · ENGENHARIA DA COMPUTAÇÃO'
                  : 'UFRPE · COMPUTER ENGINEERING'}
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{copy.footerNote}</span>
          <span className="pcb-clue" aria-hidden="true">
            PCB-04 // B A
          </span>
          <span>CY-GB26 // LIGHT &amp; MATTE DARK BUILD</span>
        </div>
      </div>
    </footer>
  );
}
