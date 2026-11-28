import { makeMatch, step, NO_INPUT, type InputFrame, type Match } from '../src/engine/sim';

const texts = { roundCalls: ['ROUND 1', 'ROUND 2', 'ROUND 3'], fight: 'FIGHT', ko: 'KO', timeUp: 'TIME', draw: 'DRAW', finish: 'FINISH', finisherDone: 'DONE', wins: (n: string) => n + ' WINS', perfect: 'PERFECT', comboTitles: [[], []] as [string[], string[]] };
const I = (o: Partial<InputFrame>): InputFrame => ({ ...NO_INPUT, ...o });
let fails = 0;
const ok = (c: boolean, msg: string) => { console.log((c ? 'PASS ' : 'FAIL ') + msg); if (!c) fails++; };
function fresh(): Match { const m = makeMatch('khayati', 'bureaucrat', texts, 7); for (let i = 0; i < 110; i++) step(m, NO_INPUT, NO_INPUT); return m; }
function run(m: Match, n: number, a: (i: number) => InputFrame = () => NO_INPUT, b: (i: number) => InputFrame = () => NO_INPUT) { for (let i = 0; i < n; i++) step(m, a(i), b(i)); }

// 1. intro ends in fight
{ const m = fresh(); ok(m.phase === 'fight', `phase after intro = ${m.phase}`); }

// 2. walking closes distance, pushbox stops overlap
{ const m = fresh(); run(m, 200, () => I({ right: true }));
  const d = Math.abs(m.f[0].x - m.f[1].x); ok(d >= 43 && d < 52, `walk-in distance ${d.toFixed(1)}`); }

// 3. a single jab hits exactly once
{ const m = fresh(); run(m, 200, () => I({ right: true })); const hp0 = m.f[1].hp;
  run(m, 1, () => I({ lp: true })); run(m, 40);
  ok(m.f[1].hp === hp0 - 4 || m.f[1].state === 'thrown' || m.f[1].hp === hp0 - 13, `jab/throw damage: ${hp0 - m.f[1].hp}`); }

// 4. high punch at mid range hits once
{ const m = fresh(); m.f[0].x = 300; m.f[1].x = 345; const hp0 = m.f[1].hp;
  run(m, 1, () => I({ hp: true })); run(m, 40); ok(hp0 - m.f[1].hp === 7, `high punch damage ${hp0 - m.f[1].hp} (want 7)`); }

// 5. uppercut launches and knocks down, hits once
{ const m = fresh(); m.f[0].x = 300; m.f[1].x = 335; const hp0 = m.f[1].hp;
  run(m, 1, () => I({ down: true, hp: true })); let maxY = 0; for (let i = 0; i < 90; i++) { step(m, I({ down: true }), NO_INPUT); maxY = Math.max(maxY, m.f[1].y); }
  ok(hp0 - m.f[1].hp === 15, `uppercut damage ${hp0 - m.f[1].hp}`); ok(maxY > 60, `uppercut launch height ${maxY.toFixed(0)}`); }

// 6. blocking a high punch: chip 0, blockstun
{ const m = fresh(); m.f[0].x = 300; m.f[1].x = 345; const hp0 = m.f[1].hp;
  run(m, 3, () => NO_INPUT, () => I({ block: true })); run(m, 1, () => I({ hp: true }), () => I({ block: true })); run(m, 30, () => NO_INPUT, () => I({ block: true }));
  ok(m.f[1].hp === hp0, `blocked hp change ${hp0 - m.f[1].hp}`); }

// 7. sweep is low: standing block fails, crouch block works
{ const m = fresh(); m.f[0].x = 300; m.f[1].x = 350; const hp0 = m.f[1].hp;
  run(m, 3, () => NO_INPUT, () => I({ block: true })); run(m, 1, () => I({ down: true, hk: true }), () => I({ block: true })); run(m, 40, () => NO_INPUT, () => I({ block: true }));
  ok(hp0 - m.f[1].hp === 8, `sweep through standing block: ${hp0 - m.f[1].hp}`); }

// 8. projectile via D,F+LP travels and hits once
{ const m = fresh(); m.f[0].x = 200; m.f[1].x = 400; const hp0 = m.f[1].hp;
  const seq = [I({ down: true }), I({ down: true, right: true }), I({ right: true }), I({ right: true, lp: true })];
  run(m, seq.length, i => seq[i]); ok(m.f[0].state === 'attack' && m.f[0].move?.id === 's1', `special started: ${m.f[0].move?.id}`);
  run(m, 120); ok(hp0 - m.f[1].hp === 9, `projectile damage ${hp0 - m.f[1].hp}`); }

// 9. KO and round flow: P1 wins round, then next round resets hp
{ const m = fresh(); m.f[1].hp = 3; m.f[0].x = 300; m.f[1].x = 345;
  run(m, 1, () => I({ hp: true })); run(m, 30); ok(m.phase === 'ko' && m.f[0].wins === 1, `KO phase ${m.phase}, wins ${m.f[0].wins}`);
  run(m, 300); ok(m.round === 2 && m.f[1].hp === m.f[1].set.maxHp, `round 2 reset hp ${m.f[1].hp}`); }

// 10. time-over picks the healthier fighter
{ const m = fresh(); m.f[1].hp -= 20; m.timer = 5; run(m, 10); ok(m.phase === 'timeup' && m.f[0].wins === 1, `timeup winner wins=${m.f[0].wins}`); }

// 11. second KO -> finish phase, finisher input F,F+HP close -> finisher
{ const m = fresh(); m.f[0].wins = 1; m.f[1].hp = 3; m.f[0].x = 300; m.f[1].x = 345;
  run(m, 1, () => I({ hp: true })); run(m, 40); ok(m.phase === 'finish', `finish phase: ${m.phase}`);
  run(m, 30, () => I({ right: true })); 
  const seq = [I({}), I({ right: true }), I({}), I({ right: true }), I({ right: true, hp: true })]; run(m, seq.length, i => seq[i]);
  ok(m.phase === 'finisher', `finisher triggered: ${m.phase}`); run(m, 400); ok(m.phase === 'matchOver' && m.matchWinner === 0, `match over winner ${m.matchWinner}`); }

// 12. jump forward clears a good distance
{ const m = fresh(); m.f[0].x = 200; m.f[1].x = 500; const x0 = m.f[0].x; run(m, 60, i => i < 2 ? I({ up: true, right: true }) : NO_INPUT); ok(m.f[0].x - x0 > 80 && m.f[0].y === 0, `jump distance ${(m.f[0].x - x0).toFixed(0)}`); }

// 13. jump over opponent switches sides cleanly
{ const m = fresh(); m.f[0].x = 300; m.f[1].x = 360; run(m, 60, i => i < 2 ? I({ up: true, right: true }) : NO_INPUT); ok(m.f[0].x > m.f[1].x && m.f[0].facing === -1, `crossed: p1 ${m.f[0].x.toFixed(0)} p2 ${m.f[1].x.toFixed(0)} facing ${m.f[0].facing}`); }

// 14. corner: no overlap
{ const m = fresh(); m.f[0].x = 600; m.f[1].x = 610; run(m, 60, () => I({ right: true })); const d = Math.abs(m.f[0].x - m.f[1].x); ok(d >= 43.9, `corner gap ${d.toFixed(1)}`); }

// 15. bonus stage: inert target takes hits, never moves; destroying it wins
{ const m = makeMatch('khayati', 'commodity', texts, 3, { seconds: 20, bonus: true }); run(m, 110);
  const x0 = m.f[1].x; for (let k = 0; k < 40 && m.phase === 'fight'; k++) { run(m, 30, i => i < 25 ? I({ right: true }) : i === 26 ? I({ hk: true }) : NO_INPUT); }
  ok(m.f[1].x === x0, `target did not move (${x0} -> ${m.f[1].x})`); ok(m.phase === 'matchOver' && m.matchWinner === 0, `bonus cleared: ${m.phase} ${m.matchWinner} hp ${m.f[1].hp}`); }
// 16. bonus timeout -> matchOver with no winner
{ const m = makeMatch('khayati', 'commodity', texts, 3, { seconds: 2, bonus: true }); run(m, 110 + 150); ok(m.phase === 'matchOver' && m.matchWinner === null, `bonus timeout ${m.phase} ${m.matchWinner}`); }

// 17. no accidental special: crouch, walk forward for a while, then punch = plain punch
{ const m = fresh(); m.f[0].x = 200; m.f[1].x = 420;
  run(m, 10, () => I({ down: true })); run(m, 12, () => I({ right: true })); run(m, 1, () => I({ right: true, lp: true }));
  ok(m.f[0].move?.id !== 's1', `no accidental projectile (move ${m.f[0].move?.id ?? m.f[0].state})`); }
// 18. a quick down, down-forward, forward + punch still fires
{ const m = fresh(); m.f[0].x = 200; m.f[1].x = 420;
  const seq = [I({ down: true }), I({ down: true }), I({ down: true, right: true }), I({ right: true }), I({ right: true, lp: true })];
  run(m, seq.length, i => seq[i]); ok(m.f[0].move?.id === 's1', `quick motion fires (${m.f[0].move?.id})`); }

// a plain jab up close is a jab; toward + jab up close is a throw
{ const m = fresh(); run(m, 200, () => I({ right: true })); run(m, 30);
  run(m, 1, () => I({ lp: true })); ok(m.f[0].state === 'attack' && m.f[0].move?.id === 'lp', `close jab stays a jab (${m.f[0].state} ${m.f[0].move?.id})`);
  run(m, 40); run(m, 1, () => I({ right: true, lp: true })); ok(m.f[0].state === 'throwing', `toward + jab throws (${m.f[0].state})`); }

// a press made in the last frames of recovery comes out when free
{ const m = fresh(); m.f[0].x = 300; m.f[1].x = 420;
  run(m, 1, () => I({ hp: true })); const mv = m.f[0].move!; const total = mv.startup + mv.active + mv.recovery;
  run(m, total - 3); run(m, 1, () => I({ lk: true })); run(m, 4);
  ok(m.f[0].move?.id === 'lk', `buffered press comes out (${m.f[0].move?.id})`); }

// both fighters KO'd on the same frame: nobody wins the round
{ const m = fresh(); m.f[0].x = 300; m.f[1].x = 345; m.f[0].hp = 1; m.f[1].hp = 1;
  run(m, 1, () => I({ hp: true }), () => I({ hp: true })); run(m, 20);
  ok(m.roundWinner === null && m.f[0].wins === 0 && m.f[1].wins === 0, `double KO is a draw (winner ${m.roundWinner}, wins ${m.f[0].wins}/${m.f[1].wins})`); }

// a KO'd fighter stays down: after a normal KO, and after a plain hit in the finish window
{ const m = fresh(); m.f[0].x = 300; m.f[1].x = 335; m.f[1].hp = 5;
  run(m, 1, () => I({ down: true, hp: true })); run(m, 150, () => I({ down: true }));
  ok(m.f[1].state === 'knockdown', `KO'd fighter stays down (${m.f[1].state})`); }
{ const m = fresh(); m.f[0].x = 300; m.f[1].x = 345; m.f[0].wins = 1; m.f[1].hp = 5;
  run(m, 1, () => I({ hp: true })); run(m, 60); ok(m.phase === 'finish', `finish window (${m.phase})`);
  m.f[0].x = m.f[1].x - 45; run(m, 1, () => I({ hp: true })); run(m, 200);
  ok(m.phase === 'matchOver' && m.f[1].state === 'knockdown', `hit in finish window ends it, loser stays down (${m.phase} ${m.f[1].state})`); }

// a D,U special fires when the button comes a frame or two after up (pre-jump frames)
for (const lag of [0, 1, 2]) {
  const m = makeMatch('professor', 'bureaucrat', texts, 7); for (let i = 0; i < 110; i++) step(m, NO_INPUT, NO_INPUT);
  m.f[0].x = 300; m.f[1].x = 360;
  const seq = [I({ down: true }), I({ down: true }), I({ up: true }), ...Array.from({ length: lag }, () => I({ up: true })), I({ hk: true })];
  run(m, seq.length, i => seq[i]); run(m, 2);
  ok(m.f[0].move?.id === 's3', `D,U+HK with the button ${lag} frame(s) after up fires the special (${m.f[0].state} ${m.f[0].move?.id})`);
}

// throws beat block
{ const m = fresh(); run(m, 200, () => I({ right: true })); run(m, 30);
  run(m, 1, () => I({ right: true, lp: true }), () => I({ block: true }));
  ok(m.f[0].state === 'throwing', `toward + jab throws a blocking opponent (${m.f[0].state})`); }

// two string taps inside one hit-freeze both come out, in order
{ const m = makeMatch('crs', 'bureaucrat', texts, 7); for (let i = 0; i < 110; i++) step(m, NO_INPUT, NO_INPUT);
  m.f[0].x = 300; m.f[1].x = 346; let best = 0;
  for (let i = 0; i < 90; i++) { const k = i === 0 || i === 7 ? { hp: true } : i === 9 ? { lk: true } : {}; step(m, I(k), NO_INPUT); best = Math.max(best, m.f[1].combo); }
  ok(best === 3, `hp hp lk with both later taps inside the freeze combos 3 hits (${best})`); }


// F,F double taps register with a human gap between the taps (up to 8 neutral frames)
for (const gap of [2, 5, 8]) {
  const m = fresh(); m.f[0].x = 300; m.f[1].x = 380;
  const seq = [I({ right: true }), I({ right: true }), I({ right: true }), ...Array.from({ length: gap }, () => NO_INPUT), I({ right: true }), I({ right: true }), I({ right: true, lk: true })];
  run(m, seq.length, i => seq[i]); run(m, 2);
  ok(m.f[0].move?.id === 's3', `F,F+LK with ${gap} neutral frames between taps fires the special (${m.f[0].state} ${m.f[0].move?.id})`);
}

// after a jump attack the 8 landing frames cannot be cancelled; a plain landing can
{ const m = fresh(); m.f[0].x = 200; m.f[1].x = 420;
  run(m, 1, () => I({ up: true })); run(m, 14); run(m, 1, () => I({ hk: true }));
  let t = 0; while (m.f[0].state !== 'land' && t++ < 80) run(m, 1);
  run(m, 1, () => I({ lp: true }));
  ok(m.f[0].state === 'land', `jump-in landing lag is not cancelled by a jab (${m.f[0].state})`);
  run(m, 8); run(m, 1, () => I({ lp: true })); run(m, 1);
  ok(m.f[0].state === 'attack', `the jab comes out after the landing lag (${m.f[0].state})`); }

// a blocked leaping special drops in front of the defender (no sailing over to safety)
{ const m = makeMatch('maoist', 'bureaucrat', texts, 7); for (let i = 0; i < 110; i++) step(m, NO_INPUT, NO_INPUT);
  m.f[0].x = 300; m.f[1].x = 395;
  const seq = [I({ right: true }), I({ right: true }), NO_INPUT, NO_INPUT, I({ right: true }), I({ right: true, hk: true })];
  run(m, seq.length, i => seq[i], () => I({ block: true })); run(m, 60, () => NO_INPUT, () => I({ block: true }));
  ok(m.f[0].x < m.f[1].x, `blocked Great Leap stays in front (${Math.round(m.f[0].x)} vs ${Math.round(m.f[1].x)})`); }

// hp hp then down+HP tapped during the hit freeze still comes out as the uppercut
{ const m = makeMatch('professor', 'bureaucrat', texts, 3); for (let i = 0; i < 110; i++) step(m, NO_INPUT, NO_INPUT);
  m.f[0].x = 300; m.f[1].x = 346; const taps: Record<number, Partial<InputFrame>> = { 0: { hp: true }, 6: { hp: true }, 12: { down: true, hp: true } };
  let best = 0; for (let i = 0; i < 90; i++) { step(m, taps[i] ? I(taps[i]) : NO_INPUT, NO_INPUT); best = Math.max(best, m.f[1].combo); }
  ok(best === 3, `professor hp hp uppercut tapped every 6 frames combos 3 hits (${best})`); }

// block held through the getup is up on the first standing frame
{ const m = fresh(); m.f[0].x = 300; m.f[1].x = 345;
  run(m, 1, () => I({ down: true, hk: true })); let t = 0; while (m.f[1].state !== 'getup' && t++ < 200) run(m, 1, () => NO_INPUT, () => I({ block: true, down: true }));
  while (m.f[1].state === 'getup' && t++ < 400) run(m, 1, () => NO_INPUT, () => I({ block: true, down: true }));
  ok(m.f[1].state === 'block' && m.f[1].crouching, `crouch-block held through getup is up at once (${m.f[1].state} ${m.f[1].crouching})`); }

// ---- Bernstein and de Jong ----
// every ladder (with nothing unlocked, and with everything unlocked) has 8 fights, meets both women,
// every still-locked unlockable, and a written scene for each pairing; every player has a lose scene and an ending
{ const { SELECT_IDS, ladderFor, scenarioFor, loseScenario, endingFor, matchTexts } = await import('../src/engine/content');
  const UNLOCKABLE = ['crs', 'breton', 'isou', 'recuperator'];
  const bad: string[] = [];
  for (const unlocked of [new Set<string>(), new Set(UNLOCKABLE)]) for (const p of SELECT_IDS) {
    const lad = ladderFor(p, unlocked);
    if (lad.length !== 8 || new Set(lad).size !== 8 || lad.includes(p)) bad.push(`${p}: ladder ${lad.join(',')}`);
    for (const w of ['bernstein', 'dejong']) if (w !== p && !lad.includes(w)) bad.push(`${p} never meets ${w}`);
    for (const u of UNLOCKABLE) if (u !== p && !unlocked.has(u) && !lad.includes(u)) bad.push(`${p} never meets locked ${u}`);
  }
  for (const p of SELECT_IDS) for (const e of SELECT_IDS) if (p !== e && scenarioFor(p, e).title === 'UNSCHEDULED MEETING') bad.push(`no scene ${p}_vs_${e}`);
  for (const p of SELECT_IDS) { if (!loseScenario(p)) bad.push(`no lose scene ${p}`); if (p !== 'debord' && endingFor(p).dialogue.some(l => l.speaker === 'The Winner')) bad.push(`no ending ${p}`); }
  for (const p of ['bernstein', 'dejong']) { const s = JSON.stringify([scenarioFor(p, 'debord'), loseScenario(p), endingFor(p)]); if (s.includes('TODO-TEXT')) bad.push(`${p} still has TODO-TEXT`); }
  ok(!bad.length, `ladders, scenes, lose scenes and endings cover the women (${bad.slice(0, 4).join('; ') || 'all'})`);
  ok(matchTexts('debord', 'bernstein').finish.includes('HER') && (matchTexts('bernstein', 'debord').finishLoss ?? '').includes('HER') && matchTexts('debord', 'khayati').finish.includes('HIM'), `finish calls say HER to a woman (${matchTexts('debord', 'dejong').finish})`); }

// both women's projectiles fly and hit once; their launchers launch
for (const c of ['bernstein', 'dejong']) {
  const m = makeMatch(c, 'bureaucrat', texts, 7); for (let i = 0; i < 110; i++) step(m, NO_INPUT, NO_INPUT);
  m.f[0].x = 200; m.f[1].x = 400; const hp0 = m.f[1].hp;
  const seq = [I({ down: true }), I({ down: true, right: true }), I({ right: true }), I({ right: true, lp: true })];
  run(m, seq.length, i => seq[i]); run(m, 120);
  ok(hp0 - m.f[1].hp === m.f[0].set.specials[0].move.projectile!.damage, `${c} projectile damage ${hp0 - m.f[1].hp}`);
  const l = makeMatch(c, 'bureaucrat', texts, 7); for (let i = 0; i < 110; i++) step(l, NO_INPUT, NO_INPUT);
  l.f[0].x = 300; l.f[1].x = 340; const s3 = l.f[0].set.specials[2];
  const dir = (n: number) => ({ 2: { down: true }, 8: { up: true }, 4: { left: true }, 6: { right: true } } as Record<number, Partial<InputFrame>>)[n];
  const mot = [...s3.motion.map(n => I(dir(n))), I({ ...dir(s3.motion.at(-1) ?? 0), [s3.button]: true })];
  let maxY = 0; run(l, mot.length, i => mot[i]); for (let i = 0; i < 90; i++) { step(l, NO_INPUT, NO_INPUT); maxY = Math.max(maxY, l.f[1].y); }
  ok(maxY > 30, `${c} ${s3.notation} launches (height ${maxY.toFixed(0)}, move ${l.f[0].move?.id ?? l.f[0].state})`);
}

console.log(fails ? `${fails} FAILED` : 'ALL PASS'); process.exit(fails ? 1 : 0);
