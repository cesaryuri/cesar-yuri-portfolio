import { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ExternalLink, Github, Link2, X } from 'lucide-react';
import { Lang, MODULES_META, ProjectCartridge, UI_COPY } from '../data/portfolio';
import { ArchDiagramView } from './ArchDiagramView';
import { CaseHeaderSheet } from './case/CaseHeaderSheet';
import { CaseMediaGallery } from './case/CaseMediaGallery';
import { CaseSectionSheet } from './case/CaseSectionSheet';
import { trackEvent } from '../services/telemetry';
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
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    scrollAreaRef.current?.scrollTo({ top: 0 });
    setLinkCopied(false);
  }, [project?.id]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (isLightboxOpen) return;
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose, isLightboxOpen]);

  if (!project) return null;

  const meta = MODULES_META[project.module];
  const copy = UI_COPY[lang];
  const archNotes = project.architectureNotes?.[lang];
  const engHighlights = project.engineeringHighlights?.[lang];
  const evidences = project.resultEvidences?.[lang];
  const learnings = project.learnings?.[lang];

  const handleCopyDeepLink = async () => {
    trackEvent('project_link_copied', { code: project.code });
    const shareUrl = `${window.location.origin}${window.location.pathname}?project=${project.code.toLowerCase()}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setLinkCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      // Clipboard unavailable (e.g. non-secure context)
    }
  };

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

          <div className="modal-header-actions">
            <button
              type="button"
              className="hw-btn hw-btn-secondary hw-btn-sm"
              onClick={handleCopyDeepLink}
              title={
                lang === 'pt'
                  ? 'Copiar link direto deste projeto'
                  : 'Copy direct link to this project'
              }
            >
              {linkCopied ? <Check size={13} /> : <Link2 size={13} />}
              <span>
                {linkCopied
                  ? lang === 'pt'
                    ? 'LINK COPIADO'
                    : 'LINK COPIED'
                  : lang === 'pt'
                    ? 'COPIAR LINK'
                    : 'COPY LINK'}
              </span>
            </button>

            <button
              type="button"
              className="hw-btn hw-btn-secondary hw-btn-sm"
              onClick={onClose}
            >
              <X size={13} />
              <span>{copy.modalClose}</span>
            </button>
          </div>
        </div>

        {/* Dedicated Scrollable Datasheet Body */}
        <div className="modal-scroll-area" ref={scrollAreaRef}>
          <div className="modal-body">
            {/* 1. Identification */}
            <CaseHeaderSheet project={project} meta={meta} lang={lang} />

            {/* 2. Media & Demo (retrocompatible: single image, gallery + lightbox, lazy video) */}
            <CaseMediaGallery
              media={project.media}
              gallery={project.gallery}
              video={project.video}
              code={project.code}
              title={project.title[lang]}
              lang={lang}
              onLightboxChange={setIsLightboxOpen}
            />

            {/* 3. Context & Problem */}
            <CaseSectionSheet
              label={copy.modalContext}
              text={project.context[lang]}
              secondaryLabel={
                project.problem
                  ? lang === 'pt'
                    ? 'PROBLEMA & DESAFIO'
                    : 'PROBLEM & CHALLENGE'
                  : undefined
              }
              secondaryText={project.problem?.[lang]}
            />

            {/* 4. Architecture & How It Works */}
            <section className="case-arch-block">
              <div className="modal-section-label">{copy.modalArch}</div>
              <ArchDiagramView
                diagram={project.diagram[lang]}
                code={project.code}
                accentColor={meta.colorVar}
              />
              {archNotes && archNotes.length > 0 && (
                <div className="modal-sheet case-arch-notes">
                  <div className="modal-section-label">
                    {lang === 'pt'
                      ? 'COMPONENTES & FLUXO DO SISTEMA'
                      : 'COMPONENTS & SYSTEM FLOW'}
                  </div>
                  <ul className="case-bullet-list">
                    {archNotes.map((note) => (
                      <li key={note} className="case-bullet-item">
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* 5. Development & Engineering Decisions */}
            <CaseSectionSheet
              label={project.decisionTitle[lang] || copy.modalDecision}
              text={project.decision[lang]}
              bulletsLabel={
                engHighlights
                  ? lang === 'pt'
                    ? 'ESCOLHAS & JUSTIFICATIVAS TÉCNICAS'
                    : 'TECHNICAL CHOICES & TRADE-OFFS'
                  : undefined
              }
              bullets={engHighlights}
              accentColor={meta.colorVar}
              highlight
            />

            {/* 6. Results & Evidences */}
            <CaseSectionSheet
              label={copy.modalResults}
              text={project.results[lang]}
              bulletsLabel={
                evidences
                  ? lang === 'pt'
                    ? 'EVIDÊNCIAS & VALIDAÇÃO'
                    : 'EVIDENCE & VALIDATION'
                  : undefined
              }
              bullets={evidences}
            />

            {/* 7. Learnings (optional) */}
            {learnings && learnings.length > 0 && (
              <CaseSectionSheet
                label={
                  lang === 'pt'
                    ? 'APRENDIZADOS & EVOLUÇÕES'
                    : 'LEARNINGS & NEXT STEPS'
                }
                bullets={learnings}
              />
            )}

            {/* 8. Stack & Technologies */}
            <section className="case-stack-block">
              <div className="modal-section-label">
                {lang === 'pt'
                  ? 'TECNOLOGIAS & STACK'
                  : 'TECHNOLOGIES & STACK'}
              </div>
              <StackPills items={project.stack} compact />
            </section>
          </div>
        </div>

        {/* Fixed Hardware Footer Bar */}
        <div className="modal-footer-bar">
          <div className="modal-project-links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hw-btn hw-btn-primary hw-btn-sm"
                style={{ background: meta.colorVar }}
                onClick={() =>
                  trackEvent('project_external_clicked', {
                    code: project.code,
                    label: 'GitHub',
                  })
                }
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
                rel="noopener noreferrer"
                className="hw-btn hw-btn-sm modal-ext-link-btn"
                style={{ ['--mod-accent' as string]: meta.colorVar }}
                onClick={() =>
                  trackEvent('project_external_clicked', {
                    code: project.code,
                    label: link.label.en,
                  })
                }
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
