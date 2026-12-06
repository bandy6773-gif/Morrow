import fs from 'node:fs';
import crypto from 'node:crypto';
const folder='public/planner-h7m4q9x2/';
const file=folder+'index.html';
let page=fs.readFileSync(file,'utf8');
if(!page.includes('"version":"1.2.1"'))throw Error('Expected Budget Bloom v1.2.1.');
page=page.replace('"version":"1.2.1"','"version":"1.2.2"');
fs.writeFileSync(file,page);
const hash=crypto.createHash('sha256').update(page).digest('hex').slice(0,12);
const worker=String.raw`
const CACHE=__CACHE__,PREFIX=__PREFIX__;
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
async function navigation(request){
 const cache=await caches.open(CACHE),controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),3500);
 try{
  const response=await fetch(request,{cache:'no-store',signal:controller.signal});
  if(!response.ok)throw Error('Navigation unavailable');
  await cache.put(request,response.clone());
  await cache.put(new URL('./index.html',self.registration.scope),response.clone());
  return response;
 }catch(error){
  const saved=await cache.match(request)||await cache.match(new URL('./index.html',self.registration.scope));
  return saved||Response.error();
 }finally{clearTimeout(timer);}
}
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(event.request.mode==='navigate'){event.respondWith(navigation(event.request));return;}
 event.respondWith(caches.open(CACHE).then(cache=>cache.match(event.request)).then(saved=>saved||fetch(event.request)));
});
`;
const prefix='bloom-full-h7m4q9x2-';
fs.writeFileSync(folder+'sw.js',worker.replace('__CACHE__',JSON.stringify(prefix+hash)).replace('__PREFIX__',JSON.stringify(prefix)));
console.log('Budget Bloom v1.2.2 update ready. Other listing routes and local budget untouched.');
