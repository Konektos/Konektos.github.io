
/* galeria automática das 21 províncias, por trás do planeta */
(function(){
var G=document.getElementById('gal');if(!G)return;
var ST=document.getElementById('gst'),HUD=document.getElementById('ghud'),LOC=document.getElementById('gloc'),IX=document.getElementById('gix'),NH=document.getElementById('gnmh'),DL=document.getElementById('gdl'),BAR=document.getElementById('gbar');
var NX=document.createElement('div');NX.className='gnx';NX.setAttribute('aria-hidden','true');G.parentNode.insertBefore(NX,G);var NB=null;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,DUR=RM?10000:7000,D=null,i=0,cur=null,tm=0,vis=true,home=true,busy=false,ready=false;
function en(){return window.KLG==='en'}
function L(pt,e){return en()?e:pt}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,en()?',':'\u00a0')}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function coord(t){return en()?t.replace(/O$/,'W').replace(/ (\d+°\d+′)O/,' $1W'):t}
function geom(){var k=window.KPL;if(!k)return null;var m=k.st,box=k.R*(m?2.75:3.25);G.style.setProperty('--gpo',k.CX+'px '+k.CY+'px');
 G.style.setProperty('--gm0',m?'0%':Math.max(0,k.tr-40)+'px');G.style.setProperty('--gm1',m?'0%':Math.max(0,k.CX-k.R*.95)+'px');
 return{x:k.CX+(m?0:k.R*.12),y:k.CY+(m?0:k.R*.05),s:box}}
function place(el,p){var g=geom();if(!g)return;var sc=g.s/Math.max(p.w,p.h),w=p.w*sc,h=p.h*sc;
 el.style.width=w+'px';el.style.height=h+'px';el.style.left=(g.x-w/2)+'px';el.style.top=(g.y-h/2)+'px';
 hudPos()}
function hudPos(){var k=window.KPL;if(!HUD||!k)return;HUD.style.maxWidth='';if(!k.st){var w=HUD.offsetWidth,h=HUD.offsetHeight,hh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||84,x=k.CX-k.R*.74-30,y=k.CY-k.R*.74-h*.5;if(x-w<16){HUD.style.right='auto';HUD.style.left='16px'}else{HUD.style.left='auto';HUD.style.right=Math.round(k.W-x)+'px'}HUD.style.top=Math.max(hh+12,Math.round(y))+'px';HUD.classList.add('np')}else{HUD.style.left='';HUD.style.right='';HUD.style.top='';HUD.classList.remove('np')}}
addEventListener('resize',function(){setTimeout(hudPos,120)});
function layer(p,im){var el=document.createElement('div');el.className='gl';
 var X=function(x){return (x/p.w*100).toFixed(2)+'%'},Y=function(y){return (y/p.h*100).toFixed(2)+'%'};
 el.innerHTML='<canvas width="'+p.w+'" height="'+p.h+'"></canvas><svg viewBox="0 0 '+p.w+' '+p.h+'" preserveAspectRatio="none"><path class="gbh" d="'+p.d+'"/><path class="gb" d="'+p.d+'"/></svg>';
 try{el.firstChild.getContext('2d').drawImage(im,0,0,p.w,p.h)}catch(e){}
 place(el,p);return el}
function hud(p,k){if(!HUD)return;var n=D.p.length;
 IX.textContent=L('Província ','Province ')+String(k+1).padStart(2,'0')+' / '+n;
 NH.textContent=p.n;
 DL.innerHTML='<div><dt>'+L('Capital','Capital')+'</dt><dd>'+esc(p.cap)+'</dd></div><div><dt>'+L('Área','Area')+'</dt><dd>'+fmt(p.km2)+' km²</dd></div><div><dt>'+L('Altitude máx.','Max. altitude')+'</dt><dd>≈ '+fmt(p.alt)+' m</dd></div><div><dt>'+L('Coordenadas da capital','Capital coordinates')+'</dt><dd>'+esc(coord(p.ll))+'</dd></div>';
 [IX,NH,DL].forEach(function(e){e.classList.remove('sw');void e.offsetWidth;e.classList.add('sw')});
 var ps=LOC.querySelectorAll('path');ps.forEach(function(x,j){x.classList.toggle('on',j===k)});
 var bs=BAR.children;for(var j=0;j<bs.length;j++){bs[j].className=j<k?'d':''}
 var b=bs[k];if(b){b.style.setProperty('--gdur',DUR+'ms');void b.offsetWidth;b.className='on'}}
function show(k){if(!D||busy)return;var p=D.p[k],im=new Image();busy=true;im.decoding='async';
 var done=function(){var el=layer(p,im),old=cur;ST.appendChild(el);void el.offsetWidth;
  requestAnimationFrame(function(){el.classList.add('in')});
  if(old){old.classList.remove('in');old.classList.add('out');setTimeout(function(){old.remove()},1000)}
  cur=el;i=k;hud(p,k);nxSet(p);busy=false;
  var nx=D.p[(k+1)%D.p.length];var pre=new Image();pre.src='/img/prov/'+nx.f;
  sched()};
 im.onload=function(){(im.decode?im.decode():Promise.resolve()).then(done,done)};im.onerror=done;
 im.src='/img/prov/'+p.f}
function run(){return vis&&home&&!document.hidden}
function sched(){clearTimeout(tm);G.classList.toggle('pz',!run());if(run())tm=setTimeout(function(){show((i+1)%D.p.length)},DUR)}
function nxPos(b){var k=window.KPL;if(!k||!b)return;var m=k.st,hh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||84,fs=m?Math.min(k.W*.15,66):Math.max(64,Math.min(k.R*.42,124));
 b.style.fontSize=fs+'px';var w=b.offsetWidth;
 if(m){var ty=k.CY+k.R*.9,ht=document.getElementById('ht'),sg=document.getElementById('stage');if(ht&&sg&&k.W>=600)ty=Math.min(ty,ht.getBoundingClientRect().top-sg.getBoundingClientRect().top-b.offsetHeight-8);b.style.left=Math.round(k.CX-w/2)+'px';b.style.top=Math.round(ty)+'px'}
 else{b.style.left=Math.round(Math.max(24,k.CX-k.R*.52-w))+'px';b.style.top=Math.round(Math.max(hh+20,k.CY-k.R*.98))+'px'}}
function nxSet(p){var b=document.createElement('b');b.textContent=p.n;NX.appendChild(b);nxPos(b);void b.offsetWidth;requestAnimationFrame(function(){b.classList.add('in')});
 var o=NB;if(o){o.classList.remove('in');o.classList.add('out');setTimeout(function(){o.remove()},1400)}NB=b}
addEventListener('kpl',function(){nxPos(NB)});
function relayout(){if(!D||!cur)return;place(cur,D.p[i]);nxPos(NB)}
function init(){fetch('/img/prov/provincias.json').then(function(r){return r.json()}).then(function(d){D=d;
  if(LOC){LOC.setAttribute('viewBox','-2 -2 '+(d.loc.w+4)+' '+(d.loc.h+4));
  LOC.innerHTML=d.loc.p.map(function(x){return '<path d="'+x+'"/>'}).join('')}
  if(BAR)BAR.innerHTML=d.p.map(function(){return '<i></i>'}).join('');
  show(0)}).catch(function(){G.style.display='none'})}
addEventListener('kpl',relayout);
document.addEventListener('visibilitychange',sched);
if('IntersectionObserver' in window){new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(D)sched()}).observe(G)}
window.galView=function(v){home=v==='home';if(D)sched()};
window.galLang=function(){if(D&&cur){var p=D.p[i];hud(p,i);place(cur,p)}};
function boot(){if(ready)return;ready=true;var go=function(){init()};if('requestIdleCallback' in window)requestIdleCallback(go,{timeout:2500});else setTimeout(go,900)}
var dl=innerWidth<980?2600:900;if(document.readyState==='complete')setTimeout(boot,dl);else addEventListener('load',function(){setTimeout(boot,dl)});
})();
