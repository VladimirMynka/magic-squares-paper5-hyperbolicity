g++ -std=c++17 -O3 -march=native rank.cpp -o rank
g++ -std=c++17 -O3 -march=native rank512.cpp -o rank512
export OPENBLAS_NUM_THREADS=1
while read -r file bound; do
  case "$file" in
    g511_24_0) exe=./rank ;;
    g511_24_*) exe=./rank512 ;;
    *) exe=./rank ;;
  esac
  "$exe" "$bound" < "$file" || exit 1
done < jobs
