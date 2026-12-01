import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { Lang, MODULES_META, ProjectCartridge, UI_COPY } from '../data/portfolio';
import { ArchDiagramView } from './ArchDiagramView';

interface Props {
  project: ProjectCartridge | null;
  lang: Lang;
  onClose: () => void;
}

export function CaseModal({ project, lang, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const meta = MODULES_META[project.module];
  const copy = UI_COPY[lang];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title[lang]}
      onClick={onClose}
    >
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              className="mod-code-pill"
              style={{ background: meta.colorVar, borderColor: '#ffffff' }}
            >
              {project.code} · {meta.code}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
              {project.badge[lang]}
            </span>
          </div>

          <button
            type="button"
            className="hw-btn hw-btn-secondary hw-btn-sm"
            onClick={onClose}
          >
            <X size={13} />
            <span>{copy.modalClose}</span>
          </button>
        </div>

        <div className="modal-body">
          <div>
            <h2 className="reader-title" style={{ marginBottom: 8 }}>
              {project.title[lang]}
            </h2>
            <p className="reader-desc" style={{ marginBottom: 0 }}>
              {project.shortDesc[lang]}
            </p>
          </div>

          <div>
            <div className="modal-section-label">{copy.modalArch}</div>
            <ArchDiagramView
              diagram={project.diagram[lang]}
              code={project.code}
              accentColor={meta.colorVar}
            />
          </div>

          <div>
            <div className="modal-section-label">{copy.modalContext}</div>
            <p className="reader-desc" style={{ marginBottom: 0 }}>
              {project.context[lang]}
            </p>
          </div>

          <div
            className="decision-box"
            style={{ borderLeftColor: meta.colorVar, marginBottom: 0 }}
          >
            <div className="decision-label">{copy.modalDecision}</div>
            <div className="decision-text">{project.decision[lang]}</div>
          </div>

          <div>
            <div className="modal-section-label">{copy.modalResults}</div>
            <p className="reader-desc" style={{ marginBottom: 0 }}>
              {project.results[lang]}
            </p>
          </div>

          <div className="stack-list" style={{ marginBottom: 0 }}>
            {project.stack.map((tech) => (
              <span className="stack-pill" key={tech}>
                {tech}
              </span>
            ))}
          </div>

          <div className="reader-actions">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hw-btn hw-btn-primary"
              style={{ background: meta.colorVar }}
            >
              <Github size={15} />
              <span>GitHub</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
