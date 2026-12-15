set -e
g++ -std=c++17 -O3 -march=native liftlu.cpp -o liftlu
for id in -10 11 -11; do
  node full.js "${id%?}" "${id#${id%?}}" > "full$id.sz"
  ./liftlu "full$id"
  node padic.js "full$id"
  node certify24.js "full$id"
done
