import { scoreTitle } from './worlds.js';
import { rewardSummary } from './wallet.js';
import { ico } from './icons.js';
import {
  app,
  $,
  $$,
  esc,
  img,
  koko,
  label,
  link,
  page,
  back,
  profile,
  write,
  prog,
  earn,
  beep,
  burst,
  stars,
  focusEl,
  stopVoice,
  speak,
} from './ui.js';
import { KELAS_SD, KELAS_SMP, KELAS_TK, MAPEL_MODUL, slugMapel, UJIAN } from './data.js';
import {
  PAUD_ELEMEN_220,
  paudElemenForStop220,
  paudActivityMeta220,
  paudMiniIcon220,
  paudAutoArt220,
  paudOptionDecor220,
  bindPaudCount220,
} from './paudVisuals220.js';
import { EXAM_BANK_202, getExamPack202, getExamSubjects202, getExamGrades202 } from './examBank202.js';
import { preschool, mainIndex, specific, labFor, practiceExamples } from './materi.js';
import {
  mountBlokLab,
  mountPecahanLab,
  mountGerhanaLab,
  mountJamLab,
  mountListrikLab,
  mountMagnetLab,
} from './lab.js';

const grades = [...KELAS_SD, ...KELAS_SMP].sort((a, b) => a.kelas - b.kelas);
const missing = () =>
  page('Materi belum tersedia', 'Pilih kembali dari daftar kelas.', link('kelas', 'Pilih kelas'));
const mark = (st) =>
  st
    ? `<span class="badge">${st.benar}/${st.total} ${ico('star', 16, 'solid')}</span>`
    : ico('chevron-right', 20);
const listLink = (route, title, st, draf = false) =>
  `<a class="line" href="#/${route}"><span>${esc(title)}${draf ? ' <small class="draftTag">Draf</small>' : ''}</span>${mark(st)}</a>`;
const groupNames = ['PAUD & TK', 'Sekolah Dasar', 'SMP'];
const iconsBySubject = {
  matematika: 'calculator',
  ipas: 'leaf',
  'bahasa-indonesia': 'book-open-text',
  'bahasa-inggris': 'languages',
  'pendidikan-pancasila': 'landmark',
};
const SUBJECT_FILTER_201 = [
  { key: 'matematika', stop: 'angka', label: 'Matematika' },
  { key: 'ipas', stop: 'sains', label: 'IPAS & Sains' },
  { key: 'bahasa-indonesia', stop: 'kata', label: 'Bahasa Indonesia' },
  { key: 'bahasa-inggris', stop: 'explorer', label: 'Bahasa Inggris' },
  { key: 'pendidikan-pancasila', stop: 'harmoni', label: 'Pendidikan Pancasila' },
];
function subjectPool201(grade, subjectKey) {
  const info = SUBJECT_FILTER_201.find((s) => s.key === subjectKey);
  if (!info) return [];
  const seen = new Set();
  const pool = [];
  const pushUnique = (q) => {
    if (!q || !q.tanya || !Array.isArray(q.opsi) || !q.kunci) return;
    const norm = String(q.tanya).toLowerCase().replace(/\s+/g, ' ').trim();
    if (seen.has(norm)) return;
    seen.add(norm);
    pool.push(q);
  };
  if (typeof bank19 === 'object' && bank19) {
    for (const look of looks) {
      const key = `G-v19-${look.id}-${info.stop}-${grade}`;
      const list = bank19[key];
      if (Array.isArray(list)) list.forEach(pushUnique);
    }
  }
  const mod = MAPEL_MODUL[subjectKey];
  if (mod && grade >= 1) {
    for (const b of mod.bab) {
      if (
        (b.kelas && b.kelas !== grade) ||
        (b.pemula && grade > 2) ||
        (b.minKelas && grade < b.minKelas) ||
        (b.maxKelas && grade > b.maxKelas)
      )
        continue;
      if (Array.isArray(b.soal)) b.soal.forEach(pushUnique);
    }
  }
  return pool;
}
function paudElemenPool220(elemenKey) {
  const seen = new Set();
  const pool = [];
  const pushUnique = (q) => {
    if (!q || !q.tanya || !Array.isArray(q.opsi) || !q.kunci) return;
    const norm = String(q.tanya).toLowerCase().replace(/\s+/g, ' ').trim();
    if (seen.has(norm)) return;
    seen.add(norm);
    pool.push(q);
  };
  if (typeof bank19 === 'object' && bank19) {
    for (const look of looks) {
      for (const sInfo of SUBJECT_FILTER_201) {
        if (elemenKey !== 'semua' && paudElemenForStop220(sInfo.stop) !== elemenKey) continue;
        const list = bank19[`G-v19-${look.id}-${sInfo.stop}-0`];
        if (Array.isArray(list)) list.forEach(pushUnique);
      }
    }
  }
  return pool;
}
function renderClassFilter201(defaultGrade) {
  const g = Number.isInteger(defaultGrade) && defaultGrade >= 0 && defaultGrade <= 9 ? defaultGrade : profile().kelas ?? 3;
  const isPaud = g === 0;
  const opts = isPaud ? PAUD_ELEMEN_220 : SUBJECT_FILTER_201;
  return `<section class="sheet filterPractice201" aria-label="Latihan per jenjang dan tema belajar">
    <div class="filterHead201">${ico('list-checks', 22)}<div><h2 id="filterHeading201">${isPaud ? 'Bermain sesuai tema Fase Fondasi' : 'Latihan sesuai jenjang &amp; mapel'}</h2><p id="filterSub201">${isPaud ? 'PAUD &amp; TK belajar lewat bermain tanpa pembagian mata pelajaran.' : 'Pilih kelas dan mata pelajaran, lalu langsung mulai berlatih.'}</p></div></div>
    <div class="filterGrid201">
      <label>Jenjang / Kelas<select id="filterGrade201">${Array.from({ length: 10 }, (_, k) => `<option value="${k}" ${k === g ? 'selected' : ''}>${label(k)}</option>`).join('')}</select></label>
      <label><span id="filterMapelLabel201">${isPaud ? 'Tema Bermain (Fase Fondasi)' : 'Mata pelajaran'}</span><select id="filterMapel201">${opts.map((s) => `<option value="${s.key}">${esc(s.label)}</option>`).join('')}</select></label>
    </div>
    <div class="filterFoot201">
      <small id="filterCount201"></small>
      <button type="button" class="btn primary" id="startFiltered201">${ico('play', 18)} <span id="filterBtnLabel201">${isPaud ? 'Mulai Bermain' : 'Mulai Latihan'}</span></button>
    </div>
  </section>`;
}
function bindClassFilter201() {
  const gSel = $('#filterGrade201');
  const mSel = $('#filterMapel201');
  const cnt = $('#filterCount201');
  const btn = $('#startFiltered201');
  if (!gSel || !mSel || !btn) return;
  let lastPaud = Number(gSel.value) === 0;
  const sync = () => {
    const g = Number(gSel.value);
    const isPaud = g === 0;
    if (isPaud !== lastPaud) {
      lastPaud = isPaud;
      const list = isPaud ? PAUD_ELEMEN_220 : SUBJECT_FILTER_201;
      mSel.innerHTML = list.map((s) => `<option value="${s.key}">${esc(s.label)}</option>`).join('');
      const h = $('#filterHeading201');
      const sub = $('#filterSub201');
      const lbl = $('#filterMapelLabel201');
      const bl = $('#filterBtnLabel201');
      if (h) h.textContent = isPaud ? 'Bermain sesuai tema Fase Fondasi' : 'Latihan sesuai jenjang & mapel';
      if (sub) sub.textContent = isPaud ? 'PAUD & TK belajar lewat bermain tanpa pembagian mata pelajaran.' : 'Pilih kelas dan mata pelajaran, lalu langsung mulai berlatih.';
      if (lbl) lbl.textContent = isPaud ? 'Tema Bermain (Fase Fondasi)' : 'Mata pelajaran';
      if (bl) bl.textContent = isPaud ? 'Mulai Bermain' : 'Mulai Latihan';
    }
    const total = isPaud ? paudElemenPool220(mSel.value).length : subjectPool201(g, mSel.value).length;
    if (cnt) cnt.textContent = isPaud ? total + ' kartu bergambar · paket 8 permainan acak' : total + ' soal tersedia · paket 10 soal acak';
  };
  gSel.onchange = sync;
  mSel.onchange = sync;
  btn.onclick = () => {
    location.hash = '#/latihan/' + Number(gSel.value) + '/' + mSel.value;
  };
  sync();
}
export function filteredPractice201(gradeArg, subjectKey) {
  const g = Number(gradeArg);
  const isPaud = g === 0;
  const paudInfo = isPaud ? PAUD_ELEMEN_220.find((s) => s.key === subjectKey) : null;
  const info = paudInfo || SUBJECT_FILTER_201.find((s) => s.key === subjectKey);
  if (!Number.isInteger(g) || g < 0 || g > 9 || !info) return missing();
  const pool = isPaud && paudInfo ? paudElemenPool220(paudInfo.key) : subjectPool201(g, subjectKey);
  if (!pool.length) return missing();
  const pickPack = () => {
    const arr = pool.slice();
    for (let j = arr.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [arr[j], arr[k]] = [arr[k], arr[j]];
    }
    return arr.slice(0, Math.min(isPaud ? 8 : 10, arr.length));
  };
  const meta = {
    key: `latihan-${g}-${subjectKey}`,
    title: `${info.label} · ${label(g)}`,
    href: `latihan/${g}/${subjectKey}`,
    grade: g,
  };
  page(
    meta.title,
    `Latihan terfilter dari ${pool.length} soal ${info.label} untuk ${label(g)}.`,
    '<div id="practice" class="sheet workspace"></div>',
    back('kelas/' + g, label(g)),
    'narrow',
  );
  const el = $('#practice');
  const run = () => {
    const st = session();
    training(el, pickPack(), meta, st, () => resultBox(el, st.result, meta, run));
  };
  run();
}
export function classes(arg) {
  const p = profile(),
    history = prog();
  if (arg === undefined || arg === 'sd' || arg === 'smp') {
    const title = arg === 'sd' ? 'Sekolah Dasar' : arg === 'smp' ? 'SMP' : 'Pilih kelasmu';
    const defGrade = arg === 'sd' ? Math.min(6, Math.max(1, p.kelas || 3)) : arg === 'smp' ? Math.max(7, p.kelas || 7) : p.kelas ?? 3;
    page(
      title,
      'Pilih kelas untuk melihat materi dan memulai latihan.',
      `${renderClassFilter201(defGrade)}<div class="classPicker">${groupNames
        .map((g, i) => {
          if (arg && g !== title) return '';
          const items = !i
            ? KELAS_TK.map((t) => ['0/' + t.id, t.jenjang, t.usia])
            : grades
                .filter((t) => (i === 1 ? t.kelas <= 6 : t.kelas > 6))
                .map((t) => [t.kelas, 'Kelas ' + t.kelas, t.mapel.length + ' mata pelajaran']);
          return `<section class="classSection ${['peach', 'blue', 'lilac'][i]}"><div>${img(['abc', 'tas', 'teropong'][i])}<h2>${g}</h2></div><div class="gradeLinks">${items.map(([route, text, sub]) => `<a href="#/kelas/${route}" class="${p.kelas === route && p.nama ? 'preferred' : ''}"><span><b>${text}</b><small>${sub}</small></span>${ico('arrow-right')}</a>`).join('')}</div></section>`;
        })
        .join(
          '',
        )}</div><div class="actions">${link('ujian', 'Latihan ujian SD dan SMP', 'list-checks', 'soft')}</div>`,
      arg ? back('kelas', 'Semua kelas') : back('', 'Beranda'),
    );
    bindClassFilter201();
    return;
  }
  const n = Number(arg);
  if (n === 0) {
    const id = location.hash.split('/')[3];
    const stage = KELAS_TK.find((t) => t.id === id);
    const elemenBar = `<div class="paudElemenRow220" aria-label="Tiga elemen Fase Fondasi">
      <a href="#/latihan/0/budi" class="paudElemPill220 tone-emerald">${ico('leaf', 18)} Budi Pekerti</a>
      <a href="#/latihan/0/jati" class="paudElemPill220 tone-amber">${ico('sun', 18)} Jati Diri</a>
      <a href="#/latihan/0/steam" class="paudElemPill220 tone-sky">${ico('sparkles', 18)} Literasi, Hitung &amp; Sains</a>
    </div>`;
    page(
      stage?.jenjang || 'PAUD & TK · Fase Fondasi',
      'Ketuk gambar untuk bermain & belajar bersama Koko tanpa pembagian mapel.',
      `${elemenBar}${renderClassFilter201(0)}<div class="paudStages220 ${stage ? 'single' : ''}">${KELAS_TK.filter((t) => !stage || t === stage)
        .map(
          (t, i) =>
            `<section class="sheet paudStageCard220">
              <div class="paudStageHead220">${img(['abc', 'planet', 'bintang'][i])}<div><h2>${t.jenjang} · ${t.usia}</h2><p>${esc(t.desc)}</p></div></div>
              <div class="paudGrid220">${t.aktivitas
                .map((a, j) => {
                  const m = paudActivityMeta220(t.id, j, a);
                  const st = history['PAUD-' + t.id + j];
                  return `<a class="paudCard220" href="#/main/${t.id}/${j}" style="--pbg:${m.bg};--pcol:${m.color}">
                    <span class="paudCardArt220">${paudMiniIcon220(m.icon)}</span>
                    <span class="paudCardBody220"><small>${esc(m.badge)}</small><b>${esc(a)}</b></span>
                    ${st ? `<span class="paudCardStar220">${st.benar}/${st.total} ${ico('star', 14, 'solid')}</span>` : `<span class="paudCardGo220">${ico('play', 16)}</span>`}
                  </a>`;
                })
                .join('')}</div>
            </section>`,
        )
        .join('')}</div>`,
      stage ? back('kelas/0', 'Semua aktivitas') : back('kelas', 'Semua kelas'),
    );
    bindClassFilter201();
    return;
  }
  const item = grades.find((g) => g.kelas === n);
  if (!item) return missing();
  const start = specific(n);
  page(
    label(n),
    'Mulai dari topik kelasmu atau pilih materi lain di bawah.',
    `<a href="#/bab/${n}/matematika/${mainIndex + n - 1}" class="featureLesson">${img(n < 3 ? 'abc' : n < 7 ? 'tas' : 'teropong')}<span><b>${start.judul}</b><small>Matematika · ${start.soal.length} soal</small></span>${mark(history['K' + n + '-matematika-' + (mainIndex + n - 1)])}</a>
 ${renderClassFilter201(n)}
 <h2 class="sectionTitle">Materi tambahan</h2><div class="columns">${item.mapel
   .map((name) => {
     const key = slugMapel(name);
     const rows = MAPEL_MODUL[key].bab
       .map((b, j) => {
          if (
            b.kelas ||
            (b.pemula && n > 2) ||
            (b.minKelas && n < b.minKelas) ||
            (b.maxKelas && n > b.maxKelas)
          )
            return '';
         return listLink(`bab/${n}/${key}/${j}`, b.judul, history[`K${n}-${key}-${j}`], !!b.draf);
       })
       .filter(Boolean);
     if (!rows.length) return '';
     if (n < 3 && key !== 'matematika') rows.unshift(rows.pop());
     return `<section class="sheet subject"><h3>${ico(iconsBySubject[key], 24)}${name}</h3>${rows.join('')}</section>`;
   })
   .join('')}</div><div class="actions">${link('ujian', 'Latihan ujian', 'list-checks', 'soft')}</div>`,
    back('kelas', 'Semua kelas'),
  );
  bindClassFilter201();
}

const meter = (pos, len) =>
  `<div class="meter" aria-hidden="true">${Array.from({ length: len }, (_, i) => `<i class="${i < pos ? 'filled' : i === pos ? 'now' : ''}"></i>`).join('')}</div>`;
const answerButtons = (s, pick, examMode = false, isPaud = false) =>
  `<div role="group" aria-label="Pilih jawaban" class="answers ${s.opsi.length === 3 ? 'three' : ''} ${isPaud ? 'paudAnswers220' : ''}">${s.opsi.map((o, i) => `<button data-opt="${i}" data-size="${o.length > 10 ? 'long' : 'short'}" ${pick === o ? 'class="selected"' : ''} aria-pressed="${pick === o}" aria-label="${esc(o)}">${s.choiceArt ? s.choiceArt(o) : (isPaud ? paudOptionDecor220(o) : '') + esc(o)}${pick === o && examMode ? ico('check', 18) : ''}</button>`).join('')}</div>`;
// Alat bantu pengurangan untuk kuis pembuka kelas 3.
function placeTool() {
  return (
    '<div class="placeTool"><div class="placeBoard" aria-hidden="true"><span></span><small>Puluhan</small><small>Satuan</small><span></span><b class="tens">6</b><b class="units">3</b><span>−</span><b>2</b><b>8</b></div><button type="button" class="textBtn" id="trade" aria-pressed="false">' +
    ico('lightbulb', 18) +
    ' Tukar satu puluhan</button><p role="status">Ada 6 puluhan dan 3 satuan.</p></div>'
  );
}
function bindTrade(el) {
  const trade = $('#trade', el);
  if (!trade) return;
  trade.onclick = (event) => {
    const active = trade.getAttribute('aria-pressed') !== 'true';
    trade.setAttribute('aria-pressed', active);
    $('.tens', el).textContent = active ? '5' : '6';
    $('.units', el).textContent = active ? '13' : '3';
    $('.placeTool p', el).textContent = active
      ? 'Sekarang ada 5 puluhan dan 13 satuan.'
      : 'Ada 6 puluhan dan 3 satuan.';
    trade.innerHTML =
      ico(active ? 'undo-2' : 'lightbulb', 18) + (active ? ' Kembalikan' : ' Tukar satu puluhan');
    if (event.isTrusted) beep();
  };
}
const steps = (s) => `<ol class="explain">${s.langkah.map((t) => `<li>${t}</li>`).join('')}</ol>`;
const banner = (good, note) =>
  `<div class="feedback ${good ? 'good' : 'try'}">${kokoFace(good ? 'happy' : 'support', 52)}<div><b>${good ? 'Benar, hebat!' : 'Yuk, coba lagi.'}</b><p>${esc(note)}</p></div></div>`;

export const session = () => ({ pos: 0, first: [], chosen: [], reveal: [], finished: false });
export function training(el, items, meta, state, done) {
  const { key, href, title } = meta;
  const i = state.pos,
    s = items[i],
    prev = state.chosen[i],
    correct = prev === s.kunci,
    revealed = state.reveal[i];
  const index200=bank19[key]?.findIndex(r=>r.tanya===s.tanya)??-1;
  const grade200=index200>=0?Number(key.split('-').at(-1)):selectedGrade();
  const babMatch210=String(href||'').match(/^bab\/\d\/([a-z-]+)\/(\d+)$/);
  const qid210=index200>=0?(key+'#'+(index200+1)):babMatch210?(`bab-${babMatch210[1]}-${babMatch210[2]}#${(s.sourceIndex??i)+1}`):'';
  const case200=detectiveCases[key+'#'+(index200+1)];
  const lab200=labMatch200(s,grade200,case200,qid210);
  const isExamRoute220 = /^#\/ujian\b/.test(location.hash || '');
  const isPaudQ220 = !isExamRoute220 && (grade200 === 0 || /^PAUD-/.test(String(key || '')) || /^latihan-0-/.test(String(key || '')));
  const autoArt220 = isPaudQ220 && !s.art && s !== MAPEL_MODUL.matematika.bab[2].soal[0] ? paudAutoArt220(s) : '';
  const feedback =
    prev === undefined
      ? ''
      : correct
        ? banner(true, 'Lihat cara menemukan jawabannya.') + steps(s)
        : banner(false, s.jebakan?.[prev] || s.hint || s.langkah[0].replace(/<[^>]*>/g, '')) +
          (revealed
            ? `<p class="solution">Jawaban yang tepat adalah <b>${esc(s.kunci)}</b>.</p>${steps(s)}`
            : '');
  el.innerHTML = `<div class="task ${s.art || s.choiceArt || autoArt220 ? 'visual' : ''} ${isPaudQ220 ? 'isPaud220' : ''}">
  <div class="row taskHead"><strong>${prev===undefined ? liveKoko(wallet().active.id,'think',46) : ''}Soal ${i + 1} dari ${items.length}</strong><button id="speak" class="textBtn">${ico('volume-2', 19)} Dengarkan</button></div>
  ${meter(i, items.length)}
  ${meta.tier === 0 && prev === undefined ? `<div class="coachHint">${kokoFace('think', 42)}<span>${esc(s.hint || s.langkah[0].replace(/<[^>]+>/g, ''))}</span></div>` : ''}
  <h2 tabindex="-1" class="question">${esc(s.tanya)}</h2>
  ${case200?caseBoard200(case200,state,i):''}
  ${lab200?`<div class="try200"><button type="button" id="tryLab200">${ico('flask-conical',19)} Uji di Lab</button><span>${esc(lab200.judul.replace(/^Lab /,''))}</span></div>`:''}
  ${s === MAPEL_MODUL.matematika.bab[2].soal[0] ? placeTool() : s.art || autoArt220}${answerButtons(s, prev, false, isPaudQ220)}
  <div role="status" class="feedbackBox">${feedback}</div>
  <div class="taskFoot">
   ${prev === undefined ? `<span>${ico('lightbulb', 18)} Pilih satu jawaban.</span>` : ''}
   ${!correct && prev !== undefined && !revealed ? `<button class="textBtn" id="show">${ico('eye', 19)} Lihat pembahasan</button>` : ''}
   ${!isExamRoute220 ? `<button type="button" class="textBtn" id="kokoHelp201">${ico('book-open', 18)} Bantuan</button>` : ''}
   ${correct || revealed ? `<button class="btn primary" id="next">${i === items.length - 1 ? 'Lihat hasil' : 'Soal berikutnya'} ${ico('arrow-right')}</button>` : ''}
  </div></div>`;
  if (autoArt220) bindPaudCount220(el);
  if (s.art?.includes('apple')) {
    const msg = $('.taskFoot>span', el);
    if (msg) msg.textContent = 'Ketuk apel satu per satu, lalu pilih jawaban.';
  }
  bindTrade(el);
  const speakBtn = $('#speak', el);
  if (!(window.KokoDevice || 'speechSynthesis' in window)) speakBtn.hidden = true;
  const file200 = null; // PAUD/TK disamakan dengan SD menggunakan suara bawaan/Google TTS perangkat agar APK jauh lebih ringan.
  speakBtn.onclick=()=>narrate200(s.tanya+(file200||s.choiceArt?'':' Pilih antara '+s.opsi.join(', ')),file200,0.95,{role:'question',pitch:1.0});
  const openModulHelp220 = () => {
    if (isExamRoute220) return;
    const ko = $('.task .liveKo', el);
    if (ko) {
      setKoMood(ko.parentElement, ko.dataset.mood === 'wave' ? 'happy' : 'wave');
      burst(ko);
    }
    if (typeof speakKokoEncourageModul220 === 'function') speakKokoEncourageModul220();
    window.KokoModulUi220?.openModulForQuestion220?.({
      qid: qid210,
      key,
      href,
      title,
      s,
      grade: grade200,
    });
  };
  const helpBtn = $('#kokoHelp201', el);
  if (helpBtn) helpBtn.onclick = openModulHelp220;
  if(lab200)$('#tryLab200',el).onclick=()=>openMini200(lab200,s.tanya,{attempted:prev!==undefined});
  if(case200)$$('.case200 details',el).forEach((card,k)=>card.ontoggle=()=>{
    if(!card.isConnected)return;
    state.clues??={};state.clues[i]??={};state.clues[i][k]=card.open;
  });
  if (!isExamRoute220) {
    $$('.task .liveKo',el).forEach(ko=>{
      ko.removeAttribute('aria-hidden');ko.tabIndex=0;ko.setAttribute('role','button');ko.setAttribute('aria-label','Bantuan modul belajar');
      ko.onclick=openModulHelp220;
      ko.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();ko.click()}};
    });
  }
  const choices = $$('[data-opt]', el);
  choices.forEach((b, j) => {
    if (correct) {
      b.disabled = true;
      if (s.opsi[j] === prev) b.className = 'correct';
    } else if (s.opsi[j] === prev) b.className = 'wrong';
    b.onclick = () => {
      const swapped = $('#trade', el)?.getAttribute('aria-pressed') === 'true';
      const pick = s.opsi[j];
      logChoice(meta, s, s.sourceIndex ?? i, pick === s.kunci, state.first[i] !== undefined);
      if (pick === s.kunci) pulseKoko();
      state.first[i] ??= pick;
      state.chosen[i] = pick;
      const ok = pick === s.kunci;
      if (typeof bgmStinger === 'function') bgmStinger(ok ? 'win' : 'nudge');
      else beep(ok);
      training(el, items, meta, state, done);
      if (swapped) $('#trade', el)?.click();
      if (ok) {
        burst($('.feedback', el));
        focusEl($('#next', el));
      } else {
        focusEl($$('[data-opt]', el)[j]);
        const feed = $('.feedback', el);
        if (feed.getBoundingClientRect().bottom > innerHeight - ($('#dock')?.offsetHeight || 0))
          feed.scrollIntoView({ block: 'nearest' });
      }
    };
  });
  if ($('#show', el))
    $('#show', el).onclick = () => {
      const swapped = $('#trade', el)?.getAttribute('aria-pressed') === 'true';
      state.reveal[i] = true;
      training(el, items, meta, state, done);
      if (swapped) $('#trade', el)?.click();
      focusEl($('#next', el));
    };
  if ($('#next', el))
    $('#next', el).onclick = () => {
      stopVoice();
      state.counted201 ??= {};
      if (!state.counted201[i]) {
        state.counted201[i] = true;
        if (typeof recordWebSolvedQuestion201 === 'function') recordWebSolvedQuestion201();
      }
      if (i + 1 < items.length) {
        state.pos++;
        training(el, items, meta, state, done);
        focusEl($('.question', el));
        return;
      }
      state.finished = true;
      state.result = earn(
        key,
        title,
        href,
        items.filter((q, j) => q.kunci === state.first[j]).length,
        items.length,
      );
      done();
    };
}
function resultBox(el, st, meta, restart) {
  const pct = Math.round((100 * st.benar) / st.total);
  el.innerHTML = `<div class="result">
  ${img(st.stars === 3 ? 'piala' : 'bintang', 'reward')}<h2 tabindex="-1">${pct === 100 ? 'Semua benar!' : 'Latihan selesai!'}</h2>
  ${stars(st.stars)}<p><b>${st.benar} dari ${st.total}</b> benar pada pilihan pertama.</p>
  <p>${pct === 100 ? 'Kamu siap menjelajahi topik lain.' : 'Baca kembali petunjuknya, lalu coba lagi saat siap.'} Nilai terbaikmu ditampilkan di Progres.</p>
  ${rewardSummary(st.added)}<div class="actions"><button class="btn primary" id="again">${ico('rotate-ccw')} Coba lagi</button>${link('progres', 'Progres', 'trophy', 'soft')}</div>
 </div>`;
  $('#again', el).onclick = restart;
  focusEl($('h2', el));
  if (pct === 100) burst($('.result', el));
  if (st.stars > 0 && typeof bgmStinger === 'function') bgmStinger('fanfare');
}
function standalone(items, meta, prev) {
  page(meta.title, '', '<div id="practice" class="sheet workspace"></div>', prev, 'narrow');
  const el = $('#practice');
  const run = () => {
    const st = session();
    training(el, items, meta, st, () => resultBox(el, st.result, meta, run));
  };
  run();
}
export function activity(id, i) {
  const t = KELAS_TK.find((k) => k.id === id);
  if (!t || !t.aktivitas[i]) return missing();
  const meta = { key: 'PAUD-' + id + i, title: t.aktivitas[i], href: `main/${id}/${i}` };
  write('bk_last', { href: '#/' + meta.href, title: t.jenjang + ' · ' + meta.title });
  standalone(preschool[id][i], meta, back('kelas/0/' + id, t.jenjang));
}
export function quick() {
  const g = location.hash.split('/')[2];
  const n = /^[0-9]$/.test(g) ? Number(g) : profile().kelas;
  const items = quizItems(n);
  standalone(
    items,
    { key: 'kuis-' + n, title: 'Kuis cepat · ' + label(n), href: 'kuis/' + n },
    back('', 'Beranda'),
  );
  const front = $('#practice');
  front.insertAdjacentHTML(
    'beforebegin',
    `<p class="helper">Ubah kelas kuis lewat <button class="textBtn" id="change">Profil</button>.</p>`,
  );
  $('#change').onclick = () => $('#profile').click();
}
function quizItems(n) {
  return n === 0
    ? preschool.tunas[0]
    : n === 3
      ? [MAPEL_MODUL.matematika.bab[2].soal[0], specific(3).soal[0], MAPEL_MODUL.ipas.bab[0].soal[0]]
      : (specific(n) || specific(3)).soal;
}

function example(el, key, bab) {
  const row = practiceExamples[key];
  const challenge = bab.soal[0];
  const [question, a, b, tip] = row || [
    challenge.tanya,
    challenge.kunci,
    challenge.opsi.find((o) => o !== challenge.kunci),
    challenge.langkah.join(' '),
  ];
  const reversed = question.length % 2 === 1;
  el.innerHTML = `<h2>Bandingkan dua jawaban</h2><p>${esc(question)}</p>${challenge.art && !row ? challenge.art : ''}
 <div class="answers">${(reversed ? [b, a] : [a, b]).map((o) => `<button>${esc(o)}</button>`).join('')}</div><div role="status" id="peek"></div>`;
  $$('.answers button', el).forEach(
    (btn) =>
      (btn.onclick = () => {
        const ok = btn.textContent === a;
        $$('.answers button', el).forEach((o) => (o.className = ''));
        btn.className = ok ? 'correct' : 'wrong';
        $('#peek', el).innerHTML = banner(ok, tip.replace(/<[^>]*>/g, ''));
        beep(ok);
      }),
  );
}
export function lesson(n, key, i) {
  if (n === 0 && key === 'matematika' && i === 0) return activity('tunas', 0);
  const item = grades.find((g) => g.kelas === n);
  const mod = Object.hasOwn(MAPEL_MODUL, key) && MAPEL_MODUL[key],
    bab = mod?.bab?.[i];
  if (
    !item?.mapel.map(slugMapel).includes(key) ||
    !bab ||
    (bab.kelas && bab.kelas !== n) ||
    (bab.minKelas && n < bab.minKelas) ||
    (bab.maxKelas && n > bab.maxKelas)
  )
    return missing();
  const lab = labFor(key, i, bab),
    meta = {
      key: `K${n}-${key}-${i}`,
      title: label(n) + ' · ' + bab.judul,
      href: `bab/${n}/${key}/${i}`,
    };
  let state = session();
  const labels = [
    ['ringkas', 'book-open', 'Ringkasan'],
    ['lab', lab ? 'flask-conical' : 'lightbulb', lab ? 'Coba lab' : 'Contoh'],
    ['misi', 'pencil-line', 'Latihan'],
    ['rapor', 'trophy', 'Rapor'],
  ];
  page(
    bab.judul,
    '',
    `<div class="tabs" aria-label="Bagian belajar">${labels.map(([id, icon, title]) => `<button data-ws="${id}">${ico(icon, 19)}${title}</button>`).join('')}</div><article class="sheet workspace" id="panel"></article><section class="forPrint"><h2>${label(n)} · ${mod.nama}</h2><p>Nama ___________________________</p>${bab.soal.map((s, j) => `<div>${j + 1}. ${esc(s.tanya)} ${s.art || ''}<p>${s.opsi.map(esc).join(' / ')}</p></div>`).join('')}</section>`,
    back('kelas/' + n, label(n) + ' · ' + mod.nama),
    'narrow',
  );
  const el = $('#panel');
  write('bk_last', { href: '#/' + meta.href, title: meta.title });
  function show(tab) {
    stopVoice();
    globalThis.KokoLabLogic210?.destroyLessonLabs210?.();
    $$('[data-ws]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ws === tab));
    el.innerHTML = '';
    if (tab === 'ringkas') {
      if (
        window.KokoModulUi220?.renderLessonRingkas220?.(el, {
          n,
          key,
          i,
          bab,
          lab,
          onStartMisi: () => show('misi'),
          onOpenLab: () => show('lab'),
        })
      ) {
        return;
      }
      el.innerHTML = `<h2>Inti materi</h2><ul>${bab.ringkas.map((t) => `<li>${t}</li>`).join('')}</ul>
    <aside>${koko()}<span><strong>Tips Koko</strong><br>${bab.tips}</span></aside>
    <div class="actions"><button class="btn primary" id="goMisi">Mulai latihan ${ico('arrow-right', 19)}</button><button class="btn soft" id="goLab">${lab ? 'Buka lab' : 'Coba contoh'}</button><button class="textBtn" id="print">${ico('printer', 19)} Cetak soal</button></div>`;
      $('#print').onclick = async () => {
        if (window.KokoDevice?.print) {
          try {
            await window.KokoDevice.print('Lembar-Soal-Bintang-Kelas');
          } catch {
            toast('Layanan cetak belum tersedia di perangkat ini.');
          }
        } else {
          window.print();
        }
      };
      $('#goMisi').onclick = () => show('misi');
      $('#goLab').onclick = () => show('lab');
    } else if (tab === 'lab') {
      if (lab && globalThis.KokoLabLogic210?.mountLabInLesson210?.(el, lab, n)) {
        // Menggunakan Laboratorium Koko 2.1
      } else if (lab === 'gerhana') mountGerhanaLab(el);
      else if (lab === 'pecahan') mountPecahanLab(el);
      else if (lab === 'blok') mountBlokLab(el, n === 2 ? 35 : 235);
      else if (lab === 'jam') mountJamLab(el);
      else if (lab === 'listrik') mountListrikLab(el);
      else if (lab === 'magnet') mountMagnetLab(el);
      else example(el, key + '-' + i, bab);
    } else if (tab === 'misi') {
      if (state.finished) state = session();
      training(el, bab.soal, meta, state, () => show('rapor'));
    } else {
      const st = state.result || prog()[meta.key];
      if (st)
        resultBox(el, st, meta, () => {
          state = session();
          show('misi');
        });
      else {
        el.innerHTML = `<div class="result">${koko('mini', 85)}<h2>Belum ada hasil</h2><p>Selesaikan latihan untuk mengumpulkan bintang.</p><button class="btn primary" id="start">Ke latihan</button></div>`;
        $('#start').onclick = () => show('misi');
      }
    }
  }
  $$('[data-ws]').forEach((b) => (b.onclick = () => show(b.dataset.ws)));
  show('ringkas');
}

const examPacks = () => {
  const math = MAPEL_MODUL.matematika.bab,
    ipas = MAPEL_MODUL.ipas.bab,
    bindo = MAPEL_MODUL['bahasa-indonesia'].bab;
  return [
    // STS (8 soal): Matematika dasar + IPAS + Bahasa Indonesia kelas 3–4
    [
      specific(3).soal[0],
      specific(3).soal[2],
      math[0].soal[0],
      math[0].soal[3],
      math[2].soal[0],
      ipas[4].soal[1],
      bindo[0].soal[1],
      bindo[1].soal[0],
    ],
    // SAS (9 soal): Campuran Matematika, IPAS, dan Bahasa Indonesia kelas 4–6
    [
      specific(4).soal[0],
      specific(5).soal[2],
      math[1].soal[4],
      math[4].soal[2],
      math[5].soal[3],
      math[6].soal[4],
      ipas[5].soal[3],
      ipas[6].soal[2],
      bindo[3].soal[1],
    ],
    // TKA (9 soal): Numerasi & Literasi Kritis HOTS kelas 6 SD dan kelas 9 SMP
    [
      specific(6).soal[2],
      math[3].soal[0],
      math[7].soal[3],
      specific(7).soal[2],
      specific(8).soal[3],
      math[9].soal[4],
      math[10].soal[2],
      bindo[5].soal[1],
      bindo[5].soal[2],
    ],
  ];
};
let clockId;
export function stopExam() {
  clearInterval(clockId);
  clockId = null;
}
const EXAM_TYPE_LABELS_202 = {
  pg: 'PG Sederhana',
  bs: 'Benar / Salah',
  isian: 'Isian Singkat',
  mcma: 'PGK MCMA',
  kategori: 'PGK Kategori',
};
const fmtDecId202 = (v) =>
  Number.isInteger(v)
    ? String(v)
    : Number(v.toFixed(2)).toLocaleString('id-ID', { maximumFractionDigits: 2 });
const normText202 = (v) =>
  String(v ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.,;]+$/, '');
function isExamAnswered202(q, ans) {
  if (q.type === 'mcma') return Array.isArray(ans) && ans.length > 0;
  if (q.type === 'kategori')
    return Array.isArray(ans) && q.pernyataan.every((_, r) => Boolean(ans[r]));
  if (q.type === 'isian') return typeof ans === 'string' && ans.trim().length > 0;
  return typeof ans === 'string' && ans.length > 0;
}
function isExamPartial202(q, ans) {
  if (q.type === 'kategori' && Array.isArray(ans)) {
    const done = q.pernyataan.filter((_, r) => Boolean(ans[r])).length;
    return done > 0 && done < q.pernyataan.length;
  }
  return false;
}
function scoreExamItem202(q, ans) {
  const type = q.type || 'pg';
  if (type === 'pg' || type === 'bs') {
    const ok = ans === q.kunci;
    return { frac: ok ? 1 : 0, status: !ans ? 'empty' : ok ? 'ok' : 'wrong' };
  }
  if (type === 'isian') {
    const clean = normText202(ans);
    if (!clean) return { frac: 0, status: 'empty' };
    const accepted = [q.kunci, ...(q.terima || [])].map(normText202);
    const ok = accepted.includes(clean);
    return { frac: ok ? 1 : 0, status: ok ? 'ok' : 'wrong' };
  }
  if (type === 'mcma') {
    const picked = Array.isArray(ans) ? [...new Set(ans)] : [];
    if (!picked.length) return { frac: 0, status: 'empty' };
    const keys = new Set(q.kunci);
    const right = picked.filter((v) => keys.has(v)).length;
    const wrong = picked.length - right;
    const distractorCount = Math.max(1, q.opsi.length - keys.size);
    const frac =
      wrong === 0
        ? right / keys.size
        : Math.max(0, right / keys.size - wrong / distractorCount);
    return {
      frac,
      status: frac >= 0.999 ? 'ok' : frac > 0 ? 'partial' : 'wrong',
    };
  }
  if (type === 'kategori') {
    const arr = Array.isArray(ans) ? ans : [];
    const totalRows = q.pernyataan.length;
    const answeredRows = q.pernyataan.filter((_, r) => Boolean(arr[r])).length;
    if (!answeredRows) return { frac: 0, status: 'empty' };
    const rightRows = q.pernyataan.filter((st, r) => arr[r] === st.kunci).length;
    const frac = rightRows / totalRows;
    return {
      frac,
      status: frac >= 0.999 ? 'ok' : frac > 0 ? 'partial' : 'wrong',
    };
  }
  return { frac: 0, status: 'empty' };
}
function summarizePackTypes202(soal) {
  const counts = {};
  for (const q of soal) {
    const t = q.type || 'pg';
    counts[t] = (counts[t] || 0) + 1;
  }
  const order = ['pg', 'mcma', 'kategori', 'isian', 'bs'];
  return order
    .filter((t) => counts[t])
    .map((t) => `${counts[t]} ${EXAM_TYPE_LABELS_202[t]}`)
    .join(' · ');
}
function renderExamStimulus202(html) {
  if (!html) return '';
  return `<div class="exStim202">${html.replace(/<table\b([^>]*)>([\s\S]*?)<\/table>/gi, '<div class="exTblWrap202"><table$1>$2</table></div>')}</div>`;
}
function renderExamControl202(q, ans) {
  const t = q.type || 'pg';
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  if (t === 'pg') {
    return `<div class="exOpts202" role="radiogroup" aria-label="Pilihan jawaban">${q.opsi
      .map(
        (opt, k) =>
          `<button type="button" class="exOptBtn202 ${ans === opt ? 'isPicked' : ''}" data-opt="${k}" role="radio" aria-checked="${ans === opt}"><span class="exOptKey202">${letters[k] || k + 1}</span><span class="exOptTxt202">${esc(opt)}</span></button>`,
      )
      .join('')}</div>`;
  }
  if (t === 'bs') {
    return `<div class="exBsGrid202" role="radiogroup" aria-label="Pilihan Benar atau Salah">${q.opsi
      .map(
        (opt, k) =>
          `<button type="button" class="exBsBtn202 ${ans === opt ? 'isPicked' : ''}" data-opt="${k}" role="radio" aria-checked="${ans === opt}">${ico(opt === 'Benar' ? 'check' : 'x', 18)}<span>${esc(opt)}</span></button>`,
      )
      .join('')}</div>`;
  }
  if (t === 'isian') {
    return `<div class="exIsianWrap202"><label for="exIsianInput202">Jawaban singkat</label><input id="exIsianInput202" class="exIsian202" type="text" autocomplete="off" spellcheck="false" placeholder="${esc(q.placeholder || 'Tulis jawaban singkat')}" value="${esc(typeof ans === 'string' ? ans : '')}" /></div>`;
  }
  if (t === 'mcma') {
    const picked = new Set(Array.isArray(ans) ? ans : []);
    return `<p class="exHint202">${ico('list-checks', 17)} Pilih <b>lebih dari satu</b> jawaban yang benar.</p><div class="exOpts202" role="group" aria-label="Pilihan ganda kompleks">${q.opsi
      .map((opt, k) => {
        const on = picked.has(opt);
        return `<button type="button" class="exOptBtn202 isMulti ${on ? 'isPicked' : ''}" data-mcma="${k}" role="checkbox" aria-checked="${on}"><span class="exCheckBox202" aria-hidden="true">${on ? ico('check', 15) : ''}</span><span class="exOptTxt202">${esc(opt)}</span></button>`;
      })
      .join('')}</div>`;
  }
  if (t === 'kategori') {
    const arr = Array.isArray(ans) ? ans : [];
    const [lblA, lblB] = q.labelKategori || ['Benar', 'Salah'];
    return `<p class="exHint202">${ico('list-checks', 17)} Tentukan <b>${esc(lblA)}</b> atau <b>${esc(lblB)}</b> pada setiap pernyataan.</p><div class="exKatList202">${q.pernyataan
      .map(
        (st, r) =>
          `<div class="exKatRow202"><p class="exKatText202"><b>${r + 1}.</b> ${esc(st.teks)}</p><div class="exKatBtns202" role="radiogroup" aria-label="Pernyataan ${r + 1}">${[lblA, lblB]
            .map(
              (lbl) =>
                `<button type="button" class="exKatBtn202 ${arr[r] === lbl ? 'isPicked' : ''}" data-kat-row="${r}" data-kat-val="${esc(lbl)}" role="radio" aria-checked="${arr[r] === lbl}">${esc(lbl)}</button>`,
            )
            .join('')}</div></div>`,
      )
      .join('')}</div>`;
  }
  return '';
}
function formatExamReviewAnswer202(q, ans) {
  const t = q.type || 'pg';
  if (t === 'mcma') {
    const picked = Array.isArray(ans) && ans.length ? ans.join(' • ') : 'kosong';
    return `<p><b>Jawabanmu:</b> ${esc(picked)}</p><p><b>Kunci:</b> ${esc(q.kunci.join(' • '))}</p>`;
  }
  if (t === 'kategori') {
    const arr = Array.isArray(ans) ? ans : [];
    return `<div class="exRevKat202">${q.pernyataan
      .map((st, r) => {
        const you = arr[r] || 'kosong';
        const ok = you === st.kunci;
        return `<div class="exRevKatRow202 ${ok ? 'isOk' : 'isBad'}"><span><b>${r + 1}.</b> ${esc(st.teks)}</span><small>Jawabanmu: <b>${esc(you)}</b> · Kunci: <b>${esc(st.kunci)}</b></small></div>`;
      })
      .join('')}</div>`;
  }
  return `<p><b>Jawabanmu:</b> ${esc(ans && String(ans).trim() ? ans : 'kosong')}</p><p><b>Kunci:</b> ${esc(q.kunci)}</p>`;
}
function classChaptersFor202(grade, mapelKey) {
  const n = Number(grade);
  const modKey = mapelKey === 'ipa' ? 'ipas' : mapelKey;
  const mod = Object.hasOwn(MAPEL_MODUL, modKey) ? MAPEL_MODUL[modKey] : null;
  if (!mod || !Number.isInteger(n) || n < 1 || n > 9) return [];
  const list = [];
  const seen = new Set();
  if (modKey === 'matematika') {
    const idx = mainIndex + n - 1;
    const feat = mod.bab[idx];
    if (feat) {
      const k = `K${n}-matematika-${idx}`;
      seen.add(k);
      list.push({ key: k, href: `bab/${n}/matematika/${idx}`, judul: feat.judul, mapel: mod.nama });
    }
  }
  mod.bab.forEach((b, j) => {
    if (
      b.draf ||
      b.kelas ||
      (b.pemula && n > 2) ||
      (b.minKelas && n < b.minKelas) ||
      (b.maxKelas && n > b.maxKelas)
    )
      return;
    const k = `K${n}-${modKey}-${j}`;
    if (seen.has(k)) return;
    seen.add(k);
    list.push({ key: k, href: `bab/${n}/${modKey}/${j}`, judul: b.judul, mapel: mod.nama });
  });
  return list;
}
function allClassChapters202(grade) {
  const n = Number(grade);
  const item = grades.find((g) => g.kelas === n);
  if (!item) return [];
  const out = [];
  const seen = new Set();
  for (const name of item.mapel) {
    const key = slugMapel(name);
    for (const ch of classChaptersFor202(n, key)) {
      if (seen.has(ch.key)) continue;
      seen.add(ch.key);
      out.push(ch);
    }
  }
  return out;
}
function isChapterDone202(progressMap, chapKey) {
  const rec = progressMap?.[chapKey];
  return Boolean(rec && Number(rec.total) > 0 && Number(rec.stars || 0) >= 1);
}
function examGateStatus202(code, grade, mapelKey, progressMap = prog(), mapelLabel = '') {
  const n = Number(grade);
  const isMaster = typeof activeSlot === 'function' && activeSlot()?.id === 'master-koko';
  const chapters = code === 'TKA' ? allClassChapters202(n) : classChaptersFor202(n, mapelKey);
  const total = chapters.length;
  const doneList = chapters.filter((c) => isChapterDone202(progressMap, c.key));
  const missing = chapters.filter((c) => !isChapterDone202(progressMap, c.key));
  const done = doneList.length;
  const required = code === 'STS' ? Math.ceil(total * 0.5) : total;
  const pct = total ? Math.round((done / total) * 100) : 100;
  const unlocked = isMaster || total === 0 || done >= required;
  const remaining = Math.max(0, required - done);
  const niceMapel = mapelLabel || (mapelKey === 'ipa' ? 'IPA' : MAPEL_MODUL[mapelKey]?.nama || mapelKey);
  const ruleText =
    code === 'STS'
      ? `Selesaikan minimal 50% materi ${niceMapel} di ${label(n)} (${required} dari ${total} bab).`
      : code === 'SAS'
        ? `Selesaikan 100% materi ${niceMapel} di ${label(n)} (${total} bab).`
        : `Selesaikan 100% seluruh materi ${label(n)} (${total} bab di semua mata pelajaran).`;
  return {
    unlocked,
    isMaster,
    done,
    total,
    required,
    remaining,
    pct,
    ruleText,
    missing,
  };
}
export function exam(code, gradeArg, subjectArg) {
  stopVoice();
  stopExam();
  const uIdx = UJIAN.findIndex((t) => t.kode === code);
  if (uIdx < 0) {
    const allProg = prog();
    const recentExams = Object.entries(allProg)
      .filter(([k, r]) => /^ujian-[A-Za-z0-9-]+$/.test(k) && r && r.total > 0)
      .sort((a, b) => (b[1].ts || 0) - (a[1].ts || 0))
      .slice(0, 6);
    page(
      'Latihan ujian',
      'Latihan mandiri menyerupai format resmi, bukan soal resmi pemerintah/sekolah.',
      `<div class="exMetaStrip202">
        <span>${ico('volume-x', 16)} Mode sunyi · suara otomatis dibisukan</span>
        <span>${ico('list-checks', 16)} 86 paket · 2.335 soal unik</span>
        <span>${ico('lock', 16)} Terbuka sesuai ketuntasan materi kelas</span>
      </div>
      <div class="columns examCards202">${UJIAN.map((u) => {
        const pills =
          u.kode === 'STS'
            ? ['SD 1–6 & SMP 7–9', 'PG · Isian · B/S', 'Syarat: ≥ 50% materi mapel']
            : u.kode === 'SAS'
              ? ['SD 1–6 & SMP 7–9', '25–35 soal · 75–90 menit', 'Syarat: 100% materi mapel']
              : ['Khusus Kelas 6 & 9', 'PG · MCMA · Kategori', 'Syarat: 100% materi Kelas 6 / 9'];
        return `<article class="sheet pack exCard202 exTone-${u.warna}">
          <div class="exCardTop202"><span class="exCardIco202">${ico(u.ikon, 22)}</span><span class="exCap202">${esc(u.cap)}</span></div>
          <h2>${esc(u.kode)}</h2>
          <b class="exCardSub202">${esc(u.nama)}</b>
          <p>${esc(u.ket)}</p>
          <div class="exPills202">${pills.map((p) => `<span>${esc(p)}</span>`).join('')}</div>
          ${link('ujian/' + u.kode, 'Pilih paket')}
        </article>`;
      }).join('')}</div>
      ${
        recentExams.length
          ? `<section class="sheet exRecent202"><div class="row"><h2>${ico('trophy', 20)} Riwayat ujian terakhir</h2><a href="#/progres" class="more">Semua progres ${ico('chevron-right', 16)}</a></div><div class="exRecentGrid202">${recentExams
              .map(([k, r]) => {
                const href = /^ujian\/[A-Za-z0-9/-]+$/.test(r.href || '') ? r.href : 'ujian';
                return `<a class="exRecentItem202" href="#/${href}"><strong>${esc(r.title || k)}</strong><span>${Number(r.benar)}/${Number(r.total)} ${stars(r.stars)}</span></a>`;
              })
              .join('')}</div></section>`
          : ''
      }`,
    );
    return;
  }

  const uInfo = UJIAN[uIdx];
  const allowedGrades = getExamGrades202(code);
  const rawGrade = Number(gradeArg);
  let curGrade = allowedGrades.includes(rawGrade)
    ? rawGrade
    : code === 'TKA'
      ? profile().kelas >= 7
        ? 9
        : 6
      : Math.max(1, Math.min(9, Number(profile().kelas) || 3));
  let subjects = getExamSubjects202(code, curGrade);
  let curMapel = subjects.some((s) => s.key === subjectArg) ? subjectArg : subjects[0].key;
  let activePack = getExamPack202(code, curGrade, curMapel);

  page(
    uInfo.kode + ' · ' + uInfo.nama,
    'Latihan mandiri menyerupai format resmi, bukan soal resmi pemerintah/sekolah.',
    `<section id="examPicker202" class="sheet exPicker202" aria-label="Pilih jenjang dan mata pelajaran">
      <div class="exPickerHead202">
        <span class="exCardIco202 exTone-${uInfo.warna}">${ico(uInfo.ikon, 20)}</span>
        <div>
          <h2>Pilih jenjang &amp; mata pelajaran</h2>
          <p>${esc(uInfo.kode === 'TKA' ? 'TKA tersedia khusus Kelas 6 SD dan Kelas 9 SMP untuk Matematika dan Bahasa Indonesia.' : 'Pilih kelas dan mapel sesuai struktur semester sekolah.')}</p>
        </div>
      </div>
      <div class="exFilterGrid202">
        <label for="examGrade202">Jenjang / Kelas
          <select id="examGrade202">${allowedGrades.map((g) => `<option value="${g}" ${g === curGrade ? 'selected' : ''}>${label(g)}</option>`).join('')}</select>
        </label>
        <label for="examMapel202">Mata pelajaran
          <select id="examMapel202">${subjects.map((s) => `<option value="${esc(s.key)}" ${s.key === curMapel ? 'selected' : ''}>${esc(s.label)}</option>`).join('')}</select>
        </label>
      </div>
    </section>
    <article id="exam" class="sheet workspace exStage202"></article>`,
    back('ujian', 'Semua jenis ujian'),
    'narrow',
  );

  const el = $('#exam');
  const gSel = $('#examGrade202');
  const mSel = $('#examMapel202');
  const pickerEl = $('#examPicker202');
  if (typeof enhanceSelect202 === 'function') {
    enhanceSelect202(gSel);
    enhanceSelect202(mSel);
  }

  let i = 0,
    deadline = 0,
    answers = [],
    flagged = new Set(),
    durationSec = 0,
    running = false;

  const syncRouteUrl = () => {
    try {
      history.replaceState(null, '', `#/ujian/${code}/${curGrade}/${curMapel}`);
    } catch {}
  };

  const start = () => {
    stopExam();
    stopVoice();
    running = false;
    pickerEl.hidden = false;
    activePack = getExamPack202(code, curGrade, curMapel);
    if (!activePack) {
      el.innerHTML = `<p>Paket belum tersedia untuk pilihan ini.</p>`;
      return;
    }
    i = 0;
    deadline = 0;
    answers = [];
    flagged.clear();
    durationSec = activePack.durasiMenit * 60;
    const allProg = prog();
    const saved = allProg['ujian-' + activePack.id];
    const gate = examGateStatus202(activePack.kode, activePack.kelas, activePack.mapel, allProg, activePack.mapelLabel);
    const bestHtml = saved
      ? `<span class="exBest202">${ico('trophy', 15)} Terbaik: ${Number(saved.benar)}/${Number(saved.total)} (${stars(saved.stars)})</span>`
      : '';
    const gateBoxHtml = gate.unlocked
      ? `<div class="exGateBox202 isReady" id="examGate202" data-unlocked="true">
          <div class="exGateTop202">${ico('circle-check', 19)}<div><b>Siap dikerjakan · Syarat materi terpenuhi</b><p>${esc(gate.isMaster ? 'Profil Master Koko memiliki akses penuh seluruh paket ujian.' : `${gate.done} dari ${gate.total} bab selesai (${gate.pct}%).`)}</p></div></div>
        </div>`
      : `<div class="exGateBox202 isLocked" id="examGate202" data-unlocked="false">
          <div class="exGateTop202">${ico('lock', 20)}<div><b>Ujian masih terkunci</b><p>${esc(gate.ruleText)}</p></div></div>
          <div class="exGateProg202">
            <div class="exGateBar202" role="progressbar" aria-valuemin="0" aria-valuemax="${gate.total}" aria-valuenow="${gate.done}" aria-label="Ketuntasan materi">
              <span style="width:${gate.pct}%"></span>
            </div>
            <small>Tuntas <b>${gate.done}/${gate.total}</b> bab (${gate.pct}%) · butuh <b>${gate.remaining}</b> bab lagi</small>
          </div>
          ${
            gate.missing.length
              ? `<div class="exGateNext202"><small>Mulai selesaikan materi yang belum tuntas:</small><div class="exGateLinks202">${gate.missing
                  .slice(0, 4)
                  .map(
                    (c) =>
                      `<a class="exGateChip202" href="#/${esc(c.href)}">${ico('book-open', 15)}<span>${esc(activePack.kode === 'TKA' ? c.mapel + ' · ' + c.judul : c.judul)}</span>${ico('chevron-right', 15)}</a>`,
                  )
                  .join('')}</div></div>`
              : ''
          }
          <div class="actions"><a class="btn primary" id="goUnlockClass202" href="#/kelas/${activePack.kelas}">${ico('book-open', 18)} Buka materi ${label(activePack.kelas)}</a></div>
        </div>`;

    el.innerHTML = `<div class="exPackHead202">
      <div class="exPackBadges202">
        <span class="exCap202">${esc(activePack.kode)}</span>
        <span class="exQuiet202">${ico('volume-x', 15)} Mode sunyi</span>
        ${gate.unlocked ? '' : `<span class="exLockPill202">${ico('lock', 14)} Terkunci</span>`}
        ${bestHtml}
      </div>
      <h2>${esc(activePack.mapelLabel)} · ${label(activePack.kelas)}</h2>
      <p>${esc(activePack.deskripsi)}</p>
      <div class="exStatsRow202">
        <span>${ico('file-text', 16)} <b>${activePack.soal.length}</b> soal</span>
        <span>${ico('clock', 16)} <b>${activePack.durasiMenit}</b> menit resmi</span>
        <span>${ico('list-checks', 16)} ${esc(summarizePackTypes202(activePack.soal))}</span>
      </div>
    </div>
    ${gateBoxHtml}
    <p class="exStartNote202">${esc(gate.unlocked ? 'Kerjakan dengan tenang. Kamu bisa berpindah nomor dan menandai soal ragu-ragu. Pembahasan lengkap beserta kunci muncul setelah seluruh jawaban dikumpulkan. Jika waktu simulasi habis, jawaban dikumpulkan otomatis.' : 'Setelah ketuntasan materi terpenuhi, kedua mode pengerjaan di bawah akan terbuka otomatis.')}</p>
    <div class="actions exStartBtns202">
      <button type="button" class="btn primary" id="relaxed" ${gate.unlocked ? '' : 'disabled aria-disabled="true"'}>${ico(gate.unlocked ? 'play' : 'lock', 18)} Santai (tanpa timer)</button>
      <button type="button" class="btn soft" id="timed" ${gate.unlocked ? '' : 'disabled aria-disabled="true"'}>${ico(gate.unlocked ? 'clock' : 'lock', 18)} Simulasi waktu resmi (${activePack.durasiMenit} menit)</button>
    </div>`;
    $('#relaxed', el).onclick = () => {
      if (!gate.unlocked) return;
      running = true;
      pickerEl.hidden = true;
      deadline = 0;
      paint();
    };
    $('#timed', el).onclick = () => {
      if (!gate.unlocked) return;
      running = true;
      pickerEl.hidden = true;
      deadline = Date.now() + 1000 * durationSec;
      clockId = setInterval(tick, 500);
      paint();
    };
  };

  function rebuildSubjects() {
    subjects = getExamSubjects202(code, curGrade);
    if (!subjects.some((s) => s.key === curMapel)) curMapel = subjects[0].key;
    mSel.innerHTML = subjects
      .map((s) => `<option value="${esc(s.key)}" ${s.key === curMapel ? 'selected' : ''}>${esc(s.label)}</option>`)
      .join('');
    mSel.dispatchEvent(new Event('change'));
  }

  gSel.addEventListener('change', () => {
    curGrade = Number(gSel.value);
    rebuildSubjects();
    syncRouteUrl();
    if (!running) start();
  });
  mSel.addEventListener('change', () => {
    const next = mSel.value;
    if (next === curMapel && activePack?.id === `${code}-${curGrade}-${curMapel}`) return;
    curMapel = next;
    syncRouteUrl();
    if (!running) start();
  });

  function countAnswered() {
    return activePack.soal.filter((q, idx) => isExamAnswered202(q, answers[idx])).length;
  }

  function syncNavMeta() {
    const cnt = countAnswered();
    const statEl = $('#exCountMeta202', el);
    if (statEl) statEl.textContent = `${cnt} dari ${activePack.soal.length} dijawab · ${flagged.size} ditandai ragu`;
    const numBtn = $(`[data-number="${i}"]`, el);
    if (numBtn) {
      const q = activePack.soal[i];
      const full = isExamAnswered202(q, answers[i]);
      const part = isExamPartial202(q, answers[i]);
      numBtn.className = `round ${flagged.has(i) ? 'marked' : full ? 'answered' : part ? 'partial' : ''}`;
      numBtn.setAttribute(
        'aria-label',
        `Soal ${i + 1}${flagged.has(i) ? ', ragu' : ''}${full ? ', dijawab' : part ? ', sebagian' : ''}`,
      );
    }
  }

  function tick() {
    if (!el.isConnected) {
      stopExam();
      return;
    }
    if (!deadline) return;
    const t = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (!t) return finish(true);
    const timerEl = $('#timer', el);
    if (!timerEl) return;
    const mins = Math.floor(t / 60);
    const secs = t % 60;
    timerEl.textContent = String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
    timerEl.classList.toggle('isUrgent', t <= 300);
  }

  function paint() {
    const items = activePack.soal;
    const s = items[i];
    const t = s.type || 'pg';
    const count = countAnswered();
    el.innerHTML = `<div class="row exRunHead202">
      <div class="exRunMeta202">
        <b>Soal ${i + 1} dari ${items.length}</b>
        <span class="exTypeTag202 exType-${esc(t)}">${esc(EXAM_TYPE_LABELS_202[t] || 'PG')}</span>
      </div>
      <div class="exRunRight202">
        <span class="exQuiet202" title="Mode ujian sunyi tanpa suara soal">${ico('volume-x', 14)} Sunyi</span>
        <span id="timer" class="exTimer202">${deadline ? '' : 'Mode santai'}</span>
      </div>
    </div>
    ${renderExamStimulus202(s.stimulus)}
    <h2 class="question exQuestion202">${esc(s.tanya)}</h2>
    ${s.art || ''}
    ${renderExamControl202(s, answers[i])}
    <div class="row review exReviewBar202">
      <div class="exStepBtns202">
        ${i > 0 ? `<button type="button" class="btn soft" id="prev">${ico('chevron-left', 18)} Sebelumnya</button>` : ''}
        <button type="button" class="textBtn" id="flag" aria-pressed="${flagged.has(i)}">${ico('flag', 18)}${flagged.has(i) ? 'Hapus tanda' : 'Tandai ragu'}</button>
      </div>
      ${i + 1 < items.length ? `<button type="button" class="btn soft" id="forward">Berikutnya ${ico('chevron-right', 18)}</button>` : ''}
    </div>
    <div class="numbers exNumbers202" aria-label="Navigasi nomor soal">${items
      .map((q, k) => {
        const full = isExamAnswered202(q, answers[k]);
        const part = isExamPartial202(q, answers[k]);
        const cls = flagged.has(k) ? 'marked' : full ? 'answered' : part ? 'partial' : '';
        return `<button type="button" class="round ${cls}" data-number="${k}" aria-current="${i === k ? 'step' : 'false'}" aria-label="Soal ${k + 1}${flagged.has(k) ? ', ragu' : ''}${full ? ', dijawab' : part ? ', sebagian' : ''}">${k + 1}</button>`;
      })
      .join('')}</div>
    <div class="row exFootBar202">
      <p id="exCountMeta202">${count} dari ${items.length} dijawab · ${flagged.size} ditandai ragu</p>
      <button type="button" class="btn primary" id="submit">Kumpulkan</button>
    </div>`;

    // Bind PG / BS
    $$('[data-opt]', el).forEach((b, k) => {
      b.onclick = () => {
        answers[i] = s.opsi[k];
        paint();
        focusEl($$('[data-opt]', el)[k]);
      };
    });
    // Bind MCMA
    $$('[data-mcma]', el).forEach((b, k) => {
      b.onclick = () => {
        const val = s.opsi[k];
        const cur = new Set(Array.isArray(answers[i]) ? answers[i] : []);
        if (cur.has(val)) cur.delete(val);
        else cur.add(val);
        answers[i] = [...cur];
        paint();
        focusEl($$('[data-mcma]', el)[k]);
      };
    });
    // Bind Kategori
    $$('[data-kat-row]', el).forEach((b) => {
      b.onclick = () => {
        const row = Number(b.dataset.katRow);
        const val = b.dataset.katVal;
        if (!Array.isArray(answers[i])) answers[i] = [];
        answers[i][row] = val;
        paint();
        const same = $(`[data-kat-row="${row}"][data-kat-val="${val.replace(/"/g, '\\"')}"]`, el);
        focusEl(same);
      };
    });
    // Bind Isian (live tanpa merusak fokus ketik)
    const isianInput = $('#exIsianInput202', el);
    if (isianInput) {
      isianInput.addEventListener('input', () => {
        answers[i] = isianInput.value;
        syncNavMeta();
      });
    }
    // Bind navigasi nomor
    $$('[data-number]', el).forEach((b, k) => {
      b.onclick = () => {
        i = k;
        paint();
        focusEl($$('[data-number]', el)[k]);
      };
    });
    $('#flag', el).onclick = () => {
      if (flagged.has(i)) flagged.delete(i);
      else flagged.add(i);
      paint();
      focusEl($('#flag', el));
    };
    if ($('#prev', el))
      $('#prev', el).onclick = () => {
        i--;
        paint();
      };
    if ($('#forward', el))
      $('#forward', el).onclick = () => {
        i++;
        paint();
      };
    $('#submit', el).onclick = () => {
      const doneCnt = countAnswered();
      if (doneCnt < items.length || flagged.size) {
        if (
          !confirm(
            `Masih ada ${items.length - doneCnt} soal belum lengkap dan ${flagged.size} tanda ragu. Kumpulkan sekarang?`,
          )
        )
          return;
      }
      finish(false);
    };
    tick();
  }

  function finish(timeout) {
    stopExam();
    stopVoice();
    deadline = 0;
    running = false;
    pickerEl.hidden = false;
    const items = activePack.soal;
    const packKey = 'ujian-' + activePack.id;
    const packHref = `ujian/${activePack.kode}/${activePack.kelas}/${activePack.mapel}`;
    const title = `${activePack.kode} · ${activePack.mapelLabel} · ${label(activePack.kelas)}`;
    let rawPoints = 0;
    const perType = {};
    const details = items.map((q, j) => {
      const res = scoreExamItem202(q, answers[j]);
      rawPoints += res.frac;
      const t = q.type || 'pg';
      if (!perType[t]) perType[t] = { pts: 0, total: 0 };
      perType[t].pts += res.frac;
      perType[t].total += 1;
      if (t === 'pg' || t === 'bs') {
        logChoice({ title, href: packHref, grade: activePack.kelas }, q, j, res.frac >= 0.999);
      }
      return { q, ans: answers[j], res };
    });
    const total = items.length;
    const intBenar = Math.max(0, Math.min(total, Math.round(rawPoints)));
    const nilai = Math.round((rawPoints / total) * 100);
    const st = earn(packKey, title, packHref, intBenar, total);
    const typeChips = ['pg', 'mcma', 'kategori', 'isian', 'bs']
      .filter((t) => perType[t])
      .map(
        (t) =>
          `<span class="exScoreChip202"><b>${esc(EXAM_TYPE_LABELS_202[t])}</b> ${fmtDecId202(perType[t].pts)}/${perType[t].total}</span>`,
      )
      .join('');
    const roundedNote =
      Math.abs(rawPoints - intBenar) > 0.001
        ? `<p class="exRoundNote202">Skor parsial total: <b>${fmtDecId202(rawPoints)}/${total}</b> (disimpan bulat <b>${intBenar}/${total}</b> di rapor agar kompatibel dengan cadangan file profil).</p>`
        : '';

    el.innerHTML = `<div class="exResultHead202">
      <h2 tabindex="-1">${timeout ? 'Waktu habis. ' : ''}Nilai ${nilai} · ${fmtDecId202(rawPoints)} dari ${total}</h2>
      ${stars(st.stars)}
      ${rewardSummary(st.added)}
      ${roundedNote}
      <div class="exScoreChips202">${typeChips}</div>
      <p class="exHonest202">Latihan mandiri menyerupai format resmi, bukan soal resmi pemerintah/sekolah.</p>
    </div>
    <div class="exReviewList202">${details
      .map(({ q, ans, res }, k) => {
        const badgeLabel =
          res.status === 'ok'
            ? 'Benar'
            : res.status === 'partial'
              ? 'Sebagian'
              : res.status === 'empty'
                ? 'Kosong'
                : 'Belum tepat';
        return `<details class="guide exRevCard202 exSt-${res.status}">
          <summary><span class="exRevSum202"><b>${k + 1}.</b> <span class="exRevTag202">${esc(badgeLabel)} · +${fmtDecId202(res.frac)}</span> ${esc(q.tanya)}</span>${ico('chevron-down', 18)}</summary>
          ${renderExamStimulus202(q.stimulus)}
          ${formatExamReviewAnswer202(q, ans)}
          ${steps(q)}
        </details>`;
      })
      .join('')}</div>
    <div class="actions">
      <button id="redo" type="button" class="btn primary">${ico('rotate-ccw', 18)} Coba lagi</button>
      ${link('ujian', 'Ganti jenis ujian', 'list-checks', 'soft')}
      ${link('progres', 'Progres', 'trophy', 'soft')}
    </div>`;
    $('#redo', el).onclick = start;
    focusEl($('h2', el));
  }

  start();
}
function oldMeta(key) {
  const m = key.match(/^K(\d)-([a-z-]+)-(\d+)$/);
  if (!m) return { title: 'Latihan sebelumnya', href: 'kelas' };
  return {
    title: label(Number(m[1])) + ' · ' + (MAPEL_MODUL[m[2]]?.bab?.[m[3]]?.judul || 'Latihan'),
    href: `bab/${m[1]}/${m[2]}/${m[3]}`,
  };
}
export function progress() {
  const all = prog(),
    list = Object.entries(all)
      .filter(([, s]) => s && s.total > 0)
      .sort((a, b) => b[1].ts - a[1].ts);
  const total = list.reduce((sum, [, s]) => sum + Number(s.stars), 0);
  page(
    'Progres belajar',
    'Nilai terbaik di perangkat ini, diurutkan dari latihan terakhir.',
    list.length
      ? `<div class="featureLesson">${img('piala')}<span><b>${total} bintang di rapor</b><small>Dari ${list.length} latihan</small></span></div>
   ${rewardSummary(0)}<div class="sheet history">${list
     .map(([key, s], idx) => {
       const old = oldMeta(key);
       const href = /^[a-z0-9A-Z/-]+$/.test(s.href || '') ? s.href : old.href;
       return `<div class="score"><a href="#/${href}"><strong>${esc(scoreTitle(href, s.title || old.title))}</strong><span>${Number(s.benar)}/${Number(s.total)} ${stars(s.stars)}</span></a><button class="round erase" data-clear="${idx}" title="Hapus nilai" aria-label="Hapus nilai ${esc(scoreTitle(href, s.title || old.title))}">${ico('trash-2', 18)}</button></div>`;
     })
     .join('')}</div>${link('kelas', 'Belajar lagi')}`
      : `<div class="sheet result">${img('piala', 'reward')}<h2>Bintang pertamamu menunggu!</h2><p>Selesaikan satu latihan untuk melihat nilai dan bintang di sini.</p>${link('kuis', 'Coba kuis', 'play')}</div>`,
    back('', 'Beranda'),
    'narrow',
  );
  $('#app h1').insertAdjacentHTML('afterend','<a class="albumLink" href="#/medali">'+ico('award',21)+' Album medali · '+medalsCount(selectedGrade())+'/'+looks.length+'</a>');
  const badges = typeof evaluateBadges === 'function' ? evaluateBadges() : [];
  const badgeHtml = badges.length
    ? `<section class="sheet badgeShelf"><div class="row"><h2>${ico('award', 22)} Lencana Pencapaian (${badges.filter((b) => b.unlocked).length}/${badges.length})</h2><button type="button" class="btn soft" id="openParentPdf">${ico('file-text', 18)} Rapor PDF A4</button></div><div class="badgeGrid">${badges.map((b) => `<div class="badgeCard ${b.unlocked ? 'on' : ''}">${b.art ? img(b.art) : ico(b.ikon || 'star', 24)}<div><b>${esc(b.nama)}</b><small>${esc(b.syarat)}</small></div></div>`).join('')}</div></section>`
    : '';
  $('#app h1').insertAdjacentHTML('afterend', coachReport() + badgeHtml);
  if ($('#openParentPdf')) $('#openParentPdf').onclick = () => guardAction(openParentDashboard);
  $$('[data-clear]').forEach(
    (btn, idx) =>
      (btn.onclick = () =>
        guardAction(() => {
          if (
            !confirm(
              'Hapus nilai dari rapor? Saldo, kostum dan riwayat saran Koko tetap tersimpan. Nilai ini tidak bisa dikembalikan.',
            )
          )
            return;
          delete all[list[idx][0]];
          write('bk_progres_v1', all);
          progress();
        })),
  );
}
