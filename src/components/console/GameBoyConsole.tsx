import { Lang, MODULES_META, ProjectCartridge } from '../../data/portfolio';
import { useConsoleState } from '../../hooks/useConsoleState';
import { ConsoleControls } from './ConsoleControls';
import { ConsoleScreen } from './ConsoleScreen';

interface Props {
  lang: Lang;
  projects: ProjectCartridge[];
  activeProject: ProjectCartridge;
  onSelectProject: (id: string) => void;
  onOpenCase: (project: ProjectCartridge) => void;
  onJumpToTray: () => void;
}

export function GameBoyConsole({
  lang,
  projects,
  activeProject,
  onSelectProject,
  onOpenCase,
  onJumpToTray,
}: Props) {
  const {
    displayedProject,
    screenMode,
    motion,
    isBooting,
    cycleProject,
    toggleScreenMode,
    pressA,
    pressB,
    pressStart,
  } = useConsoleState({
    projects,
    activeProject,
    onSelectProject,
    onOpenCase,
    onJumpToTray,
  });

  const meta = MODULES_META[displayedProject.module];
  const currentIdx = Math.max(
    0,
    projects.findIndex((p) => p.id === displayedProject.id)
  );

  return (
    <div className="gb-stage">
      <div className="gb-unit-3d">
        {/* Same Game Boy Cartridge Design Plugged Into Top Slot */}
        <div className="gb-top-cartridge-bay" aria-hidden="true">
          <div className={`gb-top-cartridge motion-${motion}`}>
            <div className="gb-top-cart-header">
              <div className="gb-top-cart-ribs">
                <span />
                <span />
                <span />
              </div>
              <span className="gb-top-oval">CY-16 PAK</span>
              <span className="gb-top-code">{displayedProject.code}</span>
            </div>
            <div
              className="gb-top-cart-sticker"
              style={{ background: meta.colorVar }}
            >
              {meta.code} · {displayedProject.title[lang]}
            </div>
          </div>
        </div>

        {/* 3D Game Boy Color Shell */}
        <div className="gb-shell-3d" aria-label="Interactive 3D Game Boy Console">
          <div className="gb-slot-seam" aria-hidden="true" />

          <ConsoleScreen
            lang={lang}
            project={displayedProject}
            projectIndex={currentIdx}
            totalProjects={projects.length}
            screenMode={screenMode}
            isBooting={isBooting}
            onConfirm={pressA}
          />

          <ConsoleControls
            onUp={() => cycleProject(-1)}
            onDown={() => cycleProject(1)}
            onLeftRight={toggleScreenMode}
            onPressA={pressA}
            onPressB={pressB}
            onPressSelect={toggleScreenMode}
            onPressStart={pressStart}
          />
        </div>
      </div>

      <div className="gb-key-legend" aria-hidden="true">
        {lang === 'pt'
          ? '▲▼ Cartucho · ◀▶ Decisão · A Abrir Case · START Bandeja'
          : '▲▼ Cartridge · ◀▶ Decision · A Open Case · START Tray'}
      </div>
    </div>
  );
}
