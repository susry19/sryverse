const {chromium}=require('playwright');const ks=process.argv.slice(2);(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1800,height:1130},deviceScaleFactor:1.5});p.setDefaultTimeout(8000);
for(const k of ks){await p.goto('https://memories.sryverse.com/tasarla?koleksiyon='+k,{waitUntil:'networkidle',timeout:20000}).catch(()=>{});
await p.getByText('İsim ve tarih',{exact:true}).first().click();await p.waitForTimeout(500);await p.getByPlaceholder('Ayşe & Mehmet').fill('Ayşe & Mehmet');await p.locator('input[type=date]').first().fill('2027-06-19');await p.waitForTimeout(500);
const cb=await p.locator('canvas').first().boundingBox();
for(const [t,f] of [['İç sayfa','ic'],['Masa kartı','masa'],['Misafir ekranı','misafir']]){await p.getByText(t,{exact:true}).first().click();await p.waitForTimeout(1400);await p.screenshot({path:`rec/d_${k}_${f}.jpg`,type:'jpeg',quality:94,clip:cb})}}
await p.goto('https://memories.sryverse.com/');console.log(await p.evaluate(()=>[...document.querySelectorAll('header *')].filter(e=>e.children.length==0&&/Memories/.test(e.innerText||'')).map(e=>getComputedStyle(e).fontFamily+' '+getComputedStyle(e).fontSize)));
await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
