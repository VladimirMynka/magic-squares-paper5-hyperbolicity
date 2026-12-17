# Carlson’s theorem, effective hyperbolicity and jet differentials

[![Verify Lean 4.36.0 Kernel & Evidence](https://github.com/VladimirMynka/magic-squares-paper5-hyperbolicity/actions/workflows/verify.yml/badge.svg)](https://github.com/VladimirMynka/magic-squares-paper5-hyperbolicity/actions/workflows/verify.yml)

[Vladimir Mynka](https://orcid.org/0009-0007-0538-3716) · [Paper 5 on aiXiv](https://aixiv.online/abs/2612.04760) · [Interactive workbench](https://magic-squares.mynka.tech/en/lean) · [Umbrella archive](https://github.com/VladimirMynka/magic-squares-lean)

## Short manuscript and verification guide

Start with the [theorem map](evidence/VERIFICATION_MAP.md) and
[Lean statement digest](evidence/lean_theorem_statements.txt). The
[complete transcript](evidence/all_237_signatures.txt) includes all
indexed cases and auxiliary statements. Recreate both directly from the
six files with `python3 scripts/extract_statements.py`. The excerpts omit
proof bodies and literal tables. Only the original Lean modules compile.

The [extended monograph](evidence/full_extended_monograph.tex) preserves
the complete pre-revision source including the independent studies in
§§5–7. [Appendices B–N](evidence/supplement/appendices-B-N.tex) retain
their original numbering, references and listings. Appendix references
in the archival instructions below use that edition. See the
[rank methodology](evidence/rank_jobs_methodology.txt) for job coverage,
construction of rational constraints and exact elimination modulo 101.

### Reflection on all nine tensors

Run `node scripts/reflection.js` from the repository root. This is the
original BigInt calculation with a module-relative input path. It reads
the 25 tensor blocks directly from Wave3_H, restores the cubic factors,
changes both coordinate frames and collects the Laurent difference.
Each row must contain its zero-based index and a zero count. No network
access, separate JSON or archival Lean module is needed for this test.

For checked output run [verify_reflection_invariance.py](scripts/verify_reflection_invariance.py)
with Node.js and the project package `magic_squares_logging` on PYTHONPATH.
The wrapper checks all nine rows and logs in the working directory.
Use a fresh scratch directory to avoid changing the recorded evidence.

```bash
repo="$PWD"
(cd "$(mktemp -d)" && python3 "$repo/scripts/verify_reflection_invariance.py")
```

See the [recorded report](evidence/reports/runs/reflection/report.md).
The three archival excerpts in `scripts/{nodes,contact,order}.lean.txt`
are input to `lean --stdin` via auxiliary.sh. They are outside the default
Lake build and the 237-declaration audit.

## What the default check covers

The only target in `certxiv.json` is the Lean 4.36.0 package in
`lean/hyperbolicity-jets-cert`. It has no package dependencies. The package
name `certificates` gives the no-argument checker the module prefix
`Certificates`. Each of the six roots below contains proofs. The separate
`AxiomCheck.lean` imports all six and prints dependencies for 237 named
theorems. Names in the last column are examples from that explicit list.

| Root under Certificates | Theorems | Scope |
|---|---:|---|
| Wave3_H_EightNineCarlson |114| Packed tensors, Newton and modular polynomial identities, including `Wave3H.Modular.bezout` |
| Wave4_L_Core |64| Elimination, projection and jet sums, including `Wave4L.coprime` and `Wave4L.Jets.invariantNine` |
| Wave5_O_NineNineGenus2 |12| Hurwitz alternatives and truncated sums, including `Wave5O.hurwitz` |
| Wave5_P_EightNineODE |13| Valuations, transfer and brackets, including `Wave5P.wronskian` |
| Wave6_Q_NineNineGenus2Tight |13| Conditional degree and parity deductions, including `Wave6Q.orbit` and `Wave6Q.rationalWindow` |
| Wave6_R_EightNineJetsBounds |21| Contact transfer, envelope and selected jet sums, including `Wave6R.transfer` and `Wave6R.second` |

The manuscript proves the passage from tensor data to curves, intersection
bounds, specialization, the geometric hypotheses of the orbit argument,
descent and finiteness. The nine-root degree conclusion is
`2N ≤ 1833(2g−2)`. The window `12 ≤ N ≤ 1832` requires genus two **over the
rationals** and uses low-degree exclusions from
[Paper 4](https://certxiv.org/abs/certxiv:2612.00123v1). Carlson’s exclusion applies
on nine roots. The missing radical on an eight-root surface can introduce
branching. Grid symmetry and reparametrization invariance of jets have
different roles. The Lean package does not formalize these geometric
arguments or the analytic and sheaf-theoretic inputs.

### Reproduce the Lean audit

Run from the repository root. To limit scheduling on Linux, pin the shell to two permitted CPUs.

```bash
sha256sum -c SHA256SUMS
cd lean/hyperbolicity-jets-cert
ulimit -s 8192
export LEAN_NUM_THREADS=2
lake build
for n in 1 2 3; do lake env leanchecker || exit 1; done
lake env leanchecker -v
lake env lean AxiomCheck.lean
```

The verbose pass makes module coverage visible. The permitted dependencies
are `propext`, `Classical.choice` and `Quot.sound`. The axiom report and
command transcript are in `evidence/`.

### Separate archive

The umbrella file `lean/open-problems/OpenProblems/Wave4_L_Hyperbolicity.lean`
has SHA-256 `235ba534e7eac12eb141a45d2659a19d81a8fc0eddb4ee83313abd5f1820b892`.
Its 374 theorem statements include 64 in the L extract and 310 additional
ones. In particular Frame, Eight, Additional, Corners, Order14, High and
the extra Root stripping calculations are outside the 237. No archival
declarations are imported by the focused build. Appendix A's `archive.sh`
is a separate full-file Lean command for the umbrella environment.

## External calculations

The extended monograph's 60 listings and additional verbatim content test are
represented in `scripts/`. Shell sequences retain the printed order within
each calculation. The three Lean excerpts use the implicit prelude.
`scalar.inc` is the alternative inner loop in Appendix E. The replay uses
the published BLAS version, with the three stated selector edits for
`rank512.cpp`. The smooth extension uses mask 510 and orders 13–16.
Six Python excerpts share one driver and the project ProofRun logger.
There is no Singular listing.

Supply the archival file above and
[Carlson’s JSON at the pinned revision](https://raw.githubusercontent.com/drew2apps/magic-square-of-squares-lean/5322aec9036da2e8e88cdb1e300ac5bc059c0f1d/experiments/curves_on_the_surface/round17/round17_tensor_scan/new24_exact.json)
including its preamble. The driver checks both hashes. Dependencies are
Bash, GNU C++17, Node.js, Lean, Python with NumPy and its ILP64 OpenBLAS
wheel exporting `scipy_cblas_sgemm64_`, and the project package
`magic_squares_logging` on PYTHONPATH. These are external to the Lean build.

```bash
# From an empty writable scratch directory, replace the absolute paths.
export PYTHONPATH=/path/to/magic-squares-logging/src
taskset -c 0,1 bash /path/to/repository/scripts/replay.sh \
  /path/to/Wave4_L_Hyperbolicity.lean /path/to/new24_exact.json
```

| Driver | Work outside the focused kernel check |
|---|---|
| arithmetic.sh | Node table, orbit, jet, projection, symmetry, content and chart tests, C++ first-prime interpolation and three optimizers |
| auxiliary.sh | Pencil extraction, Lean excerpts, Node stripping, deletion and order-seven selectors, NumPy second-prime interpolation |
| reconstruct.sh | Order-14 lifting, support and contact elimination, order-24 integer reconstruction and comparison with L |
| matrices.sh | Higher and smooth generators, quartic comparison and exact modular elimination for 1,446 higher and 1,835 smooth jobs |

The rank rows give order, character, column count, rank, deficit, generated
rows, edge count and CPU seconds in job order. Timing and local input paths
vary. Reaching a target rank proves an upper bound on nullity. Lower bounds
require the separate witnesses in the paper. All computational programs
are supplementary and run independently of certXiv's Lean target.

## Recorded evidence

* `evidence/replay_receipt.txt` contains the build, three no-argument
  checker passes, a verbose pass and external driver transcripts.
  `evidence/axiom_report.txt` is the unmodified output of the separate
  dependency audit. Of 237 reports, 38 use no axioms, 83 use only
  `propext`, 22 add `Quot.sound` and 94 use all three.
* `evidence/archive.txt` records an independent execution of Appendix A
  on a digest-checked copy, using the same toolchain in a separate
  directory. The corresponding counts are 25, 209, 9 and 131 for 374
  reports. Run `bash -ex /path/to/scripts/archive.sh` from a Lean 4.36.0
  Lake project with the file under `OpenProblems/`. Allow several hours
  and substantial memory for the archive and matrix work.
* The four driver transcripts are also available individually. The plus
  signs mark Bash execution traces. Original command paths refer to
  the recording workstation. During recording the flat H path identified
  the same proof file now under `Certificates/`. The replay driver uses
  the current layout. The compiler inputs and rank job lists can be
  regenerated from the scripts and the two digest-pinned inputs.
* `tabH`, `resultA` and `resultB` record the first specialization.
  `reports/runs/second-prime/report.md` and `runtime/logs/proof-runs.jsonl`
  under `evidence/` record the independent second specialization.
  Both yield degrees 30164 and 30164 and affine gcd degree 24262.
  `second.txt`, `third.txt` and `ordinary.txt` contain the full optimizer
  output. `strip.txt`, `deletions.txt` and `gen7s.txt` contain the
  selector calculations. The order-14 vectors and Bézout lists are in
  `reconstruct.txt`. `jobs` and `smoothJobs` give the ordered inputs for
  `matrices.txt`.
