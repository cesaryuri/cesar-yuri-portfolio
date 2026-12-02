import { useEffect, useState } from 'react';
import {
  Lang,
  MODULE_ORDER,
  MODULES_META,
  ProjectCartridge,
  SECRET_MARIO_ID,
  SECRET_SHELL_ID,
  TrayFilter,
  UI_COPY,
} from '../data/portfolio';
import { Cartridge3D } from './Cartridge3D';
import { GoldShellCartridge3D } from './GoldShellCartridge3D';
import { MarioCartridge3D } from './MarioCartridge3D';
import { CartridgePagination } from './ui/CartridgePagination';
import { SectionHeader } from './ui/SectionHeader';

const PAGE_SIZE = 3;

interface Props {
  lang: Lang;
  projects: ProjectCartridge[];
  filter: TrayFilter;
  onChangeFilter: (f: TrayFilter) => void;
  activeProjectId: string | null;
  onSelectProject: (id: string) => void;
  onEjectProject: () => void;
  onOpenModal: (project: ProjectCartridge) => void;
  shellUnlocked?: boolean;
  marioUnlocked?: boolean;
  onOpenShell?: () => void;
}

export function CartridgeBay({
  lang,
  projects,
  filter,
  onChangeFilter,
  activeProjectId,
  onSelectProject,
  onEjectProject,
  onOpenModal,
  shellUnlocked,
  marioUnlocked,
  onOpenShell,
}: Props) {
  const copy = UI_COPY[lang];
  const [currentPage, setCurrentPage] = useState(1);

  const secretCount = Number(Boolean(shellUnlocked)) + Number(Boolean(marioUnlocked));
  const isSecretTab = filter === 'secret' && secretCount > 0;

  const filteredProjects =
    filter === 'all' || filter === 'secret'
      ? projects
      : projects.filter((p) => p.module === filter);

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

        {/* Module Filter Bar — switches tray view only, never auto-inserts */}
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
            {copy.filterAll} ({projects.length})
          </button>
          {MODULE_ORDER.map((modId) => {
            const meta = MODULES_META[modId];
            return (
              <button
                key={modId}
                type="button"
                className={`filter-btn ${filter === modId ? 'active' : ''}`}
                aria-pressed={filter === modId}
                onClick={() => onChangeFilter(modId)}
              >
                <span className="led" style={{ background: meta.colorVar }} />
                {meta.code} · {meta.shortName[lang]}
              </button>
            );
          })}
          {secretCount > 0 && (
            <button
              type="button"
              className={`filter-btn filter-btn-secret ${isSecretTab ? 'active' : ''}`}
              aria-pressed={isSecretTab}
              onClick={() => onChangeFilter('secret')}
              title={
                lang === 'pt'
                  ? 'Bandeja secreta de cartuchos desbloqueados'
                  : 'Secret tray of unlocked cartridges'
              }
            >
              ★ SYS · SECRET ({secretCount})
            </button>
          )}
        </div>

        {/* Recessed Cartridge Tray (Paginated 3 Game Boy Cartridges per Bank) */}
        <div className="cartridge-tray">
          <div className="tray-header">
            <span>
              {isSecretTab
                ? lang === 'pt'
                  ? 'BANDEJA SECRETA // SPECIAL EDITIONS'
                  : 'SECRET BAY // SPECIAL EDITIONS'
                : copy.trayLabel}
            </span>
            <span>
              {isSecretTab
                ? `[${secretCount} / 2 SECRET ROMS]`
                : `[${startIndex + 1}–${Math.min(
                    startIndex + PAGE_SIZE,
                    filteredProjects.length
                  )} / ${filteredProjects.length} ROMS]`}
            </span>
          </div>

          <div className="cartridge-grid">
            {isSecretTab ? (
              <>
                {shellUnlocked && onOpenShell && (
                  <GoldShellCartridge3D
                    lang={lang}
                    isSelected={activeProjectId === SECRET_SHELL_ID}
                    onSelect={() => {
                      onSelectProject(SECRET_SHELL_ID);
                      if (window.scrollY > 220) {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    onEject={onEjectProject}
                    onOpenShell={onOpenShell}
                  />
                )}
                {marioUnlocked && (
                  <MarioCartridge3D
                    lang={lang}
                    isSelected={activeProjectId === SECRET_MARIO_ID}
                    onSelect={() => {
                      onSelectProject(SECRET_MARIO_ID);
                      if (window.scrollY > 220) {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    onEject={onEjectProject}
                  />
                )}
              </>
            ) : (
              paginatedProjects.map((project) => {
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
              })
            )}
          </div>

          {!isSecretTab && (
            <CartridgePagination
              currentPage={safePage}
              totalPages={totalPages}
              prevLabel={copy.paginationPrev}
              nextLabel={copy.paginationNext}
              bankLabel={copy.paginationBank}
              onPageChange={setCurrentPage}
            />
          )}

          <div className="pcb-clue-row">
            <span className="pcb-clue" aria-hidden="true">
              PCB-01 // ↑ ↑
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
