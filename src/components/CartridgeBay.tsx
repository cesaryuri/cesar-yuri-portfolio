import { useEffect, useState } from 'react';
import {
  Lang,
  MODULE_ORDER,
  MODULES_META,
  ProjectCartridge,
  SECRET_SHELL_ID,
  TrayFilter,
  UI_COPY,
} from '../data/portfolio';
import { Cartridge3D } from './Cartridge3D';
import { GoldShellCartridge3D } from './GoldShellCartridge3D';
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
  onOpenShell,
}: Props) {
  const copy = UI_COPY[lang];
  const [currentPage, setCurrentPage] = useState(1);

  const isSecretTab = filter === 'secret' && Boolean(shellUnlocked);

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
          {shellUnlocked && (
            <button
              type="button"
              className={`filter-btn filter-btn-secret ${isSecretTab ? 'active' : ''}`}
              aria-pressed={isSecretTab}
              onClick={() => onChangeFilter('secret')}
              title={
                lang === 'pt'
                  ? 'Bandeja secreta desbloqueada via Konami Code'
                  : 'Secret tray unlocked via Konami Code'
              }
            >
              ★ SYS · SECRET (1)
            </button>
          )}
        </div>

        {/* Recessed Cartridge Tray (Paginated 3 Game Boy Cartridges per Bank) */}
        <div className="cartridge-tray">
          <div className="tray-header">
            <span>
              {isSecretTab
                ? lang === 'pt'
                  ? 'BANDEJA SECRETA // GOLD EDITION'
                  : 'SECRET BAY // GOLD EDITION'
                : copy.trayLabel}
            </span>
            <span>
              {isSecretTab
                ? '[1 / 1 SECRET ROM]'
                : `[${startIndex + 1}–${Math.min(
                    startIndex + PAGE_SIZE,
                    filteredProjects.length
                  )} / ${filteredProjects.length} ROMS]`}
            </span>
          </div>

          <div className="cartridge-grid">
            {isSecretTab && onOpenShell ? (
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
