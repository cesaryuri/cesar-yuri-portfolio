import { CSSProperties } from 'react';
import { Lang, UI_COPY } from '../data/portfolio';
import { useCardTilt3D } from '../hooks/useCardTilt3D';
import { StackPills } from './ui/StackPills';

interface Props {
  lang: Lang;
  isSelected: boolean;
  onSelect: () => void;
  onEject: () => void;
}

export function SynthCartridge3D({ lang, isSelected, onSelect, onEject }: Props) {
  const copy = UI_COPY[lang];
  const { tiltStyle, onMouseMove, onMouseLeave } = useCardTilt3D();

  if (isSelected) {
    return (
      <div className="cartridge-scene">
        <div
          className="cartridge-empty-slot"
          style={{ borderColor: '#6e7c92' }}
        >
          <div className="empty-slot-top">
            <span className="led" style={{ background: '#6e7c92' }} />
            <span>CY-88 · {copy.pluggedLabel}</span>
          </div>
          <div className="empty-slot-title">SYNTH.ROM // 8-BIT</div>
          <p className="empty-slot-hint">
            {lang === 'pt'
              ? 'Cartucho encaixado! Ligue o Game Boy e toque com o mouse ou teclas A–K.'
              : 'Cartridge loaded! Power on the Game Boy and play with mouse or keys A–K.'}
          </p>
          <div className="empty-slot-actions">
            <button
              type="button"
              className="hw-btn hw-btn-secondary hw-btn-sm"
              onClick={onEject}
            >
              <span>▲</span>
              <span>{lang === 'pt' ? 'Devolver' : 'Eject'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const cardStyle: CSSProperties = {
    ...tiltStyle,
  };

  return (
    <div className="cartridge-scene">
      <article
        className="cartridge-card cartridge-gb-3d cartridge-shell-translucent"
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={cardStyle}
      >
        <div className="cartridge-top">
          <div className="grip-ribs" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="gb-oval-badge" aria-hidden="true">
            <span>SYNTH PAK</span>
          </div>
          <span className="cartridge-code-tag">CY-88</span>
        </div>

        <div className="cartridge-body-shell">
          <div className="cartridge-label-recess">
            <div className="cartridge-label synth-label">
              <div className="label-glare" aria-hidden="true" />
              <div className="cartridge-label-banner synth-label-banner">
                <span className="label-mod-chip">♪ 8B</span>
                <span>{lang === 'pt' ? 'EDIÇÃO TRANSLÚCIDA' : 'CLEAR EDITION'}</span>
              </div>

              <div className="cartridge-label-body">
                <div className="cartridge-title gold-title">SYNTH.ROM // CY-88</div>
                <p className="cartridge-desc gold-desc">
                  {lang === 'pt'
                    ? 'Sintetizador chiptune 8-bit em Web Audio API desbloqueado pelo alto-falante! Toque notas SQR, TRI e SAW direto no LCD.'
                    : '8-bit Web Audio chiptune synth unlocked via the speaker grille! Play SQR, TRI, and SAW waves right inside the LCD.'}
                </p>

                <StackPills items={['WEB AUDIO', 'SQR/TRI/SAW', 'KEYS A-K']} compact />

                <div className="cartridge-footer-row synth-footer-row">
                  <span>▶ {copy.insertLabel}</span>
                  <span>♪ PLAY LCD</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="gb-bottom-guide" aria-hidden="true">
          <span className="gb-insert-triangle" />
        </div>
        <div className="edge-connector" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, idx) => (
            <span className="edge-pin" key={idx} />
          ))}
        </div>
        <button
          type="button"
          className="cartridge-select-overlay"
          aria-label={
            lang === 'pt'
              ? 'Encaixar cartucho translúcido CY-88 SYNTH.ROM no Game Boy'
              : 'Plug clear cartridge CY-88 SYNTH.ROM into Game Boy'
          }
          onClick={onSelect}
        />
      </article>
    </div>
  );
}
