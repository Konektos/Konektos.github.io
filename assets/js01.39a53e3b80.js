/* Endereços: com a meta kx-path (versão de produção) as páginas usam caminhos reais (/precos); sem ela, usam # (versão de pré-visualização). */
var KP=!!document.querySelector('meta[name="kx-path"]');
function kH(){if(!KP)return location.hash;var p=location.pathname.replace(/^\/+|\/+$/g,'').replace(/\.html$/,'').replace(/(^|\/)index$/,'');return p?'#'+p.split('/').join('-'):location.hash}
function kU(t){var r=(t||'#').slice(1);return(!r||r==='inicio')?'/':'/'+r.split('-').join('/')}
function kR(h){return /^#[a-z][a-z0-9.\-]*$/.test(h||'')&&h!=='#main'}
function kGo(t,rep){if(!KP){if(rep)history.replaceState(null,'',t);else location.hash=t;return}history[rep?'replaceState':'pushState'](null,'',kU(t));if(!rep)setTimeout(function(){dispatchEvent(new Event('hashchange'))},0)}
function kLinks(r){if(!KP||!r||!r.querySelectorAll)return;var L=[].slice.call(r.querySelectorAll('a[href^="#"]'));if(r.matches&&r.matches('a[href^="#"]'))L.push(r);L.forEach(function(a){var h=a.getAttribute('href');if(kR(h)){a.setAttribute('data-h',h);a.setAttribute('href',kU(h))}})}
if(KP){if(kR(location.hash)&&/^\/(index\.html)?$/.test(location.pathname))history.replaceState(null,'',kU(location.hash));
 addEventListener('popstate',function(){dispatchEvent(new Event('hashchange'))});
 new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='attributes')kLinks(m.target);else m.addedNodes.forEach(function(n){if(n.nodeType===1)kLinks(n)})})}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
 document.addEventListener('DOMContentLoaded',function(){kLinks(document.body)})}
