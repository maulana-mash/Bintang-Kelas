import { $, read, write, toast, profile, prog, settings } from './ui.js';
import { wallet, looks } from './wallet.js';

// Data ekspor hanya memuat kemajuan belajar, bukan isi aplikasi atau data lain di perangkat.
function collectSlotLearning201(slotData) {
  const bestRaw = slotData?.bk_galaksi_v1?.best || {};
  const boughtRaw = slotData?.bk_galaksi_v1?.bought || { orbit: 0 };
  const rawActive = slotData?.bk_galaksi_v1?.active === 'batik' ? 'nusantara' : slotData?.bk_galaksi_v1?.active;
  const activeId = looks.some((l) => l.id === rawActive && Object.hasOwn(boughtRaw, l.id)) ? rawActive : 'orbit';
  return {
    format: 'bintang-kelas',
    version: 2,
    history: Array.isArray(slotData?.bk_coach_v1) ? slotData.bk_coach_v1 : [],
    profile: slotData?.bk_profil_v1 || { nama: '', kelas: 3 },
    options: slotData?.bk_options_v2 || { sound: false },
    scores: slotData?.bk_progres_v1 || {},
    bag: { active: activeId, best: bestRaw, bought: { orbit: 0, ...boughtRaw } },
    daily: slotData?.bk_daily_v1 || null,
    medals: slotData?.bk_finals_v1 || {},
    house: rooms114(slotData?.bk_house_v1 || {}),
    relics: slotData?.bk_relics_v1 || {},
    labs210: slotData?.bk_labs210_v1 || null,
    last: slotData?.bk_last || null,
  };
}
function collectLearning(includeFamily = false) {
  const state = wallet();
  const payload = {
    format: 'bintang-kelas',
    version: 2,
    history: read(historyKey, []),
    profile: profile(),
    options: settings(),
    scores: prog(),
    bag: { active: state.savedActiveId || state.active.id, best: state.best, bought: state.bought },
    daily: read('bk_daily_v1', null),
    medals: read(finalKey, {}),
    house: rooms114(read(houseKey114, {})),
    relics: read('bk_relics_v1', {}),
    labs210: read('bk_labs210_v1', null),
    last: read('bk_last', null),
  };
  const f = includeFamily ? getFamily() : null;
  if (f && Array.isArray(f.children) && f.children.length > 1) {
    payload.family = {
      activeId: f.active,
      children: f.children
        .filter((c) => c && c.id !== 'master-koko')
        .map((c) => ({
          id: c.id,
          ...collectSlotLearning201(c.id === f.active ? {
            bk_coach_v1: payload.history,
            bk_profil_v1: payload.profile,
            bk_options_v2: payload.options,
            bk_progres_v1: payload.scores,
            bk_galaksi_v1: payload.bag,
            bk_daily_v1: payload.daily,
            bk_finals_v1: payload.medals,
            bk_house_v1: payload.house,
            bk_relics_v1: payload.relics,
            bk_labs210_v1: payload.labs210,
            bk_last: payload.last,
          } : c.data),
        })),
    };
  }
  return payload;
}
function mergeLearning(raw, baseOwn = null, targetProfileId = null) {
  const assert = (ok) => {
    if (!ok) throw Error('Cadangan tidak cocok. Gunakan berkas JSON dari Bintang Kelas.');
  };
  const obj = (o) => o && typeof o === 'object' && !Array.isArray(o);
  const whole = (n, limit) => Number.isSafeInteger(n) && n >= 0 && n <= limit;
  const keyOk = (k) =>
    /^(?:K[0-9]-[a-z-]+-[0-9]+|latihan-[0-9]-[a-z-]+|(?:N|G|A)-[A-Za-z0-9-]{1,64}|PAUD-[a-z0-9-]+|kuis-[0-9]|ujian-[A-Za-z0-9-]+|irama|audio-[a-z0-9-]+)$/.test(
      k,
    );
  const labLogic = typeof KokoLabLogic210 !== 'undefined' ? KokoLabLogic210 : globalThis.KokoLabLogic210;
  const labKeyOk = (k) => {
    if (!k.startsWith('G-lab210-')) return true;
    const lid = k.slice('G-lab210-'.length);
    return typeof labLogic?.isValidLabId210 === 'function'
      ? labLogic.isValidLabId210(lid)
      : /^(paud|sd|smp)-[a-z0-9-]+$/.test(lid);
  };
  assert(obj(raw) && raw.format === 'bintang-kelas' && [1, 2].includes(raw.version));
  const { profile: who, options, scores, bag, last } = raw;
  assert(obj(who) && typeof who.nama === 'string' && who.nama.length <= 50 && whole(who.kelas, 9));
  assert(obj(options) && obj(scores) && obj(bag) && obj(bag.best) && obj(bag.bought));
  const own = baseOwn || collectLearning(),
    merged = { ...own.scores },
    best = { ...own.bag.best },
    bought = { ...own.bag.bought };
  for (const [key, r] of Object.entries(scores)) {
    const isLabKey = key.startsWith('G-lab210-');
    assert(
      keyOk(key) &&
        labKeyOk(key) &&
        obj(r) &&
        whole(r.total, 1000) &&
        r.total > 0 &&
        whole(r.benar, r.total) &&
        whole(r.stars, isLabKey ? 1 : 3),
    );
    if (isLabKey) {
      assert(r.benar === 0 || Math.max(1, Math.round((r.benar * 3) / r.total)) <= 1);
    }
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
          /^(?:urutan|irama|audio-latih|(?:bab|main|kuis|ujian|misi|jelajah|tujuan|ekspedisi|latih|latihan|lab)\/[a-zA-Z0-9/-]{1,120})$/.test(
            r.href,
          ),
      );
      rec.href = r.href;
    }
    if (!merged[key] || rec.benar / rec.total > merged[key].benar / merged[key].total) merged[key] = rec;
    best[key] = Math.max(best[key] || 0, r.stars);
  }
  for (const [key, n] of Object.entries(bag.best)) {
    const isLabKey = key.startsWith('G-lab210-');
    assert(keyOk(key) && labKeyOk(key) && whole(n, isLabKey ? 1 : 3));
    best[key] = Math.max(best[key] || 0, n);
  }
  // Jaga ketat batas bonus Laboratorium Koko: maks 1 bintang per lab kanonikal dan maks 45 total
  let labBestSum = 0;
  for (const [key, n] of Object.entries(best)) {
    if (!key.startsWith('G-lab210-')) continue;
    assert(labKeyOk(key) && whole(n, 1));
    labBestSum += n;
  }
  assert(labBestSum <= 45);
  for (const [id, n] of Object.entries(bag.bought)) {
    assert(looks.some((l) => l.id === id && (l.cost === n || l.oldCost === n)));
    bought[id] ??= n;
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
  const mergedRelics = { ...(own.relics || {}) };
  if (raw.relics != null) {
    assert(obj(raw.relics));
    for (const [rk, rv] of Object.entries(raw.relics)) {
      assert(
        /^BK-JELAJAH-[A-Z]+-[A-Z]+$/.test(rk) &&
          obj(rv) &&
          typeof rv.world === 'string' &&
          rv.world.length <= 32 &&
          typeof rv.temuan === 'string' &&
          rv.temuan.length <= 80,
      );
      if (!mergedRelics[rk]) mergedRelics[rk] = { world: rv.world, temuan: rv.temuan, ts: whole(rv.ts, 8640000000000000) ? rv.ts : 0 };
    }
  }
  let mergedDaily = own.daily || null;
  if (raw.daily != null) {
    assert(
      obj(raw.daily) &&
        typeof raw.daily.date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(raw.daily.date) &&
        Array.isArray(raw.daily.done) &&
        raw.daily.done.length <= 200 &&
        raw.daily.done.every((x) => typeof x === 'string' && x.length <= 80),
    );
    if (!mergedDaily || raw.daily.date > mergedDaily.date) {
      mergedDaily = {
        date: raw.daily.date,
        done: [...new Set(raw.daily.done)],
        streak: whole(raw.daily.streak, 10000) ? raw.daily.streak : 0,
        lastCompleted: typeof raw.daily.lastCompleted === 'string' ? raw.daily.lastCompleted.slice(0, 10) : '',
      };
    } else if (raw.daily.date === mergedDaily.date) {
      mergedDaily = {
        ...mergedDaily,
        done: [...new Set([...(mergedDaily.done || []), ...raw.daily.done])],
        streak: Math.max(mergedDaily.streak || 0, whole(raw.daily.streak, 10000) ? raw.daily.streak : 0),
      };
    }
  }
  const stamps={...own.medals};
  if(raw.medals!=null){
    assert(obj(raw.medals));
    for(const [key,ts] of Object.entries(raw.medals)){
      const [world,grade]=key.split('-');
      assert(looks.some(t=>t.id===world)&&Object.hasOwn(bought,world)&&/^[0-9]$/.test(grade)&&key===medalKey(world,grade)&&whole(ts,8640000000000000)&&ts>0);
      assert(journey(world).stops.every((p,i)=>best[trail19(journey(world),i,+grade).key]>0));
      stamps[key]=Math.min(stamps[key]||ts,ts);
    }
  }
  const targetPid =
    targetProfileId || (typeof getFamily === 'function' ? getFamily()?.active : null) || 'awal';
  const mergedLabs210 =
    typeof labLogic?.mergeLabStore210 === 'function'
      ? labLogic.mergeLabStore210(own.labs210, raw.labs210, targetPid, best)
      : own.labs210 || null;
  const data = {
    bk_finals_v1: stamps,
    bk_house_v1: houseMerge114(own.house,raw.house),
    bk_coach_v1: history.slice(0, 240),
    bk_progres_v1: merged,
    bk_galaksi_v1: { best, bought, active: bag.active },
    bk_profil_v1: { nama: who.nama, kelas: who.kelas },
    bk_relics_v1: mergedRelics,
    bk_daily_v1: mergedDaily,
    bk_labs210_v1: mergedLabs210,
    bk_options_v2: {
      sound: options.sound === true,
      nusantaraSkin: options.nusantaraSkin === 'batik' ? 'batik' : 'nusantara',
      musicVolume: level19('music',options),
      voiceVolume: level19('voice',options),
      effectVolume: level19('effect',options),
      music: options.music !== false,
      voice: options.voice !== false,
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
export function exportProfileBackup201(statusEl = null, { includeFamily = false } = {}) {
  return guardAction(async () => {
    if (statusEl) statusEl.textContent = '';
    try {
      const data = JSON.stringify(collectLearning(includeFamily));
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
      if (statusEl) statusEl.textContent = 'Cadangan dibuat. Simpan di tempat pribadi.';
      else toast('File Profil tersimpan! Simpan berkas JSON ini untuk dimuat di APK.');
    } catch (e) {
      const msg =
        e.code === 'CANCEL' ? 'Penyimpanan dibatalkan.' : 'Cadangan belum tersimpan. Coba lagi.';
      if (statusEl) statusEl.textContent = msg;
      else toast(msg);
    }
  });
}
export async function importWebProfileFile201(file, { direct = false, statusEl = null, requireProfileOpen = false } = {}) {
  if (!file) return false;
  if (statusEl) statusEl.textContent = '';
  try {
    if (file.size > 1048576) throw Error('Ukuran cadangan terlalu besar.');
    let raw;
    try {
      raw = JSON.parse(await file.text());
    } catch {
      throw Error('Berkas tidak dapat dibaca. Gunakan cadangan JSON.');
    }
    const who = getFamily()?.active;
    if (protectedFamily() && !(await authorizeRestore())) return false;
    if (requireProfileOpen && (getFamily()?.active !== who || $('#profil').hidden)) return false;

    const emptyBase = () => ({
      format: 'bintang-kelas',
      version: 2,
      history: [],
      profile: { nama: '', kelas: 3 },
      options: { sound: false },
      scores: {},
      bag: { active: 'orbit', best: {}, bought: { orbit: 0 } },
      daily: null,
      medals: {},
      house: rooms114({}),
      relics: {},
      labs210: null,
      last: null,
    });
    const isFresh = !hasSavedProfile19() && !protectedFamily();
    const hasMulti = Array.isArray(raw?.family?.children) && raw.family.children.length > 1;
    let saved = true;

    if (hasMulti) {
      const seenIds = new Set();
      const seenNames = new Set();
      const children = [];
      for (let idx = 0; idx < raw.family.children.length; idx++) {
        const entry = raw.family.children[idx];
        const cid = typeof entry?.id === 'string' && /^[a-zA-Z0-9_-]{1,32}$/.test(entry.id)
          ? entry.id
          : 'anak-' + (idx + 1);
        const mergedChild = mergeLearning(entry, emptyBase(), cid);
        if (seenIds.has(cid)) throw Error('Cadangan keluarga memuat ID profil ganda.');
        seenIds.add(cid);
        const nm = (mergedChild.bk_profil_v1.nama || '').trim().toLowerCase();
        if (nm && seenNames.has(nm)) throw Error('Cadangan keluarga memuat nama profil ganda.');
        if (nm) seenNames.add(nm);
        children.push({ id: cid, data: mergedChild });
      }
      if (!children.length) throw Error('Cadangan keluarga kosong.');
      const activeId = children.some((c) => c.id === raw.family.activeId)
        ? raw.family.activeId
        : children[0].id;
      if (isFresh) {
        saved = saveFamily({ active: activeId, children });
      } else {
        const currentFamily = getFamily() || { active: 'awal', children: familySlots() };
        const existingIds = new Set(currentFamily.children.map((c) => c.id));
        const collisions = children.filter((c) => existingIds.has(c.id));
        const summary = children
          .map((c, i) => (c.data.bk_profil_v1.nama || 'Anak ' + (i + 1)) + ' (' + Object.keys(c.data.bk_progres_v1 || {}).length + ' hasil)')
          .join(', ');
        const note = collisions.length
          ? 'ID yang sama (' + collisions.map((c) => c.id).join(', ') + ') akan diperbarui.'
          : 'Seluruh profil baru akan ditambahkan.';
        if (
          !confirm(
            'Cadangan keluarga berisi ' +
              children.length +
              ' profil: ' +
              summary +
              '. ' +
              note +
              ' Data anak lain tetap aman. Lanjutkan impor keluarga?',
          )
        )
          return false;
        const nextChildren = currentFamily.children.map((existing) => {
          const hit = children.find((c) => c.id === existing.id);
          return hit ? { ...existing, data: { ...existing.data, ...hit.data } } : existing;
        });
        for (const incoming of children) {
          if (!existingIds.has(incoming.id)) {
            const clashName = (incoming.data.bk_profil_v1.nama || '').trim().toLowerCase();
            if (
              clashName &&
              nextChildren.some((c) => (c.data.bk_profil_v1?.nama || '').trim().toLowerCase() === clashName)
            )
              throw Error('Nama profil "' + incoming.data.bk_profil_v1.nama + '" sudah ada di perangkat ini.');
            nextChildren.push(incoming);
          }
        }
        saved = saveFamily({
          ...currentFamily,
          active: nextChildren.some((c) => c.id === activeId) ? activeId : currentFamily.active,
          children: nextChildren,
        });
      }
    } else {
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
        !(direct && isFresh) &&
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
        return false;
      const f = getFamily();
      if (f)
        saved = saveFamily({
          ...f,
          children: f.children.map((c) => (c.id === who ? { ...c, data: { ...c.data, ...data } } : c)),
        });
      else for (const [key, value] of Object.entries(data)) saved = write(key, value) && saved;
    }
    await window.KokoDevice?.flush();
    closeFamily();
    applyLook();
    window.dispatchEvent(new Event('bk-change'));
    if (location.hash === '#/') window.dispatchEvent(new Event('hashchange'));
    else location.hash = '#/';
    toast(
      saved
        ? direct && isFresh
          ? 'File Profil dari Web berhasil dimuat!'
          : 'Cadangan dipulihkan. Lihat hasil di Progres.'
        : 'Data sementara. Penyimpanan perangkat dibatasi.',
    );
    return true;
  } catch (error) {
    const msg = error.message || 'Cadangan gagal dibaca.';
    if (statusEl) statusEl.textContent = msg;
    else toast(msg);
    return false;
  }
}
export function bindTransfer() {
  const field = $('#loadBackup'),
    status = $('#backupResult');
  $('#saveBackup').onclick = () => exportProfileBackup201(status);
  $('#chooseBackup').onclick = () => field.click();
  field.onchange = async () => {
    const file = field.files?.[0];
    field.value = '';
    if (!file) return;
    await importWebProfileFile201(file, { direct: false, statusEl: status, requireProfileOpen: true });
  };
}
