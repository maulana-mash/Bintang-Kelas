import { $, $$, esc, label, img, read, write, toast, settings, profile, stopVoice } from './ui.js';
import { ico } from './icons.js';
import { looks, worn, wallet, skinId } from './wallet.js';
import { coachSummary } from './coach.js';

// Version 1 keeps its original keys until a family is set up. A single document
// then commits each profile change together with the ID to which it belongs.
const familyKey = 'bk_family_v2';
const childKeys = [
  'bk_profil_v1',
  'bk_options_v2',
  'bk_progres_v1',
  'bk_galaksi_v1',
  'bk_last',
  'bk_coach_v1',
  'bk_daily_v1',
  'bk_relics_v1',
  'bk_finals_v1',
  'bk_house_v1',
  'bk_labs210_v1',
];
let familyData;
function getFamily() {
  if (!familyData) {
    const raw = rawRead(familyKey, null);
    if (raw && typeof raw === 'object' && Array.isArray(raw.children) && raw.children.length > 0) {
      const normalizedChildren = raw.children.map((c, idx) => ({
        id: typeof c?.id === 'string' && c.id ? c.id : 'anak-' + (idx + 1),
        data: c && typeof c.data === 'object' && c.data ? c.data : {},
      }));
      const savedId = raw.lastActiveProfileId || raw.active;
      const hasActive = normalizedChildren.some((c) => c.id === savedId);
      familyData = {
        ...raw,
        active: hasActive ? savedId : normalizedChildren[0].id,
        children: normalizedChildren,
      };
    } else {
      familyData = null;
    }
  }
  return familyData;
}
function buildMasterSlot() {
  const allProg = {}, best = {}, bought = { orbit: 0 }, allRelics = {};
  for (const item of looks.slice(1)) bought[item.id] = item.cost;
  for (let n = 0; n <= 9; n++) {
    for (const p of planets) {
      for (const m of missions(p, n)) {
        const total = m.items?.length || m.pairs?.length || 3;
        allProg[m.key] = { stars: 3, benar: total, total, ts: Date.now() };
        best[m.key] = 3;
      }
    }
  }
  for (const w of NEW_WORLDS) {
    for (const s of w.stops) {
      const k = 'N-' + w.id + '-' + s.id;
      allProg[k] = { stars: 3, benar: 1, total: 1, ts: Date.now(), title: w.name + ' · ' + s.judul, href: 'ekspedisi/' + w.id + '/' + w.stops.indexOf(s) };
      best[k] = 3;
      allRelics[s.latihan] = { world: w.id, temuan: s.temuan, ts: Date.now() };
    }
  }
  // Jalur inti untuk tiap kelas juga dapat diuji di profil master.
  for(const [key,items] of Object.entries(bank19)){
    const [, ,id,stop,n]=key.split('-'),w=journey(id),i=w.stops.findIndex(p=>p.id===stop);
    allProg[key]={stars:3,benar:items.length,total:items.length,ts:Date.now(),title:trail19(w,i,+n).title,href:trail19(w,i,+n).href};
    best[key]=3;
  }
  return {
    id: 'master-koko',
    data: {
      bk_profil_v1: { nama: 'Master Koko', kelas: 3 },
      bk_options_v2: { level: 'auto', sound: true, music: true, voice: true, vibrate: true, lite: false, focus: false, still: false },
      bk_progres_v1: allProg,
      bk_galaksi_v1: { best, bought, active: 'surya' },
      bk_last: null,
      bk_coach_v1: null,
      bk_daily_v1: null,
      bk_relics_v1: allRelics,
    },
  };
}
function activateMasterProfile() {
  const f = getFamily();
  const baseSlots = f ? f.children : [
    { id: 'awal', data: Object.fromEntries(childKeys.map((k) => [k, rawRead(k, null)])) },
  ];
  const exists = baseSlots.some((c) => c.id === 'master-koko');
  const next = {
    ...(f || {}),
    active: 'master-koko',
    children: exists ? baseSlots : [...baseSlots, buildMasterSlot()],
  };
  if (saveFamily(next)) switchChild('master-koko', true);
}
function familySlots() {
  return (
    getFamily()?.children || [
      { id: 'awal', data: Object.fromEntries(childKeys.map((k) => [k, rawRead(k, null)])) },
    ]
  );
}
function activeSlot() {
  const f = getFamily();
  if (!f || !Array.isArray(f.children) || !f.children.length) return undefined;
  return f.children.find((c) => c.id === f.active) || f.children[0];
}
function saveFamily(next) {
  next = {...next,lastActiveProfileId:next.active};
  if (!rawWrite(familyKey, next)) return false;
  familyData = next;
  return true;
}
function writeChild(key, value) {
  const f = getFamily();
  return saveFamily({
    ...f,
    children: f.children.map((c) =>
      c.id === f.active ? { ...c, data: { ...c.data, [key]: value } } : c,
    ),
  });
}
function childName(slot, i) {
  return slot.data.bk_profil_v1?.nama || 'Penjelajah ' + (i + 1);
}
function slotLook(slot) {
  return looks.find((l) => l.id === slot.data.bk_galaksi_v1?.active) || looks[0];
}
function slotBalance(slot) {
  const bag = slot.data.bk_galaksi_v1;
  const sum = (vals) => Object.values(vals || {}).reduce((n, v) => n + Number(v || 0), 0);
  return Math.max(0, sum(bag?.best) - sum(bag?.bought));
}
const protectedFamily = () => !!getFamily()?.guard;
const familyDialog = () => $('#familyDialog');
function closeFamily() {
  familyDialog()?.close();
}
function familyPanel(title, markup, wide = false, boot = false) {
  const d = familyDialog();
  d.className = wide ? 'familyWide' : '';
  d.dataset.boot = String(boot);
  d.innerHTML =
    `<div class="row familyHead"><h2 id="familyTitle">${title}</h2>${boot ? '' : `<button id="xFamily" class="round" aria-label="Tutup">${ico('x')}</button>`}</div>` +
    markup;
  if ($('#xFamily')) $('#xFamily').onclick = closeFamily;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
  d.setAttribute('aria-modal', 'true');
  d.querySelector('input[autofocus],button[autofocus]')?.focus({ preventScroll: true });
}
function showChildren(boot = false) {
  stopVoice();
  const slots = familySlots();
  const hasMaster = slots.some((s) => s.id === 'master-koko');
  familyPanel(
    'Siapa yang belajar?',
    `<div class="kidGrid scrollFade">${slots
      .map((s, i) => {
        const look = slotLook(s),
          chosen = s.id === (getFamily()?.active || 'awal');
        return `<button class="kidPick" data-switch="${s.id}" data-look="${look.id}" aria-pressed="${chosen}">
    <span class="kidSky galaxyStage" data-look="${look.id}" data-skin="${skinId(look, s.data.bk_options_v2 || {})}">${img(worn(look, s.data.bk_options_v2 || {}))}${chosen ? ico('circle-check', 24) : ''}</span>
    <b>${esc(childName(s, i))}</b><small>${label(s.data.bk_profil_v1?.kelas ?? 3)}</small>
    <span class="kidStars">${img('bintang')} ${slotBalance(s)}</span></button>`;
      })
      .join('')}</div>
  <div class="familyLinks"><button class="btn soft" id="newChild">${ico('plus')}Tambah profil</button>
  ${!hasSavedProfile19() || window.KokoDevice ? `<button class="btn sun" id="importWebDialogBtn201" type="button">${ico('file-text', 18)}Punya data dari Web? Muat File Profil</button><input hidden type="file" accept=".json,application/json" id="dialogImportFile201">` : ''}
  ${hasMaster ? '' : `<button class="textBtn" id="unlockMaster">${ico('sparkles', 18)}Mode Master Koko</button>`}
  <button class="textBtn" id="familyManager">${ico('lock', 19)}Area Orang Tua</button></div>
  <p class="familyError" id="dialogImportStatus201" role="status"></p>`,
    true,
    boot,
  );
  $$('[data-switch]').forEach((b) => (b.onclick = () => b.dataset.switch==='master-koko' ? parentGate(()=>switchChild('master-koko'),boot) : switchChild(b.dataset.switch)));
  if ($('#unlockMaster')) $('#unlockMaster').onclick = () => parentGate(activateMasterProfile,boot);
  if ($('#importWebDialogBtn201')) {
    const fIn = $('#dialogImportFile201');
    const st = $('#dialogImportStatus201');
    $('#importWebDialogBtn201').onclick = () => fIn.click();
    fIn.onchange = async () => {
      const f = fIn.files?.[0];
      fIn.value = '';
      if (!f) return;
      await importWebProfileFile201(f, { direct: !hasSavedProfile19(), statusEl: st });
    };
  }
  $('#newChild').onclick = () => parentGate(() => editChild(), boot);
  $('#familyManager').onclick = () => parentGate(managerPanel, boot);
  if (typeof bindScrollFade202 === 'function') bindScrollFade202($('.kidGrid', familyDialog()));
}
function switchChild(id, reset = false) {
  const f = getFamily(),
    changed = f && id !== f.active;
  if (changed) {
    if (!f.children.some((c) => c.id === id)) return;
    if (!saveFamily({ ...f, active: id })) return;
  }
  closeFamily();
  if (!changed && !reset && familyDialog().dataset.boot !== 'true') return;
  stopExam();
  stopVoice();
  globalThis.KokoLabLogic210?.destroyActiveLabs210?.();
  window.dispatchEvent(new Event('bk-change'));
  if (location.hash !== '#/') history.replaceState(null, '', '#/');
  router();

}
function randomHex(bytes) {
  return Array.from(crypto.getRandomValues(new Uint8Array(bytes)), (b) =>
    b.toString(16).padStart(2, '0'),
  ).join('');
}
async function pinDigest(pin, salt) {
  const encode = (s) => new TextEncoder().encode(s);
  const key = await crypto.subtle.importKey('raw', encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: encode(salt), iterations: 600000, hash: 'SHA-256' },
    key,
    256,
  );
  return Array.from(new Uint8Array(bits), (v) => v.toString(16).padStart(2, '0')).join('');
}
function parentGate(action, boot = false, change = false) {
  let old = getFamily()?.guard;
  const setup = change || !old;
  const field = (id, label) =>
    `<label>${label}<input id="${id}" type="password" inputmode="numeric" minlength="4" maxlength="6" required pattern="[0-9]{4,6}" autocomplete="off"></label>`;
  familyPanel(
    setup ? (change ? 'Ganti PIN' : 'Buat PIN orang tua') : 'Area Orang Tua',
    `<form class="kidForm" id="pinGate">
     <p>${setup ? 'Orang tua, buat PIN 4–6 angka untuk melindungi profil dan rapor. Catat PIN di tempat aman. PIN tidak ikut dicadangkan dan tidak dapat diminta lewat email.' : 'Masukkan PIN orang tua untuk melanjutkan.'}</p>
     ${field('parentPin', setup ? 'PIN baru' : 'PIN orang tua')}${setup ? field('repeatPin', 'Ulangi PIN baru') : ''}
     <p role="alert" class="familyError"></p>
     <div class="actions"><button type="button" class="btn soft" id="pinCancel">Batal</button><button type="submit" class="btn primary">${setup ? 'Simpan PIN' : 'Lanjut'}</button></div></form>`,
    false,
    boot,
  );
  $('#pinCancel').onclick = () => (boot ? showChildren(true) : closeFamily());
  $('#pinGate').onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget,
      err = $('.familyError', form),
      btn = $('[type=submit]', form);
    if (btn.disabled) return;
    const pin = $('#parentPin').value;
    if (setup && pin !== $('#repeatPin').value) {
      err.textContent = 'Kedua PIN belum sama.';
      return;
    }
    if (!setup && old.until > Date.now()) {
      err.textContent = 'Coba lagi dalam ' + Math.ceil((old.until - Date.now()) / 1000) + ' detik.';
      return;
    }
    btn.disabled = true;
    err.textContent = 'Sebentar…';
    try {
      const salt = setup ? randomHex(16) : old.salt;
      const hash = await pinDigest(pin, salt);
      if (!form.isConnected || !familyDialog().open) return;
      if (!setup && hash !== old.hash) {
        const fails = (old.fails || 0) + 1,
          limit = fails >= 5;
        old = { ...old, fails: limit ? 0 : fails, until: limit ? Date.now() + 30000 : 0 };
        saveFamily({ ...getFamily(), guard: old });
        err.textContent = limit ? 'Tunggu 30 detik sebelum mencoba lagi.' : 'PIN belum cocok. Coba lagi.';
        $('#parentPin').value = '';
        return;
      }
      const initial = !getFamily();
      const f = getFamily() || { active: 'awal', children: familySlots() };
      if (!saveFamily({ ...f, guard: { salt, hash } })) {
        err.textContent = 'Tidak bisa menyimpan PIN di perangkat ini.';
        return;
      }
      if (initial) for (const k of childKeys) rawWrite(k, null);
      action();
    } catch (ex) {
      err.textContent = 'PIN belum bisa diproses. Periksa penyimpanan dan gunakan aplikasi terbaru.';
    } finally {
      btn.disabled = false;
    }
  };
}
function guardAction(fn) {
  if (!protectedFamily()) return fn();
  parentGate(() => {
    closeFamily();
    fn();
  });
}
function managerPanel() {
  const f = getFamily();
  familyPanel(
    'Area Orang Tua',
    `<p>Pilih anak untuk mengubah nama, kelas, atau tingkat latihan. Hapus profil juga tersedia jika ada lebih dari satu anak.</p>
  <label class="familyAsk200"><input type="checkbox" id="askOnOpen" ${f.askOnOpen?'checked':''}> Tanyakan pilih profil setiap kali membuka aplikasi</label>
  <div class="manageKids">${f.children
    .map((s, i) => {
      const rec = Object.values(s.data.bk_progres_v1 || {});
      return `<button data-manage="${s.id}">${img(worn(slotLook(s), s.data.bk_options_v2 || {}))}<span><b>${esc(childName(s, i))}</b><small>${label(s.data.bk_profil_v1?.kelas ?? 3)} · ${rec.length} hasil · ${rec.reduce((n, r) => n + r.stars, 0)} bintang rapor</small><small>${esc(coachSummary(s.data))}</small></span>${ico('pencil-line', 19)}</button>`;
    })
    .join('')}</div>
  <div class="familyLinks"><button id="addChild" class="btn primary">${ico('plus')}Tambah profil</button><button id="openDashReport" class="btn soft">${ico('file-text', 18)}Dashboard &amp; Rapor PDF A4</button><button id="changePin" class="textBtn">${ico('lock', 18)}Ganti PIN</button></div>
  <p class="managerNote">Untuk mencadangkan atau memulihkan satu profil, pilih anak lalu buka Profil. Tutup menu ini untuk mengunci kembali.</p>`,
    true,
  );
  $('#askOnOpen').onchange=e=>{
    if(!saveFamily({...getFamily(),askOnOpen:e.target.checked})){e.target.checked=!e.target.checked;toast('Pilihan belum tersimpan.')}
  };
  $('#addChild').onclick = () => editChild();
  if ($('#openDashReport'))
    $('#openDashReport').onclick = () => {
      closeFamily();
      openParentDashboard();
    };
  $('#changePin').onclick = () => parentGate(managerPanel, false, true);
  $$('[data-manage]').forEach((b) => (b.onclick = () => editChild(b.dataset.manage)));
}
function editChild(id) {
  const f = getFamily(),
    slot = f.children.find((x) => x.id === id),
    p = slot?.data.bk_profil_v1 || {},
    s = slot?.data.bk_options_v2 || {};
  familyPanel(
    slot ? 'Atur profil' : 'Tambah profil',
    `<form class="kidForm" id="editKid">
    <label>Nama panggilan<input required id="kidName" maxlength="24" value="${esc(p.nama || '')}" autocomplete="off"></label>
    <label>Kelas pilihan<select id="kidGrade">${$('#grade').innerHTML}</select></label>
    <label>Tingkat latihan Koko<select id="kidLevel">${levelOptions()}</select></label>
    <p>Otomatis mengikuti hasil belajar. Pilih Santai untuk lebih banyak bantuan, atau Tantangan untuk soal yang lebih sulit.</p>
    <p role="alert" class="familyError"></p>
    <div class="actions"><button id="kidCancel" type="button" class="btn soft">Kembali</button><button class="btn primary" type="submit">${slot ? 'Simpan' : 'Mulai belajar'}</button></div>
    ${slot && f.children.length > 1 ? `<button class="eraseKid textBtn" type="button" id="removeChild">${ico('trash-2', 18)}Hapus profil ini</button>` : ''}</form>`,
  );
  $('#kidGrade').value = p.kelas ?? 3;
  $('#kidLevel').value = s.level || 'auto';
  $('#kidCancel').onclick = managerPanel;
  $('#editKid').onsubmit = (e) => {
    e.preventDefault();
    const nama = $('#kidName').value.trim(),
      kelas = Number($('#kidGrade').value),
      level = $('#kidLevel').value;
    if (
      !nama ||
      f.children.some(
        (c) => c.id !== id && c.data.bk_profil_v1?.nama?.toLowerCase() === nama.toLowerCase(),
      )
    ) {
      $('.familyError').textContent = 'Gunakan nama panggilan yang berbeda.';
      return;
    }
    const child = {
      id: id || randomHex(10),
      data: { ...slot?.data, bk_profil_v1: { nama, kelas }, bk_options_v2: { ...s, level } },
    };
    if (
      !saveFamily({
        ...f,
        children: slot ? f.children.map((c) => (c.id === id ? child : c)) : [...f.children, child],
      })
    )
      return;
    if (slot && f.active !== id) managerPanel();
    else switchChild(child.id, true);
  };
  if ($('#removeChild'))
    $('#removeChild').onclick = () => {
      const name = childName(slot, f.children.indexOf(slot));
      familyPanel(
        'Hapus profil?',
        `<p>Semua nilai, saldo, riwayat latihan dan kostum <b>${esc(name)}</b> di perangkat ini akan terhapus. Simpan cadangan jika masih diperlukan.</p><div class="actions"><button id="keepKid" class="btn soft" autofocus>Batal</button><button id="eraseKid" class="btn dangerBtn">Hapus permanen</button></div>`,
      );
      $('#keepKid').onclick = managerPanel;
      $('#eraseKid').onclick = () => {
        const children = f.children.filter((c) => c.id !== id);
        if (!saveFamily({ ...f, children, active: f.active === id ? children[0].id : f.active })) return;
        switchChild(getFamily().active, true);
      };
    };
}
function levelOptions() {
  return '<option value="auto">Otomatis</option><option value="easy">Santai</option><option value="hard">Tantangan</option>';
}
function bindFamily() {
  document.body.insertAdjacentHTML(
    'beforeend',
    '<dialog id="familyDialog" aria-labelledby="familyTitle"></dialog>',
  );
  familyDialog().onclose = () => {
    if (!familyDialog().open) familyDialog().replaceChildren();
  };
  familyDialog().oncancel = (e) => {
    if (familyDialog().dataset.boot === 'true') {
      e.preventDefault();
      showChildren(true);
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && familyDialog().open && $('#pinGate, #editKid, #changePin, #eraseKid'))
      closeFamily();
  });
  $('#chooseChild').onclick = () => {
    showChildren();
  };
  $('#openParent').onclick = () => {
    parentGate(managerPanel);
  };
  $('#difficulty').innerHTML = levelOptions();
  $('#kidHome').onclick = () => {
    location.hash = '#/progres';
  };
  if (getFamily()?.askOnOpen) {
    if ($('#launch19')) {
      window.addEventListener('bk-launch-done', () => {
        if (!familyDialog().open) showChildren(true);
      }, { once: true });
    } else {
      showChildren(true);
    }
  } else if (!getFamily()&&!hasSavedProfile19()&&window.KokoDevice&&!location.hash.replace(/^#\/?/,'')&&!sessionStorage.getItem('bkIntro200')) {
    const first=()=>{
      sessionStorage.setItem('bkIntro200','1');
      if(!location.hash.replace(/^#\/?/,''))openProfile();
    };
    if($('#launch19'))window.addEventListener('bk-launch-done',first,{once:true});
    else first();
  }
}
