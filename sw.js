/* A telepített oldal internet nélküli működése: minden fájlt eltesz, és onnan adja vissza.
   A változat számát az építő írja bele; ha bármelyik fájl változik, a böngésző a háttérben
   letölti az újat, és a következő megnyitáskor az látszik. */
var ELOTAG='seti-urkutato-akademia-',TAR=ELOTAG+'3fb7f6ff60dc',FAJLOK=["./", "manifest.webmanifest", "ikon-192.png", "ikon-512.png", "ikon-teli-512.png", "apple-touch-icon.png"];
var GYOKER=new URL('./',self.location.href).pathname;

self.addEventListener('install',function(e){
  e.waitUntil(caches.open(TAR).then(function(t){
    return t.addAll(FAJLOK.map(function(f){return new Request(f,{cache:'reload'});}));
  }).then(function(){return self.skipWaiting();}));
});

/* csak a saját régi tárainkat töröljük: ugyanazon a címen más oldal is lehet */
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(l){
    return Promise.all(l.filter(function(n){return n.indexOf(ELOTAG)===0&&n!==TAR;}).map(function(n){return caches.delete(n);}));
  }).then(function(){return self.clients.claim();}));
});

self.addEventListener('fetch',function(e){
  var k=e.request,u=new URL(k.url);
  if(k.method!=='GET'||u.origin!==self.location.origin)return;
  var mit=u.pathname===GYOKER||u.pathname===GYOKER+'index.html'?'./':k;
  e.respondWith(caches.open(TAR).then(function(t){return t.match(mit,{ignoreSearch:true});}).then(function(v){return v||fetch(k);}));
});
