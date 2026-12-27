// Cadangkan rapor dari sesi uji, lalu pulihkan di sesi kosong.
const assert = require('node:assert/strict');
const fs = require('node:fs');
module.exports=async function roundTrip(page) {
  if(await page.isVisible('#profile'))await page.click('#profile');else {await page.click('#hamburger');await page.click('#mobileProfile')}
  if (!await page.locator('#copyPanel[open]').count()) await page.click('#copyPanel summary');
  const download=page.waitForEvent('download');
  await page.click('#saveBackup');
  const buffer=fs.readFileSync(await (await download).path());
  const data=JSON.parse(buffer);
  const copy=await page.context().browser().newPage({offline:true});
  copy.setDefaultTimeout(6500);
  copy.on('dialog', d=>d.accept());
  try {
    await copy.goto(page.url().split('#')[0]+'#/');
    await copy.click('#profile');
    await copy.click('#copyPanel summary');
    await copy.setInputFiles('#loadBackup',{name:'belajar.json',mimeType:'application/json',buffer});
    await copy.waitForFunction(()=>!document.querySelector('#profil').open || document.querySelector('#backupResult').textContent);
    assert.equal(await copy.textContent('#backupResult'),'');
    const saved=await copy.evaluate(()=>{
      const f=JSON.parse(localStorage.getItem('bk_family_v2')||'null');
      const slot=f?.children?.find(c=>c.id===f.active)?.data;
      if (slot) return [slot.bk_progres_v1,slot.bk_galaksi_v1,slot.bk_last??null];
      return [JSON.parse(localStorage.bk_progres_v1),JSON.parse(localStorage.bk_galaksi_v1),JSON.parse(localStorage.getItem('bk_last'))];
    });
    assert.deepEqual(saved,[data.scores,data.bag,data.last]);
    console.log('Transfer lengkap OK',Object.keys(data.scores).length,'nilai',Object.keys(data.bag.bought).length,'kostum');
  } finally { await copy.close(); await page.keyboard.press('Escape'); }
};
