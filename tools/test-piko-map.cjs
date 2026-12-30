// Synthetic profiles only. No installs or network.
const {chromium} = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {companions17} = require('../materi-v117/naskah-suara-v117.json');
const looks = [...companions17.map(p=>p.id), 'batik'];
const url = pathToFileURL(path.resolve(__dirname,'../web/index.html')).href;
(async () => {
  const browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || 'msedge', ignoreDefaultArgs:['--hide-scrollbars']});
  const errors = [];
  try {
    const p = await browser.newPage({viewport:{width:390,height:844}, offline:true, reducedMotion:'reduce'});
    p.on('pageerror',e=>errors.push(e.message));
    p.setDefaultTimeout(4500);
    await p.addInitScript(ids=>{
      window.Capacitor={isNativePlatform:()=>true};
      localStorage.bk_galaksi_v1=JSON.stringify({active:'orbit',bought:Object.fromEntries(ids.map(id=>[id,id==='orbit'?0:16])),best:{}});
      localStorage.bk_options_v2=JSON.stringify({sound:false,music:false,voice:false});
    }, looks.slice(0,-1));
    await p.goto(url);
    await p.waitForSelector('#launch19',{state:'detached'});
    await p.evaluate(()=>document.fonts.ready);
    const pick = async skin=>{
      await p.evaluate(s=>{
        const id=s==='batik'?'nusantara':s;
        const state=JSON.parse(localStorage.bk_galaksi_v1);
        localStorage.bk_galaksi_v1=JSON.stringify({...state,active:id});
        const opts=JSON.parse(localStorage.bk_options_v2);
        localStorage.bk_options_v2=JSON.stringify({...opts,nusantaraSkin:s});
        window.dispatchEvent(new Event('bk-change'));
        window.dispatchEvent(new Event('hashchange'));
      },skin);
      await p.waitForSelector('html[data-skin="'+skin+'"] #hiKoko .rig200[data-skin="'+skin+'"]');
    };
    const glyphs=new Set();
    for(const [width,height] of [[320,640],[390,844],[844,390],[1051,738],[1440,766]]){
      await p.setViewportSize({width,height});
      for(const skin of looks){
        await pick(skin);
        const result = await p.evaluate(()=>{
          const one = s=>document.querySelector(s);
          const nav = ['#nav a[data-nav=""]','#mobileNav a[data-nav=""]','#dock a:first-child'].map(one);
          const icon = a=>a.querySelector('svg').innerHTML;
          const card=one('.koActor .rig200');
          const station=one('.station img');
          const fits = a=>!a.offsetWidth||a.scrollWidth<=a.clientWidth+1;
          const props = {
            label:nav[0].textContent, glyph:icon(nav[0]), dock:nav[2].textContent,
            match:nav.every(a=>a.getAttribute('aria-label')===nav[0].getAttribute('aria-label')&&icon(a)===icon(nav[0])),
            navFit:nav.every(fits)&&fits(one('#header')),
            visible:[card,card.parentNode,one('#hiKoko .rig200')].every(e=>getComputedStyle(e).overflow==='visible'),
            src:station.getAttribute('src'),card:one('.koPal img').getAttribute('src'),
          };
          one('#hiKoko').click();
          const talk=one('.speech').getBoundingClientRect();
          const cta=one('.launchBtn').getBoundingClientRect();
          const koko=one('#hiKoko .rig200').getBoundingClientRect();
          props.bubble=talk.width>0 && talk.right<=document.documentElement.clientWidth+1 &&
            (talk.right<=cta.left+1 || talk.bottom<=cta.top+1) && talk.left>=koko.right-2;
          props.fit=fits(document.documentElement);
          return props;
        });
        const {label,glyph,dock,src,card,...checks}=result;
        glyphs.add(glyph);
        if(!label || label==='Peta' || !dock || !glyph || card!==src || !src.endsWith('/teman-'+(skin==='batik'?'nusantara':skin)+'.webp') || !Object.values(checks).every(Boolean))
          errors.push({width,skin,label,dock,src,...checks});
      }
      console.log(width,'checked',looks.length,'skins');
    }
    assert.equal(glyphs.size,looks.length);
    await pick('orbit');
    await p.evaluate(()=>document.querySelector('#hiKoko').click());
    await p.waitForSelector('.launch .speech:empty',{state:'attached',timeout:11500});
    assert.match(await p.getAttribute('.station img','src'),/teman-orbit\.webp$/);
    assert.equal(await p.locator('.station img').evaluate(e=>e.getAnimations().length),0);
    await p.emulateMedia({reducedMotion:'no-preference'});
    await p.setViewportSize({width:390,height:844});
    await p.click('.koActor');
    await p.waitForFunction(()=>document.querySelector('.koActor .rig200').dataset.mood==='happy');
    await p.waitForTimeout(380);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth));
    for(const [route,selector] of [['cerita/orbit','.tKo114'],['rumah','.roomK114'],['tujuan/orbit/0/3','.taskHead'],['kostum/orbit','.lookDisplay']]){
      await p.evaluate(r=>location.hash='#/'+r,route);
      await p.waitForSelector(selector);
      if(route.startsWith('kostum')) assert.match(await p.getAttribute('.familiar','src'), /teman-orbit\.webp$/);
      else assert.equal(await p.locator(selector+' .rig200').first().evaluate(e=>getComputedStyle(e).overflow),'visible');
    }
    assert.deepEqual(errors,[]);
    console.log('PASS Piko, greetings, nav, rig overflow and narrow screens');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
