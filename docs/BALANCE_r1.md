# Balance lab report
19000 matches (5000 AI vs AI, 14000 spam-bot), 252 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 47% | 36% | 78% | 46% | 9% | 42% |
| bureaucrat | 75% | 44% | 93% | 61% | 29% | 59% |
| professor | 20% | 17% | 52% | 15% | 5% | 20% |
| maoist | 60% | 39% | 89% | 48% | 22% | 51% |
| debord | 91% | 73% | 96% | 82% | 47% | 78% |

Match length 95 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 100% | 100% | 100% | 100% | 100% |
| hp | 100% | 100% | 100% | 100% | 100% |
| throw | 100% | 100% | 100% | 100% | 100% |
| hk | 100% | 100% | 99% | 100% | 100% |
| s1 | 19% | 13% | 21% | 22% | 38% |
| cp | 26% | 46% | 31% | 28% | 78% |
| s3 | 0% | 57% | 89% | 8% | 100% |
| lp | 4% | 7% | 3% | 3% | 17% |
| sweep | 99% | 100% | 100% | 100% | 100% |
| lk | 100% | 100% | 100% | 100% | 100% |
| jumpin | 2% | 3% | 1% | 1% | 4% |
| roundhouse | 100% | 100% | 98% | 99% | 100% |
| s2 | 37% | 3% | 75% | 28% | 67% |
| ck | 100% | 100% | 100% | 100% | 100% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 20763 | 31% | 7% | 52% | 4.6 | 19% | 762 | 633 |
| s2 | 10476 | 53% | 14% | 22% | 6.4 | 13% | 973 | 635 |
| sweep | 16085 | 45% | 10% | 36% | 3.6 | 12% | 959 | 28 |
| jk | 9784 | 55% | 11% | 23% | 5.5 | 11% | 670 | 439 |
| throw | 3511 | 100% | 0% | 0% | 13.0 | 9% | 0 | 0 |
| hk | 8934 | 41% | 19% | 25% | 4.1 | 7% | 455 | 289 |
| s3 | 6727 | 53% | 16% | 16% | 5.3 | 7% | 665 | 197 |
| ck | 13496 | 65% | 8% | 24% | 2.6 | 7% | 1243 | 43 |
| proj | 0 | - | - | - | 31004.0 | 6% | 399 | 415 |
| hp | 8948 | 30% | 9% | 51% | 2.1 | 4% | 286 | 112 |
| lp | 16194 | 29% | 8% | 52% | 1.2 | 4% | 650 | 785 |
| lk | 2964 | 27% | 2% | 61% | 1.9 | 1% | 139 | 126 |
| s1 | 7939 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 21175 | 31% | 7% | 51% | 4.9 | 19% | 845 | 703 |
| sweep | 16381 | 46% | 10% | 36% | 4.1 | 12% | 926 | 17 |
| s2 | 10453 | 51% | 14% | 23% | 6.1 | 12% | 911 | 597 |
| jk | 9793 | 55% | 12% | 22% | 6.0 | 11% | 645 | 403 |
| s3 | 6570 | 53% | 20% | 9% | 7.4 | 9% | 404 | 59 |
| throw | 3399 | 100% | 0% | 0% | 14.0 | 9% | 0 | 0 |
| hk | 8656 | 42% | 21% | 23% | 4.6 | 7% | 443 | 284 |
| ck | 13721 | 67% | 8% | 22% | 2.7 | 7% | 1256 | 60 |
| proj | 0 | - | - | - | 29950.0 | 5% | 309 | 345 |
| hp | 8661 | 31% | 9% | 49% | 2.5 | 4% | 294 | 126 |
| lp | 15215 | 31% | 9% | 48% | 1.2 | 3% | 618 | 740 |
| lk | 3302 | 28% | 2% | 59% | 2.2 | 1% | 169 | 180 |
| s1 | 7783 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 20530 | 30% | 7% | 53% | 4.2 | 20% | 744 | 661 |
| jk | 12478 | 56% | 13% | 20% | 5.6 | 16% | 854 | 519 |
| sweep | 16649 | 46% | 10% | 35% | 3.7 | 14% | 1031 | 24 |
| throw | 3131 | 100% | 0% | 0% | 12.0 | 9% | 0 | 0 |
| ck | 13091 | 69% | 8% | 19% | 2.8 | 8% | 1222 | 39 |
| hk | 8244 | 43% | 20% | 21% | 4.3 | 8% | 445 | 314 |
| proj | 0 | - | - | - | 32485.0 | 8% | 483 | 454 |
| s2 | 12234 | 18% | 0% | 62% | 2.0 | 6% | 313 | 637 |
| lp | 14552 | 32% | 9% | 46% | 1.3 | 4% | 655 | 854 |
| hp | 7704 | 33% | 10% | 47% | 2.3 | 4% | 233 | 122 |
| lk | 3928 | 27% | 1% | 59% | 1.9 | 2% | 193 | 203 |
| jp | 1513 | 34% | 6% | 52% | 2.7 | 1% | 36 | 31 |
| s3 | 246 | 42% | 10% | 33% | 5.0 | 0% | 12 | 8 |
| s1 | 8881 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| proj | 0 | - | - | - | 94690.0 | 18% | 1149 | 1324 |
| uppercut | 21944 | 28% | 6% | 54% | 4.3 | 18% | 797 | 663 |
| jk | 11377 | 56% | 12% | 20% | 5.6 | 12% | 779 | 465 |
| sweep | 16890 | 47% | 10% | 35% | 3.7 | 12% | 1092 | 32 |
| s3 | 6514 | 58% | 19% | 8% | 6.9 | 9% | 697 | 215 |
| throw | 3043 | 100% | 0% | 0% | 13.0 | 8% | 0 | 0 |
| ck | 14019 | 70% | 8% | 19% | 2.8 | 7% | 1272 | 52 |
| hk | 8756 | 43% | 21% | 20% | 4.3 | 7% | 496 | 328 |
| lp | 15918 | 31% | 9% | 48% | 1.2 | 4% | 652 | 822 |
| hp | 7970 | 33% | 9% | 47% | 2.3 | 4% | 272 | 104 |
| lk | 3697 | 25% | 1% | 64% | 1.8 | 1% | 168 | 154 |
| s2 | 10238 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| s1 | 10348 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 21053 | 30% | 6% | 53% | 5.0 | 19% | 742 | 622 |
| s2 | 11258 | 50% | 14% | 26% | 6.5 | 13% | 790 | 762 |
| sweep | 16309 | 46% | 10% | 36% | 4.1 | 12% | 1006 | 27 |
| jk | 10318 | 52% | 12% | 24% | 5.7 | 11% | 646 | 392 |
| throw | 3337 | 100% | 0% | 0% | 15.0 | 9% | 0 | 0 |
| hk | 9107 | 40% | 19% | 26% | 4.3 | 7% | 430 | 280 |
| proj | 0 | - | - | - | 39057.0 | 7% | 499 | 473 |
| s3 | 6788 | 35% | 24% | 12% | 5.7 | 7% | 387 | 105 |
| ck | 13731 | 66% | 8% | 24% | 2.6 | 6% | 1242 | 45 |
| hp | 9144 | 31% | 8% | 50% | 2.5 | 4% | 268 | 141 |
| lp | 16199 | 30% | 8% | 51% | 1.2 | 3% | 664 | 736 |
| lk | 3286 | 26% | 1% | 64% | 2.1 | 1% | 160 | 132 |
| s1 | 8761 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

## Frame data (advantage assumes the hit lands on the first active frame)
| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |
|---|---|---|---|---|---|---|---|---|---|
| khayati | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| khayati | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| khayati | lk | 6 | 4 | 12 | 7 | 58 | -5 | 0 |  |
| khayati | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| khayati | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| khayati | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| khayati | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| khayati | uppercut | 7 | 4 | 26 | 15 | 42 | -13 | KD | launch |
| khayati | sweep | 8 | 4 | 22 | 8 | 68 | -13 | KD | trip |
| khayati | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| khayati | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| khayati | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| khayati | s2 | 8 | 14 | 18 | 12 | 50 | -16 | KD | blowback |
| khayati | s3 | 6 | 18 | 20 | 10 | 54 | -22 | -15 |  |
| bureaucrat | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| bureaucrat | hp | 6 | 3 | 11 | 8 | 54 | -2 | 3 |  |
| bureaucrat | lk | 6 | 4 | 12 | 8 | 58 | -5 | 0 |  |
| bureaucrat | hk | 8 | 4 | 15 | 11 | 62 | -6 | -1 |  |
| bureaucrat | roundhouse | 11 | 4 | 20 | 14 | 64 | -10 | KD | blowback |
| bureaucrat | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| bureaucrat | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| bureaucrat | uppercut | 7 | 4 | 26 | 16 | 42 | -13 | KD | launch |
| bureaucrat | sweep | 8 | 4 | 22 | 9 | 68 | -13 | KD | trip |
| bureaucrat | jp | 4 | 30 | 0 | 9 | 44 | air | air |  |
| bureaucrat | jk | 5 | 30 | 0 | 11 | 56 | air | air |  |
| bureaucrat | s1 | 14 | 1 | 22 | 10 | proj | -8 | -4 |  |
| bureaucrat | s2 | 9 | 12 | 22 | 12 | 54 | -18 | -11 |  |
| bureaucrat | s3 | 10 | 10 | 26 | 14 | 54 | -20 | KD | trip |
| professor | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| professor | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| professor | lk | 6 | 4 | 12 | 7 | 58 | -5 | 0 |  |
| professor | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| professor | roundhouse | 11 | 4 | 20 | 12 | 64 | -10 | KD | blowback |
| professor | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| professor | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| professor | uppercut | 7 | 4 | 26 | 14 | 42 | -13 | KD | launch |
| professor | sweep | 8 | 4 | 22 | 8 | 68 | -13 | KD | trip |
| professor | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| professor | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| professor | s1 | 11 | 1 | 20 | 8 | proj | -6 | -2 |  |
| professor | s2 | 8 | 16 | 22 | 11 | 60 | -22 | -15 |  |
| professor | s3 | 6 | 10 | 26 | 12 | 44 | -20 | KD | launch |
| maoist | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| maoist | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| maoist | lk | 6 | 4 | 12 | 7 | 58 | -5 | 0 |  |
| maoist | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| maoist | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| maoist | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| maoist | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| maoist | uppercut | 7 | 4 | 26 | 15 | 42 | -13 | KD | launch |
| maoist | sweep | 8 | 4 | 22 | 8 | 68 | -13 | KD | trip |
| maoist | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| maoist | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| maoist | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| maoist | s2 | 10 | 1 | 22 | 10 | proj | -8 | -4 |  |
| maoist | s3 | 6 | 20 | 18 | 12 | 50 | -22 | -15 |  |
| debord | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| debord | hp | 6 | 3 | 11 | 8 | 54 | -2 | 3 |  |
| debord | lk | 6 | 4 | 12 | 8 | 58 | -5 | 0 |  |
| debord | hk | 8 | 4 | 15 | 11 | 62 | -6 | -1 |  |
| debord | roundhouse | 11 | 4 | 20 | 15 | 64 | -10 | KD | blowback |
| debord | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| debord | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| debord | uppercut | 7 | 4 | 26 | 17 | 42 | -13 | KD | launch |
| debord | sweep | 8 | 4 | 22 | 9 | 68 | -13 | KD | trip |
| debord | jp | 4 | 30 | 0 | 9 | 44 | air | air |  |
| debord | jk | 5 | 30 | 0 | 11 | 56 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 16 | 60 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 12526, 2: 5010, 3: 994, 4: 464, 5: 6

## Anomalies
- **bodies overlapping**: 280 frames (e.g. dizzy/idle gap 0.0)
