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
  assetPath,
  settings,
  prog,
  earn,
  beep,
  burst,
  stars,
  focusEl,
  stopVoice,
  speak,
  toast,
} from './ui.js';
import { looks, wallet, token, skinId, worn, buddy, applyLook, selectLook, rewardSummary } from './wallet.js';
import { journey, lessonWorld } from './worlds.js';
import { missions } from './expeditions.js';
import { training, session } from './learn.js';
import { NEW_WORLDS, CODEX_35_MISSIONS } from './koko_data.js';
import { hasRelic, addRelic, worldRelicCount, openRelicBag } from './daily.js';

let kokoFxRaf = 0;
function mountKokoFx(canvas, lookId) {
  if (kokoFxRaf) {
    cancelAnimationFrame(kokoFxRaf);
    kokoFxRaf = 0;
  }
  if (!canvas || typeof KokoFX === 'undefined') return;
  const reduced =
    document.documentElement.classList.contains('still') ||
    document.documentElement.classList.contains('focus') ||
    document.documentElement.classList.contains('lite') ||
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  const drawFrame = (ts) => {
    if (!canvas.isConnected) {
      kokoFxRaf = 0;
      return;
    }
    if (!document.hidden) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = canvas.clientWidth || 0;
      const h = canvas.clientHeight || 0;
      if (w > 0 && h > 0) {
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        KokoFX.paint(ctx, w, h, lookId, ts * 0.001, reduced, null);
      }
    }
    if (!reduced) kokoFxRaf = requestAnimationFrame(drawFrame);
  };
  kokoFxRaf = requestAnimationFrame(drawFrame);
}

const selectedGrade = () =>
  Number.isInteger(profile().kelas) && profile().kelas >= 0 && profile().kelas <= 9 ? profile().kelas : 3;
const missionWins = (m, all) => all[m.key]?.stars || 0;
const missionCount = (ms, all) => ms.filter((m) => missionWins(m, all) > 0).length;
const galaxyGrade = (n) =>
  `<label class="mapGrade">${ico('graduation-cap', 21)}<select aria-label="Kelas misi" id="mapGrade">${Array.from({ length: 10 }, (_, k) => `<option value="${k}" ${n === k ? 'selected' : ''}>${label(k)}</option>`).join('')}</select>${ico('chevron-down', 16)}</label>`;
function bindGrade() {
  const sel = $('#mapGrade');
  if (sel)
    sel.onchange = () => {
      const grade = Number(sel.value);
      sel.value = profile().kelas;
      guardAction(() => {
        write('bk_profil_v1', { ...profile(), kelas: grade });
        window.dispatchEvent(new Event('bk-change'));
        window.dispatchEvent(new Event('hashchange'));
        $('#mapGrade')?.focus({ preventScroll: true });
      });
    };
}
function mapStatus(ms, all) {
  return `<span class="miniStars" title="${missionCount(ms, all)} dari 3 misi selesai" aria-label="${missionCount(ms, all)} dari 3 misi selesai">${ms.map((m) => ico('star', 18, missionWins(m, all) ? 'done' : '')).join('')}</span>`;
}
function nextTask(n, all, world) {
  const track = world.stops.flatMap((p) => missions(p, n));
  return track.find((m) => !missionWins(m, all)) || track.find((m) => missionWins(m, all) < 3);
}
const mapRoute = `<svg aria-hidden="true" viewBox="0 0 1000 330" preserveAspectRatio="none" class="routeLine horizontal"><path d="M95 100 C180 72 177 219 296 218 S391 68 500 73 S593 220 704 218 S810 74 905 100"/></svg>
 <svg aria-hidden="true" class="routeLine vertical" viewBox="0 0 340 520" preserveAspectRatio="none"><path d="M84 61 C146 4 228 29 259 120 C107 120 234 235 84 235 C138 235 204 279 259 295 C105 298 239 420 84 420"/></svg>`;
const expMapRoute = `<svg aria-hidden="true" viewBox="0 0 1000 330" preserveAspectRatio="none" class="routeLine horizontal"><path d="M95 100 C180 72 177 219 296 218 S391 68 500 73 S593 220 704 218 S810 74 905 100"/></svg>
 <svg aria-hidden="true" class="routeLine vertical" viewBox="0 0 340 520" preserveAspectRatio="none"><path d="M85 78 Q170 42 255 78 C255 150 218 196 170 250 C122 304 85 350 85 421 Q170 456 255 421"/></svg>`;
export function mapHome(rest = '', previewId = '') {
  const active = wallet().active,
    preview = looks.find((l) => l.id === previewId);
  const skin = preview || active,
    world = journey(skin.id),
    n = selectedGrade(),
    all = prog();
  if (typeof bgmSetLook === 'function') bgmSetLook(skin.id);
  const isExp = !!world.isExpedition;
  const relicCount = isExp ? worldRelicCount(world.id) : 0;
  const task = isExp ? null : nextTask(n, all, world);
  const count = isExp
    ? relicCount
    : missionCount(
        world.stops.flatMap((p) => missions(p, n)),
        all,
      );
  const backToCloset = 'kostum/' + skin.id;
  const intro = isExp
    ? relicCount === 5
      ? world.meta.penutup
      : world.meta.pengantar
    : world.culture
      ? 'Pilih rumah adat dan temukan cerita dari lima daerah!'
      : world.id === 'surya'
        ? 'Ikuti jejak cahaya dan pilih bintang tujuanmu!'
        : 'Pilih ' + world.word + ', selesaikan misi, dan kumpulkan bintang!';

  const firstUnfound = isExp ? world.stops.findIndex((s) => !hasRelic(s.latihan)) : 0;
  const target = preview
    ? backToCloset
    : isExp
      ? `ekspedisi/${world.id}/${firstUnfound >= 0 ? firstUnfound : 0}`
      : task
        ? task.href
        : 'kostum';
  const launchNote = preview
    ? 'Pratinjau peta'
    : isExp
      ? relicCount === 5
        ? world.meta.lencana
        : `${relicCount}/5 benda temuan`
      : !task
        ? 'Semua misi sempurna'
        : count === 15
          ? 'Perbaiki rekormu'
          : count
            ? 'Misi selanjutnya'
            : 'Misi pertama';
  const launchTitle = preview
    ? skin.name
    : isExp
      ? relicCount === 5
        ? world.meta.wilayah + ' selesai!'
        : world.stops[firstUnfound >= 0 ? firstUnfound : 0].judul
      : task
        ? task.name
        : 'Semua tujuan sudah dijelajahi!';
  const detail = preview
    ? 'Intip peta tanpa menukar bintang.'
    : isExp
      ? relicCount === 5
        ? 'Buka Tas Temuan untuk melihat semua koleksimu.'
        : world.stops[firstUnfound >= 0 ? firstUnfound : 0].misi
      : task
        ? (task.planet.house?.region || task.planet.title) +
          ' · ' +
          (task.items ? task.items.length + ' soal' : '3 pasangan')
        : 'Pilih kostum favoritmu di Stasiun Koko.';
  app.innerHTML = `<section class="galaxyStage ${preview ? 'trial' : ''} ${isExp ? 'expMap route-' + world.meta.routeKind : ''}" data-look="${skin.id}" aria-labelledby="mapTitle">
 <canvas class="kokoFxCanvas" id="kokoFxCanvas" aria-hidden="true"></canvas>
 <div class="mapWrap">
 <div class="mapTitle"><h1 id="mapTitle">${world.heading} <span>${world.highlight}</span></h1>
 <p>${preview ? 'Ketuk gambar untuk mengenal setiap tujuan.' : intro}</p></div>
 <div class="mapHUD">${preview ? back(backToCloset, 'Kostum') : galaxyGrade(n)}
 ${preview ? `<span class="mapScore">${ico('eye', 18)} Pratinjau</span>` : isExp ? `<button type="button" class="mapScore relicBtn" id="openRelicBag" aria-label="Buka tas temuan ${relicCount} dari 5">${ico('backpack', 18)} ${relicCount}/5 temuan <span><i style="width:${(relicCount * 100) / 5}%"></i></span></button>` : `<a href="#/progres" class="mapScore" aria-label="${count} dari 15 misi selesai, buka progres">${ico('flag', 18)} ${count}/15 misi <span><i style="width:${(count * 100) / 15}%"></i></span></a>`}</div>
 <nav class="universe" aria-label="Peta ${world.name}">${isExp ? expMapRoute : mapRoute}
 ${world.stops
   .map((p, i) => {
     const ms = isExp ? [] : missions(p, n),
       score = isExp ? (hasRelic(p.latihan) ? 3 : 0) : missionCount(ms, all),
       tag = preview ? 'button' : 'a';
     const doneMark = !preview && (isExp ? hasRelic(p.latihan) : score === 3);
     return `<${tag} class="world world-${i} ${isExp ? 'expStop' : ''}" ${preview ? 'data-visit="' + i + '"' : 'href="#/' + p.route + '"'} style="--planet:${isExp ? world.meta.warnaJalur : p.color}" aria-label="${p.title}, ${p.discipline || p.subject}${preview ? '' : isExp ? (hasRelic(p.latihan) ? ', ditemukan' : ', belum ditemukan') : ', ' + score + ' dari 3 misi selesai'}">
 <span class="planetArt">${doneMark ? ico('badge-check', 30, 'achieved') : ''}${img(p.art)}</span>
 <b>${p.title}</b>${world.culture || isExp ? `<small class="schoolTag">${p.discipline}</small>` : ''}
 ${preview || isExp ? '' : mapStatus(ms, all)}
 </${tag}>`;
   })
   .join('')}</nav>
 <section class="launch">
 <button id="hiKoko" title="Sapa Koko" aria-label="Sapa Koko">${liveKoko(skin.id)}</button>
 <span class="speech" role="status"></span>
 <div class="missionCopy">
 <div>${ico(preview ? 'eye' : isExp ? 'backpack' : 'flag', 16)} ${launchNote}</div>
 <b>${esc(launchTitle)}</b><small>${detail}</small>
 </div>
 <a class="btn sun launchBtn" href="#/${target}">${ico(preview || (!isExp && !task) ? 'shirt' : skin.id === 'orbit' ? 'rocket' : world.icon, 22)} ${preview ? 'Kembali' : isExp ? (relicCount === 5 ? 'Main lagi' : 'Buka lokasi') : task ? 'Mulai misi' : 'Pilih kostum'}</a>
 </section>
 <a class="station" href="#/${backToCloset}" title="Stasiun Koko · Buka koleksi kostum">${img(buddy(skin))}<span>${ico('shirt', 18)} Kostum Koko</span></a>
 </div>
 ${preview ? '<dialog class="postcard" aria-labelledby="cardName"></dialog>' : ''}
 </section>${rest}`;
  if (!preview) map19(world,n,all);
  if (preview) $$('[data-visit]').forEach((node, i) => (node.onclick = () => showPlace(world.stops[i])));
  if ($('#openRelicBag')) $('#openRelicBag').onclick = () => openRelicBag(world.id);
  mountKokoFx($('#kokoFxCanvas'), skin.id);
  bindGrade();
  bindGreeting200(skin);
  if (!preview) bindMapFinal(world,n,skin);
}
function showPlace(p) {
  const el = $('.postcard');
  const label = p.house
    ? p.house.people === p.house.region
      ? 'Arsitektur tradisional ' + p.house.people
      : 'Masyarakat ' + p.house.people + ' · ' + p.house.region
    : p.subject;
  el.innerHTML = `<div class="cardPic">${img(p.art)}<button id="closeCard" class="round" aria-label="Tutup">${ico('x')}</button></div>
 <div class="cardText"><h2 id="cardName">${p.title}</h2>
 <strong>${label}</strong><p>${p.story}</p>${p.house ? `<p>${p.house.fact}</p>` : ''}
 <div class="actions">${window.KokoDevice || 'speechSynthesis' in window ? `<button class="btn soft" id="hearAbout">${ico('volume-2', 20)} Dengarkan</button>` : ''}
 <button id="understood" class="btn primary">Mengerti ${ico('check', 20)}</button></div></div>`;
  el.querySelector('#closeCard').onclick = el.querySelector('#understood').onclick = () => el.close();
  if ($('#hearAbout'))
    $('#hearAbout').onclick = () => speak([p.title, label, p.story, p.house?.fact].join('. '));
  el.onclose = () => stopVoice();
  el.onclick = (e) => {
    if (e.target === el) {
      const r = el.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        el.close();
    }
  };

  el.showModal();
}
const unknown = () =>
  page(
    'Tujuan belum ditemukan',
    'Pilih tujuan dari peta untuk mulai belajar.',
    link('', 'Kembali ke peta'),
  );
const atPlanet = () => `<a class="return" href="#/">${ico('arrow-left', 19)} Kembali ke peta</a>`;
export function planetView(id, culture = false) {
  const world = lessonWorld(culture),
    p = world.stops.find((v) => v.id === id);
  if (!p) return unknown();
  const n = selectedGrade(),
    all = prog(),
    ms = missions(p, n),
    complete = missionCount(ms, all);
  app.innerHTML = `<section class="galaxyStage planetView" data-look="${world.id}"><div class="wrap">
 <div class="row">${atPlanet()}${galaxyGrade(n)}</div>
 <div class="planetSplit" style="--planet:${p.color}">
 <div class="planetFeature">${img(p.art)}<h1>${p.title}</h1><b>${p.house ? p.house.region + ' · ' : ''}${p.discipline}</b>
 <p>${p.story}</p>
 ${p.house ? `<button class="readCard" id="houseCard">${ico('book-open', 18)} Kartu budaya ${ico('chevron-right', 18)}</button>` : ''}</div>
 <div class="itinerary">
 <div class="row"><h2>Pilih misi</h2><span>${complete}/3 selesai</span></div>
 ${ms
   .map(
     (
       m,
       i,
     ) => `<a href="#/${m.href}" class="missionRow"><span class="missionNumber">${missionWins(m, all) ? ico('check', 25) : i + 1}</span>
 <span><b>${esc(m.name)}</b><small>${m.items ? (culture && !i ? 'Tebak gambar dan asal' : m.items.length + ' soal pilihan') : 'Pasangkan 3 kartu'}</small>${stars(missionWins(m, all))}</span>${ico('chevron-right', 23)}</a>`,
   )
   .join('')}
 <p>${ico('lightbulb', 19)} ${complete === 3 ? 'Semua misi selesai. Kamu bisa memperbaiki skor atau memilih tujuan lain.' : 'Raih minimal satu bintang untuk menyelesaikan setiap misi.'}</p>
 </div></div>
 <div class="planetSwitcher">${world.stops.map((q) => `<a href="#/${q.route}" aria-label="${q.title} · ${q.subject}" ${q === p ? 'aria-current="page"' : ''}>${img(q.art)}<span>${q.short}</span></a>`).join('')}</div>
 <dialog class="postcard" aria-labelledby="cardName"></dialog>
 </div></section>`;
  if ($('#houseCard')) $('#houseCard').onclick = () => showPlace(p);
  bindGrade();
}

function missionReport(m, st, meta) {
  const all = prog(),
    next = nextTask(m.n, all, lessonWorld(!!m.planet.house));
  const score = missionWins(m, all),
    ok = st.stars > 0;
  const nextLink = ok && next && next.key !== m.key ? next.href : '';
  const fullPlanet = missionCount(missions(m.planet, m.n), all) === 3;
  const holder = $('#missionPanel');
  holder.innerHTML = `<div class="result adventureResult">
 ${img(worn(), 'reportKoko')}<h2 tabindex="-1">${ok ? (st.stars === 3 ? 'Sempurna, Kapten!' : 'Misi selesai!') : 'Yuk, coba lagi!'}</h2>
 ${stars(st.stars)}<p>${m.pairs ? `${st.total} pasangan ditemukan. ${st.benar} cocok pada percobaan pertama.` : `${st.benar} dari ${st.total} jawaban pertama benar.`} Rekor misi ini ${score}/3 bintang.</p>
 ${fullPlanet ? `<div class="award">${ico('badge-check', 24)} Penjelajah ${m.planet.title} · 3/3 misi</div>` : ''}${rewardSummary(st.added)}
 <p>${!ok ? 'Cari satu jawaban benar pada percobaan pertama agar misi selesai.' : st.added ? 'Bintang baru sudah masuk ke saldo kostummu.' : 'Hanya kenaikan rekor bintang yang menambah saldo.'}</p>
 <div class="actions"><button id="again" class="btn soft">${ico('rotate-ccw', 18)} Ulangi</button>
 ${ok ? link(nextLink, nextLink ? 'Misi berikutnya' : 'Kembali ke peta', nextLink ? 'arrow-right' : 'globe') : ''}</div>
 ${st.stars < 3 ? coachingCard() : ''}<a class="more" href="#/${m.planet.route}">Kembali ke ${m.planet.title}</a>
 </div>`;
  $('#again').onclick = () => missionView(m.planet.id, m.i, m.n, !!m.planet.house);
  focusEl($('.result h2'));
  if (ok) {
    burst($('.result'));
    if (typeof bgmStinger === 'function') bgmStinger('fanfare');
  }
}

function matching(el, m, meta) {
  const done = new Set(),
    missed = new Set();
  let pick = -1;
  const tried = new Set();
  const sequence = Math.random() < 0.5 ? [1, 2, 0] : [2, 0, 1];
  el.innerHTML = `<h2>Cari pasangannya</h2>
  <p>Seret kartu kiri ke pasangannya di kanan, atau ketuk keduanya. Pasangan yang langsung cocok bernilai satu bintang.</p>
  <div class="pairs"><div>${m.pairs.map(([a], i) => `<button data-left="${i}" aria-pressed="false">${esc(a)}</button>`).join('')}</div>
  <div>${sequence.map((i) => `<button data-right="${i}">${esc(m.pairs[i][1])}</button>`).join('')}</div></div>
  <div class="pairInfo" role="status">${koko()} <span>Pilih satu kartu di kiri.</span></div><div class="row"><b id="countPairs">0/3 cocok</b><button hidden id="allPairs" class="btn primary">Lihat hasil ${ico('arrow-right')}</button></div>`;
  const lhs = $$('[data-left]', el),
    rhs = $$('[data-right]', el),
    say = $('.pairInfo span');
  function reset() {
    lhs.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.left === pick)));
    rhs.forEach((b) => b.classList.remove('incorrect'));
  }
  lhs.forEach(
    (b, i) =>
      (b.onclick = () => {
        pick = i;
        reset();
        say.textContent = 'Apa pasangan untuk “' + m.pairs[i][0] + '”?';
      }),
  );
  rhs.forEach(
    (b) =>
      (b.onclick = () => {
        if (pick < 0) {
          say.textContent = 'Pilih kartu di kiri terlebih dahulu.';
          return;
        }
        reset();
        const hit = +b.dataset.right === pick;
        logChoice(meta, null, pick, hit, tried.has(pick));
        tried.add(pick);
        if (!hit) {
          missed.add(pick);
          if (typeof bgmStinger === 'function') bgmStinger('nudge');
          else beep(false);
          b.classList.add('incorrect');
          say.textContent = 'Belum cocok. Coba kartu kanan yang lain.';
          return;
        }
        done.add(pick);
        pulseKoko();
        if (typeof bgmStinger === 'function') bgmStinger('win');
        else beep();
        say.textContent = m.pairs[pick].join(' dan ') + ' cocok!';
        for (const target of [b, lhs[pick]]) {
          target.disabled = true;
          target.innerHTML += ico('check', 18);
        }
        $('#countPairs').textContent = done.size + '/3 cocok';
        pick = -1;
        reset();
        if (done.size === 3) {
          $('#allPairs').hidden = false;
          focusEl($('#allPairs'));
          burst($('.pairInfo'));
        } else focusEl(lhs.find((x) => !x.disabled));
      }),
  );
  dragTiles(lhs, '[data-right]', (a, b) => {
    a.click();
    b.click();
  });
  $('#allPairs').onclick = () => {
    const st = earn(meta.key, meta.title, meta.href, 3 - missed.size, 3);
    missionReport(m, st, meta);
  };
}
export function missionView(id, index, grade, culture = false) {
  const p = lessonWorld(culture).stops.find((w) => w.id === id),
    n = Number(grade),
    i = Number(index);
  if (!p || !Number.isInteger(n) || n < 0 || n > 9 || !Number.isInteger(i) || i < 0 || i > 2)
    return unknown();
  const m = missions(p, n)[i],
    meta = { key: m.key, href: m.href, title: p.title + ' · ' + m.name };

  app.innerHTML = `<section class="wrap page narrow flight">
  <div class="row">${back(p.route, p.title)}<span>${label(n)}</span></div>
  <div class="missionHead">${img(p.art)}<div><h1>${esc(m.name)}</h1>
  <p>Misi ${i + 1} dari 3 · ${p.discipline}</p></div></div>
  ${culture ? '<button id="houseCard" class="textBtn missionCard">' + ico('book-open', 18) + ' Baca kartu budaya</button><dialog class="postcard" aria-labelledby="cardName"></dialog>' : ''}<article id="missionPanel" class="workspace sheet"></article>
 </section>`;
  const el = $('#missionPanel');
  if (culture) $('#houseCard').onclick = () => showPlace(p);
  if (m.pairs) matching(el, m, meta);
  else {
    const st = session();
    training(el, m.items, meta, st, () => missionReport(m, st.result, meta));
  }
}

export function closet(requested) {
  let selected = looks.find((l) => l.id === requested) || wallet().active;
  app.innerHTML = `<section class="galaxyStage closet"><div class="wrap">
 <div class="row">${atPlanet()}<button class="dailyInfo" id="infoStars">${ico('circle-help', 19)} Cara dapat bintang</button></div>
 <div class="closetLayout">
  <div class="previewSide"></div>
  <div class="closetList">
   <div class="row"><h1>Kostum Koko</h1><span id="ownedText"></span></div>
   <p>Pilih kostum, lalu intip petanya sebelum menukar bintang.</p>
   <div id="costumes"></div>
   <div class="accountLine" id="walletNote"></div>
  </div>
 </div>
 <dialog id="shopDialog" aria-labelledby="shopTitle"></dialog>
 </div></section>`;
  const panel = $('.previewSide'),
    dialog = $('#shopDialog');
  function draw(celebrate = false, react = '') {
    const { active, bought, balance, lifetime, spent } = wallet();
    const isActive = active.id === selected.id,
      owned = Object.hasOwn(bought, selected.id);
    const missing = selected.cost - balance;
    $('.closet').dataset.look = selected.id;
    $('.closet').dataset.skin = skinId(selected);
    if (typeof bgmSetLook === 'function') bgmSetLook(selected.id, react === 'preview');
    const gatedOnWeb = looks.some((l) => typeof isLookApkOnly201 === 'function' && isLookApkOnly201(l.id));
    const webOwnedCount = looks.filter(
      (l) => Object.hasOwn(bought, l.id) && !(typeof isLookApkOnly201 === 'function' && isLookApkOnly201(l.id)),
    ).length;
    $('#ownedText').textContent = gatedOnWeb
      ? webOwnedCount + ' dari 6 di Web · 11 di APK'
      : Object.keys(bought).length + ' dari ' + looks.length + ' dimiliki';
    $('#costumes').innerHTML = looks
      .map((item) => {
        const apkOnly = typeof isLookApkOnly201 === 'function' && isLookApkOnly201(item.id);
        const unlocked = Object.hasOwn(bought, item.id) && !apkOnly,
          used = item.id === active.id && !apkOnly;
        return `<button class="costume${apkOnly ? ' isApkOnly' : ''}" data-item="${item.id}" aria-pressed="${item === selected}">${img(worn(item))}
    <span><b>${item.name}</b><small>${item.world}</small></span>
    ${apkOnly ? `<span class="owned apkOnlyBadge">${ico('lock', 15)} APK</span>` : used ? `<span class="owned wearing">${ico('check', 17)} Dipakai</span>` : unlocked ? `<span class="owned">Dimiliki</span>` : token(item.cost)}
    </button>`;
      })
      .join('');
    $('#walletNote').innerHTML =
      `<span>Saldo ${token(balance)}</span><small>${lifetime} diperoleh · ${spent} dipakai</small>`;
    const animClass = celebrate ? 'equipping' : react === 'preview' ? 'switching' : '';
    panel.innerHTML = `<div class="lookDisplay ${animClass}" role="button" tabindex="0" aria-label="Sapa Koko dengan kostum ${esc(selected.name)}">
    <span class="kokoAura" aria-hidden="true"></span>${img(worn(selected), 'model')}${img(buddy(selected), 'familiar')}
    </div><h2>${selected.name}</h2>
    ${selected.id === 'nusantara' ? `<div class="skinChooser" role="group" aria-label="Corak Nusantara">
      ${[['nusantara','Klasik'], ['batik','Batik']].map(([id, label]) =>
        `<button type="button" data-variant="${id}" aria-pressed="${skinId(selected) === id}"><img alt="" src="${assetPath('face-'+id+'.png')}">${label}</button>`).join('')}
    </div>` : ''}
    <p>${isActive ? 'Tema aktif' : 'Pratinjau'} · ${selected.world} · ${selected.pet}</p>
    <div class="previewActions202"><a class="mapPeek" href="#/pratinjau/${selected.id}">
       <span>${journey(selected.id)
         .stops.map((p) => img(p.art))
         .join('')}</span><b>${ico('eye', 19)} Lihat peta ${ico('chevron-right', 17)}</b>
     </a><div class="buying">
    ${typeof isLookApkOnly201 === 'function' && isLookApkOnly201(selected.id) ? `<strong>Khusus aplikasi Android</strong><button id="unlockApk201" type="button" class="btn sun">${ico('download', 19)} Unduh APK untuk membuka</button>` : isActive ? link('', 'Kembali ke peta', journey().icon, 'sun') : owned ? `<button id="wear" class="btn sun">${ico('shirt')} Pakai kostum</button>` : missing > 0 ? `<strong>Kurang ${missing} bintang</strong>${link('', 'Cari bintang', journey().icon, 'sun')}` : `<button id="buy" class="btn sun">Tukar ${token(selected.cost)} bintang</button>`}
    </div></div>`;
    $$('[data-variant]', panel).forEach(button => {
      button.onclick = () => {
        const id = button.dataset.variant;
        if (skinId(selected) === id) return;
        write('bk_options_v2', {...settings(), nusantaraSkin: id});
        if (isActive) window.dispatchEvent(new Event('bk-change'));
        draw(false, 'preview');
        $('[data-variant="' + id + '"]', panel).focus({preventScroll:true});
      };
    });
    const stage = $('.lookDisplay', panel);
    if (stage) {
      const tapStage = () => {
        stage.classList.remove('equipping', 'switching', 'tapped');
        stage.querySelector('.burst')?.remove();
        void stage.offsetWidth;
        stage.classList.add('tapped');
        burst(stage);
        if (typeof bgmStinger === 'function') bgmStinger('koko', selected.id);
        else beep();
      };
      stage.onclick = tapStage;
      stage.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          tapStage();
        }
      };
    }
    $$('[data-item]').forEach(
      (btn) =>
        (btn.onclick = () => {
          const fromKey = btn.matches(':focus-visible');
          const next = looks.find((l) => l.id === btn.dataset.item);
          const changed = next && next.id !== selected.id;
          selected = next || selected;
          draw(false, 'preview');
          if (!changed && typeof bgmStinger === 'function') bgmStinger('switch', selected.id);
          if (fromKey) $('[data-item="' + selected.id + '"]').focus({ preventScroll: true });
          const isStacked = matchMedia('(max-width: 679px)').matches;
          if (isStacked && panel.getBoundingClientRect().top < 0)
            panel.scrollIntoView({ block: 'start' });
        }),
    );
    if ($('#unlockApk201')) $('#unlockApk201').onclick = () => openApkDownloadDialog201(selected);
    if ($('#wear')) $('#wear').onclick = () => equip(false);
    if ($('#buy')) $('#buy').onclick = () => confirmTrade();
    if (celebrate) {
      burst(stage);
      if (typeof bgmStinger === 'function') bgmStinger('equip', selected.id);
      else beep();
      toast(selected.name + ' dipakai!');
    } else if (react === 'preview') {
      burst(stage);
    }
  }
  function equip(pay) {
    if (typeof isLookApkOnly201 === 'function' && isLookApkOnly201(selected.id)) {
      if (typeof openApkDownloadDialog201 === 'function') openApkDownloadDialog201(selected);
      return;
    }
    const before = wallet().active.id;
    if (!selectLook(selected.id, pay)) {
      toast('Saldo belum cukup. Coba satu misi lagi.');
      draw();
      return;
    }
    draw(true, 'equip');
    const backBtn = $('.buying a');
    if (backBtn) backBtn.focus({ preventScroll: true });
  }
  function confirmTrade() {
    if (typeof isLookApkOnly201 === 'function' && isLookApkOnly201(selected.id)) {
      if (typeof openApkDownloadDialog201 === 'function') openApkDownloadDialog201(selected);
      return;
    }
    const { balance, bought } = wallet();
    if (balance < selected.cost || Object.hasOwn(bought, selected.id)) return draw();
    dialog.innerHTML = `<div class="exchange">${img(worn(selected))}<h2 id="shopTitle">Buka ${selected.name}?</h2>
    <p>Tukar <b>${selected.cost} bintang</b> untuk membuka kostum ini dan langsung memakainya. Setelah itu kamu bebas berganti kostum.</p>
    <div class="walletMath">${token(balance)} ${ico('arrow-right', 22)} ${token(balance - selected.cost)} <small>Sisa saldo</small></div>
    <p>Bintang di rapor tetap utuh.</p><div class="actions"><button class="btn soft" id="no" autofocus>Batal</button><button class="btn primary" id="yes">Tukar &amp; pakai</button></div></div>`;
    $('#no').onclick = () => dialog.close();
    $('#yes').onclick = () => {
      $('#yes').disabled = true;
      dialog.close();
      equip(true);
    };
    dialog.showModal();
  }
  $('#infoStars').onclick = () => {
    dialog.innerHTML = `<div class="exchange">${img('bintang')}<h2 id="shopTitle">Bintang Koko</h2>
  <p>Kerjakan misi di peta, latihan kelas, kuis cepat, atau ujian. Setiap kegiatan memberi hingga tiga bintang dari jawaban pertamamu.</p>
  <p>Jika rekor naik dari dua menjadi tiga, saldo bertambah satu. Menghapus nilai lalu mengulang latihan tidak menggandakan bintang.</p>
  <p>Hanya saldo yang berkurang saat ditukar. Koleksi dan riwayat tersimpan di perangkat ini.</p><button class="btn primary" id="got">Mengerti</button></div>`;
    $('#got').onclick = () => dialog.close();
    dialog.showModal();
  };
  if (typeof bindScrollFade202 === 'function') bindScrollFade202($('#costumes'));
  draw();
}

export function expeditionView(worldId, stopIdx) {
  if(upgradeWorlds.some(w=>w.id===worldId))return journeyLesson19(worldId,stopIdx,selectedGrade());
  const w = NEW_WORLDS.find((x) => x.id === worldId);
  const idx = Number(stopIdx);
  const stop = w?.stops?.[idx];
  const q = stop ? CODEX_35_MISSIONS.find((m) => m.id === stop.latihan) : null;
  if (!w || !stop || !q) return unknown();
  const already = hasRelic(stop.latihan);
  const meta = {
    key: 'N-' + w.id + '-' + stop.id,
    href: `ekspedisi/${w.id}/${idx}`,
    title: `${w.name} · ${stop.judul}`,
  };
  app.innerHTML = `<section class="galaxyStage expFlight" data-look="${w.id}">
    <div class="wrap page narrow flight">
      <div class="row">${back('', 'Kembali ke peta')}<span>${esc(w.wilayah)}</span></div>
      <div class="missionHead">${img(stop.aset.replace(/\.webp$/, ''))}<div><h1>${esc(stop.judul)}</h1>
      <p>${esc(stop.mapel)} · ${esc(stop.misi)}</p></div></div>
      <article id="missionPanel" class="workspace sheet"></article>
    </div>
  </section>`;
  const el = $('#missionPanel');
  const st = session();
  training(el, [q], meta, st, () => {
    const res = st.result;
    const rel = res.stars > 0 ? addRelic(stop.latihan, w.id, stop.temuan) : { added: false, worldCount: worldRelicCount(w.id), badgeComplete: false };
    el.innerHTML = `<div class="result adventureResult">
      ${img(stop.aset.replace(/\.webp$/, ''), 'reportKoko')}
      <h2 tabindex="-1">${res.stars > 0 ? (rel.badgeComplete ? esc(w.lencana) + ' Terbuka!' : 'Benda Temuan Didapat!') : 'Yuk, coba lagi!'}</h2>
      ${stars(res.stars)}
      <p>${res.stars > 0 ? `<strong>${esc(stop.temuan)}</strong> ${already ? 'sudah ada di Tas ' + esc(w.buddy) + '.' : 'berhasil disimpan di Tas ' + esc(w.buddy) + '!'} (${rel.worldCount}/5 temuan)` : 'Baca petunjuknya lalu coba sekali lagi untuk mengambil benda temuan.'}</p>
      ${rewardSummary(res.added)}
      <div class="actions">
        <button id="againExp" class="btn soft">${ico('rotate-ccw', 18)} Ulangi</button>
        <button id="bagExp" class="btn soft">${ico('backpack', 18)} Tas ${esc(w.buddy)}</button>
        ${link('', 'Kembali ke peta', w.icon)}
      </div>
    </div>`;
    $('#againExp').onclick = () => expeditionView(worldId, idx);
    $('#bagExp').onclick = () => openRelicBag(worldId);
    focusEl($('.result h2'));
    if (res.stars > 0) {
      burst($('.result'));
      if (typeof bgmStinger === 'function') bgmStinger('fanfare');
    }
  });
}

