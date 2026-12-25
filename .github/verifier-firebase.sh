#!/bin/sh
# Lecture seule : vérifie la clé, la connexion par mot de passe et les règles publiées.
cle=$(grep -o 'AIza[A-Za-z0-9_-]*' app/src/main/java/com/salonapp/mobile/Base.kt)
api=https://identitytoolkit.googleapis.com/v1
curl -s "$api/projects?key=$cle" | grep -q projectId || { echo "Clé refusée"; exit 1; }
echo "Clé acceptée"
r=$(curl -s -H 'Content-Type: application/json' -d '{"email":"inexistant@chafas-golden-hand.firebaseapp.com","password":"essai-vide","returnSecureToken":true}' "$api/accounts:signInWithPassword?key=$cle" | grep -m1 '"message"')
echo "Connexion d'un compte inexistant : $r"
echo "$r" | grep -qE 'INVALID_LOGIN_CREDENTIALS|EMAIL_NOT_FOUND' || exit 1
base=https://firestore.googleapis.com/v1/projects/chafas-golden-hand/databases/\(default\)/documents
p=$(curl -s -o /dev/null -w '%{http_code}' "$base/modeles?key=$cle")
c=$(curl -s -o /dev/null -w '%{http_code}' "$base/clientes?key=$cle")
echo "Modèles publics : $p (attendu 200) ; clientes sans connexion : $c (attendu 403)"
[ "$p" = 200 ] && [ "$c" = 403 ]
