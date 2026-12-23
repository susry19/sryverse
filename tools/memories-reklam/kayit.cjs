const {chromium}=require('playwright');const fs=require('fs');const [,,idx,name]=process.argv;
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:432,height:964},deviceScaleFactor:2.5});const p=await c.newPage();p.setDefaultTimeout(9000);
await p.goto('https://memories.sryverse.com/davetiye/tasarla',{waitUntil:'networkidle',timeout:25000}).catch(()=>{});
await p.getByRole('button',{name:/Davet mekânınız/}).nth(+idx).click();await p.waitForTimeout(1500);
const inp=p.locator('input[placeholder="Ayşe & Mehmet"]').first();await inp.fill('Ayşe & Mehmet');
await p.getByRole('button',{name:'Kişiselleştir',exact:true}).click();await p.waitForTimeout(400);
await p.locator('input[type=date]').first().fill('2027-06-19');await p.locator('input[type=time]').first().fill('19:00');
await p.getByLabel('Mekân',{exact:true}).fill('Çınar Bahçe').catch(e=>console.log('mekan'));await p.getByLabel('Adres',{exact:true}).fill('İstanbul').catch(e=>console.log('adres'));
await p.getByRole('button',{name:'Zarf',exact:true}).click();
await p.addStyleTag({content:'.ipucu,.ses,.gec,.sahne-d>button{visibility:hidden!important}'});await p.waitForTimeout(2500);
await p.evaluate(()=>{const f=()=>document.querySelectorAll('button').forEach(e=>{if(/Zarfı yeniden aç/.test(e.innerText))e.style.setProperty('opacity','0','important')});f();setInterval(f,30)});const d='rec/'+name;fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d);
const box=await p.evaluate(()=>{const r=document.querySelector('.acilis').getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}});console.log(name,JSON.stringify(box));
const m=await p.evaluate(()=>{const r=(document.querySelector('.muhur')||document.querySelector('button.sahne')).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});
const s=await c.newCDPSession(p);await s.send('Animation.enable');const R=0.05;await s.send('Animation.setPlaybackRate',{playbackRate:R});
await p.mouse.click(m[0],m[1]);const t0=Date.now();let n=0,done=0;
while(n<290&&done<12){const due=t0+n*(1000/30)/R;const w=due-Date.now();if(w>0)await p.waitForTimeout(w);
const r=await s.send('Page.captureScreenshot',{format:'jpeg',quality:93,clip:{...box,scale:2.5}});fs.writeFileSync(`${d}/${String(n).padStart(4,'0')}.jpg`,Buffer.from(r.data,'base64'));n++;
if(n>60&&!(await p.evaluate(()=>document.getAnimations().some(a=>!a.animationName))))done++;}
console.log(name,n,(Date.now()-t0)/n,'ms/kare');await b.close()})().catch(e=>{console.log(name,e.message);process.exit(1)})
