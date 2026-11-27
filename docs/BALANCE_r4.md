# Balance lab report
19000 matches (5000 AI vs AI, 14000 spam-bot), 378 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 56% | 54% | 70% | 53% | 60% | 56% |
| bureaucrat | 48% | 53% | 68% | 43% | 58% | 52% |
| professor | 29% | 37% | 51% | 33% | 40% | 38% |
| maoist | 55% | 52% | 67% | 54% | 56% | 56% |
| debord | 44% | 49% | 56% | 41% | 47% | 48% |

Match length 105 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 100% | 100% | 100% | 100% | 100% |
| hp | 0% | 0% | 0% | 0% | 0% |
| throw | 60% | 56% | 58% | 53% | 84% |
| hk | 31% | 27% | 28% | 28% | 38% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 91% | 53% | 97% | 92% | 100% |
| s3 | 15% | 0% | 26% | 1% | 0% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 99% | 100% | 98% | 97% | 100% |
| lk | 100% | 100% | 100% | 100% | 100% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 0% | 0% | 0% | 0% |
| s2 | 0% | 5% | 95% | 0% | 0% |
| ck | 100% | 100% | 100% | 100% | 100% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 17009 | 40% | 6% | 36% | 5.9 | 18% | 1132 | 383 |
| s2 | 12044 | 57% | 13% | 20% | 6.9 | 15% | 1621 | 628 |
| hk | 13793 | 47% | 10% | 24% | 4.7 | 12% | 795 | 216 |
| throw | 3802 | 100% | 0% | 0% | 13.0 | 9% | 0 | 0 |
| s3 | 8319 | 58% | 16% | 8% | 5.8 | 9% | 990 | 241 |
| sweep | 11205 | 54% | 1% | 36% | 4.3 | 9% | 807 | 12 |
| jk | 7260 | 54% | 16% | 18% | 5.4 | 7% | 599 | 168 |
| ck | 12233 | 65% | 4% | 23% | 2.6 | 6% | 1344 | 32 |
| lk | 5894 | 76% | 0% | 17% | 5.3 | 6% | 77 | 63 |
| proj | 0 | - | - | - | 31086.0 | 6% | 787 | 488 |
| lp | 22283 | 24% | 6% | 47% | 1.0 | 4% | 974 | 723 |
| hp | 15747 | 11% | 1% | 73% | 0.8 | 2% | 195 | 20 |
| jp | 105 | 21% | 30% | 49% | 1.7 | 0% | 0 | 0 |
| s1 | 8981 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| s2 | 16274 | 56% | 13% | 15% | 6.2 | 18% | 2226 | 660 |
| uppercut | 16134 | 38% | 6% | 39% | 5.6 | 16% | 1014 | 370 |
| hk | 13976 | 47% | 10% | 25% | 4.7 | 12% | 838 | 206 |
| sweep | 11682 | 53% | 1% | 36% | 4.3 | 9% | 764 | 15 |
| throw | 3458 | 100% | 0% | 0% | 13.0 | 8% | 0 | 0 |
| jk | 7145 | 53% | 16% | 17% | 5.3 | 7% | 638 | 192 |
| lk | 6132 | 76% | 0% | 18% | 5.3 | 6% | 106 | 104 |
| proj | 0 | - | - | - | 32050.0 | 6% | 667 | 400 |
| ck | 12388 | 64% | 4% | 24% | 2.6 | 6% | 1351 | 35 |
| s3 | 4624 | 48% | 30% | 8% | 6.7 | 6% | 332 | 67 |
| lp | 23894 | 24% | 5% | 48% | 0.9 | 4% | 923 | 741 |
| hp | 15720 | 11% | 2% | 73% | 0.8 | 2% | 206 | 13 |
| jp | 102 | 20% | 34% | 45% | 1.6 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s1 | 8842 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| proj | 0 | - | - | - | 78831.0 | 15% | 2271 | 1284 |
| uppercut | 13332 | 39% | 5% | 40% | 5.9 | 15% | 816 | 374 |
| hk | 14881 | 46% | 10% | 26% | 4.6 | 13% | 880 | 184 |
| sweep | 14236 | 54% | 1% | 35% | 4.3 | 12% | 1043 | 22 |
| jk | 9713 | 54% | 16% | 17% | 5.4 | 10% | 839 | 226 |
| throw | 3179 | 100% | 0% | 0% | 13.0 | 8% | 0 | 0 |
| s2 | 9512 | 42% | 8% | 31% | 4.2 | 8% | 756 | 258 |
| lk | 7074 | 71% | 0% | 22% | 5.0 | 7% | 130 | 116 |
| ck | 12936 | 62% | 4% | 25% | 2.5 | 6% | 1352 | 28 |
| lp | 24466 | 24% | 5% | 48% | 0.9 | 4% | 1003 | 830 |
| hp | 6696 | 15% | 2% | 65% | 1.0 | 1% | 135 | 19 |
| jp | 435 | 37% | 26% | 27% | 3.0 | 0% | 6 | 4 |
| s3 | 47 | 66% | 15% | 11% | 6.5 | 0% | 4 | 3 |
| s1 | 26937 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| s3 | 19266 | 61% | 13% | 16% | 6.7 | 23% | 2694 | 777 |
| uppercut | 19035 | 36% | 6% | 38% | 5.4 | 18% | 1113 | 428 |
| hk | 14577 | 45% | 10% | 27% | 4.5 | 12% | 833 | 192 |
| sweep | 11922 | 53% | 1% | 36% | 4.3 | 9% | 839 | 19 |
| throw | 3251 | 100% | 0% | 0% | 13.0 | 8% | 0 | 0 |
| jk | 7501 | 53% | 16% | 18% | 5.3 | 7% | 626 | 199 |
| lk | 6592 | 75% | 0% | 19% | 5.3 | 6% | 88 | 93 |
| ck | 12577 | 62% | 4% | 25% | 2.5 | 6% | 1344 | 40 |
| proj | 0 | - | - | - | 30822.0 | 5% | 804 | 473 |
| lp | 23909 | 24% | 5% | 47% | 0.9 | 4% | 959 | 795 |
| hp | 14807 | 11% | 1% | 73% | 0.8 | 2% | 168 | 17 |
| jp | 96 | 23% | 23% | 53% | 1.8 | 0% | 0 | 0 |
| s1 | 9192 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 19845 | 27% | 4% | 51% | 4.3 | 16% | 874 | 437 |
| hk | 15290 | 46% | 10% | 27% | 4.6 | 13% | 895 | 197 |
| proj | 0 | - | - | - | 70789.0 | 13% | 1620 | 833 |
| sweep | 13768 | 54% | 1% | 36% | 4.3 | 11% | 919 | 12 |
| s2 | 9931 | 42% | 31% | 19% | 5.4 | 10% | 911 | 706 |
| throw | 3439 | 100% | 0% | 0% | 14.0 | 9% | 0 | 0 |
| jk | 8448 | 55% | 16% | 16% | 5.5 | 8% | 710 | 265 |
| lk | 6813 | 74% | 0% | 19% | 5.2 | 6% | 104 | 91 |
| ck | 13508 | 61% | 4% | 26% | 2.4 | 6% | 1410 | 38 |
| lp | 25068 | 23% | 5% | 49% | 0.9 | 4% | 969 | 786 |
| s3 | 4139 | 22% | 34% | 6% | 2.9 | 2% | 366 | 28 |
| hp | 9269 | 12% | 2% | 69% | 0.9 | 1% | 149 | 25 |
| jp | 123 | 17% | 34% | 47% | 1.4 | 0% | 0 | 0 |
| s1 | 16359 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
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
1: 14127, 2: 3326, 3: 1312, 4: 235

## Anomalies
None.
