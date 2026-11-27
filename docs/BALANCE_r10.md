# Balance lab report
19000 matches (5000 AI vs AI, 14000 spam-bot), 651 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 56% | 52% | 69% | 35% | 42% | 46% |
| bureaucrat | 56% | 54% | 65% | 38% | 49% | 49% |
| professor | 45% | 37% | 51% | 21% | 40% | 35% |
| maoist | 75% | 73% | 84% | 55% | 77% | 68% |
| debord | 65% | 59% | 71% | 36% | 52% | 52% |

Match length 133 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 27% | 26% | 19% | 23% | 45% |
| hp | 0% | 0% | 0% | 0% | 0% |
| throw | 0% | 0% | 0% | 0% | 0% |
| hk | 38% | 36% | 38% | 37% | 51% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 74% | 71% | 76% | 71% | 83% |
| s3 | 0% | 0% | 81% | 1% | 0% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 29% | 30% | 27% | 29% | 32% |
| lk | 0% | 0% | 0% | 0% | 0% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 0% | 0% | 0% | 0% |
| s2 | 0% | 0% | 0% | 0% | 0% |
| ck | 100% | 100% | 100% | 100% | 100% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 20932 | 69% | 2% | 24% | 5.6 | 21% | 588 | 9 |
| throw | 6570 | 100% | 0% | 0% | 13.0 | 16% | 0 | 0 |
| s2 | 11787 | 46% | 29% | 18% | 5.5 | 12% | 1396 | 536 |
| uppercut | 18458 | 20% | 14% | 24% | 2.9 | 10% | 189 | 267 |
| hk | 11084 | 48% | 34% | 6% | 4.8 | 10% | 553 | 125 |
| s3 | 8969 | 40% | 39% | 7% | 4.0 | 7% | 790 | 106 |
| jk | 8518 | 41% | 34% | 16% | 4.1 | 6% | 543 | 168 |
| lp | 26744 | 29% | 19% | 39% | 1.1 | 6% | 945 | 487 |
| ck | 16183 | 45% | 27% | 15% | 1.8 | 5% | 774 | 22 |
| proj | 0 | - | - | - | 24786.0 | 5% | 667 | 359 |
| hp | 12811 | 10% | 5% | 75% | 0.7 | 2% | 19 | 0 |
| lk | 2757 | 43% | 8% | 28% | 3.0 | 2% | 33 | 2 |
| cp | 1668 | 13% | 8% | 51% | 0.4 | 0% | 25 | 1 |
| jp | 24 | 25% | 8% | 67% | 2.0 | 0% | 0 | 0 |
| s1 | 9192 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 20754 | 69% | 2% | 24% | 5.5 | 21% | 506 | 7 |
| s2 | 16821 | 44% | 30% | 14% | 4.9 | 15% | 1893 | 533 |
| throw | 6207 | 100% | 0% | 0% | 13.0 | 15% | 0 | 0 |
| hk | 11348 | 48% | 34% | 6% | 4.8 | 10% | 583 | 150 |
| uppercut | 17975 | 19% | 13% | 24% | 2.9 | 10% | 156 | 228 |
| jk | 8337 | 40% | 34% | 16% | 4.0 | 6% | 475 | 175 |
| lp | 26245 | 28% | 19% | 40% | 1.1 | 5% | 911 | 528 |
| ck | 16519 | 44% | 28% | 15% | 1.8 | 5% | 810 | 32 |
| s3 | 4176 | 48% | 34% | 7% | 6.8 | 5% | 230 | 45 |
| proj | 0 | - | - | - | 26280.0 | 5% | 647 | 339 |
| hp | 13112 | 10% | 5% | 77% | 0.7 | 2% | 25 | 0 |
| lk | 2881 | 40% | 8% | 26% | 2.8 | 1% | 27 | 2 |
| cp | 1620 | 14% | 9% | 51% | 0.4 | 0% | 19 | 0 |
| jp | 28 | 39% | 0% | 61% | 3.1 | 0% | 0 | 0 |
| s1 | 9070 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 25229 | 69% | 2% | 24% | 5.6 | 26% | 696 | 15 |
| throw | 5974 | 100% | 0% | 0% | 13.0 | 15% | 0 | 0 |
| proj | 0 | - | - | - | 68000.0 | 13% | 2196 | 1108 |
| hk | 12558 | 49% | 32% | 6% | 4.9 | 12% | 700 | 170 |
| uppercut | 23078 | 17% | 9% | 24% | 2.5 | 11% | 198 | 313 |
| jk | 10418 | 40% | 34% | 15% | 4.0 | 8% | 637 | 193 |
| ck | 18077 | 44% | 27% | 16% | 1.8 | 6% | 831 | 38 |
| lp | 26986 | 26% | 16% | 43% | 1.0 | 5% | 977 | 633 |
| lk | 3047 | 40% | 8% | 29% | 2.8 | 2% | 42 | 2 |
| hp | 7618 | 15% | 5% | 69% | 1.0 | 2% | 12 | 0 |
| s2 | 2805 | 13% | 9% | 29% | 1.3 | 1% | 87 | 10 |
| cp | 1911 | 12% | 8% | 51% | 0.4 | 0% | 12 | 1 |
| jp | 123 | 52% | 20% | 27% | 4.2 | 0% | 5 | 2 |
| s1 | 27010 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 24943 | 73% | 2% | 21% | 5.9 | 26% | 507 | 9 |
| s3 | 19353 | 46% | 33% | 15% | 5.0 | 17% | 2008 | 581 |
| throw | 5413 | 100% | 0% | 0% | 13.0 | 12% | 0 | 0 |
| hk | 11660 | 48% | 34% | 6% | 4.8 | 10% | 639 | 161 |
| uppercut | 21831 | 17% | 10% | 24% | 2.5 | 10% | 197 | 337 |
| jk | 8524 | 41% | 34% | 15% | 4.1 | 6% | 553 | 181 |
| ck | 17563 | 47% | 27% | 15% | 1.9 | 6% | 817 | 39 |
| lp | 25947 | 25% | 18% | 42% | 1.0 | 5% | 873 | 527 |
| proj | 0 | - | - | - | 25560.0 | 5% | 672 | 351 |
| hp | 14067 | 11% | 5% | 75% | 0.8 | 2% | 27 | 0 |
| lk | 3213 | 46% | 8% | 25% | 3.2 | 2% | 41 | 1 |
| cp | 1887 | 23% | 7% | 47% | 0.7 | 0% | 29 | 1 |
| jp | 23 | 26% | 9% | 65% | 2.1 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s1 | 9501 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 24282 | 70% | 2% | 24% | 5.6 | 24% | 658 | 7 |
| throw | 6211 | 100% | 0% | 0% | 14.0 | 15% | 0 | 0 |
| hk | 12186 | 49% | 32% | 6% | 4.9 | 11% | 668 | 178 |
| uppercut | 23384 | 15% | 9% | 24% | 2.5 | 10% | 204 | 334 |
| proj | 0 | - | - | - | 54160.0 | 10% | 1414 | 643 |
| s2 | 9380 | 38% | 40% | 15% | 4.9 | 8% | 873 | 740 |
| jk | 9711 | 40% | 34% | 16% | 4.0 | 7% | 634 | 212 |
| ck | 17980 | 44% | 26% | 16% | 1.8 | 6% | 870 | 32 |
| lp | 27140 | 26% | 17% | 42% | 1.1 | 5% | 967 | 591 |
| hp | 9079 | 14% | 5% | 71% | 1.0 | 2% | 10 | 0 |
| lk | 3093 | 40% | 8% | 29% | 2.8 | 2% | 38 | 1 |
| s3 | 3288 | 17% | 48% | 6% | 2.2 | 1% | 187 | 12 |
| cp | 1863 | 13% | 6% | 53% | 0.4 | 0% | 15 | 0 |
| jp | 33 | 39% | 6% | 55% | 3.2 | 0% | 0 | 0 |
| s1 | 17008 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

## Frame data (advantage assumes the hit lands on the first active frame)
| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |
|---|---|---|---|---|---|---|---|---|---|
| khayati | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| khayati | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| khayati | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| khayati | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| khayati | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| khayati | cp | 4 | 2 | 10 | 3 | 44 | -4 | 0 |  |
| khayati | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| khayati | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| khayati | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| khayati | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| khayati | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| khayati | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| khayati | s2 | 8 | 14 | 18 | 12 | 50 | -16 | KD | blowback |
| khayati | s3 | 6 | 14 | 14 | 10 | 54 | -11 | KD | blowback |
| bureaucrat | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| bureaucrat | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| bureaucrat | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| bureaucrat | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| bureaucrat | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| bureaucrat | cp | 4 | 2 | 10 | 3 | 44 | -4 | 0 |  |
| bureaucrat | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| bureaucrat | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| bureaucrat | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| bureaucrat | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| bureaucrat | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| bureaucrat | s1 | 14 | 1 | 22 | 10 | proj | -8 | -4 |  |
| bureaucrat | s2 | 9 | 10 | 16 | 11 | 54 | -10 | KD | blowback |
| bureaucrat | s3 | 10 | 10 | 26 | 14 | 54 | -20 | KD | trip |
| professor | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| professor | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| professor | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| professor | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| professor | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| professor | cp | 4 | 2 | 10 | 3 | 44 | -4 | 0 |  |
| professor | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| professor | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| professor | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| professor | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| professor | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| professor | s1 | 11 | 1 | 20 | 8 | proj | -6 | -2 |  |
| professor | s2 | 8 | 6 | 22 | 10 | 50 | -12 | KD | launch |
| professor | s3 | 8 | 8 | 30 | 10 | 44 | -22 | KD | launch |
| maoist | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| maoist | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| maoist | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| maoist | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| maoist | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| maoist | cp | 4 | 2 | 10 | 3 | 44 | -4 | 0 |  |
| maoist | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| maoist | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| maoist | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| maoist | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| maoist | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| maoist | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| maoist | s2 | 10 | 1 | 22 | 10 | proj | -8 | -4 |  |
| maoist | s3 | 6 | 20 | 12 | 11 | 50 | -16 | KD | blowback |
| debord | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| debord | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| debord | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| debord | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| debord | roundhouse | 11 | 4 | 20 | 14 | 64 | -10 | KD | blowback |
| debord | cp | 4 | 2 | 10 | 3 | 44 | -4 | 0 |  |
| debord | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| debord | uppercut | 8 | 3 | 28 | 16 | 34 | -14 | KD | launch |
| debord | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| debord | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| debord | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 48 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 16851, 2: 1143, 3: 846, 4: 160

## Anomalies
None.
