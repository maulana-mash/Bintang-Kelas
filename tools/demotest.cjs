const fs=require('fs'),{chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({channel:'msedge'});
try{
 const p=await b.newPage({offline:true,isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
 const err=[];
 p.on('pageerror',e=>{err.push(e.message.slice(0,160));console.error(err.at(-1))});
 p.setDefaultTimeout(2800);
 await p.goto(require('url').pathToFileURL('../Demo-Koko-1.10.html').href);
 await p.waitForSelector('.medalItem');
 assert.equal(await p.locator('.medalItem').count(),13);
 const shot=async name=>p.screenshot({path:'../Koko-Final/'+name+'.jpg',quality:90});
 await shot('demo');
 for(const [i,mood] of ['wave','think','curious','support','happy','proud'].entries()){
 await p.locator('.demoButtons button').nth(i).click();
 assert.equal(await p.getAttribute('.liveKo','data-mood'),mood)}
 await p.click('.koActor');await p.waitForTimeout(870);
 await p.click('.koPal');await p.waitForTimeout(870);
 for(let i=0;i<13;i++){
  await p.locator('.medalItem').nth(i).click();
  await p.waitForSelector('.finPlay button');
  await p.click('#helpFin');await p.click('#resetFin');
  if(i===1)await shot('demo-laut');
  if(i===1){await p.locator('.finStage [aria-label^=Botol],.finStage [aria-label^=Kaleng]').evaluateAll(els=>els.forEach(b=>b.click())); await p.waitForSelector('.finWin'); await p.click('#againFin');} await p.click('.finWrap .back');
  await p.waitForSelector('.medalItem');
 }
 assert.equal(await p.locator('.medalItem.got').count(),1);await p.reload();await p.waitForSelector('.medalItem');assert.equal(await p.locator('.medalItem.got').count(),0);assert.deepEqual(err,[]);
 console.log('All 13 demo stages + 6 expressions + duo OK');
}finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,350));process.exitCode=1})


