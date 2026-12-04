import { useState } from 'react';
import {
  playButtonA,
  playButtonB,
  playDpadClick,
  playMetaButton,
  playSynthNote,
} from '../../services/retroAudio';

interface Props {
  isPoweredOn: boolean;
  onUp: () => void;
  onDown: () => void;
  onLeft: () => void;
  onRight: () => void;
  onPressA: () => void;
  onPressB: () => void;
  onPressSelect: () => void;
  onPressStart: () => void;
  onUnlockSynth?: () => void;
}

export function ConsoleControls({
  isPoweredOn,
  onUp,
  onDown,
  onLeft,
  onRight,
  onPressA,
  onPressB,
  onPressSelect,
  onPressStart,
  onUnlockSynth,
}: Props) {
  const [speakerTaps, setSpeakerTaps] = useState(0);
  const [notePopKey, setNotePopKey] = useState(0);

  const handleSpeakerTap = () => {
    const next = speakerTaps + 1;
    setNotePopKey((k) => k + 1);
    if (next >= 3) {
      setSpeakerTaps(0);
      onUnlockSynth?.();
    } else {
      setSpeakerTaps(next);
      playSynthNote(next === 1 ? 523.25 : 659.25, 'triangle');
    }
  };
  return (
    <div className="gb-controls-area">
      <div className="gb-main-controls">
        {/* Interactive D-Pad */}
        <div className="gb-dpad" role="group" aria-label="Console D-Pad">
          <button
            type="button"
            className="dpad-btn dpad-up"
            aria-label="Previous module"
            onClick={() => {
              playDpadClick();
              onUp();
            }}
          >
            ▲
          </button>
          <button
            type="button"
            className="dpad-btn dpad-down"
            aria-label="Next module"
            onClick={() => {
              playDpadClick();
              onDown();
            }}
          >
            ▼
          </button>
          <button
            type="button"
            className="dpad-btn dpad-left"
            aria-label="Toggle screen mode"
            onClick={() => {
              playDpadClick();
              onLeft();
            }}
          >
            ◀
          </button>
          <button
            type="button"
            className="dpad-btn dpad-right"
            aria-label="Toggle screen mode"
            onClick={() => {
              playDpadClick();
              onRight();
            }}
          >
            ▶
          </button>
          <span className="dpad-pivot" aria-hidden="true" />
        </div>

        {/* Classic Game Boy Angled B & A inside Tight Recessed Well, Labels Outside */}
        <div className="gb-ab-group" role="group" aria-label="A and B buttons">
          <div className="gb-ab-well">
            <button
              type="button"
              className="gb-round-btn"
              onClick={() => {
                if (isPoweredOn) playButtonB();
                onPressB();
              }}
              title="B — Menu"
            >
              B
            </button>
            <button
              type="button"
              className="gb-round-btn gb-round-btn-a"
              onClick={() => {
                if (isPoweredOn) playButtonA();
                onPressA();
              }}
              title="A — Open Project"
            >
              A
            </button>
          </div>
          <div className="gb-ab-labels" aria-hidden="true">
            <span className="gb-btn-label">B</span>
            <span className="gb-btn-label">A</span>
          </div>
        </div>
      </div>

      {/* Bottom Row: SELECT / START + Diagonal Speaker Grille */}
      <div className="gb-lower-strip">
        <div className="gb-select-start">
          <div className="gb-pill-wrap">
            <button
              type="button"
              className="gb-pill-btn"
              onClick={() => {
                playMetaButton();
                onPressSelect();
              }}
              aria-label="SELECT · Cycle Module Filter"
              title="SELECT · Cycle Module Filter"
            />
            <span>SELECT</span>
          </div>
          <div className="gb-pill-wrap">
            <button
              type="button"
              className="gb-pill-btn"
              onClick={() => {
                playMetaButton();
                onPressStart();
              }}
              aria-label="START · Jump to Cartridge Tray"
              title="START · Jump to Cartridge Tray"
            />
            <span>START</span>
          </div>
        </div>

        <button
          type="button"
          className="gb-speaker-slots gb-speaker-secret-btn"
          onClick={handleSpeakerTap}
          aria-label="Game Boy Speaker"
        >
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          {notePopKey > 0 && (
            <em key={notePopKey} className="gb-note-pop" aria-hidden="true">
              ♪
            </em>
          )}
        </button>
      </div>
    </div>
  );
}
