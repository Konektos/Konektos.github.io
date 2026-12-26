
/* logótipo: ciclo montar, pausa, desmontar */
(function(){var w=document.getElementById("wmh");if(!w)return;if(matchMedia("(prefers-reduced-motion: reduce)").matches){w.classList.remove("lgc");return}
var L=w.querySelectorAll(".wt span"),t=0;function r(a){return (Math.random()*2-1)*a}
function set(c){w.classList.remove("a","h","d");void w.offsetWidth;w.classList.add(c)}
function asm(){L.forEach(function(e){e.style.setProperty("--dx",r(16).toFixed(1)+"px");e.style.setProperty("--dy",r(12).toFixed(1)+"px");e.style.setProperty("--rz",r(28).toFixed(0)+"deg")});set("a");t=setTimeout(hold,1800)}
function hold(){set("h");t=setTimeout(dis,9000)}
function dis(){if(document.hidden){t=setTimeout(dis,1500);return}set("d");t=setTimeout(asm,1150)}
asm()})();
