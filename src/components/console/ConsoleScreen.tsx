import { Lang, MODULES_META, PROJECTS } from '../../data/portfolio';
import { CONSOLE_SLOTS, ConsoleSlotId, ScreenMode } from '../../hooks/useConsoleState';

interface Props {
  lang: Lang;
  selectedSlot: ConsoleSlotId;
  screenMode: ScreenMode;
  isBooting: boolean;
  onSelectSlot: (slot: ConsoleSlotId) => void;
  onConfirm: () => void;
}

export function ConsoleScreen({
  lang,
  selectedSlot,
  screenMode,
  isBooting,
  onSelectSlot,
  onConfirm,
}: Props) {
  const isLab = selectedSlot === 'lab';
  const activeMeta = isLab ? null : MODULES_META[selectedSlot];
  const sampleProject = isLab
    ? null
    : PROJECTS.find((p) => p.module === selectedSlot);

  return (
    <div className="gb-bezel">
      <div className="gb-bezel-top">
        <span className="gb-bezel-line" />
        <span className="gb-bezel-brand">CY-16 DOT MATRIX · MODULAR SYSTEM</span>
        <span className="gb-bezel-line" />
      </div>

      <div className="gb-screen-row">
        <div className="gb-battery-col" aria-hidden="true">
          <span className={`gb-battery-led ${isBooting ? 'flash' : ''}`} />
          <span className="gb-battery-text">PWR</span>
        </div>

        <div className={`console-screen gb-lcd ${isBooting ? 'booting' : ''}`}>
          <div className="screen-header">
            <span>{screenMode === 'menu' ? 'SELECT PAK' : 'PAK SPECS'}</span>
            <span>{isBooting ? 'LOADING...' : '[A] OPEN'}</span>
          </div>

          {isBooting ? (
            <div className="gb-boot-splash">
              <div className="gb-boot-logo">CESAR YURI®</div>
              <div className="gb-boot-sub">
                MOUNTING {selectedSlot.toUpperCase()}...
              </div>
            </div>
          ) : screenMode === 'menu' ? (
            <div className="screen-menu">
              {CONSOLE_SLOTS.map((slot, idx) => {
                const isActive = selectedSlot === slot;
                const label =
                  slot === 'lab'
                    ? lang === 'pt'
                      ? 'LAB & BANCADA'
                      : 'LAB & BENCH'
                    : MODULES_META[slot].shortName[lang];
                return (
                  <button
                    key={slot}
                    type="button"
                    className={`screen-menu-item ${isActive ? 'active' : ''}`}
                    onClick={() => (isActive ? onConfirm() : onSelectSlot(slot))}
                  >
                    <span>
                      <span className="screen-cursor">{isActive ? '▶' : ''}</span>
                      0{idx + 1}. {label}
                    </span>
                    <span className="screen-status-tag">
                      {isActive ? '[A]' : 'ROM'}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="gb-specs-view">
              <div className="gb-specs-title">
                {activeMeta ? activeMeta.name[lang] : 'Expansion Paks // Lab'}
              </div>
              <p className="gb-specs-desc">
                {sampleProject
                  ? sampleProject.title[lang]
                  : lang === 'pt'
                    ? 'Debugger MicroPython, Áudio DIY & Referências 16-bit.'
                    : 'MicroPython Debugger, DIY Audio & 16-bit References.'}
              </p>
              <div className="gb-specs-stack">
                {activeMeta ? activeMeta.tags : 'MicroPython · Analog · IoT'}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="gb-bezel-footer">
        <span>GAME BOY</span>
        <span className="gb-color-mark">MODULAR</span>
      </div>
    </div>
  );
}
