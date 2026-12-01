/* Builds the new Analytika site into ../../site/ : static HTML, one stylesheet, one script, the fonts and the photographs of the front page.
   No dependencies. Run:  node tools/site/build.mjs   (after  python3 tools/site/images.py  for the images).
   Pages: the front, People (+ one page for each of the 25 people), Insights (+ one page for each of the five areas), Products, Join us (+ the four roles and Trondheim),
   About us, Contact, 404, sitemap.xml and robots.txt. The content is in content.mjs; the look is in src/site.css and src/site.js. */
import { mkdirSync, writeFileSync, readFileSync, copyFileSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { logoDefs, logoWordDef, WORD_ASPECT } from '../lib.mjs';
import { halftone, mulberry, hash, figSvg, KEYFRAMES, galton, figActuary } from './figs.mjs';
import { SITE, AREAS, PRODUCTS, PEOPLE, PARTNERS, PHONE, ROLES, TRONDHEIM, OFFER, CULTURE, WORDS, person } from './content.mjs';

const ROOT = new URL('../../site/', import.meta.url);
const SRC = new URL('./src/', import.meta.url);
const ASSETS = new URL('../../assets/', import.meta.url);
const out = (p, data) => { const u = new URL(p, ROOT); mkdirSync(new URL('./', u), { recursive: true }); writeFileSync(u, data); };

/* ---------- small helpers ---------- */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const up = (path) => '../'.repeat(path.split('/').length - 1);
const roll = (text) => {
  const letters = [...text].map((c, i) => `<i style="--i:${i}">${c === ' ' ? '&nbsp;' : esc(c)}</i>`).join('');
  return `<span class="roll"><span class="t" aria-hidden="true">${letters}</span><span class="t s" aria-hidden="true">${letters}</span><span class="sr">${esc(text)}</span></span>`;
};
const ln = (text, i = 0, extra = '') => `<span class="ln${extra ? ' ' + extra : ''}" style="--i:${i}">${esc(text)}</span>`;
const areaOf = (id) => AREAS.find((a) => a.id === id);
const hasPhoto = (slug) => existsSync(new URL(`people/${slug}.jpg`, ASSETS));
const portrait = (p, base, alt = '') => (hasPhoto(p.slug) ? `<img src="${base}assets/people/${p.slug}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async">` : halftone(p.name));

/* the dots of the mark, inlined so that each dot can come in on its own */
const markInner = logoDefs.match(/<symbol id="lg-mark" viewBox="([^"]+)">([\s\S]*?)<\/symbol>/);
const MARK_VB = markInner[1].split(' ').map(Number);
let dotIndex = 0;
const MARK_DOTS = markInner[2].replace(/<path style="([^"]*)"/g, (m, st) => `<path class="dp" style="--i:${dotIndex++};${st}"`);
const mark = () => { const [x0, y0, w, h] = MARK_VB; return `<svg class="mark" viewBox="${x0} ${y0} ${w} ${h}" aria-hidden="true" focusable="false" style="aspect-ratio:${w}/${h}"><polygon class="blob" points="${x0},${y0} ${x0 + w},${y0} ${x0 + w},${y0} ${x0},${y0}" data-x0="${x0}" data-y0="${y0}" data-w="${w}" data-h="${h}"/><g class="dots">${MARK_DOTS}</g></svg>`; };

const NAV = [['People', 'people.html', 'people'], ['Insights', 'insights.html', 'insights'], ['Products', 'products.html', 'products'], ['About us', 'about.html', 'about']];
const MENU = [['Home', 'index.html', 'home'], ['People', 'people.html', 'people'], ['Insights', 'insights.html', 'insights'], ['Products', 'products.html', 'products'], ['About us', 'about.html', 'about'], ['Join us', 'join.html', 'join'], ['Contact', 'contact.html', 'contact']];
const WALL = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><filter id="goo" color-interpolation-filters="sRGB" x="-25%" y="-25%" width="150%" height="150%"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"/></filter></defs></svg>';
const MAIL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3.5 6.5l8.5 7 8.5-7"/></svg>';
const COPY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/></svg>';
const PIN_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0113 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>';
const MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Parkveien+41B+0258+Oslo';
const visual = (inner, card, cls = 'fig') => `<div class="${cls} visual" style="--tb:${card.bg};--tf:${card.fg};--ta:${card.acc}">${figSvg(inner)}</div>`;

/* a wide cut of the fjord between the parts of a page (decorative: an empty alt) */
const band = (b, pos = '50% 60%', zoom = 1, origin = '50% 50%') => { const set = (ext) => [1280, 1920, 2880].map((w) => `${b}assets/img/hardanger-${w}.${ext} ${w}w`).join(', '); return `<div class="band" style="--bp:${pos};--bz:${zoom};--bo:${origin}" aria-hidden="true"><picture><source type="image/avif" srcset="${set('avif')}" sizes="100vw"><source type="image/webp" srcset="${set('webp')}" sizes="100vw"><img src="${b}assets/img/hardanger-1920.jpg" srcset="${set('jpg')}" sizes="100vw" width="2880" height="1526" alt="" loading="lazy" decoding="async"></picture></div>`; };

/* ---------- the shell of a page ---------- */
const FONTS = ['hanken-grotesk-latin-500-normal.woff2', 'hanken-grotesk-latin-700-normal.woff2'];
function page({ path, title, description, section, area, body, jsonld = [], og = 'assets/img/og.jpg', raw = false }) {
  const b = up(path), canon = `${SITE.origin}/${path === 'index.html' ? '' : path}`;
  const a = area ? areaOf(area) : null;
  const theme = a ? a.colour.bg : '#ffffff';
  const t = title === SITE.name ? SITE.name : `${title} – ${SITE.name}`;
  const nav = NAV.map(([n, h, k]) => `<a href="${b}${h}"${section === k ? ' aria-current="page"' : ''}>${n}</a>`).join('');
  const menu = MENU.map(([n, h, k]) => `<a href="${b}${h}"${section === k ? ' aria-current="page"' : ''}><span>${n}</span></a>`).join('');
  return `<!doctype html>
<html lang="${SITE.lang}"${a ? ` data-area="${a.id}"` : ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canon}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE.name}"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canon}"><meta property="og:image" content="${SITE.origin}/${og}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${b}assets/favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="${theme}"><meta name="color-scheme" content="light dark">
<script>document.documentElement.className='js'</script>
<link rel="stylesheet" href="${b}assets/site.css">
<link rel="expect" href="#main" blocking="render">
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('')}
</head><body>${logoDefs}${logoWordDef}${WALL}
<a class="skip" href="#main">Skip to the content</a>
<header class="top"><a class="brand" href="${b}index.html" aria-label="Analytika, the front page"><svg class="logo" role="img" aria-label="Analytika"><use href="#lg-full"/></svg></a>
<nav class="nav" aria-label="Main">${nav}</nav><a class="join" href="${b}join.html"${section === 'join' ? ' aria-current="page"' : ''}>${roll('Join us')}</a>
<button class="menu-btn" id="mbtn" type="button" popovertarget="menu" aria-expanded="false" aria-controls="menu">${roll('Menu')}</button></header>
<nav class="menu" id="menu" popover="auto" aria-label="Menu">${menu}</nav>
<button class="grid-btn" id="gridbtn" type="button" aria-pressed="false" aria-label="Show the grid"></button><div class="lines" id="lines" aria-hidden="true">${'<i></i>'.repeat(8)}</div>
${body}
<p class="toast" id="toast" role="status" aria-live="polite"></p>
<script src="${b}assets/site.js" defer></script>
</body></html>`;
}
const crumbs = (path, items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.origin}/${p}` })) });

const foot = (path) => {
  const b = up(path);
  const more = [...NAV.map(([n, h]) => [n, h]), ['Join us', 'join.html'], ['Contact', 'contact.html']].map(([n, h]) => `<a href="${b}${h}"><span class="ul">${n}</span></a>`).join('');
  return `<footer class="foot page"><div class="addr"><p class="p1">${SITE.address.join('<br>')}</p><a class="p1 mail" href="mailto:${SITE.mail}">${roll(SITE.mail)}</a></div>
<nav class="more" aria-label="Footer">${more}</nav>
<div class="word"><svg viewBox="0 0 ${WORD_ASPECT * 100} 100" role="img" aria-label="Analytika"><use href="#lg-word"/></svg></div>
<p class="small"><span>© ${SITE.legal}</span><span>Oslo</span></p></footer>`;
};

/* ---------- the sentence with the clock inside it (the front, and the contact page) ---------- */
const clockEnd = (b, ghost) => `<section class="end-sec page" id="contact" aria-labelledby="h-end">
  <h2 class="sr" id="h-end">${esc(WORDS.close)}</h2>
  <div class="big g g1 rv" style="--c:3/span 3;--m:1/span 6;--d:0ms" aria-hidden="true">${ln('If you are', 0)}${ln('good at', 1)}</div>
  <div class="big g g2 rv" style="--c:4/span 4;--m:2/span 5;--d:200ms" aria-hidden="true">${ln('what you', 0)}${ln('do,', 1)}</div>
  <div class="clockrow">
    <span class="digits fadein" aria-hidden="true"><span class="par">(</span><span id="hh">00</span></span>
    <span class="digits fadein" aria-hidden="true">:</span>
    <div class="cl-mid"><button class="face fadein" id="face" type="button" aria-label="Show the next person">${PEOPLE.map((p) => `<span class="pf" data-name="${esc(p.name)}">${halftone(p.name)}</span>`).join('')}</button><span class="p1 facecap" id="facecap"></span></div>
    <span class="digits fadein" aria-hidden="true">:</span>
    <span class="digits fadein" aria-hidden="true"><span id="mm">00</span><span class="par">)</span></span>
  </div>
  <p class="sr" id="cllab">Time in Oslo</p>
  <div class="meta2"><p class="p1 fadein">${SITE.address[0]}<br>${SITE.address[1]}</p><div><p class="p1 muted fadein">Write directly to:</p><a class="p1 mail" href="mailto:${SITE.mail}">${roll(SITE.mail)}</a></div></div>
  <div class="big g g3 rv" style="--c:5/span 4;--m:1/span 6;--d:0ms" aria-hidden="true">${ln('we want', 0)}${ln('to hear', 1)}</div>
  <div class="big g g4 rv" style="--c:5/span 4;--m:1/span 6;--d:200ms" aria-hidden="true">${ln('from you.', 0)}</div>
  <div class="dots3">
    <a href="mailto:${SITE.mail}" aria-label="Write an e-mail to ${SITE.mail}">${MAIL_ICON}</a>
    <button type="button" data-copy="${SITE.mail}" aria-label="Copy the e-mail address">${COPY_ICON}</button>
    <a href="${MAP}" target="_blank" rel="noopener" aria-label="Open ${SITE.address[0]}, ${SITE.address[1]} in a map (new tab)">${PIN_ICON}</a>
  </div>
</section>`;

/* ---------- roles as a table of links ---------- */
const roleRows = (b, list = ROLES) => `<div class="rows cell" style="--c:2/span 6"><ol>${list.map((r) => `<li><a class="row" href="${b}join/${r.id}.html"><span class="rn">${esc(r.name)}</span><span class="ar">${esc(areaOf(r.area).name)}</span><span class="go2">${roll('Read more')} ↗</span><span class="pv visual" style="--tb:${r.card.bg};--tf:${r.card.fg};--ta:${r.card.acc}" aria-hidden="true">${figSvg(r.fig)}</span></a></li>`).join('')}</ol></div>`;
const contactRows = (slugs) => `<ul class="contacts">${slugs.map((s) => { const p = person(s); return `<li><span class="cn"><a href="${'PEOPLE_BASE'}${p.slug}.html">${esc(p.name)}</a></span><a class="cm" href="mailto:${p.mail}">${p.mail}</a><span class="cp">${PHONE[s] ? `<a href="tel:${PHONE[s].replace(/\s/g, '')}">${PHONE[s]}</a>` : ''}</span></li>`; }).join('')}</ul>`;
const who = (b, areaId) => PEOPLE.filter((p) => p.areas.includes(areaId));

/* =================================================================== the pages =================================================================== */
const pages = [];
const add = (path, o) => pages.push({ path, html: page({ path, ...o }) });
const orgLd = { '@context': 'https://schema.org', '@type': 'Organization', name: SITE.legal, url: SITE.origin, email: SITE.mail, address: { '@type': 'PostalAddress', streetAddress: SITE.address[0], postalCode: '0258', addressLocality: 'Oslo', addressCountry: 'NO' }, logo: `${SITE.origin}/assets/img/og.jpg` };

/* ---- the front ---- */
{
  const path = 'index.html', b = '';
  const set = (ext) => [1280, 1920, 2880].map((w) => `${b}assets/img/hardanger-${w}.${ext} ${w}w`).join(', ');
  const tiles = AREAS.map((a, i) => { const col = [1, 4, 5, 7, 8][i]; return `<div class="tw" style="--tc:${col}"><a class="tile" href="insights/${a.slug}.html" data-wipe style="--t:${a.tile};--ti:${a.colour.ink}"><span class="lab">${esc(a.name)}</span></a><p class="p1 tline">${esc(a.line)}</p></div>`; }).join('');
  const people = PEOPLE.map((p) => `<a class="pp" href="people/${p.slug}.html" data-scale="${(0.55 + 0.45 * mulberry(hash(p.name))()).toFixed(3)}"><span class="fr">${portrait(p, b)}</span><span class="nm">${esc(p.name)}</span></a>`).join('');
  const body = `<main id="main">
<section class="hero" id="top" aria-label="Analytika"><div class="stage">
  <picture class="photo"><source type="image/avif" srcset="${set('avif')}" sizes="100vw"><source type="image/webp" srcset="${set('webp')}" sizes="100vw"><img src="${b}assets/img/hardanger-1920.jpg" srcset="${set('jpg')}" sizes="100vw" width="2880" height="1526" alt="A fjord between steep mountains under a heavy sky, with light breaking through over the far peaks." fetchpriority="high" decoding="async"></picture>
  <div class="veil"></div>
  <div class="hero-in page">
    <div class="cell a rl" style="--c:3;--m:1/span 3"><i class="rule rv" style="--d:300ms"></i>${mark()}</div>
    <p class="p1 meta cell rv" style="--c:4/span 4;--m:4/span 3;--d:900ms">${ln('Based in Oslo', 0)}${ln('Working with insurers', 1)}</p>
    <h1 class="hero-title"><span class="sr">Analytika. </span><span class="big cell s1 rv" style="--c:3/span 6;--m:1/-1;--d:0ms">${ln('Consulting.', 0)}</span><span class="cell rl rl2" style="--c:3;--m:1/span 1" aria-hidden="true"><i class="rule rv"></i></span><span class="big cell s2 rv" style="--c:4/span 5;--m:2/span 5">${ln('Business', 0)}${ln('development.', 1, 'off')}</span></h1>
    <p class="p1 say-hero cell fadein" style="--c:3;--m:1/span 4;--d:1700ms;max-width:162px">${esc(WORDS.hero)}</p>
    <div class="cta cell fadein" style="--c:4/span 5;--m:1/-1;--d:1900ms"><a class="btn" href="join.html">Open roles</a><a class="btn line" href="#areas">The five areas</a></div>
  </div>
</div></section>

<section class="say page sect" aria-label="${esc(WORDS.smart.join(' '))}">
  <p class="big cell rv" style="--c:2/span 1;--m:1/span 3;grid-row:1">${ln(WORDS.smart[0], 0)}</p>
  <div class="cell rl" style="--c:3;--m:1/span 1;grid-row:1" aria-hidden="true"><i class="rule rv"></i></div>
  <p class="big cell rv" style="--c:4/span 5;--m:4/span 3;grid-row:1">${ln(WORDS.smart[1], 1)}</p>
  <p class="big cell rv" style="--c:3/span 6;--m:1/-1;grid-row:2;margin-top:8px">${ln('do their best work', 2, 'dk')}${ln('when they are trusted.', 3, 'dk')}${ln('do their', 2, 'mb')}${ln('best work', 3, 'mb')}${ln('when they', 4, 'mb')}${ln('are trusted.', 5, 'mb')}</p>
</section>

<section class="areas page sect" id="areas" aria-labelledby="h-areas">
  <h2 class="big sub rv" id="h-areas"><span class="ln cell" style="--c:3;--m:1/span 6;--i:0;grid-row:1">Five areas,</span><span class="ln cell" style="--c:4/span 5;--m:2/span 5;--i:1;grid-row:2;padding-left:120px">one firm.</span></h2>
  <nav class="tiles sub" aria-label="The five areas">${tiles}</nav>
</section>

<section class="peoplesec page sect" aria-labelledby="h-people">
  <h2 class="big sub rv" id="h-people"><span class="ln cell" style="--c:3;--m:1/span 6;--i:0">People</span></h2>
  <p class="lead cell fadein" style="--c:4/span 4;--m:1/-1;margin-top:28px">Twenty-one of us, and four collaboration partners. Each one has a background you can read and an address you can write to.</p>
  <div class="field" id="field">${people}</div>
  <p class="cell" style="--c:3/span 4;--m:1/-1;margin-top:40px"><a class="mid link" href="people.html"><span class="ul">Everyone, with their backgrounds</span></a></p>
</section>

<section class="joinsec page sect" aria-labelledby="h-join">
  <h2 class="big sub rv" id="h-join"><span class="ln cell" style="--c:3;--m:1/span 5;--i:0;grid-row:1">Open</span><span class="ln cell" style="--c:4/span 4;--m:2/span 5;--i:1;grid-row:2;padding-left:120px">roles</span></h2>
  <p class="lead cell fadein" style="--c:3/span 4;--m:1/-1;margin:48px 0 64px">Four roles are open. Each one is for someone who wants to help build.</p>
  ${roleRows(b)}
  <p class="cell" style="--c:2/span 6;--m:1/-1;margin-top:40px"><a class="mid link" href="join.html"><span class="ul">What we offer, and who to write to</span></a></p>
</section>

<section class="ventures page sect" aria-labelledby="h-vent">
  <h2 class="big sub rv" id="h-vent"><span class="ln cell" style="--c:3;--m:1/span 6;--i:0">Analytika</span><span class="ln cell" style="--c:4/span 5;--m:2/span 5;--i:1;grid-row:2;padding-left:120px">Ventures</span></h2>
  <div class="cell" style="--c:1/span 4;--m:1/-1;margin-top:64px">${visual(galton('RLRLRL', 'H'), { bg: '#0B1428', fg: '#F8FAFD', acc: '#1B92D0' }, 'board')}</div>
  <div class="cell" style="--c:5/span 4;--m:1/-1;margin-top:64px;align-self:end"><p class="lead">New ideas, funded and built. Anyone at Analytika can bring one, and if the firm believes in it, the firm pays for it.</p>
    <p class="mid" style="margin-top:32px">${PRODUCTS.map((p) => esc(p.name)).join(', ')}.</p>
    <p style="margin-top:28px"><a class="mid link" href="products.html"><span class="ul">The products</span></a></p></div>
</section>

${clockEnd(b, true)}
<div id="bottom" style="height:2px"></div>
</main>
<div class="ghost" aria-hidden="true"><div class="in"><span class="a" data-t="Analy"></span><span class="b" data-t="tika"></span></div></div>`;
  add(path, { title: SITE.name, description: `${SITE.legal}: actuaries, pricing specialists, data engineers and consultants in Oslo, working for the insurers of Norway and some abroad. Five areas, one firm.`, section: 'home', body, jsonld: [orgLd] });
}

/* ---- People ---- */
{
  const path = 'people.html', b = '';
  const row = (p) => `<a class="prow" href="people/${p.slug}.html"><span class="th">${portrait(p, b)}</span><span class="n">${esc(p.name)}</span><span class="b">${esc(p.blurb)}</span><span class="go" aria-hidden="true">→</span></a>`;
  const body = `<main id="main" class="inner">
<header class="page"><h1 class="big sub rv" style="--d:0ms"><span class="ln cell" style="--c:3;--m:1/span 6;--i:0">People</span></h1>
<p class="lead cell" style="--c:4/span 4;--m:1/-1;margin-top:36px">${PEOPLE.length} people and ${PARTNERS.length} collaboration partners. Everyone is listed the same way, in alphabetical order, with the background that brought them here.</p></header>
<section class="page sect" style="margin-top:96px" aria-label="The people of Analytika"><div class="plist">${PEOPLE.map(row).join('')}</div></section>
<section class="page sect" style="margin-top:120px" aria-labelledby="h-coll"><h2 class="mid cell" id="h-coll" style="--c:1/span 4;--m:1/-1;margin-bottom:24px">Collaboration partners</h2><div class="plist">${PARTNERS.map(row).join('')}</div></section>
${foot(path)}</main>`;
  add(path, { title: 'People', description: `The ${PEOPLE.length} people of Analytika and four collaboration partners: actuaries, pricing specialists, data engineers and consultants, with their backgrounds.`, section: 'people', body, jsonld: [crumbs(path, [['Analytika', ''], ['People', path]])] });
}

/* ---- one page for each person ---- */
[...PEOPLE.map((p) => ({ ...p, partner: false })), ...PARTNERS.map((p) => ({ ...p, partner: true, areas: [] }))].forEach((p, idx, all) => {
  const path = `people/${p.slug}.html`, b = '../';
  const list = all.filter((q) => q.partner === p.partner), i = list.findIndex((q) => q.slug === p.slug);
  const prev = list[(i + list.length - 1) % list.length], next = list[(i + 1) % list.length];
  const body = `<main id="main" class="inner">
<div class="page"><p class="crumbs"><a href="${b}people.html">People</a> / ${esc(p.name)}</p></div>
<article class="page person" itemscope itemtype="https://schema.org/Person"><div class="ph" aria-hidden="${hasPhoto(p.slug) ? 'false' : 'true'}">${portrait(p, b, p.name)}</div>
<div class="cell rl" style="--c:3;--m:1/span 1;grid-row:1;align-self:stretch;min-height:240px" aria-hidden="true"><i class="rule rv"></i></div>
<div class="cell info" style="--c:4/span 5;--m:1/-1;grid-row:1"><h1 class="rv" style="--d:0ms" itemprop="name">${ln(p.name, 0)}</h1>
<p class="lead" style="margin-top:28px" itemprop="description">${esc(p.bio[0])}</p>
${p.bio.length > 1 ? `<div class="prose" style="margin-top:28px">${p.bio.slice(1).map((t) => `<p>${esc(t)}</p>`).join('')}</div>` : ''}
<div class="links"><a href="mailto:${p.mail}" itemprop="email"><span class="ul">${p.mail}</span></a>${p.areas.map((id) => `<a href="${b}insights/${id}.html" data-wipe><span class="ul">${esc(areaOf(id).name)}</span></a>`).join('')}${p.partner ? '<span class="muted">Collaboration partner</span>' : ''}</div></div>
</article>
<nav class="page" aria-label="Other people"><div class="cell next" style="--c:3/span 6"><a href="${prev.slug}.html" rel="prev"><small>Previous</small>${esc(prev.name)}</a><a href="${next.slug}.html" rel="next" style="text-align:right"><small>Next</small>${esc(next.name)}</a></div></nav>
${foot(path)}</main>`;
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: p.name, email: p.mail, description: p.blurb, worksFor: { '@type': 'Organization', name: p.partner ? SITE.legal + ' (collaboration partner)' : SITE.legal, url: SITE.origin } };
  add(path, { title: p.name, description: `${p.name}, ${p.partner ? 'collaboration partner of' : 'at'} Analytika. ${p.blurb}`, section: 'people', body, jsonld: [ld, crumbs(path, [['Analytika', ''], ['People', 'people.html'], [p.name, path]])] });
});

/* ---- Insights: the ring, then the five areas in a list ---- */
{
  const path = 'insights.html', b = '';
  const ALL = [...AREAS.map((a) => ({ id: a.id, name: a.name, cap: a.line, href: `insights/${a.slug}.html`, fig: a.fig, card: a.card, kind: 'area' })), ...PRODUCTS.map((p) => ({ id: p.id, name: p.name, cap: `${p.name}, from Analytika Ventures.`, href: 'products.html', fig: p.fig, card: p.card, kind: 'product' }))];
  const cards = ALL.map((c, i, arr) => { const n = arr.length, y = -0.5 + 1.0 * (((i * 4) % n) / (n - 1)), az = (i * 2.399963) % (Math.PI * 2); return `<button class="card visual" type="button" data-i="${i}" data-az="${az.toFixed(4)}" data-el="${Math.asin(y).toFixed(4)}" data-name="${esc(c.name)}" data-cap="${esc(c.cap)}" data-href="${c.href}" style="--tb:${c.card.bg};--tf:${c.card.fg};--ta:${c.card.acc}" aria-label="${esc(c.name)}: ${esc(c.cap)} Show larger."><span class="nm" aria-hidden="true">${esc(c.name)}</span>${figSvg(c.fig)}</button>`; }).join('');
  const rows = AREAS.map((a) => `<a class="arow" href="insights/${a.slug}.html" data-wipe><span class="t">${esc(a.short)}</span><span class="big">${esc(a.name)}</span>${visual(a.fig, a.card)}</a>`).join('');
  const body = `<main id="main">
<section class="ring" id="ring" aria-labelledby="h-ring"><div class="rstage" id="rstage">
  <div class="scene" id="scene" role="group" aria-label="The five areas and the four products of Analytika Ventures, as a ring of cards. Drag to turn it, or Tab through the cards."><div class="spin" id="spin">${cards}</div></div>
  <div class="pin" id="pin"></div><p class="rinfo p1" id="rinfo" aria-live="polite"></p>
  <div class="rhead page" id="rhead"><h1 class="big" id="h-ring" style="display:contents"><span class="pair" id="pair"><span class="w">Areas</span><span class="sr"> and </span><span class="w">Products</span></span></h1>
    <div class="go" id="go" style="grid-column:1/-1"><a class="big link" href="#list" tabindex="-1"><span class="ul">All five areas</span></a></div></div>
</div></section>
<section class="page" id="list" aria-labelledby="h-list" style="margin-top:80px"><h2 class="sr" id="h-list">The five areas</h2><nav class="sub" aria-label="The five areas">${rows}</nav></section>
${foot(path)}</main>`;
  add(path, { title: 'Insights', description: 'The five areas of Analytika: actuary, pricing, data platforms, consulting and business development, and the four products of Analytika Ventures.', section: 'insights', body, jsonld: [crumbs(path, [['Analytika', ''], ['Insights', path]])] });
}

/* ---- one page for each area ---- */
AREAS.forEach((a, i) => {
  const path = `insights/${a.slug}.html`, b = '../';
  const prev = AREAS[(i + 4) % 5], next = AREAS[(i + 1) % 5];
  const team = who(b, a.id), roles = ROLES.filter((r) => a.roles.includes(r.id));
  const people = team.length ? `<section class="block page" aria-labelledby="h-who"><h2 id="h-who" class="cell" style="--c:1/span 2;--m:1/-1">Who works here</h2><div class="rest cell" style="--c:3/span 6;--m:1/-1"><div class="who">${team.map((p) => `<a href="${b}people/${p.slug}.html"><span class="fr">${portrait(p, b)}</span><span class="nm">${esc(p.name)}</span></a>`).join('')}</div></div></section>` : '';
  const contacts = `<section class="block page" aria-labelledby="h-talk"><h2 id="h-talk" class="cell" style="--c:1/span 2;--m:1/-1">Talk to</h2><div class="rest cell" style="--c:3/span 6;--m:1/-1">${contactRows(a.contacts).replace(/PEOPLE_BASE/g, b + 'people/')}</div></section>`;
  const roleBlock = roles.length ? `<section class="block page" aria-labelledby="h-roles"><h2 id="h-roles" class="cell" style="--c:1/span 2;--m:1/-1">Open roles here</h2><div class="rest cell" style="--c:3/span 6;--m:1/-1"><ol class="rows" style="grid-column:auto">${roles.map((r) => `<li><a class="row" href="${b}join/${r.id}.html"><span class="rn">${esc(r.name)}</span><span class="ar"></span><span class="go2">${roll('Read more')} ↗</span></a></li>`).join('')}</ol></div></section>` : '';
  const prods = a.id === 'business-development' ? `<section class="block page" aria-labelledby="h-prod"><h2 id="h-prod" class="cell" style="--c:1/span 2;--m:1/-1">The products</h2><div class="rest cell" style="--c:3/span 6;--m:1/-1"><p class="mid">${PRODUCTS.map((p) => esc(p.name)).join(', ')}.</p><p style="margin-top:20px"><a class="links" href="${b}products.html"><span class="ul">Analytika Ventures and its products</span></a></p></div></section>` : '';
  const body = `<main id="main" class="inner">
<div class="page"><p class="crumbs"><a href="${b}insights.html">Insights</a> / ${esc(a.name)}</p></div>
<header class="areahead page"><h1 class="big name rv" style="--d:0ms">${ln(a.name, 0)}</h1>
<p class="lead">${esc(a.lead)}</p>${visual(a.fig, a.card)}</header>
<section class="areabody page" aria-label="About the area"><div class="prose cell">${a.body.map((t) => `<p>${esc(t)}</p>`).join('')}</div></section>
<section class="block page" aria-labelledby="h-does"><h2 id="h-does" class="cell" style="--c:1/span 2;--m:1/-1">What we do</h2><ul class="listing mid rest cell" style="--c:3/span 6">${a.does.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></section>
${people}${prods}${roleBlock}${contacts}
<nav class="page" aria-label="Other areas"><div class="cell next" style="--c:3/span 6"><a href="${prev.slug}.html" data-wipe rel="prev"><small>Previous area</small>${esc(prev.name)}</a><a href="${next.slug}.html" data-wipe rel="next" style="text-align:right"><small>Next area</small>${esc(next.name)}</a></div></nav>
${foot(path)}</main>`;
  add(path, { title: a.name, description: `${a.name} at Analytika. ${a.lead}`, section: 'insights', area: a.id, body, jsonld: [crumbs(path, [['Analytika', ''], ['Insights', 'insights.html'], [a.name, path]])] });
});

/* ---- Products ---- */
{
  const path = 'products.html', b = '';
  const rows = PRODUCTS.map((p) => `<div class="prod"><h2 class="big rv" style="--d:0ms">${ln(p.name, 0)}</h2>${visual(p.fig, p.card)}</div>`).join('');
  const body = `<main id="main" class="inner">
<header class="page"><h1 class="big sub rv" style="--d:0ms"><span class="ln cell" style="--c:3;--m:1/span 6;--i:0">Products</span></h1>
<p class="lead cell" style="--c:4/span 4;--m:1/-1;margin-top:36px">From Analytika Ventures, where new ideas are funded and built. Four so far, each one started by people who work here.</p></header>
<section class="page sect" style="margin-top:96px" aria-label="The four products"><div class="sub">${rows}</div></section>
<section class="page sect" style="margin-top:140px" aria-labelledby="h-idea"><h2 class="mid cell" id="h-idea" style="--c:1/span 3;--m:1/-1">Have an idea?</h2><div class="prose cell" style="--c:4/span 4;--m:1/-1"><p>Anyone at Analytika can bring a business idea. If the firm believes in it, the firm funds it. Over the years the work has moved more and more towards the firm’s own ideas and start-ups, as investor and as entrepreneur.</p><p style="margin-top:20px"><a class="links" href="insights/business-development.html" data-wipe><span class="ul">Business development at Analytika</span></a></p></div></section>
${foot(path)}</main>`;
  add(path, { title: 'Products', description: 'Indie, N Models, Triangles and AI: the products of Analytika Ventures, built from the ideas of the people who work at Analytika.', section: 'products', body, jsonld: [crumbs(path, [['Analytika', ''], ['Products', path]])] });
}

/* ---- Join us ---- */
{
  const path = 'join.html', b = '';
  const body = `<main id="main" class="inner">
<header class="page"><h1 class="big sub rv" style="--d:0ms"><span class="ln cell" style="--c:3;--m:1/span 6;--i:0;grid-row:1">Join us</span></h1>
<p class="lead cell" style="--c:4/span 4;--m:1/-1;margin-top:36px">Trust first, then freedom, then responsibility. That is the order we hand them out in. Pay is competitive, partnership is possible, and the atmosphere is friendly and down to earth.</p></header>
${band(b, '50% 62%', 1.15, '70% 55%')}
<section class="page sect" style="margin-top:120px" aria-labelledby="h-offer"><h2 class="mid cell" id="h-offer" style="--c:1/span 3;--m:1/-1;margin-bottom:24px">What you get</h2><ul class="listing mid" style="--c:3/span 6">${OFFER.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>
<section class="page sect" style="margin-top:140px" aria-labelledby="h-open"><h2 class="mid cell" id="h-open" style="--c:1/span 3;--m:1/-1;margin-bottom:24px">Open roles</h2>${roleRows(b)}</section>
<section class="page sect" style="margin-top:140px" aria-labelledby="h-trd"><h2 class="mid cell" id="h-trd" style="--c:1/span 3;--m:1/-1">${esc(TRONDHEIM.name)}</h2><div class="prose cell" style="--c:4/span 4;--m:1/-1"><p>We meet people at Næringslivsdagene in Trondheim. If we met, there is a page for you.</p><p style="margin-top:20px"><a class="links" href="join/trondheim.html"><span class="ul">For technologists we met in Trondheim</span></a></p></div></section>
<section class="page sect" style="margin-top:140px" aria-labelledby="h-soc"><h2 class="mid cell" id="h-soc" style="--c:1/span 3;--m:1/-1;margin-bottom:24px">Around the work</h2><ul class="listing" style="--c:3/span 6">${CULTURE.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>
<section class="page sect" style="margin-top:140px" aria-labelledby="h-wr"><h2 class="mid cell" id="h-wr" style="--c:1/span 3;--m:1/-1">No fitting role?</h2><div class="prose cell" style="--c:4/span 4;--m:1/-1"><p>${esc(WORDS.close)} Write to the partner who knows the area best, or to ${SITE.mail}.</p><p style="margin-top:20px"><a class="links" href="contact.html"><span class="ul">Who to write to</span></a></p></div></section>
${foot(path)}</main>`;
  add(path, { title: 'Join us', description: 'Open roles at Analytika: pricing actuary, compliance expert, life insurance actuary and new business lead. More trust, more freedom and a path to partnership.', section: 'join', body, jsonld: [crumbs(path, [['Analytika', ''], ['Join us', path]])] });
}

/* ---- the four roles and the page for Trondheim ---- */
[...ROLES, { ...TRONDHEIM, trondheim: true }].forEach((r) => {
  const path = `join/${r.id}.html`, b = '../';
  const area = r.area ? areaOf(r.area) : null;
  const others = ROLES.filter((q) => q.id !== r.id);
  const body = `<main id="main" class="inner">
<div class="page"><p class="crumbs"><a href="${b}join.html">Join us</a> / ${esc(r.name)}</p></div>
<header class="page"><h1 class="big sub rv" style="--d:0ms"><span class="ln cell" style="--c:3;--m:1/span 6;--i:0">${esc(r.name)}</span></h1>
<p class="lead cell" style="--c:4/span 4;--m:1/-1;margin-top:36px">${esc(r.lead)}</p></header>
<section class="page sect" style="margin-top:96px" aria-label="About the role"><div class="prose cell" style="--c:4/span 4;--m:1/-1">${r.body.map((t) => `<p>${esc(t)}</p>`).join('')}${area ? `<p style="margin-top:20px"><a class="links" href="${b}insights/${area.slug}.html" data-wipe><span class="ul">${esc(area.name)}, the area it belongs to</span></a></p>` : ''}</div></section>
<section class="block page" aria-labelledby="h-wr"><h2 id="h-wr" class="cell" style="--c:1/span 2;--m:1/-1">Write to</h2><div class="rest cell" style="--c:3/span 6;--m:1/-1">${contactRows(r.contacts).replace(/PEOPLE_BASE/g, b + 'people/')}</div></section>
<section class="block page" aria-labelledby="h-oth"><h2 id="h-oth" class="cell" style="--c:1/span 2;--m:1/-1">${r.trondheim ? 'Open roles' : 'Other roles'}</h2>${roleRows(b, others).replace('class="rows cell"', 'class="rows cell"')}</section>
${foot(path)}</main>`;
  add(path, { title: r.name, description: `${r.name} at Analytika. ${r.lead}`, section: 'join', body, jsonld: [crumbs(path, [['Analytika', ''], ['Join us', 'join.html'], [r.name, path]])] });
});

/* ---- About us: wall labels ---- */
{
  const path = 'about.html', b = '';
  const labels = [
    ['Who we are', [WORDS.who, `${PEOPLE.length} people and ${PARTNERS.length} collaboration partners, in an office at ${SITE.address[0]} in Oslo.`]],
    ['How we work', [WORDS.how]],
    ['Who we work for', [WORDS.clients]],
    ['What we are made of', ['Five areas: actuary, pricing, data platforms, consulting and business development. Analytika Ventures turns the ideas of our own people into products.']],
  ];
  const body = `<main id="main" class="inner">
<header class="page"><h1 class="big sub rv" style="--d:0ms"><span class="ln cell" style="--c:3;--m:1/span 6;--i:0">About us</span></h1></header>
${band(b, '50% 50%', 1.75, '12% 42%')}
<section class="page" style="margin-top:96px" aria-label="About Analytika">${labels.map(([h, ps], i) => `<div class="label"><h2>${esc(h)}</h2><div class="t lead">${ps.map((p) => `<p>${esc(p)}</p>`).join('')}</div></div>`).join('')}
<div class="label"><h2>Join us</h2><div class="t lead"><p>Four roles are open, and the door is not locked for the fifth. <a href="join.html"><span class="ul">Read how we work with the people who join</span></a>.</p></div></div>
<div class="label"><h2>Contact</h2><div class="t lead"><p>${SITE.address[0]}, ${SITE.address[1]}, ${SITE.address[2]}.</p><p><a href="mailto:${SITE.mail}"><span class="ul">${SITE.mail}</span></a></p></div></div>
</section>
${foot(path)}</main>`;
  add(path, { title: 'About us', description: `${SITE.legal} is a place for smart people to get better at what they love and do good work for insurers. Oslo, Parkveien 41B.`, section: 'about', body, jsonld: [crumbs(path, [['Analytika', ''], ['About us', path]])] });
}

/* ---- Contact ---- */
{
  const path = 'contact.html', b = '';
  const pick = ['are-flataker-viken', 'eigminas-dagys', 'lars-aga-reisaeter', 'sindre-ones', 'eivind-borg', 'atle-melve'];
  const topics = { 'are-flataker-viken': 'Pricing', 'eigminas-dagys': 'Data platforms', 'lars-aga-reisaeter': 'Actuary, and new business', 'sindre-ones': 'Actuary', 'eivind-borg': 'Consulting', 'atle-melve': 'Consulting, and new business' };
  const body = `<main id="main" class="inner">
<header class="page"><h1 class="big sub rv" style="--d:0ms"><span class="ln cell" style="--c:3;--m:1/span 6;--i:0">Contact</span></h1>
<p class="lead cell" style="--c:4/span 4;--m:1/-1;margin-top:36px">One address for everything, and six people for questions about an area. There is no form.</p></header>
<section class="page sect" style="margin-top:96px" aria-label="Where to find us"><div class="prose cell" style="--c:4/span 4;--m:1/-1"><p>${SITE.legal}<br>${SITE.address.join('<br>')}</p><p><a class="links" href="mailto:${SITE.mail}"><span class="ul">${SITE.mail}</span></a></p><p><a class="links" href="${MAP}" target="_blank" rel="noopener"><span class="ul">Open in a map (new tab)</span></a></p></div></section>
<section class="block page" aria-labelledby="h-six"><h2 id="h-six" class="cell" style="--c:1/span 2;--m:1/-1">By area</h2><div class="rest cell" style="--c:3/span 6;--m:1/-1"><ul class="contacts">${pick.map((s) => { const p = person(s); return `<li><span class="cn"><a href="people/${p.slug}.html">${esc(p.name)}</a></span><span class="cm">${esc(topics[s])}</span><span class="cp"><a href="tel:${PHONE[s].replace(/\s/g, '')}">${PHONE[s]}</a></span></li>`; }).join('')}</ul></div></section>
${foot(path)}</main>`;
  add(path, { title: 'Contact', description: `Contact ${SITE.legal}: ${SITE.address[0]}, ${SITE.address[1]}, ${SITE.mail}.`, section: 'contact', body, jsonld: [crumbs(path, [['Analytika', ''], ['Contact', path]])] });
}

/* ---- 404 ---- */
add('404.html', { title: 'Page not found', description: 'This page does not exist.', section: '', body: `<main id="main" class="inner"><header class="page"><h1 class="big sub"><span class="ln cell" style="--c:3;--m:1/span 6">Not here.</span></h1><p class="lead cell" style="--c:4/span 4;--m:1/-1;margin-top:36px">The page you looked for does not exist. <a href="index.html"><span class="ul">Start from the front</span></a>.</p></header>${foot('404.html')}</main>` });

/* ---------- write everything ---------- */
for (const d of ['people', 'insights', 'join']) rmSync(new URL(`${d}/`, ROOT), { recursive: true, force: true });
for (const f of readdirSync(ROOT)) if (/\.(html|xml|txt)$/.test(f)) rmSync(new URL(f, ROOT));
mkdirSync(new URL('assets/', ROOT), { recursive: true });
pages.forEach((p) => out(p.path, p.html));
mkdirSync(new URL('assets/img/', ROOT), { recursive: true });
if (existsSync(new URL('people/', ASSETS))) { mkdirSync(new URL('assets/people/', ROOT), { recursive: true }); for (const f of readdirSync(new URL('people/', ASSETS))) if (/\.jpg$/.test(f)) copyFileSync(new URL(`people/${f}`, ASSETS), new URL(`assets/people/${f}`, ROOT)); }
let css = readFileSync(new URL('site.css', SRC), 'utf8');
/* the fonts go into the stylesheet as data (one request fewer, no CORS trouble when a page is opened from a folder) */
for (const f of FONTS) css = css.replace(`url(fonts/${f})`, `url(data:font/woff2;base64,${readFileSync(new URL(`vendor/fonts/${f}`, ASSETS)).toString('base64')})`);
css = css.replace('/*AREA_THEMES*/', AREAS.map((a) => `:root[data-area="${a.id}"]{--bg:${a.colour.bg};--ink:${a.colour.ink};--lg-blue:${a.colour.blue};--lg-deep:${a.colour.deep};--paper:color-mix(in srgb,${a.colour.ink} 9%,${a.colour.bg});color-scheme:${a.colour.ink === '#000000' ? 'light' : 'dark'}}`).join('\n'))
  .replace('/*KEYFRAMES*/', KEYFRAMES.join('\n  ')).replace('${WORD_ASPECT}', String(WORD_ASPECT.toFixed(4)));
out('assets/site.css', css);
out('assets/site.js', readFileSync(new URL('site.js', SRC), 'utf8'));
out('assets/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VB.join(' ')}">${markInner[2].replace(/var\(--lg-ink,#1E3363\)/g, '#1E3363').replace(/var\(--lg-blue,#1B92D0\)/g, '#1B92D0').replace(/var\(--lg-deep,#036194\)/g, '#036194')}</svg>`);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => p.path !== '404.html').map((p) => `<url><loc>${SITE.origin}/${p.path === 'index.html' ? '' : p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.origin}/sitemap.xml\n`);
console.log('pages', pages.length);
