/* The pictures of the site: halftone portraits made from the names (placeholders for photographs), the five loops that stand for the areas
   (a triangle of dots that fills, a curve that draws itself, a flow, a set of bars, a Galton board with a falling ball) and the Galton board itself.
   Taken from round 20 (explore-r20-sveitsisk.mjs). KEYFRAMES collects the @keyframes of the falling balls; the build writes them into the stylesheet. */
/* ---------- pictures ---------- */
export const r1 = (v) => Math.round(v * 10) / 10;
export const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
export const mulberry = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export function halftone(name) {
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
export const figActuary = () => { const n = 7, sp = 27, x0 = 69, y0 = 22; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = i + j, acc = i === 1 && j === n - 1; s += `<circle class="${acc ? 'a' : k <= n - 1 ? 'd' : 'o'} dot" cx="${x0 + j * sp}" cy="${y0 + i * sp}" r="${acc ? 4.8 : 3.6}" style="--k:${k}"/>`; } return s + `<path class="l dash" d="M${x0 + 6.5 * sp + 9} ${y0 - 9}L${x0 - 9} ${y0 + 6.5 * sp + 9}"/>`; };
export const figPricing = () => { const y = (x) => 172 - 128 * Math.exp(-((x - 150) ** 2) / (2 * 48 * 48)), xs = []; for (let x = 20; x <= 280; x += 4) xs.push(x); return `<path class="band fade" d="M229 172L${xs.filter((x) => x >= 229).map((x) => `${x} ${r1(y(x))}`).join('L')}L280 172Z"/><path class="l ax" d="M20 172H280"/><path class="l dash drop" style="--k:0" d="M71 172V${r1(y(71))}"/><path class="l dash drop" style="--k:1" d="M150 172V${r1(y(150))}"/><path class="l dash drop" style="--k:2" d="M229 172V${r1(y(229))}"/><path class="l draw" pathLength="1" d="M${xs.map((x) => `${x} ${r1(y(x))}`).join('L')}"/><circle class="a pulse" cx="229" cy="${r1(y(229))}" r="5"/>`; };
export const figData = () => { let s = ''; [36, 76, 116, 156].forEach((y) => { s += `<path class="l flow" d="M31 ${y}C92 ${y} 100 100 134 100"/><circle class="o" cx="26" cy="${y}" r="5"/>`; }); [50, 100, 150].forEach((y, i) => { s += `<path class="l flow" d="M166 100C212 100 222 ${y} 266 ${y}"/><circle class="d pulse" style="--k:${i}" cx="272" cy="${y}" r="5"/>`; }); return s + `<rect class="l" x="134" y="76" width="32" height="48" rx="2"/><circle class="a pulse" cx="150" cy="100" r="5"/>`; };
export const figConsulting = () => { let s = ''; [[28, 120], [64, 168], [100, 216], [136, 254], [172, 276]].forEach(([a, b], i) => { const y = 34 + i * 30; s += `<path class="l draw bar" style="--k:${i}" pathLength="1" d="M${a} ${y}H${b}"/><circle class="o" cx="${a}" cy="${y}" r="4.2"/><circle class="${i === 2 ? 'a' : 'd'} dot" style="--k:${i + 2}" cx="${b}" cy="${y}" r="${i === 2 ? 5 : 4.2}"/>`; }); return s + `<path class="l dash" d="M164 14V176"/>`; };
export const KEYFRAMES = [];
export const galton = (seq, id) => {
  let s = ''; for (let r = 0; r < 7; r++) for (let k = 0; k < r + 2; k++) s += `<circle class="d peg" cx="${150 + (k - (r + 1) / 2) * 26}" cy="${18 + r * 17}" r="1.9"/>`;
  const heights = [1, 2, 4, 6, 4, 2, 1]; heights.forEach((n, b) => { for (let t = 0; t < n; t++) s += `<circle class="d" cx="${150 + (b - 3) * 26}" cy="${188 - t * 8}" r="3.4"/>`; });
  let g = 0; const pts = [[150, 4]]; for (let r = 0; r < 7; r++) { pts.push([r1(150 + (g - r / 2) * 26), 18 + r * 17]); if (r < 6 && seq[r] === 'R') g++; }
  const bx = 150 + (g - 3) * 26, by = 188 - 8 * heights[g]; pts.push([bx, by]);
  const times = [0, 8, 16, 24, 32, 40, 48, 56, 66];
  KEYFRAMES.push(`@keyframes fall${id}{${pts.map((p, i) => `${times[i]}%{transform:translate(${p[0]}px,${p[1]}px);opacity:${i === 0 ? 0 : 1};animation-timing-function:cubic-bezier(.45,0,.9,.6)}`).join('')}90%{transform:translate(${bx}px,${by}px);opacity:1}100%{transform:translate(${bx}px,${by}px);opacity:0}}`);
  return s + `<path class="l dash" d="M150 4L${pts.slice(1, -1).map((p) => p.join(' ')).join('L')}L${bx} ${by - 8}"/><circle class="a ball" style="animation-name:fall${id}" r="5.2" cx="0" cy="0"/>`;
};
export const figSvg = (inner) => `<svg viewBox="0 0 300 200" aria-hidden="true" focusable="false">${inner}</svg>`;

