const CACHE="spanish-seekho-v147";
const FILES=[
 "./","./index.html","./offline.html","./tools/word-explorer.html","./tools/word-explorer.css","./tools/word-explorer.js","./styles.css","./app.js","./manifest.webmanifest","./assets/icon.svg","./assets/logo-primary.svg","./assets/logo-horizontal.svg","./assets/logo-symbol.svg",
 "./a1/index.html","./a1/lesson-01.html","./a1/lesson-02.html","./a1/lesson-03.html","./a1/lesson-04.html","./a1/lesson-05.html","./a1/lesson-06.html","./a1/lesson-07.html","./a1/lesson-08.html","./a1/lesson-09.html","./a1/lesson-10.html","./a1/lesson-11.html","./a1/lesson-12.html","./a1/lesson-13.html","./a1/lesson-14.html","./a1/lesson-15.html","./a1/lesson-16.html","./a1/lesson-17.html","./a1/lesson-18.html","./a1/lesson-19.html","./a1/lesson-20.html","./a1/lesson-21.html","./a1/lesson-22.html","./a1/lesson-23.html","./a1/lesson-24.html","./a1/lesson-25.html","./a1/a1-review.html","./a1/a1-project.html","./a1/a1-assessment.html","./a1/a1-readiness.html","./a1/practice.html","./a1/spain-transport.html","./a1/spain-healthcare.html","./a1/spain-airport.html","./a1/spain-housing.html","./a1/spain-offices.html","./a1/spain-shopping.html","./a1/course.css","./a1/app-shell.js",
 "./a2/index.html","./a2/lesson-01.html","./a2/lesson-02.html","./a2/lesson-03.html","./a2/lesson-04.html","./a2/lesson-05.html","./a2/lesson-06.html","./a2/lesson-07.html","./a2/lesson-08.html","./a2/lesson-09.html","./a2/lesson-10.html","./a2/lesson-11.html","./a2/lesson-12.html",
 "./a2/lesson-13.html",
 "./a2/lesson-14.html",
 "./a2/lesson-15.html",
 "./a2/lesson-16.html",
 "./a2/lesson-17.html",
 "./a2/lesson-18.html",
 "./a2/lesson-19.html",
 "./a2/lesson-20.html",
 "./a2/lesson-21.html","./a2/lesson-22.html","./a2/lesson-23.html",
 "./a2/a2-review.html","./a2/a2-project.html","./a2/a2-assessment.html","./a2/a2-readiness.html",
 "./b1/index.html","./b2/index.html","./c1/index.html","./c1/lesson-01.html","./c1/lesson-02.html","./c1/lesson-03.html","./c1/lesson-04.html","./c1/lesson-05.html","./c1/lesson-06.html","./c1/lesson-07.html","./c1/lesson-08.html", "./c1/lesson-09.html", "./c1/lesson-10.html", "./c1/lesson-11.html", "./c1/lesson-12.html","./c1/lesson-13.html","./c1/lesson-14.html","./c1/lesson-15.html","./c1/lesson-16.html","./c1/lesson-17.html","./c1/lesson-18.html","./c1/lesson-19.html","./c1/lesson-20.html","./c1/lesson-21.html","./c1/lesson-22.html","./c1/lesson-23.html","./c1/lesson-24.html","./c1/c1-review.html","./c1/c1-project.html","./c1/c1-assessment.html","./c1/c1-readiness.html","./b2/lesson-01.html","./b2/lesson-02.html","./b2/lesson-03.html","./b2/lesson-04.html","./b2/lesson-05.html","./b2/lesson-06.html","./b2/lesson-07.html","./b2/lesson-08.html","./b2/lesson-09.html","./b2/lesson-10.html","./b2/lesson-11.html","./b2/lesson-12.html","./b2/lesson-13.html","./b2/lesson-14.html","./b2/lesson-15.html","./b2/lesson-16.html","./b2/lesson-17.html","./b2/lesson-18.html","./b2/lesson-19.html","./b2/lesson-20.html","./b2/lesson-21.html","./b2/lesson-22.html","./b2/lesson-23.html","./b2/lesson-24.html","./b2/b2-review.html","./b2/b2-project.html","./b2/b2-assessment.html","./b2/b2-readiness.html","./b1/lesson-01.html","./b1/lesson-02.html","./b1/lesson-03.html","./b1/lesson-04.html","./b1/lesson-05.html","./b1/lesson-06.html","./b1/lesson-07.html","./b1/lesson-08.html","./b1/lesson-09.html","./b1/lesson-10.html","./b1/lesson-11.html","./b1/lesson-12.html","./b1/lesson-13.html","./b1/lesson-14.html","./b1/lesson-15.html","./b1/lesson-16.html","./b1/lesson-17.html","./b1/lesson-18.html","./b1/lesson-19.html","./b1/lesson-20.html","./b1/lesson-21.html","./b1/lesson-22.html","./b1/lesson-23.html","./b1/lesson-24.html","./b1/b1-review.html","./b1/b1-project.html","./b1/b1-assessment.html","./b1/b1-readiness.html"
,"./c2/index.html","./c2/lesson-01.html","./c2/lesson-02.html","./c2/lesson-03.html","./c2/lesson-04.html","./c2/lesson-05.html","./c2/lesson-06.html","./c2/lesson-07.html","./c2/lesson-08.html","./c2/lesson-09.html","./c2/lesson-10.html","./c2/lesson-11.html","./c2/lesson-12.html","./c2/lesson-13.html","./c2/lesson-14.html","./c2/lesson-15.html","./c2/lesson-16.html","./c2/lesson-17.html","./c2/lesson-18.html","./c2/lesson-19.html","./c2/lesson-20.html","./c2/lesson-21.html","./c2/lesson-22.html","./c2/lesson-23.html","./c2/lesson-24.html","./c2/c2-review.html","./c2/c2-project.html","./c2/c2-assessment.html","./c2/c2-readiness.html"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)));self.skipWaiting();});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))));self.clients.claim();});
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const requestUrl=new URL(event.request.url);
 if(requestUrl.origin!==self.location.origin)return;
 const isNavigation=event.request.mode==="navigate";
 if(isNavigation){
  if(requestUrl.pathname.endsWith("/"))requestUrl.pathname+="index.html";
  else if(!requestUrl.pathname.split("/").pop().includes("."))requestUrl.pathname+="/index.html";
 }
 requestUrl.search="";
 const cacheKey=requestUrl.href;
 event.respondWith(caches.match(cacheKey).then(cached=>{
  if(cached)return cached;
  return fetch(event.request).then(response=>{
   if(response&&response.ok){
    const copy=response.clone();
    caches.open(CACHE).then(cache=>cache.put(cacheKey,copy));
   }
   return response;
  }).catch(()=>{
   if(isNavigation)return Response.redirect(new URL("offline.html",self.registration.scope),302);
   return new Response("You are offline. Reconnect and try again.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
  });
 }));
});