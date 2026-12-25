// Version web de Chafa's Golden Hand : mêmes comptes et même base que l'application Android.
import { initializeApp } from 'firebase/app';
import {
  initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, connectAuthEmulator,
  onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut,
  EmailAuthProvider, reauthenticateWithCredential, updatePassword,
} from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, connectFirestoreEmulator, doc, onSnapshot, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { normaliser, afficher } from './telephone.js';
import { demarrerSalon } from './salon.js';
import { demarrerRdv } from './rdv.js';
import { $, ADMIN } from './outils.js';

const DOMAINE = 'chafas-golden-hand.firebaseapp.com';
// Identifiants publics par nature : la protection vient de firestore.rules.
const app = initializeApp({
  apiKey: 'AIzaSyDrQWC1540YchFBAwod-Vx_gZwe3v9KGY8',
  authDomain: DOMAINE,
  projectId: 'chafas-golden-hand',
  messagingSenderId: '812206771176',
  appId: '1:812206771176:web:3962efee6665dd7906325d',
});
const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
// Copie locale : le catalogue déjà vu reste consultable sans réseau.
const base = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
if (location.hostname === 'localhost') {
  connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true });
  connectFirestoreEmulator(base, 'localhost', 8080);
}

const RESEAU = 'Connexion Internet trop faible. Réessayez.';

let rdv = null;
const salon = demarrerSalon(base, () => rdv?.salonChange());
rdv = demarrerRdv(base, salon);

// Menus : la page des clientes et la page du salon ont chacune leur lien.
const pages = ADMIN ? {
  gestion: 'gestion', planning: 'planning', nouveau: 'planning', deplacer: 'planning', modeles: 'modeles', modele: 'modeles', edition: 'modeles',
  clientes: 'clientes', annonce: 'gestion', infos: 'gestion', horaires: 'gestion', profil: 'profil',
} : { accueil: 'accueil', modeles: 'modeles', modele: 'modeles', reserver: 'agenda', agenda: 'agenda', contact: 'contact', profil: 'profil' };
const premiere = ADMIN ? 'gestion' : 'accueil';
let proprietaire = null; // null tant que l'accès n'est pas connu
let connectee = null;
let affichee = '';
let retour = '';
function ouvrir() {
  const [nom, parametre] = location.hash.slice(1).split('/');
  const demandee = nom in pages ? nom : premiere;
  const refusee = ADMIN && demandee !== 'profil' && !proprietaire;
  const page = !refusee ? demandee : connectee === false ? 'profil' : 'reserve';
  $('reserve-texte').textContent = proprietaire === null ? 'Chargement…'
    : "Votre compte est créé. Il reste à l'activer : prévenez la personne qui gère l'application. Cette page s'ouvrira ensuite toute seule.";
  document.querySelectorAll('main > section').forEach((x) => { x.hidden = x.id !== page; });
  document.querySelectorAll('nav a').forEach((a) => {
    if (a.hash === '#' + pages[page === 'profil' ? 'profil' : demandee]) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const cle = page + '/' + (parametre || '');
  if (cle === affichee) return;
  if (page === 'profil' && affichee.startsWith('reserver')) retour = '#' + affichee;
  else if (page !== 'profil') retour = '';
  affichee = cle;
  salon.ouvrir(page, parametre);
  rdv.ouvrir(page, parametre);
  scrollTo(0, 0);
}
function changerAcces(oui) {
  if (proprietaire === oui) return;
  proprietaire = oui;
  salon.changerAcces(ADMIN && !!oui);
  rdv.changerAcces(ADMIN && !!oui);
  $('proprietaire').hidden = !oui;
  ouvrir();
}
addEventListener('hashchange', ouvrir);
ouvrir();

// Profil
let inscription = false;
let fiche = null;
let occupe = false;
let suivis = [];

function voir(etat) {
  for (const e of ['attente', 'acces', 'nommer', 'f-mdp', 'connectee']) $(e).hidden = e !== etat;
}
function erreur(texte) {
  $('erreur').textContent = texte || '';
  $('erreur').hidden = !texte;
}
function mode(nouveau) {
  inscription = nouveau;
  $('titre-acces').textContent = $('envoyer').textContent = nouveau ? 'Créer mon compte' : 'Se connecter';
  $('noms').hidden = $('aide-mdp').hidden = !nouveau;
  $('oublie').hidden = nouveau;
  $('changer').textContent = nouveau ? "J'ai déjà un compte" : ADMIN ? 'Première fois ? Créer mon compte' : 'Nouvelle cliente ? Créer un compte';
  $('oublie').textContent = ADMIN ? "Mot de passe oublié ? Contactez la personne qui gère l'application." : 'Mot de passe oublié ? Contactez le salon.';
  $('mdp').autocomplete = nouveau ? 'new-password' : 'current-password';
  $('mdp').value = '';
  erreur();
}
function message(e) {
  switch (e.code) {
    case 'auth/email-already-in-use': return 'Ce numéro a déjà un compte. Connectez-vous.';
    case 'auth/invalid-credential': case 'auth/user-not-found': case 'auth/wrong-password':
      return 'Numéro ou mot de passe incorrect.';
    case 'actuel': return 'Le mot de passe actuel est incorrect.';
    case 'auth/weak-password': return 'Choisissez un mot de passe plus long.';
    case 'auth/too-many-requests': return "Trop d'essais. Attendez quelques minutes.";
    case 'auth/network-request-failed': case 'unavailable': case 'delai': return RESEAU;
    default: return 'Une erreur est survenue. Réessayez dans un instant.';
  }
}
async function lancer(action) {
  if (occupe) return;
  occupe = true;
  erreur();
  const boutons = document.querySelectorAll('#profil button');
  boutons.forEach((b) => { b.disabled = true; });
  let minuteur;
  try {
    await Promise.race([action(), new Promise((_, non) => {
      minuteur = setTimeout(() => non({ code: 'delai' }), 30000);
    })]);
  } catch (e) {
    erreur(message(e));
  } finally {
    clearTimeout(minuteur);
    occupe = false;
    boutons.forEach((b) => { b.disabled = false; });
    if (auth.currentUser && fiche === false) afficherFiche();
  }
}
async function enregistrer(prenom, nom) {
  const u = auth.currentUser;
  const noms = { prenom: prenom.trim().slice(0, 60), nom: nom.trim().slice(0, 60) };
  const ref = doc(base, 'clientes', u.uid);
  if (fiche) await updateDoc(ref, noms);
  else await setDoc(ref, { ...noms, telephone: u.email.split('@')[0], inscriteLe: serverTimestamp() });
}
function afficherFiche() {
  if (!fiche) {
    voir(occupe ? 'attente' : 'nommer');
    $('titre-nommer').textContent = 'Terminez votre inscription';
    $('annuler').hidden = true;
    return;
  }
  $('bonjour').textContent = 'Bonjour ' + fiche.prenom;
  $('v-nom').textContent = fiche.prenom + ' ' + fiche.nom;
  $('v-tel').textContent = afficher(fiche.telephone);
  $('v-date').textContent = fiche.inscriteLe
    ? fiche.inscriteLe.toDate().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  voir('connectee');
}

onAuthStateChanged(auth, (u) => {
  suivis.forEach((arreter) => arreter());
  suivis = [];
  fiche = null;
  connectee = !!u;
  rdv.changerCompte(u?.uid, null);
  changerAcces(u ? null : false);
  ouvrir();
  if (!u) { voir('acces'); return; }
  $('mdp').value = '';
  voir('attente');
  // Une absence lue dans la copie locale doit être confirmée par le serveur.
  const confirme = { includeMetadataChanges: true };
  let derniere = '';
  suivis.push(onSnapshot(doc(base, 'clientes', u.uid), confirme, (d) => {
    if (!d.exists() && d.metadata.fromCache) return;
    const version = JSON.stringify(d.data({ serverTimestamps: 'estimate' }) || null);
    if (version === derniere) return;
    derniere = version;
    fiche = d.exists() ? d.data({ serverTimestamps: 'estimate' }) : false;
    rdv.changerCompte(u.uid, fiche);
    afficherFiche();
    if (fiche && retour) location.hash = retour;
  }, (e) => erreur(message(e))));
  suivis.push(onSnapshot(doc(base, 'admins', u.uid), confirme, (d) => {
    if (d.exists() || !d.metadata.fromCache) changerAcces(d.exists());
  }, () => changerAcces(false)));
});

$('changer').onclick = () => mode(!inscription);
$('voir-mdp').onclick = () => {
  const cache = $('mdp').type === 'password';
  $('mdp').type = cache ? 'text' : 'password';
  $('voir-mdp').textContent = cache ? 'Cacher' : 'Voir';
};
$('acces').onsubmit = (ev) => {
  ev.preventDefault();
  const numero = normaliser($('numero').value);
  const mdp = $('mdp').value;
  if (inscription && (!$('prenom').value.trim() || !$('nom').value.trim())) return erreur('Indiquez votre prénom et votre nom.');
  if (!numero) return erreur("Vérifiez le numéro : 8 chiffres, ou l'indicatif du pays avec +.");
  if (inscription && mdp.length < 6) return erreur('Le mot de passe doit avoir au moins 6 caractères.');
  if (!mdp) return erreur('Indiquez votre mot de passe.');
  const adresse = numero + '@' + DOMAINE;
  lancer(async () => {
    if (inscription) {
      await createUserWithEmailAndPassword(auth, adresse, mdp);
      await enregistrer($('prenom').value, $('nom').value);
    } else await signInWithEmailAndPassword(auth, adresse, mdp);
  });
};
$('modifier').onclick = () => {
  erreur();
  $('titre-nommer').textContent = 'Modifier mon nom';
  $('prenom2').value = fiche.prenom;
  $('nom2').value = fiche.nom;
  $('annuler').hidden = false;
  voir('nommer');
};
$('ouvrir-mdp').onclick = () => { erreur(); $('mdp-ok').hidden = true; $('f-mdp').reset(); voir('f-mdp'); };
$('annuler-mdp').onclick = () => { erreur(); afficherFiche(); };
$('f-mdp').onsubmit = (ev) => {
  ev.preventDefault();
  const actuel = $('mdp-actuel').value;
  const nouveau = $('mdp-nouveau').value;
  if (!actuel) return erreur('Indiquez votre mot de passe actuel.');
  if (nouveau.length < 6) return erreur('Le nouveau mot de passe doit avoir au moins 6 caractères.');
  if (nouveau === actuel) return erreur('Choisissez un mot de passe différent.');
  lancer(async () => {
    const u = auth.currentUser;
    try {
      await reauthenticateWithCredential(u, EmailAuthProvider.credential(u.email, actuel));
    } catch (e) {
      throw e.code === 'auth/invalid-credential' || e.code === 'auth/wrong-password' ? { code: 'actuel' } : e;
    }
    await updatePassword(u, nouveau);
    $('f-mdp').reset();
    afficherFiche();
    $('mdp-ok').hidden = false;
  });
};
$('annuler').onclick = () => { erreur(); afficherFiche(); };
$('nommer').onsubmit = (ev) => {
  ev.preventDefault();
  if (!$('prenom2').value.trim() || !$('nom2').value.trim()) return erreur('Indiquez votre prénom et votre nom.');
  lancer(() => enregistrer($('prenom2').value, $('nom2').value));
};
document.querySelectorAll('.quitter').forEach((b) => { b.onclick = () => { mode(false); signOut(auth); }; });
mode(false);
