// Auto-update tautan & ukuran APK dari GitHub Releases (khusus Web) + notifikasi 10 soal selesai.
const APK_CACHE_KEY_201 = 'bk_apk_release_cache_201';
const APK_CACHE_TTL_201 = 15 * 60 * 1000;
const APK_RELEASES_PAGE_201 = 'https://github.com/maulana-mash/Bintang-Kelas/releases';
const APK_DOWNLOAD_PREFIX_201 = 'https://github.com/maulana-mash/Bintang-Kelas/releases/download/';
const WEB_SOLVED_KEY_201 = 'bk_web_solved_v201';
const WEB_NUDGE_DISMISSED_KEY_201 = 'bk_web_apk_nudge_dismissed_v201';
const WEB_FREE_LOOK_IDS_201 = new Set(['orbit', 'laut', 'rimba', 'es', 'nusantara', 'surya']);

function isLookApkOnly201(lookOrId) {
  if (!isWebDownloadEligible201()) return false;
  const id = typeof lookOrId === 'string' ? lookOrId : lookOrId?.id;
  return Boolean(id && !WEB_FREE_LOOK_IDS_201.has(id));
}

function isWebDownloadEligible201() {
  return Boolean(
    !window.KokoDevice &&
      !document.documentElement.classList.contains('onPhone') &&
      !window.Capacitor?.isNativePlatform?.() &&
      typeof embedded !== 'object',
  );
}

function formatApkSizeId201(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return '';
  return Math.round(n / 1_000_000) + ' MB';
}

function normalizeApkSizeLabel201(raw) {
  const txt = String(raw || '').trim();
  const m = txt.match(/^(\d+(?:[.,]\d+)?)\s*MB$/i);
  if (!m) return txt;
  const val = Number(m[1].replace(',', '.'));
  return Number.isFinite(val) && val > 0 ? Math.round(val) + ' MB' : txt;
}

function isValidReleaseApkAsset201(asset) {
  if (!asset || typeof asset !== 'object') return false;
  const name = String(asset.name || '');
  const url = String(asset.browser_download_url || '');
  if (!/\.apk$/i.test(name)) return false;
  if (/(unsigned|debug|split|\.idsig)/i.test(name)) return false;
  if (!/bintang[-_ ]?kelas/i.test(name)) return false;
  if (asset.state && asset.state !== 'uploaded') return false;
  if (!(Number(asset.size) > 0)) return false;
  if (window.__BK_ENABLE_RELEASE_API__ === true) return /^https:\/\//i.test(url);
  return url.startsWith(APK_DOWNLOAD_PREFIX_201);
}

function getFallbackApkRelease201() {
  const el = document.querySelector('.apkFooterLink');
  return {
    version: el?.dataset.version || '2.1.1',
    tag: 'v' + (el?.dataset.version || '2.1.1'),
    href: el?.getAttribute('href') || APK_RELEASES_PAGE_201,
    size: normalizeApkSizeLabel201(el?.dataset.size || '92 MB'),
    prerelease: false,
    source: 'fallback',
  };
}

let apkReleaseState201 = getFallbackApkRelease201();

function applyApkReleaseUi201(info = apkReleaseState201) {
  const merged = { ...getFallbackApkRelease201(), ...info };
  merged.size = normalizeApkSizeLabel201(merged.size || '92 MB');
  apkReleaseState201 = merged;
  const footer = document.querySelector('.apkFooterLink');
  if (footer) {
    footer.href = apkReleaseState201.href;
    footer.dataset.version = apkReleaseState201.version;
    footer.dataset.size = apkReleaseState201.size;
    if (typeof ico === 'function' && typeof esc === 'function') {
      footer.innerHTML = ico('download', 16) + '<span>Unduh APK Android · ' + esc(apkReleaseState201.size) + '</span>';
    } else {
      footer.textContent = 'Unduh APK Android · ' + apkReleaseState201.size;
    }
  }
  const menuApk = document.getElementById('mobileApk');
  if (menuApk) {
    const sizeNode = menuApk.querySelector('[data-apk-size]');
    if (sizeNode) sizeNode.textContent = 'v' + apkReleaseState201.version + ' · ' + apkReleaseState201.size;
  }
  document.querySelectorAll('.apkBtn').forEach((btn) => {
    btn.href = apkReleaseState201.href;
    btn.innerHTML = ico('download', 19) + 'Unduh APK Android · v' + esc(apkReleaseState201.version) + ' · ' + esc(apkReleaseState201.size);
  });
  const dialog = document.getElementById('apkDownload');
  if (dialog) {
    const badge = dialog.querySelector('[data-apk-version]');
    if (badge) {
      const preTag = apkReleaseState201.prerelease ? ' · Prarilis' : '';
      badge.textContent =
        (dialog.dataset.mode === 'milestone' ? 'Hebat! 10 soal selesai · v' : 'Rilis Android · v') +
        apkReleaseState201.version +
        preTag;
    }
    const linkEl = dialog.querySelector('.apkLink');
    if (linkEl) {
      linkEl.href = apkReleaseState201.href;
      const sz = linkEl.querySelector('span');
      if (sz) sz.textContent = apkReleaseState201.size;
    }
  }
}

async function fetchLatestApkRelease201(force = false) {
  const fallback = getFallbackApkRelease201();
  if (!isWebDownloadEligible201()) return fallback;
  if (!force) {
    try {
      const raw = sessionStorage.getItem(APK_CACHE_KEY_201);
      if (raw) {
        const cached = JSON.parse(raw);
        if (Date.now() - Number(cached.ts || 0) < APK_CACHE_TTL_201 && cached.data?.href) {
          applyApkReleaseUi201(cached.data);
          return apkReleaseState201;
        }
      }
    } catch {}
  }
  const allowNetwork =
    location.protocol === 'http:' ||
    location.protocol === 'https:' ||
    window.__BK_ENABLE_RELEASE_API__ === true;
  if (!allowNetwork || typeof fetch !== 'function') {
    applyApkReleaseUi201(fallback);
    return apkReleaseState201;
  }
  const maxPages = 3;
  try {
    let latest = null;
    let asset = null;
    for (let pageNo = 1; pageNo <= maxPages; pageNo++) {
      const endpoint = 'https://' + 'api.github.com/repos/maulana-mash/Bintang-Kelas/releases?per_page=10&page=' + pageNo;
      const res = await fetch(endpoint, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) throw Error('HTTP ' + res.status);
      const list = await res.json();
      if (!Array.isArray(list) || !list.length) break;
      const candidates = list
        .filter((rel) => rel && !rel.draft && Array.isArray(rel.assets) && rel.assets.some(isValidReleaseApkAsset201))
        .sort((a, b) => Date.parse(b.published_at || b.created_at || 0) - Date.parse(a.published_at || a.created_at || 0));
      if (candidates.length) {
        latest = candidates[0];
        asset = latest.assets.find(isValidReleaseApkAsset201);
        break;
      }
      if (list.length < 10) break;
    }
    if (!latest || !asset) throw Error('No valid APK release');
    const version = String(latest.tag_name || '').replace(/^v/i, '') || fallback.version;
    const data = {
      version,
      tag: latest.tag_name || 'v' + version,
      href: asset.browser_download_url || fallback.href,
      size: formatApkSizeId201(asset.size) || fallback.size,
      prerelease: Boolean(latest.prerelease),
      publishedAt: latest.published_at || '',
      source: 'github',
    };
    try {
      sessionStorage.setItem(APK_CACHE_KEY_201, JSON.stringify({ ts: Date.now(), data }));
    } catch {}
    applyApkReleaseUi201(data);
    return apkReleaseState201;
  } catch {
    applyApkReleaseUi201(fallback);
    return apkReleaseState201;
  }
}

function dismissApkNudge201(closeModal = true) {
  try {
    localStorage.setItem(WEB_NUDGE_DISMISSED_KEY_201, '1');
  } catch {}
  if (closeModal) {
    const panel = document.getElementById('apkDownload');
    if (panel?.open && panel.dataset.mode === 'milestone') panel.close();
  }
}

function showApkNudge201() {
  if (!isWebDownloadEligible201()) return;
  if (typeof openApkDownloadDialog201 !== 'function') return;
  setTimeout(() => {
    if (!isWebDownloadEligible201()) return;
    if (document.getElementById('launch19') || document.querySelector('dialog[open]')) return;
    openApkDownloadDialog201(null, { milestone: true });
  }, 0);
}

function recordWebSolvedQuestion201() {
  if (!isWebDownloadEligible201()) return 0;
  let next = 0;
  try {
    next = Number(localStorage.getItem(WEB_SOLVED_KEY_201) || '0') + 1;
    localStorage.setItem(WEB_SOLVED_KEY_201, String(next));
    const dismissed = localStorage.getItem(WEB_NUDGE_DISMISSED_KEY_201) === '1';
    if (next === 10 && !dismissed) showApkNudge201();
  } catch {}
  return next;
}

window.KokoRelease201 = {
  get: () => apkReleaseState201,
  refresh: (force = false) => fetchLatestApkRelease201(force),
  formatSize: formatApkSizeId201,
  eligible: isWebDownloadEligible201,
  isLookApkOnly: isLookApkOnly201,
  webFreeLookIds: [...WEB_FREE_LOOK_IDS_201],
};

// Auto-fullscreen halus pada interaksi pertama (Web saja; browser melarang sebelum gestur user).
const FS_DECLINED_KEY_201 = 'bk_fs_declined_v1';
function installWebAutoFullscreen201() {
  if (!isWebDownloadEligible201() || !document.fullscreenEnabled) return;
  if (window.__bkAutoFsBound201) return;
  window.__bkAutoFsBound201 = true;
  let userExited = false;
  try {
    userExited = sessionStorage.getItem(FS_DECLINED_KEY_201) === '1';
  } catch {}
  let tried = false;
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && tried) {
      try {
        sessionStorage.setItem(FS_DECLINED_KEY_201, '1');
      } catch {}
      userExited = true;
    }
  });
  const onFirstGesture = (e) => {
    if (userExited || tried || document.fullscreenElement) return;
    if (e.target?.closest?.('#full, a[download], input, select, textarea, #apkDownload, .apkLink, .apkBtn')) return;
    tried = true;
    document.removeEventListener('pointerdown', onFirstGesture, true);
    try {
      const p = document.documentElement.requestFullscreen();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch {}
  };
  document.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
}

// Helper gradasi scroll dinamis (.scrollFade): fade hanya muncul saat masih ada isi tersembunyi.
function bindScrollFade202(el) {
  if (!el) return;
  el.classList.add('scrollFade');
  const sync = () => {
    const canTop = el.scrollTop > 2;
    const canBot = el.scrollTop + el.clientHeight < el.scrollHeight - 2;
    el.classList.toggle('hasTop', canTop);
    el.classList.toggle('hasBot', canBot);
  };
  el.addEventListener('scroll', sync, { passive: true });
  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    el.__scrollFadeRo?.disconnect();
    el.__scrollFadeRo = ro;
  }
  if (typeof MutationObserver === 'function') {
    const mo = new MutationObserver(() => requestAnimationFrame(sync));
    mo.observe(el, { childList: true, subtree: true });
    el.__scrollFadeMo?.disconnect();
    el.__scrollFadeMo = mo;
  }
  requestAnimationFrame(sync);
  setTimeout(sync, 120);
}
window.bindScrollFade202 = bindScrollFade202;

// Dropdown kustom seragam (light & dark cosmic) yang tetap menjaga <select> asli tetap tersinkron.
let activeSelect202 = null;
function closeActiveSelect202(returnFocus = false) {
  if (!activeSelect202) return;
  const { btn, menu, onDoc, onScroll } = activeSelect202;
  activeSelect202 = null;
  document.removeEventListener('pointerdown', onDoc, true);
  window.removeEventListener('resize', onScroll, true);
  window.removeEventListener('scroll', onScroll, true);
  btn.setAttribute('aria-expanded', 'false');
  btn.classList.remove('isOpen');
  menu.remove();
  if (returnFocus) btn.focus({ preventScroll: true });
}

function enhanceSelect202(sel) {
  if (!sel || sel.dataset.bkSel === '1' || sel.multiple || Number(sel.size) > 1) return;
  sel.dataset.bkSel = '1';
  const isDark = Boolean(sel.closest('.mapGrade'));
  const wrap = document.createElement('span');
  wrap.className = 'bkSelWrap202' + (isDark ? ' isDark' : '');
  sel.parentNode.insertBefore(wrap, sel);
  wrap.appendChild(sel);
  sel.classList.add('bkSelNative202');

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'bkSelBtn202' + (isDark ? ' isDark' : '');
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-expanded', 'false');
  const txt = document.createElement('span');
  txt.className = 'bkSelText202';
  const chev = document.createElement('span');
  chev.className = 'bkSelChev202';
  chev.setAttribute('aria-hidden', 'true');
  chev.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
  btn.append(txt, chev);
  wrap.appendChild(btn);

  const syncLabel = () => {
    const opt = sel.options[sel.selectedIndex] || sel.options[0];
    txt.textContent = opt ? opt.textContent.trim() : '';
    btn.disabled = sel.disabled;
    const lbl = sel.getAttribute('aria-label') || sel.closest('label')?.childNodes?.[0]?.textContent?.trim() || '';
    if (lbl) btn.setAttribute('aria-label', lbl + ': ' + txt.textContent);
  };
  sel._bkSyncLabel202 = syncLabel;
  syncLabel();

  // Tangkap perubahan nilai via script (mis. select.value = ... + dispatchEvent('change'))
  sel.addEventListener('change', syncLabel);
  if (typeof MutationObserver === 'function') {
    const mo = new MutationObserver(syncLabel);
    mo.observe(sel, { childList: true, attributes: true, attributeFilter: ['disabled', 'aria-label'] });
  }

  const openMenu = () => {
    if (activeSelect202?.btn === btn) {
      closeActiveSelect202(false);
      return;
    }
    closeActiveSelect202(false);
    const opts = [...sel.options];
    if (!opts.length || sel.disabled) return;

    const menu = document.createElement('div');
    menu.className = 'bkSelMenu202' + (isDark ? ' isDark' : '');
    menu.setAttribute('role', 'listbox');
    const list = document.createElement('div');
    list.className = 'bkSelList202 scrollFade';
    menu.appendChild(list);
    let focusIdx = Math.max(0, sel.selectedIndex);

    const optBtns = opts.map((opt, idx) => {
      const ob = document.createElement('button');
      ob.type = 'button';
      ob.className = 'bkSelOpt202' + (idx === sel.selectedIndex ? ' isSelected' : '');
      ob.setAttribute('role', 'option');
      ob.setAttribute('aria-selected', String(idx === sel.selectedIndex));
      ob.disabled = opt.disabled;
      ob.innerHTML =
        '<span>' +
        esc(opt.textContent.trim()) +
        '</span>' +
        (idx === sel.selectedIndex
          ? '<svg class="bkSelCheck202" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
          : '');
      ob.onclick = (e) => {
        e.stopPropagation();
        const changed = sel.selectedIndex !== idx;
        sel.selectedIndex = idx;
        syncLabel();
        closeActiveSelect202(true);
        if (changed) {
          sel.dispatchEvent(new Event('input', { bubbles: true }));
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
      };
      list.appendChild(ob);
      return ob;
    });

    const hostDialog = sel.closest('dialog[open]');
    (hostDialog || document.body).appendChild(menu);

    const position = () => {
      const r = btn.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dockEl = document.getElementById('dock');
      const dockRect = dockEl ? dockEl.getBoundingClientRect() : null;
      const dockH = dockRect && dockRect.height > 0 && dockRect.top < vh ? vh - dockRect.top : 0;
      const edgePad = 18;
      const mw = Math.min(Math.max(r.width, isDark ? 168 : 190), vw - 16);
      menu.style.width = mw + 'px';
      let left = r.left;
      if (left + mw > vw - 8) left = Math.max(8, vw - mw - 8);
      if (left < 8) left = 8;
      menu.style.left = Math.round(left) + 'px';

      const capH = Math.min(280, Math.round(vh * 0.46));
      const spaceBelow = Math.max(0, vh - r.bottom - dockH - edgePad - 6);
      const spaceAbove = Math.max(0, r.top - edgePad - 6);
      const openTop = spaceBelow < 160 && spaceAbove > spaceBelow;
      const availH = Math.max(108, Math.min(capH, openTop ? spaceAbove : spaceBelow));
      menu.style.maxHeight = availH + 'px';
      list.style.maxHeight = Math.max(88, availH - 12) + 'px';
      const actualH = Math.min(menu.scrollHeight + 2, availH);
      if (openTop) {
        menu.style.top = Math.max(edgePad, Math.round(r.top - actualH - 6)) + 'px';
        menu.dataset.side = 'top';
      } else {
        menu.style.top = Math.round(r.bottom + 6) + 'px';
        menu.dataset.side = 'bottom';
      }
      if (typeof bindScrollFade202 === 'function') bindScrollFade202(list);
    };
    position();

    const highlight = (i) => {
      focusIdx = Math.max(0, Math.min(optBtns.length - 1, i));
      optBtns[focusIdx].focus({ preventScroll: false });
    };
    menu.onkeydown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeActiveSelect202(true);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        highlight(focusIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        highlight(focusIdx - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        highlight(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        highlight(optBtns.length - 1);
      } else if (e.key === 'Tab') {
        closeActiveSelect202(false);
      }
    };

    const onDoc = (e) => {
      if (!menu.contains(e.target) && !btn.contains(e.target)) closeActiveSelect202(false);
    };
    const onScroll = (e) => {
      if (e.type === 'scroll' && menu.contains(e.target)) return;
      position();
    };
    document.addEventListener('pointerdown', onDoc, true);
    window.addEventListener('resize', onScroll, true);
    window.addEventListener('scroll', onScroll, true);

    btn.setAttribute('aria-expanded', 'true');
    btn.classList.add('isOpen');
    activeSelect202 = { btn, menu, onDoc, onScroll };
    requestAnimationFrame(() => highlight(focusIdx));
  };

  btn.onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openMenu();
  };
  btn.onkeydown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openMenu();
    }
  };
  // Klik label pembungkus akan membuka custom dropdown (bukan native hidden select)
  sel.addEventListener('click', (e) => {
    if (e.isTrusted) {
      e.preventDefault();
      openMenu();
    }
  });
}

function installCustomSelects202() {
  if (window.__bkCustomSelectsBound202) return;
  window.__bkCustomSelectsBound202 = true;
  const scan = () => document.querySelectorAll('select:not([data-bk-sel="1"])').forEach(enhanceSelect202);
  scan();
  if (typeof MutationObserver === 'function') {
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
  }
  window.addEventListener('hashchange', () => closeActiveSelect202(false));
}
window.installCustomSelects202 = installCustomSelects202;
