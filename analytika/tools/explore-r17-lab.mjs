/* Round 17: an Analytika version of https://12ft.studio/lab (a studio's lab page: experiments, tools and prototypes).
   Measured and read on the reference (1440 x 900; the page scrolls inside a fixed layer, 9184 px long): a dark grey page with a giant title set in a pinwheel
   typeface (every pixel of the letters is a little four-triangle pinwheel that turns in when the type builds), an intro in a grotesque, two black teaser cards with a
   count that runs up from 000 and a button each that filters the list, then a list of 3:4 tiles two by two (corners alternate between very round, 48 px, and nearly
   square, 16 px, like a checkerboard), a full-bleed "tool band" every few rows (the tool's name in the pinwheel type, in rows that move against each other while you
   scroll, with the tool's tile in the middle), an FAQ whose answers type themselves out behind a block cursor, a footer line, a day / night switch and a "/Menu" pill in
   the corner, and over everything a rim of curved glass along the four edges that bends the content and splits its colours (an SVG displacement filter; blur on
   WebKit and phones). One strict system underneath: a 4 px grid, two radii, one mono face for the small text, no scales in between.
   What is kept: all of that anatomy and the system. What is ours: the contents (the five areas as tiles, each with its figure; the four products of Analytika Ventures
   as the bands; "Join us" as the last tile; the FAQ made from what the earlier pages already say), the colours (night marine and pale blue-grey, the brand blue by day and
   the pink of the forge page by night, tiles in marine, paper, deep blue, pink and ink), the pinwheel alphabet (drawn here from a 5 x 7 pixel face of my own: the
   reference's font is theirs), Hanken Grotesk and Space Mono. Nothing is invented: no counts or claims beyond the five areas, the four products and the four open roles.
   What is changed on purpose (review): the page scrolls natively (the reference scrolls a fixed layer and has to patch back button, anchors and keys); the description of a
   tile is printed in the tile (the reference shows it in a tooltip that follows the mouse, which touch and keyboard never see); the theme follows the system and the
   switch, not the clock; the stat cards stack on a phone instead of getting 166 px wide; no custom cursor; the glass rim is only drawn where it is cheap and is switched off
   for reduced transparency; the side margin is the rim's reach, not wasted width.
   Built with the Modern Web Guidance guides scroll-entry-exit-effects and motion (view() timelines for the rows of the bands, the count and the figures, reduced-motion
   guard, observer fallback), navbar-style popover menu, browser-ui-theming (color-scheme, accent-color, theme-color), dark-mode and natural-interactions. One file:
   fonts and logo embedded. */
import { readFileSync } from 'node:fs';
import { write, logoDefs, LOGO } from './explore-shared.mjs';

const FONT = (f) => 'data:font/woff2;base64,' + readFileSync(new URL('../assets/vendor/fonts/' + f, import.meta.url)).toString('base64');

/* ---------- the pinwheel alphabet: a 5 x 7 pixel face (9 rows with descenders), every lit pixel a pinwheel ---------- */
const GLYPH = {
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  I: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  a: ['.....', '.....', '.###.', '....#', '.####', '#...#', '.####'],
  d: ['....#', '....#', '.####', '#...#', '#...#', '#...#', '.####'],
  e: ['.....', '.....', '.###.', '#...#', '#####', '#....', '.###.'],
  g: ['.....', '.....', '.####', '#...#', '#...#', '#...#', '.####', '....#', '.###.'],
  h: ['#....', '#....', '####.', '#...#', '#...#', '#...#', '#...#'],
  i: ['..#..', '.....', '.##..', '..#..', '..#..', '..#..', '.###.'],
  l: ['.##..', '..#..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  m: ['.....', '.....', '##.#.', '#.#.#', '#.#.#', '#...#', '#...#'],
  n: ['.....', '.....', '####.', '#...#', '#...#', '#...#', '#...#'],
  o: ['.....', '.....', '.###.', '#...#', '#...#', '#...#', '.###.'],
  r: ['.....', '.....', '#.##.', '##..#', '#....', '#....', '#....'],
  s: ['.....', '.....', '.####', '#....', '.###.', '....#', '####.'],
  t: ['.#...', '.#...', '####.', '.#...', '.#...', '.#..#', '..##.'],
};
const ROWS = 9;
/* one cell: four triangles around the centre (a pinwheel); 10 units a side */
const cellD = (x, y) => `M${x} ${y}h5v5zM${x + 10} ${y}v5h-5zM${x + 10} ${y + 10}h-5v-5zM${x} ${y + 10}v-5h5z`;
function word(text) {
  const cells = []; let col = 0;
  for (const ch of text) {
    if (ch === ' ') { col += 3; continue; }
    const g = GLYPH[ch]; if (!g) throw new Error('no glyph ' + ch);
    g.forEach((row, r) => [...row].forEach((c, k) => { if (c === '#') cells.push([col + k, r]); }));
    col += 6;
  }
  return { cells, cols: col - 1, w: (col - 1) * 10, h: ROWS * 10 };
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
/* the title: one element per cell, so each pinwheel can turn in on its own and turn under the pointer */
function pinTitle(text, label, tag = 'h2') {
  const w = word(text);
  const els = w.cells.map(([c, r]) => `<path class="c" d="${cellD(c * 10, r * 10)}" data-c="${c}" data-r="${r}" style="--d:${Math.round(rnd() * 700)}ms"/>`).join('');
  return `<${tag} class="pin build"><span class="sr">${label}</span><svg viewBox="0 0 ${w.w} ${w.h}" aria-hidden="true" focusable="false" data-cols="${w.cols}" data-rows="${ROWS}">${els}</svg></${tag}>`;
}
const symbol = (id, text) => { const w = word(text); return `<symbol id="${id}" viewBox="0 0 ${w.w} ${w.h}"><path d="${w.cells.map(([c, r]) => cellD(c * 10, r * 10)).join('')}"/></symbol>`; };
/* a band row: the word again and again, as many as it takes to be about 3.6 title widths long */
function bandRow(id, text, o) {
  const w = word(text), gap = 60, n = Math.max(2, Math.ceil((3.6 * 470) / (w.w + gap)));
  const W = n * w.w + (n - 1) * gap;
  const uses = Array.from({ length: n }, (_, i) => `<use href="#${id}" x="${i * (w.w + gap)}" y="0" width="${w.w}" height="${w.h}"/>`).join('');
  return `<div class="band-row" style="--o:${o}px"><svg viewBox="0 0 ${W} ${w.h}" style="aspect-ratio:${W}/${w.h}" focusable="false">${uses}</svg></div>`;
}

/* ---------- content (all of it from the earlier pages) ---------- */
const AREAS = [
  { id: 'actuary', n: 'Actuary', one: 'Reserving, risk and compliance.', lines: ['Capital models and Solvency II', 'Reserving and development triangles', 'Life and pension', 'Regulatory reporting'], bg: 'marine' },
  { id: 'pricing', n: 'Pricing', one: 'Advanced tariffs and pricing models.', lines: ['Tariff development', 'Rating factors and models', 'Analytics for insurers', 'Advanced pricing models'], bg: 'paper' },
  { id: 'data-platforms', n: 'Data platforms', one: 'Warehouses, pipelines and analytics.', lines: ['Data warehouses', 'Pipelines', 'Machine learning', 'Analytics'], bg: 'deep' },
  { id: 'consulting', n: 'Consulting', one: 'Programs, projects and delivery.', lines: ['Business consulting', 'Project management', 'Programs and delivery', 'For the insurer’s own programs'], bg: 'pink' },
  { id: 'business-development', n: 'Business development', one: 'New ideas, funded and built.', lines: ['Analytika Ventures', 'Indie, N Models, Triangles, AI'], bg: 'ink' },
];
const PRODUCTS = [{ n: 'Indie', seq: 'RLRLRL' }, { n: 'N Models', seq: 'RRLLRL' }, { n: 'Triangles', seq: 'LRLRLR' }, { n: 'AI', seq: 'LLRRLR' }];
const ROLES = ['Pricing actuary', 'Compliance expert', 'Life insurance actuary', 'New business lead'];
const MAIL = 'info@analytika.no';
const FAQ = [
  ['Who is Analytika?', 'Analytika AS, an Oslo firm of actuaries, pricing specialists, data engineers and consultants. We work for the insurers of Norway, and some abroad.'],
  ['Which areas do you work in?', 'Five: Actuary, Pricing, Data platforms, Consulting and Business development.'],
  ['What is Analytika Ventures?', 'Where new ideas are funded and built. Its products are Indie, N Models, Triangles and AI.'],
  ['How do you work?', 'Plainly. We say what we mean, build before we describe, and back the ideas our people believe in.'],
  ['Who do you work for?', 'The insurers of Norway, and some abroad. We do not list them. They know who they are.'],
  ['Are you hiring?', `If you are good at what you do, we want to hear from you. Open roles: ${ROLES.join(', ')}. Write to <a href="mailto:${MAIL}">${MAIL}</a>.`],
];

/* ---------- figures, in the stroke of the earlier pages: hairline, dots, one accent ---------- */
const r1 = (v) => Math.round(v * 10) / 10;
const figActuary = () => {
  const n = 7, sp = 27, x0 = 69, y0 = 22; let s = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = i + j, x = x0 + j * sp, y = y0 + i * sp, acc = i === 1 && j === n - 1;
    s += `<circle class="${acc ? 'a' : k <= n - 1 ? 'd' : 'o'}" cx="${x}" cy="${y}" r="${acc ? 4.4 : 3.2}" style="--i:${k}"/>`;
  }
  return s + `<path class="l dash" d="M${x0 + 6.5 * sp + 9} ${y0 - 9}L${x0 - 9} ${y0 + 6.5 * sp + 9}"/>`;
};
const figPricing = () => {
  const y = (x) => 172 - 128 * Math.exp(-((x - 150) ** 2) / (2 * 48 * 48)), xs = []; for (let x = 20; x <= 280; x += 4) xs.push(x);
  const curve = 'M' + xs.map((x) => `${x} ${r1(y(x))}`).join('L');
  const tail = 'M229 172L' + xs.filter((x) => x >= 229).map((x) => `${x} ${r1(y(x))}`).join('L') + 'L280 172Z';
  return `<path class="band" d="${tail}"/><path class="l ax" d="M20 172H280"/><path class="l dash" d="M71 172V${r1(y(71))}M150 172V${r1(y(150))}M229 172V${r1(y(229))}"/><path class="l" d="${curve}"/><circle class="a" cx="229" cy="${r1(y(229))}" r="4.4" style="--i:9"/>`;
};
const figData = () => {
  let s = ''; const src = [36, 76, 116, 156], out = [50, 100, 150];
  src.forEach((y, i) => { s += `<path class="l" d="M31 ${y}C92 ${y} 100 100 134 100"/><circle class="o" cx="26" cy="${y}" r="5" style="--i:${i}"/>`; });
  out.forEach((y, i) => { s += `<path class="l" d="M166 100C212 100 222 ${y} 266 ${y}"/><circle class="d" cx="272" cy="${y}" r="4.6" style="--i:${6 + i}"/>`; });
  return s + `<rect class="l" x="134" y="76" width="32" height="48" rx="2"/><circle class="a" cx="150" cy="100" r="4.4" style="--i:5"/>`;
};
const figConsulting = () => {
  const rows = [[28, 120], [64, 168], [100, 216], [136, 254], [172, 276]]; let s = '';
  rows.forEach(([a, b], i) => { const y = 34 + i * 30; s += `<path class="l" d="M${a} ${y}H${b}"/><circle class="o" cx="${a}" cy="${y}" r="3.8" style="--i:${i}"/><circle class="${i === 2 ? 'a' : 'd'}" cx="${b}" cy="${y}" r="${i === 2 ? 4.6 : 3.8}" style="--i:${i + 3}"/>`; });
  return s + `<path class="l dash" d="M164 14V176"/>`;
};
/* a Galton board; seq is the way one ball takes (R or L at each of the six rows). It ends on top of the pile of its bin. */
const galton = (seq) => {
  let s = '';
  for (let r = 0; r < 7; r++) for (let k = 0; k < r + 2; k++) s += `<circle class="d peg" cx="${150 + (k - (r + 1) / 2) * 26}" cy="${18 + r * 17}" r="1.8" style="--i:${r}"/>`;
  const heights = [1, 2, 4, 6, 4, 2, 1];
  heights.forEach((n, b) => { for (let t = 0; t < n; t++) s += `<circle class="d" cx="${150 + (b - 3) * 26}" cy="${188 - t * 8}" r="3.2" style="--i:${6 + b + t}"/>`; });
  let g = 0; const pts = [];
  for (let r = 0; r < 7; r++) { pts.push(`${r1(150 + (g - r / 2) * 26)} ${18 + r * 17}`); if (r < 6 && seq[r] === 'R') g++; }
  const bx = 150 + (g - 3) * 26, by = 188 - 8 * heights[g];
  return s + `<path class="l dash" d="M150 4L${pts.join('L')}L${bx} ${by - 8}"/><circle class="a" cx="${bx}" cy="${by}" r="4.6" style="--i:13"/>`;
};
const FIGS = { actuary: figActuary, pricing: figPricing, 'data-platforms': figData, consulting: figConsulting, 'business-development': () => galton('RLRLRL') };
const fig = (inner) => `<div class="fig" aria-hidden="true"><svg viewBox="0 0 300 200" focusable="false">${inner}</svg></div>`;

/* ---------- markup ---------- */
const tileArea = (a) => `<article class="tile bg-${a.bg}" data-kind="area"><h2 class="label">${a.n}</h2>${fig(FIGS[a.id]())}<div class="desc"><p class="one">${a.one}</p><ul>${a.lines.map((l) => `<li>${l}</li>`).join('')}</ul></div></article>`;
const tileJoin = `<article class="tile bg-accent" data-kind="area" data-nocount id="join"><h2 class="label">Join us</h2><div class="join"><p class="big">Want to join us?</p><ul>${ROLES.map((r) => `<li><a href="mailto:${MAIL}?subject=${encodeURIComponent(r)}">${r}</a></li>`).join('')}</ul></div><div class="desc"><a class="btn btn-tile" href="mailto:${MAIL}">Write to us</a></div></article>`;
const band = (p, idx) => {
  const id = 'w' + idx, rows = [0, 1, 2, 3, 4].map((k) => bandRow(id, p.n, ((k * 137) % 5 - 2) * 90)).join('');
  return `<section class="band" id="p-${idx}" data-kind="product" aria-labelledby="bh-${idx}"><h2 class="sr" id="bh-${idx}">${p.n}</h2><div class="band-rows" aria-hidden="true">${rows}</div><article class="tile band-tile bg-accent"><p class="label">${p.n}</p>${fig(galton(p.seq))}<div class="desc"><p class="one">Analytika Ventures</p><ul><li>New ideas, funded and built.</li></ul></div></article></section>`;
};
const feed = [tileArea(AREAS[0]), tileArea(AREAS[1]), band(PRODUCTS[0], 0), tileArea(AREAS[2]), tileArea(AREAS[3]), band(PRODUCTS[1], 1), tileArea(AREAS[4]), tileJoin, band(PRODUCTS[2], 2), band(PRODUCTS[3], 3)].join('\n');

const SUN = '<svg class="ico ico-sun" viewBox="0 0 18 18" aria-hidden="true"><g fill="currentColor"><circle cx="9" cy="9" r="2.4"/><circle cx="9" cy="2" r="1.1"/><circle cx="9" cy="16" r="1.1"/><circle cx="2" cy="9" r="1.1"/><circle cx="16" cy="9" r="1.1"/><circle cx="4.1" cy="4.1" r="1.1"/><circle cx="13.9" cy="13.9" r="1.1"/><circle cx="4.1" cy="13.9" r="1.1"/><circle cx="13.9" cy="4.1" r="1.1"/></g></svg>';
const MOON = '<svg class="ico ico-moon" viewBox="0 0 18 18" aria-hidden="true"><g fill="currentColor"><circle cx="11.5" cy="3.5" r="1.2"/><circle cx="8" cy="2.6" r="1.2"/><circle cx="5" cy="4.6" r="1.2"/><circle cx="3.2" cy="8" r="1.2"/><circle cx="3.4" cy="11.7" r="1.2"/><circle cx="5.4" cy="14.6" r="1.2"/><circle cx="8.6" cy="15.8" r="1.2"/><circle cx="12.2" cy="14.9" r="1.2"/><circle cx="14.7" cy="12.3" r="1.2"/><circle cx="9" cy="9" r="1.2"/></g></svg>';
const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.2L12.3 8l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const CSS = `
@font-face{font-family:"Lab Sans";src:url(${FONT('hanken-grotesk-latin-500-normal.woff2')}) format("woff2");font-weight:500;font-style:normal;font-display:block}
@font-face{font-family:"Lab Mono";src:url(${FONT('space-mono-latin-400-normal.woff2')}) format("woff2");font-weight:400;font-style:normal;font-display:block}
@property --n{syntax:"<integer>";inherits:false;initial-value:0}
:root{--sans:"Lab Sans","Hanken Grotesk",ui-sans-serif,system-ui,sans-serif;--mono:"Lab Mono","Space Mono",ui-monospace,Menlo,monospace;
  --ink:#0B1428;--marine:#1E3363;--deep:#036194;--blue:#1B92D0;--pink:#F2B6C6;--paper:#F8FAFD;--sand:#E3E9F3;--night:#18223B;
  --gap:4px;--r-strong:48px;--r-soft:16px;--r-btn:8px;--pad:32px;--text:14px;--lead:24px;--large:32px;--large-l:36px;
  --ease:cubic-bezier(.2,.8,.2,1);--rim-x:40px;--rim-y:56px;--menu:20px;
  --content-max:calc(110 * 1vh);--gutter:max(72px,calc((100vw - var(--content-max)) / 2));
  --content-w:min(calc(100cqw - 2 * var(--gutter)),var(--content-max));--row-h:calc(var(--content-w) * 9 / 47);
  --lg-blue:#1B92D0;--lg-deep:#1B92D0}
:root,:root[data-theme=light]{--bg:var(--sand);--fg:var(--ink);--large-fg:var(--ink);--accent:var(--blue);--on-accent:var(--ink);--card:var(--ink);--card-fg:var(--paper);--card-text:var(--sand);--btn:var(--paper);--btn-fg:var(--ink);--pill:var(--ink);--pill-fg:var(--paper);--lg-ink:var(--ink);--lg-word:var(--ink);color-scheme:light}
:root[data-theme=dark]{--bg:var(--night);--fg:var(--sand);--large-fg:var(--paper);--accent:var(--pink);--on-accent:var(--ink);--card:var(--ink);--card-fg:var(--sand);--card-text:var(--sand);--btn:var(--sand);--btn-fg:var(--ink);--pill:var(--ink);--pill-fg:var(--sand);--lg-ink:var(--sand);--lg-word:var(--sand);color-scheme:dark}
@media (max-width:1440px){:root{--large:28px;--large-l:32px}}
@media (max-width:1024px){:root{--large:24px;--large-l:28px}}
@media (max-width:640px){:root{--large:20px;--large-l:24px;--gutter:12px;--pad:24px;--rim-x:12px;--rim-y:40px}}
*{box-sizing:border-box}
html{background:var(--bg);transition:background-color .5s var(--ease);accent-color:var(--accent);scroll-padding-top:72px}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
body{margin:0;color:var(--fg);font:400 var(--text)/24px var(--mono);-webkit-font-smoothing:antialiased;overflow-x:clip}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
h1,h2,h3,p,ul,figure{margin:0;padding:0}
ul{list-style:none}
.sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
::selection{background:var(--accent);color:var(--on-accent)}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:2px}
#page{container-type:inline-size;position:relative}
.wrap{max-width:calc(var(--content-max) + 2 * var(--gutter));margin:0 auto;padding:0 var(--gutter);width:100%}
@media (max-width:640px){.wrap{max-width:none}}
.logo{display:block;height:22px;aspect-ratio:5.349}
.home{display:flex;align-items:center;height:40px;padding:0 14px;border-radius:var(--r-btn);background:var(--pill);--lg-ink:var(--pill-fg);--lg-word:var(--pill-fg);transition:box-shadow .2s}
.home:hover{box-shadow:inset 0 0 0 999px color-mix(in srgb,var(--pill-fg) 30%,transparent)}
@media (max-width:640px){.home{padding:0 12px}}

/* corner: the logo, the day / night switch, the menu */
.chrome{position:fixed;z-index:10;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:var(--menu) var(--menu) 0;pointer-events:none}
.chrome>*{pointer-events:auto}
.chrome .top{display:flex;align-items:center;gap:var(--gap)}
.theme{position:relative;width:64px;height:40px;border-radius:999px;background:var(--pill);transition:box-shadow .2s}
.theme:hover{box-shadow:inset 0 0 0 999px color-mix(in srgb,var(--pill-fg) 30%,transparent)}
.knob{position:absolute;top:4px;left:28px;width:32px;height:32px;border-radius:50%;background:var(--accent);color:var(--on-accent);transition:left .45s var(--ease),background-color .5s var(--ease)}
:root[data-theme=dark] .knob{left:4px}
.knob .ico{position:absolute;inset:0;margin:auto;width:18px;height:18px;transition:opacity .3s var(--ease)}
.ico-moon{opacity:0}
:root[data-theme=dark] .ico-sun{opacity:0}
:root[data-theme=dark] .ico-moon{opacity:1}
.btn,.menu-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:8px 16px;border-radius:var(--r-btn);font:400 var(--text)/24px var(--mono);white-space:nowrap;box-shadow:inset 0 0 0 999px transparent;transition:box-shadow .2s,transform .16s var(--ease)}
.btn:active,.menu-btn:active{transform:scale(.97)}
.menu-btn{background:var(--pill);color:var(--pill-fg)}
.menu-btn:hover{box-shadow:inset 0 0 0 999px color-mix(in srgb,var(--pill-fg) 30%,transparent)}
.menu{position:fixed;inset:calc(var(--menu) + 40px + 4px) var(--menu) auto auto;margin:0;min-width:200px;padding:8px;border:0;border-radius:var(--r-soft);background:var(--pill);color:var(--pill-fg);flex-direction:column;transform-origin:top right}
.menu:popover-open{display:flex}
.menu a{padding:8px 16px;border-radius:var(--r-btn)}
.menu a:hover,.menu a:focus-visible{background:rgba(255,255,255,.14)}
.menu hr{border:0;height:1px;margin:4px 16px;background:rgba(255,255,255,.2)}
@media (prefers-reduced-motion:no-preference){
  .menu:popover-open{animation:menu-in 180ms var(--ease) both}
  .menu:popover-open>*{animation:menu-item .4s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(var(--mi,0) * 45ms)}
}
@keyframes menu-in{from{opacity:0;transform:translateY(-6px) scale(.97)}}
@keyframes menu-item{from{opacity:0;transform:translateY(10px)}}
.menu-btn[aria-expanded=true]{box-shadow:inset 0 0 0 999px color-mix(in srgb,var(--pill-fg) 20%,transparent)}

/* the pinwheel type: every lit pixel of a letter is four triangles around a centre */
.pin{line-height:0;color:var(--accent)}
.pin svg{display:block;width:100%;height:auto;overflow:visible}
.pin .c{fill:var(--accent);transform-box:fill-box;transform-origin:center;transition:fill .5s var(--ease),transform .55s var(--ease)}
.pin .c.turn{transform:rotate(90deg) scale(.55)}
@keyframes spin-in{from{transform:rotate(-120deg) scale(0)}}
@media (prefers-reduced-motion:no-preference){
  .pin.waiting .c{transform:rotate(-120deg) scale(0)}
  .pin.build .c{animation:spin-in .9s var(--ease) both;animation-delay:var(--d)}
  .pin.respin .c{animation:spin-in 1.1s var(--ease) both;animation-delay:var(--d)}
}

/* hero */
.hero{padding-top:calc(var(--menu) + 40px + 20px)}
.intro{margin:80px 0 80px 50%;max-width:30ch;font:500 var(--large)/var(--large-l) var(--sans);letter-spacing:-.005em;color:var(--large-fg);text-wrap:balance}
@media (max-width:640px){.intro{margin:40px 0;max-width:none}}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:var(--gap)}
@media (max-width:640px){.stats{grid-template-columns:1fr}}
.stat{position:relative;display:flex;flex-direction:column;gap:8px;min-width:0;padding:var(--pad) var(--pad) calc(28px + 80px);background:var(--card);color:var(--card-fg)}
.stat.soft{border-radius:var(--r-soft);--inset:8px}
.stat.strong{border-radius:var(--r-strong);--inset:28px}
.stat .count{font:400 var(--large)/var(--large-l) var(--mono);font-variant-numeric:tabular-nums;counter-reset:n var(--n)}
.stat .count::before{content:"00" counter(n)}
.stat .label,.stat .text{color:var(--card-text);max-width:40em}
.stat .btn{position:absolute;right:var(--inset);bottom:var(--inset);background:var(--btn);color:var(--btn-fg)}
.stat.strong .btn{border-radius:999px}
.stat .btn:hover{box-shadow:inset 0 0 0 999px color-mix(in srgb,var(--btn-fg) 30%,transparent)}
.stat .btn.on{background:transparent;color:var(--btn);box-shadow:inset 0 0 0 1px var(--btn)}
@media (prefers-reduced-motion:no-preference){
  @supports ((animation-timeline:view()) and (animation-range:entry)){
    @keyframes count{from{--n:0}}
    .stat .count{animation:count auto linear both;animation-timeline:view();animation-range:entry 20% entry 90%}
  }
}
.stat .count{--n:var(--to,0)}

/* the list: 3:4 tiles two by two, corners alternate like a checkerboard; a band between rows */
.feed{display:grid;grid-template-columns:1fr 1fr;gap:var(--gap);margin-top:40px;transition:opacity .22s var(--ease),transform .22s var(--ease)}
.feed.swap{opacity:0;transform:translateY(16px)}
@media (max-width:640px){.feed{grid-template-columns:1fr}}
.feed [hidden]{display:none}
.tile{container-type:inline-size;position:relative;overflow:hidden;aspect-ratio:3/4;background:var(--tile-bg);color:var(--tile-fg);transition:background-color .5s var(--ease)}
.tile.strong{border-radius:var(--r-strong)}
.tile.soft{border-radius:var(--r-soft)}
.bg-marine{--tile-bg:var(--marine);--tile-fg:var(--paper);--tile-acc:var(--pink)}
.bg-paper{--tile-bg:var(--paper);--tile-fg:var(--ink);--tile-acc:var(--blue)}
.bg-deep{--tile-bg:var(--deep);--tile-fg:#fff;--tile-acc:var(--pink)}
.bg-pink{--tile-bg:var(--pink);--tile-fg:var(--ink);--tile-acc:var(--marine)}
.bg-ink{--tile-bg:var(--ink);--tile-fg:var(--paper);--tile-acc:var(--blue)}
.bg-accent{--tile-bg:var(--accent);--tile-fg:var(--on-accent);--tile-acc:var(--on-accent)}
.tile .label{position:absolute;z-index:1;left:var(--pad);right:var(--pad);top:var(--pad);font:400 var(--text)/24px var(--mono)}
.tile .fig{position:absolute;left:var(--pad);right:var(--pad);top:calc(var(--pad) + 40px);bottom:calc(var(--pad) + 168px);display:grid;place-items:center}
.tile .fig svg{display:block;width:100%;height:100%;max-height:100%}
.tile .desc{position:absolute;left:var(--pad);right:var(--pad);bottom:var(--pad)}
.tile .one{font:500 20px/26px var(--sans);letter-spacing:-.005em;margin-bottom:12px;text-wrap:balance}
.tile .desc ul{font:400 12px/20px var(--mono)}
.tile .desc li{padding:2px 0;border-top:1px solid color-mix(in srgb,var(--tile-fg) 28%,transparent)}
.fig .l{fill:none;stroke:var(--tile-fg);stroke-width:1.2;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}
.fig .dash{stroke-dasharray:1.5 5}
.fig .ax{stroke-opacity:.45}
.fig .d{fill:var(--tile-fg)}.fig .peg{opacity:.5}
.fig .o{fill:none;stroke:var(--tile-fg);stroke-width:1.2;vector-effect:non-scaling-stroke}
.fig .a{fill:var(--tile-acc)}
.fig .band{fill:var(--tile-fg);opacity:.16;stroke:none}
.tile .join{position:absolute;left:var(--pad);right:var(--pad);top:calc(var(--pad) + 40px)}
.tile .join .big{font:500 36px/40px var(--sans);letter-spacing:-.02em;margin-bottom:24px;text-wrap:balance}
.tile .join li{border-top:1px solid color-mix(in srgb,var(--tile-fg) 35%,transparent)}
.tile .join a{display:block;padding:8px 0;transition:padding-left .3s var(--ease)}
.tile .join a:hover{padding-left:12px}
.btn-tile{background:var(--paper);color:var(--ink);border-radius:999px}
.btn-tile:hover{box-shadow:inset 0 0 0 999px color-mix(in srgb,var(--ink) 20%,transparent)}
@media (prefers-reduced-motion:no-preference){
  .tile .a{transform-box:fill-box;transform-origin:center}
  .tile:hover .a{animation:pulse 1.1s var(--ease) infinite}
  @keyframes pulse{50%{scale:1.7}}
  @supports ((animation-timeline:view()) and (animation-range:entry)){
    @keyframes pop{from{opacity:0;scale:.2}}
    @keyframes drawon{from{opacity:0}}
    .tile .fig{view-timeline:--fig block}
    .tile .fig circle{transform-box:fill-box;transform-origin:center;animation:pop auto cubic-bezier(.2,.7,.2,1) both;animation-timeline:--fig;animation-range:entry calc(6% + var(--i,0) * 1.6%) entry calc(40% + var(--i,0) * 1.6%)}
    .tile .fig .l{animation:drawon auto linear both;animation-timeline:--fig;animation-range:entry 20% entry 80%}
  }
}

/* tool band: the name running through the background, full bleed */
.band{position:relative;grid-column:1/-1;margin:var(--gap) calc(50% - 50cqw);min-height:max(100svh,calc(var(--row-h) * 5.4));display:grid;place-items:center;view-timeline-name:--band}
.band-rows{position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none}
.band-row{position:relative;left:50%;width:max-content;height:var(--row-h);will-change:transform;transform:translateX(calc(-50% + var(--o,0px)))}
.band-row svg{display:block;height:100%;width:auto}
.band-row use{fill:var(--accent)}
.band-row svg{fill:var(--accent);transition:fill .5s var(--ease)}
.band-tile{width:calc(min(100cqw - 2 * var(--gutter),var(--content-max)) * .47);border-radius:var(--r-strong);position:relative}
@media (prefers-reduced-motion:no-preference){
  @supports ((animation-timeline:view()) and (animation-range:cover)){
    .band-row{animation:band-row linear both;animation-timeline:--band;animation-range:cover 0% cover 100%}
    .band-row:nth-child(even){animation-direction:reverse}
    @keyframes band-row{from{transform:translateX(calc(-50% + var(--o,0px) + 35cqw))}to{transform:translateX(calc(-50% + var(--o,0px) - 35cqw))}}
  }
}
@media (max-width:640px){.band{min-height:0;padding:calc(var(--row-h) * 1.1) 0}.band-tile{width:calc((100cqw - 2 * var(--gutter)) * .86)}}

/* FAQ */
.faq{margin-top:120px}
.faq-title{margin-bottom:40px;width:calc(100% * 17 / 47)}
.faq-item{border-top:1px solid var(--fg)}
.faq-item:last-child{border-bottom:1px solid var(--fg)}
.faq-item summary{display:flex;justify-content:space-between;gap:16px;padding:8px 0;cursor:pointer;list-style:none}
.faq-item summary::-webkit-details-marker{display:none}
.faq-item summary:hover .state{text-decoration:underline;text-underline-offset:4px}
.faq-item p{padding:0 0 16px;max-width:60ch}
.faq-item p a{text-decoration:underline;text-underline-offset:3px}
.type-block{display:inline-block;width:1ch;height:1.15em;margin-left:1px;vertical-align:-.2em;background:currentColor}
.type-block.done{animation:type-blink .5s steps(1) 2}
@keyframes type-blink{50%{opacity:0}}
.type-rest{visibility:hidden}
.foot{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:120px 0 calc(20px + var(--rim-y))}
.foot a{text-decoration:underline;text-underline-offset:3px}

/* the rim of curved glass along the four edges (Chromium): an SVG displacement filter on the page behind it, three times for red, green and blue.
   Elsewhere (WebKit, Firefox, phones): a progressive blur along the top and bottom edge. Off for reduced transparency. */
.rim{position:fixed;z-index:5;pointer-events:none;display:none}
.rim-on .rim{display:block}
.rim.t{top:0;left:0;right:0;height:var(--rim-y)}
.rim.b{bottom:0;left:0;right:0;height:var(--rim-y)}
.rim.l{left:0;top:var(--rim-y);bottom:var(--rim-y);width:var(--rim-x)}
.rim.r{right:0;top:var(--rim-y);bottom:var(--rim-y);width:var(--rim-x)}
.rim.t{backdrop-filter:url(#rim-t)}.rim.b{backdrop-filter:url(#rim-b)}.rim.l{backdrop-filter:url(#rim-l)}.rim.r{backdrop-filter:url(#rim-r)}
.blur{position:fixed;left:0;right:0;z-index:5;height:96px;pointer-events:none;display:none}
.blur-on .blur{display:block}
.blur.t{top:0}.blur.b{bottom:0}
.blur i{position:absolute;inset:0;backdrop-filter:blur(var(--b))}
.blur.t i{mask-image:linear-gradient(to bottom,#000 var(--a),transparent var(--z))}
.blur.b i{mask-image:linear-gradient(to top,#000 var(--a),transparent var(--z))}
@media (prefers-reduced-transparency:reduce){.rim,.blur{display:none!important}}
@media (forced-colors:active){.rim,.blur{display:none!important}}
`;

const JS = `(function(){
var root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- theme: the system's choice until the switch is used; the choice is kept ---------- */
var sw=document.getElementById('theme'),metaTheme=document.querySelector('meta[name=theme-color]');
function stored(){try{return localStorage.getItem('analytika-lab-theme');}catch(e){return null;}}
function setTheme(t,save){root.setAttribute('data-theme',t);sw.setAttribute('aria-checked',t==='dark'?'true':'false');
  if(save){try{localStorage.setItem('analytika-lab-theme',t);}catch(e){}}
  if(metaTheme)metaTheme.setAttribute('content',t==='dark'?'#18223B':'#E3E9F3');}
setTheme(stored()||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),false);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(e){if(!stored())setTheme(e.matches?'dark':'light',false);});
sw.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark',true);
  if(!reduce)[].forEach.call(document.querySelectorAll('.pin'),function(p){if(p.classList.contains('waiting'))return;p.classList.remove('build','respin');void p.offsetWidth;p.classList.add('respin');});});
/* ---------- the menu: a popover, the entries come up one after another ---------- */
var menu=document.getElementById('menu'),mb=document.getElementById('menu-btn');
[].forEach.call(menu.children,function(c,i){c.style.setProperty('--mi',i);});
menu.addEventListener('toggle',function(e){mb.setAttribute('aria-expanded',e.newState==='open'?'true':'false');mb.firstChild.nodeValue=e.newState==='open'?'/Close':'/Menu';});
[].forEach.call(menu.querySelectorAll('a'),function(a){a.addEventListener('click',function(){if(menu.hidePopover)menu.hidePopover();});});
/* ---------- the pinwheel title builds when it comes into view; pinwheels turn under the pointer ---------- */
var pins=[].slice.call(document.querySelectorAll('.pin'));
pins.forEach(function(p,i){if(i>0&&!reduce){p.classList.remove('build');p.classList.add('waiting');}});
if('IntersectionObserver' in window&&!reduce){var po=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('waiting');e.target.classList.add('build');po.unobserve(e.target);}});},{threshold:.35});pins.forEach(function(p){if(p.classList.contains('waiting'))po.observe(p);});}
pins.forEach(function(p){
  var svg=p.querySelector('svg'),cols=+svg.dataset.cols,rows=+svg.dataset.rows,map={};
  [].forEach.call(svg.querySelectorAll('.c'),function(c){map[c.dataset.c+','+c.dataset.r]=c;});
  svg.addEventListener('pointermove',function(e){if(reduce||e.pointerType==='touch')return;var r=svg.getBoundingClientRect(),cx=Math.floor((e.clientX-r.left)/r.width*cols),cy=Math.floor((e.clientY-r.top)/r.height*rows);
    for(var dx=-1;dx<=1;dx++)for(var dy=-1;dy<=1;dy++){var c=map[(cx+dx)+','+(cy+dy)];if(c&&!c._t){c.classList.add('turn');c._t=setTimeout(function(c){return function(){c.classList.remove('turn');c._t=0;};}(c),520+Math.random()*260);}}});
});
/* ---------- the numbers on the cards: the final value is set from the list; the count runs by CSS where view() timelines exist ---------- */
var feed=document.getElementById('feed'),status=document.getElementById('status');
[].forEach.call(document.querySelectorAll('.count[data-kind]'),function(c){c.style.setProperty('--to',feed.querySelectorAll('[data-kind="'+c.dataset.kind+'"]:not([data-nocount])').length);});
/* ---------- the two buttons filter the list; a second click shows everything again; corners alternate like a checkerboard ---------- */
var btns=[].slice.call(document.querySelectorAll('.stat .btn[data-filter]')),filter='all';
function corners(){var i=0;[].forEach.call(feed.children,function(el){if(el.hidden||el.classList.contains('band'))return;var row=Math.floor(i/2),strong=(i%2===0)===(row%2===0);el.classList.toggle('strong',strong);el.classList.toggle('soft',!strong);i++;});}
function apply(f){filter=f;[].forEach.call(feed.children,function(el){var k=el.dataset.kind;el.hidden=(f==='areas'&&k==='product')||(f==='products'&&k==='area');});corners();
  btns.forEach(function(b){var on=b.dataset.filter===f;b.classList.toggle('on',on);b.textContent=on?'Reset filter':b.dataset.label;});
  var n=feed.querySelectorAll('.tile:not([hidden])').length;status.textContent=f==='all'?'Showing everything.':'Showing '+(f==='areas'?'the areas':'the products')+'.';}
btns.forEach(function(b){b.addEventListener('click',function(){var next=filter===b.dataset.filter?'all':b.dataset.filter;
  if(reduce){apply(next);}else{feed.classList.add('swap');setTimeout(function(){apply(next);feed.classList.remove('swap');var top=feed.getBoundingClientRect().top;if(top>innerHeight*.6)feed.scrollIntoView({behavior:'smooth',block:'start'});},230);}});});
apply('all');
/* ---------- bands, where view() timelines are missing: the rows move with the scroll by script ---------- */
if(!CSS.supports('(animation-timeline: view()) and (animation-range: cover)')&&!reduce){
  var bands=[].slice.call(document.querySelectorAll('.band')),tick=0;
  function move(){tick=0;var vh=innerHeight;bands.forEach(function(b){if(b.hidden)return;var r=b.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var p=(vh-r.top)/(vh+r.height),w=b.clientWidth;
    [].forEach.call(b.querySelectorAll('.band-row'),function(row,i){var o=parseFloat(getComputedStyle(row).getPropertyValue('--o'))||0,s=(i%2?-1:1)*(.35-.7*p)*w;row.style.transform='translateX(calc(-50% + '+(o+s)+'px))';});});}
  addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(move);},{passive:true});addEventListener('resize',move);move();
}
/* ---------- the FAQ: /show and /hide, the answer types itself out behind a block ---------- */
function typeInto(p){
  if(reduce)return;var walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),nodes=[],n;while((n=walker.nextNode()))if(n.nodeValue.trim())nodes.push(n);
  var runs=nodes.map(function(t){var text=t.nodeValue,a=document.createElement('span'),b=document.createElement('span');b.className='type-rest';b.textContent=text;a.textContent='';t.replaceWith(a,b);return {a:a,b:b,text:text,orig:t};});
  var block=document.createElement('span');block.className='type-block';var total=runs.reduce(function(s,r){return s+r.text.length;},0),pos=0,speed=1.4;
  function frame(){pos=Math.min(total,pos+speed);var left=pos,placed=false;runs.forEach(function(r){var k=Math.max(0,Math.min(r.text.length,Math.floor(left)));left-=k;r.a.textContent=r.text.slice(0,k);r.b.textContent=r.text.slice(k);if(!placed&&k<r.text.length||(!placed&&r===runs[runs.length-1])){r.a.after(block);placed=true;}});
    if(pos<total)requestAnimationFrame(frame);else{block.classList.add('done');setTimeout(function(){block.remove();runs.forEach(function(r){r.b.remove();r.a.replaceWith(r.orig);});},1100);}}
  requestAnimationFrame(frame);
}
[].forEach.call(document.querySelectorAll('.faq-item'),function(d){var st=d.querySelector('.state'),p=d.querySelector('p');
  d.addEventListener('toggle',function(){st.textContent=d.open?'/hide':'/show';if(d.open)typeInto(p);});});
/* ---------- the rim of glass ---------- */
var CHROMIUM=('chrome' in window)||(navigator.userAgentData&&navigator.userAgentData.brands.some(function(b){return b.brand==='Chromium';})),
    noTrans=matchMedia('(prefers-reduced-transparency: reduce)').matches,
    canGlass=CHROMIUM&&CSS.supports('backdrop-filter','url(#rim-t)')&&!noTrans&&!matchMedia('(pointer: coarse)').matches;
var SIDES={t:{},b:{},l:{},r:{}};
function filterMarkup(id){return '<filter id="rim-'+id+'" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage class="m" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map"/>'
 +'<feDisplacementMap class="s1" in="SourceGraphic" in2="map" scale="30" xChannelSelector="R" yChannelSelector="G" result="d1"/><feColorMatrix in="d1" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/>'
 +'<feDisplacementMap class="s2" in="SourceGraphic" in2="map" scale="25" xChannelSelector="R" yChannelSelector="G" result="d2"/><feColorMatrix in="d2" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/>'
 +'<feDisplacementMap class="s3" in="SourceGraphic" in2="map" scale="20" xChannelSelector="R" yChannelSelector="G" result="d3"/><feColorMatrix in="d3" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="b"/>'
 +'<feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen"/></filter>';}
function mapFor(side,w,h){var c=document.createElement('canvas'),sc=.5;c.width=Math.max(2,Math.round(w*sc));c.height=Math.max(2,Math.round(h*sc));var x=c.getContext('2d'),im=x.createImageData(c.width,c.height),d=im.data;
  for(var j=0;j<c.height;j++)for(var i=0;i<c.width;i++){var t=side==='t'?j/(c.height-1):side==='b'?1-j/(c.height-1):side==='l'?i/(c.width-1):1-i/(c.width-1),k=Math.pow(1-t,2),o=(j*c.width+i)*4,v=127*k;
    d[o]=128;d[o+1]=128;if(side==='t')d[o+1]=128+v;else if(side==='b')d[o+1]=128-v;else if(side==='l')d[o]=128+v;else d[o]=128-v;d[o+2]=128;d[o+3]=255;}
  x.putImageData(im,0,0);return c.toDataURL();}
function glass(){var cs=getComputedStyle(root),dx=parseFloat(cs.getPropertyValue('--rim-x')),dy=parseFloat(cs.getPropertyValue('--rim-y')),w=innerWidth,h=innerHeight;
  var dims={t:[w,dy],b:[w,dy],l:[dx,h-2*dy],r:[dx,h-2*dy]};
  Object.keys(dims).forEach(function(s){var f=document.getElementById('rim-'+s),m=f.querySelector('.m'),W=dims[s][0],H=dims[s][1],D=(s==='t'||s==='b')?dy:dx;
    m.setAttribute('width',W);m.setAttribute('height',H);m.setAttribute('href',mapFor(s,W,H));
    f.querySelector('.s1').setAttribute('scale',D*.95);f.querySelector('.s2').setAttribute('scale',D*.8);f.querySelector('.s3').setAttribute('scale',D*.65);});}
if(canGlass){var defs=document.getElementById('rimdefs');defs.innerHTML=['t','b','l','r'].map(filterMarkup).join('');root.classList.add('rim-on');glass();var gt=0;addEventListener('resize',function(){clearTimeout(gt);gt=setTimeout(glass,150);});}
else if(!noTrans){root.classList.add('blur-on');}
})();`;

const blurLayers = (side) => [0, 1, 2, 3, 4, 5].map((i) => `<i style="--b:${[0.5, 1, 2, 4, 8, 16][i]}px;--a:${(5 - i) * 16}%;--z:${Math.min(100, (5 - i) * 16 + 24)}%"></i>`).join('');

const html = `<!doctype html>
<html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Analytika – Insights, lab page</title>
<meta name="description" content="Analytika AS: the five areas, and the products from Analytika Ventures.">
<meta name="theme-color" content="#E3E9F3"><meta name="color-scheme" content="light dark">
<style>${CSS}</style></head><body>${logoDefs}
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${PRODUCTS.map((p, i) => symbol('w' + i, p.n)).join('')}</defs><defs id="rimdefs"></defs></svg>
<div id="page">
<header class="chrome"><a class="home" href="#top" aria-label="Analytika, top of the page">${LOGO}</a>
<div class="top"><button class="theme" id="theme" type="button" role="switch" aria-checked="false" aria-label="Dark theme"><span class="knob">${SUN}${MOON}</span></button>
<button class="menu-btn" id="menu-btn" type="button" popovertarget="menu" aria-expanded="false" aria-controls="menu">/Menu</button></div>
<nav class="menu" id="menu" popover="auto" aria-label="Page"><a href="#feed">Areas</a><a href="#p-0">Products</a><a href="#faq">FAQ</a><a href="#join">Join us</a><hr><a href="mailto:${MAIL}">${MAIL}</a></nav></header>
<main class="wrap" id="top">
<section class="hero">${pinTitle('Insights', 'Insights', 'h1')}
<p class="intro">Five areas, one firm, and the ideas we fund and build.</p>
<div class="stats">
<div class="stat soft"><p class="count" data-kind="area"></p><p class="label">Areas</p><p class="text">Actuary, Pricing, Data platforms, Consulting and Business development.</p><button class="btn" type="button" data-filter="areas" data-label="List areas">List areas</button></div>
<div class="stat strong"><p class="count" data-kind="product"></p><p class="label">Products</p><p class="text">From Analytika Ventures, where new ideas are funded and built: Indie, N Models, Triangles and AI.</p><button class="btn" type="button" data-filter="products" data-label="List products">List products</button></div>
</div></section>
<div class="feed" id="feed">
${feed}
</div>
<p class="sr" role="status" id="status"></p>
<section class="faq" id="faq" aria-label="FAQ"><div class="faq-title">${pinTitle('FAQ', 'FAQ')}</div>
<div class="faq-list">${FAQ.map(([q, a]) => `<details class="faq-item"><summary><span>${q}</span><span class="state">/show</span></summary><p>${a}</p></details>`).join('')}</div></section>
<footer class="foot"><span>©2026 Analytika AS</span><span>Parkveien 41B, 0258 Oslo · <a href="mailto:${MAIL}">${MAIL}</a></span></footer>
</main></div>
<div class="rim t" aria-hidden="true"></div><div class="rim b" aria-hidden="true"></div><div class="rim l" aria-hidden="true"></div><div class="rim r" aria-hidden="true"></div>
<div class="blur t" aria-hidden="true">${blurLayers('t')}</div><div class="blur b" aria-hidden="true">${blurLayers('b')}</div>
<script>${JS}</script>
</body></html>`;

write('lab-insights.html', html);
