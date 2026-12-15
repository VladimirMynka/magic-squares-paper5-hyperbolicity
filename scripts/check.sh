#!/usr/bin/env bash
set -eu
ulimit -s 8192
export LEAN_NUM_THREADS=2
run_check() {
  printf '$ %s\n' "$*"
  local status=0
  "$@" || status=$?
  printf 'exit %d\n' "$status"
  return "$status"
}
run_check ulimit -s
run_check lean --version
run_check lake build
for n in 1 2 3; do run_check lake env leanchecker; done
run_check lake env leanchecker -v
lake env lean AxiomCheck.lean >"$E/axiom_report.txt"
echo 'lake env lean AxiomCheck.lean exit 0'
