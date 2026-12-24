#!/bin/sh
# Führt alle automatischen Tests aus. Bricht mit Fehler ab, sobald ein Test FAIL meldet oder abstürzt.
cd "$(dirname "$0")"
fail=0
echo "== Datenbank-Tests (PGlite) =="
for t in db/t*.mjs; do
  out=$(cd db && timeout 180 node "$(basename "$t")" 2>&1) || { echo "ABSTURZ $t"; echo "$out" | tail -5; fail=1; continue; }
  echo "ok   $t"
done
echo "== Oberflächen-Tests (Playwright) =="
sh web/prepare.sh
mkdir -p /tmp/websmoke
# run12 braucht einen GIPHY-Schlüssel, run33 den echten Service Worker – beide nur lokal sinnvoll
for t in $(ls web/run*.py | sort -V); do
  case "$t" in *run12.py|*run33.py) continue;; esac
  out=$(cd web && timeout 240 python3 "$(basename "$t")" 2>&1); last=$(echo "$out" | grep -E '^[0-9]+ / [0-9]+$' | tail -1)
  a=$(echo "$last" | cut -d' ' -f1); b=$(echo "$last" | cut -d' ' -f3)
  if [ -z "$last" ] || [ "$a" != "$b" ]; then echo "FEHLER $t ($last)"; echo "$out" | grep -E 'FAIL|Error' | head -5; fail=1; else echo "ok   $t ($last)"; fi
done
exit $fail
