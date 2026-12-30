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
function renderClassFilter201(defaultGrade) {
  const g = Number.isInteger(defaultGrade) && defaultGrade >= 0 && defaultGrade <= 9 ? defaultGrade : profile().kelas ?? 3;
  return `<section class="sheet filterPractice201" aria-label="Latihan per jenjang dan mata pelajaran">
    <div class="filterHead201">${ico('list-checks', 22)}<div><h2>Latihan sesuai jenjang &amp; mapel</h2><p>Pilih kelas dan mata pelajaran, lalu langsung mulai berlatih.</p></div></div>
    <div class="filterGrid201">
      <label>Jenjang / Kelas<select id="filterGrade201">${Array.from({ length: 10 }, (_, k) => `<option value="${k}" ${k === g ? 'selected' : ''}>${label(k)}</option>`).join('')}</select></label>
      <label>Mata pelajaran<select id="filterMapel201">${SUBJECT_FILTER_201.map((s) => `<option value="${s.key}">${esc(s.label)}</option>`).join('')}</select></label>
    </div>
    <div class="filterFoot201">
      <small id="filterCount201"></small>
      <button type="button" class="btn primary" id="startFiltered201">${ico('play', 18)} Mulai Latihan</button>
    </div>
  </section>`;
}
function bindClassFilter201() {
  const gSel = $('#filterGrade201');
  const mSel = $('#filterMapel201');
  const cnt = $('#filterCount201');
  const btn = $('#startFiltered201');
  if (!gSel || !mSel || !btn) return;
  const sync = () => {
    const g = Number(gSel.value);
    const total = subjectPool201(g, mSel.value).length;
    if (cnt) cnt.textContent = total + ' soal tersedia · paket 10 soal acak';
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
  const info = SUBJECT_FILTER_201.find((s) => s.key === subjectKey);
  if (!Number.isInteger(g) || g < 0 || g > 9 || !info) return missing();
  const pool = subjectPool201(g, subjectKey);
  if (!pool.length) return missing();
  const pickPack = () => {
    const arr = pool.slice();
    for (let j = arr.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [arr[j], arr[k]] = [arr[k], arr[j]];
    }
    return arr.slice(0, Math.min(10, arr.length));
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
    page(
      stage?.jenjang || 'PAUD & TK',
      'Pilih satu permainan. Ajak pendamping untuk membaca bersama.',
      `${renderClassFilter201(0)}<div class="columns ${stage ? 'single' : ''}">${KELAS_TK.filter((t) => !stage || t === stage)
        .map(
          (t, i) =>
            `<section class="sheet subject"><h2>${img(['abc', 'planet', 'bintang'][i])} ${t.jenjang} · ${t.usia}</h2>${t.aktivitas.map((a, j) => listLink('main/' + t.id + '/' + j, a, history['PAUD-' + t.id + j])).join('')}</section>`,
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
const answerButtons = (s, pick, examMode = false) =>
  `<div role="group" aria-label="Pilih jawaban" class="answers ${s.opsi.length === 3 ? 'three' : ''}">${s.opsi.map((o, i) => `<button data-opt="${i}" data-size="${o.length > 10 ? 'long' : 'short'}" ${pick === o ? 'class="selected"' : ''} aria-pressed="${pick === o}" aria-label="${esc(o)}">${s.choiceArt ? s.choiceArt(o) : esc(o)}${pick === o && examMode ? ico('check', 18) : ''}</button>`).join('')}</div>`;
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
  const case200=detectiveCases[key+'#'+(index200+1)];
  const lab200=labMatch200(s,grade200,case200);
  const feedback =
    prev === undefined
      ? ''
      : correct
        ? banner(true, 'Lihat cara menemukan jawabannya.') + steps(s)
        : banner(false, s.jebakan?.[prev] || s.hint || s.langkah[0].replace(/<[^>]*>/g, '')) +
          (revealed
            ? `<p class="solution">Jawaban yang tepat adalah <b>${esc(s.kunci)}</b>.</p>${steps(s)}`
            : '');
  el.innerHTML = `<div class="task ${s.art || s.choiceArt ? 'visual' : ''}">
  <div class="row taskHead"><strong>${prev===undefined ? liveKoko(wallet().active.id,'think',46) : ''}Soal ${i + 1} dari ${items.length}</strong><button id="speak" class="textBtn">${ico('volume-2', 19)} Dengarkan</button></div>
  ${meter(i, items.length)}
  ${meta.tier === 0 && prev === undefined ? `<div class="coachHint">${kokoFace('think', 42)}<span>${esc(s.hint || s.langkah[0].replace(/<[^>]+>/g, ''))}</span></div>` : ''}
  <h2 tabindex="-1" class="question">${esc(s.tanya)}</h2>
  ${case200?caseBoard200(case200,state,i):''}
  ${lab200?`<div class="try200"><button type="button" id="tryLab200">${ico('flask-conical',19)} Uji di Lab</button><span>${esc(lab200.judul.replace(/^Lab /,''))}</span></div>`:''}
  ${s === MAPEL_MODUL.matematika.bab[2].soal[0] ? placeTool() : s.art || ''}${answerButtons(s, prev)}
  <div role="status" class="feedbackBox">${feedback}</div>
  <div class="taskFoot">
   ${prev === undefined ? `<span>${ico('lightbulb', 18)} Pilih satu jawaban.</span>` : ''}
   ${!correct && prev !== undefined && !revealed ? `<button class="textBtn" id="show">${ico('eye', 19)} Lihat pembahasan</button>` : ''}
   <button type="button" class="textBtn" id="kokoHelp201">${ico('sparkles', 18)} Bantuan Koko</button>
   ${correct || revealed ? `<button class="btn primary" id="next">${i === items.length - 1 ? 'Lihat hasil' : 'Soal berikutnya'} ${ico('arrow-right')}</button>` : ''}
  </div></div>`;
  if (s.art?.includes('apple')) {
    const msg = $('.taskFoot>span', el);
    if (msg) msg.textContent = 'Ketuk apel satu per satu, lalu pilih jawaban.';
  }
  bindTrade(el);
  const speakBtn = $('#speak', el);
  if (!(window.KokoDevice || 'speechSynthesis' in window)) speakBtn.hidden = true;
  const file200=index200>=0&&grade200===0?'paud-'+key+'-'+(index200+1)+'.m4a':null;
  speakBtn.onclick=()=>narrate200(s.tanya+(file200||s.choiceArt?'':' Pilih antara '+s.opsi.join(', ')),file200,0.95,{role:'question',pitch:1.0});
  const hintSpeechText = s.hint || s.langkah?.[0]?.replace(/<[^>]+>/g, '') || '';
  const helpBtn = $('#kokoHelp201', el);
  if (helpBtn) {
    helpBtn.onclick = () => {
      const ko = $('.task .liveKo', el);
      if (ko) {
        setKoMood(ko.parentElement, ko.dataset.mood === 'wave' ? 'happy' : 'wave');
        burst(ko);
      }
      speakKokoHelp201(hintSpeechText);
    };
  }
  if(lab200)$('#tryLab200',el).onclick=()=>openMini200(lab200,s.tanya);
  if(case200)$$('.case200 details',el).forEach((card,k)=>card.ontoggle=()=>{
    if(!card.isConnected)return;
    state.clues??={};state.clues[i]??={};state.clues[i][k]=card.open;
  });
  $$('.task .liveKo',el).forEach(ko=>{
    ko.removeAttribute('aria-hidden');ko.tabIndex=0;ko.setAttribute('role','button');ko.setAttribute('aria-label','Bantuan Koko');
    ko.onclick=()=>{setKoMood(ko.parentElement,ko.dataset.mood==='wave'?'happy':'wave');burst(ko);speakKokoHelp201(hintSpeechText)};
    ko.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();ko.click()}};
  });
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
    $$('[data-ws]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ws === tab));
    el.innerHTML = '';
    if (tab === 'ringkas') {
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
      if (lab === 'gerhana') mountGerhanaLab(el);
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
}
export function exam(code) {
  const packs = examPacks(),
    j = UJIAN.findIndex((t) => t.kode === code);
  if (j < 0) {
    page(
      'Latihan ujian',
      'Contoh latihan mandiri dari materi yang tersedia. Soal ini bukan soal resmi sekolah.',
      `<div class="columns">${UJIAN.map((u, i) => `<article class="sheet pack"><h2>${u.kode}</h2><b>${u.nama}</b><p>${['Matematika, IPAS & Bahasa Indonesia kelas 3–4', 'Campuran topik inti & HOTS kelas 4–6', 'Numerasi & literasi kritis kelas 6 SD–9 SMP'][i]} · ${packs[i].length} soal</p>${link('ujian/' + u.kode, 'Pilih paket')}</article>`).join('')}</div>`,
    );
    return;
  }
  const items = packs[j],
    answers = [],
    flagged = new Set(),
    duration = items.length * 90;
  let i = 0,
    deadline = 0;
  page(
    'Latihan ' + code,
    '',
    `<article id="exam" class="sheet workspace"></article>`,
    back('ujian', 'Semua paket'),
    'narrow',
  );
  const el = $('#exam');
  const start = () => {
    stopExam();
    i = 0;
    deadline = 0;
    answers.length = 0;
    flagged.clear();
    el.innerHTML = `<h2>${items.length} soal latihan</h2><p>Pilih durasi. Kamu bisa menandai soal yang masih ragu. Pembahasan muncul setelah jawaban dikumpulkan. Jika waktu habis, jawaban dikumpulkan otomatis.</p><div class="actions"><button class="btn primary" id="relaxed">Tanpa batas waktu</button><button class="btn soft" id="timed">${ico('clock')} ${String(duration / 60).replace('.', ',')} menit</button></div>`;
    $('#relaxed').onclick = paint;
    $('#timed').onclick = () => {
      deadline = Date.now() + 1000 * duration;
      clockId = setInterval(tick, 500);
      paint();
    };
  };
  function tick() {
    if (!el.isConnected) {
      stopExam();
      return;
    }
    if (!deadline) return;
    const t = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (!t) return finish(true);
    $('#timer', el).textContent =
      String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
  }
  function paint() {
    const s = items[i],
      count = answers.filter(Boolean).length;
    el.innerHTML = `<div class="row"><b>Soal ${i + 1} dari ${items.length}</b><span id="timer">Tanpa batas waktu</span></div>
   <h2 class="question">${esc(s.tanya)}</h2>${s.art || ''}${answerButtons(s, answers[i], true)}
   <div class="row review"><button class="textBtn" id="flag" aria-pressed="${flagged.has(i)}">${ico('flag', 18)}${flagged.has(i) ? 'Hapus tanda' : 'Tandai ragu'}</button>${i + 1 < items.length ? `<button class="btn soft" id="forward">Berikutnya ${ico('chevron-right', 19)}</button>` : ''}</div>
   <div class="numbers">${items.map((_, k) => `<button class="round ${flagged.has(k) ? 'marked' : answers[k] ? 'answered' : ''}" data-number="${k}" aria-current="${i === k ? 'step' : 'false'}" aria-label="Soal ${k + 1}${flagged.has(k) ? ', ragu' : ''}${answers[k] ? ', dijawab' : ''}">${k + 1}</button>`).join('')}</div>
   <p>${count} dari ${items.length} dijawab · ${flagged.size} ditandai ragu</p>
   <button class="btn primary" id="submit">Kumpulkan</button>`;
    $$('[data-opt]', el).forEach(
      (b, k) =>
        (b.onclick = () => {
          answers[i] = s.opsi[k];
          paint();
          focusEl($$('[data-opt]', el)[k]);
        }),
    );
    $$('[data-number]', el).forEach(
      (b, k) =>
        (b.onclick = () => {
          i = k;
          paint();
          focusEl($$('[data-number]', el)[k]);
        }),
    );
    $('#flag').onclick = () => {
      if (flagged.has(i)) flagged.delete(i);
      else flagged.add(i);
      paint();
      focusEl($('#flag'));
    };
    if ($('#forward'))
      $('#forward').onclick = () => {
        i++;
        paint();
      };
    $('#submit').onclick = () => {
      if (count < items.length || flagged.size) {
        if (
          !confirm(
            `Masih ada ${items.length - count} soal kosong dan ${flagged.size} tanda ragu. Kumpulkan sekarang?`,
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
    deadline = 0;
    const title = 'Latihan ' + code;
    items.forEach((q, j) => {
      logChoice({ title, href: 'ujian/' + code }, q, j, q.kunci === answers[j]);
      if (answers[j] && typeof recordWebSolvedQuestion201 === 'function') recordWebSolvedQuestion201();
    });
    const st = earn(
      'ujian-' + code,
      title,
      'ujian/' + code,
      items.filter((s, k) => s.kunci === answers[k]).length,
      items.length,
    );
    el.innerHTML = `<h2 tabindex="-1">${timeout ? 'Waktu habis. ' : ''}${st.benar} dari ${st.total} benar</h2>${stars(st.stars)}${rewardSummary(st.added)}
   ${items.map((s, k) => `<details class="guide"><summary>${k + 1}. ${esc(s.tanya)}${ico('chevron-down')}</summary><p>Jawabanmu <b>${esc(answers[k] || 'kosong')}</b>. Kunci <b>${esc(s.kunci)}</b>.</p>${steps(s)}</details>`).join('')}
   <div class="actions"><button id="redo" class="btn primary">Coba lagi</button>${link('progres', 'Progres', 'trophy', 'soft')}</div>`;
    $('#redo').onclick = start;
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
