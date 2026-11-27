Work: a browser fighting game (TypeScript, React host, canvas rendering) with its tests and simulation scripts. Files:
/Users/caitloaner/Downloads/critique-kombat/src/engine/sim.ts
/Users/caitloaner/Downloads/critique-kombat/src/engine/difficulty.ts
/Users/caitloaner/Downloads/critique-kombat/src/engine/moves.ts
/Users/caitloaner/Downloads/critique-kombat/src/engine/ai.ts
/Users/caitloaner/Downloads/critique-kombat/src/engine/game.ts
/Users/caitloaner/Downloads/critique-kombat/src/engine/render.ts
/Users/caitloaner/Downloads/critique-kombat/src/engine/sprites.ts
/Users/caitloaner/Downloads/critique-kombat/src/engine/content.ts
/Users/caitloaner/Downloads/critique-kombat/src/engine/font.ts
/Users/caitloaner/Downloads/critique-kombat/src/engine/GameView.tsx
/Users/caitloaner/Downloads/critique-kombat/src/engine/boxes.gen.ts
/Users/caitloaner/Downloads/critique-kombat/src/engine/audit.ts
/Users/caitloaner/Downloads/critique-kombat/src/narrative.ts
/Users/caitloaner/Downloads/critique-kombat/src/narrative_new.ts
/Users/caitloaner/Downloads/critique-kombat/src/main.tsx
/Users/caitloaner/Downloads/critique-kombat/tests/sim.test.ts
/Users/caitloaner/Downloads/critique-kombat/tests/balance.ts
/Users/caitloaner/Downloads/critique-kombat/tests/difficulty.ts
/Users/caitloaner/Downloads/critique-kombat/tests/projspam.ts
/Users/caitloaner/Downloads/critique-kombat/tests/chains.ts
/Users/caitloaner/Downloads/critique-kombat/tests/combos.ts
/Users/caitloaner/Downloads/critique-kombat/tests/spam_ladder.ts
Sprite and art paths referenced by the code are under /Users/caitloaner/Downloads/critique-kombat/public/assets/ (/Users/caitloaner/Downloads/critique-kombat/src/assets.ts holds the sprite frame tables; read it only as needed, it is long).

Reader: a player who knows 1990s arcade fighting games (Mortal Kombat 2 and 3) and has some knowledge of the Situationist International. Check the needs the standard states for such a player; do not role-play a person.

Standard: /private/tmp/claude-503/-Users-caitloaner/a9a48ee2-18f3-43c4-89d7-f4934373da7d/scratchpad/standard_2.md

Run:
npm test   (working directory /Users/caitloaner/Downloads/critique-kombat/package.json) [ok: the run command names the project folder]
npx tsx /Users/caitloaner/Downloads/critique-kombat/tests/projspam.ts
npx tsx /Users/caitloaner/Downloads/critique-kombat/tests/difficulty.ts -1.3 -0.92 -1.05 -0.58
npx tsx /Users/caitloaner/Downloads/critique-kombat/tests/spam_ladder.ts
npx tsx /Users/caitloaner/Downloads/critique-kombat/tests/chains.ts
The simulation in /Users/caitloaner/Downloads/critique-kombat/src/engine/sim.ts is pure TypeScript and can be driven from a script with npx tsx (makeMatch, step) together with /Users/caitloaner/Downloads/critique-kombat/src/engine/ai.ts (makeAI, aiInput), so behavior can be tested by playing scripted inputs. A browser is not available; what can only be seen on screen goes under "could not verify". Do not start or stop any server. Use only the files listed and the standard; do not read the docs/ folder, git history, or /Users/caitloaner/Downloads/critique-kombat/src/App.tsx.

Questions:
1. Do the tests pass and does the type check pass?
2. For each requirement in the standard, does the code meet it? Cite file and line.
3. Do the mechanics follow the arcade conventions in requirement 1 and 2: input reading (motions, buffers, throws), frame data (startup, active, recovery, hitstun, blockstun), juggles, pushback, wakeup, the finisher window? Where do they depart, and does any departure break play?
4. Write your own scripted player in a scratch file outside the repo, under /private/tmp/sos_review2/ and test requirement 6 with strategies the included scripts do not try (other single moves, jump-in loops, corner pressure, a specific special per character). Can any simple repeated pattern beat the CPU at the lowest and middle ladder levels defined in /Users/caitloaner/Downloads/critique-kombat/src/engine/difficulty.ts (DIFFICULTY)?
5. Can a non-expert win the first fight on the easiest setting, and is anything in the first minutes (title, select, controls, move list) unclear to a new player?
6. In /Users/caitloaner/Downloads/critique-kombat/src/narrative.ts, /Users/caitloaner/Downloads/critique-kombat/src/narrative_new.ts, /Users/caitloaner/Downloads/critique-kombat/src/engine/content.ts and the move names in /Users/caitloaner/Downloads/critique-kombat/src/engine/moves.ts: which lines are generic rather than SI-specific, which historical claims or quotations look wrong or doubtful, and which jokes fall flat? Quote them.
7. Do the win, loss, finisher, lose-screen and ending flows in /Users/caitloaner/Downloads/critique-kombat/src/engine/game.ts and /Users/caitloaner/Downloads/critique-kombat/src/engine/sim.ts address the right party for every playable character, including the four added CPU opponents when played?
8. Does any drawing code produce non-pixel output (gradients, rounded or blurred shapes, smoothed scaling, system fonts) contrary to requirement 12?
9. Are there bugs: crashes, states a fighter can get stuck in, unlock or save logic errors, input that is lost, anything that leaves a match unfinishable?
10. What else in the work falls short of the standard?
