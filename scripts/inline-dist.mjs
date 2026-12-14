// Pós-build: embute CSS e JS no dist/index.html.
// Isso permite abrir o jogo com duplo clique (file://), onde o Chrome bloqueia
// scripts de módulo externos por CORS. Rodado automaticamente por `npm run build`.

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.join(process.cwd(), 'dist');
const htmlPath = path.join(root, 'index.html');

let html = await readFile(htmlPath, 'utf8');

function attr(tag, name) {
  const m = new RegExp(`${name}\\s*=\\s*"([^"]+)"`, 'i').exec(tag);
  return m ? m[1] : null;
}

function assetPath(ref) {
  return path.join(root, ref.replace(/^\.?\//, ''));
}

function escapeInline(text, tag) {
  return text.replace(new RegExp(`</${tag}`, 'gi'), `<\\/${tag}`);
}

// <link rel="stylesheet" href="./assets/*.css">
const cssTags = [...html.matchAll(/<link\b[^>]*>/gi)]
  .map((m) => m[0])
  .filter((tag) => (attr(tag, 'rel') || '').toLowerCase() === 'stylesheet' && attr(tag, 'href'));

let css = '';
for (const tag of cssTags) {
  css += (await readFile(assetPath(attr(tag, 'href')), 'utf8')) + '\n';
}

if (cssTags.length > 0) {
  html = html.replace(cssTags[0], () => `<style>\n${escapeInline(css, 'style')}</style>`);
  for (let i = 1; i < cssTags.length; i++) html = html.replace(cssTags[i], '');
}

// <script type="module" src="./assets/*.js"></script>
const scriptTags = [...html.matchAll(/<script\b[^>]*><\/script>/gi)]
  .map((m) => m[0])
  .filter((tag) => (attr(tag, 'type') || '').toLowerCase() === 'module' && attr(tag, 'src'));

let js = '';
for (const tag of scriptTags) {
  js += (await readFile(assetPath(attr(tag, 'src')), 'utf8')) + '\n';
}

if (scriptTags.length > 0) {
  // Função como replacement: o bundle contém `$&` (três.js minificado) e
  // String.replace trataria isso como "insira o match", duplicando a tag.
  html = html.replace(scriptTags[0], () => `<script type="module">\n${escapeInline(js, 'script')}</script>`);
  for (let i = 1; i < scriptTags.length; i++) html = html.replace(scriptTags[i], '');
}

// Com tudo inline, preloads de módulo não têm mais alvo útil.
html = html.replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, '');

await writeFile(htmlPath, html);

console.log(
  `inline-dist: ${cssTags.length} css + ${scriptTags.length} js embutidos ` +
    `(${(html.length / 1024).toFixed(1)} kB em dist/index.html)`
);
