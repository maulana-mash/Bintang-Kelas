const fs=require('fs'),{chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'msedge'});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},offline:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message.slice(0,120)));
  p.setDefaultTimeout(4700);
  await p.addInitScript(require('./bridge-mock.cjs'),'android');
  await p.route('**/bintang.js',r=>r.fulfill({contentType:'application/javascript',body:fs.readFileSync(require('url').fileURLToPath(r.request().url()),'utf8').replace('bindFamily();','bindFamily();window.getSample=sourceBank;window.getBag=wallet;')}));
  await p.goto(require('url').pathToFileURL(process.env.APK_ENTRY||'www/index.html').href);
  await p.waitForSelector('.world');
  await p.evaluate(()=>document.querySelector('#kokoWelcome')?.remove());
  for(let i=0;i<5;i++){
   await p.locator('.world').nth(i).tap();await p.waitForSelector('.task');
   await p.evaluate(()=>{
    const items=window.getSample(location.hash.slice(2));
    if(items.length!==5)throw Error('jumlah latihan');
    for(const q of items){document.querySelectorAll('[data-opt]')[q.opsi.indexOf(q.kunci)].click();document.querySelector('#next').click()}
   });
   await p.waitForSelector('.result');
   assert.equal(await p.locator('.result a[href^="#/final/"]').count(),i===4?1:0);
   await p.locator('.result a[href="#/"]').first().tap();await p.waitForSelector('.world');
  }
  assert.equal(await p.locator('.launchBtn').getAttribute('href'),'#/final/orbit/3');
  const bal=await p.evaluate(()=>getBag().balance);
  await p.tap('.launchBtn');await p.tap('.koActor');await p.waitForTimeout(850);await p.tap('.koPal');
  await p.tap('#helpFin');
  for(const x of ['Mesin','Badan','Sayap','Jendela','Hidung','Luncurkan'])await p.locator('.finActions').getByText(x,{exact:true}).tap();
  await p.waitForSelector('.finWin');assert.equal(await p.evaluate(()=>getBag().balance),bal);
  await p.locator('.finWin a[href="#/medali"]').tap();
  await p.waitForSelector('.medalItem.got');assert.equal(await p.locator('.medalItem.got').count(),1);
  assert.deepEqual(errors,[]);
  console.log('Fresh profile: all five map stops, 25 answers, result, launch, rocket, first medal, balance',bal);
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,340));process.exitCode=1})
