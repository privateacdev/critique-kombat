# Balance lab report
20000 matches (5000 AI vs AI, 15000 spam-bot), 617 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 52% | 55% | 52% | 52% | 46% | 47% |
| bureaucrat | 58% | 53% | 57% | 53% | 49% | 51% |
| professor | 57% | 44% | 60% | 49% | 52% | 48% |
| maoist | 63% | 45% | 61% | 54% | 47% | 51% |
| debord | 55% | 63% | 51% | 55% | 53% | 53% |

Match length 133 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 21% | 20% | 25% | 28% | 38% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 38% | 38% | 50% | 40% | 52% |
| hp | 0% | 0% | 0% | 0% | 0% |
| throw | 0% | 0% | 0% | 0% | 0% |
| lk | 0% | 0% | 0% | 0% | 0% |
| njk | 100% | 100% | 100% | 100% | 100% |
| hk | 34% | 41% | 37% | 33% | 50% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 0% | 0% | 0% | 0% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 0% | 0% | 0% | 0% | 0% |
| s2 | 0% | 0% | 0% | 0% | 0% |
| ck | 100% | 100% | 100% | 100% | 100% |
| s3 | 1% | 0% | 31% | 0% | 0% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 20629 | 70% | 2% | 25% | 5.6 | 21% | 494 | 9 |
| uppercut | 20401 | 29% | 13% | 21% | 4.4 | 17% | 140 | 2353 |
| s2 | 11699 | 45% | 29% | 19% | 5.4 | 12% | 1349 | 568 |
| throw | 4722 | 100% | 0% | 0% | 13.0 | 11% | 0 | 0 |
| hk | 10443 | 49% | 33% | 6% | 4.9 | 9% | 557 | 146 |
| s3 | 8702 | 39% | 39% | 8% | 3.9 | 6% | 713 | 117 |
| jk | 8509 | 33% | 28% | 23% | 3.3 | 5% | 524 | 183 |
| lp | 24845 | 28% | 18% | 41% | 1.1 | 5% | 889 | 555 |
| ck | 15675 | 44% | 27% | 17% | 1.8 | 5% | 730 | 61 |
| proj | 0 | - | - | - | 24705.0 | 5% | 708 | 375 |
| lk | 3609 | 47% | 15% | 20% | 3.3 | 2% | 45 | 1 |
| hp | 12882 | 10% | 4% | 76% | 0.7 | 2% | 13 | 0 |
| cp | 1498 | 15% | 7% | 50% | 0.5 | 0% | 23 | 0 |
| jp | 33 | 39% | 0% | 61% | 3.2 | 0% | 9 | 0 |
| s1 | 9161 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 20973 | 69% | 2% | 25% | 5.6 | 21% | 528 | 19 |
| uppercut | 20268 | 29% | 12% | 21% | 4.3 | 16% | 151 | 2341 |
| s2 | 16971 | 43% | 30% | 16% | 4.7 | 14% | 1765 | 564 |
| throw | 4530 | 100% | 0% | 0% | 13.0 | 11% | 0 | 0 |
| hk | 10955 | 49% | 33% | 7% | 4.9 | 10% | 551 | 131 |
| jk | 8535 | 33% | 28% | 24% | 3.3 | 5% | 515 | 165 |
| lp | 24770 | 27% | 18% | 41% | 1.1 | 5% | 877 | 577 |
| ck | 15598 | 43% | 28% | 17% | 1.7 | 5% | 713 | 55 |
| s3 | 4035 | 48% | 34% | 8% | 6.7 | 5% | 253 | 61 |
| proj | 0 | - | - | - | 26510.0 | 5% | 623 | 323 |
| lk | 3584 | 45% | 16% | 21% | 3.1 | 2% | 32 | 3 |
| hp | 13291 | 9% | 4% | 78% | 0.6 | 2% | 14 | 0 |
| cp | 1586 | 13% | 7% | 53% | 0.4 | 0% | 25 | 0 |
| jp | 22 | 32% | 0% | 68% | 2.5 | 0% | 6 | 0 |
| s1 | 9098 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 25275 | 69% | 2% | 26% | 5.5 | 25% | 665 | 12 |
| uppercut | 26584 | 26% | 9% | 21% | 4.0 | 19% | 144 | 3060 |
| proj | 0 | - | - | - | 82010.0 | 15% | 2132 | 995 |
| hk | 11877 | 50% | 32% | 7% | 5.0 | 11% | 571 | 168 |
| throw | 3666 | 100% | 0% | 0% | 13.0 | 9% | 0 | 0 |
| jk | 10464 | 33% | 29% | 22% | 3.3 | 6% | 639 | 206 |
| ck | 17206 | 44% | 26% | 18% | 1.8 | 6% | 761 | 62 |
| lp | 25547 | 25% | 15% | 46% | 1.0 | 5% | 944 | 789 |
| lk | 4119 | 45% | 16% | 21% | 3.2 | 2% | 49 | 0 |
| hp | 8038 | 13% | 5% | 72% | 0.9 | 1% | 12 | 0 |
| s2 | 2546 | 11% | 9% | 29% | 1.3 | 1% | 64 | 6 |
| cp | 1754 | 13% | 7% | 54% | 0.4 | 0% | 18 | 0 |
| jp | 112 | 40% | 11% | 26% | 3.2 | 0% | 16 | 0 |
| s1 | 26986 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 23561 | 72% | 2% | 23% | 5.7 | 24% | 554 | 14 |
| uppercut | 23847 | 26% | 10% | 21% | 3.9 | 17% | 168 | 2550 |
| s3 | 19383 | 46% | 32% | 13% | 4.1 | 14% | 2045 | 578 |
| hk | 11676 | 49% | 34% | 6% | 4.9 | 10% | 613 | 172 |
| throw | 4140 | 100% | 0% | 0% | 13.0 | 10% | 0 | 0 |
| ck | 16792 | 45% | 27% | 16% | 1.8 | 5% | 766 | 51 |
| jk | 8685 | 33% | 29% | 23% | 3.3 | 5% | 496 | 180 |
| lp | 26027 | 26% | 17% | 42% | 1.1 | 5% | 975 | 629 |
| proj | 0 | - | - | - | 26379.0 | 5% | 761 | 387 |
| lk | 3901 | 46% | 16% | 21% | 3.3 | 2% | 39 | 0 |
| hp | 13535 | 11% | 4% | 76% | 0.7 | 2% | 27 | 0 |
| cp | 1769 | 19% | 7% | 48% | 0.6 | 0% | 28 | 0 |
| jp | 35 | 20% | 9% | 69% | 1.6 | 0% | 3 | 0 |
| s1 | 9700 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 23870 | 69% | 2% | 25% | 5.5 | 23% | 621 | 21 |
| uppercut | 26196 | 25% | 9% | 22% | 4.0 | 19% | 163 | 2775 |
| throw | 4216 | 100% | 0% | 0% | 14.0 | 10% | 0 | 0 |
| hk | 11619 | 49% | 32% | 6% | 4.9 | 10% | 596 | 182 |
| proj | 0 | - | - | - | 52220.0 | 9% | 1327 | 651 |
| s2 | 9654 | 36% | 39% | 17% | 4.7 | 8% | 879 | 732 |
| jk | 9891 | 32% | 29% | 24% | 3.2 | 6% | 565 | 200 |
| ck | 16776 | 44% | 26% | 17% | 1.8 | 5% | 799 | 65 |
| lp | 25611 | 25% | 16% | 45% | 1.0 | 5% | 932 | 674 |
| lk | 4088 | 44% | 15% | 22% | 3.1 | 2% | 52 | 3 |
| hp | 9528 | 12% | 5% | 73% | 0.9 | 1% | 11 | 0 |
| s3 | 3021 | 16% | 48% | 7% | 2.1 | 1% | 184 | 6 |
| cp | 1691 | 15% | 6% | 51% | 0.5 | 0% | 25 | 0 |
| jp | 29 | 41% | 7% | 48% | 3.3 | 0% | 5 | 0 |
| s1 | 16817 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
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
| khayati | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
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
| bureaucrat | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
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
| professor | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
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
| maoist | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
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
| debord | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| debord | uppercut | 8 | 3 | 28 | 16 | 34 | -14 | KD | launch |
| debord | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| debord | jp | 4 | 14 | 0 | 8 | 44 | air | air |  |
| debord | jk | 5 | 14 | 0 | 10 | 56 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 48 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 17502, 2: 1510, 3: 825, 4: 162, 5: 1

## Anomalies
None.
