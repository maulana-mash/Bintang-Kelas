// Auto-update tautan & ukuran APK dari GitHub Releases (khusus Web) + notifikasi 10 soal selesai.
const APK_CACHE_KEY_201 = 'bk_apk_release_cache_201';
const APK_CACHE_TTL_201 = 15 * 60 * 1000;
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
    document.querySelector('.apkFooterLink') &&
      !window.KokoDevice &&
      !document.documentElement.classList.contains('onPhone') &&
      !window.Capacitor?.isNativePlatform?.() &&
      typeof embedded !== 'object',
  );
}

function formatApkSizeId201(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return '';
  return (n / (1024 * 1024)).toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + ' MB';
}

function getFallbackApkRelease201() {
  const el = document.querySelector('.apkFooterLink');
  return {
    version: el?.dataset.version || '2.0.1',
    tag: 'v' + (el?.dataset.version || '2.0.1'),
    href: el?.getAttribute('href') || '#',
    size: el?.dataset.size || '86,59 MB',
    prerelease: false,
    source: 'fallback',
  };
}

let apkReleaseState201 = getFallbackApkRelease201();

function applyApkReleaseUi201(info = apkReleaseState201) {
  apkReleaseState201 = { ...getFallbackApkRelease201(), ...info };
  const footer = document.querySelector('.apkFooterLink');
  if (footer) {
    footer.href = apkReleaseState201.href;
    footer.dataset.version = apkReleaseState201.version;
    footer.dataset.size = apkReleaseState201.size;
    footer.textContent = 'Unduh APK Android · ' + apkReleaseState201.size;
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
    if (badge) badge.textContent = 'Rilis Android · v' + apkReleaseState201.version;
    const linkEl = dialog.querySelector('.apkLink');
    if (linkEl) {
      linkEl.href = apkReleaseState201.href;
      const sz = linkEl.querySelector('span');
      if (sz) sz.textContent = apkReleaseState201.size;
    }
  }
  const nudgeLink = document.getElementById('nudgeDownloadApk201');
  if (nudgeLink) {
    nudgeLink.href = apkReleaseState201.href;
    const sz = nudgeLink.querySelector('span');
    if (sz) sz.textContent = apkReleaseState201.size;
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
  const endpoint = 'https://' + 'api.github.com/repos/maulana-mash/Bintang-Kelas/releases?per_page=10';
  try {
    const res = await fetch(endpoint, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw Error('HTTP ' + res.status);
    const list = await res.json();
    const candidates = (Array.isArray(list) ? list : [])
      .filter((rel) => rel && !rel.draft && Array.isArray(rel.assets) && rel.assets.some((a) => /\.apk$/i.test(a?.name || '')))
      .sort((a, b) => Date.parse(b.published_at || b.created_at || 0) - Date.parse(a.published_at || a.created_at || 0));
    const latest = candidates[0];
    if (!latest) throw Error('No APK release');
    const asset = latest.assets.find((a) => /\.apk$/i.test(a?.name || ''));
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

function dismissApkNudge201() {
  try {
    localStorage.setItem(WEB_NUDGE_DISMISSED_KEY_201, '1');
  } catch {}
  document.getElementById('apkNudge201')?.remove();
}

function showApkNudge201() {
  if (!isWebDownloadEligible201() || document.getElementById('apkNudge201')) return;
  const info = apkReleaseState201;
  const box = document.createElement('aside');
  box.id = 'apkNudge201';
  box.className = 'webOnly apkNudge201';
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', 'Ajakan unduh APK Android');
  box.innerHTML = `<div class="nudgeHead201">
      <strong>${ico('sparkles', 18)} Hebat! 10 soal sudah selesai!</strong>
      <button type="button" class="round" id="closeApkNudge201" aria-label="Tutup ajakan">${ico('x', 18)}</button>
    </div>
    <p>Lanjutkan belajar 100% offline di Android. Simpan File Profil dahulu agar bintang dan kostummu ikut terbawa.</p>
    <div class="nudgeActions201">
      <button type="button" class="btn soft" id="nudgeSaveProfile201">${ico('file-text', 17)} Simpan File Profil</button>
      <a href="${esc(info.href)}" rel="noopener noreferrer" class="btn sun" id="nudgeDownloadApk201">${ico('download', 17)} Unduh APK <span>${esc(info.size)}</span></a>
    </div>`;
  document.body.append(box);
  document.getElementById('closeApkNudge201').onclick = dismissApkNudge201;
  document.getElementById('nudgeSaveProfile201').onclick = () => {
    exportProfileBackup201(null, { includeFamily: true });
  };
  document.getElementById('nudgeDownloadApk201').onclick = () => {
    try {
      localStorage.setItem(WEB_NUDGE_DISMISSED_KEY_201, '1');
    } catch {}
  };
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
    if (e.target?.closest?.('#full, a[download], input, select, textarea, #apkDownload, .apkLink, .apkBtn, #nudgeDownloadApk201')) return;
    tried = true;
    document.removeEventListener('pointerdown', onFirstGesture, true);
    try {
      const p = document.documentElement.requestFullscreen();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch {}
  };
  document.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
}
