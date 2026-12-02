import { Lang, MODULES_META, ProjectCartridge, UI_COPY } from '../../data/portfolio';
import { useCardTilt3D } from '../../hooks/useCardTilt3D';
import { useConsoleState } from '../../hooks/useConsoleState';
import { ConsoleControls } from './ConsoleControls';
import { ConsoleScreen } from './ConsoleScreen';

interface Props {
  lang: Lang;
  projects: ProjectCartridge[];
  activeProject: ProjectCartridge | null;
  onSelectProject: (id: string) => void;
  onEjectProject: () => void;
  onCycleModule: () => void;
  onOpenCase: (project: ProjectCartridge) => void;
  onJumpToTray: () => void;
}

export function GameBoyConsole({
  lang,
  projects,
  activeProject,
  onSelectProject,
  onEjectProject,
  onCycleModule,
  onOpenCase,
  onJumpToTray,
}: Props) {
  const {
    displayedProject,
    screenMode,
    lcdPalette,
    isPoweredOn,
    motion,
    isBooting,
    togglePower,
    toggleLcdPalette,
    cycleProject,
    toggleScreenMode,
    pressA,
    pressB,
    pressSelect,
    pressStart,
  } = useConsoleState({
    projects,
    activeProject,
    onSelectProject,
    onCycleModule,
    onOpenCase,
    onJumpToTray,
  });

  const { tiltStyle, onMouseMove, onMouseLeave } = useCardTilt3D(2);

  const meta = displayedProject ? MODULES_META[displayedProject.module] : null;
  const copy = UI_COPY[lang];
  const currentIdx = displayedProject
    ? Math.max(
        0,
        projects.findIndex((p) => p.id === displayedProject.id)
      )
    : 0;

  return (
    <div className="gb-stage">
      <div
        className="gb-unit-3d"
        style={tiltStyle}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
      >
        {/* Top Cartridge Slot — Click plugged cartridge to eject */}
        <div className="gb-top-cartridge-bay">
          {displayedProject && meta ? (
            <button
              type="button"
              className={`gb-top-cartridge gb-top-cartridge-ejectable motion-${motion}`}
              onClick={onEjectProject}
              title={
                lang === 'pt'
                  ? 'Clique para ejetar o cartucho'
                  : 'Click to eject cartridge'
              }
            >
              <div className="gb-top-cart-header">
                <div className="gb-top-cart-ribs">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="gb-top-oval">▲ EJECT</span>
                <span className="gb-top-code">{displayedProject.code}</span>
              </div>
              <div
                className="gb-top-cart-sticker"
                style={{ background: meta.colorVar }}
              >
                {meta.code} · {displayedProject.title[lang]}
              </div>
            </button>
          ) : (
            <div className="gb-empty-slot-hint" aria-hidden="true">
              <span>▼ SLOT 01 · EMPTY</span>
            </div>
          )}
        </div>

        {/* 3D Game Boy Color Shell */}
        <div className="gb-shell-3d" aria-label="Interactive 3D Game Boy Console">
          <div className="gb-hw-switches">
            <button
              type="button"
              className={`gb-mini-switch ${isPoweredOn ? 'is-on' : ''}`}
              onClick={togglePower}
              title={lang === 'pt' ? 'Ligar / Desligar Console' : 'Power ON / OFF'}
            >
              <span className="gb-switch-knob" />
              <span>{isPoweredOn ? 'ON' : 'OFF'}</span>
            </button>

            <div className="gb-slot-seam" aria-hidden="true" />

            <button
              type="button"
              className={`gb-mini-switch ${lcdPalette === 'dmg' ? 'is-dmg' : ''}`}
              onClick={toggleLcdPalette}
              title={
                lang === 'pt'
                  ? 'Alternar LCD 16-bit / DMG Verde'
                  : 'Toggle 16-bit / DMG Green LCD'
              }
            >
              <span>{lcdPalette === 'dmg' ? 'DMG' : '16B'}</span>
              <span className="gb-switch-knob" />
            </button>
          </div>

          <ConsoleScreen
            lang={lang}
            project={displayedProject}
            projectIndex={currentIdx}
            totalProjects={projects.length}
            screenMode={screenMode}
            lcdPalette={lcdPalette}
            isPoweredOn={isPoweredOn}
            isBooting={isBooting}
            onConfirm={pressA}
            onPowerOn={togglePower}
            onJumpToTray={onJumpToTray}
          />

          <ConsoleControls
            onUp={() => cycleProject(-1)}
            onDown={() => cycleProject(1)}
            onLeftRight={toggleScreenMode}
            onPressA={pressA}
            onPressB={pressB}
            onPressSelect={pressSelect}
            onPressStart={pressStart}
          />
        </div>
      </div>

      <div className="gb-key-legend">{copy.consoleHint}</div>
    </div>
  );
}
