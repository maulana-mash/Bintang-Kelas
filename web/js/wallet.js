import { read, write, prog, img } from './ui.js';
import { NEW_WORLDS } from './koko_data.js';

// Rekor bintang tetap terpisah dari pembelian. Setiap kunci latihan menyumbang 0–3.
// 6 dunia awal + 7 dunia baru (v1.5-v1.6) = 13 dunia Koko.
export const looks = [
  {
    id: 'orbit',
    name: 'Astronot Koko',
    world: 'Galaksi Ungu',
    pet: 'Roket mini',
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
for(const look of looks){
  look.oldCost=look.cost;
  look.cost=newCosts19[look.id];
}
const storeKey = 'bk_galaksi_v1';
const validStar = (n) => (Number.isFinite(n) ? Math.max(0, Math.min(3, Math.trunc(n))) : 0);
export function wallet() {
  const state = read(storeKey, null);
  const best = { ...state?.best },
    bought = { orbit: 0 };
  for (const item of looks.slice(1)) {
    const paid = state?.bought?.[item.id];
    if (Number.isSafeInteger(paid) && paid > 0) bought[item.id] = paid;
  }
  let changed = !state;
  for (const [id, score] of Object.entries(prog())) {
    const high = validStar(score?.stars);
    if (high > validStar(best[id])) {
      best[id] = high;
      changed = true;
    }
  }
  const active = looks.find((l) => l.id === state?.active && Object.hasOwn(bought, l.id)) || looks[0];
  const lifetime = Object.values(best).reduce((sum, n) => sum + validStar(n), 0);
  const spent = Object.values(bought).reduce((a, b) => a + b, 0);
  if (changed) write(storeKey, { best, bought, active: active.id });
  return { best, bought, active, lifetime, spent, balance: Math.max(0, lifetime - spent) };
}
export const worn = (item = wallet().active) =>
  item.id === 'orbit' ? 'koko' : 'koko-' + item.id;
export const buddy = (item = wallet().active) => (item.id === 'orbit' ? 'roket' : 'teman-' + item.id);
export const token = (amount, cls = '') =>
  `<span class="token ${cls}">${img('bintang')}<span>${amount}</span></span>`;
export function applyLook() {
  const { active, balance } = wallet();
  document.documentElement.dataset.look = active.id;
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
