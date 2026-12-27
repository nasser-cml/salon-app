// Rendez-vous : choix du créneau, demandes des clientes et agenda du salon.
import {
  collection, doc, onSnapshot, query, where, orderBy, limit, runTransaction, setDoc, updateDoc, writeBatch,
  serverTimestamp, Timestamp,
} from 'firebase/firestore';
import { normaliser, afficher } from './telephone.js';
import {
  $, el, prix, duree, maintenant, aujourdhui, whatsapp, envoyer, confirmer, jourLong, jourCourt, heure, plusJours, ADMIN, LIEN_CLIENTES } from './outils.js';

const PAS = 30; // minutes par créneau
const SEMAINE = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const STATUTS = { attente: 'En attente', confirme: 'Confirmé', annule: 'Annulé', termine: 'Terminé' };
const enMinutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const jourSemaine = (date) => new Date(date + 'T12:00:00Z').getUTCDay();
const debutDe = (date, minute) => Timestamp.fromDate(new Date(`${date}T${heure(minute)}:00+01:00`));

/** Heures de début possibles pour une date, selon les horaires, les blocages et les créneaux pris. */
export function heuresLibres(agenda, date, dureeMin, pris, depuis) {
  const horaire = agenda?.jours?.[jourSemaine(date)];
  if (!horaire) return [];
  const n = Math.ceil(dureeMin / PAS);
  const blocages = (agenda.blocages || []).filter((b) => b.date === date);
  const libres = [];
  for (let m = horaire.de; m + dureeMin <= horaire.a; m += PAS) {
    if (m < depuis) continue;
    if (blocages.some((b) => m < b.a && m + n * PAS > b.de)) continue;
    for (let p = 0; p < agenda.places; p++) {
      let libre = true;
      for (let i = 0; i < n && libre; i++) libre = !pris.has(`${date}_${m + i * PAS}_${p}`);
      if (libre) { libres.push(m); break; }
    }
  }
  return libres;
}

export function demarrerRdv(base, salon) {
  let agenda = null; // null : pas encore lu
  let compte = null; // { uid, fiche }
  let admin = false;
  let miens = null;
  let futurs = null;
  let passes = [];
  let arrets = [];
  let page = '';
  let cible = null;
  const lire = (r, suite) => onSnapshot(r, { includeMetadataChanges: true }, suite, () => {});

  /** Prend les créneaux et enregistre le rendez-vous d'un seul bloc : jamais deux fois la même place. */
  function reserver({ id, date, minute, dureeMin, anciens = [] }, champs) {
    const n = Math.ceil(dureeMin / PAS);
    const ref = id ? doc(base, 'rendezvous', id) : doc(collection(base, 'rendezvous'));
    return runTransaction(base, async (tx) => {
      for (let p = 0; p < agenda.places; p++) {
        const ids = Array.from({ length: n }, (_, i) => `${date}_${minute + i * PAS}_${p}`);
        const lus = await Promise.all(ids.map((x) => tx.get(doc(base, 'creneaux', x))));
        if (!lus.every((d) => !d.exists() || d.data().rdv === ref.id)) continue;
        anciens.filter((x) => !ids.includes(x)).forEach((x) => tx.delete(doc(base, 'creneaux', x)));
        lus.filter((d) => !d.exists()).forEach((d) => tx.set(d.ref, { date, rdv: ref.id }));
        const tout = { ...champs, date, minute, debut: debutDe(date, minute), creneaux: ids };
        if (id) tx.update(ref, tout); else tx.set(ref, { ...tout, creeLe: serverTimestamp() });
        return ref.id;
      }
      throw Object.assign(new Error('pris'), { code: 'pris' });
    });
  }
  function liberer(r, champs) {
    const lot = writeBatch(base);
    lot.update(doc(base, 'rendezvous', r.id), champs);
    r.creneaux.forEach((x) => lot.delete(doc(base, 'creneaux', x)));
    return lot.commit();
  }

  /** Sélecteur de jour et d'heure, utilisé par la cliente et par le salon. */
  function selecteur(zone) {
    const jours = el('div', { className: 'filtres' });
    const heures = el('div', { className: 'heures' });
    zone.append(el('p', { className: 'etiquette' }, 'Jour'), jours, el('p', { className: 'etiquette' }, 'Heure'), heures);
    let etat = { dureeMin: 0, ignorer: null };
    let date = null;
    let minute = null;
    let pris = null;
    let arret = null;
    let ecoutee = null;
    const seuil = () => {
      const n = maintenant();
      return date === n.date ? n.minute + (ADMIN ? 0 : 60) : 0;
    };
    function ecouter() {
      if (ecoutee === date) return;
      arret?.();
      ecoutee = date;
      pris = null;
      arret = date && lire(query(collection(base, 'creneaux'), where('date', '==', date)), (s) => {
        if (s.empty && s.metadata.fromCache && pris === null) return;
        pris = new Set(s.docs.filter((d) => d.data().rdv !== etat.ignorer).map((d) => d.id));
        dessiner();
      });
    }
    function dessiner() {
      const choix = [];
      for (let i = 0; i < 60 && choix.length < 30; i++) {
        const d = plusJours(aujourdhui(), i);
        const h = agenda?.jours?.[jourSemaine(d)];
        if (h && !(agenda.blocages || []).some((b) => b.date === d && b.de <= h.de && b.a >= h.a)) choix.push(d);
      }
      if (!choix.includes(date)) { date = choix[0] || null; minute = null; }
      jours.replaceChildren(...choix.map((d) => {
        const b = el('button', { type: 'button', onclick: () => { date = d; minute = null; ecouter(); dessiner(); } }, jourCourt(d));
        b.setAttribute('aria-pressed', String(d === date));
        return b;
      }));
      if (!date || !etat.dureeMin || pris === null) {
        heures.replaceChildren(el('p', { className: 'petit' }, !date ? 'Aucun jour ouvert.' : !etat.dureeMin ? "Choisissez d'abord une prestation." : 'Chargement…'));
        return;
      }
      const libres = heuresLibres(agenda, date, etat.dureeMin, pris, seuil());
      if (!libres.includes(minute)) minute = null;
      heures.replaceChildren(...(libres.length ? libres.map((m) => {
        const b = el('button', { type: 'button', onclick: () => { minute = m; dessiner(); } }, heure(m));
        b.setAttribute('aria-pressed', String(m === minute));
        return b;
      }) : [el('p', { className: 'petit' }, 'Complet ce jour-là. Choisissez un autre jour.')]));
    }
    return {
      regler(nouveau) {
        if (nouveau.ignorer !== undefined && nouveau.ignorer !== etat.ignorer) ecoutee = null;
        etat = { ...etat, ...nouveau };
        if (nouveau.date) { date = nouveau.date; minute = nouveau.minute ?? null; }
        dessiner(); ecouter(); dessiner();
      },
      arreter() { arret?.(); arret = null; ecoutee = null; },
      get choix() { return date && minute !== null ? { date, minute } : null; },
    };
  }
  const choixCliente = selecteur($('r-choix'));
  const choixSalon = selecteur($('n-choix'));
  const choixDeplacer = selecteur($('d-choix'));

  const options = (select, valeur) => {
    select.replaceChildren(el('option', { value: '' }, 'Choisir une prestation'),
      ...(salon.modeles || []).map((m) => el('option', { value: m.id }, `${m.nom} — ${prix(m.prix)}`)));
    select.value = (salon.modeles || []).some((m) => m.id === valeur) ? valeur : '';
  };
  const modele = (id) => (salon.modeles || []).find((m) => m.id === id);
  const resume = (m) => (m ? `${prix(m.prix)} · environ ${duree(m.duree)}` : '');

  // ---- Cliente ----
  function dessinerReserver() {
    const pret = agenda && agenda.jours && Object.keys(agenda.jours).length && (salon.modeles || []).length;
    $('r-ferme').hidden = !!pret;
    $('r-ferme').textContent = agenda === null || salon.modeles === null ? 'Chargement…'
      : "La réservation en ligne n'est pas encore ouverte. Contactez le salon.";
    $('f-reserver').hidden = !pret;
    $('r-connexion').hidden = !!compte?.fiche;
    $('r-envoyer').hidden = !compte?.fiche;
    if (!pret) return;
    options($('r-modele'), $('r-modele').value || cible);
    const m = modele($('r-modele').value);
    $('r-resume').textContent = resume(m);
    choixCliente.regler({ dureeMin: m?.duree || 0 });
  }
  $('r-modele').onchange = dessinerReserver;
  $('f-reserver').onsubmit = (ev) => {
    ev.preventDefault();
    const zone = $('f-reserver');
    const m = modele($('r-modele').value);
    const c = choixCliente.choix;
    if (!compte?.fiche) return;
    if (!m || !c) { zone.querySelector('.erreur').textContent = 'Choisissez la prestation, le jour et l\'heure.'; return; }
    envoyer(zone, async () => {
      await reserver({ ...c, dureeMin: m.duree }, {
        uid: compte.uid, cliente: `${compte.fiche.prenom} ${compte.fiche.nom}`, telephone: compte.fiche.telephone,
        modeleId: m.id, modele: m.nom, prix: m.prix, duree: m.duree, note: $('r-note').value.trim(), statut: 'attente',
      });
      zone.reset();
      $('envoyee').hidden = false;
      location.hash = '#agenda';
    });
  };
  const entete = (r) => [
    el('span', { className: 'statut ' + r.statut }, STATUTS[r.statut]),
    el('strong', {}, `${jourLong(r.date)} à ${heure(r.minute)}`),
  ];
  function dessinerMiens() {
    $('m-connexion').hidden = !!compte;
    $('m-vide').hidden = !compte || (miens !== null && miens.length > 0);
    $('m-vide').textContent = miens === null ? 'Chargement…' : "Vous n'avez pas encore de rendez-vous.";
    const n = Timestamp.now().toMillis();
    const actif = (r) => ['attente', 'confirme'].includes(r.statut) && r.debut.toMillis() > n;
    const tous = miens || [];
    const aVenir = tous.filter(actif).sort((a, b) => a.debut.toMillis() - b.debut.toMillis());
    const avant = tous.filter((r) => !actif(r)).sort((a, b) => b.debut.toMillis() - a.debut.toMillis());
    const carte = (r) => {
      const zone = el('article', { className: 'carte rdv' }, ...entete(r), el('p', {}, r.modele), el('small', {}, resume(r)));
      if (actif(r)) {
        if (salon.infos.whatsapp) zone.append(el('a', { className: 'bouton contour', target: '_blank', rel: 'noopener', href: whatsapp(salon.infos.whatsapp,
          `Bonjour, j'ai demandé un rendez-vous pour ${r.modele} le ${jourLong(r.date)} à ${heure(r.minute)}. ${r.cliente}`) }, 'Écrire au salon'));
        const b = el('button', { type: 'button', className: 'lien danger' }, 'Annuler ce rendez-vous');
        b.onclick = () => confirmer(b, () => envoyer(zone, () => liberer(r, { statut: 'annule', annulePar: 'cliente' })));
        zone.append(b, el('p', { className: 'erreur' }));
      } else if (modele(r.modeleId)) zone.append(el('a', { className: 'bouton contour', href: '#reserver/' + r.modeleId }, 'Réserver à nouveau'));
      return zone;
    };
    $('m-avenir').replaceChildren(...aVenir.map(carte));
    $('m-historique').hidden = !avant.length;
    $('m-passes').replaceChildren(...avant.map(carte));
  }

  // ---- Salon ----
  function carteSalon(r) {
    const zone = el('article', { className: 'carte rdv' }, ...entete(r), el('p', {}, `${r.cliente} — ${r.modele}`),
      el('small', {}, `${resume(r)}${r.telephone ? ' · ' + afficher(r.telephone) : ''}`));
    if (r.note) zone.append(el('p', { className: 'note' }, r.note));
    if (r.statut === 'annule' && r.annulePar === 'cliente') zone.append(el('p', { className: 'petit' }, 'Annulé par la cliente'));
    const bouton = (texte, classe, action) => {
      const b = el('button', { type: 'button', className: classe }, texte);
      b.onclick = () => action(b);
      zone.append(b);
    };
    const ref = doc(base, 'rendezvous', r.id);
    if (r.statut === 'attente') bouton('Confirmer', 'bouton', () => envoyer(zone, () => updateDoc(ref, { statut: 'confirme' })));
    if (r.statut === 'confirme' && r.date <= aujourdhui()) bouton('Marquer terminé', 'bouton', () => envoyer(zone, () => updateDoc(ref, { statut: 'termine' })));
    if (r.telephone && r.statut !== 'termine') {
      const texte = { attente: `Bonjour ${r.cliente}, nous avons bien reçu votre demande pour ${r.modele} le ${jourLong(r.date)} à ${heure(r.minute)}.`,
        confirme: `Bonjour ${r.cliente}, votre rendez-vous est confirmé : ${r.modele}, le ${jourLong(r.date)} à ${heure(r.minute)}. À bientôt ! Chafa's Golden Hand`,
        annule: `Bonjour ${r.cliente}, votre rendez-vous du ${jourLong(r.date)} à ${heure(r.minute)} est annulé. Écrivez-nous pour choisir une autre date. Chafa's Golden Hand` }[r.statut];
      zone.append(el('a', { className: 'bouton contour', target: '_blank', rel: 'noopener', href: whatsapp(r.telephone, texte) }, 'Prévenir sur WhatsApp'));
    }
    if (['attente', 'confirme'].includes(r.statut)) {
      zone.append(el('a', { className: 'lien', href: '#deplacer/' + r.id }, 'Déplacer'));
      bouton(r.statut === 'attente' ? 'Refuser' : 'Annuler', 'lien danger', (b) => confirmer(b, () => envoyer(zone, () => liberer(r, { statut: 'annule', annulePar: 'salon' }))));
    }
    zone.append(el('p', { className: 'erreur' }));
    return zone;
  }
  function dessinerSalon() {
    const tous = futurs || [];
    const attente = tous.filter((r) => r.statut === 'attente');
    const confirmes = tous.filter((r) => r.statut === 'confirme');
    const duJour = tous.filter((r) => r.date === aujourdhui() && ['confirme', 'termine'].includes(r.statut));
    $('n-jour').textContent = futurs ? duJour.length : '…';
    $('n-attente').textContent = futurs ? attente.length : '…';
    $('n-confirmes').textContent = futurs ? confirmes.length : '…';
    if (ADMIN) document.title = (attente.length ? `(${attente.length}) ` : '') + 'Espace salon';
    $('s-vide').hidden = futurs !== null && tous.some((r) => r.statut !== 'annule');
    $('s-vide').textContent = futurs === null ? 'Chargement…' : 'Aucun rendez-vous prévu.';
    $('s-attente').replaceChildren(...(attente.length ? [el('h2', {}, 'À confirmer'), ...attente.map(carteSalon)] : []));
    const blocs = [];
    let courant = '';
    for (const r of tous.filter((x) => ['confirme', 'termine'].includes(x.statut))) {
      if (r.date !== courant) { courant = r.date; blocs.push(el('h2', {}, r.date === aujourdhui() ? "Aujourd'hui" : jourLong(r.date))); }
      blocs.push(carteSalon(r));
    }
    $('s-agenda').replaceChildren(...blocs);
    const finis = [...tous.filter((r) => r.statut === 'annule'), ...passes];
    $('s-historique').hidden = !finis.length;
    $('s-passes').replaceChildren(...finis.map(carteSalon));
  }
  function dessinerNouveau() {
    const pret = !!(agenda?.jours && Object.keys(agenda.jours).length);
    $('n-ferme').hidden = pret;
    $('f-nouveau').hidden = !pret;
    if (!pret) return;
    options($('n-modele'), $('n-modele').value);
    const m = modele($('n-modele').value);
    $('n-resume').textContent = resume(m);
    choixSalon.regler({ dureeMin: m?.duree || 0 });
  }
  $('n-modele').onchange = dessinerNouveau;
  $('f-nouveau').onsubmit = (ev) => {
    ev.preventDefault();
    const zone = $('f-nouveau');
    const erreur = zone.querySelector('.erreur');
    const m = modele($('n-modele').value);
    const c = choixSalon.choix;
    const nom = $('n-nom').value.trim();
    const tel = $('n-tel').value.trim();
    if (!nom) { erreur.textContent = 'Indiquez le nom de la cliente.'; return; }
    if (tel && !normaliser(tel)) { erreur.textContent = 'Vérifiez le numéro : 8 chiffres, ou l\'indicatif avec +.'; return; }
    if (!m || !c) { erreur.textContent = 'Choisissez la prestation, le jour et l\'heure.'; return; }
    envoyer(zone, async () => {
      await reserver({ ...c, dureeMin: m.duree }, { uid: '', cliente: nom, telephone: tel ? normaliser(tel) : '',
        modeleId: m.id, modele: m.nom, prix: m.prix, duree: m.duree, note: '', statut: 'confirme' });
      zone.reset();
      location.hash = '#planning';
    });
  };
  function dessinerDeplacer(debut) {
    const r = (futurs || []).concat(passes).find((x) => x.id === cible);
    $('f-deplacer').hidden = !r;
    if (!r) { $('d-quoi').textContent = futurs === null ? 'Chargement…' : "Ce rendez-vous n'existe plus."; return; }
    $('d-quoi').textContent = `${r.cliente} — ${r.modele}. Actuellement ${jourLong(r.date)} à ${heure(r.minute)}.`;
    choixDeplacer.regler({ dureeMin: r.duree, ignorer: r.id, ...(debut ? { date: r.date } : {}) });
  }
  $('f-deplacer').onsubmit = (ev) => {
    ev.preventDefault();
    const zone = $('f-deplacer');
    const r = (futurs || []).concat(passes).find((x) => x.id === cible);
    const c = choixDeplacer.choix;
    if (!r || !c) { zone.querySelector('.erreur').textContent = 'Choisissez la nouvelle heure.'; return; }
    envoyer(zone, async () => {
      await reserver({ id: r.id, ...c, dureeMin: r.duree, anciens: r.creneaux }, { statut: 'confirme' });
      location.hash = '#planning';
    });
  };

  // ---- Horaires ----
  $('h-jours').replaceChildren(...[1, 2, 3, 4, 5, 6, 0].map((j) => el('div', { className: 'jour' },
    el('label', { className: 'case' }, el('input', { type: 'checkbox', id: 'h-' + j }), SEMAINE[j]),
    el('input', { type: 'time', id: `h-${j}-de`, step: 1800, ariaLabel: SEMAINE[j] + ', ouverture' }),
    el('input', { type: 'time', id: `h-${j}-a`, step: 1800, ariaLabel: SEMAINE[j] + ', fermeture' }))));
  function remplirHoraires() {
    for (let j = 0; j < 7; j++) {
      const h = agenda?.jours?.[j];
      $('h-' + j).checked = !!h;
      $(`h-${j}-de`).value = heure(h ? h.de : 540);
      $(`h-${j}-a`).value = heure(h ? h.a : 1140);
    }
    $('h-places').value = agenda?.places || 1;
    $('horaires-ok').hidden = true;
  }
  function dessinerBlocages() {
    const liste = (agenda?.blocages || []).filter((b) => b.date >= aujourdhui()).sort((a, b) => a.date.localeCompare(b.date) || a.de - b.de);
    $('b-liste').replaceChildren(...liste.map((x) => {
      const zone = el('article', { className: 'carte' }, el('strong', {}, jourLong(x.date)),
        el('p', {}, x.de === 0 && x.a === 1440 ? 'Toute la journée' : `De ${heure(x.de)} à ${heure(x.a)}`));
      const b = el('button', { type: 'button', className: 'lien danger' }, 'Débloquer');
      b.onclick = () => envoyer(zone, () => setDoc(doc(base, 'salon', 'agenda'),
        { blocages: agenda.blocages.filter((y) => y !== x) }, { merge: true }));
      zone.append(b, el('p', { className: 'erreur' }));
      return zone;
    }));
  }
  $('f-horaires').oninput = () => { $('horaires-ok').hidden = true; };
  $('f-horaires').onsubmit = (ev) => {
    ev.preventDefault();
    const zone = $('f-horaires');
    const erreur = zone.querySelector('.erreur');
    const jours = {};
    for (let j = 0; j < 7; j++) {
      if (!$('h-' + j).checked) continue;
      const de = $(`h-${j}-de`).value;
      const a = $(`h-${j}-a`).value;
      if (!de || !a || enMinutes(de) % PAS || enMinutes(a) % PAS || enMinutes(a) <= enMinutes(de)) {
        erreur.textContent = `${SEMAINE[j]} : choisissez des heures rondes ou des demi-heures, avec la fermeture après l'ouverture.`;
        return;
      }
      jours[j] = { de: enMinutes(de), a: enMinutes(a) };
    }
    const places = Number($('h-places').value);
    if (!Number.isInteger(places) || places < 1 || places > 10) { erreur.textContent = 'Indiquez entre 1 et 10 clientes en même temps.'; return; }
    envoyer(zone, async () => {
      await setDoc(doc(base, 'salon', 'agenda'), { jours, places, blocages: agenda?.blocages || [] });
      $('horaires-ok').hidden = false;
    });
  };
  $('f-bloquer').onsubmit = (ev) => {
    ev.preventDefault();
    const zone = $('f-bloquer');
    const erreur = zone.querySelector('.erreur');
    const date = $('b-date').value;
    const de = $('b-de').value;
    const a = $('b-a').value;
    if (!date || date < aujourdhui()) { erreur.textContent = 'Choisissez une date à venir.'; return; }
    if (!de !== !a || (de && enMinutes(a) <= enMinutes(de))) { erreur.textContent = 'Indiquez le début et la fin, ou laissez les deux vides.'; return; }
    envoyer(zone, async () => {
      const x = { date, de: de ? enMinutes(de) : 0, a: a ? enMinutes(a) : 1440 };
      await setDoc(doc(base, 'salon', 'agenda'), { blocages: [...(agenda?.blocages || []).filter((b) => b.date >= aujourdhui()), x] }, { merge: true });
      zone.reset();
    });
  };

  /** Étapes de démarrage de la propriétaire, cochées au fur et à mesure. */
  function dessinerGuide() {
    const fait = {
      'g-horaires': !!(agenda?.jours && Object.keys(agenda.jours).length),
      'g-infos': !!(salon.infos.adresse && salon.infos.whatsapp),
      'g-modele': !!salon.modeles?.length,
    };
    for (const [id, oui] of Object.entries(fait)) $(id).className = oui ? 'fait' : '';
    $('guide').hidden = !admin || agenda === null || salon.modeles === null || Object.values(fait).every(Boolean);
  }
  $('voir-clientes').href = LIEN_CLIENTES;
  $('partager').href = whatsapp('', `Bonjour ! Découvrez nos modèles et prenez rendez-vous en ligne : ${LIEN_CLIENTES}\nChafa's Golden Hand`);

  // ---- Temps réel ----
  const ligne = (d) => ({ id: d.id, ...d.data({ serverTimestamps: 'estimate' }) });
  let horairesLus = false;
  lire(doc(base, 'salon', 'agenda'), (d) => {
    if (!d.exists() && d.metadata.fromCache) return;
    agenda = d.data() || {};
    if (page === 'horaires' && !horairesLus) remplirHoraires();
    horairesLus = true;
    dessinerBlocages();
    dessinerGuide();
    if (page === 'reserver') dessinerReserver();
    if (page === 'nouveau') dessinerNouveau();
    if (page === 'deplacer') dessinerDeplacer();
  });
  function suivreCompte() {
    arrets.forEach((x) => x());
    arrets = [];
    miens = null;
    futurs = null;
    passes = [];
    if (admin) {
      const minuit = debutDe(aujourdhui(), 0);
      const rdv = collection(base, 'rendezvous');
      arrets.push(lire(query(rdv, where('debut', '>=', minuit), orderBy('debut')), (s) => {
        if (s.empty && s.metadata.fromCache) return;
        futurs = s.docs.map(ligne);
        dessinerSalon();
        if (page === 'deplacer' && !$('f-deplacer').dataset.occupe) dessinerDeplacer();
      }));
      arrets.push(lire(query(rdv, where('debut', '<', minuit), orderBy('debut', 'desc'), limit(100)), (s) => {
        passes = s.docs.map(ligne);
        dessinerSalon();
      }));
    } else if (compte && !ADMIN) {
      arrets.push(lire(query(collection(base, 'rendezvous'), where('uid', '==', compte.uid)), (s) => {
        if (s.empty && s.metadata.fromCache) return;
        miens = s.docs.map(ligne);
        dessinerMiens();
      }));
    }
    dessinerMiens();
    dessinerSalon();
  }
  suivreCompte();

  return {
    ouvrir(nom, parametre) {
      page = nom;
      cible = parametre || null;
      choixCliente.arreter(); choixSalon.arreter(); choixDeplacer.arreter();
      if (nom !== 'agenda') $('envoyee').hidden = true;
      if (nom === 'reserver') { $('r-modele').value = cible || ''; dessinerReserver(); }
      if (nom === 'nouveau') dessinerNouveau();
      if (nom === 'deplacer') dessinerDeplacer(true);
      if (nom === 'horaires') { remplirHoraires(); dessinerBlocages(); }
    },
    changerCompte(uid, fiche) {
      const autre = compte?.uid !== uid;
      compte = uid ? { uid, fiche: fiche || null } : null;
      if (autre) suivreCompte();
      if (page === 'reserver') dessinerReserver();
    },
    changerAcces(oui) {
      if (admin === oui) return;
      admin = oui;
      suivreCompte();
      dessinerGuide();
    },
    salonChange() {
      dessinerGuide();
      dessinerMiens();
      if (page === 'reserver') dessinerReserver();
      if (page === 'nouveau') dessinerNouveau();
    },
  };
}
