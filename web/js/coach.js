import {
  $,
  $$,
  esc,
  label,
  img,
  read,
  write,
  toast,
  settings,
  profile,
  prog,
  page,
  back,
  link,
  stars,
  burst,
} from './ui.js';
import { ico } from './icons.js';
import { wallet, worn, rewardSummary } from './wallet.js';
import { session, training } from './learn.js';
import { missions } from './expeditions.js';
import { lessonWorld } from './worlds.js';
import { UJIAN, MAPEL_MODUL } from './data.js';
import { preschool, specific } from './materi.js';

// References point only at local questions. Never load markup from a backup.
const operations = { plus: 'Penjumlahan', minus: 'Pengurangan', times: 'Perkalian', divide: 'Pembagian' };
const levelNames = ['Pemanasan', 'Latihan', 'Tantangan'];
const historyKey = 'bk_coach_v1';
const skillGrade = (href, defaultGrade) => {
  const a = href.split('/');
  if (['misi', 'jelajah'].includes(a[0])) return Number(a[3]);
  if (['bab', 'kuis'].includes(a[0])) return Number(a[1]);
  if (a[0] === 'ujian' && a[2]) return Number(a[2]);
  return a[0] === 'main' ? 0 : defaultGrade;
};
const coachRef =
  /^(?:tujuan\/[a-z]+\/[0-4]\/\d|(?:misi|jelajah)\/[a-z-]+\/[012]\/\d|bab\/\d\/[a-z-]+\/\d{1,3}|main\/[a-z]+\/\d|kuis\/\d|ujian\/(?:STS|SAS|TKA)(?:\/[1-9]\/[a-z-]+)?|plus|minus|times|divide|urutan)$/;
function sourceBank(href) {
  const [r, a, b, c] = href.split('/');
  if (!coachRef.test(href)) return [];
  if (r==='tujuan' && looks.some(l=>l.id===a)) return questions19(journey(a),+b,+c);
  if (r === 'bab') return MAPEL_MODUL[b]?.bab?.[+c]?.soal || [];
  if (r === 'kuis') return quizItems(+a);
  if (r === 'main') return preschool[a]?.[+b] || [];
  if (r === 'ujian') {
    if (b && c && typeof getExamPack202 === 'function') {
      const pk = getExamPack202(a, +b, c);
      return (pk?.soal || []).filter((q) => Array.isArray(q.opsi) && q.opsi.length >= 2 && typeof q.kunci === 'string');
    }
    return examPacks()[UJIAN.findIndex((u) => u.kode === a)] || [];
  }
  if (r === 'misi' || r === 'jelajah') {
    const p = lessonWorld(r === 'jelajah').stops.find((v) => v.id === a);
    if (!p) return [];
    const m = missions(p, +c)[+b];
    if (m.items) return m.items;
    return m.pairs.map(([left, right], i) => ({
      tanya: 'Mana pasangan yang tepat untuk “' + left + '”?',
      kunci: right,
      opsi: m.pairs.map((row) => row[1]),
      hint: 'Ingat pasangan dari misi ' + m.name + '.',
      langkah: [left + ' berpasangan dengan ' + right + '.'],
    }));
  }
  return [];
}
function identifySkill(meta, q) {
  if (meta.href?.startsWith('tujuan/')) return meta.href;
  if (meta.topic) return meta.topic;
  const t = q?.tanya || '';
  if (!/persamaan|aljabar|akar|pecahan|keliling|luas|volume|persen|pangkat|kuadrat|\/|%/i.test(t)) {
    if (/\d+\s*(?:x|×)\s*\d+|masing-masing berisi|^\d+\s*\+\s*\d+\s*\+/.test(t)) return 'times';
    if (/\d+\s*÷\s*\d+|dibagi rata|dibagikan rata/i.test(t)) return 'divide';
    if (/\d+\s*[−-]\s*\d+|yang tersisa|berapa sisa/i.test(t)) return 'minus';
    if (/\d+\s*\+\s*\d+|jumlah semua apel/i.test(t)) return 'plus';
  }
  return meta.href;
}
function topicTitle(id, title) {
  return (
    operations[id] || (id === 'urutan' ? 'Urutan bilangan' : title?.split(' · ').pop() || 'Latihan Koko')
  );
}
function logChoice(meta, q, index, ok, retry = false) {
  const id = identifySkill(meta, q),
    grade = meta.grade ?? skillGrade(meta.href, profile().kelas);
  if (!coachRef.test(id) || !Number.isInteger(grade) || grade < 0 || grade > 9) return;
  const list = read(historyKey, []),
    old = list.find((v) => v.id === id && v.grade === grade);
  const row = {
    id,
    grade,
    title: topicTitle(id, meta.sourceTitle || meta.title),
    tries: 0,
    correct: 0,
    mistakes: 0,
    recent: '',
    index: -1,
    ...old,
  };
  if (!retry) {
    row.tries++;
    row.correct += Number(ok);
    row.recent = (row.recent + (ok ? '1' : '0')).slice(-8);
  }
  if (!ok) {
    row.mistakes++;
    row.index = index;
  }
  if (!retry || !ok) write(historyKey, [row, ...list.filter((v) => v !== old)].slice(0, 240));
}
function validCoach(list) {
  return (
    Array.isArray(list) &&
    list.length <= 240 &&
    list.every(
      (v) =>
        v &&
        typeof v.id === 'string' &&
        coachRef.test(v.id) &&
        typeof v.title === 'string' &&
        v.title.length <= 300 &&
        Number.isInteger(v.grade) &&
        v.grade >= 0 &&
        v.grade <= 9 &&
        [v.tries, v.correct, v.mistakes].every((n) => Number.isSafeInteger(n) && n >= 0) &&
        v.correct <= v.tries &&
        typeof v.recent === 'string' &&
        /^[01]{0,8}$/.test(v.recent) &&
        Number.isInteger(v.index) &&
        v.index >= -1 &&
        v.index < 1000,
    )
  );
}
function mastery(row) {
  const last = row.recent.slice(-5);
  const yes = last.split('1').length - 1;
  if (last.endsWith('111') || (last.length === 5 && yes >= 4 && last.endsWith('1'))) return 2;
  return last.includes('0') && (yes / last.length < 0.7 || last.endsWith('0')) ? 0 : 1;
}
function needPractice(row) {
  const last = row.recent.slice(-5),
    wrong = last.split('0').length - 1;
  return mastery(row) === 2 ? -1 : wrong * 5 + (last.endsWith('0') ? 5 : 0) + Math.min(row.mistakes, 4);
}
function coachSummary(data) {
  const grade = data.bk_profil_v1?.kelas ?? 3;
  const rows = (data.bk_coach_v1 || []).filter((v) => v.grade === grade);
  if (!rows.length) return 'Belum ada riwayat jawaban';
  const top = rows.slice().sort((a, b) => needPractice(b) - needPractice(a))[0];
  return (
    (needPractice(top) > 0 ? 'Latih lagi · ' : 'Terakhir · ') +
    top.title +
    ' · ' +
    top.correct +
    '/' +
    top.tries +
    ' tepat'
  );
}
function nextSkill(grade) {
  const rows = read(historyKey, []).filter((v) => v.grade === grade);
  const weak = rows
    .filter((v) => needPractice(v) > 0)
    .sort((a, b) => needPractice(b) - needPractice(a))[0];
  if (weak) return weak;
  // One-time fallback for legacy report cards without answer history.
  if (!rows.length) {
    const older = Object.values(prog())
      .filter(
        (s) =>
          s.href &&
          coachRef.test(s.href) &&
          skillGrade(s.href, grade) === grade &&
          s.benar < s.total &&
          !rows.some((r) => r.id === s.href) &&
          sourceBank(s.href).length,
      )
      .sort((a, b) => a.benar / a.total - b.benar / b.total)[0];
    if (older && !rows.length)
      return {
        id: older.href,
        title: topicTitle(older.href, older.title),
        grade,
        recent: '0',
        legacy: true,
      };
  }
  const order = grade < 3 ? ['plus', 'minus', 'urutan'] : ['plus', 'minus', 'times', 'divide', 'urutan'];
  const options = order.map(
    (id) =>
      rows.find((v) => v.id === id) || {
        id,
        grade,
        title: topicTitle(id),
        recent: '',
        tries: 0,
        index: -1,
      },
  );
  return options.find((v) => !v.tries || mastery(v) < 2) || options.sort((a, b) => a.tries - b.tries)[0];
}
function practiceUrl(row) {
  return row.id === 'urutan' ? 'urutan' : 'latih/' + row.id;
}
function coachingCard() {
  const row = nextSkill(profile().kelas),
    again = row.recent.includes('0') && mastery(row) < 2;
  return `<a href="#/${practiceUrl(row)}" class="coachInvite">${img(worn())}<span><small>${again ? 'Saran Koko · Ayo coba lagi' : 'Saran Koko · Siap berlatih?'}</small><b>${esc(row.title)}</b></span>${ico('circle-play', 32)}</a>`;
}
function coachReport() {
  const grade = profile().kelas,
    rows = read(historyKey, []).filter((v) => v.grade === grade);
  return `<section class="coachReport">${coachingCard()}
  ${
    rows.length
      ? `<details class="guide"><summary>Perkembangan · ${label(grade)} ${ico('chevron-down')}</summary>
    <p>Jawaban tepat dihitung saat pertama memilih. Kesalahan saat mengulang ikut dicatat. Koko melihat lima soal terakhir tiap topik.</p>
    ${rows.map((r) => `<a href="#/${practiceUrl(r)}"><span>${esc(r.title)}<small>${r.correct}/${r.tries} tepat · ${r.mistakes} keliru</small></span><strong>${['Latih lagi', 'Berkembang', 'Lancar'][mastery(r)]}</strong>${ico('chevron-right', 17)}</a>`).join('')}</details>`
      : ''
  }</section>`;
}
function shuffleCards(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function parseNumericOption(s) {
  const t = String(s || '').trim();
  let m = t.match(/^(?:pukul\s+)?(\d{1,2})[:.](\d{2})(?:\s*(?:wib|wita|wit))?$/i);
  if (m) return { unit: 'time', val: Number(m[1]) * 60 + Number(m[2]) };
  m = t.match(/^([−-]?\d+)\s*\/\s*(\d+)(?:\s*([a-zA-Z°%²³]+))?$/);
  if (m && Number(m[2]) !== 0)
    return { unit: 'frac|' + (m[3] || '').toLowerCase(), val: Number(m[1].replace('−', '-')) / Number(m[2]) };
  m = t.match(
    /^(Rp\s*)?([−+-]?\d{1,3}(?:\.\d{3})*(?:,\d+)?|[−+-]?\d+(?:[.,]\d+)?)\s*([%°a-zA-Z²³Ω/]+(?:\s+[a-zA-Z²³]+)?)?$/,
  );
  if (m) {
    let raw = m[2].replace('−', '-');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(raw)) raw = raw.replace(/\./g, '').replace(',', '.');
    else raw = raw.replace(',', '.');
    const val = Number(raw);
    if (Number.isFinite(val)) return { unit: ((m[1] || '') + '|' + (m[3] || '')).trim().toLowerCase(), val };
  }
  return null;
}
function arrangeOptions(arr) {
  const parsed = arr.map(parseNumericOption);
  if (parsed.every(Boolean) && new Set(parsed.map((p) => p.unit)).size === 1) {
    return arr
      .map((text, idx) => ({ text, val: parsed[idx].val }))
      .sort((a, b) => a.val - b.val)
      .map((x) => x.text);
  }
  return shuffleCards(arr);
}
function mathTurn(id, grade, tier, index) {
  const roll = (n) => 1 + Math.floor(Math.random() * n);
  const max = [
    [5, 8, 10],
    [7, 10, 20],
    [15, 40, 99],
    [30, 99, 200],
    [80, 200, 500],
    [99, 500, 999],
  ][Math.min(5, grade)][tier];
  const small = roll(Math.max(2, Math.floor(max / 3))),
    big = small + roll(max - small);
  const multiplier = [3, 5, 7, 9, 10, 12][Math.min(5, Math.max(0, grade - 2 + tier))];
  let a, b, val, hint, how, op, text;
  if (id === 'plus') {
    a = big - small;
    b = small;
    val = big;
    op = '+';
    hint = 'Mulai dari ' + a + ', lalu maju ' + b + ' langkah.';
    how = 'Gabungkan kedua kelompok. Jumlahnya ' + val + '.';
    text = `Koko punya ${a} bintang. Ia mendapat ${b} lagi. Berapa semuanya?`;
  } else if (id === 'minus') {
    a = big;
    b = small;
    val = a - b;
    op = '−';
    hint = 'Mulai dari ' + a + ', lalu mundur ' + b + ' langkah.';
    how = `Cek dengan penjumlahan. ${val} + ${b} = ${a}.`;
    text = `Koko punya ${a} apel. Ia membagikan ${b} apel. Berapa sisanya?`;
  } else if (id === 'times') {
    a = roll(multiplier - 1) + 1;
    b = roll(multiplier) + (tier === 2 && grade > 4 ? 10 : 0);
    op = '×';
    val = a * b;
    hint = `Buat ${a} kelompok, masing-masing berisi ${b}.`;
    how = Array(a).fill(b).join(' + ') + ' = ' + val + '.';
    text = `Ada ${a} kotak. Tiap kotak berisi ${b} pensil. Berapa semua pensilnya?`;
  } else {
    b = roll(multiplier - 1) + 1;
    val = roll(multiplier) + (tier === 2 && grade > 4 ? 10 : 0);
    a = b * val;
    op = '÷';
    hint = `Bilangan berapa jika dikali ${b} hasilnya ${a}?`;
    how = `Cek dengan perkalian. ${val} × ${b} = ${a}.`;
    text = `Koko membagi ${a} kelereng sama rata ke ${b} kantong. Berapa isi tiap kantong?`;
  }
  const expr = a + ' ' + op + ' ' + b;
  const art =
    grade <= 1 && big <= 10 && (op === '+' || op === '−')
      ? `<div class="mathDots" aria-hidden="true">${Array.from({ length: big }, (_, j) => `<i class="${j >= (op === '+' ? a : val) ? (op === '+' ? 'bonus' : 'taken') : ''}">${ico('star', 24)}</i>`).join('')}</div>`
      : '';
  const optCount = grade >= 4 ? 4 : 3;
  const maxPos = optCount - 1;
  const keyPos = Math.min(maxPos, Math.max(0, Math.min(val, Math.floor(Math.random() * optCount))));
  const numOpts = Array.from({ length: optCount }, (_, k) => String(val - keyPos + k));
  return {
    tanya: tier === 2 && index === 2 ? text : expr + ' = …',
    opsi: numOpts,
    kunci: String(val),
    hint,
    art,
    langkah: [hint, expr + ' = ' + val + '.', how],
  };
}
function startCoach(requested) {
  const grade = profile().kelas,
    rows = read(historyKey, []),
    prev = rows.find((v) => v.id === requested && v.grade === grade);
  let row = prev || nextSkill(grade);
  if (
    Object.hasOwn(operations, requested) &&
    (grade >= 3 || ['plus', 'minus'].includes(requested)) &&
    !prev
  )
    row = { id: requested, title: topicTitle(requested), grade, recent: '', index: -1 };
  if (row.id === 'urutan') return orderGame();
  const id = row.id,
    isMath = Object.hasOwn(operations, id);
  const bank = sourceBank(id);
  if (!isMath && !bank.length)
    return page(
      'Pilih latihan',
      'Koko sudah menyiapkan latihan baru.',
      link('latih/plus', 'Penjumlahan'),
    );
  const tier = settings().level === 'easy' ? 0 : settings().level === 'hard' ? 2 : mastery(row);
  const first = row.index >= 0 && row.index < bank.length ? row.index : 0;
  const count = isMath ? 3 : Math.min(tier === 2 ? 5 : 3, bank.length);
  const items = [],
    seen = new Set();
  for (let j = 0; j < count; j++) {
    if (isMath) {
      let question;
      for (let tries = 0; tries < 30; tries++) {
        question = mathTurn(id, grade, tier, j);
        const signature = question.langkah[1];
        if (!seen.has(signature)) {
          seen.add(signature);
          break;
        }
      }
      items.push(question);
    } else {
      const src = (first + (tier === 2 ? -j : j) + bank.length) % bank.length,
        q = bank[src];
      const opsi = arrangeOptions(q.opsi);
      if (tier === 0 && opsi.length > 2) {
        const dropIdx = opsi[opsi.length - 1] !== q.kunci ? opsi.length - 1 : 0;
        opsi.splice(dropIdx, 1);
      }
      items.push({ ...q, opsi, sourceIndex: src });
    }
  }
  const title = topicTitle(id, row.title);
  const meta = {
    key: 'A-' + grade + '-' + id.replaceAll('/', '-') + '-' + tier,
    title: 'Koko · ' + title + ' · ' + levelNames[tier],
    sourceTitle: title,
    topic: id,
    grade,
    href: 'latih/' + id,
    tier,
  };
  const again = row.recent.includes('0') && mastery(row) < 2;
  const strong = rows.find((v) => v.id !== row.id && mastery(v) === 2 && Object.hasOwn(operations, v.id));
  const why =
    strong && again
      ? 'Kamu sudah lancar ' +
        strong.title.toLowerCase() +
        '. Sekarang kita latih ' +
        title.toLowerCase() +
        ', ya!'
      : row.legacy
        ? 'Kita coba lagi bagian yang belum sempurna di rapormu.'
        : again
          ? 'Bagian ini sempat membuatmu ragu. Kita coba pelan-pelan, ya.'
          : mastery(row) === 2
            ? 'Kamu sudah lancar. Yuk, coba tantangan baru!'
            : 'Yuk, tunjukkan caramu menjawab!';
  page(
    title,
    '',
    `<div class="coachBubble">${kokoFace('curious')}<div><b>${levelNames[tier]} · ${count} soal</b><p>${esc(why)}</p></div></div><article id="coachPanel" class="workspace sheet"></article>`,
    back('progres', 'Progres'),
    'narrow',
  );
  const el = $('#coachPanel'),
    state = session();
  training(el, items, meta, state, () => {
    const st = state.result;
    el.innerHTML = `<div class="result">${kokoFace(st.stars === 3 ? 'proud' : 'support', 88)}<h2 tabindex="-1">${st.stars === 3 ? 'Hebat, kamu bisa!' : 'Terima kasih sudah mencoba!'}</h2>${stars(st.stars)}
    <p>${st.benar} dari ${st.total} tepat di pilihan pertama.</p>${rewardSummary(st.added)}
    <div class="actions"><button class="btn soft" id="repeatCoach">${ico('rotate-ccw')}Latih lagi</button>${link('progres', 'Lihat progres', 'trophy')}</div></div>
    ${coachingCard()}`;
    $('#repeatCoach').onclick = () => startCoach(id);
    const suggestion = $('.coachInvite', el);
    suggestion.onclick = (e) => {
      if (suggestion.hash === location.hash) {
        e.preventDefault();
        router();
      }
    };
    focusEl($('h2', el));
    if (st.stars === 3) burst($('.result', el));
  });
}
