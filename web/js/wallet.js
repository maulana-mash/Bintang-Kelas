import { read, write, prog, img, settings, assetPath } from './ui.js';
import { NEW_WORLDS } from './koko_data.js';

// Rekor bintang tetap terpisah dari pembelian. Setiap kunci latihan menyumbang 0–3.
// Enam dunia awal dan seluruh dunia ekspedisi.
export const looks = [
  {
    id: 'orbit',
    name: 'Astronot Koko',
    world: 'Galaksi Ungu',
    pet: 'Piko si Satelit',
    cost: 0,
    color: '#171442',
  },
  {
    id: 'laut',
    name: 'Penyelam Karang',
    world: 'Samudra Bintang',
    pet: 'Ikan badut',
    cost: 3,
    color: '#05334c',
  },
  {
    id: 'rimba',
    name: 'Penjaga Rimba',
    world: 'Hutan Kunang-kunang',
    pet: 'Tunas terbang',
    cost: 5,
    color: '#0c3935',
  },
  {
    id: 'es',
    name: 'Penjelajah Es',
    world: 'Aurora Salju',
    pet: 'Pinguin salju',
    cost: 8,
    color: '#202952',
  },
  {
    id: 'nusantara',
    name: 'Penjelajah Nusantara',
    world: 'Pesona Nusantara',
    pet: 'Burung enggang',
    cost: 10,
    color: '#06343e',
  },
  {
    id: 'surya',
    name: 'Pangeran Surya',
    world: 'Istana Senja',
    pet: 'Burung api',
    cost: 12,
    color: '#431934',
  },
  ...NEW_WORLDS.map((w) => ({
    id: w.id,
    name: w.costume,
    world: w.wilayah,
    pet: w.buddy,
    cost: w.cost,
    color: w.dark,
    isNew: true,
    release: w.release,
  })),
];
const newCosts19 = {orbit:0,laut:8,rimba:10,es:12,nusantara:14,surya:16,prasejarah:16,pertanian:16,bajak:18,robotika:18,kerajaan:20,transportasi:20,laboratorium:22};
const releaseRank201 = (r) => {
  const [maj = 1, min = 0] = String(r || '1.0').split('.').map(Number);
  return maj * 1000 + min;
};
const initialOrder201 = Object.fromEntries(looks.map((l, idx) => [l.id, idx]));
for(const look of looks){
  look.oldCost=look.cost;
  look.cost=newCosts19[look.id] ?? look.cost;
}
looks.sort((a, b) => {
  if (a.cost !== b.cost) return a.cost - b.cost;
  const relDiff = releaseRank201(a.release) - releaseRank201(b.release);
  if (relDiff !== 0) return relDiff;
  return (initialOrder201[a.id] ?? 0) - (initialOrder201[b.id] ?? 0) || a.name.localeCompare(b.name, 'id');
});
const storeKey = 'bk_galaksi_v1';
const validStar = (n, max = 3) => (Number.isFinite(n) ? Math.max(0, Math.min(max, Math.trunc(n))) : 0);
const validEntryStar210 = (id, n) => {
  if (!String(id).startsWith('G-lab210-')) return validStar(n, 3);
  const lid = String(id).slice('G-lab210-'.length);
  const ok =
    typeof globalThis.KokoLabLogic210?.isValidLabId210 === 'function'
      ? globalThis.KokoLabLogic210.isValidLabId210(lid)
      : /^(paud|sd|smp)-[a-z0-9-]+$/.test(lid);
  return ok ? validStar(n, 1) : 0;
};
export function wallet() {
  const state = read(storeKey, null);
  const best = {},
    bought = { orbit: 0 };
  let changed = !state;
  for (const [id, rawVal] of Object.entries(state?.best || {})) {
    const cleanVal = validEntryStar210(id, rawVal);
    if (String(id).startsWith('G-lab210-')) {
      if (cleanVal !== rawVal) changed = true;
      if (cleanVal > 0) best[id] = cleanVal;
    } else {
      best[id] = rawVal;
    }
  }
  for (const item of looks.slice(1)) {
    const paid = state?.bought?.[item.id];
    if (Number.isSafeInteger(paid) && paid > 0) bought[item.id] = paid;
  }
  for (const [id, score] of Object.entries(prog())) {
    const high = validEntryStar210(id, score?.stars);
    if (high > validEntryStar210(id, best[id])) {
      best[id] = high;
      changed = true;
    }
  }
  const rawActive = state?.active === 'batik' ? 'nusantara' : state?.active;
  const savedActive = looks.find((l) => l.id === rawActive && Object.hasOwn(bought, l.id)) || looks[0];
  const savedActiveId = savedActive.id;
  const webLocked = typeof isLookApkOnly201 === 'function' && isLookApkOnly201(savedActiveId);
  const active = webLocked ? looks[0] : savedActive;
  if (state?.active === 'batik' && savedActiveId === 'nusantara') changed = true;
  const lifetime = Object.entries(best).reduce((sum, [id, n]) => sum + validEntryStar210(id, n), 0);
  const spent = Object.values(bought).reduce((a, b) => a + b, 0);
  if (changed) write(storeKey, { best, bought, active: savedActiveId });
  return { best, bought, active, savedActive, savedActiveId, lifetime, spent, balance: Math.max(0, lifetime - spent) };
}
export const skinId = (item, opts = settings()) => {
  if (item.id !== 'nusantara') return item.id;
  if (opts.nusantaraSkin === 'batik') return 'batik';
  const rawState = read(storeKey, null);
  return rawState?.active === 'batik' ? 'batik' : item.id;
};
export const worn = (item = wallet().active, opts) =>
  item.id === 'orbit' ? 'koko' : 'koko-' + skinId(item, opts);
export const facePath = (item = wallet().active, opts) => assetPath('face-' + skinId(item, opts) + '.png');
export function hasSavedProfile19() {
  const p = read('bk_profil_v1', null);
  const g = read(storeKey, null);
  const f = typeof getFamily === 'function' ? getFamily() : null;
  return Boolean(
    (p && typeof p.nama === 'string' && p.nama.trim()) ||
    (g && ((g.active && g.active !== 'orbit') || Object.keys(g.bought || {}).length > 1 || Object.keys(g.best || {}).length > 0)) ||
    (f && Array.isArray(f.children) && f.children.length > 0),
  );
}
let appliedIcon = '';
let pendingIcon = '';
let iconTimer = null;
let iconBusy = false;
function commitIconSwitch(key) {
  if (!window.KokoDevice?.setIcon || !key || appliedIcon === key) return;
  if (iconBusy) {
    pendingIcon = key;
    return;
  }
  iconBusy = true;
  pendingIcon = '';
  const target = key;
  Promise.resolve(window.KokoDevice.setIcon(target))
    .then(() => {
      appliedIcon = target;
    })
    .catch(() => {
      if (appliedIcon === target) appliedIcon = '';
      console.warn('Ikon peluncur belum dapat diperbarui.');
    })
    .finally(() => {
      iconBusy = false;
      if (pendingIcon && pendingIcon !== appliedIcon) {
        const next = pendingIcon;
        pendingIcon = '';
        commitIconSwitch(next);
      }
    });
}
function flushIconSync() {
  if (iconTimer) {
    clearTimeout(iconTimer);
    iconTimer = null;
  }
  if (pendingIcon && pendingIcon !== appliedIcon) {
    const next = pendingIcon;
    pendingIcon = '';
    commitIconSwitch(next);
  }
}
window.KokoFlushIcon = flushIconSync;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) flushIconSync();
});
function syncPortrait(active) {
  const key = skinId(active);
  document.documentElement.dataset.skin = key;
  const src = facePath(active);
  const icon = document.querySelector('link[rel="icon"]');
  if (icon && icon.getAttribute('href') !== src) {
    icon.type = 'image/png';
    icon.href = src;
  }
  const appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
  if (appleIcon && appleIcon.getAttribute('href') !== src) {
    appleIcon.href = src;
  }
  document.querySelectorAll('.brand img, #profile .avatar19').forEach((el) => {
    if (el.getAttribute('src') !== src) el.src = src;
  });
  const launchImg = document.querySelector('#launch19 .launchKokoImg');
  if (launchImg) {
    const launchSrc = hasSavedProfile19() ? src : assetPath('koko-face.webp');
    if (launchImg.getAttribute('src') !== launchSrc) launchImg.src = launchSrc;
  }
  if (!window.KokoDevice?.setIcon) return;
  if (!appliedIcon && !iconBusy && !iconTimer) {
    commitIconSwitch(key);
    return;
  }
  if (appliedIcon === key && !pendingIcon && !iconTimer) return;
  pendingIcon = key;
  if (iconTimer) clearTimeout(iconTimer);
  iconTimer = setTimeout(() => {
    iconTimer = null;
    flushIconSync();
  }, 280);
}
export const buddy = (item = wallet().active) => 'teman-' + item.id;
export const token = (amount, cls = '') =>
  `<span class="token ${cls}">${img('bintang')}<span>${amount}</span></span>`;
export function applyLook() {
  const { active, balance } = wallet();
  document.documentElement.dataset.look = active.id;
  syncPortrait(active);
  document.querySelector('meta[name=theme-color]').content = active.color;
  document.querySelectorAll('[data-balance]').forEach((node) => {
    node.textContent = balance;
    node.closest('a')?.setAttribute('aria-label', 'Saldo ' + balance + ' bintang. Buka kostum');
  });
  if (typeof bgmSetLook === 'function' && !location.hash.startsWith('#/kostum') && !location.hash.startsWith('#/pratinjau'))
    bgmSetLook(active.id);
}
export function selectLook(id, confirmSpend = false) {
  const state = wallet();
  const item = looks.find((x) => x.id === id);
  if (!item) return false;
  if (typeof isLookApkOnly201 === 'function' && isLookApkOnly201(id)) return false;
  if (!Object.hasOwn(state.bought, id)) {
    if (!confirmSpend || state.balance < item.cost) return false;
    state.bought[id] = item.cost;
  }
  write(storeKey, { best: state.best, bought: state.bought, active: id });
  applyLook();
  window.dispatchEvent(new Event('bk-change'));
  if (state.active.id !== id) sceneChange(id);
  return true;
}
export function rewardSummary(delta) {
  const { balance } = wallet();
  return `<div class="rewardLine">${delta > 0 ? token('+' + delta) + ' bintang baru' : 'Saldo bintang'} <span>${delta > 0 ? '· Saldo ' : ''}${balance}</span><a href="#/kostum">Koleksi Koko</a></div>`;
}
