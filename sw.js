/* KONEKTOS: funcionamento sem rede.
   Páginas e dados: rede primeiro, cópia local se não houver ligação.
   Fontes, imagens, texturas, CSS e JavaScript: cópia local primeiro (os nomes mudam a cada versão).
   O serviço /api/ nunca passa pela cópia local. */
var V='kx-e5701fa607';
var CORE=['/assets/site.1b9e9aeaea.css','/assets/js01.39a53e3b80.js','/assets/js02.3932cc33d5.js','/assets/js03.7ea7c34787.js','/assets/js04.fa50d5bf52.js','/assets/js05.e72d13bd20.js','/assets/js06.0c5897b640.js','/assets/js07.21206e5cbd.js','/assets/js08.132b82c240.js','/assets/js09.0b94ee7eeb.js','/assets/js10.0beaf1ad18.js','/assets/js11.867fb853a0.js','/assets/frame.719d91b272.js','/','/manifest.webmanifest','/fonts/archivo.woff2','/fonts/public-sans.woff2','/img/icon.svg','/img/favicon-32.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
function put(req,res){if(res&&res.ok&&res.type==='basic'){var c=res.clone();caches.open(V).then(function(x){x.put(req,c)})}return res}
self.addEventListener('fetch',function(e){var r=e.request,u;if(r.method!=='GET')return;try{u=new URL(r.url)}catch(x){return}
 if(u.origin!==self.location.origin||u.pathname.indexOf('/api/')===0)return;
 var page=r.mode==='navigate'||(r.headers.get('accept')||'').indexOf('text/html')>-1;
 if(page||/\.(json|webmanifest)$/.test(u.pathname)){e.respondWith(fetch(r).then(function(res){return put(r,res)}).catch(function(){return caches.match(r).then(function(m){return m||(page?caches.match('/'):Response.error())})}));return}
 if(/\.(woff2|png|jpe?g|webp|svg|avif|ico|css|js)$/.test(u.pathname)){e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){return put(r,res)})}))}});
