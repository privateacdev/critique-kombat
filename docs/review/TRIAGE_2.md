# Outside review 2: triage

Files in this folder: `outsider_brief_2.md`, `standard_2.md`, `outsider_review_2.md` (raw, unedited), `outsider_check_2.txt`.

**Findings check:** `FINDINGS CHECK: 27 problem(s), 24 quote(s) not found`. All 24 "not found" quotes were confirmed word for word by grep (the "paragraph start" rule is built for prose). The other three: the reader's note "(roster entries only, lines 1855-2751)" after the assets.ts path, which the parser read as part of the path; and package.json, which the session added to the check's file list (the reader quoted it, and grep finds the quote there). No new reader was run.
**Ran the work:** yes. `npm test` passed, plus the five included scripts, plus five scripts of the reader's own (/private/tmp/sos_review2/).

**Reader's summary:** "A browser parody of Mortal Kombat 3 in which Situationist figures and their enemies… climb an eight-fight ladder with a bonus stage that smashes an arcade cabinet as the commodity and a Debord boss."

## Strengths (keep)
- Round cap, timer, KO-stays-down; requirements 5, 9, 13, 15, 16, 17, 18 met; projectile art matches boxes.
- The habit model: run-in throw, wall zoning, tip-range crouch kick, tip-range roundhouse and run-in sweep win 0-13%.
- Flows: finish call, finisher, combo titles and WINS call follow the round winner; every pairing has a scene.
- Lines named: "There is no such thing as situationism…", Thesis 191, the Lautréamont line, "Words work…", "Statistics only…", "It varies with the post.", the Professor's move names, the endings ("ONE MEMBERSHIP AT A TIME").
- Pixel text throughout; most dated claims check out (list in the review).

## Compared with review 1
| Review 1 finding | Review 2 |
|---|---|
| 1 away+HK spam 100% | not raised again; reader's tip-range roundhouse bot 0-13% |
| 2 jab spam 100% | not raised again; spam_ladder max 25% |
| 3 jump-in HK / fireball | not raised again; projspam fireball max 13% |
| 4 tests at wrong levels | spam tests not raised again; raised again for character balance (balance.ts still at 0.6) |
| 5 block not throwable | not raised again; test "toward + jab throws a blocking opponent" passes |
| 6 D,U specials | not raised again; D,U lag 0-2 tests pass. New: F,F gap of 3 frames |
| 7 hitstop taps merged | not raised again; freeze-tap test passes. New: chains drop at 6/8-frame tapping |
| 8 pause list keys | not raised again. New: "D" for Down reads as the D key |
| 9 crouch block drawn standing | not raised again |
| 10 facing after throw | not raised again; reader tested a wall throw |
| 11 finisher props distorted | not raised again |
| 12 Debord large portrait | not raised again; reader did not open it |
| 13 housekeeping | not raised again; new stale comments |
| Jo: shared ending | not raised again; endings named a strength |
| Jo: move names | raised again for Bureaucrat, Khayati, Maoist and combo titles; Professor's now a strength |
| Jo: meter | raised again: the select card still named a meter |
| Jo: hitbox stretching | raised again (F) |
| Jo: rotated cabinet | raised again (unsure) |
| Jo: wordmark, default difficulty, neutral jump, cross-up, Space | not raised again |

Review 2 found about as many problems as review 1 (14 failures and 1 missing, against 13 fixes), but narrower: no single button wins any more; the wins come from two-part patterns.

## Fix
1. Turtle and uppercut wins 60-100% (Professor, Breton) (req 6). [fork]
2. Great Leap repeated wins Maoist's first fight 85-90% (req 6). [fork]
3. One hit then block to time-out wins 85-95% (Professor) (req 6). [fork]
4. Corner throw/sweep alternation 88-100% (P, req 6). [fork]
5. Professor's jump kick connects 18/45 (req 3, 7). [fork]
6. Isou's crouch ducks nearly every projectile (req 7). [fork]
7. Advertised strings drop at 6-8-frame tapping (req 8). [fork]
8. Novice first fight 37% (Professor) to 93%; balance checked only at 0.6 (req 5, 7). [fork]
9. spam_ladder header overstates coverage. [fork]
10. tests/ not type-checked. [fork]
11. Landing lag after a jump attack cancellable on frame 1 (req 2). Fixed, cf34366; tests "jump-in landing lag is not cancelled by a jab", "the jab comes out after the landing lag".
12. F,F fails with 4+ neutral frames between taps (req 8). Fixed, cf34366: 8 frames for a repeated direction; tests at gaps 2, 5, 8.
13. "D+HP" reads as the D key; arrows not on the pre-fight panel (req 8). Fixed, cf34366: arrow glyphs for directions on both lists, an arrow-key row on the panel.
14. Select card names a meter that does nothing. Fixed, cf34366: line removed.
15. Khayati's archetype "Ungrateful Student" (req 10). Fixed, cf34366: "Pamphleteer".
16. Saved settings can crash startup. Fixed, cf34366: guarded reads, difficulty clamped at 0.
17. Stale comments (moves.ts, game.ts). Fixed, cf34366.
18. Pause list puts specials first, all white (P). Fixed, cf34366: basics first and bright.

## Jo's call
- Reviewer: melee boxes "follow rules and depart from the drawn limb by design" (req 3). Session: deliberate, so every character can hit a standing body and pass over a crouch.
- Reviewer (convention): "in MK2 and MK3 the sweep is Back+LK".
- Reviewer (convention): "one shared input and range for all nine finishers".
- Reviewer: "the front kick is 4 frames negative even on a clean hit".
- Reviewer (convention): the boss "has the third-lowest health… MK bosses fight with advantages"; Debord's own ladder ends on Khayati.
- Reviewer: "the lose screen depends only on the player's character, never on who beat them".
- Text (reviewer unsure): "We sent your Politburo a telegram in May." ("your" conflates the Soviet party and the PCF); "THE PHOTOGRAPH NOW SHOWS A POTTED PLANT…"; "THE STUDY WAS NEVER PUBLISHED…"; "Then I move we proceed to heavy grappling…"; "THE COMRADE'S DEATH WAS NOT ON THE AGENDA…"; "QUESTION 1: ON A SCALE OF 1 TO 5…"; "That explains why he sent them all to the countryside." ("does not follow"); "NOBODY WAS EXCLUDED FROM THAT." ("weak button"); "The Minister does not read the small print…"; "Then you are an internal…".
- Move names (reviewer unsure): Bureaucrat normals "generic party-meeting puns"; Khayati's "Low Theory", "Raise the Dues", "Below Contempt", "Bursar's Ankle"; Maoist's moves "about Chinese Maoism… not the French pro-Chinese milieu"; combo titles for the CRS, Recuperator and Professor "generic".
- Look (reviewer unsure): the rotated wreck and the slanted static clip antialias; the logo at about 0.23x and portraits at 0.5-0.78x drop rows unevenly.
- Reviewer: the Maoist's mugshot cap and the sprites' recoloured wide hat differ in shape (req 14).
- Reviewer: no hint how the "?" slots unlock. Session: you asked for no "beat the ladder" text.

## Drop
None.

## Routes still needed
- Citation check of the history claims (cite-audit or quotecheck), `/effort high`. The reader could not verify the tomato date, the UJC(ml) wording on May 10, the 2019 Pompidou retrospective, and the 1972 dissolution membership.
- Jo's playtest for what only shows on screen.

## Could not verify
The reader's line: "anything that is only visible on screen…; MK2 and MK3 reference numbers for jump height, airtime, input windows, sweep input…; whether a typical human double-tap exceeds 3 neutral frames…" Both writer and reader are Claude.

## Results of fixes 1-10 (b87cc7f, a263ac8; 8 seeds per cell, about ±10 points)
1. Turtle and uppercut: 60-100% → 0-13%.
2. Great Leap loop: 85-100% → 0% (leaping specials stop on contact, recovery 16 → 24, CPU predicts short loops).
3. Block to time-out: 85-100% → 0% (CPU presses from 50 s when behind, throws blockers). Also fixed: block held through getup now counts on the first standing frame (new test).
4. Corner throw/sweep: 88-100% → 0%.
5. Professor jump kick: 18/45 → 41/45 (a04-a06 kick frames).
6. Isou crouch: minimum crouch height 70.
7. Strings: 16 drops → 0 at every tap rate from 6 to 12 frames (chains.ts).
8. CPU vs CPU at -1.0: 43-59% (was 31-74%). Novice first fight on STUDENT: Professor 50% (below the 60% target), Bureaucrat 60, Maoist 70, CRS 73, Isou 77, Debord 83, Khayati 87, Breton 90, Recuperator 90 (last three above 85%).
9. Reviewer's scripts in tests/ (patterns, first_fight, matrix, mech). Every pattern at most 25% per cell, except run-in throw as the Professor at 38% in one cell.
10. tsconfig.tests.json; npm test type-checks tests/.
Stand-ins: novice 71% STUDENT first fight, 41% boss; casual 91% / 73%.
Pre-fight panel checked on screen: fits above the dialogue box with 8 px rows.
