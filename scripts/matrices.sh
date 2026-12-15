set -eu
export OPENBLAS_NUM_THREADS=1
export BLAS=$(python3 -c 'from pathlib import Path; import numpy; print(next((Path(numpy.__file__).resolve().parents[1]/"numpy.libs").glob("*openblas*.so*")))')
node prepare.js "$ARCHIVE" >jobs
node smooth.js "$ARCHIVE" >smoothJobs
node smooth510.js "$ARCHIVE" >>smoothJobs
wc -l jobs smoothJobs
node quartic.js "$ARCHIVE"
bash -e higher.sh
bash -e ranks.sh
