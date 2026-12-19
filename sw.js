// 오프라인용 서비스 워커: 처음 한 번 열면 모든 파일을 저장해 두고, 이후 네트워크 없이도 실행됩니다.
const CACHE='cwitude-v25';
const FILES=['./','index.html','data.js','gre.js','fun.js','casual.js','long.js','profiles.js','pyeonip.js','social.js','dev.js','spicy.js','cert.js','radio.js','funmore.js','vocab2.js','trivia.js','trivia2.js','onoma.js','culture.js','vocab3.js','vocab4.js','slang.js','vocab5.js','vocab6.js','phrases.js','art.js','crime.js','more.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;
  }).catch(()=>caches.match('index.html'))));
});
