// 오프라인용 서비스 워커: 처음 한 번 열면 모든 파일을 저장해 두고, 이후 네트워크 없이도 실행됩니다.
const CACHE='cwitude-v38';
const FILES=['./','index.html','data.js','gre.js','fun.js','casual.js','long.js','profiles.js','pyeonip.js','social.js','dev.js','spicy.js','cert.js','radio.js','funmore.js','vocab2.js','trivia.js','trivia2.js','onoma.js','culture.js','vocab3.js','vocab4.js','slang.js','vocab5.js','vocab6.js','phrases.js','art.js','crime.js','more.js','gov.js','grammar.js','lexicon.js','convo.js','manifest.webmanifest','icon-192.png','icon-512.png'];
// cache:'reload' = 브라우저에 남은 옛 파일이 아니라 서버에서 새로 받아 저장해요
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;
  }).catch(()=>caches.match('index.html'))));
});

// 알림창 알림을 누르면 열려 있는 앱으로 가서 알림 화면을 보여 줘요
self.addEventListener('notificationclick',e=>{e.notification.close();const h=(e.notification.data&&e.notification.data.h)||'#notif';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.postMessage({go:h});return c.focus()}}return self.clients.openWindow('./'+h)}))});
