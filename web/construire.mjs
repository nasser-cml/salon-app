// Fabrique la page des clientes (docs/) et la page du salon (docs/admin/) à partir du même code.
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';

await build({ entryPoints: ['app.js'], bundle: true, minify: true, format: 'iife', target: ['safari15', 'chrome90'], outfile: '../docs/app.js' });
const empreinte = async (f) => createHash('sha256').update(await readFile('../docs/' + f)).digest('hex').slice(0, 8);
let page = await readFile('page.html', 'utf8');
for (const f of ['app.js', 'style.css']) page = page.replace(`"${f}"`, `"${f}?v=${await empreinte(f)}"`);
await writeFile('../docs/index.html', page);
await mkdir('../docs/admin', { recursive: true });
await writeFile('../docs/admin/index.html', page
  .replace('data-mode="cliente"', 'data-mode="admin"')
  .replace("<title>Chafa's Golden Hand</title>", '<title>Espace salon</title>\n<meta name="robots" content="noindex">')
  .replace('content="Chafa\'s"', 'content="Espace salon"')
  .replace('href="manifest.webmanifest"', 'href="admin.webmanifest"')
  .replace(/(src|href)="(?!#|https?:|\.\.|admin\.)([^"]+\.(?:js|css|png|webp|webmanifest)[^"]*)"/g, '$1="../$2"'));
const m = JSON.parse(await readFile('../docs/manifest.webmanifest', 'utf8'));
await writeFile('../docs/admin/admin.webmanifest', JSON.stringify({ ...m, name: 'Espace salon', short_name: 'Espace salon', icons: m.icons.map((i) => ({ ...i, src: '../' + i.src })) }));
