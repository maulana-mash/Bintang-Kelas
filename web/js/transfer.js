import { $, read, write, toast, profile, prog, settings } from './ui.js';
import { wallet, looks } from './wallet.js';

// Data ekspor hanya memuat kemajuan belajar, bukan isi aplikasi atau data lain di perangkat.
function collectLearning() {
  const state = wallet();
  return {
    format: 'bintang-kelas',
    version: 2,
    history: read(historyKey, []),
    profile: profile(),
    options: settings(),
    scores: prog(),
    bag: { active: state.active.id, best: state.best, bought: state.bought },
    last: read('bk_last', null),
  };
}
function mergeLearning(raw) {
  const assert = (ok) => {
    if (!ok) throw Error('Cadangan tidak cocok. Gunakan berkas JSON dari Bintang Kelas.');
  };
  const obj = (o) => o && typeof o === 'object' && !Array.isArray(o);
  const whole = (n, limit) => Number.isSafeInteger(n) && n >= 0 && n <= limit;
  const keyOk = (k) =>
    /^(?:K[0-9]-[a-z-]+-[0-9]+|(?:N|G|A)-[A-Za-z0-9-]{1,64}|PAUD-[a-z0-9-]+|kuis-[0-9]|ujian-[A-Za-z0-9-]+)$/.test(
      k,
    );
  assert(obj(raw) && raw.format === 'bintang-kelas' && [1, 2].includes(raw.version));
  const { profile: who, options, scores, bag, last } = raw;
  assert(obj(who) && typeof who.nama === 'string' && who.nama.length <= 50 && whole(who.kelas, 9));
  assert(obj(options) && obj(scores) && obj(bag) && obj(bag.best) && obj(bag.bought));
  const own = collectLearning(),
    merged = { ...own.scores },
    best = { ...own.bag.best },
    bought = { ...own.bag.bought };
  for (const [key, r] of Object.entries(scores)) {
    assert(
      keyOk(key) &&
        obj(r) &&
        whole(r.total, 1000) &&
        r.total > 0 &&
        whole(r.benar, r.total) &&
        whole(r.stars, 3),
    );
    const rec = {
      total: r.total,
      benar: r.benar,
      stars: r.stars,
      ts: whole(r.ts, 8640000000000000) ? r.ts : 0,
    };
    if (r.title !== undefined) {
      assert(typeof r.title === 'string' && r.title.length <= 300);
      rec.title = r.title;
    }
    if (r.href !== undefined) {
      assert(
        typeof r.href === 'string' &&
          /^(?:urutan|(?:bab|main|kuis|ujian|misi|jelajah|latih)\/[a-zA-Z0-9/-]{1,120})$/.test(r.href),
      );
      rec.href = r.href;
    }
    if (!merged[key] || rec.benar / rec.total > merged[key].benar / merged[key].total) merged[key] = rec;
    best[key] = Math.max(best[key] || 0, r.stars);
  }
  for (const [key, n] of Object.entries(bag.best)) {
    assert(keyOk(key) && whole(n, 3));
    best[key] = Math.max(best[key] || 0, n);
  }
  for (const [id, n] of Object.entries(bag.bought)) {
    assert(looks.some((l) => l.id === id && l.cost === n));
    bought[id] = n;
  }
  assert(Object.hasOwn(bought, bag.active) && typeof bag.active === 'string');
  const sum = (d) => Object.values(d).reduce((a, b) => a + b, 0);
  if (sum(bought) > sum(best))
    throw Error(
      'Dua koleksi memakai bintang yang sama. Pulihkan pada profil kosong agar saldo tetap benar.',
    );
  const history = own.history.slice();
  if (raw.version === 2) {
    assert(validCoach(raw.history));
    for (const entry of raw.history) {
      const i = history.findIndex((r) => r.id === entry.id && r.grade === entry.grade);
      const { id, grade, title, tries, correct, mistakes, recent, index } = entry;
      const row = { id, grade, title, tries, correct, mistakes, recent, index };
      if (i < 0) history.push(row);
      else if (tries > history[i].tries) history[i] = row;
    }
  }
  const data = {
    bk_coach_v1: history.slice(0, 240),
    bk_progres_v1: merged,
    bk_galaksi_v1: { best, bought, active: bag.active },
    bk_profil_v1: { nama: who.nama, kelas: who.kelas },
    bk_options_v2: {
      sound: options.sound === true,
      music: options.music !== false,
      vibrate: options.vibrate !== false,
      lite: !!options.lite,
      level: ['auto', 'easy', 'hard'].includes(options.level) ? options.level : 'auto',
      still: options.still === true,
      focus: options.focus === true,
    },
  };
  if (last != null) {
    assert(
      obj(last) &&
        typeof last.href === 'string' &&
        /^#\/(bab|main)\/[a-z0-9/-]+$/.test(last.href) &&
        typeof last.title === 'string' &&
        last.title.length <= 300,
    );
    data.bk_last = { href: last.href, title: last.title };
  }
  return data;
}
function authorizeRestore() {
  return new Promise((resolve) => {
    parentGate(() => {
      resolve(true);
      closeFamily();
    });
    familyDialog().addEventListener('close', () => resolve(false), { once: true });
  });
}
export function bindTransfer() {
  const field = $('#loadBackup'),
    status = $('#backupResult');
  $('#saveBackup').onclick = () =>
    guardAction(async () => {
      status.textContent = '';
      try {
        const data = JSON.stringify(collectLearning());
        if (window.KokoDevice) {
          await window.KokoDevice.save(data);
        } else {
          const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
          const a = document.createElement('a');
          a.href = url;
          a.download = 'Bintang-Kelas-' + new Date().toISOString().slice(0, 10) + '.json';
          document.body.append(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 30000);
        }
        status.textContent = 'Cadangan dibuat. Simpan di tempat pribadi.';
      } catch (e) {
        status.textContent =
          e.code === 'CANCEL' ? 'Penyimpanan dibatalkan.' : 'Cadangan belum tersimpan. Coba lagi.';
      }
    });
  $('#chooseBackup').onclick = () => field.click();
  field.onchange = async () => {
    const file = field.files?.[0];
    field.value = '';
    if (!file) return;
    status.textContent = '';
    try {
      if (file.size > 1048576) throw Error('Ukuran cadangan terlalu besar.');
      let raw;
      try {
        raw = JSON.parse(await file.text());
      } catch {
        throw Error('Berkas tidak dapat dibaca. Gunakan cadangan JSON.');
      }
      const who = getFamily()?.active;
      if (protectedFamily() && !(await authorizeRestore())) return;
      if (getFamily()?.active !== who || !$('#profil').open) return;
      const data = mergeLearning(raw);
      if (
        data.bk_profil_v1.nama &&
        getFamily()?.children.some(
          (c) =>
            c.id !== who &&
            c.data.bk_profil_v1?.nama?.toLowerCase() === data.bk_profil_v1.nama.toLowerCase(),
        )
      )
        throw Error(
          'Cadangan ini memakai nama profil lain. Pilih profil anak yang sesuai sebelum memulihkan.',
        );
      if (
        !confirm(
          'Profil saat ini adalah ' +
            (profile().nama || 'Penjelajah') +
            '. Pulihkan cadangan ' +
            (data.bk_profil_v1.nama || 'Bintang Kelas') +
            ' dengan ' +
            Object.keys(raw.scores).length +
            ' hasil? Nilai terbaik dan kostum digabung. Nama, kelas, kostum aktif, dan pengaturan akan mengikuti cadangan.',
        )
      )
        return;
      let saved = true;
      const f = getFamily();
      if (f)
        saved = saveFamily({
          ...f,
          children: f.children.map((c) => (c.id === who ? { ...c, data: { ...c.data, ...data } } : c)),
        });
      else for (const [key, value] of Object.entries(data)) saved = write(key, value) && saved;
      await window.KokoDevice?.flush();
      $('#profil').close();
      window.dispatchEvent(new Event('bk-change'));
      if (location.hash === '#/') window.dispatchEvent(new Event('hashchange'));
      else location.hash = '#/';
      toast(
        saved
          ? 'Cadangan dipulihkan. Lihat hasil di Progres.'
          : 'Data sementara. Penyimpanan perangkat dibatasi.',
      );
    } catch (error) {
      status.textContent = error.message || 'Cadangan gagal dibaca.';
    }
  };
}
