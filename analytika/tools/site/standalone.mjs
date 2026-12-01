/* Makes the front page of the new site a single file (stylesheet, script and the photograph inlined), so that it can be opened and sent on its own.
   Its links to the other pages stay relative, so they only work next to the rest of the site.   Run after build.mjs:  node tools/site/standalone.mjs */
import { readFileSync, writeFileSync } from 'node:fs';
const site = new URL('../../site/', import.meta.url);
const read = (p) => readFileSync(new URL(p, site));
let html = read('index.html').toString('utf8');
html = html.replace('<link rel="stylesheet" href="assets/site.css">', () => `<style>${read('assets/site.css').toString('utf8')}</style>`);
html = html.replace('<script src="assets/site.js" defer></script>', () => `<script>${read('assets/site.js').toString('utf8')}</script>`);
html = html.replace(/<picture class="photo">[\s\S]*?<\/picture>/, (m) => { const alt = m.match(/alt="([^"]*)"/)[1]; return `<picture class="photo"><img src="data:image/avif;base64,${read('assets/img/hardanger-1920.avif').toString('base64')}" width="2880" height="1526" alt="${alt}" decoding="async"></picture>`; });
html = html.replace(/<link rel="icon"[^>]*>\n?/, '').replace(/<link rel="expect"[^>]*>\n?/, '').replace(/<script type="speculationrules">[\s\S]*?<\/script>\n?/, '');
writeFileSync(new URL('../../concepts/explore/forside-ny-side.html', import.meta.url), html);
console.log('wrote concepts/explore/forside-ny-side.html', html.length);
