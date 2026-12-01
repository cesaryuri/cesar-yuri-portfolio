import { ExternalLink, Github } from 'lucide-react';
import {
  Lang,
  MODULES_META,
  ModuleId,
  PROJECTS,
  ProjectCartridge,
  UI_COPY,
} from '../data/portfolio';
import { ArchDiagramView } from './ArchDiagramView';
import { Cartridge3D } from './Cartridge3D';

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

  const activeProject =
    PROJECTS.find((p) => p.id === activeProjectId) ?? PROJECTS[0];
  const activeMeta = MODULES_META[activeProject.module];

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.module === filter);

  return (
    <section id="modulos" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker-row">
            <span className="section-kicker">{copy.projectsKicker}</span>
            <span className="section-line" />
            <span className="serigraphy">MODEL: CY-SNES26 // BUS: 16-BIT</span>
          </div>
          <h2 className="section-title">{copy.projectsTitle}</h2>
          <p className="section-sub">{copy.projectsSub}</p>
        </div>

        {/* Module Filter Bar */}
        <div className="filter-bar">
          <button
            type="button"
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => onChangeFilter('all')}
          >
            {copy.filterAll} ({PROJECTS.length})
          </button>
          {(['mod-01', 'mod-02', 'mod-03'] as ModuleId[]).map((modId) => {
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

          <div className="reader-body">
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

              <div className="stack-list">
                {activeProject.stack.map((tech) => (
                  <span className="stack-pill" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>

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

        {/* LEVEL 2: RECESSED CARTRIDGE TRAY (PHYSICAL SNES CARTRIDGES) */}
        <div className="cartridge-tray">
          <div className="tray-header">
            <span>{copy.trayLabel}</span>
            <span>[{filteredProjects.length} ROMS]</span>
          </div>

          <div className="cartridge-grid">
            {filteredProjects.map((project) => {
              const isSelected = project.id === activeProject.id;
              const isWide = filter === 'all' && Boolean(project.wide);

              return (
                <Cartridge3D
                  key={project.id}
                  project={project}
                  lang={lang}
                  isSelected={isSelected}
                  isWide={isWide}
                  onSelect={() => onSelectProject(project.id)}
                  onOpenCase={() => onOpenModal(project)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
