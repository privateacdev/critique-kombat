// Does each character's button string combo fully, hit after hit?
import { makeMatch, step, NO_INPUT, type InputFrame } from '../src/engine/sim';
import { MOVESETS } from '../src/engine/moves';
const texts = { roundCalls: ['1', '2', '3'], fight: 'F', ko: 'K', timeUp: 'T', draw: 'D', finish: 'F', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };
const G: Record<string, Partial<InputFrame>> = { lp: { lp: true }, hp: { hp: true }, lk: { lk: true }, hk: { hk: true }, uppercut: { down: true, hp: true } };
for (const c of ['khayati', 'bureaucrat', 'professor', 'maoist', 'debord', 'crs', 'breton', 'isou', 'recuperator']) for (const chain of MOVESETS[c].chains ?? []) for (const gap of [46, 56]) for (const every of [6, 8, 10, 12]) {
  const m = makeMatch(c, 'bureaucrat', texts, 3);
  for (let i = 0; i < 110; i++) step(m, NO_INPUT, NO_INPUT);
  m.f[0].x = 300; m.f[1].x = 300 + gap;
  let best = 0;
  for (let i = 0; i < 100; i++) {
    const k = i % every === 0 ? chain[i / every] : undefined;
    step(m, k ? { ...NO_INPUT, ...G[k] } : NO_INPUT, NO_INPUT);
    best = Math.max(best, m.f[1].combo);
  }
  console.log(`${c} ${chain.join(' ')} gap ${gap} press every ${every}f: ${best}/${chain.length} hits${best === chain.length ? '' : '  <-- drops'}`);
}
