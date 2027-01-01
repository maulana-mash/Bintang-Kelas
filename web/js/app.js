import { bindTransfer } from './transfer.js';
import { journey, mapNavigation } from './worlds.js';
import { mapHome, planetView, closet, missionView, expeditionView } from './galaxy.js';
import { wallet, applyLook, buddy, facePath, skinId, hasSavedProfile19 } from './wallet.js';
import { openKokoVideo } from './video.js';
import { bgmInit, bgmSync, bgmToggle, bgmTrackName } from './bgm.js';
import { dailyDialog, dailyCount, refreshDailyCount, evaluateBadges, totalRelicCount, openRelicBag } from './daily.js';
import { openParentDashboard } from './parent_report.js';
import { ico } from './icons.js';
import {
  app,
  $,
  $$,
  esc,
  assetPath,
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
const mobileApkHeaderHtml = isWebDownloadEligible201()
  ? `<button type="button" id="mobileApk" class="webOnly mobileApkBtn" aria-haspopup="dialog" aria-controls="apkDownload">${ico('download', 20)}<span><b>Unduh APK Android</b><small data-apk-size>v${esc(apkReleaseState201.version)} · ${esc(apkReleaseState201.size)}</small></span></button>` +
    `<button type="button" id="mobileSaveProfile" class="webOnly mobileSaveBtn">${ico('file-text', 19)}<span><b>Simpan File Profil</b><small>Bawa progres Web ke APK</small></span></button>`
  : '';
$('#mobileNav').innerHTML =
  mobileApkHeaderHtml +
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
  `<button id="mobileDaily">${ico('badge-check')} Misi harian <span data-daily-count>${dailyCount()}/3</span></button>` +
  (window.KokoDevice?.dataPackStatus ? `<button id="mobileDataPack220">${ico('download')} Unduh Data Tambahan</button>` : '') +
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
if ($('#mobileDataPack220'))
  $('#mobileDataPack220').onclick = () => {
    $('#menu').close();
    location.hash = '#/profil';
    setTimeout(() => document.getElementById('dataPackCard220')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 220);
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
  const mapNav = mapNavigation();
  mobileDock(mapNav);
  $$('[data-nav=""]').forEach((a) => {
    a.innerHTML = ico(mapNav.icon, 20) + esc(mapNav.name);
    a.setAttribute('aria-label', 'Peta ' + mapNav.name);
  });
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
    `<button id="profile" title="Profil dan mode fokus" aria-label="Profil dan mode fokus"><img class="avatar avatar19" alt="" src="${facePath()}"><span>${esc(profile().nama || 'Profil')}</span>${ico('chevron-right', 16)}</button>` +
    (familySlots().length>1 ? iconButton('fastChild','user','Ganti profil') : '')+
    iconButton('hamburger', 'menu', 'Buka menu');
  if($('#fastChild'))$('#fastChild').onclick=()=>showChildren();
  $('#music').onclick = toggleMusic;
  if ($('#dailyBtn')) $('#dailyBtn').onclick = dailyDialog;
  $('#music').classList.toggle('musicOn', musicOn && !!window.KokoBgm?.state().playing);
  $('#music').setAttribute('aria-pressed', String(musicOn));
  $('#sound').onclick = toggleSound;
  if ($('#full'))
    $('#full').onclick = async () => {
      try {
        if (document.fullscreenElement) {
          try { sessionStorage.setItem('bk_fs_declined_v1', '1'); } catch {}
          await document.exitFullscreen();
        } else {
          try { sessionStorage.removeItem('bk_fs_declined_v1'); } catch {}
          await document.documentElement.requestFullscreen();
        }
      } catch {
        toast('Layar penuh belum tersedia.');
      }
    };
  $('#profile').onclick = openProfile;
  $('#hamburger').onclick = () => {
    if (isWebDownloadEligible201()) fetchLatestApkRelease201();
    refreshDailyCount();
    $('#menu').showModal();
  };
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
    <button type="button" class="ribbonBtn" id="homeDailyBtn">${ico('badge-check', 18)} Misi Harian <b data-daily-count>${dailyCount()}/3</b></button>
    <button type="button" class="ribbonBtn" id="homeRelicsBtn">${ico('backpack', 18)} Tas Temuan <b>${totalRelicCount()}/${totalFinds200()}</b></button>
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
     ['kimia', 'lab', 'Lab interaktif', 'Coba 45 lab berjenjang bersama Koko.'],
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
  if ($('#homeVideoBtn')) $('#homeVideoBtn').onclick = openKokoVideo;
  if ($('#homeParentBtn')) $('#homeParentBtn').onclick = () => guardAction(openParentDashboard);
  globalThis.KokoLabLogic210?.bindHomeActivities210?.();
}
function gameInvite() {
  return `<a class="coachInvite playInvite" href="#/urutan">${img('roket')}<span><small>Permainan sentuh</small><b>Jalur angka</b></span>${ico('circle-play', 32)}</a>`;
}
function gallery(sub) {return sub?labPage200(sub):labGallery200()}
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
  const audioCreditHtml =
    k === 'bantuan'
      ? `<details class="guide"><summary>Kredit Audio Latar Nusantara${ico('chevron-down')}</summary><p><strong>SWARNALOKA</strong> oleh <strong>Donkgedank</strong> (<a href="https://youtu.be/qomPCnav_Zg" target="_blank" rel="noopener noreferrer">https://youtu.be/qomPCnav_Zg</a>). Audio latar dunia Nusantara (periksa izin pembuat sebelum distribusi publik luas di luar YouTube).</p></details>`
      : k === 'syarat'
        ? `<section><h2>Kredit Audio Latar Nusantara</h2><p><strong>SWARNALOKA</strong> oleh <strong>Donkgedank</strong> (<a href="https://youtu.be/qomPCnav_Zg" target="_blank" rel="noopener noreferrer">https://youtu.be/qomPCnav_Zg</a>). Audio latar dunia Nusantara (periksa izin pembuat sebelum distribusi publik luas di luar YouTube).</p></section>`
        : '';
  page(
    title,
    desc,
    `<div class="guideList">${k === 'bantuan' ? FAQ.map((f) => `<details class="guide"><summary>${f.t}${ico('chevron-down')}</summary><p>${f.j}</p></details>`).join('') + audioCreditHtml : k === 'fitur' ? tips.map(([h, p]) => `<section><h2>${h}</h2><p>${p}</p></section>`).join('') : audioCreditHtml}</div><div class="actions">${link('kelas', 'Pilih kelas')}${link('progres', 'Lihat progres', 'trophy', 'soft')}<a class="btn primary webOnly apkBtn" href="${esc(apkReleaseState201.href)}" rel="noopener noreferrer">${ico('download', 19)}Unduh APK Android · v${esc(apkReleaseState201.version)} · ${esc(apkReleaseState201.size)}</a></div>`,
  );
}
function router() {
  const profilePage=$('#profil');
  if(profilePage.parentNode===app){profilePage.hidden=true;document.body.append(profilePage);}
  if(mp3State.voiceEl)mp3State.voiceEl.pause();
  profilePage._detachHead?.();
  if(location.hash!=='#/profil')$('#profile')?.removeAttribute('aria-current');
  mobileDock();
  $('.tileGhost')?.remove();
  $('#mini200')?.remove();
  const noticeEl = $('#notice');
  if (noticeEl) noticeEl.textContent = '';
  $$('.burst').forEach((b) => b.remove());
  stopExam();
  stopVoice();
  globalThis.KokoLabLogic210?.destroyActiveLabs210?.();
  $$('dialog[open]').forEach((d) => d.close());
  const [route, a, b, c] = location.hash.replace(/^#\/?/, '').split('?')[0].split('/');
  document.body.classList.toggle('profileRoute', route === 'profil');
  const target = ['bab', 'main', 'latihan'].includes(route)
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
  else if (route === 'latihan') filteredPractice201(a, b);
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
  else if (route === 'ujian') exam(a, b, c);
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
const apkSource = $('.apkFooterLink');
function renderApkDialogContent201(panel, preferredLook = null, opts = {}) {
  const info = apkReleaseState201;
  const bag = wallet();
  const active = preferredLook || bag.active;
  const skin = skinId(active);
  const costumeTag = active.name + (skin === 'batik' ? ' · Batik' : '');
  const lockedFocus = Boolean(preferredLook && isLookApkOnly201(preferredLook.id));
  const isMilestone = Boolean(opts?.milestone && !lockedFocus);
  const preTag = info.prerelease ? ' · Prarilis' : '';
  const kicker = isMilestone
    ? `Hebat! 10 soal selesai · v${esc(info.version)}${preTag}`
    : `Rilis Android · v${esc(info.version)}${preTag}`;
  const heading = lockedFocus
    ? `Buka ${esc(active.name)}<br>di <em>Android</em>`
    : isMilestone
      ? `Hebat! 10 soal<br>sudah <em>selesai!</em>`
      : `Bintang Kelas<br>di <em>Android</em>`;
  const note = lockedFocus
    ? `Di versi Web, kostum Koko tersedia sampai Pangeran Surya. Unduh APK Android untuk membuka ${esc(active.name)} dan seluruh 17 kostum Koko secara 100% offline. Simpan File Profil dahulu agar bintang dan progresmu ikut terbawa.`
    : isMilestone
      ? `Lanjutkan belajar bersama Koko 100% offline di Android. Simpan File Profil dahulu agar bintang, kostum, dan progresmu ikut terbawa.`
      : `Belajar bersama Koko 100% offline tanpa internet. Simpan File Profil dahulu agar bintang, kostum, dan progres dari Web tetap terbawa ke APK. Mendukung Android 7.0 ke atas (64-bit).`;
  panel.dataset.look = active.id;
  panel.dataset.skin = skin;
  panel.dataset.mode = lockedFocus ? 'locked' : isMilestone ? 'milestone' : 'default';
  panel.innerHTML = `<div class="apkSky" style="background-color:${esc(active.color)};background-image:url('${esc(assetPath('langit-' + skin + '.webp'))}')">
    <button type="button" id="closeApkDialog" autofocus aria-label="Tutup unduhan">${ico('x', 21)}</button>
    <span data-apk-version>${kicker}</span>
    <h2 id="apkTitle">${heading}</h2>
    <small class="apkCostumeTag">${esc(costumeTag)}</small>
    ${img(worn(active))}
   </div>
   <div class="apkBody">
    <p id="apkNote">${note}</p>
    <a href="${esc(info.href)}" rel="noopener noreferrer" class="apkLink">${ico('download', 21)} Unduh APK Android <span>${esc(info.size)}</span></a>
    <button type="button" class="apkProfileBtn" id="apkSaveProfile">${ico('file-text', 19)} Simpan File Profil</button>
    <small>Berkas resmi dari GitHub Releases · Mintalah bantuan orang tua saat memasang aplikasi.</small>
   </div>`;
  $('#closeApkDialog', panel).onclick = () => {
    if (isMilestone && typeof dismissApkNudge201 === 'function') dismissApkNudge201(false);
    panel.close();
  };
  $('#apkSaveProfile', panel).onclick = () => exportProfileBackup201(null, { includeFamily: true });
  $('.apkLink', panel).onclick = () => {
    if (isMilestone && typeof dismissApkNudge201 === 'function') dismissApkNudge201(false);
  };
}
function openApkDownloadDialog201(preferredLook = null, opts = {}) {
  const panel = $('#apkDownload');
  if (!panel) return;
  renderApkDialogContent201(panel, preferredLook, opts);
  if (!panel.open) panel.showModal();
}
function installWebDownload() {
  if (!isWebDownloadEligible201()) return;
  const panel = document.createElement('dialog');
  panel.id = 'apkDownload';
  panel.className = 'webOnly';
  panel.setAttribute('aria-labelledby', 'apkTitle');
  panel.setAttribute('aria-describedby', 'apkNote');
  renderApkDialogContent201(panel);
  panel.addEventListener('click', (e) => {
    if (e.target === panel) panel.close();
  });
  panel.addEventListener('close', () => {
    if (panel.dataset.mode === 'milestone' && typeof dismissApkNudge201 === 'function') {
      dismissApkNudge201(false);
    }
  });
  $('#dock').after(panel);
  if ($('#mobileApk')) {
    $('#mobileApk').onclick = () => {
      $('#menu').close();
      openApkDownloadDialog201();
    };
  }
  if ($('#mobileSaveProfile')) {
    $('#mobileSaveProfile').onclick = () => {
      $('#menu').close();
      exportProfileBackup201(null, { includeFamily: true });
    };
  }
  if (apkSource) {
    apkSource.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      openApkDownloadDialog201();
    });
  }
  applyApkReleaseUi201();
  fetchLatestApkRelease201();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isWebDownloadEligible201()) fetchLatestApkRelease201();
  });
  if (typeof installWebAutoFullscreen201 === 'function') installWebAutoFullscreen201();
}
installWebDownload();
if (typeof installCustomSelects202 === 'function') installCustomSelects202();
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
  if (['bk_progres_v1', 'bk_galaksi_v1', 'bk_options_v2'].includes(e.key)) {
    applyLook();
    controls();
    if ($('.closet') && !$('dialog[open]')) closet();
    else if ($('.universe') && !$('dialog[open]')) router();
  }
});
window.addEventListener('hashchange', router);
router();
bindFamily();
function finishLaunch() {
  const splash = $('#launch19');
  if (!splash) return;
  const opts = settings();
  const lines=voices200.kokoLoadingLines;
  const greeting=lines[Math.floor(Math.random()*lines.length)];
  $('#launchGreeting',splash).textContent=greeting.teks;
  const active=wallet().active;
  splash.dataset.look=active.id;
  splash.dataset.skin=skinId(active);
  $('.launchKokoWrap',splash).innerHTML=liveKoko(active.id,'wave',220);
  $$('.launchStar,.launchOrbit',splash).forEach(el=>el.innerHTML=ico('star',22));
  const kokoImg=new Image();
  kokoImg.src=assetPath('rig-'+skinId(active)+'.webp');
  narrate200(greeting.teks,greeting.file);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const skipBtn = $('#launchSkip', splash);
  let closed = false;
  let hardTimer = null;
  let exitTimer = null;

  const dismiss = (immediate = false) => {
    // Lewati tetap dapat mempercepat penutupan selama transisi keluar.
    if (!splash.isConnected || (closed && !immediate)) return;
    closed = true;
    clearTimeout(hardTimer);
    clearTimeout(exitTimer);
    document.removeEventListener('keydown', onKey);
    const finish = () => {
      splash.remove();
      window.dispatchEvent(new Event('bk-launch-done'));
    };
    if (immediate) {
      finish();
      return;
    }
    splash.classList.add('ready');
    exitTimer = setTimeout(finish, reduced ? 160 : 280);
  };
  const onKey = (e) => {
    if (e.key === 'Escape') dismiss(false);
  };
  document.addEventListener('keydown', onKey);
  splash.onclick=()=>{stopVoice();dismiss(true)};
  if(skipBtn)skipBtn.onclick=e=>{e.stopPropagation();splash.onclick()};

  requestAnimationFrame(() => splash.classList.add('live'));
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const holdMs = (reduced||opts.still||opts.lite||opts.focus) ? 1250 : 1700;
  const ready = Promise.allSettled([
    document.fonts?.ready,
    kokoImg?.decode?.().catch(() => {}),
    delay(holdMs),
  ]);
  hardTimer = setTimeout(() => dismiss(false), reduced ? 1400 : 1900);
  ready.then(() => dismiss(false));
}
finishLaunch();
const bar = $('#header');
function measureBar() {
  const pixels = $('.profileStickyHead',app)?.offsetHeight || bar.offsetHeight;
  document.documentElement.style.setProperty('--barHeight', pixels+'px');
}
if (typeof ResizeObserver === 'function') {
  const size = new ResizeObserver(measureBar);
  size.observe(bar);
  size.observe($('.profileStickyHead'));
}
measureBar();
let lastLandscape116 = innerWidth > innerHeight;
function syncLabOrientation116() {
  const nowLandscape = innerWidth > innerHeight;
  if (nowLandscape === lastLandscape116) return;
  lastLandscape116 = nowLandscape;
  measureBar();
  if ($('.labSingle', app)) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  const activeClock = $('#panel .exp-jam .timeStack', app);
  if (activeClock) {
    const topBar = Math.max(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--barHeight')) || 0, bar?.offsetHeight || 0);
    if (activeClock.getBoundingClientRect().top < topBar + 8) {
      activeClock.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
}
window.addEventListener('resize', syncLabOrientation116, { passive: true });
window.addEventListener('orientationchange', () => setTimeout(syncLabOrientation116, 40));
