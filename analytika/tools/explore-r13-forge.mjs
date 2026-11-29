/* Round 13: the "forge" page Atle sent (five screens of a startup studio: a pale grey page with a floating white pill bar, a huge right-aligned bold headline,
   a tall neon-yellow panel at the left, a ghost wordmark behind; "by the numbers" in four big columns; a process list with a yellow panel; a portfolio of
   black cards with huge white initials and one yellow card; a black "apply" screen) made into an Analytika page.
   What is kept: the screens in that order, the pill bar that follows the section you are in, the numbered section labels, the oversized tight bold type, the
   big stat columns, the numbered list with arrows, the cards with giant initials, the black closing screen, the ghost mark behind.
   What is ours: Hanken Grotesk (the reference is Inter, which the detector flags); the five sections are Firm, Numbers, Method, Areas, Join; the headline is the
   two words we always use; the stats are the few facts we have (21 people, 5 areas, 4 fields in actuary, 4 products); the process list is the five theses of the
   About sketch; the portfolio is the five areas; "apply" is "join us" (recruiting comes first); the ghost wordmark is the dot triangle of the logo; the neon yellow is
   our blue.
   Colour (Atle: no mush of pale greys just because the logo is blue): pale grey and white as the ground, black for the weight, our blue as the sharp accent in
   the place of the yellow, and a pink and a brown for two of the five cards and one column. The pink and brown are not in the logo; they are the ones Atle named
   (dusty pink and umber from the earlier rounds), pushed to be strong.
   Built with the Modern Web Guidance guides navbar (one nav tree, a popover menu where the row does not fit, aria-current), scrollspy (scroll-target-group and
   :target-current, a class from an observer where they are missing), scroll-entry-exit-effects (view() timelines, a count-up of the numbers by an animated integer,
   reduced-motion guard, observer fallback), natural-interactions (hover, press and focus on every control; the cards are a swipeable scroller on a phone),
   improve-text-layout-and-legibility. One file: fonts and logo embedded. */
import { readFileSync } from 'node:fs';
import { write, logoDefs } from './explore-shared.mjs';
import { logoWordDef } from './lib.mjs';

const FONT = (f) => 'data:font/woff2;base64,' + readFileSync(new URL('../assets/vendor/fonts/' + f, import.meta.url)).toString('base64');

const AREAS = [
  { n: 'Actuary', k: '4 fields', l: 'A', cls: 'k', lines: ['Capital models and Solvency II', 'Reserving and development triangles', 'Life and pension', 'Regulatory reporting'] },
  { n: 'Pricing', k: 'Tariffs', l: 'P', cls: 'b', lines: ['Tariff development', 'Rating factors and models', 'Analytics for insurers', 'Advanced pricing models'] },
  { n: 'Data platforms', k: 'Pipelines', l: 'D', cls: 'p', lines: ['Data warehouses', 'Pipelines', 'Machine learning', 'Analytics'] },
  { n: 'Consulting', k: 'Programs', l: 'C', cls: 'r', lines: ['Business consulting', 'Project management', 'Programs and delivery', 'For the insurer’s own programs'] },
  { n: 'Business development', k: 'Ventures', l: 'B', cls: 'k2', lines: ['Analytika Ventures', 'New ideas, funded and built', 'Indie, N Models, Triangles, AI'] },
];
const THESES = [['Trust', 'Smart people do their best work when they are trusted.'], ['Plain', 'Plain words beat clever ones.'], ['Build', 'We would rather build it than describe it.'], ['Backing', 'A good idea deserves backing, not a meeting.'], ['Fun', 'It is allowed to be fun.']];
const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.2L12.3 8l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const UP = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9l6-6M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const MENU = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 4.5h10M2 9.5h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

const css = `
@font-face{font-family:"Hanken Grotesk";src:url(${FONT('hanken-grotesk-latin-400-normal.woff2')}) format("woff2");font-weight:400;font-style:normal;font-display:block}
@font-face{font-family:"Hanken Grotesk";src:url(${FONT('hanken-grotesk-latin-500-normal.woff2')}) format("woff2");font-weight:500;font-style:normal;font-display:block}
@font-face{font-family:"Hanken Grotesk";src:url(${FONT('hanken-grotesk-latin-700-normal.woff2')}) format("woff2");font-weight:700;font-style:normal;font-display:block}
@font-face{font-family:"Hanken Grotesk";src:url(${FONT('hanken-grotesk-latin-800-normal.woff2')}) format("woff2");font-weight:800;font-style:normal;font-display:block}
@property --n{syntax:"<integer>";inherits:false;initial-value:0}
:root{--paper:#F1F1F1;--ink:#0E0E0E;--grey:#555;--rule:#0E0E0E;--ghost:#E2E2E2;--blue:#1B92D0;--pink:#F0A8BA;--brown:#5A3424;--cream:#FFE0D2;--gx:4.2vw;--ease:cubic-bezier(.22,1,.36,1)}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-padding-top:76px}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
body{margin:0;background:var(--paper);color:var(--ink);font:400 14px/1.5 "Hanken Grotesk","Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
:where(a,button,[tabindex]):focus-visible{outline:2px solid currentColor;outline-offset:3px;border-radius:4px}
.sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.big{font-weight:800;letter-spacing:-.045em;line-height:.88;margin:0;text-wrap:balance}
.cap{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.sec{position:relative;min-height:100vh;min-height:100svh;padding:76px var(--gx) 56px;scroll-margin-top:0}
.lab{display:flex;justify-content:space-between;gap:20px;font-size:13px;font-weight:500}
.lab span:last-child{color:var(--grey);text-align:right}
/* the floating pill (the navbar guide: one nav tree, inline when the row fits, a popover menu when it does not) */
.bar{position:fixed;z-index:40;top:18px;left:0;right:0;display:flex;justify-content:center;pointer-events:none;padding:0 12px}
.bar-in{pointer-events:auto;display:flex;align-items:center;gap:6px;max-width:100%;padding:5px 5px 5px 18px;border-radius:999px;background:#fff;color:var(--ink);box-shadow:0 1px 0 rgba(0,0,0,.04),0 6px 22px rgba(0,0,0,.07);transition:background-color .3s ease-out,color .3s ease-out,box-shadow .3s ease-out}
.bar-in>*{flex-shrink:0;white-space:nowrap}
.brand{display:block;width:92px;aspect-ratio:8.246;margin-right:8px;--lg-word:currentColor}
.brand svg{display:block;width:100%;height:100%}
.links{display:flex;align-items:center}
.menu-btn{display:flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:999px;font-size:13px;font-weight:500;anchor-name:--menu}
.menu-btn svg{width:14px;height:14px}
.menu{position:fixed;inset:auto;inset-block-start:70px;inset-block-start:anchor(--menu bottom);inset-inline-start:auto;inset-inline-end:12px;margin:8px 0 0;inline-size:min(80dvw,18rem);padding:8px;border:0;border-radius:20px;background:#fff;color:var(--ink);box-shadow:0 10px 40px rgba(0,0,0,.18);list-style:none;display:none}
.menu:is(:popover-open,.\\:popover-open){display:grid}
.menu a{display:block;padding:11px 14px;border-radius:12px;font-size:16px;font-weight:700;transition:background-color .15s ease-out}
.menu a:hover{background:#EDEDED}
.bar.is-measuring *{transition:none!important}
.bar.is-wide .menu-btn{display:none}
.bar.is-wide .menu{position:static;display:flex;gap:2px;inline-size:auto;margin:0;padding:0;border-radius:0;background:transparent;color:inherit;box-shadow:none;overflow:visible}
.bar.is-wide .menu a{padding:7px 12px;font-size:13px;font-weight:500;color:#6E6E6E;border-radius:999px;transition:color .2s ease-out,background-color .2s ease-out}
.bar.is-wide .menu a:hover{color:var(--ink);background:#F1F1F1}
.bar.is-wide .menu a:is([aria-current=true],.target-current,:target-current){color:var(--ink);font-weight:700;box-shadow:inset 0 -2px 0 var(--blue);border-radius:6px 6px 0 0}
.menu{scroll-target-group:auto}
.cta-p{display:flex;align-items:center;gap:6px;height:32px;padding:0 14px 0 16px;border-radius:999px;background:var(--ink);color:#fff;font-size:13px;font-weight:700;transition:background-color .2s ease-out,color .2s ease-out,scale .15s ease-out}
.cta-p svg{width:11px;height:11px;transition:translate .25s var(--ease)}
.cta-p:hover{background:var(--blue);color:var(--ink)}.cta-p:hover svg{translate:2px -2px}.cta-p:active{scale:.97}
.bar.dark .bar-in{background:#161616;color:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.14)}
.bar.dark.is-wide .menu a{color:#9A9A9A}.bar.dark.is-wide .menu a:hover{color:#fff;background:rgba(255,255,255,.08)}
.bar.dark.is-wide .menu a:is([aria-current=true],.target-current,:target-current){color:#fff}
.bar.dark .cta-p{background:var(--blue);color:var(--ink)}.bar.dark .cta-p:hover{background:#fff}
/* 1 firm */
.hero{overflow:hidden}
.ghost{position:absolute;left:21vw;bottom:-7vh;width:min(50vw,78vh);aspect-ratio:1.07;--lg-ink:var(--ghost);--lg-blue:var(--ghost);--lg-deep:var(--ghost);pointer-events:none;z-index:0}
.ghost svg{display:block;width:100%;height:100%}
.hero>*{position:relative;z-index:1}.hero>.ghost{position:absolute}
.hero .intro{position:absolute;top:36px;right:var(--gx);width:15em;margin:0;text-align:right;font-size:13px;line-height:1.35;font-weight:500}
.hero h1{position:absolute;right:var(--gx);top:84px;text-align:right;font-size:min(9.7vw,19svh,168px)}
.hero h1 .ln{display:block;overflow:hidden;padding-bottom:.06em}
.hero h1 .ln span{display:block}
.hero .join{position:absolute;right:var(--gx);top:calc(84px + min(9.7vw,19svh,168px)*2.76 + 36px);display:flex;align-items:center;gap:14px;font-size:14px;font-weight:700}
.round{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--ink);color:#fff;transition:background-color .2s ease-out,color .2s ease-out,scale .15s ease-out}
.round svg{width:22px;height:22px;transition:translate .3s var(--ease)}
.join:hover .round{background:var(--blue);color:var(--ink)}.join:hover .round svg{translate:3px 0}.join:active .round{scale:.95}
.panel-b{position:absolute;left:var(--gx);top:29.5svh;bottom:3.4svh;width:max(18.8vw,250px);padding:20px;background:var(--blue);color:var(--ink);display:flex;flex-direction:column;gap:12px}
.panel-b .t{display:flex;align-items:center;gap:8px;font-size:17px;font-weight:800;letter-spacing:-.02em}
.panel-b .t svg{width:20px;aspect-ratio:1.07;--lg-ink:var(--ink);--lg-blue:var(--ink);--lg-deep:var(--ink)}
.panel-b p{margin:0;font-size:14px;line-height:1.35;max-width:15em}
.panel-b p b{display:block;margin-top:14px;font-weight:700}
.panel-b .d{margin-top:auto;display:flex;align-items:center;gap:6px;font-size:14px;font-weight:700;width:max-content}
.panel-b .d svg{width:14px;height:14px;transition:translate .25s var(--ease)}.panel-b .d:hover{text-decoration:underline;text-underline-offset:.25em}.panel-b .d:hover svg{translate:3px 0}
.foot-l{position:absolute;left:calc(var(--gx) + max(18.8vw,250px) + 3vw);bottom:3.4svh;display:flex;align-items:flex-end;gap:2.2vw}
.foot-l small{display:block;font-size:12px;font-weight:500;color:var(--grey)}
.foot-l b{display:block;font-size:30px;font-weight:800;letter-spacing:-.03em;line-height:1}
.foot-l .sl{font-weight:500;font-size:14px;padding-bottom:4px}
.foot-r{position:absolute;right:var(--gx);bottom:3.4svh;text-align:right;font-size:13px;font-weight:500;line-height:1.35;margin:0}
/* 2 numbers */
.numbers h2{font-size:min(8vw,15svh,128px);margin:26px 0 clamp(30px,5svh,64px)}
.cols{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.col{border-top:2px solid var(--rule);padding:14px 0 0;position:relative}
.col.pad{padding:18px 20px 22px}
.col.b{background:var(--blue);border-top-color:var(--blue)}.col.p{background:var(--pink);border-top-color:var(--pink)}
.num{display:block;font-size:min(10.4vw,20svh,170px);font-weight:800;letter-spacing:-.06em;line-height:.86;margin:0 0 .12em -.03em;font-variant-numeric:tabular-nums}
.col h3{margin:0;font-size:17px;font-weight:700;letter-spacing:-.01em}
.col .sub{margin:4px 0 0;font-size:13px;color:var(--grey)}
.col.b .sub,.col.p .sub{color:var(--ink)}
.col .cap{margin:clamp(24px,5svh,60px) 0 8px}
.col ul{list-style:none;margin:0;padding:0;font-size:14px;line-height:1.55;color:var(--grey)}
.col.b ul,.col.p ul{color:var(--ink)}
/* 3 method */
.method{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr;column-gap:3vw;align-content:start}
.method .lab{grid-column:1/3}
.method h2{grid-column:1;grid-row:2;align-self:start;margin-top:26px;font-size:min(10.6vw,24svh,190px)}
.method .right{grid-column:2;grid-row:2;margin-top:34px;display:flex;flex-direction:column;gap:clamp(24px,4svh,48px)}
.list{list-style:none;margin:0;padding:0;border-bottom:1px solid #C9C9C9}
.list li{border-top:1px solid #C9C9C9}
.list a{display:grid;grid-template-columns:44px minmax(0,1fr) minmax(0,1.5fr) 24px;align-items:center;gap:12px;padding:17px 0;transition:padding-left .3s var(--ease),background-color .2s ease-out}
@media (max-height:780px){.list a{padding:11px 0}}
.list a:hover,.list a:focus-visible{padding-left:12px}
.list .no{font-size:14px;font-weight:700}
.list .nm{font-size:clamp(22px,2.4vw,34px);font-weight:800;letter-spacing:-.03em}
.list .ds{font-size:13px;color:var(--grey);line-height:1.35}
.list svg{width:14px;height:14px;justify-self:end;transition:translate .3s var(--ease)}.list a:hover svg{translate:3px -3px}
.panel-v{background:var(--blue);color:var(--ink);padding:22px 24px;display:flex;flex-direction:column;justify-content:space-between;min-height:clamp(150px,27svh,230px)}
.panel-v .row1{display:flex;justify-content:space-between;gap:16px;font-size:13px;font-weight:700}
.panel-v .row2{display:flex;align-items:flex-end;gap:24px}
.panel-v .xl{font-size:clamp(44px,5.4vw,84px);font-weight:800;letter-spacing:-.05em;line-height:.9;white-space:nowrap}
.panel-v .st{display:flex;gap:clamp(14px,2.4vw,40px);margin-left:auto}
.panel-v .st div{font-size:clamp(16px,1.6vw,22px);font-weight:700;letter-spacing:-.02em}
.panel-v .st small{display:block;font-size:12px;font-weight:700;letter-spacing:0}
/* 4 areas */
.areas h2{font-size:min(8vw,15svh,128px);margin:26px 0 clamp(26px,4svh,52px)}
.row5{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
.area{display:flex;flex-direction:column;gap:clamp(18px,4svh,40px);min-width:0}
.card{position:relative;overflow:hidden;aspect-ratio:1/1.02;padding:16px;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;color:#fff;background:#151515;transition:translate .35s var(--ease)}
.card .lt{position:absolute;left:-1%;top:-8%;font-size:min(19vw,40svh,330px);font-weight:800;letter-spacing:-.06em;line-height:1;pointer-events:none;transition:translate .5s var(--ease),scale .5s var(--ease);transform-origin:0 0}
.card .pill{position:absolute;left:14px;top:14px;padding:3px 10px;border-radius:999px;background:#fff;color:var(--ink);font-size:12px;font-weight:700}
.card .m{position:absolute;right:14px;top:12px;font-size:17px;font-weight:800;letter-spacing:-.02em}
.card h3{position:relative;margin:0;font-size:clamp(20px,1.9vw,27px);font-weight:800;letter-spacing:-.03em;line-height:1.05}
.card small{position:relative;font-size:12px;font-weight:500;opacity:.85}
.card.k .lt{color:#fff}.card.k2 .lt{color:var(--blue)}
.card.b{background:var(--blue);color:var(--ink)}.card.b .lt{color:var(--ink)}.card.b .pill{background:var(--ink);color:#fff}
.card.p{background:var(--pink);color:var(--ink)}.card.p .lt{color:var(--ink)}.card.p .pill{background:var(--ink);color:#fff}
.card.r{background:var(--brown);color:#fff}.card.r .lt{color:var(--pink)}
.card:hover{translate:0 -6px}.card:hover .lt{translate:2% 3%;scale:1.04}
.area ul{list-style:none;margin:0;padding:0;font-size:13px;line-height:1.5;color:var(--grey)}
.area .cap{margin:0 0 8px;color:var(--ink)}
/* 5 join */
.dark{background:#0E0E0E;color:#fff;overflow:hidden}
.dark .lab span:last-child{color:#B5B5B5;display:flex;align-items:center;gap:8px}
.dark .lab i{width:8px;height:8px;border-radius:50%;background:var(--blue);display:inline-block}
.dark .ghost{left:auto;right:-6vw;bottom:-18vh;width:min(52vw,80vh);--lg-ink:#1D1D1D;--lg-blue:#1D1D1D;--lg-deep:#1D1D1D}
.join-h{font-size:min(10.8vw,24svh,190px);margin:26px 0 0;position:relative;z-index:1}
.join-t{position:relative;z-index:1;margin:clamp(24px,5svh,54px) 0 0;max-width:24em;font-size:16px;line-height:1.4;color:#B5B5B5}
.chips{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 0;padding:0;list-style:none}
.chips li{display:flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.2);font-size:13px}
.chips li::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--blue)}
.chips a{text-decoration:underline;text-decoration-color:transparent;text-underline-offset:.25em;transition:text-decoration-color .2s ease-out}.chips a:hover{text-decoration-color:currentColor}
.write{position:relative;z-index:1;display:inline-flex;align-items:center;gap:12px;margin:34px 0 0;height:56px;padding:0 26px;border-radius:999px;background:var(--blue);color:var(--ink);font-size:18px;font-weight:800;letter-spacing:-.02em;transition:background-color .2s ease-out,scale .15s ease-out}
.write svg{width:18px;height:18px;transition:translate .3s var(--ease)}.write:hover{background:#fff}.write:hover svg{translate:4px 0}.write:active{scale:.97}
.info{position:absolute;z-index:1;right:var(--gx);top:46svh;width:min(34vw,470px);display:grid;grid-template-columns:1fr 1fr;gap:28px 28px}
.info .cap{margin:0 0 8px;color:#fff}.info ul{list-style:none;margin:0;padding:0;font-size:13.5px;line-height:1.55;color:#B5B5B5}
.info a:hover{color:#fff}
.base{position:absolute;z-index:1;left:var(--gx);right:var(--gx);bottom:22px;border-top:1px solid rgba(255,255,255,.16);padding-top:20px;display:grid;grid-template-columns:1fr auto;gap:8px 24px;align-items:end}
.base .w{display:flex;align-items:center;gap:16px;font-size:13px;color:#B5B5B5}
.base .w .wm{display:block;width:130px;aspect-ratio:8.246;--lg-word:#fff}
.base .w .wm svg{display:block;width:100%;height:100%}
.base nav{display:flex;gap:22px;font-size:14px;font-weight:500;flex-wrap:wrap;justify-content:flex-end}
.base nav a{transition:color .2s ease-out}.base nav a:hover{color:var(--blue)}
.base small{grid-column:1/3;font-size:12px;color:#8A8A8A}
/* motion: view() timelines where they exist, observer classes where they do not (the guide) */
.hero h1 .ln span{animation:lift 1s var(--ease) both}.hero h1 .ln:nth-child(2) span{animation-delay:.09s}.hero h1 .ln:nth-child(3) span{animation-delay:.18s}
.hero .panel-b{animation:slide 1s var(--ease) .3s both}.hero .intro,.hero .join,.hero .foot-l,.hero .foot-r{animation:fade 1s ease-out .6s both}
@keyframes lift{from{translate:0 105%}}
@keyframes slide{from{opacity:0;translate:-24px 0}}
@keyframes fade{from{opacity:0}}
@media (prefers-reduced-motion:no-preference){
  @supports ((animation-timeline:view()) and (animation-range:entry)){
    @keyframes rv{from{opacity:0;translate:0 44px}}
    @keyframes rule{from{scale:0 1}}
    @keyframes count{from{--n:0}}
    @keyframes drift{from{translate:0 7vh}to{translate:0 -7vh}}
    .rv{animation:rv linear both;animation-timeline:view();animation-range:entry 0% entry 50%}
    .col::before{content:"";position:absolute;left:0;right:0;top:-2px;height:2px;background:var(--rule);transform-origin:left;animation:rule linear both;animation-timeline:view();animation-range:entry 0% entry 60%}
    .col.b::before,.col.p::before{display:none}
    .count{counter-reset:c var(--n);--n:var(--t);animation:count linear both;animation-timeline:view();animation-range:entry 15% entry 75%}
    .count::after{content:counter(c)}.count .v{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
    .hero .ghost{animation:drift linear both;animation-timeline:scroll(root);animation-range:0 100svh}
    .dark .ghost{animation:drift linear both;animation-timeline:view();animation-range:cover}
  }
  @supports not ((animation-timeline:view()) and (animation-range:entry)){
    .rv{opacity:0;translate:0 44px;transition:opacity .8s var(--ease),translate .8s var(--ease)}.rv.in{opacity:1;translate:none}
  }
}
@media (max-width:900px){
  :root{--gx:18px}
  .sec{padding:76px var(--gx) 44px;min-height:0}
  .hero{min-height:100svh;display:flex;flex-direction:column}
  .hero .intro{position:static;width:auto;margin:6px 0 0;text-align:left}
  .hero h1{position:static;text-align:left;font-size:14.2vw;margin-top:18px}
  .hero .join{position:static;margin-top:26px}
  .hero .ghost{left:30vw;bottom:-6vh;width:96vw}
  .panel-b{position:static;width:auto;margin-top:30px;min-height:240px}
  .foot-l,.foot-r{position:static;margin-top:22px;text-align:left}.foot-l{display:flex;flex-wrap:wrap;gap:12px 24px}
  .numbers h2,.areas h2{font-size:15vw}
  .cols{grid-template-columns:1fr 1fr}.num{font-size:28vw}
  .method{display:block}.method h2{font-size:24vw;margin:20px 0 0}.method .right{margin-top:30px}
  .list a{grid-template-columns:34px minmax(0,1fr) 20px}.list .ds{grid-column:2/3;grid-row:2}
  .row5{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;margin:0 calc(var(--gx)*-1);padding:0 var(--gx);scrollbar-width:none}
  .area{flex:0 0 78%;scroll-snap-align:start}.card .lt{font-size:60vw}
  .join-h{font-size:21vw}
  .info{position:static;width:auto;margin-top:34px}
  .dark{display:flex;flex-direction:column}
  .base{position:static;margin-top:40px}
  .panel-v .row2{flex-wrap:wrap;gap:12px}.panel-v .st{margin-left:0}
}
@media (max-width:520px){.bar-in .cta-p{display:none}}
`;

const nav = [['firm', 'Firm'], ['numbers', 'Numbers'], ['method', 'Method'], ['areas', 'Areas'], ['join', 'Join']];

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Analytika – forside, forge-siden (sketch)</title><style>${css}</style></head><body>${logoDefs}${logoWordDef}
<header class="bar" id="bar"><div class="bar-in" id="barin">
<a class="brand" href="forside-forge.html" aria-label="Analytika, home"><svg aria-hidden="true"><use href="#lg-word"/></svg></a>
<nav class="links" aria-label="Primary"><button type="button" class="menu-btn" popovertarget="menu" popovertargetaction="toggle" aria-controls="menu">${MENU}<span>Menu</span></button>
<ul id="menu" class="menu" popover="auto">${nav.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul></nav>
<a class="cta-p" href="../site/about.html#join">Join us ${UP}</a>
</div></header>
<main>
<section class="sec hero" id="firm" data-theme="light" tabindex="-1" aria-label="Firm">
<div class="ghost" aria-hidden="true"><svg aria-hidden="true"><use href="#lg-mark"/></svg></div>
<div class="lab"><span>Firm</span></div>
<p class="intro">We work for the insurers of Norway, and some abroad.</p>
<h1 class="big"><span class="ln"><span>Consulting.</span></span><span class="ln"><span>Business</span></span><span class="ln"><span>development.</span></span></h1>
<a class="join" href="../site/about.html#join"><span class="round">${ARROW}</span><span>Join us</span></a>
<div class="panel-b"><div class="t"><svg aria-hidden="true"><use href="#lg-mark"/></svg>Analytika</div>
<p>We are actuaries, pricing specialists, data engineers and consultants in Oslo.<b>Five areas: Actuary, Pricing, Data platforms, Consulting, Business development.</b></p>
<a class="d" href="#areas">Details ${ARROW}</a></div>
<div class="foot-l"><div><small>Office</small><b>Oslo</b></div><span class="sl">// Analytika</span></div>
<p class="foot-r">Consulting<br>for insurers</p>
</section>

<section class="sec numbers" id="numbers" data-theme="light" tabindex="-1" aria-label="Numbers">
<div class="lab"><span>01 — By the numbers</span><span>Draft figures</span></div>
<h2 class="big rv">The firm<br>in numbers.</h2>
<div class="cols">
<div class="col rv"><span class="num count" style="--t:21" role="img" aria-label="21"><span class="v" aria-hidden="true">21</span></span><h3>People</h3><p class="sub">in the order we arrived</p><p class="cap">People</p><ul><li>Actuaries</li><li>Pricing specialists</li><li>Data engineers</li><li>Consultants</li></ul></div>
<div class="col b pad rv"><span class="num count" style="--t:5" role="img" aria-label="5"><span class="v" aria-hidden="true">5</span></span><h3>Areas</h3><p class="sub">one firm</p><p class="cap">Areas</p><ul><li>Actuary</li><li>Pricing</li><li>Data platforms</li><li>Consulting</li><li>Business development</li></ul></div>
<div class="col rv"><span class="num count" style="--t:4" role="img" aria-label="4"><span class="v" aria-hidden="true">4</span></span><h3>Fields in actuary</h3><p class="sub">under one area</p><p class="cap">Actuary</p><ul><li>Risk actuary</li><li>Compliance</li><li>Reserving</li><li>Life and pension</li></ul></div>
<div class="col p pad rv"><span class="num count" style="--t:4" role="img" aria-label="4"><span class="v" aria-hidden="true">4</span></span><h3>Products</h3><p class="sub">from Analytika Ventures</p><p class="cap">Products</p><ul><li>Indie</li><li>N Models</li><li>Triangles</li><li>AI</li></ul></div>
</div>
</section>

<section class="sec method" id="method" data-theme="light" tabindex="-1" aria-label="Method">
<div class="lab"><span>02 — Method</span><span>Five theses</span></div>
<h2 class="big rv">How<br>we<br>work.</h2>
<div class="right">
<ol class="list rv">${THESES.map(([n, d], i) => `<li><a href="../site/about.html"><span class="no">0${i + 1}</span><span class="nm">${n}</span><span class="ds">${d}</span>${UP}</a></li>`).join('')}</ol>
<div class="panel-v rv"><div class="row1"><span>Analytika Ventures</span><span>New ideas, funded and built</span></div><div class="row2"><span class="xl">Idea → Product</span><div class="st"><div><small>01</small>Idea</div><div><small>02</small>Funded</div><div><small>03</small>Built</div></div></div></div>
</div>
</section>

<section class="sec areas" id="areas" data-theme="light" tabindex="-1" aria-label="Areas">
<div class="lab"><span>03 — Areas</span><a href="../site/people.html">Meet the people →</a></div>
<h2 class="big rv">The five<br>areas.</h2>
<div class="row5">${AREAS.map((a, i) => `<div class="area rv"><a class="card ${a.cls}" href="../site/insights.html#${['actuary', 'pricing', 'data-platforms', 'consulting', 'business-development'][i]}"><span class="lt" aria-hidden="true">${a.l}</span><span class="pill">Area 0${i + 1}</span><span class="m">${a.k}</span><h3>${a.n}</h3></a><div><p class="cap">${a.n}</p><ul>${a.lines.map((l) => `<li>${l}</li>`).join('')}</ul></div></div>`).join('')}</div>
</section>

<section class="sec dark" id="join" data-theme="dark" tabindex="-1" aria-label="Join us">
<div class="ghost" aria-hidden="true"><svg aria-hidden="true"><use href="#lg-mark"/></svg></div>
<div class="lab"><span>04 — Join us</span><span><i></i>Open roles: to be confirmed</span></div>
<h2 class="big join-h">Want to<br>join us?</h2>
<p class="join-t">If you are good at what you do, we want to hear from you.</p>
<ul class="chips"><li><a href="mailto:info@analytika.no">info@analytika.no</a></li><li>Parkveien 41B, Oslo</li><li><a href="../site/about.html#join">Open roles</a></li></ul>
<a class="write" href="mailto:info@analytika.no">Write to us ${ARROW}</a>
<div class="info"><div><p class="cap">We are</p><ul><li>Actuaries</li><li>Pricing specialists</li><li>Data engineers</li><li>Consultants</li></ul></div><div><p class="cap">Where</p><ul><li>Parkveien 41B</li><li>0258 Oslo</li><li>Norway, and some abroad</li></ul></div><div><p class="cap">Areas</p><ul>${AREAS.map((a) => `<li>${a.n}</li>`).join('')}</ul></div><div><p class="cap">Contact</p><ul><li><a href="mailto:info@analytika.no">info@analytika.no</a></li><li><a href="../site/people.html">The people</a></li></ul></div></div>
<div class="base"><div class="w"><span class="wm" role="img" aria-label="Analytika"><svg aria-hidden="true"><use href="#lg-word"/></svg></span><span>// Oslo</span><span>Consulting for insurers</span></div><nav aria-label="Footer"><a href="#firm">Firm</a><a href="#numbers">Numbers</a><a href="#method">Method</a><a href="#areas">Areas</a><a href="../site/people.html">People</a></nav><small>© Analytika AS. Sketch: the wording and the figures are from earlier drafts, not final.</small></div>
</section>
</main>

<script>(function(){
var bar=document.getElementById('bar'),inn=document.getElementById('barin'),menu=document.getElementById('menu');
/* the navbar guide: inline when the row fits, a popover menu when it does not; one function from the observers */
var wide=null;
function layout(){
  var was=menu.matches&&menu.matches(':popover-open');
  bar.classList.add('is-measuring');menu.removeAttribute('popover');bar.classList.add('is-wide');
  var fits=inn.scrollWidth<=inn.clientWidth+1;
  if(!fits){bar.classList.remove('is-wide');menu.setAttribute('popover','auto');if(was&&menu.showPopover)try{menu.showPopover();}catch(e){}}
  requestAnimationFrame(function(){bar.classList.remove('is-measuring');});
  wide=fits;
}
layout();
if('ResizeObserver' in window){new ResizeObserver(function(){layout();}).observe(document.body);}
addEventListener('resize',layout);
[].forEach.call(menu.querySelectorAll('a'),function(a){a.addEventListener('click',function(){if(!bar.classList.contains('is-wide')&&menu.hidePopover)try{menu.hidePopover();}catch(e){}});});
/* the bar turns dark over the black screen */
var secs=[].slice.call(document.querySelectorAll('main section')),cur=null;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)bar.classList.toggle('dark',e.target.dataset.theme==='dark');});},{rootMargin:'-30px 0px -'+Math.max(0,innerHeight-80)+'px 0px'});secs.forEach(function(s){io.observe(s);});
/* scrollspy: native :target-current where it exists, aria-current and a class from an observer everywhere (the guide) */
var links=[].slice.call(menu.querySelectorAll('a'));
function mark(id){links.forEach(function(a){var on=a.getAttribute('href')==='#'+id;a.classList.toggle('target-current',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});}
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)mark(e.target.id);});},{rootMargin:'-50% 0px -50% 0px',threshold:0});secs.forEach(function(s){spy.observe(s);});
/* reveals where view() timelines are missing */
var view=CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
if(!view&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});},{threshold:.2});[].forEach.call(document.querySelectorAll('.rv'),function(el){ro.observe(el);});}
})();</script>
</body></html>`;

write('forside-forge.html', html);
