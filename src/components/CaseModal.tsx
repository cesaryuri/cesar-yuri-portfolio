import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Github, X } from 'lucide-react';
import { Lang, MODULES_META, ProjectCartridge, UI_COPY } from '../data/portfolio';
import { ArchDiagramView } from './ArchDiagramView';
import { ProjectMediaFrame } from './ProjectMediaFrame';
import { StackPills } from './ui/StackPills';

interface Props {
  project: ProjectCartridge | null;
  lang: Lang;
  onClose: () => void;
  onPrevProject?: () => void;
  onNextProject?: () => void;
  positionLabel?: string;
}

export function CaseModal({
  project,
  lang,
  onClose,
  onPrevProject,
  onNextProject,
  positionLabel,
}: Props) {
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

          <ProjectMediaFrame
            media={project.media}
            code={project.code}
            title={project.title[lang]}
            lang={lang}
          />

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

          <StackPills items={project.stack} compact />

          <div className="modal-footer-nav">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hw-btn hw-btn-primary hw-btn-sm"
              style={{ background: meta.colorVar }}
            >
              <Github size={14} />
              <span>GitHub</span>
              <ExternalLink size={12} />
            </a>

            <div className="modal-pager">
              {onPrevProject && (
                <button
                  type="button"
                  className="hw-btn hw-btn-secondary hw-btn-sm"
                  onClick={onPrevProject}
                >
                  <ChevronLeft size={14} />
                  <span>{copy.paginationPrev}</span>
                </button>
              )}
              {positionLabel && (
                <span className="modal-pos-label">{positionLabel}</span>
              )}
              {onNextProject && (
                <button
                  type="button"
                  className="hw-btn hw-btn-secondary hw-btn-sm"
                  onClick={onNextProject}
                >
                  <span>{copy.paginationNext}</span>
                  <ChevronRight size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
