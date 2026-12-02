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

export function MarioCartridge3D({ lang, isSelected, onSelect, onEject }: Props) {
  const copy = UI_COPY[lang];
  const { tiltStyle, onMouseMove, onMouseLeave } = useCardTilt3D();

  if (isSelected) {
    return (
      <div className="cartridge-scene">
        <div
          className="cartridge-empty-slot"
          style={{ borderColor: '#dc4c4c' }}
        >
          <div className="empty-slot-top">
            <span className="led" style={{ background: '#dc4c4c' }} />
            <span>CY-1UP · {copy.pluggedLabel}</span>
          </div>
          <div className="empty-slot-title">JUMP.ROM // 1-UP</div>
          <p className="empty-slot-hint">
            {lang === 'pt'
              ? 'Cartucho encaixado! Ligue o Game Boy e aperte [A] ou Espaço para jogar.'
              : 'Cartridge loaded! Power on the Game Boy and press [A] or Space to play.'}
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
        className="cartridge-card cartridge-gb-3d cartridge-shell-red"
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
            <span>1-UP PAK</span>
          </div>
          <span className="cartridge-code-tag">CY-1UP</span>
        </div>

        <div className="cartridge-body-shell">
          <div className="cartridge-label-recess">
            <div className="cartridge-label mario-label">
              <div className="label-glare" aria-hidden="true" />
              <div className="cartridge-label-banner mario-label-banner">
                <span className="label-mod-chip">1-UP</span>
                <span>{lang === 'pt' ? 'MINI-JOGO LCD' : 'LCD MINI-GAME'}</span>
              </div>

              <div className="cartridge-label-body">
                <div className="cartridge-title gold-title">JUMP.ROM // 1-UP</div>
                <p className="cartridge-desc gold-desc">
                  {lang === 'pt'
                    ? 'Cartucho secreto desbloqueado no bloco de moedas! Encaixe no Game Boy, ligue em ON e pule canos direto na tela LCD.'
                    : 'Secret cartridge unlocked from the coin block! Plug into the Game Boy, flip ON, and jump pipes right inside the LCD.'}
                </p>

                <StackPills items={['CANVAS', '60FPS', 'DMG-READY', '8-BIT']} compact />

                <div className="cartridge-footer-row mario-footer-row">
                  <span>▶ {copy.insertLabel}</span>
                  <span>[A] JUMP</span>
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
              ? 'Encaixar cartucho secreto CY-1UP JUMP.ROM no Game Boy'
              : 'Plug secret cartridge CY-1UP JUMP.ROM into Game Boy'
          }
          onClick={onSelect}
        />
      </article>
    </div>
  );
}
