// Can a player beat the ladder by repeating one move? Covers single buttons
// (each normal, walked in to its reach), jump-in loops, each special, corner
// low kicks and block-then-jab, as each of the nine characters, against the
// CPU at the levels the game really uses: STUDENT and MILITANT, first fight
// and boss. Turtling (crouch-block and uppercut), time-outs, spacing, mixes
// and button strings are in tests/patterns.ts.
//   npx tsx tests/spam_ladder.ts [chars,comma,separated] [seeds]
import { makeMatch, step, NO_INPUT, type Match, type InputFrame, type Fighter } from '../src/engine/sim';
import { makeAI, aiInput } from '../src/engine/ai';
import { MOVESETS, type MoveDef } from '../src/engine/moves';
import { DIFFICULTY, stageLevel } from '../src/engine/difficulty';
import { ladderFor, SELECT_IDS } from '../src/engine/content';

const texts = { roundCalls: ['1', '2', '3'], fight: 'F', ko: 'K', timeUp: 'T', draw: 'D', finish: 'F', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };
type Rel = Partial<Record<'fwd' | 'back' | 'up' | 'down' | 'lp' | 'hp' | 'lk' | 'hk' | 'block', boolean>>;
const rel = (r: Rel, f: Fighter): InputFrame => { const R = f.facing === 1; return { ...NO_INPUT, up: !!r.up, down: !!r.down, right: R ? !!r.fwd : !!r.back, left: R ? !!r.back : !!r.fwd, lp: !!r.lp, hp: !!r.hp, lk: !!r.lk, hk: !!r.hk, block: !!r.block }; };
const rep = (r: Rel, n: number): Rel[] => Array.from({ length: n }, () => ({ ...r }));
function motion(seq: number[]): Rel[] { const out: Rel[] = []; for (const d of seq) { const r: Rel = {}; if ([1, 2, 3].includes(d)) r.down = true; if ([7, 8, 9].includes(d)) r.up = true; if ([3, 6, 9].includes(d)) r.fwd = true; if ([1, 4, 7].includes(d)) r.back = true; out.push(r, { ...r }); } return out; }
const reach = (mv: MoveDef) => (mv.hitbox ? mv.hitbox.x + mv.hitbox.w + 22 - 6 : 50);
interface Strat { name: string; range: number; macro: Rel[]; corner?: boolean }
export function strats(c: string): Strat[] {
  const n = MOVESETS[c].normals;
  const L: Strat[] = [
    { name: 'lp', range: reach(n.lp), macro: [{ lp: true }, {}] },
    { name: 'hp', range: reach(n.hp), macro: [{ hp: true }, {}] },
    { name: 'lk', range: reach(n.lk), macro: [{ lk: true }, {}] },
    { name: 'hk', range: reach(n.hk), macro: [{ hk: true }, {}] },
    { name: 'rh', range: reach(n.roundhouse), macro: [{ back: true, hk: true }, {}] },
    { name: 'cp', range: reach(n.cp), macro: [{ down: true, lp: true }, { down: true }] },
    { name: 'ck', range: reach(n.ck), macro: [{ down: true, lk: true }, { down: true }] },
    { name: 'upper', range: reach(n.uppercut), macro: [{ down: true, hp: true }, { down: true }] },
    { name: 'sweep', range: reach(n.sweep), macro: [{ down: true, hk: true }, { down: true }] },
    { name: 'throw', range: 50, macro: [{ fwd: true, lp: true }, {}] },
    { name: 'jumpinHK', range: 115, macro: [{ up: true, fwd: true }, { up: true, fwd: true }, ...rep({}, 16), { hk: true }, ...rep({}, 30)] },
    { name: 'jumpinHP', range: 115, macro: [{ up: true, fwd: true }, { up: true, fwd: true }, ...rep({}, 18), { hp: true }, ...rep({}, 30)] },
    { name: 'njHK', range: 60, macro: [{ up: true }, { up: true }, {}, { hk: true }, ...rep({}, 40)] },
    { name: 'jumpin>sweep', range: 115, macro: [{ up: true, fwd: true }, { up: true, fwd: true }, ...rep({}, 18), { hk: true }, ...rep({}, 22), { down: true, hk: true }, ...rep({ down: true }, 10)] },
    { name: 'cornerCK', range: reach(n.ck), corner: true, macro: [{ down: true, lk: true }, { down: true }] },
    { name: 'blockjab', range: reach(n.lp), macro: [...rep({ block: true }, 12), { lp: true }, {}] },
  ];
  for (const sp of MOVESETS[c].specials) L.push({ name: sp.move.id + (sp.move.projectile ? '(proj)' : ''), range: sp.move.projectile ? 220 : reach(sp.move) + (sp.move.selfVxActive ?? 0) * sp.move.active * 0.6, macro: [...motion(sp.motion), { [sp.button]: true } as Rel, ...rep({}, 2)] });
  return L;
}
export function bot(s: Strat) {
  let q: Rel[] = [];
  return (m: Match): InputFrame => {
    const me = m.f[0], foe = m.f[1];
    if (m.phase !== 'fight') { q = []; return NO_INPUT; }
    if (q.length) return rel(q.shift()!, me);
    const d = Math.abs(me.x - foe.x);
    if (s.corner) { const atWall = foe.x < 60 || foe.x > 580; if (!atWall && d < 200) return rel({ fwd: true }, me); }
    if (d > s.range) return rel({ fwd: true }, me);
    if (s.range > 100 && d < s.range - 40) return rel({ back: true }, me);
    q = [...s.macro]; return rel(q.shift()!, me);
  };
}
if (process.argv[1]?.endsWith('spam_ladder.ts')) runLab();
function runLab() {
const CH = process.argv[2] ? process.argv[2].split(',') : [...SELECT_IDS];
const SEEDS = Number(process.argv[3] ?? 8);
const DIFFS = DIFFICULTY.slice(0, 2); // STUDENT, MILITANT
const worst: [number, string][] = [];
for (const c of CH) {
  const lad = ladderFor(c);
  const row: string[] = [];
  for (const s of strats(c)) {
    const cells: string[] = [];
    for (const d of DIFFS) for (const st of [0, lad.length - 1]) {
      const L = stageLevel(d.levels, st, lad.length), opp = lad[st];
      let w = 0;
      for (let k = 1; k <= SEEDS; k++) { const m = makeMatch(c, opp, texts, k * 977 + st); const P = bot(s), A = makeAI(L); let fr = 0; while (m.phase !== 'matchOver' && fr++ < 40000) step(m, P(m), aiInput(A, m, 1)); if (m.matchWinner === 0) w++; }
      const pct = Math.round(100 * w / SEEDS);
      cells.push(`${d.name[0]}${st === 0 ? 1 : 'B'}:${pct}`);
      worst.push([pct, `${c} ${s.name} ${d.name} ${st === 0 ? 'first' : 'boss'}`]);
    }
    row.push(`${s.name}[${cells.join(' ')}]`);
  }
  console.log(`${c}: ${row.join(' ')}`);
}
worst.sort((a, b) => b[0] - a[0]);
console.log('\nworst cells:'); worst.slice(0, 15).forEach(([p, k]) => console.log(`  ${p}% ${k}`));
}
