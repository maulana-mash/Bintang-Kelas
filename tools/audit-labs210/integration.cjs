// Isolated browser context, only reads the scratch portable file.
const { chromium } = require('playwright-core'),
  path = require('node:path'),
  fs = require('node:fs'),
  assert = require('node:assert/strict');
const url = require('node:url').pathToFileURL(process.argv[2]).href;
const out = process.argv[3];
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch({ channel: process.env.CHANNEL || 'msedge' });
  try {
    const p = await b.newPage({
      hasTouch: true,
      viewport: { width: 390, height: 844 },
      isMobile: true,
      offline: true,
      reducedMotion: 'reduce',
    });
    p.setDefaultTimeout(4200);
    const errors = [];
    p.on('pageerror', (e) => {
      errors.push(e.message);
      console.error(e.message.slice(0, 160));
    });
    const shot = (name) => p.screenshot({ path: path.join(out, 'app-' + name + '.png') });
    await p.goto(url + '#/lab/sd-surya');
    await p.waitForSelector('#launch19', { state: 'detached' });
    await p.waitForTimeout(350);
    await shot('surya');
    console.log((await p.locator('body').innerText()).slice(0, 420));
    await p.locator('[data-planet="Saturnus"]').tap();
    assert.equal(await p.locator('.kl-lesson strong').textContent(), 'Saturnus');
    await shot('saturnus');
    const ids = await p.evaluate(() => KokoLab210.labs.map((l) => l.id));
    for (const id of ids) {
      await p.evaluate((id) => {
        location.hash = '/lab/' + id;
      }, id);
      await p.waitForFunction(
        (id) =>
          document
            .querySelector('.kl-stage canvas')
            ?.getAttribute('aria-label')
            ?.startsWith(KokoLab210.labs.find((l) => l.id === id).title),
        id,
      );
      const result = await p.evaluate(() => [
        document.documentElement.scrollWidth,
        innerWidth,
        document.querySelector('.kl-stage').clientWidth,
        document.querySelector('.kl-lesson p')?.textContent,
      ]);
      if (result[0] > result[1] + 1 || result[2] < 180 || !result[3]) errors.push([id, result.slice(0, 3)]);
    }
    await p.evaluate(()=>location.hash='/lab/smp-ruang');
    await p.selectOption('[data-k=shape]','Prisma 3');
    await p.click('[data-exset="prismBaseMode:siku-siku"]');
    assert.equal(await p.locator('[data-k=prismBaseMode]').inputValue(),'siku-siku');
    assert.equal(await p.locator('.kl-lesson strong').textContent(),'Prisma segitiga siku-siku');
    await p.evaluate(()=>location.hash='/lab/smp-denah');
    await p.click('[data-denah-scale="1000"]');assert.equal(await p.locator('[data-k=scale]').inputValue(),'1000');
    await p.evaluate(()=>location.hash='/lab/sd-budaya');
    for(const [region,house] of [['Sulawesi Selatan','Tongkonan'],['Kalimantan Tengah','Rumah Betang']]){
      await p.selectOption('[data-k=region]',region);
      assert.ok((await p.locator('.lb210Metrics').innerText()).includes(house))
    }
    await p.evaluate(()=>location.hash='/lab/smp-forensik-detektif');
    const grams=Number((await p.locator('.lb210CaseHint').innerText()).match(/Massa (\d+) g/)[1]);
    await p.locator('[data-k=mass]').evaluate((el,n)=>{el.value=n;el.dispatchEvent(new Event('input',{bubbles:true}))},grams);
    await p.click('[data-exbtn="recordClue"]');assert.match(await p.locator('.kl-hint').innerText(),/tercatat/);
    console.log('PASS geometry, scale, culture, clue feedback');
    await p.evaluate(() => (location.hash = '/lab'));
    await p.waitForSelector('.kl-card');
    await p.waitForTimeout(200);
    assert.equal(await p.locator('.labPage > .lead,.lb210TopMeta').count(),0);
    assert.equal(await p.locator('.lb210Badges').count(),1);
    await shot('galeri');
    console.log('45 mounted app routes on 390px', errors.slice(0, 6));
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e.message.slice(0, 430));
  process.exitCode = 1;
});
