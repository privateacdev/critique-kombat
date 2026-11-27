# Balance lab report
20000 matches (5000 AI vs AI, 15000 spam-bot), 628 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 53% | 58% | 45% | 46% | 46% | 46% |
| bureaucrat | 61% | 60% | 59% | 52% | 52% | 49% |
| professor | 48% | 46% | 52% | 38% | 51% | 46% |
| maoist | 68% | 62% | 61% | 50% | 57% | 56% |
| debord | 58% | 63% | 55% | 50% | 51% | 52% |

Match length 134 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 25% | 18% | 28% | 23% | 41% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 45% | 39% | 45% | 34% | 50% |
| hp | 0% | 0% | 0% | 0% | 0% |
| throw | 0% | 0% | 0% | 0% | 1% |
| lk | 0% | 0% | 1% | 0% | 1% |
| njk | 100% | 100% | 100% | 100% | 100% |
| hk | 39% | 44% | 43% | 40% | 49% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 0% | 0% | 0% | 0% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 0% | 0% | 0% | 0% | 0% |
| s2 | 0% | 0% | 0% | 0% | 0% |
| ck | 99% | 100% | 100% | 100% | 100% |
| s3 | 0% | 0% | 63% | 0% | 0% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 24013 | 73% | 1% | 22% | 5.8 | 26% | 395 | 7 |
| uppercut | 20369 | 27% | 13% | 24% | 4.0 | 15% | 120 | 1838 |
| s2 | 11582 | 45% | 29% | 19% | 5.4 | 11% | 1318 | 592 |
| throw | 4424 | 100% | 0% | 0% | 13.0 | 11% | 0 | 0 |
| hk | 10775 | 49% | 34% | 7% | 4.9 | 10% | 542 | 144 |
| s3 | 8850 | 39% | 38% | 11% | 3.9 | 6% | 706 | 91 |
| jk | 8139 | 37% | 19% | 27% | 3.7 | 5% | 608 | 189 |
| lp | 24895 | 26% | 17% | 47% | 1.1 | 5% | 937 | 578 |
| proj | 0 | - | - | - | 22725.0 | 4% | 642 | 343 |
| lk | 4818 | 46% | 15% | 21% | 3.3 | 3% | 54 | 2 |
| ck | 15267 | 19% | 13% | 35% | 0.8 | 2% | 331 | 31 |
| hp | 13295 | 10% | 4% | 76% | 0.7 | 2% | 16 | 0 |
| cp | 1790 | 12% | 6% | 58% | 0.4 | 0% | 12 | 2 |
| jp | 23 | 39% | 4% | 57% | 3.1 | 0% | 6 | 0 |
| s1 | 9032 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 23837 | 73% | 1% | 22% | 5.8 | 26% | 421 | 7 |
| uppercut | 19797 | 27% | 12% | 24% | 4.0 | 15% | 136 | 1853 |
| s2 | 15975 | 42% | 30% | 17% | 4.6 | 14% | 1648 | 524 |
| hk | 11104 | 49% | 34% | 7% | 4.9 | 10% | 530 | 145 |
| throw | 4044 | 100% | 0% | 0% | 13.0 | 10% | 0 | 0 |
| jk | 7942 | 36% | 19% | 27% | 3.6 | 5% | 571 | 178 |
| s3 | 4114 | 48% | 34% | 8% | 6.7 | 5% | 245 | 57 |
| lp | 24507 | 25% | 16% | 49% | 1.0 | 5% | 925 | 571 |
| proj | 0 | - | - | - | 24850.0 | 5% | 655 | 275 |
| lk | 4717 | 46% | 16% | 20% | 3.2 | 3% | 45 | 0 |
| ck | 15026 | 18% | 13% | 36% | 0.7 | 2% | 327 | 40 |
| hp | 13499 | 10% | 4% | 78% | 0.7 | 2% | 19 | 0 |
| cp | 1930 | 12% | 7% | 57% | 0.3 | 0% | 20 | 1 |
| jp | 32 | 41% | 0% | 59% | 3.3 | 0% | 10 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s1 | 8756 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 29144 | 72% | 1% | 23% | 5.8 | 31% | 565 | 9 |
| uppercut | 26359 | 24% | 9% | 26% | 3.6 | 18% | 168 | 2412 |
| proj | 0 | - | - | - | 75530.0 | 14% | 1969 | 1022 |
| hk | 12411 | 51% | 31% | 7% | 5.1 | 12% | 636 | 160 |
| throw | 3235 | 100% | 0% | 0% | 13.0 | 8% | 0 | 0 |
| jk | 9630 | 37% | 18% | 26% | 3.7 | 7% | 665 | 207 |
| lp | 25181 | 22% | 14% | 54% | 0.9 | 4% | 923 | 757 |
| lk | 5310 | 45% | 16% | 21% | 3.1 | 3% | 44 | 1 |
| ck | 16963 | 16% | 12% | 38% | 0.6 | 2% | 292 | 47 |
| hp | 8547 | 14% | 4% | 72% | 1.0 | 2% | 8 | 0 |
| s2 | 2523 | 11% | 8% | 33% | 1.3 | 1% | 68 | 7 |
| cp | 2165 | 11% | 5% | 59% | 0.3 | 0% | 18 | 0 |
| jp | 95 | 48% | 9% | 24% | 3.9 | 0% | 21 | 0 |
| s1 | 25660 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 26915 | 74% | 1% | 22% | 5.9 | 28% | 442 | 8 |
| s3 | 18587 | 56% | 20% | 14% | 5.1 | 17% | 1969 | 567 |
| uppercut | 23732 | 24% | 10% | 23% | 3.6 | 15% | 146 | 1983 |
| hk | 11759 | 48% | 33% | 8% | 4.8 | 10% | 570 | 152 |
| throw | 3715 | 100% | 0% | 0% | 13.0 | 9% | 0 | 0 |
| jk | 8163 | 37% | 19% | 26% | 3.7 | 5% | 562 | 187 |
| lp | 25651 | 25% | 16% | 51% | 1.0 | 4% | 953 | 568 |
| proj | 0 | - | - | - | 23490.0 | 4% | 687 | 332 |
| lk | 4990 | 46% | 15% | 22% | 3.2 | 3% | 54 | 0 |
| ck | 16218 | 18% | 13% | 36% | 0.7 | 2% | 375 | 44 |
| hp | 15073 | 10% | 4% | 76% | 0.7 | 2% | 27 | 0 |
| cp | 2065 | 13% | 6% | 58% | 0.4 | 0% | 19 | 1 |
| jp | 32 | 22% | 0% | 78% | 1.8 | 0% | 6 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s1 | 9056 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 27261 | 73% | 2% | 22% | 5.8 | 29% | 486 | 6 |
| uppercut | 26280 | 22% | 9% | 27% | 3.6 | 17% | 184 | 2236 |
| hk | 11898 | 49% | 33% | 8% | 4.9 | 11% | 593 | 173 |
| throw | 3674 | 100% | 0% | 0% | 14.0 | 9% | 0 | 0 |
| proj | 0 | - | - | - | 45109.0 | 8% | 1183 | 610 |
| s2 | 9110 | 37% | 40% | 16% | 4.8 | 8% | 835 | 739 |
| jk | 9140 | 36% | 18% | 28% | 3.6 | 6% | 658 | 217 |
| lp | 25224 | 23% | 15% | 52% | 0.9 | 4% | 936 | 638 |
| lk | 5091 | 45% | 15% | 22% | 3.2 | 3% | 50 | 1 |
| ck | 16541 | 17% | 12% | 37% | 0.7 | 2% | 333 | 26 |
| hp | 9952 | 12% | 4% | 73% | 0.8 | 2% | 7 | 0 |
| s3 | 2765 | 14% | 49% | 8% | 1.8 | 1% | 124 | 9 |
| cp | 2102 | 10% | 5% | 59% | 0.3 | 0% | 21 | 0 |
| jp | 41 | 44% | 0% | 54% | 3.5 | 0% | 13 | 0 |
| s1 | 15564 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

## Frame data (advantage assumes the hit lands on the first active frame)
| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |
|---|---|---|---|---|---|---|---|---|---|
| khayati | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| khayati | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| khayati | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| khayati | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| khayati | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| khayati | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
| khayati | ck | 5 | 3 | 13 | 4 | 48 | -7 | -2 |  |
| khayati | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| khayati | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| khayati | jp | 4 | 14 | 0 | 8 | 44 | air | air |  |
| khayati | jk | 5 | 14 | 0 | 10 | 56 | air | air |  |
| khayati | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| khayati | s2 | 8 | 14 | 18 | 12 | 50 | -16 | KD | blowback |
| khayati | s3 | 6 | 14 | 14 | 10 | 54 | -11 | KD | blowback |
| bureaucrat | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| bureaucrat | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| bureaucrat | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| bureaucrat | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| bureaucrat | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| bureaucrat | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
| bureaucrat | ck | 5 | 3 | 13 | 4 | 48 | -7 | -2 |  |
| bureaucrat | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| bureaucrat | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| bureaucrat | jp | 4 | 14 | 0 | 8 | 44 | air | air |  |
| bureaucrat | jk | 5 | 14 | 0 | 10 | 56 | air | air |  |
| bureaucrat | s1 | 14 | 1 | 22 | 10 | proj | -8 | -4 |  |
| bureaucrat | s2 | 9 | 10 | 16 | 11 | 54 | -10 | KD | blowback |
| bureaucrat | s3 | 10 | 10 | 26 | 14 | 54 | -20 | KD | trip |
| professor | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| professor | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| professor | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| professor | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| professor | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| professor | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
| professor | ck | 5 | 3 | 13 | 4 | 48 | -7 | -2 |  |
| professor | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| professor | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| professor | jp | 4 | 14 | 0 | 8 | 44 | air | air |  |
| professor | jk | 5 | 14 | 0 | 10 | 56 | air | air |  |
| professor | s1 | 11 | 1 | 20 | 10 | proj | -6 | -2 |  |
| professor | s2 | 8 | 6 | 22 | 12 | 50 | -12 | KD | launch |
| professor | s3 | 8 | 8 | 30 | 10 | 44 | -22 | KD | launch |
| maoist | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| maoist | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| maoist | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| maoist | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| maoist | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| maoist | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
| maoist | ck | 5 | 3 | 13 | 4 | 48 | -7 | -2 |  |
| maoist | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| maoist | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| maoist | jp | 4 | 14 | 0 | 8 | 44 | air | air |  |
| maoist | jk | 5 | 14 | 0 | 10 | 56 | air | air |  |
| maoist | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| maoist | s2 | 10 | 1 | 22 | 10 | proj | -8 | -4 |  |
| maoist | s3 | 6 | 20 | 16 | 9 | 50 | -20 | KD | blowback |
| debord | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| debord | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| debord | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| debord | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| debord | roundhouse | 11 | 4 | 20 | 14 | 64 | -10 | KD | blowback |
| debord | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
| debord | ck | 5 | 3 | 13 | 4 | 48 | -7 | -2 |  |
| debord | uppercut | 8 | 3 | 28 | 16 | 34 | -14 | KD | launch |
| debord | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| debord | jp | 4 | 14 | 0 | 8 | 44 | air | air |  |
| debord | jk | 5 | 14 | 0 | 10 | 56 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 48 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 17245, 2: 1734, 3: 843, 4: 177, 5: 1

## Anomalies
None.
