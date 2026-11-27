#!/bin/zsh
# Run the balance lab on 8 cores and write docs/BALANCE.md.
#   tests/run_balance.sh [reps]   (300 reps = 30,000 matches, about 3 minutes)
set -e
cd "$(dirname "$0")/.."
N=${1:-300}
OUT=$(mktemp -d)
trap 'rm -rf "$OUT"' EXIT
for i in 0 1 2 3 4 5 6 7; do npx tsx tests/balance.ts --n "$N" --slice "$i/8" --out "$OUT/r$i.json" & done
wait
npx tsx tests/balance_report.ts "$OUT"/r*.json > docs/BALANCE.md
sed -n '/## Win rates/,/## Moves/p' docs/BALANCE.md
