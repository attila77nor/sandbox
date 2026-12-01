/* Round 19: an Analytika version of https://openinghours.studio/ (OPENINGHOURS Studio, an exploratory design + technology studio; Next.js, three.js, GSAP).
   Read and measured on the reference (1440 x 900, 7313 px long; HTML, the four stylesheets and the 15 script chunks fetched and read):
   - the page is white, set in one bold variable grotesque (14 px body, 24 px for the title), 12 columns, 12 px margins, an 8 px radius on every picture;
   - a fixed title at the top left (24 px bold, mix-blend-mode: difference) that is written glyph by glyph and changes with where you are: "OPENINGHOURS is for the
     dreamers." / "Those who see the world as it could be, not just as it is." / "Together, we craft brands and digital products worth loving." / "While continuously
     exploring emerging technologies." (typed 6-17 ms a glyph with random pauses, wiped backwards in a few frames), dimmed in the footer; a fixed dock at the top right
     ("Work Research About" and a menu icon) that shrinks to the name of the section you are in, and to an up arrow in the footer;
   - the intro: a section 150 svh high with a sticky 100 svh three.js canvas: a glass orb (fresnel rim, specular highlights, a blue glow, a looped video inside, it floats and
     follows the mouse); the first 25 svh of scroll grow it a little, then it opens up (the sphere flattens into a 16:9 frame that fills most of the screen, 0.8 s, power3.out);
     a click on it does the same; scrolling back closes it;
   - Work: 7 cases in a 12-column grid, each with its own span, start column and margin-top (some negative, so the pictures overlap the row above), videos or images with
     a bold caption under them, lifting 8 px on hover;
   - Research: eleven round pictures (grayscale and inverted until you point at one) laid out by a relaxation (90 passes: pulled to the middle, pushed apart where they
     overlap, 16 px apart, random scale 0.5-1); click one and it grows to 1.85 times and pushes the others away, with a mono-like caption "R-347 [CA]";
   - the footer: three sentences and a call to action in 24 px bold in a 21 em column, each fading in as it reaches the lower part of the screen, then two glass boxes
     (copy the e-mail address, call);
   - the menu: a glass panel (backdrop blur 14 px) over a white veil: the name, the tagline, three boxes with thumbnails, the contact.
   What is kept: all of that, and the restraint: white, black, grey, one type, tiles in soft tints, no colour except in what is shown.
   What is ours: the contents (the five areas as the cases, the four products of Analytika Ventures as a second group of cases, the 21 people as the circles, the
   statements as the footer); the orb (a glass orb in raw WebGL, no library, with a living Galton board inside it: the 21 people as the lattice, balls falling through it and
   a pile that takes the shape of a bell; it opens into the frame and shows it larger); the tiles show animated figures where the reference shows videos (a triangle of dots
   that fills, a curve that draws itself, a flow, a plan, a ball that falls); the circles are halftone portraits of dots made from the names (grey until you point at one,
   then in colour). The titles are the site's own sentences: "ANALYTIKA. Consulting. Business development." / "Actuaries, pricing specialists, data engineers and
   consultants." / "Five areas, one firm." / "Analytika Ventures: new ideas, funded and built." / "A firm started so that smart people would have a place to get better at what
   they love." Nothing is invented.
   What is changed on purpose (review): the title and the dock are real text (the title has the full sentence as its accessible name and is dimmed, not removed); the orb has a
   still version for reduced motion and a 2D fallback without WebGL, and stops drawing when it is off screen; the people are real buttons with names printed under them
   and Escape closes an open one; the circles keep their place on resize; the e-mail box says what it did ("Copied e-mail") to everyone, not only visually.
   Built with the Modern Web Guidance guides popover (the menu), scroll-entry-exit-effects (the statements fading in, view() timelines, observer fallback), motion
   (reduced motion, nothing animates off screen), efficient-background-processing (the orb loop only runs in view) and browser-ui-theming (color-scheme, selection,
   theme-color). One file: fonts and logo embedded. */
import { readFileSync } from 'node:fs';
import { write, logoDefs, LOGO, PEOPLE } from './explore-shared.mjs';

const FONT = (f) => 'data:font/woff2;base64,' + readFileSync(new URL('../assets/vendor/fonts/' + f, import.meta.url)).toString('base64');
const MAIL = 'info@analytika.no';

/* ---------- content (from the earlier pages) ---------- */
const PHRASES = [
  'ANALYTIKA. Consulting. Business development.',
  'Actuaries, pricing specialists, data engineers and consultants.',
  'Five areas, one firm.',
  'Analytika Ventures: new ideas, funded and built.',
  'A firm started so that smart people would have a place to get better at what they love.',
];
const ROLES = ['Pricing actuary', 'Compliance expert', 'Life insurance actuary', 'New business lead'];
const STATEMENTS = [
  'Plainly. We say what we mean, build before we describe, and back the ideas our people believe in.',
  'We work for the insurers of Norway, and some abroad. We do not list them. They know who they are.',
  'Smart people do their best work when they are trusted.',
];
const PROMPT = 'If you are good at what you do, we want to hear from you.';

/* ---------- pictures ---------- */
const r1 = (v) => Math.round(v * 10) / 10;
const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const mulberry = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
function halftone(name) {
  const R = mulberry(hash(name)), cols = 15, rows = 15, sx = 100 / cols, sy = 100 / rows;
  const hx = 40 + R() * 20, hy = 30 + R() * 10, hrx = 15 + R() * 11, hry = 19 + R() * 10, bx = 50 + (R() - 0.5) * 22, by = 90 + R() * 8, brx = 34 + R() * 12, bry = 20 + R() * 8;
  const la = R() * Math.PI * 2, lx = Math.cos(la), ly = Math.sin(la) * 0.7;
  let d = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = (c + 0.5) * sx, y = (r + 0.5) * sy;
    const v1 = 1 - Math.hypot((x - hx) / hrx, (y - hy) / hry), v2 = 1 - Math.hypot((x - bx) / brx, (y - by) / bry);
    const lit = 1 - 0.55 * (lx * (x - hx) / hrx + ly * (y - hy) / hry);
    const eyes = [-1, 1].some((e) => Math.hypot((x - (hx + e * hrx * 0.38)) / (hrx * 0.2), (y - (hy - hry * 0.12)) / (hry * 0.1)) < 1) ? 0.55 : 1;
    const v = Math.max(Math.pow(Math.max(v1, 0), 0.55) * lit * eyes, v2 * 0.95) + (R() - 0.5) * 0.14;
    if (v > 0.12) { const rad = Math.min(3.25, 0.45 + v * 2.8); d += `M${r1(x - rad)} ${r1(y)}a${r1(rad)} ${r1(rad)} 0 1 0 ${r1(2 * rad)} 0a${r1(rad)} ${r1(rad)} 0 1 0 ${r1(-2 * rad)} 0z`; }
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="${d}" fill="currentColor"/></svg>`;
}
/* the five loops that stand where the reference has videos */
const figActuary = () => { const n = 7, sp = 27, x0 = 69, y0 = 22; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = i + j, acc = i === 1 && j === n - 1; s += `<circle class="${acc ? 'a' : k <= n - 1 ? 'd' : 'o'} dot" cx="${x0 + j * sp}" cy="${y0 + i * sp}" r="${acc ? 4.8 : 3.6}" style="--k:${k}"/>`; } return s + `<path class="l dash" d="M${x0 + 6.5 * sp + 9} ${y0 - 9}L${x0 - 9} ${y0 + 6.5 * sp + 9}"/>`; };
const figPricing = () => { const y = (x) => 172 - 128 * Math.exp(-((x - 150) ** 2) / (2 * 48 * 48)), xs = []; for (let x = 20; x <= 280; x += 4) xs.push(x); return `<path class="band fade" d="M229 172L${xs.filter((x) => x >= 229).map((x) => `${x} ${r1(y(x))}`).join('L')}L280 172Z"/><path class="l ax" d="M20 172H280"/><path class="l dash drop" style="--k:0" d="M71 172V${r1(y(71))}"/><path class="l dash drop" style="--k:1" d="M150 172V${r1(y(150))}"/><path class="l dash drop" style="--k:2" d="M229 172V${r1(y(229))}"/><path class="l draw" pathLength="1" d="M${xs.map((x) => `${x} ${r1(y(x))}`).join('L')}"/><circle class="a pulse" cx="229" cy="${r1(y(229))}" r="5"/>`; };
const figData = () => { let s = ''; [36, 76, 116, 156].forEach((y, i) => { s += `<path class="l flow" d="M31 ${y}C92 ${y} 100 100 134 100"/><circle class="o" cx="26" cy="${y}" r="5"/>`; }); [50, 100, 150].forEach((y, i) => { s += `<path class="l flow" d="M166 100C212 100 222 ${y} 266 ${y}"/><circle class="d pulse" style="--k:${i}" cx="272" cy="${y}" r="5"/>`; }); return s + `<rect class="l" x="134" y="76" width="32" height="48" rx="2"/><circle class="a pulse" cx="150" cy="100" r="5"/>`; };
const figConsulting = () => { let s = ''; [[28, 120], [64, 168], [100, 216], [136, 254], [172, 276]].forEach(([a, b], i) => { const y = 34 + i * 30; s += `<path class="l draw bar" style="--k:${i}" pathLength="1" d="M${a} ${y}H${b}"/><circle class="o" cx="${a}" cy="${y}" r="4.2"/><circle class="${i === 2 ? 'a' : 'd'} dot" style="--k:${i + 2}" cx="${b}" cy="${y}" r="${i === 2 ? 5 : 4.2}"/>`; }); return s + `<path class="l dash" d="M164 14V176"/>`; };
/* a Galton board; seq is the way one ball takes. The ball falls through it, again and again (the keyframes are made here, one set for each board) */
const KEYFRAMES = [];
const galton = (seq, id) => {
  let s = ''; for (let r = 0; r < 7; r++) for (let k = 0; k < r + 2; k++) s += `<circle class="d peg" cx="${150 + (k - (r + 1) / 2) * 26}" cy="${18 + r * 17}" r="1.9"/>`;
  const heights = [1, 2, 4, 6, 4, 2, 1]; heights.forEach((n, b) => { for (let t = 0; t < n; t++) s += `<circle class="d" cx="${150 + (b - 3) * 26}" cy="${188 - t * 8}" r="3.4"/>`; });
  let g = 0; const pts = [[150, 4]]; for (let r = 0; r < 7; r++) { pts.push([r1(150 + (g - r / 2) * 26), 18 + r * 17]); if (r < 6 && seq[r] === 'R') g++; }
  const bx = 150 + (g - 3) * 26, by = 188 - 8 * heights[g] - 0; pts.push([bx, by]);
  const times = [0, 8, 16, 24, 32, 40, 48, 56, 66];
  KEYFRAMES.push(`@keyframes fall${id}{${pts.map((p, i) => `${times[i]}%{transform:translate(${p[0]}px,${p[1]}px);opacity:${i === 0 ? 0 : 1};animation-timing-function:cubic-bezier(.45,0,.9,.6)}`).join('')}90%{transform:translate(${bx}px,${by}px);opacity:1}100%{transform:translate(${bx}px,${by}px);opacity:0}}`);
  return s + `<path class="l dash" d="M150 4L${pts.slice(1, -1).map((p) => p.join(' ')).join('L')}L${bx} ${by - 8}"/><circle class="a ball" style="animation-name:fall${id}" r="5.2" cx="0" cy="0"/>`;
};
const figSvg = (inner) => `<svg viewBox="0 0 300 200" aria-hidden="true" focusable="false">${inner}</svg>`;

/* ---------- the cases: a start column, a span, a margin-top (some negative), a ground and a loop ---------- */
const TILES = [
  { id: 'actuary', group: 'insights', cap: 'Actuary: reserving, risk and compliance.', fig: figActuary(), bg: '#0B1428', fg: '#F8FAFD', acc: '#F2B6C6', ratio: '3 / 2', c: [0, 6], cm: [0, 9], mt: 0 },
  { id: 'pricing', group: 'insights', cap: 'Pricing: advanced tariffs and pricing models.', fig: figPricing(), bg: '#EEEEEE', fg: '#0B1428', acc: '#1B92D0', ratio: '4 / 5', c: [8, 4], cm: [3, 9], mt: 0 },
  { id: 'data-platforms', group: 'insights', cap: 'Data platforms: warehouses, pipelines and analytics.', fig: figData(), bg: '#E3F1E8', fg: '#0B1428', acc: '#036194', ratio: '4 / 5', c: [4, 3], cm: [0, 8], mt: '80px', nr: true },
  { id: 'consulting', group: 'insights', cap: 'Consulting: programs, projects and delivery.', fig: figConsulting(), bg: '#F5D3DD', fg: '#0B1428', acc: '#1E3363', ratio: '3 / 2', c: [7, 4], cm: [2, 9], mt: '80px', nr: true },
  { id: 'business-development', group: 'insights', cap: 'Business development: new ideas, funded and built.', fig: galton('RLRLRL', 'B'), bg: '#E8EEF2', fg: '#0B1428', acc: '#D9547D', ratio: '4 / 5', c: [1, 3], cm: [0, 7], mt: '-80px' },
  { id: 'indie', group: 'products', cap: 'Indie, from Analytika Ventures.', fig: galton('RLRLRL', 'P0'), bg: '#0B1428', fg: '#F8FAFD', acc: '#1B92D0', ratio: '4 / 5', c: [2, 3], cm: [0, 8], mt: '120px', nr: true, name: 'Indie' },
  { id: 'n-models', group: 'products', cap: 'N Models, from Analytika Ventures.', fig: galton('RRLLRL', 'P1'), bg: '#5A3424', fg: '#F6EADD', acc: '#F2B6C6', ratio: '3 / 2', c: [7, 4], cm: [3, 9], mt: '80px', name: 'N Models' },
  { id: 'triangles', group: 'products', cap: 'Triangles, from Analytika Ventures.', fig: galton('LRLRLR', 'P2'), bg: '#DCEBF8', fg: '#0B1428', acc: '#036194', ratio: '3 / 2', c: [0, 5], cm: [0, 9], mt: '40px', nr: true, name: 'Triangles' },
  { id: 'ai', group: 'products', cap: 'AI, from Analytika Ventures.', fig: galton('LLRRLR', 'P3'), bg: '#F7D6E0', fg: '#0B1428', acc: '#1E3363', ratio: '4 / 5', c: [7, 3], cm: [4, 8], mt: '100px', name: 'AI' },
];
const tile = (t, i) => {
  const col = `${t.c[0] + 1} / span ${t.c[1]}`, colm = `${t.cm[0] + 1} / span ${t.cm[1]}`;
  return `${t.nr ? '<div class="row-break" aria-hidden="true"></div>' : ''}<figure class="tile" id="${t.id === 'indie' ? 'products' : 't-' + t.id}" data-group="${t.group}" style="--col:${col};--col-m:${colm};${t.mt ? `--mt:${t.mt};` : ''}--tb:${t.bg};--tf:${t.fg};--ta:${t.acc};--ratio:${t.ratio}"><div class="visual" aria-hidden="true">${t.name ? `<span class="nm">${t.name}</span>` : ''}${figSvg(t.fig)}</div><figcaption>${t.cap}</figcaption></figure>`;
};
const person = (n, i) => `<li><button class="item" type="button" aria-expanded="false" data-i="${i}" data-scale="${(0.5 + 0.5 * mulberry(hash(n))()).toFixed(3)}"><span class="scaler"><span class="frame">${halftone(n)}</span></span><span class="label">${n}</span></button></li>`;

const MENU_ICON = '<svg class="glyph" viewBox="0 0 22 14" aria-hidden="true"><path d="M1 4.5h20M1 9.5h20"/></svg>';
const CLOSE_ICON = '<svg class="glyph" viewBox="0 0 22 14" aria-hidden="true"><path d="M5 1.5l12 11M17 1.5L5 12.5"/></svg>';
const MAIL_ICON = '<svg class="icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M1.2 3.53L6 5.93l4.8-2.4a1.2 1.2 0 00-1.2-1.13H2.4a1.2 1.2 0 00-1.2 1.13z"/><path d="M10.8 4.87L6 7.27 1.2 4.87V8.4a1.2 1.2 0 001.2 1.2h7.2a1.2 1.2 0 001.2-1.2V4.87z"/></svg>';
const PIN_ICON = '<svg class="icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1a3.5 3.5 0 00-3.5 3.5C2.5 7.2 6 11 6 11s3.5-3.8 3.5-6.5A3.5 3.5 0 006 1zm0 4.7a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z"/></svg>';
const thumb = (id) => figSvg(({ insights: figActuary(), products: galton('RRLLRL', 'M'), people: halftone('Atle Melve').replace(/<svg[^>]*>|<\/svg>/g, ''), about: figConsulting() })[id]);

const CSS = `
@font-face{font-family:"Studio";src:url(${FONT('hanken-grotesk-latin-400-normal.woff2')}) format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:"Studio";src:url(${FONT('hanken-grotesk-latin-700-normal.woff2')}) format("woff2");font-weight:700;font-style:normal;font-display:swap}
:root{--space:12px;--gap:8px;--grid:repeat(12,1fr);--typeCaption:12px;--typeBody:14px;--typeDisplay:24px;--lh:1.35;--ls:-.01em;--radius:8px;--radius-box:12px;
  --bg:#fff;--text:#000;--muted:#6c6c6c;--border:#ddd;--chrome:rgba(238,238,238,.82);--chrome-hover:rgba(226,226,226,.88);--chrome-fg:#000;--blur:14px;--rim:#a6d0ff;
  --ease:cubic-bezier(.25,.46,.45,.94);--sans:"Studio","Hanken Grotesk",Arial,Helvetica,sans-serif;--lg-ink:#000;--lg-word:#000;--lg-blue:#1B92D0;--lg-deep:#1B92D0;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#000;--text:#fff;--muted:#8a8a8a;--border:#2a2a2a;--chrome:rgba(34,34,34,.82);--chrome-hover:rgba(44,44,44,.9);--chrome-fg:#eee;--lg-ink:#fff;--lg-word:#fff;color-scheme:dark}}
*{box-sizing:border-box;margin:0;padding:0}
html{background:var(--bg);-webkit-text-size-adjust:100%;accent-color:var(--text)}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
body{background:var(--bg);color:var(--text);font:400 var(--typeBody)/var(--lh) var(--sans);-webkit-font-smoothing:antialiased;overflow-x:clip}
a{color:inherit;text-decoration:none}
button{all:unset;box-sizing:border-box;cursor:pointer}
ul{list-style:none}
::selection{background:var(--text);color:var(--bg)}
:focus-visible{outline:2px solid currentColor;outline-offset:3px;border-radius:3px}
.sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.logo{display:block;height:20px;aspect-ratio:5.349}

/* the title (written glyph by glyph) and the dock: black text inverted over the page, so they read on white and on the picture */
.site-title{position:fixed;top:var(--space);left:var(--space);z-index:14;max-width:min(35em,calc(100vw - 2 * var(--space) - 560px));font:700 var(--typeDisplay)/1.1 var(--sans);letter-spacing:var(--ls);color:#000;filter:invert(1);mix-blend-mode:difference;text-wrap:balance;white-space:pre-line;transition:opacity .48s var(--ease);pointer-events:none}
.site-title.dimmed{opacity:0}
.site-title span span{transition:opacity 90ms var(--ease)}
.site-title .pending{opacity:0}
.site-title.snap span span{transition:none}
.dock{position:fixed;top:var(--space);right:var(--space);z-index:15;display:flex;align-items:flex-start;gap:4px;color:#000;filter:invert(1);mix-blend-mode:difference;font:700 var(--typeDisplay)/1 var(--sans);letter-spacing:var(--ls)}
.dock-links{display:flex;gap:12px;height:26px;align-items:center}
.dock-links a{display:inline-block;padding:4px 2px;transition:opacity .15s,transform .3s var(--ease)}
.dock-links a:hover{opacity:.5}
.dock-links a[hidden]{display:none}
.dock[data-mode=single] .dock-links a:not(.here){display:none}
.dock[data-mode=up] .dock-links a:not(#up){display:none}
.menu-btn{display:inline-flex;justify-content:center;align-items:center;width:44px;height:26px;border-radius:var(--radius-box);transition:opacity .15s,transform .15s}
.menu-btn:hover{opacity:.5}
.menu-btn:active{transform:scale(.97)}
.glyph{width:22px;height:14px;fill:none;stroke:currentColor;stroke-width:1.5px}
.menu-btn .glyph-x{display:none}
.menu-btn[aria-expanded=true] .glyph-m{display:none}
.menu-btn[aria-expanded=true] .glyph-x{display:block}
@media (max-width:1100px){.dock{font-size:18px}.dock-links{gap:8px}.site-title{max-width:min(35em,calc(100vw - 2 * var(--space) - 420px))}}
@media (max-width:767px){.dock-links{display:none}.site-title{font-size:22px;max-width:calc(100vw - 2 * var(--space) - 60px)}}

/* the menu: a glass panel over a veil */
.menu{position:fixed;inset:0;margin:auto;width:min(340px,calc(100vw - 2 * var(--space)));height:fit-content;max-height:calc(100svh - 2 * var(--space));overflow:auto;border:0;padding:0;background:transparent;color:var(--text);display:none;scrollbar-width:none}
.menu:popover-open{display:block}
.menu::backdrop{background:color-mix(in srgb,var(--bg) 92%,transparent)}
.panel{display:flex;flex-direction:column;gap:2px;width:100%;color:var(--chrome-fg)}
.box.close{flex-direction:row;justify-content:space-between;align-items:center;gap:0;cursor:pointer}
.box{display:flex;flex-direction:column;gap:24px;padding:10px;border-radius:var(--radius-box);background:var(--chrome);color:var(--chrome-fg);backdrop-filter:blur(var(--blur));-webkit-backdrop-filter:blur(var(--blur));font-weight:700;line-height:1.3;transition:background-color .15s}
a.box:hover,button.box:hover{background:var(--chrome-hover)}
.box:active{transform:scale(.99)}
.panel .brand{display:flex;align-items:center;gap:8px}
.panel .tag{color:var(--muted);margin-top:36px}
.nav-grid{display:grid;grid-template-columns:1fr 1fr;gap:2px}
.nav-grid .box{gap:12px}
.nav-grid .thumb{aspect-ratio:1;border-radius:var(--radius);background:var(--bg);overflow:hidden;display:block}
.nav-grid .thumb svg{width:100%;height:100%;display:block;color:var(--text);padding:12%}
.thumb .l{fill:none;stroke:currentColor;stroke-width:1.2;vector-effect:non-scaling-stroke}.thumb .d{fill:currentColor}.thumb .o{fill:none;stroke:currentColor;stroke-width:1.2;vector-effect:non-scaling-stroke}.thumb .a{fill:#1B92D0}.thumb .peg{opacity:.5}.thumb .dash{stroke-dasharray:1.5 5}
.thumb .ball{display:none}

/* intro: a sticky canvas with the glass orb; it opens into a frame */
.intro{position:relative;height:calc(100svh + 25svh + 25svh)}
.stage{position:sticky;top:0;height:100svh;width:100%;z-index:0;overflow:hidden}
.stage canvas.gl{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y}
.stage canvas.flat{position:absolute;left:50%;top:50%;display:none;translate:-50% -50%;background:#070B16}
.stage.no-gl canvas.gl{display:none}.stage.no-gl canvas.flat{display:block}
.stage[data-hover=on]{cursor:pointer}

/* work: 12 columns, every case with its own start, span and margin-top */
.work{position:relative;z-index:2;padding:30svh var(--space) 0;background:var(--bg)}
.grid{display:grid;grid-template-columns:var(--grid);gap:var(--gap);width:100%}
.tile{grid-column:var(--col,span 12);margin-top:var(--mt,0);display:block}
.row-break{height:0;margin-bottom:calc(var(--space) * -1);grid-column:1/-1;pointer-events:none}
.visual{position:relative;aspect-ratio:var(--ratio);border-radius:var(--radius);background:var(--tb);color:var(--tf);overflow:hidden;isolation:isolate}
.visual svg{position:absolute;inset:0;width:100%;height:100%;padding:32px}
.visual .nm{position:absolute;left:16px;top:14px;z-index:2;font:700 var(--typeDisplay)/1 var(--sans);letter-spacing:var(--ls)}
.tile figcaption{margin-top:8px;font:700 var(--typeBody)/1.2 var(--sans);letter-spacing:var(--ls);text-wrap:balance;max-width:36ch}
.visual .l{fill:none;stroke:currentColor;stroke-width:1.3;vector-effect:non-scaling-stroke;stroke-linecap:round}
.visual .dash{stroke-dasharray:1.5 5}.visual .ax{opacity:.4}
.visual .d{fill:currentColor}.visual .peg{opacity:.5}
.visual .o{fill:none;stroke:currentColor;stroke-width:1.3;vector-effect:non-scaling-stroke}
.visual .a{fill:var(--ta)}
.visual .band{fill:currentColor;opacity:.14}
.visual circle,.visual .drop,.visual .draw{transform-box:fill-box;transform-origin:center}
@media (max-width:767px){.work{padding-top:24svh}.grid{row-gap:80px}.tile{grid-column:var(--col-m,span 8);margin-top:0}.row-break{display:none}}

/* the loops (they run only while a case is on screen; reduced motion shows the finished picture) */
@media (prefers-reduced-motion:no-preference){
  .tile .visual *{animation-play-state:paused}
  .tile.on .visual *{animation-play-state:running}
  .visual .dot{animation:dotin 7s infinite both;animation-delay:calc(var(--k,0) * .22s)}
  .visual .draw{stroke-dasharray:1;animation:draw 7s infinite both;animation-delay:calc(var(--k,0) * .35s)}
  .visual .drop{transform-origin:50% 100%;animation:drop 7s infinite both;animation-delay:calc(1.6s + var(--k,0) * .3s)}
  .visual .fade{animation:fadein 7s infinite both;animation-delay:2.6s}
  .visual .flow{stroke-dasharray:3 7;animation:flow 1.4s linear infinite}
  .visual .pulse{animation:pulse 2.6s var(--ease) infinite both;animation-delay:calc(var(--k,0) * .4s)}
  .visual .ball{animation-duration:9s;animation-iteration-count:infinite;animation-fill-mode:both;animation-timing-function:linear}
  @keyframes dotin{0%{opacity:0;scale:.1}9%{opacity:1;scale:1}82%{opacity:1;scale:1}94%{opacity:0;scale:.6}100%{opacity:0;scale:.6}}
  @keyframes draw{0%{stroke-dashoffset:1}38%{stroke-dashoffset:0}88%{stroke-dashoffset:0;opacity:1}98%{stroke-dashoffset:0;opacity:0}100%{stroke-dashoffset:1;opacity:0}}
  @keyframes drop{0%{scale:1 0}12%{scale:1 1}88%{scale:1 1;opacity:1}98%{opacity:0}100%{scale:1 0;opacity:0}}
  @keyframes fadein{0%{opacity:0}16%{opacity:.14}88%{opacity:.14}98%{opacity:0}100%{opacity:0}}
  @keyframes flow{to{stroke-dashoffset:-20}}
  @keyframes pulse{0%,100%{scale:1}50%{scale:1.5}}
  ${KEYFRAMES.join('\n  ')}
}

/* people: round pictures laid out by script (a relaxation), grey until you point at one */
.people{position:relative;z-index:2;padding-top:20svh;background:var(--bg)}
.field{position:relative;width:100%;height:130svh}
.field ul{position:absolute;inset:0}
.item{position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;will-change:transform;transition:transform .72s cubic-bezier(.23,1,.32,1)}
.item[aria-expanded=true]{z-index:20}
.scaler{display:block;width:100%;transform-origin:50% 50%;transition:transform .72s cubic-bezier(.23,1,.32,1)}
.frame{display:block;aspect-ratio:1;width:100%;border-radius:50%;overflow:hidden;background:#e9e9e9;color:#111;transition:background-color .16s cubic-bezier(.23,1,.32,1),color .16s cubic-bezier(.23,1,.32,1)}
.frame svg{display:block;width:100%;height:100%}
@media (prefers-color-scheme:dark){.frame{background:#1b1b1b;color:#ddd}}
.label{margin-top:calc(6px - 10px + 8px);font:700 var(--typeCaption)/1.15 var(--sans);letter-spacing:.02em;text-align:center;white-space:nowrap;transition:transform .72s cubic-bezier(.23,1,.32,1)}
@media (hover:hover) and (pointer:fine){.item:hover .frame{background:#F2B6C6;color:#1E3363}}
.item[aria-expanded=true] .frame{background:#F2B6C6;color:#1E3363}
@media (prefers-reduced-motion:reduce){.item,.scaler,.label{transition:none}}

/* about: three sentences fading in, then the glass boxes */
.footer{position:relative;z-index:2;display:flex;justify-content:center;align-items:center;min-height:100svh;margin-top:200px;padding:80px var(--space);background:var(--bg)}
.column{position:relative;width:min(21em,100%);font:700 var(--typeDisplay)/var(--lh) var(--sans);letter-spacing:var(--ls)}
@media (max-width:767px){.column{font-size:20px}}
.statement p{margin:0;text-wrap:pretty}
.statement p+p{margin-top:1.25em}
.statement .prompt{margin-top:2.5em}
.contact{display:grid;grid-template-columns:1fr 1fr;gap:2px;margin-top:12px}
.contact .box{min-height:120px;justify-content:space-between;align-items:flex-start;font-size:var(--typeBody);letter-spacing:0;text-align:left;width:100%}
.icon{width:12px;height:12px;fill:currentColor;flex:none}
.roles{margin-top:24px;font:700 var(--typeBody)/1.3 var(--sans);letter-spacing:0}
.roles a{display:flex;justify-content:space-between;gap:10px;padding:7px 0 6px;border-top:1px solid var(--border);transition:opacity .15s}
.roles li:last-child a{border-bottom:1px solid var(--border)}
.roles a:hover{opacity:.58}
.roles .arr{transition:transform .3s ease-out}.roles a:hover .arr{transform:translate(.1em,-.1em)}
.fin{margin-top:24px;font:400 var(--typeCaption)/1.3 var(--sans);color:var(--muted);letter-spacing:0}
@media (prefers-reduced-motion:no-preference){
  @supports ((animation-timeline:view()) and (animation-range:entry)){
    @keyframes unit{from{opacity:0}}
    .unit{animation:unit auto linear both;animation-timeline:view();animation-range:entry 20% entry 75%}
  }
  .js-units .unit{opacity:0;transition:opacity 2.16s cubic-bezier(.25,.46,.45,.94)}
  .js-units .unit.in{opacity:1}
}
@media (forced-colors:active){.site-title,.dock{filter:none;mix-blend-mode:normal;color:CanvasText}}
`;

const JS = `(function(){
var root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
var PHRASES=${JSON.stringify(PHRASES)};
var title=document.getElementById('title'),tspan=title.querySelector('span'),dock=document.getElementById('dock'),stage=document.getElementById('stage');
function sm(t){return t*t*(3-2*t);}
function clamp(v,a,b){return Math.min(b,Math.max(a,v));}
/* ---------- the title: written glyph by glyph, wiped backwards, dimmed in the footer ---------- */
var tCur='',tShown=0,tToken=0;
function renderGlyphs(text,count){var f=document.createDocumentFragment();for(var i=0;i<text.length;i++){var s=document.createElement('span');if(i>=count)s.className='pending';s.textContent=text[i];f.appendChild(s);}tspan.replaceChildren(f);tCur=text;tShown=count;}
function setCount(n){var kids=tspan.children;n=clamp(n,0,kids.length);for(var i=tShown;i<n;i++)kids[i].className='';for(var j=n;j<tShown;j++)kids[j].className='pending';tShown=n;}
function run(alive,step,done,per){return new Promise(function(res){var due=performance.now();function f(ts){if(!alive()){res();return;}var k=0;while(alive()&&!done()&&ts>=due&&k<per){due+=step();k++;}if(!alive()||done())res();else requestAnimationFrame(f);}requestAnimationFrame(f);});}
function frames(n){return new Promise(function(r){(function f(){if(--n<=0)r();else requestAnimationFrame(f);})();});}
async function showPhrase(text){var tk=++tToken,alive=function(){return tToken===tk;};title.setAttribute('aria-label',text);
  if(reduce){renderGlyphs(text,text.length);return;}
  if(tCur){title.classList.add('snap');await run(alive,function(){setCount(tShown-1);return 2+3*Math.random();},function(){return tShown<=0;},8);title.classList.remove('snap');if(!alive())return;}
  renderGlyphs(text,0);await frames(2);if(!alive())return;
  await run(alive,function(){var ch=text[tShown];setCount(tShown+1);var d=6+11*Math.random();if(ch===' ')d+=10+14*Math.random();if(Math.random()<.07)d+=14+22*Math.random();return d;},function(){return tShown>=text.length;},1);}
var curPhase=-2;
function setPhase(p){if(p===curPhase)return;curPhase=p;if(p===-1){title.classList.add('dimmed');return;}title.classList.remove('dimmed');showPhrase(PHRASES[p]);}
/* ---------- the dock: all the links at the top, the name of the section you are in, an arrow in the footer ---------- */
var dockLinks=[].slice.call(dock.querySelectorAll('.dock-links a'));
function setDock(mode,id){dock.setAttribute('data-mode',mode);dockLinks.forEach(function(a){a.classList.toggle('here',a.getAttribute('href')==='#'+id);});}
/* ---------- the phases follow where you are ---------- */
var firstIns=document.getElementById('t-actuary'),firstProd=document.getElementById('products'),people=document.getElementById('people'),footer=document.getElementById('about'),expanded=false;
function phaseNow(){var vh=innerHeight,f=footer.getBoundingClientRect().top;
  if(f<=.4*vh)return {p:-1,dock:'single',id:'top'};
  if(people.getBoundingClientRect().top<=.25*vh)return {p:4,dock:'single',id:'people'};
  if(firstProd.getBoundingClientRect().top<.5*vh)return {p:3,dock:'single',id:'products'};
  if(firstIns.getBoundingClientRect().top<.5*vh)return {p:2,dock:'single',id:'insights'};
  return {p:expanded?1:0,dock:scrollY<.5*vh?'full':'single',id:scrollY<.5*vh?'':'insights'};}
var ticking=false;
function update(){ticking=false;var s=phaseNow();setPhase(s.p);
  if(s.id==='top'){dock.setAttribute('data-mode','up');upLink.hidden=false;dockLinks.forEach(function(a){a.classList.remove('here');});}else{upLink.hidden=true;setDock(s.dock,s.id);}
  introScroll();}
var upLink=document.getElementById('up');
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(update);}},{passive:true});
addEventListener('resize',function(){update();});
/* ---------- the menu (a popover) ---------- */
var menu=document.getElementById('menu'),mbtn=document.getElementById('mbtn');
menu.addEventListener('toggle',function(e){mbtn.setAttribute('aria-expanded',e.newState==='open'?'true':'false');});
[].forEach.call(menu.querySelectorAll('a'),function(a){a.addEventListener('click',function(){if(menu.hidePopover)menu.hidePopover();});});
/* ---------- the loops run only while their case is in view ---------- */
var tiles=[].slice.call(document.querySelectorAll('.tile'));
if('IntersectionObserver' in window){var tio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('on',e.isIntersecting);});},{rootMargin:'120px'});tiles.forEach(function(t){tio.observe(t);});}else tiles.forEach(function(t){t.classList.add('on');});
/* ---------- the copy button ---------- */
var copyBtn=document.getElementById('copy'),copyLabel=document.getElementById('copy-label'),copyTimer=0;
copyBtn.addEventListener('click',function(){var done=function(){copyLabel.textContent='Copied e-mail';clearTimeout(copyTimer);copyTimer=setTimeout(function(){copyLabel.textContent='${MAIL}';},2000);};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText('${MAIL}').then(done,function(){location.href='mailto:${MAIL}';});else location.href='mailto:${MAIL}';});
/* ---------- the sentences fade in as they reach the lower part of the screen (view() timelines where there are any, an observer where there are not) ---------- */
var units=[].slice.call(document.querySelectorAll('.unit'));
if(!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')&&!reduce&&'IntersectionObserver' in window){root.classList.add('js-units');var uio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('in',e.isIntersecting||e.boundingClientRect.top<0);});},{rootMargin:'0px 0px -100px 0px'});units.forEach(function(u){uio.observe(u);});}
/* ---------- people: round pictures, laid out by a relaxation; click one and it grows and pushes the others away ---------- */
var field=document.getElementById('field'),items=[].slice.call(field.querySelectorAll('.item')),pos=null,openItem=null;
function rnd(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function layoutPeople(){var W=field.clientWidth,vh=innerHeight;if(W<8)return;var N=items.length,g=Math.min(.3*W,.25*vh),H=Math.max(vh*1.3,Math.sqrt(N)*(.75*g+16)*1.5);field.style.height=Math.round(H)+'px';
  var R=rnd(21),cx=W/2,cy=H/2,anyOpen=!!openItem,pad=Math.max(20,.03*W),GAP=34,E=220;
  var nodes=items.map(function(it,i){var base=g*(+it.dataset.scale),open=it===openItem,size=open?base*1.85:base;var p=pos&&pos[i];return {el:it,base:base,size:size,r:size/2,mass:open?4:1,x:p?p.x:cx+(R()-.5)*W*.8,y:p?p.y:cy+(R()-.5)*H*.7};});
  for(var e=0;e<E;e++){var t=((anyOpen?.05:.03)*Math.max(0,1-e/(E*.7)));
    nodes.forEach(function(n){var k=n.mass>1?.55*t:t;n.x+=(cx-n.x)*k;n.y+=(cy-n.y)*k;});
    for(var pass=0;pass<2;pass++){for(var a=0;a<N;a++)for(var b=a+1;b<N;b++){var A=nodes[a],B=nodes[b],dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy);if(d<.001){dx=1;dy=0;d=1;}var m=A.r+B.r+GAP;if(d>=m)continue;var o=(m-d)*.6,ux=dx/d,uy=dy/d,w=1/(A.mass+B.mass);A.x-=ux*o*B.mass*w*2;A.y-=uy*o*B.mass*w*2;B.x+=ux*o*A.mass*w*2;B.y+=uy*o*A.mass*w*2;}
      nodes.forEach(function(n){n.x=Math.min(W-pad-n.r,Math.max(pad+n.r,n.x));n.y=Math.min(H-pad-n.r-22,Math.max(pad+n.r,n.y));});}}
  var mn=1/0,mx=-1/0;nodes.forEach(function(n){mn=Math.min(mn,n.x-n.r);mx=Math.max(mx,n.x+n.r);});var shift=W/2-(mn+mx)/2;
  pos=nodes.map(function(n){return {x:n.x+shift,y:n.y};});
  nodes.forEach(function(n,i){var el=n.el,sc=n.el.querySelector('.scaler'),lb=n.el.querySelector('.label'),k=n.size/n.base;el.style.width=Math.round(n.base)+'px';el.style.transform='translate('+Math.round(pos[i].x-n.base/2)+'px,'+Math.round(pos[i].y-n.base/2)+'px)';sc.style.transform='scale('+k+')';lb.style.transform='translateY('+Math.round((n.size-n.base)/2)+'px)';});}
items.forEach(function(it){it.addEventListener('click',function(){var was=openItem===it;if(openItem)openItem.setAttribute('aria-expanded','false');openItem=was?null:it;if(openItem)openItem.setAttribute('aria-expanded','true');layoutPeople();});});
addEventListener('keydown',function(e){if(e.key==='Escape'&&openItem){openItem.setAttribute('aria-expanded','false');openItem=null;layoutPeople();}});
var lw=0;addEventListener('resize',function(){if(Math.abs(field.clientWidth-lw)>1){lw=field.clientWidth;layoutPeople();}});
/* ---------- the orb: raw WebGL, a glass sphere with a living Galton board inside; it opens into a frame ---------- */
var glc=stage.querySelector('canvas.gl'),flat=stage.querySelector('canvas.flat'),sc=document.createElement('canvas');sc.width=1280;sc.height=720;var sx=sc.getContext('2d');
var prog=0,target=0,tween=null,state=0,scrubEnd=.25*innerHeight,hover=0,hoverT=0,mouse=[0,0],mouseT=[0,0],visible=true,lastDraw=0,raf=0,gl=null,uni={};
/* the world inside: the 21 people are the lattice, balls fall through it, a pile takes the shape of a bell */
var BALLS=[],BINS=[],lastSpawn=-9,sceneT=0,ROWS=10,DX=64,DY=52,TOP=74;
var COLS=['#1B92D0','#F2B6C6','#FFFFFF','#7CC3EA'];
function spawn(t){var path=[],g=0;for(var r=0;r<ROWS-1;r++){path.push(g);if(Math.random()<.5)g++;}BALLS.push({t0:t,path:path,bin:g,c:COLS[BALLS.length%COLS.length]});}
function px(row,gap){return 640+(gap-row/2)*DX;}
function drawScene(t,still){sx.clearRect(0,0,1280,720);var gr=sx.createLinearGradient(0,0,0,720);gr.addColorStop(0,'#060A14');gr.addColorStop(1,'#101A36');sx.fillStyle=gr;sx.fillRect(0,0,1280,720);
  var halo=sx.createRadialGradient(640,330,20,640,330,520);halo.addColorStop(0,'rgba(27,146,208,.16)');halo.addColorStop(1,'rgba(27,146,208,0)');sx.fillStyle=halo;sx.fillRect(0,0,1280,720);
  var n=0;
  for(var k=0;k<ROWS;k++)for(var j=0;j<=k;j++){var x=640+(j-k/2)*DX,y=TOP+k*DY;
    if(k<=5){sx.fillStyle='rgba(255,255,255,.94)';sx.beginPath();sx.arc(x,y,9.5,0,6.283);sx.fill();n++;}
    else if(k===6&&j>=2&&j<=4){sx.strokeStyle='rgba(242,182,198,.95)';sx.lineWidth=1.6;sx.setLineDash([4,4]);sx.beginPath();sx.arc(x,y,9.5,0,6.283);sx.stroke();sx.setLineDash([]);}
    else{sx.fillStyle='rgba(255,255,255,'+(k===6?.5:Math.max(.12,.45-(k-6)*.1))+')';sx.beginPath();sx.arc(x,y,2.6,0,6.283);sx.fill();}}
  /* the pile */
  var bw=DX,by=TOP+(ROWS-1)*DY+64;
  for(var b=0;b<BINS.length;b++){for(var h=0;h<BINS[b];h++){sx.fillStyle=b%2?'rgba(242,182,198,.9)':'rgba(27,146,208,.95)';sx.beginPath();sx.arc(640+(b-(ROWS-1)/2)*bw,by+ -h*13,5.2,0,6.283);sx.fill();}}
  /* the balls */
  BALLS.forEach(function(B){var el=t-B.t0,per=.38,row=el/per;if(row<0)return;var x,y;
    if(row<ROWS-1){var r0=Math.floor(row),f=row-r0,g0=B.path[r0],g1=r0+1<ROWS-1?B.path[r0+1]:B.bin,xa=px(r0,g0),ya=TOP+r0*DY-30,xb=px(r0+1,g1),yb=TOP+(r0+1)*DY-30;if(r0===0){xa=640;ya=TOP-70;}x=xa+(xb-xa)*sm(f);y=ya+(yb-ya)*f*f;}
    else{var f2=Math.min(1,(row-(ROWS-1))/1.2);x=px(ROWS-1,B.bin);y=TOP+(ROWS-1)*DY-30+(by-13*(BINS[B.bin]||0)-(TOP+(ROWS-1)*DY-30))*f2*f2;if(f2>=1&&!B.done){B.done=true;BINS[B.bin]=(BINS[B.bin]||0)+1;}}
    sx.fillStyle=B.c;for(var tr=5;tr>0;tr--){sx.globalAlpha=.1*(6-tr);sx.beginPath();sx.arc(x,y-tr*7,8-tr*.9,0,6.283);sx.fill();}sx.globalAlpha=1;sx.beginPath();sx.arc(x,y,9,0,6.283);sx.fill();B.x=x;B.y=y;});
  BALLS=BALLS.filter(function(B){return !B.done;});
  var total=BINS.reduce(function(a,v){return a+(v||0);},0);if(total>74){BINS=[];}
  if(!still&&t-lastSpawn>1.15){lastSpawn=t;spawn(t);}
}
for(var i=0;i<ROWS;i++)BINS.push(0);
function stillScene(){BINS=[1,3,5,8,10,8,6,3,1,0];BALLS=[];for(var i=0;i<2;i++){BALLS.push({t0:-1.4*(i+1)+10,path:[0,1,1,2,2,3,3,4,4],bin:4,c:COLS[i]});}drawScene(10,true);}
/* WebGL */
var VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
var FS='precision highp float;uniform vec2 uRes,uMouse;uniform float uTime,uProg,uHover,uDpr,uDark;uniform sampler2D uTex;uniform vec3 uBg,uRim;'
+'float sdBox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return min(max(q.x,q.y),0.)+length(max(q,0.))-r;}'
+'float sm(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}'
+'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'
+'void main(){vec2 c=uRes*.5;float bob=sin(uTime*1.1)*uRes.y*.012*(1.-sm(0.,.6,uProg));vec2 q=gl_FragCoord.xy-c-vec2(0.,bob);'
+'float R0=min(uRes.y*.16,uRes.x*.30)*(1.+.035*uHover);float fw=min(uRes.x*.80,uRes.y*.72*16./9.);vec2 hs=vec2(fw*.5,fw*.5*9./16.);'
+'float e1=sm(0.,.75,uProg),fl=sm(0.,.85,uProg);float dC=length(q)-R0,dR=sdBox(q,hs,8.*uDpr);float d=mix(dC,dR,e1);float aa=1.2*uDpr;float inside=1.-smoothstep(-aa,aa,d);'
+'vec2 pn=q/R0;float r2=clamp(dot(pn,pn),0.,1.);float z=sqrt(max(1.-r2,0.));vec3 sp=normalize(vec3(pn,z));vec3 N=normalize(mix(sp,vec3(0.,0.,1.),fl));'
+'vec2 dS=q/(2.*R0);float rr=clamp(length(dS)*2.,0.,.999);float lens=asin(rr)/1.5707963;vec2 dir=length(dS)>1e-4?normalize(dS):vec2(0.);vec2 dSl=dir*lens*.5;vec2 dF=q/(2.*hs);vec2 dd=mix(dSl,dF,fl);'
+'float a=16./9.;vec2 zoom=mix(vec2(.8/a,.8),vec2(1.),fl);vec2 uv=.5+dd*zoom+uMouse*.012*(1.-fl);'
+'float rim=pow(1.-N.z,2.4);vec2 off=(length(dd)>1e-4?normalize(dd):vec2(0.))*rim*.014;'
+'vec3 tex=vec3(texture2D(uTex,uv+off).r,texture2D(uTex,uv).g,texture2D(uTex,uv-off).b);'
+'vec3 V=vec3(0.,0.,1.);float ndv=max(dot(N,V),0.);float Fb=pow(1.-ndv,2.4),Fr=pow(1.-ndv,1.),edge=1.-smoothstep(0.,6.*uDpr,abs(d));'
+'float gate=clamp(pow(Fb,1.65)+Fr*1.1+edge*.85,0.,1.)*mix(1.,.35,fl);'
+'vec3 L1=normalize(vec3(.75+uMouse.x*.45,.9+uMouse.y*.45,.55));vec3 H1=normalize(L1+V);float s1=pow(max(dot(N,H1),0.),240.)*gate,soft=pow(max(dot(N,H1),0.),32.)*.18*gate;'
+'vec3 R=reflect(-V,N);vec3 glass=uRim*(Fr*1.2+Fb*.35+edge*.4)+vec3(.12+.3*smoothstep(-.2,.9,R.y))*gate+vec3(s1*1.4+soft);'
+'float al=clamp(max(max(Fb*.9,Fr),edge*.7)*2.5*gate,0.,.95);vec3 inCol=mix(tex,glass,al);'
+'float glow=exp(-max(d,0.)/(R0*.15))*(1.-e1)*(1.-sm(0.,.5,uProg))*.5;vec3 outCol=mix(uBg,uRim,clamp(glow,0.,.75));'
+'vec3 col=mix(outCol,inCol,inside);col+= (hash(gl_FragCoord.xy+uTime)-.5)*.05*inside;gl_FragColor=vec4(col,1.);}';
function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(s));return null;}return s;}
function initGL(){try{gl=glc.getContext('webgl',{antialias:false,alpha:false,powerPreference:'default'});}catch(e){gl=null;}if(!gl)return false;
  var v=sh(gl.VERTEX_SHADER,VS),f=sh(gl.FRAGMENT_SHADER,FS);if(!v||!f)return false;var pr=gl.createProgram();gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);
  var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);var loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  ['uRes','uMouse','uTime','uProg','uHover','uDpr','uDark','uTex','uBg','uRim'].forEach(function(n){uni[n]=gl.getUniformLocation(pr,n);});
  var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.uniform1i(uni.uTex,0);gl.uniform3f(uni.uRim,.651,.816,1.);return true;}
var dpr=1,dark=matchMedia('(prefers-color-scheme: dark)');
function sizeGL(){dpr=Math.min(2,window.devicePixelRatio||1);var w=Math.round(stage.clientWidth*dpr),h=Math.round(stage.clientHeight*dpr);if(glc.width!==w||glc.height!==h){glc.width=w;glc.height=h;}if(gl)gl.viewport(0,0,w,h);
  flat.width=1280;flat.height=720;}
function frame(ts){raf=0;if(!visible||document.hidden)return;var t=ts/1000;
  mouse[0]+=(mouseT[0]-mouse[0])*.08;mouse[1]+=(mouseT[1]-mouse[1])*.08;hover+=(hoverT-hover)*.12;
  if(!reduce&&ts-lastDraw>33){lastDraw=ts;sceneT=t;drawScene(t,false);}
  if(gl){gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sc);
    gl.uniform2f(uni.uRes,glc.width,glc.height);gl.uniform2f(uni.uMouse,mouse[0],mouse[1]);gl.uniform1f(uni.uTime,reduce?0:t);gl.uniform1f(uni.uProg,prog);gl.uniform1f(uni.uHover,hover);gl.uniform1f(uni.uDpr,dpr);gl.uniform1f(uni.uDark,dark.matches?1:0);
    var bg=dark.matches?0:1;gl.uniform3f(uni.uBg,bg,bg,bg);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
  else{var fx=flat.getContext('2d');fx.drawImage(sc,0,0);var W=stage.clientWidth,H=stage.clientHeight,R0=Math.min(H*.16,W*.3),fw=Math.min(W*.8,H*.72*16/9),e=sm(clamp(prog/.75,0,1)),w=(2*R0)+(fw-2*R0)*e,h=(2*R0)+(fw*9/16-2*R0)*e;flat.style.width=w+'px';flat.style.height=h+'px';flat.style.borderRadius=(R0*(1-e)+8*e)+'px';}
  if(!reduce||tween)raf=requestAnimationFrame(frame);}
function kick(){if(!raf)raf=requestAnimationFrame(frame);}
/* open and close: the first quarter of a screen of scroll grows the orb a little, then it opens (0.8 s, power3.out); scrolling back closes it */
function tweenTo(v){var from=prog,t0=performance.now(),dur=reduce?1:800;if(tween)cancelAnimationFrame(tween);var step=function(now){var k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);prog=from+(v-from)*e;if(k<1)tween=requestAnimationFrame(step);else{tween=null;prog=v;}expanded=prog>=.999;if(reduce)kick();update();};tween=requestAnimationFrame(step);}
function introScroll(){var y=scrollY;scrubEnd=.25*innerHeight;if(y<scrubEnd){if(state!==0){state=0;tweenTo(0);}else if(!tween){prog=.22*(y/scrubEnd);expanded=false;if(reduce)kick();}}else{if(state!==1){state=1;tweenTo(1);}}}
function toggle(){if(scrollY>=scrubEnd)return;window.scrollTo({top:scrubEnd+2,behavior:reduce?'auto':'smooth'});}
stage.addEventListener('click',function(){var r=stage.getBoundingClientRect(),W=r.width,H=r.height,R0=Math.min(H*.16,W*.3);var dx=lastX-(r.left+W/2),dy=lastY-(r.top+H/2);if(prog<.3&&Math.hypot(dx,dy)<R0*1.1)toggle();else if(prog>.9&&scrollY<scrubEnd+.5*innerHeight)window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});});
var lastX=0,lastY=0;
stage.addEventListener('pointermove',function(e){var r=stage.getBoundingClientRect(),W=r.width,H=r.height;lastX=e.clientX;lastY=e.clientY;mouseT[0]=((e.clientX-r.left)/W*2-1);mouseT[1]=-((e.clientY-r.top)/H*2-1);var R0=Math.min(H*.16,W*.3),inside=Math.hypot(e.clientX-(r.left+W/2),e.clientY-(r.top+H/2))<R0*1.05&&prog<.3;hoverT=inside&&fine?1:0;stage.setAttribute('data-hover',(inside||prog>.9)&&fine?'on':'off');});
stage.addEventListener('pointerleave',function(){mouseT[0]=mouseT[1]=0;hoverT=0;});
if('IntersectionObserver' in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)kick();},{rootMargin:'100px'}).observe(document.getElementById('intro'));
document.addEventListener('visibilitychange',function(){if(!document.hidden)kick();});
addEventListener('resize',function(){sizeGL();kick();});
/* ---------- go ---------- */
if(!initGL()){stage.classList.add('no-gl');}
sizeGL();if(reduce)stillScene();else{for(var q=0;q<3;q++){drawScene(q*1.3,false);}}
setPhase(0);update();kick();
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){layoutPeople();lw=field.clientWidth;});
})();`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Analytika</title>
<meta name="description" content="Analytika AS: actuaries, pricing specialists, data engineers and consultants in Oslo.">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)"><meta name="color-scheme" content="light dark">
<style>${CSS}</style></head><body>${logoDefs}
<h1 class="site-title" id="title" aria-label="${PHRASES[0]}"><span aria-hidden="true"></span></h1>
<div class="dock" id="dock" data-mode="full"><nav class="dock-links" aria-label="Sections"><a href="#insights">Insights</a><a href="#products">Products</a><a href="#people">People</a><a href="#about">About us</a><a id="up" href="#top" hidden aria-label="Back to the top">↑</a></nav>
<button class="menu-btn" id="mbtn" type="button" popovertarget="menu" aria-expanded="false" aria-controls="menu" aria-label="Menu">${MENU_ICON.replace('class="glyph"', 'class="glyph glyph-m"')}${CLOSE_ICON.replace('class="glyph"', 'class="glyph glyph-x"')}</button></div>
<div class="menu" id="menu" popover="auto" aria-label="Menu"><div class="panel">
<button class="box close" type="button" popovertarget="menu" popovertargetaction="hide"><span>Close</span>${CLOSE_ICON.replace('class="glyph"', 'class="glyph"')}</button>
<a class="box" href="#top"><span class="brand">${LOGO}</span><span class="tag">Consulting. Business development.</span></a>
<div class="nav-grid"><a class="box" href="#insights"><span>Insights</span><span class="thumb">${thumb('insights')}</span></a><a class="box" href="#products"><span>Products</span><span class="thumb">${thumb('products')}</span></a><a class="box" href="#people"><span>People</span><span class="thumb"><svg viewBox="0 0 100 100" aria-hidden="true"><g>${halftone('Atle Melve').replace(/<svg[^>]*>|<\/svg>/g, '')}</g></svg></span></a><a class="box" href="#about"><span>About us</span><span class="thumb">${thumb('about')}</span></a></div>
<a class="box" href="mailto:${MAIL}"><span>${MAIL}</span><span>Parkveien 41B, 0258 Oslo</span></a></div></div>

<main id="top">
<section class="intro" id="intro" aria-label="Analytika"><div class="stage" id="stage" aria-hidden="true"><canvas class="gl"></canvas><canvas class="flat"></canvas></div></section>

<section class="work" id="insights" aria-labelledby="h-work"><h2 class="sr" id="h-work">Insights and products</h2>
<div class="grid" id="grid">${TILES.map((t, i) => `${tile(t, i)}`).join('\n')}</div></section>

<section class="people" id="people" aria-labelledby="h-people"><h2 class="sr" id="h-people">People</h2>
<div class="field" id="field"><ul>${PEOPLE.map(person).join('')}</ul></div></section>

<footer class="footer" id="about"><div class="column"><h2 class="sr">About us</h2>
<div class="statement">${STATEMENTS.map((s) => `<p class="unit">${s}</p>`).join('')}<p class="unit prompt">${PROMPT}</p></div>
<div class="contact unit"><button class="box" id="copy" type="button">${MAIL_ICON}<span id="copy-label" aria-live="polite">${MAIL}</span></button><div class="box">${PIN_ICON}<span>Parkveien 41B,<br>0258 Oslo</span></div></div>
<ul class="roles unit">${ROLES.map((r) => `<li><a href="mailto:${MAIL}?subject=${encodeURIComponent(r)}"><span>${r}</span><span class="arr" aria-hidden="true">↗</span></a></li>`).join('')}</ul>
<p class="fin unit">© Analytika AS</p></div></footer>
</main>
<script>${JS}</script>
</body></html>`;

write('forside-studio.html', html);
