// Contenu du salon : modèles, annonces, coordonnées, et leur gestion par la propriétaire.
import {
  collection, doc, onSnapshot, getDoc, setDoc, deleteDoc, addDoc, writeBatch, query, orderBy,
  serverTimestamp, Bytes,
} from 'firebase/firestore';
import { normaliser, afficher } from './telephone.js';

const $ = (id) => document.getElementById(id);
const CATEGORIES = ['Tresses', 'Coiffure', 'Perruques', 'Poses', 'Henné', 'Maquillage', 'Soins'];
const LENT = 'Connexion Internet trop faible. Réessayez.';

function el(balise, props = {}, ...enfants) {
  const e = Object.assign(document.createElement(balise), props);
  e.append(...enfants.filter((x) => x != null && x !== ''));
  return e;
}
export const prix = (n) => n.toLocaleString('fr-FR') + ' FCFA';
export function duree(min) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h ? `${h} h${m ? ' ' + String(m).padStart(2, '0') : ''}` : `${m} min`;
}
const aujourdhui = () => {
  const d = new Date();
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const jour = (t) => (t ? t.toDate().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
const whatsapp = (numero, texte = '') =>
  `https://wa.me/${numero}${texte ? '?text=' + encodeURIComponent(texte) : ''}`;

/** Réduit une photo du téléphone pour qu'elle passe avec une connexion faible. */
async function reduire(source, cote, poidsMax) {
  const r = Math.min(1, cote / Math.max(source.naturalWidth, source.naturalHeight));
  const c = el('canvas', { width: Math.round(source.naturalWidth * r), height: Math.round(source.naturalHeight * r) });
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, c.width, c.height);
  x.drawImage(source, 0, 0, c.width, c.height);
  for (let q = 0.82; ; q -= 0.1) {
    const b = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', q));
    if (!b) throw new Error('photo');
    if (b.size <= poidsMax || q < 0.35) return Bytes.fromUint8Array(new Uint8Array(await b.arrayBuffer()));
  }
}
const adresses = new Map();
function image(cle, octets) {
  const ancienne = adresses.get(cle);
  if (ancienne?.octets.isEqual(octets)) return ancienne.url;
  if (ancienne) URL.revokeObjectURL(ancienne.url);
  const url = URL.createObjectURL(new Blob([octets.toUint8Array()], { type: 'image/jpeg' }));
  adresses.set(cle, { octets, url });
  return url;
}

export function demarrerSalon(base) {
  let admin = false;
  let modeles = null;
  let annonces = [];
  let infos = {};
  let clientes = null;
  let arretClientes = null;
  let filtre = '';
  let cible = null; // modèle affiché ou modifié
  let photo = null; // nouvelle photo choisie : { grande, vignette }
  let page = 'accueil';
  let saisie = false;

  /** Exécute un envoi en bloquant le formulaire et en affichant l'erreur éventuelle. */
  async function envoyer(zone, action) {
    if (zone.dataset.occupe) return;
    const erreur = zone.querySelector('.erreur');
    const boutons = zone.querySelectorAll('button');
    zone.dataset.occupe = '1';
    erreur.textContent = '';
    boutons.forEach((b) => { b.disabled = true; });
    let t;
    try {
      await Promise.race([action(), new Promise((_, non) => { t = setTimeout(() => non(new Error('delai')), 60000); })]);
    } catch (e) {
      erreur.textContent = e.code === 'permission-denied' ? "Ce compte n'a pas l'accès propriétaire."
        : e.message === 'delai' || e.code === 'unavailable' ? LENT : 'Une erreur est survenue. Réessayez.';
    } finally {
      clearTimeout(t);
      delete zone.dataset.occupe;
      boutons.forEach((b) => { b.disabled = false; });
    }
  }

  // ---- Affichage public ----
  function carteModele(m) {
    return el('a', { className: 'modele', href: '#modele/' + m.id },
      m.vignette ? el('img', { src: image('v' + m.id, m.vignette), alt: '' }) : el('span', { className: 'sans-photo' }, 'Photo à venir'),
      el('strong', {}, m.nom), el('span', { className: 'prix' }, prix(m.prix)), el('small', {}, duree(m.duree)));
  }
  function dessinerModeles() {
    $('ajouter-modele').hidden = !admin;
    const presentes = [...new Set((modeles || []).map((m) => m.categorie))].sort((a, b) => a.localeCompare(b, 'fr'));
    if (!presentes.includes(filtre)) filtre = '';
    $('filtres').hidden = presentes.length < 2;
    $('filtres').replaceChildren(...['', ...presentes].map((c) => {
      const b = el('button', { type: 'button', onclick: () => { filtre = c; dessinerModeles(); } }, c || 'Tout');
      b.setAttribute('aria-pressed', String(c === filtre));
      return b;
    }));
    const liste = (modeles || []).filter((m) => !filtre || m.categorie === filtre);
    $('grille').replaceChildren(...liste.map(carteModele));
    $('sans-modele').hidden = liste.length > 0;
    $('sans-modele').textContent = modeles === null ? 'Chargement…'
      : admin ? 'Ajoutez votre premier modèle avec le bouton ci-dessus.' : 'Les modèles du salon arrivent bientôt.';
    const populaires = (modeles || []).filter((m) => m.populaire).slice(0, 6);
    $('populaires').hidden = !populaires.length;
    $('grille-populaires').replaceChildren(...populaires.map(carteModele));
  }
  async function dessinerModele() {
    const m = (modeles || []).find((x) => x.id === cible);
    $('detail').hidden = !m;
    $('detail-absent').hidden = !!m;
    $('detail-absent').textContent = modeles === null ? 'Chargement…' : "Ce modèle n'existe plus.";
    if (!m) return;
    $('d-nom').textContent = m.nom;
    $('d-prix').textContent = `${prix(m.prix)} · environ ${duree(m.duree)}`;
    $('d-categorie').textContent = m.categorie;
    $('d-description').textContent = m.description;
    $('d-admin').hidden = !admin;
    $('d-modifier').href = '#edition/' + m.id;
    const img = $('d-photo');
    img.hidden = !m.vignette;
    if (!m.vignette) return;
    const connue = adresses.get('g' + m.id);
    img.src = connue && connue.version === m.photoLe ? connue.url : image('v' + m.id, m.vignette);
    img.alt = m.nom;
    if (connue && connue.version === m.photoLe) return;
    try {
      const p = await getDoc(doc(base, 'photos', m.id));
      if (!p.exists() || cible !== m.id) return;
      img.src = image('g' + m.id, p.data().image);
      adresses.get('g' + m.id).version = m.photoLe;
    } catch { /* La vignette reste affichée. */ }
  }
  const enCours = () => annonces.filter((a) => !a.fin || a.fin >= aujourdhui());
  function dessinerAnnonces() {
    const visibles = enCours();
    $('annonces').hidden = !visibles.length;
    $('annonces').replaceChildren(...visibles.map((a) =>
      el('article', { className: 'carte annonce' }, el('h2', {}, a.titre), el('p', {}, a.texte))));
    $('liste-annonces').replaceChildren(...annonces.map((a) => {
      const zone = el('article', { className: 'carte' },
        el('strong', {}, a.titre), el('p', {}, a.texte),
        el('small', {}, a.fin ? (a.fin < aujourdhui() ? 'Terminée' : 'Visible jusqu\'au ' + a.fin.split('-').reverse().join('/')) : 'Sans date de fin'),
        el('a', { className: 'bouton contour', target: '_blank', rel: 'noopener',
          href: whatsapp('', `*${a.titre}*\n${a.texte}\n\nChafa's Golden Hand : ${location.origin + location.pathname}`) }, 'Partager sur WhatsApp'));
      const suppr = el('button', { type: 'button', className: 'lien danger' }, 'Supprimer');
      suppr.onclick = () => confirmer(suppr, () => envoyer(zone, () => deleteDoc(doc(base, 'annonces', a.id))));
      zone.append(suppr, el('p', { className: 'erreur' }));
      return zone;
    }));
  }
  function dessinerContact() {
    const i = infos;
    const vide = !(i.adresse || i.horaires || i.telephone || i.whatsapp);
    $('contact-vide').hidden = !vide;
    $('presentation').hidden = !i.presentation;
    $('presentation').textContent = i.presentation || '';
    const lignes = [];
    if (i.adresse) lignes.push(el('dt', {}, 'Adresse'), el('dd', {}, i.adresse));
    if (i.horaires) lignes.push(el('dt', {}, 'Horaires'), el('dd', {}, i.horaires));
    if (i.telephone) lignes.push(el('dt', {}, 'Téléphone'), el('dd', {}, afficher(i.telephone)));
    if (i.whatsapp) lignes.push(el('dt', {}, 'WhatsApp'), el('dd', {}, afficher(i.whatsapp)));
    $('coordonnees').hidden = vide;
    $('coordonnees').replaceChildren(...lignes);
    const lien = (texte, href, plein) => el('a', { className: 'bouton' + (plein ? '' : ' contour'), href, target: '_blank', rel: 'noopener' }, texte);
    const actions = [];
    if (i.whatsapp) actions.push(lien('Écrire sur WhatsApp', whatsapp(i.whatsapp, 'Bonjour, je vous écris depuis l\'application du salon.'), true));
    if (i.telephone) actions.push(lien('Appeler le salon', 'tel:+' + i.telephone));
    if (i.carte || i.adresse) actions.push(lien('Ouvrir dans Google Maps', i.carte || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(i.adresse)));
    $('contact-actions').replaceChildren(...actions);
  }

  // ---- Gestion ----
  function confirmer(bouton, action) {
    if (bouton.dataset.sur) { delete bouton.dataset.sur; action(); return; }
    const texte = bouton.textContent;
    bouton.dataset.sur = '1';
    bouton.textContent = 'Touchez encore pour supprimer';
    setTimeout(() => { delete bouton.dataset.sur; bouton.textContent = texte; }, 4000);
  }
  function dessinerGestion() {
    const semaine = Date.now() - 7 * 864e5;
    $('n-clientes').textContent = clientes ? clientes.length : '…';
    $('n-nouvelles').textContent = clientes ? clientes.filter((c) => c.inscriteLe && c.inscriteLe.toMillis() > semaine).length : '…';
    $('n-modeles').textContent = modeles ? modeles.length : '…';
    const cherche = $('chercher').value.trim().toLocaleLowerCase('fr');
    const chiffres = cherche.replace(/\D/g, '');
    const liste = (clientes || []).filter((c) => !cherche
      || `${c.prenom} ${c.nom}`.toLocaleLowerCase('fr').includes(cherche) || (chiffres && c.telephone.includes(chiffres)));
    $('liste-clientes').replaceChildren(...liste.map((c) => el('article', { className: 'carte' },
      el('strong', {}, `${c.prenom} ${c.nom}`), el('p', {}, afficher(c.telephone)), el('small', {}, 'Inscrite le ' + jour(c.inscriteLe)),
      el('a', { className: 'bouton contour', href: whatsapp(c.telephone, `Bonjour ${c.prenom}, ici Chafa's Golden Hand.`), target: '_blank', rel: 'noopener' }, 'Écrire sur WhatsApp'))));
    $('sans-cliente').hidden = liste.length > 0;
    $('sans-cliente').textContent = clientes === null ? 'Chargement…' : cherche ? 'Aucune cliente trouvée.' : 'Aucune cliente inscrite pour le moment.';
  }
  function remplirEdition() {
    const m = cible === 'nouveau' ? null : (modeles || []).find((x) => x.id === cible);
    photo = null;
    $('f-modele').reset();
    $('titre-edition').textContent = m ? 'Modifier le modèle' : 'Ajouter un modèle';
    $('m-nom').value = m?.nom || '';
    $('m-categorie').value = m?.categorie || '';
    $('m-prix').value = m?.prix ?? '';
    $('m-heures').value = m ? Math.floor(m.duree / 60) : '';
    $('m-minutes').value = m ? m.duree % 60 : '';
    $('m-description').value = m?.description || '';
    $('m-populaire').checked = !!m?.populaire;
    $('m-apercu').hidden = !m?.vignette;
    if (m?.vignette) $('m-apercu').src = image('v' + m.id, m.vignette);
    $('supprimer-modele').hidden = !m;
    $('f-modele').querySelector('.erreur').textContent = '';
  }
  $('categories').replaceChildren(...CATEGORIES.map((c) => el('option', { value: c })));
  $('m-photo').onchange = async () => {
    const f = $('m-photo').files[0];
    if (!f) return;
    const erreur = $('f-modele').querySelector('.erreur');
    erreur.textContent = '';
    const img = new Image();
    img.src = URL.createObjectURL(f);
    try {
      await img.decode();
      photo = { grande: await reduire(img, 1200, 220000), vignette: await reduire(img, 420, 30000) };
      $('m-apercu').src = image('apercu', photo.grande);
      $('m-apercu').hidden = false;
    } catch {
      photo = null;
      erreur.textContent = 'Cette photo ne peut pas être lue. Choisissez-en une autre.';
    } finally { URL.revokeObjectURL(img.src); }
  };
  $('f-modele').onsubmit = (ev) => {
    ev.preventDefault();
    const zone = $('f-modele');
    const erreur = zone.querySelector('.erreur');
    const nom = $('m-nom').value.trim();
    const categorie = $('m-categorie').value.trim();
    const montant = Number($('m-prix').value.replace(/[\s\u00a0\u202f.]/g, ''));
    const minutes = Number($('m-heures').value || 0) * 60 + Number($('m-minutes').value || 0);
    if (!nom || !categorie) { erreur.textContent = 'Indiquez le nom et la catégorie.'; return; }
    if (!$('m-prix').value.trim() || !Number.isInteger(montant) || montant < 0 || montant > 10000000) { erreur.textContent = 'Indiquez le prix en FCFA, en chiffres.'; return; }
    if (!Number.isInteger(minutes) || minutes < 5 || minutes > 1440) { erreur.textContent = 'Indiquez la durée, entre 5 minutes et 24 heures.'; return; }
    const ancien = cible === 'nouveau' ? null : cible;
    const nouvelle = photo;
    envoyer(zone, async () => {
      const ref = ancien ? doc(base, 'modeles', ancien) : doc(collection(base, 'modeles'));
      const lot = writeBatch(base);
      const d = { nom, categorie, prix: montant, duree: minutes, description: $('m-description').value.trim(), populaire: $('m-populaire').checked };
      if (!ancien) d.ajouteLe = serverTimestamp();
      if (nouvelle) {
        d.vignette = nouvelle.vignette;
        d.photoLe = Date.now();
        lot.set(doc(base, 'photos', ref.id), { image: nouvelle.grande });
      }
      lot.set(ref, d, { merge: true });
      await lot.commit();
      if (page === 'edition') location.replace('#modele/' + ref.id);
    });
  };
  $('supprimer-modele').onclick = (ev) => confirmer(ev.currentTarget, () => envoyer($('f-modele'), async () => {
    const lot = writeBatch(base);
    lot.delete(doc(base, 'modeles', cible));
    lot.delete(doc(base, 'photos', cible));
    await lot.commit();
    location.replace('#modeles');
  }));
  $('f-annonce').onsubmit = (ev) => {
    ev.preventDefault();
    const zone = $('f-annonce');
    const titre = $('a-titre').value.trim();
    const texte = $('a-texte').value.trim();
    if (!titre || !texte) { zone.querySelector('.erreur').textContent = 'Indiquez le titre et le message.'; return; }
    envoyer(zone, async () => {
      await addDoc(collection(base, 'annonces'), { titre, texte, fin: $('a-fin').value || '', creeLe: serverTimestamp() });
      zone.reset();
    });
  };
  $('f-infos').onsubmit = (ev) => {
    ev.preventDefault();
    const zone = $('f-infos');
    const erreur = zone.querySelector('.erreur');
    const tel = $('i-telephone').value.trim();
    const wa = $('i-whatsapp').value.trim();
    const carte = $('i-carte').value.trim();
    if ((tel && !normaliser(tel)) || (wa && !normaliser(wa))) { erreur.textContent = 'Vérifiez les numéros : 8 chiffres, ou l\'indicatif avec +.'; return; }
    if (carte && !/^https:\/\/(www\.google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)/.test(carte)) { erreur.textContent = 'Collez le lien « Partager » de Google Maps.'; return; }
    $('infos-ok').hidden = true;
    envoyer(zone, async () => {
      await setDoc(doc(base, 'salon', 'infos'), {
        presentation: $('i-presentation').value.trim(), adresse: $('i-adresse').value.trim(), horaires: $('i-horaires').value.trim(),
        telephone: tel ? normaliser(tel) : '', whatsapp: wa ? normaliser(wa) : '', carte,
      });
      $('infos-ok').hidden = false;
    });
  };
  function remplirInfos() {
    for (const c of ['presentation', 'adresse', 'horaires', 'carte']) $('i-' + c).value = infos[c] || '';
    for (const c of ['telephone', 'whatsapp']) $('i-' + c).value = infos[c] ? afficher(infos[c]) : '';
  }
  // Une mise à jour reçue ne doit jamais effacer un texte en cours de saisie.
  $('f-infos').oninput = () => { saisie = true; $('infos-ok').hidden = true; };
  $('chercher').oninput = dessinerGestion;

  // ---- Lecture en temps réel ----
  const lire = (reference, suite) => onSnapshot(reference, { includeMetadataChanges: true }, suite, () => {});
  lire(query(collection(base, 'modeles'), orderBy('ajouteLe', 'desc')), (s) => {
    if (s.empty && s.metadata.fromCache && modeles === null) return;
    const premiere = modeles === null;
    modeles = s.docs.map((d) => ({ id: d.id, ...d.data() }));
    dessinerModeles();
    dessinerModele();
    dessinerGestion();
    if (premiere && page === 'edition') remplirEdition();
  });
  lire(query(collection(base, 'annonces'), orderBy('creeLe', 'desc')), (s) => {
    annonces = s.docs.map((d) => ({ id: d.id, ...d.data() }));
    dessinerAnnonces();
  });
  lire(doc(base, 'salon', 'infos'), (d) => {
    infos = d.data() || {};
    dessinerContact();
    if (page === 'infos' && !saisie) remplirInfos();
  });
  dessinerModeles();
  dessinerContact();
  dessinerGestion();

  return {
    ouvrir(nom, parametre) {
      page = nom;
      cible = parametre || null;
      if (nom === 'modele') dessinerModele();
      if (nom === 'edition') remplirEdition();
      if (nom === 'infos') { saisie = false; $('infos-ok').hidden = true; remplirInfos(); }
    },
    changerAcces(oui) {
      if (admin === oui) return;
      admin = oui;
      arretClientes?.();
      arretClientes = null;
      clientes = null;
      if (admin) {
        arretClientes = lire(query(collection(base, 'clientes'), orderBy('inscriteLe', 'desc')), (s) => {
          if (s.empty && s.metadata.fromCache) return;
          clientes = s.docs.map((d) => d.data({ serverTimestamps: 'estimate' }));
          dessinerGestion();
        });
      }
      dessinerModeles();
      dessinerModele();
      dessinerGestion();
    },
  };
}
