const {chromium}=require('playwright-core'),fs=require('fs'),assert=require('assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'msedge'});
 try {
 const p=await b.newPage({isMobile:true,hasTouch:true,offline:true,viewport:{width:390,height:844}});
 p.setDefaultTimeout(3500);
 let errors=[];fs.mkdirSync('../Tinjau-114/regresi',{recursive:true});
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
 p.on('requestfailed',r=>{if(!r.url().match(/\.(mp3|mp4|vtt)/))errors.push([r.url().slice(0,200),r.failure()])});
 const path=require('url').pathToFileURL(process.env.APK_ENTRY||'www/index.html').href;
 await p.addInitScript(require('./bridge-mock.cjs'),'android');
 await p.route('**/bintang.js',async route=>{
 const url=require('url').fileURLToPath(route.request().url());
 await route.fulfill({contentType:'application/javascript',body:fs.readFileSync(url,'utf8').replace('bindFamily();','bindFamily(); window.test19={journey,trail19,questions19,looks,wallet,mergeLearning,selectLook,collectLearning,earn,write,settings,profile,prog,mp3State,sourceBank,read,buildMasterSlot};')});
 });
 await p.goto(path);
 await p.waitForSelector('.world');
 await p.evaluate(()=>document.querySelector('#kokoWelcome')?.remove());
 const report=await p.evaluate(()=>{
 const {journey,trail19,questions19,looks,sourceBank}=test19;
 const bad=[],all=[],seen=new Set(),dupes=[];
 for(const t of looks){
 const w=journey(t.id);
 for(let g=0;g<=9;g++)w.stops.forEach((s,i)=>{
 const m=trail19(w,i,g),qs=questions19(w,i,g);
 if(qs.length!==5||qs.some(q=>!q.opsi.includes(q.kunci)||!q.langkah?.length)||sourceBank(m.href).length!==5)bad.push([m.key,qs.length]);
 const k=qs.map(q=>q.tanya).join('/'); if(seen.has(k))dupes.push(m.key);seen.add(k);
 all.push([m.key,t.name,s.title,s.discipline,g,s.story,qs.map(q=>q.tanya)]);
 });
 }
 return {bad,all,dupes,costs:looks.map(l=>l.cost)};
 });
 console.log('sets',report.all.length,'bad',report.bad.length,report.bad.slice(0,10),'dup sequences',report.dupes.length,report.costs);
 fs.writeFileSync('../Tinjau-114/regresi/matriks19.json',JSON.stringify(report.all,null,2));
 const shot=async name=>{await p.waitForTimeout(300);await p.screenshot({path:'../Tinjau-114/regresi/'+name+'.jpg',quality:87})};
 const go=async dest=>{await p.evaluate(h=>location.hash='#/'+h,dest);await p.waitForTimeout(100)};
 await shot('peta19');
 await p.evaluate(()=>document.querySelector('#profile').click());
 await p.waitForSelector('#app #profil');await shot('profil19');
 await p.locator('#vol-music').fill('93');await p.locator('#vol-voice').fill('55');await p.locator('#vol-effect').fill('26');await p.click('#tryVoice');
 console.log('mixer',await p.evaluate(()=>[test19.settings(),test19.mp3State.voiceEl?.volume,test19.mp3State.active?.volume]));
 await p.click('#profileForm [type=submit]');await go('lab');await shot('lab19');
 const sizes=[[320,640],[390,844],[844,390],[1180,768]];
 for(const [width,height] of sizes){
 await p.setViewportSize({width,height});
 for(const h of ['profil','lab','studio/teman','studio/robot','studio/bola','studio/air','studio/tuas','studio/cahaya','','tujuan/orbit/0/3','kostum']){
 await go(h);
 const state=await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('main h1')?.innerText,[...document.querySelectorAll('main img')].filter(n=>n.complete&&!n.naturalWidth).length]);
 if(state[0]>width+1||!state[1]||state[2])errors.push([width,h,state]);
 if(width===390&&['studio/robot','tujuan/orbit/0/3','studio/tuas'].includes(h))await shot(h.split('/').pop()+'-19');
 }}
 await p.setViewportSize({width:390,height:844});
 await go('studio/cahaya');
 await p.locator('#drag1').fill('100');await p.locator('#drag2').fill('100');
 await p.waitForSelector('#hint19.solved');
 await go('studio/tuas');await p.locator('#drag0').fill('6');await p.waitForSelector('#hint19.solved');
 await go('studio/bola');await p.emulateMedia({reducedMotion:'reduce'});
 for(const k of [0,1,2])await p.click('[data-grav="'+k+'"]');
 await p.waitForSelector('#hint19.solved',{timeout:6000});
 await go('studio/air');await p.evaluate(()=>[0,2,5,2,0,2].forEach(i=>document.querySelectorAll('#pad19 button')[i].click()));await p.waitForSelector('#hint19.solved');
 await go('studio/robot');await p.evaluate(()=>[2,2,1,2,1,1].forEach(i=>document.querySelectorAll('[data-direction]')[i].click()));await p.click('#run19');await p.waitForSelector('#hint19.solved');
 await go('studio/teman');await p.evaluate(()=>[...document.querySelectorAll('.pairs19 button')].sort((a,b)=>a.querySelector('img').src.localeCompare(b.querySelector('img').src)).forEach(b=>b.click()));await p.waitForSelector('#hint19.solved');
 console.log('6 rooms OK');
 await go('');
 const run=async()=>{
 await p.locator('.world').first().click();
 await p.waitForSelector('.task');
 return p.evaluate(()=>{
 const items=test19.sourceBank(location.hash.slice(2));
 for(const q of items){document.querySelectorAll('[data-opt]')[q.opsi.indexOf(q.kunci)].click();document.querySelector('#next').click()}
 return [test19.wallet().balance,document.querySelector('.result').innerText.slice(0,45)]
 })};
 console.log(await run());await go('');console.log(await run());
 const tests=await p.evaluate(()=>{
 const t=test19,raw=t.collectLearning(),results=[];
 results.push(t.mergeLearning(raw).bk_options_v2.musicVolume);
 raw.bag.bought.laut=3;results.push(t.mergeLearning(raw).bk_galaksi_v1.bought.laut);
 t.earn('G-test1','test','misi/angka/1/3',5,5);t.earn('G-test2','test','misi/angka/2/3',5,5);
 results.push(t.selectLook('laut',true),t.wallet().balance,t.selectLook('laut',true),t.wallet().balance,t.wallet().lifetime,t.mergeLearning(raw).bk_galaksi_v1.bought.laut);
 return results;
 });
 console.log('wallet',tests,'errors',errors);assert.deepEqual(tests,[93,3,true,1,true,1,9,8]);assert.equal(report.bad.length,0);assert.equal(errors.length,0);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

