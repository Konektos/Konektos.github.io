(function(){var w=document.getElementById('lgd'),b=document.getElementById('lgb'),l=document.getElementById('lgl');if(!w)return;var it=function(){return [].slice.call(l.querySelectorAll('li'))},hi=-1;
function op(){l.hidden=false;b.setAttribute('aria-expanded','true');var a=it();hi=a.findIndex(function(x){return x.getAttribute('aria-selected')==='true'});mk()}
function cl(f){l.hidden=true;b.setAttribute('aria-expanded','false');a=it();a.forEach(function(x){x.classList.remove('hl')});if(f)b.focus()}
var a;function mk(){a=it();a.forEach(function(x,i){x.classList.toggle('hl',i===hi)})}
b.addEventListener('click',function(e){e.stopPropagation();l.hidden?op():cl()});
b.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(l.hidden)op();else{hi=(hi+(e.key==='ArrowDown'?1:-1)+2)%2;mk()}}else if(e.key==='Enter'||e.key===' '){if(!l.hidden&&hi>=0){e.preventDefault();it()[hi].click()}}else if(e.key==='Escape'&&!l.hidden){e.preventDefault();cl(1)}else if(e.key==='Tab')cl()});
l.addEventListener('click',function(){setTimeout(function(){cl(1)},0)});
document.addEventListener('click',function(e){if(!w.contains(e.target))cl()});})();