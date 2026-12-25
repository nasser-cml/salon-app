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
console.log('Parcours iPhone réussi');
await nav.close(); process.exit();
