import { makeMatch, step, NO_INPUT, hurtbox, hitbox, type InputFrame, type Match } from '../src/engine/sim.ts';
import { MOVESETS } from '../src/engine/moves.ts';
const texts = { roundCalls: ['1','2','3'], fight: 'F', ko: 'K', timeUp: 'T', draw: 'D', finish: 'FIN', finishLoss: 'FINL', finisherDone: 'DONE', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };
const I = (o: Partial<InputFrame>): InputFrame => ({ ...NO_INPUT, ...o });
function fresh(a = 'khayati', b = 'bureaucrat'): Match { const m = makeMatch(a, b, texts, 7); for (let i = 0; i < 110; i++) step(m, NO_INPUT, NO_INPUT); return m; }
const run = (m: Match, n: number, a: (i: number) => InputFrame = () => NO_INPUT, b: (i: number) => InputFrame = () => NO_INPUT) => { for (let i = 0; i < n; i++) step(m, a(i), b(i)); };

// 1. landing lag after an air attack: can the jumper act on the first landing frame?
{ const m = fresh(); m.f[0].x = 200; m.f[1].x = 500;
  run(m, 2, () => I({ up: true })); let i = 0; let jk = false; while (m.f[0].state !== 'land' && i++ < 120) { step(m, !jk && m.f[0].state === 'air' && m.f[0].vy < 2 ? (jk = true, I({ hk: true })) : NO_INPUT, NO_INPUT); }
  console.log('landed in state', m.f[0].state, 'airMove', m.f[0].airMove); step(m, I({ lp: true }), NO_INPUT); console.log('1 frame after landing, pressing LP ->', m.f[0].state, m.f[0].move?.id); }
// 2. F,F gap tolerance (neutral frames between the two taps), Khayati F,F+LK
for (const gap of [1, 2, 3, 4, 5, 6, 8]) { const m = fresh(); m.f[0].x = 200; m.f[1].x = 400;
  const seq = [...Array(4).fill(I({ right: true })), ...Array(gap).fill(I({})), I({ right: true }), I({ right: true, lk: true })]; run(m, seq.length, i => seq[i]);
  console.log(`F,F+LK with ${gap} neutral frames ->`, m.f[0].move?.id ?? m.f[0].state); }
// 2b. finisher F,F+HP gaps
for (const gap of [2, 3, 4, 5, 6]) { const m = fresh(); m.f[0].wins = 1; m.f[1].hp = 3; m.f[0].x = 300; m.f[1].x = 345; run(m, 1, () => I({ hp: true })); run(m, 40);
  m.f[0].x = m.f[1].x - 60; const seq = [...Array(4).fill(I({ right: true })), ...Array(gap).fill(I({})), I({ right: true }), I({ right: true, hp: true })]; run(m, seq.length, i => seq[i]);
  console.log(`finisher F,F+HP with ${gap} neutral frames ->`, m.phase); }
// 2c. tapping forward twice while the tap itself lasts 5 frames (human-like) then 5 neutral
// 3. crouching Isou vs each projectile
for (const c of ['khayati','bureaucrat','professor','maoist','debord','crs','breton','isou','recuperator']) { const res: string[] = [];
  for (const d of ['khayati','bureaucrat','professor','maoist','debord','crs','breton','isou','recuperator']) { const m = fresh(c, d); m.f[0].x = 200; m.f[1].x = 420; const hp0 = m.f[1].hp;
    const sp = MOVESETS[c].specials.filter(s => s.move.projectile); let hits = 0;
    for (const s of sp) { const mm = fresh(c, d); mm.f[0].x = 200; mm.f[1].x = 420; const h0 = mm.f[1].hp; const seq = s.motion[0] === 2 ? [I({ down: true }), I({ down: true, right: true }), I({ right: true }), I({ right: true, [s.button]: true })] : [I({ left: true }), I({ left: true }), I({ right: true }), I({ right: true, [s.button]: true })];
      run(mm, seq.length, i => seq[i], () => I({ down: true })); run(mm, 100, () => NO_INPUT, () => I({ down: true })); if (mm.f[1].hp < h0) hits++; }
    if (hits < sp.length) res.push(`${d} ducks ${sp.length - hits}/${sp.length}`); void hp0; }
  console.log(`${c} projectiles vs crouching:`, res.join(', ') || 'hit everyone'); }
// 4. jump-in kick from each character against a standing dummy: does it ever connect?
for (const c of ['khayati','bureaucrat','professor','maoist','debord','crs','breton','isou','recuperator']) { const out: string[] = [];
  for (const btn of ['hk', 'hp']) { let ok = 0, tried = 0; for (const gap of [80, 100, 120]) for (let k = 6; k < 36; k += 2) { tried++; const m = fresh(c, 'bureaucrat'); m.f[0].x = 300; m.f[1].x = 300 + gap; const h0 = m.f[1].hp + 0;
      run(m, 70, i => i < 2 ? I({ up: true, right: true }) : i === k ? I({ [btn]: true }) : NO_INPUT); if (m.f[1].hp < h0) ok++; }
    out.push(`j${btn} ${ok}/${tried}`); }
  console.log(c, 'jump-ins on standing target:', out.join(' ')); }
// 5. can a crouching opponent be thrown?
{ const m = fresh(); run(m, 200, () => I({ right: true })); run(m, 10, () => NO_INPUT, () => I({ down: true })); run(m, 1, () => I({ right: true, lp: true }), () => I({ down: true })); console.log('throw vs crouching ->', m.f[0].state); }
// 6. throw tech window real frames: press LP on frame k after grab
for (const k of [1, 3, 5, 8, 10, 11]) { const m = fresh(); run(m, 200, () => I({ right: true })); run(m, 30); run(m, 1, () => I({ right: true, lp: true })); run(m, k - 1); run(m, 1, () => NO_INPUT, () => I({ lp: true })); run(m, 3); console.log(`tech on frame ${k}:`, m.f[1].state); }
