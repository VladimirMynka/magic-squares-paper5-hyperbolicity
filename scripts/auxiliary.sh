set -eu
bash pencil.sh >pencil.lean.txt
for f in nodes contact order; do lean "$f.lean"; done
for f in strip deletions gen7s; do node "$f.js" "$ARCHIVE" >"$E/$f.txt"; done
python3 second_prime.py "$H" h.json
