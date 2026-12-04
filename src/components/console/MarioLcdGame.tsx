import { useCallback, useEffect, useRef, useState } from 'react';
import { Lang } from '../../data/portfolio';
import { LcdPalette } from '../../hooks/useConsoleState';
import { defaultStorage } from '../../services/storage';
import { playCoinBeep, playGameOverBeep, playJumpBeep } from '../../services/retroAudio';

interface Props {
  lang: Lang;
  lcdPalette: LcdPalette;
  jumpSignal: number;
}

const HI_SCORE_KEY = 'cy-1up-hiscore';
const CANVAS_W = 264;
const CANVAS_H = 148;
const GROUND_Y = 122;
const PLAYER_X = 34;
const PLAYER_W = 14;
const PLAYER_H = 16;

interface Pipe {
  x: number;
  w: number;
  h: number;
  passed: boolean;
}

interface Coin {
  x: number;
  y: number;
  collected: boolean;
}

export function MarioLcdGame({ lang, lcdPalette, jumpSignal }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [score, setScore] = useState(0);
  const [hiScore, setHiScore] = useState<number>(() => {
    const saved = Number(defaultStorage.getItem(HI_SCORE_KEY) ?? '0');
    return Number.isFinite(saved) ? saved : 0;
  });

  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const paletteRef = useRef(lcdPalette);
  paletteRef.current = lcdPalette;
  const hiScoreRef = useRef(hiScore);
  hiScoreRef.current = hiScore;

  const stateRef = useRef({
    py: GROUND_Y - PLAYER_H,
    vy: 0,
    onGround: true,
    speed: 2.35,
    frame: 0,
    score: 0,
    pipes: [] as Pipe[],
    coins: [] as Coin[],
    nextPipeIn: 55,
  });

  const resetAndStart = useCallback(() => {
    stateRef.current = {
      py: GROUND_Y - PLAYER_H,
      vy: -6.4,
      onGround: false,
      speed: 2.35,
      frame: 0,
      score: 0,
      pipes: [],
      coins: [],
      nextPipeIn: 60,
    };
    setScore(0);
    setPhase('playing');
    playJumpBeep();
  }, []);

  const triggerAction = useCallback(() => {
    const current = phaseRef.current;
    if (current === 'ready' || current === 'over') {
      resetAndStart();
      return;
    }
    const s = stateRef.current;
    if (s.onGround) {
      s.vy = -6.5;
      s.onGround = false;
      playJumpBeep();
    }
  }, [resetAndStart]);

  // Respond to physical Game Boy [A] button presses
  const lastSignalRef = useRef(jumpSignal);
  useEffect(() => {
    if (jumpSignal !== lastSignalRef.current) {
      lastSignalRef.current = jumpSignal;
      triggerAction();
    }
  }, [jumpSignal, triggerAction]);

  // Respond to Space / ArrowUp keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        document.querySelector('.modal-backdrop')
      ) {
        return;
      }
      if (e.key === ' ' || e.key === 'ArrowUp') {
        e.preventDefault();
        triggerAction();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerAction]);

  // Delta-time normalized Pixel Canvas Loop (runs rAF only while playing; draws once when idle)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (ctx: CanvasRenderingContext2D) => {
      const s = stateRef.current;
      const isDmg = paletteRef.current === 'dmg';

      const colors = isDmg
        ? {
            sky: '#8bac0f',
            cloud: '#7a9c0c',
            ground: '#306230',
            brickLine: '#0f380f',
            pipe: '#306230',
            pipeRim: '#0f380f',
            coin: '#0f380f',
            cap: '#0f380f',
            body: '#306230',
            face: '#8bac0f',
            text: '#0f380f',
          }
        : {
            sky: '#13192b',
            cloud: 'rgba(147, 164, 200, 0.14)',
            ground: '#9e4727',
            brickLine: '#4a1f10',
            pipe: '#2e8b5d',
            pipeRim: '#69b87a',
            coin: '#f3c94b',
            cap: '#dc4c4c',
            body: '#3e64b8',
            face: '#f2c89b',
            text: '#f4f3ee',
          };

      // Draw sky
      ctx.fillStyle = colors.sky;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Subtle drifting pixel clouds
      ctx.fillStyle = colors.cloud;
      const cloudOffset = (s.frame * 0.4) % (CANVAS_W + 40);
      ctx.fillRect(CANVAS_W - cloudOffset, 22, 26, 6);
      ctx.fillRect(CANVAS_W - cloudOffset + 6, 18, 14, 4);
      const cloud2 = (s.frame * 0.25 + 130) % (CANVAS_W + 40);
      ctx.fillRect(CANVAS_W - cloud2, 38, 20, 5);

      // Draw brick ground
      ctx.fillStyle = colors.ground;
      ctx.fillRect(0, GROUND_Y, CANVAS_W, CANVAS_H - GROUND_Y);
      ctx.fillStyle = colors.brickLine;
      ctx.fillRect(0, GROUND_Y, CANVAS_W, 2);
      ctx.fillRect(0, GROUND_Y + 12, CANVAS_W, 1);
      const scroll = Math.floor((s.frame * s.speed) % 16);
      for (let x = -scroll; x < CANVAS_W; x += 16) {
        ctx.fillRect(x, GROUND_Y + 2, 1, 10);
        ctx.fillRect(x + 8, GROUND_Y + 13, 1, 12);
      }

      // Draw pipes
      for (const p of s.pipes) {
        const px = Math.floor(p.x);
        const py = GROUND_Y - p.h;
        ctx.fillStyle = colors.pipe;
        ctx.fillRect(px + 2, py + 5, p.w - 4, p.h - 5);
        ctx.fillStyle = colors.pipeRim;
        ctx.fillRect(px, py, p.w, 5);
      }

      // Draw coins
      ctx.fillStyle = colors.coin;
      for (const c of s.coins) {
        if (c.collected) continue;
        const cx = Math.floor(c.x);
        const cy = Math.floor(c.y);
        const pulse = Math.floor(s.frame / 10) % 2 === 0 ? 6 : 4;
        ctx.fillRect(cx - pulse / 2, cy - 4, pulse, 8);
      }

      // Draw pixel hero (classic red-cap runner)
      const py = Math.floor(s.py);
      const runLeg = s.onGround && phaseRef.current === 'playing' && Math.floor(s.frame / 6) % 2 === 0;
      ctx.fillStyle = colors.cap;
      ctx.fillRect(PLAYER_X + 2, py, 10, 4);
      ctx.fillRect(PLAYER_X + 1, py + 2, 13, 2);
      ctx.fillStyle = colors.face;
      ctx.fillRect(PLAYER_X + 3, py + 4, 8, 5);
      ctx.fillStyle = colors.body;
      ctx.fillRect(PLAYER_X + 2, py + 9, 10, 4);
      ctx.fillStyle = colors.cap;
      ctx.fillRect(PLAYER_X + (runLeg ? 1 : 3), py + 13, 4, 3);
      ctx.fillRect(PLAYER_X + (runLeg ? 9 : 7), py + 13, 4, 3);
    };

    const canvas = canvasRef.current;
    const initialCtx = canvas?.getContext('2d');
    if (initialCtx) {
      drawFrame(initialCtx);
    }

    if (phase !== 'playing') return;

    const tick = (now: number) => {
      const ctx = canvasRef.current?.getContext('2d');
      if (!ctx) return;

      // Normalize to 60fps step so 120Hz/144Hz displays play at identical speed
      const dt = Math.min(2.5, Math.max(0.25, (now - lastTime) / (1000 / 60)));
      lastTime = now;

      const s = stateRef.current;
      if (phaseRef.current === 'playing') {
        s.frame += dt;
        s.speed = Math.min(4.1, 2.35 + s.score * 0.012);

        // Physics
        s.vy += 0.36 * dt;
        s.py += s.vy * dt;
        if (s.py >= GROUND_Y - PLAYER_H) {
          s.py = GROUND_Y - PLAYER_H;
          s.vy = 0;
          s.onGround = true;
        }

        // Spawn pipes + coins
        s.nextPipeIn -= dt;
        if (s.nextPipeIn <= 0) {
          const h = 18 + Math.floor(Math.random() * 18);
          s.pipes.push({ x: CANVAS_W + 10, w: 18, h, passed: false });
          if (Math.random() > 0.35) {
            s.coins.push({
              x: CANVAS_W + 19,
              y: GROUND_Y - h - 22,
              collected: false,
            });
          }
          s.nextPipeIn = Math.max(46, Math.floor(72 - s.speed * 5 + Math.random() * 28));
        }

        // Move pipes & check collision
        let crashed = false;
        for (const p of s.pipes) {
          p.x -= s.speed * dt;
          if (!p.passed && p.x + p.w < PLAYER_X) {
            p.passed = true;
            s.score += 1;
            setScore(s.score);
          }

          const hitX = PLAYER_X + 2 < p.x + p.w - 2 && PLAYER_X + PLAYER_W - 2 > p.x + 2;
          const hitY = s.py + PLAYER_H - 2 > GROUND_Y - p.h;
          if (hitX && hitY) {
            crashed = true;
            phaseRef.current = 'over';
            setPhase('over');
            playGameOverBeep();
            if (s.score > hiScoreRef.current) {
              hiScoreRef.current = s.score;
              setHiScore(s.score);
              defaultStorage.setItem(HI_SCORE_KEY, String(s.score));
            }
            break;
          }
        }
        s.pipes = s.pipes.filter((p) => p.x + p.w > -10);

        // Move coins & check pickup (skip if crashed on this frame)
        if (!crashed) {
          for (const c of s.coins) {
            c.x -= s.speed * dt;
            if (!c.collected) {
              const dx = Math.abs(PLAYER_X + PLAYER_W / 2 - c.x);
              const dy = Math.abs(s.py + PLAYER_H / 2 - c.y);
              if (dx < 11 && dy < 12) {
                c.collected = true;
                s.score += 5;
                setScore(s.score);
                playCoinBeep();
              }
            }
          }
          s.coins = s.coins.filter((c) => !c.collected && c.x > -10);
        }
      }

      drawFrame(ctx);

      if (phaseRef.current === 'playing') {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [phase, lcdPalette]);

  return (
    <div
      className="mario-lcd-wrap"
      onClick={triggerAction}
      role="button"
      tabIndex={0}
      aria-label={lang === 'pt' ? 'Jogar 1-UP Runner' : 'Play 1-UP Runner'}
      onKeyDown={(e) => {
        if (e.key === 'Enter') triggerAction();
      }}
    >
      <div className="mario-hud">
        <span>1-UP RUN</span>
        <span>
          SC {String(score).padStart(3, '0')} · HI {String(hiScore).padStart(3, '0')}
        </span>
      </div>

      <div className="mario-stage">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="mario-lcd-canvas"
        />

        {phase === 'ready' && (
          <div className="mario-overlay">
            <span className="mario-overlay-title">JUMP.ROM // 1-UP</span>
            <span className="mario-overlay-sub">
              {lang === 'pt' ? 'APERTE [A] OU ESPAÇO' : 'PRESS [A] OR SPACE'}
            </span>
          </div>
        )}

        {phase === 'over' && (
          <div className="mario-overlay">
            <span className="mario-overlay-title">GAME OVER</span>
            <span className="mario-overlay-sub">
              {lang === 'pt' ? '[A] TENTAR DE NOVO' : '[A] RETRY'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
