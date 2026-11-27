# Balance lab report
19000 matches (5000 AI vs AI, 14000 spam-bot), 354 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 44% | 54% | 90% | 61% | 63% | 63% |
| bureaucrat | 44% | 46% | 80% | 57% | 52% | 56% |
| professor | 15% | 22% | 54% | 16% | 24% | 24% |
| maoist | 41% | 46% | 88% | 46% | 51% | 54% |
| debord | 41% | 49% | 76% | 54% | 50% | 53% |

Match length 107 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 100% | 100% | 100% | 100% | 100% |
| hp | 100% | 100% | 100% | 100% | 100% |
| throw | 96% | 95% | 97% | 95% | 99% |
| hk | 100% | 100% | 100% | 100% | 100% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 88% | 82% | 96% | 96% | 100% |
| s3 | 90% | 0% | 69% | 14% | 4% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 100% | 100% | 100% | 100% | 100% |
| lk | 100% | 100% | 100% | 100% | 100% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 91% | 93% | 94% | 94% | 99% |
| s2 | 0% | 86% | 100% | 0% | 1% |
| ck | 100% | 100% | 100% | 100% | 100% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| s2 | 13861 | 57% | 13% | 19% | 6.9 | 17% | 1868 | 732 |
| uppercut | 14650 | 35% | 5% | 48% | 5.2 | 13% | 848 | 329 |
| sweep | 12797 | 58% | 0% | 36% | 4.6 | 10% | 807 | 4 |
| hk | 10529 | 56% | 13% | 12% | 5.6 | 10% | 870 | 293 |
| s3 | 11053 | 53% | 15% | 18% | 5.3 | 10% | 1212 | 311 |
| throw | 4440 | 100% | 0% | 0% | 13.0 | 10% | 0 | 0 |
| jk | 7143 | 54% | 16% | 17% | 5.4 | 7% | 635 | 229 |
| ck | 12915 | 65% | 4% | 19% | 2.6 | 6% | 1387 | 43 |
| hp | 20489 | 22% | 1% | 64% | 1.6 | 6% | 236 | 24 |
| proj | 0 | - | - | - | 30706.0 | 5% | 679 | 430 |
| lp | 23513 | 28% | 5% | 45% | 1.1 | 5% | 1083 | 781 |
| lk | 1532 | 20% | 0% | 58% | 1.4 | 0% | 61 | 59 |
| jp | 106 | 20% | 29% | 51% | 1.6 | 0% | 1 | 0 |
| s1 | 8696 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| s2 | 13395 | 56% | 13% | 19% | 6.1 | 15% | 1691 | 726 |
| uppercut | 14067 | 33% | 5% | 50% | 5.0 | 13% | 785 | 330 |
| s3 | 11117 | 45% | 27% | 15% | 6.3 | 13% | 812 | 138 |
| sweep | 13659 | 59% | 0% | 35% | 4.7 | 12% | 785 | 2 |
| hk | 10457 | 56% | 13% | 13% | 5.6 | 10% | 882 | 297 |
| throw | 3850 | 100% | 0% | 0% | 13.0 | 9% | 0 | 0 |
| jk | 7164 | 54% | 16% | 16% | 5.4 | 7% | 676 | 265 |
| proj | 0 | - | - | - | 32509.0 | 6% | 623 | 412 |
| ck | 12391 | 64% | 4% | 20% | 2.6 | 6% | 1386 | 30 |
| hp | 18616 | 22% | 1% | 64% | 1.5 | 5% | 256 | 35 |
| lp | 24032 | 26% | 5% | 46% | 1.0 | 5% | 1037 | 767 |
| lk | 1633 | 22% | 0% | 57% | 1.5 | 0% | 66 | 63 |
| jp | 127 | 26% | 25% | 44% | 2.1 | 0% | 5 | 0 |
| s1 | 8887 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 16438 | 58% | 0% | 35% | 4.7 | 16% | 990 | 6 |
| uppercut | 14253 | 36% | 5% | 47% | 5.3 | 16% | 776 | 412 |
| jk | 12188 | 53% | 14% | 22% | 5.3 | 13% | 1070 | 362 |
| hk | 11211 | 55% | 13% | 14% | 5.4 | 13% | 887 | 378 |
| throw | 3651 | 100% | 0% | 0% | 13.0 | 10% | 0 | 0 |
| proj | 0 | - | - | - | 38669.0 | 8% | 1015 | 573 |
| s2 | 20697 | 16% | 0% | 66% | 1.6 | 7% | 520 | 1005 |
| ck | 13397 | 61% | 4% | 22% | 2.4 | 7% | 1341 | 31 |
| hp | 10277 | 36% | 1% | 49% | 2.5 | 5% | 146 | 19 |
| lp | 25377 | 25% | 5% | 47% | 1.0 | 5% | 1051 | 875 |
| lk | 2372 | 18% | 0% | 61% | 1.2 | 1% | 72 | 73 |
| jp | 2630 | 13% | 11% | 70% | 1.1 | 1% | 23 | 26 |
| s3 | 184 | 39% | 4% | 44% | 3.8 | 0% | 10 | 5 |
| s1 | 12012 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| proj | 0 | - | - | - | 98546.0 | 18% | 2126 | 1281 |
| uppercut | 13810 | 34% | 5% | 47% | 5.2 | 13% | 732 | 332 |
| s3 | 10327 | 62% | 13% | 11% | 6.8 | 13% | 1216 | 319 |
| sweep | 14739 | 58% | 0% | 36% | 4.6 | 13% | 880 | 1 |
| hk | 10452 | 56% | 13% | 13% | 5.6 | 11% | 900 | 329 |
| throw | 3514 | 100% | 0% | 0% | 13.0 | 8% | 0 | 0 |
| jk | 8202 | 56% | 16% | 16% | 5.6 | 8% | 775 | 275 |
| ck | 12681 | 63% | 4% | 21% | 2.5 | 6% | 1357 | 37 |
| hp | 14318 | 27% | 1% | 59% | 1.9 | 5% | 168 | 25 |
| lp | 25256 | 26% | 5% | 46% | 1.0 | 5% | 1042 | 820 |
| lk | 2095 | 19% | 0% | 59% | 1.3 | 1% | 89 | 85 |
| jp | 109 | 34% | 25% | 40% | 2.7 | 0% | 4 | 1 |
| s2 | 12673 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| s1 | 12204 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| s2 | 15544 | 43% | 27% | 20% | 5.6 | 16% | 1448 | 908 |
| uppercut | 13929 | 35% | 5% | 47% | 5.7 | 14% | 776 | 306 |
| sweep | 14217 | 59% | 0% | 35% | 4.7 | 12% | 838 | 6 |
| hk | 10651 | 56% | 13% | 13% | 5.6 | 11% | 908 | 314 |
| throw | 4064 | 100% | 0% | 0% | 14.0 | 10% | 0 | 0 |
| jk | 8104 | 53% | 15% | 19% | 5.3 | 8% | 697 | 285 |
| proj | 0 | - | - | - | 42457.0 | 8% | 898 | 600 |
| ck | 12649 | 62% | 4% | 21% | 2.5 | 6% | 1318 | 24 |
| hp | 14725 | 26% | 1% | 59% | 1.8 | 5% | 194 | 35 |
| lp | 24359 | 26% | 5% | 46% | 1.0 | 5% | 1011 | 827 |
| s3 | 10205 | 19% | 29% | 21% | 2.5 | 5% | 556 | 164 |
| lk | 1855 | 20% | 0% | 60% | 1.4 | 0% | 80 | 82 |
| jp | 107 | 23% | 25% | 50% | 1.9 | 0% | 4 | 0 |
| s1 | 10227 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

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
| khayati | s3 | 6 | 14 | 14 | 10 | 54 | -11 | KD | blowback |
| bureaucrat | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| bureaucrat | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| bureaucrat | lk | 6 | 4 | 12 | 7 | 58 | -5 | 0 |  |
| bureaucrat | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| bureaucrat | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| bureaucrat | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| bureaucrat | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| bureaucrat | uppercut | 7 | 4 | 26 | 15 | 42 | -13 | KD | launch |
| bureaucrat | sweep | 8 | 4 | 22 | 8 | 68 | -13 | KD | trip |
| bureaucrat | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| bureaucrat | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| bureaucrat | s1 | 14 | 1 | 22 | 10 | proj | -8 | -4 |  |
| bureaucrat | s2 | 9 | 10 | 16 | 11 | 54 | -10 | KD | blowback |
| bureaucrat | s3 | 10 | 10 | 26 | 14 | 54 | -20 | KD | trip |
| professor | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| professor | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| professor | lk | 6 | 4 | 12 | 7 | 58 | -5 | 0 |  |
| professor | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| professor | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| professor | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| professor | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| professor | uppercut | 7 | 4 | 26 | 15 | 42 | -13 | KD | launch |
| professor | sweep | 8 | 4 | 22 | 8 | 68 | -13 | KD | trip |
| professor | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| professor | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| professor | s1 | 11 | 1 | 20 | 8 | proj | -6 | -2 |  |
| professor | s2 | 8 | 10 | 18 | 10 | 62 | -12 | KD | launch |
| professor | s3 | 8 | 8 | 30 | 10 | 44 | -22 | KD | launch |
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
| maoist | s3 | 6 | 20 | 12 | 11 | 50 | -16 | KD | blowback |
| debord | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| debord | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| debord | lk | 6 | 4 | 12 | 7 | 58 | -5 | 0 |  |
| debord | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| debord | roundhouse | 11 | 4 | 20 | 14 | 64 | -10 | KD | blowback |
| debord | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| debord | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| debord | uppercut | 7 | 4 | 26 | 16 | 42 | -13 | KD | launch |
| debord | sweep | 8 | 4 | 22 | 8 | 68 | -13 | KD | trip |
| debord | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| debord | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 48 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 14689, 2: 2808, 3: 959, 4: 533, 5: 11

## Anomalies
- **bodies overlapping**: 593 frames (e.g. idle/dizzy gap 2.8)
