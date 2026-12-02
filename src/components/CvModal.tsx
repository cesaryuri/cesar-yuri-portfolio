import { useEffect } from 'react';
import { ExternalLink, FileDown, X } from 'lucide-react';
import { Lang } from '../data/portfolio';

interface Props {
  isOpen: boolean;
  lang: Lang;
  onClose: () => void;
}

interface CvProfile {
  id: string;
  code: string;
  accent: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
  href: string;
  downloadName: string;
}

const CV_PROFILES: CvProfile[] = [
  {
    id: 'geral',
    code: 'ALL',
    accent: 'var(--border-hard)',
    title: {
      pt: 'Currículo Completo (Geral)',
      en: 'General Resume (All Areas)',
    },
    desc: {
      pt: 'Visão integrada de IA Aplicada, Full Stack / Backend e Sistemas Embarcados & IoT.',
      en: 'Full overview across Applied AI, Full Stack / Backend, and Embedded Systems & IoT.',
    },
    href: '/cv/cv-cesar-yuri-geral.pdf',
    downloadName: 'Cesar-Yuri-CV-Geral.pdf',
  },
  {
    id: 'ia',
    code: 'MOD-01',
    accent: 'var(--mod-ai)',
    title: {
      pt: 'IA Aplicada & Agentes',
      en: 'Applied AI & Agents',
    },
    desc: {
      pt: 'Foco em IA generativa, RAG, LangGraph, tool calling, Text-to-SQL e Python.',
      en: 'Focused on generative AI, RAG, LangGraph, tool calling, Text-to-SQL, and Python.',
    },
    href: '/cv/cv-cesar-yuri-ia.pdf',
    downloadName: 'Cesar-Yuri-CV-IA.pdf',
  },
  {
    id: 'fullstack',
    code: 'MOD-02',
    accent: 'var(--mod-be)',
    title: {
      pt: 'Full Stack & Backend',
      en: 'Full Stack & Backend',
    },
    desc: {
      pt: 'Foco em Node.js, TypeScript, Fastify, APIs REST, PostgreSQL, Docker e testes.',
      en: 'Focused on Node.js, TypeScript, Fastify, REST APIs, PostgreSQL, Docker, and testing.',
    },
    href: '/cv/cv-cesar-yuri-fullstack.pdf',
    downloadName: 'Cesar-Yuri-CV-FullStack.pdf',
  },
  {
    id: 'iot',
    code: 'MOD-03',
    accent: 'var(--mod-hw)',
    title: {
      pt: 'Sistemas Embarcados & IoT',
      en: 'Embedded Systems & IoT',
    },
    desc: {
      pt: 'Foco em ESP32, C++, PCBs (EasyEDA), comunicação óptica Li-Fi, robótica e IoT.',
      en: 'Focused on ESP32, C++, EasyEDA PCBs, Li-Fi optical links, robotics, and IoT.',
    },
    href: '/cv/cv-cesar-yuri-iot.pdf',
    downloadName: 'Cesar-Yuri-CV-IoT.pdf',
  },
];

export function CvModal({ isOpen, lang, onClose }: Props) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'pt' ? 'Selecionar Currículo PDF' : 'Select Resume PDF'}
      onClick={onClose}
    >
      <div className="cv-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-left">
            <span className="mod-code-pill" style={{ background: 'var(--mod-ai)' }}>
              CV.PDF
            </span>
            <span className="modal-header-badge">
              CV_ARCHIVE // 4 {lang === 'pt' ? 'PERFIS' : 'PROFILES'}
            </span>
          </div>
          <button
            type="button"
            className="hw-btn hw-btn-secondary hw-btn-sm"
            onClick={onClose}
          >
            <X size={14} />
            <span>{lang === 'pt' ? 'FECHAR [ESC]' : 'CLOSE [ESC]'}</span>
          </button>
        </div>

        <div className="cv-modal-body">
          <p className="cv-modal-intro">
            {lang === 'pt'
              ? 'Escolha a versão do currículo mais alinhada à vaga:'
              : 'Choose the resume version best aligned with your role:'}
          </p>

          <div className="cv-profile-list">
            {CV_PROFILES.map((profile) => (
              <div
                className="cv-profile-row"
                key={profile.id}
                style={{ borderLeftColor: profile.accent }}
              >
                <div className="cv-profile-info">
                  <div className="cv-profile-top">
                    <span
                      className="cv-profile-code"
                      style={{ color: profile.accent }}
                    >
                      <span
                        className="led"
                        style={{ background: profile.accent }}
                      />
                      {profile.code}
                    </span>
                    <div className="cv-profile-title">{profile.title[lang]}</div>
                  </div>
                  <p className="cv-profile-desc">{profile.desc[lang]}</p>
                </div>

                <div className="cv-profile-actions">
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hw-btn hw-btn-secondary hw-btn-sm"
                  >
                    <ExternalLink size={13} />
                    <span>{lang === 'pt' ? 'Abrir' : 'View'}</span>
                  </a>
                  <a
                    href={profile.href}
                    download={profile.downloadName}
                    className="hw-btn hw-btn-primary hw-btn-sm"
                    style={
                      profile.id === 'geral'
                        ? undefined
                        : { background: profile.accent }
                    }
                  >
                    <FileDown size={13} />
                    <span>{lang === 'pt' ? 'Baixar' : 'Download'}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
