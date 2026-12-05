import { useState } from 'react';
import {
  Lang,
  ProjectCartridge,
  SECRET_MARIO_ID,
  SECRET_SYNTH_ID,
  UI_COPY,
} from '../../data/portfolio';
import { getCartridgePresentation } from '../../data/cartridgePresentation';
import { useCardTilt3D } from '../../hooks/useCardTilt3D';
import {
  ConsoleHardwareState,
  useConsoleState,
} from '../../hooks/useConsoleState';
import { KonamiToken } from '../../hooks/useKonamiCode';
import { ConsoleControls } from './ConsoleControls';
import { ConsoleScreen } from './ConsoleScreen';

interface Props {
  lang: Lang;
  projects: ProjectCartridge[];
  activeProject: ProjectCartridge | null;
  initialHardwareState?: ConsoleHardwareState;
  onHardwareStateChange?: (next: ConsoleHardwareState) => void;
  onSelectProject: (id: string) => void;
  onEjectProject: () => void;
  onCycleModule: () => void;
  onOpenCase: (project: ProjectCartridge) => void;
  onJumpToTray: () => void;
  onKonamiInput?: (token: KonamiToken) => void;
  onUnlockMario?: () => void;
  onUnlockSynth?: () => void;
}

export function GameBoyConsole({
  lang,
  projects,
  activeProject,
  initialHardwareState,
  onHardwareStateChange,
  onSelectProject,
  onEjectProject,
  onCycleModule,
  onOpenCase,
  onJumpToTray,
  onKonamiInput,
  onUnlockMario,
  onUnlockSynth,
}: Props) {
  const [jumpSignal, setJumpSignal] = useState(0);
  const [waveSignal, setWaveSignal] = useState(0);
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
    initialHardwareState,
    onHardwareStateChange,
    onSelectProject,
    onCycleModule,
    onOpenCase,
    onJumpToTray,
  });

  const { tiltStyle, onMouseMove, onMouseLeave } = useCardTilt3D(2);

  const presentation = displayedProject
    ? getCartridgePresentation(displayedProject)
    : null;
  const copy = UI_COPY[lang];
  const currentIdx = displayedProject
    ? Math.max(
        0,
        projects.findIndex((p) => p.id === displayedProject.id)
      )
    : 0;

  return (
    <div id="gameboy-console" className="gb-stage">
      <div
        className="gb-unit-3d"
        style={tiltStyle}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
      >
        {/* Top Cartridge Slot — Click plugged cartridge to eject */}
        <div className="gb-top-cartridge-bay">
          {displayedProject && presentation ? (
            <button
              type="button"
              className={`gb-top-cartridge gb-top-cartridge-ejectable motion-${motion} ${
                displayedProject.shellColor && displayedProject.shellColor !== 'default'
                  ? `cartridge-shell-${displayedProject.shellColor}`
                  : ''
              }`}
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
                <span className="gb-top-oval">{presentation.ovalText}</span>
                <span className="gb-top-code">{displayedProject.code}</span>
              </div>
              <div
                className="gb-top-cart-sticker"
                style={presentation.pillStyle}
              >
                {presentation.shortCode} · {displayedProject.title[lang]}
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
              aria-pressed={isPoweredOn}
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
              aria-pressed={lcdPalette === 'dmg'}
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
            jumpSignal={jumpSignal}
            waveSignal={waveSignal}
            onConfirm={pressA}
            onPowerOn={togglePower}
            onJumpToTray={onJumpToTray}
            onUnlockMario={onUnlockMario}
          />

          <ConsoleControls
            isPoweredOn={isPoweredOn}
            onUp={() => {
              onKonamiInput?.('up');
              if (displayedProject?.id === SECRET_MARIO_ID && isPoweredOn) {
                setJumpSignal((n) => n + 1);
                return;
              }
              cycleProject(-1);
            }}
            onDown={() => {
              onKonamiInput?.('down');
              cycleProject(1);
            }}
            onLeft={() => {
              onKonamiInput?.('left');
              toggleScreenMode();
            }}
            onRight={() => {
              onKonamiInput?.('right');
              toggleScreenMode();
            }}
            onPressA={() => {
              onKonamiInput?.('a');
              if (displayedProject?.id === SECRET_MARIO_ID && isPoweredOn) {
                setJumpSignal((n) => n + 1);
                return;
              }
              if (displayedProject?.id === SECRET_SYNTH_ID && isPoweredOn) {
                setWaveSignal((n) => n + 1);
                return;
              }
              pressA();
            }}
            onPressB={() => {
              onKonamiInput?.('b');
              pressB();
            }}
            onPressSelect={pressSelect}
            onPressStart={pressStart}
            onUnlockSynth={onUnlockSynth}
          />
        </div>
      </div>

      <div className="gb-key-legend">{copy.consoleHint}</div>
    </div>
  );
}
