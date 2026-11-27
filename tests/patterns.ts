// Pattern bots (from outside review 2) against the CPU at STUDENT and MILITANT on the real ladder: stages 1, 4 and the boss. Usage: patterns.ts [chars] [bots] [seeds]
import { makeMatch, step, NO_INPUT, type Match, type InputFrame, type Fighter } from '../src/engine/sim.ts';
import { makeAI, aiInput } from '../src/engine/ai.ts';
import { MOVESETS } from '../src/engine/moves.ts';
import { DIFFICULTY, stageLevel } from '../src/engine/difficulty.ts';
import { ladderFor } from '../src/engine/content.ts';
const texts = { roundCalls: ['1','2','3'], fight: 'F', ko: 'K', timeUp: 'T', draw: 'D', finish: 'F', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };
type Rel = Partial<Record<'fwd'|'back'|'up'|'down'|'lp'|'hp'|'lk'|'hk'|'block'|'run', boolean>>;
const rel = (r: Rel, f: Fighter): InputFrame => { const R = f.facing === 1; return { ...NO_INPUT, up: !!r.up, down: !!r.down, right: R ? !!r.fwd : !!r.back, left: R ? !!r.back : !!r.fwd, lp: !!r.lp, hp: !!r.hp, lk: !!r.lk, hk: !!r.hk, block: !!r.block, run: !!r.run }; };
const rep = (r: Rel, n: number): Rel[] => Array.from({ length: n }, () => ({ ...r }));
function mot(seq: number[]): Rel[] { const out: Rel[] = []; let prev = 0; for (const d of seq) { if (d === prev) out.push({}); const r: Rel = {}; if ([1,2,3].includes(d)) r.down = true; if ([7,8,9].includes(d)) r.up = true; if ([3,6,9].includes(d)) r.fwd = true; if ([1,4,7].includes(d)) r.back = true; out.push(r, { ...r }); prev = d; } return out; }
type Bot = (m: Match) => InputFrame;
type Maker = (c: string) => Bot;
const projOf = (c: string) => MOVESETS[c].specials.find(s => s.move.projectile)!;
export const BOTS: Record<string, Maker> = {
  // crouch-block until the CPU is in range and not blocking, then uppercut; repeat
  turtleUpper: () => { let q: Rel[] = []; return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    if (d < 62 && (foe.state === 'idle' || foe.state === 'walkF' || foe.state === 'attack' && foe.move && foe.t >= foe.move.startup + foe.move.active || foe.state === 'air' || foe.state === 'land')) { q = [{ down: true, hp: true }, ...rep({ down: true }, 4)]; return rel(q.shift()!, me); }
    return rel({ down: true, block: true }, me); }; },
  // run in and throw, repeat
  runThrow: () => { let q: Rel[] = []; return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    if (d > 50) return rel({ fwd: true, run: true }, me); q = [{ fwd: true, lp: true }, {}, {}]; return rel(q.shift()!, me); }; },
  // retreat to the back wall and throw projectiles forever, block when one comes at you
  wallZoner: c => { let q: Rel[] = []; const sp = projOf(c); return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    const incoming = m.proj.some(p => p.owner === 1 && Math.abs(p.x - me.x) < 90);
    if (incoming || (d < 70 && foe.state === 'attack')) return rel({ block: true }, me);
    const atWall = me.x < 60 || me.x > 580; if (!atWall && d < 160) return rel({ back: true }, me);
    if (!m.proj.some(p => p.owner === 0)) { q = [...mot(sp.motion), { [sp.button]: true } as Rel, {}, {}]; return rel(q.shift()!, me); } return rel({ block: true }, me); }; },
  // tip-range crouching kick: step in to max reach, kick, step back
  tipCK: c => { let q: Rel[] = []; const hb = MOVESETS[c].normals.ck.hitbox!; const R = hb.x + hb.w + 22 - 3; return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    if (d > R) return rel({ fwd: true }, me); q = [{ down: true, lk: true }, ...rep({ down: true }, 20), ...rep({ back: true }, 8)]; return rel(q.shift()!, me); }; },
  // tip-range roundhouse (back+HK) with walk back
  tipRH: c => { let q: Rel[] = []; const hb = MOVESETS[c].normals.roundhouse.hitbox!; const R = hb.x + hb.w + 22 - 3; return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    if (d > R) return rel({ fwd: true }, me); q = [{ back: true, hk: true }, ...rep({}, 34), ...rep({ back: true }, 10)]; return rel(q.shift()!, me); }; },
  // cross-up: jump over at close range, kick late so it lands behind
  crossup: () => { let q: Rel[] = []; return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    if (d > 70) return rel({ fwd: true }, me); q = [{ up: true, fwd: true }, { up: true, fwd: true }, ...rep({}, 22), { lk: true }, ...rep({}, 24)]; return rel(q.shift()!, me); }; },
  // retreating jump-back kick loop
  jumpBackHK: () => { let q: Rel[] = []; return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    if (d > 80) return rel({ fwd: true }, me); q = [{ up: true, back: true }, { up: true, back: true }, ...rep({}, 6), { hk: true }, ...rep({}, 34)]; return rel(q.shift()!, me); }; },
  // the character's first button string, repeated from close
  stringSpam: c => { let q: Rel[] = []; const ch = MOVESETS[c].chains![0]; const B: Record<string, Rel> = { lp: { lp: true }, hp: { hp: true }, lk: { lk: true }, hk: { hk: true }, uppercut: { down: true, hp: true } };
    return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    if (d > 58) return rel({ fwd: true }, me); q = ch.flatMap(id => [B[id], ...rep({}, 9)]); return rel(q.shift()!, me); }; },
  // push into the corner with walking jabs, then alternate throw and sweep there
  cornerMix: () => { let q: Rel[] = []; let n = 0; return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    if (d > 52) return rel({ fwd: true }, me); n++; q = n % 2 ? [{ fwd: true, lp: true }, ...rep({}, 6)] : [{ down: true, hk: true }, ...rep({ down: true }, 12)]; return rel(q.shift()!, me); }; },
  // hit once, then block standing forever (time-out win)
  timeout: () => { let q: Rel[] = []; return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    if (me.hp > foe.hp) return rel(foe.crouching ? { block: true, down: true } : { block: true }, me);
    if (d > 60) return rel({ fwd: true }, me); q = [{ lk: true }, ...rep({}, 10)]; return rel(q.shift()!, me); }; },
  // run in and sweep
  runSweep: () => { let q: Rel[] = []; return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    if (d > 70) return rel({ fwd: true, run: true }, me); q = [{ down: true, hk: true }, ...rep({ down: true }, 30)]; return rel(q.shift()!, me); }; },
  // the rushing special (first non-projectile special) from a full jump's distance
  farRush: c => { let q: Rel[] = []; const sp = MOVESETS[c].specials.find(s => !s.move.projectile && s.move.selfVxActive) ?? MOVESETS[c].specials[1]; return m => { const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; } if (q.length) return rel(q.shift()!, me); const d = Math.abs(me.x - foe.x);
    if (d > 110) return rel({ fwd: true }, me); if (d < 85) return rel({ back: true }, me); q = [...mot(sp.motion), { [sp.button]: true } as Rel, ...rep({}, 30)]; return rel(q.shift()!, me); }; },
};
if (process.argv[1]?.endsWith('patterns.ts')) runLab();
function runLab() {
const chars = (process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : 'khayati,bureaucrat,professor,maoist,debord,crs,breton,isou,recuperator').split(',');
const only = process.argv[3] && process.argv[3] !== '-' ? process.argv[3].split(',') : Object.keys(BOTS);
const SEEDS = Number(process.argv[4] ?? 6);
const rows: [number, string][] = [];
for (const name of only) {
  const line: string[] = [];
  for (const c of chars) {
    const lad = ladderFor(c); const cells: string[] = [];
    for (const d of DIFFICULTY.slice(0, 2)) for (const st of [0, 3, lad.length - 1]) {
      const L = stageLevel(d.levels, st, lad.length); let w = 0;
      for (let k = 1; k <= SEEDS; k++) { const m = makeMatch(c, lad[st], texts, k * 7919 + st); const P = BOTS[name](c), A = makeAI(L); let fr = 0; while (m.phase !== 'matchOver' && fr++ < 40000) step(m, P(m), aiInput(A, m, 1)); if (m.matchWinner === 0) w++; }
      const pct = Math.round(100 * w / SEEDS); cells.push(`${d.name[0]}${st === 0 ? 1 : st === 3 ? 4 : 'B'}:${pct}`); rows.push([pct, `${name} ${c} ${d.name} stage ${st + 1} vs ${lad[st]}`]);
    }
    line.push(`${c}[${cells.join(' ')}]`);
  }
  console.log(name, line.join(' '));
}
rows.sort((a, b) => b[0] - a[0]); console.log('\ntop:'); rows.slice(0, 25).forEach(([p, s]) => console.log(`  ${p}% ${s}`));
}
