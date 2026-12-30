// Satu sumber waktu untuk teks, pertanyaan, dan jeda enam adegan.
import { $, beep, stopVoice, settings } from './ui.js';
import { ico } from './icons.js';

const videoScenes = [
  ['Galaksi', 'bintang', 2, 3, 'Ayo, kita hitung bersama!'],
  ['Laut', 'gelembung', 3, 1],
  ['Rimba', 'daun', 1, 2],
  ['Es', 'kristal', 4, 2, 'Pelan-pelan, ya!'],
  ['Surya', 'mentari', 2, 2],
  ['Nusantara', 'angklung', 2, 1],
].map(([world, noun, x, y, intro], i) => {
  const answer = x + y;
  const options = [answer - 1, answer, answer + 1];
  const offset = [1, 0, 2, 0, 2, 1][i];
  return {world, answer, intro, start: i * 8, options: options.slice(offset).concat(options.slice(0, offset)),
    question: `${x} ${noun} ditambah ${y} lagi. Berapa semuanya?`,
    result: `${x} + ${y} = ${answer} ${noun}.${i === 5 ? ' Kamu hebat!' : ''}`};
});

export function openKokoVideo() {
  if ($('#videoDialog')?.open) return;
  stopVoice();
  window.KokoBgm?.pause();
  const d = document.createElement('dialog');
  d.id = 'videoDialog';
  d.className = 'videoDialog';
  d.setAttribute('aria-labelledby', 'videoTitle');
  d.innerHTML = `
    <div class="row"><h2 id="videoTitle">Hitung bersama Koko</h2>
      <button class="round" type="button" id="closeVid" aria-label="Tutup video">${ico('x')}</button></div>
    <div class="videoLayout">
      <video id="kokoVideo" controls playsinline preload="metadata" aria-label="Enam latihan penjumlahan">
        <source src="./assets/Hitung-bersama-Koko.mp4" type="video/mp4">
        <track kind="captions" srclang="id" label="Indonesia" src="./assets/Hitung-bersama-Koko.vtt">
      </video>
      <div class="lessonPanel">
        <strong id="vidChapter"></strong>
        <button class="textBtn" id="vidUnmute" type="button" hidden>Nyalakan suara</button>
        <p id="lessonCaption" aria-live="off"></p>
        <div id="videoQuizBar" role="status"></div>
        <div id="videoQuiz" hidden></div>
        <div class="videoControls">
          <button type="button" class="btn soft" id="vidText" aria-pressed="true">Teks</button>
          <button type="button" class="btn soft" id="vidInteractive" aria-pressed="false">Kuis</button>
          <button type="button" class="btn soft" id="vidRestart">Ulangi</button>
          <button type="button" class="btn soft" id="vidSkip">Lanjut</button>
        </div>
      </div>
    </div>`;
  document.body.append(d);
  const vid = $('#kokoVideo',d), quiz = $('#videoQuiz',d), note = $('#videoQuizBar',d);
  const caption = $('#lessonCaption',d), chapter = $('#vidChapter',d);
  const text = $('#vidText',d), interactive = $('#vidInteractive',d);
  const skip = $('#vidSkip',d);
  let loop = 0, index = -1, asked = -1, showing = false, withQuiz = false, withText = true;
  const opts = settings();
  vid.muted = !!opts.focus || opts.voice === false || level19('voice') === 0;
  vid.volume = level19('voice') / 100 || 0.8;
  const unmute = $('#vidUnmute', d);
  vid.onvolumechange = () => { unmute.hidden = !vid.muted && vid.volume > 0; };
  vid.onvolumechange();
  unmute.onclick = () => {
    vid.muted = false;
    if (!vid.volume) vid.volume = 0.8;
  };
  const nativeCaptions = () => vid.textTracks[0]?.mode === 'showing';
  function draw() {
    const i = Math.min(5, Math.floor(vid.currentTime / 8));
    const scene = videoScenes[i];
    const elapsed = vid.currentTime - scene.start;
    if (index !== i) {
      index = i;
      asked = -1;
      chapter.textContent = `${i + 1} / 6  ·  ${scene.world}`;
      note.textContent = withQuiz ? 'Kuis AKTIF · Tebak sebelum melihat jawaban.' : '';
      skip.textContent = i === 5 ? 'Selesai' : 'Lanjut';
    }
    const line = elapsed >= 5.12 ? scene.result :
      scene.intro && elapsed < (i === 0 ? 3.8 : 2.5) ? scene.intro : scene.question;
    if (caption.textContent !== line) caption.textContent = line;
    caption.hidden = !withText || nativeCaptions() || showing;
    if (withQuiz && !vid.paused && !vid.seeking && asked !== i && elapsed >= 4.45 && elapsed < 5.12) {
      asked = i;
      vid.pause();
      showing = true;
      caption.hidden = true;
      note.textContent = scene.question;
      quiz.hidden = false;
      quiz.innerHTML = scene.options.map(n => `<button type="button" class="btn soft" data-ans="${n}">${n}</button>`).join('');
      $('[data-ans]', quiz).focus({preventScroll: true});
    }
  }
  function resetQuiz() {
    showing = false;
    quiz.hidden = true;
    quiz.replaceChildren();
  }
  function play() {
    vid.play().catch(err => {
      if (err.name !== 'AbortError') note.textContent = 'Ketuk putar. Jika video belum tersedia, buka versi lengkap dengan folder aset.';
    });
  }
  function tick() {
    draw();
    if (!vid.paused && d.open) loop = requestAnimationFrame(tick);
  }
  vid.onplay = () => {
    if (showing) { resetQuiz(); note.textContent = ''; }
    cancelAnimationFrame(loop);
    tick();
  };
  vid.onpause = () => cancelAnimationFrame(loop);
  vid.ontimeupdate = draw;
  vid.onseeking = () => {
    if (showing) { resetQuiz(); note.textContent = ''; }
    if (vid.currentTime % 8 < 4.45) asked = -1;
  };
  vid.onseeked = draw;
  vid.textTracks.onchange = draw;
  vid.onended = () => { note.textContent = 'Enam dunia selesai. Mau menghitung lagi?'; };
  $('source', vid).onerror = () => { note.textContent = 'Video belum tersedia. Buka aplikasi lengkap beserta asetnya.'; };
  quiz.onclick = e => {
    const button = e.target.closest('[data-ans]');
    if (!button || !showing) return;
    const scene = videoScenes[index];
    const correct = Number(button.dataset.ans) === scene.answer;
    if (!vid.muted) beep(correct);
    resetQuiz();
    note.textContent = correct ? 'Tepat sekali!' : 'Yuk, hitung lagi bersama Koko.';
    vid.currentTime = scene.start + 5.12;
    vid.focus({preventScroll:true});
    play();
  };
  text.onclick = () => {
    withText = !withText;
    if (nativeCaptions()) vid.textTracks[0].mode = 'disabled';
    text.setAttribute('aria-pressed', String(withText));
    draw();
  };
  interactive.onclick = () => {
    withQuiz = !withQuiz;
    interactive.setAttribute('aria-pressed', String(withQuiz));
    resetQuiz();
    note.textContent = withQuiz ? 'Kuis AKTIF · Tebak sebelum melihat jawaban.' : '';
    if (vid.paused) play();
  };
  function seek(t) {
    resetQuiz();
    index = asked = -1;
    vid.currentTime = t;
    draw();
    play();
  }
  $('#vidRestart', d).onclick = () => seek(0);
  skip.onclick = () => index < 5 ? seek((index + 1) * 8) : d.close();
  $('#closeVid',d).onclick = () => d.close();
  const background = () => { if (document.hidden) vid.pause(); };
  document.addEventListener('visibilitychange',background);
  d.onclose = () => {
    document.removeEventListener('visibilitychange',background);
    cancelAnimationFrame(loop);
    vid.pause();
    d.remove();
    if (!document.hidden) window.KokoBgm?.resume();
  };
  d.showModal();
  draw();
}
