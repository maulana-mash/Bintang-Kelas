// Offline UI integration test. Injected grade/progress exists only in the test browser.
const fs=require('fs'),assert=require('node:assert/strict'),{chromium}=require('playwright-core'),{pathToFileURL,fileURLToPath}=require('url');
(async()=>{
 const b=await chromium.launch({channel:'msedge'});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,offline:true});
  const errors=[];
  p.on('pageerror',e=>{errors.push(e.message.slice(0,155));console.error(e.stack.slice(0,265))});
  p.on('requestfailed',r=>{if(!/\.(mp3|vtt|mp4)/.test(r.url()))errors.push(r.url().slice(-75))});
  p.setDefaultTimeout(4500);
  await p.addInitScript(require('./bridge-mock.cjs'),'android');
  await p.route('**/bintang.js',r=>r.fulfill({contentType:'application/javascript',body:fs.readFileSync(fileURLToPath(r.request().url()),'utf8').replace('bindFamily();','bindFamily();window.testApp={write,read,collectLearning,mergeLearning,chapterState,medalKey,finalKey,wallet,looks,applyLook,selectLook,story114,house114,home,saveFamily,getFamily,houseKey114,rooms114};')}));
  await p.goto(pathToFileURL(process.env.APK_ENTRY||'www/index.html').href);await p.waitForSelector('.world');
  await p.evaluate(()=>document.querySelector('#kokoWelcome')?.remove());
  const go=async loc=>{await p.evaluate(loc=>location.hash='#/'+loc,loc);await p.waitForTimeout(120)};
  await p.tap('.hut114');await p.waitForSelector('.roomK114');
  assert.equal(await p.locator('[data-wear]').count(),1);
  await p.tap('.roomP114');await p.waitForSelector('.trick114');
  assert.equal(await p.getAttribute('.roomP114 svg','data-mood'),'happy');
  const speak=await p.evaluate(()=>calls['TextToSpeech.speak']);assert.equal(speak.lang,'id-ID');assert.equal(speak.volume,.8);
  await p.tap('.pot114');await p.waitForSelector('.garden114');assert.equal(await p.locator('#water114').count(),0);
  await p.tap('[href="#/rumah/hias"]');await p.waitForSelector('[data-paint]');
  assert.equal(await p.locator('[data-paint]:enabled').count(),1);
  await go('profil');await go('');await go('profil');assert.equal(await p.locator('#profil .storyLinks114').count(),1); await go('cerita/orbit');assert.equal(await p.locator('.segments114 button:enabled').count(),1);
  await go('cerita/laut');await p.waitForSelector('.closet');
  const ids=await p.evaluate(()=>{
   const {write,chapterState,medalKey,finalKey,looks}=testApp;
   const best={},bought={},medals={},scores={};
   for(const l of looks){
    bought[l.id]=l.cost;medals[medalKey(l.id,3)]=Date.now();
    for(const t of chapterState(l.id,3).track){
      best[t.key]=3;scores[t.key]={stars:3,benar:5,total:5,ts:12,title:t.title,href:t.href};
    }
   }
   write('bk_progres_v1',scores);write('bk_galaksi_v1',{bought,best,active:'orbit'});write(finalKey,medals);write('bk_options_v2',{voice:true,voiceVolume:55,sound:false,music:false});window.dispatchEvent(new Event('bk-change'));return looks.map(l=>l.id)
  });
  const wallet=await p.evaluate(()=>testApp.wallet().balance);
  await go('rumah/lemari');
  const speech=[];
  for(const id of ids){
    await p.evaluate(id=>document.querySelector('[data-wear="'+id+'"]').click(),id);
    await p.evaluate(()=>document.querySelector('.worldSweep')?.remove());
    assert.equal(await p.evaluate(()=>testApp.wallet().active.id),id);
    assert.equal(await p.locator('.roomP114 .pal-'+id).count(),1);
    await p.evaluate(()=>document.querySelector('.roomP114').click());
    const v=await p.evaluate(()=>calls['TextToSpeech.speak']);assert.equal(v.volume,.55);speech.push([v.pitch,v.rate].join('_'));await p.evaluate(()=>{document.querySelector('.roomNote114').click();for(const button of document.querySelectorAll('.play114 button')) button.click()});assert.equal(await p.locator('.play114').count(),0);assert.equal(await p.getAttribute('.roomK114 .liveKo','data-mood'),'proud');
  }
  assert.equal(new Set(speech).size,13);
  await go('rumah/kebun');for(let j=0;j<5;j++)await p.locator('#water114').tap();await p.waitForSelector('#bloom114');
  await go('rumah/ikan');assert.equal(await p.locator('#feed114 .palRig').count(),4);await p.tap('#feed114');await p.waitForSelector('.feeding');
  await go('rumah/hias');await p.tap('[data-paint="4"]');
  await go('rumah/koleksi/laut');assert.equal(await p.locator('[data-gift]').count(),13);
  await p.tap('#place114');await p.waitForSelector('.prize114.pos0');await p.tap('#place114');await p.waitForSelector('.prize114.pos1');
  assert.equal(await p.evaluate(()=>testApp.wallet().balance),wallet);
  await p.evaluate(async()=>{await KokoDevice.flush();localStorage.clear()});await p.reload();await p.waitForSelector('.prize114.pos1');
  const check=await p.evaluate(()=>{
    const a=testApp,raw=a.collectLearning(),backup=a.mergeLearning(raw),old={...raw};delete old.house;
    const corrupt=a.rooms114({3:{water:999,color:100,display:'<a>',side:10}});
    return [raw.house[3],backup.bk_house_v1[3],a.mergeLearning(old).bk_house_v1[3],corrupt[3]];
  });
  for(const x of check.slice(0,3))assert.deepEqual(x,{display:'laut',water:5,color:4,side:1});
  assert.deepEqual(check[3],{display:'',water:0,color:0,side:0});
  console.log('Wardrobe, 13 voice configurations, garden, aquarium, rewards, lamp, wallet, reload and backup OK');
  await p.emulateMedia({reducedMotion:'reduce'});
  await p.evaluate(()=>document.querySelector('.roomP114').click());
  assert.equal(await p.locator('.trick114').count(),0);
  await p.evaluate(()=>{const a=testApp;a.write('bk_options_v2',{voice:false});calls['TextToSpeech.speak']=null;document.querySelector('.roomP114').click()});
  assert.equal(await p.evaluate(()=>calls['TextToSpeech.speak']),null);
  const pages=await p.evaluate(()=>{
    const a=testApp,lines=[];
    for(const {id} of a.looks){
     const bag=a.read('bk_galaksi_v1');bag.active=id;a.write('bk_galaksi_v1',bag);a.applyLook();a.story114(id);
     for(let i=0;i<7;i++){
       document.querySelector('[data-part="'+i+'"]').click();
       const l=document.querySelector('#line114').textContent;
       if(!l||!document.querySelector('.tPal114 .pal-'+id)||document.querySelectorAll('.props114 .lit').length!==Math.min(i,5))throw Error('story '+id+' '+i);
       lines.push(l);
     }
    }
    return new Set(lines).size;
  });assert.equal(pages,91);console.log('All 91 story scenes, companion art, mute and reduced motion OK');
  for(const [width,height] of [[320,640],[390,844],[844,390],[1180,820]]){
   await p.setViewportSize({width,height});
   const findings=await p.evaluate(async()=>{
    const a=testApp,issues=[];
    const layout=async name=>{
     const imgs=[...document.querySelectorAll('main img')];
     await Promise.all(imgs.map(i=>i.decode().catch(()=>{})));
     if(document.documentElement.scrollWidth>innerWidth+2||imgs.some(i=>!i.naturalWidth))issues.push(name);
    };
    for(const l of a.looks){
     const bag=a.read('bk_galaksi_v1');bag.active=l.id;a.write('bk_galaksi_v1',bag);a.applyLook();
     a.story114(l.id);await layout('tale-'+l.id);
     a.home();await layout('map-'+l.id);
     const rect=s=>document.querySelector(s).getBoundingClientRect();
     const r=rect('.mapHUD'),h=rect('.hut114'),t=rect('#mapTitle'),end=rect('.mapScore');
     if(end.right>innerWidth+2||h.left<0||h.right>innerWidth||r.width>innerWidth+2)issues.push(l.id+' buttons '+Math.round(end.right));
     if(innerWidth>1030&&h.right>t.left&&h.bottom>t.top&&h.top<t.bottom&&h.right>innerWidth*.32)issues.push(l.id+' title');
    }
    for(const tab of ['lemari','koleksi','ikan','kebun','hias']){a.house114(tab);await layout(tab)}
    return issues;
   });
   console.log('width',width,findings);errors.push(...findings);
  }
  const grades=await p.evaluate(()=>{
   const a=testApp,house=a.read(a.houseKey114);
   a.write('bk_profil_v1',{nama:'Test',kelas:5});a.house114('koleksi');
   const n=document.querySelectorAll('[data-gift]').length;
   a.saveFamily({active:'first',children:[{id:'first',data:{[a.houseKey114]:house}},{id:'second',data:{}}]});
   const first=a.read(a.houseKey114)[3].water;a.saveFamily({...a.getFamily(),active:'second'});
   return [n,first,a.read(a.houseKey114)[3]??null];
  });
  assert.deepEqual(grades,[0,5,null]);assert.deepEqual(errors,[]);console.log('124 layouts, grades and profile boundaries OK');
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,490));process.exitCode=1})

