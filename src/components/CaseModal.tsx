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
        {/* Fixed Hardware Header (Scrollbar never overlaps it) */}
        <div className="modal-header">
          <div className="modal-header-left">
            <span
              className="mod-code-pill"
              style={{ background: meta.colorVar, borderColor: '#ffffff' }}
            >
              {project.code} · {meta.code}
            </span>
            <span className="modal-header-badge">{project.badge[lang]}</span>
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

        {/* Dedicated Scrollable Datasheet Body */}
        <div className="modal-scroll-area">
          <div className="modal-body">
            {/* Title Sheet */}
            <div
              className="modal-sheet modal-title-sheet"
              style={{ borderLeftColor: meta.colorVar }}
            >
              <h2 className="reader-title" style={{ marginBottom: 6 }}>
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

            {/* 2-Column Context + Results Sheets (reduces vertical scroll) */}
            <div className="modal-two-col">
              <div className="modal-sheet">
                <div className="modal-section-label">{copy.modalContext}</div>
                <p className="modal-sheet-text">{project.context[lang]}</p>
              </div>
              <div className="modal-sheet">
                <div className="modal-section-label">{copy.modalResults}</div>
                <p className="modal-sheet-text">{project.results[lang]}</p>
              </div>
            </div>

            <div
              className="modal-sheet modal-decision-sheet"
              style={{ borderLeftColor: meta.colorVar }}
            >
              <div className="modal-section-label">{copy.modalDecision}</div>
              <p className="modal-sheet-text" style={{ color: 'var(--text-primary)' }}>
                {project.decision[lang]}
              </p>
            </div>

            <StackPills items={project.stack} compact />
          </div>
        </div>

        {/* Fixed Hardware Footer Bar */}
        <div className="modal-footer-bar">
          <div className="modal-project-links">
            {project.githubUrl && (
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
            )}
            {project.externalLinks?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="hw-btn hw-btn-secondary hw-btn-sm"
              >
                <span>{link.label[lang]}</span>
                <ExternalLink size={12} />
              </a>
            ))}
          </div>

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
  );
}
