const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL}=require('node:url');
const bridge = require('./bridge-mock.cjs');
const out='artifacts/qa-labs';
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'msedge'});
 try{
  const errors=[];
  const p=await browser.newPage({viewport:{width:390,height:844},offline:true});
  p.setDefaultTimeout(7500);
  p.on('pageerror', e=>errors.push(e.message));
  const home=pathToFileURL(path.resolve('web/index.html')).href;
  const go=async(id,sel='.experiment')=>{
   await p.goto(home+'#/'+id);
   await p.waitForSelector(sel);await p.evaluate(()=>document.fonts.ready);
   await p.waitForSelector('#launch19',{state:'detached'});
   await p.waitForTimeout(250);
  };
  const frame=async name=>{
   await p.waitForTimeout(400);
   await p.screenshot({path:out+'/'+name+'.png'});
  };
  const click=async sel=>p.locator(sel).first().click();
  const value=async sel=>p.locator(sel).first().innerText();
  await go('lab','.labChooser');
  assert.equal(await p.locator('.labChooser a').count(),7);
  await frame('galeri');
  await click('.labChooser a[href="#/lab/magnet"]');
  await p.waitForSelector('.objectRack');
  await p.waitForTimeout(260);
  await p.evaluate(()=>Promise.all([...document.querySelectorAll('.objectRack img')].map(i=>i.decode())));
  await frame('magnet-awal');
  const mag=await p.locator('.movingMagnet').boundingBox();
  await p.mouse.move(mag.x+mag.width/2,mag.y+mag.height/2);await p.mouse.down();
  await p.mouse.move(mag.x+mag.width*2,mag.y+mag.height/2,{steps:10});await p.mouse.up();
  assert.equal(await p.locator('.magBench').getAttribute('data-pull'),'true');
  await click('.recordsMagnet summary');
  await click('[data-mag-reset]');
  await click('.recordsMagnet summary');
  for(const id of ['paku','klip','kayu','plastik','mur','tembaga','sekrup','karet','kaca']){
   const sticks=['paku','klip','mur','sekrup'].includes(id);
   await click('[data-magitem='+id+']');
   await click('[data-guess="'+Number(sticks)+'"]');
   await click('[data-try-magnet]');
   assert.match(await value('.magItemTxt'),/Tepat!/);
   assert.equal(await p.locator('.magBench').getAttribute('data-pull'),String(sticks));
   if(['klip','tembaga'].includes(id)){
    await p.locator('.magBench').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
    await p.waitForTimeout(530);
    await frame('magnet-'+id);
   }
  }
  assert.equal(await p.locator('.recordsMagnet p').count(),9);
  await click('[data-mag-mode=poles]');
  for(const [side,attract] of [['L',true],['R',false],['L',true],['R',false]]){
   await click('[data-flip='+side+']');
   assert.equal(await p.locator('.poleStage').getAttribute('data-attract'),String(attract));
  }
  console.log('PASS nine materials, drag, prediction, record, reset, four pole combinations');
  await go('lab/jam','.clockFace');
  const clockCheck=async page=>page.evaluate(()=>{
    const el=sel=>document.querySelector(sel);
    const range=(sel,v)=>{el(sel).value=v; el(sel).dispatchEvent(new Event('input'))};
    const c=el('.clockFace').getBoundingClientRect();
    let count=0;
    for(let h=1;h<=12;h++){
     range('.jamHR',h);
     for(let m=0;m<60;m+=5){
      range('.jamMR',m);
      const d=el('.jamDig').getBoundingClientRect(),i=el('.jamId').getBoundingClientRect(),en=el('.jamEn').getBoundingClientRect();
      if(d.top<c.bottom-0.5||i.top<d.bottom-0.5||en.top<i.bottom-0.5||Math.abs((d.left+d.right-c.left-c.right)/2)>2)throw Error('Misaligned '+h+':'+m);
      if(el('.jamDig').textContent!==String(h).padStart(2,'0')+':'+String(m).padStart(2,'0'))throw Error('Clock text');
      if(document.documentElement.scrollWidth > innerWidth+1)throw Error('Overflow '+innerWidth);
      count++;
     }
    }
    return count;
  });
  let clocks=0;
  for(const [w,h] of [[320,640],[390,844],[879,395],[768,1024],[1280,800]]){
   await p.setViewportSize({width:w,height:h});
   clocks+=await clockCheck(p);
   await p.locator('.jamHR').fill('12');await p.locator('.jamMR').fill('45');
   assert.equal(await value('.jamEn'),'a quarter to one');
   await p.locator('.timeStack').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
   if(w===879||w===390){
    await frame('jam-'+w);
    const top=await p.locator('.clockFace').boundingBox();
    const header=await p.locator('#header').boundingBox();
    assert.ok(top.y>=header.height-1,'Jam tertutup header');
   }
  }
  await p.setViewportSize({width:390,height:844});
  await p.locator('.jamHR').fill('11');await p.locator('.jamMR').fill('55');
  const c=await p.locator('.clockFace').boundingBox();
  await p.mouse.move(c.x+.35*c.width,c.y+.24*c.height);await p.mouse.down();
  await p.mouse.move(c.x+.5*c.width,c.y+.21*c.height,{steps:5});await p.mouse.up();
  assert.equal(await value('.jamDig'),'12:00');
  await p.mouse.move(c.x+.5*c.width,c.y+.30*c.height);await p.mouse.down();
  await p.mouse.move(c.x+.71*c.width,c.y+.5*c.height,{steps:6});await p.mouse.up();
  assert.equal(await value('.jamDig'),'03:00');
  console.log('PASS clock text below dial '+clocks+' states, 5 viewports, drag clock hands, rollover');
  await go('lab/listrik','.wireBoard');
  for(const mode of ['seri','paralel']){
   for(let bits=0;bits<8;bits++){
    await click('[data-circuit-reset]');await click('[data-cmode='+mode+']');
    if(bits&1)await click('[data-sw]');
    if(bits&2)await click('[data-l1]');
    if(bits&4)await click('[data-l2]');
    const a=!(bits&3),b=!(bits&5);
    const lights=mode==='seri'?(a&&b?'11':'00'):String(+a)+String(+b);
    assert.equal(await p.locator('.wireBoard').getAttribute('data-lights'),lights);
   }
  }
  await click('[data-circuit-reset]');await click('[data-cmode=paralel]');await click('[data-l1]');
  await frame('listrik');
  await go('lab/pecahan','.fracBar');
  await click('[data-empty]');await click('.fracBar button:nth-child(4)');await click('.fracBar button:nth-child(2)');
  assert.match(await value('.fracTxt'),/2\/4.*50%/);
  await frame('pecahan');
  await go('lab/gerhana','.moonR');
  for(const [k,label] of [[70,'Tidak'],[146,'Sebagian'],[180,'Total']]){
    await click('[data-sky="'+k+'"]');assert.ok((await value('.moonTxt')).includes(label));
  }
  await frame('gerhana');
  await go('lab/blok','.blockColumns');
  for(const token of 'rrpppsssss') await click('[data-add='+token+']');
  assert.match(await value('#lab-blok small'),/Pas/);
  await frame('balok');
  await click('[data-undo]');assert.equal(await value('.blockGoal strong'),'234');
  await click('[data-target]');assert.equal(await value('.blockGoal strong'),'0');
  console.log('PASS 16 circuit configurations, fractions, eclipse, blocks');
  for(const [route,selector] of [['4/matematika/5','.clockFace'],['4/ipas/2','.objectRack'],['4/ipas/6','.wireBoard']]){
    await go('bab/'+route,'#goLab');
    await click('#goLab'); await p.waitForSelector('#panel '+selector);
    await click('[data-ws=ringkas]');await p.waitForSelector('#goLab');
    assert.equal(await p.locator('.experiment').count(),0);
  }
  console.log('PASS lesson embedding and tab switching');
  await go('studio/cahaya','[data-mix]');
  await click('[data-mix="1"]');assert.match(await value('#hint19'),/sian/);
  await go('studio/tuas','[data-weight]');
  await click('[data-weight="0"][data-step="1"]');assert.equal(await p.inputValue('#drag0'),'3');
  await go('studio/bola','.gravityTimes');
  await p.emulateMedia({reducedMotion:'reduce'});
  for(let i=0;i<3;i++) await click('[data-grav="'+i+'"]');
  await p.waitForSelector('#hint19.solved');
  assert.equal(await p.locator('.gravityTimes b').count(),3);
  await frame('gravitasi');
  const phone=await browser.newPage({isMobile:true,hasTouch:true,offline:true,viewport:{width:360,height:800}});
  await phone.addInitScript(bridge,'android');
  phone.on('pageerror',e=>errors.push(e.message));
  phone.setDefaultTimeout(6000);
  await phone.goto(pathToFileURL(path.resolve('www/index.html')).href+'#/lab/jam');
  await phone.waitForSelector('.timeStack');
  await phone.waitForSelector('#launch19',{state:'detached'});
  assert.equal(await clockCheck(phone),144);
  await phone.setViewportSize({width:844,height:390});
  assert.equal(await clockCheck(phone),144);
  await phone.locator('[data-min="15"]').tap();
  assert.equal(await phone.locator('.jamDig').innerText(),'12:15');
  console.log('PASS three studios, 288 mobile bridge clock cases, tap minute shortcut');
  assert.deepEqual(errors,[]);
  console.log('PASS no page errors');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
