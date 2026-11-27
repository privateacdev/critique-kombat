// Merge balance-lab JSON files and print a markdown report.
//   npx tsx tests/balance_report.ts out1.json out2.json ... > docs/BALANCE.md
import { readFileSync } from 'node:fs';
import { MOVESETS, type MoveDef } from '../src/engine/moves';

type MoveStat = { starts: number; hits: number; blocks: number; whiffs: number; dmg: number; punishedOn: number; counterHits: number; airHits: number };
type Res = { kind: string; p1: string; p2: string; tag: string; winner: 0 | 1 | null; frames: number; rounds: number; timeouts: number; maxCombo: number };
const moveStats: Record<string, MoveStat> = {};
const results: Res[] = [];
const anomalies: Record<string, { n: number; example: string }> = {};
const comboHist: Record<string, number> = {};
let ms = 0;
for (const f of process.argv.slice(2)) {
  const d = JSON.parse(readFileSync(f, 'utf8'));
  ms += d.ms;
  for (const [k, v] of Object.entries<MoveStat>(d.moveStats)) { const t = (moveStats[k] ??= { starts: 0, hits: 0, blocks: 0, whiffs: 0, dmg: 0, punishedOn: 0, counterHits: 0, airHits: 0 }); for (const kk of Object.keys(t) as (keyof MoveStat)[]) t[kk] += v[kk]; }
  results.push(...d.results);
  for (const [k, v] of Object.entries<{ n: number; example: string }>(d.anomalies)) { const a = (anomalies[k] ??= { n: 0, example: v.example }); a.n += v.n; }
  for (const [k, v] of Object.entries<number>(d.comboHist)) comboHist[k] = (comboHist[k] ?? 0) + v;
}
const pct = (a: number, b: number) => (b ? ((100 * a) / b).toFixed(0) + '%' : '-');
const CH = ['khayati', 'bureaucrat', 'professor', 'maoist', 'debord', 'crs', 'breton', 'isou', 'recuperator'];
const out: string[] = [];
const P = (s = '') => out.push(s);

P(`# Balance lab report`);
P(`${results.length} matches (${results.filter(r => r.kind === 'ai').length} AI vs AI, ${results.filter(r => r.kind === 'spam').length} spam-bot), ${(ms / 1000).toFixed(0)} s of simulation.`);
P();
// matchups
const ai = results.filter(r => r.kind === 'ai');
P(`## Win rates, AI vs AI at levels -1.0, -0.5 and 0 in turn (row = P1 character)`);
P(`| P1 \\ P2 | ${CH.join(' | ')} | overall |`);
P(`|---|${CH.map(() => '---').join('|')}|---|`);
for (const a of CH) {
  const row = CH.map(b => { const rs = ai.filter(r => r.p1 === a && r.p2 === b); return pct(rs.filter(r => r.winner === 0).length, rs.length); });
  const asP1 = ai.filter(r => r.p1 === a), asP2 = ai.filter(r => r.p2 === a);
  const wins = asP1.filter(r => r.winner === 0).length + asP2.filter(r => r.winner === 1).length;
  P(`| ${a} | ${row.join(' | ')} | ${pct(wins, asP1.length + asP2.length)} |`);
}
const draws = ai.filter(r => r.winner === null).length;
const avgSec = ai.reduce((s, r) => s + r.frames, 0) / Math.max(1, ai.length) / 60;
P();
P(`Match length ${avgSec.toFixed(0)} s on average; ${pct(ai.reduce((s, r) => s + r.timeouts, 0), ai.reduce((s, r) => s + r.rounds, 0))} of rounds end on time; ${draws} matches with no winner.`);
P();
// spam bots
const spam = results.filter(r => r.kind === 'spam');
P(`## Single-move spam bot vs the MILITANT first-fight CPU (win rate; a move above ~35% is a problem)`);
const tags = [...new Set(spam.map(r => r.tag))];
P(`| move | ${CH.join(' | ')} |`);
P(`|---|${CH.map(() => '---').join('|')}|`);
for (const t of tags) P(`| ${t} | ${CH.map(c => { const rs = spam.filter(r => r.p1 === c && r.tag === t); return rs.length ? pct(rs.filter(r => r.winner === 0).length, rs.length) : ''; }).join(' | ')} |`);
P();
// per move
P(`## Moves in AI vs AI play`);
P(`hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.`);
for (const c of CH) {
  const rows = Object.entries(moveStats).filter(([k]) => k.startsWith(c + ':') && !k.endsWith('_punishedTaken'));
  const total = rows.reduce((s, [, v]) => s + v.dmg, 0);
  P();
  P(`### ${c}`);
  P(`| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |`);
  P(`|---|---|---|---|---|---|---|---|---|`);
  rows.sort((a, b) => b[1].dmg - a[1].dmg).forEach(([k, v]) => P(`| ${k.split(':')[1]} | ${v.starts} | ${pct(v.hits, v.starts)} | ${pct(v.blocks, v.starts)} | ${pct(v.whiffs, v.starts)} | ${(v.dmg / Math.max(1, v.starts)).toFixed(1)} | ${pct(v.dmg, total)} | ${v.counterHits} | ${v.airHits} |`));
}
P();
// static frame data
P(`## Frame data (advantage assumes the hit lands on the first active frame)`);
P(`| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |`);
P(`|---|---|---|---|---|---|---|---|---|---|`);
for (const c of CH) {
  const set = MOVESETS[c];
  const mvs: MoveDef[] = [...Object.values(set.normals).filter(m => m.id !== 'throw'), ...set.specials.map(s => s.move)];
  for (const mv of mvs) {
    const total = mv.active - 1 + mv.recovery;
    const dmg = mv.projectile ? mv.projectile.damage : mv.damage;
    const reach = mv.projectile ? 'proj' : mv.hitbox ? String(mv.hitbox.x + mv.hitbox.w) : '-';
    const onBlock = mv.airOnly ? 'air' : String((mv.projectile ? mv.projectile.blockstun - mv.recovery : mv.blockstun - total));
    const onHit = mv.knock ? 'KD' : mv.airOnly ? 'air' : String((mv.projectile ? mv.projectile.hitstun - mv.recovery : mv.hitstun - total));
    P(`| ${c} | ${mv.id} | ${mv.startup} | ${mv.active} | ${mv.recovery} | ${dmg} | ${reach} | ${onBlock} | ${onHit} | ${mv.knock ?? ''} |`);
  }
}
P();
P(`## Combo lengths (max combo per match)`);
P(Object.entries(comboHist).sort((a, b) => Number(a[0]) - Number(b[0])).map(([k, v]) => `${k}: ${v}`).join(', '));
P();
P(`## Anomalies`);
if (!Object.keys(anomalies).length) P('None.');
for (const [k, v] of Object.entries(anomalies)) P(`- **${k}**: ${v.n} frames (e.g. ${v.example})`);
console.log(out.join('\n'));
