set -eu
bash -ex contact.sh
for i in {0..7}; do node pack6.js "$i"; done
node genBez6.js int
bash -ex additional.sh
node packG.js "$ARCHIVE"
bash -ex corner.sh
