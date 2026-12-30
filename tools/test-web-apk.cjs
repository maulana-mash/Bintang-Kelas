// Local build or deployed web. No changes to device storage or visible browser sessions.
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
const assert=require('node:assert/strict');
const bridge=require('./bridge-mock.cjs');
const endpoint=process.argv[2]||pathToFileURL(resolve('www/index.html')).href;
const version=require('../package.json').version;
const apk=`https://github.com/maulana-mash/Bintang-Kelas/releases/download/v${version}/Bintang-Kelas-${version}.apk`;
(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'});
 try{
  const p=await browser.newPage({reducedMotion:'reduce'});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(endpoint,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForSelector('#getApk',{timeout:25000});
  await p.evaluate(()=>document.fonts.ready);
  const btn=p.locator('#getApk'), dialog=p.locator('#apkDownload');
  for(const [width,height] of [[1366,768],[1121,740],[1050,820],[768,1024],[844,390],[390,844],[360,740],[320,640]]){
    await p.setViewportSize({width,height});
    await p.waitForTimeout(200);
    assert.equal(await btn.getAttribute('aria-label'),'Unduh APK Android');
    const overlaps=await btn.evaluate(el=>{
      const r=el.getBoundingClientRect();
      return [...document.querySelectorAll('#dock a,#dock button,.launch,.station,.world')].filter(e=>{
        const s=e.getBoundingClientRect();
        return s.width && Math.min(s.right,r.right)>Math.max(s.left,r.left) && Math.min(s.bottom,r.bottom)>Math.max(s.top,r.top)
      }).map(e=>e.className||e.innerText);
    });
    assert.deepEqual(overlaps,[],width+'px');
    await btn.click();assert.ok(await dialog.isVisible());
    assert.ok(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    assert.equal(await p.getAttribute('.apkLink','href'),apk);
    assert.equal(await p.getAttribute('.apkFooterLink','href'),apk);
    if(width===390)await p.keyboard.press('Escape');else await p.click('#apkDownload button');
    assert.ok(!await dialog.isVisible());
  }
  for(const r of ['lab','fitur','bantuan','kelas']){
    await p.evaluate(r=>location.hash='#/'+r,r);await p.waitForTimeout(160);
    assert.ok(!await btn.isVisible());
    if(['fitur','bantuan'].includes(r))assert.equal(await p.getAttribute('.apkBtn','href'),apk);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS web: 8 sizes, no overlaps, close, Escape, correct link in footer, dialog and guides');
  if(!process.argv[2])for(const os of ['android','ios']){
    const page=await browser.newPage({offline:true});
    await page.addInitScript(bridge,os);
    await page.goto(endpoint+'#/fitur');await page.waitForSelector('html.onPhone');
    await page.waitForSelector('.apkBtn',{state:'attached'});
    assert.equal(await page.locator('#getApk,#apkDownload,.apkFooterLink:visible,.apkBtn:visible').count(),0);
    console.log('PASS '+os+': no web download UI');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
