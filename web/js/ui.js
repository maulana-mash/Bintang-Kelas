import { wallet, applyLook } from './wallet.js';
import { ico } from './icons.js';
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (v) =>
  String(v)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
export const app = $('#app');
export const assetPath = (file) => (typeof embedded === 'object' ? embedded[file] || '' : './assets/' + file);
export const img = (src, cls = '') => `<img class="${cls}" src="./assets/${src}.webp" alt="">`;
export const koko = (mood = 'mini', size = 54) =>
  document.documentElement.dataset.look && document.documentElement.dataset.look !== 'orbit'
    ? '<span class="lookAvatar" style="--av:' +
      size +
      'px">' +
      img('koko-' + document.documentElement.dataset.look, 'avatar') +
      '</span>'
    : `<img class="avatar" width="${size}" height="${size}" alt="" src="./assets/koko-${mood}.svg">`;
export const stars = (n) =>
  `<span class="stars" role="img" aria-label="${n} dari 3 bintang">${[1, 2, 3].map((v) => ico('star', 23, v <= n ? 'won' : '')).join('')}</span>`;
export const link = (href, name, icon = 'arrow-right', cls = 'primary') =>
  `<a href="#/${href}" class="btn ${cls}">${name} ${ico(icon)}</a>`;
export const back = (route, label) =>
  `<a class="back" href="#/${route}">${ico('chevron-left', 18)} ${esc(label)}</a>`;
export const label = (n) => (n === 0 ? 'PAUD & TK' : 'Kelas ' + n + (n < 7 ? ' SD' : ' SMP'));
export function page(title, desc, body, prev = back('', 'Beranda'), extra = '') {
  app.innerHTML = `<section class="wrap page ${extra}">${prev}<h1>${esc(title)}</h1>${desc ? `<p class="lead">${esc(desc)}</p>` : ''}${body}</section>`;
}
export const focusEl = (el) => {
  if (!el) return;
  el.focus({ preventScroll: true });
  const box = el.getBoundingClientRect();
  if (box.y < 10 || box.bottom > innerHeight - ($('#dock')?.offsetHeight || 0) - 10)
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
};
let msgTimer;
export function toast(msg) {
  const el = $('#notice');
  el.textContent = msg;
  clearTimeout(msgTimer);
  msgTimer = setTimeout(() => (el.textContent = ''), 2400);
}

const memory = new Map();
export function read(key, fallback = {}) {
  const active = activeSlot();
  if (active) return active.data[key] == null ? fallback : JSON.parse(JSON.stringify(active.data[key]));
  return rawRead(key, fallback);
}
export function write(key, value) {
  return activeSlot() ? writeChild(key, value) : rawWrite(key, value);
}
function rawRead(key, fallback = {}) {
  if (memory.has(key)) return memory.get(key);
  try {
    return JSON.parse(window.KokoDevice?.read(key) ?? localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function rawWrite(key, value) {
  const json = JSON.stringify(value);
  if (window.KokoDevice) window.KokoDevice.store(key, json);
  try {
    localStorage.setItem(key, json);
    memory.delete(key);
    return true;
  } catch {
    if (window.KokoDevice) return true;
    memory.set(key, value);
    toast('Penyimpanan dibatasi. Data hanya tersedia selama halaman ini terbuka.');
    return false;
  }
}
export const profile = () => read('bk_profil_v1', { nama: '', kelas: 3 });
export const prog = () => read('bk_progres_v1');
export const settings = () => read('bk_options_v2', { sound: false });
export function earn(key, title, href, correct, total) {
  pulseKoko(true);
  const baseline = wallet().best[key] || 0;
  const all = prog();
  const prev = all[key];
  const result = {
    benar: correct,
    total,
    stars: correct ? Math.max(1, Math.round((correct * 3) / total)) : 0,
    ts: Date.now(),
    title,
    href,
  };
  if (!prev || prev.benar / prev.total <= correct / total) all[key] = result;
  else all[key] = { ...prev, title, href, ts: result.ts };
  write('bk_progres_v1', all);
  if (result.stars > 0 && typeof recordDailyActivity === 'function') recordDailyActivity(key);
  const added = Math.max(0, result.stars - baseline);
  applyLook();
  return { ...result, added };
}
export function applySettings() {
  const { focus, still, lite } = settings();
  document.documentElement.classList.toggle('lite', !!lite);
  document.documentElement.classList.toggle('focus', !!focus);
  document.documentElement.classList.toggle('still', !!(focus || still || lite));
  if (typeof bgmSync === 'function') bgmSync();
}
let ctx;
export function beep(ok = true) {
  if (!settings().sound || !level19('effect')) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      t = ctx.currentTime;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(ok ? 520 : 330, t);
    osc.frequency.exponentialRampToValueAtTime(ok ? 855 : 285, t + 0.12);
    gain.gain.setValueAtTime(0.08*level19("effect")/100, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    osc.start(t);
    osc.stop(t + 0.26);
  } catch {}
}
export function stopVoice() {
  if (typeof bgmDuck === 'function') bgmDuck(false);
  if (window.KokoDevice) window.KokoDevice.stop();
  else window.speechSynthesis?.cancel();
}
export function speak(str) {
  const normal = str
    .replace(/<[^>]+>/g, ' ')
    .replaceAll(' + ', ' ditambah ')
    .replace(/[−-]/g, ' dikurangi ')
    .replace(/(\d)\s*[x×]\s*(?=\d)/gi, '$1 kali ')
    .replaceAll('÷', ' dibagi ')
    .replaceAll('____', ' titik titik ');
  if (window.KokoDevice) {
    if (typeof bgmDuck === 'function') bgmDuck(true, Math.min(12000, Math.max(2200, normal.length * 85)));
    return window.KokoDevice.say(normal);
  }
  if (!('speechSynthesis' in window)) return toast('Fitur suara tidak tersedia.');
  stopVoice();
  const utter = new SpeechSynthesisUtterance(normal);
  utter.lang = 'id-ID';
  utter.rate = 0.87;
  utter.pitch=0.94;
  if (typeof bgmDuck === 'function') bgmDuck(true, Math.min(15000, Math.max(2500, normal.length * 90)));
  utter.onend = () => {
    if (typeof bgmDuck === 'function') bgmDuck(false);
  };
  utter.onerror = (e) => {
    if (typeof bgmDuck === 'function') bgmDuck(false);
    if (!['canceled', 'interrupted'].includes(e.error))
      toast('Suara tidak tersedia. Coba suara bahasa Indonesia di perangkat lain.');
  };
  speechSynthesis.speak(utter);
}
export function burst(el) {
  if (
    document.documentElement.classList.contains('still') ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return;
  const layer = document.createElement('span');
  layer.className = 'burst';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = Array.from(
    { length: 9 },
    (_, i) =>
      `<i style="--angle:${40 * i}deg;--travel:${55 + (i % 3) * 16}px">${ico('star', 15 + (i % 3) * 3)}</i>`,
  ).join('');
  el.append(layer);
  setTimeout(() => layer.remove(), 850);
}
