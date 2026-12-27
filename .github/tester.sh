#!/bin/sh
# Installe les deux applications sur un téléphone virtuel et déroule leur parcours.
set -e
mkdir -p captures
for x in cliente:salon-app.apk:com.salonapp.mobile salon:salon-admin.apk:com.salonapp.mobile.salon; do
  nom=${x%%:*}; reste=${x#*:}; apk=${reste%%:*}; paquet=${reste#*:}
  adb install -r "$apk"
  adb install -r -t "test-$nom.apk"
  adb shell am instrument -w "$paquet.test/androidx.test.runner.AndroidJUnitRunner" | tee "resultat-$nom.txt"
  adb exec-out screencap -p > "captures/$nom-fin.png"
done
for f in cliente-accueil cliente-modeles cliente-reserver salon-connexion; do adb pull "/data/local/tmp/$f.png" captures/ || true; done
grep -q '^OK (' resultat-cliente.txt
grep -q '^OK (' resultat-salon.txt
