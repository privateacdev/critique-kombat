import { useEffect, useRef } from 'react';
import { W, H, FPS } from './sim';
import { Game, type Keys } from './game';
import { initializeAudio } from '../audioManager';

const GAME_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyA', 'KeyW', 'KeyS', 'KeyE', 'KeyQ', 'ShiftLeft', 'ShiftRight', 'Enter', 'Space', 'Escape', 'Backspace', 'KeyP']);

export default function GameView() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    initializeAudio();
    const game = new Game();
    const keys: Keys = { held: new Set(), pressed: new Set() };
    const name = (e: KeyboardEvent) => (e.key === 'Enter' ? 'Enter' : e.code);
    const down = (e: KeyboardEvent) => {
      const k = name(e);
      if (!GAME_KEYS.has(k)) return;
      e.preventDefault();
      if (!e.repeat) keys.pressed.add(k);
      keys.held.add(k);
    };
    const up = (e: KeyboardEvent) => keys.held.delete(name(e));
    const clear = () => keys.held.clear();
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', clear);
    document.addEventListener('visibilitychange', clear);

    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const fit = () => {
      // fill the window; on high-DPI screens the uneven pixel widths are invisible
      const s = Math.max(1, Math.min(window.innerWidth / W, window.innerHeight / H));
      canvas.style.width = `${Math.floor(W * s)}px`; canvas.style.height = `${Math.floor(H * s)}px`;
    };
    fit(); window.addEventListener('resize', fit);

    let raf = 0, last = performance.now(), acc = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      acc += Math.min(100, now - last); last = now;
      const dt = 1000 / FPS;
      while (acc >= dt) { game.update(keys); acc -= dt; }
      game.draw(ctx);
      if (import.meta.env.DEV) (window as unknown as { __g: Game }).__g = game;
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', down); window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clear); document.removeEventListener('visibilitychange', clear);
      window.removeEventListener('resize', fit);
    };
  }, []);
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <canvas ref={ref} width={W} height={H} style={{ imageRendering: 'pixelated' }} />
    </div>
  );
}
