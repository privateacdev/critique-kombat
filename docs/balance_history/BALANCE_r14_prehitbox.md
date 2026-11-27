# Balance lab report
30000 matches (7500 AI vs AI, 22500 spam-bot), 735 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 51% | 54% | 54% | 53% | 50% | 50% |
| bureaucrat | 51% | 55% | 46% | 46% | 44% | 45% |
| professor | 54% | 57% | 52% | 48% | 49% | 50% |
| maoist | 48% | 63% | 53% | 56% | 51% | 51% |
| debord | 56% | 59% | 57% | 53% | 54% | 53% |

Match length 114 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 13% | 13% | 13% | 11% | 18% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 19% | 19% | 20% | 16% | 21% |
| hp | 0% | 0% | 0% | 0% | 0% |
| throw | 15% | 11% | 13% | 10% | 16% |
| lk | 0% | 0% | 0% | 0% | 0% |
| njk | 0% | 0% | 0% | 0% | 0% |
| hk | 35% | 25% | 37% | 31% | 38% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 0% | 0% | 0% | 0% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 0% | 0% | 0% | 0% | 0% |
| s2 | 0% | 0% | 0% | 0% | 0% |
| ck | 0% | 0% | 0% | 0% | 0% |
| s3 | 0% | 0% | 0% | 0% | 0% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 26412 | 53% | 14% | 12% | 8.0 | 25% | 348 | 7280 |
| throw | 9825 | 100% | 0% | 0% | 13.0 | 15% | 0 | 0 |
| sweep | 19981 | 75% | 3% | 17% | 6.0 | 14% | 1045 | 21 |
| s2 | 16921 | 37% | 24% | 32% | 4.8 | 10% | 1457 | 612 |
| lp | 36584 | 55% | 26% | 7% | 2.2 | 9% | 2149 | 822 |
| lk | 8909 | 88% | 9% | 1% | 6.2 | 6% | 44 | 1 |
| s3 | 11357 | 40% | 34% | 9% | 4.0 | 5% | 1097 | 377 |
| proj | 0 | - | - | - | 42341.0 | 5% | 1148 | 476 |
| hk | 8951 | 47% | 33% | 3% | 4.6 | 5% | 512 | 296 |
| ck | 12177 | 59% | 34% | 5% | 2.4 | 3% | 744 | 35 |
| jk | 13595 | 12% | 5% | 27% | 1.2 | 2% | 460 | 306 |
| hp | 13393 | 8% | 8% | 70% | 0.6 | 1% | 32 | 0 |
| cp | 1102 | 14% | 9% | 46% | 0.4 | 0% | 16 | 0 |
| jp | 30 | 37% | 0% | 63% | 2.9 | 0% | 8 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s1 | 15017 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 25136 | 53% | 14% | 12% | 8.0 | 24% | 325 | 6902 |
| throw | 10005 | 100% | 0% | 0% | 13.0 | 15% | 0 | 0 |
| sweep | 19286 | 75% | 3% | 17% | 6.0 | 14% | 949 | 13 |
| s2 | 24528 | 38% | 26% | 24% | 4.2 | 12% | 2345 | 915 |
| lp | 36667 | 55% | 25% | 7% | 2.2 | 10% | 2147 | 740 |
| lk | 8891 | 88% | 9% | 1% | 6.1 | 6% | 71 | 0 |
| proj | 0 | - | - | - | 45420.0 | 5% | 1096 | 379 |
| hk | 8808 | 46% | 33% | 3% | 4.6 | 5% | 518 | 264 |
| ck | 12164 | 59% | 34% | 4% | 2.4 | 3% | 753 | 22 |
| s3 | 3232 | 56% | 25% | 7% | 7.8 | 3% | 205 | 43 |
| jk | 12862 | 11% | 5% | 29% | 1.1 | 2% | 470 | 260 |
| hp | 14552 | 9% | 8% | 72% | 0.6 | 1% | 31 | 0 |
| cp | 961 | 11% | 9% | 46% | 0.3 | 0% | 17 | 1 |
| jp | 37 | 38% | 0% | 59% | 3.0 | 0% | 7 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s1 | 14099 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 27517 | 56% | 10% | 9% | 8.4 | 27% | 281 | 8744 |
| sweep | 23153 | 75% | 3% | 17% | 6.0 | 16% | 1127 | 16 |
| proj | 0 | - | - | - | 138128.0 | 16% | 3212 | 1407 |
| throw | 8463 | 100% | 0% | 0% | 13.0 | 13% | 0 | 0 |
| lp | 35705 | 54% | 25% | 8% | 2.2 | 9% | 2298 | 988 |
| lk | 9489 | 88% | 9% | 1% | 6.2 | 7% | 64 | 0 |
| hk | 9460 | 47% | 31% | 3% | 4.7 | 5% | 608 | 401 |
| ck | 12662 | 58% | 33% | 5% | 2.3 | 3% | 788 | 43 |
| jk | 16043 | 11% | 5% | 28% | 1.1 | 2% | 601 | 373 |
| s2 | 3424 | 23% | 10% | 18% | 2.7 | 1% | 164 | 100 |
| hp | 6109 | 13% | 11% | 59% | 0.9 | 1% | 20 | 0 |
| jp | 152 | 70% | 3% | 26% | 5.6 | 0% | 18 | 0 |
| cp | 1045 | 11% | 9% | 48% | 0.3 | 0% | 11 | 0 |
| s1 | 42864 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 29212 | 50% | 15% | 11% | 7.5 | 25% | 478 | 7195 |
| sweep | 22074 | 76% | 2% | 16% | 6.1 | 16% | 1004 | 21 |
| throw | 9265 | 100% | 0% | 0% | 13.0 | 14% | 0 | 0 |
| s3 | 26492 | 49% | 15% | 25% | 4.4 | 13% | 2735 | 905 |
| lp | 37023 | 54% | 25% | 7% | 2.2 | 9% | 2124 | 889 |
| lk | 9014 | 88% | 9% | 1% | 6.2 | 6% | 66 | 0 |
| hk | 9205 | 47% | 32% | 3% | 4.7 | 5% | 544 | 306 |
| proj | 0 | - | - | - | 42757.0 | 5% | 1150 | 491 |
| ck | 12934 | 59% | 34% | 4% | 2.4 | 4% | 759 | 26 |
| jk | 13724 | 11% | 5% | 28% | 1.1 | 2% | 473 | 311 |
| hp | 14414 | 10% | 8% | 68% | 0.7 | 1% | 51 | 0 |
| cp | 1156 | 16% | 8% | 46% | 0.5 | 0% | 25 | 0 |
| jp | 38 | 50% | 0% | 47% | 4.0 | 0% | 8 | 0 |
| s1 | 15091 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 27944 | 53% | 10% | 10% | 8.0 | 26% | 349 | 8119 |
| sweep | 22384 | 76% | 3% | 17% | 6.1 | 16% | 1102 | 21 |
| throw | 8988 | 100% | 0% | 0% | 13.0 | 13% | 0 | 0 |
| proj | 0 | - | - | - | 103921.0 | 12% | 2357 | 1129 |
| lp | 36283 | 55% | 25% | 7% | 2.2 | 9% | 2258 | 937 |
| lk | 9674 | 87% | 9% | 1% | 6.1 | 7% | 77 | 1 |
| s2 | 13027 | 26% | 31% | 36% | 3.4 | 5% | 909 | 765 |
| hk | 9393 | 47% | 31% | 3% | 4.7 | 5% | 584 | 308 |
| ck | 12844 | 60% | 33% | 5% | 2.4 | 4% | 824 | 33 |
| jk | 15467 | 11% | 5% | 28% | 1.1 | 2% | 526 | 362 |
| hp | 8038 | 12% | 10% | 62% | 0.8 | 1% | 19 | 0 |
| s3 | 3544 | 14% | 46% | 7% | 1.8 | 1% | 165 | 6 |
| cp | 1096 | 13% | 8% | 49% | 0.4 | 0% | 20 | 1 |
| jp | 51 | 39% | 0% | 57% | 3.1 | 0% | 12 | 0 |
| s1 | 29534 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

## Frame data (advantage assumes the hit lands on the first active frame)
| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |
|---|---|---|---|---|---|---|---|---|---|
| khayati | lp | 4 | 3 | 7 | 4 | 50 | 0 | 4 |  |
| khayati | hp | 6 | 3 | 11 | 7 | 52 | -2 | 3 |  |
| khayati | lk | 6 | 3 | 17 | 7 | 62 | -10 | -4 |  |
| khayati | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| khayati | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| khayati | cp | 4 | 2 | 10 | 3 | 42 | -5 | 0 |  |
| khayati | ck | 5 | 3 | 13 | 4 | 56 | -7 | -2 |  |
| khayati | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| khayati | sweep | 9 | 3 | 24 | 8 | 78 | -16 | KD | trip |
| khayati | jp | 4 | 14 | 0 | 8 | 50 | air | air |  |
| khayati | jk | 5 | 14 | 0 | 10 | 50 | air | air |  |
| khayati | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| khayati | s2 | 8 | 14 | 18 | 13 | 50 | -16 | KD | blowback |
| khayati | s3 | 6 | 14 | 14 | 10 | 54 | -11 | KD | blowback |
| bureaucrat | lp | 4 | 3 | 7 | 4 | 50 | 0 | 4 |  |
| bureaucrat | hp | 6 | 3 | 11 | 7 | 52 | -2 | 3 |  |
| bureaucrat | lk | 6 | 3 | 17 | 7 | 62 | -10 | -4 |  |
| bureaucrat | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| bureaucrat | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| bureaucrat | cp | 4 | 2 | 10 | 3 | 42 | -5 | 0 |  |
| bureaucrat | ck | 5 | 3 | 13 | 4 | 56 | -7 | -2 |  |
| bureaucrat | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| bureaucrat | sweep | 9 | 3 | 24 | 8 | 78 | -16 | KD | trip |
| bureaucrat | jp | 4 | 14 | 0 | 8 | 50 | air | air |  |
| bureaucrat | jk | 5 | 14 | 0 | 10 | 50 | air | air |  |
| bureaucrat | s1 | 14 | 1 | 22 | 10 | proj | -8 | -4 |  |
| bureaucrat | s2 | 9 | 10 | 16 | 11 | 54 | -10 | KD | blowback |
| bureaucrat | s3 | 10 | 10 | 26 | 14 | 54 | -20 | KD | trip |
| professor | lp | 4 | 3 | 7 | 4 | 50 | 0 | 4 |  |
| professor | hp | 6 | 3 | 11 | 7 | 52 | -2 | 3 |  |
| professor | lk | 6 | 3 | 17 | 7 | 62 | -10 | -4 |  |
| professor | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| professor | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| professor | cp | 4 | 2 | 10 | 3 | 42 | -5 | 0 |  |
| professor | ck | 5 | 3 | 13 | 4 | 56 | -7 | -2 |  |
| professor | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| professor | sweep | 9 | 3 | 24 | 8 | 78 | -16 | KD | trip |
| professor | jp | 4 | 14 | 0 | 8 | 50 | air | air |  |
| professor | jk | 5 | 14 | 0 | 10 | 50 | air | air |  |
| professor | s1 | 11 | 1 | 20 | 10 | proj | -6 | -2 |  |
| professor | s2 | 8 | 6 | 22 | 12 | 50 | -12 | KD | launch |
| professor | s3 | 8 | 8 | 30 | 10 | 44 | -22 | KD | launch |
| maoist | lp | 4 | 3 | 7 | 4 | 50 | 0 | 4 |  |
| maoist | hp | 6 | 3 | 11 | 7 | 52 | -2 | 3 |  |
| maoist | lk | 6 | 3 | 17 | 7 | 62 | -10 | -4 |  |
| maoist | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| maoist | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| maoist | cp | 4 | 2 | 10 | 3 | 42 | -5 | 0 |  |
| maoist | ck | 5 | 3 | 13 | 4 | 56 | -7 | -2 |  |
| maoist | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| maoist | sweep | 9 | 3 | 24 | 8 | 78 | -16 | KD | trip |
| maoist | jp | 4 | 14 | 0 | 8 | 50 | air | air |  |
| maoist | jk | 5 | 14 | 0 | 10 | 50 | air | air |  |
| maoist | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| maoist | s2 | 10 | 1 | 22 | 8 | proj | -8 | -4 |  |
| maoist | s3 | 6 | 20 | 16 | 9 | 50 | -20 | KD | blowback |
| debord | lp | 4 | 3 | 7 | 4 | 50 | 0 | 4 |  |
| debord | hp | 6 | 3 | 11 | 7 | 52 | -2 | 3 |  |
| debord | lk | 6 | 3 | 17 | 7 | 62 | -10 | -4 |  |
| debord | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| debord | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| debord | cp | 4 | 2 | 10 | 3 | 42 | -5 | 0 |  |
| debord | ck | 5 | 3 | 13 | 4 | 56 | -7 | -2 |  |
| debord | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| debord | sweep | 9 | 3 | 24 | 8 | 78 | -16 | KD | trip |
| debord | jp | 4 | 14 | 0 | 8 | 50 | air | air |  |
| debord | jk | 5 | 14 | 0 | 10 | 50 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 48 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 24048, 2: 5026, 3: 653, 4: 251, 5: 22

## Anomalies
None.
