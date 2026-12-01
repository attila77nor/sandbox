/* Round 20: an Analytika version of https://bleibtgleich.dev/ (the portfolio of one designer and developer; Webflow, GSAP 3.15 with MorphSVG/SplitText/ScrollTrigger/Draggable/Inertia,
   Barba page transitions, Lenis smooth scroll, three.js 0.128, one grotesque in a medium weight).
   Read and measured on the reference (1440 x 900, 6713 px long; the HTML, the Webflow stylesheet, the inline scripts and the 98 kB app bundle fetched and read):
   - Swiss and black on white: an 8-column grid of 162 px columns with 16 px gaps and 16 px margins, one grotesque, the display size 90 px with 88% leading and a negative tracking,
     14 px for everything else; one 1 px vertical rule on the right edge of column 3 that runs beside the blocks that sit to its right;
   - the opening: a black rectangle clips in and morphs (MorphSVG) into the black "face" that is the logo; the statements are set in staggered groups, some to the left of the rule
     and some to the right ("Design Digital Products," / "UX/UI & Web-flow dev." with the last word pushed 120 px in); every line comes out of a blur: an SVG filter (blur 50, then an
     alpha matrix 20 / -8) makes the letters condense, line by line;
   - fixed in the bottom corners, 10% black, the two halves of the name ("bleibt" / "gleich"); when you reach the bottom they slide together into one word at full strength;
   - a row of five grey squares with a thin circle each, the tile of the five page colours: click one and the whole page takes that colour with a liquid WebGL wipe from where you
     clicked (a noise-driven reveal), the active circle grows into a thick ring, the choice is kept for the session (and the favicon follows);
   - "Work 24-26": a ring of the 15 cover images on a sphere (three.js, a Fibonacci band, about 360 px across), turning slowly, a drag turns it with inertia, a card you point at turns
     to face you, a click lifts it to the front at 3.2 times the size with an info text, the cards that face away fade to 10%; the heading above it ("Work" / "24-26") is tied to
     the scroll: the two words are pushed apart to the full width and come back, and at the end they give way to an underlined link;
   - "Awards & Recognitions": the same staggered heading, then a hairline table (year, name, body, award) in which every row shows its certificate in a clip-wipe on hover;
   - the end: a four-line sentence with a live clock between its halves, "(14 : 36)", with a picture between the hours and the minutes that changes every five seconds or on a click;
     then the closing half-sentence, three round buttons, the mail address with a letter-by-letter roll on hover, and the two halves of the name now one word at the bottom;
   - a small square at the top left that shows the column grid; a black "Menu" pill at the top right that opens three big cards; a thin custom scroll thumb; a counter preloader.
   What is kept: the grid and the one rule, the display size and its leading, the staggered groups, the blur-to-sharp lines, the two halves of the name that become one, the five colour
   squares and the wipe, the ring of cards with drag, hover and lift, the heading that spreads with the scroll, the hairline table with the wipe preview, the live clock with a picture
   between the numbers, the square that shows the grid, the pill with the three cards and the letter roll.
   What is ours: the contents. The mark morphs from a black rectangle into the triangle and then breaks up into the dots of the Analytika mark; the statements are "Consulting." and
   "Business development." and the sentence "Smart people do their best work when they are trusted."; the five squares are the five areas (Actuary, Pricing, Data platforms, Consulting,
   Business development), each in one of our colours (marine, brand blue, light grey, pink, brown); the ring holds the five areas and the four products of Analytika Ventures as cards
   with their living figures; the table is the open roles (pricing actuary, compliance expert, life insurance actuary, new business lead), the preview of a row is the figure of its
   area; the picture between the hours and the minutes is a halftone portrait of one of the 21 people, black on the page colour; the clock is Oslo time; the closing sentence is
   "If you are good at what you do, we want to hear from you." Nothing is invented: every sentence is from the earlier drafts.
   What is changed on purpose (review): the ring is made of real buttons in CSS 3D, not a texture in WebGL, so every card is focusable, reads its name aloud, keeps its figure alive and
   is sharp at any size (Tab brings a card to the front, Enter lifts it, Escape puts it back); the page colour is an ordinary pressed-state button group (aria-pressed, announced,
   pressing the active one returns to white), the wipe is the View Transitions API with a circle from the click (no WebGL, none when reduced motion is on, none when the API is
   missing), and the choice survives a reload; the scroll is the browser's own (no smooth-scroll library), so find-in-page, keyboard and anchors behave, and the scrollbar is the real
   one, thin and coloured; the blur lines are one CSS filter on text that is real and readable at all times (it is only a state of the first second, and off when reduced motion is on);
   the preloader counter is gone (the opening is the morph of the mark); the grid square has a 24 px hit area; the table is a list of links, so a role is one mailto link; the clock is
   not read out every minute, only its label; the portraits are halftone, so the people never need a photo.
   Built with the Modern Web Guidance guides same-document-transitions (the colour wipe), drag (the ring: pointer capture, a handle that is also a keyboard control, a live region),
   customize-scrollbar-color-and-thickness, popover (the menu), scroll-entry-exit-effects (the lines condensing as they enter, with an observer), motion (reduced motion; nothing animates
   off screen) and browser-ui-theming (color-scheme, theme-color, selection). One file: fonts and logo embedded. */
import { readFileSync } from 'node:fs';
import { write, logoDefs, PEOPLE } from './explore-shared.mjs';

const FONT = (f) => 'data:font/woff2;base64,' + readFileSync(new URL('../assets/vendor/fonts/' + f, import.meta.url)).toString('base64');
const MAIL = 'info@analytika.no';
const ADDRESS = ['Parkveien 41B', '0258 Oslo'];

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
/* the five loops that stand on the cards */
const figActuary = () => { const n = 7, sp = 27, x0 = 69, y0 = 22; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = i + j, acc = i === 1 && j === n - 1; s += `<circle class="${acc ? 'a' : k <= n - 1 ? 'd' : 'o'} dot" cx="${x0 + j * sp}" cy="${y0 + i * sp}" r="${acc ? 4.8 : 3.6}" style="--k:${k}"/>`; } return s + `<path class="l dash" d="M${x0 + 6.5 * sp + 9} ${y0 - 9}L${x0 - 9} ${y0 + 6.5 * sp + 9}"/>`; };
const figPricing = () => { const y = (x) => 172 - 128 * Math.exp(-((x - 150) ** 2) / (2 * 48 * 48)), xs = []; for (let x = 20; x <= 280; x += 4) xs.push(x); return `<path class="band fade" d="M229 172L${xs.filter((x) => x >= 229).map((x) => `${x} ${r1(y(x))}`).join('L')}L280 172Z"/><path class="l ax" d="M20 172H280"/><path class="l dash drop" style="--k:0" d="M71 172V${r1(y(71))}"/><path class="l dash drop" style="--k:1" d="M150 172V${r1(y(150))}"/><path class="l dash drop" style="--k:2" d="M229 172V${r1(y(229))}"/><path class="l draw" pathLength="1" d="M${xs.map((x) => `${x} ${r1(y(x))}`).join('L')}"/><circle class="a pulse" cx="229" cy="${r1(y(229))}" r="5"/>`; };
const figData = () => { let s = ''; [36, 76, 116, 156].forEach((y) => { s += `<path class="l flow" d="M31 ${y}C92 ${y} 100 100 134 100"/><circle class="o" cx="26" cy="${y}" r="5"/>`; }); [50, 100, 150].forEach((y, i) => { s += `<path class="l flow" d="M166 100C212 100 222 ${y} 266 ${y}"/><circle class="d pulse" style="--k:${i}" cx="272" cy="${y}" r="5"/>`; }); return s + `<rect class="l" x="134" y="76" width="32" height="48" rx="2"/><circle class="a pulse" cx="150" cy="100" r="5"/>`; };
const figConsulting = () => { let s = ''; [[28, 120], [64, 168], [100, 216], [136, 254], [172, 276]].forEach(([a, b], i) => { const y = 34 + i * 30; s += `<path class="l draw bar" style="--k:${i}" pathLength="1" d="M${a} ${y}H${b}"/><circle class="o" cx="${a}" cy="${y}" r="4.2"/><circle class="${i === 2 ? 'a' : 'd'} dot" style="--k:${i + 2}" cx="${b}" cy="${y}" r="${i === 2 ? 5 : 4.2}"/>`; }); return s + `<path class="l dash" d="M164 14V176"/>`; };
const KEYFRAMES = [];
const galton = (seq, id) => {
  let s = ''; for (let r = 0; r < 7; r++) for (let k = 0; k < r + 2; k++) s += `<circle class="d peg" cx="${150 + (k - (r + 1) / 2) * 26}" cy="${18 + r * 17}" r="1.9"/>`;
  const heights = [1, 2, 4, 6, 4, 2, 1]; heights.forEach((n, b) => { for (let t = 0; t < n; t++) s += `<circle class="d" cx="${150 + (b - 3) * 26}" cy="${188 - t * 8}" r="3.4"/>`; });
  let g = 0; const pts = [[150, 4]]; for (let r = 0; r < 7; r++) { pts.push([r1(150 + (g - r / 2) * 26), 18 + r * 17]); if (r < 6 && seq[r] === 'R') g++; }
  const bx = 150 + (g - 3) * 26, by = 188 - 8 * heights[g]; pts.push([bx, by]);
  const times = [0, 8, 16, 24, 32, 40, 48, 56, 66];
  KEYFRAMES.push(`@keyframes fall${id}{${pts.map((p, i) => `${times[i]}%{transform:translate(${p[0]}px,${p[1]}px);opacity:${i === 0 ? 0 : 1};animation-timing-function:cubic-bezier(.45,0,.9,.6)}`).join('')}90%{transform:translate(${bx}px,${by}px);opacity:1}100%{transform:translate(${bx}px,${by}px);opacity:0}}`);
  return s + `<path class="l dash" d="M150 4L${pts.slice(1, -1).map((p) => p.join(' ')).join('L')}L${bx} ${by - 8}"/><circle class="a ball" style="animation-name:fall${id}" r="5.2" cx="0" cy="0"/>`;
};
const figSvg = (inner) => `<svg viewBox="0 0 300 200" aria-hidden="true" focusable="false">${inner}</svg>`;

/* ---------- content (from the earlier pages) ---------- */
/* the five areas: each one is also a page colour (the square, the circle, the wipe) */
const AREAS = [
  { id: 'actuary', name: 'Actuary', cap: 'Actuary: reserving, risk and compliance.', page: '#1E3363', ink: '#F4F7FB', blue: '#1B92D0', deep: '#7FB8DD', fig: figActuary(), bg: '#1E3363', fg: '#F8FAFD', acc: '#F2B6C6' },
  { id: 'pricing', name: 'Pricing', cap: 'Pricing: advanced tariffs and pricing models.', page: '#1B92D0', ink: '#000000', blue: '#FFFFFF', deep: '#1E3363', fig: figPricing(), bg: '#EEEEEE', fg: '#0B1428', acc: '#1B92D0' },
  { id: 'data-platforms', name: 'Data platforms', cap: 'Data platforms: warehouses, pipelines and analytics.', page: '#B9C4CF', ink: '#000000', blue: '#1B92D0', deep: '#036194', fig: figData(), bg: '#DCEBF8', fg: '#0B1428', acc: '#036194' },
  { id: 'consulting', name: 'Consulting', cap: 'Consulting: programs, projects and delivery.', page: '#F2B6C6', ink: '#000000', blue: '#1B92D0', deep: '#036194', fig: figConsulting(), bg: '#F5D3DD', fg: '#0B1428', acc: '#1E3363' },
  { id: 'business-development', name: 'Business development', cap: 'Business development: new ideas, funded and built.', page: '#5A3424', ink: '#F6EADD', blue: '#1B92D0', deep: '#F2B6C6', fig: galton('RLRLRL', 'B'), bg: '#E8EEF2', fg: '#0B1428', acc: '#D9547D' },
];
const PRODUCTS = [
  { id: 'indie', name: 'Indie', cap: 'Indie, from Analytika Ventures.', fig: galton('RLRLRL', 'P0'), bg: '#0B1428', fg: '#F8FAFD', acc: '#1B92D0' },
  { id: 'n-models', name: 'N Models', cap: 'N Models, from Analytika Ventures.', fig: galton('RRLLRL', 'P1'), bg: '#5A3424', fg: '#F6EADD', acc: '#F2B6C6' },
  { id: 'triangles', name: 'Triangles', cap: 'Triangles, from Analytika Ventures.', fig: galton('LRLRLR', 'P2'), bg: '#DCEBF8', fg: '#0B1428', acc: '#036194' },
  { id: 'ai', name: 'AI', cap: 'AI, from Analytika Ventures.', fig: galton('LLRRLR', 'P3'), bg: '#F7D6E0', fg: '#0B1428', acc: '#1E3363' },
];
const ROLES = [
  { role: 'Pricing actuary', area: 'Pricing', fig: figPricing(), bg: '#EEEEEE', fg: '#0B1428', acc: '#1B92D0' },
  { role: 'Compliance expert', area: 'Actuary', fig: figActuary(), bg: '#1E3363', fg: '#F8FAFD', acc: '#F2B6C6' },
  { role: 'Life insurance actuary', area: 'Actuary', fig: figActuary(), bg: '#1E3363', fg: '#F8FAFD', acc: '#F2B6C6' },
  { role: 'New business lead', area: 'Business development', fig: galton('RLRLRL', 'R3'), bg: '#E8EEF2', fg: '#0B1428', acc: '#D9547D' },
];

/* a word whose letters roll up and are replaced by a copy from below (on hover and focus) */
const roll = (text) => {
  const letters = [...text].map((c, i) => `<i style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</i>`).join('');
  return `<span class="roll"><span class="t" aria-hidden="true">${letters}</span><span class="t s" aria-hidden="true">${letters}</span><span class="sr">${text}</span></span>`;
};
const ln = (text, i = 0, extra = '') => `<span class="ln${extra ? ' ' + extra : ''}" style="--i:${i}">${text}</span>`;

/* the dots of the mark, inlined so that each dot can come in on its own */
const markInner = logoDefs.match(/<symbol id="lg-mark" viewBox="([^"]+)">([\s\S]*?)<\/symbol>/);
const MARK_VB = markInner[1].split(' ').map(Number);
let dotIndex = 0;
const MARK_DOTS = markInner[2].replace(/<path style="([^"]*)"/g, (m, st) => `<path class="dp" style="--i:${dotIndex++};${st}"`);
const mark = () => {
  const [x0, y0, w, h] = MARK_VB;
  return `<svg class="mark" viewBox="${x0} ${y0} ${w} ${h}" aria-hidden="true" focusable="false"><polygon class="blob" points="${x0},${y0} ${x0 + w},${y0} ${x0 + w},${y0} ${x0},${y0}" data-x0="${x0}" data-y0="${y0}" data-w="${w}" data-h="${h}"/><g class="dots">${MARK_DOTS}</g></svg>`;
};

const card = (a, i, n, kind) => {
  const y = -0.5 + 1.0 * (((i * 4) % n) / (n - 1)), az = (i * 2.399963) % (Math.PI * 2);
  return `<button class="card visual" type="button" data-i="${i}" data-az="${az.toFixed(4)}" data-el="${Math.asin(y).toFixed(4)}" style="--tb:${a.bg};--tf:${a.fg};--ta:${a.acc}" aria-label="${a.cap} Show larger."><span class="nm" aria-hidden="true">${a.name}</span>${figSvg(a.fig)}</button>`;
};
const ALL = [...AREAS, ...PRODUCTS];
const tileCols = [1, 4, 5, 7, 8];

const MENU = [['Home', '#top'], ['Areas', '#areas'], ['Roles', '#roles'], ['Contact', '#contact']];

const THEME_CSS = AREAS.map((a) => `:root[data-theme="${a.id}"]{--bg:${a.page};--ink:${a.ink};--lg-blue:${a.blue};--lg-deep:${a.deep};color-scheme:${a.ink === '#000000' ? 'light' : 'dark'}}`).join('\n');

const CSS = `
@font-face{font-family:"Grid";src:url(${FONT('hanken-grotesk-latin-500-normal.woff2')}) format("woff2");font-weight:500;font-style:normal;font-display:swap}
@font-face{font-family:"Grid";src:url(${FONT('hanken-grotesk-latin-700-normal.woff2')}) format("woff2");font-weight:700;font-style:normal;font-display:swap}
@property --gb{syntax:"<length>";inherits:true;initial-value:0px}
:root{--bg:#fff;--ink:#000;--lg-blue:#1B92D0;--lg-deep:#036194;--ease:cubic-bezier(.77,0,.175,1);--out:cubic-bezier(.16,1,.3,1);
  --sans:"Grid","Hanken Grotesk",Arial,Helvetica,sans-serif;--pad:16px;--gap:16px;color-scheme:light}
@media (prefers-color-scheme:dark){:root:not([data-theme]){--bg:#000;--ink:#fff;color-scheme:dark}}
${THEME_CSS}
*{box-sizing:border-box;margin:0;padding:0}
html{background:var(--bg);-webkit-text-size-adjust:100%;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--ink) 45%,var(--bg)) transparent;scroll-padding-top:24px;transition:background-color .01s}
@supports not (scrollbar-color:auto){html::-webkit-scrollbar{width:8px}html::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--ink) 45%,var(--bg));border-radius:4px}}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
body{background:var(--bg);color:var(--ink);font:500 14px/1.07 var(--sans);letter-spacing:-.002em;-webkit-font-smoothing:antialiased;overflow-x:clip}
a{color:inherit;text-decoration:none}
button{all:unset;box-sizing:border-box;cursor:pointer}
ul,ol{list-style:none}
::selection{background:var(--ink);color:var(--bg)}
:focus-visible{outline:2px solid currentColor;outline-offset:3px;border-radius:3px}
.sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.p1{font:500 14px/1.3 var(--sans);letter-spacing:-.002em}
.muted{opacity:.55}
.big{font:700 90px/.88 var(--sans);letter-spacing:-.0495em;text-wrap:nowrap}
.ln{display:block}
.ln.mb{display:none}
@media (max-width:1439px){.big,.ghost,.digits{font-size:6.25vw}}
@media (max-width:991px){.big{font-size:11.4vw}.ghost{font-size:9.6vw}.digits{font-size:9.5vw}:root{--pad:12px;--gap:12px}.ln.dk{display:none}.ln.mb{display:block}}

/* the grid: 8 columns of 162 px at 1440, 6 on a phone */
.page{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));column-gap:var(--gap);padding-inline:var(--pad)}
.cell{grid-column:var(--c,1/-1)}
.sub{display:grid;grid-template-columns:subgrid;grid-column:1/-1}
@media (max-width:991px){.page{grid-template-columns:repeat(6,minmax(0,1fr))}.cell{grid-column:var(--m,1/-1)}}
.rl{position:relative}
.rule{position:absolute;top:0;bottom:0;right:0;border-right:1px solid var(--ink);pointer-events:none}

/* the lines come out of a blur (an SVG alpha threshold after a CSS blur) */
html.js .rv .ln,html.js .rv.ln{opacity:0}
html.js .rv.in .ln,html.js .rv.in.ln{filter:blur(var(--gb)) url(#goo);animation:condense 1.1s var(--out) both;animation-delay:calc(var(--i,0) * 80ms + var(--d,0ms))}
html.js .rv.done .ln,html.js .rv.done.ln{filter:none;opacity:1;animation:none}
@keyframes condense{from{--gb:26px;opacity:0}18%{opacity:1}to{--gb:0px;opacity:1}}
html.js .rule.rv{clip-path:inset(0 0 100% 0)}
html.js .rule.rv.in{animation:rule 1.1s var(--ease) both;animation-delay:var(--d,0ms)}
html.js .rule.rv.done{clip-path:none;animation:none}
@keyframes rule{to{clip-path:inset(0 0 0 0)}}
html.js .fadein{opacity:0}
html.js .fadein.in{animation:fadein .9s var(--ease) both;animation-delay:var(--d,0ms)}
html.js .fadein.done{opacity:1;animation:none}
@keyframes fadein{to{opacity:1}}
@media (prefers-reduced-motion:reduce){html.js .rv .ln,html.js .rv.ln,html.js .fadein{opacity:1}html.js .rv.in .ln,html.js .rv.in.ln{filter:none;animation:none}html.js .rule.rv{clip-path:none}html.js .rule.rv.in,html.js .fadein.in{animation:none}}

/* letter roll */
.roll{display:inline-block;position:relative;overflow:clip;vertical-align:top;line-height:1.15}
.roll .t{display:block;white-space:pre}
.roll .t.s{position:absolute;left:0;top:0}
.roll i{font-style:normal;display:inline-block;transition:translate .45s var(--ease);transition-delay:calc(var(--i) * 16ms)}
.roll .t.s i{translate:0 110%}
a:hover .roll .t:not(.s) i,a:focus-visible .roll .t:not(.s) i,button:hover .roll .t:not(.s) i,button:focus-visible .roll .t:not(.s) i{translate:0 -110%}
a:hover .roll .t.s i,a:focus-visible .roll .t.s i,button:hover .roll .t.s i,button:focus-visible .roll .t.s i{translate:0 0}
@media (prefers-reduced-motion:reduce){.roll i{transition:none}}

/* fixed: the grid square, the menu pill, the two halves of the name */
.grid-btn{position:fixed;top:4px;left:4px;z-index:30;width:24px;height:24px;display:grid;place-items:center}
.grid-btn::before{content:"";width:16px;height:16px;background:color-mix(in srgb,var(--ink) 9%,var(--bg));transition:background-color .2s}
.grid-btn:hover::before,.grid-btn[aria-pressed=true]::before{background:color-mix(in srgb,var(--ink) 40%,var(--bg))}
.lines{position:fixed;inset:0;z-index:20;pointer-events:none;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));column-gap:var(--gap);padding-inline:var(--pad);visibility:hidden;transition:visibility 0s .9s}
.lines.on{visibility:visible;transition-delay:0s}
.lines i{background:color-mix(in srgb,var(--ink) 8%,transparent);transform:scaleX(0);transform-origin:left;transition:transform .45s var(--ease)}
.lines.on i{transform:scaleX(1)}
@media (max-width:991px){.lines{grid-template-columns:repeat(6,minmax(0,1fr))}.lines i:nth-child(n+7){display:none}}
.pill{position:fixed;top:16px;right:16px;z-index:30;display:flex;align-items:center;height:24px;padding:0 8px;border-radius:12px;background:var(--ink);color:var(--bg);font:700 14px/1 var(--sans)}
.pill .roll{height:16px;line-height:16px}
.pill .ic{display:none}
.menu{position:fixed;inset:48px 16px auto auto;margin:0;width:min(320px,calc(100vw - 32px));border:0;padding:0;background:transparent;color:var(--ink);overflow:visible;display:none}
.menu:popover-open{display:flex;flex-direction:column;gap:4px}
.menu a{display:flex;flex-direction:column;justify-content:space-between;gap:36px;padding:14px 16px 16px;background:color-mix(in srgb,var(--ink) 8%,var(--bg));border:1px solid color-mix(in srgb,var(--ink) 14%,var(--bg));min-height:104px;transition:background-color .25s,color .25s}
.menu a[aria-current=true],.menu a:hover,.menu a:focus-visible{background:var(--ink);color:var(--bg)}
.menu a .n{font:500 14px/1 var(--sans)}
.menu a .w{font:700 40px/1.05 var(--sans);letter-spacing:-.035em}
@media (prefers-reduced-motion:no-preference){.menu:popover-open a{animation:cardin .6s var(--out) both;animation-delay:calc(var(--k) * 60ms)}@keyframes cardin{from{opacity:0;translate:0 -14px;clip-path:inset(0 0 100% 0)}}}
.ghost{position:fixed;left:16px;right:16px;bottom:8px;z-index:25;pointer-events:none;display:flex;justify-content:center;font:700 90px/1 var(--sans);letter-spacing:-.0495em}
.ghost .in{display:flex;justify-content:space-between;width:100%;opacity:.1;transition:width .9s var(--ease),opacity .6s}
.ghost span{display:block;line-height:1.08}
.ghost span::before{content:attr(data-t)}
html.end .ghost .in{width:var(--jw,420px);opacity:1}
.corner{position:fixed;bottom:12px;z-index:26;pointer-events:none;opacity:0;transition:opacity .5s .4s}
.corner.l{left:16px}.corner.r{right:16px}
html.end .corner{opacity:1}
@media (max-width:991px){.corner{display:none}}
/* the width of .in is its own: 100%, then the joined width */

/* hero */
.hero{padding-top:16px}
.hero .a{min-height:max(440px,calc(100svh - 296px));display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;grid-row:1}
.mark{display:block;width:100%;max-width:120px;height:auto;aspect-ratio:${MARK_VB[2]}/${MARK_VB[3]};--lg-ink:var(--ink);overflow:visible}
.blob{fill:var(--ink)}
.dp{transform-box:fill-box;transform-origin:center}
html.js .dp{scale:0}
.mark.go .dp{animation:dotin .7s var(--out) both;animation-delay:calc(var(--i) * 26ms + 150ms)}
@keyframes dotin{from{scale:0}to{scale:1}}
.hero .role{max-width:162px;padding-bottom:2px}
.hero .name{margin-bottom:-2px}
.hero .s1{grid-row:2;margin-top:24px}
.hero .rl2{grid-row:3;margin-top:24px}
.hero .s2cell{grid-row:3;margin-top:24px}
.hero .s2cell .ln.off{padding-left:120px}
.tiles{grid-row:4;margin-top:120px}
.tile{position:relative;aspect-ratio:1;background:#F1F1F1;color:#000;display:flex;align-items:flex-end;justify-content:flex-start;padding:10px 12px;grid-column:var(--tc)}
.tile::before{content:"";position:absolute;left:50%;top:50%;width:32px;height:32px;translate:-50% -50%;border-radius:50%;border:1px solid var(--t);box-sizing:border-box;transition:border-width .45s var(--ease),width .45s var(--ease),height .45s var(--ease)}
.tile:hover::before,.tile:focus-visible::before{border-width:3px}
.tile[aria-pressed=true]::before{width:56px;height:56px;border-width:14px}
.tile .lab{position:relative;font:500 12px/1.1 var(--sans);letter-spacing:0}
.tile:focus-visible{outline-offset:-4px;outline-color:#000}
.tilenote{grid-row:5;margin-top:16px;grid-column:var(--c)}
@media (max-width:991px){.hero .a1{grid-row:1}.tiles{margin-top:72px;row-gap:12px}.tile{grid-column:span 2}.tilenote{grid-column:var(--m)}.hero .s1,.hero .s2cell,.hero .rl2{grid-column:var(--m)}.hero .s2cell .ln.off{padding-left:28px}}
.say{margin-top:200px}
.say .rl{grid-row:1}
.say .w1{grid-row:1}
.say .w2{grid-row:1}
.say .tail{grid-row:2;margin-top:8px}
@media (max-width:991px){.say{margin-top:120px}}

/* the ring */
.ring{height:260svh;margin-top:120px;position:relative}
.stage{position:sticky;top:0;height:100svh;overflow:clip}
.scene{position:absolute;left:0;right:0;top:0;height:64%;perspective:1100px;perspective-origin:50% 50%;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}
.scene.drag{cursor:grabbing}
.spin{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}
.card.visual{position:absolute;left:calc(var(--cw) / -2);top:calc(var(--cw) / -3);width:var(--cw);height:calc(var(--cw) * 2 / 3);border-radius:2px;overflow:visible;isolation:auto;will-change:transform,opacity;cursor:pointer;touch-action:pan-y}
.card .nm,.pinned .nm{position:absolute;left:8%;top:9%;z-index:2;font:700 11px/1 var(--sans);letter-spacing:-.01em}
.card svg,.pinned svg{padding:12% 8% 8%}
.pin{position:absolute;left:0;top:0;z-index:5;pointer-events:none}
.pinned.visual{position:absolute;border-radius:2px;pointer-events:auto;cursor:zoom-out}
.pinned .nm{font-size:16px}
.stage.is-pinned .card{opacity:.12 !important}
.info{position:absolute;left:0;right:0;top:calc(64% - 8px);text-align:center;min-height:16px;opacity:0;transition:opacity .4s;pointer-events:none}
.stage.is-pinned .info{opacity:1}
.head{position:absolute;left:0;right:0;top:67%;pointer-events:none}
.head .pair{grid-column:2/span 6;justify-self:center;display:flex;justify-content:space-between;width:calc(var(--rw,60%) + (100% - var(--rw,60%)) * var(--k,0));opacity:var(--wo,1)}
.head .pair{gap:.3em}
.head .pair .w{display:block}
.head .go{position:absolute;left:0;right:0;top:0;display:flex;justify-content:center;opacity:var(--lo,0);pointer-events:none}
.head .go.on{pointer-events:auto}
.link .ul{position:relative;display:inline-block}
.link .ul::after{content:"";position:absolute;left:0;right:0;bottom:.04em;height:.045em;background:currentColor;transform-origin:left;transition:transform .5s var(--ease)}
.link:hover .ul::after,.link:focus-visible .ul::after{transform:scaleX(0);transform-origin:right}
@media (max-width:991px){.ring{height:220svh;margin-top:80px}.scene{height:56%}.info{top:calc(56% - 4px)}.head{top:62%}.head .pair{grid-column:1/-1}}

/* the figures on the cards and on the rows (they run only on screen) */
.visual{position:relative;background:var(--tb);color:var(--tf);overflow:hidden;isolation:isolate}
.visual svg{position:absolute;inset:0;width:100%;height:100%}
.visual .l{fill:none;stroke:currentColor;stroke-width:1.3;vector-effect:non-scaling-stroke;stroke-linecap:round}
.visual .dash{stroke-dasharray:1.5 5}.visual .ax{opacity:.4}
.visual .d{fill:currentColor}.visual .peg{opacity:.5}
.visual .o{fill:none;stroke:currentColor;stroke-width:1.3;vector-effect:non-scaling-stroke}
.visual .a{fill:var(--ta)}
.visual .band{fill:currentColor;opacity:.14}
.visual circle,.visual .drop,.visual .draw{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:no-preference){
  .visual *{animation-play-state:paused}
  .on .visual *,.visual.on *{animation-play-state:running}
  .visual .dot{animation:dotin2 7s infinite both;animation-delay:calc(var(--k,0) * .22s)}
  .visual .draw{stroke-dasharray:1;animation:draw 7s infinite both;animation-delay:calc(var(--k,0) * .35s)}
  .visual .drop{transform-origin:50% 100%;animation:drop 7s infinite both;animation-delay:calc(1.6s + var(--k,0) * .3s)}
  .visual .fade{animation:fadein2 7s infinite both;animation-delay:2.6s}
  .visual .flow{stroke-dasharray:3 7;animation:flow 1.4s linear infinite}
  .visual .pulse{animation:pulse 2.6s var(--ease) infinite both;animation-delay:calc(var(--k,0) * .4s)}
  .visual .ball{animation-duration:9s;animation-iteration-count:infinite;animation-fill-mode:both;animation-timing-function:linear}
  @keyframes dotin2{0%{opacity:0;scale:.1}9%{opacity:1;scale:1}82%{opacity:1;scale:1}94%{opacity:0;scale:.6}100%{opacity:0;scale:.6}}
  @keyframes draw{0%{stroke-dashoffset:1}38%{stroke-dashoffset:0}88%{stroke-dashoffset:0;opacity:1}98%{stroke-dashoffset:0;opacity:0}100%{stroke-dashoffset:1;opacity:0}}
  @keyframes drop{0%{scale:1 0}12%{scale:1 1}88%{scale:1 1;opacity:1}98%{opacity:0}100%{scale:1 0;opacity:0}}
  @keyframes fadein2{0%{opacity:0}16%{opacity:.14}88%{opacity:.14}98%{opacity:0}100%{opacity:0}}
  @keyframes flow{to{stroke-dashoffset:-20}}
  @keyframes pulse{0%,100%{scale:1}50%{scale:1.5}}
  ${KEYFRAMES.join('\n  ')}
}
@media (prefers-reduced-motion:reduce){.visual .ball{display:none}.visual .draw{stroke-dasharray:none}}

/* the roles */
.roles{margin-top:200px}
.roles .hd{margin-bottom:96px}
.rows{grid-column:2/span 6;margin-bottom:0}
.rows li{position:relative}
.row{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));column-gap:var(--gap);padding:6px 4px;border-bottom:1px solid color-mix(in srgb,var(--ink) 14%,var(--bg));transition:background-color .2s,color .2s}
.row .no{grid-column:1/span 1}.row .rn{grid-column:2/span 2}.row .ar{grid-column:4/span 2}.row .go2{grid-column:6/span 1}
.row:hover,.row:focus-visible{background:var(--ink);color:var(--bg)}
.row .pv{position:absolute;right:calc(100% + 16px);top:50%;width:156px;aspect-ratio:3/2;translate:0 -50%;clip-path:inset(100% 0 0 0);scale:.92;transition:clip-path .55s var(--ease),scale .55s var(--ease);pointer-events:none;z-index:3}
.row:hover .pv,.row:focus-visible .pv{clip-path:inset(0);scale:1}
.row:hover,.row:focus-visible{outline-offset:0;outline:0}
.rows .hdr{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));column-gap:var(--gap);padding:6px 4px;border-bottom:1px solid color-mix(in srgb,var(--ink) 14%,var(--bg));font-size:12px;opacity:.55}
.rows .hdr .no{grid-column:1/span 1}.rows .hdr .rn{grid-column:2/span 2}.rows .hdr .ar{grid-column:4/span 2}
@media (max-width:991px){.rows{grid-column:1/-1}.row,.rows .hdr{grid-template-columns:repeat(6,minmax(0,1fr))}.row .no{grid-column:1/span 1}.row .rn{grid-column:2/span 3}.row .ar{display:none}.row .go2{grid-column:5/span 2;text-align:right}.rows .hdr .ar{display:none}.row .pv{display:none}.rows .hdr .rn{grid-column:2/span 3}}

/* the end: a sentence with the clock inside it */
.end-sec{margin-top:220px;padding-bottom:280px}
.end-sec .g{grid-column:var(--c)}
.end-sec .g1{grid-row:1}.end-sec .g2{grid-row:2;margin-top:8px}
.clockrow{grid-column:1/-1;grid-row:3;margin:64px 0 40px;padding-inline:8.7vw;display:flex;justify-content:space-between;align-items:center}
.end-sec .g3{grid-row:4;text-align:right}.end-sec .g4{grid-row:5;margin-top:8px;text-align:right}
.digits{font:700 90px/1 var(--sans);letter-spacing:-.0495em;font-variant-numeric:tabular-nums;display:block}
.digits .par{font-weight:500;opacity:.8}
.face{position:relative;display:block;width:clamp(120px,13.3vw,192px);aspect-ratio:192/260;background:var(--ink);color:var(--bg);overflow:clip}
.face .pf{position:absolute;inset:0;padding:14% 10%;opacity:0;clip-path:inset(0 0 100% 0);transition:clip-path .6s var(--ease),opacity .01s .6s}
.face .pf.on{opacity:1;clip-path:inset(0);transition:clip-path .6s var(--ease)}
.face .pf svg{width:100%;height:100%;display:block}
.facecap{display:block;margin-top:8px;text-align:center}
.cl-mid{display:flex;flex-direction:column;align-items:center}
.meta2{grid-column:3/span 2;grid-row:4/span 2;align-self:center;display:flex;flex-direction:column;gap:28px}
.meta2 .mail{display:inline-block;margin-left:-2px;padding:2px}
.dots3{grid-column:1/-1;grid-row:6;display:flex;justify-content:center;gap:8px;margin-top:72px}
.dots3 a,.dots3 button{display:grid;place-items:center;width:64px;height:64px;border:1px solid var(--ink);border-radius:50%;transition:background-color .25s,color .25s}
.dots3 a:hover,.dots3 button:hover,.dots3 a:focus-visible,.dots3 button:focus-visible{background:var(--ink);color:var(--bg)}
.dots3 svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.toast{position:fixed;left:50%;bottom:96px;translate:-50% 0;z-index:40;background:var(--ink);color:var(--bg);padding:6px 12px;border-radius:12px;opacity:0;pointer-events:none;transition:opacity .25s}
.toast.on{opacity:1}
@media (max-width:991px){.hero{padding-top:48px}.ghost .in{opacity:0}html.end .ghost .in{opacity:1}.digits{font-size:8.5vw}.clockrow{margin:48px 0 28px;padding-inline:0}.face{width:26vw}.dots3{margin-top:48px}.meta2{grid-column:1/-1;grid-row:6;margin-top:48px}.dots3{grid-row:7}.end-sec .g3,.end-sec .g4{grid-column:var(--m)}}
`;

const JS = `(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var rmq=matchMedia('(prefers-reduced-motion: reduce)'),reduce=function(){return rmq.matches};
var root=document.documentElement;
var clamp=function(v,a,b){return Math.min(b,Math.max(a,v))};

/* ---------- the lines come out of a blur; the rules are drawn; everything else fades in ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var t=e.target._rule||e.target;t.classList.add('in');var lines=t.classList.contains('ln')?[t]:$$('.ln',t);var last=lines[lines.length-1]||t;var done=function(){t.classList.add('done')};
  if(reduce()){done();return;}last.addEventListener('animationend',done,{once:true});t.addEventListener('animationend',function(ev){if(ev.target===t)done()},{once:true});setTimeout(done,2600+lines.length*120);});},{rootMargin:'0px 0px -8% 0px',threshold:.15});
$$('.rv,.fadein').forEach(function(el){if(el.classList.contains('rule')){el.parentElement._rule=el;io.observe(el.parentElement)}else io.observe(el)});

/* ---------- the mark: a rectangle grows, becomes the triangle, then breaks up into the dots ---------- */
(function(){var m=$('.mark');if(!m)return;var poly=$('.blob',m),x0=+poly.dataset.x0,y0=+poly.dataset.y0,w=+poly.dataset.w,h=+poly.dataset.h,x1=x0+w,y1=y0+h,xm=x0+w/2;
  var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
  var pts=function(a,b){return a.map(function(p,i){return [p[0]+(b[i][0]-p[0])*1,p[1]+(b[i][1]-p[1])*1]})};
  var lerp=function(a,b,t){return a+(b-a)*t};
  function set(p){poly.setAttribute('points',p.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' '))}
  if(reduce()){poly.style.display='none';m.classList.add('go');$$('.dp',m).forEach(function(d){d.style.scale='1';d.style.animation='none'});return;}
  var t0=performance.now()+250,D1=700,D2=900,D3=500;
  function frame(now){var t=now-t0;if(t<0){requestAnimationFrame(frame);return;}
    if(t<D1){var k=ease(t/D1);set([[x0,y0],[x1,y0],[x1,lerp(y0,y1,k)],[x0,lerp(y0,y1,k)]]);}
    else if(t<D1+D2){var k2=ease((t-D1)/D2);set([[lerp(x0,xm,k2),y0],[lerp(x1,xm,k2),y0],[x1,y1],[x0,y1]]);}
    else{set([[xm,y0],[xm,y0],[x1,y1],[x0,y1]]);if(!m.classList.contains('go'))m.classList.add('go');var k3=clamp((t-D1-D2)/D3,0,1);poly.style.opacity=String(1-k3);if(k3>=1){poly.style.display='none';return;}}
    requestAnimationFrame(frame);}
  set([[x0,y0],[x1,y0],[x1,y0],[x0,y0]]);requestAnimationFrame(frame);})();

/* ---------- the grid square ---------- */
(function(){var b=$('#gridbtn'),l=$('#lines');b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'Hide the grid':'Show the grid');l.classList.toggle('on',on);$$('i',l).forEach(function(c,i){c.style.transitionDelay=(on?i*40:(7-i)*20)+'ms'});});})();

/* ---------- the menu: which section you are in ---------- */
(function(){var links=$$('#menu a'),secs=['top','areas','roles','contact'].map(function(id){return document.getElementById(id)});
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var i=secs.indexOf(e.target);links.forEach(function(a,j){a.setAttribute('aria-current',j===i?'true':'false')})}})},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(function(s){if(s)so.observe(s)});
  links.forEach(function(a){a.addEventListener('click',function(){var m=$('#menu');if(m.hidePopover)m.hidePopover()})});
  var btn=$('#mbtn'),m=$('#menu');m.addEventListener('toggle',function(e){btn.setAttribute('aria-expanded',String(e.newState==='open'))});})();

/* ---------- the page colour: one square for each area ---------- */
(function(){var tiles=$$('.tile'),meta=$('meta[name=theme-color]'),live=$('#status'),COL={};
  tiles.forEach(function(t){COL[t.dataset.theme]=t.dataset.page});
  function apply(id){if(id)root.setAttribute('data-theme',id);else root.removeAttribute('data-theme');tiles.forEach(function(t){t.setAttribute('aria-pressed',String(t.dataset.theme===id))});
    var bg=getComputedStyle(root).getPropertyValue('--bg').trim();if(meta)meta.setAttribute('content',bg||'#fff');
    try{if(id)sessionStorage.setItem('analytika-theme',id);else sessionStorage.removeItem('analytika-theme')}catch(e){}}
  tiles.forEach(function(t){t.addEventListener('click',function(ev){var id=t.dataset.theme,cur=root.getAttribute('data-theme');if(cur===id)id=null;
    var name=t.dataset.name;if(live)live.textContent=id?('Page colour: '+name+'.'):'Page colour: white.';
    var r=t.getBoundingClientRect(),x=ev.clientX||r.left+r.width/2,y=ev.clientY||r.top+r.height/2;if(!ev.clientX&&!ev.clientY){x=r.left+r.width/2;y=r.top+r.height/2}
    if(!document.startViewTransition||reduce()){apply(id);return;}
    var vt=document.startViewTransition(function(){apply(id)});
    vt.ready.then(function(){var rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));root.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+rad+'px at '+x+'px '+y+'px)']},{duration:850,easing:'cubic-bezier(.77,0,.175,1)',pseudoElement:'::view-transition-new(root)'})}).catch(function(){});});});
  var cur=root.getAttribute('data-theme');tiles.forEach(function(t){t.setAttribute('aria-pressed',String(t.dataset.theme===cur))});if(meta&&cur)meta.setAttribute('content',getComputedStyle(root).getPropertyValue('--bg').trim());})();

/* ---------- the two halves of the name become one word at the bottom ---------- */
(function(){var a=$('.ghost .a'),b=$('.ghost .b'),g=$('.ghost');function size(){root.style.setProperty('--jw',(a.offsetWidth+b.offsetWidth)+'px')}size();addEventListener('resize',size);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size);
  var s=$('#bottom');new IntersectionObserver(function(es){root.classList.toggle('end',es[0].isIntersecting)},{threshold:0}).observe(s);})();

/* ---------- the clock (Oslo) and the portraits between its numbers ---------- */
(function(){var h=$('#hh'),m=$('#mm'),lab=$('#cllab');var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Oslo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function tick(){var p=f.formatToParts(new Date()),hv='',mv='';p.forEach(function(x){if(x.type==='hour')hv=x.value;if(x.type==='minute')mv=x.value});if(h.textContent!==hv){h.textContent=hv}if(m.textContent!==mv){m.textContent=mv;lab.textContent='Time in Oslo: '+hv+':'+mv}}
  tick();setInterval(tick,1000);
  var pf=$$('.face .pf'),cap=$('#facecap'),btn=$('#face'),i=0,timer=null,names=pf.map(function(x){return x.dataset.name});
  function show(n){pf[i].classList.remove('on');i=(n+pf.length)%pf.length;pf[i].classList.add('on');cap.textContent=names[i]+' ('+(i+1)+' of '+pf.length+')'}
  function start(){stop();if(reduce())return;timer=setInterval(function(){show(i+1)},5000)}function stop(){if(timer){clearInterval(timer);timer=null}}
  btn.addEventListener('click',function(){show(i+1);start()});pf[0].classList.add('on');cap.textContent=names[0]+' (1 of '+pf.length+')';
  var vis=new IntersectionObserver(function(es){if(es[0].isIntersecting)start();else stop()},{threshold:.1});vis.observe(btn);document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else start()});})();

/* ---------- copy the address ---------- */
(function(){var b=$('#copy'),t=$('#toast'),tm;b&&b.addEventListener('click',function(){var done=function(msg){t.textContent=msg;t.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('on')},1800)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(b.dataset.mail).then(function(){done('Copied e-mail')},function(){done(b.dataset.mail)});else done(b.dataset.mail);});})();

/* ---------- the ring ---------- */
(function(){var ring=$('#areas'),stage=$('#stage'),scene=$('#scene'),spin=$('#spin'),cards=$$('.card',spin),N=cards.length,info=$('#info'),pinbox=$('#pin');
  var head=$('#head'),pair=$('#pair'),go=$('#go');
  var S=cards.map(function(c,i){return {el:c,az:+c.dataset.az,el_:+c.dataset.el,t:0,tt:0,op:1,phase:Math.sin(+c.dataset.el)*1.5}});
  var R=300,CW=120,ry=0,vel=0,auto=0,AUTO=.0028,idle=0,drag=false,over=false,moved=false,lastX=0,vis=false,raf=0,last=0,time=0,pinned=null,pinEl=null,tween=null;
  function size(){var w=stage.clientWidth,h=stage.clientHeight;var ph=w<700;R=clamp(Math.min(w*(ph?.34:.27),h*.4),110,400);CW=R*(ph?.62:.44);scene.style.setProperty('--cw',CW+'px');
    var sw=scene.clientHeight;pair.style.width='max-content';var rw=pair.offsetWidth;pair.style.width='';head.style.setProperty('--rw',rw+'px');}
  function wrap(a){a=a%(Math.PI*2);if(a>Math.PI)a-=Math.PI*2;if(a<-Math.PI)a+=Math.PI*2;return a}
  function render(){spin.style.transform='rotateY('+ry+'rad)';
    for(var i=0;i<N;i++){var c=S[i],bob=reduce()?0:.05*.5*(Math.sin((time*.1+c.phase)*Math.PI*2)+1),az=c.az,el=c.el_;
      var f=Math.cos(el)*Math.cos(az+ry),target=f>.25?1:f>0?.1+f/.25*.9:.1;c.op+=(target-c.op)*.16;c.el.style.opacity=pinned?'':c.op.toFixed(3);c.el.style.pointerEvents=f>.05?'auto':'none';
      c.t+=(c.tt-c.t)*.12;
      c.el.style.transform='rotateY('+az+'rad) rotateX('+el+'rad) translateZ('+(R*(1+bob)).toFixed(1)+'px) rotateX('+(-el*c.t).toFixed(4)+'rad) rotateY('+(-wrap(az+ry)*c.t).toFixed(4)+'rad)';}}
  function loop(now){raf=0;if(!vis)return;var dt=Math.min((now-last)/1000,.05)||.016;last=now;var n=Math.min(1,dt*60);time+=dt;
    if(!reduce()){if(drag||pinned||tween||over){auto+=(0-auto)*.25*n;idle=0;}else{idle+=dt;if(idle>1)auto+=(AUTO-auto)*.03*n;}
      vel*=Math.pow(drag?.9:.94,n);ry+=(vel+auto)*n;}
    render();raf=requestAnimationFrame(loop);}
  function kick(){if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(loop)}else if(reduce())render()}
  new IntersectionObserver(function(es){vis=es[0].isIntersecting;stage.classList.toggle('on',vis);if(vis)kick()},{rootMargin:'100px'}).observe(stage);
  new ResizeObserver(function(){size();render()}).observe(stage);
  /* drag (pointer capture once it moves), with inertia */
  scene.addEventListener('pointerdown',function(e){if(e.button!==0)return;drag=true;moved=false;lastX=e.clientX;idle=0;vel=0;});
  scene.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-lastX;if(!moved&&Math.abs(dx)<4)return;if(!moved){moved=true;scene.classList.add('drag');try{scene.setPointerCapture(e.pointerId)}catch(x){}if(pinned)unpin();}
    lastX=e.clientX;var d=dx*.0105;ry+=d;vel=clamp(d,-.11,.11);idle=0;if(reduce())render();});
  function end(e){if(!drag)return;drag=false;setTimeout(function(){moved=false},0);scene.classList.remove('drag');idle=0;try{scene.releasePointerCapture(e.pointerId)}catch(x){}}
  scene.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')over=true});scene.addEventListener('pointerleave',function(){over=false});
  scene.addEventListener('pointerup',end);scene.addEventListener('pointercancel',end);scene.addEventListener('lostpointercapture',function(){drag=false;scene.classList.remove('drag')});
  /* hover and focus turn a card to face you */
  S.forEach(function(c,i){var b=c.el;b.addEventListener('pointerenter',function(){if(!drag)c.tt=1;});b.addEventListener('pointerleave',function(){c.tt=0});
    b.addEventListener('focus',function(){c.tt=1;if(b.matches(':focus-visible'))bring(i)});b.addEventListener('blur',function(){c.tt=0});
    b.addEventListener('click',function(e){if(moved){e.preventDefault();return}if(pinned===c)unpin();else pin(c)});});
  /* Tab brings a card to the front */
  function bring(i){var tgt=ry+wrap(-S[i].az-ry);if(reduce()){ry=tgt;render();return}var from=ry,t0=performance.now(),D=700;if(tween)cancelAnimationFrame(tween);var step=function(now){var k=clamp((now-t0)/D,0,1),e=1-Math.pow(1-k,3);ry=from+(tgt-from)*e;if(k<1)tween=requestAnimationFrame(step);else tween=null;};tween=requestAnimationFrame(step)}
  /* lift one card to the front at 3.2 times the size */
  function pin(c){if(pinned)unpin(true);pinned=c;stage.classList.add('is-pinned');var sr=stage.getBoundingClientRect(),r=c.el.getBoundingClientRect(),w=Math.min(stage.clientWidth*.78,CW*3.2),h=w*2/3,cx=scene.clientWidth/2,cy=scene.clientHeight/2;
    pinEl=c.el.cloneNode(true);pinEl.removeAttribute('style');pinEl.removeAttribute('data-i');pinEl.className='pinned visual on';pinEl.setAttribute('aria-label','Close the larger view of '+c.el.getAttribute('aria-label').replace(' Show larger.',''));
    pinEl.style.cssText='left:'+(cx-w/2)+'px;top:'+(cy-h/2)+'px;width:'+w+'px;height:'+h+'px;--tb:'+getComputedStyle(c.el).getPropertyValue('--tb')+';--tf:'+getComputedStyle(c.el).getPropertyValue('--tf')+';--ta:'+getComputedStyle(c.el).getPropertyValue('--ta');
    pinbox.appendChild(pinEl);info.textContent=c.el.getAttribute('aria-label').replace(' Show larger.','');
    if(!reduce()){var sx=r.width/w,dx=(r.left+r.width/2)-(sr.left+cx),dy=(r.top+r.height/2)-(sr.top+cy);pinEl.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+sx+')',opacity:.4},{transform:'none',opacity:1}],{duration:650,easing:'cubic-bezier(.77,0,.175,1)'});}
    pinEl.addEventListener('click',function(){unpin()});pinEl.focus({preventScroll:true});}
  function unpin(quick){if(!pinned)return;var c=pinned,el=pinEl;pinned=null;pinEl=null;stage.classList.remove('is-pinned');info.textContent='';
    if(el){if(quick||reduce()){el.remove();}else{var a=el.animate([{opacity:1},{opacity:0}],{duration:300,easing:'ease-out',fill:'forwards'});a.onfinish=function(){el.remove()};}}
    if(!quick){try{c.el.focus({preventScroll:true})}catch(x){}}}
  addEventListener('keydown',function(e){if(e.key==='Escape'&&pinned)unpin()});
  stage.addEventListener('click',function(e){if(pinned&&!e.target.closest('.pinned')&&!e.target.closest('.card'))unpin()});
  addEventListener('wheel',function(){if(pinned)unpin(true)},{passive:true});addEventListener('touchmove',function(){if(pinned)unpin(true)},{passive:true});
  /* the heading that spreads with the scroll; at the end it gives way to a link */
  var sp=0,pend=false;
  function spread(){pend=false;var r=ring.getBoundingClientRect(),vh=innerHeight,q=clamp((vh-r.top)/(r.height+vh),0,1);
    var x=clamp((q-.2)/.5,0,1),k=x<.5?2*x:2-2*x;k=k*k*(3-2*k);var lp=clamp((q-.6)/.09,0,1);
    head.style.setProperty('--k',k.toFixed(4));head.style.setProperty('--wo',(1-lp).toFixed(3));head.style.setProperty('--lo',lp.toFixed(3));go.classList.toggle('on',lp>.95);go.querySelector('a').tabIndex=lp>.95?0:-1;}
  function onScroll(){if(!pend){pend=true;requestAnimationFrame(spread)}}
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);size();spread();render();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){size();spread()});
})();
})();`;

const FIVE_TILES = AREAS.map((a, i) => `<button class="tile" type="button" aria-pressed="false" data-theme="${a.id}" data-name="${a.name}" data-page="${a.page}" style="--t:${a.page};--tc:${tileCols[i]}"><span class="lab">${a.name}</span><span class="sr">Page colour: ${a.name}</span></button>`).join('');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Analytika</title>
<meta name="description" content="Analytika AS: actuaries, pricing specialists, data engineers and consultants in Oslo.">
<meta name="theme-color" content="#ffffff"><meta name="color-scheme" content="light dark">
<script>document.documentElement.className='js';try{var t=sessionStorage.getItem('analytika-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<style>${CSS}</style></head><body>${logoDefs}
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><filter id="goo" color-interpolation-filters="sRGB" x="-25%" y="-25%" width="150%" height="150%"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"/></filter></defs></svg>
<style>::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}::view-transition-old(root){z-index:1}::view-transition-new(root){z-index:2}@media (prefers-reduced-motion:reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}}</style>

<button class="grid-btn" id="gridbtn" type="button" aria-pressed="false" aria-label="Show the grid"></button>
<div class="lines" id="lines" aria-hidden="true">${'<i></i>'.repeat(8)}</div>
<button class="pill" id="mbtn" type="button" popovertarget="menu" aria-expanded="false" aria-controls="menu">${roll('Menu')}</button>
<div class="menu" id="menu" popover="auto" aria-label="Menu">${MENU.map(([n, h], i) => `<a href="${h}" aria-current="${i === 0 ? 'true' : 'false'}" style="--k:${i}"><span class="n">${i + 1}</span><span class="w">${roll(n)}</span></a>`).join('')}</div>
<div class="ghost" aria-hidden="true"><div class="in"><span class="a" data-t="Analy"></span><span class="b" data-t="tika"></span></div></div>
<p class="corner l p1" aria-hidden="true">© Analytika AS</p><p class="corner r p1" aria-hidden="true">Oslo</p>
<p class="sr" id="status" role="status" aria-live="polite"></p>

<main>
<section class="hero page" id="top" aria-label="Analytika">
  <div class="cell a rl" style="--c:3;--m:1/span 3"><i class="rule rv" style="--d:300ms"></i>${mark()}<p class="p1 role fadein" style="--d:1700ms">Actuaries, pricing specialists, data engineers and consultants.</p></div>
  <div class="cell a" style="--c:4/span 5;--m:4/span 3"><p class="p1 meta rv" style="--d:900ms">${ln('Based in Oslo', 0)}${ln('Working with insurers', 1)}</p><h1 class="big name rv" style="--d:1300ms" aria-label="Analytika">${ln('Analytika', 0)}</h1></div>
  <p class="big cell s1 rv" style="--c:3/span 6;--m:1/-1;--d:0ms">${ln('Consulting.', 0)}</p>
  <div class="cell rl rl2" style="--c:3;--m:1/span 1" aria-hidden="true"><i class="rule rv"></i></div>
  <p class="big cell s2cell rv" style="--c:4/span 5;--m:2/span 5">${ln('Business', 0)}${ln('development.', 1, 'off')}</p>
  <div class="tiles sub" role="group" aria-label="Page colour: one for each area">${FIVE_TILES}</div>
  <p class="p1 tilenote cell rv" style="--c:4/span 3;--m:1/-1">${ln('Five areas, one firm.', 0)}${ln('Pick one; the page takes its colour.', 1)}</p>
</section>

<section class="say page" aria-label="Smart people do their best work when they are trusted.">
  <p class="big cell w1 rv" style="--c:2/span 1;--m:1/span 3">${ln('Smart', 0)}</p>
  <div class="cell rl" style="--c:3;--m:1/span 1;grid-row:1" aria-hidden="true"><i class="rule rv"></i></div>
  <p class="big cell w2 rv" style="--c:4/span 5;--m:4/span 3">${ln('people', 1)}</p>
  <p class="big cell tail rv" style="--c:3/span 6;--m:1/-1">${ln('do their best work', 2, 'dk')}${ln('when they are trusted.', 3, 'dk')}${ln('do their', 2, 'mb')}${ln('best work', 3, 'mb')}${ln('when they', 4, 'mb')}${ln('are trusted.', 5, 'mb')}</p>
</section>

<section class="ring" id="areas" aria-labelledby="h-areas">
  <div class="stage" id="stage">
    <div class="scene" id="scene" role="group" aria-label="The five areas and the four products of Analytika Ventures, as a ring of cards. Drag to turn it, or Tab through the cards."><div class="spin" id="spin">${ALL.map((a, i) => card(a, i, ALL.length)).join('')}</div></div>
    <div class="pin" id="pin"></div><p class="info p1" id="info" aria-live="polite"></p>
    <div class="head page" id="head"><h2 class="big" id="h-areas" style="display:contents"><span class="pair" id="pair"><span class="w">Areas</span><span class="sr"> and </span><span class="w">Products</span></span></h2>
      <div class="go" id="go" style="grid-column:1/-1"><a class="big link" href="#roles" tabindex="-1"><span class="ul">Open roles</span></a></div></div>
  </div>
</section>

<section class="roles page" id="roles" aria-labelledby="h-roles">
  <h2 class="big hd sub rv" id="h-roles" style="--d:0ms"><span class="ln cell" style="--c:3;--m:1/span 5;--i:0;grid-row:1">Open</span><span class="ln cell" style="--c:4/span 4;--m:2/span 5;--i:1;grid-row:2;padding-left:120px">roles</span></h2>
  <div class="rows cell"><div class="hdr p1" aria-hidden="true"><span class="no">No.</span><span class="rn">Role</span><span class="ar">Area</span></div>
  <ol>${ROLES.map((r, i) => `<li><a class="row p1" href="mailto:${MAIL}?subject=${encodeURIComponent(r.role)}"><span class="no">${String(i + 1).padStart(2, '0')}</span><span class="rn">${r.role}</span><span class="ar">${r.area}</span><span class="go2">${roll('Write to us')} ↗</span><span class="pv visual" style="--tb:${r.bg};--tf:${r.fg};--ta:${r.acc}" aria-hidden="true">${figSvg(r.fig)}</span></a></li>`).join('')}</ol></div>
</section>

<section class="end-sec page" id="contact" aria-labelledby="h-end">
  <h2 class="sr" id="h-end">If you are good at what you do, we want to hear from you.</h2>
  <div class="big g g1 rv" style="--c:3/span 3;--m:1/span 6;--d:0ms" aria-hidden="true">${ln('If you are', 0)}${ln('good at', 1)}</div>
  <div class="big g g2 rv" style="--c:4/span 4;--m:2/span 5;--d:200ms" aria-hidden="true">${ln('what you', 0)}${ln('do,', 1)}</div>
  <div class="clockrow">
    <span class="digits fadein" aria-hidden="true"><span class="par">(</span><span id="hh">00</span></span>
    <span class="digits fadein" aria-hidden="true">:</span>
    <div class="cl-mid"><button class="face fadein" id="face" type="button" aria-label="Show the next person">${PEOPLE.map((n) => `<span class="pf" data-name="${n}">${halftone(n)}</span>`).join('')}</button><span class="p1 facecap" id="facecap"></span></div>
    <span class="digits fadein" aria-hidden="true">:</span>
    <span class="digits fadein" aria-hidden="true"><span id="mm">00</span><span class="par">)</span></span>
  </div>
  <p class="sr" id="cllab">Time in Oslo</p>
  <div class="meta2"><p class="p1 fadein">${ADDRESS[0]}<br>${ADDRESS[1]}</p><div><p class="p1 muted fadein">Write directly to:</p><a class="p1 mail" href="mailto:${MAIL}">${roll(MAIL)}</a></div></div>
  <div class="big g g3 rv" style="--c:5/span 4;--m:1/span 6;--d:0ms" aria-hidden="true">${ln('we want', 0)}${ln('to hear', 1)}</div>
  <div class="big g g4 rv" style="--c:5/span 4;--m:1/span 6;--d:200ms" aria-hidden="true">${ln('from you.', 0)}</div>
  <div class="dots3">
    <a href="mailto:${MAIL}" aria-label="Write an e-mail to ${MAIL}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3.5 6.5l8.5 7 8.5-7"/></svg></a>
    <button type="button" id="copy" data-mail="${MAIL}" aria-label="Copy the e-mail address"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/></svg></button>
    <a href="https://www.google.com/maps/search/?api=1&amp;query=Parkveien+41B+0258+Oslo" target="_blank" rel="noopener" aria-label="Open ${ADDRESS[0]}, ${ADDRESS[1]} in a map (new tab)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0113 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg></a>
  </div>
</section>
<div id="bottom" style="height:2px"></div>
</main>
<p class="toast p1" id="toast" role="status" aria-live="polite"></p>
<script>${JS}</script>
</body></html>`;

write('forside-sveitsisk.html', html);
