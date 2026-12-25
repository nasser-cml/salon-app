#!/bin/sh
# Installe l'APK sur un téléphone virtuel, l'ouvre et photographie chaque menu.
set -e
paquet=com.salonapp.mobile
mkdir -p captures
adb install -r salon-app.apk
adb shell am start -W -n $paquet/.MainActivity
sleep 8
adb exec-out screencap -p > captures/accueil.png
taille=$(adb shell wm size | tr -d '\r' | awk '{print $NF}')
l=${taille%x*}; h=${taille#*x}
adb shell input swipe $((l/2)) $((h*7/10)) $((l/2)) $((h*2/10)) 400
sleep 2
adb exec-out screencap -p > captures/accueil-bas.png
i=1
for nom in modeles agenda contact profil; do
  adb shell input tap $((l*(2*i+1)/10)) $((h*90/100))
  sleep 2
  adb exec-out screencap -p > captures/$nom.png
  i=$((i+1))
done
# Échoue si l'application s'est arrêtée.
adb shell pidof $paquet

# Parcours d'inscription complet, sur une base locale.
adb install -r -t salon-app-test.apk
adb shell am instrument -w $paquet.test/androidx.test.runner.AndroidJUnitRunner | tee resultat.txt
adb exec-out run-as $paquet cat files/connectee.png > captures/connectee.png || true
adb exec-out screencap -p > captures/fin-test.png
grep -q '^OK (' resultat.txt
