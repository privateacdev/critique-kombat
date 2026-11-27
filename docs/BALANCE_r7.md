# Balance lab report
19000 matches (5000 AI vs AI, 14000 spam-bot), 585 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 60% | 45% | 68% | 33% | 52% | 47% |
| bureaucrat | 54% | 51% | 70% | 36% | 54% | 52% |
| professor | 42% | 30% | 50% | 26% | 38% | 35% |
| maoist | 73% | 65% | 80% | 56% | 65% | 65% |
| debord | 60% | 57% | 64% | 40% | 56% | 51% |

Match length 130 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 92% | 96% | 96% | 94% | 99% |
| hp | 0% | 0% | 0% | 0% | 0% |
| throw | 0% | 1% | 0% | 0% | 0% |
| hk | 46% | 47% | 48% | 41% | 55% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 100% | 91% | 100% | 100% | 100% |
| s3 | 3% | 0% | 73% | 0% | 0% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 97% | 97% | 97% | 98% | 98% |
| lk | 43% | 43% | 42% | 47% | 58% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 0% | 0% | 0% | 0% |
| s2 | 0% | 0% | 0% | 0% | 0% |
| ck | 100% | 100% | 100% | 100% | 100% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 17764 | 66% | 1% | 26% | 5.3 | 17% | 546 | 7 |
| throw | 6704 | 100% | 0% | 0% | 13.0 | 16% | 0 | 0 |
| s2 | 11966 | 46% | 28% | 18% | 5.5 | 12% | 1408 | 589 |
| uppercut | 18670 | 23% | 8% | 29% | 3.4 | 11% | 400 | 274 |
| hk | 10882 | 47% | 35% | 7% | 4.7 | 9% | 586 | 150 |
| ck | 17654 | 62% | 6% | 19% | 2.5 | 8% | 1384 | 32 |
| jk | 8498 | 42% | 33% | 15% | 4.2 | 6% | 540 | 184 |
| s3 | 8615 | 41% | 38% | 6% | 4.1 | 6% | 809 | 99 |
| lp | 26162 | 27% | 18% | 41% | 1.1 | 5% | 878 | 480 |
| proj | 0 | - | - | - | 25281.0 | 5% | 658 | 373 |
| lk | 4480 | 42% | 9% | 27% | 3.0 | 2% | 79 | 1 |
| hp | 11684 | 11% | 4% | 75% | 0.8 | 2% | 22 | 1 |
| cp | 2364 | 13% | 6% | 65% | 0.4 | 0% | 58 | 2 |
| jp | 19 | 37% | 16% | 47% | 2.9 | 0% | 0 | 0 |
| s1 | 9374 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 17619 | 66% | 1% | 26% | 5.3 | 17% | 569 | 12 |
| throw | 6266 | 100% | 0% | 0% | 13.0 | 15% | 0 | 0 |
| s2 | 16615 | 45% | 30% | 14% | 4.9 | 15% | 1940 | 589 |
| uppercut | 18214 | 22% | 7% | 30% | 3.3 | 11% | 382 | 200 |
| hk | 10956 | 48% | 34% | 6% | 4.8 | 10% | 596 | 136 |
| ck | 18181 | 62% | 7% | 19% | 2.5 | 8% | 1395 | 24 |
| jk | 8416 | 42% | 33% | 15% | 4.2 | 6% | 497 | 160 |
| lp | 26304 | 27% | 18% | 41% | 1.1 | 5% | 899 | 557 |
| s3 | 3973 | 49% | 34% | 7% | 6.8 | 5% | 240 | 42 |
| proj | 0 | - | - | - | 26740.0 | 5% | 578 | 326 |
| lk | 4632 | 41% | 10% | 27% | 2.9 | 2% | 65 | 4 |
| hp | 12152 | 11% | 4% | 76% | 0.7 | 2% | 22 | 0 |
| cp | 2632 | 12% | 8% | 64% | 0.4 | 0% | 58 | 1 |
| jp | 25 | 28% | 12% | 60% | 2.2 | 0% | 0 | 0 |
| s1 | 9078 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 21927 | 66% | 1% | 26% | 5.3 | 22% | 735 | 14 |
| throw | 5851 | 100% | 0% | 0% | 13.0 | 14% | 0 | 0 |
| proj | 0 | - | - | - | 69408.0 | 13% | 2142 | 1120 |
| uppercut | 23957 | 18% | 5% | 33% | 2.7 | 12% | 402 | 360 |
| hk | 12521 | 48% | 33% | 7% | 4.8 | 11% | 694 | 196 |
| ck | 20531 | 61% | 6% | 20% | 2.4 | 9% | 1622 | 37 |
| jk | 10570 | 42% | 33% | 15% | 4.2 | 8% | 653 | 214 |
| lp | 26828 | 24% | 15% | 46% | 1.0 | 5% | 980 | 646 |
| lk | 5232 | 40% | 8% | 29% | 2.8 | 3% | 69 | 3 |
| hp | 6207 | 16% | 5% | 69% | 1.1 | 1% | 10 | 0 |
| s2 | 2582 | 13% | 10% | 31% | 1.3 | 1% | 71 | 11 |
| cp | 2844 | 11% | 6% | 68% | 0.3 | 0% | 55 | 0 |
| jp | 123 | 55% | 22% | 20% | 4.4 | 0% | 3 | 0 |
| s1 | 27313 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 20971 | 69% | 1% | 24% | 5.5 | 20% | 598 | 9 |
| s3 | 19024 | 47% | 32% | 14% | 5.2 | 17% | 2155 | 589 |
| throw | 5332 | 100% | 0% | 0% | 13.0 | 12% | 0 | 0 |
| uppercut | 21485 | 20% | 6% | 29% | 3.0 | 11% | 391 | 335 |
| hk | 11311 | 48% | 34% | 6% | 4.8 | 10% | 629 | 125 |
| ck | 19514 | 63% | 6% | 18% | 2.5 | 9% | 1463 | 26 |
| jk | 8588 | 42% | 33% | 15% | 4.2 | 6% | 520 | 167 |
| proj | 0 | - | - | - | 26798.0 | 5% | 721 | 359 |
| lp | 25982 | 25% | 17% | 43% | 1.0 | 5% | 865 | 536 |
| lk | 5338 | 48% | 8% | 24% | 3.4 | 3% | 91 | 1 |
| hp | 12671 | 11% | 5% | 75% | 0.8 | 2% | 23 | 0 |
| cp | 2907 | 20% | 6% | 59% | 0.6 | 0% | 57 | 0 |
| jp | 20 | 15% | 20% | 65% | 1.2 | 0% | 0 | 0 |
| s1 | 9680 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s2 | 8 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 20964 | 66% | 1% | 26% | 5.3 | 19% | 726 | 16 |
| throw | 6256 | 100% | 0% | 0% | 14.0 | 15% | 0 | 0 |
| uppercut | 23998 | 18% | 5% | 33% | 2.8 | 12% | 379 | 298 |
| hk | 11882 | 48% | 33% | 7% | 4.8 | 10% | 603 | 154 |
| proj | 0 | - | - | - | 54379.0 | 10% | 1276 | 606 |
| ck | 19881 | 61% | 6% | 19% | 2.5 | 9% | 1569 | 32 |
| s2 | 9403 | 37% | 39% | 16% | 4.8 | 8% | 882 | 780 |
| jk | 9824 | 41% | 33% | 16% | 4.1 | 7% | 597 | 203 |
| lp | 27057 | 25% | 16% | 45% | 1.0 | 5% | 909 | 618 |
| lk | 4934 | 40% | 8% | 30% | 2.8 | 2% | 69 | 7 |
| hp | 7919 | 14% | 5% | 71% | 1.0 | 1% | 21 | 0 |
| s3 | 2994 | 16% | 50% | 6% | 2.0 | 1% | 179 | 16 |
| cp | 2697 | 11% | 7% | 68% | 0.3 | 0% | 58 | 1 |
| jp | 27 | 26% | 7% | 67% | 2.1 | 0% | 0 | 0 |
| s1 | 16789 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

## Frame data (advantage assumes the hit lands on the first active frame)
| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |
|---|---|---|---|---|---|---|---|---|---|
| khayati | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| khayati | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| khayati | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| khayati | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| khayati | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| khayati | cp | 4 | 2 | 8 | 3 | 44 | -2 | 2 |  |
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
| bureaucrat | cp | 4 | 2 | 8 | 3 | 44 | -2 | 2 |  |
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
| professor | cp | 4 | 2 | 8 | 3 | 44 | -2 | 2 |  |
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
| maoist | cp | 4 | 2 | 8 | 3 | 44 | -2 | 2 |  |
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
| debord | cp | 4 | 2 | 8 | 3 | 44 | -2 | 2 |  |
| debord | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| debord | uppercut | 8 | 3 | 28 | 16 | 34 | -14 | KD | launch |
| debord | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| debord | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| debord | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 48 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 16487, 2: 1246, 3: 1014, 4: 250, 5: 3

## Anomalies
None.
