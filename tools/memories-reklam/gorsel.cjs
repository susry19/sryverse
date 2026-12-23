// Kullanım: node gorsel.cjs <malzeme klasörü> <çıktı klasörü>
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const [,,M,O]=process.argv;
const K={k:__dirname,s:M+'/src',r:M+'/rec',f:M+'/fonts/node_modules/@fontsource'},TIP={'.html':'text/html','.css':'text/css','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
const L=[];let i=1;for(const k of ['burgundy-heirloom','olive-heirloom','ivory-heritage','midnight-affair','english-garden','film-archive'])L.push([k,1080,1350,`gonderi-${i++}-${k}`]);
for(i=1;i<6;i++)L.push(['k'+i,1080,1350,'kaydirmali-'+i]);for(i=1;i<4;i++)L.push(['h'+i,1080,1920,'hikaye-'+i]);
for(const g of [1,2])for(const [w,h] of [[1200,628],[1200,1200],[960,1200]])L.push(['g'+g,w,h,`google-${g}-${w}x${h}`]);L.push(['logo',1200,1200,'google-logo-1200x1200'],['logo',1200,300,'google-logo-1200x300']);
(async()=>{fs.mkdirSync(O,{recursive:true});const srv=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]).split('/');const f=path.join(K[p[1]]||'/yok',...p.slice(2));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':TIP[path.extname(f)]||''});r.end(d)})}).listen(0);
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('HATA',e.message));p.on('response',r=>r.status()>399&&!/favicon/.test(r.url())&&console.log(r.status(),r.url()));
for(const [v,w,h,ad] of L){await p.setViewportSize({width:w,height:h});await p.goto(`http://localhost:${srv.address().port}/k/gorsel.html?v=${v}&w=${w}&h=${h}`,{waitUntil:'networkidle'});await p.waitForFunction(()=>window.sure);await p.screenshot({path:`${O}/memories-${ad}.jpg`,type:'jpeg',quality:93})}
await b.close();srv.close();console.log(L.length)})().catch(e=>{console.log(e.message);process.exit(1)})
