const {chromium}=require('playwright');const mode=process.argv[2],ks=process.argv.slice(3);(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1800,height:1130},deviceScaleFactor:1.5});p.setDefaultTimeout(8000);
const shot=async f=>{await p.waitForTimeout(450);await p.locator('canvas').first().screenshot({path:'rec/'+f+'.jpg',type:'jpeg',quality:94})};
for(const k of ks){await p.goto('https://memories.sryverse.com/tasarla?koleksiyon='+k,{waitUntil:'networkidle',timeout:20000}).catch(()=>{});
await p.getByText('İsim ve tarih',{exact:true}).first().click();await p.waitForTimeout(500);const n=p.getByPlaceholder('Ayşe & Mehmet');
if(mode=='yaz'){const s='Ayşe & Mehmet';await n.fill(' ');await shot('y_00');for(let i=1;i<=s.length;i++){await n.fill(s.slice(0,i));await shot('y_'+String(i).padStart(2,'0'))}}
await n.fill('Ayşe & Mehmet');await p.locator('input[type=date]').first().fill('2027-06-19');await p.waitForTimeout(900);await shot('c_'+k);
if(mode=='yaz'){for(const [t,f] of [['İç sayfa','ic'],['Masa kartı','masa'],['Misafir ekranı','misafir']]){await p.getByText(t,{exact:true}).first().click();await p.waitForTimeout(1200);await shot('d_'+f)}}}
await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
