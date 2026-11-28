// Met toutes les simulations en cache pour un usage hors ligne.
const CACHE='simulations-v4';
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
 "ph-solution.html",
 "solidification-eau-salee.html",
 "solidification-eau.html",
 "solutions-ioniques.html"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(resp=>{
    if(resp.ok&&new URL(e.request.url).origin===location.origin){const cp=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}
    return resp;}).catch(()=>caches.match('index.html'))));
});
