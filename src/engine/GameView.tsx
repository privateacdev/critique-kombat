import { useEffect, useRef } from 'react';
import { W, H, FPS } from './sim';
import { Game, type Keys } from './game';
import { initializeAudio } from '../audioManager';

const GAME_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyQ', 'KeyW', 'KeyE', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft', 'ShiftRight', 'Enter', 'Space', 'Escape', 'Backspace', 'KeyP', 'F2']);

// Standard gamepad layout -> the same key codes the keyboard uses.
// Face buttons: X = LP, Y = HP, A = LK, B = HK. Shoulders block, triggers run.
const PAD: [number, string][] = [[2, 'KeyA'], [3, 'KeyQ'], [0, 'KeyD'], [1, 'KeyE'], [4, 'KeyW'], [5, 'KeyW'], [6, 'KeyS'], [7, 'KeyS'], [9, 'Enter'], [8, 'Escape'], [12, 'ArrowUp'], [13, 'ArrowDown'], [14, 'ArrowLeft'], [15, 'ArrowRight']];
function readPad(prev: Set<string>): { held: Set<string>; pressed: Set<string> } {
  const held = new Set<string>();
  for (const gp of navigator.getGamepads?.() ?? []) {
    if (!gp) continue;
    for (const [i, code] of PAD) if (gp.buttons[i]?.pressed) held.add(code);
    const [x = 0, y = 0] = gp.axes;
    if (x < -0.5) held.add('ArrowLeft'); if (x > 0.5) held.add('ArrowRight');
    if (y < -0.5) held.add('ArrowUp'); if (y > 0.5) held.add('ArrowDown');
  }
  const pressed = new Set([...held].filter(c => !prev.has(c)));
  return { held, pressed };
}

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
    let padHeld = new Set<string>();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      acc += Math.min(100, now - last); last = now;
      const dt = 1000 / FPS;
      while (acc >= dt) {
        const pad = readPad(padHeld); padHeld = pad.held;
        if (keys.pressed.has('F2') && import.meta.env.DEV) game.debug = !game.debug;
        game.update({ held: new Set([...keys.held, ...pad.held]), pressed: new Set([...keys.pressed, ...pad.pressed]) });
        keys.pressed.clear();
        acc -= dt;
      }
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
