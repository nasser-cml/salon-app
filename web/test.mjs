// Parcours complet sur WebKit (moteur de Safari), format iPhone, avec une base Firebase locale.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { webkit, devices } from 'playwright';
import { normaliser } from './telephone.js';

for (const n of ['90123456', '90 12 34 56', '+227 90 12 34 56', '0022790123456']) assert.equal(normaliser(n), '22790123456');
for (const n of ['', '9012345', 'abc', '+227 9012']) assert.equal(normaliser(n), null);

const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2' };
createServer(async (q, r) => {
  const f = new URL(q.url, 'http://x').pathname.replace(/\/$/, '/index.html');
  try { const c = await readFile('../docs' + f); r.setHeader('Content-Type', types[f.split('.').pop()] || 'application/octet-stream'); r.end(c); }
  catch { r.statusCode = 404; r.end(); }
}).listen(5055);
await mkdir('captures', { recursive: true });
const nav = await webkit.launch();
let p = await (await nav.newContext({ ...devices['iPhone 13'], locale: 'fr-FR' })).newPage();
p.on('pageerror', (e) => { console.error(e); process.exitCode = 1; });
const photo = (n) => p.screenshot({ path: `captures/web-${n}.png` });
await p.goto('http://localhost:5055/');
await p.waitForLoadState('networkidle').catch(() => {});
await photo('accueil');
assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'débordement');
await p.click('nav.client-seul a[href="#profil"]');
await p.waitForSelector('#changer'); await photo('connexion');
await p.click('#changer');
await p.fill('#prenom', 'Aïcha'); await p.fill('#nom', 'Essai'); await p.fill('#numero', '90 00 00 02'); await p.fill('#mdp', 'secret-essai');
await photo('inscription');
await p.click('#envoyer');
await p.waitForFunction(() => document.getElementById('v-date').textContent && !document.getElementById('connectee').hidden);
assert.equal(await p.textContent('#v-tel'), '+227 90 00 00 02'); await photo('profil');
await p.waitForFunction(() => !document.getElementById('modifier').disabled);
await p.click('#modifier'); await p.fill('#prenom2', 'Fati'); await p.click('#nommer .bouton');
await p.waitForSelector('text=Bonjour Fati');
await p.reload(); await p.waitForSelector('text=Bonjour Fati');
await p.click('#connectee .quitter');
await p.fill('#numero', '+22790000002'); await p.fill('#mdp', 'mauvais'); await p.click('#envoyer');
await p.waitForSelector('text=Numéro ou mot de passe incorrect.');
await p.fill('#mdp', 'secret-essai'); await p.click('#envoyer');
await p.waitForSelector('text=Bonjour Fati');
console.log('Comptes : réussi');

const A = 'http://localhost:5055/admin/';
const C = 'http://localhost:5055/';
const cliente = p;
const page = async () => {
  const x = await (await nav.newContext({ ...devices['iPhone 13'], locale: 'fr-FR' })).newPage();
  x.on('pageerror', (e) => { console.error(e); process.exitCode = 1; });
  return x;
};
async function entrer(x, numero, creer) {
  if (creer) { await x.click('#changer'); await x.fill('#prenom', creer); await x.fill('#nom', 'Essai'); }
  await x.fill('#numero', numero); await x.fill('#mdp', 'secret-essai'); await x.click('#envoyer');
}

// Accès propriétaire donné comme dans la console Firebase, hors des règles.
const racine = 'http://127.0.0.1:8080/v1/projects/chafas-golden-hand/databases/(default)/documents';
const cles = { Authorization: 'Bearer owner', 'Content-Type': 'application/json' };
const inscrites = await (await fetch(racine + '/clientes', { headers: cles })).json();
const uid = inscrites.documents[0].name.split('/').pop();
assert.ok((await fetch(`${racine}/admins?documentId=${uid}`, { method: 'POST', headers: cles, body: '{"fields":{}}' })).ok);
p = await page();
// Le lien du salon demande une connexion, puis ouvre la gestion.
await p.goto(A); await p.waitForSelector('#acces:not([hidden])'); await p.screenshot({ path: 'captures/web-admin-connexion.png' });
await entrer(p, '90000002');
await p.waitForSelector('#gestion:not([hidden])');
await p.waitForFunction(() => document.getElementById('n-clientes').textContent === '1');
await p.waitForSelector('#guide:not([hidden])'); await photo('gestion');

// Ajout d'un modèle avec photo.
await p.goto(A + '#edition/nouveau');
await p.setInputFiles('#m-photo', '../docs/logo.webp');
await p.waitForSelector('#m-apercu:not([hidden])');
await p.fill('#m-nom', 'Tresses collées'); await p.fill('#m-categorie', 'Tresses'); await p.fill('#m-prix', '15 000');
await p.fill('#m-heures', '3'); await p.fill('#m-minutes', '30'); await p.fill('#m-description', 'Exemple pour le test.'); await p.check('#m-populaire');
await photo('ajout');
await p.click('#f-modele button.bouton');
await p.waitForSelector('#detail:not([hidden])');
assert.match(await p.textContent('#d-prix'), /15\s000 FCFA · environ 3 h 30/);
await p.waitForTimeout(800); await photo('modele');
assert.ok((await (await fetch(racine + '/photos', { headers: cles })).json()).documents.length === 1);

// Modification du prix sans perdre la photo.
await p.click('#d-modifier'); await p.fill('#m-prix', '12000'); await p.click('#f-modele button.bouton');
await p.waitForFunction(() => /12\s000/.test(document.getElementById('d-prix').textContent) && !document.getElementById('modele').hidden);
assert.ok(await p.isVisible('#d-photo'));

// Depuis la liste : nom et prix, puis photo remplacée en un geste.
const avant = await (await fetch(racine + '/photos', { headers: cles })).text();
await p.goto(A + '#modeles'); await p.click('#grille .gestion-modele a.mini');
assert.equal(await p.inputValue('#m-nom'), 'Tresses collées'); assert.equal(await p.textContent('#m-photo-texte'), 'Remplacer la photo');
await p.fill('#m-nom', 'Nattes collées'); await p.fill('#m-prix', '9000'); await p.click('#f-modele button.bouton');
await p.waitForFunction(() => document.getElementById('d-nom').textContent === 'Nattes collées' && /9\s000/.test(document.getElementById('d-prix').textContent));
await p.goto(A + '#modeles');
const [choix] = await Promise.all([p.waitForEvent('filechooser'), p.click('#grille .gestion-modele button.mini')]);
await choix.setFiles('../docs/tresse.webp');
await p.waitForSelector('text=Photo enregistrée'); await photo('liste-salon');
assert.notEqual(await (await fetch(racine + '/photos', { headers: cles })).text(), avant);

// Un modèle sans photo montre le dessin de sa catégorie.
await p.goto(A + '#edition/nouveau');
await p.fill('#m-nom', 'Henné essai'); await p.fill('#m-categorie', 'Henné'); await p.fill('#m-prix', '3000'); await p.fill('#m-heures', '1');
await p.click('#f-modele button.bouton'); await p.waitForSelector('#d-modifier');
await p.waitForFunction(() => document.getElementById('d-nom').textContent === 'Henné essai');
await p.goto(A + '#modeles');
await p.waitForFunction(() => document.querySelector('.sans-photo img')?.naturalWidth > 0); await photo('sans-photo');
await p.click('#grille .modele:has(.sans-photo)'); await p.click('#d-modifier');
await p.click('#supprimer-modele'); await p.click('#supprimer-modele');
await p.waitForFunction(() => document.querySelectorAll('#grille .modele').length === 1 && !document.getElementById('modeles').hidden);

// Annonce et coordonnées.
await p.goto(A + '#annonce');
await p.fill('#a-titre', 'Promotion henné'); await p.fill('#a-texte', 'Exemple pour le test.'); await p.click('#f-annonce button.bouton');
await p.waitForSelector('#liste-annonces article');
await p.goto(A + '#infos');
await p.fill('#i-adresse', 'Niamey, exemple'); await p.fill('#i-horaires', 'Lundi à samedi : 9 h à 19 h'); await p.fill('#i-whatsapp', '90 00 00 03');
await p.click('#f-infos button.bouton'); await p.waitForSelector('#infos-ok:not([hidden])');

// Ce que voit une visiteuse sans compte.
const v = await page();
await v.goto('http://localhost:5055/');
await v.waitForSelector('#annonces:not([hidden])'); await v.waitForSelector('#populaires:not([hidden])');
await v.screenshot({ path: 'captures/web-accueil-public.png', fullPage: true });
await v.click('nav.client-seul a[href="#modeles"]'); await v.waitForSelector('#grille .modele');
assert.ok(!(await v.isVisible('#ajouter-modele'))); assert.equal(await v.locator('.mini').count(), 0);
await v.click('#grille .modele'); await v.waitForSelector('#detail:not([hidden])'); assert.ok(!(await v.isVisible('#d-admin')));
await v.click('nav.client-seul a[href="#contact"]'); assert.equal(await v.getAttribute('#contact-actions a', 'href').then((h) => h.split('?')[0]), 'https://wa.me/22790000003');
await v.screenshot({ path: 'captures/web-contact.png' });
const refus = await fetch(racine + '/modeles?documentId=pirate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"fields":{}}' });
assert.equal(refus.status, 403);

// Horaires : ouvert tous les jours, une seule cliente à la fois.
await p.goto(A + '#horaires');
await p.waitForTimeout(500);
for (let j = 0; j < 7; j++) await p.check('#h-' + j);
await p.click('#f-horaires button.bouton'); await p.waitForSelector('#horaires-ok:not([hidden])'); await photo('horaires');
await p.goto(A + '#gestion'); await p.waitForTimeout(400); assert.ok(!(await p.isVisible('#guide')), 'guide terminé');

// Une visiteuse choisit un créneau, crée son compte et retrouve sa réservation.
const choisir = async (x, zone, h) => {
  await x.locator(zone + ' .filtres button').nth(2).click();
  await x.locator(zone + ' .heures button', { hasText: h }).click();
};
await v.goto(C + '#reserver'); await v.waitForSelector('#f-reserver:not([hidden])');
await v.click('#r-connexion a'); await v.waitForSelector('#acces:not([hidden])');
await entrer(v, '90000004', 'Zeinabou');
await v.waitForSelector('#r-envoyer:not([hidden])');
await v.selectOption('#r-modele', { index: 1 }); await choisir(v, '#r-choix', '10:00');
await v.screenshot({ path: 'captures/web-reserver.png', fullPage: true });

// Deux clientes visent la même heure en même temps : une seule l'obtient.
await cliente.goto(C + '#reserver'); await cliente.reload(); await cliente.waitForSelector('#r-envoyer:not([hidden])');
await cliente.selectOption('#r-modele', { index: 1 }); await choisir(cliente, '#r-choix', '10:00');
await Promise.all([v.click('#r-envoyer'), cliente.click('#r-envoyer')]);
const rdvs = async () => ((await (await fetch(racine + '/rendezvous', { headers: cles })).json()).documents || []).map((d) => d.fields);
for (let i = 0; i < 40 && (await rdvs()).length < 1; i++) await p.waitForTimeout(250);
await p.waitForTimeout(3000);
assert.equal((await rdvs()).length, 1, 'une seule réservation');
const [gagnante, perdante] = (await v.isVisible('#agenda')) ? [v, cliente] : [cliente, v];
const refusTexte = await perdante.textContent('#f-reserver .erreur');
console.log('Seconde demande :', refusTexte || 'créneau retiré');
assert.ok(!(await perdante.locator('#r-choix .heures button', { hasText: '10:00' }).count()), 'créneau encore proposé');
await gagnante.waitForSelector('#m-avenir .attente'); await gagnante.screenshot({ path: 'captures/web-mes-rdv.png' });
console.log('Double réservation : impossible');

// Le salon confirme, puis déplace ; la cliente voit le changement en direct.
await p.goto(A + '#planning'); await p.waitForSelector('#s-attente article'); await photo('planning');
await p.click('#s-attente button.bouton'); await gagnante.waitForSelector('#m-avenir .confirme');
await p.click('#s-agenda a[href^="#deplacer/"]'); await choisir(p, '#d-choix', '14:30'); await p.click('#f-deplacer button.bouton');
await gagnante.waitForSelector('text=à 14:30');
assert.equal((await (await fetch(racine + '/creneaux?pageSize=100', { headers: cles })).json()).documents.length, 7, 'créneaux après déplacement');

// Rendez-vous pris par téléphone.
await p.click('a[href="#nouveau"]'); await p.fill('#n-nom', 'Cliente au téléphone'); await p.selectOption('#n-modele', { index: 1 });
await choisir(p, '#n-choix', '09:00'); await p.click('#f-nouveau button.bouton');
await p.waitForSelector('#s-agenda >> text=Cliente au téléphone'); await photo('agenda-salon');

// Une cliente ne peut ni confirmer elle-même, ni lire les rendez-vous des autres.
const jeton = (n) => fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=x', { method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: n + '@chafas-golden-hand.firebaseapp.com', password: 'secret-essai', returnSecureToken: true }) }).then((r) => r.json());
const t4 = await jeton('22790000004');
const avec = { Authorization: 'Bearer ' + t4.idToken, 'Content-Type': 'application/json' };
assert.equal((await fetch(racine + '/rendezvous', { headers: avec })).status, 403);
const tous = (await (await fetch(racine + '/rendezvous', { headers: cles })).json()).documents;
for (const d of tous) {
  const r = await fetch(`http://127.0.0.1:8080/v1/${d.name}?updateMask.fieldPaths=statut`, { method: 'PATCH', headers: avec, body: '{"fields":{"statut":{"stringValue":"termine"}}}' });
  assert.equal(r.status, 403, 'statut modifiable par une cliente');
}

// La cliente annule : le créneau redevient libre.
await gagnante.click('#m-avenir button.danger'); await gagnante.click('#m-avenir button.danger');
await gagnante.waitForSelector('#m-passes .annule');
const nombre = async () => (await (await fetch(racine + '/creneaux?pageSize=100', { headers: cles })).json()).documents.length;
for (let i = 0; i < 40 && (await nombre()) !== 7; i++) await p.waitForTimeout(250);
await gagnante.waitForTimeout(500);
console.log('Annulation :', await gagnante.locator('#m-avenir .erreur').allTextContents());
assert.equal(await nombre(), 7, 'créneaux libérés');

// Une cliente ordinaire est refusée sur le lien du salon.
const intrus = await page(); await intrus.goto(A); await intrus.waitForSelector('#acces:not([hidden])'); await entrer(intrus, '90000004');
await intrus.waitForSelector("text=Il reste à l'activer"); 
await v.goto(C); await v.waitForSelector('#annonces:not([hidden])'); await v.screenshot({ path: 'captures/web-accueil-menu.png', fullPage: true });
// Changement de mot de passe.
await intrus.click('nav.admin-seul a[href="#profil"]'); await intrus.click('#ouvrir-mdp');
await intrus.fill('#mdp-actuel', 'faux-mot'); await intrus.fill('#mdp-nouveau', 'nouveau-secret'); await intrus.click('#f-mdp .bouton');
await intrus.waitForSelector('text=Le mot de passe actuel est incorrect.');
await intrus.fill('#mdp-actuel', 'secret-essai'); await intrus.click('#f-mdp .bouton'); await intrus.waitForSelector('#mdp-ok:not([hidden])');
await intrus.click('#connectee .quitter'); await intrus.waitForSelector('#acces:not([hidden])');
await intrus.fill('#numero', '90000004'); await intrus.fill('#mdp', 'nouveau-secret'); await intrus.click('#envoyer'); await intrus.waitForSelector('text=Bonjour Zeinabou');
console.log('Rendez-vous : réussi');

// Clientes, puis suppression du modèle et de sa photo.
await p.goto(A + '#clientes'); await p.waitForSelector('#liste-clientes article'); await photo('clientes');
await p.goto(A + '#modeles'); await p.click('#grille .modele'); await p.click('#d-modifier');
await p.click('#supprimer-modele'); await p.click('#supprimer-modele');
await p.waitForSelector('#sans-modele:not([hidden])');
assert.ok(!(await (await fetch(racine + '/photos', { headers: cles })).json()).documents);
for (const [x, base, liste] of [[p, A, ['gestion', 'planning', 'nouveau', 'horaires', 'modeles', 'annonce', 'infos', 'clientes', 'edition/nouveau', 'profil']], [v, C, ['accueil', 'modeles', 'reserver', 'agenda', 'contact', 'profil']]]) {
  for (const h of liste) {
    await x.goto(base + '#' + h); await x.waitForTimeout(150);
    assert.ok(await x.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'débordement ' + h);
  }
}
console.log('Parcours iPhone réussi');
await nav.close(); process.exit();
