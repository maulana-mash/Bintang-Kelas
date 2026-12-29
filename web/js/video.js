// Pemutar Video Interaktif "Hitung bersama Koko" (48 dtk, 6 segmen, subtitle VTT, mode jeda sebelum jawaban).
import { $, $$, esc, beep } from './ui.js';
import { ico } from './icons.js';

const VIDEO_SEGMENTS = [
  { start: 0, pauseAt: 4.8, answerAt: 5.12, title: 'Galaksi', q: '2 bintang + 3 bintang = ?', opsi: ['4', '5', '6'], kunci: '5' },
  { start: 8, pauseAt: 12.8, answerAt: 13.12, title: 'Laut', q: '3 gelembung + 1 gelembung = ?', opsi: ['3', '4', '5'], kunci: '4' },
  { start: 16, pauseAt: 20.8, answerAt: 21.12, title: 'Rimba', q: '1 daun + 2 daun = ?', opsi: ['2', '3', '4'], kunci: '3' },
  { start: 24, pauseAt: 28.8, answerAt: 29.12, title: 'Es', q: '4 kristal + 2 kristal = ?', opsi: ['5', '6', '7'], kunci: '6' },
  { start: 32, pauseAt: 36.8, answerAt: 37.12, title: 'Surya', q: '2 mentari + 2 mentari = ?', opsi: ['3', '4', '5'], kunci: '4' },
  { start: 40, pauseAt: 44.8, answerAt: 45.12, title: 'Nusantara', q: '2 angklung + 1 angklung = ?', opsi: ['2', '3', '4'], kunci: '3' },
];

export function openKokoVideo() {
  let d = document.getElementById('videoDialog');
  if (!d) {
    d = document.createElement('dialog');
    d.id = 'videoDialog';
    d.setAttribute('aria-labelledby', 'videoTitle');
    document.body.append(d);
  }
  d.innerHTML = `
    <div class="row">
      <h2 id="videoTitle">Hitung bersama Koko</h2>
      <button class="round" type="button" id="xVideo" aria-label="Tutup">${ico('x')}</button>
    </div>
    <p class="videoLead">Tonton 6 dunia belajar. Mode interaktif akan menjeda sebelum jawaban muncul.</p>
    <div class="videoShell">
      <video id="kokoVid" controls playsinline preload="metadata" aria-label="Video Hitung bersama Koko">
        <source src="./assets/Hitung-bersama-Koko.mp4" type="video/mp4" />
        <track kind="captions" srclang="id" label="Bahasa Indonesia" src="./assets/Hitung-bersama-Koko.vtt" default />
      </video>
      <div id="videoQuiz" class="videoQuiz" hidden></div>
    </div>
    <div class="videoControls">
      <label class="switch"><input type="checkbox" id="interactiveVid" checked /><span>Mode interaktif (jeda sebelum jawaban)</span></label>
      <div class="videoBtns">
        <button type="button" class="btn soft" id="vidReplay">${ico('rotate-ccw', 18)} Ulangi</button>
        <button type="button" class="btn primary" id="vidSkip">${ico('arrow-right', 18)} Lewati segmen</button>
      </div>
    </div>
    <p id="vidNote" role="status" class="videoNote"></p>
  `;
  const vid = $('#kokoVid', d);
  const quizBox = $('#videoQuiz', d);
  const note = $('#vidNote', d);
  const inter = $('#interactiveVid', d);
  const asked = new Set();

  const resumeAudio = () => window.KokoBgm?.resume?.();
  const close = () => {
    vid.pause();
    d.close();
    resumeAudio();
  };
  $('#xVideo', d).onclick = close;
  d.onclose = resumeAudio;
  d.onclick = (e) => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        close();
    }
  };
  vid.onplay = () => window.KokoBgm?.pause?.();
  vid.onerror = () => {
    note.textContent = 'Video belum bisa diputar di perangkat ini. Kamu tetap bisa melanjutkan semua latihan di aplikasi.';
  };
  vid.ontimeupdate = () => {
    if (!inter.checked || vid.paused) return;
    const t = vid.currentTime;
    const segIdx = VIDEO_SEGMENTS.findIndex((s) => t >= s.pauseAt && t < s.answerAt && !asked.has(s.start));
    if (segIdx < 0) return;
    const seg = VIDEO_SEGMENTS[segIdx];
    asked.add(seg.start);
    vid.pause();
    quizBox.hidden = false;
    quizBox.innerHTML = `
      <b>${esc(seg.title)} · ${esc(seg.q)}</b>
      <div class="answers three">${seg.opsi.map((o) => `<button type="button" data-vq="${esc(o)}">${esc(o)}</button>`).join('')}</div>
    `;
    $$('[data-vq]', quizBox).forEach((btn) => {
      btn.onclick = () => {
        const ok = btn.dataset.vq === seg.kunci;
        beep(ok);
        if (typeof bgmPlayVoice === 'function') bgmPlayVoice(ok ? 'tepat' : 'coba');
        note.textContent = ok
          ? `Tepat! Jawabannya ${seg.kunci}. Lanjut menonton pembahasannya.`
          : `Hampir tepat! Coba lihat pembahasannya (${seg.kunci}).`;
        quizBox.hidden = true;
        vid.currentTime = seg.answerAt;
        vid.play().catch(() => {});
      };
    });
  };
  $('#vidReplay', d).onclick = () => {
    asked.clear();
    quizBox.hidden = true;
    note.textContent = '';
    vid.currentTime = 0;
    vid.play().catch(() => {});
  };
  $('#vidSkip', d).onclick = () => {
    quizBox.hidden = true;
    const cur = vid.currentTime;
    const next = VIDEO_SEGMENTS.find((s) => s.start > cur + 0.5);
    if (next) {
      vid.currentTime = next.start;
      vid.play().catch(() => {});
    } else {
      close();
    }
  };

  window.KokoBgm?.pause?.();
  if (!d.open) d.showModal();
}
