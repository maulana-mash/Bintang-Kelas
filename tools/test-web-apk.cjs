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
  await p.waitForSelector('#apkDownload',{state:'attached',timeout:25000});
  await p.evaluate(()=>document.fonts.ready);
  assert.equal(await p.locator('#getApk').count(),0,'#getApk mengambang harus dihapus');
  const dialog=p.locator('#apkDownload');
  // Pastikan #mobileApk adalah item pertama #mobileNav diikuti #mobileSaveProfile
  const firstTwo=await p.evaluate(()=>[...document.querySelectorAll('#mobileNav > *')].slice(0,2).map(el=>el.id));
  assert.deepEqual(firstTwo,['mobileApk','mobileSaveProfile']);

  for(const [width,height] of [[1366,768],[1121,740],[1050,820],[768,1024],[844,390],[390,844],[360,740],[320,640]]){
    await p.setViewportSize({width,height});
    await p.waitForTimeout(160);
    const hamVisible=await p.locator('#hamburger').isVisible();
    if(hamVisible){
      await p.click('#hamburger');
      await p.waitForSelector('#mobileApk');
      assert.ok(await p.locator('#mobileApk').isVisible(),width+'px mobileApk');
      await p.click('#mobileApk');
    }else{
      await p.click('.apkFooterLink');
    }
    assert.ok(await dialog.isVisible(),width+'px dialog');
    assert.ok(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1),width+'px dialog overflow');
    assert.equal(await p.getAttribute('.apkLink','href'),apk);
    assert.equal(await p.getAttribute('.apkFooterLink','href'),apk);
    const dlgText=await dialog.innerText();
    assert.ok(!/\buji\b/i.test(dlgText),'Tidak boleh ada kata uji di dialog unduh');
    assert.ok(await p.locator('#apkSaveProfile').isVisible(),'Harus ada tombol Simpan File Profil');
    if(width===390)await p.keyboard.press('Escape');else await p.click('#closeApkDialog');
    assert.ok(!await dialog.isVisible());
  }
  for(const r of ['fitur','bantuan']){
    await p.evaluate(r=>location.hash='#/'+r,r);await p.waitForTimeout(160);
    assert.equal(await p.getAttribute('.apkBtn','href'),apk);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS web: 8 sizes, #mobileApk top of menu, no #getApk, no "uji", Save Profile + APK link OK');
  if(!process.argv[2])for(const os of ['android','ios']){
    const page=await browser.newPage({offline:true});
    await page.addInitScript(bridge,os);
    await page.goto(endpoint+'#/fitur');await page.waitForSelector('html.onPhone');
    await page.waitForSelector('.apkBtn',{state:'attached'});
    assert.equal(await page.locator('#getApk,#mobileApk,#mobileSaveProfile,#apkDownload,.apkFooterLink:visible,.apkBtn:visible,#apkNudge201').count(),0);
    console.log('PASS '+os+': no web download UI');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
