# Balance lab report
19000 matches (5000 AI vs AI, 14000 spam-bot), 585 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 58% | 52% | 51% | 35% | 42% | 44% |
| bureaucrat | 54% | 53% | 59% | 38% | 49% | 47% |
| professor | 61% | 61% | 48% | 30% | 57% | 47% |
| maoist | 66% | 65% | 75% | 56% | 67% | 63% |
| debord | 64% | 56% | 56% | 42% | 53% | 50% |

Match length 136 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 27% | 29% | 27% | 23% | 47% |
| hp | 0% | 0% | 0% | 0% | 0% |
| throw | 0% | 0% | 0% | 0% | 1% |
| hk | 37% | 40% | 40% | 32% | 49% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 0% | 0% | 0% | 0% | 0% |
| s3 | 1% | 0% | 75% | 0% | 0% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 30% | 25% | 31% | 28% | 31% |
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
| sweep | 21221 | 69% | 2% | 24% | 5.5 | 21% | 576 | 15 |
| throw | 6558 | 100% | 0% | 0% | 13.0 | 15% | 0 | 0 |
| s2 | 12007 | 46% | 29% | 18% | 5.5 | 12% | 1430 | 577 |
| hk | 11386 | 48% | 34% | 6% | 4.8 | 10% | 589 | 150 |
| uppercut | 18440 | 20% | 13% | 24% | 2.9 | 10% | 196 | 255 |
| s3 | 8991 | 40% | 39% | 8% | 4.0 | 6% | 774 | 106 |
| jk | 8627 | 40% | 35% | 16% | 4.0 | 6% | 527 | 185 |
| lp | 27080 | 29% | 19% | 39% | 1.1 | 6% | 967 | 534 |
| ck | 16565 | 45% | 27% | 15% | 1.8 | 5% | 777 | 34 |
| proj | 0 | - | - | - | 25821.0 | 5% | 717 | 360 |
| hp | 12881 | 10% | 4% | 76% | 0.7 | 2% | 27 | 0 |
| lk | 2861 | 43% | 8% | 26% | 3.0 | 2% | 36 | 1 |
| cp | 1670 | 15% | 8% | 50% | 0.5 | 0% | 25 | 0 |
| jp | 30 | 23% | 0% | 77% | 1.9 | 0% | 0 | 0 |
| s1 | 9381 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 20911 | 69% | 2% | 24% | 5.6 | 21% | 491 | 15 |
| s2 | 16787 | 44% | 30% | 14% | 4.9 | 15% | 1871 | 549 |
| throw | 6237 | 100% | 0% | 0% | 13.0 | 15% | 0 | 0 |
| hk | 11539 | 48% | 34% | 6% | 4.8 | 10% | 594 | 146 |
| uppercut | 18097 | 19% | 13% | 24% | 2.9 | 9% | 157 | 247 |
| jk | 8480 | 41% | 34% | 15% | 4.1 | 6% | 509 | 174 |
| lp | 26513 | 28% | 19% | 40% | 1.1 | 5% | 946 | 529 |
| ck | 16653 | 44% | 28% | 16% | 1.8 | 5% | 845 | 30 |
| s3 | 4232 | 48% | 34% | 7% | 6.7 | 5% | 228 | 52 |
| proj | 0 | - | - | - | 27300.0 | 5% | 662 | 343 |
| hp | 13221 | 10% | 5% | 77% | 0.7 | 2% | 26 | 0 |
| lk | 2891 | 41% | 9% | 26% | 2.9 | 1% | 27 | 1 |
| cp | 1715 | 15% | 8% | 50% | 0.4 | 0% | 33 | 2 |
| jp | 24 | 42% | 4% | 54% | 3.3 | 0% | 0 | 0 |
| s1 | 9247 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 26249 | 69% | 2% | 24% | 5.5 | 26% | 716 | 15 |
| proj | 0 | - | - | - | 86710.0 | 15% | 2173 | 1144 |
| throw | 6209 | 100% | 0% | 0% | 13.0 | 14% | 0 | 0 |
| hk | 13149 | 50% | 32% | 6% | 5.0 | 12% | 706 | 193 |
| uppercut | 23754 | 17% | 9% | 24% | 2.5 | 10% | 207 | 346 |
| jk | 10655 | 41% | 34% | 16% | 4.1 | 8% | 673 | 204 |
| ck | 18669 | 44% | 27% | 16% | 1.7 | 6% | 832 | 47 |
| lp | 27744 | 25% | 16% | 43% | 1.0 | 5% | 959 | 685 |
| lk | 3149 | 40% | 7% | 28% | 2.8 | 2% | 37 | 0 |
| hp | 7964 | 15% | 5% | 69% | 1.0 | 1% | 10 | 0 |
| s2 | 2902 | 13% | 9% | 28% | 1.6 | 1% | 88 | 7 |
| cp | 1960 | 14% | 6% | 52% | 0.4 | 0% | 22 | 1 |
| jp | 128 | 60% | 23% | 16% | 4.8 | 0% | 6 | 0 |
| s1 | 27616 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 25805 | 73% | 2% | 21% | 5.8 | 26% | 616 | 9 |
| s3 | 20080 | 47% | 32% | 14% | 4.2 | 15% | 2192 | 603 |
| throw | 5799 | 100% | 0% | 0% | 13.0 | 13% | 0 | 0 |
| hk | 12359 | 48% | 35% | 6% | 4.8 | 10% | 645 | 173 |
| uppercut | 22836 | 17% | 11% | 22% | 2.5 | 10% | 198 | 343 |
| jk | 8888 | 40% | 35% | 15% | 4.0 | 6% | 536 | 181 |
| ck | 18335 | 47% | 27% | 15% | 1.9 | 6% | 882 | 33 |
| lp | 28209 | 26% | 17% | 42% | 1.0 | 5% | 980 | 608 |
| proj | 0 | - | - | - | 27459.0 | 5% | 783 | 373 |
| hp | 14665 | 11% | 5% | 74% | 0.8 | 2% | 23 | 0 |
| lk | 3269 | 46% | 7% | 25% | 3.2 | 2% | 38 | 1 |
| cp | 2028 | 23% | 7% | 44% | 0.7 | 0% | 21 | 0 |
| jp | 40 | 38% | 8% | 55% | 3.0 | 0% | 0 | 0 |
| s1 | 10147 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 24395 | 70% | 2% | 24% | 5.6 | 24% | 719 | 21 |
| throw | 6197 | 100% | 0% | 0% | 14.0 | 15% | 0 | 0 |
| hk | 12369 | 49% | 33% | 6% | 4.9 | 11% | 656 | 155 |
| uppercut | 23267 | 15% | 9% | 25% | 2.4 | 10% | 194 | 307 |
| proj | 0 | - | - | - | 54440.0 | 10% | 1421 | 657 |
| s2 | 9365 | 38% | 40% | 14% | 4.9 | 8% | 881 | 741 |
| jk | 9679 | 41% | 33% | 16% | 4.1 | 7% | 641 | 220 |
| ck | 17856 | 45% | 26% | 16% | 1.8 | 6% | 869 | 46 |
| lp | 27474 | 26% | 17% | 42% | 1.1 | 5% | 954 | 606 |
| lk | 3059 | 40% | 8% | 28% | 2.8 | 2% | 40 | 0 |
| hp | 9121 | 13% | 5% | 71% | 0.9 | 2% | 14 | 0 |
| s3 | 3287 | 17% | 48% | 6% | 2.2 | 1% | 188 | 10 |
| cp | 1850 | 13% | 6% | 51% | 0.4 | 0% | 18 | 0 |
| jp | 46 | 37% | 2% | 61% | 3.0 | 0% | 0 | 0 |
| s1 | 16845 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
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
| bureaucrat | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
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
| professor | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
| professor | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| professor | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| professor | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| professor | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| professor | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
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
| maoist | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| maoist | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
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
| debord | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| debord | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 48 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 16858, 2: 1143, 3: 827, 4: 172

## Anomalies
None.
