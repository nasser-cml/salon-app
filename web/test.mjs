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
  const f = new URL(q.url, 'http://x').pathname.replace(/^\/$/, '/index.html');
  try { const c = await readFile('../docs' + f); r.setHeader('Content-Type', types[f.split('.').pop()] || 'application/octet-stream'); r.end(c); }
  catch { r.statusCode = 404; r.end(); }
}).listen(5055);
await mkdir('captures', { recursive: true });
const nav = await webkit.launch();
const p = await (await nav.newContext({ ...devices['iPhone 13'], locale: 'fr-FR' })).newPage();
p.on('pageerror', (e) => { console.error(e); process.exitCode = 1; });
const photo = (n) => p.screenshot({ path: `captures/web-${n}.png` });
await p.goto('http://localhost:5055/');
await p.waitForLoadState('networkidle').catch(() => {});
await photo('accueil');
assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'débordement');
await p.click('nav a[href="#profil"]');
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

// Une cliente ordinaire n'entre pas dans la gestion.
await p.goto('http://localhost:5055/#gestion');
await p.waitForSelector('text=réservée à la propriétaire');

// Accès propriétaire donné comme dans la console Firebase, hors des règles.
const racine = 'http://127.0.0.1:8080/v1/projects/chafas-golden-hand/databases/(default)/documents';
const cles = { Authorization: 'Bearer owner', 'Content-Type': 'application/json' };
const inscrites = await (await fetch(racine + '/clientes', { headers: cles })).json();
const uid = inscrites.documents[0].name.split('/').pop();
assert.ok((await fetch(`${racine}/admins?documentId=${uid}`, { method: 'POST', headers: cles, body: '{"fields":{}}' })).ok);
await p.waitForSelector('#gestion:not([hidden])');
await p.waitForFunction(() => document.getElementById('n-clientes').textContent === '1');
await photo('gestion');

// Ajout d'un modèle avec photo.
await p.click('#gestion a[href="#edition/nouveau"]');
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

// Annonce et coordonnées.
await p.goto('http://localhost:5055/#annonce');
await p.fill('#a-titre', 'Promotion henné'); await p.fill('#a-texte', 'Exemple pour le test.'); await p.click('#f-annonce button.bouton');
await p.waitForSelector('#liste-annonces article');
await p.goto('http://localhost:5055/#infos');
await p.fill('#i-adresse', 'Niamey, exemple'); await p.fill('#i-horaires', 'Lundi à samedi : 9 h à 19 h'); await p.fill('#i-whatsapp', '90 00 00 03');
await p.click('#f-infos button.bouton'); await p.waitForSelector('#infos-ok:not([hidden])');

// Ce que voit une visiteuse sans compte.
const v = await (await nav.newContext({ ...devices['iPhone 13'], locale: 'fr-FR' })).newPage();
await v.goto('http://localhost:5055/');
await v.waitForSelector('#annonces:not([hidden])'); await v.waitForSelector('#populaires:not([hidden])');
await v.screenshot({ path: 'captures/web-accueil-public.png', fullPage: true });
await v.click('nav a[href="#modeles"]'); await v.waitForSelector('#grille .modele');
assert.ok(!(await v.isVisible('#ajouter-modele')));
await v.click('#grille .modele'); await v.waitForSelector('#detail:not([hidden])'); assert.ok(!(await v.isVisible('#d-admin')));
await v.click('nav a[href="#contact"]'); assert.equal(await v.getAttribute('#contact-actions a', 'href').then((h) => h.split('?')[0]), 'https://wa.me/22790000003');
await v.screenshot({ path: 'captures/web-contact.png' });
const refus = await fetch(racine + '/modeles?documentId=pirate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"fields":{}}' });
assert.equal(refus.status, 403);

// Clientes, puis suppression du modèle et de sa photo.
await p.goto('http://localhost:5055/#clientes'); await p.waitForSelector('#liste-clientes article'); await photo('clientes');
await p.goto('http://localhost:5055/#modeles'); await p.click('#grille .modele'); await p.click('#d-modifier');
await p.click('#supprimer-modele'); await p.click('#supprimer-modele');
await p.waitForSelector('#sans-modele:not([hidden])');
assert.ok(!(await (await fetch(racine + '/photos', { headers: cles })).json()).documents);
for (const h of ['accueil', 'modeles', 'gestion', 'annonce', 'infos', 'clientes', 'edition/nouveau']) {
  await p.goto('http://localhost:5055/#' + h);
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'débordement ' + h);
}
console.log('Parcours iPhone réussi');
await nav.close(); process.exit();
