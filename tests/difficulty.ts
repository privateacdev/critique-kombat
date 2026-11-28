// Difficulty lab: stand-ins for human players fight the CPU at each level.
//   npx tsx tests/difficulty.ts [levels...]
// "novice": slow reactions, blocks standing only, mashes buttons in range,
//   jump-kicks, rarely lands a special. Someone on their first few games.
// "casual": quicker, blocks at the right height half the time, punishes
//   now and then with an uppercut, throws, and uses specials.
// "novice_lp" ... "novice_hk": the novice, but 60% of the close-range button
//   mashes go to one favourite button (a beginner who uses one or two buttons
//   for most attacks; the uniform novice presses all four evenly and misses
//   how the CPU treats that player). tests/first_fight.ts reports them.
import { makeMatch, step, NO_INPUT, type Match, type InputFrame, type Fighter } from '../src/engine/sim';
import { makeAI, aiInput } from '../src/engine/ai';
import { MOVESETS } from '../src/engine/moves';
import { SELECT_IDS } from '../src/engine/content';

const texts = { roundCalls: ['R1', 'R2', 'R3'], fight: 'F', ko: 'KO', timeUp: 'T', draw: 'D', finish: 'FIN', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };
const CHARS: string[] = [...SELECT_IDS];
type Rel = Partial<Record<'fwd' | 'back' | 'up' | 'down' | 'lp' | 'hp' | 'lk' | 'hk' | 'block', boolean>>;
const rel = (r: Rel, f: Fighter): InputFrame => { const R = f.facing === 1; return { ...NO_INPUT, up: !!r.up, down: !!r.down, right: R ? !!r.fwd : !!r.back, left: R ? !!r.back : !!r.fwd, lp: !!r.lp, hp: !!r.hp, lk: !!r.lk, hk: !!r.hk, block: !!r.block }; };
const rep = (r: Rel, n: number): Rel[] => Array.from({ length: n }, () => ({ ...r }));
function motion(seq: number[]): Rel[] {
  const out: Rel[] = []; let prev = 0;
  for (const d of seq) { if (d === prev) out.push({}); const r: Rel = {}; if ([1, 2, 3].includes(d)) r.down = true; if ([7, 8, 9].includes(d)) r.up = true; if ([3, 6, 9].includes(d)) r.fwd = true; if ([1, 4, 7].includes(d)) r.back = true; out.push(r, r, r); prev = d; }
  return out;
}

type Button = 'lp' | 'hp' | 'lk' | 'hk';
// fav: a favourite button; favP: the share of mashes that go to it (the rest are spread evenly over all four)
interface Player { react: number; block: number; rightHeight: number; punish: number; specials: number; idle: number; fav?: Button; favP?: number }
export const BUTTONS: readonly Button[] = ['lp', 'hp', 'lk', 'hk'];
const NOVICE: Player = { react: 24, block: 0.3, rightHeight: 0.1, punish: 0.05, specials: 0.08, idle: 30 };
export const PROFILES: Record<string, Player> = {
  novice: NOVICE,
  casual: { react: 18, block: 0.55, rightHeight: 0.5, punish: 0.35, specials: 0.25, idle: 18 },
  ...Object.fromEntries(BUTTONS.map(b => [`novice_${b}`, { ...NOVICE, fav: b, favP: 0.6 }])),
};
// the plain stand-ins (the labs below and tests/first_fight.ts's uniform run) and the favourite-button novices
export const BASE_PROFILES = ['novice', 'casual'];
export const FAV_PROFILES = BUTTONS.map(b => `novice_${b}`);

export function humanBot(p: Player, seed: number) {
  let s = seed * 2654435761 >>> 0;
  const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  let q: Rel[] = []; let wait = 20; let guard: { rel: Rel; until: number } | null = null; let seenInst = '';
  return (m: Match, side: 0 | 1): InputFrame => {
    const me = m.f[side], foe = m.f[1 - side];
    if (m.phase !== 'fight') { q = []; guard = null; return NO_INPUT; }
    const dist = Math.abs(me.x - foe.x);
    const fm = foe.move;
    const inst = fm ? `${m.frame - foe.t}` : '';
    if (guard && m.frame < guard.until) return rel(guard.rel, me);
    guard = null;
    // see a swing after the reaction time, and sometimes block it
    if (fm && foe.state === 'attack' && foe.t >= p.react && foe.t < fm.startup + fm.active && dist < 120 && inst !== seenInst) {
      seenInst = inst;
      if (r() < p.block) {
        const right = r() < p.rightHeight;
        const g: Rel = right && fm.guard === 'low' ? { block: true, down: true } : { block: true };
        guard = { rel: g, until: m.frame + 20 }; q = [];
        return rel(g, me);
      }
    }
    const canAct = ['idle', 'walkF', 'walkB', 'run', 'crouch', 'block', 'land'].includes(me.state);
    if (!canAct) { if (me.state !== 'attack' && me.state !== 'air' && me.state !== 'jumpSquat') q = []; return rel(q.shift() ?? {}, me); }
    // punish a whiffed move in recovery
    if (fm && foe.state === 'attack' && foe.t >= fm.startup + fm.active + p.react - 10 && dist < 70 && inst !== 'p' + seenInst && r() < p.punish / 6) {
      q = [{ down: true, hp: true }, ...rep({ down: true }, 8)];
    }
    if (q.length) return rel(q.shift()!, me);
    if (wait > 0) { wait--; return rel(dist > 80 ? { fwd: true } : {}, me); }
    wait = Math.round(p.idle * (0.4 + r()));
    const set = MOVESETS[me.charId];
    const x = r();
    if (x < p.specials) { const sp = set.specials[Math.floor(r() * set.specials.length)]; q = [...motion(sp.motion), { [sp.button]: true } as Rel, ...rep({}, 10)]; }
    else if (dist > 110) q = x < 0.75 ? rep({ fwd: true }, 20) : [...rep({ up: true, fwd: true }, 3), ...rep({}, 14), { hk: true }, ...rep({}, 24)];
    else {
      // (a draw is spent on the favourite only when there is one, so the uniform profiles keep their random streams)
      const b = p.fav && r() < (p.favP ?? 0.6) ? p.fav : BUTTONS[Math.floor(r() * 4)];
      if (x < 0.55) q = [{ [b]: true } as Rel, ...rep({}, 6), { [b]: true } as Rel, ...rep({}, 6)];
      else if (x < 0.68) q = [{ down: true, hk: true }, ...rep({ down: true }, 10)];
      else if (x < 0.78) q = [{ down: true, hp: true }, ...rep({ down: true }, 10)];
      else if (x < 0.88) q = [...rep({ up: true, fwd: true }, 3), ...rep({}, 12), { hk: true }, ...rep({}, 24)];
      else q = rep({ back: true }, 15);
    }
    return rel(q.shift()!, me);
  };
}

if (process.argv[1]?.endsWith('difficulty.ts')) runLab();
function runLab() {
const levels = process.argv.slice(2).map(Number);
const LV = levels.length ? levels : [-0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.3, 0.45, 0.6, 0.8];
const REPS = 6;
for (const prof of BASE_PROFILES) {
  const line: string[] = [];
  for (const L of LV) {
    let wins = 0, n = 0, rounds = 0, hpLeft = 0;
    let seed = 1;
    for (let k = 0; k < REPS; k++) for (const a of CHARS) for (const b of CHARS) {
      const m = makeMatch(a, b, texts, seed++);
      const H = humanBot(PROFILES[prof], seed), A = makeAI(L);
      let fr = 0;
      while (m.phase !== 'matchOver' && fr++ < 30000) step(m, H(m, 0), aiInput(A, m, 1));
      n++; if (m.matchWinner === 0) wins++;
      rounds += m.round; hpLeft += m.f[0].hp;
    }
    line.push(`${L}: ${(100 * wins / n).toFixed(0)}%`);
  }
  console.log(`${prof.padEnd(7)} wins vs CPU level  ${line.join('  ')}`);
}
}
