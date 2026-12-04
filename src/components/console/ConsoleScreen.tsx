import { useState } from 'react';
import {
  Lang,
  ProjectCartridge,
  SECRET_MARIO_ID,
  SECRET_SYNTH_ID,
  UI_COPY,
} from '../../data/portfolio';
import { getCartridgePresentation } from '../../data/cartridgePresentation';
import { LcdPalette, ScreenMode } from '../../hooks/useConsoleState';
import { playCoinBeep } from '../../services/retroAudio';
import { MarioLcdGame } from './MarioLcdGame';
import { SynthLcdApp } from './SynthLcdApp';

interface Props {
  lang: Lang;
  project: ProjectCartridge | null;
  projectIndex: number;
  totalProjects: number;
  screenMode: ScreenMode;
  lcdPalette: LcdPalette;
  isPoweredOn: boolean;
  isBooting: boolean;
  jumpSignal: number;
  waveSignal: number;
  onConfirm: () => void;
  onPowerOn: () => void;
  onJumpToTray: () => void;
  onUnlockMario?: () => void;
}

export function ConsoleScreen({
  lang,
  project,
  projectIndex,
  totalProjects,
  screenMode,
  lcdPalette,
  isPoweredOn,
  isBooting,
  jumpSignal,
  waveSignal,
  onConfirm,
  onPowerOn,
  onJumpToTray,
  onUnlockMario,
}: Props) {
  const presentation = project ? getCartridgePresentation(project) : null;
  const copy = UI_COPY[lang];
  const [coinTaps, setCoinTaps] = useState(0);
  const [coinPopKey, setCoinPopKey] = useState(0);

  const handleBezelTap = () => {
    const next = coinTaps + 1;
    setCoinPopKey((k) => k + 1);
    if (next >= 5) {
      setCoinTaps(0);
      onUnlockMario?.();
    } else {
      setCoinTaps(next);
      playCoinBeep();
    }
  };

  return (
    <div className="gb-bezel">
      <div className="gb-bezel-top">
        <span className="gb-bezel-line" />
        <span className="gb-bezel-brand">CY-16 DOT MATRIX · MODULAR SYSTEM</span>
        <span className="gb-bezel-line" />
      </div>

      <div className="gb-screen-row">
        <div className="gb-battery-col" aria-hidden="true">
          <span
            className={`gb-battery-led ${
              !isPoweredOn ? 'off' : isBooting ? 'flash' : ''
            }`}
          />
          <span className="gb-battery-text">PWR</span>
        </div>

        <div
          className={`console-screen gb-lcd palette-${lcdPalette} ${
            !isPoweredOn ? 'powered-off' : isBooting ? 'booting' : ''
          }`}
        >
          <div className="gb-lcd-glare" aria-hidden="true" />

          {!isPoweredOn ? (
            <button
              type="button"
              className="gb-poweroff-screen"
              onClick={onPowerOn}
              title={lang === 'pt' ? 'Ligar console' : 'Power on console'}
            >
              <span className="gb-off-title">SYSTEM STANDBY</span>
              <span className="gb-off-hint">
                {lang === 'pt' ? 'FLIP ON PARA LIGAR' : 'FLIP ON TO POWER UP'}
              </span>
            </button>
          ) : !project ? (
            <div className="gb-empty-standby">
              <span className="gb-empty-badge">NO CARTRIDGE</span>
              <p className="gb-empty-text">
                {lang === 'pt'
                  ? 'Encaixe um cartucho na bandeja abaixo para iniciar o projeto.'
                  : 'Insert a cartridge from the tray below to boot the project.'}
              </p>
              <div className="gb-empty-actions">
                <button
                  type="button"
                  className="gb-empty-btn"
                  onClick={onJumpToTray}
                >
                  {lang === 'pt' ? '▶ VER CARTUCHOS ↓' : '▶ BROWSE CARTRIDGES ↓'}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="screen-header">
                <span>
                  {project.isSecret
                    ? `${project.code} · ${
                        project.id === SECRET_MARIO_ID || project.id === SECRET_SYNTH_ID
                          ? presentation?.shortCode
                          : 'GOLD'
                      }`
                    : `${project.code} · ${projectIndex + 1}/${totalProjects}`}
                </span>
                <span>
                  {isBooting
                    ? 'BOOTING...'
                    : `${presentation?.screenActionCode} · [A]`}
                </span>
              </div>

              {isBooting ? (
                <div className="gb-boot-splash">
                  <div className="gb-boot-logo">CY-BIOS v1.0</div>
                  <div className="gb-boot-sub">
                    &gt; MOUNT {project.code} [OK]
                  </div>
                </div>
              ) : project.id === SECRET_MARIO_ID ? (
                <MarioLcdGame
                  lang={lang}
                  lcdPalette={lcdPalette}
                  jumpSignal={jumpSignal}
                />
              ) : project.id === SECRET_SYNTH_ID ? (
                <SynthLcdApp waveSignal={waveSignal} lcdPalette={lcdPalette} />
              ) : screenMode === 'overview' ? (
                <div className="gb-specs-view">
                  <div className="gb-specs-content">
                    <div className="gb-lcd-badge">{project.badge[lang]}</div>
                    <div className="gb-specs-title">{project.title[lang]}</div>
                    <p className="gb-specs-desc">{project.shortDesc[lang]}</p>
                  </div>
                  <div className="gb-lcd-bottom-row">
                    <button type="button" className="gb-lcd-cta" onClick={onConfirm}>
                      <span>▶</span>
                      <span>
                        {project.isSecret
                          ? lang === 'pt'
                            ? 'ABRIR TERMINAL [A]'
                            : 'OPEN SHELL [A]'
                          : `${copy.inspectCase} [A]`}
                      </span>
                    </button>
                    <span className="gb-lcd-page-ind">◀ 1/3 ▶</span>
                  </div>
                </div>
              ) : screenMode === 'specs' ? (
                <div className="gb-specs-view">
                  <div className="gb-specs-content">
                    <div className="gb-lcd-badge">{project.decisionTitle[lang]}</div>
                    <p className="gb-specs-desc">{project.decision[lang]}</p>
                  </div>
                  <div className="gb-lcd-bottom-row">
                    <div className="gb-specs-stack">
                      {project.stack.slice(0, 4).join(' · ')}
                    </div>
                    <span className="gb-lcd-page-ind">◀ 2/3 ▶</span>
                  </div>
                </div>
              ) : (
                <div className="gb-specs-view">
                  <div className="gb-specs-content">
                    <div className="gb-lcd-badge">
                      {lang === 'pt' ? 'STACK & FLUXO' : 'STACK & SIGNAL'}
                    </div>
                    <div className="gb-stack-grid">
                      {project.stack.slice(0, 8).map((tech) => (
                        <span className="gb-stack-chip" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="gb-flow-line">
                      {project.diagram[lang].input.label} → {project.diagram[lang].core.label} →{' '}
                      {project.diagram[lang].output.label}
                    </div>
                  </div>
                  <div className="gb-lcd-bottom-row">
                    <button type="button" className="gb-lcd-cta" onClick={onConfirm}>
                      <span>▶</span>
                      <span>{`${copy.inspectCase} [A]`}</span>
                    </button>
                    <span className="gb-lcd-page-ind">◀ 3/3 ▶</span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <div className="gb-bezel-footer">
        <button
          type="button"
          className="gb-bezel-secret-btn"
          onClick={handleBezelTap}
          aria-label="Game Boy"
        >
          <span>GAME BOY</span>
          {coinPopKey > 0 && (
            <span key={coinPopKey} className="gb-coin-pop" aria-hidden="true">
              +1
            </span>
          )}
        </button>
        <span className="gb-color-mark">
          {lcdPalette === 'dmg' ? 'DMG-01' : 'MODULAR'}
        </span>
      </div>
    </div>
  );
}
