/* Round 14: particle clouds that become figures as you scroll, after https://remix.run/.
   What the reference does (looked at in a browser at 1440 x 900): one fixed full-screen WebGL2 canvas behind the whole page; a very large cloud of small
   additive points that, section by section, collects into a figure (a racetrack, a window, a car, the words AUTH / Routing / DATA TOOLKIT, a circuit board,
   a road) and scatters again on the way to the next; the page text sits in dark glass panels over it; a mono menu with letter keys; the logo changes
   colour per section.
   What this page does, for Analytika: the same mechanism, written without a library in about 300 lines of WebGL2. One buffer of positions and one of colours
   per figure; the vertex shader blends the figure you are leaving into the one you are entering, staggered per point so that it ripples, with a swirl of
   scatter in between; the scroll position (smoothed) is the blend; the pointer pushes the points away; the camera turns slowly and takes each figure's own
   angle. The figures are the things the firm works with, drawn only from points: a galaxy that gathers into the logo (27 spheres of points, taken from the
   logo's own circles), a run-off triangle in bars (Actuary), a loss distribution with its quantiles (Pricing), data flowing from sources through a hub to uses
   (Data platforms), a plan as bars in time (Consulting), a Galton board (Business development), and the wordmark, sampled from the logo's own letters (Join us).
   Panels: dark glass, in and out by scroll-driven animations. Colour: a dark ground, our blue as the light, white-blue for highlights, a dusty pink and a peach
   as the two sparks that the earlier rounds asked for.
   Following the Modern Web Guidance guides scrollytelling (named view timelines with a timeline scope, entry and exit ranges, reduced-motion guard, observer
   fallback) and efficient-background-processing (the loop stops when the tab is hidden and when the page is not drawing). The canvas is decoration (aria-hidden);
   every word is real HTML. One file, no libraries. */
import { readFileSync } from 'node:fs';
import { write, logoDefs } from './explore-shared.mjs';

const FONT = (f) => 'data:font/woff2;base64,' + readFileSync(new URL('../assets/vendor/fonts/' + f, import.meta.url)).toString('base64');

/* the logo's own geometry: the mark is 27 circles, the wordmark 9 letters */
const svg = readFileSync(new URL('../assets/logo/logo.svg', import.meta.url), 'utf8');
const parsed = svg.match(/<path\b[^>]*\/>/g).map((p) => {
  const d = p.match(/ d="([^"]+)"/)[1];
  const nums = d.match(/-?\d+(\.\d+)?/g).map(Number);
  const xs = nums.filter((_, i) => i % 2 === 0), ys = nums.filter((_, i) => i % 2 === 1);
  const fill = p.match(/fill="rgb\(([^)]+)\)"/)[1];
  return { d, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), cls: fill.startsWith('11.79') ? 0 : fill.startsWith('10.59') ? 1 : 2 };
});
const markP = parsed.filter((p) => p.x1 < 740), wordP = parsed.filter((p) => p.x0 >= 740);
const mx0 = Math.min(...markP.map((p) => p.x0)), mx1 = Math.max(...markP.map((p) => p.x1)), my0 = Math.min(...markP.map((p) => p.y0)), my1 = Math.max(...markP.map((p) => p.y1));
const sc = 2 / (my1 - my0), cxm = (mx0 + mx1) / 2, cym = (my0 + my1) / 2;
const MARK = markP.map((p) => [+(((p.x0 + p.x1) / 2 - cxm) * sc).toFixed(4), +(-((p.y0 + p.y1) / 2 - cym) * sc).toFixed(4), +(((p.x1 - p.x0) / 2) * sc).toFixed(4), p.cls]);
const wx0 = Math.min(...wordP.map((p) => p.x0)), wx1 = Math.max(...wordP.map((p) => p.x1)), wy0 = Math.min(...wordP.map((p) => p.y0)), wy1 = Math.max(...wordP.map((p) => p.y1));
const WORD = { d: wordP.map((p) => p.d), x0: wx0, y0: wy0, w: wx1 - wx0, h: wy1 - wy0 };

const SECTIONS = [
  { id: 'firm', ac: '#8FD0F3', side: 'l', kind: 'hero' },
  { id: 'actuary', n: '01', t: 'Actuary', ac: '#1B92D0', side: 'r', sub: 'Reserving, risk and compliance.', p: 'Four fields: risk actuary, compliance, reserving, and life and pension. Capital models, Solvency II and an independent view on whether the reserves are sufficient.', cap: 'A run-off triangle' },
  { id: 'pricing', n: '02', t: 'Pricing', ac: '#F0A8BA', side: 'l', sub: 'Advanced tariffs and pricing models.', p: 'Tariff development and analytics for insurers: the rating factors, the models behind them, and what a change in them does to the portfolio.', cap: 'A loss distribution and its quantiles' },
  { id: 'data-platforms', n: '03', t: 'Data platforms', ac: '#8FD0F3', side: 'r', sub: 'Warehouses, pipelines and analytics.', p: 'Data warehouses and machine learning: the platforms that claims, policy and portfolio data run on, and the models that sit on top of them.', cap: 'Data from sources, through a hub, to uses' },
  { id: 'consulting', n: '04', t: 'Consulting', ac: '#E9A27F', side: 'l', sub: 'Programs, projects and delivery.', p: 'Business consulting and project management: from the first plan to the delivery, for the insurer’s own programs.', cap: 'A plan, as bars in time' },
  { id: 'business-development', n: '05', t: 'Business development', ac: '#F0A8BA', side: 'r', sub: 'New ideas, funded and built.', p: 'Analytika Ventures builds products from ideas that start inside the firm, and funds them: Indie, N Models, Triangles and AI.', cap: 'A Galton board: chance settling into a curve' },
  { id: 'join', ac: '#1B92D0', side: 'c', kind: 'join' },
];

const sections = SECTIONS.map((s, i) => {
  if (s.kind === 'hero') return `<section class="s" id="${s.id}" data-ac="${s.ac}" data-i="${i}" aria-label="Firm"><div class="panel hero-p"><p class="mono">Analytika AS · Oslo</p><h1>Consulting.<br>Business development.</h1><p class="lede">We work for the insurers of Norway, and some abroad.</p><div class="row"><a class="btn" href="../site/about.html#join">Join us</a><a class="btn ghost" href="#actuary">The five areas</a></div></div><p class="scroll mono" aria-hidden="true">Scroll</p></section>`;
  if (s.kind === 'join') return `<section class="s join" id="${s.id}" data-ac="${s.ac}" data-i="${i}" aria-label="Join us"><div class="panel join-p"><p class="mono">06 — Join us</p><h2>Want to join us?</h2><p class="lede">If you are good at what you do, we want to hear from you.</p><div class="row"><a class="btn" href="mailto:info@analytika.no">Write to us</a><a class="btn ghost" href="../site/people.html">Meet the people</a></div><p class="mono small">Analytika AS · Parkveien 41B, 0258 Oslo · info@analytika.no</p></div></section>`;
  return `<section class="s ${s.side}" id="${s.id}" data-ac="${s.ac}" data-i="${i}" aria-label="${s.t}"><div class="panel"><p class="mono">${s.n} — ${s.t}</p><h2>${s.t}</h2><p class="sub">${s.sub}</p><p class="body">${s.p}</p><p class="mono cap">${s.cap}</p></div></section>`;
}).join('\n');

/* the named view timelines (the scrollytelling guide): one per section, in scope on the root */
const TL = SECTIONS.map((_, i) => `--tl-${i}`);
const tlCss = SECTIONS.map((_, i) => `.s:nth-child(${i + 1}){view-timeline:--tl-${i} block}.s:nth-child(${i + 1}) .panel{animation-timeline:--tl-${i}}`).join('');

const css = `
@font-face{font-family:"Hanken Grotesk";src:url(${FONT('hanken-grotesk-latin-400-normal.woff2')}) format("woff2");font-weight:400;font-display:block}
@font-face{font-family:"Hanken Grotesk";src:url(${FONT('hanken-grotesk-latin-500-normal.woff2')}) format("woff2");font-weight:500;font-display:block}
@font-face{font-family:"Hanken Grotesk";src:url(${FONT('hanken-grotesk-latin-800-normal.woff2')}) format("woff2");font-weight:800;font-display:block}
@font-face{font-family:"Space Mono";src:url(${FONT('space-mono-latin-400-normal.woff2')}) format("woff2");font-weight:400;font-display:block}
:root{--bg:#05080F;--ink:#EAF1F8;--soft:#AEBBCC;--ac:#8FD0F3;--ease:cubic-bezier(.22,1,.36,1);--gx:clamp(18px,4vw,56px)}
*{box-sizing:border-box}
html{background:var(--bg);-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.55 "Hanken Grotesk","Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
:where(a,button):focus-visible{outline:2px solid var(--ac);outline-offset:3px;border-radius:6px}
.mono{font-family:"Space Mono",ui-monospace,monospace;font-size:12px;line-height:1.4;letter-spacing:.06em;text-transform:uppercase;margin:0}
#gl{position:fixed;inset:0;width:100%;height:100%;display:block;z-index:0}
.no-gl body{background:radial-gradient(60% 50% at 70% 40%,#0B2A44 0,#05080F 70%)}.no-gl #gl{display:none}
.bar{position:fixed;z-index:10;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:18px var(--gx);pointer-events:none}
.bar>*{pointer-events:auto}
.logo{display:block;width:150px;aspect-ratio:5.349;--lg-ink:var(--ac);--lg-blue:var(--ac);--lg-deep:var(--ac);--lg-word:var(--ink)}
.logo svg{display:block;width:100%;height:100%}
.menu{display:flex;gap:22px}
.menu a{font-family:"Space Mono",ui-monospace,monospace;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--soft);transition:color .2s ease-out}
.menu a b{font-weight:400;color:var(--ac)}.menu a:hover{color:var(--ink)}
main{position:relative;z-index:1}
.s{position:relative;min-height:150vh;min-height:150svh;padding:0 var(--gx);display:flex;align-items:flex-start}
.s.l{justify-content:flex-start}.s.r{justify-content:flex-end}.s.c{justify-content:center}
.panel{position:sticky;top:max(18svh,110px);width:min(100%,460px);margin-top:max(12svh,90px);padding:30px 30px 28px;border-radius:20px;background:rgba(9,14,26,.8);border:1px solid rgba(255,255,255,.1);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 20px 60px rgba(0,0,0,.4)}
.panel .mono{color:var(--ac)}
.panel h2{margin:14px 0 6px;font-size:clamp(34px,3.6vw,52px);line-height:.98;font-weight:800;letter-spacing:-.04em;text-wrap:balance}
.panel .sub{margin:0 0 12px;font-size:17px;font-weight:500;color:var(--ink)}
.panel .body{margin:0;font-size:15px;color:var(--soft);text-wrap:pretty}
.panel .cap{margin-top:20px;padding-top:14px;border-top:1px solid rgba(255,255,255,.12);color:var(--soft)}
.hero-p{margin-top:max(16svh,120px);width:min(100%,640px)}
.hero-p h1{margin:14px 0 14px;font-size:clamp(44px,6.4vw,92px);line-height:.92;font-weight:800;letter-spacing:-.045em}
.lede{margin:0 0 22px;font-size:18px;color:var(--soft);max-width:26em}
.row{display:flex;gap:10px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;height:44px;padding:0 22px;border-radius:999px;background:var(--ac);color:#05080F;font-weight:800;font-size:15px;letter-spacing:-.01em;transition:scale .15s ease-out,background-color .2s ease-out}
.btn:hover{background:#fff}.btn:active{scale:.97}
.btn.ghost{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(255,255,255,.28)}.btn.ghost:hover{background:rgba(255,255,255,.1)}
.small{margin-top:22px;color:var(--soft)!important}
.scroll{position:absolute;left:50%;bottom:6svh;translate:-50% 0;color:var(--soft)}
.scroll::after{content:"";display:block;width:1px;height:34px;margin:10px auto 0;background:linear-gradient(var(--ac),transparent)}
.join-p{width:min(100%,560px);margin-top:max(58svh,360px)}
.join-p h2{font-size:clamp(42px,5vw,74px)}
footer{position:relative;z-index:1;padding:40px var(--gx) 30px;color:var(--soft)}
footer .mono,.small{text-transform:none!important;letter-spacing:.02em}
/* panels in and out with the scroll (the scrollytelling guide: named timelines, entry and exit ranges) */
@media (prefers-reduced-motion:no-preference){
  @supports ((animation-timeline:scroll()) and (animation-range:0% 100%)){
    html{timeline-scope:${TL.join(',')}}
    @keyframes panel-in{from{opacity:0;translate:0 40px;filter:blur(6px)}}
    @keyframes panel-out{to{opacity:0;translate:0 -30px}}
    .panel{animation:panel-in auto linear both,panel-out auto linear forwards;animation-range:entry 15% entry 55%,exit 25% exit 60%}
    ${tlCss}
  }
}
@media (max-width:760px){
  .menu a:not(:last-child){display:none}
  .logo{width:124px}
  .s{align-items:flex-end;min-height:170svh}
  .panel{top:auto;bottom:max(4svh,16px);position:sticky;margin-top:0;width:100%;padding:22px}
  .hero-p{margin-top:0;width:100%}.join-p{margin-top:0}
  .s.l,.s.r,.s.c{justify-content:center}
}
`;

const FRAG = [
  '#version 300 es', 'precision mediump float;', 'in vec3 vCol;', 'out vec4 o;',
  'void main(){vec2 c=gl_PointCoord-0.5;float a=exp(-dot(c,c)*18.0);if(a<0.02)discard;o=vec4(vCol*a*0.9,a);}',
].join('\n');
const VERT = [
  '#version 300 es', 'precision highp float;',
  'in vec3 aA;in vec3 aB;in vec3 cA;in vec3 cB;in float aSeed;',
  'uniform float uT,uTime,uAspect,uPx,uScA,uScB,uMouseOn;uniform vec3 uOffA,uOffB;uniform mat3 uRot;uniform vec2 uMouse;',
  'out vec3 vCol;',
  'void main(){',
  ' float st=clamp(uT*1.7-aSeed*0.7,0.0,1.0);st=st*st*(3.0-2.0*st);',
  ' vec3 p=mix(aA*uScA+uOffA,aB*uScB+uOffB,st);',
  ' float m=sin(3.14159265*st);',
  ' vec3 n=vec3(sin(aSeed*61.0+uTime*0.9),cos(aSeed*83.0+uTime*0.7),sin(aSeed*47.0+uTime*0.8));',
  ' p+=n*m*(0.25+0.9*fract(aSeed*17.0));',
  ' p+=0.006*vec3(sin(uTime*0.6+aSeed*40.0),cos(uTime*0.5+aSeed*27.0),sin(uTime*0.4+aSeed*13.0));',
  ' p=uRot*p;',
  ' float zc=p.z+4.2;',
  ' vec2 ndc=p.xy/zc*2.6;ndc.x/=uAspect;',
  ' vec2 d=ndc-uMouse;d.x*=uAspect;float dist=length(d);',
  ' ndc+=normalize(d+vec2(1e-5))*vec2(1.0/uAspect,1.0)*uMouseOn*smoothstep(0.34,0.0,dist)*0.075;',
  ' gl_Position=vec4(ndc,0.0,1.0);',
  ' gl_PointSize=clamp((1.0+1.6*fract(aSeed*13.0))*uPx*(4.2/zc),1.0,10.0);',
  ' vCol=mix(cA,cB,st)*(0.55+0.45*smoothstep(5.4,3.0,zc));',
  '}',
].join('\n');

const JS = `
(function(){
var MARK=${JSON.stringify(MARK)},WORD=${JSON.stringify(WORD)},VERT=${JSON.stringify(VERT)},FRAG=${JSON.stringify(FRAG)};
var cv=document.getElementById('gl');
var gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl){document.documentElement.classList.add('no-gl');return;}
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var small=Math.min(innerWidth,innerHeight)<700||innerWidth<700;
var N=small?36000:84000;
/* ---------- the figures: N points each, positions and colours ---------- */
function rng(s){s=s>>>0;return function(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
function gauss(r){return Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.2831853*r());}
function sph(r){var u=r()*2-1,a=r()*6.2831853,s=Math.sqrt(1-u*u);return [s*Math.cos(a),u,s*Math.sin(a)];}
var C={W:[.82,.93,1],B:[.11,.62,.9],D:[.05,.42,.72],P:[.96,.62,.74],Q:[.96,.66,.48],M:[.5,.62,.95]};
function mix(a,b,t){t=Math.max(0,Math.min(1,t));return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
function mk(){return {p:new Float32Array(N*3),c:new Uint8Array(N*3)};}
function put(o,i,x,y,z,c,k){k=k==null?1:k;o.p[i*3]=x;o.p[i*3+1]=y;o.p[i*3+2]=z;o.c[i*3]=Math.min(255,c[0]*k*255);o.c[i*3+1]=Math.min(255,c[1]*k*255);o.c[i*3+2]=Math.min(255,c[2]*k*255);}
function boxPt(r,w,h,d){/* a point on the surface of a box, w x h x d, centred in x and z, standing on y=0 */
  var a=[w*d,w*d,w*h,w*h,d*h,d*h],t=0,i;for(i=0;i<6;i++)t+=a[i];var q=r()*t;for(i=0;i<6&&q>a[i];i++)q-=a[i];
  var u=r(),v=r();switch(i){case 0:return [(u-.5)*w,h,(v-.5)*d,1];case 1:return [(u-.5)*w,0,(v-.5)*d,0];case 2:return [(u-.5)*w,v*h,d/2,.5];case 3:return [(u-.5)*w,v*h,-d/2,.5];case 4:return [w/2,v*h,(u-.5)*d,.6];default:return [-w/2,v*h,(u-.5)*d,.6];}}
var S=[];
/* 0: a galaxy, the cloud the page starts as */
(function(){var o=mk(),r=rng(11);for(var i=0;i<N;i++){var arm=Math.floor(r()*3),rad=Math.pow(r(),.6)*2.2,ang=rad*2.3+arm*2.0944+gauss(r)*(.32/(rad+.35));var x=Math.cos(ang)*rad,z=Math.sin(ang)*rad,y=gauss(r)*.1*(1.2-rad/2.6);var core=Math.exp(-rad*1.5);var c=mix(mix(C.D,C.B,rad/1.3),C.W,core);if(r()<.03)c=C.P;put(o,i,x,y,z,c,.5+.5*r());}S[0]=o;})();
/* 1: the logo, 27 spheres of points */
(function(){var o=mk(),r=rng(21),cum=[],tot=0;MARK.forEach(function(m){tot+=m[2]*m[2];cum.push(tot);});
 for(var i=0;i<N;i++){var q=r()*tot,k=0;while(cum[k]<q)k++;var m=MARK[k],d=sph(r);var sh=.4+.6*Math.max(0,d[0]*-.35+d[1]*.6+d[2]*.72);var base=m[3]===1?C.B:m[3]===2?C.D:C.M;var c=mix(base,C.W,Math.max(0,sh-.75)*2.2);put(o,i,m[0]+d[0]*m[2],m[1]+d[1]*m[2],d[2]*m[2]*.9,c,.55+.6*sh);}S[1]=o;})();
/* 2: a run-off triangle in bars */
(function(){var o=mk(),r=rng(31),cells=[];for(var a=0;a<7;a++)for(var b=0;b<7-a;b++)cells.push([(b-2.9)*.37,(a-2.9)*.37,.07+.5*Math.pow(1-(a+b)/7.2,1.2),a+b]);
 for(var i=0;i<N;i++){if(r()<.07){var ce=cells[Math.floor(r()*cells.length)];put(o,i,ce[0]+(r()-.5)*.36,-.28,ce[1]+(r()-.5)*.36,C.M,.35);continue;}
  var c=cells[Math.floor(r()*cells.length)],p=boxPt(r,.31,c[2],.31);var col=mix(C.W,C.B,c[3]/6);put(o,i,c[0]+p[0],p[1]-.28,c[1]+p[2],col,.55+.55*p[3]);}S[2]=o;})();
/* 3: a loss distribution and its quantiles */
(function(){var o=mk(),r=rng(41),sg=.58,pdf=function(x){return Math.exp(-x*x/(2*sg*sg));},Q=[-1.64,-1.28,-.84,-.52,-.25,0,.25,.52,.84,1.28,1.64];
 for(var i=0;i<N;i++){var u=r(),x=(r()*2-1)*1.75,h=pdf(x)*1.25;
  if(u<.4){put(o,i,x,h-.62+gauss(r)*.004,(r()*2-1)*.42,mix(C.B,C.W,pdf(x)),.9);}
  else if(u<.7){put(o,i,x,-.62+r()*h,(r()*2-1)*.42,mix(C.D,C.B,pdf(x)),.55);}
  else if(u<.9){var xq=Q[Math.floor(r()*Q.length)]*sg,hq=pdf(xq)*1.25;put(o,i,xq+gauss(r)*.004,-.62+r()*hq,gauss(r)*.008,C.P,1.1);}
  else{var s=r()<.5?-1:1,t=r();put(o,i,(t*2-1)*1.75,-.62,s*.42+gauss(r)*.004,C.M,.6);}}S[3]=o;})();
/* 4: data from sources, through a hub, to uses */
(function(){var o=mk(),r=rng(51),Y=[.95,.32,-.32,-.95],Z=[.35,-.35,.35,-.35],L=[],R=[],H=[0,0,0],links=[];
 for(var k=0;k<4;k++){L.push([-1.4,Y[k],Z[k]]);R.push([1.4,Y[k],-Z[k]]);}
 for(k=0;k<4;k++){links.push([L[k],[-.7,Y[k]*.5,Z[k]*1.7],H]);links.push([H,[.7,Y[k]*.5,-Z[k]*1.7],R[k]]);var j=(k+1)%4,sgn=k%2?1:-1;links.push([L[k],[0,(Y[k]+Y[j])/2+.55*sgn,1.15*sgn],R[j]]);}
 var nodes=L.concat(R);
 for(var i=0;i<N;i++){if(r()<.3){var hub=r()<.3,nd=hub?H:nodes[Math.floor(r()*8)],rr=hub?.26:.11,d=sph(r);var sh=.5+.5*Math.max(0,d[1]*.6+d[2]*.6);put(o,i,nd[0]+d[0]*rr,nd[1]+d[1]*rr,nd[2]+d[2]*rr,hub?C.W:C.P,.5+.7*sh);}
  else{var lk=links[Math.floor(r()*links.length)],t=r(),a=1-t;var x=a*a*lk[0][0]+2*a*t*lk[1][0]+t*t*lk[2][0],y=a*a*lk[0][1]+2*a*t*lk[1][1]+t*t*lk[2][1],z=a*a*lk[0][2]+2*a*t*lk[1][2]+t*t*lk[2][2];put(o,i,x+gauss(r)*.012,y+gauss(r)*.012,z+gauss(r)*.012,mix(C.B,C.W,Math.sin(t*3.14159)),.8);}}S[4]=o;})();
/* 5: a plan, as bars in time */
(function(){var o=mk(),r=rng(61),B=[[-1.5,-.5,.9,0],[-.95,.3,.3,.28],[-.2,1.2,-.3,0],[.7,1.5,-.9,.28]];
 for(var i=0;i<N;i++){var u=r();
  if(u<.84){var b=B[Math.floor(r()*4)],w=b[1]-b[0],p=boxPt(r,w,.2,.3);var t=(p[0]/w+.5);put(o,i,(b[0]+b[1])/2+p[0],b[2]+p[1]-.1,b[3]+p[2],mix(C.Q,C.W,t*.6),.6+.5*p[3]);}
  else if(u<.93){var tk=Math.floor(r()*9),x=-1.6+tk*.4;put(o,i,x+gauss(r)*.004,-1.25+r()*(tk%4===0?.2:.08),gauss(r)*.004,C.M,.8);}
  else if(u<.97){put(o,i,(r()*2-1)*1.6,-1.25+gauss(r)*.004,gauss(r)*.004,C.M,.7);}
  else{var m=r()<.5?-.5:1.2;put(o,i,m+gauss(r)*.004,-1.25+r()*2.3,gauss(r)*.004,C.P,.6);}}S[5]=o;})();
/* 6: a Galton board: pegs, falling balls, the heap that becomes a bell */
(function(){var o=mk(),r=rng(71),pegs=[];for(var a=0;a<7;a++)for(var b=0;b<=a;b++)pegs.push([(b-a/2)*.36,1.15-a*.27]);
 var binom=[1,8,28,56,70,56,28,8,1],mxb=70;
 for(var i=0;i<N;i++){var u=r();
  if(u<.1){var pg=pegs[Math.floor(r()*pegs.length)],d=sph(r);put(o,i,pg[0]+d[0]*.05,pg[1]+d[1]*.05,d[2]*.05,C.W,1);}
  else if(u<.2){var x=(r()*2-1)*1.1,y=-1.1+r()*2.3;put(o,i,x+gauss(r)*.004,y,gauss(r)*.004,C.P,.7);}
  else if(u<.26){var k=Math.floor(r()*10);put(o,i,(k-4.5)*.3+gauss(r)*.003,-1.32+r()*.9,(r()*2-1)*.17,C.M,.55);}
  else{var k=Math.floor(r()*9),h=binom[k]/mxb*.82,x=(k-4)*.3+(r()-.5)*.22,y=-1.32+Math.pow(r(),.8)*h;put(o,i,x,y,(r()*2-1)*.15,mix(C.B,C.W,(y+1.32)/.9),.55+.5*r());}}S[6]=o;})();
/* 7: the wordmark, sampled from the logo's own letters */
(function(){var o=mk(),r=rng(81),W=1400,H=Math.round(W*WORD.h/WORD.w),cn=document.createElement('canvas');cn.width=W;cn.height=H;var x=cn.getContext('2d');var k=W/WORD.w;x.fillStyle='#fff';x.scale(k,k);x.translate(-WORD.x0,-WORD.y0);WORD.d.forEach(function(d){x.fill(new Path2D(d));});
 var px=x.getImageData(0,0,W,H).data,pts=[];for(var j=0;j<H;j+=2)for(var i=0;i<W;i+=2)if(px[(j*W+i)*4+3]>128)pts.push([i/W,j/H]);
 for(var q=0;q<N;q++){var p=pts[Math.floor(r()*pts.length)];var xx=(p[0]-.5)*3.5,yy=-(p[1]-.5)*3.5*WORD.h/WORD.w;put(o,q,xx+gauss(r)*.004,yy+gauss(r)*.004,(r()*2-1)*.05,mix(C.W,C.B,p[0]*1.1),.6+.5*r());}S[7]=o;})();
/* where each figure sits and how it is turned: x, y, scale, yaw, pitch */
var CFG=[[0,0,1,0,.9],[.75,.05,1.15,-.25,.12],[-.55,-.08,.86,.4,.78],[.8,0,1.05,-.45,.2],[-.8,0,.95,.5,.15],[.8,0,1,-.5,.35],[-.8,0,1,.4,.1],[0,.64,.95,0,0]];
var BG=[[5,8,15],[5,9,18],[5,10,20],[9,8,18],[5,10,20],[11,8,12],[9,8,17],[5,8,15]];
/* ---------- GL ---------- */
function sh(t,s){var h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));return h;}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VERT));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){document.documentElement.classList.add('no-gl');return;}
gl.useProgram(pr);
var L={};['aA','aB','cA','cB','aSeed'].forEach(function(n){L[n]=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(L[n]);});
var U={};['uT','uTime','uAspect','uPx','uScA','uScB','uMouseOn','uOffA','uOffB','uRot','uMouse'].forEach(function(n){U[n]=gl.getUniformLocation(pr,n);});
var PB=[],CB=[],seed=new Float32Array(N),rs=rng(5);for(var i=0;i<N;i++)seed[i]=rs();
S.forEach(function(s){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,s.p,gl.STATIC_DRAW);PB.push(b);var c=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,c);gl.bufferData(gl.ARRAY_BUFFER,s.c,gl.STATIC_DRAW);CB.push(c);});
var SB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,SB);gl.bufferData(gl.ARRAY_BUFFER,seed,gl.STATIC_DRAW);gl.vertexAttribPointer(L.aSeed,1,gl.FLOAT,false,0,0);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.disable(gl.DEPTH_TEST);
var dpr=Math.min(devicePixelRatio||1,small?2:1.75),W=0,H=0,aspect=1;
function size(){W=Math.round(innerWidth*dpr);H=Math.round(innerHeight*dpr);cv.width=W;cv.height=H;gl.viewport(0,0,W,H);aspect=W/H;}
size();addEventListener('resize',size);
/* ---------- scroll, pointer, time ---------- */
var intro=!reduce,secs=[].slice.call(document.querySelectorAll('.s')),pos=reduce?1:0,mouse=[0,0],mouseOn=0,mt=0,last=performance.now(),run=true,ac=document.body;
function se(t){return t*t*(3-2*t);}
function target(){var cy=innerHeight*.55,n=secs.length,tops=secs.map(function(s){return s.getBoundingClientRect().top;});
  if(tops[0]>cy)return 1;
  for(var i=0;i<n;i++){var a=tops[i],b=i<n-1?tops[i+1]:a+secs[i].offsetHeight;if(cy>=a&&cy<b){var f=(cy-a)/(b-a);var t=i<n-1?se(Math.max(0,Math.min(1,(f-.55)/.45))):0;return 1+i+t;}}
  return n;}
var MS=[1,.62,.62,.38,.48,.42,.5,.38];
function cfg(i){var c=CFG[i].slice();if(aspect<1){c[0]=0;c[1]=.7;c[2]=CFG[i][2]*Math.min(1,MS[i]*aspect/.46);}return c;}
function rot(yaw,pit){var cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
  /* R = Rx(pit) * Ry(yaw), column-major */
  return new Float32Array([cy,sy*sp,-sy*cp, 0,cp,sp, sy,-cy*sp,cy*cp]);}
function frame(now){
  if(!run)return;requestAnimationFrame(frame);
  var dt=Math.min(.05,(now-last)/1000);last=now;
  var tg=target();if(intro&&(pos>.985||tg>1.05))intro=false;pos+=(tg-pos)*(1-Math.exp(-dt*(reduce?30:(intro?1.0:3.2))));
  var p=Math.max(0,Math.min(7,pos)),a=Math.min(6,Math.floor(p)),b=a+1,t=p-a,e=se(t);
  var ca=cfg(a),cb=cfg(b);
  var tm=reduce?0:now/1000;
  mouseOn+=((mt>0?1:0)-mouseOn)*(1-Math.exp(-dt*5));mt=Math.max(0,mt-dt);
  var yaw=ca[3]+(cb[3]-ca[3])*e+Math.sin(tm*.12)*.18+mouse[0]*.22,pit=ca[4]+(cb[4]-ca[4])*e+mouse[1]*.12;
  gl.uniform1f(U.uT,t);gl.uniform1f(U.uTime,tm);gl.uniform1f(U.uAspect,aspect);gl.uniform1f(U.uPx,dpr*(small?1.25:1.15));
  gl.uniform1f(U.uScA,ca[2]);gl.uniform1f(U.uScB,cb[2]);gl.uniform3f(U.uOffA,ca[0],ca[1],0);gl.uniform3f(U.uOffB,cb[0],cb[1],0);
  gl.uniformMatrix3fv(U.uRot,false,rot(yaw,pit));gl.uniform2f(U.uMouse,mouse[0],mouse[1]);gl.uniform1f(U.uMouseOn,reduce?0:mouseOn);
  var ba=BG[a],bb=BG[b],bg=[0,1,2].map(function(k){return (ba[k]+(bb[k]-ba[k])*e)/255;});gl.clearColor(bg[0],bg[1],bg[2],1);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindBuffer(gl.ARRAY_BUFFER,PB[a]);gl.vertexAttribPointer(L.aA,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,PB[b]);gl.vertexAttribPointer(L.aB,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,CB[a]);gl.vertexAttribPointer(L.cA,3,gl.UNSIGNED_BYTE,true,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,CB[b]);gl.vertexAttribPointer(L.cB,3,gl.UNSIGNED_BYTE,true,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,SB);gl.vertexAttribPointer(L.aSeed,1,gl.FLOAT,false,0,0);
  gl.drawArrays(gl.POINTS,0,N);
  /* the logo and the links take the colour of the section you are in */
  var i=Math.max(0,Math.min(secs.length-1,Math.round(p-1)));var c=secs[i].dataset.ac;if(c!==ac.dataset.c){ac.dataset.c=c;document.documentElement.style.setProperty('--ac',c);}
}
addEventListener('pointermove',function(e){mouse[0]=e.clientX/innerWidth*2-1;mouse[1]=-(e.clientY/innerHeight*2-1);mt=.25;});
/* the guide: no drawing while the tab is hidden */
document.addEventListener('visibilitychange',function(){if(document.hidden){run=false;}else if(!run){run=true;last=performance.now();requestAnimationFrame(frame);}});
requestAnimationFrame(frame);
/* letter keys, as in the menu */
addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest&&e.target.closest('input,textarea'))return;var k=e.key.toLowerCase(),m={p:'../site/people.html',i:'../site/insights.html',o:'../site/about.html',j:'#join'}[k];if(m){if(m.charAt(0)==='#')document.querySelector(m).scrollIntoView({behavior:reduce?'auto':'smooth'});else location.href=m;}});
/* the panels where scroll-driven animations are missing: they simply stay visible (nothing is hidden by script) */
})();
`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Analytika – forside, partikkelskyer (sketch)</title><style>${css}</style></head><body>${logoDefs}
<canvas id="gl" aria-hidden="true"></canvas>
<header class="bar"><a class="logo" href="forside-partikler.html" aria-label="Analytika, home"><svg aria-hidden="true"><use href="#lg-full"/></svg></a>
<nav class="menu" aria-label="Pages"><a href="../site/people.html"><b>[P]</b> People</a><a href="../site/insights.html"><b>[I]</b> Insights</a><a href="../site/about.html"><b>[O]</b> About us</a><a href="#join"><b>[J]</b> Join us</a></nav></header>
<main>
${sections}
</main>
<footer><p class="mono">Sketch · the figures are drawn from points and claim nothing · wording from earlier drafts</p></footer>
<script>${JS}</script>
</body></html>`;

write('forside-partikler.html', html);
