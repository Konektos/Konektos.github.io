
/* entrada coreografada do início */
(function(){var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var h=kH().replace('#','');if(h&&h!=='inicio'&&h!=='main')return;if(d.hasAttribute('data-404'))return;
document.querySelectorAll('.strip .cells a').forEach(function(a,i){a.style.setProperty('--n',i)});d.classList.add('hx');setTimeout(function(){d.classList.remove('hx')},2600)})();
