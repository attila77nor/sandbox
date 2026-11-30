/* Round 15: the complete landing page of the "Oslo-lys" direction (concepts/explore/oslo.html).
   What is kept from the sketch: the ground colour that follows the sun's real elevation over Oslo (re-computed every minute, ?at=ISO previews another moment),
   Newsreader light for the big words and Schibsted Grotesk for the small ones, hairlines and dots, and the curve itself: the year's daylight (real astronomy for
   59.9 N) with the band of twilight, the dotted reference line, the dot for today and the four points that are also the four pages of the site.
   What is removed (Atle): every explanation of the curve. No readout, no "24 h / 12 h", no sketch note, nothing about sun, Oslo or weather in the text or in the
   accessible names. The curve is a picture; the four points are links with their own names, the rest of it is hidden from assistive technology.
   What is added, in the order of the curve from left to right (People 20 March, Insights 21 June, Products 22 September, About us 21 December):
   hero, People (21 dots on a line, the names), Insights (the five areas as typographic rows, each with a figure drawn in the stroke of the curve), Products
   (Analytika Ventures and its four), About us (three short drafts and the five theses), Join us (the closing section, on the marine of the brand) with the contact
   details. Content is only what the earlier pages already carry (no new claims).
   Colour: the ground is steep on purpose. Night is a deep navy, day a pale blue-white, and the twilight in between jumps quickly through the one luminance band
   (about 0.18) where neither the dark nor the pale ink reaches 4.5:1. The ink is chosen by contrast, the accent too (deep blue on light, light blue on dark).
   Built with the Modern Web Guidance guides contrast-color (the choice of ink by measured contrast, as the guide's xyz threshold, in script because the ground is
   set by script), browser-ui-theming (color-scheme, accent-color, themed ::selection and scrollbar, theme-color for the browser bar), state-aware-sticky-headers
   (scroll-state(stuck: top) with an observer where it is missing, scroll-padding-top), navbar (one nav tree, a popover menu when the row does not fit, aria-current),
   scrollspy, scroll-entry-exit-effects (view() timelines for the reveals and the figures, reduced-motion guard) and motion. One file: fonts and logo embedded. */
import { readFileSync } from 'node:fs';
import { write, logoDefs, LOGO, PEOPLE } from './explore-shared.mjs';

const FONT = (f) => 'data:font/woff2;base64,' + readFileSync(new URL('../assets/vendor/fonts/' + f, import.meta.url)).toString('base64');

/* ---------- the year's daylight: real astronomy for Oslo (same as the sketch) ---------- */
const LAT = 59.9139;
const rad = Math.PI / 180;
const doy = (m, d) => Math.round((Date.UTC(2026, m - 1, d) - Date.UTC(2026, 0, 0)) / 864e5);
const decl = (N) => -Math.asin(0.39779 * Math.cos(rad * (0.98565 * (N + 10) + 1.914 * Math.sin(rad * 0.98565 * (N - 2)))));
const lenAbove = (N, alt) => {
  const d = decl(N), c = (Math.sin(alt * rad) - Math.sin(LAT * rad) * Math.sin(d)) / (Math.cos(LAT * rad) * Math.cos(d));
  return (24 / Math.PI) * Math.acos(Math.max(-1, Math.min(1, c)));
};
const dayLen = (N) => lenAbove(N, -0.833);
const lightLen = (N) => lenAbove(N, -6);
const Y0 = 4, Y1 = 24;
const yPct = (h) => 100 - ((h - Y0) / (Y1 - Y0)) * 100;
const xPct = (N) => (N / 365) * 100;
const pts = []; for (let N = 1; N <= 365; N += 2) pts.push([xPct(N), yPct(dayLen(N))]);
const P = (arr) => 'M' + arr.map(([x, y]) => `${(x * 10).toFixed(1)} ${(y * 3).toFixed(1)}`).join('L');
const path = P(pts);
const tw = []; for (let N = 1; N <= 365; N += 2) tw.push([xPct(N), yPct(lightLen(N))]);
const twPath = P(tw);
const band = P(pts) + 'L' + tw.slice().reverse().map(([x, y]) => `${(x * 10).toFixed(1)} ${(y * 3).toFixed(1)}`).join('L') + 'Z';
const noon = yPct(12);
const KEYS = [
  { w: 'People', href: '#people', N: doy(3, 20), cls: 'br' },
  { w: 'Insights', href: '#insights', N: doy(6, 21), cls: 'c' },
  { w: 'Products', href: '#products', N: doy(9, 22), cls: 'bl' },
  { w: 'About us', href: '#about', N: doy(12, 21), cls: 'c2' },
];
const keys = KEYS.map((k) => `<a class="key ${k.cls}" href="${k.href}" style="--x:${xPct(k.N).toFixed(2)}%;--yf:${(yPct(dayLen(k.N)) / 100).toFixed(4)}"><i class="pt"></i><span class="w">${k.w}</span></a>`).join('');
const months = 'JFMAMJJASOND'.split('').map((m, i) => `<span style="left:${xPct(doy(i + 1, 15)).toFixed(2)}%">${m}</span>`).join('');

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

/* ---------- figures, drawn in the stroke of the curve (hairline, dots, one accent) ---------- */
const r1 = (v) => Math.round(v * 10) / 10;
const figActuary = () => { // a run-off triangle: what is known is filled, what is to be estimated is open, the next number is the accent
  const n = 7, sp = 27, x0 = 69, y0 = 22; let s = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = i + j, x = x0 + j * sp, y = y0 + i * sp, acc = i === 1 && j === n - 1;
    s += `<circle class="${acc ? 'a' : k <= n - 1 ? 'd' : 'o'}" cx="${x}" cy="${y}" r="${acc ? 4.2 : 3}" style="--i:${k}"/>`;
  }
  s += `<path class="l dash fade" d="M${x0 + 6.5 * sp + 9} ${y0 - 9}L${x0 - 9} ${y0 + 6.5 * sp + 9}"/>`;
  return s;
};
const figPricing = () => { // a bell curve with its quantiles; the tail is the band of the hero curve
  const y = (x) => 172 - 128 * Math.exp(-((x - 150) ** 2) / (2 * 48 * 48)), xs = []; for (let x = 20; x <= 280; x += 4) xs.push(x);
  const curve = 'M' + xs.map((x) => `${x} ${r1(y(x))}`).join('L');
  const tail = 'M229 172L' + xs.filter((x) => x >= 229).map((x) => `${x} ${r1(y(x))}`).join('L') + 'L280 172Z';
  return `<path class="band fade" d="${tail}"/><path class="l ax" d="M20 172H280"/><path class="l dash fade" d="M71 172V${r1(y(71))}M150 172V${r1(y(150))}M229 172V${r1(y(229))}"/><path class="l" pathLength="1" d="${curve}"/><circle class="a" cx="229" cy="${r1(y(229))}" r="4.2" style="--i:9"/>`;
};
const figData = () => { // sources, a pipeline into a warehouse, outputs
  let s = ''; const src = [36, 76, 116, 156], out = [50, 100, 150];
  src.forEach((y, i) => { s += `<path class="l" pathLength="1" d="M31 ${y}C92 ${y} 100 100 134 100"/><circle class="o" cx="26" cy="${y}" r="5" style="--i:${i}"/>`; });
  out.forEach((y, i) => { s += `<path class="l" pathLength="1" d="M166 100C212 100 222 ${y} 266 ${y}"/><circle class="d" cx="272" cy="${y}" r="4.4" style="--i:${6 + i}"/>`; });
  s += `<rect class="l" x="134" y="76" width="32" height="48" rx="2"/><circle class="a" cx="150" cy="100" r="4.2" style="--i:5"/>`;
  return s;
};
const figConsulting = () => { // a plan: rows that start and end, one milestone
  const rows = [[28, 120], [64, 168], [100, 216], [136, 254], [172, 276]]; let s = '';
  rows.forEach(([a, b], i) => { const y = 34 + i * 30; s += `<path class="l" pathLength="1" d="M${a} ${y}H${b}" style="--i:${i}"/><circle class="o" cx="${a}" cy="${y}" r="3.6" style="--i:${i}"/><circle class="${i === 2 ? 'a' : 'd'}" cx="${b}" cy="${y}" r="${i === 2 ? 4.4 : 3.6}" style="--i:${i + 3}"/>`; });
  return s + `<path class="l dash fade" d="M164 14V176"/>`;
};
const figVentures = () => { // a Galton board: pegs, a falling idea, a pile that takes the shape of a bell
  let s = '';
  for (let r = 0; r < 7; r++) for (let k = 0; k < r + 2; k++) s += `<circle class="d peg" cx="${150 + (k - (r + 1) / 2) * 26}" cy="${18 + r * 17}" r="1.7" style="--i:${r}"/>`;
  const h = [1, 2, 4, 6, 4, 2, 1];
  h.forEach((n, b) => { for (let t = 0; t < n; t++) s += `<circle class="d" cx="${150 + (b - 3) * 26}" cy="${188 - t * 8}" r="3" style="--i:${6 + b + t}"/>`; });
  s += `<path class="l dash fade" d="M150 4L137 35L150 52L163 69L150 86L163 103L176 120L176 146"/><circle class="a" cx="176" cy="156" r="4.2" style="--i:13"/>`;
  return s;
};
const FIGS = { actuary: figActuary, pricing: figPricing, 'data-platforms': figData, consulting: figConsulting, 'business-development': figVentures };
const fig = (id) => `<figure class="fg" aria-hidden="true"><svg viewBox="0 0 300 200">${FIGS[id]()}</svg></figure>`;

/* ---------- the ground and the ink, from the sun's elevation (script, one function) ---------- */
const SKY = `<script>(function(){
var LAT=${LAT},LON=10.7522,R=Math.PI/180;
function elev(t){var jd=t/864e5+2440587.5,n=jd-2451545,L=(280.46+.9856474*n)%360,g=((357.528+.9856003*n)%360)*R,lam=(L+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-4e-7*n)*R,dec=Math.asin(Math.sin(e)*Math.sin(lam)),ra=Math.atan2(Math.cos(e)*Math.sin(lam),Math.cos(lam)),gm=(18.697374558+24.06570982441908*n)%24,lst=((gm*15+LON)%360)*R,ha=lst-ra;return Math.asin(Math.sin(LAT*R)*Math.sin(dec)+Math.cos(LAT*R)*Math.cos(dec)*Math.cos(ha))/R;}
function mix(a,b,t){return a.map(function(v,i){return Math.round(v+(b[i]-v)*t);});}
/* the ground by sun elevation: a deep night, a dusk that darkens to the horizon, then a jump to a pale day. The jump is on purpose: a ground of in-between luminance (about 0.18) gives neither the dark nor the pale ink 4.5:1, so the page passes through it only in the one second of the colour transition. */
var STOPS=[[-12,[9,17,38]],[-3,[22,36,72]],[-.01,[48,66,112]],[.01,[176,188,218]],[3,[214,223,239]],[9,[236,241,247]]];
var INK=[8,14,30],PALE=[236,242,250];
function ground(el){var i,a,b,t;if(el<=STOPS[0][0])return STOPS[0][1];for(i=1;i<STOPS.length;i++){if(el<=STOPS[i][0]){a=STOPS[i-1];b=STOPS[i];t=(el-a[0])/(b[0]-a[0]);t=t*t*(3-2*t);return mix(a[1],b[1],t);}}return STOPS[STOPS.length-1][1];}
function lum(c){var f=c.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);});return .2126*f[0]+.7152*f[1]+.0722*f[2];}
function ratio(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
/* the accent on a light ground: the first of three blues that reaches 4.6:1 */
function accent(bg){var c=[[3,97,148],[2,77,120],[1,55,90]],i;for(i=0;i<c.length;i++){if(ratio(c[i],bg)>=4.6)break;}i=Math.min(i,c.length-1);return css(c[i]);}
function css(c){return 'rgb('+c.join(',')+')';}
function paint(){
  var q=location.search.match(/[?&]at=([^&]+)/),d=q?new Date(decodeURIComponent(q[1])):new Date(),t=d.getTime(),el=elev(t);
  var bg=ground(el),ink=ratio(bg,INK)>=ratio(bg,PALE),fg=ink?INK:PALE,r=document.documentElement.style;
  r.setProperty('--bg',css(bg));r.setProperty('--fg',css(fg));
  r.setProperty('--mute','rgba('+fg.join(',')+',.72)');r.setProperty('--rule','rgba('+fg.join(',')+',.28)');
  r.setProperty('--acc',ink?accent(bg):'#7CC3EA');
  r.setProperty('--lg-ink',css(fg));r.setProperty('--lg-word',css(fg));
  r.colorScheme=ink?'light':'dark';
  var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',css(bg));
  window.__sky={t:t,el:el,d:d};
  document.dispatchEvent(new Event('sky'));
}
paint();setInterval(paint,6e4);document.addEventListener('visibilitychange',paint);
})();</script>`;

/* ---------- the dot for today (no text, only the dot) ---------- */
const TODAY = `document.addEventListener('sky',function(){
var s=window.__sky,m=document.getElementById('today');if(!m)return;
var d=s.d,jan=Date.UTC(d.getUTCFullYear(),0,0),N=Math.round((Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-jan)/864e5);
var R=Math.PI/180,dec=-Math.asin(.39779*Math.cos(R*(.98565*(N+10)+1.914*Math.sin(R*.98565*(N-2))))),c=(Math.sin(-.833*R)-Math.sin(${LAT}*R)*Math.sin(dec))/(Math.cos(${LAT}*R)*Math.cos(dec)),h=24/Math.PI*Math.acos(Math.max(-1,Math.min(1,c)));
m.style.setProperty('--x',(N/365*100).toFixed(2)+'%');m.style.setProperty('--yf',((100-(h-${Y0})/${Y1 - Y0}*100)/100).toFixed(4));
m.hidden=false;});if(window.__sky)document.dispatchEvent(new Event('sky'));`;

const CSS = `
@font-face{font-family:"Newsreader";src:url(${FONT('newsreader-latin-wght-normal.woff2')}) format("woff2");font-weight:200 800;font-style:normal;font-display:block}
@font-face{font-family:"Schibsted Grotesk";src:url(${FONT('schibsted-grotesk-latin-wght-normal.woff2')}) format("woff2");font-weight:400 900;font-style:normal;font-display:block}
:root{--bg:#ECF1F7;--fg:#08101E;--mute:rgba(8,14,30,.72);--rule:rgba(8,14,30,.28);--acc:#036194;--lg-ink:#08101E;--lg-word:#08101E;--lg-blue:#1B92D0;--lg-deep:#1B92D0;
  --gut:24px;--hdr:64px;--sans:"Schibsted Grotesk","Helvetica Neue",Arial,sans-serif;--serif:"Newsreader",Georgia,serif;
  color-scheme:light}
@media (min-width:760px){:root{--gut:40px;--hdr:72px}}
@media (min-width:1200px){:root{--gut:56px}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-padding-top:var(--hdr);accent-color:var(--acc);scrollbar-color:var(--mute) var(--bg)}
body{margin:0;min-height:100svh;background:var(--bg);color:var(--fg);font:400 15px/1.6 var(--sans);transition:background-color 1.2s,color 1.2s;overflow-x:clip;caret-color:var(--acc);text-wrap:pretty;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
ul,ol{margin:0;padding:0;list-style:none}
h1,h2,h3,p,figure{margin:0}
::selection{background:var(--acc);color:var(--bg)}
:focus-visible{outline:1.5px solid var(--acc);outline-offset:5px;border-radius:2px}
.logo{display:block;height:22px;aspect-ratio:5.349}
@media (min-width:760px){.logo{height:26px}}
.mute{color:var(--mute)}

/* the header: transparent on the hero, a hairline once it is stuck, marine over the closing section */
.hdr{position:sticky;top:0;z-index:30;container-type:scroll-state;container-name:hdr}
.hdr-in{position:relative;display:flex;align-items:center;justify-content:space-between;gap:1rem;height:var(--hdr);padding:0 var(--gut);background:var(--bg);color:var(--fg);border-bottom:1px solid transparent;transition:background-color 1.2s,border-color .3s,color .3s}
.hdr-in>*{flex-shrink:0;white-space:nowrap}
@container hdr scroll-state(stuck: top){.hdr-in{border-bottom-color:var(--rule)}}
.hdr.is-stuck .hdr-in{border-bottom-color:var(--rule)}
.hdr.over .hdr-in{--bg:#1E3363;--fg:#ECF2FA;--mute:rgba(236,242,250,.72);--rule:rgba(236,242,250,.28);--acc:#7CC3EA;--lg-ink:#ECF2FA;--lg-word:#ECF2FA;color-scheme:dark;transition:background-color .3s,border-color .3s,color .3s}
.site-nav{display:flex;align-items:center}
.menu{display:flex;align-items:center;gap:6px 26px;font-size:13px;letter-spacing:.03em;scroll-target-group:auto}
.menu a{display:inline-block;padding:.5rem 0;color:var(--mute);transition:color .2s}
.menu a:hover{color:var(--fg)}
.menu a:is(:target-current,.target-current),.menu a[aria-current=true]{color:var(--fg);text-decoration:underline;text-underline-offset:.5em;text-decoration-thickness:1px}
.hdr.is-wide.at-top .menu li:not(.gap) a{color:var(--mute);text-decoration:none}
.hdr.is-wide.at-top .menu li:not(.gap) a:hover{color:var(--fg)}
.menu .gap{margin-left:10px}
.menu .gap a{color:var(--fg);border:1px solid var(--rule);border-radius:999px;padding:.45rem 1rem;transition:background-color .2s,color .2s,border-color .2s}
.menu .gap a:hover,.menu .gap a:is(:target-current,.target-current),.menu .gap a[aria-current=true]{background:var(--fg);color:var(--bg);border-color:var(--fg);text-decoration:none}
.menu-btn{display:none;align-items:center;gap:.6rem;padding:.55rem .1rem;border:0;background:none;color:var(--fg);font:500 13px/1 var(--sans);letter-spacing:.04em;cursor:pointer}
.menu-btn svg{width:16px;height:16px}
.menu-btn:active{opacity:.6}
@supports selector(:popover-open){
  .menu-btn{display:inline-flex}
  .hdr.is-wide .menu-btn{display:none}
  .hdr:not(.is-wide) .menu{position:fixed;inset:var(--hdr) var(--gut) auto auto;margin:0;inline-size:min(86vw,22rem);max-inline-size:calc(100vw - 2 * var(--gut));padding:10px 24px 22px;flex-direction:column;align-items:stretch;gap:0;background:var(--bg);color:var(--fg);border:1px solid var(--rule);border-radius:2px;box-shadow:0 22px 44px -26px rgba(8,14,30,.45);font:300 28px/1.2 var(--serif);letter-spacing:-.005em}
  .hdr:not(.is-wide) .menu li{border-top:1px solid var(--rule)}
  .hdr:not(.is-wide) .menu li:first-child{border-top:0}
  .hdr:not(.is-wide) .menu a{display:block;padding:.62rem 0;color:var(--fg)}
  .hdr:not(.is-wide) .menu a[aria-current=true]{color:var(--acc);text-decoration:none}
  .hdr:not(.is-wide) .menu .gap{margin:0}
  .hdr:not(.is-wide) .menu .gap a{border:0;border-radius:0;padding:.62rem 0}
  .hdr:not(.is-wide) .menu .gap a:hover{background:none;color:var(--acc)}
  .hdr:not(.is-wide) .menu:not(:popover-open){display:none}
  .hdr:not(.is-wide) .menu .gap a:is(:hover,:target-current,.target-current,[aria-current=true]){background:none;color:var(--acc);border:0}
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

/* hero */
.hero{min-height:calc(100svh - var(--hdr) - 28px);display:flex;flex-direction:column}
.lede{padding:clamp(24px,7vh,80px) var(--gut) 0}
h1{font:300 38px/1.04 var(--serif);letter-spacing:-.022em;text-wrap:balance;max-width:14ch}
.lede-row{display:flex;flex-wrap:wrap;justify-content:space-between;gap:14px 40px;margin-top:20px}
.areas{display:flex;flex-wrap:wrap;gap:.2rem 1.5rem;font-size:12.5px;letter-spacing:.05em;color:var(--mute)}
.areas a{padding:.3rem 0;transition:color .2s}
.areas a:hover{color:var(--fg);text-decoration:underline;text-underline-offset:.4em;text-decoration-thickness:1px}
.side{max-width:40ch;color:var(--mute);font-size:15px}
@media (min-width:760px){h1{font-size:56px;max-width:none}}
@media (min-width:1100px){h1{font-size:72px}}
@media (min-width:1500px){h1{font-size:84px}}
.plot{position:relative;flex:1;min-height:320px;margin:clamp(20px,5vh,56px) var(--gut) 28px}
.plot svg{position:absolute;inset:0;width:100%;height:calc(100% - 26px);overflow:visible}
.plot .curve{fill:none;stroke:var(--fg);stroke-width:1.4;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}
.plot .ref{stroke:var(--rule);stroke-width:1;stroke-dasharray:2 5;vector-effect:non-scaling-stroke}
.plot .ax{stroke:var(--rule);stroke-width:1;vector-effect:non-scaling-stroke}
.plot .band{fill:var(--fg);opacity:.06;stroke:none}
.plot .twl{fill:none;stroke:var(--fg);stroke-width:1;stroke-dasharray:1 4;stroke-linecap:round;vector-effect:non-scaling-stroke;opacity:.75}
.plot .mo{position:absolute;left:0;right:0;bottom:0;height:22px;font-size:12px;color:var(--mute);letter-spacing:.06em}
.plot .mo span{position:absolute;transform:translateX(-50%)}
.key{position:absolute;left:var(--x);top:calc((100% - 26px) * var(--yf));display:block;white-space:nowrap}
.key .pt{position:absolute;left:0;top:0;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:var(--bg);border:1.4px solid var(--fg);transition:background-color .25s,transform .25s,border-color .25s}
.key .w{position:absolute;bottom:14px;font:300 19px/1 var(--serif);letter-spacing:-.005em;color:var(--fg);transition:color .25s;padding:6px 0}
.key.br .w{bottom:auto;top:8px;left:8px}.key.bl .w{bottom:auto;top:8px;right:8px}.key.c .w{left:0;transform:translateX(-50%)}.key.c2 .w{bottom:auto;top:10px;left:0;transform:translateX(-72%)}
@media (min-width:760px){.key .w{font-size:24px}}
.key:hover .pt,.key:focus-visible .pt{background:var(--acc);border-color:var(--acc);transform:scale(1.6)}
.key:hover .w,.key:focus-visible .w{color:var(--acc)}
#today{position:absolute;left:var(--x);top:calc((100% - 26px) * var(--yf));pointer-events:none}
#today .pt{position:absolute;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:var(--acc)}
#today .pt::after{content:"";position:absolute;inset:-7px;border-radius:50%;border:1px solid var(--acc);opacity:.55}
@media (prefers-reduced-motion:no-preference){.plot svg{clip-path:inset(-10px 100% -10px 0);animation:draw 2.8s cubic-bezier(.22,.7,.3,1) .2s forwards}@keyframes draw{to{clip-path:inset(-10px -10px -10px 0)}}}

/* sections: a hairline with a dot, like a point on the curve */
.sec{position:relative;margin:0 var(--gut);border-top:1px solid var(--rule);padding:56px 0 72px}
@media (min-width:760px){.sec{padding:72px 0 104px}}
@media (min-width:1200px){.sec{padding:88px 0 132px}}
.sec::before{content:"";position:absolute;left:0;top:-5px;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:var(--bg);border:1.4px solid var(--fg);transition:background-color .3s,border-color .3s}
.sec.here::before{background:var(--acc);border-color:var(--acc)}
.sec:focus{outline:0}
.head{display:grid;gap:18px;margin-bottom:48px}
h2.lab{font:300 22px/1.2 var(--serif);letter-spacing:-.005em}
.lead{font:300 30px/1.12 var(--serif);letter-spacing:-.016em;text-wrap:balance}
@media (min-width:760px){.lead{font-size:44px}}
@media (min-width:1100px){.head{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;margin-bottom:72px}h2.lab{grid-column:1/4;font-size:24px}.lead{grid-column:4/-1;font-size:52px;max-width:19ch}}

/* people */
.al{position:relative;height:60px;margin:0 0 48px}
.al::before{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:var(--fg)}
.al li{position:absolute;left:var(--x);top:50%;transform:translate(-50%,-50%)}
.al .dot{display:block;position:relative;width:7px;height:7px;margin:10px 3px;border-radius:50%;background:var(--fg);transition:background-color .25s,transform .25s}
.al .open .dot{background:var(--bg);box-shadow:inset 0 0 0 1.2px var(--fg)}
.al a{display:block}
.al .tip{position:absolute;bottom:calc(100% - 2px);left:50%;transform:translateX(-50%);display:none;white-space:nowrap;padding:.35rem .7rem;background:var(--bg);border:1px solid var(--rule);font-size:12.5px;z-index:2}
.al li.on .dot,.al a:focus-visible .dot{background:var(--acc);transform:scale(1.5)}
.al .open.on .dot{box-shadow:inset 0 0 0 1.2px var(--acc)}
.al li.on .tip,.al a:focus-visible .tip{display:block}
@media (min-width:760px){.al{height:80px}.al .dot{width:11px;height:11px;margin:12px 4px}}
.names{columns:1;column-gap:40px;max-width:1100px;margin-left:auto}
.names li{break-inside:avoid;padding:.55rem 0;border-top:1px solid var(--rule);font:300 22px/1.2 var(--serif);letter-spacing:-.004em;transition:color .2s}
.names li.on{color:var(--acc)}
@media (min-width:640px){.names{columns:2}}
@media (min-width:1100px){.names{columns:3;margin-left:calc(25% + 6px);max-width:none}}
.more{display:inline-flex;align-items:center;gap:.5em;margin-top:34px;font-size:14px;color:var(--fg);padding:.4rem 0;border-bottom:1px solid var(--rule);transition:border-color .2s,color .2s}
.more svg{width:15px;height:15px;flex:none}
.more:hover{color:var(--acc);border-bottom-color:var(--acc)}
@media (min-width:1100px){.more{margin-left:calc(25% + 6px)}}

/* insights */
.area{display:grid;gap:22px;padding:34px 0 40px;border-top:1px solid var(--rule)}
.area:first-child{border-top:0;padding-top:0}
.area .nm{font:300 44px/1.02 var(--serif);letter-spacing:-.02em}
.area .one{font:300 21px/1.3 var(--serif);letter-spacing:-.005em;margin-bottom:14px}
.area .subs{display:grid;gap:.1rem;font-size:14px;color:var(--mute)}
.area .subs li{padding:.28rem 0;border-top:1px solid var(--rule)}
.fg{width:100%;max-width:300px;color:var(--fg)}
.fg svg{display:block;width:100%;height:auto;overflow:visible}
.fg .l{fill:none;stroke:var(--fg);stroke-width:1.2;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}
.fg .dash{stroke-dasharray:1.5 5;stroke-dashoffset:0}
.fg .ax{stroke:var(--rule)}
.fg .d{fill:var(--fg)}.fg .peg{opacity:.55}
.fg .o{fill:var(--bg);stroke:var(--fg);stroke-width:1.2;vector-effect:non-scaling-stroke}
.fg .a{fill:var(--acc)}
.fg .band{fill:var(--fg);opacity:.08;stroke:none}
.fg .l[pathLength]{stroke-dasharray:1;stroke-dashoffset:0}
@media (min-width:900px){.area{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:center;padding:44px 0 52px}.area .nm{grid-column:1/6;font-size:clamp(48px,5vw,72px)}.area .tx{grid-column:6/10}.area .fg{grid-column:10/-1;max-width:none}}

/* products */
.steps{position:relative;display:flex;justify-content:space-between;max-width:520px;margin:0 0 64px;padding-top:30px;font:300 20px/1 var(--serif)}
.steps::before{content:"";position:absolute;left:4px;right:4px;top:4.5px;height:1px;background:var(--fg)}
.steps li{position:relative}
.steps li::before{content:"";position:absolute;left:0;top:-30px;width:9px;height:9px;border-radius:50%;background:var(--bg);border:1.4px solid var(--fg)}
.steps li:last-child{text-align:right}.steps li:last-child::before{left:auto;right:0;background:var(--acc);border-color:var(--acc)}
.steps li:nth-child(2){position:absolute;left:50%;transform:translateX(-50%)}.steps li:nth-child(2)::before{left:50%;transform:translateX(-50%)}
.prods li{border-top:1px solid var(--rule)}
.prods li:last-child{border-bottom:1px solid var(--rule)}
.prods .p{display:flex;align-items:center;gap:20px;padding:18px 0;font:300 52px/1 var(--serif);letter-spacing:-.025em;transition:color .25s,padding-left .35s cubic-bezier(.2,.7,.2,1)}
.prods .p i{flex:none;width:14px;height:14px;border-radius:50%;border:1.4px solid var(--fg);transition:background-color .25s,border-color .25s,transform .25s}
.prods li:hover .p{color:var(--acc);padding-left:14px}
.prods li:hover .p i{background:var(--acc);border-color:var(--acc);transform:scale(1.25)}
@media (min-width:760px){.prods .p{font-size:84px;padding:22px 0;gap:30px}.prods .p i{width:18px;height:18px}}
@media (min-width:1100px){.prods .p{font-size:clamp(84px,9.5vw,148px);padding:26px 0}}

/* about */
.cols{display:grid;gap:28px;margin-bottom:72px}
.cols h3{font:500 12.5px/1.4 var(--sans);letter-spacing:.08em;color:var(--mute);margin-bottom:.7rem}
.cols p{max-width:36ch;font-size:15.5px}
.cols p+p{margin-top:.8rem}
@media (min-width:900px){.cols{grid-template-columns:repeat(3,minmax(0,1fr));gap:40px}}
.th li{display:grid;gap:6px;padding:22px 0;border-top:1px solid var(--rule)}
.th li:last-child{border-bottom:1px solid var(--rule)}
.th .k{font-size:12.5px;letter-spacing:.08em;color:var(--mute)}
.th .s{font:300 28px/1.14 var(--serif);letter-spacing:-.014em;text-wrap:balance}
@media (min-width:760px){.th li{grid-template-columns:minmax(110px,1fr) 5fr;gap:24px;align-items:baseline;padding:28px 0}.th .s{font-size:40px}}
@media (min-width:1100px){.th .s{font-size:46px}}
@media (min-width:1500px){.th .s{font-size:52px}}
@media (min-width:1100px){.th li{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}.th .k{grid-column:1/4}.th .s{grid-column:4/-1}}

/* join: the closing section, on the marine of the brand */
.inv{--bg:#1E3363;--fg:#ECF2FA;--mute:rgba(236,242,250,.72);--rule:rgba(236,242,250,.28);--acc:#7CC3EA;--lg-ink:#ECF2FA;--lg-word:#ECF2FA;--lg-deep:#1B92D0;color-scheme:dark;background:var(--bg);color:var(--fg);transition:none}
.sec.inv{margin:0;border-top:0}
.sec.inv::before{display:none}
.join{padding:64px var(--gut) 28px}
@media (min-width:760px){.join{padding-top:96px}}
@media (min-width:1200px){.join{padding-top:128px}}
.join h2.big{font:300 52px/.98 var(--serif);letter-spacing:-.03em;text-wrap:balance}
@media (min-width:760px){.join h2.big{font-size:104px}}
@media (min-width:1200px){.join h2.big{font-size:clamp(104px,10.4vw,168px)}}
.join .grid{display:grid;gap:44px;margin-top:48px}
.join .t{font:300 24px/1.32 var(--serif);max-width:24ch;margin-bottom:30px}
.btn{display:inline-flex;align-items:center;gap:.7em;padding:.95em 1.7em;border:1px solid var(--fg);border-radius:999px;color:var(--fg);font:500 14px/1 var(--sans);letter-spacing:.03em;transition:background-color .2s,color .2s,transform .15s}
.btn:hover{background:var(--fg);color:var(--bg)}
.btn:active{transform:scale(.97)}
.btn svg{width:15px;height:15px}
.roles li{border-top:1px solid var(--rule)}
.roles li:last-child{border-bottom:1px solid var(--rule)}
.roles a{display:flex;align-items:center;gap:18px;padding:17px 0;font:300 26px/1.1 var(--serif);letter-spacing:-.01em;transition:color .2s,padding-left .3s cubic-bezier(.2,.7,.2,1)}
.roles a::before{content:"";flex:none;width:11px;height:11px;border-radius:50%;box-shadow:inset 0 0 0 1.2px var(--fg);transition:background-color .2s,box-shadow .2s}
.roles .arr svg{display:block;width:18px;height:18px}
.roles .arr{margin-left:auto;opacity:0;transition:opacity .2s,translate .2s;translate:-6px 0}
.roles a:hover{color:var(--acc);padding-left:8px}
.roles a:hover::before{background:var(--acc);box-shadow:inset 0 0 0 1.2px var(--acc)}
.roles a:hover .arr{opacity:1;translate:0 0}
.roles a:focus-visible .arr{opacity:1;translate:0 0}
.facts{display:grid;gap:22px;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:68px;font-size:14.5px}
.facts h3{font:500 12.5px/1.4 var(--sans);letter-spacing:.08em;color:var(--mute);margin-bottom:.4rem}
.facts a{border-bottom:1px solid var(--rule);transition:border-color .2s,color .2s}
.facts a:hover{color:var(--acc);border-bottom-color:var(--acc)}
.base{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px;margin-top:72px;padding-top:26px;border-top:1px solid var(--rule);font-size:13px;color:var(--mute)}
.base .logo{height:24px}
.base nav{display:flex;flex-wrap:wrap;gap:.2rem 22px}
.base nav a{padding:.4rem 0;transition:color .2s}
.base nav a:hover{color:var(--fg)}
@media (min-width:760px){.facts{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media (min-width:1100px){.join .grid{grid-template-columns:5fr 7fr;gap:80px;margin-top:72px}.roles a{font-size:32px;padding:20px 0}}

/* motion: only where the browser can drive it from the scroll, and only without a reduced-motion preference */
@media (prefers-reduced-motion:no-preference){
  @supports ((animation-timeline: view()) and (animation-range: entry)){
    @keyframes rv{from{opacity:0;translate:0 28px}}
    @keyframes dim{from{opacity:.28}}
    @keyframes drawon{from{stroke-dashoffset:1}}
    @keyframes fadeon{from{opacity:0}}
    @keyframes pop{from{opacity:0;scale:.2}}
    .rv{animation:rv auto cubic-bezier(.2,.7,.2,1) both;animation-timeline:view();animation-range:entry 0% entry 60%}
    .th .s{animation:dim auto linear both;animation-timeline:view();animation-range:entry 10% entry 70%}
    .fg{view-timeline:--fig block}
    .fg .l[pathLength]{animation:drawon auto linear both;animation-timeline:--fig;animation-range:entry 12% entry 80%}
    .fg .fade{animation:fadeon auto linear both;animation-timeline:--fig;animation-range:entry 40% entry 90%}
    .fg circle{transform-box:fill-box;transform-origin:center;animation:pop auto cubic-bezier(.2,.7,.2,1) both;animation-timeline:--fig;animation-range:entry calc(6% + var(--i,0) * 1.6%) entry calc(36% + var(--i,0) * 1.6%)}
    .al{view-timeline:--al block}
    .al .dot{animation:pop auto cubic-bezier(.2,.7,.2,1) both;animation-timeline:--al;animation-range:entry calc(var(--i,0) * 1.3%) entry calc(34% + var(--i,0) * 1.3%)}
  }
  /* where view() timelines are missing: one class from an observer */
  .js-rv .rv{opacity:0;translate:0 24px;transition:opacity .7s cubic-bezier(.2,.7,.2,1),translate .7s cubic-bezier(.2,.7,.2,1)}
  .js-rv .rv.in{opacity:1;translate:0 0}
}
@media (forced-colors:active){.sec::before,.key .pt{border-color:CanvasText;background:Canvas}}
`;

const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.2L12.3 8l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const MENU = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h12M2 11h12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';

const n = PEOPLE.length, OPEN = ROLES.length, TOT = n + OPEN;
const dotX = (i) => (2 + (i / (TOT - 1)) * 96).toFixed(2);
const dots = PEOPLE.map((p, i) => `<li data-i="${i}" style="--x:${dotX(i)}%;--i:${i}"><a href="#people" tabindex="-1"><span class="dot"></span><span class="tip">${p}</span></a></li>`).join('')
  + ROLES.map((r, i) => `<li class="open" style="--x:${dotX(n + i)}%;--i:${n + i}"><a href="#join" tabindex="-1"><span class="dot"></span><span class="tip">Open role</span></a></li>`).join('');

const NAV = [['People', 'people'], ['Insights', 'insights'], ['Products', 'products'], ['About us', 'about']];

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Analytika – Oslo-lys, landing page</title>
<meta name="description" content="Analytika AS: actuaries, pricing specialists, data engineers and consultants in Oslo.">
<meta name="theme-color" content="#ECF1F7"><meta name="color-scheme" content="light dark">
${SKY}<style>${CSS}</style></head><body>${logoDefs}
<div id="sentinel" aria-hidden="true" style="position:absolute;top:0;left:0;width:1px;height:2px"></div>
<header class="hdr" id="hdr"><div class="hdr-in" id="hdrin">
<a href="#top" aria-label="Analytika, top of the page">${LOGO}</a>
<nav class="site-nav" aria-label="Primary">
<button class="menu-btn" type="button" popovertarget="menu" aria-controls="menu">${MENU}<span>Menu</span></button>
<ul id="menu" class="menu" popover="auto">${NAV.map(([w, id]) => `<li><a href="#${id}">${w}</a></li>`).join('')}<li class="gap"><a href="#join">Join us</a></li></ul>
</nav></div></header>

<main id="top">
<section class="hero" aria-label="Analytika">
<div class="lede"><h1>Consulting. Business development.</h1>
<div class="lede-row"><p class="areas">${AREAS.map((a) => `<a href="#${a.id}">${a.n}</a>`).join('')}</p><p class="side">We work for the insurers of Norway, and some abroad.</p></div></div>
<div class="plot">
<svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="band" d="${band}"/><path class="ref" d="M0 ${(noon * 3).toFixed(1)}H1000"/><path class="twl" d="${twPath}"/><path class="ax" d="M0 300H1000"/><path class="curve" d="${path}"/></svg>
${keys}
<span id="today" hidden aria-hidden="true"><i class="pt"></i></span>
<div class="mo" aria-hidden="true">${months}</div>
</div>
</section>

<section class="sec" id="people" tabindex="-1" aria-labelledby="h-people">
<div class="head"><h2 class="lab" id="h-people">People</h2><p class="lead rv">Actuaries, pricing specialists, data engineers and consultants.</p></div>
<ol class="al" aria-hidden="true">${dots}</ol>
<ul class="names">${PEOPLE.map((p, i) => `<li data-i="${i}">${p}</li>`).join('')}</ul>
<a class="more" href="#join">Open roles ${ARROW}</a>
</section>

<section class="sec" id="insights" tabindex="-1" aria-labelledby="h-insights">
<div class="head"><h2 class="lab" id="h-insights">Insights</h2><p class="lead rv">Five areas, one firm.</p></div>
<div class="areas-list">${AREAS.map((a) => `<article class="area" id="${a.id}" tabindex="-1"><h3 class="nm">${a.n}</h3><div class="tx"><p class="one">${a.one}</p><ul class="subs">${a.lines.map((l) => `<li>${l}</li>`).join('')}</ul></div>${fig(a.id)}</article>`).join('')}</div>
</section>

<section class="sec" id="products" tabindex="-1" aria-labelledby="h-products">
<div class="head"><h2 class="lab" id="h-products">Products</h2><p class="lead rv">Analytika Ventures: new ideas, funded and built.</p></div>
<ol class="steps rv" aria-label="From idea to product"><li>Idea</li><li>Funded</li><li>Built</li></ol>
<ul class="prods">${PRODUCTS.map((p) => `<li class="rv"><div class="p"><i></i><span>${p}</span></div></li>`).join('')}</ul>
</section>

<section class="sec" id="about" tabindex="-1" aria-labelledby="h-about">
<div class="head"><h2 class="lab" id="h-about">About us</h2><p class="lead rv">A firm started so that smart people would have a place to get better at what they love.</p></div>
<div class="cols rv"><div><h3>Analytika AS</h3><p>Oslo. A firm that does actuarial, pricing, data and project work for insurers.</p></div><div><h3>How we work</h3><p>Plainly. We say what we mean, build before we describe, and back the ideas our people believe in.</p></div><div><h3>Who we work for</h3><p>The insurers of Norway, and some abroad. We do not list them. They know who they are.</p></div></div>
<ul class="th">${THESES.map(([k, s]) => `<li><span class="k">${k}</span><p class="s">${s}</p></li>`).join('')}</ul>
</section>

<section class="sec inv join" id="join" tabindex="-1" aria-labelledby="h-join">
<h2 class="big rv" id="h-join">Want to join us?</h2>
<div class="grid">
<div><p class="t">If you are good at what you do, we want to hear from you.</p><a class="btn" href="mailto:${MAIL}">Write to us ${ARROW}</a></div>
<ul class="roles">${ROLES.map((r) => `<li><a href="mailto:${MAIL}?subject=${encodeURIComponent(r)}"><span>${r}</span><span class="arr">${ARROW}</span></a></li>`).join('')}</ul>
</div>
<div class="facts"><div><h3>We are</h3><p>Actuaries, pricing specialists, data engineers and consultants</p></div><div><h3>Where</h3><p>Parkveien 41B<br>0258 Oslo</p></div><div><h3>Areas</h3><p>${AREAS.map((a) => a.n).join('<br>')}</p></div><div><h3>Contact</h3><p><a href="mailto:${MAIL}">${MAIL}</a></p></div></div>
<div class="base"><a href="#top" aria-label="Analytika, top of the page">${LOGO}</a><nav aria-label="Footer">${NAV.map(([w, id]) => `<a href="#${id}">${w}</a>`).join('')}</nav><small>© Analytika AS</small></div>
</section>
</main>

<script>(function(){
${TODAY}
var hdr=document.getElementById('hdr'),inn=document.getElementById('hdrin'),menu=document.getElementById('menu');
/* the navbar guide: inline when the row fits, a popover menu when it does not; one function from the observers */
function layout(){
  var was=menu.matches&&menu.matches(':popover-open');
  hdr.classList.add('is-measuring');menu.removeAttribute('popover');hdr.classList.add('is-wide');
  var fits=inn.scrollWidth<=inn.clientWidth+1;
  if(!fits){hdr.classList.remove('is-wide');menu.setAttribute('popover','auto');if(was&&menu.showPopover)try{menu.showPopover();}catch(e){}}
  requestAnimationFrame(function(){hdr.classList.remove('is-measuring');});
}
layout();
if('ResizeObserver' in window){new ResizeObserver(layout).observe(document.body);}
addEventListener('resize',layout);
[].forEach.call(menu.querySelectorAll('a'),function(a){a.addEventListener('click',function(){if(!hdr.classList.contains('is-wide')&&menu.hidePopover)try{menu.hidePopover();}catch(e){}});});
/* state-aware sticky header: scroll-state(stuck: top) where it exists, a sentinel where it does not */
if(!CSS.supports('container-type: scroll-state')){var st=new IntersectionObserver(function(es){hdr.classList.toggle('is-stuck',!es[0].isIntersecting);});st.observe(document.getElementById('sentinel'));}
/* scrollspy: native :target-current where it exists, aria-current from the same observer everywhere (the guide); the dot of the section in view turns to the accent */
var secs=[].slice.call(document.querySelectorAll('main .sec')),links=[].slice.call(menu.querySelectorAll('a')),native=CSS.supports('scroll-target-group: auto');
function mark(id){links.forEach(function(a){var on=a.getAttribute('href')==='#'+id;if(!native)a.classList.toggle('target-current',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});secs.forEach(function(s){s.classList.toggle('here',s.id===id);});}
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)mark(e.target.id);});},{rootMargin:'-45% 0px -50% 0px',threshold:0});secs.forEach(function(s){spy.observe(s);});
var hero=document.querySelector('.hero');
new IntersectionObserver(function(es){var top=es[0].isIntersecting;hdr.classList.toggle('at-top',top);if(top){links.forEach(function(a){a.removeAttribute('aria-current');a.classList.remove('target-current');});secs.forEach(function(s){s.classList.remove('here');});}},{rootMargin:'-40% 0px -40% 0px'}).observe(hero);
/* the header turns marine over the closing section */
var join=document.getElementById('join');
new IntersectionObserver(function(es){hdr.classList.toggle('over',es[0].boundingClientRect.top<parseFloat(getComputedStyle(inn).height)&&es[0].isIntersecting);},{rootMargin:'0px 0px -'+(Math.max(0,innerHeight-80))+'px 0px'}).observe(join);
/* the dots and the names answer each other */
var dots=[].slice.call(document.querySelectorAll('.al li')),names=[].slice.call(document.querySelectorAll('.names li'));
function tie(i,on){if(dots[i])dots[i].classList.toggle('on',on);if(names[i])names[i].classList.toggle('on',on);}
names.forEach(function(li,i){li.addEventListener('pointerenter',function(){tie(i,true);});li.addEventListener('pointerleave',function(){tie(i,false);});});
dots.forEach(function(li,i){li.addEventListener('pointerenter',function(){tie(i,true);});li.addEventListener('pointerleave',function(){tie(i,false);});});
/* reveals where view() timelines are missing */
var view=CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
if(!view&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-rv');var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});},{threshold:.15});[].forEach.call(document.querySelectorAll('.rv'),function(el){ro.observe(el);});}
})();</script>
</body></html>`;

write('forside-oslo.html', html);
