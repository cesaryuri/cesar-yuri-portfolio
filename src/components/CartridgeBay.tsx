import { useEffect, useState } from 'react';
import {
  Lang,
  MODULE_ORDER,
  MODULES_META,
  ModuleId,
  PROJECTS,
  ProjectCartridge,
  UI_COPY,
} from '../data/portfolio';
import { Cartridge3D } from './Cartridge3D';
import { CartridgePagination } from './ui/CartridgePagination';
import { SectionHeader } from './ui/SectionHeader';

const PAGE_SIZE = 3;

interface Props {
  lang: Lang;
  filter: 'all' | ModuleId;
  onChangeFilter: (f: 'all' | ModuleId) => void;
  activeProjectId: string | null;
  onSelectProject: (id: string) => void;
  onEjectProject: () => void;
  onOpenModal: (project: ProjectCartridge) => void;
}

export function CartridgeBay({
  lang,
  filter,
  onChangeFilter,
  activeProjectId,
  onSelectProject,
  onEjectProject,
  onOpenModal,
}: Props) {
  const copy = UI_COPY[lang];
  const [currentPage, setCurrentPage] = useState(1);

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
    <section id="cartridge-tray" className="section tray-section">
      <div className="container">
        <SectionHeader
          kicker={copy.projectsKicker}
          serigraphy="MODEL: CY-GB26 // PLUG INTO CONSOLE"
          title={copy.projectsTitle}
          subtitle={copy.projectsSub}
        />

        {/* Module Filter Bar */}
        <div
          className="filter-bar"
          role="group"
          aria-label={lang === 'pt' ? 'Filtrar projetos por módulo' : 'Filter projects by module'}
        >
          <button
            type="button"
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            aria-pressed={filter === 'all'}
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
                aria-pressed={filter === modId}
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

        {/* Recessed Cartridge Tray (Paginated 3 Game Boy Cartridges per Bank) */}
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
              const isSelected = project.id === activeProjectId;

              return (
                <Cartridge3D
                  key={project.id}
                  project={project}
                  lang={lang}
                  isSelected={isSelected}
                  isWide={false}
                  onSelect={() => {
                    onSelectProject(project.id);
                    if (window.scrollY > 220) {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  onEject={onEjectProject}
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
