// Misi Harian (v1.4), 9 Lencana Pencapaian, dan Tas Temuan 35 Benda (v1.5-v1.6).
// Seluruh data tersimpan per profil anak (melalui ui.js read/write) tanpa mengurangi saldo bintang.
import { read, write, prog, profile, img, esc, link, page, back, burst } from './ui.js';
import { ico } from './icons.js';
import { NEW_WORLDS, BADGE_DEFS, CODEX_35_MISSIONS } from './koko_data.js';
import { wallet } from './wallet.js';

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
  if (raw && raw.date === today && Array.isArray(raw.done)) return raw;
  return { date: today, done: [], streak: Number(raw?.streak) || 0, lastCompleted: raw?.lastCompleted || '' };
}

export function recordDailyActivity(activityId) {
  if (!activityId) return { state: dailyState(), newlyEarned: false, badgeUnlocked: false };
  const st = dailyState();
  const before = st.done.length;
  if (!st.done.includes(activityId) && st.done.length < 100) {
    st.done.push(activityId);
    if (st.done.length >= 3 && st.lastCompleted !== st.date) {
      st.lastCompleted = st.date;
      st.streak = (Number(st.streak) || 0) + 1;
    }
    write(DAILY_KEY, st);
  }
  const newlyEarned = st.done.length > before;
  const badgeUnlocked = before < 3 && st.done.length >= 3;
  return { state: st, newlyEarned, badgeUnlocked };
}

export function dailyCount() {
  return Math.min(3, dailyState().done.length);
}

export function dailyOptions() {
  const p = profile();
  const g = Number.isInteger(p.kelas) ? p.kelas : 3;
  const history = read('bk_coach_v1', []).filter((r) => r.grade === g);
  const weak = history.find((r) => r.mistakes > 0 && r.recent.includes('0'));
  const st = dailyState();
  const items = [
    {
      id: 'pemanasan-' + g,
      role: 'Pemanasan',
      judul: g === 0 ? 'Hitung Apel 1–5' : 'Kuis Cepat ' + (g < 7 ? 'Kelas ' + g + ' SD' : 'Kelas ' + g + ' SMP'),
      href: g === 0 ? 'main/tunas/0' : 'kuis/' + g,
      ket: '3–4 soal ringan sesuai tingkatmu.',
      icon: 'sun',
    },
    {
      id: weak ? 'ulang-' + weak.id : 'ulang-plus',
      role: 'Ulangi',
      judul: weak ? weak.title : 'Latihan Saran Koko',
      href: weak ? (weak.id === 'urutan' ? 'urutan' : 'latih/' + weak.id) : 'latih/plus',
      ket: weak ? 'Perkuat topik yang sempat keliru.' : 'Mantapkan pemahaman dasarmu.',
      icon: 'rotate-ccw',
    },
    {
      id: 'eksplorasi-dunia',
      role: 'Eksplorasi',
      judul: 'Jelajahi '+looks.length+' Dunia Koko',
      href: 'kostum',
      ket: 'Kunjungi tujuan belajar atau lab interaktif baru.',
      icon: 'globe',
    },
  ];
  return items.map((it) => ({ ...it, done: st.done.includes(it.id) || st.done.length >= 3 }));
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

export function dailyDialog() {
  const st = dailyState();
  const opts = dailyOptions();
  const badges = evaluateBadges();
  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const dlg = document.createElement('dialog');
  dlg.className = 'dailyDialog';
  dlg.setAttribute('aria-labelledby', 'dailyTitle');
  dlg.innerHTML = `<div class="row"><h2 id="dailyTitle">${dailyCount() >= 3 ? 'Lencana Penjelajah Harian!' : 'Misi Hari Ini'}</h2>
    <button type="button" class="round" id="closeDaily" aria-label="Tutup">${ico('x')}</button></div>
    <div class="dailyHero">
      ${img('lencana-harian', 'dailyBadgeImg ' + (dailyCount() >= 3 ? 'unlocked' : ''))}
      <div><strong>${dailyCount()} / 3 kegiatan selesai</strong>
      <p>${dailyCount() >= 3 ? 'Hebat! Kamu sudah menuntaskan misi hari ini. Boleh istirahat atau lanjut menjelajah.' : 'Pilih kegiatan singkat tanpa terburu-buru. Hari yang terlewat tidak pernah mengurangi bintangmu.'}</p></div>
    </div>
    <div class="dailyList">${opts
      .map(
        (it) => `<a class="dailyRow ${it.done ? 'done' : ''}" href="#/${it.href}" data-daily-id="${it.id}">
        <span class="dailyIcon">${ico(it.done ? 'check' : it.icon, 20)}</span>
        <span><b>${esc(it.role)} · ${esc(it.judul)}</b><small>${esc(it.ket)}</small></span>
        ${ico('chevron-right', 18)}
      </a>`,
      )
      .join('')}</div>
    <div class="dailyFoot"><span>${ico('award', 18)} ${unlockedCount}/${badges.length} Lencana terbuka</span>
    <a href="#/progres" class="more" id="seeBadges">Lihat semua lencana ${ico('arrow-right', 16)}</a></div>`;
  document.body.append(dlg);
  dlg.querySelector('#closeDaily').onclick = () => dlg.close();
  dlg.querySelector('#seeBadges').onclick = () => dlg.close();
  dlg.querySelectorAll('[data-daily-id]').forEach((a) => {
    a.onclick = () => {
      dlg.close();
    };
  });
  dlg.onclose = () => dlg.remove();
  dlg.showModal();
  if (dailyCount() >= 3) burst(dlg.querySelector('.dailyHero'));
}
