// מטמון לעבודה בלי אינטרנט. מעלים את VER בכל שינוי בקבצי האפליקציה.
const VER='ea-v51';
const SHELL=['./','index.html','css/app.css','js/pics.js','js/content.js','js/words1000.js','js/audio.js','js/fx.js','js/write.js','js/app.js','js/cloud.js','firebase-config.js','audio/index.json','manifest.webmanifest','icons/icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VER&&k!=='ea-audio').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  // התחברות וענן (Firebase): תמיד ישר לרשת, בלי מטמון
  if(/firestore|identitytoolkit|securetoken|firebaseapp|apis\.google|accounts\.google/.test(u.host))return;
  // סרטים: ישר לרשת, בלי מטמון
  if(u.pathname.includes('/video/'))return;
  // הקלטות: מהמטמון קודם (שם הקובץ כולל גיבוב של הטקסט, כך שקובץ לא משתנה)
  if(u.origin===location.origin&&u.pathname.includes('/audio/')&&u.pathname.endsWith('.mp3')){
    e.respondWith(caches.open('ea-audio').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}))));return;
  }
  // שאר הקבצים: רשת קודם, ובלי אינטרנט מהמטמון
  // קבצי האפליקציה: תמיד בודקים מול השרת, כדי שעדכון יגיע מיד ולא אחרי 10 דקות של מטמון הדפדפן
  e.respondWith((u.origin===location.origin&&e.request.mode!=='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(n=>{if(n.ok&&(u.origin===location.origin||u.host.includes('gstatic')||u.host.includes('googleapis'))){const cp=n.clone();caches.open(VER).then(c=>c.put(e.request,cp))}return n}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
