// 바탕화면 추가(앱 설치)용 최소 서비스 워커: 저장하지 않고 늘 네트워크에서 받음
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
