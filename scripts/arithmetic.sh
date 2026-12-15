set -eu
echo '5f7b4a7c29d571491b01251af45932cadddef6e846efffbf7fbd4de9ff0639f5  h.json' | sha256sum -c
for prog in second third ordinary upper; do
  g++ -O3 -march=native -std=c++17 "$prog.cpp" -o "$prog"
done
for prog in tangent orbit jets proj7 invariant sum signs; do node "$prog.js"; done
node upper.js h.json >tabH
node content.js tabH
./upper <tabH
node compareH.js "$H" tabH result h.json
node expand.js h.json >dataH
for i in 0 1 2 3; do node newlow.js dataH "$i"; done
node reflection.js
for prog in second third ordinary; do "./$prog" >"$E/$prog.txt"; done
