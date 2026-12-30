const assert = require('node:assert/strict');
const {chromium} = require('playwright-core');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const fs = require('node:fs');
const bridge = require('./bridge-mock.cjs');
const out = path.resolve('artifacts/qa-116');
fs.mkdirSync(out, {recursive:true});
const ids = 'orbit laut rimba es nusantara surya prasejarah pertanian bajak robotika kerajaan transportasi laboratorium'.split(' ');
const faces = [...ids,'batik'];
const manifest = fs.readFileSync('android/app/src/main/AndroidManifest.xml','utf8');
for (const id of faces) {
  assert.ok(manifest.includes('android:name=".Koko_'+id+'"'));
  assert.ok(fs.readFileSync('web/assets/face-'+id+'.png').equals(fs.readFileSync('android/app/src/main/res/drawable-nodpi/koko_'+id+'.png')));
}
assert.equal((manifest.match(/android:enabled="true"/g)||[]).length,1);
const browserErrors = [];
(async () => {
  const browser = await chromium.launch({channel:'msedge'});
  try {
    const entry = pathToFileURL(path.resolve('web/index.html')).href;
    const app = pathToFileURL(path.resolve('www/index.html')).href;
    const page = await browser.newPage({offline:true, viewport:{width:390,height:844}});
    page.setDefaultTimeout(5000);
    page.on('pageerror',e=>browserErrors.push(e.message));
    const shot = async name => page.screenshot({path:path.join(out,name+'.png')});
    await page.addInitScript(() => {
      if (localStorage.getItem('bk_profil_v1')) return;
      localStorage.setItem('bk_profil_v1',JSON.stringify({nama:'Nara',kelas:3}));
      localStorage.setItem('bk_options_v2',JSON.stringify({music:false,voice:true,sound:false}));
      localStorage.setItem('bk_galaksi_v1',JSON.stringify({best:{a:3,b:3,c:3,d:3,e:3,f:3}, bought:{orbit:0,nusantara:14},active:'nusantara'}));
    });
    await page.goto(entry);
    await page.waitForTimeout(310);
    await shot('pembuka');
    await page.waitForSelector('#launch19',{state:'detached'});
    for (const [w,h] of [[390,844],[879,395],[1280,800]]) {
      await page.setViewportSize({width:w,height:h});
      await page.evaluate(()=>window.scrollTo(0,520));
      await page.waitForTimeout(100);
      const top=await page.evaluate(()=>[scrollY,document.querySelector('#header').getBoundingClientRect().top,document.elementFromPoint(30,20).closest('#header')?.id]);
      assert.ok(top[0]>100 && top[1]===0 && top[2]==='header', 'Header '+w+' '+top);
      await shot('header-'+w);
      await page.evaluate(()=>window.scrollTo(0,0));
    }
    console.log('PASS sticky header web 390, 879, 1280');
    await page.setViewportSize({width:390,height:844});
    await page.goto(entry+'#/kostum/nusantara');
    await page.locator('[data-variant=batik]').click();
    await page.waitForTimeout(450);
    assert.equal(await page.locator('html').getAttribute('data-skin'),'batik');
    assert.match(await page.locator('#profile img').getAttribute('src'), /face-batik.png/);
    assert.match(await page.locator('link[rel=icon]').getAttribute('href'), /face-batik.png/);
    assert.equal(await page.locator('[data-balance]').first().textContent(),'4');
    await shot('batik');
    await page.setViewportSize({width:879,height:395});
    await page.waitForTimeout(180);
    await shot('batik-lanskap');
    const cta = await page.locator('.buying .btn').boundingBox();
    const dock = await page.locator('#dock').boundingBox();
    assert.ok(cta && cta.y >= 0 && cta.y + cta.height <= (dock?.y || 395), JSON.stringify({cta,dock}));
    await page.setViewportSize({width:390,height:844});
    await page.reload();
    await page.waitForSelector('#launch19',{state:'detached'});
    assert.equal(await page.locator('[data-variant=batik]').getAttribute('aria-pressed'),'true');
    await page.goto(entry+'#/profil');
    await page.waitForSelector('#profil:not([hidden])');
    await shot('profil');
    await page.evaluate(()=>scrollTo(0,440));
    await page.waitForTimeout(200);
    await shot('profil-gulir');
    await page.goto(entry+'#/');
    await page.waitForSelector('#hiKoko');
    assert.match(await page.locator('#hiKoko img').getAttribute('src'),/koko-batik/);
    await page.evaluate(()=>scrollTo(0,0));
    await shot('peta-batik');
    for (const [w,h] of [[390,844],[879,395]]) {
      await page.setViewportSize({width:w,height:h});
      for (const id of ids) {
        await page.goto(entry+'#/pratinjau/'+id);
        await page.waitForSelector('.galaxyStage.trial[data-look="'+id+'"]');
        const check = await page.evaluate(()=>{
          const s=getComputedStyle(document.querySelector('.galaxyStage.trial'));
          return [s.backgroundSize,s.backgroundImage.includes('langit-'),document.documentElement.scrollWidth - innerWidth];
        });
        assert.ok(check[0].includes('cover') && !check[0].includes('100% 100%') && check[1] && check[2]<=1,id+' '+w+' '+check);
        if (id==='nusantara') await shot('latar-'+w);
      }
    }
    console.log('PASS 13 maps x 2 orientations, Batik persisted, no extra stars');
    await page.goto(entry+'#/');
    await page.setViewportSize({width:390,height:844});
    await page.locator('#homeVideoBtn').click();
    const video = page.locator('#kokoVideo');
    await page.waitForFunction(()=>document.getElementById('kokoVideo')?.readyState>=1);
    const m=await video.evaluate(v=>[v.duration,v.muted,v.volume,v.textTracks[0].mode]);
    assert.equal(m[0],48);
    assert.ok(!m[1] && m[2]>0 && m[3]!=='showing',m.join(','));
    await page.locator('#vidText').click();
    assert.equal(await page.locator('#lessonCaption').isVisible(),false);
    await page.locator('#vidText').click();
    await page.locator('#vidInteractive').click();
    await page.waitForFunction(()=>document.querySelector('#kokoVideo').currentTime>0.25);
    await shot('video');
    for(const [i,n] of [5,4,3,6,4,3].entries()) {
      if(i===3) await page.setViewportSize({width:879,height:395});
      await video.evaluate((v,i)=>{v.currentTime=i*8+4.05},i);
      await page.waitForSelector('#videoQuiz [data-ans]');
      const pos=await video.evaluate(v=>[v.paused,v.currentTime]);
      assert.ok(pos[0] && pos[1]<i*8+5.12, 'jeda '+i+' '+pos);
      if(i===0||i===5)await shot('kuis-'+(i+1));
      await page.locator('[data-ans="'+n+'"]').click();
      await page.waitForFunction(i=>document.querySelector('#kokoVideo').currentTime>=i*8+5.15,i);
      assert.match(await page.locator('#lessonCaption').innerText(), new RegExp('= '+n+' '));
    }
    await page.locator('#vidRestart').click();
    await page.locator('#vidSkip').click();
    assert.equal(await page.locator('#vidChapter').innerText(),'2 / 6 · Laut');
    await page.locator('#closeVid').click();
    await page.waitForSelector('#videoDialog',{state:'detached'});
    console.log('PASS six video pauses and answers, subtitles off/on, replay, skip, close');
    await page.close();
    const device=await browser.newPage({viewport:{width:360,height:800}, isMobile:true, hasTouch:true, offline:true});
    device.setDefaultTimeout(6000);
    device.on('pageerror',e=>browserErrors.push(e.message));
    await device.addInitScript(bridge,'android');
    await device.addInitScript(() => {
      localStorage.setItem('bk_options_v2',JSON.stringify({music:false,still:true}));
      localStorage.setItem('bk_galaksi_v1',JSON.stringify({bought:{orbit:0,nusantara:14},active:'orbit'}));
    });
    await device.goto(app+'#/kostum/nusantara');
    await device.waitForSelector('#wear');
    await device.locator('[data-variant=batik]').click();
    assert.equal(await device.evaluate(()=>window.calls['KokoTools.setIcon']?.skin),'orbit');
    await device.locator('#wear').click();
    await device.waitForFunction(()=>window.calls['KokoTools.setIcon']?.skin==='batik');
    await device.locator('[data-variant=nusantara]').click();
    await device.waitForFunction(()=>window.calls['KokoTools.setIcon']?.skin==='nusantara');
    assert.deepEqual(browserErrors,[]);
    console.log('PASS Android bridge mock (preview, equip, switch), 14 icon files. No page errors.');
  } finally { await browser.close(); }
})().catch(e=>{ console.error(e);process.exitCode=1; });
