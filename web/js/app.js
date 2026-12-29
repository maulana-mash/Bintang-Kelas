import { bindTransfer } from './transfer.js';
import { journey } from './worlds.js';
import { mapHome, planetView, closet, missionView, expeditionView } from './galaxy.js';
import { wallet, applyLook, buddy } from './wallet.js';
import { bgmInit, bgmSync, bgmToggle, bgmTrackName } from './bgm.js';
import { dailyDialog, dailyCount, evaluateBadges, totalRelicCount, openRelicBag } from './daily.js';
import { openParentDashboard } from './parent_report.js';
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
  settings,
  write,
  read,
  prog,
  applySettings,
  beep,
  burst,
  stopVoice,
  toast,
  stars,
} from './ui.js';
import { rays } from './art.js';
import { FAQ, LAB_LIST } from './data.js';
import {
  mountBlokLab,
  mountPecahanLab,
  mountGerhanaLab,
  mountJamLab,
  mountListrikLab,
  mountMagnetLab,
} from './lab.js';
import { classes, lesson, quick, exam, progress, activity, stopExam } from './learn.js';

const nav = [
  ['', 'orbit', 'Galaksi'],
  ['kelas', 'book-open', 'Kelas'],
  ['lab', 'flask-conical', 'Lab'],
  ['progres', 'trophy', 'Progres'],
  ['kostum', 'shirt', 'Kostum'],
];
const navLinks = (items) =>
  items
    .map(([route, icon, text]) => `<a href="#/${route}" data-nav="${route}">${ico(icon, 20)}${text}</a>`)
    .join('');
$('#nav').innerHTML = navLinks(nav);
$('#mobileNav').innerHTML =
  navLinks([
    ...nav,
    ['latih', 'sparkles', 'Saran Koko'],
    ['urutan', 'rocket', 'Jalur angka'],
    ['irama', 'music', 'Ikuti irama'],
    ['audio-latih', 'headphones', 'Latihan dunia'],
    ['kuis', 'play', 'Kuis cepat'],
    ['ujian', 'list-checks', 'Latihan ujian'],
    ['bantuan', 'circle-help', 'Bantuan'],
    ['privasi', 'lock', 'Privasi'],
  ]) +
  `<button id="mobileDaily">${ico('badge-check')} Misi harian (${dailyCount()}/3)</button>` +
  `<button id="mobileProfile">${ico('user-round')} Profil dan mode fokus</button>`;
$('#grade').innerHTML = Array.from(
  { length: 10 },
  (_, i) => `<option value="${i}">${label(i)}</option>`,
).join('');
$$('[data-close]').forEach((b) => {
  b.innerHTML = ico('x');
  b.onclick = () => b.closest('dialog').close();
});
$$('dialog').forEach(
  (d) =>
    (d.onclick = (e) => {
      if (e.target === d) {
        const r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
          d.close();
      }
    }),
);
$('#mobileNav').onclick = () => $('#menu').close();
if ($('#mobileDaily'))
  $('#mobileDaily').onclick = () => {
    $('#menu').close();
    dailyDialog();
  };
$('#mobileProfile').onclick = () => {
  $('#menu').close();
  openProfile();
};
$('.skip').onclick = (e) => {
  e.preventDefault();
  app.focus();
};
function openProfile() {
  if(location.hash!=='#/profil'){location.hash='#/profil';return;}
  $('#name').setCustomValidity('');
  $('#name').oninput = () => $('#name').setCustomValidity('');
  $('#backupResult').textContent = '';
  $('#copyPanel').open = false;
  const p = profile(),
    s = settings();
  $('#name').value = p.nama || '';
  $('#grade').value = p.kelas ?? 3;
  $('#focusMode').checked = !!s.focus;
  $('#still').checked = !!s.still;
  $('#vibrate').checked = s.vibrate !== false;
  $('#bgMusic').checked = s.music !== false;
  if ($('#kokoVoice')) $('#kokoVoice').checked = s.voice !== false;
  $('#liteMode').checked = !!s.lite;
  $('#difficulty').value = s.level || 'auto';
  renderProfile19();
}
function toggleSound() {
  const s = settings();
  s.sound = !s.sound;
  write('bk_options_v2', s);
  controls();
  $('#soundFx').checked=s.sound;
  $('#sound').focus({ preventScroll: true });
  if (s.sound) beep();
  else stopVoice();
  toast(s.sound ? 'Efek suara aktif' : 'Efek suara mati');
}
function toggleMusic() {
  const on = bgmToggle();
  $('#bgMusic').checked=on;
  controls();
  $('#music')?.focus({ preventScroll: true });
  if (settings().focus && on) toast('Musik latar aktif (jeda saat Mode fokus)');
  else toast(on ? 'Musik: ' + bgmTrackName() : 'Musik latar mati');
}
const iconButton = (id, icon, title) =>
  `<button class="round" id="${id}" aria-label="${title}" title="${title}">${ico(icon, 21)}</button>`;
function controls() {
  mobileDock();
  const routeWorld = journey();
  $$('[data-nav=""]').forEach(
    (a) => (a.innerHTML = ico(routeWorld.icon, 20) + (routeWorld.id === 'orbit' ? 'Galaksi' : 'Peta')),
  );
  const { sound, music, focus } = settings(),
    musicOn = music !== false && !focus,
    fs = document.fullscreenElement;
  $('#controls').innerHTML =
    `<a href="#/kostum" class="purse" title="Saldo bintang · Buka kostum" aria-label="Saldo ${wallet().balance} bintang, buka koleksi kostum">${img('bintang')}<span data-balance>${wallet().balance}</span></a>` +
    iconButton(
      'music',
      musicOn ? 'music' : 'music-off',
      musicOn ? 'Matikan musik latar (' + bgmTrackName() + ')' : 'Nyalakan musik latar',
    ) +
    iconButton(
      'sound',
      sound ? 'volume-2' : 'volume-x',
      sound ? 'Matikan efek suara' : 'Nyalakan efek suara',
    ) +
    (document.fullscreenEnabled
      ? iconButton('full', fs ? 'minimize' : 'maximize', fs ? 'Keluar dari layar penuh' : 'Layar penuh')
      : '') +
    `<button id="profile" title="Profil dan mode fokus" aria-label="Profil dan mode fokus">${img('koko-face','avatar avatar19')}<span>${esc(profile().nama || 'Profil')}</span>${ico('chevron-right', 16)}</button>` +
    iconButton('hamburger', 'menu', 'Buka menu');
  $('#music').onclick = toggleMusic;
  if ($('#dailyBtn')) $('#dailyBtn').onclick = dailyDialog;
  $('#music').classList.toggle('musicOn', musicOn && !!window.KokoBgm?.state().playing);
  $('#music').setAttribute('aria-pressed', String(musicOn));
  $('#sound').onclick = toggleSound;
  if ($('#full'))
    $('#full').onclick = async () => {
      try {
        await (document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen());
      } catch {
        toast('Layar penuh belum tersedia.');
      }
    };
  $('#profile').onclick = openProfile;
  $('#hamburger').onclick = () => $('#menu').showModal();
}
document.addEventListener('fullscreenchange', controls);
$('#profileForm').onsubmit = (e) => {
  e.preventDefault();
  const oldGrade = profile().kelas;
  const nama = $('#name').value.trim();
  if (
    nama &&
    getFamily()?.children.some(
      (c) =>
        c.id !== getFamily().active && c.data.bk_profil_v1?.nama?.toLowerCase() === nama.toLowerCase(),
    )
  ) {
    $('#name').setCustomValidity('Nama ini sudah dipakai profil lain. Pilih nama berbeda.');
    $('#name').reportValidity();
    return;
  }
  const authorise =
    $('#name').value.trim() !== profile().nama ||
    Number($('#grade').value) !== oldGrade ||
    $('#difficulty').value !== (settings().level || 'auto');
  const submit = () => {
    const a = write('bk_profil_v1', { nama: $('#name').value.trim(), kelas: Number($('#grade').value) });
    const b = write('bk_options_v2', {
      ...settings(),
      level: $('#difficulty').value,
      lite: $('#liteMode').checked,
      vibrate: $('#vibrate').checked,
      music: $('#bgMusic').checked,
      voice: $('#kokoVoice') ? $('#kokoVoice').checked : true,
      focus: $('#focusMode').checked,
      still: $('#still').checked,
    });
    openProfile();
    applySettings();
    syncAudio19();
    controls();
    if (a && b) toast('Profil tersimpan di perangkat ini.');
    if ($('.universe') || $('.planetView')) router();
    else if (
      location.hash.startsWith('#/kuis') &&
      (Number($('#grade').value) !== oldGrade || location.hash.split('/')[2])
    ) {
      if (location.hash !== '#/kuis') location.hash = '#/kuis';
      else quick();
    } else if (
      location.hash.startsWith('#/latih') ||
      location.hash.startsWith('#/urutan') ||
      location.hash.startsWith('#/progres')
    )
      router();
  };
  if (authorise) guardAction(submit);
  else submit();
};

const levels = [
  ['abc', 'PAUD & TK', 'Usia 3–6 tahun', '0', 'peach'],
  ['tas', 'Sekolah Dasar', 'Kelas 1–6', 'sd', 'blue'],
  ['teropong', 'SMP', 'Kelas 7–9', 'smp', 'lilac'],
];
export function levelLinks() {
  return `<div class="levels">${levels.map(([pic, title, sub, path, tone]) => `<a href="#/kelas/${path}" class="level ${tone}">${img(pic)}<span><b>${title}</b><small>${sub}</small></span><i>${ico('arrow-right', 22)}</i></a>`).join('')}</div>`;
}

app.addEventListener('click', (event) => {
  const apple = event.target.closest('.buah');
  if (apple) {
    apple.setAttribute('aria-pressed', apple.getAttribute('aria-pressed') !== 'true');
    beep();
  }
});
function home() {
  const last = read('bk_last', null);
  const resume = last && /^#\/(bab|main)\/[a-z0-9/-]+$/.test(last.href);
  const extraHome = `<div class="v18Ribbon">
    <button type="button" class="ribbonBtn" id="homeDailyBtn">${ico('badge-check', 18)} Misi Harian <b>${dailyCount()}/3</b></button>
    <button type="button" class="ribbonBtn" id="homeRelicsBtn">${ico('backpack', 18)} Tas Temuan <b>${totalRelicCount()}/35</b></button>
    <button type="button" class="ribbonBtn" id="homeVideoBtn">${ico('film', 18)} Video Koko</button>
    <button type="button" class="ribbonBtn" id="homeParentBtn">${ico('file-text', 18)} Rapor PDF A4</button>
  </div>`;
  mapHome(` <div class="wrap homeBody">
  ${extraHome}
  <div class="coachPair">${coachingCard()}${gameInvite()}</div><section class="levelBlock">
   <div class="row"><h2>Pilih jenjangmu<span class="titleRays">${rays}</span></h2><a href="#/kelas" class="more">Lihat semua kelas ${ico('arrow-right', 19)}</a></div>
   ${levelLinks()}
  </section>
  ${resume ? `<a class="resume" href="${esc(last.href)}">${koko()}<span><small>Lanjutkan belajar</small><strong>${esc(last.title)}</strong></span>${ico('arrow-right')}</a>` : ''}
  <section class="extras">
   <h2>Yuk, coba juga!</h2>
   <div class="activities">${[
     [buddy(), 'kuis', 'Kuis cepat', 'Jawab soal bersama Koko.'],
     ['kimia', 'lab', 'Lab interaktif', 'Coba 9 lab dan main bersama Koko.'],
     ['piala', 'ujian', 'Latihan ujian', 'Coba paket STS, SAS & TKA.'],
     ['bintang', 'irama', 'Ikuti irama', 'Latih ketukan musik Koko.'],
     ['planet', 'audio-latih', 'Latihan dunia', '48 soal audio & peta Koko.'],
   ]
     .map(
       ([pic, h, t, d]) =>
         `<a class="${h === 'kuis' ? 'clear' : ''}" href="#/${h}">${img(pic)}<span><b>${t}</b><small>${d}</small></span>${ico('chevron-right')}</a>`,
     )
     .join('')}</div>
  </section>
  <details class="guide"><summary>${ico('circle-help')} Untuk orang tua dan pendamping ${ico('chevron-down')}</summary><p>Mulai dari jenjang anak. Dampingi saat mencoba satu soal, lalu ajak anak bercerita tentang cara ia menemukan jawabannya. Di menu Profil, pilih mode fokus untuk mengurangi hiasan.</p><a href="#/fitur" class="more">Baca panduan belajar ${ico('arrow-right', 18)}</a></details>
 </div>`);
  if ($('#homeDailyBtn')) $('#homeDailyBtn').onclick = dailyDialog;
  if ($('#homeRelicsBtn')) $('#homeRelicsBtn').onclick = () => openRelicBag('prasejarah');
  if ($('#homeVideoBtn')) $('#homeVideoBtn').onclick = openVideoDialog;
  if ($('#homeParentBtn')) $('#homeParentBtn').onclick = () => guardAction(openParentDashboard);
}
function gameInvite() {
  return `<a class="coachInvite playInvite" href="#/urutan">${img('roket')}<span><small>Permainan sentuh</small><b>Jalur angka</b></span>${ico('circle-play', 32)}</a>`;
}
function openVideoDialog() {
  window.KokoBgm?.pause();
  stopVoice();
  const dlg = document.createElement('dialog');
  dlg.className = 'videoDialog';
  dlg.innerHTML = `<div class="row"><h2>Hitung bersama Koko (48 dtk)</h2><button type="button" class="round" id="closeVid" aria-label="Tutup">${ico('x')}</button></div>
    <video id="kokoVideo" controls playsinline preload="metadata" style="width:100%;max-height:58vh;border-radius:16px;background:#090f30">
      <source src="./assets/Hitung-bersama-Koko.mp4" type="video/mp4" />
      <track kind="captions" srclang="id" label="Bahasa Indonesia" src="./assets/Hitung-bersama-Koko.vtt" default />
    </video>
    <div class="videoQuizBar" id="videoQuizBar"><strong>Mode Interaktif:</strong> Jeda otomatis sekitar 4,8 detik tiap adegan untuk menebak jumlah benda.</div>
    <div class="videoControls">
      <button type="button" class="btn soft" id="vidRestart">${ico('rotate-ccw', 16)} Ulangi</button>
      <button type="button" class="btn soft" id="vidSkip">${ico('arrow-right', 16)} Lewati</button>
      <button type="button" class="btn primary" id="vidInteractive">${ico('sparkles', 16)} Kuis Interaktif</button>
    </div>`;
  document.body.append(dlg);
  const vid = dlg.querySelector('#kokoVideo');
  const bar = dlg.querySelector('#videoQuizBar');
  let interactive = false;
  let lastPrompt = -1;
  const segments = [
    { start: 0, pauseAt: 4.8, ans: 5, opts: [4, 5, 6], label: 'Galaksi: 2 + 3 bintang' },
    { start: 8, pauseAt: 12.8, ans: 4, opts: [3, 4, 5], label: 'Laut: 3 + 1 gelembung' },
    { start: 16, pauseAt: 20.8, ans: 3, opts: [2, 3, 4], label: 'Rimba: 1 + 2 daun' },
    { start: 24, pauseAt: 28.8, ans: 6, opts: [5, 6, 7], label: 'Es: 4 + 2 kristal' },
    { start: 32, pauseAt: 36.8, ans: 4, opts: [3, 4, 5], label: 'Surya: 2 + 2 mentari' },
  ];
  vid.ontimeupdate = () => {
    if (!interactive) return;
    const seg = segments.find((s, idx) => idx !== lastPrompt && vid.currentTime >= s.pauseAt && vid.currentTime < s.pauseAt + 0.6);
    if (seg) {
      lastPrompt = segments.indexOf(seg);
      vid.pause();
      bar.innerHTML = `<b>${seg.label}:</b> ` + seg.opts.map((o) => `<button type="button" class="btn soft vOpt" data-ans="${o}">${o}</button>`).join(' ');
      bar.querySelectorAll('.vOpt').forEach((b) => {
        b.onclick = () => {
          const ok = Number(b.dataset.ans) === seg.ans;
          bar.innerHTML = ok ? '<b>Tepat!</b> Melanjutkan pembahasan…' : `<b>Coba lagi!</b> Jawabannya ${seg.ans}.`;
          vid.play().catch(() => {});
        };
      });
    }
  };
  dlg.querySelector('#vidRestart').onclick = () => { lastPrompt = -1; vid.currentTime = 0; vid.play().catch(() => {}); };
  dlg.querySelector('#vidSkip').onclick = () => { dlg.close(); };
  dlg.querySelector('#vidInteractive').onclick = () => {
    interactive = !interactive;
    lastPrompt = -1;
    bar.textContent = interactive ? 'Mode Interaktif AKTIF — video akan berhenti di tiap adegan.' : 'Mode Interaktif nonaktif.';
    vid.play().catch(() => {});
  };
  dlg.querySelector('#closeVid').onclick = () => dlg.close();
  dlg.onclose = () => { vid.pause(); dlg.remove(); window.KokoBgm?.resume(); };
  dlg.showModal();
}
function gallery(sub) {
  page(
    'Lab interaktif',
    'Coba geser, susun, dan amati apa yang berubah.',
    `${gallery19()}<div class="coachPair">${gameInvite()}${coachingCard()}</div><div class="labs">${LAB_LIST.map((l) => `<article class="sheet lab" id="lab-${l.id}"></article>`).join('')}</div>`,
  );
  mountGerhanaLab($('#lab-gerhana'));
  mountPecahanLab($('#lab-pecahan'));
  mountBlokLab($('#lab-blok'));
  mountJamLab($('#lab-jam'));
  mountListrikLab($('#lab-listrik'));
  mountMagnetLab($('#lab-magnet'));
  if (LAB_LIST.some((l) => l.id === sub))
    requestAnimationFrame(() =>
      document.getElementById('lab-' + sub)?.scrollIntoView({ block: 'center' }),
    );
}
const info = {
  bantuan: ['Bantuan', 'Pilih pertanyaan untuk membaca jawabannya.'],
  fitur: [
    'Panduan belajar',
    'Mulai dengan satu bab. Pelajari contoh, lalu coba jawab dengan caramu sendiri.',
  ],
  akses: [
    'Akses terbuka',
    'PAUD, TK, SD, dan SMP bisa dicoba tanpa biaya, iklan, atau pendaftaran. Materi yang tersedia merupakan pilihan topik latihan.',
  ],
  privasi: [
    'Privasi',
    'Nama panggilan, kelas, kostum, saldo bintang, pilihan tampilan, bab terakhir, dan hasil belajar disimpan di perangkat ini. Tiap anak memiliki riwayat jawaban sendiri. PIN orang tua melindungi pengaturan profil dan penghapusan nilai. Siapa pun di perangkat ini dapat memilih profil untuk belajar. Menghapus data situs akan menghapus riwayat. Tombol Dengarkan menggunakan pembaca suara perangkat, yang dapat memerlukan koneksi internet.',
  ],
  syarat: [
    'Ketentuan penggunaan',
    'Bintang Kelas menyediakan materi pendamping dan latihan mandiri. Soal ujian merupakan contoh buatan untuk latihan. Hasilnya tidak menentukan nilai sekolah. Dampingi anak saat pertama kali menggunakan aplikasi.',
  ],
};
function information(k) {
  const [title, desc] = info[k];
  const tips = [
    [
      'Profil anak',
      'Pilih Profil lalu Area Orang Tua untuk membuat PIN. Tambah satu profil untuk tiap anak. Setiap anak punya rapor, kostum, saldo dan latihan sendiri.',
    ],
    [
      'Saran Koko',
      'Buka menu Lab atau Progres. Koko memilih latihan dari jawaban pertamamu dan soal yang perlu dicoba lagi. Pilih Otomatis agar tingkat latihan berubah mengikuti hasilmu.',
    ],
    [
      'Jalur angka',
      'Buka Lab lalu pilih Jalur angka. Seret atau ketuk dua kartu untuk menukar tempatnya. Geser roket atau gunakan tombol tambah dan kurang.',
    ],
    [
      'Petualangan Koko',
      'Pilih kelas dan tujuan di peta. Raih bintang dari misi atau latihan, lalu tukarkan di Kostum. Setiap aktivitas memberi hingga tiga bintang. Tiap tujuan berisi lima soal. Perbaiki rekor di kelas dan kostummu untuk menambah saldo.',
    ],
    [
      '1. Pilih kelas dan bab',
      'Gunakan menu Kelas. Untuk PAUD dan TK, pilih aktivitas bergambar dan ketuk Dengarkan jika suara tersedia.',
    ],
    [
      '2. Coba dan bahas',
      'Baca ringkasan, buka contoh atau lab, lalu kerjakan latihan. Jika keliru, lihat petunjuk Koko. Gunakan tombol Cetak untuk menyiapkan lembar latihan.',
    ],
    [
      '3. Lihat perkembangan',
      'Nilai latihan dihitung dari jawaban pertama. Mencoba kembali membantu memahami soal. Hasil terbaik disimpan setelah latihan selesai. Untuk mulai lagi, buka Progres.',
    ],
  ];
  page(
    title,
    desc,
    `<div class="guideList">${k === 'bantuan' ? FAQ.map((f) => `<details class="guide"><summary>${f.t}${ico('chevron-down')}</summary><p>${f.j}</p></details>`).join('') : k === 'fitur' ? tips.map(([h, p]) => `<section><h2>${h}</h2><p>${p}</p></section>`).join('') : ''}</div><div class="actions">${link('kelas', 'Pilih kelas')}${link('progres', 'Lihat progres', 'trophy', 'soft')}<a class="btn primary webOnly apkBtn" href="https://github.com/maulana-mash/Bintang-Kelas/releases/latest/download/Bintang-Kelas-Android-1.3.apk" rel="noopener">${ico('download', 19)}Unduh APK Android (v1.3)</a></div>`,
  );
}
function router() {
  const profilePage=$('#profil');
  if(profilePage.parentNode===app){profilePage.hidden=true;document.body.append(profilePage);}
  if(mp3State.voiceEl)mp3State.voiceEl.pause();
  $('#launch19')?.remove();
  if(location.hash!=='#/profil')$('#profile')?.removeAttribute('aria-current');
  mobileDock();
  $('.tileGhost')?.remove();
  $('#kokoWelcome')?.remove();
  const noticeEl = $('#notice');
  if (noticeEl) noticeEl.textContent = '';
  $$('.burst').forEach((b) => b.remove());
  stopExam();
  stopVoice();
  $$('dialog[open]').forEach((d) => d.close());
  const [route, a, b, c] = location.hash.replace(/^#\/?/, '').split('?')[0].split('/');
  const target = ['bab', 'main'].includes(route)
    ? 'kelas'
    : ['rumah','cerita','final','medali','tujuan', 'planet', 'misi', 'adat', 'jelajah', 'ekspedisi', 'galaksi', 'pratinjau'].includes(route)
      ? ''
      : route === 'studio' ? 'lab' : route;
  $$('[data-nav]').forEach((el) => {
    if (el.dataset.nav === target) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  document.body.classList.toggle('landing', !route);
  if (!route || route === 'galaksi') home();
  else if (route === 'pratinjau') mapHome('', a);
  else if (route === 'planet' || route === 'adat') planetView(a, route === 'adat');
  else if (route === 'misi' || route === 'jelajah') missionView(a, b, c, route === 'jelajah');
  else if (route === 'ekspedisi') expeditionView(a, b);
  else if (route === 'kostum') closet(a);
  else if (route === 'kelas') classes(a);
  else if (route === 'profil') openProfile();
  else if (route === 'tujuan') journeyLesson19(a,b,c);
  else if(route==='rumah') house114(a,b);
  else if(route==='cerita') story114(a);
  else if(route==='medali') medalAlbum();
  else if(route==='final') finaleView(a,b);
  else if (route === 'studio') studio19(a);
  else if (route === 'lab') gallery(a);
  else if (route === 'latih') startCoach(location.hash.slice('#/latih/'.length));
  else if (route === 'urutan') orderGame();
  else if (route === 'irama') rhythmGame();
  else if (route === 'audio-latih') audioPractice(a);
  else if (route === 'orangtua') {
    home();
    guardAction(openParentDashboard);
    return;
  }
  else if (route === 'bab') lesson(+a, b, +c);
  else if (route === 'main') activity(a, +b);
  else if (route === 'kuis' || route === 'coba-soal') quick();
  else if (route === 'ujian') exam(a);
  else if (route === 'progres') progress();
  else if (Object.hasOwn(info, route)) information(route);
  else page('Halaman belum tersedia', 'Pilih kelas untuk kembali belajar.', link('kelas', 'Pilih kelas'));
  document.title = route
    ? ($('h1')?.textContent || 'Belajar') + ' • Bintang Kelas'
    : ($('#mapTitle')?.textContent || 'Petualangan Koko') + ' • Bintang Kelas';
  bgmSync();
  window.scrollTo({ top: 0, behavior: 'instant' });
  app.focus({ preventScroll: true });
}
bindTransfer();
bgmInit();
window.addEventListener('bk-change', () => {
  applyLook();
  applySettings();
});
applyLook();
applySettings();
controls();
window.addEventListener('bk-change', controls);
window.addEventListener('storage', (e) => {
  if (['bk_progres_v1', 'bk_galaksi_v1'].includes(e.key)) {
    applyLook();
    controls();
    if ($('.closet') && !$('dialog[open]')) closet();
    else if ($('.universe') && !$('dialog[open]')) router();
  }
});
window.addEventListener('hashchange', router);
router();
bindFamily();
