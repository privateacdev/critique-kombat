import { useEffect, useRef } from 'react';
import { W, H, FPS, makeMatch, step, NO_INPUT, type InputFrame, type Match, type MatchTexts } from './sim';
import { loadBank, loadImage, type Bank } from './sprites';
import { drawMatch, type Scene } from './render';
import { makeAI, aiInput } from './ai';
import { MOVESETS } from './moves';
import { drawText } from './font';
import audioManager from '../audioManager';

// engine sound ids -> audioManager keys (unknown ids are silent)
const SOUND: Record<string, string> = {
  roundStart: 'roundStart', fight: 'menuConfirm', hitLight: 'hitLight', hitHeavy: 'hitHeavy', block: 'block',
  fireball: 'projectile', ko: 'hitHeavy', finishHim: 'finishHim', fatality: 'spectacle', grab: 'block',
};

const KEYMAP: Record<string, keyof InputFrame> = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  KeyA: 'lp', KeyW: 'hp', KeyS: 'lk', KeyE: 'hk', KeyQ: 'block', ShiftLeft: 'run', ShiftRight: 'run',
};

export interface FightProps {
  p1: string; p2: string; texts: MatchTexts; bg?: string; aiLevel?: number;
  onEnd?: (winner: 0 | 1 | null) => void;
}

export default function FightView({ p1, p2, texts, bg, aiLevel = 0.5, onEnd }: FightProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    const keys = new Set<keyof InputFrame>();
    const down = (e: KeyboardEvent) => { const k = KEYMAP[e.code]; if (k) { keys.add(k); e.preventDefault(); } };
    const up = (e: KeyboardEvent) => { const k = KEYMAP[e.code]; if (k) keys.delete(k); };
    const clear = () => keys.clear();
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', clear);
    document.addEventListener('visibilitychange', clear);

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingEnabled = false;

    // integer scale to fit the window
    const fit = () => {
      const s = Math.max(1, Math.floor(Math.min(window.innerWidth / W, window.innerHeight / H)));
      canvas.style.width = `${W * s}px`;
      canvas.style.height = `${H * s}px`;
    };
    fit();
    window.addEventListener('resize', fit);

    let match: Match | null = null;
    let scene: Scene | null = null;
    const ai = makeAI(aiLevel);
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let ended = false;

    (async () => {
      const [b1, b2, bgImg] = await Promise.all([loadBank(p1), loadBank(p2), bg ? loadImage(bg) : Promise.resolve(null)]);
      const projSrcs = [...MOVESETS[p1]?.specials ?? [], ...MOVESETS[p2]?.specials ?? []].map(s => s.move.projectile?.sprite).filter(Boolean) as string[];
      const projImgs: Record<string, HTMLImageElement | null> = {};
      await Promise.all(projSrcs.map(async src => { projImgs[src] = await loadImage(src); }));
      if (!alive) return;
      match = makeMatch(p1, p2, texts, (Date.now() % 100000) + 1);
      scene = { banks: [b1 as Bank, b2 as Bank], bg: bgImg, projImgs, names: [MOVESETS[p1]?.shortName ?? p1, MOVESETS[p2]?.shortName ?? p2], hpShown: [1, 1] };
    })();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      acc += Math.min(100, now - last);
      last = now;
      if (!match || !scene) {
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
        drawText(ctx, 'LOADING', W / 2, H / 2 - 4, { color: '#f8c838', align: 'center' });
        return;
      }
      const dt = 1000 / FPS;
      while (acc >= dt) {
        const inp: InputFrame = { ...NO_INPUT };
        keys.forEach(k => { (inp as unknown as Record<string, boolean>)[k] = true; });
        step(match, inp, aiLevel < 0 ? NO_INPUT : aiInput(ai, match, 1));
        for (const s of match.sounds) { const key = SOUND[s.id]; if (key) audioManager.play(key, { volume: s.vol ?? 0.8 }); }
        match.sounds.length = 0;
        acc -= dt;
        if (match.phase === 'matchOver' && match.phaseT > 120 && !ended) { ended = true; onEnd?.(match.matchWinner); }
      }
      drawMatch(ctx, match, scene);
      if (import.meta.env.DEV) (window as unknown as { __m: Match }).__m = match;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clear);
      document.removeEventListener('visibilitychange', clear);
      window.removeEventListener('resize', fit);
    };
  }, [p1, p2, texts, bg, aiLevel, onEnd]);

  return (
    <div ref={wrapRef} style={{ width: '100vw', height: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ imageRendering: 'pixelated' }} />
    </div>
  );
}
