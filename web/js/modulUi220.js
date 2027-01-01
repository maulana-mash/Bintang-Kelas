// UI Modul Belajar Mandiri, Tab Ringkasan Diperluas, dan Floating Window #modulDrawer220
// CSS diambil dari MODUL_CSS_220 (sumber tunggal: web/modul220.css) & disuntik ke <style id="modulStyles220">

const SEC_LABELS_220 = {
  konsep: { tag: 'Konsep', icon: 'book-open' },
  rumus: { tag: 'Rumus & Pola', icon: 'calculator' },
  contoh: { tag: 'Contoh Analog', icon: 'lightbulb' },
  'hati-hati': { tag: 'Hati-Hati', icon: 'flag' },
};

const MODUL_SUBJECT_ICONS_220 = {
  matematika: 'calculator',
  ipas: 'leaf',
  'bahasa-indonesia': 'book-open-text',
  'bahasa-inggris': 'languages',
  'pendidikan-pancasila': 'landmark',
};

const isExamRoute220 = () => /^#\/ujian\b/.test(location.hash || '');

const prefersStill220 = () =>
  document.documentElement.classList.contains('still') ||
  (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);

export function ensureStyles220() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('modulStyles220')) return;
  const style = document.createElement('style');
  style.id = 'modulStyles220';
  style.textContent = typeof MODUL_CSS_220 === 'string' ? MODUL_CSS_220 : '';
  document.head.appendChild(style);
}

function labMetaById220(labId) {
  if (!labId) return null;
  const from210 = globalThis.KokoLab210?.labs?.find?.((l) => l.id === labId);
  if (from210) return { id: from210.id, judul: from210.title };
  if (typeof allLabs200 !== 'undefined' && Array.isArray(allLabs200)) {
    const found = allLabs200.find((l) => l.id === labId);
    if (found) return { id: found.id, judul: found.judul };
  }
  return { id: labId, judul: labId };
}

function openLabFromModul220(labId, questionText = '', onOpenLab = null) {
  if (!labId) return;
  if (typeof onOpenLab === 'function') {
    onOpenLab(labId);
    return;
  }
  const meta = labMetaById220(labId);
  if (globalThis.KokoLabLogic210?.openMiniLab210 && meta) {
    if (globalThis.KokoLabLogic210.openMiniLab210(meta, questionText || meta.judul, { fromModul220: true })) {
      return;
    }
  }
  if (typeof openMini200 === 'function' && typeof allLabs200 !== 'undefined') {
    const legacy = allLabs200.find((l) => l.id === labId);
    if (legacy) {
      openMini200(legacy, questionText || legacy.judul, { fromModul220: true });
      return;
    }
  }
  closeModulDrawer220();
  location.hash = '#/lab/' + labId;
}

function resolveAsset220(file) {
  if (typeof file !== 'string' || !file) return '';
  return typeof assetPath === 'function' ? assetPath(file) : '';
}

function renderGarudaAnnotated220(hero, fallbackAlt) {
  const src = resolveAsset220(hero.img || 'garuda-pancasila.webp');
  if (!src) return '';
  const alt =
    hero.alt ||
    fallbackAlt ||
    'Lambang Negara Republik Indonesia Garuda Pancasila dengan 17 bulu sayap, 8 bulu ekor, 19 bulu pangkal ekor, 45 bulu leher, dan perisai 5 sila';
  const shieldItems = [
    ['1', 'Bintang', 'Ketuhanan'],
    ['2', 'Rantai', 'Kemanusiaan'],
    ['3', 'Pohon Beringin', 'Persatuan'],
    ['4', 'Kepala Banteng', 'Kerakyatan'],
    ['5', 'Padi & Kapas', 'Keadilan Sosial'],
  ];
  return `<section class="modulHero220 modulGarudaCard220" aria-label="Infografis Terpadu Garuda Pancasila">
    <div class="modulHeroHead220">
      <span class="modulHeroBadge220">UU No. 24 Tahun 2009</span>
      <strong class="modulHeroTitle220">${esc(hero.title || 'Garuda Pancasila — Lambang Negara RI')}</strong>
    </div>
    <div class="modulGarudaStage220">
      <div class="modulGarudaCol220">
        <div class="modulGarudaCallout220" data-tone="amber">
          <span class="gNum220">17</span>
          <span class="gCopy220"><b>Bulu Sayap</b><small>Kanan &amp; kiri · Tanggal 17</small></span>
        </div>
        <div class="modulGarudaCallout220" data-tone="emerald">
          <span class="gNum220">8</span>
          <span class="gCopy220"><b>Bulu Ekor</b><small>Bulan ke-8 · Agustus</small></span>
        </div>
      </div>
      <div class="modulGarudaCenter220">
        <img src="${esc(src)}" alt="${esc(alt)}" class="modulGarudaImg220" decoding="async" />
        <span class="modulGarudaDate220">17 Agustus 1945</span>
      </div>
      <div class="modulGarudaCol220">
        <div class="modulGarudaCallout220" data-tone="violet">
          <span class="gNum220">19</span>
          <span class="gCopy220"><b>Bulu Pangkal Ekor</b><small>Di bawah perisai · 19..</small></span>
        </div>
        <div class="modulGarudaCallout220" data-tone="rose">
          <span class="gNum220">45</span>
          <span class="gCopy220"><b>Bulu Leher</b><small>Melambangkan tahun ..45</small></span>
        </div>
      </div>
    </div>
    <div class="modulGarudaPerisai220" aria-label="Lima lambang perisai Pancasila">
      <span class="modulGarudaPerisaiHead220">5 Lambang Perisai:</span>
      <div class="modulGarudaPerisaiList220">
        ${shieldItems
          .map(
            ([no, sym, makna]) =>
              `<span class="modulGarudaChip220"><b>${no}. ${esc(sym)}</b> <small>${esc(makna)}</small></span>`,
          )
          .join('')}
      </div>
    </div>
    <div class="modulGarudaMotto220">
      <strong>Bhinneka Tunggal Ika</strong> · <span>Berbeda-beda tetapi tetap satu jua (Kitab Sutasoma, Mpu Tantular)</span>
    </div>
  </section>`;
}

function renderHeroCard220(hero, fallbackAlt) {
  if (!hero || typeof hero !== 'object') return '';
  if (hero.garudaAnnotated === true) {
    return renderGarudaAnnotated220(hero, fallbackAlt);
  }
  const src = resolveAsset220(hero.img);
  if (!src) return '';
  const alt = hero.alt || hero.caption || hero.title || fallbackAlt || 'Ilustrasi modul belajar';

  if (Array.isArray(hero.panels) && hero.panels.length) {
    const cols = Number(hero.cols) === 3 ? 3 : 2;
    const headHtml =
      hero.badge || hero.title
        ? `<div class="modulHeroHead220">
            ${hero.badge ? `<span class="modulHeroBadge220">${esc(hero.badge)}</span>` : ''}
            ${hero.title ? `<strong class="modulHeroTitle220">${esc(hero.title)}</strong>` : ''}
          </div>`
        : '';
    const panelsHtml = `<ol class="modulHeroPanels220" data-cols="${cols}">${hero.panels
      .map(
        (p, idx) =>
          `<li class="modulPanelItem220"><span class="modulPanelNum220">${idx + 1}</span><span class="modulPanelTxt220"><b>${esc(p.title)}</b>${p.desc ? `<small>${esc(p.desc)}</small>` : ''}</span></li>`,
      )
      .join('')}</ol>`;
    return `<section class="modulHero220 modulPosterCard220">
      ${headHtml}
      <div class="modulHeroMedia220">
        <img src="${esc(src)}" alt="${esc(alt)}" class="modulHeroPoster220" decoding="async" onerror="this.closest('.modulHero220').hidden=true" />
      </div>
      ${panelsHtml}
      ${hero.caption ? `<p class="modulHeroCaption220">${esc(hero.caption)}</p>` : ''}
    </section>`;
  }

  if (hero.layout === 'banner') {
    const tone = esc(hero.tone || 'violet');
    return `<section class="modulHero220 modulBannerCard220" data-tone="${tone}">
      <div class="modulBannerArt220">
        <img src="${esc(src)}" alt="${esc(alt)}" class="modulBannerImg220" decoding="async" />
      </div>
      <div class="modulBannerCopy220">
        ${hero.badge ? `<span class="modulHeroBadge220">${esc(hero.badge)}</span>` : ''}
        ${hero.title ? `<strong class="modulHeroTitle220">${esc(hero.title)}</strong>` : ''}
        ${hero.caption ? `<p class="modulBannerDesc220">${esc(hero.caption)}</p>` : ''}
      </div>
    </section>`;
  }

  return `<section class="modulHero220 modulPosterCard220">
    ${
      hero.badge || hero.title
        ? `<div class="modulHeroHead220">
            ${hero.badge ? `<span class="modulHeroBadge220">${esc(hero.badge)}</span>` : ''}
            ${hero.title ? `<strong class="modulHeroTitle220">${esc(hero.title)}</strong>` : ''}
          </div>`
        : ''
    }
    <div class="modulHeroMedia220">
      <img src="${esc(src)}" alt="${esc(alt)}" class="modulHeroPoster220" decoding="async" onerror="this.closest('.modulHero220').hidden=true" />
    </div>
    ${hero.caption ? `<p class="modulHeroCaption220">${esc(hero.caption)}</p>` : ''}
  </section>`;
}

function renderVisualHtml220(visual) {
  if (!visual) return '';
  const alt = visual.alt || visual.caption || 'Ilustrasi konsep modul belajar';
  const heroHtml = renderHeroCard220(visual.hero, alt);
  const hasImg = !heroHtml && typeof visual.img === 'string' && visual.img.length > 0;
  const hasSvg = typeof visual.svg === 'string' && visual.svg.includes('<svg');
  if (!heroHtml && !hasImg && !hasSvg) return '';
  const imgSrc = hasImg ? resolveAsset220(visual.img) : '';
  const imgHtml =
    hasImg && imgSrc
      ? `<figure class="modulVisualImgBox220"><img src="${esc(imgSrc)}" alt="${esc(visual.imgAlt || alt)}" class="modulVisualImg220" decoding="async" />${visual.imgCaption ? `<figcaption>${esc(visual.imgCaption)}</figcaption>` : ''}</figure>`
      : '';
  const svgHtml = hasSvg
    ? `<div class="modulVisualSvg220" role="img" aria-label="${esc(alt)}">${visual.svg}</div>`
    : '';
  const captionHtml = visual.caption ? `<figcaption>${esc(visual.caption)}</figcaption>` : '';
  const diagramHtml =
    imgHtml || svgHtml
      ? `<figure class="modulVisual220">
          ${imgHtml}
          ${svgHtml}
          ${captionHtml}
        </figure>`
      : '';
  if (heroHtml && diagramHtml) {
    return `<div class="modulVisualStack220">${heroHtml}${diagramHtml}</div>`;
  }
  return heroHtml || diagramHtml;
}

function renderTableHtml220(tabel) {
  if (!tabel || !Array.isArray(tabel.headers) || !Array.isArray(tabel.rows) || !tabel.rows.length) {
    return '';
  }
  const headHtml = tabel.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('');
  const bodyHtml = tabel.rows
    .map((row) => `<tr>${(Array.isArray(row) ? row : []).map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="modulTableWrap220 scrollFade" tabindex="0" role="region" aria-label="Tabel perbandingan materi">
    <table class="modulTable220">
      <thead><tr>${headHtml}</tr></thead>
      <tbody>${bodyHtml}</tbody>
    </table>
  </div>`;
}

function renderSectionHtml220(sec) {
  const meta = SEC_LABELS_220[sec.id] || { tag: sec.id, icon: 'book-open' };
  const isiHtml = (sec.isi || []).map((p) => `<p>${esc(p)}</p>`).join('');
  const visualHtml = renderVisualHtml220(sec.visual);
  const poinHtml =
    Array.isArray(sec.poin) && sec.poin.length
      ? `<ul>${sec.poin.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>`
      : '';
  const tabelHtml = renderTableHtml220(sec.tabel);
  const rumusHtml =
    Array.isArray(sec.rumus) && sec.rumus.length
      ? `<div class="modulFormulas220">${sec.rumus
          .map(
            (r) =>
              `<div class="modulFormula220"><small>${esc(r.label)}</small><code>${esc(r.teks)}</code></div>`,
          )
          .join('')}</div>`
      : '';
  const analogHtml = sec.contohAnalog
    ? `<div class="modulAnalog220">
        <span class="aLabel220">Contoh Analog (Angka & Kasus Berbeda)</span>
        <div class="aQ220">${esc(sec.contohAnalog.tanya)}</div>
        <ol>${(sec.contohAnalog.langkah || []).map((st) => `<li>${esc(st)}</li>`).join('')}</ol>
        <div class="aRes220">Hasil: ${esc(sec.contohAnalog.hasil)}</div>
      </div>`
    : '';
  return `<section class="modulSec220" data-sec-id="${esc(sec.id)}" tabindex="-1">
    <div class="modulSecHead220">
      <h3>${ico(meta.icon, 18)} ${esc(sec.judul)}</h3>
      <span class="modulSecTag220">${esc(meta.tag)}</span>
    </div>
    ${isiHtml}
    ${visualHtml}
    ${poinHtml}
    ${tabelHtml}
    ${rumusHtml}
    ${analogHtml}
  </section>`;
}

function renderModulCoreHtml220(modul, opts = {}) {
  const mapelName = MAPEL_LABEL_220[modul.mapel] || modul.mapel;
  const kelasLabel =
    Array.isArray(modul.kelas) && modul.kelas.length
      ? modul.kelas.length === 1
        ? `Kelas ${modul.kelas[0]}`
        : `Kelas ${modul.kelas[0]}–${modul.kelas[modul.kelas.length - 1]}`
      : '';
  const chipsHtml = `<nav class="modulChips220" aria-label="Navigasi bagian modul">${(modul.sections || [])
    .map((sec, idx) => {
      const lbl = SEC_LABELS_220[sec.id]?.tag || sec.judul;
      const active = opts.activeSectionId ? sec.id === opts.activeSectionId : idx === 0;
      return `<button type="button" class="modulChip220" data-jump-sec="${esc(sec.id)}" aria-current="${active ? 'true' : 'false'}">${esc(lbl)}</button>`;
    })
    .join('')}</nav>`;
  const heroVisualHtml = renderVisualHtml220(modul.visual);
  const topTableHtml = renderTableHtml220(modul.tabel);
  const sectionsHtml = (modul.sections || []).map(renderSectionHtml220).join('');
  const quickHtml =
    Array.isArray(modul.ringkasCepat) && modul.ringkasCepat.length
      ? `<section class="modulQuick220">
          <h3>${ico('sparkles', 18)} Ringkas Cepat</h3>
          <ul>${modul.ringkasCepat.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
        </section>`
      : '';
  return `<div class="modulWrap220" data-modul-id="${esc(modul.id)}">
    <div class="modulTopMeta220">
      <span class="modulPill220">${ico(MODUL_SUBJECT_ICONS_220[modul.mapel] || 'book-open', 14)} ${esc(mapelName)}</span>
      ${kelasLabel ? `<span class="modulPill220">${esc(kelasLabel)}</span>` : ''}
      <span class="modulPill220 dur">${ico('clock', 14)} ±${Number(modul.durasiMenit) || 6} menit</span>
    </div>
    ${chipsHtml}
    ${heroVisualHtml}
    ${topTableHtml}
    ${sectionsHtml}
    ${quickHtml}
  </div>`;
}

function wireSectionJump220(container, scrollParent = null) {
  const chips = $$('[data-jump-sec]', container);
  const activate = (secId, doScroll = true) => {
    chips.forEach((c) => c.setAttribute('aria-current', c.dataset.jumpSec === secId ? 'true' : 'false'));
    const secs = $$('.modulSec220', container);
    secs.forEach((el) => el.classList.toggle('isHighlight220', el.dataset.secId === secId));
    const target = container.querySelector(`.modulSec220[data-sec-id="${secId}"]`);
    if (target && doScroll) {
      const behavior = prefersStill220() ? 'instant' : 'smooth';
      if (scrollParent) {
        const delta = target.getBoundingClientRect().top - scrollParent.getBoundingClientRect().top;
        const top = Math.max(0, scrollParent.scrollTop + delta - 12);
        scrollParent.scrollTo({ top, behavior });
      } else {
        target.scrollIntoView({ behavior, block: 'start' });
      }
    }
  };
  chips.forEach((btn) => {
    btn.onclick = () => activate(btn.dataset.jumpSec, true);
  });
  return activate;
}

async function printModulSummary220(modul) {
  ensureStyles220();
  let sheet = document.getElementById('modulPrintSheet220');
  if (!sheet) {
    sheet = document.createElement('section');
    sheet.id = 'modulPrintSheet220';
    sheet.setAttribute('aria-hidden', 'true');
    document.body.appendChild(sheet);
  }
  const mapelName = MAPEL_LABEL_220[modul.mapel] || modul.mapel;
  sheet.innerHTML = `<h1>${esc(modul.judul)}</h1>
    <p><strong>${esc(mapelName)}</strong> · Kelas ${(modul.kelas || []).join(', ')} · Bintang Kelas</p>
    ${renderVisualHtml220(modul.visual)}
    ${renderTableHtml220(modul.tabel)}
    ${(modul.sections || []).map(renderSectionHtml220).join('')}
    ${
      modul.ringkasCepat?.length
        ? `<section class="modulQuick220"><h3>Ringkas Cepat</h3><ul>${modul.ringkasCepat
            .map((r) => `<li>${esc(r)}</li>`)
            .join('')}</ul></section>`
        : ''
    }`;
  document.body.classList.add('modulPrintActive220');
  const cleanup = () => {
    document.body.classList.remove('modulPrintActive220');
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);
  if (window.KokoDevice?.print) {
    try {
      await window.KokoDevice.print('Ringkasan-' + modul.id);
    } catch {
      toast('Layanan cetak belum tersedia di perangkat ini.');
    } finally {
      cleanup();
    }
  } else {
    window.print();
    setTimeout(cleanup, 600);
  }
}

// === Tab Ringkasan di lesson() ===
export function renderLessonRingkas220(el, ctx) {
  ensureStyles220();
  const { n, key, i, bab, lab, onStartMisi, onOpenLab } = ctx;
  const moduls = typeof getModulsByBab220 === 'function' ? getModulsByBab220(key, i) : [];
  const list = moduls.length ? moduls : (() => { const m = getModulByBab220(key, i); return m ? [m] : []; })();
  if (!list.length) return false;

  let activeIdx = 0;

  const paint = () => {
    const modul = list[activeIdx] || list[0];
    const labId = modul.labRef || (typeof lab === 'string' ? lab : '');
    const labMeta = labId ? labMetaById220(labId) : null;
    const subTabsHtml =
      list.length > 1
        ? `<div class="modulSubTabs220" role="group" aria-label="Pilih topik fokus dalam bab ini">${list
            .map(
              (m, idx) =>
                `<button type="button" class="modulSubTab220" data-sub-idx="${idx}" aria-pressed="${idx === activeIdx ? 'true' : 'false'}">${ico('book-open', 15)} ${esc(m.judul)}</button>`,
            )
            .join('')}</div>`
        : '';

    el.innerHTML = `<h2>Ringkasan Modul Belajar</h2>
      ${subTabsHtml}
      ${renderModulCoreHtml220(modul)}
      ${bab?.tips ? `<aside>${koko()}<span><strong>Tips Koko</strong><br>${bab.tips}</span></aside>` : ''}
      <div class="actions modulActions220">
        <button type="button" class="btn primary" id="goMisi">Mulai latihan ${ico('arrow-right', 19)}</button>
        ${
          labMeta
            ? `<button type="button" class="btn soft" id="goModulLab220">${ico('flask-conical', 18)} Buka di Lab</button>`
            : `<button type="button" class="btn soft" id="goLab">${lab ? 'Buka lab' : 'Coba contoh'}</button>`
        }
        <button type="button" class="textBtn" id="printModul220">${ico('printer', 19)} Cetak Ringkasan</button>
        <button type="button" class="textBtn" id="print">${ico('file-text', 18)} Cetak soal</button>
      </div>`;

    wireSectionJump220(el, null);
    if (typeof window.bindScrollFade202 === 'function') {
      $$('.modulTableWrap220', el).forEach((tw) => window.bindScrollFade202(tw));
    }
    $$('[data-sub-idx]', el).forEach((btn) => {
      btn.onclick = () => {
        activeIdx = Number(btn.dataset.subIdx) || 0;
        paint();
      };
    });

    $('#goMisi', el).onclick = () => onStartMisi?.();
    const labBtn = $('#goModulLab220', el);
    if (labBtn) {
      labBtn.onclick = () => {
        if (lab && typeof onOpenLab === 'function') onOpenLab();
        else openLabFromModul220(labMeta.id, modul.judul);
      };
    }
    const oldLabBtn = $('#goLab', el);
    if (oldLabBtn) oldLabBtn.onclick = () => onOpenLab?.();

    $('#printModul220', el).onclick = () => printModulSummary220(modul);
    $('#print', el).onclick = async () => {
      if (window.KokoDevice?.print) {
        try {
          await window.KokoDevice.print('Lembar-Soal-Bintang-Kelas');
        } catch {
          toast('Layanan cetak belum tersedia di perangkat ini.');
        }
      } else {
        window.print();
      }
    };
  };

  paint();
  return true;
}

// === Floating Window #modulDrawer220 ===
let drawerReturnFocus220 = null;
let drawerKeyBound220 = false;

function syncDrawerLayout220(dlg, bd, layout) {
  const mode = layout === 'side' ? 'side' : 'center';
  dlg.dataset.layout = mode;
  if (bd) bd.classList.toggle('isSide220', mode === 'side');
  document.body.classList.toggle('modulDrawerSide220', mode === 'side');
  const toggleBtn = dlg.querySelector('#modulLayoutToggle220');
  if (toggleBtn) {
    if (mode === 'side') {
      toggleBtn.innerHTML = `${ico('maximize', 14)} Tengah`;
      toggleBtn.setAttribute('aria-label', 'Pindahkan jendela modul ke tengah layar');
      toggleBtn.title = 'Tampilkan di tengah layar';
    } else {
      toggleBtn.innerHTML = `${ico('minimize', 14)} Samping`;
      toggleBtn.setAttribute('aria-label', 'Pindahkan jendela modul ke samping kanan');
      toggleBtn.title = 'Tampilkan berdampingan di samping';
    }
  }
}

export function closeModulDrawer220(restoreFocus = true) {
  const dlg = document.getElementById('modulDrawer220');
  const bd = document.getElementById('modulBackdrop220');
  if (bd) bd.classList.remove('isOpen220', 'isSide220');
  document.body.classList.remove('modulDrawerOpen220', 'modulDrawerSide220');
  if (dlg && dlg.open) {
    try {
      dlg.close();
    } catch {
      dlg.removeAttribute('open');
    }
  }
  if (restoreFocus && drawerReturnFocus220 && document.contains(drawerReturnFocus220)) {
    try {
      drawerReturnFocus220.focus({ preventScroll: true });
    } catch {}
  }
  drawerReturnFocus220 = null;
}

function ensureDrawerElements220() {
  ensureStyles220();
  let bd = document.getElementById('modulBackdrop220');
  if (!bd) {
    bd = document.createElement('div');
    bd.id = 'modulBackdrop220';
    bd.setAttribute('aria-hidden', 'true');
    bd.onclick = () => closeModulDrawer220(true);
    document.body.appendChild(bd);
  }
  let dlg = document.getElementById('modulDrawer220');
  if (!dlg) {
    dlg = document.createElement('dialog');
    dlg.id = 'modulDrawer220';
    dlg.className = 'modulDrawer220';
    dlg.setAttribute('aria-labelledby', 'modulDrawerTitle220');
    dlg.addEventListener('close', () => {
      bd.classList.remove('isOpen220', 'isSide220');
      document.body.classList.remove('modulDrawerOpen220', 'modulDrawerSide220');
    });
    document.body.appendChild(dlg);
  }
  if (!drawerKeyBound220) {
    drawerKeyBound220 = true;
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const cur = document.getElementById('modulDrawer220');
        if (cur && cur.open) {
          e.preventDefault();
          closeModulDrawer220(true);
        }
      }
    });
    window.addEventListener('hashchange', () => {
      const cur = document.getElementById('modulDrawer220');
      if (cur && cur.open) closeModulDrawer220(false);
    });
  }
  return { dlg, bd };
}

export function openModulDrawer220(modulOrId, opts = {}) {
  if (isExamRoute220()) return false;
  const modul = typeof modulOrId === 'string' ? getModulById220(modulOrId) : modulOrId;
  if (!modul) return false;

  const { dlg, bd } = ensureDrawerElements220();
  drawerReturnFocus220 = document.activeElement instanceof HTMLElement ? document.activeElement : null;

  const targetSec =
    opts.sectionId && modul.sections.some((sec) => sec.id === opts.sectionId)
      ? opts.sectionId
      : modul.sections[0]?.id || 'konsep';

  const labMeta = modul.labRef ? labMetaById220(modul.labRef) : null;
  const showBabLink =
    !opts.inQuiz &&
    modul.babRef &&
    opts.grade &&
    Array.isArray(modul.kelas) &&
    modul.kelas.includes(Number(opts.grade));

  const initialLayout =
    opts.layout === 'side' || opts.layout === 'center' ? opts.layout : opts.inQuiz ? 'side' : 'center';

  dlg.dataset.modulId = modul.id;
  dlg.dataset.sectionId = targetSec;
  dlg.innerHTML = `<header class="modulDrawerHead220">
      <div class="modulDrawerBar220">
        <div class="modulDrawerLeft220">
          <button type="button" class="modulBackSecBtn220" id="modulBackSec220">← Bagian lain</button>
        </div>
        <div class="modulDrawerRight220">
          <button type="button" class="modulLayoutBtn220" id="modulLayoutToggle220"></button>
          <button type="button" class="modulCloseBtn220" id="modulClose220" aria-label="Tutup jendela modul">${ico('x', 16)} Tutup</button>
        </div>
      </div>
      <h2 class="modulDrawerTitle220" id="modulDrawerTitle220">${esc(modul.judul)}</h2>
    </header>
    <div class="modulDrawerBody220 scrollFade" id="modulDrawerBody220">
      ${
        opts.inQuiz
          ? `<div class="modulContextNote220">${ico('sparkles', 16)} <span>Ayo baca materinya dulu yaa! Progres soalmu tetap aman di sini.</span></div>`
          : ''
      }
      ${renderModulCoreHtml220(modul, { activeSectionId: targetSec })}
      <div class="modulActions220">
        ${
          labMeta
            ? `<button type="button" class="btn soft" id="modulDrawerLab220">${ico('flask-conical', 18)} Buka di Lab</button>`
            : ''
        }
        ${
          showBabLink
            ? `<a class="btn primary" id="modulDrawerBab220" href="#/bab/${Number(opts.grade)}/${esc(modul.babRef.mapel)}/${Number(modul.babRef.index)}">Mulai Latihan ${ico('arrow-right', 18)}</a>`
            : ''
        }
        <button type="button" class="textBtn" id="modulDrawerPrint220">${ico('printer', 18)} Cetak Ringkasan</button>
      </div>
    </div>`;

  syncDrawerLayout220(dlg, bd, initialLayout);

  if (!dlg.open) {
    try {
      dlg.show();
    } catch {
      dlg.setAttribute('open', '');
    }
  }
  bd.classList.add('isOpen220');
  document.body.classList.add('modulDrawerOpen220');

  const body = $('#modulDrawerBody220', dlg);
  if (typeof window.bindScrollFade202 === 'function') {
    window.bindScrollFade202(body);
    $$('.modulTableWrap220', body).forEach((tw) => window.bindScrollFade202(tw));
  }

  const activate = wireSectionJump220(body, body);

  $('#modulClose220', dlg).onclick = () => closeModulDrawer220(true);
  const layoutBtn = $('#modulLayoutToggle220', dlg);
  if (layoutBtn) {
    layoutBtn.onclick = () => {
      const nextLayout = dlg.dataset.layout === 'side' ? 'center' : 'side';
      syncDrawerLayout220(dlg, bd, nextLayout);
      if (typeof window.bindScrollFade202 === 'function') {
        requestAnimationFrame(() => window.bindScrollFade202(body));
      }
    };
  }
  $('#modulBackSec220', dlg).onclick = () => {
    const behavior = prefersStill220() ? 'instant' : 'smooth';
    body.scrollTo({ top: 0, behavior });
    const firstChip = $('.modulChip220', body);
    if (firstChip) firstChip.focus({ preventScroll: true });
  };
  const labBtn = $('#modulDrawerLab220', dlg);
  if (labBtn && labMeta) {
    labBtn.onclick = () => openLabFromModul220(labMeta.id, opts.questionText || modul.judul);
  }
  const babLink = $('#modulDrawerBab220', dlg);
  if (babLink) babLink.onclick = () => closeModulDrawer220(false);
  $('#modulDrawerPrint220', dlg).onclick = () => printModulSummary220(modul);

  requestAnimationFrame(() => {
    if (opts.sectionId || opts.inQuiz) activate(targetSec, true);
    else body.scrollTop = 0;
    $('#modulClose220', dlg)?.focus({ preventScroll: true });
  });
  return true;
}

export function openModulForQuestion220(ctx = {}) {
  if (isExamRoute220()) return null;
  const match = resolveModulForQuestion220(ctx);
  if (!match || !match.modul) return null;
  openModulDrawer220(match.modul, {
    sectionId: match.sectionId,
    inQuiz: true,
    questionText: ctx.s?.tanya || '',
    grade: ctx.grade,
  });
  return match;
}

// === Daftar Modul Belajar pada halaman #/kelas/:n ===
export function enhanceClassPage220() {
  ensureStyles220();
  if (isExamRoute220()) {
    closeModulDrawer220(false);
    return;
  }
  const m = String(location.hash || '').match(/^#\/kelas\/([1-9])$/);
  if (!m) return;
  const grade = Number(m[1]);
  const pageEl = document.querySelector('#app > section.page');
  if (!pageEl) return;
  if (pageEl.querySelector('#modulKelasSection220')) return;

  const mods = getModulsForClass220(grade);
  if (!mods.length) return;

  const cardsHtml = MAPEL_ORDER_220.map((mapelKey) => {
    const items = mods.filter((item) => item.mapel === mapelKey);
    if (!items.length) return '';
    const iconName = MODUL_SUBJECT_ICONS_220[mapelKey] || 'book-open';
    const title = MAPEL_LABEL_220[mapelKey] || mapelKey;
    return `<article class="modulMapelCard220" data-mapel="${esc(mapelKey)}">
      <h3 class="modulMapelTitle220">
        <span class="mLeft220">${ico(iconName, 20)} ${esc(title)}</span>
        <span class="modulMapelCount220">${items.length} modul</span>
      </h3>
      <div class="modulList220 scrollFade">
        ${items
          .map(
            (mod) => `<button type="button" class="modulItemBtn220" data-open-modul="${esc(mod.id)}">
              <span class="modulItemMeta220">
                <b>${esc(mod.judul)}</b>
                <small>
                  <span>${Number(mod.durasiMenit) || 6} mnt · ${(mod.sections || []).length} bagian</span>
                  ${mod.labRef ? `<span class="modulLabTag220">${ico('flask-conical', 12)} Lab</span>` : ''}
                </small>
              </span>
              ${ico('chevron-right', 18)}
            </button>`,
          )
          .join('')}
      </div>
    </article>`;
  })
    .filter(Boolean)
    .join('');

  const sec = document.createElement('section');
  sec.id = 'modulKelasSection220';
  sec.className = 'modulKelasSec220';
  sec.setAttribute('aria-labelledby', 'modulKelasTitle220');
  sec.innerHTML = `<div class="modulKelasHead220">
      <h2 id="modulKelasTitle220">${ico('book-open-text', 22)} Modul Belajar Kelas ${grade}</h2>
      <p>${mods.length} modul mandiri siap dibaca tanpa mengubah progres latihan.</p>
    </div>
    <div class="modulGrid220">${cardsHtml}</div>`;

  const actions = pageEl.querySelector(':scope > .actions');
  if (actions) pageEl.insertBefore(sec, actions);
  else pageEl.appendChild(sec);

  if (typeof window.bindScrollFade202 === 'function') {
    $$('.modulList220', sec).forEach((el) => window.bindScrollFade202(el));
  }
  $$('[data-open-modul]', sec).forEach((btn) => {
    btn.onclick = () => {
      openModulDrawer220(btn.dataset.openModul, { grade, inQuiz: false });
    };
  });
}

let classObserverBound220 = false;
function initModulUi220() {
  if (typeof document === 'undefined' || classObserverBound220) return;
  classObserverBound220 = true;
  ensureStyles220();
  const appEl = document.getElementById('app');
  if (appEl && typeof MutationObserver === 'function') {
    const mo = new MutationObserver(() => {
      if (/^#\/kelas\/[1-9]$/.test(location.hash || '')) enhanceClassPage220();
    });
    mo.observe(appEl, { childList: true });
  }
  window.addEventListener('hashchange', () => {
    requestAnimationFrame(() => enhanceClassPage220());
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => enhanceClassPage220(), { once: true });
  } else {
    requestAnimationFrame(() => enhanceClassPage220());
  }
}

initModulUi220();

if (typeof window !== 'undefined') {
  window.KokoModulUi220 = {
    ensureStyles220,
    renderLessonRingkas220,
    openModulDrawer220,
    closeModulDrawer220,
    openModulForQuestion220,
    enhanceClassPage220,
  };
}
