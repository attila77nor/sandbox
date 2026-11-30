/* Round 16: the complete landing page of the "Trekanten" direction (concepts/explore/trekant.html).
   What is kept from the sketch: the Galton lattice as the firm (six rows of the triangle hold 21 dots, one per person; the seventh row holds the open places), and the
   ball that falls through it once at the start and lands on an open place.
   What is removed (Atle): the explanation "Each dot is one of us, in the order we arrived. The open circles are places not yet taken", and every claim about the order.
   What is new, and the point of the page: the ball does not stop. It is the one dot that falls on, down an axis through the whole page as you scroll, and lands in each
   section: People, Insights, Products, About us, and in the end in the big open place of Join us, where it fills the circle. The page is one Galton board seen from the side.
   The path is drawn behind it as it goes (a thin line, the ball's own track), and every node it has reached stays filled; scroll back and it rises again.
   Layout, on purpose unlike the Oslo-lys page: a centred axis on a desktop screen (a left rail on a phone), content on both sides of it, each section its own composition:
   the names stagger left and right of the axis like pegs (21 names, then the open roles as dashed chips), the five areas alternate sides with a figure each, the four
   products are set as big words that the ball ricochets between, the five theses sit opposite the short texts, and Join us is a big open ring.
   Colour (Atle found Oslo-lys a bit monochrome): four grounds from the brand and the earlier rounds, one per mood: paper with marine ink (hero, People, About us), marine
   (Insights), deep blue (Products), the dusty pink of the forge page (Join us, where the open place is). The ball takes the colour that reads on each ground.
   Type: Hanken Grotesk for everything big and small, Space Mono for the tiny labels (not the serif of the Oslo-lys page).
   How the ball moves: a station for each node, a scroll position for each station, and a piecewise ease between them (script, because the path depends on the measured
   layout; CSS scroll-driven animations cannot express measured waypoints). The track is sampled from the same function, so the line and the ball cannot disagree.
   Built with the Modern Web Guidance guides scrollytelling and scroll-entry-exit-effects (view() timelines for the reveals and the drawing of the figures, reduced-motion
   guard, observer fallback), navbar (one nav tree, a popover menu when the row does not fit, aria-current), scrollspy, state-aware-sticky-headers (scroll-state(stuck: top)
   with a sentinel where it is missing), browser-ui-theming (themed ::selection, accent-color, color-scheme per ground) and motion. One file: fonts and logo embedded. */
import { readFileSync } from 'node:fs';
import { write, logoDefs, LOGO, PEOPLE } from './explore-shared.mjs';

const FONT = (f) => 'data:font/woff2;base64,' + readFileSync(new URL('../assets/vendor/fonts/' + f, import.meta.url)).toString('base64');

/* ---------- content (all of it from the earlier pages) ---------- */
const AREAS = [
  { id: 'actuary', n: 'Actuary', one: 'Reserving, risk and compliance.', lines: ['Capital models and Solvency II', 'Reserving and development triangles', 'Life and pension', 'Regulatory reporting'] },
  { id: 'pricing', n: 'Pricing', one: 'Advanced tariffs and pricing models.', lines: ['Tariff development', 'Rating factors and models', 'Analytics for insurers', 'Advanced pricing models'] },
  { id: 'data-platforms', n: 'Data platforms', one: 'Warehouses, pipelines and analytics.', lines: ['Data warehouses', 'Pipelines', 'Machine learning', 'Analytics'] },
  { id: 'consulting', n: 'Consulting', one: 'Programs, projects and delivery.', lines: ['Business consulting', 'Project management', 'Programs and delivery', 'For the insurer’s own programs'] },
  { id: 'business-development', n: 'Business development', one: 'New ideas, funded and built.', lines: ['Analytika Ventures', 'Indie, N Models, Triangles, AI'] },
];
const THESES = [['Trust', 'Smart people do their best work when they are trusted.'], ['Plain', 'Plain words beat clever ones.'], ['Build', 'We would rather build it than describe it.'], ['Backing', 'A good idea deserves backing, not a meeting.'], ['Fun', 'It is allowed to be fun.']];
const PRODUCTS = ['Indie', 'N Models', 'Triangles', 'AI'];
const ROLES = ['Pricing actuary', 'Compliance expert', 'Life insurance actuary', 'New business lead'];
const MAIL = 'info@analytika.no';
const NAV = [['People', 'people'], ['Insights', 'insights'], ['Products', 'products'], ['About us', 'about']];

/* ---------- the lattice: rows 0-5 hold the 21 people, row 6 the open places, rows 7 and 8 are faint pegs ---------- */
function lattice() {
  const dx = 70, dy = 58, r = 10.5, padX = 36, padT = 64, rows = 9;
  const W = 8 * dx + 2 * padX, H = padT + (rows - 1) * dy + 36;
  const X = (k, j) => W / 2 + (j - k / 2) * dx, Y = (k) => padT + k * dy;
  let g = '', i = 0;
  for (let k = 0; k < rows; k++) for (let j = 0; j <= k; j++) {
    const x = X(k, j).toFixed(1), y = Y(k).toFixed(1);
    if (k <= 5) {
      g += `<g class="p" data-i="${i}"><circle class="d" cx="${x}" cy="${y}" r="${r}"/><circle class="hit" cx="${x}" cy="${y}" r="${r + 9}"/><text class="nm" x="${(+x + r + 9).toFixed(1)}" y="${(+y + 4.5).toFixed(1)}">${PEOPLE[i]}</text></g>`;
      i++;
    } else if (k === 6 && j >= 2 && j <= 4) {
      g += `<g class="o" data-o="${j}"><circle class="d" cx="${x}" cy="${y}" r="${r}"/></g>`;
    } else {
      g += `<circle class="peg" cx="${x}" cy="${y}" r="2.6" style="opacity:${Math.max(0, 0.6 - Math.max(0, k - 6) * 0.2).toFixed(2)}"/>`;
    }
  }
  return `<svg class="tri" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">${g}</svg>`;
}

/* ---------- figures for Insights, in the stroke of the track (hairline, dots, one accent) ---------- */
const r1 = (v) => Math.round(v * 10) / 10;
const figActuary = () => {
  const n = 7, sp = 27, x0 = 69, y0 = 22; let s = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = i + j, x = x0 + j * sp, y = y0 + i * sp, acc = i === 1 && j === n - 1;
    s += `<circle class="${acc ? 'a' : k <= n - 1 ? 'd' : 'o'}" cx="${x}" cy="${y}" r="${acc ? 4.2 : 3}" style="--i:${k}"/>`;
  }
  return s + `<path class="l dash fade" d="M${x0 + 6.5 * sp + 9} ${y0 - 9}L${x0 - 9} ${y0 + 6.5 * sp + 9}"/>`;
};
const figPricing = () => {
  const y = (x) => 172 - 128 * Math.exp(-((x - 150) ** 2) / (2 * 48 * 48)), xs = []; for (let x = 20; x <= 280; x += 4) xs.push(x);
  const curve = 'M' + xs.map((x) => `${x} ${r1(y(x))}`).join('L');
  const tail = 'M229 172L' + xs.filter((x) => x >= 229).map((x) => `${x} ${r1(y(x))}`).join('L') + 'L280 172Z';
  return `<path class="band fade" d="${tail}"/><path class="l ax" d="M20 172H280"/><path class="l dash fade" d="M71 172V${r1(y(71))}M150 172V${r1(y(150))}M229 172V${r1(y(229))}"/><path class="l" pathLength="1" d="${curve}"/><circle class="a" cx="229" cy="${r1(y(229))}" r="4.2" style="--i:9"/>`;
};
const figData = () => {
  let s = ''; const src = [36, 76, 116, 156], out = [50, 100, 150];
  src.forEach((y, i) => { s += `<path class="l" pathLength="1" d="M31 ${y}C92 ${y} 100 100 134 100"/><circle class="o" cx="26" cy="${y}" r="5" style="--i:${i}"/>`; });
  out.forEach((y, i) => { s += `<path class="l" pathLength="1" d="M166 100C212 100 222 ${y} 266 ${y}"/><circle class="d" cx="272" cy="${y}" r="4.4" style="--i:${6 + i}"/>`; });
  return s + `<rect class="l" x="134" y="76" width="32" height="48" rx="2"/><circle class="a" cx="150" cy="100" r="4.2" style="--i:5"/>`;
};
const figConsulting = () => {
  const rows = [[28, 120], [64, 168], [100, 216], [136, 254], [172, 276]]; let s = '';
  rows.forEach(([a, b], i) => { const y = 34 + i * 30; s += `<path class="l" pathLength="1" d="M${a} ${y}H${b}"/><circle class="o" cx="${a}" cy="${y}" r="3.6" style="--i:${i}"/><circle class="${i === 2 ? 'a' : 'd'}" cx="${b}" cy="${y}" r="${i === 2 ? 4.4 : 3.6}" style="--i:${i + 3}"/>`; });
  return s + `<path class="l dash fade" d="M164 14V176"/>`;
};
const figVentures = () => {
  let s = '';
  for (let r = 0; r < 7; r++) for (let k = 0; k < r + 2; k++) s += `<circle class="d peg" cx="${150 + (k - (r + 1) / 2) * 26}" cy="${18 + r * 17}" r="1.7" style="--i:${r}"/>`;
  [1, 2, 4, 6, 4, 2, 1].forEach((n, b) => { for (let t = 0; t < n; t++) s += `<circle class="d" cx="${150 + (b - 3) * 26}" cy="${188 - t * 8}" r="3" style="--i:${6 + b + t}"/>`; });
  return s + `<path class="l dash fade" d="M150 4L137 35L150 52L163 69L150 86L163 103L176 120L176 146"/><circle class="a" cx="176" cy="156" r="4.2" style="--i:13"/>`;
};
const FIGS = { actuary: figActuary, pricing: figPricing, 'data-platforms': figData, consulting: figConsulting, 'business-development': figVentures };
const fig = (id) => `<figure class="fg" aria-hidden="true"><svg viewBox="0 0 300 200">${FIGS[id]()}</svg></figure>`;

const CSS = `
@font-face{font-family:"Hanken Grotesk";src:url(${FONT('hanken-grotesk-latin-400-normal.woff2')}) format("woff2");font-weight:400;font-style:normal;font-display:block}
@font-face{font-family:"Hanken Grotesk";src:url(${FONT('hanken-grotesk-latin-500-normal.woff2')}) format("woff2");font-weight:500;font-style:normal;font-display:block}
@font-face{font-family:"Hanken Grotesk";src:url(${FONT('hanken-grotesk-latin-600-normal.woff2')}) format("woff2");font-weight:600;font-style:normal;font-display:block}
@font-face{font-family:"Hanken Grotesk";src:url(${FONT('hanken-grotesk-latin-700-normal.woff2')}) format("woff2");font-weight:700;font-style:normal;font-display:block}
@font-face{font-family:"Space Mono";src:url(${FONT('space-mono-latin-400-normal.woff2')}) format("woff2");font-weight:400;font-style:normal;font-display:block}
:root{--sans:"Hanken Grotesk","Helvetica Neue",Arial,sans-serif;--mono:"Space Mono",ui-monospace,Menlo,monospace;
  --gut:24px;--gl:56px;--axis:26px;--chan:0px;--hdr:64px;--pk:#F2B6C6;--lg-blue:#1B92D0;--lg-deep:#1B92D0}
@media (min-width:900px){:root{--gut:56px;--gl:56px;--axis:50%;--chan:120px;--hdr:72px}}
/* the four grounds */
[data-ground=paper]{--bg:#F4F6FA;--fg:#1E3363;--mute:rgba(30,51,99,.76);--rule:rgba(30,51,99,.24);--acc:#036194;--ball:#1B92D0;--lg-ink:#1E3363;--lg-word:#1E3363;--chip:#F2B6C6;color-scheme:light}
[data-ground=marine]{--bg:#1E3363;--fg:#F4F6FA;--mute:rgba(244,246,250,.78);--rule:rgba(244,246,250,.26);--acc:#F2B6C6;--ball:#F2B6C6;--lg-ink:#F4F6FA;--lg-word:#F4F6FA;--chip:transparent;color-scheme:dark}
[data-ground=blue]{--bg:#036194;--fg:#FFFFFF;--mute:rgba(255,255,255,.86);--rule:rgba(255,255,255,.3);--acc:#FFFFFF;--ball:#FFFFFF;--lg-ink:#FFFFFF;--lg-word:#FFFFFF;--chip:transparent;color-scheme:dark}
[data-ground=pink]{--bg:#F2B6C6;--fg:#1E3363;--mute:rgba(30,51,99,.82);--rule:rgba(30,51,99,.3);--acc:#1E3363;--ball:#1E3363;--lg-ink:#1E3363;--lg-word:#1E3363;--chip:transparent;color-scheme:light}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-padding-top:var(--hdr);accent-color:#036194}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
body{margin:0;position:relative;min-height:100svh;background:#F4F6FA;color:#1E3363;font:400 16px/1.6 var(--sans);overflow-x:clip;-webkit-font-smoothing:antialiased;text-wrap:pretty}
a{color:inherit;text-decoration:none}
ul,ol{margin:0;padding:0;list-style:none}
h1,h2,h3,p,figure{margin:0}
::selection{background:var(--acc);color:var(--bg)}
:focus-visible{outline:2px solid var(--acc);outline-offset:4px;border-radius:2px}
.logo{display:block;height:22px;aspect-ratio:5.349}
@media (min-width:900px){.logo{height:26px}}
.mono{font:400 12px/1.4 var(--mono);letter-spacing:.08em;text-transform:uppercase}

/* header: follows the ground under it */
.hdr{position:sticky;top:0;z-index:30;container-type:scroll-state;container-name:hdr;color:var(--fg)}
.hdr-in{position:relative;display:flex;align-items:center;justify-content:space-between;gap:1rem;height:var(--hdr);padding:0 var(--gut);background:var(--bg);color:var(--fg);border-bottom:1px solid transparent;transition:background-color .4s,border-color .3s,color .4s}
.hdr-in>*{flex-shrink:0;white-space:nowrap}
@container hdr scroll-state(stuck: top){.hdr-in{border-bottom-color:var(--rule)}}
.hdr.is-stuck .hdr-in{border-bottom-color:var(--rule)}
.site-nav{display:flex;align-items:center}
.menu{display:flex;align-items:center;gap:6px 26px;font-size:14px;font-weight:500;scroll-target-group:auto}
.menu a{display:inline-block;padding:.5rem 0;color:var(--mute);transition:color .2s}
.menu a:hover{color:var(--fg)}
.menu li:not(.gap) a:is(:target-current,.target-current),.menu li:not(.gap) a[aria-current=true]{color:var(--fg);box-shadow:0 2px 0 var(--fg)}
.hdr.is-wide.at-top .menu li:not(.gap) a{color:var(--mute);box-shadow:none}
.menu .gap{margin-left:10px}
.menu .gap a{color:var(--fg);border:1.5px solid var(--fg);border-radius:999px;padding:.45rem 1.1rem;transition:background-color .2s,color .2s}
.menu .gap a:hover,.menu .gap a[aria-current=true]{background:var(--fg);color:var(--bg)}
.menu-btn{display:none;align-items:center;gap:.6rem;padding:.55rem .1rem;border:0;background:none;color:var(--fg);font:600 14px/1 var(--sans);cursor:pointer}
.menu-btn svg{width:16px;height:16px}
.menu-btn:active{opacity:.6}
@supports selector(:popover-open){
  .menu-btn{display:inline-flex}
  .hdr.is-wide .menu-btn{display:none}
  .hdr:not(.is-wide) .menu{position:fixed;inset:var(--hdr) var(--gut) auto auto;margin:0;inline-size:min(86vw,22rem);max-inline-size:calc(100vw - 2 * var(--gut));padding:8px 24px 18px;flex-direction:column;align-items:stretch;gap:0;background:var(--bg);color:var(--fg);border:1px solid var(--rule);border-radius:4px;box-shadow:0 24px 48px -28px rgba(0,0,0,.5);font:600 28px/1.2 var(--sans);letter-spacing:-.03em}
  .hdr:not(.is-wide) .menu:not(:popover-open){display:none}
  .hdr:not(.is-wide) .menu li{border-top:1px solid var(--rule)}
  .hdr:not(.is-wide) .menu li:first-child{border-top:0}
  .hdr:not(.is-wide) .menu a{display:block;padding:.6rem 0;color:var(--fg);box-shadow:none!important;border:0;border-radius:0;background:none!important}
  .hdr:not(.is-wide) .menu a[aria-current=true]{color:var(--acc)}
  .hdr:not(.is-wide) .menu .gap{margin:0}
  .menu::backdrop{background:transparent}
}
.hdr.is-measuring *{transition:none!important}
@media (prefers-reduced-motion:no-preference){
  @supports selector(:popover-open){
    .hdr:not(.is-wide) .menu{transition:opacity .22s ease-out,translate .22s ease-out,display .22s,overlay .22s;transition-behavior:allow-discrete;opacity:0;translate:0 -6px}
    .hdr:not(.is-wide) .menu:popover-open{opacity:1;translate:0 0}
    @starting-style{.hdr:not(.is-wide) .menu:popover-open{opacity:0;translate:0 -6px}}
  }
}

/* the track and the ball */
#trail{position:absolute;left:0;top:0;z-index:1;pointer-events:none;overflow:visible}
#trail path{fill:none;stroke:url(#tg);stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
#tfut{stroke-width:1.6;stroke-dasharray:1 7;opacity:.55}
#tpast{stroke-width:1.8}
#ball{position:fixed;left:0;top:0;z-index:25;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:var(--ball);pointer-events:none;opacity:0;will-change:transform;transition:background-color .35s}
#ball::after{content:"";position:absolute;inset:-7px;border-radius:50%;border:1px solid var(--ball);opacity:.5;transition:border-color .35s}
#ball.is-static{position:absolute}
.node{position:absolute;left:var(--axis);top:72px;z-index:3;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;border:1.6px solid var(--fg);background:var(--bg);transition:background-color .3s,border-color .3s}
.node.hit{background:var(--ball);border-color:var(--ball)}
.node.big{width:72px;height:72px;margin:-36px 0 0 -36px;border:2px dashed var(--fg);background:transparent}
.node.big.hit{background:transparent;border-color:var(--fg)}
.via{position:absolute;left:50%;bottom:20px;width:2px;height:2px}

/* sections */
.sec{--ny:120px;position:relative;background:var(--bg);color:var(--fg);padding:96px var(--gut) 112px var(--gl);scroll-margin-top:calc(30svh - var(--ny) - var(--hdr))}
.hd{position:relative}
.hd .node{top:24px;left:calc(var(--axis) - var(--gl))}
h2.t{font:600 48px/1 var(--sans);letter-spacing:-.045em}
.lead{margin-top:18px;max-width:30ch;font:400 20px/1.45 var(--sans);color:var(--mute)}
@media (min-width:900px){
  .sec{--ny:144px;padding:104px var(--gut) 160px}
  .hd{display:grid;grid-template-columns:minmax(0,1fr) var(--chan) minmax(0,1fr);align-items:center}
  .hd .node{top:50%;left:var(--axis)}
  h2.t{grid-column:1;justify-self:end;text-align:right;padding-right:56px;font-size:80px}
  .lead{grid-column:3;margin:0;padding-left:56px;max-width:36ch;font-size:22px}
  .hd.c{display:block;text-align:center}
}
.rv{will-change:auto}

/* hero */
.hero{position:relative;display:grid;min-height:calc(100svh - var(--hdr));padding:36px var(--gut) 80px var(--gl);align-content:start}
.hero h1{font:600 44px/1 var(--sans);letter-spacing:-.05em;text-wrap:balance;max-width:11ch}
.hero .side{margin-top:22px;max-width:30ch;color:var(--mute);font-size:17px}
.hero .areas{display:flex;flex-wrap:wrap;gap:4px 18px;margin-top:18px;font:400 12px/1.6 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--mute)}
.hero .areas a{padding:.2rem 0;transition:color .2s;border-bottom:1px solid transparent}
.hero .areas a:hover{color:var(--fg);border-bottom-color:var(--fg)}
.hero .lat{margin:34px auto 0;width:min(100%,380px)}
@media (min-width:900px){
  .hero{grid-template-columns:minmax(0,1fr) minmax(0,560px) minmax(0,1fr);grid-template-rows:auto 1fr;padding:44px var(--gut) 64px;align-content:stretch}
  .hero h1{grid-column:1/-1;grid-row:1;justify-self:center;text-align:center;font-size:72px;max-width:none;letter-spacing:-.055em}
  .hero .lat{grid-column:2;grid-row:2;margin:26px 0 0;width:100%}
  .hero .side{grid-column:1;grid-row:2;align-self:end;justify-self:end;text-align:right;margin:0 56px 0 0;max-width:26ch}
  .hero .areas{grid-column:3;grid-row:2;align-self:end;margin:0 0 0 56px;flex-direction:column;gap:2px}
}
.tri{display:block;width:100%;height:auto;overflow:visible}
.tri .d{fill:#1E3363;transition:fill .5s}
.tri .o .d{fill:#F4F6FA;stroke:#1E3363;stroke-width:1.4;stroke-dasharray:3 3}
.tri .hit{fill:transparent}
.tri .peg{fill:#1E3363}
.tri .nm{fill:#1E3363;font:500 13px var(--sans);opacity:0;pointer-events:none;paint-order:stroke;stroke:#F4F6FA;stroke-width:5px;stroke-linejoin:round;transition:opacity .2s}
.tri .p:hover .d,.tri .p.flash .d{fill:#1B92D0}
.tri .p:hover .nm{opacity:1}
.tri .p .d{transition:fill .5s,transform .3s;transform-box:fill-box;transform-origin:center}
.tri .p:hover .d{transform:scale(1.22)}

/* people: the names stagger left and right of the axis like pegs, then the open roles */
.pegs{display:block;margin-top:48px}
.pegs li{position:relative;display:flex;align-items:center;min-height:50px;font:500 26px/1.15 var(--sans);letter-spacing:-.03em}
.pegs li::before{content:"";position:absolute;left:calc(var(--axis) - var(--gl) - 5px);top:50%;width:10px;height:10px;margin-top:-5px;border-radius:50%;background:var(--fg);transition:background-color .2s,transform .2s}
.pegs li span{transition:color .2s}
.pegs li:hover::before{background:var(--acc);transform:scale(1.5)}
.pegs li:hover span{color:var(--acc)}
.pegs li.open::before{background:transparent;box-shadow:inset 0 0 0 1.5px var(--fg)}
.pegs li.open a{display:inline-flex;align-items:center;height:42px;padding:0 20px;border:1.5px dashed var(--fg);border-radius:999px;background:var(--chip);font:500 18px/1 var(--sans);letter-spacing:-.01em;transition:background-color .2s,color .2s}
.pegs li.open a:hover{background:var(--fg);color:var(--bg)}
@media (min-width:900px){
  .pegs{display:grid;grid-template-columns:minmax(0,1fr) var(--chan) minmax(0,1fr);grid-auto-rows:34px;margin-top:72px}
  .pegs li{grid-row:calc(var(--i) + 1) / span 2;min-height:0;font-size:34px}
  .pegs li.lf{grid-column:1;justify-content:flex-end;padding-right:44px;text-align:right}
  .pegs li.rt{grid-column:3;padding-left:44px}
  .pegs li.lf::before{left:auto;right:0}
  .pegs li.rt::before{left:0}
}

/* insights: five rows that alternate sides of the axis */
.rows{margin-top:40px}
.row{position:relative;display:grid;gap:26px;padding:48px 0 52px}
.row .node{scroll-margin-top:calc(30svh - var(--hdr) - 8px)}
.row .node{top:64px;left:calc(var(--axis) - var(--gl))}
.row h3{font:600 40px/1 var(--sans);letter-spacing:-.045em}
.row .one{margin-top:14px;font:500 20px/1.35 var(--sans);letter-spacing:-.01em}
.row .subs{margin-top:16px;display:grid;font-size:15px;color:var(--mute)}
.row .subs li{padding:.3rem 0;border-top:1px solid var(--rule)}
.fg{width:100%;max-width:300px}
.fg svg{display:block;width:100%;height:auto;overflow:visible}
.fg .l{fill:none;stroke:var(--fg);stroke-width:1.2;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}
.fg .dash{stroke-dasharray:1.5 5;stroke-dashoffset:0}
.fg .ax{stroke:var(--rule)}
.fg .d{fill:var(--fg)}.fg .peg{opacity:.55}
.fg .o{fill:var(--bg);stroke:var(--fg);stroke-width:1.2;vector-effect:non-scaling-stroke}
.fg .a{fill:var(--acc)}
.fg .band{fill:var(--fg);opacity:.14;stroke:none}
.fg .l[pathLength]{stroke-dasharray:1;stroke-dashoffset:0}
@media (min-width:900px){
  .rows{margin-top:64px}
  .row{grid-template-columns:minmax(0,1fr) var(--chan) minmax(0,1fr);gap:0;align-items:center;padding:64px 0 72px}
  .row .node{top:50%;left:var(--axis)}
  .row .txt{grid-column:1;grid-row:1;text-align:right;padding-right:56px;justify-self:end;max-width:560px}
  .row .fg{grid-column:3;grid-row:1;padding-left:56px;box-sizing:content-box;max-width:300px}
  .row:nth-child(even) .txt{grid-column:3;text-align:left;padding:0 0 0 56px;justify-self:start}
  .row:nth-child(even) .fg{grid-column:1;padding:0 56px 0 0;justify-self:end}
  .row h3{font-size:64px}
  .row .one{font-size:22px}
  .row .subs{font-size:16px}
}

/* products: big words, the ball ricochets between them */
.words{margin-top:48px}
.words li{position:relative;display:flex;align-items:center;min-height:96px;font:600 56px/1 var(--sans);letter-spacing:-.055em;padding:8px 0}
.words li .node{top:50%;left:calc(var(--axis) - var(--gl))}
.words li span{padding-left:34px;transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.words li:hover span{transform:translateX(10px)}
@media (min-width:900px){
  .words{margin-top:72px}
  .words li{min-height:170px}
  .words li span{padding:0}
  .words li.lf{justify-content:flex-end;padding-right:calc(50% + 60px)}
  .words li.rt{padding-left:calc(50% + 60px)}
  .words li.lf .node{left:calc(50% + 30px)}
  .words li.rt .node{left:calc(50% - 30px)}
  .words li .node{left:auto}
  .words li.lf:hover span{transform:translateX(-10px)}
  .words li{font-size:64px}
}
@media (min-width:1000px){.words li{font-size:84px}}
@media (min-width:1200px){.words li{font-size:112px;min-height:190px}}
@media (min-width:1500px){.words li{font-size:132px;min-height:206px}}

/* about */
.about{display:grid;gap:44px;margin-top:48px}
.about .txt h3{font:400 12px/1.4 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--mute);margin-bottom:8px}
.about .txt p{max-width:34ch;font-size:17px}
.about .txt>div+div{margin-top:30px}
.th .k{display:block;font:400 12px/1.4 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--mute);margin-bottom:6px}
.th p{font:500 26px/1.2 var(--sans);letter-spacing:-.03em;text-wrap:balance}
.th li{padding:20px 0;border-top:1px solid var(--rule)}
.th li:last-child{border-bottom:1px solid var(--rule)}
@media (min-width:900px){
  .about{grid-template-columns:minmax(0,1fr) var(--chan) minmax(0,1fr);gap:0;margin-top:72px;align-items:start}
  .about .txt{grid-column:1;text-align:right;justify-self:end;padding-right:56px}
  .about .txt p{margin-left:auto}
  .about .th{grid-column:3;padding-left:56px}
  .th p{font-size:34px}
}

/* join us: the open place */
.join{--ny:72px;padding-top:0;padding-bottom:40px}
.join .hd{padding-top:176px}
.join h2.t{font-size:52px;max-width:9ch;padding:0}
.join .grid{display:grid;gap:40px;margin-top:56px}
.join .t2{font:500 24px/1.3 var(--sans);letter-spacing:-.02em;max-width:22ch}
.btn{display:inline-flex;align-items:center;gap:.7em;margin-top:28px;padding:1em 1.8em;border:1.5px solid var(--fg);border-radius:999px;color:var(--fg);font:600 15px/1 var(--sans);transition:background-color .2s,color .2s,transform .15s}
.btn:hover{background:var(--fg);color:var(--bg)}
.btn:active{transform:scale(.97)}
.btn svg{width:15px;height:15px}
.roles li{border-top:1px solid var(--rule)}
.roles li:last-child{border-bottom:1px solid var(--rule)}
.roles a{display:flex;align-items:center;gap:16px;padding:16px 0;font:500 26px/1.15 var(--sans);letter-spacing:-.03em;transition:padding-left .3s cubic-bezier(.2,.7,.2,1)}
.roles a::before{content:"";flex:none;width:14px;height:14px;border-radius:50%;border:1.5px dashed var(--fg);transition:background-color .2s}
.roles a:hover{padding-left:10px}
.roles a:hover::before{background:var(--fg)}
.roles .arr{margin-left:auto;opacity:0;translate:-6px 0;transition:opacity .2s,translate .2s}
.roles .arr svg{display:block;width:18px;height:18px}
.roles a:hover .arr,.roles a:focus-visible .arr{opacity:1;translate:0 0}
.facts{display:grid;gap:24px;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:72px;font-size:15px}
.facts h3{font:400 12px/1.4 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--mute);margin-bottom:6px}
.facts a{border-bottom:1px solid var(--rule);transition:border-color .2s}
.facts a:hover{border-bottom-color:var(--fg)}
.base{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px;margin-top:72px;padding-top:26px;border-top:1px solid var(--rule);font-size:13px;color:var(--mute)}
.base .logo{height:24px}
.base nav{display:flex;flex-wrap:wrap;gap:.2rem 22px}
.base nav a{padding:.4rem 0;transition:color .2s}
.base nav a:hover{color:var(--fg)}
@media (min-width:900px){
  .join h2.t{font-size:120px;max-width:none;padding:0;text-align:center;justify-self:center}
  .join .hd{padding-top:176px}
  .join .grid{grid-template-columns:minmax(0,1fr) var(--chan) minmax(0,1fr);gap:0;margin-top:80px}
  .join .grid>div:first-child{grid-column:1;justify-self:end;text-align:right;padding-right:56px}
  .join .t2{margin-left:auto;font-size:28px}
  .join .roles{grid-column:3;padding-left:56px}
  .facts{grid-template-columns:repeat(4,minmax(0,1fr));gap:40px}
}
@media (min-width:1500px){.join h2.t{font-size:150px}}

/* motion: only where the browser can drive it from the scroll, and only without a reduced-motion preference */
@media (prefers-reduced-motion:no-preference){
  @supports ((animation-timeline: view()) and (animation-range: entry)){
    @keyframes rv{from{opacity:0;translate:0 28px}}
    @keyframes drawon{from{stroke-dashoffset:1}}
    @keyframes fadeon{from{opacity:0}}
    @keyframes pop{from{opacity:0;scale:.2}}
    .rv{animation:rv auto cubic-bezier(.2,.7,.2,1) both;animation-timeline:view();animation-range:entry 0% entry 60%}
    .fg{view-timeline:--fig block}
    .fg .l[pathLength]{animation:drawon auto linear both;animation-timeline:--fig;animation-range:entry 12% entry 80%}
    .fg .fade{animation:fadeon auto linear both;animation-timeline:--fig;animation-range:entry 40% entry 90%}
    .fg circle{transform-box:fill-box;transform-origin:center;animation:pop auto cubic-bezier(.2,.7,.2,1) both;animation-timeline:--fig;animation-range:entry calc(6% + var(--i,0) * 1.6%) entry calc(36% + var(--i,0) * 1.6%)}
  }
  .js-rv .rv{opacity:0;translate:0 24px;transition:opacity .7s cubic-bezier(.2,.7,.2,1),translate .7s cubic-bezier(.2,.7,.2,1)}
  .js-rv .rv.in{opacity:1;translate:0 0}
}
@media (forced-colors:active){.node{border-color:CanvasText;background:Canvas}#trail{display:none}}
`;

const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.2L12.3 8l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const MENU = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h12M2 11h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

const names = PEOPLE.map((p, i) => `<li class="${i % 2 ? 'rt' : 'lf'}" style="--i:${i}"><span>${p}</span></li>`).join('')
  + ROLES.map((r, i) => `<li class="open ${(PEOPLE.length + i) % 2 ? 'rt' : 'lf'}" style="--i:${PEOPLE.length + i}"><a href="#join">${r}</a></li>`).join('');

const JS = `(function(){
var ball=document.getElementById('ball'),trail=document.getElementById('trail'),tPast=document.getElementById('tpast'),tFut=document.getElementById('tfut'),clip=document.querySelector('#tclip rect'),grad=document.getElementById('tg');
var main=document.getElementById('main'),hdr=document.getElementById('hdr'),inn=document.getElementById('hdrin'),menu=document.getElementById('menu');
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var ST=[],LATP=[],ZONES=[],REST=0,DOCH=0,TW=0,HDR=64,WIG=15,introDone=false,raf=0,lastG='',ROUTE=[[0,0],[1,1],[2,1],[3,2],[4,2],[5,3],[6,3]];
function clamp(v,a,b){return Math.min(b,Math.max(a,v));}
function sm(t){return t*t*(3-2*t);}
function ctr(el){var r=el.getBoundingClientRect();return {x:r.left+r.width/2+scrollX,y:r.top+r.height/2+scrollY};}
function latDot(k,j){var n=k*(k+1)/2+j;return document.querySelector(k<=5?'.p[data-i="'+n+'"] .d':'.o[data-o="'+j+'"] .d');}
function zoneAt(y){for(var i=0;i<ZONES.length;i++){if(y>=ZONES[i].t&&y<ZONES[i].b)return ZONES[i].g;}if(!ZONES.length)return 'paper';return y<ZONES[0].t?ZONES[0].g:ZONES[ZONES.length-1].g;}
/* where the ball is, on the screen, at a given scroll position: it rests on a station when the scroll reaches that station and eases to the next */
function place(sc){
  var n=ST.length,i=0;if(n<2)return {x:ST[0].x,y:ST[0].ry,s:1};
  while(i<n-2&&sc>=ST[i+1].s)i++;
  var a=ST[i],b=ST[i+1],u=clamp((sc-a.s)/Math.max(1,b.s-a.s),0,1),e=sm(u);
  var x=a.x+(b.x-a.x)*e,y=a.ry+(b.ry-a.ry)*e;
  if(Math.abs(b.docY-a.docY)>260&&Math.abs(b.x-a.x)<2)x+=WIG*Math.sin(u*Math.PI*4)*Math.sin(u*Math.PI);
  if(i===n-2&&sc>b.s)y-=sc-b.s;/* after the last station the ball stays in its place on the page and scrolls with it */
  var s=1;if(a.sc>1)s=a.sc;else if(b.sc>1&&u>.55)s=1+(b.sc-1)*sm((u-.55)/.45);
  return {x:x,y:y,s:s};
}
function measure(){
  var sy=scrollY;REST=Math.round(innerHeight*.3);DOCH=document.documentElement.scrollHeight;TW=document.documentElement.clientWidth;
  HDR=hdr.offsetHeight;WIG=TW<900?7:15;
  LATP=ROUTE.map(function(rc){return ctr(latDot(rc[0],rc[1]));});
  var open=LATP[LATP.length-1],maxS=Math.max(0,DOCH-innerHeight),prev=0;
  ST=[{s:0,x:open.x,ry:open.y,docY:open.y,g:'paper',sc:1,el:null}];
  [].forEach.call(document.querySelectorAll('[data-st]'),function(n){
    var p=ctr(n),g=n.closest('[data-ground]').getAttribute('data-ground'),s=Math.min(Math.max(p.y-REST,prev+40),maxS);
    if(s<=prev)s=prev+1;prev=s;
    ST.push({s:s,x:p.x,ry:p.y-s,docY:p.y,g:g,sc:parseFloat(n.getAttribute('data-scale')||'1'),el:n.classList.contains('via')?null:n});
  });
  ZONES=[].map.call(document.querySelectorAll('main [data-ground]'),function(s){var r=s.getBoundingClientRect();return {t:r.top+sy,b:r.bottom+sy,g:s.getAttribute('data-ground')};});
  var C={paper:['#1E3363',.6],marine:['#F4F6FA',.8],blue:['#FFFFFF',.85],pink:['#1E3363',.65]},stops='';
  ZONES.forEach(function(z){var c=C[z.g]||C.paper;[z.t,z.b].forEach(function(y){stops+='<stop offset="'+clamp(y/DOCH,0,1).toFixed(5)+'" stop-color="'+c[0]+'" stop-opacity="'+c[1]+'"/>';});});
  grad.setAttribute('y2',DOCH);grad.innerHTML=stops;
  var pts=[{x:LATP[0].x,y:LATP[0].y-62}].concat(LATP),last=ST[ST.length-1].s,sc,q;
  for(sc=0;sc<=last;sc+=6){q=place(sc);pts.push({x:q.x,y:q.y+sc});}
  q=place(last);pts.push({x:q.x,y:q.y+last});
  var d='M'+pts.map(function(p){return p.x.toFixed(1)+' '+p.y.toFixed(1);}).join('L');
  tFut.setAttribute('d',d);tPast.setAttribute('d',d);
  trail.setAttribute('width',TW);trail.setAttribute('height',DOCH);clip.setAttribute('width',TW);
}
function apply(sc){
  var q=place(sc),dy=q.y+sc;
  ball.style.transform='translate3d('+q.x.toFixed(1)+'px,'+q.y.toFixed(1)+'px,0) scale('+q.s.toFixed(3)+')';
  clip.setAttribute('height',Math.max(0,dy).toFixed(1));
  var g=zoneAt(dy);if(g!==lastG){ball.setAttribute('data-ground',g);lastG=g;}
  for(var i=1;i<ST.length;i++){if(ST[i].el)ST[i].el.classList.toggle('hit',sc>=ST[i].s-2);}
  var hg=zoneAt(sc+HDR/2);if(hdr.getAttribute('data-ground')!==hg)hdr.setAttribute('data-ground',hg);
}
function frozen(){
  /* reduced motion: the finished track, every node reached, the ball in the open place at the end */
  var l=ST[ST.length-1];ball.classList.add('is-static');ball.style.left=l.x+'px';ball.style.top=l.docY+'px';ball.style.transform='scale('+l.sc+')';ball.setAttribute('data-ground',l.g);ball.style.opacity=1;
  clip.setAttribute('height',DOCH);ST.forEach(function(s){if(s.el)s.el.classList.add('hit');});
}
function intro(){
  if(reduce){introDone=true;frozen();return;}
  if(scrollY>2){introDone=true;ball.style.opacity=1;apply(scrollY);return;}
  var pts=[{x:LATP[0].x,y:LATP[0].y-62}].concat(LATP),DUR=430,t0=0,flashed=0,total=(pts.length-1)*DUR;
  var dots=ROUTE.map(function(rc){return latDot(rc[0],rc[1]).parentNode;});
  ball.setAttribute('data-ground','paper');lastG='paper';ball.style.opacity=1;
  function done(){introDone=true;apply(scrollY);}
  function frame(ts){
    if(introDone)return;if(scrollY>2){done();return;}
    if(!t0)t0=ts;var el=Math.min(ts-t0,total),k=Math.min(pts.length-2,Math.floor(el/DUR)),f=(el-k*DUR)/DUR,a=pts[k],b=pts[k+1];
    var x=a.x+(b.x-a.x)*sm(f),y=a.y+(b.y-a.y)*Math.pow(f,1.7);
    ball.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';clip.setAttribute('height',y.toFixed(1));
    while(flashed<ROUTE.length-1&&el>=(flashed+1)*DUR-30){var d=dots[flashed];d.classList.add('flash');(function(d){setTimeout(function(){d.classList.remove('flash');},1100);})(d);flashed++;}
    if(ts-t0<total)requestAnimationFrame(frame);else done();
  }
  setTimeout(function(){requestAnimationFrame(frame);},600);
}
function onScroll(){if(!introDone||reduce)return;if(!raf)raf=requestAnimationFrame(function(){raf=0;apply(scrollY);});}
var started=false;
function layout(){measure();if(!started)return;if(reduce)frozen();else if(introDone)apply(scrollY);}
function start(){measure();started=true;intro();}
var rt=0;function relayout(){clearTimeout(rt);rt=setTimeout(layout,120);}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',relayout);
if('ResizeObserver' in window)new ResizeObserver(relayout).observe(document.body);
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){requestAnimationFrame(start);});

/* the name of the dot you point at is drawn on top of its neighbours */
var tri=document.querySelector('.tri');tri.addEventListener('pointerover',function(e){var g=e.target.closest&&e.target.closest('.p');if(g&&g!==tri.lastElementChild)tri.appendChild(g);});
/* the navbar guide: inline when the row fits, a popover menu when it does not */
function navLayout(){
  var was=menu.matches&&menu.matches(':popover-open');
  hdr.classList.add('is-measuring');menu.removeAttribute('popover');hdr.classList.add('is-wide');
  var fits=inn.scrollWidth<=inn.clientWidth+1;
  if(!fits){hdr.classList.remove('is-wide');menu.setAttribute('popover','auto');if(was&&menu.showPopover)try{menu.showPopover();}catch(e){}}
  requestAnimationFrame(function(){hdr.classList.remove('is-measuring');});
}
navLayout();addEventListener('resize',navLayout);
[].forEach.call(menu.querySelectorAll('a'),function(a){a.addEventListener('click',function(){if(!hdr.classList.contains('is-wide')&&menu.hidePopover)try{menu.hidePopover();}catch(e){}});});
if(!CSS.supports('container-type: scroll-state')){new IntersectionObserver(function(es){hdr.classList.toggle('is-stuck',!es[0].isIntersecting);}).observe(document.getElementById('sentinel'));}
/* scrollspy: native :target-current where it exists, aria-current from the same observer everywhere */
var secs=[].slice.call(document.querySelectorAll('main .sec')),links=[].slice.call(menu.querySelectorAll('a')),native=CSS.supports('scroll-target-group: auto');
function mark(id){links.forEach(function(a){var on=a.getAttribute('href')==='#'+id;if(!native)a.classList.toggle('target-current',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});}
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)mark(e.target.id);});},{rootMargin:'-45% 0px -50% 0px',threshold:0});secs.forEach(function(s){spy.observe(s);});
new IntersectionObserver(function(es){var top=es[0].isIntersecting;hdr.classList.toggle('at-top',top);if(top)links.forEach(function(a){a.removeAttribute('aria-current');a.classList.remove('target-current');});},{rootMargin:'-40% 0px -40% 0px'}).observe(document.getElementById('hero'));
/* reveals where view() timelines are missing */
if(!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')&&!reduce){document.documentElement.classList.add('js-rv');var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});},{threshold:.15});[].forEach.call(document.querySelectorAll('.rv'),function(el){ro.observe(el);});}
})();`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Analytika – Trekanten, landing page</title>
<meta name="description" content="Analytika AS: actuaries, pricing specialists, data engineers and consultants in Oslo.">
<meta name="theme-color" content="#F4F6FA">
<style>${CSS}</style></head><body>${logoDefs}
<div id="sentinel" aria-hidden="true" style="position:absolute;top:0;left:0;width:1px;height:2px"></div>
<svg id="trail" aria-hidden="true" focusable="false"><defs><linearGradient id="tg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1"></linearGradient><clipPath id="tclip"><rect x="0" y="0" width="1" height="0"/></clipPath></defs><path id="tfut"/><path id="tpast" clip-path="url(#tclip)"/></svg>
<div id="ball" data-ground="paper" aria-hidden="true"></div>
<header class="hdr at-top" id="hdr" data-ground="paper"><div class="hdr-in" id="hdrin">
<a href="#top" aria-label="Analytika, top of the page">${LOGO}</a>
<nav class="site-nav" aria-label="Primary">
<button class="menu-btn" type="button" popovertarget="menu" aria-controls="menu">${MENU}<span>Menu</span></button>
<ul id="menu" class="menu" popover="auto">${NAV.map(([w, id]) => `<li><a href="#${id}">${w}</a></li>`).join('')}<li class="gap"><a href="#join">Join us</a></li></ul>
</nav></div></header>

<main id="main">
<section class="hero" id="hero" data-ground="paper" aria-label="Analytika">
<h1 id="top">Consulting. Business development.</h1>
<p class="side">We work for the insurers of Norway, and some abroad.</p>
<ul class="areas">${AREAS.map((a) => `<li><a href="#${a.id}">${a.n}</a></li>`).join('')}</ul>
<div class="lat">${lattice()}</div>
<i class="via" data-st aria-hidden="true"></i>
</section>

<section class="sec" id="people" data-ground="paper" tabindex="-1" aria-labelledby="h-people">
<div class="hd"><i class="node" data-st aria-hidden="true"></i><h2 class="t rv" id="h-people">People</h2><p class="lead rv">Actuaries, pricing specialists, data engineers and consultants.</p></div>
<ul class="pegs">${names}</ul>
</section>

<section class="sec" id="insights" data-ground="marine" tabindex="-1" aria-labelledby="h-insights">
<div class="hd"><i class="node" data-st aria-hidden="true"></i><h2 class="t rv" id="h-insights">Insights</h2><p class="lead rv">Five areas, one firm.</p></div>
<div class="rows">${AREAS.map((a) => `<article class="row"><i class="node" id="${a.id}" data-st aria-hidden="true"></i><div class="txt"><h3>${a.n}</h3><p class="one">${a.one}</p><ul class="subs">${a.lines.map((l) => `<li>${l}</li>`).join('')}</ul></div>${fig(a.id)}</article>`).join('')}</div>
</section>

<section class="sec" id="products" data-ground="blue" tabindex="-1" aria-labelledby="h-products">
<div class="hd"><i class="node" data-st aria-hidden="true"></i><h2 class="t rv" id="h-products">Products</h2><p class="lead rv">Analytika Ventures: new ideas, funded and built.</p></div>
<ul class="words">${PRODUCTS.map((p, i) => `<li class="${i % 2 ? 'rt' : 'lf'}"><i class="node" data-st aria-hidden="true"></i><span class="rv">${p}</span></li>`).join('')}</ul>
</section>

<section class="sec" id="about" data-ground="paper" tabindex="-1" aria-labelledby="h-about">
<div class="hd"><i class="node" data-st aria-hidden="true"></i><h2 class="t rv" id="h-about">About us</h2><p class="lead rv">A firm started so that smart people would have a place to get better at what they love.</p></div>
<div class="about">
<div class="txt rv"><div><h3>Analytika AS</h3><p>Oslo. A firm that does actuarial, pricing, data and project work for insurers.</p></div><div><h3>How we work</h3><p>Plainly. We say what we mean, build before we describe, and back the ideas our people believe in.</p></div><div><h3>Who we work for</h3><p>The insurers of Norway, and some abroad. We do not list them. They know who they are.</p></div></div>
<ul class="th">${THESES.map(([k, s]) => `<li class="rv"><span class="k">${k}</span><p>${s}</p></li>`).join('')}</ul>
</div>
</section>

<section class="sec join" id="join" data-ground="pink" tabindex="-1" aria-labelledby="h-join">
<i class="node big" data-st data-scale="4" aria-hidden="true"></i>
<div class="hd c"><h2 class="t rv" id="h-join">Want to join us?</h2></div>
<div class="grid">
<div class="rv"><p class="t2">If you are good at what you do, we want to hear from you.</p><a class="btn" href="mailto:${MAIL}">Write to us ${ARROW}</a></div>
<ul class="roles rv">${ROLES.map((r) => `<li><a href="mailto:${MAIL}?subject=${encodeURIComponent(r)}"><span>${r}</span><span class="arr">${ARROW}</span></a></li>`).join('')}</ul>
</div>
<div class="facts"><div><h3>We are</h3><p>Actuaries, pricing specialists, data engineers and consultants</p></div><div><h3>Where</h3><p>Parkveien 41B<br>0258 Oslo</p></div><div><h3>Areas</h3><p>${AREAS.map((a) => a.n).join('<br>')}</p></div><div><h3>Contact</h3><p><a href="mailto:${MAIL}">${MAIL}</a></p></div></div>
<div class="base"><a href="#top" aria-label="Analytika, top of the page">${LOGO}</a><nav aria-label="Footer">${NAV.map(([w, id]) => `<a href="#${id}">${w}</a>`).join('')}</nav><small>© Analytika AS</small></div>
</section>
</main>
<script>${JS}</script>
</body></html>`;

write('forside-trekant.html', html);
