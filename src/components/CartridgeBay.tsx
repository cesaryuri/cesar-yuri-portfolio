import { useEffect, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import {
  Lang,
  MODULE_ORDER,
  MODULES_META,
  ModuleId,
  PROJECTS,
  ProjectCartridge,
  UI_COPY,
} from '../data/portfolio';
import { ArchDiagramView } from './ArchDiagramView';
import { Cartridge3D } from './Cartridge3D';
import { CartridgePagination } from './ui/CartridgePagination';
import { SectionHeader } from './ui/SectionHeader';
import { StackPills } from './ui/StackPills';

const PAGE_SIZE = 3;

interface Props {
  lang: Lang;
  filter: 'all' | ModuleId;
  onChangeFilter: (f: 'all' | ModuleId) => void;
  activeProjectId: string;
  onSelectProject: (id: string) => void;
  onOpenModal: (project: ProjectCartridge) => void;
}

export function CartridgeBay({
  lang,
  filter,
  onChangeFilter,
  activeProjectId,
  onSelectProject,
  onOpenModal,
}: Props) {
  const copy = UI_COPY[lang];
  const [currentPage, setCurrentPage] = useState(1);

  const activeProject =
    PROJECTS.find((p) => p.id === activeProjectId) ?? PROJECTS[0];
  const activeMeta = MODULES_META[activeProject.module];

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.module === filter);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedProjects = filteredProjects.slice(startIndex, startIndex + PAGE_SIZE);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  return (
    <section id="modulos" className="section">
      <div className="container">
        <SectionHeader
          kicker={copy.projectsKicker}
          serigraphy="MODEL: CY-SNES26 // BUS: 16-BIT"
          title={copy.projectsTitle}
          subtitle={copy.projectsSub}
        />

        {/* Module Filter Bar */}
        <div className="filter-bar">
          <button
            type="button"
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => onChangeFilter('all')}
          >
            {copy.filterAll} ({PROJECTS.length})
          </button>
          {MODULE_ORDER.map((modId) => {
            const meta = MODULES_META[modId];
            return (
              <button
                key={modId}
                type="button"
                className={`filter-btn ${filter === modId ? 'active' : ''}`}
                onClick={() => {
                  onChangeFilter(modId);
                  const firstInMod = PROJECTS.find((p) => p.module === modId);
                  if (firstInMod) onSelectProject(firstInMod.id);
                }}
              >
                <span className="led" style={{ background: meta.colorVar }} />
                {meta.code} · {meta.shortName[lang]}
              </button>
            );
          })}
        </div>

        {/* LEVEL 1: ACTIVE CARTRIDGE READER */}
        <div className="active-reader">
          <div className="reader-slot-header">
            <div className="reader-slot-title">
              <span className="led led-online" />
              <span>{copy.activeSlotLabel}</span>
            </div>
            <div
              className="reader-plugged-cart"
              style={{ background: activeMeta.colorVar }}
            >
              <span>{activeProject.code}</span>
              <span>//</span>
              <span>{copy.pluggedLabel}</span>
            </div>
          </div>

          <div className="reader-body cartridge-insert-anim" key={activeProject.id}>
            <div>
              <div className="reader-meta-row">
                <span
                  className="mod-code-pill"
                  style={{ background: activeMeta.colorVar }}
                >
                  {activeMeta.code}
                </span>
                <span className="maturity-badge">{activeProject.badge[lang]}</span>
              </div>

              <h3 className="reader-title">{activeProject.title[lang]}</h3>
              <p className="reader-desc">{activeProject.shortDesc[lang]}</p>

              <div
                className="decision-box"
                style={{ borderLeftColor: activeMeta.colorVar }}
              >
                <div className="decision-label">
                  {activeProject.decisionTitle[lang]}
                </div>
                <div className="decision-text">{activeProject.decision[lang]}</div>
              </div>

              <StackPills items={activeProject.stack} />

              <div className="reader-actions">
                <button
                  type="button"
                  className="hw-btn hw-btn-primary"
                  style={{ background: activeMeta.colorVar }}
                  onClick={() => onOpenModal(activeProject)}
                >
                  <span>▶</span>
                  <span>{copy.inspectCase}</span>
                </button>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hw-btn hw-btn-secondary"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            <ArchDiagramView
              diagram={activeProject.diagram[lang]}
              code={activeProject.code}
              accentColor={activeMeta.colorVar}
            />
          </div>
        </div>

        {/* LEVEL 2: RECESSED CARTRIDGE TRAY (PAGINATED 3 PER BANK) */}
        <div className="cartridge-tray">
          <div className="tray-header">
            <span>{copy.trayLabel}</span>
            <span>
              [{startIndex + 1}–{Math.min(startIndex + PAGE_SIZE, filteredProjects.length)} /{' '}
              {filteredProjects.length} ROMS]
            </span>
          </div>

          <div className="cartridge-grid">
            {paginatedProjects.map((project) => {
              const isSelected = project.id === activeProject.id;

              return (
                <Cartridge3D
                  key={project.id}
                  project={project}
                  lang={lang}
                  isSelected={isSelected}
                  isWide={false}
                  onSelect={() => onSelectProject(project.id)}
                  onOpenCase={() => onOpenModal(project)}
                />
              );
            })}
          </div>

          <CartridgePagination
            currentPage={safePage}
            totalPages={totalPages}
            prevLabel={copy.paginationPrev}
            nextLabel={copy.paginationNext}
            bankLabel={copy.paginationBank}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </section>
  );
}
