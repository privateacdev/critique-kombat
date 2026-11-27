// Balance lab. Runs many AI-vs-AI matches and single-move "spam bots", checks
// every frame for anomalies, and writes aggregate stats as JSON.
//   npx tsx tests/balance.ts --slice 0/8 --n 40 --out /tmp/x.json
import { writeFileSync } from 'node:fs';
import { makeMatch, step, NO_INPUT, hitbox, hurtbox, WALL_L, WALL_R, type Match, type InputFrame, type Fighter } from '../src/engine/sim';
import { makeAI, aiInput } from '../src/engine/ai';
import { MOVESETS, type MoveDef } from '../src/engine/moves';
import { DIFFICULTY } from '../src/engine/difficulty';
// spam bots fight the CPU a real player meets: MILITANT's first fight
// AI-vs-AI character balance is measured at levels the game uses (STUDENT's
// first fight is -1.3, SITUATIONIST's boss 0.2), cycling -1.0, -0.5 and 0
const AI_LEVELS = [-1.0, -0.5, 0];
const SPAM_LEVEL = DIFFICULTY[1].levels[0];

const args = Object.fromEntries(process.argv.slice(2).reduce<[string, string][]>((a, v, i, arr) => (v.startsWith('--') ? [...a, [v.slice(2), arr[i + 1]]] : a), []));
const [sliceI, sliceN] = (args.slice ?? '0/1').split('/').map(Number);
const N = Number(args.n ?? 20);
const OUT = args.out ?? '/dev/stdout';
const CHARS = ['khayati', 'bureaucrat', 'professor', 'maoist', 'debord', 'crs', 'breton', 'isou', 'recuperator'];
const texts = { roundCalls: ['R1', 'R2', 'R3'], fight: 'F', ko: 'KO', timeUp: 'T', draw: 'D', finish: 'FIN', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };

type MoveStat = { starts: number; hits: number; blocks: number; whiffs: number; dmg: number; punishedOn: number; counterHits: number; airHits: number };
const moveStats: Record<string, MoveStat> = {};
const ms = (c: string, mv: string) => (moveStats[`${c}:${mv}`] ??= { starts: 0, hits: 0, blocks: 0, whiffs: 0, dmg: 0, punishedOn: 0, counterHits: 0, airHits: 0 });

const results: { kind: string; p1: string; p2: string; tag: string; winner: 0 | 1 | null; frames: number; rounds: number; timeouts: number; maxCombo: number; p1hp: number; p2hp: number }[] = [];
const anomalies: Record<string, { n: number; example: string }> = {};
const anomaly = (k: string, ex: string) => { const a = (anomalies[k] ??= { n: 0, example: ex }); a.n++; };
const comboHist: Record<number, number> = {};

// ---- spam bots: walk into range, then repeat one move forever ----
type Rel = Partial<Record<'fwd' | 'back' | 'up' | 'down' | 'lp' | 'hp' | 'lk' | 'hk' | 'block', boolean>>;
function rel(r: Rel, f: Fighter): InputFrame {
  const R = f.facing === 1;
  return { ...NO_INPUT, up: !!r.up, down: !!r.down, right: R ? !!r.fwd : !!r.back, left: R ? !!r.back : !!r.fwd, lp: !!r.lp, hp: !!r.hp, lk: !!r.lk, hk: !!r.hk, block: !!r.block };
}
function motionRel(seq: number[]): Rel[] {
  const out: Rel[] = []; let prev = 0;
  for (const d of seq) { if (d === prev) out.push({}); const r: Rel = {}; if ([1, 2, 3].includes(d)) r.down = true; if ([7, 8, 9].includes(d)) r.up = true; if ([3, 6, 9].includes(d)) r.fwd = true; if ([1, 4, 7].includes(d)) r.back = true; out.push(r, { ...r }); prev = d; }
  return out;
}
interface Spam { name: string; range: number; macro: Rel[] }
function spamsFor(c: string): Spam[] {
  const set = MOVESETS[c];
  const reach = (mv: MoveDef) => (mv.hitbox ? mv.hitbox.x + mv.hitbox.w + 22 - 6 : 50);
  const n = set.normals;
  const list: Spam[] = [
    { name: 'lp', range: reach(n.lp) + 20, macro: [{ lp: true }, {}] }, // +20 keeps it out of throw range
    { name: 'hp', range: reach(n.hp), macro: [{ hp: true }, {}] },
    { name: 'lk', range: reach(n.lk), macro: [{ lk: true }, {}] },
    { name: 'hk', range: reach(n.hk), macro: [{ hk: true }, {}] },
    { name: 'roundhouse', range: reach(n.roundhouse), macro: [{ back: true, hk: true }, {}] },
    { name: 'cp', range: reach(n.cp), macro: [{ down: true, lp: true }, { down: true }] },
    { name: 'ck', range: reach(n.ck), macro: [{ down: true, lk: true }, { down: true }] },
    { name: 'uppercut', range: reach(n.uppercut), macro: [{ down: true, hp: true }, { down: true }] },
    { name: 'sweep', range: reach(n.sweep), macro: [{ down: true, hk: true }, { down: true }] },
    { name: 'throw', range: 50, macro: [{ fwd: true, lp: true }, {}] },
    { name: 'njk', range: 60, macro: [{ up: true }, { up: true }, {}, { hk: true }, ...Array(10).fill({})] },
    { name: 'jumpin', range: 120, macro: [{ up: true, fwd: true }, { up: true, fwd: true }, ...Array(16).fill({}), { hk: true }, ...Array(30).fill({})] },
  ];
  set.specials.forEach(sp => list.push({ name: sp.move.id, range: sp.move.projectile ? 200 : (sp.move.hitbox ? reach(sp.move) + (sp.move.selfVxActive ?? 0) * sp.move.active : 60), macro: [...motionRel(sp.motion), { [sp.button]: true } as Rel, {}] }));
  return list;
}
function spamInput(sp: Spam, st: { q: Rel[] }, m: Match, side: 0 | 1): InputFrame {
  const me = m.f[side], foe = m.f[1 - side];
  if (m.phase !== 'fight') { st.q = []; return NO_INPUT; }
  if (st.q.length) return rel(st.q.shift()!, me);
  const d = Math.abs(me.x - foe.x);
  if (d > sp.range + 6) return rel({ fwd: true }, me);
  if (d < sp.range - 30 && sp.range > 90) return rel({ back: true }, me);
  st.q = [...sp.macro];
  return rel(st.q.shift()!, me);
}

// ---- run one match with checks ----
function runMatch(kind: string, p1: string, p2: string, tag: string, in1: (m: Match) => InputFrame, in2: (m: Match) => InputFrame, seed: number, collect: boolean) {
  const m = makeMatch(p1, p2, texts, seed);
  m.events = [];
  let frames = 0, timeouts = 0, lastPhase = m.phase, maxCombo = 0;
  const stateRun = [{ s: '', n: 0 }, { s: '', n: 0 }];
  let overlapRun = 0;
  while (m.phase !== 'matchOver' && frames < 30000) {
    step(m, in1(m), in2(m));
    frames++;
    if (m.phase === 'timeup' && lastPhase !== 'timeup') timeouts++;
    lastPhase = m.phase;
    for (const f of m.f) {
      if (!Number.isFinite(f.x) || !Number.isFinite(f.y)) anomaly('NaN position', `${f.charId} ${f.state}`);
      if (f.x < WALL_L - 0.5 || f.x > WALL_R + 0.5) anomaly('outside walls', `${f.charId} x=${f.x.toFixed(1)} ${f.state}`);
      if (f.y < 0) anomaly('below floor', `${f.charId} y=${f.y}`);
      if (f.hp < 0) anomaly('negative hp', f.charId);
      const r = stateRun[f.side];
      if (r.s === f.state) r.n++; else { r.s = f.state; r.n = 0; }
      if (r.n === 400 && !['idle', 'walkF', 'walkB', 'crouch', 'block', 'dizzy', 'victory', 'finished', 'run'].includes(f.state)) anomaly('stuck state > 400f', `${f.charId} ${f.state} move=${f.move?.id}`);
      if (f.combo > 10) anomaly('combo > 10 (possible infinite)', `${f.charId} took ${f.combo}`);
      maxCombo = Math.max(maxCombo, f.combo);
    }
    const [a, b] = m.f;
    const solid = (f: Fighter) => !['thrown', 'knockdown', 'getup', 'finished', 'airHit'].includes(f.state);
    if (solid(a) && solid(b) && a.y < 30 && b.y < 30 && Math.abs(a.x - b.x) < 42) { if (++overlapRun === 3) anomaly('bodies overlapping 3+ frames', `${a.state}/${b.state} gap ${Math.abs(a.x - b.x).toFixed(1)}`); } else overlapRun = 0;
    // a hitbox that is active while the defender has no hurtbox during neutral is fine; flag hitboxes far beyond the sprite instead (checked in the report)
    void hitbox; void hurtbox;
    if (m.events!.length > 2000) flush(m, p1, p2, collect);
  }
  if (frames >= 30000) anomaly('match never ended', `${p1} v ${p2} ${tag} phase=${m.phase}`);
  flush(m, p1, p2, collect);
  results.push({ kind, p1, p2, tag, winner: m.matchWinner, frames, rounds: m.round, timeouts, maxCombo, p1hp: m.f[0].hp, p2hp: m.f[1].hp });
  comboHist[maxCombo] = (comboHist[maxCombo] ?? 0) + 1;
}
function flush(m: Match, p1: string, p2: string, collect: boolean) {
  if (collect) for (const e of m.events!) {
    const c = e.side === 0 ? p1 : p2;
    const s = ms(c, e.move);
    if (e.k === 'start') s.starts++;
    else if (e.k === 'hit') { s.hits++; s.dmg += e.dmg ?? 0; if (e.counter) s.counterHits++; if (e.air) s.airHits++; }
    else if (e.k === 'block') s.blocks++;
    else if (e.k === 'whiff' || e.k === 'projWhiff') s.whiffs++;
    else if (e.k === 'throw') { s.starts++; s.hits++; s.dmg += e.dmg ?? 0; }
    if (e.k === 'hit' && e.punish) ms(e.side === 0 ? p2 : p1, '_punishedTaken').punishedOn++;
  }
  m.events!.length = 0;
}

// ---- job list (deterministic; each slice takes every sliceN-th job) ----
type Job = () => void;
const jobs: Job[] = [];
let seed = 1;
for (let rep = 0; rep < N; rep++) {
  for (const a of CHARS) for (const b of CHARS) {
    const s = seed++;
    const lv = AI_LEVELS[rep % AI_LEVELS.length];
    jobs.push(() => { const A = makeAI(lv), B = makeAI(lv); runMatch('ai', a, b, `ai${lv}`, m => aiInput(A, m, 0), m => aiInput(B, m, 1), s, true); });
  }
  for (const a of CHARS) for (const sp of spamsFor(a)) {
    const s = seed++; const b = CHARS[(rep + sp.name.length) % CHARS.length];
    jobs.push(() => { const st = { q: [] as Rel[] }; const B = makeAI(SPAM_LEVEL); runMatch('spam', a, b, sp.name, m => spamInput(sp, st, m, 0), m => aiInput(B, m, 1), s, false); });
  }
}
const mine = jobs.filter((_, i) => i % sliceN === sliceI);
const t0 = Date.now();
mine.forEach(j => j());
writeFileSync(OUT, JSON.stringify({ moveStats, results, anomalies, comboHist, ms: Date.now() - t0 }));
