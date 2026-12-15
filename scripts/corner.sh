set -e
node edge.js 1 0 >edge10.sz
./liftlu edge10
node pCorn.js edge10
node vCorn.js edge10 2
node packCorner.js 384 "$ARCHIVE"
