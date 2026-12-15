set -e
node make14.js
g++ -O3 -std=c++17 orbMat.cpp -o orbMat
g++ -O3 -std=c++17 liftlu.cpp -o liftlu
g++ -O3 -std=c++17 eval14.cpp -o eval14
g++ -O3 -std=c++17 gcd14.cpp -o gcd14
./orbMat m14 < orb383_14_0
./liftlu m14
node lift14.js m14
node jac14.js int
node ax14.js
node w14.js
./eval14 7 11 8774 <eval14input >eval14out
./gcd14 7 11 <eval14out
node bounds.js
