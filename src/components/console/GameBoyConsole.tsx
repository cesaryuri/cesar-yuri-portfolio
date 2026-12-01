import { Lang, MODULES_META, ModuleId } from '../../data/portfolio';
import {
  CONSOLE_SLOTS,
  ConsoleSlotId,
  useConsoleState,
} from '../../hooks/useConsoleState';
import { ConsoleControls } from './ConsoleControls';
import { ConsoleScreen } from './ConsoleScreen';

interface Props {
  lang: Lang;
  onConfirmModule: (mod: ModuleId) => void;
  onOpenLab: () => void;
  onPressStart: () => void;
}

function getSlotMeta(slot: ConsoleSlotId, lang: Lang) {
  if (slot === 'lab') {
    return {
      code: 'EXP-PAK',
      label: lang === 'pt' ? 'LAB' : 'LAB',
      color: 'var(--mod-lab)',
    };
  }
  const meta = MODULES_META[slot];
  return {
    code: meta.code,
    label: meta.shortName[lang],
    color: meta.colorVar,
  };
}

export function GameBoyConsole({
  lang,
  onConfirmModule,
  onOpenLab,
  onPressStart,
}: Props) {
  const {
    selectedSlot,
    mountedCartridge,
    screenMode,
    motion,
    isBooting,
    mountSlot,
    moveVertical,
    toggleScreenMode,
    pressA,
    pressB,
    pressStart,
  } = useConsoleState(onConfirmModule, onOpenLab, onPressStart);

  const mountedInfo = getSlotMeta(mountedCartridge, lang);

  return (
    <div className="gb-stage">
      {/* Top Physical Cartridge Plugged into the Game Boy Slot */}
      <div className="gb-top-cartridge-bay" aria-hidden="true">
        <div
          className={`gb-top-cartridge motion-${motion}`}
          style={{ borderTopColor: mountedInfo.color }}
        >
          <div className="gb-top-cart-ribs">
            <span />
            <span />
            <span />
          </div>
          <span
            className="gb-top-cart-sticker"
            style={{ background: mountedInfo.color }}
          >
            {mountedInfo.code} · {mountedInfo.label}
          </span>
        </div>
      </div>

      {/* 3D Game Boy Color Shell */}
      <div className="gb-shell-3d" aria-label="Interactive 3D Game Boy Console">
        <div className="gb-slot-seam" aria-hidden="true" />

        <ConsoleScreen
          lang={lang}
          selectedSlot={selectedSlot}
          screenMode={screenMode}
          isBooting={isBooting}
          onSelectSlot={mountSlot}
          onConfirm={pressA}
        />

        <ConsoleControls
          onUp={() => moveVertical(-1)}
          onDown={() => moveVertical(1)}
          onLeftRight={toggleScreenMode}
          onPressA={pressA}
          onPressB={pressB}
          onPressSelect={toggleScreenMode}
          onPressStart={pressStart}
        />
      </div>

      {/* Quick Pocket Cartridge Switcher Strip */}
      <div className="gb-pocket-paks" role="group" aria-label="Quick cartridge swap">
        {CONSOLE_SLOTS.map((slot) => {
          const info = getSlotMeta(slot, lang);
          const isMounted = mountedCartridge === slot;
          return (
            <button
              key={slot}
              type="button"
              className={`gb-pocket-btn ${isMounted ? 'active' : ''}`}
              onClick={() => mountSlot(slot)}
            >
              <span className="led" style={{ background: info.color }} />
              <span>{info.code}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
