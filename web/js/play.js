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
  setTimeout(dismiss, 2100);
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
  }[id];
  wave.innerHTML = Array.from(
    { length: 18 },
    (_, i) =>
      `<i style="left:${(i * 37) % 100}%;--drift:${((i % 5) - 2) * 24}px;--delay:${(i % 6) * 45}ms">${ico(icon, 22 + 11 * (i % 4))}</i>`,
  ).join('');
  document.body.append(wave);
  setTimeout(() => wave.remove(), 1340);
}
function kokoFace(feel, size = 53) {
  const eyes = {
    happy: 'M31 45q5-9 10 0M59 45q5-9 10 0',
    curious: 'M29 35l9-4m21 1 9 1',
    think: 'M30 33l10 3m19 0 10-3',
    support: 'M30 36q4-5 10-4m19 0q5-1 10 4',
    proud: 'M31 46q5-10 10 0M59 46q5-10 10 0',
  };
  const open = feel !== 'proud' && feel !== 'happy';
  const tip = feel === 'curious' ? '?' : feel === 'think' ? '…' : '';
  const mouth =
    feel === 'curious'
      ? 'M47 68q3-6 6 0q-3 6-6 0'
      : feel === 'think'
        ? 'M45 69l9-2'
        : feel === 'support'
          ? 'M42 65Q50 74 58 65'
          : 'M40 64Q50 68 60 64Q51 84 40 64';
  return `<svg class="kokoFace ${feel}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 100 100">
    <circle fill="var(--sky-face,#ceddff)" cx="50" cy="53" r="44"/>
    <g fill="#c7bed1" stroke="#897b99" stroke-width="1.5"><circle cx="19" cy="42" r="18"/><circle cx="81" cy="42" r="18"/></g>
    <g fill="#ffbdad"><circle cx="19" cy="42" r="11"/><circle cx="81" cy="42" r="11"/></g>
    <path d="M18 52Q18 25 44 21l-2-7 10 5 6-6 1 8Q82 26 82 52C85 94 15 94 18 52" fill="#c6c0cf" stroke="#92869d" stroke-width="1.2"/>
    <path d="M24 58Q33 47 50 55Q68 46 76 60C70 88 30 88 24 58" fill="#fff8e9"/>
    <g fill="#ff978d"><ellipse cx="30" cy="56" rx="5" ry="3"/><ellipse cx="70" cy="56" rx="5" ry="3"/></g>
    <g stroke="#423047" stroke-width="3.1" stroke-linecap="round" fill="none"><path d="${eyes[feel]}"/></g>
    ${open ? [36, 64].map((x) => `<g class="blink"><ellipse cx="${x}" cy="46" rx="5" ry="6.5" fill="#35263c"/><circle cx="${x + (feel === 'think' ? 1 : -1)}" cy="43" r="2" fill="#fff"/></g>`).join('') : ''}
    <rect x="43" y="46" width="14" height="15" rx="7" fill="#3e3042"/><ellipse cx="48" cy="49" rx="3" ry="1.6" fill="#a08eaa"/>
    <path d="${mouth}" stroke="#4d2e43" stroke-width="2.4" stroke-linecap="round" fill="${open ? 'none' : '#ec6467'}"/>
    ${tip ? `<text x="83" y="27" fill="#483397" stroke="white" stroke-width="4" paint-order="stroke" font-size="31" font-weight="900" text-anchor="middle">${tip}</text>` : ''}
    ${feel === 'proud' ? '<path d="M33 22L28 6l13 6L50 1l9 11 13-6-5 16z" fill="#ffda43" stroke="#dd8113" stroke-width="2"/>' : ''}</svg>`;
}
function mobileDock() {
  const nav = $('#dock');
  const current = location.hash.slice(2).split('/')[0];
  const map = ['', 'galaksi', 'planet', 'misi', 'adat', 'jelajah'].includes(current);
  const key = map
    ? ''
    : ['bab', 'main', 'kuis', 'ujian', 'latih', 'progres'].includes(current)
      ? 'kelas'
      : current === 'pratinjau'
        ? 'kostum'
        : current === 'urutan'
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
  $('#dockProfile').onclick = openProfile;
}
