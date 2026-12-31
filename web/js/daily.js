// Misi Harian (v1.4), 9 Lencana Pencapaian, dan Tas Temuan 35 Benda (v1.5-v1.6).
// Seluruh data tersimpan per profil anak (melalui ui.js read/write) tanpa mengurangi saldo bintang.
import { read, write, prog, img, esc, label, burst } from './ui.js';
import { ico } from './icons.js';
import { NEW_WORLDS, BADGE_DEFS } from './koko_data.js';
import { wallet } from './wallet.js';
import { journey } from './worlds.js';

const DAILY_KEY = 'bk_daily_v1';
const RELICS_KEY = 'bk_relics_v1';

export function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function dailyState() {
  const today = todayKey();
  const raw = read(DAILY_KEY, null);
  if (raw && raw.date === today && Array.isArray(raw.done))
    return { ...raw, done: [...new Set(raw.done.filter((key) => typeof key === 'string' && key))] };
  return { date: today, done: [], streak: Number(raw?.streak) || 0, lastCompleted: raw?.lastCompleted || '' };
}

// Satu kegiatan hanya mengisi satu jenis misi, termasuk bila kelas atau kostum berganti.
// Simpan kunci asli agar kita tetap bisa menampilkan kegiatan yang benar-benar diselesaikan.
function dailyRole(key) {
  if (/^(kuis-|PAUD-|pemanasan-)/.test(key)) return 'pemanasan';
  if (/^(A-|ulang-|K\d-|latihan-|ujian-|audio-)/.test(key)) return 'ulang';
  if (/^(G-|N-|lab-|studio-|final-|irama$|eksplorasi-)/.test(key)) return 'eksplorasi';
}

export function recordDailyActivity(activityId) {
  const state = dailyState();
  const role = dailyRole(activityId);
  if (!role || state.done.length >= 3 || state.done.some((key) => dailyRole(key) === role))
    return { state, newlyEarned: false, badgeUnlocked: false };
  state.done.push(activityId);
  const badgeUnlocked = state.done.length === 3 && state.lastCompleted !== state.date;
  if (badgeUnlocked) {
    state.lastCompleted = state.date;
    state.streak = (Number(state.streak) || 0) + 1;
  }
  write(DAILY_KEY, state);
  refreshDailyCount();
  return { state, newlyEarned: true, badgeUnlocked };
}

export function dailyCount() {
  return Math.min(3, dailyState().done.length);
}

export function refreshDailyCount() {
  const count = dailyCount() + '/3';
  document.querySelectorAll('[data-daily-count]').forEach((node) => (node.textContent = count));
}

function dailyDestination(scores, grade) {
  const world = journey();
  const stops = world.stops.map((stop, i) => ({ ...trail19(world, i, grade), name: stop.title }));
  // Sama dengan tombol Mulai misi. Jika semua sempurna, satu tujuan boleh diulang.
  return stops.find((s) => !scores[s.key]?.stars) || stops.find((s) => scores[s.key].stars < 3) || stops[0];
}

function dailyRecap(key, scores) {
  const title = scores[key]?.title;
  if (title && key.startsWith('A-'))
    return title.replace(/^Koko · /, '').replace(/ · (Pemanasan|Latihan|Tantangan)$/, '');
  if (title) return title;
  if (key.startsWith('G-v19-')) {
    const [, , id, stop] = key.split('-');
    const name = journey(id).stops.find((s) => s.id === stop)?.title;
    if (name) return name;
  }
  if (key.startsWith('lab-'))
    return (
      globalThis.KokoLab210?.labs?.find((l) => 'lab-' + l.id === key)?.title ||
      allLabs200.find((lab) => 'lab-' + lab.id === key)?.judul ||
      'Tantangan Lab'
    );
  if (key.startsWith('studio-')) return rooms19.find(([id]) => 'studio-' + id === key)?.[1] || 'Permainan Lab';
  if (key.startsWith('final-')) return 'Misi akhir dunia';
  if (key === 'irama') return 'Ikuti Irama Koko';
  return { pemanasan: 'Kuis cepat', ulang: 'Latihan Koko', eksplorasi: 'Tujuan di peta' }[dailyRole(key)] || 'Kegiatan belajar';
}

export function dailyOptions() {
  const grade = selectedGrade();
  const scores = prog();
  const target = dailyDestination(scores, grade);
  const practice = nextSkill(grade);
  const review = practice.id.match(/^tujuan\/([a-z]+)\/([0-4])\/\d$/);
  const items = [
    {
      id: 'pemanasan', role: 'Pemanasan', icon: 'sun',
      judul: grade === 0 ? 'Hitung Apel 1–5' : 'Kuis cepat ' + label(grade),
      href: grade === 0 ? 'main/tunas/0' : 'kuis/' + grade,
      ket: `Jawab ${quizItems(grade).length} soal, lalu ketuk “Lihat hasil”.`,
    },
    {
      id: 'ulang', role: 'Latihan Koko', icon: 'rotate-ccw',
      judul: review ? journey(review[1]).stops[Number(review[2])].title : practice.title,
      href: practiceUrl(practice),
      ket: practice.id === 'urutan' ? 'Selesaikan 3 putaran Jalur Angka.' : 'Kerjakan latihan ini sampai hasilnya muncul.',
    },
    {
      id: 'eksplorasi', role: 'Eksplorasi', icon: 'globe',
      judul: target.name, href: target.href,
      ket: 'Jawab 5 soal, lalu ketuk “Lihat hasil”.',
    },
  ];
  // Versi lama memberi kredit untuk beberapa kegiatan sejenis. Pertahankan jumlahnya
  // tanpa memberi centang pada misi lain yang sebenarnya belum dikerjakan.
  const extra = [];
  for (const key of dailyState().done) {
    const item = items.find((it) => it.id === dailyRole(key) && !it.done);
    if (item) item.done = key;
    else extra.push(key);
  }
  for (const item of items) {
    if (!item.done && extra.length) {
      item.done = extra.shift();
      item.role = 'Misi tambahan';
      item.icon = 'badge-check';
      item.id = 'bonus-' + item.id;
    }
    if (item.done) {
      item.ket = dailyRecap(item.done, scores);
      const href = scores[item.done]?.href;
      const replayable = /^(?:urutan|irama|(?:bab|main|kuis|ujian|misi|jelajah|tujuan|ekspedisi|latih|latihan|audio-latih)\/[a-zA-Z0-9/-]+)$/.test(href);
      if (replayable) item.replay = href;
    }
  }
  return items;
}

// ============================================================================
// Tas Temuan (35 benda temuan unik di 7 dunia baru)
// ============================================================================
export function relicState() {
  const raw = read(RELICS_KEY, null);
  return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
}

export function hasRelic(missionId) {
  return !!relicState()[missionId];
}

export function addRelic(missionId, worldId, temuan) {
  if (!missionId || !worldId) return { added: false, worldCount: 0, badgeComplete: false };
  const all = { ...relicState() };
  if (all[missionId]) {
    const wc = worldRelicCount(worldId, all);
    return { added: false, worldCount: wc, badgeComplete: wc >= 5 };
  }
  all[missionId] = { world: worldId, temuan: temuan || '', ts: Date.now() };
  write(RELICS_KEY, all);
  const wc = worldRelicCount(worldId, all);
  // earn() already counts this location once.
  return { added: true, worldCount: wc, badgeComplete: wc >= 5 };
}

export function worldRelicCount(worldId, state = relicState()) {
  const w = NEW_WORLDS.find((x) => x.id === worldId);
  if (!w) return 0;
  return w.stops.filter((s) => !!state[s.latihan]).length;
}

export function totalRelicCount() {
  const st = relicState();
  return Object.keys(st).filter((k) => k.startsWith('BK-JELAJAH-')).length;
}

export function openRelicBag(worldId, onJump) {
  const w = NEW_WORLDS.find((x) => x.id === worldId);
  if (!w) return;
  const st = relicState();
  const count = worldRelicCount(worldId, st);
  const dlg = document.createElement('dialog');
  dlg.className = 'relicDialog';
  dlg.setAttribute('aria-labelledby', 'relicTitle');
  const rows = w.stops
    .map((s, i) => {
      const got = !!st[s.latihan];
      return `<button type="button" class="relicRow ${got ? 'got' : ''}" data-jump="${i}">
        ${img(s.aset.replace(/\.webp$/, ''))}
        <span><b>${got ? esc(s.temuan) : 'Belum ditemukan'}</b><small>${esc(s.judul)} · ${esc(s.mapel)}</small></span>
        <strong class="relicMark">${got ? ico('check', 18) : ico('chevron-right', 18)}</strong>
      </button>`;
    })
    .join('');
  dlg.innerHTML = `<div class="row"><h2 id="relicTitle">${count === 5 ? esc(w.lencana) : 'Tas ' + esc(w.buddy)}</h2>
    <button type="button" class="round" id="closeRelic" aria-label="Tutup">${ico('x')}</button></div>
    <p>${count === 5 ? esc(w.penutup) : `${count} dari 5 benda temuan terkumpul di ${esc(w.wilayah)}. Pilih lokasi untuk melanjutkan.`}</p>
    <div class="relicGrid">${rows}</div>`;
  document.body.append(dlg);
  dlg.querySelector('#closeRelic').onclick = () => dlg.close();
  dlg.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.jump);
      dlg.close();
      if (onJump) onJump(idx);
      else location.hash = `#/tujuan/${w.id}/${idx}/${selectedGrade()}`;
    };
  });
  dlg.onclose = () => dlg.remove();
  dlg.showModal();
}

// ============================================================================
// 9 Lencana Pencapaian (terpisah dari bintang kostum & benda temuan)
// ============================================================================
export function evaluateBadges() {
  const scores = prog();
  const scoreKeys = Object.keys(scores);
  const coach = read('bk_coach_v1', []);
  const wState = wallet();
  const relics = relicState();
  const dState = dailyState();

  const mathCount = scoreKeys.filter((k) => /matematika|angka|plus|minus|times|divide|urutan/i.test(k)).length;
  const bookCount = scoreKeys.filter((k) => /bahasa-indonesia|bahasa-inggris|kata|explorer/i.test(k)).length;
  const sciCount = scoreKeys.filter((k) => /ipas|sains|gerhana|listrik|magnet/i.test(k)).length;
  const nusCount = scoreKeys.filter((k) => /^(N-(angka|kata|explorer|sains|harmoni)-|G-v19-nusantara-)/.test(k)).length;
  const visitedWorlds = new Set(Object.values(relics).map((r) => r.world));
  if (Object.keys(wState.bought).length > 1) {
    Object.keys(wState.bought).forEach((k) => visitedWorlds.add(k));
  }
  const hasRetryWin = coach.some((r) => r.mistakes > 0 && r.correct > 0);

  const earnedMap = {
    pemula: scoreKeys.length >= 1 || Object.keys(relics).length >= 1,
    pantang: hasRetryWin,
    angka: mathCount >= 3,
    buku: bookCount >= 3,
    ilmuwan: sciCount >= 3,
    nusantara: nusCount >= 3,
    kolektor: Object.keys(wState.bought).length >= 3,
    dunia13: visitedWorlds.size >= 5,
    harian: dState.done.length >= 3 || dState.streak >= 1,
  };

  return BADGE_DEFS.map((b) => ({ ...b, unlocked: !!earnedMap[b.id] }));
}

function dailyRow(item) {
  const { id, role, icon, done, judul, ket, href } = item;
  const title = done ? esc(role) : esc(role) + ' <span class="dailySubject">' + esc(judul) + '</span>';
  const content = `<span class="dailyIcon">${ico(icon, 22)}</span>
    <span class="dailyCopy"><b>${title}</b><small>${esc(ket)}</small></span>`;
  if (done) {
    const badge = ico('circle-check', 18) + ' Selesai';
    const body = content + '<span class="dailyStatus">' + badge + '</span>';
    const attrs = 'class="dailyRow done" data-daily-id="' + id + '"';
    return item.replay
      ? '<a ' + attrs + ' href="#/' + esc(item.replay) + '" title="Main lagi">' + body + '</a>'
      : '<div ' + attrs + '>' + body + '</div>';
  }
  return `<a class="dailyRow" href="#/${esc(href)}" data-daily-id="${id}">${content}
    <span class="dailyStatus">Mulai ${ico('arrow-right', 16)}</span></a>`;
}

export function dailyDialog() {
  refreshDailyCount();
  const opts = dailyOptions();
  const pending = opts.filter((item) => !item.done);
  const count = opts.length - pending.length;
  const complete = pending.length === 0;
  const tip = complete ? 'Hebat! Lencana Penjelajah Harian terbuka.'
    : pending.length === 1 ? `Tinggal misi ${pending[0].role}!`
    : count ? 'Dua misi lagi. Pilih yang kamu suka!' : 'Pilih misi mana saja untuk mulai.';
  const badges = evaluateBadges();
  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const dlg = document.createElement('dialog');
  dlg.className = 'dailyDialog';
  dlg.setAttribute('aria-labelledby', 'dailyTitle');
  dlg.setAttribute('aria-describedby', 'dailySummary');
  dlg.innerHTML = `<div class="row"><h2 id="dailyTitle">Misi Hari Ini</h2>
    <button type="button" class="round" id="closeDaily" aria-label="Tutup">${ico('x')}</button></div>
    <div class="dailyHero">
      ${img('lencana-harian', 'dailyBadgeImg' + (complete ? ' unlocked' : ''))}
      <div id="dailySummary"><strong>${count} / ${opts.length} kegiatan selesai</strong>
        <div class="dailyMeter" aria-hidden="true">${opts.map((_, i) => i < count ? '<i class="filled"></i>' : '<i></i>').join('')}</div>
        <p>${esc(tip)}</p>
      </div>
    </div>
    <div class="dailyList">${opts.map(dailyRow).join('')}</div>
    <div class="dailyFoot"><span>${ico('award', 18)} ${unlockedCount}/${badges.length} lencana terbuka</span>
    <a href="#/progres" class="more" id="seeBadges">Lihat lencana ${ico('arrow-right', 16)}</a></div>`;
  document.body.append(dlg);
  dlg.querySelector('#closeDaily').onclick = () => dlg.close();
  dlg.querySelectorAll('a').forEach((a) => {
    a.onclick = () => {
      dlg.close();
      if (a.hash === location.hash) router();
    };
  });
  dlg.onclose = () => dlg.remove();
  dlg.showModal();
  if (complete) burst(dlg.querySelector('.dailyHero'));
}
