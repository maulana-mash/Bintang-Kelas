// End-to-end offline behavior in a disposable browser profile, independent of user data.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const {chromium}=require('playwright-core'),{pathToFileURL}=require('node:url');
const voices=require('../materi-v117/naskah-suara-v117.json');
const labs=require('../materi-v117/rencana-lab-berjenjang-v117.json').labs;
const worlds=voices.companions17.map(p=>p.id);
const cases=require('../materi-v117/kasus-detektif-v117.json');
const stops='angka kata explorer sains harmoni'.split(' ');
const src=pathToFileURL(path.resolve('web/index.html')).href;
const out='artifacts/v2-work/qa';fs.mkdirSync(out,{recursive:true});
const bought=Object.fromEntries(worlds.map(id=>[id,id==='orbit'?0:16]));
const best=Object.fromEntries(worlds.flatMap(w=>stops.map(s=>['G-v19-'+w+'-'+s+'-3',3])));
const slots=['awal','kedua'].map((id,i)=>({id,data:{bk_profil_v1:{nama:i?'Dina':'Yuda',kelas:3},bk_galaksi_v1:{active:i?'detektif':'laut',bought,best}}}));
const manifest=fs.readFileSync('android/app/src/main/AndroidManifest.xml','utf8');
assert.equal((manifest.match(/<activity-alias\b/g)||[]).length,18);
assert.equal((manifest.match(/android:enabled="true"/g)||[]).length,1);
assert.equal(worlds.length,17);assert.equal(Object.keys(cases).length,250);
for(const id of [...worlds,'batik']){
 assert.ok(manifest.includes('.Koko_'+id+'"'));
 for(const f of ['face-'+id+'.png','rig-'+id+'.webp'])assert.ok(fs.existsSync('web/assets/'+f),f);
}
const actual=fs.readFileSync('web/js/kokoLive.js','utf8').split('function setKoMood')[0];
assert.ok(!actual.includes('<svg')&&actual.includes('.webp'));
const bank=JSON.parse(fs.readFileSync('web/js/bank19.js','utf8').match(/const bank19 = ([\s\S]+?);\s*$/)[1]);
(async()=>{
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'});
try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,offline:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(5000);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack?.slice(0,340))});
 p.on('requestfailed',req=>{if(req.resourceType()==='image')errors.push(req.url().split('/').pop())});
 const shot=name=>p.screenshot({path:out+'/'+name+'.png',animations:'disabled'});
 const go=async hash=>{await p.evaluate(h=>location.hash=h,'#/'+hash);await p.waitForTimeout(125)};
 const click=sel=>p.locator(sel).first().click();
 // Lewati starts moving immediately and disappears on its own. Hit its actual center
 // directly instead of waiting for two identical frames during the short intro.
 const skip=async()=>{await p.locator('#launchSkip').click({force:true});await p.waitForSelector('#launch19',{state:'detached',timeout:600})};
 const count=sel=>p.locator(sel).count();
 await p.addInitScript(()=>{window.Capacitor={isNativePlatform:()=>true};});
 await p.addInitScript(data=>{
  if(!localStorage.getItem('bk_family_v2'))localStorage.setItem('bk_family_v2',JSON.stringify(data));
  window.audioUsed=[];
  const play=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){window.audioUsed.push(this.src.split('/').pop());return play.call(this)};
 },{active:'awal',lastActiveProfileId:'kedua',children:slots});
 await p.goto(src,{waitUntil:'domcontentloaded'});
 assert.equal(await count('#launch19 .rig200[data-skin=detektif][data-mood=wave]'),1);
 await skip();assert.equal(await count('#launch19'),0);
 assert.equal(await count('#familyDialog[open]'),0);
 assert.equal(await count('.world'),5);
 assert.equal(await count('#hiKoko .liveKo svg'),0);
 const used=new Set();
 for(let i=0;i<8;i++){
   await click('#hiKoko');
   const msg=await p.locator('.launch .speech').innerText();
   const line=voices.kokoMapVariations.find(v=>v.teks===msg);
   assert.ok(line,msg);assert.equal(await p.evaluate(()=>window.audioUsed.at(-1)),line.file);
   assert.equal(await p.locator('#hiKoko .liveKo').getAttribute('data-mood'),line.mood);used.add(line.file);
 }
 assert.equal(used.size,8);await shot('sapaan');
 await click('#fastChild');await click('[data-switch=awal]');await p.reload({waitUntil:'domcontentloaded'});await skip();
 assert.equal(await p.getAttribute('html','data-look'),'laut');
 await go('profil');await click('#openParent');
 await p.fill('#parentPin','4321');await p.fill('#repeatPin','4321');await click('#pinGate [type=submit]');
 await p.check('#askOnOpen');await p.reload({waitUntil:'domcontentloaded'});await skip();await p.waitForSelector('#familyDialog[open] [data-switch]');
 await click('[data-switch=kedua]');
 console.log('PASS cold start, skip, 8 distinct matching audio/poses, last profile, parent preference');
 // A separate persisted state per tested world allows all finale branches to be exercised.
 const set=async(id,n=3)=>{
   await p.evaluate(({id,n})=>{const f=JSON.parse(localStorage.bk_family_v2);f.askOnOpen=false;const kid=f.children[1];kid.data.bk_galaksi_v1.active=id;kid.data.bk_profil_v1.kelas=n;f.active=f.lastActiveProfileId=kid.id;localStorage.bk_family_v2=JSON.stringify(f);history.replaceState(null,'','#/')},{id,n});
   await p.reload({waitUntil:'domcontentloaded'});await skip();
 };
 for(const buddy of voices.companions17.slice(-4)){
   await set(buddy.id);
   await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
   await shot('peta-'+buddy.id);
   for(const line of buddy.lines){
     await click('.mapPal200');
     assert.equal(await p.locator('.launch .speech').innerText(),buddy.nama+' · '+line.teks);
     assert.equal(await count('.mapPal200 .palRig[data-mood=happy]'),1);
     assert.ok([line.file,'piper-'+line.file].includes(await p.evaluate(()=>window.audioUsed.at(-1))));
   }
   await shot('teman-'+buddy.id);
 }
 console.log('PASS four map companions, 8 matching voice responses');
 await set('detektif');
 await go('tujuan/detektif/0/3');
 const first=bank['G-v19-detektif-angka-3'][0];
 assert.equal(await p.innerText('.question'),first.tanya);
 assert.equal(await count('.case200 details'),cases['G-v19-detektif-angka-3#1'].petunjuk.length);
 await click('.case200 summary');await p.waitForTimeout(100);await shot('kasus');
 await click('[data-opt="'+first.opsi.indexOf(first.kunci)+'"]');
 const before=await p.evaluate(()=>[localStorage.bk_family_v2,document.querySelector('.question').textContent,document.querySelector('.feedback').innerText]);
 await click('#tryLab200');await p.waitForSelector('#mini200 .clockFace');
 await p.locator('#mini200 .jamMR').fill('25');await shot('lab-mini');
 await click('#mini200 header button');
 const after=await p.evaluate(()=>[localStorage.bk_family_v2,document.querySelector('.question').textContent,document.querySelector('.feedback').innerText]);
 assert.deepEqual(after,before);assert.equal(await count('.case200 details[open]'),1);
 await click('#next');assert.equal(await p.innerText('.question'),bank['G-v19-detektif-angka-3'][1].tanya);
 console.log('PASS detective case, persisted clue, lab dialog clock and exact quiz state');
 for(const [grade,num,parts] of [[3,'2.450',{t:2,r:4,p:5}],[5,'250.480',{rt:2,pt:5,r:4,p:8}]]){
   await set('orbit',grade);await go('tujuan/orbit/0/'+grade);
   for(const row of bank['G-v19-orbit-angka-'+grade]){
     if(row.tanya.includes(num))break;
     await click('[data-opt="'+row.opsi.indexOf(row.kunci)+'"]');await click('#next');
   }
   assert.ok((await p.innerText('.question')).includes(num));
   await click('#tryLab200');
   assert.equal(await p.innerText('#mini200 .blockGoal b'),num);
   assert.equal(await count('#mini200 [data-pile]'),num.replace('.','').length);
   for(const [key,times] of Object.entries(parts))for(let i=0;i<times;i++)await click('#mini200 [data-add='+key+']');
   assert.equal(await p.innerText('#mini200 .solvedLab .blockGoal strong'),num);
   assert.ok(await p.locator('#mini200').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   await shot('balok-kelas-'+grade);await click('#mini200 header button');
 }
 console.log('PASS grouped Indonesian numbers 2.450 and 250.480 in Mini Lab');
 for(const [n,level] of [[0,'paud'],[1,'sd'],[6,'sd'],[7,'smp'],[9,'smp']]){
   await set('detektif',n);await go('lab');
   assert.equal(await p.getAttribute('[data-level][aria-pressed=true]','data-level'),level);
   assert.equal(await count('[data-lab]'),labs[level].length);
 }
 for(const [key,arr] of Object.entries(labs)){
   for(const spec of arr){
     await go('lab');await click('[data-level='+key+']');
     await click('[data-lab="'+spec.id+'"]');await p.waitForSelector('.labSingle .experiment');
     const modes=await count('[data-mode200]');
     for(let j=0;j<Math.max(1,modes);j++){
       if(modes)await click('[data-mode200="'+j+'"]');
       assert.equal(await count('.labSingle .experiment'),1,spec.id);
       if(await count('.lab200 h3'))assert.ok(await p.locator('.lab200 h3').first().isVisible(),spec.id);
       if(spec.id==='paud-magnet')assert.equal(await count('[data-magitem]'),4);
       if(spec.id==='sd-magnet')assert.equal(await count('[data-magitem]'),9);
       if(await count('.lab200 input'))await p.locator('.lab200 input').first().press('ArrowRight');
       if(await count('.lab200 [data-choice]'))await click('.lab200 [data-choice]');
       assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),spec.id);
       if(j===0||spec.id==='sd-bangun-ruang')await shot(spec.id+'-'+j);
     }
   }
 }
 console.log('PASS 17 labs, levels 0/1/6/7/9, mode changes, phone width');
 const act=async label=>p.locator('.finActions button').filter({hasText:label}).first().click();
 for(const id of worlds){
   await set(id);
   await p.waitForSelector('.universe .world');
   assert.equal(await count('.world'),5,id);
   assert.equal(await count('.rig200[data-skin="'+id+'"]')>0,true,id);
   assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.world img')].every(im=>im.complete&&im.naturalWidth>0)),id);
   assert.equal(await count('.adventure200'),1,id);
   await go('cerita/'+id);assert.equal(await count('[data-part]'),7,id);
   await go('rumah/buku');assert.equal(await count('.books200 a'),17);
   if(!['dokter','arsitek','koki','detektif'].includes(id))continue;
   await go('final/'+id+'/3');await p.waitForSelector('.finActions button');await shot('final-'+id);
   if(id==='dokter'){
     for(const text of ['Kompres','Perban','Air minum','Duk','Duk','Duk','Duk'])await act(text);
   }else if(id==='arsitek'){
     for(const text of ['Naik','Puncak kiri','Puncak kanan','Turun','Panel kiri','Panel kanan','Panel kiri','Panel kanan'])await act(text);
   }else if(id==='koki'){
     for(const text of ['1/2','Takar jagung','Aduk','Sajikan','1/4','Takar wortel','Masukkan','Hias','3/4','Takar pepaya','Campur buah','Tuang'])await act(text);
   }else for(const text of ['A ·','B ·','C ·','Buka brankas'])await act(text);
   await p.waitForSelector('.finWin');
   await go('cerita/'+id);assert.equal(await count('[data-part="6"][aria-current=step]'),1);
 }
 await go('medali');assert.equal(await count('.medalWall a'),17);
 assert.deepEqual(errors,[]);
 console.log('PASS 17 worlds, 85 stops, 17 medals, 18 aliases, 119 chapters, all four new finales');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
