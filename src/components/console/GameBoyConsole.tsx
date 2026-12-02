import { Lang, MODULES_META, ProjectCartridge, UI_COPY } from '../../data/portfolio';
import { useCardTilt3D } from '../../hooks/useCardTilt3D';
import { useConsoleState } from '../../hooks/useConsoleState';
import { ConsoleControls } from './ConsoleControls';
import { ConsoleScreen } from './ConsoleScreen';

interface Props {
  lang: Lang;
  projects: ProjectCartridge[];
  activeProject: ProjectCartridge;
  onSelectProject: (id: string) => void;
  onCycleModule: () => void;
  onOpenCase: (project: ProjectCartridge) => void;
  onJumpToTray: () => void;
}

export function GameBoyConsole({
  lang,
  projects,
  activeProject,
  onSelectProject,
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

  const meta = MODULES_META[displayedProject.module];
  const copy = UI_COPY[lang];
  const currentIdx = Math.max(
    0,
    projects.findIndex((p) => p.id === displayedProject.id)
  );

  return (
    <div className="gb-stage">
      <div
        className="gb-unit-3d"
        style={tiltStyle}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
      >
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
          {/* Physical Top Hardware Switches: OFF/ON & 16B/DMG */}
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
              title={lang === 'pt' ? 'Alternar LCD 16-bit / DMG Verde' : 'Toggle 16-bit / DMG Green LCD'}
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
