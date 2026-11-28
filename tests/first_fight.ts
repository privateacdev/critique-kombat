// The novice stand-ins (tests/difficulty.ts) against each character's real
// first ladder opponent, at STUDENT and MILITANT. Two kinds of novice: the
// uniform one (presses all four buttons evenly) and four favourite-button
// novices (60% of their close-range mashes go to one button, a beginner who
// uses one or two buttons for most attacks).
//   npx tsx tests/first_fight.ts [seeds] [uniform|fav|all] [chars,comma,separated]
//   npx tsx tests/first_fight.ts 300 all --par      (splits the jobs over 8 processes)
//   add --brief to print only the min and mean per novice and difficulty, and
//   --diffs=0,1,2 to include SITUATIONIST (default 0,1: STUDENT and MILITANT)
// Targets at 300 seeds: uniform novice 60-85% at STUDENT; favourite-button
// novice at least 55% at STUDENT and 40% at MILITANT, for every character
// and every favourite.
import { spawn } from 'node:child_process';
import { makeMatch, step } from '../src/engine/sim';
import { makeAI, aiInput } from '../src/engine/ai';
import { humanBot, PROFILES, FAV_PROFILES } from './difficulty';
import { ladderFor, SELECT_IDS } from '../src/engine/content';
import { DIFFICULTY, stageLevel } from '../src/engine/difficulty';
const texts = { roundCalls: ['R1', 'R2', 'R3'], fight: 'F', ko: 'KO', timeUp: 'T', draw: 'D', finish: 'FIN', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };

const args = process.argv.slice(2);
const flag = (name: string) => { const i = args.findIndex(a => a.startsWith(name + '=')); return i < 0 ? undefined : args.splice(i, 1)[0].split('=')[1]; };
const BRIEF = args.includes('--brief'); if (BRIEF) args.splice(args.indexOf('--brief'), 1);
const PAR = args.includes('--par'); if (PAR) args.splice(args.indexOf('--par'), 1);
const SLICE = flag('--slice'); // worker mode: "k/n", prints one ROW line per job
const DIFFS = (flag('--diffs') ?? '0,1').split(',').map(Number); // 0 STUDENT, 1 MILITANT, 2 SITUATIONIST
const N = Number(args[0] ?? 300); // 30 seeds read 47-90% for the same matchup; 300 is stable
const WHICH = args[1] ?? 'all';
const CHARS = args[2] && args[2] !== '-' ? args[2].split(',') : [...SELECT_IDS];
const PROFS = [...(WHICH === 'fav' ? [] : ['novice']), ...(WHICH === 'uniform' ? [] : FAV_PROFILES)];

interface Job { prof: string; di: number; c: string }
const jobs: Job[] = [];
for (const prof of PROFS) for (const di of DIFFS) for (const c of CHARS) jobs.push({ prof, di, c });

function run(j: Job): number {
  const lad = ladderFor(j.c), L = stageLevel(DIFFICULTY[j.di].levels, 0, lad.length);
  let w = 0;
  for (let s = 1; s <= N; s++) {
    const m = makeMatch(j.c, lad[0], texts, s * 101);
    const H = humanBot(PROFILES[j.prof], s * 7), A = makeAI(L);
    let fr = 0; while (m.phase !== 'matchOver' && fr++ < 30000) step(m, H(m, 0), aiInput(A, m, 1));
    if (m.matchWinner === 0) w++;
  }
  return Math.round(100 * w / N);
}

type Row = Job & { pct: number };
function report(rows: Row[]) {
  const get = (prof: string, di: number, c: string) => rows.find(r => r.prof === prof && r.di === di && r.c === c)?.pct;
  const opp = (c: string) => ladderFor(c)[0];
  const worst: Record<string, { pct: number; at: string }> = {};
  for (const prof of PROFS) for (const di of DIFFS) {
    const cells = CHARS.map(c => ({ c, p: get(prof, di, c) })).filter(x => x.p !== undefined) as { c: string; p: number }[];
    if (!cells.length) continue;
    if (!BRIEF) console.log(`${prof.padEnd(11)} ${DIFFICULTY[di].name.padEnd(8)} first fight: ${cells.map(x => `${x.c} v ${opp(x.c)} ${x.p}%`).join(', ')}`);
    const lo = cells.reduce((a, b) => (b.p < a.p ? b : a)), mean = Math.round(cells.reduce((a, b) => a + b.p, 0) / cells.length);
    console.log(`${prof.padEnd(11)} ${DIFFICULTY[di].name.padEnd(8)} min ${String(lo.p).padStart(3)}% (${lo.c})  mean ${mean}%`);
    for (const x of cells) { const k = `${prof === 'novice' ? 'uniform' : 'favourite'} ${DIFFICULTY[di].name}`; if (!worst[k] || x.p < worst[k].pct) worst[k] = { pct: x.p, at: `${x.c} ${prof}` }; }
  }
  for (const [k, v] of Object.entries(worst)) console.log(`worst ${k}: ${v.pct}% (${v.at})`);
  const best = rows.filter(r => r.prof === 'novice' && r.di === 0).map(r => r.pct);
  if (best.length) console.log(`uniform STUDENT range ${Math.min(...best)}-${Math.max(...best)}% (target 60-85)`);
}

async function main() {
  if (SLICE) { // worker
    const [k, n] = SLICE.split('/').map(Number);
    jobs.filter((_, i) => i % n === k).forEach(j => console.log(`ROW ${j.prof} ${j.di} ${j.c} ${run(j)}`));
    return;
  }
  let rows: Row[];
  if (PAR) {
    const n = 8; const outs: string[] = Array(n).fill('');
    await Promise.all(Array.from({ length: n }, (_, k) => new Promise<void>(res => {
      const p = spawn('npx', ['tsx', 'tests/first_fight.ts', String(N), WHICH, CHARS.join(','), `--slice=${k}/${n}`, `--diffs=${DIFFS.join(',')}`], { cwd: new URL('..', import.meta.url).pathname });
      p.stdout.on('data', d => { outs[k] += d; }); p.stderr.on('data', d => process.stderr.write(d)); p.on('close', () => res());
    })));
    rows = outs.join('').split('\n').filter(l => l.startsWith('ROW ')).map(l => { const [, prof, di, c, pct] = l.split(' '); return { prof, di: Number(di), c, pct: Number(pct) }; });
  } else rows = jobs.map(j => ({ ...j, pct: run(j) }));
  report(rows);
}
main();
