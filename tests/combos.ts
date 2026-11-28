// Which two-hit strings really combo? Tries every pair of moves at close and
// mid range (second input buffered as early as allowed) and jump-ins into
// every ground move, for each character, against a standing dummy.
import { makeMatch, step, NO_INPUT, type InputFrame, type Match } from '../src/engine/sim';
import { MOVESETS } from '../src/engine/moves';
import { SELECT_IDS } from '../src/engine/content';
const texts = { roundCalls: ['1', '2', '3'], fight: 'F', ko: 'K', timeUp: 'T', draw: 'D', finish: 'F', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };
const I = (o: Partial<InputFrame>): InputFrame => ({ ...NO_INPUT, ...o });
const G: Record<string, Partial<InputFrame>> = { lp: { lp: true }, hp: { hp: true }, lk: { lk: true }, hk: { hk: true }, cp: { down: true, lp: true }, ck: { down: true, lk: true }, uppercut: { down: true, hp: true }, sweep: { down: true, hk: true }, roundhouse: { left: true, hk: true } };
const hold = (k: string): Partial<InputFrame> => (['cp', 'ck', 'uppercut', 'sweep'].includes(k) ? { down: true } : {});
function fresh(c: string, gap: number): Match {
  const m = makeMatch(c, 'bureaucrat', texts, 3);
  for (let i = 0; i < 110; i++) step(m, NO_INPUT, NO_INPUT);
  m.f[0].x = 300; m.f[1].x = 300 + gap; return m;
}
for (const c of SELECT_IDS) {
  const found: string[] = [];
  for (const gap of [46, 60]) for (const a of Object.keys(G)) for (const b of Object.keys(G)) {
    // try the second input on every frame after the first; keep the earliest that combos
    for (let delay = 1; delay < 40; delay++) {
      const m = fresh(c, gap);
      let best = 0;
      for (let i = 0; i < 90; i++) {
        const inp = i === 0 ? I(G[a]) : i === delay ? I(G[b]) : I(i < delay ? hold(a) : hold(b));
        step(m, inp, NO_INPUT);
        best = Math.max(best, m.f[1].combo);
      }
      if (best >= 2) { const s = `${a} > ${b}`; if (!found.includes(s)) found.push(s); break; }
    }
  }
  // jump-in: forward jump from range, attack at frame k of the jump, then a ground move on landing
  for (const air of ['hk', 'hp']) for (const b of ['uppercut', 'hp', 'lk', 'sweep', 'hk']) {
    let ok = false;
    for (const gap of [90, 110, 130]) for (let k = 8; k < 30 && !ok; k += 2) for (let delay = 20; delay < 60 && !ok; delay += 2) {
      const m = fresh(c, gap); let best = 0;
      for (let i = 0; i < 120; i++) {
        const inp = i < 2 ? I({ up: true, right: true }) : i === k ? I({ [air]: true }) : i === delay ? I(G[b]) : I(i > delay ? hold(b) : {});
        step(m, inp, NO_INPUT); best = Math.max(best, m.f[1].combo);
      }
      if (best >= 2) ok = true;
    }
    if (ok) found.push(`jump ${air} > ${b}`);
  }
  console.log(`${c}: ${found.join(', ')}`);
}
