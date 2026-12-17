"""Replay the original exact BigInt calculation and check the whole transcript."""
from pathlib import Path
import subprocess
from magic_squares_logging import ProofRun

if __name__ == "__main__":
    script = Path(__file__).resolve().with_name("reflection.js")
    root = Path.cwd()
    with ProofRun(project_root=root, run_id="reflection", title="Reflection on nine order-24 tensors") as run:
        result = subprocess.run(["node", str(script)], capture_output=True, text=True)
        for i in range(9):
            lines = result.stdout.splitlines()
            run.check(result.returncode == 0 and len(lines) == 9 and lines[i] == f"{i} 0",
                      ok=f"Tensor {i+1}: zero nonzero Laurent coefficients after subtraction",
                      fail=f"Tensor {i+1}: reflection replay failed {result.stdout} {result.stderr}")
    print(root / "reports/runs/reflection/report.md")
