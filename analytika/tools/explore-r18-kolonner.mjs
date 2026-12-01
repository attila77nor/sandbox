/* Round 18: an Analytika version of https://otonove.studiokhi.com (Oto Nove Fest, an experimental, fictional festival site by Studio Khi; design Cynthia Jego).
   Read and measured on the reference (1440 x 900; HTML, the 15 KB stylesheet and the 340 KB bundle read): the whole site is 17 vertical colour columns, each a tall
   gradient. At the start the columns rise from the bottom at different speeds, then a giant condensed word sits across the lower left and the page's navigation is
   written vertically at the top of five columns (HOME on the left, FRIDAY SATURDAY SUNDAY TICKETS on the right). Choosing a page: a curtain of 17 white columns
   wipes up, the palette changes (five palettes of 17 gradients), the navigation columns that lead up to the page stack to the left, those after it stay to the right,
   and a white panel 12 columns wide holds the page: a giant "date" in the condensed face repeated as an echo that trails as you scroll, the links, the venue lines
   and a paragraph pinned while you scroll and blended with "difference" so they read over the pictures, then the artists' pictures zig-zagging down the page (26 vw
   wide, in the page's colour, each uncovered by ten strips). A cursor label follows the pointer. A sound button turns on a loop whose filter follows the mouse, with a
   spectrum. On a phone: 7 columns and a menu. Every content word is fictional (the site says so itself).
   What is kept: all of that anatomy. What is ours: 17 columns with 6 navigation columns (HOME, People, Insights, Products, About us, Join us) and a panel of 11, six
   palettes from the brand (deep blue to marine on the home page, then pink, cyan-blue, indigo, umber and coral), "ANALYTIKA" as the giant word, the giant "date" being the
   page's word and a number from the content (21 people, 5 areas, 4 products, 5 theses, 4 open roles), and the pictures: there are no photographs of us, so People are 21
   halftone portraits of dots (made from the names), Insights the five figures, Products the four Galton boards, About us the five theses set as type, Join us the four roles.
   Condensed face: Archivo at 62 % width. Text: Hanken Grotesk. The sound is synthesised here (a pad whose low-pass follows the mouse, a note for each column you touch).
   Nothing is invented: the wording is from the earlier pages.
   What is changed on purpose (review): every page has an address (#people ...) so back, forward and links work; all text is real HTML; the navigation columns are links
   with contrast-checked labels (white or ink, whichever reads); names are printed under the pictures, not only in the cursor label; focus moves to the panel; the sound is off
   until you ask and says what it does; reduced motion skips the rise, the curtain, the echo and the strips; the labels are real sizes, not 1.25 vw.
   Built with the Modern Web Guidance guides scrollytelling and scroll-entry-exit-effects (view() timelines inside the panel: the echo of the title, the strips over the
   pictures), motion (reduced motion), accessibility and natural-interactions. One file: fonts and logo embedded. */
import { readFileSync } from 'node:fs';
import { write, logoDefs, LOGO, PEOPLE } from './explore-shared.mjs';

const FONT = (f) => 'data:font/woff2;base64,' + readFileSync(new URL('../assets/vendor/fonts/' + f, import.meta.url)).toString('base64');
const MAIL = 'info@analytika.no';

/* ---------- content (from the earlier pages) ---------- */
const AREAS = [
  { id: 'actuary', n: 'Actuary', one: 'Reserving, risk and compliance.' },
  { id: 'pricing', n: 'Pricing', one: 'Advanced tariffs and pricing models.' },
  { id: 'data-platforms', n: 'Data platforms', one: 'Warehouses, pipelines and analytics.' },
  { id: 'consulting', n: 'Consulting', one: 'Programs, projects and delivery.' },
  { id: 'business-development', n: 'Business development', one: 'New ideas, funded and built.' },
];
const PRODUCTS = [{ n: 'Indie', seq: 'RLRLRL' }, { n: 'N Models', seq: 'RRLLRL' }, { n: 'Triangles', seq: 'LRLRLR' }, { n: 'AI', seq: 'LLRRLR' }];
const THESES = [['Trust', 'Smart people do their best work when they are trusted.'], ['Plain', 'Plain words beat clever ones.'], ['Build', 'We would rather build it than describe it.'], ['Backing', 'A good idea deserves backing, not a meeting.'], ['Fun', 'It is allowed to be fun.']];
const ROLES = ['Pricing actuary', 'Compliance expert', 'Life insurance actuary', 'New business lead'];

/* ---------- the pictures (there are no photographs of us) ---------- */
const r1 = (v) => Math.round(v * 10) / 10;
const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const mulberry = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/* a halftone portrait made of dots, from the name: a head and shoulders as two soft ellipses, the dots grow where the shape is */
function halftone(name) {
  const R = mulberry(hash(name)), cols = 15, rows = 19, sx = 100 / cols, sy = 125 / rows;
  const hx = 40 + R() * 20, hy = 36 + R() * 14, hrx = 17 + R() * 12, hry = 24 + R() * 12, bx = 50 + (R() - 0.5) * 22, by = 114 + R() * 10, brx = 36 + R() * 14, bry = 24 + R() * 10;
  const la = R() * Math.PI * 2, lx = Math.cos(la), ly = Math.sin(la) * 0.7, eye = 0.16 + R() * 0.08;
  let d = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = (c + 0.5) * sx, y = (r + 0.5) * sy;
    const v1 = 1 - Math.hypot((x - hx) / hrx, (y - hy) / hry), v2 = 1 - Math.hypot((x - bx) / brx, (y - by) / bry);
    /* light from one side: the dots on the lit side are smaller, on the far side larger; two eye hollows in the head */
    const lit = 1 - 0.55 * (lx * (x - hx) / hrx + ly * (y - hy) / hry);
    const eyes = [-1, 1].some((e) => Math.hypot((x - (hx + e * hrx * 0.38)) / (hrx * 0.2), (y - (hy - hry * 0.12)) / (hry * 0.1)) < 1) ? 0.55 : 1;
    const v = Math.max(Math.pow(Math.max(v1, 0), 0.55) * lit * eyes, v2 * 0.95) + (R() - 0.5) * 0.14;
    if (v > 0.12) { const rad = Math.min(3.25, 0.45 + v * 2.8); d += `M${r1(x - rad)} ${r1(y)}a${r1(rad)} ${r1(rad)} 0 1 0 ${r1(2 * rad)} 0a${r1(rad)} ${r1(rad)} 0 1 0 ${r1(-2 * rad)} 0z`; }
  }
  return `<svg viewBox="0 0 100 125" aria-hidden="true" focusable="false"><path d="${d}" fill="currentColor"/></svg>`;
}
const figActuary = () => { const n = 7, sp = 27, x0 = 69, y0 = 22; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = i + j, acc = i === 1 && j === n - 1; s += `<circle class="${acc ? 'a' : k <= n - 1 ? 'd' : 'o'}" cx="${x0 + j * sp}" cy="${y0 + i * sp}" r="${acc ? 4.6 : 3.4}"/>`; } return s + `<path class="l dash" d="M${x0 + 6.5 * sp + 9} ${y0 - 9}L${x0 - 9} ${y0 + 6.5 * sp + 9}"/>`; };
const figPricing = () => { const y = (x) => 172 - 128 * Math.exp(-((x - 150) ** 2) / (2 * 48 * 48)), xs = []; for (let x = 20; x <= 280; x += 4) xs.push(x); return `<path class="band" d="M229 172L${xs.filter((x) => x >= 229).map((x) => `${x} ${r1(y(x))}`).join('L')}L280 172Z"/><path class="l" d="M20 172H280"/><path class="l dash" d="M71 172V${r1(y(71))}M150 172V${r1(y(150))}M229 172V${r1(y(229))}"/><path class="l" d="M${xs.map((x) => `${x} ${r1(y(x))}`).join('L')}"/><circle class="a" cx="229" cy="${r1(y(229))}" r="4.6"/>`; };
const figData = () => { let s = ''; [36, 76, 116, 156].forEach((y) => { s += `<path class="l" d="M31 ${y}C92 ${y} 100 100 134 100"/><circle class="o" cx="26" cy="${y}" r="5"/>`; }); [50, 100, 150].forEach((y) => { s += `<path class="l" d="M166 100C212 100 222 ${y} 266 ${y}"/><circle class="d" cx="272" cy="${y}" r="4.8"/>`; }); return s + `<rect class="l" x="134" y="76" width="32" height="48" rx="2"/><circle class="a" cx="150" cy="100" r="4.6"/>`; };
const figConsulting = () => { let s = ''; [[28, 120], [64, 168], [100, 216], [136, 254], [172, 276]].forEach(([a, b], i) => { const y = 34 + i * 30; s += `<path class="l" d="M${a} ${y}H${b}"/><circle class="o" cx="${a}" cy="${y}" r="4"/><circle class="${i === 2 ? 'a' : 'd'}" cx="${b}" cy="${y}" r="${i === 2 ? 4.8 : 4}"/>`; }); return s + `<path class="l dash" d="M164 14V176"/>`; };
const galton = (seq) => {
  let s = ''; for (let r = 0; r < 7; r++) for (let k = 0; k < r + 2; k++) s += `<circle class="d peg" cx="${150 + (k - (r + 1) / 2) * 26}" cy="${18 + r * 17}" r="1.9"/>`;
  const heights = [1, 2, 4, 6, 4, 2, 1]; heights.forEach((n, b) => { for (let t = 0; t < n; t++) s += `<circle class="d" cx="${150 + (b - 3) * 26}" cy="${188 - t * 8}" r="3.4"/>`; });
  let g = 0; const pts = []; for (let r = 0; r < 7; r++) { pts.push(`${r1(150 + (g - r / 2) * 26)} ${18 + r * 17}`); if (r < 6 && seq[r] === 'R') g++; }
  const bx = 150 + (g - 3) * 26, by = 188 - 8 * heights[g]; return s + `<path class="l dash" d="M150 4L${pts.join('L')}L${bx} ${by - 8}"/><circle class="a" cx="${bx}" cy="${by}" r="4.8"/>`;
};
const FIGS = { actuary: figActuary, pricing: figPricing, 'data-platforms': figData, consulting: figConsulting, 'business-development': () => galton('RLRLRL') };
const figSvg = (inner) => `<svg viewBox="0 0 300 200" aria-hidden="true" focusable="false">${inner}</svg>`;

/* ---------- the pages: a word and a number (the "date"), two links, three lines, a paragraph, the pictures ---------- */
const mail = 'mailto:' + MAIL;
const PAGES = [
  { id: 'people', label: 'People', num: '21', links: [['Open roles', '#join'], ['Write to us', mail]], lines: ['Analytika AS', 'Parkveien 41B', '0258 Oslo'],
    text: 'Actuaries, pricing specialists, data engineers and consultants.', t: ['#F2B6C6', '#1E3363'], bw: '23cqw',
    blocks: PEOPLE.map((n) => ({ cap: n, img: halftone(n) })) },
  { id: 'insights', label: 'Insights', num: '05', links: [['Products', '#products'], ['Write to us', mail]], lines: ['Actuary, Pricing', 'Data platforms, Consulting', 'Business development'],
    text: 'Reserving and compliance, tariffs and pricing models, warehouses and pipelines, programs and delivery, and new ideas, funded and built.', t: ['#9AD8F5', '#0B1428'], bw: '34cqw',
    blocks: AREAS.map((a) => ({ cap: a.n, sub: a.one, img: figSvg(FIGS[a.id]()) })) },
  { id: 'products', label: 'Products', num: '04', links: [['Insights', '#insights'], ['Write to us', mail]], lines: ['Analytika Ventures', 'New ideas,', 'funded and built'],
    text: 'Analytika Ventures: new ideas, funded and built.', t: ['#9EA9EA', '#0B1428'], bw: '34cqw',
    blocks: PRODUCTS.map((p) => ({ cap: p.n, sub: 'Analytika Ventures', img: figSvg(galton(p.seq)) })) },
  { id: 'about', label: 'About us', num: '05', links: [['Join us', '#join'], ['Write to us', mail]], lines: ['Analytika AS', 'Oslo', 'Norway, and some abroad'],
    text: 'A firm started so that smart people would have a place to get better at what they love.', t: ['#EDB48E', '#3B2118'], bw: '36cqw',
    blocks: THESES.map(([k, s]) => ({ cap: k, type: s })) },
  { id: 'join', label: 'Join us', num: '04', links: [['Write to us', mail], ['People', '#people']], lines: ['Parkveien 41B', '0258 Oslo', MAIL],
    text: 'If you are good at what you do, we want to hear from you.', t: ['#F8C6B8', '#7A1F2B'], bw: '30cqw',
    blocks: ROLES.map((r) => ({ cap: r, role: `${mail}?subject=${encodeURIComponent(r)}` })) },
];

const ARROW = '<svg viewBox="0 0 35 36" fill="none" aria-hidden="true"><path d="M18.3203 8.15625L28.1641 18L18.3203 27.8438M26.7969 18H6.83594" stroke="currentColor" stroke-width="2.5" stroke-miterlimit="10" stroke-linecap="square"/></svg>';
const strips = '<span class="strips" aria-hidden="true">' + Array.from({ length: 10 }, (_, k) => `<i style="--k:${k}"></i>`).join('') + '</span>';
const block = (b, pg) => {
  let img;
  if (b.img) img = `<div class="img">${b.img}${strips}</div>`;
  else if (b.type) img = `<div class="img type"><p>${b.type}</p>${strips}</div>`;
  else img = `<a class="img role" href="${b.role}"><span>${b.cap}</span>${ARROW}${strips}</a>`;
  const cap = b.role ? '' : `<figcaption><b>${b.cap}</b>${b.sub ? `<span>${b.sub}</span>` : ''}</figcaption>`;
  return `<figure class="blk" data-label="${b.cap}">${img}${cap}</figure>`;
};
const echoRow = (p, cls, hidden) => `<${hidden ? 'div' : 'h2'} class="row ${cls}"${hidden ? ' aria-hidden="true"' : ` aria-label="${p.label}"`}><span>${p.label}</span><span${hidden ? '' : ' aria-hidden="true"'}>${p.num}</span></${hidden ? 'div' : 'h2'}>`;
const page = (p, idx) => `<section class="page" id="pg-${p.id}" data-i="${idx}" hidden style="--t1:${p.t[0]};--t2:${p.t[1]};--bw:${p.bw}">
<div class="echo"><div class="ghost g3" style="--e:3">${echoRow(p, 'r', true)}</div><div class="ghost g2" style="--e:2">${echoRow(p, 'r', true)}</div><div class="ghost g1" style="--e:1">${echoRow(p, 'r', true)}</div>${echoRow(p, 'l0', false)}</div>
<div class="info"><div class="links">${p.links.map(([w, h]) => `<a class="lnk" href="${h}">${ARROW}<span>${w}</span></a>`).join('')}</div><div class="facts"><ul>${p.lines.map((l) => `<li>${l}</li>`).join('')}</ul><p>${p.text}</p></div></div>
<div class="scatter">${p.blocks.map((b) => block(b, p)).join('')}</div>
<div class="down" aria-hidden="true">${ARROW}</div></section>`;

const CSS = `
@font-face{font-family:"Arch";src:url(${FONT('archivo-variable-latin-wdth-normal.woff2')}) format("woff2");font-weight:100 900;font-stretch:62% 125%;font-style:normal;font-display:block}
@font-face{font-family:"Text";src:url(${FONT('hanken-grotesk-latin-400-normal.woff2')}) format("woff2");font-weight:400;font-style:normal;font-display:block}
@font-face{font-family:"Text";src:url(${FONT('hanken-grotesk-latin-500-normal.woff2')}) format("woff2");font-weight:500;font-style:normal;font-display:block}
@property --c1{syntax:"<color>";inherits:false;initial-value:#0A6CA3}
@property --c2{syntax:"<color>";inherits:false;initial-value:#1E3363}
:root{--paper:#F8FAFD;--ink:#0B1428;--ease:cubic-bezier(.2,.8,.2,1);--ease-io:cubic-bezier(.7,0,.2,1);--n:17;--cw:calc(100vw / 17);--k:0;--lab:15px;--sans:"Text","Hanken Grotesk",system-ui,sans-serif;--cond:"Arch","Arial Narrow",sans-serif;--lg-blue:#1B92D0;--lg-deep:#1B92D0;--lg-ink:#fff;--lg-word:#fff}
@media (min-width:1280px){:root{--lab:18px}}
@media (max-width:899px){:root{--n:7;--cw:calc(100vw / 7);--lab:15px}}
*{box-sizing:border-box}
html,body{height:100%;margin:0;overflow:hidden;background:#0F1A33;color:var(--ink);font:400 16px/1.45 var(--sans);-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
h1,h2,p,ul,figure{margin:0;padding:0}
ul{list-style:none}
.sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
::selection{background:var(--ink);color:var(--paper)}
:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
.panel :focus-visible,.mmenu :focus-visible{outline-offset:4px}

/* the 17 columns: each a tall gradient; the navigation is written vertically at the top of six of them */
.cols{position:fixed;inset:0;display:grid;grid-template-columns:repeat(var(--n),1fr);z-index:10}
.col{position:relative;display:block;height:100lvh;overflow:hidden;background:#0F1A33;color:#fff;transform:translateX(var(--dx,0));translate:0 0;transition:transform 1s var(--ease-io),translate var(--rise,1.4s) var(--ease)}
.col-g{position:absolute;left:0;right:0;top:0;height:200lvh;background:linear-gradient(var(--c1),var(--c2),var(--c1));transition:--c1 1.2s,--c2 1.2s,transform 1.4s var(--ease-io)}
.col .lab{position:absolute;top:1.25vw;left:50%;z-index:2;writing-mode:vertical-rl;transform:translateX(-50%) rotate(180deg);font:500 var(--lab)/1 var(--sans);letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;transition:opacity .4s}
@media (max-width:899px){.col .lab{top:16px}}
.col.nav{cursor:pointer}
.col.nav:hover .col-g,.col.nav:focus-visible .col-g{transform:translateY(-8lvh)}
.col.nav[aria-current=page] .lab{text-decoration:underline;text-underline-offset:.3em;text-decoration-thickness:2px}
.intro .col{translate:0 100%}
.intro .home-title{translate:0 110%}
/* the giant word and the line above it */
.home{position:fixed;inset:0;z-index:15;pointer-events:none;color:#fff;transition:translate .9s var(--ease-io),opacity .5s}
.home-title{position:absolute;left:.7vw;bottom:-.04em;font:900 100px/.78 var(--cond);font-stretch:62%;text-transform:uppercase;letter-spacing:-.01em;white-space:nowrap;transition:translate 1.6s var(--ease) .3s}
.home-logo{position:absolute;top:1.25vw;left:50%;translate:-50% 0;display:block}
.home-logo .logo{height:24px;aspect-ratio:5.349;display:block}
.home-sub{position:absolute;left:.9vw;font:500 var(--lab)/1.2 var(--sans);letter-spacing:.04em;text-transform:uppercase;transition:opacity .6s .9s}
.intro .home-sub{opacity:0}
body:not([data-view=home]) .home{opacity:0;translate:0 6%}
@media (max-width:899px){.home-title{left:2vw}.home-sub{left:3vw}}

/* the curtain: white columns that wipe up between pages */
.curtain{position:fixed;inset:0;z-index:60;display:grid;grid-template-columns:repeat(var(--n),1fr);pointer-events:none}
.curtain i{background:var(--paper);translate:0 100%}

/* the cursor label */
.curl{position:fixed;left:0;top:0;z-index:70;pointer-events:none}
.curl span{display:block;transform:scale(0);transform-origin:0 0;padding:2px 10px;border:1px solid var(--ink);border-radius:6px;background:var(--paper);color:var(--ink);font:500 15px/1.4 var(--sans);text-transform:uppercase;white-space:nowrap;transition:transform .3s var(--ease)}
.curl.on span{transform:scale(1)}

/* the sound button, in the last column */
.snd{position:fixed;z-index:80;right:0;bottom:18px;width:var(--cw);display:flex;flex-direction:column;align-items:center;gap:10px;color:#fff;mix-blend-mode:normal}
.snd canvas{width:calc(var(--cw) - 26px);height:44px;display:block}
.snd span{writing-mode:vertical-rl;transform:rotate(180deg);padding:14px 8px;border:1px solid rgba(255,255,255,.4);border-radius:999px;background:var(--ink);color:#fff;font:500 14px/1 var(--sans);letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;transition:background-color .2s,color .2s}
.snd:hover span,.snd:focus-visible span{background:#fff;color:var(--ink)}
@media (max-width:899px){.snd{width:calc(100vw / 7);bottom:12px}}

/* the panel: white, 11 columns wide on a desktop, scrolls inside */
.panel{position:fixed;top:0;bottom:0;left:calc((var(--k) + 2) * var(--cw));width:calc(11 * var(--cw));z-index:20;background:var(--paper);color:var(--ink);overflow-y:auto;overflow-x:hidden;container-type:inline-size;padding:20px;scrollbar-width:none;overscroll-behavior:contain;translate:110vw 0;transition:translate 1s var(--ease-io),left 1s var(--ease-io);outline:0}
.panel::-webkit-scrollbar{display:none}
.panel.open{translate:0 0}
@media (max-width:899px){.panel{left:var(--cw);width:calc(5 * var(--cw));padding:16px 12px}}
.page[hidden]{display:none}
.echo{position:relative;font-size:200px;line-height:.72}
.echo .row{display:flex;justify-content:space-between;align-items:flex-start;font:900 1em/.72 var(--cond);font-stretch:62%;text-transform:uppercase;letter-spacing:-.005em;white-space:nowrap;clip-path:inset(0 0 12% 0);background:var(--paper);padding-top:.04em}
.echo .row.l0{position:relative;z-index:30}
.echo .ghost{position:absolute;left:0;right:0;top:0;z-index:calc(25 - var(--e) * 5)}
.info{position:sticky;top:0;z-index:50;display:flex;gap:5vw;align-items:flex-start;height:80lvh;padding-top:3vh;color:#000;mix-blend-mode:difference;filter:invert(1);pointer-events:none}
.info a,.info .lnk{pointer-events:auto}
.links{display:flex;flex-direction:column;flex:none}
.lnk{display:flex;align-items:center;gap:10px;padding:2px 0;font:500 clamp(16px,2cqw,24px)/1.2 var(--sans);text-transform:uppercase;white-space:nowrap}
.lnk svg{width:18px;height:18px;transition:translate .25s var(--ease)}
.lnk:hover svg,.lnk:focus-visible svg{translate:5px 0}
.facts{flex:1;min-width:0;font:500 clamp(15px,2.4cqw,28px)/1.1 var(--sans);text-transform:uppercase}
.facts li{padding-bottom:8px;margin-bottom:8px;border-bottom:1px solid #000}
.facts p{padding:12px 0;font:400 clamp(14px,2cqw,24px)/1.3 var(--sans);text-transform:none;max-width:48ch}
@media (max-width:899px){.info{position:static;height:auto;flex-direction:column;gap:20px;padding:24px 0;mix-blend-mode:normal;filter:none;pointer-events:auto}.facts{font-size:15px}.facts p{font-size:15px}}
/* the pictures, zig-zag; each in the page's colour, uncovered by ten strips */
.scatter{position:relative;z-index:10;display:grid;grid-template-columns:1fr 1fr;column-gap:4cqw;padding:4vh 2cqw 14vh}
.blk{width:var(--bw);margin:0 0 10vh}
.blk:nth-child(odd){justify-self:start}
.blk:nth-child(even){justify-self:end;margin-top:14vh}
.img{position:relative;display:block;aspect-ratio:4/5;overflow:hidden;background:var(--t1);color:var(--t2)}
.img>svg{position:absolute;inset:0;width:100%;height:100%;padding:6%}
.img .l{fill:none;stroke:var(--t2);stroke-width:1.4;vector-effect:non-scaling-stroke;stroke-linecap:round}
.img .dash{stroke-dasharray:1.5 5}
.img .d{fill:var(--t2)}.img .peg{opacity:.5}
.img .o{fill:none;stroke:var(--t2);stroke-width:1.4;vector-effect:non-scaling-stroke}
.img .a{fill:var(--paper)}
.img .band{fill:var(--t2);opacity:.16}
.img.type{display:grid;place-items:center;padding:32px}
.img.type p{font:800 3.4cqw/.98 var(--cond);font-stretch:62%;text-transform:uppercase;letter-spacing:-.005em;text-wrap:balance}
.img.role{display:flex;flex-direction:column;justify-content:space-between;padding:28px;border:2px dashed var(--t2);transition:background-color .2s,color .2s}
.img.role span{font:800 3.6cqw/.98 var(--cond);font-stretch:62%;text-transform:uppercase}
.img.role svg{position:static;width:3cqw;min-width:22px;align-self:flex-end;padding:0}
.img.role:hover{background:var(--t2);color:var(--t1)}
.blk figcaption{display:flex;flex-direction:column;padding-top:8px;font:400 14px/1.35 var(--sans)}
.blk figcaption b{font:500 14px/1.35 var(--sans);text-transform:uppercase;letter-spacing:.03em}
.strips{position:absolute;inset:0;display:grid;grid-template-columns:repeat(10,1fr);pointer-events:none}
.strips i{background:var(--paper);transform:scaleY(0);transform-origin:top}
.strips i:nth-child(even){transform-origin:bottom}
.down{position:sticky;bottom:0;z-index:30;display:flex;justify-content:flex-end;pointer-events:none;padding:0 0 4px}
.down svg{width:30px;height:30px;rotate:90deg}
@media (max-width:899px){.scatter{grid-template-columns:1fr;padding:2vh 0 14vh}.blk{width:100%!important;margin:0 0 8vh!important;justify-self:stretch!important}.img.type p{font-size:7cqw}.img.role span{font-size:7cqw}.img.role svg{width:7cqw}.down{display:none}}
@media (prefers-reduced-motion:no-preference){
  @supports ((animation-timeline:view()) and (animation-range:exit)){
    @keyframes echo{to{translate:0 calc(var(--e) * 3.4cqw)}}
    @keyframes strip{from{transform:scaleY(1)}to{transform:scaleY(0)}}
    @media (min-width:900px){.echo .ghost{animation:echo linear both;animation-timeline:view();animation-range:exit 0% exit 100%}}
    .strips i{transform:scaleY(1);animation:strip cubic-bezier(.5,0,.2,1) both;animation-timeline:view();animation-range:entry calc(var(--k) * 3.5%) entry calc(46% + var(--k) * 3.5%)}
  }
}

/* the menu of a phone */
.mmenu{position:fixed;inset:0;z-index:40;background:var(--paper);padding:18px 18px 24px 18px;display:none;flex-direction:column;gap:14px;translate:calc(100% + var(--cw)) 0;transition:translate .8s var(--ease-io)}
.mmenu.open{translate:0 0}
.mmenu .lnk{font-size:22px;gap:12px}
.mmenu .lnk svg{width:22px;height:22px}
.mmenu .chips{margin-top:auto;display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.mmenu .chips span{padding:6px 10px;border:1px solid var(--ink);border-radius:6px;font:500 15px/1.2 var(--sans);text-transform:uppercase;background:var(--paper)}
@media (max-width:899px){.mmenu{display:flex;right:var(--cw)}}
@media (forced-colors:active){.strips i{display:none}}
`;

const JS = `(function(){
var PAGES=['people','insights','products','about','join'],NAMES={home:'Home',people:'People',insights:'Insights',products:'Products',about:'About us',join:'Join us'};
var root=document.documentElement,body=document.body,cols=document.getElementById('cols'),panel=document.getElementById('panel'),curtain=document.getElementById('curtain'),home=document.getElementById('home'),homeTitle=document.getElementById('home-title'),homeSub=document.getElementById('home-sub'),curl=document.getElementById('curl'),mmenu=document.getElementById('mmenu'),snd=document.getElementById('snd');
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,mq=matchMedia('(max-width: 899px)');
var view='home',target='home',busy=false,mobile=mq.matches,N=mobile?7:17,navCols=[],allCols=[];
/* ---------- colour: six palettes of gradients, one pair of colours per column ---------- */
var PAL={home:{a:[204,88,30],b:[224,58,26],jh:14,jl:6},people:{a:[346,82,80],b:[340,66,58],jh:10,jl:6},insights:{a:[194,85,74],b:[206,78,46],jh:10,jl:7},products:{a:[236,60,74],b:[228,52,36],jh:10,jl:6},about:{a:[26,70,72],b:[18,56,30],jh:9,jl:6},join:{a:[6,84,78],b:[350,60,48],jh:10,jl:6}};
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hsl(h,s,l){s/=100;l/=100;var a=s*Math.min(l,1-l),f=function(n){var k=(n+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,Math.min(9-k,1)));};return [Math.round(f(0)*255),Math.round(f(8)*255),Math.round(f(4)*255)];}
function lum(c){var f=c.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);});return .2126*f[0]+.7152*f[1]+.0722*f[2];}
function cr(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
function css(c){return 'rgb('+c.join(',')+')';}
function palette(name,seedOff){var P=PAL[name],R=rng(name.length*977+seedOff),out=[];
  for(var i=0;i<17;i++){var r1=R(),r2=R(),r3=R(),h1=P.a[0]+(r1-.5)*P.jh,l1=P.a[2]+(r2-.5)*P.jl*2+(i%4===1?P.jl:0),h2=P.b[0]+(r3-.5)*P.jh,l2=P.b[2]+(R()-.5)*P.jl*2;out.push([[h1,P.a[1],l1],[h2,P.b[1],l2]]);}
  return out;}
/* the navigation labels are white or ink, whichever reads on the top of the column; the column is nudged until one of them reaches 4.5:1 */
function labelFor(c1){var best=null,l=c1[2];for(var i=0;i<30;i++){var rgb=hsl(c1[0],c1[1],l),w=cr(rgb,[255,255,255]),k=cr(rgb,[11,20,40]);if(w>=4.5)return {c:'#fff',l:l};if(k>=4.5)return {c:'#0B1428',l:l};l+=(l<55?-2:2);}return {c:'#fff',l:Math.max(10,c1[2]-30)};}
function applyPal(name){var pal=palette(name,mobile?5:0);
  allCols.forEach(function(col,i){var p=pal[Math.floor(i*17/N)],g=col.querySelector('.col-g'),c1=p[0].slice(),c2=p[1];
    if(col.classList.contains('nav')){var L=labelFor(c1);c1[2]=L.l;col.style.color=L.c;}else{col.style.color='#fff';}
    g.style.setProperty('--c1',css(hsl(c1[0],c1[1],c1[2])));g.style.setProperty('--c2',css(hsl(c2[0],c2[1],c2[2])));
    var R=rng(i*31+name.length);g.style.transform='translateY(-'+Math.round(R()*70)+'lvh)';});
  var homeNav=allCols[0];home.style.color=homeNav?'#fff':'#fff';}
/* ---------- build the columns ---------- */
function build(){cols.innerHTML='';curtain.innerHTML='';allCols=[];navCols=[];N=mobile?7:17;root.style.setProperty('--n',N);
  for(var i=0;i<N;i++){var el,j=-2,label='';
    if(i===0){el=document.createElement('a');el.href='#home';label='Home';j=-1;}
    else if(!mobile&&i>=12){j=i-12;el=document.createElement('a');el.href='#'+PAGES[j];label=NAMES[PAGES[j]];}
    else if(mobile&&i===6){el=document.createElement('button');el.type='button';label='Menu';j=99;el.setAttribute('aria-controls','mmenu');el.setAttribute('aria-expanded','false');}
    else{el=document.createElement('div');el.setAttribute('aria-hidden','true');}
    el.className='col'+(j!==-2?' nav':'');var g=document.createElement('i');g.className='col-g';el.appendChild(g);
    if(j!==-2){var s=document.createElement('span');s.className='lab';s.textContent=label;el.appendChild(s);el.dataset.j=j;el.dataset.label=label;navCols.push(el);}
    el.style.setProperty('--rise',(1.1+Math.random()*1.1).toFixed(2)+'s');cols.appendChild(el);allCols.push(el);
    var c=document.createElement('i');curtain.appendChild(c);}
  navCols.forEach(function(c){if(c.dataset.j==='99')c.addEventListener('click',toggleMenu);});
}
function layout(){var k=PAGES.indexOf(view);root.style.setProperty('--k',Math.max(k,0));body.setAttribute('data-view',view);
  navCols.forEach(function(c){var j=+c.dataset.j,move=!mobile&&j>=0&&k>=0&&j<=k;c.style.setProperty('--dx',move?'calc(var(--cw) * -11)':'0px');
    if(j===99)return;var cur=(j===-1&&view==='home')||(j>=0&&PAGES[j]===view);if(cur)c.setAttribute('aria-current','page');else c.removeAttribute('aria-current');});
  panel.classList.toggle('open',view!=='home');panel.toggleAttribute('inert',view==='home');home.toggleAttribute('inert',view!=='home');
  [].forEach.call(panel.querySelectorAll('.page'),function(p){p.hidden=(p.id!=='pg-'+view);});
  panel.scrollTop=0;document.title=(view==='home'?'Analytika':NAMES[view]+' – Analytika');
  fit();}
/* ---------- fit the giant words ---------- */
function fit(){
  if(homeTitle){homeTitle.style.fontSize='100px';var w=homeTitle.getBoundingClientRect().width||1,W=innerWidth*(mobile?.82:.74);homeTitle.style.fontSize=Math.min(W/w*100,innerHeight*.5)+'px';homeSub.style.bottom=(homeTitle.getBoundingClientRect().height+innerWidth*.012)+'px';}
  var pg=panel.querySelector('.page:not([hidden])');if(!pg)return;var e=pg.querySelector('.echo'),row=e.querySelector('.l0'),W2=e.clientWidth;if(!W2)return;
  e.style.fontSize='100px';var a=row.children[0].getBoundingClientRect().width,b=row.children[1].getBoundingClientRect().width;e.style.fontSize=Math.min(W2*100/(a+b+14),W2*.5)+'px';
}
/* ---------- going to a page: the curtain wipes up, the page changes underneath, the curtain leaves ---------- */
function wipe(inwards){var cs=[].slice.call(curtain.children),done=[];cs.forEach(function(c,i){var d=(inwards?i:cs.length-1-i)*26+Math.random()*60;
  done.push(c.animate(inwards?[{translate:'0 100%'},{translate:'0 0'}]:[{translate:'0 0'},{translate:'0 -100%'}],{duration:560,delay:d,easing:'cubic-bezier(.7,0,.2,1)',fill:'both'}).finished);});return Promise.all(done);}
function go(v,instant){target=v;if(busy||v===view)return;if(reduce||instant){view=v;applyPal(v);layout();focusPanel();return;}
  busy=true;if(mmenu.classList.contains('open'))toggleMenu(true);
  wipe(true).then(function(){view=v;applyPal(v);layout();return wipe(false);}).then(function(){busy=false;curtain.querySelectorAll('i').forEach(function(c){c.getAnimations().forEach(function(a){a.cancel();});});focusPanel();if(target!==view)go(target);});}
function focusPanel(){if(view!=='home'){var h=panel.querySelector('.page:not([hidden]) h2');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}}}
function fromHash(){var h=location.hash.replace('#','');return (h==='home'||PAGES.indexOf(h)>-1)?h:'home';}
addEventListener('hashchange',function(){go(fromHash());});
addEventListener('keydown',function(e){if(e.key==='Escape'&&view!=='home'&&!mmenu.classList.contains('open')){location.hash='#home';}});
/* ---------- the phone's menu ---------- */
function toggleMenu(close){var open=close===true?false:!mmenu.classList.contains('open');mmenu.classList.toggle('open',open);mmenu.toggleAttribute('inert',!open);navCols.forEach(function(c){if(c.dataset.j==='99'){c.setAttribute('aria-expanded',open?'true':'false');c.querySelector('.lab').textContent=open?'Close':'Menu';}});}
[].forEach.call(mmenu.querySelectorAll('a'),function(a){a.addEventListener('click',function(){toggleMenu(true);});});
/* ---------- the cursor label ---------- */
if(matchMedia('(pointer: fine)').matches&&!reduce){
  document.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('[data-label]');if(t&&!(t.classList.contains('col')&&t.getAttribute('aria-current')==='page')){curl.firstChild.textContent=t.dataset.label;curl.classList.add('on');}else curl.classList.remove('on');});
  document.addEventListener('pointermove',function(e){curl.style.transform='translate('+(e.clientX+16)+'px,'+(e.clientY+16)+'px)';});
  document.addEventListener('pointerleave',function(){curl.classList.remove('on');});
}
/* ---------- sound: a pad whose low-pass follows the mouse, a note for each column you touch; off until you ask ---------- */
var ac=null,master,flt,an,soundOn=false,vizRaf=0,cv=snd.querySelector('canvas'),cx=cv.getContext('2d'),bins;
var PENTA=[220,261.63,293.66,329.63,392];
function initAudio(){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0;flt=ac.createBiquadFilter();flt.type='lowpass';flt.frequency.value=500;flt.Q.value=1.4;an=ac.createAnalyser();an.fftSize=64;bins=new Uint8Array(an.frequencyBinCount);
  [[110,'sine',.5],[164.81,'sine',.4],[220.5,'triangle',.22],[277.4,'sine',.16],[329.9,'triangle',.1]].forEach(function(o,i){var os=ac.createOscillator(),g=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain();os.type=o[1];os.frequency.value=o[0];g.gain.value=o[2]*.3;lf.frequency.value=.05+i*.03;lg.gain.value=o[2]*.12;lf.connect(lg);lg.connect(g.gain);os.connect(g);g.connect(flt);os.start();lf.start();});
  flt.connect(master);master.connect(an);an.connect(ac.destination);
  addEventListener('pointermove',function(e){if(ac)flt.frequency.setTargetAtTime(200+e.clientX/innerWidth*2400,ac.currentTime,.12);});}
function blip(i){if(!soundOn||!ac)return;var f=PENTA[i%5]*(1+Math.floor(i/5)%3),os=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;os.type='sine';os.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.08,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.5);os.connect(g);g.connect(ac.destination);os.start(t);os.stop(t+.55);}
function whoosh(){if(!soundOn||!ac)return;var t=ac.currentTime,len=ac.sampleRate*.7,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;f.type='bandpass';f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(2600,t+.6);f.Q.value=.8;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.1,t+.2);g.gain.exponentialRampToValueAtTime(.0001,t+.7);s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t);}
function viz(){var w=cv.width,h=cv.height;cx.clearRect(0,0,w,h);cx.fillStyle=getComputedStyle(snd).color;
  var n=12,bw=w/n;if(soundOn&&an)an.getByteFrequencyData(bins);for(var i=0;i<n;i++){var v=soundOn&&an?bins[i]/255:0,bh=Math.max(2,v*h);cx.fillRect(i*bw+1,h-bh,bw-3,bh);}
  if(soundOn&&!reduce)vizRaf=requestAnimationFrame(viz);}
function sizeViz(){var r=window.devicePixelRatio||1,b=cv.getBoundingClientRect();cv.width=Math.max(10,Math.round(b.width*r));cv.height=Math.max(10,Math.round(b.height*r));viz();}
snd.addEventListener('click',function(){if(!ac)initAudio();ac.resume();soundOn=!soundOn;master.gain.setTargetAtTime(soundOn?.5:0,ac.currentTime,.4);snd.querySelector('span').textContent=soundOn?'Pause sound':'Play sound';cancelAnimationFrame(vizRaf);viz();});
document.addEventListener('pointerover',function(e){var c=e.target.closest&&e.target.closest('.col.nav');if(c)blip(allCols.indexOf(c));});
cols.addEventListener('click',function(){whoosh();});
/* ---------- start: the columns rise, then the word ---------- */
function start(){applyPal('home');layout();sizeViz();
  if(reduce){body.classList.remove('intro');go(fromHash(),true);return;}
  requestAnimationFrame(function(){requestAnimationFrame(function(){body.classList.remove('intro');setTimeout(function(){var v=fromHash();if(v!=='home')go(v,true);},2300);});});}
build();
mq.addEventListener('change',function(){mobile=mq.matches;var v=view;build();applyPal(v);layout();sizeViz();});
addEventListener('resize',function(){fit();sizeViz();});
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start);
})();`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Analytika</title>
<meta name="description" content="Analytika AS: actuaries, pricing specialists, data engineers and consultants in Oslo.">
<meta name="theme-color" content="#0A6CA3">
<style>${CSS}</style></head><body class="intro" data-view="home">${logoDefs}
<div class="curl" id="curl" aria-hidden="true"><span></span></div>
<div class="curtain" id="curtain" aria-hidden="true"></div>
<nav class="cols" id="cols" aria-label="Pages"></nav>
<div class="home" id="home"><span class="home-logo">${LOGO}</span><p class="home-sub" id="home-sub">Consulting. Business development.</p><h1 class="home-title" id="home-title">Analytika</h1></div>
<main class="panel" id="panel" tabindex="-1" aria-label="Page">
${PAGES.map(page).join('\n')}
</main>
<button class="snd" id="snd" type="button"><canvas aria-hidden="true"></canvas><span>Play sound</span></button>
<div class="mmenu" id="mmenu" aria-label="Menu" inert><a class="lnk" href="#people">${ARROW}<span>People</span></a><a class="lnk" href="#insights">${ARROW}<span>Insights</span></a><a class="lnk" href="#products">${ARROW}<span>Products</span></a><a class="lnk" href="#about">${ARROW}<span>About us</span></a><a class="lnk" href="#join">${ARROW}<span>Join us</span></a><div class="chips"><span>Consulting</span><span>Business development</span><span>Oslo</span></div></div>
<script>${JS}</script>
</body></html>`;

write('forside-kolonner.html', html);
