const BUILD_ID=1797782598417, SHELL=["./","./_next/static/H1DdPRrrPtVrFaz6Xi8PQ/_buildManifest.js","./_next/static/H1DdPRrrPtVrFaz6Xi8PQ/_ssgManifest.js","./_next/static/chunks/1d73890c-615d3510fc1cda2f.js","./_next/static/chunks/737-4691c10a34f34314.js","./_next/static/chunks/738-ced6a747437d52d3.js","./_next/static/chunks/framework-7e64f1317f7b0c8a.js","./_next/static/chunks/main-app-6418315e54a01df3.js","./_next/static/chunks/main-b4f338fb83bd9e89.js","./_next/static/chunks/polyfills-42372ed130431b0a.js","./_next/static/chunks/webpack-164d24345c809501.js","./_next/static/css/da067463c7a5a6cd.css","./_next/static/chunks/app/layout-a6b0151795e63f4a.js","./_next/static/chunks/app/page-1ae88069b4b92ee8.js","./_next/static/chunks/app/_global-error/page-9b5e166b95156e3b.js","./_next/static/chunks/app/_not-found/page-e6fa4f71c6f952f3.js","./_next/static/chunks/next/dist/client/components/builtin/app-error-9b5e166b95156e3b.js","./_next/static/chunks/next/dist/client/components/builtin/forbidden-9b5e166b95156e3b.js","./_next/static/chunks/next/dist/client/components/builtin/global-error-a178b9b4e66fd291.js","./_next/static/chunks/next/dist/client/components/builtin/not-found-9b5e166b95156e3b.js","./_next/static/chunks/next/dist/client/components/builtin/unauthorized-9b5e166b95156e3b.js"]
// The build supplies the cache name and assets relative to this site.
const scope=self.registration.scope
const prefix='pokopia:'+scope+':'
const version=prefix+BUILD_ID
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(version).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys()){
   if(key.startsWith(prefix)&&key!==version) await caches.delete(key)
  }
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(scope)) return
 const path=req.url.slice(scope.length).split('?')[0]
 if(req.mode==='navigate'&&(path===''||path==='index.html')){
  event.respondWith(fetch(req).then(res=>{
   if(res.status>=500) throw Error('Site unavailable')
   return res
  }).catch(()=>caches.open(version).then(cache=>cache.match(scope))))
 }else if(path.startsWith('_next/static/')||path.endsWith('.webp')){
  event.respondWith((async()=>{
   const cache=await caches.open(version)
   const hit=await cache.match(req)
   if(hit) return hit
   const response=await fetch(req)
   if(response.ok&&!response.redirected) await cache.put(req,response.clone()).catch(()=>{})
   return response
  })())
 }
})
