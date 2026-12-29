const fs=require('fs'),path=require('path'),{chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'msedge'});
 try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,offline:true});
 const dir=process.env.FIN_OUT||'../Tinjau-114/regresi';
 fs.mkdirSync(dir,{recursive:true});p.setDefaultTimeout(3700);
 const errors=[];
 p.on('pageerror',e=>{console.error(e.stack);errors.push(e.message)});
 p.on('requestfailed',r=>{if(!/\.(mp3|vtt|mp4)/.test(r.url()))errors.push(r.url())});
 await p.addInitScript(require('./bridge-mock.cjs'),'android');
 await p.route('**/bintang.js',r=>r.fulfill({contentType:'application/javascript',body:fs.readFileSync(require('url').fileURLToPath(r.request().url()),'utf8').replace('bindFamily();','bindFamily();window.qa={write,read,prog,looks,journey,chapterState,medalsCount,wallet,router,selectLook,collectLearning,mergeLearning,profile,trail19,medalKey,finalKey,liveKoko,finaleView,applySettings};')}));
 const entry=require('url').pathToFileURL(process.env.APK_ENTRY||'www/index.html').href;
 await p.goto(entry);await p.waitForSelector('.world');
 await p.evaluate(()=>document.querySelector('#kokoWelcome')?.remove());
 const go=async h=>{await p.evaluate(h=>location.hash='#/'+h,h);await p.waitForTimeout(90)};
 const shot=async file=>{await p.waitForTimeout(190);await p.screenshot({path:path.join(dir,file+'.jpg'),quality:91})};
 await p.click('#hiKoko');await shot('tos');await p.waitForSelector('#hiKoko .liveKo');
 await p.click('.koPal');await p.waitForTimeout(850);await shot('teman');
 await go('final/orbit/3');assert.equal(await p.locator('.stopLink').count(),5);assert.equal(await p.locator('.finPlay').count(),0);
 await go('final/laut/3');await p.waitForSelector('.closet');
 const worlds=await p.evaluate(()=>{
 const {write,looks,chapterState,router}=qa;
 const best={},scores={},bought={};
 for(const l of looks){
   bought[l.id]=l.cost;
   for(const n of [0,3,9])for(const t of chapterState(l.id,n).track){
    best[t.key]=3;scores[t.key]={stars:3,benar:5,total:5,ts:12,title:t.title,href:t.href};
   }
 }
 write('bk_progres_v1',scores);write('bk_galaksi_v1',{best,bought,active:'orbit'});
 window.dispatchEvent(new Event('bk-change'));return looks.map(l=>l.id);
 });
 await go('');await shot('terbuka');
 assert.equal(await p.getAttribute('.launchBtn','href'),'#/final/orbit/3');
 const balance=await p.evaluate(()=>qa.wallet().balance);
 async function enter(id,grade=3){
  await p.evaluate(([id,grade])=>{qa.write('bk_profil_v1',{nama:'Rani',kelas:grade});qa.selectLook(id,true);document.querySelector('.worldSweep')?.remove()},[id,grade]);
  await go('final/'+id+'/'+grade);
  await p.waitForSelector('.finStage');
 }
 async function solve(id){
 await p.evaluate(id=>{
   const list=s=>[...document.querySelectorAll(s)],buttons=()=>list('.finStage button'),act=()=>list('.finActions button');
   const byText=t=>act().find(b=>b.textContent===t).click();
   switch(id){
    case 'orbit':for(const s of ['Mesin','Badan','Sayap','Jendela','Hidung','Luncurkan'])byText(s);break;
    case 'laut':buttons().filter(b=>/Botol|Kaleng/.test(b.ariaLabel)).forEach(b=>b.click());break;
    case 'rimba':for(let i=0;i<8&&document.querySelector('.firefly');i++)document.querySelector('.firefly').click();break;
    case 'es':for(let j=4;j>=0;j--)buttons().slice(j*3,j*3+3).find(b=>b.classList.contains('iceStep')).click();break;
    case 'surya':act().forEach(b=>{for(let j=0;j<8&&!b.disabled;j++)b.click()});break;
    case 'prasejarah':for(let j=1;j<=9;j++)buttons().find(b=>b.textContent===String(j)).click();break;
    case 'pertanian':for(let j=0;j<6;j++)act().find(b=>b.querySelector('svg').innerHTML===document.querySelector('.finStage svg').innerHTML).click();break;
    case 'bajak':for(let j=0;j<8;j++)byText(document.querySelector('.nextDir').textContent);break;
    case 'robotika':document.querySelector('#helpFin').click();for(let i of document.querySelector('.finNote').textContent.match(/\d+/g))buttons()[i-1].click();break;
    case 'kerajaan':buttons().forEach(b=>{for(let j=0;j<3&&!b.disabled;j++)b.click()});break;
    case 'transportasi':buttons().filter(b=>b.getAttribute('aria-pressed')==='false').forEach(b=>b.click());act()[0].click();break;
    case 'laboratorium':for(let i=0;i<4;i++){document.querySelector('#helpFin').click();const help=document.querySelector('.finNote').textContent;act().filter(b=>help.includes(b.textContent)).forEach(b=>b.click())}break;
   }
 },id);
 if(id==='nusantara'){
  await p.evaluate(async()=>{
   const cards=[...document.querySelectorAll('.finStage button')],map={};
   for(let j=0;j<cards.length;j+=2){
     for(const k of [j,j+1]){const b=cards[k];b.click();(map[b.ariaLabel]??=[]).push(b)}
     if(!cards[j].disabled)await new Promise(r=>setTimeout(r,1190));
   }
   for(const pair of Object.values(map))pair.filter(b=>!b.disabled).forEach(b=>b.click());
  });
 }
 await p.waitForSelector('.finWin');
 }
 for(const [j,id] of worlds.entries()){
   await enter(id);await shot(id);await p.click('#helpFin');await p.click('#resetFin');
   await solve(id);
   if(j===0||j===12)await shot('menang-'+id);
   assert.equal(await p.evaluate(()=>qa.medalsCount(3)),j+1);console.log(id,'won');
 }
 assert.equal(await p.evaluate(()=>qa.wallet().balance),balance);
 await go('medali');await shot('album');assert.equal(await p.locator('.medalItem.got').count(),13);
 const stats=await p.evaluate(()=>{
   const data=qa.collectLearning(),copy=qa.mergeLearning(data);
   const legacy={...data};delete legacy.medals;
   const keep=qa.mergeLearning(legacy);
   return [Object.keys(copy.bk_finals_v1).length,Object.keys(keep.bk_finals_v1).length,qa.medalsCount(9)];
 });
 assert.deepEqual(stats,[13,13,0]);
 await p.emulateMedia({reducedMotion:'reduce'});
 await enter('orbit');await solve('orbit');
 assert.equal(await p.evaluate(()=>qa.medalsCount(3)),13);
 await enter('robotika',0);await solve('robotika');
 assert.equal(await p.evaluate(()=>qa.medalsCount(0)),1);
 for(const [width,height] of [[320,640],[390,844],[844,390],[1180,820]]){
   await p.setViewportSize({width,height});
   for(const id of worlds){
    await enter(id,9);
    const issues=await p.evaluate(async()=>{
      await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
      return [document.documentElement.scrollWidth-innerWidth,document.querySelectorAll('.finBox .liveKo').length,[...document.querySelectorAll('main img')].filter(i=>!i.naturalWidth).length];
    });
    if(issues[0]>1||issues[1]!==1||issues[2])errors.push([width,id,issues]);
    if((width===320||width===844)&&id==='nusantara')await shot('nusantara-'+width);
   }
 }
 await p.evaluate(async()=>{await KokoDevice.flush();localStorage.clear()});await p.reload();await p.waitForSelector('.finBox');
 assert.equal(await p.evaluate(()=>qa.medalsCount(3)),13);
 assert.deepEqual(errors,[]);console.log('All 13 games, 52 layouts, grade separation, replay, restore, restart and wallet OK');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

