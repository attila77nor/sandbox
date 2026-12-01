/* Analytika, the site: one script for every page. Each part looks for its own element and does nothing when it is not there.
   Without JavaScript every page is complete (the text is real, the links are links); this adds the motion and the small tools. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var rmq=matchMedia('(prefers-reduced-motion: reduce)'),reduce=function(){return rmq.matches};
var root=document.documentElement;
var clamp=function(v,a,b){return Math.min(b,Math.max(a,v))};
var narrow=matchMedia('(max-width: 991px)');

/* ---------- the lines come out of a blur; the rules are drawn; the rest fades in ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var t=e.target._rule||e.target;t.classList.add('in');var lines=t.classList.contains('ln')?[t]:$$('.ln',t);var last=lines[lines.length-1]||t;var done=function(){t.classList.add('done')};
  if(reduce()){done();return;}last.addEventListener('animationend',done,{once:true});t.addEventListener('animationend',function(ev){if(ev.target===t)done()},{once:true});setTimeout(done,2600+lines.length*120);});},{rootMargin:'0px 0px -8% 0px',threshold:.15});
$$('.rv,.fadein').forEach(function(el){if(el.classList.contains('rule')){el.parentElement._rule=el;io.observe(el.parentElement)}else io.observe(el)});

/* ---------- the figures run only while they are on screen ---------- */
if('IntersectionObserver' in window){var fio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('on',e.isIntersecting)})},{rootMargin:'60px'});$$('.visual').forEach(function(v){fio.observe(v)});}
else $$('.visual').forEach(function(v){v.classList.add('on')});

/* ---------- the menu ---------- */
(function(){var m=$('#menu'),b=$('#mbtn');if(!m||!b)return;m.addEventListener('toggle',function(e){b.setAttribute('aria-expanded',String(e.newState==='open'))});$$('a',m).forEach(function(a){a.addEventListener('click',function(){if(m.hidePopover)m.hidePopover()})});})();

/* ---------- the grid square ---------- */
(function(){var b=$('#gridbtn'),l=$('#lines');if(!b||!l)return;b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'Hide the grid':'Show the grid');l.classList.toggle('on',on);$$('i',l).forEach(function(c,i){c.style.transitionDelay=(on?i*40:(7-i)*20)+'ms'});});})();

/* ---------- a link to an area opens the colour as a circle from where you clicked (cross-document view transition) ---------- */
addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-wipe]');if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey)return;try{sessionStorage.setItem('analytika-wipe',(e.clientX||innerWidth/2)+','+(e.clientY||innerHeight/2))}catch(x){}});
addEventListener('pagereveal',function(e){if(!e.viewTransition)return;var w=null;try{w=sessionStorage.getItem('analytika-wipe');sessionStorage.removeItem('analytika-wipe')}catch(x){}if(!w||reduce())return;
  var xy=w.split(','),x=+xy[0],y=+xy[1];try{e.viewTransition.types.add('wipe')}catch(x2){}
  e.viewTransition.ready.then(function(){var r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));root.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+r+'px at '+x+'px '+y+'px)']},{duration:800,easing:'cubic-bezier(.77,0,.175,1)',pseudoElement:'::view-transition-new(root)'})}).catch(function(){});});

/* ---------- the front: the header is transparent over the photograph; the mark grows from a rectangle into the triangle and breaks up into the dots ---------- */
(function(){var hero=$('.hero');if(!hero)return;
  var upd=function(){root.classList.toggle('at-hero',scrollY<innerHeight*.3)};upd();var pend=false;addEventListener('scroll',function(){if(!pend){pend=true;requestAnimationFrame(function(){pend=false;upd()})}},{passive:true});
  var m=$('.mark');if(!m)return;var poly=$('.blob',m),x0=+poly.dataset.x0,y0=+poly.dataset.y0,w=+poly.dataset.w,h=+poly.dataset.h,x1=x0+w,y1=y0+h,xm=x0+w/2;
  var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},lerp=function(a,b,t){return a+(b-a)*t};
  function set(p){poly.setAttribute('points',p.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' '))}
  if(reduce()){poly.style.display='none';m.classList.add('go');$$('.dp',m).forEach(function(d){d.style.scale='1';d.style.animation='none'});return;}
  var t0=performance.now()+250,D1=700,D2=900,D3=500;
  function frame(now){var t=now-t0;if(t<0){requestAnimationFrame(frame);return;}
    if(t<D1){var k=ease(t/D1);set([[x0,y0],[x1,y0],[x1,lerp(y0,y1,k)],[x0,lerp(y0,y1,k)]]);}
    else if(t<D1+D2){var k2=ease((t-D1)/D2);set([[lerp(x0,xm,k2),y0],[lerp(x1,xm,k2),y0],[x1,y1],[x0,y1]]);}
    else{set([[xm,y0],[xm,y0],[x1,y1],[x0,y1]]);if(!m.classList.contains('go'))m.classList.add('go');var k3=clamp((t-D1-D2)/D3,0,1);poly.style.opacity=String(1-k3);if(k3>=1){poly.style.display='none';return;}}
    requestAnimationFrame(frame);}
  set([[x0,y0],[x1,y0],[x1,y0],[x0,y0]]);requestAnimationFrame(frame);})();

/* ---------- the two halves of the name become one word at the bottom of the front ---------- */
(function(){var a=$('.ghost .a'),b=$('.ghost .b'),s=$('#bottom');if(!a||!b||!s)return;function size(){root.style.setProperty('--jw',(a.offsetWidth+b.offsetWidth)+'px')}size();addEventListener('resize',size);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size);
  new IntersectionObserver(function(es){root.classList.toggle('end',es[0].isIntersecting)},{threshold:0}).observe(s);})();

/* ---------- the clock (Oslo) and the portraits between its numbers ---------- */
(function(){var h=$('#hh'),m=$('#mm'),lab=$('#cllab');if(!h||!m)return;var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Oslo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function tick(){var p=f.formatToParts(new Date()),hv='',mv='';p.forEach(function(x){if(x.type==='hour')hv=x.value;if(x.type==='minute')mv=x.value});if(h.textContent!==hv){h.textContent=hv}if(m.textContent!==mv){m.textContent=mv;if(lab)lab.textContent='Time in Oslo: '+hv+':'+mv}}
  tick();setInterval(tick,1000);
  var pf=$$('.face .pf'),cap=$('#facecap'),btn=$('#face'),i=0,timer=null,names=pf.map(function(x){return x.dataset.name});if(!btn||!pf.length)return;
  function show(n){pf[i].classList.remove('on');i=(n+pf.length)%pf.length;pf[i].classList.add('on');cap.textContent=names[i]}
  function start(){stop();if(reduce())return;timer=setInterval(function(){show(i+1)},5000)}function stop(){if(timer){clearInterval(timer);timer=null}}
  btn.addEventListener('click',function(){show(i+1);start()});pf[0].classList.add('on');cap.textContent=names[0];
  new IntersectionObserver(function(es){if(es[0].isIntersecting)start();else stop()},{threshold:.1}).observe(btn);document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else start()});})();

/* ---------- copy the address ---------- */
(function(){var t=$('#toast'),tm;$$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var done=function(msg){if(!t)return;t.textContent=msg;t.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('on')},1800)};
  var v=b.getAttribute('data-copy');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(function(){done('Copied e-mail')},function(){done(v)});else done(v);});});})();

/* ---------- the people of the front page: round pictures laid out by a relaxation ---------- */
(function(){var field=$('#field');if(!field)return;var items=$$('.pp',field),pos=null;
  function rnd(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  function layout(){if(narrow.matches){field.style.height='';items.forEach(function(it){it.style.transform='';it.style.width=''});pos=null;return;}
    var W=field.clientWidth,vh=innerHeight;if(W<8)return;var N=items.length,g=Math.min(.12*W,.2*vh),H=Math.max(vh*.95,Math.sqrt(N)*(.75*g+16)*1.5);field.style.height=Math.round(H)+'px';
    var R=rnd(21),cx=W/2,cy=H/2,pad=Math.max(20,.03*W),GAP=26,E=220;
    var nodes=items.map(function(it,i){var base=g*(+it.dataset.scale);var p=pos&&pos[i];return {el:it,base:base,r:base/2,x:p?p.x:cx+(R()-.5)*W*.8,y:p?p.y:cy+(R()-.5)*H*.7};});
    for(var e=0;e<E;e++){var t=.03*Math.max(0,1-e/(E*.7));
      nodes.forEach(function(n){n.x+=(cx-n.x)*t;n.y+=(cy-n.y)*t;});
      for(var pass=0;pass<2;pass++){for(var a=0;a<N;a++)for(var b=a+1;b<N;b++){var A=nodes[a],B=nodes[b],dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy);if(d<.001){dx=1;dy=0;d=1;}var m=A.r+B.r+GAP;if(d>=m)continue;var o=(m-d)*.6,ux=dx/d,uy=dy/d;A.x-=ux*o;A.y-=uy*o;B.x+=ux*o;B.y+=uy*o;}
        nodes.forEach(function(n){n.x=Math.min(W-pad-n.r,Math.max(pad+n.r,n.x));n.y=Math.min(H-pad-n.r-24,Math.max(pad+n.r,n.y));});}}
    var mn=1/0,mx=-1/0;nodes.forEach(function(n){mn=Math.min(mn,n.x-n.r);mx=Math.max(mx,n.x+n.r);});var shift=W/2-(mn+mx)/2;
    pos=nodes.map(function(n){return {x:n.x+shift,y:n.y};});
    nodes.forEach(function(n,i){n.el.style.width=Math.round(n.base)+'px';n.el.style.transform='translate('+Math.round(pos[i].x-n.base/2)+'px,'+Math.round(pos[i].y-n.base/2)+'px)';});}
  layout();var lw=0;addEventListener('resize',function(){if(Math.abs(field.clientWidth-lw)>1){lw=field.clientWidth;pos=null;layout();}});narrow.addEventListener('change',function(){pos=null;layout()});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);})();

/* ---------- the ring of the areas and the products (Insights): drag, point, lift ---------- */
(function(){var ring=$('#ring');if(!ring)return;var stage=$('#rstage'),scene=$('#scene'),spin=$('#spin'),cards=$$('.card',spin),N=cards.length,info=$('#rinfo'),pinbox=$('#pin'),head=$('#rhead'),pair=$('#pair'),go=$('#go');
  var S=cards.map(function(c){return {el:c,az:+c.dataset.az,el_:+c.dataset.el,t:0,tt:0,op:1,phase:Math.sin(+c.dataset.el)*1.5}});
  var R=300,CW=120,ry=0,vel=0,auto=0,AUTO=.0028,idle=0,drag=false,over=false,moved=false,lastX=0,vis=false,raf=0,last=0,time=0,pinned=null,pinEl=null,tween=null;
  function size(){var w=stage.clientWidth,h=stage.clientHeight;var ph=w<700;R=clamp(Math.min(w*(ph?.34:.27),h*.4),110,400);CW=R*(ph?.62:.44);scene.style.setProperty('--cw',CW+'px');
    pair.style.width='max-content';var rw=pair.offsetWidth;pair.style.width='';head.style.setProperty('--rw',rw+'px');}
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
  scene.addEventListener('pointerdown',function(e){if(e.button!==0)return;drag=true;moved=false;lastX=e.clientX;idle=0;vel=0;});
  scene.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-lastX;if(!moved&&Math.abs(dx)<4)return;if(!moved){moved=true;scene.classList.add('drag');try{scene.setPointerCapture(e.pointerId)}catch(x){}if(pinned)unpin();}
    lastX=e.clientX;var d=dx*.0105;ry+=d;vel=clamp(d,-.11,.11);idle=0;if(reduce())render();});
  function end(e){if(!drag)return;drag=false;setTimeout(function(){moved=false},0);scene.classList.remove('drag');idle=0;try{scene.releasePointerCapture(e.pointerId)}catch(x){}}
  scene.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')over=true});scene.addEventListener('pointerleave',function(){over=false});
  scene.addEventListener('pointerup',end);scene.addEventListener('pointercancel',end);scene.addEventListener('lostpointercapture',function(){drag=false;scene.classList.remove('drag')});
  S.forEach(function(c,i){var b=c.el;b.addEventListener('pointerenter',function(){if(!drag)c.tt=1;});b.addEventListener('pointerleave',function(){c.tt=0});
    b.addEventListener('focus',function(){c.tt=1;if(b.matches(':focus-visible'))bring(i)});b.addEventListener('blur',function(){c.tt=0});
    b.addEventListener('click',function(e){if(moved){e.preventDefault();return}if(pinned===c)unpin();else pin(c)});});
  function bring(i){var tgt=ry+wrap(-S[i].az-ry);if(reduce()){ry=tgt;render();return}var from=ry,t0=performance.now(),D=700;if(tween)cancelAnimationFrame(tween);var step=function(now){var k=clamp((now-t0)/D,0,1),e=1-Math.pow(1-k,3);ry=from+(tgt-from)*e;if(k<1)tween=requestAnimationFrame(step);else tween=null;};tween=requestAnimationFrame(step)}
  function pin(c){if(pinned)unpin(true);pinned=c;stage.classList.add('is-pinned');var sr=stage.getBoundingClientRect(),r=c.el.getBoundingClientRect(),w=Math.min(stage.clientWidth*.78,CW*3.2),h=w*2/3,cx=scene.clientWidth/2,cy=scene.clientHeight/2;
    var cs=getComputedStyle(c.el);pinEl=c.el.cloneNode(true);pinEl.removeAttribute('style');pinEl.removeAttribute('data-i');pinEl.className='pinned visual on';pinEl.setAttribute('aria-label','Close the larger view of '+c.el.dataset.name);
    pinEl.style.cssText='left:'+(cx-w/2)+'px;top:'+(cy-h/2)+'px;width:'+w+'px;height:'+h+'px;--tb:'+cs.getPropertyValue('--tb')+';--tf:'+cs.getPropertyValue('--tf')+';--ta:'+cs.getPropertyValue('--ta');
    pinbox.appendChild(pinEl);info.textContent=c.el.dataset.cap;var a=document.createElement('a');a.href=c.el.dataset.href;a.textContent='Open '+c.el.dataset.name;info.appendChild(a);
    if(!reduce()){var sx=r.width/w,dx=(r.left+r.width/2)-(sr.left+cx),dy=(r.top+r.height/2)-(sr.top+56+cy);pinEl.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+sx+')',opacity:.4},{transform:'none',opacity:1}],{duration:650,easing:'cubic-bezier(.77,0,.175,1)'});}
    pinEl.addEventListener('click',function(){unpin()});pinEl.focus({preventScroll:true});}
  function unpin(quick){if(!pinned)return;var c=pinned,el=pinEl;pinned=null;pinEl=null;stage.classList.remove('is-pinned');info.textContent='';
    if(el){if(quick||reduce()){el.remove();}else{var a=el.animate([{opacity:1},{opacity:0}],{duration:300,easing:'ease-out',fill:'forwards'});a.onfinish=function(){el.remove()};}}
    if(!quick){try{c.el.focus({preventScroll:true})}catch(x){}}}
  addEventListener('keydown',function(e){if(e.key==='Escape'&&pinned)unpin()});
  stage.addEventListener('click',function(e){if(pinned&&!e.target.closest('.pinned')&&!e.target.closest('.card')&&!e.target.closest('#rinfo'))unpin()});
  addEventListener('wheel',function(){if(pinned)unpin(true)},{passive:true});addEventListener('touchmove',function(){if(pinned)unpin(true)},{passive:true});
  var pend=false;
  function spread(){pend=false;var r=ring.getBoundingClientRect(),vh=innerHeight,q=clamp((vh-r.top)/(r.height+vh),0,1);
    var x=clamp((q-.2)/.5,0,1),k=x<.5?2*x:2-2*x;k=k*k*(3-2*k);var lp=clamp((q-.6)/.09,0,1);
    head.style.setProperty('--k',k.toFixed(4));head.style.setProperty('--wo',(1-clamp(lp*2,0,1)).toFixed(3));head.style.setProperty('--lo',clamp(lp*2-1,0,1).toFixed(3));go.classList.toggle('on',lp>.95);go.querySelector('a').tabIndex=lp>.95?0:-1;}
  function onScroll(){if(!pend){pend=true;requestAnimationFrame(spread)}}
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);size();spread();render();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){size();spread()});
})();
})();
