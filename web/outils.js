// Petits outils partagés par les pages.
export const $ = (id) => document.getElementById(id);
export const ADMIN = document.documentElement.dataset.mode === 'admin';
const LENT = 'Connexion Internet trop faible. Réessayez.';

export function el(balise, props = {}, ...enfants) {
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
// Le salon vit à l'heure de Niamey (UTC+1 toute l'année).
export const maintenant = () => {
  const t = new Date(Date.now() + 3600e3).toISOString();
  return { date: t.slice(0, 10), minute: Number(t.slice(11, 13)) * 60 + Number(t.slice(14, 16)) };
};
export const aujourdhui = () => maintenant().date;
export const jour = (t) => (t ? t.toDate().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
export const whatsapp = (numero, texte = '') =>
  `https://wa.me/${numero}${texte ? '?text=' + encodeURIComponent(texte) : ''}`;


/** Exécute un envoi en bloquant le formulaire et en affichant l'erreur éventuelle. */
export async function envoyer(zone, action) {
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
    erreur.textContent = e.code === 'pris' ? "Ce créneau vient d'être pris. Choisissez une autre heure."
        : e.code === 'permission-denied' ? 'Action refusée. Rechargez la page et réessayez.'
      : e.message === 'delai' || e.code === 'unavailable' ? LENT : 'Une erreur est survenue. Réessayez.';
  } finally {
    clearTimeout(t);
    delete zone.dataset.occupe;
    boutons.forEach((b) => { b.disabled = false; });
  }
}

export function confirmer(bouton, action) {
  if (bouton.dataset.sur) { delete bouton.dataset.sur; action(); return; }
  const texte = bouton.textContent;
  bouton.dataset.sur = '1';
  bouton.textContent = 'Touchez encore pour valider';
  setTimeout(() => { delete bouton.dataset.sur; bouton.textContent = texte; }, 4000);
}

export const jourLong = (date) => new Date(date + 'T12:00:00Z')
  .toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
export const jourCourt = (date) => new Date(date + 'T12:00:00Z')
  .toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
export const heure = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
export const plusJours = (date, n) => new Date(Date.parse(date + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);

/** Lien public des clientes, y compris depuis l'application Android où les pages sont incluses. */
export const LIEN_CLIENTES = location.hostname.endsWith('androidplatform.net') ? 'https://nasser-cml.github.io/salon-app/'
  : new URL(ADMIN ? '../' : './', location.href.split('#')[0]).href;
