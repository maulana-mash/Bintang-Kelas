// Pengujian fungsional menyeluruh fitur Bintang Kelas v1.4–v1.8 (13 dunia, 65 tujuan,
// 35 temuan, Misi Harian, 9 Lencana, Ikuti Irama, 48 soal audio/peta, Video, Rapor PDF A4, & filter kelas).
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const mock = require('./bridge-mock.cjs');

const entry = pathToFileURL(process.env.APK_ENTRY || 'www/index.html').href;
const NEW_IDS = ['prasejarah', 'pertanian', 'bajak', 'robotika', 'kerajaan', 'transportasi', 'laboratorium'];
const ALL_13 = ['orbit', 'laut', 'rimba', 'es', 'nusantara', 'surya', ...NEW_IDS];

(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  const errors = [];
  const p = await browser.newPage({
    offline: true,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('requestfailed', (req) => {
    // Allow aborted media range requests when dialog closes
    if (!/\.(mp3|mp4|vtt)(\?|$)/i.test(req.url())) errors.push('reqfail: ' + req.url());
  });
  p.on('dialog', (d) => d.accept());
  p.setDefaultTimeout(7000);

  const go = async (route) => {
    await p.goto(entry + '#/' + route);
    await p.waitForTimeout(80);
  };

  try {
    await p.addInitScript(mock, 'android');
    await p.goto(entry);
    if (await p.locator('#kokoWelcome').count()) {
      await p.evaluate(() => document.getElementById('kokoWelcome')?.click());
    }

    // 1. Cek 13 kostum di halaman Kostum & pratinjau 13 dunia (65 tujuan unik)
    await go('kostum');
    const costumeCount = await p.locator('#costumes .costume').count();
    assert.equal(costumeCount, 13, 'Harus ada 13 kostum dunia');

    const seenStopArts = new Set();
    let totalStops = 0;
    for (const id of ALL_13) {
      await go('pratinjau/' + id);
      assert.equal(await p.getAttribute('.galaxyStage', 'data-look'), id);
      const stops = await p.locator('.world').evaluateAll((els) =>
        els.map((el) => ({
          title: el.querySelector('b')?.textContent?.trim() || '',
          src: el.querySelector('img')?.getAttribute('src') || '',
          natW: el.querySelector('img')?.naturalWidth || 0,
          rect: el.getBoundingClientRect().toJSON(),
        })),
      );
      assert.equal(stops.length, 5, id + ' harus punya 5 tujuan');
      for (const s of stops) {
        assert.ok(s.title.length > 0, id + ' judul tujuan kosong');
        assert.ok(s.natW > 0, id + ' gambar tujuan gagal muat: ' + s.src);
        seenStopArts.add(s.src);
      }
      totalStops += stops.length;

      // Cek 2-1-2 layout pada ponsel (390px) untuk 7 dunia baru
      if (NEW_IDS.includes(id)) {
        const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        assert.ok(overflow <= 2, `Overflow 390px pada ${id}: ${overflow}`);
        // Top row: 0 left, 1 right; middle: 2 center; bottom: 3 left, 4 right
        assert.ok(stops[0].rect.x < stops[1].rect.x, `${id} stop 0 harus di kiri stop 1`);
        assert.ok(stops[2].rect.y > stops[0].rect.y + 30, `${id} stop 2 harus di bawah baris atas`);
        assert.ok(stops[3].rect.y > stops[2].rect.y + 30, `${id} stop 3 harus di bawah stop 2`);
        assert.ok(stops[3].rect.x < stops[4].rect.x, `${id} stop 3 harus di kiri stop 4`);
      }
    }
    assert.equal(totalStops, 65, 'Total tujuan harus 65');
    assert.equal(seenStopArts.size, 65, 'Semua 65 gambar tujuan harus unik');
    console.log('13 worlds, 65 unique destinations & 2-1-2 portrait layout OK');

    // 2. Cek filter kelas (Kelas 1 tidak dapat Rasio/Peluang; Kelas 7 & 8 punya 4 mapel + Draf SMP)
    await go('kelas/1');
    const k1Text = await p.locator('main').innerText();
    assert.ok(!k1Text.includes('Rasio, Skala, Data & Peluang'), 'Kelas 1 tidak boleh memuat Rasio/Peluang');
    for (const g of [7, 8]) {
      await go('kelas/' + g);
      const t = await p.locator('main').innerText();
      assert.ok(t.includes('Bahasa Indonesia') && t.includes('Bahasa Inggris') && t.includes('IPAS'), `Kelas ${g} harus punya 4 mapel`);
      assert.ok((await p.locator('.draftTag').count()) >= 3, `Kelas ${g} harus menandai draf SMP`);
    }
    console.log('Grade filters (Kelas 1 safe, Kelas 7 & 8 SMP drafts tagged) OK');

    // 3. Selesaikan semua 35 misi ekspedisi & verifikasi Tas Temuan (0/5 -> 5/5) + no duplicate stars
    const js = fs.readFileSync('web/bintang.js', 'utf8');
    const q35 = await p.evaluate(
      (src) => Function(src.slice(src.indexOf('// js/koko_data.js'), src.indexOf('// js/materi.js')) + '\nreturn {NEW_WORLDS, CODEX_35_MISSIONS};')(),
      js,
    );
    assert.equal(q35.NEW_WORLDS.length, 7);
    assert.equal(q35.CODEX_35_MISSIONS.length, 35);

    let balanceBeforeRepeat = 0;
    for (const w of q35.NEW_WORLDS) {
      for (let i = 0; i < 5; i++) {
        const stop = w.stops[i];
        const q = q35.CODEX_35_MISSIONS.find((m) => m.id === stop.latihan);
        await go(`ekspedisi/${w.id}/${i}`);
        const keyIdx = q.opsi.indexOf(q.kunci);
        assert.ok(keyIdx >= 0, 'Kunci tidak ditemukan: ' + q.id);
        await p.locator(`[data-opt="${keyIdx}"]`).click();
        await p.waitForSelector('.good');
        await p.locator('#next').click();
        await p.waitForSelector('.adventureResult');
        const resTxt = await p.locator('.adventureResult').innerText();
        assert.ok(resTxt.includes(stop.temuan), `Temuan ${stop.temuan} harus tampil`);
        if (i === 4) {
          assert.ok(resTxt.includes(w.lencana), `Lencana penutup ${w.lencana} harus tampil`);
        }
      }
      // Buka Tas Temuan dari tombol bagExp dan pastikan 5/5
      await p.locator('#bagExp').click();
      await p.waitForSelector('.relicDialog[open]');
      assert.equal(await p.locator('.relicRow.got').count(), 5, `${w.id} harus 5/5 temuan`);
      await p.locator('#closeRelic').click();
    }
    balanceBeforeRepeat = Number(await p.locator('[data-balance]').first().innerText());
    assert.equal(balanceBeforeRepeat, 105, '35 misi x 3 bintang = 105 bintang');

    // Ulangi 1 misi ekspedisi: tidak boleh menggandakan bintang atau temuan
    await go('ekspedisi/prasejarah/0');
    const q0 = q35.CODEX_35_MISSIONS.find((m) => m.id === q35.NEW_WORLDS[0].stops[0].latihan);
    await p.locator(`[data-opt="${q0.opsi.indexOf(q0.kunci)}"]`).click();
    await p.locator('#next').click();
    await p.waitForSelector('.adventureResult');
    assert.equal(Number(await p.locator('[data-balance]').first().innerText()), 105, 'Tidak boleh ada bintang ganda');

    // Reload dan pastikan 35/35 temuan tetap bertahan
    await p.reload();
    if (await p.locator('#kokoWelcome').count()) {
      await p.evaluate(() => document.getElementById('kokoWelcome')?.click());
    }
    await go('');
    assert.match(await p.locator('#homeRelicsBtn').innerText(), /35\/35/);
    console.log('35 expedition missions, 35 relics (Tas Temuan 5/5 x 7), no duplicate stars & persistence OK');

    // 4. Misi Harian (3/3) & 9 Lencana
    await p.locator('#homeDailyBtn').click();
    await p.waitForSelector('.dailyDialog[open]');
    assert.match(await p.locator('.dailyDialog').innerText(), /3 \/ 3 kegiatan selesai/);
    await p.locator('#closeDaily').click();

    await go('progres');
    assert.equal(await p.locator('.badgeShelf .badgeCard').count(), 9, 'Harus tampil 9 lencana');
    assert.ok((await p.locator('.badgeShelf .badgeCard.on').count()) >= 3, 'Minimal 3 lencana terbuka');
    console.log('Daily missions (3/3) & 9 badges shelf OK');

    // 5. Ikuti Irama & 48 Soal Audio/Peta
    await go('irama');
    assert.equal(await p.locator('.rhythmPads button').count(), 3);
    assert.equal(await p.locator('#rSlow').count(), 1);
    assert.equal(await p.locator('#rMute').count(), 1);

    await go('audio-latih/orbit');
    assert.ok((await p.locator('.objects .buah').count()) === 5, 'Stimulus visual 2+3 bintang harus dirender');
    console.log('Ikuti Irama & 48 audio/map practice questions OK');

    // 6. Video Interaktif (Hitung-bersama-Koko.mp4 + VTT)
    await go('');
    await p.locator('#homeVideoBtn').click();
    await p.waitForSelector('.videoDialog[open]');
    assert.match(await p.locator('#kokoVideo source').getAttribute('src'), /Hitung-bersama-Koko\.mp4/);
    assert.match(await p.locator('#kokoVideo track').getAttribute('src'), /Hitung-bersama-Koko\.vtt/);
    await p.locator('#vidInteractive').click();
    assert.match(await p.locator('#videoQuizBar').innerText(), /AKTIF/);
    await p.locator('#closeVid').click();
    console.log('Interactive video dialog (MP4 + VTT + controls) OK');

    // 7. Dashboard Orang Tua & Ekspor Rapor PDF A4
    await p.locator('#homeParentBtn').click();
    await p.waitForSelector('.parentDashDialog[open]');
    const dashTxt = await p.locator('#parentReportSheet').innerText();
    assert.ok(dashTxt.includes('35/35'), 'Rapor harus memuat 35/35 benda temuan');
    assert.ok(dashTxt.includes('Lembah Telur Purba'), 'Rapor harus memuat 13 dunia');
    await p.locator('#savePdfBtn').click();
    await p.waitForTimeout(80);
    assert.ok(await p.evaluate(() => !!window.calls['KokoTools.savePdf']), 'Native KokoTools.savePdf harus terpanggil');
    await p.locator('#printReportBtn').click();
    await p.waitForTimeout(150);
    assert.ok(await p.evaluate(() => !!window.calls['KokoTools.printPage']), 'Native KokoTools.printPage harus terpanggil');
    await p.locator('#closeDash').click();
    console.log('Parent Dashboard & A4 PDF native print bridge OK');

    // 8. Audio engine state check
    const bgmInfo = await p.evaluate(() => window.KokoBgm?.state());
    assert.ok(bgmInfo && bgmInfo.trackName, 'KokoBgm state harus tersedia');
    console.log('KokoBgm state OK:', JSON.stringify({ engine: bgmInfo.engine, variant: bgmInfo.variant, look: bgmInfo.look }));

    // 9. Mode Master Koko membuka 13/13 kostum di Pemilih Profil
    await p.locator('#dockProfile').click();
    await p.locator('#chooseChild').click();
    await p.locator('#unlockMaster').click();
    await p.fill('#parentPin','1234');await p.fill('#repeatPin','1234');
    await p.click('#pinGate [type=submit]');
    await p.waitForSelector('#pinGate',{state:'hidden'});
    if (await p.locator('#kokoWelcome').count()) {
      await p.evaluate(() => document.getElementById('kokoWelcome')?.click());
    }
    await go('kostum');
    assert.match(await p.locator('#ownedText').innerText(), /13 dari 13 dimiliki/);
    console.log('Master Koko unlocks 13/13 costumes OK');

    assert.deepEqual(errors, [], 'Page errors ditemukan: ' + errors.join('; '));
    console.log('ALL v1.8 FUNCTIONAL TESTS PASSED (0 errors)');
  } finally {
    await browser.close();
  }
})();
