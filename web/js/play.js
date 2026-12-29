import {
  $,
  $$,
  img,
  page,
  back,
  beep,
  burst,
  earn,
  profile,
  settings,
  read,
  link,
  label,
  focusEl,
  stars,
} from './ui.js';
import { ico } from './icons.js';
import { rewardSummary, worn } from './wallet.js';

// Pointer capture permits dragging outside a tile without trapping vertical
// scrolling elsewhere. A short tap and keyboard activation keep native clicks.
function dragTiles(nodes, target, drop) {
  for (const tile of nodes) {
    let ghost,
      over,
      point,
      block = false;
    tile.addEventListener(
      'click',
      (e) => {
        if (block && e.detail) {
          e.preventDefault();
          e.stopImmediatePropagation();
          block = false;
        }
      },
      true,
    );
    const clean = () => {
      ghost?.remove();
      over?.classList.remove('aimAt');
      ghost = over = point = null;
      tile.classList.remove('lifting');
    };
    const locate = (e) => document.elementFromPoint(e.clientX, e.clientY)?.closest(target);
    tile.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0 || tile.disabled) return;
      clean();
      block = false;
      point = [e.clientX, e.clientY];
      tile.setPointerCapture(e.pointerId);
    };
    tile.onpointermove = (e) => {
      if (!point || !e.isPrimary || !tile.isConnected) return;
      if (!ghost && Math.hypot(e.clientX - point[0], e.clientY - point[1]) < 7) return;
      if (!ghost) {
        ghost = document.createElement('span');
        ghost.className = 'tileGhost';
        ghost.textContent = tile.textContent;
        ghost.setAttribute('aria-hidden', 'true');
        ghost.style.width = Math.min(tile.offsetWidth, 200) + 'px';
        document.body.append(ghost);
        tile.classList.add('lifting');
      }
      ghost.style.left = e.clientX + 'px';
      ghost.style.top = e.clientY + 'px';
      const t = locate(e);
      over?.classList.remove('aimAt');
      over = t !== tile && !t?.disabled ? t : null;
      over?.classList.add('aimAt');
    };
    tile.onpointerup = (e) => {
      if (!point || !e.isPrimary) return;
      const moved = !!ghost,
        t = locate(e);
      clean();
      if (!moved) return;
      block = true;
      if (t && t !== tile && !t.disabled) drop(tile, t);
    };
    tile.onlostpointercapture = tile.onpointercancel = clean;
  }
}
function orderGame() {
  const grade = profile().kelas,
    last = read('bk_coach_v1', []).find((v) => v.id === 'urutan' && v.grade === grade);
  const tier =
    settings().level === 'easy' ? 0 : settings().level === 'hard' ? 2 : last ? mastery(last) : 1;
  const meta = {
    title: 'Jalur angka · ' + levelNames[tier],
    href: 'urutan',
    key: 'A-' + grade + '-urutan-' + tier,
    topic: 'urutan',
    grade,
  };
  const cap = grade < 2 ? [5, 8, 10][tier] : grade < 4 ? [12, 32, 100][tier] : [50, 200, 900][tier];
  const random = (n) => Math.floor(Math.random() * n);
  let stage = 0,
    points = 0;
  page(
    'Jalur angka',
    '',
    `<div class="coachBubble">${kokoFace('happy')}<div><b>${label(grade)} · ${levelNames[tier]}</b><p>Temani Koko menyusun jalur. Ada tiga tantangan!</p></div></div><article id="pathPanel" class="sheet workspace"></article>`,
    back('lab', 'Lab interaktif'),
    'narrow',
  );
  const el = $('#pathPanel');
  function show() {
    let picked = null,
      done = false,
      attempt = 0;
    const slider = stage === 2,
      reverse = stage === 1,
      size = grade < 2 ? 3 : 3 + tier;
    const set = new Set();
    while (set.size < size) set.add(1 + random(cap));
    const sorted = [...set].sort((a, b) => (reverse ? b - a : a - b));
    const cards = shuffleCards(sorted);
    if (cards.every((n, i) => n === sorted[i])) cards.push(cards.shift());
    const step = grade < 2 ? 1 : [1, 2, 5][tier],
      start = 1 + random(Math.max(1, cap - 4 * step)),
      answer = start + 2 * step;
    const prompt = slider
      ? 'Angka berapa yang hilang?'
      : reverse
        ? 'Dari besar ke kecil'
        : 'Dari kecil ke besar';
    el.innerHTML = `<div class="task pathTask"><div class="row"><strong>Tantangan ${stage + 1} dari 3</strong>${ico('flag')}</div>${meter(stage, 3)}<h2 tabindex="-1">${prompt}</h2>
      ${
        slider
          ? `<p>Geser roket ke angka yang tepat.</p>
        <div class="patternLine">${Array.from({ length: 5 }, (_, i) => `<b>${i === 2 ? '?' : start + i * step}</b>`).join('')}</div>
        <div class="orbitSlider"><span id="rocketPos">${img('roket')}<output id="rocketNum"></output></span>
        <input id="rocketBar" type="range" min="${start}" max="${start + 4 * step}" step="1" value="${start}" aria-label="Angka roket"></div>
        <div class="row sliderButtons"><button class="btn soft" id="less" aria-label="Kurangi satu">${ico('minus')}</button><span>${start} – ${start + step * 4}</span><button class="btn soft" id="more" aria-label="Tambah satu">${ico('plus')}</button></div>`
          : `<p>Seret angka ke tempatnya, atau ketuk dua angka untuk bertukar.</p>
        <div class="orderTrack" style="--slots:${size}">${cards.map((n, i) => `<button data-tile="${i}" aria-pressed="false">${n}</button>`).join('')}</div>`
      }
        <div id="pathFeedback" role="status"></div><div class="actions"><button class="btn primary" id="checkPath">Periksa ${ico('check')}</button></div></div>`;
    const buttons = $$('[data-tile]', el),
      bar = $('#rocketBar');
    const clear = () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(picked === b)));
      $('#pathFeedback').innerHTML = '';
    };
    function exchange(a, b) {
      if (done) return;
      [a.textContent, b.textContent] = [b.textContent, a.textContent];
      picked = null;
      clear();
    }
    buttons.forEach(
      (b) =>
        (b.onclick = () => {
          if (picked && b !== picked) return exchange(picked, b);
          picked = picked ? null : b;
          clear();
        }),
    );
    dragTiles(buttons, '[data-tile]', exchange);
    if (bar) {
      const sync = () => {
        $('#rocketNum').textContent = bar.value;
        const r = (+bar.value - start) / (step * 4);
        $('#rocketPos').style.left = `calc(${r * 100}% + ${(0.5 - r) * 40}px)`;
        $('#less').disabled = bar.value === bar.min;
        $('#more').disabled = bar.value === bar.max;
        clear();
      };
      const rocket = $('#rocketPos');
      function moveRocket(ev) {
        if (bar.disabled || !rocket.hasPointerCapture(ev.pointerId)) return;
        const rect = bar.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (ev.clientX - rect.left - 20) / (rect.width - 40)));
        bar.value = Math.round(start + 4 * step * ratio);
        sync();
      }
      rocket.onpointerdown = (ev) => {
        if (!bar.disabled && ev.isPrimary) {
          ev.preventDefault();
          rocket.setPointerCapture(ev.pointerId);
        }
      };
      rocket.onpointermove = moveRocket;
      rocket.onpointerup = moveRocket;
      bar.oninput = sync;
      $('#less').onclick = () => {
        bar.stepDown();
        sync();
      };
      $('#more').onclick = () => {
        bar.stepUp();
        sync();
      };
      sync();
    }
    const submit = $('#checkPath');
    submit.onclick = () => {
      if (done) return;
      const ok = slider ? +bar.value === answer : buttons.every((b, i) => +b.textContent === sorted[i]);
      logChoice(meta, null, stage, ok, attempt > 0);
      if (ok && attempt === 0) points++;
      attempt++;
      if (typeof bgmStinger === 'function') bgmStinger(ok ? 'win' : 'nudge');
      else beep(ok);
      if (ok) pulseKoko();
      const note = slider
        ? 'Setiap langkah bertambah ' + step + '.'
        : reverse
          ? 'Angka terbesar ada di kiri. Mulai dari ' + sorted[0] + '.'
          : 'Angka terkecil ada di kiri. Mulai dari ' + sorted[0] + '.';
      $('#pathFeedback').innerHTML = banner(
        ok,
        ok ? (slider ? 'Angka yang hilang adalah ' + answer + '.' : 'Urutannya sudah tepat!') : note,
      );
      const bubbleFace = $('.coachBubble .kokoFace');
      if (bubbleFace) {
        bubbleFace.classList.remove('kokoCheer', 'answerNudge');
        void bubbleFace.offsetWidth;
        bubbleFace.classList.add(ok ? 'kokoCheer' : 'answerNudge');
      }
      if (!ok) {
        $('#pathFeedback .feedback')?.classList.add('answerNudge');
        return;
      }
      done = true;
      buttons.forEach((b) => (b.disabled = true));
      if (slider) for (const b of [bar, $('#less'), $('#more')]) b.disabled = true;
      burst($('#pathFeedback .feedback'));
      submit.innerHTML = (slider ? 'Lihat hasil' : 'Lanjut') + ' ' + ico('arrow-right');
      focusEl(submit);
      submit.onclick = () => {
        if (++stage < 3) {
          show();
          focusEl($('#pathPanel h2'));
          return;
        }
        const result = earn(meta.key, meta.title, meta.href, points, 3);
        el.innerHTML = `<div class="result">${kokoFace('proud', 86)}<h2 tabindex="-1">Jalur selesai!</h2>${stars(result.stars)}<p>${points} dari 3 tepat di percobaan pertama.</p>${rewardSummary(result.added)}<div class="actions"><button class="btn soft" id="newPath">Coba lagi</button>${link('progres', 'Progres', 'trophy')}</div></div>`;
        $('#newPath').onclick = orderGame;
        focusEl($('h2', el));
        burst($('.result', el));
        if (result.stars > 0 && typeof bgmStinger === 'function') bgmStinger('fanfare');
      };
    };
  }
  show();
}
function pulseKoko(finish = false) {
  if (settings().vibrate === false) return;
  if (window.KokoDevice) window.KokoDevice.pulse?.(finish);
  else navigator.vibrate?.(finish ? 28 : 14);
}
function calm() {
  return (
    document.documentElement.classList.contains('still') ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
function welcomeKoko() {
  $('#kokoWelcome')?.remove();
  if (calm()) return;
  const name = profile().nama || 'teman',
    look = wallet().active;
  const box = document.createElement('button');
  box.id = 'kokoWelcome';
  box.type = 'button';
  box.className = 'galaxyStage';
  box.dataset.look = look.id;
  box.innerHTML = `<span class="greetArt">${img(worn(look))}${ico('star', 37)}${ico('star', 25)}${ico('star', 21)}</span><strong></strong><span>Yuk, belajar bersama Koko!</span><small>Ketuk untuk mulai</small>`;
  $('strong', box).textContent = 'Hai, ' + name + '!';
  document.body.append(box);
  const dismiss = () => box.remove();
  box.onclick = dismiss;
  setTimeout(dismiss, 1380);
}
function sceneChange(id) {
  if (calm()) return;
  $('.worldSweep')?.remove();
  const wave = document.createElement('div');
  wave.className = 'worldSweep ' + id;
  wave.setAttribute('aria-hidden', 'true');
  const icon = {
    rimba: 'leaf',
    surya: 'sun',
    es: 'snow',
    nusantara: 'house',
    orbit: 'star',
    laut: 'bubble',
    prasejarah: 'fossil',
    pertanian: 'sprout',
    bajak: 'compass',
    robotika: 'cpu',
    kerajaan: 'crown',
    transportasi: 'train',
    laboratorium: 'flask-conical',
  }[id] || 'star';
  wave.innerHTML = Array.from(
    { length: 18 },
    (_, i) =>
      `<i style="left:${(i * 37) % 100}%;--drift:${((i % 5) - 2) * 24}px;--delay:${(i % 6) * 45}ms">${ico(icon, 22 + 11 * (i % 4))}</i>`,
  ).join('');
  document.body.append(wave);
  setTimeout(() => wave.remove(), 1340);
}
function kokoFace(feel,size=53){
  return liveKoko(wallet().active.id,feel,size);
}
function mobileDock() {
  const nav = $('#dock');
  const current = location.hash.slice(2).split('/')[0];
  const map = ['', 'galaksi', 'planet', 'misi', 'adat', 'jelajah', 'tujuan', 'ekspedisi','final','medali'].includes(current);
  const key = map
    ? ''
    : ['bab', 'main', 'kuis', 'ujian', 'latih', 'progres'].includes(current)
      ? 'kelas'
      : current === 'pratinjau'
        ? 'kostum'
        : ['urutan','studio','irama','audio-latih'].includes(current)
          ? 'lab'
          : current;
  nav.innerHTML =
    [
      ['', journey().icon, 'Peta'],
      ['kelas', 'book-open', 'Kelas'],
      ['lab', 'flask-conical', 'Lab'],
      ['kostum', 'shirt', 'Kostum'],
    ]
      .map(
        ([k, icon, name]) =>
          `<a href="#/${k}" ${key === k ? 'aria-current="page"' : ''}>${ico(icon, 23)}${name}</a>`,
      )
      .join('') + `<button id="dockProfile">${ico('user-round', 23)}Profil</button>`;
  if(current==='profil')$('#dockProfile').setAttribute('aria-current','page');
  $('#dockProfile').onclick = openProfile;
}

export function rhythmGame() {
  const patterns = [
    [0, 1, 0, 2],
    [1, 0, 2, 1],
    [2, 1, 0, 2, 0],
  ];
  let level = 0,
    step = 0,
    holding = false,
    ready = false,
    muted = false,
    slow = false,
    firstTryWins = 0,
    missed = false,
    runId = 0;

  page(
    'Ikuti Irama Koko',
    'Amati angka yang menyala dan dengarkan ketukannya, lalu ulangi polanya.',
    `<article id="rhythmPanel" class="sheet workspace"></article>`,
    back('lab', 'Lab interaktif'),
    'narrow',
  );
  const el = $('#rhythmPanel');

  function render() {
    const seq = patterns[level];
    el.innerHTML = `<div class="task">
      <div class="row"><strong>Pola ${level + 1} dari ${patterns.length}</strong>
        <label class="rhythmOpt"><input type="checkbox" id="rSlow" ${slow ? 'checked' : ''}> Tempo lambat</label>
        <label class="rhythmOpt"><input type="checkbox" id="rMute" ${muted ? 'checked' : ''}> Mode senyap</label>
      </div>
      ${meter(level, patterns.length)}
      <h2 tabindex="-1">Ulangi ${seq.length} ketukan ini</h2>
      <div class="rhythmPads"><button type="button" data-pad="0">1</button><button type="button" data-pad="1">2</button><button type="button" data-pad="2">3</button></div>
      <div id="rhythmStatus" class="feedbackBox" role="status">Tekan Contoh untuk melihat urutan angka.</div>
      <div class="actions"><button type="button" class="btn primary" id="rPlay">${ico('play', 18)} Contoh</button></div>
    </div>`;
    const status = $('#rhythmStatus', el);
    const pads = $$('[data-pad]', el);
    $('#rSlow', el).onchange = (e) => (slow = e.target.checked);
    $('#rMute', el).onchange = (e) => (muted = e.target.checked);

    const strike = (n) => {
      if (!muted && typeof window.kokoTapBeat === 'function') window.kokoTapBeat(n);
      else if (!muted) beep(true);
    };

    $('#rPlay', el).onclick = () => {
      if (holding) return;
      const myRun = ++runId;
      holding = true;
      ready = false;
      step = 0;
      $('#rPlay', el).disabled = true;
      status.textContent = '';
      if (!muted) window.kokoSpeakClip?.('irama', false);
      const gap = slow ? 950 : 650;
      seq.forEach((n, j) => {
        setTimeout(() => {
          if (myRun !== runId || !el.isConnected) return;
          strike(n);
          status.textContent += (j ? ' · ' : '') + (n + 1);
          pads[n].classList.add('lit');
          setTimeout(() => pads[n]?.classList.remove('lit'), Math.round(gap * 0.65));
        }, j * gap);
      });
      setTimeout(() => {
        if (myRun !== runId || !el.isConnected) return;
        holding = false;
        ready = true;
        if ($('#rPlay', el)) $('#rPlay', el).disabled = false;
        status.textContent = 'Sekarang giliranmu! Ketuk tombol 1, 2, atau 3.';
      }, seq.length * gap + 120);
    };

    pads.forEach((p, n) => {
      p.onclick = () => {
        if (!ready || holding) return;
        strike(n);
        p.classList.add('lit');
        setTimeout(() => p.classList.remove('lit'), 180);
        if (n !== seq[step]) {
          missed = true;
          step = 0;
          status.textContent = 'Belum pas, coba ulangi dari awal atau tekan Contoh.';
          window.kokoSpeakClip?.('coba');
          return;
        }
        step++;
        status.textContent = `${step} dari ${seq.length} ketukan tepat!`;
        if (step === seq.length) {
          ready = false;
          if (!missed) firstTryWins++;
          missed = false;
          window.kokoSpeakClip?.('tepat');
          burst(el);
          if (level + 1 < patterns.length) {
            level++;
            setTimeout(render, 650);
          } else {
            const st = earn('irama', 'Ikuti Irama Koko', 'irama', Math.max(1, firstTryWins), patterns.length);
            if (typeof recordDailyActivity === 'function') recordDailyActivity('irama');
            el.innerHTML = `<div class="result">${kokoFace('proud', 84)}<h2 tabindex="-1">Irama Selesai!</h2>${stars(st.stars)}<p>Kamu berhasil menuntaskan semua ${patterns.length} pola irama!</p>${rewardSummary(st.added)}<div class="actions"><button type="button" class="btn soft" id="rAgain">Main lagi</button>${link('', 'Kembali ke peta', 'orbit')}</div></div>`;
            $('#rAgain', el).onclick = rhythmGame;
            focusEl($('h2', el));
            window.kokoSpeakClip?.('bintang', true);
          }
        }
      };
    });
  }
  render();
}

export function audioPractice(worldFilter = '') {
  const worlds = ['orbit', 'laut', 'rimba', 'es', 'surya', 'nusantara'];
  const activeW = worlds.includes(worldFilter) ? worldFilter : 'orbit';
  const list = [
    ...CODEX_AUDIO_QUIZ.filter((q) => q.tema === activeW),
    ...CODEX_MAP_QUIZ.filter((q) => q.tema === activeW),
  ];
  const decorated = list.map((q) => {
    if (!q.stimulus) return q;
    const { objek, awal, tambah } = q.stimulus;
    const total = awal + tambah;
    const art = `<div class="objects" aria-label="${awal} ${objek} ditambah ${tambah} ${objek}">${Array.from(
      { length: total },
      (_, idx) => `<button type="button" class="buah" aria-pressed="false" aria-label="${objek} ${idx + 1}">${idx < awal ? '★' : '✦'}</button>`,
    ).join('')}<small>${awal} + ${tambah} ${objek}</small></div>`;
    return { ...q, art };
  });
  const meta = {
    key: 'audio-' + activeW,
    href: 'audio-latih/' + activeW,
    title: 'Latihan Dunia ' + activeW[0].toUpperCase() + activeW.slice(1),
  };
  page(
    meta.title,
    '18 latihan berjenjang & 30 soal peta Koko. Ketuk bintang untuk menghitung satu per satu.',
    `<div class="tabs">${worlds.map((w) => `<a class="btn ${w === activeW ? 'primary' : 'soft'}" href="#/audio-latih/${w}">${w[0].toUpperCase() + w.slice(1)}</a>`).join('')}</div>
    <article id="audioPracticePanel" class="sheet workspace"></article>`,
    back('', 'Beranda'),
    'narrow',
  );
  const el = $('#audioPracticePanel');
  const run = () => {
    const st = session();
    training(el, decorated, meta, st, () => {
      if (typeof recordDailyActivity === 'function') recordDailyActivity('audio-' + activeW);
      el.innerHTML = `<div class="result">${kokoFace('proud', 84)}<h2 tabindex="-1">Latihan Selesai!</h2>${stars(st.result.stars)}<p>${st.result.benar} dari ${st.result.total} tepat di pilihan pertama.</p>${rewardSummary(st.result.added)}<div class="actions"><button type="button" class="btn soft" id="apAgain">Ulangi</button>${link('progres', 'Lihat progres', 'trophy')}</div></div>`;
      $('#apAgain', el).onclick = run;
      focusEl($('h2', el));
    });
  };
  run();
}
