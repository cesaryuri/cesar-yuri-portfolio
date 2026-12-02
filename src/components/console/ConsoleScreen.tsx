import { Lang, MODULES_META, ProjectCartridge } from '../../data/portfolio';
import { LcdPalette, ScreenMode } from '../../hooks/useConsoleState';

interface Props {
  lang: Lang;
  project: ProjectCartridge;
  projectIndex: number;
  totalProjects: number;
  screenMode: ScreenMode;
  lcdPalette: LcdPalette;
  isPoweredOn: boolean;
  isBooting: boolean;
  onConfirm: () => void;
  onPowerOn: () => void;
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
  onConfirm,
  onPowerOn,
}: Props) {
  const meta = MODULES_META[project.module];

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
                {lang === 'pt' ? 'FLIP ON OU APERTE [A]' : 'FLIP ON OR PRESS [A]'}
              </span>
            </button>
          ) : (
            <>
              <div className="screen-header">
                <span>
                  {project.code} · {projectIndex + 1}/{totalProjects}
                </span>
                <span>{isBooting ? 'BOOTING...' : `${meta.code} · [A]`}</span>
              </div>

              {isBooting ? (
                <div className="gb-boot-splash">
                  <div className="gb-boot-logo">CY-BIOS v1.0</div>
                  <div className="gb-boot-sub">
                    &gt; MOUNT {project.code} [OK]
                  </div>
                </div>
              ) : screenMode === 'overview' ? (
                <div className="gb-specs-view">
                  <div className="gb-lcd-badge">{project.badge[lang]}</div>
                  <div className="gb-specs-title">{project.title[lang]}</div>
                  <p className="gb-specs-desc">{project.shortDesc[lang]}</p>
                  <button type="button" className="gb-lcd-cta" onClick={onConfirm}>
                    <span>▶</span>
                    <span>{lang === 'pt' ? 'ABRIR PROJETO [A]' : 'OPEN PROJECT [A]'}</span>
                  </button>
                </div>
              ) : (
                <div className="gb-specs-view">
                  <div className="gb-lcd-badge">{project.decisionTitle[lang]}</div>
                  <p className="gb-specs-desc">{project.decision[lang]}</p>
                  <div className="gb-specs-stack">
                    {project.stack.slice(0, 5).join(' · ')}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <div className="gb-bezel-footer">
        <span>GAME BOY</span>
        <span className="gb-color-mark">
          {lcdPalette === 'dmg' ? 'DMG-01' : 'MODULAR'}
        </span>
      </div>
    </div>
  );
}
