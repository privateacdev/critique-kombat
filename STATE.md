# Society of the Smacktacle: De-Tournament: where we are (Nov 27, 2026)

**Base:** branch `rebuild`, commit 733aa30 (37 commits, none pushed). The rebuild replaces the Dec 2025 game on `main` (live at critique-kombat.vercel.app, repo privateacdev/critique-kombat, public). Branch `bugfix-nov26` keeps the first fixes and the logo work, and the rebuild supersedes it.

Run: `npx vite --port 5179 --strictPort` → http://localhost:5179/. Test: `npm test` (type-checks src and tests, then tests/sim.test.ts). Balance labs live in tests/ (first_fight.ts at 300 seeds by default, patterns.ts, matrix.ts, balance.ts, spam_ladder.ts, projspam.ts, chains.ts).

## Jo's rulings (Nov 26-27, 2026)
- "just keep finding and fixing all of it for me -- i didn't even finish dev, but i know you can!!"
- "also evaluate the graphics, etc, and fix anything that would make it feel even more SI or MK"
- "yeah its ok if you want to rip from other games or rip from SI -- it's all abandonware at this point" (session practice so far: no new MK or commercial assets beyond those already in the repo)
- "let's also get rid of LLM design quirks like how it renders text/boxes/lines, etc"; "well ofc the default style is MK itself..."
- Logo: keep the classic '68 truncheon cop and the title; "it needs to look at home w/ these games, not some poor amateurish thing". In-game screens use only the SOS wordmark.
- "the game itself has barely working physics, attacks, etc, that are nothing like the original - i think it bascially needs to be rebuilt from the bottom up"
- "all of the printed text, animations, boxes, etc, don't have the pixelated quality they need"
- "sim it a million times and pay attention what's working and not, e.g. hit boxes, sizes of things, moves that are too weak or too powerful -- everything"
- "im finding it very difficult!!" → difficulty shown as a number like 1/3, changed with left/right on the title screen.
- "maybe print the keys, perhaps even some basic combo moves, on the convo screen?"
- Debord stays a "?" until unlocked, with no "beat the ladder" text. New four characters playable once unlocked, 3x3 grid.
- Portraits: MS Paint redraws for the new four; Maoist hat green; Khayati aviator shades; Professor glasses about 20°, white shirt, black jacket, red tie along the laced strap, big F.
- Toasty: "don't make it too hard to get!"
- Review 1: "1-6 yes, please fix based on those - and the other 13 fixes you notes". Debord: "wine glass needs to be bigger and i had given him a cigarette not a pipe".
- Run meter: "oh ok yeah label it."
- "yes please enroll a fable rewriter helper" (review 2 text); "yes please fix these too" (Professor first-fight balance, run-in throw).
- Standing session rules: no push to GitHub or Vercel without Jo's explicit OK; every download needs an OK; test in Claude's own browser tabs, never Jo's tab or its localStorage.

## Done this session
- Engine rebuilt (src/engine/sim.ts, ai.ts, moves.ts, boxes.gen.ts, sprites.ts, render.ts, font.ts), game flow in game.ts, text in content.ts, src/narrative.ts, src/narrative_new.ts. See `git log rebuild` for each step.
- Two outside reviews: docs/review/ (briefs, standards, raw reviews, checks, TRIAGE_1.md, TRIAGE_2.md). Both triage fix lists are done. Text rewrites: docs/TEXT_REWRITE.md, docs/review/TEXT_REWRITE_2.md.
- Balance at 733aa30: every novice STUDENT first fight 60-85% at 300 seeds (Professor HP 131); every pattern bot at most 15% per cell; CPU vs CPU 40-60%; chains 0 drops. Balance history in docs/BALANCE*.md.

## Open
- Jo's calls from review 2 (docs/review/TRIAGE_2.md, "Jo's call"): hitbox stretching; sweep on Back+LK; one shared finisher input; front kick frame data; boss advantages; lose screens that depend only on the player; rotated cabinet and logo scaling; Maoist cap shape (mugshot against sprite); unlock hint; Bureaucrat's large portrait unedited; Maoist specials "Little Red Book" and "Rightist's Cap".
- Citation check of the history claims, at `/effort high`: Marty 1952 or Jan 1953; Sanguinetti expelled from France July 1971; Rector Bayen's name; the BAPU closure; "policeman and priest" order; plus review 1 and 2 items (TRIAGE_2.md "Routes still needed").
- Jo's playtest: the new longer dialogue lines (82-113 chars) haven't been seen on screen.
- Push and redeploy: waits on Jo's OK. Claude's proposal (unconfirmed): merge `rebuild` into `main` after the playtest.

## Next step
Jo playtests the rebuild at http://localhost:5179/ and rules on the TRIAGE_2 "Jo's call" list; then the citation check at `/effort high`.
