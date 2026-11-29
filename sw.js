// Simulations Salle 16 : fonctionne hors ligne.
// Pages : réseau d'abord (toujours la dernière version quand on est connecté), cache sinon.
// Polices et icônes : cache d'abord.
const CACHE='simulations-v7';
const FILES=[
 "./",
 "AtkinsonHyperlegible-latin-75180.woff2",
 "AtkinsonHyperlegible-latin-89509.woff2",
 "AtkinsonHyperlegible-latin-ext-41271.woff2",
 "AtkinsonHyperlegible-latin-ext-81498.woff2",
 "BricolageGrotesque-latin-9976.woff2",
 "BricolageGrotesque-latin-ext-8154.woff2",
 "JetBrainsMono-latin-1.woff2",
 "JetBrainsMono-latin-ext-0.woff2",
 "Nunito-latin-3.woff2",
 "Nunito-latin-ext-2.woff2",
 "Outfit-latin-96962.woff2",
 "Outfit-latin-ext-4463.woff2",
 "atomes-ions-classification.html",
 "combustions.html",
 "dissolution-sel.html",
 "ebullition-eau.html",
 "fonts-atomes-ions-classification.css",
 "fonts-dissolution-sel.css",
 "fonts-eau.css",
 "icon-180.png",
 "icon-192.png",
 "icon-512.png",
 "index.html",
 "manifest.webmanifest",
 "metal-acide.html",
 "ph-solution.html",
 "regle-4c-4e.html",
 "regle-4c.html",
 "solidification-eau-salee.html",
 "solidification-eau.html",
 "solutions-ioniques.html"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET'||new URL(req.url).origin!==location.origin) return;
  const isPage=req.mode==='navigate'||/\.(html|webmanifest|css)$|\/$/.test(new URL(req.url).pathname);
  if(isPage){
    e.respondWith(fetch(req,{cache:'no-cache'}).then(resp=>{if(resp.ok){const cp=resp.clone();caches.open(CACHE).then(c=>c.put(req,cp));}return resp;})
      .catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(resp=>{if(resp.ok){const cp=resp.clone();caches.open(CACHE).then(c=>c.put(req,cp));}return resp;})));
  }
});
