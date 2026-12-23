// Kullanım: node cek.cjs <malzeme klasörü> <çıktı klasörü> <video> <en>x<boy> [önizleme saniyeleri virgülle]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const [,,M,O,v,b,on]=process.argv,[w,h]=b.split('x').map(Number),K={k:__dirname,s:M+'/src',r:M+'/rec',f:M+'/fonts/node_modules/@fontsource'};
const TIP={'.html':'text/html','.css':'text/css','.jpg':'image/jpeg','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2'};
(async()=>{const srv=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]).split('/');const f=path.join(K[p[1]]||'/yok',...p.slice(2));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':TIP[path.extname(f)]||''});r.end(d)})}).listen(0);const port=srv.address().port;
const br=await chromium.launch(),p=await br.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('HATA',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text(),m.location().url));
const n=k=>fs.existsSync(M+'/rec/'+k)?fs.readdirSync(M+'/rec/'+k).length-1:0;
await p.goto(`http://localhost:${port}/k/sahne.html?v=${v}&w=${w}&h=${h}&garden=${n('garden')}&ivory=${n('ivory')}&film=${n('film')}`);await p.waitForFunction(()=>window.sure,null,{timeout:60000});const sure=await p.evaluate(()=>window.sure);
if(on){for(const t of on.split(',')){await p.evaluate(t=>window.ciz(t),+t);await p.screenshot({path:`${O}/${v}-${b}-${t}.jpg`,type:'jpeg',quality:85})}}
else{const ses=`${M}/ses/${v}.wav`;const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-i',ses,'-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-ar','48000','-t',String(sure),'-movflags','+faststart',`${O}/memories-${v}-${b}.mp4`],{stdio:['pipe','inherit','inherit']});const s=await p.context().newCDPSession(p);
for(let i=0;i<sure*30;i++){await p.evaluate(t=>window.ciz(t),i/30);const r=await s.send('Page.captureScreenshot',{format:'jpeg',quality:96});if(!ff.stdin.write(Buffer.from(r.data,'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('tamam',v,b)}
await br.close();srv.close()})().catch(e=>{console.log(v,b,e.message);process.exit(1)});
