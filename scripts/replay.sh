#!/usr/bin/env bash
# Run from a fresh directory. Pass absolute paths to L and the Carlson JSON.
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd)
export ARCHIVE=$(realpath "$1")
export H="$root/lean/hyperbolicity-jets-cert/Certificates/Wave3_H_EightNineCarlson.lean"
export E="$PWD/output" LEAN_NUM_THREADS=2 OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
export ELAN_TOOLCHAIN=leanprover/lean4:v4.36.0
mkdir "$E" OpenProblems recon
ln -s "$root"/scripts/* .
ln -s "$ARCHIVE" OpenProblems/Wave4_L_Hyperbolicity.lean
ln -s "$H" OpenProblems/
ln -s "$(realpath "$2")" h.json
echo '235ba534e7eac12eb141a45d2659a19d81a8fc0eddb4ee83313abd5f1820b892  OpenProblems/Wave4_L_Hyperbolicity.lean' | sha256sum -c
for group in arithmetic auxiliary matrices; do
  bash -ex "$group.sh" >"$E/$group.txt" 2>&1
done
(cd recon && ln -s "$root"/scripts/* . && bash -ex reconstruct.sh >"$E/reconstruct.txt" 2>&1)
