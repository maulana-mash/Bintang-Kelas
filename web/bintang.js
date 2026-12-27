/* Hasil build.cjs. Sunting berkas di js/. */
(() => {
'use strict';
// js/icons.js
// Lucide. Lisensi ada di assets/lucide-LICENSE.txt
const paths = {
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  lock:'<rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 5v2"/>',
  bubble:'<circle cx="10" cy="14" r="8"/><circle cx="18" cy="5" r="3"/><path d="M6 14a4 4 0 0 1 4-4"/>',
  waves: '<path d="M2 6q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0"/>',
  pine: '<path d="m12 2-6 8h3l-5 7h16l-5-7h3zM12 17v5"/>',
  snow: '<path d="M12 2v20M9 4l3 3 3-3m-6 16 3-3 3 3M3.3 7l17.4 10m-17.4 0L20.7 7M4 11l3.6-1.6L7 5.5M17 18.5l-.6-3.9L20 13M4 13l3.6 1.6L7 18.5M17 5.5l-.6 3.9L20 11"/>',
  sun: '<circle cx="12" cy="12" r="5"/><path d="M12 2v2M2 12h2m16 0h2M12 20v2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  shirt:
    '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23" />',
  orbit:
    '<path d="M20.341 6.484A10 10 0 0 1 10.266 21.85" />\n  <path d="M3.659 17.516A10 10 0 0 1 13.74 2.152" />\n  <circle cx="12" cy="12" r="3" />\n  <circle cx="19" cy="5" r="2" />\n  <circle cx="5" cy="19" r="2" />',

  house:
    '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
  'book-open':
    '<path d="M12 5v16" /><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />',
  'flask-conical':
    '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /><path d="M6.453 15h11.094" /><path d="M8.5 2h7" />',
  trophy:
    '<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" /><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" /><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" /><path d="M4 22h16" /><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" /><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />',
  'volume-2':
    '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /><path d="M16 9a5 5 0 0 1 0 6" /><path d="M19.364 18.364a9 9 0 0 0 0-12.728" />',
  'volume-x':
    '<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" /><path d="m16.5 14.5 5-5" /><path d="m16.5 9.5 5 5" />',
  maximize:
    '<path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M21 8V5a2 2 0 0 0-2-2h-3" /><path d="M3 16v3a2 2 0 0 0 2 2h3" /><path d="M16 21h3a2 2 0 0 0 2-2v-3" />',
  minimize:
    '<path d="M8 3v3a2 2 0 0 1-2 2H3" /><path d="M21 8h-3a2 2 0 0 1-2-2V3" /><path d="M3 16h3a2 2 0 0 1 2 2v3" /><path d="M16 21v-3a2 2 0 0 1 2-2h3" />',
  'chevron-down': '<path d="m6 9 6 6 6-6" />',
  'chevron-right': '<path d="m9 18 6-6-6-6" />',
  'chevron-left': '<path d="m15 18-6-6 6-6" />',
  'user-round': '<circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" />',
  menu: '<path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" />',
  x: '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />',
  'arrow-right': '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  'arrow-left': '<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',
  rocket:
    '<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" /><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />',
  play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',
  lightbulb:
    '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" />',
  check: '<path d="M20 6 9 17l-5-5" />',
  'circle-check': '<circle cx="12" cy="12" r="10" /><path d="m16 9-5.5 5.5L8 12" />',
  'circle-help':
    '<circle cx="12" cy="12" r="10" /><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" /><path d="M12 17h.01" />',
  'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />',
  printer:
    '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" /><rect x="6" y="14" width="12" height="8" rx="1" />',
  clock: '<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />',
  'pencil-line':
    '<path d="M13 21h8" /><path d="m15 5 4 4" /><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />',
  calculator:
    '<rect width="16" height="20" x="4" y="2" rx="2" /><line x1="8" x2="16" y1="6" y2="6" /><line x1="16" x2="16" y1="14" y2="18" /><path d="M16 10h.01" /><path d="M12 10h.01" /><path d="M8 10h.01" /><path d="M12 14h.01" /><path d="M8 14h.01" /><path d="M12 18h.01" /><path d="M8 18h.01" />',
  languages:
    '<path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" />',
  leaf: '<path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" /><path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13" />',
  landmark:
    '<path d="M10 18v-7" /><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" /><path d="M14 18v-7" /><path d="M18 18v-7" /><path d="M3 22h18" /><path d="M6 18v-7" />',
  'book-open-text':
    '<path d="M12 5v16" /><path d="M16 13h2" /><path d="M16 9h2" /><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" /><path d="M6 13h2" /><path d="M6 9h2" />',
  sparkles:
    '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" />',
  puzzle:
    '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />',
  sun: '<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />',
  moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',
  target:
    '<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />',
  flag: '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />',
  headphones:
    '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />',
  focus:
    '<circle cx="12" cy="12" r="3" /><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" />',
  'settings-2':
    '<path d="M14 17H5" /><path d="M19 7h-9" /><circle cx="17" cy="17" r="3" /><circle cx="7" cy="7" r="3" />',
  'graduation-cap':
    '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" />',
  'trash-2':
    '<path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />',
  'list-checks':
    '<path d="M13 5h8" /><path d="M13 12h8" /><path d="M13 19h8" /><path d="m3 17 2 2 4-4" /><path d="m3 7 2 2 4-4" />',
  pause:
    '<rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" />',
  plus: '<path d="M5 12h14" /><path d="M12 5v14" />',
  minus: '<path d="M5 12h14" />',
  'undo-2':
    '<path d="M9 14 4 9l5-5" /><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />',
  'badge-check':
    '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" /><path d="m16 9-5.5 5.5L8 12" />',
  'circle-play':
    '<path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" /><circle cx="12" cy="12" r="10" />',
  timer:
    '<line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" />',
  globe:
    '<circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />',
};
function ico(name, size = 21, cls = '') {
  if (!paths[name]) throw Error('Ikon belum ada: ' + name);
  return (
    '<svg aria-hidden="true" class="ico ' +
    cls +
    '" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">' +
    paths[name] +
    '</svg>'
  );
}

// js/ui.js


const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) =>
  String(v)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const app = $('#app');
const img = (src, cls = '') => `<img class="${cls}" src="./assets/${src}.webp" alt="">`;
const koko = (mood = 'mini', size = 54) =>
  document.documentElement.dataset.look && document.documentElement.dataset.look !== 'orbit'
    ? '<span class="lookAvatar" style="--av:' +
      size +
      'px">' +
      img('koko-' + document.documentElement.dataset.look, 'avatar') +
      '</span>'
    : `<img class="avatar" width="${size}" height="${size}" alt="" src="./assets/koko-${mood}.svg">`;
const stars = (n) =>
  `<span class="stars" role="img" aria-label="${n} dari 3 bintang">${[1, 2, 3].map((v) => ico('star', 23, v <= n ? 'won' : '')).join('')}</span>`;
const link = (href, name, icon = 'arrow-right', cls = 'primary') =>
  `<a href="#/${href}" class="btn ${cls}">${name} ${ico(icon)}</a>`;
const back = (route, label) =>
  `<a class="back" href="#/${route}">${ico('chevron-left', 18)} ${esc(label)}</a>`;
const label = (n) => (n === 0 ? 'PAUD & TK' : 'Kelas ' + n + (n < 7 ? ' SD' : ' SMP'));
function page(title, desc, body, prev = back('', 'Beranda'), extra = '') {
  app.innerHTML = `<section class="wrap page ${extra}">${prev}<h1>${esc(title)}</h1>${desc ? `<p class="lead">${esc(desc)}</p>` : ''}${body}</section>`;
}
const focusEl = (el) => {
  if (!el) return;
  el.focus({ preventScroll: true });
  const box = el.getBoundingClientRect();
  if (box.y < 10 || box.bottom > innerHeight - ($('#dock')?.offsetHeight || 0) - 10)
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
};
let msgTimer;
function toast(msg) {
  const el = $('#notice');
  el.textContent = msg;
  clearTimeout(msgTimer);
  msgTimer = setTimeout(() => (el.textContent = ''), 3200);
}

const memory = new Map();
function read(key, fallback = {}) {
  const active = activeSlot();
  if (active) return active.data[key] == null ? fallback : JSON.parse(JSON.stringify(active.data[key]));
  return rawRead(key, fallback);
}
function write(key, value) {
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
const profile = () => read('bk_profil_v1', { nama: '', kelas: 3 });
const prog = () => read('bk_progres_v1');
const settings = () => read('bk_options_v2', { sound: false });
function earn(key, title, href, correct, total) {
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
  const added = Math.max(0, result.stars - baseline);
  applyLook();
  return { ...result, added };
}
function applySettings() {
  const { focus, still, lite } = settings();
  document.documentElement.classList.toggle('lite', !!lite);
  document.documentElement.classList.toggle('focus', !!focus);
  document.documentElement.classList.toggle('still', !!(focus || still || lite));
}
let ctx;
function beep(ok = true) {
  if (!settings().sound) return;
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
    gain.gain.setValueAtTime(0.045, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    osc.start(t);
    osc.stop(t + 0.26);
  } catch {}
}
function stopVoice() {
  if (window.KokoDevice) window.KokoDevice.stop();
  else window.speechSynthesis?.cancel();
}
function speak(str) {
  const normal = str
    .replace(/<[^>]+>/g, ' ')
    .replaceAll(' + ', ' ditambah ')
    .replace(/[−-]/g, ' dikurangi ')
    .replace(/(\d)\s*[x×]\s*(?=\d)/gi, '$1 kali ')
    .replaceAll('÷', ' dibagi ')
    .replaceAll('____', ' titik titik ');
  if (window.KokoDevice) return window.KokoDevice.say(normal);
  if (!('speechSynthesis' in window)) return toast('Fitur suara tidak tersedia.');
  stopVoice();
  const utter = new SpeechSynthesisUtterance(normal);
  utter.lang = 'id-ID';
  utter.rate = 0.87;
  utter.onerror = (e) => {
    if (!['canceled', 'interrupted'].includes(e.error))
      toast('Suara tidak tersedia. Coba suara bahasa Indonesia di perangkat lain.');
  };
  speechSynthesis.speak(utter);
}
function burst(el) {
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

// js/data.js
// Persiapan Ujian
const UJIAN = [
  {
    kode: 'STS',
    nama: 'Sumatif Tengah Semester',
    ket: 'Bab yang dipelajari sampai tengah semester.',
    cap: 'Terbuka penuh',
    warna: 'toska',
    ikon: 'calendar',
  },
  {
    kode: 'SAS',
    nama: 'Sumatif Akhir Semester',
    ket: 'Campuran topik dalam latihan ini.',
    cap: 'Terbuka penuh',
    warna: 'biru',
    ikon: 'layers',
  },
  {
    kode: 'TKA',
    nama: 'Tes Kemampuan Akademik',
    ket: 'Matematika dan Bahasa Indonesia untuk latihan kelas 6 dan kelas 9 SMP.',
    cap: 'Latihan contoh',
    warna: 'senja',
    ikon: 'trophy',
  },
];

const FITUR_UJIAN = [
  'Latihan mandiri',
  'Nomor soal dan tanda ragu-ragu',
  'Pilih santai atau pakai waktu',
  'Pembahasan setelah dikumpulkan',
  'Semua ujian terbuka bebas',
];

// Daftar kelas
const KELAS_SD = [
  {
    kelas: 3,
    label: '3',
    warna: 'senja',
    art: 'roket',
    mapel: ['Matematika', 'IPAS', 'Bahasa Inggris', 'Bahasa Indonesia', 'Pendidikan Pancasila'],
  },
  {
    kelas: 4,
    label: '4',
    warna: 'biru',
    art: 'helm',
    mapel: ['Matematika', 'IPAS', 'Bahasa Inggris', 'Bahasa Indonesia', 'Pendidikan Pancasila'],
  },
  {
    kelas: 5,
    label: '5',
    warna: 'mawar',
    art: 'saturnus',
    mapel: ['Matematika', 'IPAS', 'Bahasa Inggris', 'Bahasa Indonesia', 'Pendidikan Pancasila'],
  },
  {
    kelas: 6,
    label: '6',
    warna: 'ungu',
    art: 'ufo',
    mapel: ['Matematika', 'IPAS', 'Bahasa Inggris', 'Bahasa Indonesia', 'Pendidikan Pancasila'],
  },
  {
    kelas: 1,
    label: '1',
    warna: 'daun',
    art: 'surya',
    mapel: ['Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'Pendidikan Pancasila'],
  },
  {
    kelas: 2,
    label: '2',
    warna: 'delima',
    art: 'komet',
    mapel: ['Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'Pendidikan Pancasila'],
  },
];

const KELAS_TK = [
  {
    id: 'tunas',
    jenjang: 'PAUD',
    usia: '3–4 tahun',
    warna: 'toska',
    art: 'bumi',
    desc: 'Mengenal warna, bentuk, dan berhitung benda.',
    aktivitas: ['Hitung Apel 1–5', 'Kenal Warna Dasar', 'Lingkaran, Persegi & Segitiga'],
  },
  {
    id: 'daun',
    jenjang: 'TK A',
    usia: '4–5 tahun',
    warna: 'biru',
    art: 'bulan',
    desc: 'Huruf vokal & konsonan, angka 1–10, dan pola sederhana.',
    aktivitas: ['Huruf Vokal A, I, U, E, O', 'Hitung Mundur 10–1', 'Lanjutkan Pola Warna'],
  },
  {
    id: 'bunga',
    jenjang: 'TK B',
    usia: '5–6 tahun',
    warna: 'mawar',
    art: 'bintang',
    desc: 'Suku kata, penjumlahan awal, dan kesiapan masuk kelas 1 SD.',
    aktivitas: ['Susun Suku Kata', 'Menjumlahkan Bintang', 'Mana Lebih Banyak'],
  },
];

const KELAS_SMP = [
  { kelas: 7, label: '7', warna: 'laut', art: 'satelit', mapel: ['Matematika'] },
  { kelas: 8, label: '8', warna: 'mawar', art: 'rover', mapel: ['Matematika'] },
  { kelas: 9, label: '9', warna: 'senja', art: 'teleskop', mapel: ['Matematika', 'Bahasa Indonesia'] },
];

// Konten lengkap tiap mata pelajaran (semua bab terbuka dan bisa dikerjakan!)
const MAPEL_MODUL = {
  matematika: {
    nama: 'Matematika',
    lab: 'blok',
    bab: [
      {
        judul: 'Bilangan Cacah & Nilai Tempat',
        ringkas: [
          'Setiap angka memiliki nilai sesuai posisinya: ribuan, ratusan, puluhan, dan satuan.',
          'Contoh: pada 235, angka 2 bernilai 200, angka 3 bernilai 30, dan angka 5 bernilai 5.',
          'Saat membandingkan bilangan, selalu mulai dari nilai tempat paling kiri.',
        ],
        tips: 'Jangan terkecoh angka terakhir yang besar; periksa ratusan dan puluhan terlebih dahulu.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Pada bilangan 472, berapa nilai angka 7?',
            opsi: ['7', '70', '700', '47'],
            kunci: '70',
            jebakan: {
              7: 'Angka satuannya 2. Angka 7 menempati kolom puluhan.',
              700: '700 adalah nilai jika 7 di posisi ratusan.',
              47: '47 menggabungkan ratusan dan puluhan tanpa memisahkan nilainya.',
            },
            langkah: [
              'Urutkan posisi: 4 (ratusan), 7 (puluhan), 2 (satuan).',
              'Nilai 7 puluhan = 7 × 10 = <b>70</b>.',
            ],
          },
          {
            tanya: 'Mana bilangan yang lebih besar: 419 atau 491?',
            opsi: ['419', '491', 'Sama besar', 'Tidak bisa dibandingkan'],
            kunci: '491',
            jebakan: {
              419: 'Jangan melihat angka 9 di satuan. Ratusan sama-sama 4, bandingkan puluhannya: 1 < 9.',
              'Sama besar': 'Angka penyusunnya sama, tetapi posisinya berbeda sehingga nilainya berbeda.',
            },
            langkah: [
              'Ratusan sama: sama-sama 4.',
              'Puluhan berbeda: 9 lebih besar dari 1.',
              'Jadi <b>491</b> lebih besar dari 419.',
            ],
          },
        ],
      },
      {
        judul: 'Pecahan dan Desimal',
        ringkas: [
          'Pecahan menunjukkan bagian dari satu utuh yang dibagi sama besar.',
          'Pembilang berada di atas (bagian yang dipilih), penyebut berada di bawah (total semua bagian).',
          'Untuk membandingkan desimal, samakan jumlah angka di belakang koma (mis. 0,5 = 0,50).',
        ],
        tips: 'Penyebut tidak ikut dijumlahkan saat menjumlahkan pecahan berpenyebut sama.',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Mana yang lebih besar: 0,5 atau 0,25?',
            opsi: ['0,25', '0,5', 'Sama besar', '0,05'],
            kunci: '0,5',
            jebakan: {
              '0,25': '25 memang tampak lebih besar dari 5, tetapi 0,5 sama dengan 0,50.',
              'Sama besar': '0,50 tidak sama dengan 0,25.',
            },
            langkah: [
              'Samakan angka di belakang koma: 0,5 = 0,50.',
              'Bandingkan 50 perseratus dan 25 perseratus.',
              'Jadi <b>0,5</b> lebih besar.',
            ],
          },
          {
            tanya: 'Sebuah kue dipotong 8 bagian sama besar dan dimakan 3 bagian. Pecahannya adalah?',
            opsi: ['3/5', '3/8', '5/8', '8/3'],
            kunci: '3/8',
            jebakan: {
              '3/5': '5 adalah sisa kue, bukan total semua bagian. Penyebut selalu total bagian.',
              '5/8': '5/8 adalah bagian yang tersisa, bukan yang dimakan.',
            },
            langkah: [
              'Total semua bagian (penyebut) = 8.',
              'Bagian dimakan (pembilang) = 3.',
              'Pecahannya adalah <b>3/8</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Operasi Hitung Bersusun & Porogapit',
        ringkas: [
          'Penjumlahan dan pengurangan bersusun selalu dikerjakan dari kolom satuan (kanan ke kiri).',
          'Jika angka atas lebih kecil pada pengurangan, pinjam 1 puluhan dari kolom di kirinya.',
          'Pada porogapit, ulangi langkah: bagi, kali, kurang, lalu turunkan angka berikutnya.',
        ],
        tips: 'Pastikan sisa pembagian sementara selalu lebih kecil daripada pembaginya.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Berapa hasil 63 − 28?',
            opsi: ['45', '35', '91', '34'],
            kunci: '35',
            jebakan: {
              45: 'Tukar satu puluhan menjadi 10 satuan. Sekarang ada 13 satuan dan tersisa 5 puluhan.',
              91: 'Perhatikan tandanya: minus berarti dikurangi.',
              34: 'Hitung ulang 13 − 8 = 5, bukan 4.',
            },
            langkah: [
              'Pinjam 1 puluhan: 6 jadi 5, 3 jadi 13.',
              '13 − 8 = 5 dan 5 − 2 = 3.',
              'Hasilnya adalah <b>35</b>.',
            ],
          },
          {
            tanya: 'Berapa hasil 156 ÷ 4?',
            opsi: ['29', '39', '31', '38'],
            kunci: '39',
            jebakan: {
              29: '15 ÷ 4 = 3 sisa 3. Jika memilih 2, sisanya 7 (≥ 4).',
              31: 'Sisa 3 jangan dibuang; turunkan 6 menjadi 36.',
              38: '36 ÷ 4 = 9 tepat, bukan 8.',
            },
            langkah: [
              'Ambil 15 ÷ 4 = 3, sisa 3.',
              'Turunkan 6 menjadi 36.',
              '36 ÷ 4 = 9, jadi hasilnya <b>39</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Rasio, Data & Peluang',
        ringkas: [
          'Rasio membandingkan dua besaran dengan satuan yang sama.',
          'Rata-rata = jumlah seluruh nilai dibagi banyaknya data.',
          'Pada perbandingan berbalik nilai, makin banyak pekerja berarti makin sedikit waktu yang dibutuhkan.',
        ],
        tips: 'Baca ulang apakah hubungan dua besaran searah (senilai) atau berlawanan (berbalik nilai).',
        lab: 'pecahan',
        soal: [
          {
            tanya: '6 tukang menyelesaikan pagar dalam 12 hari. Berapa hari jika dikerjakan 8 tukang?',
            opsi: ['16', '9', '10', '14'],
            kunci: '9',
            jebakan: {
              16: 'Ini berbalik nilai, bukan senilai. Tukang bertambah berarti hari berkurang.',
              10: 'Hari tidak sekadar berkurang 2; hitung total kerja 6 × 12 = 72 dulu.',
            },
            langkah: ['Total kerja = 6 × 12 = 72 hari-orang.', 'Dibagi 8 tukang: 72 ÷ 8 = <b>9 hari</b>.'],
          },
        ],
      },
    ],
  },
  ipas: {
    nama: 'IPAS',
    lab: 'gerhana',
    bab: [
      {
        judul: 'Bumi, Bulan & Gerhana',
        ringkas: [
          'Gerhana Matahari terjadi ketika Bulan berada tepat di antara Matahari dan Bumi.',
          'Daerah bayangan inti yang sangat gelap disebut umbra (gerhana total).',
          'Daerah bayangan kabur disebut penumbra (gerhana sebagian).',
        ],
        tips: 'Ingat urutan Matahari, Bulan, Bumi untuk Gerhana Matahari (M-B-B).',
        lab: 'gerhana',
        soal: [
          {
            tanya: 'Saat terjadi Gerhana Matahari, benda langit yang berada di tengah adalah?',
            opsi: ['Matahari', 'Bulan', 'Bumi', 'Mars'],
            kunci: 'Bulan',
            jebakan: {
              Bumi: 'Bumi di tengah terjadi pada Gerhana Bulan, bukan Gerhana Matahari.',
              Matahari: 'Matahari selalu menjadi sumber cahaya di ujung.',
            },
            langkah: [
              'Gerhana Matahari terjadi karena cahaya Matahari tertutup Bulan.',
              'Jadi posisi <b>Bulan</b> berada di antara Matahari dan Bumi.',
            ],
          },
        ],
      },
      {
        judul: 'Makanan Bergizi & Pencernaan',
        ringkas: [
          'Makanan masuk melalui mulut, kerongkongan, lambung, usus halus, lalu usus besar.',
          'Pencernaan mekanis dilakukan oleh gigi dan gerakan lambung.',
          'Sari makanan diserap tubuh terutama di usus halus.',
        ],
        tips: 'Urutkan organ dari atas ke bawah sambil menyentuh tubuh agar mudah diingat.',
        lab: 'gerhana',
        soal: [
          {
            tanya: 'Penyerapan sari-sari makanan paling utama terjadi di?',
            opsi: ['Lambung', 'Kerongkongan', 'Usus halus', 'Mulut'],
            kunci: 'Usus halus',
            jebakan: {
              Lambung:
                'Lambung menghancurkan makanan dengan enzim dan asam, penyerapan utama ada di usus halus.',
              Kerongkongan: 'Kerongkongan hanya menyalurkan makanan dari mulut ke lambung.',
            },
            langkah: [
              'Setelah dilumatkan di mulut dan lambung, bubur makanan masuk ke usus halus.',
              'Dinding usus halus menyerap sari makanan ke dalam darah.',
            ],
          },
        ],
      },
      {
        judul: 'Gaya, Energi & Magnet',
        ringkas: [
          'Gaya adalah tarikan atau dorongan yang dapat mengubah gerak dan bentuk benda.',
          'Gaya gesek memperlambat benda dan mencegah kaki tergelincir saat berjalan.',
          'Kutub magnet senama tolak-menolak, sedangkan kutub tidak senama tarik-menarik.',
        ],
        tips: 'Ingat: U bertemu U menolak, U bertemu S menarik.',
        lab: 'gerhana',
        soal: [
          {
            tanya: 'Apa yang terjadi jika kutub Utara magnet didekatkan ke kutub Utara magnet lain?',
            opsi: ['Tarik-menarik', 'Tolak-menolak', 'Tidak bereaksi', 'Berputar cepat'],
            kunci: 'Tolak-menolak',
            jebakan: {
              'Tarik-menarik': 'Kutub yang sama selalu saling menolak; yang menarik adalah kutub berbeda.',
            },
            langkah: ['Utara dan Utara adalah kutub senama.', 'Kutub senama saling <b>tolak-menolak</b>.'],
          },
        ],
      },
    ],
  },
  'bahasa-indonesia': {
    nama: 'Bahasa Indonesia',
    lab: 'pecahan',
    bab: [
      {
        judul: 'Ide Pokok & Gagasan Pendukung',
        ringkas: [
          'Ide pokok adalah inti pembahasan utama dalam sebuah paragraf.',
          'Kalimat utama sering terletak di awal (deduktif) atau akhir paragraf (induktif).',
          'Kalimat lain berfungsi menjelaskan atau memberi contoh dari ide pokok.',
        ],
        tips: 'Tanyakan: paragraf ini sebenarnya sedang membicarakan apa?',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Paragraf yang kalimat utamanya berada di awal disebut paragraf?',
            opsi: ['Induktif', 'Deduktif', 'Campuran', 'Naratif'],
            kunci: 'Deduktif',
            jebakan: {
              Induktif: 'Induktif artinya kalimat utama berada di akhir paragraf (ingat: I = akhir).',
              Campuran: 'Campuran menempatkan gagasan utama di awal dan dipertegas lagi di akhir.',
            },
            langkah: [
              'Ingat rumus: D = Depan (Deduktif di awal).',
              'Jadi jawabannya adalah <b>Deduktif</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Kalimat Efektif & EYD V',
        ringkas: [
          'Kalimat efektif singkat, jelas, tidak bertele-tele, dan memiliki subjek serta predikat.',
          'Huruf kapital dipakai di awal kalimat, nama orang, nama kota, dan hari.',
          'Gunakan tanda baca titik, koma, atau tanda tanya sesuai maksud kalimat.',
        ],
        tips: 'Bacakan kalimat dengan suara pelan; jika terasa boros kata, rapikan.',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Manakah penulisan kalimat yang paling efektif?',
            opsi: [
              'Para siswa-siswa berbaris rapi.',
              'Para siswa berbaris rapi.',
              'Siswa semuanya pada berbaris.',
              'Semua para siswa berbaris.',
            ],
            kunci: 'Para siswa berbaris rapi.',
            jebakan: {
              'Para siswa-siswa berbaris rapi.':
                'Kata "para" sudah berarti jamak, jadi jangan diulang dengan "siswa-siswa".',
              'Semua para siswa berbaris.': '"Semua" dan "para" bermakna sama sehingga berlebihan.',
            },
            langkah: [
              'Hindari bentuk jamak ganda.',
              'Kalimat paling jelas adalah <b>Para siswa berbaris rapi.</b>',
            ],
          },
        ],
      },
    ],
  },
  'bahasa-inggris': {
    nama: 'Bahasa Inggris',
    lab: 'pecahan',
    bab: [
      {
        judul: 'Daily Activities & Present Simple',
        ringkas: [
          'Use Present Simple for habits and daily routines (e.g., I wake up at 6 a.m.).',
          'Add -s or -es to the verb when the subject is he, she, or it.',
          'Example: She reads a book every evening.',
        ],
        tips: 'He/She/It loves the letter S!',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Complete the sentence: "Rani ____ to school every morning."',
            opsi: ['go', 'goes', 'going', 'went'],
            kunci: 'goes',
            jebakan: {
              go: 'Rani is singular (she), so add -es to "go".',
              went: '"every morning" shows a habit, not past tense.',
            },
            langkah: [
              'Subject Rani = she (orang ketiga tunggal).',
              'Time marker "every morning" = Present Simple.',
              'So the answer is <b>goes</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Numbers, Time & Food',
        ringkas: [
          '"Half past seven" means 07:30.',
          '"Quarter past" means :15, and "quarter to" means :45.',
          'Use "some" in positive sentences for countable and uncountable food items.',
        ],
        tips: 'Practice saying the clock time right after waking up.',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'What time is "half past eight"?',
            opsi: ['08:15', '08:30', '07:30', '08:45'],
            kunci: '08:30',
            jebakan: {
              '07:30': 'Half past eight means 30 minutes after 8, not after 7.',
              '08:15': '08:15 is quarter past eight.',
            },
            langkah: ['Half = 30 minutes.', 'Past eight = lewat pukul 8.', 'So it is <b>08:30</b>.'],
          },
        ],
      },
    ],
  },
  'pendidikan-pancasila': {
    nama: 'Pendidikan Pancasila',
    lab: 'blok',
    bab: [
      {
        judul: 'Nilai Pancasila Sehari-hari',
        ringkas: [
          'Sila ke-1: menghormati perbedaan ibadah.',
          'Sila ke-2: bersikap adil dan peduli kepada sesama.',
          'Sila ke-3: menjaga persatuan dan kerja sama.',
          'Sila ke-4: musyawarah untuk mufakat.',
          'Sila ke-5: bersikap adil bagi seluruh masyarakat.',
        ],
        tips: 'Kaitkan tiap sila dengan satu tindakan nyata yang pernah dilakukan di sekolah.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Memilih ketua kelas bersama-sama lewat diskusi mencerminkan sila ke?',
            opsi: ['Kedua', 'Ketiga', 'Keempat', 'Kelima'],
            kunci: 'Keempat',
            jebakan: {
              Ketiga:
                'Ketiga fokus pada persatuan dan cinta tanah air, sedangkan diskusi mufakat adalah sila keempat.',
            },
            langkah: [
              'Diskusi dan mengambil keputusan bersama adalah musyawarah.',
              'Musyawarah merupakan inti dari sila <b>Keempat</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Hak, Kewajiban & Aturan',
        ringkas: [
          'Kewajiban adalah sesuatu yang harus dilaksanakan dengan tanggung jawab.',
          'Hak adalah sesuatu yang layak kita terima.',
          'Aturan di rumah dan sekolah dibuat agar semua orang merasa aman dan nyaman.',
        ],
        tips: 'Coba sebutkan satu hakmu dan satu tanggung jawabmu di kelas.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Contoh kewajiban siswa di sekolah adalah?',
            opsi: [
              'Mendapat nilai rapor',
              'Mengikuti pelajaran dengan tertib',
              'Menggunakan perpustakaan',
              'Mendapat penjelasan guru',
            ],
            kunci: 'Mengikuti pelajaran dengan tertib',
            jebakan: {
              'Mendapat nilai rapor':
                'Nilai rapor adalah hak yang diterima siswa setelah belajar dan mengerjakan tugas.',
            },
            langkah: [
              'Kewajiban berarti hal yang wajib dilakukan siswa.',
              '<b>Mengikuti pelajaran dengan tertib</b> adalah kewajiban.',
            ],
          },
        ],
      },
    ],
  },
};

const slugMapel = (nama) =>
  nama
    .toLowerCase()
    .replace(/\s*\(.*\)/, '')
    .replace(/\s+/g, '-');

// Daftar lab interaktif nyata yang bisa dijalankan langsung
const LAB_LIST = [
  {
    id: 'gerhana',
    judul: 'Lab Gerhana Matahari',
    mapel: 'IPAS · Kelas 6',
    ket: 'Geser posisi Bulan untuk melihat gerhana sebagian dan gerhana total.',
  },
  {
    id: 'pecahan',
    judul: 'Lab Visualisasi Pecahan',
    mapel: 'Matematika · Kelas 3–6',
    ket: 'Atur pembilang dan penyebut untuk melihat hubungan pecahan, desimal, dan persen.',
  },
  {
    id: 'blok',
    judul: 'Lab Blok Nilai Tempat',
    mapel: 'Matematika · Kelas 1–4',
    ket: 'Susun balok ratusan, puluhan, dan satuan untuk membentuk bilangan target.',
  },
];

// 6 FAQ spesifik Bintang Kelas (akses terbuka penuh)
const FAQ = [
  {
    t: 'Apakah ganti kostum menghapus progres?',
    j: 'Semua nilai tetap ada. Galaksi, Laut, Rimba, Es dan Surya memakai misi yang sama. Nusantara punya 15 misi rumah adat sendiri. Pakai kembali kostum yang sudah dimiliki untuk melanjutkan peta pilihanmu.',
  },
  {
    t: 'Bagaimana cara membuka kostum?',
    j: 'Dapatkan bintang dari misi atau latihan. Ketuk Kostum, pilih tampilan, lalu cek sisa saldo sebelum menekan Tukar & pakai. Koleksi hanya tersimpan di perangkat ini.',
  },
  {
    t: 'Mengapa ada dua jumlah bintang?',
    j: 'Tiga bintang di bawah setiap tujuan menandai tiga misi. Saldo di atas menunjukkan bintang yang bisa ditukar. Menukar kostum tidak mengubah nilai rapor. Mengulang latihan menambah saldo hanya jika rekor bintang meningkat.',
  },
  {
    t: 'Mengapa beberapa misi sudah selesai saat kelas diganti?',
    j: 'Misi pengantar dipakai bersama dalam empat kelompok, yaitu PAUD dan TK, SD 1–3, SD 4–6, serta SMP. Misi pertama Angka mengikuti kelas pilihan. Di Nusantara, misi pengenalan rumah dipakai bersama untuk semua kelas. Setiap profil memiliki progres dan koleksi sendiri. Gunakan Ganti profil untuk memilih anak yang belajar.',
  },
  {
    t: 'Apakah semua materi benar-benar terbuka gratis?',
    j: 'Ya. Seluruh kelas (PAUD, TK, SD 1–6, SMP 7–9), semua bab, lab interaktif, dan latihan soal pada aplikasi ini dapat langsung dibuka tanpa biaya dan tanpa akun.',
  },
  {
    t: 'Bagaimana cara menyimpan progres belajar anak?',
    j: 'Nilai terbaik dan bintang tersimpan di perangkat ini setelah latihan selesai. Buka Progres untuk melihat atau menghapus hasil. Pindahkan progres dengan menu cadangan di Profil.',
  },
  {
    t: 'Apakah perlu mendaftar atau memasukkan email?',
    j: 'Tidak perlu. Nama panggilan dan kelas bisa diatur lewat Profil. Orang tua bisa menambahkan profil untuk setiap anak. Semua data belajar tersimpan di perangkat ini.',
  },
  {
    t: 'Bagaimana jika jawabanku belum tepat?',
    j: 'Koko memberi petunjuk. Kamu boleh mencoba lagi atau membuka pembahasan untuk mempelajari langkahnya.',
  },
  {
    t: 'Apa saja lab interaktif yang sudah bisa dipakai langsung?',
    j: 'Tersedia tiga simulasi langsung: Lab Gerhana Matahari, Lab Visualisasi Pecahan (desimal dan persen), serta Lab Blok Nilai Tempat (ratusan, puluhan, dan satuan).',
  },
  {
    t: 'Bisa dipakai lewat HP atau tablet?',
    j: 'Bisa. Tata letak responsif menyesuaikan layar ponsel, tablet, hingga desktop tanpa scroll menyamping, dengan tombol sentuh minimum 44px.',
  },
];

// js/art.js
// Aksen judul jenjang
const rays = `<svg class="rays decor" aria-hidden="true" viewBox="0 0 45 49" fill="none"><path d="M5 19L11 4M19 26L35 13M23 39L41 37" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>`;

// js/lab.js
// Simulasi interaktif dari Bintang Kelas.

function mountBlokLab(container, target = 235) {
  const edits = [];
  let blok = { r: 0, p: 0, s: 0 };
  const paint = () => {
    const total = blok.r * 100 + blok.p * 10 + blok.s;
    const pas = total === target;
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
        <b style="font:700 18px var(--f-d)">Susun balok hingga ${target}</b>
        <strong aria-live="polite" style="font:700 28px var(--f-num);color:${pas ? '#17734b' : '#2459a8'}">${total}</strong>
      </div>
      <div class="blok-mini">
        ${'<span class="blk r">100</span>'.repeat(blok.r)}
        ${'<span class="blk p">10</span>'.repeat(blok.p)}
        ${'<span class="blk s">1</span>'.repeat(blok.s)}
        ${total === 0 ? '<span style="font-size:13px;color:var(--ink-muted)">Belum ada balok. Ketuk tombol di bawah untuk menambah.</span>' : ''}
      </div>
      <div class="blok-ctrl">
        <button type="button" style="min-height:44px;padding:8px 14px" data-add="r" ${target < 100 ? 'hidden' : ''}>+100</button>
        <button type="button" style="min-height:44px;padding:8px 14px" data-add="p">+10</button>
        <button type="button" style="min-height:44px;padding:8px 14px" data-add="s">+1</button>
        <button type="button" style="min-height:44px;padding:8px 14px" data-undo ${edits.length ? '' : 'disabled'}>Batalkan</button>
        <button type="button" style="min-height:44px;padding:8px 14px" data-reset="1">Ulangi</button>
      </div>
      <small style="color:${pas ? '#17734b' : 'var(--ink-muted)'};font-weight:700">
        ${pas ? `Pas! ${blok.r} ratusan + ${blok.p} puluhan + ${blok.s} satuan = ${target}.` : total > target ? 'Terlalu banyak. Batalkan balok terakhir atau ulangi.' : 'Tambahkan balok sesuai nilai tempatnya.'}
      </small>
    `;
    $$('[data-add]', container).forEach((b) => {
      b.disabled = blok[b.dataset.add] === 9;
      b.onclick = () => {
        const k = b.dataset.add;
        if (blok[k] >= 9) return;
        edits.push(k);
        blok[k]++;
        if (blok.r * 100 + blok.p * 10 + blok.s === target) beep();
        paint();
        $('[data-add="' + k + '"]', container).focus({ preventScroll: true });
      };
    });
    $('[data-undo]', container).onclick = () => {
      if (edits.length) blok[edits.pop()]--;
      paint();
      $(edits.length ? '[data-undo]' : '[data-reset]', container).focus({ preventScroll: true });
    };
    $('[data-reset]', container).onclick = () => {
      edits.length = 0;
      blok = { r: 0, p: 0, s: 0 };
      paint();
      $('[data-reset]', container).focus({ preventScroll: true });
    };
  };
  paint();
}

function mountGerhanaLab(container) {
  container.innerHTML = `
    
    <h3>Gerhana Matahari</h3>
    <svg viewBox="0 0 360 150" style="background:#1c1850;border-radius:16px" role="img" aria-label="Simulasi gerhana matahari">
      <circle cx="180" cy="75" r="56" fill="#ffd21f" opacity=".25"/>
      <circle cx="180" cy="75" r="42" fill="#ffe6a3"/>
      <circle class="moonC" cx="120" cy="75" r="44" fill="#1c1850" stroke="#91d7df" stroke-width="2"/>
    </svg>
    <label style="font-size:14px;font-weight:700;display:grid;gap:6px">Geser posisi Bulan
      <input type="range" step="2" class="moonR" min="70" max="290" value="120">
    </label>
    <p class="moonTxt" aria-live="polite" style="font-size:14px;font-weight:700;color:var(--ink)"></p>
  `;
  const r = $('.moonR', container);
  const paint = () => {
    const x = Number(r.value);
    $('.moonC', container).setAttribute('cx', String(x));
    const d = Math.abs(x - 180);
    $('.moonTxt', container).textContent =
      d <= 2
        ? 'Gerhana Matahari Total: Matahari tertutup penuh, korona tampak.'
        : d < 86
          ? 'Gerhana Matahari Sebagian: sebagian cahaya tertutup Bulan.'
          : 'Tidak terjadi gerhana: cahaya Matahari penuh menuju Bumi.';
  };
  r.oninput = paint;
  paint();
}

function mountPecahanLab(container) {
  container.innerHTML = `
    
    <h3>Pecahan visual</h3>
    <div class="fracBar" style="display:flex;gap:4px;height:52px"></div>
    <label style="font-size:14px;font-weight:700;display:grid;gap:6px">Pembilang: <span class="numV">3</span>
      <input type="range" class="numR" min="1" max="8" value="3">
    </label>
    <label style="font-size:14px;font-weight:700;display:grid;gap:6px">Penyebut: <span class="denV">4</span>
      <input type="range" class="denR" min="2" max="8" value="4">
    </label>
    <p class="fracTxt" aria-live="polite" style="font-size:14.5px;font-weight:700;color:#17734b"></p>
  `;
  const nr = $('.numR', container),
    dr = $('.denR', container);
  const paint = () => {
    const den = Number(dr.value);
    let num = Number(nr.value);
    if (num > den) {
      num = den;
      nr.value = String(den);
    }
    nr.max = String(den);
    $('.numV', container).textContent = String(num);
    $('.denV', container).textContent = String(den);
    $('.fracBar', container).innerHTML = Array.from(
      { length: den },
      (_, i) =>
        `<div style="flex:1;border-radius:10px;background:${i < num ? '#f7c76c' : '#d8e6f6'};border:1.5px solid #9ab7d9"></div>`,
    ).join('');
    const pct = Math.round((num / den) * 100);
    $('.fracTxt', container).textContent =
      `Nilai: ${num}/${den} ${(100 * num) % den ? '≈' : '='} ${(num / den).toFixed(2).replace('.', ',')} = ${pct}%`;
  };
  nr.oninput = paint;
  dr.oninput = paint;
  paint();
}

// js/materi.js



// Data pertanyaan memakai kontrak opsi, kunci dan langkah milik aplikasi awal.
function soal(tanya, opsi, kunci, hint, answer, art = '', choiceArt = null) {
  return {
    tanya,
    opsi: opsi.map(String),
    kunci: String(kunci),
    hint,
    langkah: [hint, answer],
    art,
    choiceArt,
  };
}
const rowArt = (items) => `<div class="objects">${items}</div>`;
const apples = (n) =>
  `<button class="buah" type="button" aria-label="Tandai apel" aria-pressed="false"><svg class="apple" viewBox="0 0 50 54" aria-hidden="true"><path d="M25 20q4-10-2-16" fill="none" stroke="#865537" stroke-width="4" stroke-linecap="round"/><path d="M26 13Q29-1 42 3Q41 14 26 13" fill="#52a955"/><path d="M25 17C1 4-4 38 14 50Q19 53 25 50Q32 53 38 49C54 31 46 5 25 17" fill="#ef4951"/><path d="M10 29q0-7 7-7" stroke="white" opacity=".8" stroke-width="4" stroke-linecap="round"/></svg></button>`.repeat(
    n,
  );
const colors = { Merah: '#e63743', Biru: '#2473de', Kuning: '#ffcd16', Hijau: '#129865' };
const colorDot = (name) =>
  `<i class="dot" role="img" aria-label="${name}" style="background:${colors[name]}"></i>`;
const shapes = {
  Lingkaran: '<circle cx="30" cy="30" r="28"/>',
  Persegi: '<rect x="4" y="4" width="52" height="52" rx="2"/>',
  Segitiga: '<path d="M30 3L59 56H1Z"/>',
};
const shape = (name) => `<svg width="60" viewBox="0 0 60 60" fill="#7053d8">${shapes[name]}</svg>`;
function count(n, opts) {
  return soal(
    'Ada berapa apel?',
    opts,
    n,
    'Hitung dari kiri. Setiap apel mendapat satu angka.',
    `Ada ${n} apel. Kaitkan satu angka dengan satu apel.`,
    rowArt(apples(n)),
  );
}
const pattern = (a, b) =>
  soal(
    'Warna apa yang berikutnya?',
    [a, b, 'Hijau'],
    a,
    'Lihat dua warna pertama, lalu ulangi.',
    `Setelah ${b.toLowerCase()} muncul ${a.toLowerCase()} lagi.`,
    rowArt([a, b, a, b].map(colorDot).join('') + '?'),
    colorDot,
  );
const more = (a, b) =>
  soal(
    'Kelompok mana yang lebih banyak?',
    ['Kiri', 'Kanan'],
    a > b ? 'Kiri' : 'Kanan',
    'Hitung apel di kelompok kiri, lalu di kanan.',
    `Kiri berisi ${a} apel dan kanan ${b}. ${Math.max(a, b)} lebih banyak daripada ${Math.min(a, b)}.`,
    rowArt(`<span>${apples(a)}</span><span>${apples(b)}</span>`),
  );
const add = (a, b) =>
  soal(
    'Berapa jumlah semua bintang?',
    b === 1
      ? [a + b - 1, a + b, a + b + 1]
      : a === 3
        ? [a + b, a + b - 1, a + b + 1]
        : [a + b - 1, a + b + 1, a + b],
    a + b,
    'Gabungkan kedua kelompok bintang.',
    `${a} + ${b} = ${a + b}.`,
    rowArt(`<span>${img('bintang').repeat(a)}</span>+<span>${img('bintang').repeat(b)}</span>`),
  );
const words = [
  ['BU', 'KU', 'buku'],
  ['BO', 'LA', 'bola'],
  ['SA', 'PI', 'sapi'],
];
const preschool = {
  tunas: [
    [count(2, [1, 2, 3]), count(4, [2, 3, 4]), count(5, [5, 4, 3])],
    ['Biru', 'Merah', 'Kuning'].map((c) =>
      soal(
        `Mana warna ${c.toLowerCase()}?`,
        ['Merah', 'Biru', 'Kuning'],
        c,
        {
          Biru: 'Bayangkan langit yang cerah.',
          Merah: 'Ingat warna stroberi yang matang.',
          Kuning: 'Lihat warna kulit pisang matang.',
        }[c],
        `Ini warna ${c.toLowerCase()}.`,
        '',
        colorDot,
      ),
    ),
    Object.keys(shapes).map((c) =>
      soal(
        `Mana bentuk ${c.toLowerCase()}?`,
        ['Persegi', 'Segitiga', 'Lingkaran'],
        c,
        {
          Lingkaran: 'Carilah bentuk seperti roda.',
          Persegi: 'Keempat sisinya sama panjang.',
          Segitiga: 'Hitung tiga sudutnya.',
        }[c],
        `Bentuk ini adalah ${c.toLowerCase()}.`,
        '',
        shape,
      ),
    ),
  ],
  daun: [
    [
      ['A', ['M', 'A', 'S']],
      ['I', ['I', 'B', 'D']],
      ['U', ['T', 'P', 'U']],
      ['E', ['H', 'E', 'K']],
      ['O', ['O', 'S', 'B']],
    ].map(([k, o]) =>
      soal(
        'Mana huruf vokal?',
        o,
        k,
        'Huruf vokal adalah A, I, U, E, dan O.',
        k + ' termasuk huruf vokal.',
      ),
    ),
    [10, 7, 3].map((n) =>
      soal(
        'Lanjutkan hitungan mundur.',
        n === 10 ? [8, 9, 7] : n === 7 ? [4, 5, 6] : [2, 3, 1],
        n - 2,
        'Saat mundur, kurangi satu setiap langkah.',
        `${n}, ${n - 1}, lalu ${n - 2}.`,
        rowArt(`${n} · ${n - 1} · ?`),
      ),
    ),
    [pattern('Biru', 'Merah'), pattern('Kuning', 'Biru'), pattern('Merah', 'Kuning')],
  ],
  bunga: [
    words.map(([a, b, w]) =>
      soal(
        `Lengkapi kata “${w}”.`,
        ['LA', 'PI', 'KU'],
        b,
        'Ucapkan kata itu perlahan dalam dua suku kata.',
        `${a} dan ${b} menjadi ${w.toUpperCase()}.`,
        rowArt(a + ' + …'),
      ),
    ),
    [add(2, 1), add(3, 2), add(4, 4)],
    [more(1, 3), more(4, 2), more(3, 4)],
  ],
};

// Satu topik utama per kelas. Bab bersama tetap dapat dibuka lewat alamat lama.
const topics = [
  [
    'Berhitung sampai 10',
    'Angka menunjukkan banyaknya benda. Hitung satu kali untuk setiap benda.',
    'Mulai dari kiri agar tidak ada benda yang terlewat.',
    [
      count(3, [3, 5, 2]),
      add(2, 2),
      soal(
        'Ada 6 apel. Dua dimakan. Berapa yang tersisa?',
        [2, 4, 8],
        4,
        'Kurangi jumlah awal dengan yang dimakan.',
        '6 − 2 = 4 apel.',
        rowArt(apples(6)),
      ),
    ],
  ],
  [
    'Puluhan dan satuan',
    'Sepuluh satuan dapat dikelompokkan menjadi satu puluhan.',
    'Pada bilangan dua angka, angka di kiri menunjukkan puluhan.',
    [
      soal(
        'Berapa puluhan dalam 42?',
        [2, 4, 42],
        4,
        'Pisahkan 42 menjadi 40 dan 2.',
        '40 sama dengan 4 puluhan.',
      ),
      soal('3 puluhan dan 5 satuan menjadi …', [8, 53, 35], 35, 'Tiga puluhan berarti 30.', '30 + 5 = 35.'),
      soal(
        '27 + 10 = …',
        [37, 28, 17],
        37,
        'Tambah satu puluhan.',
        '2 puluhan menjadi 3 puluhan. Satuannya tetap 7.',
      ),
    ],
  ],
  [
    'Perkalian sebagai penjumlahan',
    'Perkalian mewakili beberapa kelompok dengan isi sama.',
    'Gambar tiap kelompok untuk mengecek jumlahnya.',
    [
      soal(
        '3 kotak masing-masing berisi 4 pensil. Ada berapa pensil?',
        [7, 12, 16],
        12,
        'Ada tiga kelompok berisi empat.',
        '4 + 4 + 4 = 12.',
      ),
      soal(
        '6 + 6 + 6 + 6 sama dengan …',
        ['4 × 6', '6 + 4', '3 × 6'],
        '4 × 6',
        'Hitung banyaknya angka 6.',
        'Ada 4 kelompok berisi 6, jumlahnya 24.',
      ),
      soal('7 × 8 = …', [54, 63, 56], 56, 'Pecah 7 menjadi 5 dan 2.', '40 + 16 = 56.'),
    ],
  ],
  [
    'Keliling dan luas',
    'Keliling mengukur panjang tepi. Luas mengukur bagian dalam bangun.',
    'Keliling memakai satuan panjang. Luas memakai satuan persegi.',
    [
      soal(
        'Keliling persegi dengan sisi 6 cm adalah …',
        ['24 cm', '36 cm', '12 cm'],
        '24 cm',
        'Persegi memiliki empat sisi sama panjang.',
        '4 × 6 = 24 cm.',
      ),
      soal(
        'Persegi panjang 8 cm × 3 cm memiliki luas …',
        ['11 cm²', '22 cm²', '24 cm²'],
        '24 cm²',
        'Kalikan panjang dengan lebar.',
        '8 × 3 = 24 cm².',
      ),
      soal(
        'Luas persegi 49 cm². Panjang sisinya …',
        ['6 cm', '7 cm', '8 cm'],
        '7 cm',
        'Cari bilangan yang jika dikali dirinya menjadi 49.',
        '7 × 7 = 49.',
      ),
    ],
  ],
  [
    'Pecahan senilai',
    'Pecahan berbeda dapat menyatakan bagian yang sama besar.',
    'Kalikan atau bagi pembilang dan penyebut dengan bilangan yang sama selain nol.',
    [
      soal(
        'Pecahan yang senilai dengan 1/2 adalah …',
        ['1/4', '2/4', '3/4'],
        '2/4',
        'Kalikan kedua bilangan dengan dua.',
        '1 × 2 = 2 dan 2 × 2 = 4.',
      ),
      soal(
        'Bentuk paling sederhana dari 6/8 adalah …',
        ['3/4', '2/4', '6/4'],
        '3/4',
        'Bagi 6 dan 8 dengan dua.',
        '6 ÷ 2 = 3 dan 8 ÷ 2 = 4.',
      ),
      soal(
        '3/5 sama dengan berapa persen?',
        ['30%', '50%', '60%'],
        '60%',
        'Ubah penyebutnya menjadi 100.',
        '3/5 = 60/100 = 60%.',
      ),
    ],
  ],
  [
    'Rata-rata dan median',
    'Rata-rata adalah jumlah nilai dibagi banyak data. Median berada di tengah data yang sudah diurutkan.',
    'Periksa apakah yang dicari nilai rata-rata atau nilai tengah.',
    [
      soal('Rata-rata 6, 8, dan 10 adalah …', [8, 9, 24], 8, 'Jumlahkan ketiga nilai.', '24 ÷ 3 = 8.'),
      soal(
        'Median dari 7, 3, 10, 5, 4 adalah …',
        [7, 5, 4],
        5,
        'Urutkan dari yang terkecil.',
        '3, 4, 5, 7, 10. Nilai tengahnya 5.',
      ),
      soal(
        'Rata-rata 4 nilai adalah 9. Berapa jumlahnya?',
        [13, 45, 36],
        36,
        'Balikkan operasi pembagian.',
        'Jumlah nilai = 4 × 9 = 36.',
      ),
    ],
  ],
  [
    'Persamaan linear satu variabel',
    'Persamaan tetap setara jika kedua ruas mendapat operasi yang sama.',
    'Untuk mencari x, lakukan operasi kebalikan di kedua ruas.',
    [
      soal(
        'Jika 2x + 3 = 15, berapa x?',
        [9, 6, 12],
        6,
        'Kurangi 3 pada kedua ruas.',
        '2x = 12, sehingga x = 6.',
      ),
      soal(
        '5x − 7 = 18. Nilai x adalah …',
        [5, 11, 25],
        5,
        'Tambah 7 pada kedua ruas.',
        '5x = 25, jadi x = 5.',
      ),
      soal(
        'Tiga buku seharga sama dan satu pena Rp2.000 berharga Rp17.000. Berapa harga satu buku?',
        ['Rp4.000', 'Rp6.000', 'Rp5.000'],
        'Rp5.000',
        'Sisihkan harga pena.',
        'Rp15.000 dibagi 3 sama dengan Rp5.000.',
      ),
    ],
  ],
  [
    'Teorema Pythagoras',
    'Pada segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat kedua sisi siku-sikunya.',
    'Sisi miring berada di depan sudut siku-siku.',
    [
      soal(
        'Sisi siku-siku panjangnya 3 dan 4 cm. Berapa cm sisi miringnya?',
        [5, 7, 25],
        5,
        'Hitung 3² + 4².',
        'Akar dari 9 + 16 adalah 5.',
      ),
      soal(
        'Sisi miring 13 cm, satu sisi siku-siku 5 cm. Panjang sisi lainnya …',
        ['8 cm', '12 cm', '14 cm'],
        '12 cm',
        'Kurangkan kuadrat sisi yang diketahui dari kuadrat sisi miring.',
        '169 − 25 = 144. Akarnya 12.',
      ),
      soal(
        'Manakah tiga panjang sisi segitiga siku-siku?',
        ['4, 5, 6', '3, 4, 6', '6, 8, 10'],
        '6, 8, 10',
        'Uji kuadrat sisi terpanjang.',
        '6² + 8² = 36 + 64 = 100 = 10².',
      ),
    ],
  ],
  [
    'Persamaan kuadrat',
    'Bentuk umum persamaan kuadrat adalah ax² + bx + c = 0, dengan a tidak nol.',
    'Jika hasil kali dua faktor nol, setidaknya satu faktor bernilai nol.',
    [
      soal(
        'Akar-akar x² − 9 = 0 adalah …',
        ['3 saja', '−3 dan 3', '−9 dan 9'],
        '−3 dan 3',
        'Cari dua bilangan yang kuadratnya 9.',
        '(x − 3)(x + 3) = 0.',
      ),
      soal(
        'Faktorisasi x² + 5x + 6 adalah …',
        ['(x + 2)(x + 3)', '(x − 2)(x − 3)', '(x + 1)(x + 6)'],
        '(x + 2)(x + 3)',
        'Cari dua bilangan dengan jumlah 5 dan hasil kali 6.',
        'Bilangan itu 2 dan 3.',
      ),
      soal(
        'Jika (x − 4)(x + 1) = 0, maka x = …',
        ['−4 atau 1', '4 atau 1', '4 atau −1'],
        '4 atau −1',
        'Samakan setiap faktor dengan nol.',
        'x − 4 = 0 atau x + 1 = 0.',
      ),
    ],
  ],
];
const mainIndex = MAPEL_MODUL.matematika.bab.length;
topics.forEach(([judul, isi, tips, items], i) =>
  MAPEL_MODUL.matematika.bab.push({
    judul,
    ringkas:
      i === 0
        ? [isi, 'Misalnya, satu apel ditambah dua apel menjadi tiga apel.']
        : [isi, 'Contoh soal. ' + items[0].tanya + ' ' + items[0].langkah.join(' ')],
    tips,
    soal: items,
    kelas: i + 1,
    lab: [2, 5].includes(i + 1) ? (i === 1 ? 'blok' : 'pecahan') : null,
  }),
);
const specific = (n) => MAPEL_MODUL.matematika.bab[mainIndex + n - 1];
const labFor = (key, i, bab) => {
  if (bab.kelas) return bab.lab;
  if (key === 'matematika' && i < 2) return bab.lab;
  if (key === 'ipas' && i === 0) return 'gerhana';
  return null;
};

// Aktivitas pembuka yang lebih sederhana untuk pembaca awal.
const starter = {
  'bahasa-indonesia': [
    'Bunyi awal dan kata',
    'Gabungkan bunyi huruf menjadi suku kata. Gabungkan suku kata menjadi kata.',
    [
      soal('Huruf awal “bola” adalah …', ['A', 'B', 'L'], 'B', 'Ucapkan bo-la.', 'Bunyi pertama adalah B.'),
      soal(
        'Gabungkan SA dan PI.',
        ['SAPI', 'PISA', 'SAPA'],
        'SAPI',
        'Baca SA lebih dulu.',
        'SA dan PI membentuk kata SAPI.',
      ),
      soal(
        'Kata mana yang diawali huruf M?',
        ['Bola', 'Apel', 'Mata'],
        'Mata',
        'Lihat huruf paling kiri.',
        'Mata dimulai dengan M.',
      ),
    ],
  ],
  'bahasa-inggris': [
    'Warna dan angka',
    'Red berarti merah, blue berarti biru. One, two, three berarti satu, dua, tiga.',
    [
      soal(
        'Apa arti “blue”?',
        ['Biru', 'Merah', 'Hijau'],
        'Biru',
        'Bayangkan langit cerah.',
        'Blue berarti biru.',
      ),
      soal(
        'Apa bahasa Inggris untuk dua?',
        ['One', 'Three', 'Two'],
        'Two',
        'Hitung one, two, three.',
        'Two berarti dua.',
      ),
      soal(
        'Apa warna apel ini dalam bahasa Inggris?',
        ['Blue', 'Red', 'Green'],
        'Red',
        'Apel ini merah.',
        'Red berarti merah.',
        rowArt(apples(1)),
      ),
    ],
  ],
  'pendidikan-pancasila': [
    'Berteman di sekolah',
    'Kita bisa membantu teman dan menghargai perbedaan. Beri setiap orang kesempatan berbicara.',
    [
      soal(
        'Teman terjatuh. Apa yang bisa kamu lakukan?',
        ['Menertawakan', 'Menolong', 'Mengejek'],
        'Menolong',
        'Bayangkan jika kamu jatuh.',
        'Tawarkan bantuan dan panggil guru bila perlu.',
      ),
      soal(
        'Saat teman bercerita, aku …',
        ['Mendengarkan', 'Memotong', 'Berteriak'],
        'Mendengarkan',
        'Beri teman waktu untuk bicara.',
        'Mendengarkan adalah cara menghargai teman.',
      ),
    ],
  ],
};
Object.entries(starter).forEach(([key, [judul, isi, items]]) =>
  MAPEL_MODUL[key].bab.push({ judul, ringkas: [isi], tips: items[0].hint, soal: items, pemula: true }),
);
const practiceExamples = {
  'matematika-2': [
    'Ubah 63 menjadi puluhan dan satuan agar 8 satuan bisa diambil.',
    '5 puluhan + 13 satuan',
    '6 puluhan + 13 satuan',
    'Satu puluhan ditukar dengan 10 satuan. Nilainya tetap 63.',
  ],
  'matematika-3': [
    'Jika pekerja bertambah dengan kecepatan yang sama, waktu untuk pekerjaan yang sama akan …',
    'Berkurang',
    'Bertambah',
    'Beban kerja dibagi ke lebih banyak orang.',
  ],
  'ipas-1': [
    'Makanan sudah dikunyah di mulut. Ke mana selanjutnya?',
    'Kerongkongan',
    'Usus halus',
    'Dari kerongkongan makanan menuju lambung, lalu usus halus dan usus besar.',
  ],
  'ipas-2': [
    'Dekatkan kutub utara dengan selatan. Apa yang terjadi?',
    'Saling menarik',
    'Saling menolak',
    'Kutub yang berbeda saling menarik.',
  ],
  'bahasa-indonesia-0': [
    '“Kucingku suka bermain. Ia mengejar bola dan melompat.” Pilih gagasan utama.',
    'Kucingku suka bermain.',
    'Kucingku mengejar bola.',
    'Mengejar bola dan melompat adalah contoh bermain.',
  ],
  'bahasa-indonesia-1': [
    'Pilih penulisan nama kota yang tepat.',
    'Rani ke Semarang.',
    'Rani ke semarang.',
    'Nama kota dimulai dengan huruf kapital.',
  ],
  'bahasa-inggris-0': [
    'He … a book every day.',
    'reads',
    'read',
    'Untuk he, kata kerja read mendapat akhiran s.',
  ],
  'bahasa-inggris-1': [
    'Pilih jam yang cocok dengan “quarter past six”.',
    '06:15',
    '06:45',
    'Quarter past berarti lewat 15 menit.',
  ],
  'pendidikan-pancasila-0': [
    'Dua teman berbeda pendapat. Apa yang kamu lakukan?',
    'Mengajak berdiskusi',
    'Memaksakan pendapat',
    'Musyawarah memberi kesempatan semua orang untuk didengar.',
  ],
  'pendidikan-pancasila-1': [
    'Boleh meminjam buku perpustakaan merupakan …',
    'Hak',
    'Kewajiban',
    'Mengembalikan buku sesuai waktunya adalah kewajiban.',
  ],
};

// js/wallet.js


// Rekor bintang tetap terpisah dari pembelian. Setiap kunci latihan menyumbang 0–3.
const looks = [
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
];
const storeKey = 'bk_galaksi_v1';
const validStar = (n) => (Number.isFinite(n) ? Math.max(0, Math.min(3, Math.trunc(n))) : 0);
function wallet() {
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
const worn = (item = wallet().active) => (item.id === 'orbit' ? 'koko' : 'koko-' + item.id);
const buddy = (item = wallet().active) => (item.id === 'orbit' ? 'roket' : 'teman-' + item.id);
const token = (amount, cls = '') =>
  `<span class="token ${cls}">${img('bintang')}<span>${amount}</span></span>`;
function applyLook() {
  const { active, balance } = wallet();
  document.documentElement.dataset.look = active.id;
  document.querySelector('meta[name=theme-color]').content = active.color;
  document.querySelectorAll('[data-balance]').forEach((node) => {
    node.textContent = balance;
    node.closest('a')?.setAttribute('aria-label', 'Saldo ' + balance + ' bintang. Buka kostum');
  });
}
function selectLook(id, confirmSpend = false) {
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
function rewardSummary(delta) {
  const { balance } = wallet();
  return `<div class="rewardLine">${delta > 0 ? token('+' + delta) + ' bintang baru' : 'Saldo bintang'} <span>${delta > 0 ? '· Saldo ' : ''}${balance}</span><a href="#/kostum">Koleksi Koko</a></div>`;
}

// js/expeditions.js



// Tiap planet mempunyai dua misi tanya jawab dan satu misi memasangkan.
// Urutan kolom pada sumber: pertanyaan, kunci, pengecoh, pengecoh, pembahasan.
const planets = [
  {
    id: 'angka',
    name: 'Angka',
    subject: 'Matematika',
    color: '#ffbc49',
    story: 'Hitung persediaan dan periksa jalur penerbangan Koko.',
  },
  {
    id: 'kata',
    name: 'Kata',
    subject: 'Bahasa Indonesia',
    color: '#9ee578',
    story: 'Baca petunjuk dan pecahkan pesan di perpustakaan planet.',
  },
  {
    id: 'explorer',
    name: 'Explorer',
    subject: 'Bahasa Inggris',
    color: '#55dcff',
    story: 'Gunakan bahasa Inggris untuk menyapa teman dari galaksi lain.',
  },
  {
    id: 'sains',
    name: 'Sains',
    subject: 'IPAS',
    color: '#c6a5ff',
    story: 'Amati alam dan bantu Koko menguji dugaan di laboratorium.',
  },
  {
    id: 'harmoni',
    name: 'Harmoni',
    subject: 'Pendidikan Pancasila',
    color: '#ffaaa9',
    story: 'Bantu teman satu tim membuat keputusan yang adil.',
  },
];
const missionQuiz = (name, ...rows) => ({
  name,
  items: rows.map((row, i) => {
    if (typeof row !== 'string') return row;
    const [tanya, kunci, b, c, why] = row.split('|');
    const opsi = [b, c];
    opsi.splice((i * 2 + name.length) % 3, 0, kunci);
    return { tanya, kunci, opsi, hint: why, langkah: [why] };
  }),
});
const pair = (name, ...rows) => ({ name, pairs: rows.map((s) => s.split('|')) });
const simple = (name, items) => ({ name, items });
const q = missionQuiz;
function initialMath(n) {
  return n === 0
    ? simple('Bekal apel Koko', preschool.tunas[0])
    : simple(specific(n).judul, specific(n).soal);
}
const sets = [
  {
    angka: [
      pair('Angka dan jumlah', '1|Satu', '2|Dua', '3|Tiga'),
      simple('Bintang kembar', preschool.bunga[1]),
    ],
    kata: [
      simple('Cari huruf vokal', preschool.daun[0]),
      pair('Huruf besar dan kecil', 'A|a', 'B|b', 'D|d'),
      simple('Sandi suku kata', preschool.bunga[0]),
    ],
    explorer: [
      q(
        'Hello, Koko!',
        'Apa arti hello?|Halo|Tidur|Makan|Kita menyapa teman dengan hello.',
        'Apa arti bye?|Dah|Air|Susu|Bye diucapkan ketika berpisah.',
        'Apa arti thank you?|Terima kasih|Tidur|Duduk|Saat dibantu kita mengucapkan thank you.',
      ),
      pair('Warna kesukaan', 'Red|Merah', 'Blue|Biru', 'Yellow|Kuning'),
      q(
        'Teman kecil',
        'Cat artinya apa?|Kucing|Ikan|Sapi|Kucing berbunyi meong. Dalam bahasa Inggris disebut cat.',
        'Dog artinya apa?|Anjing|Ayam|Kelinci|Dog adalah hewan yang menggonggong.',
        'Fish artinya apa?|Ikan|Ular|Burung|Fish adalah ikan yang hidup di air.',
      ),
    ],
    sains: [
      simple('Mencari warna', preschool.tunas[1]),
      pair('Suara hewan', 'Kucing|Meong', 'Bebek|Kwek', 'Sapi|Moo'),
      q(
        'Tubuhku hebat',
        'Kita melihat dengan apa?|Mata|Kaki|Telinga|Mata membantu kita melihat warna.',
        'Kita mendengar dengan apa?|Telinga|Kaki|Hidung|Telinga membantu kita mendengar bunyi.',
        'Kita mencium bunga dengan apa?|Hidung|Mata|Kaki|Hidung mengenali aroma.',
      ),
    ],
    harmoni: [
      q(
        'Teman baru',
        'Teman datang. Apa katamu?|Halo|Pergi|Diam|Kita bisa menyapa dengan ramah.',
        'Mau pinjam mainan. Apa yang kamu lakukan?|Minta izin|Merebut|Menyembunyikan|Tanyakan dulu apakah boleh meminjam.',
        'Teman membantumu. Apa katamu?|Terima kasih|Pergi|Diam|Kita berterima kasih saat dibantu.',
      ),
      pair('Kata baik', 'Minta bantuan|Tolong', 'Selesai dibantu|Terima kasih', 'Berbuat salah|Maaf'),
      q(
        'Bermain bersama',
        'Satu ayunan untuk dua anak. Bagaimana caranya?|Bergiliran|Berebut|Mendorong|Bergiliran membuat semua bisa bermain.',
        'Mainan selesai dipakai. Lalu apa?|Rapikan|Lempar|Tinggalkan|Kembalikan mainan ke tempatnya.',
        'Teman bersedih. Apa yang kamu lakukan?|Menemani|Mengejek|Mengganggu|Tanyakan apakah ia ingin ditemani.',
      ),
    ],
  },
  {
    angka: [
      pair('Kode penjumlahan', '3 + 4|7', '8 + 2|10', '6 + 3|9'),
      q(
        'Bekal perjalanan',
        'Ada 10 biskuit. Koko makan 3. Berapa sisanya?|7|13|6|Ambil 3 dari 10, tersisa 7.',
        'Dua kantong berisi 5 apel masing-masing. Berapa semuanya?|10|7|12|Gabungkan isi kedua kantong, 5 + 5 = 10.',
        '12 jeruk dibagi rata ke 3 teman. Tiap teman dapat berapa?|4|3|9|Empat jeruk untuk masing-masing teman karena 4 + 4 + 4 = 12.',
      ),
    ],
    kata: [
      q(
        'Sandi huruf awal',
        'Mana yang dimulai dengan huruf R?|Roket|Komet|Bulan|Roket dimulai dengan bunyi r.',
        'Lengkapi kata bin…ng.|ta|tu|ku|Bin dan tang membentuk bintang.',
        'Mana yang terdiri atas dua suku kata?|Buku|Sepatu|Matahari|Buku dibaca bu-ku.',
      ),
      pair('Lawan kata', 'Besar|Kecil', 'Cepat|Lambat', 'Panjang|Pendek'),
      q(
        'Pesan dari Koko',
        'Mana penulisan nama yang benar?|Rani|rani|rAni|Nama orang diawali huruf kapital.',
        'Kalimat mana yang bertanya?|Siapa namamu?|Ayo masuk!|Ini tas.|Kalimat tanya memakai tanda tanya.',
        'Koko membaca buku. Apa yang dibaca?|Buku|Pensil|Meja|Kata setelah membaca memberi tahu benda yang dibaca.',
      ),
    ],
    explorer: [
      q(
        'Hello, explorer!',
        'Good morning diucapkan saat ...|Pagi|Malam|Sore|Morning berarti pagi.',
        'Apa arti my name is Koko?|Namaku Koko|Rumahku Koko|Guruku Koko|Name berarti nama.',
        'See you berarti ...|Sampai jumpa|Selamat tidur|Maaf|See you digunakan saat berpisah.',
      ),
      pair('Isi tas sekolah', 'Book|Buku', 'Pencil|Pensil', 'Ruler|Penggaris'),
      q(
        'Counting stars',
        'One, two, ...|Three|Five|Eight|Three berarti tiga.',
        'How many fingers are on one hand, including the thumb?|Five|Four|Two|Lima jari termasuk ibu jari. Five berarti lima.',
        'Seven berarti ...|Tujuh|Enam|Sembilan|Urutannya six, seven, eight.',
      ),
    ],
    sains: [
      q(
        'Kebun mini',
        'Bagian tumbuhan yang menyerap air dari tanah adalah ...|Akar|Bunga|Buah|Air masuk terutama melalui akar.',
        'Bagian yang biasanya berwarna hijau adalah ...|Daun|Akar|Biji|Daun hijau mengandung klorofil.',
        'Apa sumber cahaya alami bagi tanaman?|Matahari|Tanah|Air|Tumbuhan menggunakan cahaya matahari untuk membuat makanan.',
      ),
      pair(
        'Tempat hidup hewan',
        'Ikan badut|Terumbu karang',
        'Cacing tanah|Tanah lembap',
        'Beruang kutub|Es Arktik',
      ),
      q(
        'Siang dan malam',
        'Benda yang menghasilkan cahaya sendiri adalah ...|Matahari|Bulan|Bumi|Matahari merupakan bintang.',
        'Benda langit yang mengelilingi Bumi adalah ...|Bulan|Mars|Venus|Bulan adalah satelit alami Bumi.',
        'Apa yang menyebabkan siang dan malam?|Bumi berputar|Awan bergerak|Bulan berputar|Sisi Bumi yang menghadap Matahari mengalami siang.',
      ),
    ],
    harmoni: [
      q(
        'Sahabat sekelas',
        'Ada teman baru. Apa tindakan yang ramah?|Ajak berkenalan|Abaikan|Ejek|Menyapa membuat teman merasa diterima.',
        'Saat teman berbicara, sebaiknya ...|Mendengarkan|Memotong|Berteriak|Setiap orang berhak didengar.',
        'Teman berbeda hobi. Sikapmu ...|Menghargai|Memaksa|Menertawakan|Setiap orang boleh menyukai kegiatan berbeda.',
      ),
      pair(
        'Pilih ungkapan',
        'Butuh bantuan|Tolong',
        'Menerima hadiah|Terima kasih',
        'Tidak sengaja menyenggol|Maaf',
      ),
      q(
        'Tanggung jawab tim',
        'Siapa yang menjaga kebersihan kelas?|Semua warga kelas|Ketua saja|Guru saja|Kelas dipakai bersama dan dirawat bersama.',
        'Menunggu giliran disebut ...|Mengantre|Berebut|Menyerobot|Antrean memberi kesempatan sesuai urutan.',
        'Buku pinjaman sudah selesai dibaca. Apa berikutnya?|Kembalikan|Coret|Simpan selamanya|Buku pinjaman perlu dikembalikan tepat waktu.',
      ),
    ],
  },
  {
    angka: [
      pair('Pecahan dan persen', '1/2|50%', '1/4|25%', '3/4|75%'),
      q(
        'Waktu peluncuran',
        'Roket terbang 2 jam. Berapa menit?|120|60|200|Satu jam 60 menit. Kalikan dengan dua.',
        'Pesawat berangkat 07.15 dan tiba 08.00. Berapa menit perjalanannya?|45|55|75|Dari menit ke-15 sampai menit ke-60 ada 45 menit.',
        'Tiga perjalanan masing-masing 30 menit. Berapa lama semuanya?|1 jam 30 menit|3 jam|60 menit|3 × 30 = 90 menit.',
      ),
    ],
    kata: [
      q(
        'Membaca petunjuk',
        '“Roket Koko meluncur cepat. Dalam sesaat, roket itu hilang di balik awan.” Apa gagasan utamanya?|Roket melaju cepat|Awan berubah warna|Koko berlari|Kalimat kedua menjelaskan kecepatan roket.',
        'Sinonim cermat adalah ...|Teliti|Lalai|Ragu|Keduanya berarti berhati-hati dan saksama.',
        'Mana kalimat efektif?|Murid membaca buku.|Para murid-murid membaca buku.|Semua para murid membaca buku.|Hindari penanda jamak yang berulang.',
      ),
      pair('Makna serupa', 'Luas|Lapang', 'Sulit|Sukar', 'Gembira|Senang'),
      q(
        'Catatan perjalanan',
        'Mana penulisan kata depan yang benar?|di planet|diplanet|di-planet|Kata depan di ditulis terpisah dari nama tempat.',
        'Manakah kata baku?|Aktivitas|Aktifitas|Aktipitas|Bentuk bakunya adalah aktivitas.',
        'Apa tujuan teks petunjuk?|Menjelaskan cara|Menceritakan mimpi|Menilai tokoh|Petunjuk memuat langkah untuk melakukan sesuatu.',
      ),
    ],
    explorer: [
      q(
        'Mission control',
        'She ... a star every night.|draws|draw|drawing|She dalam present simple memakai draws.',
        'We ... ready.|are|is|am|We berpasangan dengan are.',
        'A rocket can ...|fly|flies|flew|Setelah can gunakan kata kerja dasar.',
      ),
      pair('Arah penerbangan', 'Left|Kiri', 'Right|Kanan', 'Straight ahead|Lurus ke depan'),
      q(
        'Space diary',
        'Yesterday Koko ... a book.|read|reads|reading|Bentuk lampau read tetap ditulis read.',
        'Half past nine berarti ...|09.30|09.15|10.30|Half past berarti lewat 30 menit.',
        'There ... two planets.|are|is|am|Two planets berbentuk jamak.',
      ),
    ],
    sains: [
      q(
        'Cahaya dan bayangan',
        'Saat gerhana Matahari, benda yang berada di tengah adalah ...|Bulan|Bumi|Mars|Bulan menutupi cahaya Matahari dari sudut pandang pengamat di Bumi.',
        'Bayangan inti yang gelap disebut ...|Umbra|Penumbra|Orbit|Umbra adalah bagian bayangan yang tertutup penuh.',
        'Mengapa Bulan tampak terang?|Memantulkan cahaya Matahari|Membuat cahaya sendiri|Selalu terbakar|Permukaan Bulan memantulkan sinar Matahari.',
      ),
      pair(
        'Perubahan wujud',
        'Es menjadi air|Mencair',
        'Air menjadi uap|Menguap',
        'Uap menjadi air|Mengembun',
      ),
      q(
        'Energi dan gaya',
        'Kutub magnet sejenis akan ...|Tolak-menolak|Tarik-menarik|Melebur|Dua kutub utara atau dua kutub selatan saling menolak.',
        'Energi pada baterai sebelum dipakai tersimpan sebagai energi ...|Kimia|Bunyi|Gerak|Reaksi kimia pada baterai menghasilkan energi listrik.',
        'Mengapa sepatu beralas kasar membantu kita berjalan?|Memperbesar gesekan|Menghilangkan gravitasi|Mengurangi massa|Permukaan kasar membantu sepatu mencengkeram lantai.',
      ),
    ],
    harmoni: [
      q(
        'Forum bersama',
        'Apa tujuan musyawarah?|Mencapai mufakat|Menang sendiri|Membatasi pendapat|Musyawarah mencari keputusan bersama.',
        'Sikap adil saat diskusi adalah ...|Memberi giliran|Hanya mendengar ketua|Memotong teman|Semua anggota berhak menyampaikan pendapat.',
        'Saat keputusan telah disepakati, kita ...|Menjalankannya|Meninggalkan tim|Mengejek teman|Kesepakatan perlu dilaksanakan dengan tanggung jawab.',
      ),
      pair('Lambang Pancasila', 'Sila pertama|Bintang', 'Sila kedua|Rantai', 'Sila ketiga|Pohon beringin'),
      q(
        'Misi gotong royong',
        'Contoh hak siswa adalah ...|Mendapat penjelasan|Merawat meja|Menaati tata tertib|Siswa berhak mendapat pembelajaran.',
        'Merawat alat bersama termasuk ...|Kewajiban|Hadiah|Hukuman|Pemakai bertanggung jawab menjaga alat.',
        'Manfaat bekerja sama adalah ...|Pekerjaan lebih ringan|Teman tersisih|Saling menyalahkan|Pembagian tugas mengurangi beban setiap anggota.',
      ),
    ],
  },
  {
    angka: [
      pair('Aljabar kilat', '2x = 14|x = 7', '3x + 1 = 10|x = 3', '5x − 10 = 0|x = 2'),
      q(
        'Logika lintasan',
        'Roket menempuh 240 km dalam 3 menit dengan kecepatan tetap. Berapa km per menit?|80|720|60|Kecepatan = 240 ÷ 3 = 80 km per menit.',
        'Pada skala 1 banding 500, panjang 4 cm mewakili berapa meter?|20|200|2|4 × 500 = 2000 cm = 20 m.',
        'Peluang mengambil bola biru dari 3 bola biru dan 5 bola merah adalah ...|3/8|3/5|5/8|Ada 3 kemungkinan biru dari total 8 bola.',
      ),
    ],
    kata: [
      q(
        'Laporan observasi',
        'Kalimat yang dapat diuji lewat pengukuran adalah ...|Suhu ruang 25 derajat Celsius.|Ruang itu sangat nyaman.|Warnanya paling indah.|Suhu dapat diukur dengan termometer.',
        'Konjungsi yang menyatakan sebab adalah ...|karena|meskipun|kemudian|Karena memperkenalkan alasan.',
        'Dalam teks ilmiah, fungsi data adalah ...|Mendukung argumen|Menggantikan judul|Memperpanjang kalimat|Data menjadi bukti yang dapat diperiksa.',
      ),
      pair(
        'Bahasa ilmiah',
        'Hipotesis|Dugaan sementara',
        'Observasi|Pengamatan',
        'Simpulan|Hasil penalaran',
      ),
      q(
        'Sunting pesan',
        'Kata baku yang tepat adalah ...|Risiko|Resiko|Riziko|Bentuk bakunya risiko.',
        'Kalimat hemat kata adalah ...|Tim membahas rute.|Tim membahas tentang rute.|Tim membahas soal tentang rute.|Membahas langsung diikuti objek.',
        'Manakah kalimat pasif?|Data diperiksa Koko.|Koko memeriksa data.|Koko sedang bekerja.|Pada bentuk pasif, subjek dikenai tindakan.',
      ),
    ],
    explorer: [
      q(
        'Captain’s log',
        'If it rains, we ... stay inside.|will|would have|did|First conditional uses if plus present tense, then will.',
        'Koko has lived here ... 2020.|since|for|during|Since menunjukkan titik awal waktu.',
        'The stars ... bright last night.|were|was|are|Stars berbentuk jamak dan last night menunjukkan waktu lampau.',
      ),
      pair('Irregular verbs', 'Go|Went', 'Write|Wrote', 'See|Saw'),
      q(
        'Radio messages',
        'The rocket ... by the crew yesterday.|was checked|checks|will check|Past passive memakai was atau were dan past participle.',
        'She is interested ... science.|in|at|to|The expression is interested in.',
        'Which word means reliable?|Trustworthy|Uncertain|Careless|Reliable describes someone you can trust.',
      ),
    ],
    sains: [
      q(
        'Gaya dan energi',
        'Sebuah benda bermassa 2 kg mengalami percepatan 3 m/s². Besar resultan gayanya ...|6 N|5 N|1,5 N|F = m × a = 2 × 3 = 6 N.',
        'Alat untuk mengukur arus listrik adalah ...|Amperemeter|Voltmeter|Barometer|Arus dinyatakan dalam ampere.',
        'Gelombang mana yang dapat merambat di ruang hampa?|Cahaya|Bunyi|Gelombang air|Gelombang elektromagnetik tidak membutuhkan medium.',
      ),
      pair('Satuan SI', 'Energi|Joule', 'Daya|Watt', 'Frekuensi|Hertz'),
      q(
        'Jejak energi',
        'Benda 2 kg bergerak 4 m/s. Energi kinetiknya ...|16 J|8 J|32 J|Setengah kali massa kali kuadrat kecepatan menghasilkan 16 J.',
        'Rangkaian seri memiliki arus yang ...|Sama di tiap komponen|Terbagi rata|Selalu nol|Hanya ada satu jalur arus dalam rangkaian seri.',
        'Perpindahan panas Matahari ke Bumi melalui ...|Radiasi|Konduksi|Konveksi|Radiasi dapat merambat di ruang hampa.',
      ),
    ],
    harmoni: [
      q(
        'Ruang diskusi',
        'Sebuah usulan ditolak. Tindakan yang membangun adalah ...|Meminta alasan dan meninjau data|Menyerang pribadi|Keluar dari tim|Kritik terhadap gagasan dapat dipakai untuk memperbaiki usulan.',
        'Mengapa notulen rapat penting?|Mencatat kesepakatan|Menentukan pemenang|Membatasi peserta|Catatan membantu anggota mengingat tanggung jawabnya.',
        'Cara menanggapi pendapat berbeda adalah ...|Tanyakan dasarnya|Putus pembicaraan|Abaikan pembicara|Pertanyaan membantu kita memahami alasan orang lain.',
      ),
      pair(
        'Kehidupan bersama',
        'Toleransi|Menghargai perbedaan',
        'Musyawarah|Membahas keputusan',
        'Gotong royong|Bekerja bersama',
      ),
      q(
        'Warga digital',
        'Pesan belum jelas asalnya. Apa langkah awal?|Periksa sumber|Segera teruskan|Ubah judulnya|Cari sumber asli dan bandingkan informasi.',
        'Sebelum memasang foto teman, kita perlu ...|Meminta izin|Memberi filter|Menambah musik|Izin menghormati pilihan teman.',
        'Cara menghargai karya teman adalah ...|Mencantumkan pencipta dan meminta izin|Menghapus nama|Mengaku pembuat|Pengakuan dan izin menghormati pencipta.',
      ),
    ],
  },
];
function missions(planet, n) {
  if (planet.house) return localTrail(planet, n);
  const level = n === 0 ? 0 : Math.ceil(n / 3);
  const list = sets[level][planet.id].slice();
  if (planet.id === 'angka') list.unshift(initialMath(n));
  return list.map((m, i) => ({
    ...m,
    i,
    planet,
    n,
    key: `G-${planet.id}-${i}-${planet.id === 'angka' && !i ? 'kelas' + n : 'grup' + level}`,
    href: `misi/${planet.id}/${i}/${n}`,
  }));
}

// js/nusantara.js



// Ringkasan ditulis untuk anak. Rujukan dan batas ilustrasi dicatat di NUSANTARA.md.
const houses = {
  angka: {
    name: 'Rumah Gadang',
    short: 'Gadang',
    region: 'Sumatera Barat',
    people: 'Minangkabau',
    story:
      'Perhatikan atap yang melengkung dan meruncing. Bagian itu disebut gonjong. Jumlah gonjong bisa berbeda pada tiap Rumah Gadang.',
    fact: 'Di halaman Rumah Gadang, kita bisa menemukan rangkiang, bangunan kecil untuk menyimpan padi. Coba bayangkan berapa banyak padi yang bisa disimpan di sana.',
    clue: 'Cari rumah dengan deretan ujung atap runcing seperti tanduk.',
    check:
      'Ujung atap Rumah Gadang yang runcing disebut ...|Gonjong|Tangga|Pintu|Gonjong adalah bagian atap yang melengkung dan meruncing.',
  },
  kata: {
    name: 'Tongkonan',
    short: 'Tongkonan',
    region: 'Sulawesi Selatan',
    people: 'Toraja',
    story:
      'Lihat kedua ujung atap Tongkonan yang menjulang. Lengkungnya mirip perahu. Di bawahnya, tiang-tiang kayu menopang lantai rumah.',
    fact: 'Dinding Tongkonan dapat dihiasi ukiran merah, kuning dan hitam. Coba ceritakan satu bagian rumah ini kepada teman tanpa menyebut namanya.',
    clue: 'Pilih rumah panggung dengan satu atap besar melengkung seperti perahu.',
    check:
      'Lengkung atap Tongkonan mirip ...|Perahu|Bola|Meja|Perhatikan dua ujung atap yang terangkat seperti haluan dan buritan perahu.',
  },
  explorer: {
    name: 'Honai',
    short: 'Honai',
    region: 'Pegunungan Papua',
    people: 'Dani',
    story:
      'Honai memiliki dinding kayu yang melingkar dan atap jerami yang tebal. Bentuk rumah ini membantu penghuninya tetap hangat saat udara di luar dingin.',
    fact: 'Kita bisa mengenalkan Honai dalam bahasa Inggris. “The house is round” artinya “Rumah itu bulat”. Coba tunjuk atapnya sambil berkata “roof”.',
    clue: 'Temukan rumah bulat dengan atap jerami tebal.',
    check:
      'Apa bahan atap Honai yang dibahas Koko?|Jerami|Kaca|Batu bata|Atap jerami yang tebal membantu menjaga kehangatan di dalam rumah.',
  },
  sains: {
    name: 'Joglo',
    short: 'Joglo',
    region: 'Jawa',
    people: 'Jawa',
    story:
      'Bagian tengah atap Joglo lebih tinggi daripada tepinya. Empat tiang utama di tengah bangunan disebut saka guru. Tiang itu membantu menyangga atap.',
    fact: 'Selain saka guru, ada tiang lain di sisi bangunan. Amati pendopo Joglo pada gambar. Udara bisa mengalir melalui sisi-sisinya yang terbuka.',
    clue: 'Cari pendopo dengan sisi terbuka dan atap genteng yang meninggi di tengah.',
    check:
      'Berapa jumlah tiang utama yang disebut saka guru?|Empat|Dua|Satu|Ada empat saka guru di bagian tengah. Tiang di tepi bangunan punya peran lain.',
  },
  harmoni: {
    name: 'Rumah Betang',
    short: 'Betang',
    region: 'Kalimantan Tengah',
    people: 'Dayak',
    story:
      'Rumah Betang berbentuk panjang dan berdiri di atas tiang. Beberapa keluarga bisa tinggal bersama di dalamnya. Mereka bekerja sama dan saling menghargai.',
    fact: 'Saat ada urusan bersama, penghuni dapat bermusyawarah. Bayangkan kamu dan temanmu merawat ruang bersama. Bagaimana agar semua orang mendapat giliran?',
    clue: 'Mana rumah panggung memanjang dengan sederet jendela dan tangga?',
    check:
      'Siapa yang bisa tinggal bersama di Rumah Betang?|Beberapa keluarga|Hanya satu orang|Hanya pengunjung|Beberapa keluarga dapat tinggal berdampingan di Rumah Betang.',
  },
};

// Misi pertama mengenalkan gambar, wilayah dan ciri khas. Materi ini sama di setiap jenjang.
function recognizeHouse(p) {
  const h = p.house,
    ids = Object.keys(houses),
    i = ids.indexOf(p.id);
  const others = [houses[ids[(i + 1) % 5]], houses[ids[(i + 3) % 5]]];
  const entry = missionQuiz(
    'Kenali ' + h.name,
    [h.clue, h.name, ...others.map((a) => a.name), h.story].join('|'),
    [
      'Di wilayah mana kita mengenal ' + h.name + ' dalam cerita Koko?',
      h.region,
      ...others.map((a) => a.region),
      h.name + ' yang Koko kunjungi berasal dari ' + h.region + '.',
    ].join('|'),
    h.check,
  );
  entry.items[0].choiceArt = (name) =>
    img('nusantara-' + ids.find((id) => houses[id].name === name), 'houseOption');
  return entry;
}

const localLessons = {
  angka: [
    [
      pair('Pasangkan jumlah', 'Satu|1', 'Dua|2', 'Tiga|3'),
      missionQuiz(
        'Hitung bersama Koko',
        'Ada satu tamu. Datang satu lagi. Ada berapa tamu?|2|1|3|Satu ditambah satu menjadi dua.',
        'Koko membawa tiga bunga ke Rumah Gadang. Satu diberikan ke teman. Sisa berapa?|2|3|1|Dari tiga bunga, ambil satu. Tersisa dua.',
        'Ada dua gambar Rumah Gadang dan satu gambar Joglo. Berapa gambar semuanya?|3|1|2|Dua ditambah satu menjadi tiga.',
      ),
    ],
    [
      pair('Kode anak tangga', '2 + 1|3', '4 + 2|6', '5 − 1|4'),
      missionQuiz(
        'Pola gonjong',
        'Koko menggambar dua Rumah Gadang. Setiap gambar punya empat gonjong. Berapa gonjong seluruhnya?|8|6|4|Jumlahkan empat dan empat.',
        'Di halaman ada 9 ikat padi. Tiga dibawa ke rangkiang. Berapa yang masih di halaman?|6|12|5|Di halaman tersisa 9 − 3 = 6 ikat.',
        'Pola hiasan Koko adalah merah, kuning, merah, kuning. Apa warna berikutnya?|Merah|Kuning|Hijau|Pola dua warna dimulai lagi dari merah.',
      ),
    ],
    [
      pair('Bagian dari hiasan', '1 dari 2|50%', '1 dari 4|25%', '3 dari 4|75%'),
      missionQuiz(
        'Denah Rumah Gadang',
        'Koko menggambar lantai persegi panjang berukuran 12 cm dan 5 cm. Berapa luas gambar?|60 cm²|34 cm²|17 cm²|Luas persegi panjang adalah panjang kali lebar. Hasilnya 12 × 5 = 60 cm².',
        'Berapa keliling gambar berukuran 12 cm dan 5 cm itu?|34 cm|60 cm|17 cm|Jumlahkan keempat sisi. 12 + 5 + 12 + 5 = 34 cm.',
        'Dari 24 motif yang digambar, seperempatnya merah. Berapa motif merah?|6|4|8|Seperempat dari 24 adalah 24 dibagi 4, yaitu 6.',
      ),
    ],
    [
      pair(
        'Skala 1 banding 100',
        '1 cm di denah|1 m asli',
        '5 cm di denah|5 m asli',
        '12 cm di denah|12 m asli',
      ),
      missionQuiz(
        'Arsitek cilik Minang',
        'Panjang denah 9 cm dengan skala 1 banding 200. Berapa panjang sebenarnya?|18 m|1,8 m|180 m|9 × 200 = 1.800 cm. Setiap 100 cm sama dengan 1 m.',
        'Model rumah memiliki panjang 8 cm dan lebar 5 cm. Jika kedua ukuran dilipatgandakan, luas menjadi ...|4 kali|2 kali|8 kali|Panjang dan lebar sama-sama dikali dua. Luas dikali 2 × 2.',
        'Tiga gambar rumah memiliki 2, 4 dan 6 gonjong. Berapa rata-ratanya?|4|6|3|Jumlahnya 12. Bagi dengan banyaknya gambar, yaitu 3.',
      ),
    ],
  ],
  kata: [
    [
      pair('Huruf awal', 'Atap|A', 'Rumah|R', 'Tiang|T'),
      missionQuiz(
        'Bunyi di Tongkonan',
        'Kata Toraja mulai dengan huruf apa?|T|J|R|Dengarkan bunyi pertama To-ra-ja.',
        'Lengkapi a…ap agar menjadi atap.|t|b|m|Huruf t melengkapi a-t-a-p.',
        'Mana yang berbunyi sama di akhir dengan kata kayu?|Layu|Meja|Padi|Kayu dan layu sama-sama berakhir dengan bunyi ayu.',
      ),
    ],
    [
      pair('Merangkai kata', 'To + raja|Toraja', 'Ru + mah|Rumah', 'U + kiran|Ukiran'),
      missionQuiz(
        'Cerita di bawah atap',
        '“Nina melihat ukiran di dinding Tongkonan.” Siapa yang melihat ukiran?|Nina|Koko|Ibu|Nama orang yang melakukan kegiatan adalah Nina.',
        'Kata yang menggambarkan bentuk atap Tongkonan adalah ...|Melengkung|Berlari|Bernyanyi|Melengkung menjelaskan bentuk atap.',
        'Pilih kalimat tanya yang tepat.|Di mana Tongkonan berada?|Apa warna ukiran.|Atap itu tinggi!|Kalimat tanya diakhiri tanda tanya.',
      ),
    ],
    [
      pair('Ragam kata', 'Mengukir|Kata kerja', 'Tiang|Kata benda', 'Tinggi|Kata sifat'),
      missionQuiz(
        'Menulis deskripsi',
        '“Atap Tongkonan bagaikan perahu.” Kata yang menunjukkan perbandingan adalah ...|Bagaikan|Atap|Tongkonan|Bagaikan menghubungkan dua hal yang dibandingkan.',
        'Kalimat mana yang berisi pendapat?|Ukirannya paling indah.|Atapnya melengkung.|Rumah itu bertiang.|Paling indah merupakan penilaian pribadi.',
        'Pilih penulisan yang tepat.|di Sulawesi Selatan|di sulawesi selatan|diSulawesi Selatan|Kata depan di ditulis terpisah. Nama wilayah diawali huruf kapital.',
      ),
    ],
    [
      pair(
        'Struktur deskripsi',
        'Identifikasi|Mengenalkan objek',
        'Deskripsi bagian|Merinci ciri',
        'Kesan pribadi|Menilai objek',
      ),
      missionQuiz(
        'Catatan pengamat',
        '“Atap Tongkonan melengkung seperti perahu.” Majas yang dipakai ialah ...|Perumpamaan|Personifikasi|Hiperbola|Kata seperti menunjukkan perbandingan secara langsung.',
        'Manakah pernyataan paling objektif untuk laporan pengamatan?|Ada ukiran pada dinding.|Ukirannya sungguh memesona.|Atap ini yang terbaik.|Keberadaan ukiran dapat diperiksa lewat pengamatan.',
        '“Tiang menyangga lantai. ... bagian bawahnya terbuka.” Penghubung yang menandai informasi tambahan adalah ...|Selain itu,|Namun,|Sebaliknya,|Kedua kalimat memberi informasi yang saling melengkapi.',
      ),
    ],
  ],
  explorer: [
    [
      pair('Kata pertamaku', 'House|Rumah', 'Roof|Atap', 'Door|Pintu'),
      missionQuiz(
        'Hello, Honai!',
        'Apa arti house?|Rumah|Daun|Buku|House berarti rumah.',
        'Koko menunjuk pintu. Apa bahasa Inggrisnya?|Door|Sky|Star|Door berarti pintu.',
        'Mana kata bahasa Inggris untuk bulat?|Round|Red|Big|Round berarti bulat. Bentuk Honai bulat.',
      ),
    ],
    [
      pair('Bagian Honai', 'Wall|Dinding', 'Roof|Atap', 'Door|Pintu'),
      missionQuiz(
        'My round house',
        '“The house is round.” Apa bentuk rumah itu?|Bulat|Persegi|Segitiga|Round berarti bulat.',
        '“The door is small.” Kata small berarti ...|Kecil|Besar|Tinggi|Small dan big berlawanan arti.',
        'Apa bahasa Inggris untuk kayu?|Wood|Water|Wind|Wood berarti kayu, bahan dinding Honai.',
      ),
    ],
    [
      pair('Kamus kecil Papua', 'Straw|Jerami', 'Wood|Kayu', 'Warm|Hangat'),
      missionQuiz(
        'Describe a Honai',
        '“A Honai ... a round shape.” Pilih kata yang tepat.|has|have|having|A Honai adalah subjek tunggal sehingga memakai has.',
        '“The roof is made of straw.” Apa bahan atap ini?|Jerami|Batu|Besi|Made of menyatakan bahan. Straw berarti jerami.',
        'Mana kalimat tanya yang tepat?|Is the house warm?|Are the house warm?|Is warm the house?|Untuk pertanyaan ini, letakkan is sebelum the house dan warm setelahnya.',
      ),
    ],
    [
      pair(
        'Travel journal',
        'Highlands|Dataran tinggi',
        'Shelter|Tempat berlindung',
        'Thick roof|Atap tebal',
      ),
      missionQuiz(
        'A guide to Honai',
        '“People build the walls with wood.” Choose the passive form.|The walls are built with wood.|The walls is built with wood.|The walls are build with wood.|Walls is plural. Use are and the past participle built.',
        '“It is cold outside, ... the inside feels warm.” Choose a contrast.|but|because|so|But connects two contrasting ideas.',
        '“The thick roof helps keep the house warm.” What is the purpose of the roof in this sentence?|To retain heat|To let rain in|To cool the room|To retain heat means to keep warmth inside.',
      ),
    ],
  ],
  sains: [
    [
      pair('Di pendopo', 'Mata|Melihat', 'Telinga|Mendengar', 'Kulit|Meraba'),
      missionQuiz(
        'Teduh di Joglo',
        'Bagian yang ada di atas kepala saat kita berteduh adalah ...|Atap|Lantai|Rumput|Atap berada di atas kita.',
        'Kita berdiri di atas bagian apa di pendopo?|Lantai|Atap|Awan|Lantai ada di bawah kaki.',
        'Apa yang bisa kita rasakan saat angin bertiup?|Hembusan udara|Warna merah|Cahaya biru|Kulit kita dapat merasakan gerakan udara.',
      ),
    ],
    [
      pair('Bagian dan fungsi', 'Atap|Menaungi', 'Tiang|Menopang', 'Lantai|Tempat berpijak'),
      missionQuiz(
        'Mengamati pendopo',
        'Apa yang membuat bagian bawah atap terasa teduh?|Sinar matahari terhalang|Lantai berbunyi|Tiang bertambah tinggi|Atap menghalangi cahaya langsung dari Matahari.',
        'Kertas tipis di pendopo bergerak saat tertiup angin. Apa penyebabnya?|Udara bergerak|Warna kertas|Bentuk lantai|Aliran udara mendorong kertas.',
        'Bahan mana yang cocok untuk model tiang kecil yang kokoh?|Stik kayu|Kapas lepas|Air|Stik kayu lebih kaku dan dapat menahan beban kecil.',
      ),
    ],
    [
      pair(
        'Pengamatan di Joglo',
        'Cahaya terhalang|Bayangan',
        'Udara mengalir|Angin',
        'Tarikan Bumi|Gravitasi',
      ),
      missionQuiz(
        'Atap dan lingkungan',
        'Bagian samping pendopo yang terbuka membantu ...|Udara mengalir|Menghentikan semua angin|Menghasilkan listrik|Udara dapat bergerak melewati bukaan.',
        'Mengapa air hujan dapat mengalir dari bagian atas atap miring ke tepi?|Tarikan gravitasi|Tarikan magnet|Pantulan cahaya|Gravitasi menarik air ke tempat lebih rendah.',
        'Untuk membandingkan suhu di tempat teduh dan di bawah matahari, gunakan ...|Termometer|Kompas|Penggaris|Termometer digunakan untuk mengukur suhu.',
      ),
    ],
    [
      pair('Besaran dan satuan', 'Gaya|Newton', 'Tekanan|Pascal', 'Luas|Meter persegi'),
      missionQuiz(
        'Beban pada model Joglo',
        'Empat tiang model memikul beban 80 N secara merata. Berapa gaya pada tiap tiang?|20 N|40 N|320 N|Bagi 80 N dengan empat penyangga.',
        'Kaki satu tiang model mendapat gaya 20 N. Luas alas 0,01 m². Berapa tekanannya?|2.000 Pa|200 Pa|0,2 Pa|Tekanan sama dengan gaya dibagi luas. 20 dibagi 0,01 menghasilkan 2.000 Pa.',
        'Jika gaya tetap dan luas alas menjadi dua kali semula, tekanannya ...|Menjadi setengah|Menjadi dua kali|Tetap|Tekanan berbanding terbalik dengan luas untuk gaya yang sama.',
      ),
    ],
  ],
  harmoni: [
    [
      pair('Kata ramah', 'Dibantu|Terima kasih', 'Bersalah|Maaf', 'Minta bantuan|Tolong'),
      missionQuiz(
        'Bertamu ke Betang',
        'Sebelum masuk ke rumah orang lain, kita ...|Minta izin|Berteriak|Berlari masuk|Meminta izin menunjukkan sikap sopan.',
        'Teman ingin memakai mainan yang sama. Apa yang bisa kita lakukan?|Bergiliran|Berebut|Menyembunyikan|Bergiliran memberi kesempatan kepada semua.',
        'Kita selesai bermain. Apa yang dilakukan bersama?|Merapikan mainan|Membuang mainan|Meninggalkan semua|Merapikan bersama membuat ruang nyaman.',
      ),
    ],
    [
      pair('Hidup rukun', 'Berbeda ide|Berdiskusi', 'Lantai kotor|Menyapu', 'Teman bicara|Mendengarkan'),
      missionQuiz(
        'Berbagi ruang',
        'Dua keluarga ingin memakai ruang bersama pada waktu yang sama. Apa langkah pertama?|Bicarakan jadwal|Kunci ruang itu|Usir keluarga lain|Bicarakan kebutuhan masing-masing sebelum memutuskan.',
        'Bagaimana membuat pekerjaan membersihkan rumah lebih ringan?|Bekerja bersama|Menyuruh satu orang|Menambah sampah|Gotong royong membuat pekerjaan lebih ringan.',
        'Teman membawa makanan yang belum kamu kenal. Apa sikapmu?|Bertanya dengan sopan|Mengejek namanya|Membuangnya|Rasa ingin tahu dapat disampaikan sambil menghormati teman.',
      ),
    ],
    [
      pair(
        'Nilai kebersamaan',
        'Toleransi|Menghargai perbedaan',
        'Musyawarah|Membahas usulan',
        'Gotong royong|Bekerja bersama',
      ),
      missionQuiz(
        'Musyawarah di Betang',
        'Sebelum membagi tugas di ruang bersama, sebaiknya ...|Dengarkan kebutuhan semua|Pilih teman sendiri|Tentukan sepihak|Masukan semua pihak membantu membuat kesepakatan adil.',
        'Temanmu tidak dapat hadir saat jadwal bersih-bersih. Usulan yang adil adalah ...|Sepakati tukar giliran|Hapus namanya|Abaikan tugasnya|Tukar giliran tetap memberi tanggung jawab yang setara.',
        'Kelompok memilih usul temanmu. Apa yang bisa kamu lakukan?|Membantu melaksanakannya|Merusak rencana|Mengejek teman|Menghormati kesepakatan menjaga kerukunan.',
      ),
    ],
    [
      pair(
        'Rapat penghuni',
        'Partisipasi|Ikut menyampaikan ide',
        'Mufakat|Kesepakatan bersama',
        'Evaluasi|Meninjau hasil',
      ),
      missionQuiz(
        'Keputusan yang adil',
        'Rapat selalu diadakan ketika sebagian warga bekerja. Perbaikan yang paling inklusif adalah ...|Cari waktu bersama dan tampung usulan tertulis|Tutup usulan mereka|Tetap gunakan waktu yang sama|Saluran masukan tambahan membantu warga yang tidak hadir tetap terwakili.',
        'Dua pihak berbeda pendapat tentang jam tenang. Apa yang perlu dilakukan sebelum mencari jalan tengah?|Identifikasi kebutuhan setiap pihak|Pilih pendapat terkeras|Hentikan semua diskusi|Memahami kepentingan kedua pihak membantu menemukan kompromi.',
        'Bagaimana menilai keberhasilan aturan ruang bersama?|Tinjau keluhan dan pengalaman penghuni|Hanya hitung jumlah aturan|Tanyakan kepada satu pengurus saja|Penilaian perlu melihat dampak aturan bagi penggunanya.',
      ),
    ],
  ],
};
function localTrail(planet, n) {
  const group = n === 0 ? 0 : Math.ceil(n / 3);
  return [recognizeHouse(planet), ...localLessons[planet.id][group]].map((m, i) => ({
    ...m,
    planet,
    i,
    n,
    key: `N-${planet.id}-${i}-${i === 0 ? 'kenal' : 'grup' + group}`,
    href: `jelajah/${planet.id}/${i}/${n}`,
  }));
}

// js/worlds.js




// Peta berubah menurut kostum. ID tujuan tetap sama sehingga rapor lama masih bisa dibuka.
const scenery = {
  orbit: { noun: 'Planet', name: 'Galaksi', icon: 'orbit' },
  laut: {
    noun: 'Karang',
    name: 'Laut',
    icon: 'waves',
    stories: [
      'Hitung mutiara dan tentukan jalur kapal selam Koko.',
      'Baca pesan dalam botol di antara terumbu karang.',
      'Gunakan bahasa Inggris untuk memandu kapal selam kuning.',
      'Cari tahu rahasia alam di laboratorium bawah laut.',
      'Bantu para penyelam bekerja sama menjaga terumbu karang.',
    ],
  },
  rimba: {
    noun: 'Pohon',
    name: 'Rimba',
    icon: 'pine',
    stories: [
      'Hitung biji dan susun pola daun bersama Koko.',
      'Temukan cerita baru di antara dahan perpustakaan rimba.',
      'Gunakan bahasa Inggris untuk memandu penerbangan di atas hutan.',
      'Selidiki alam di bawah rindangnya pohon ungu.',
      'Ajak teman merawat rumah bersama di tengah rimba.',
    ],
  },
  es: {
    noun: 'Igloo',
    name: 'Es',
    icon: 'snow',
    stories: [
      'Hitung balok salju untuk membangun igloo bersama Koko.',
      'Baca pesan yang tersimpan di perpustakaan salju.',
      'Bantu pilot menyampaikan pesan dalam bahasa Inggris.',
      'Cari tahu cara kerja alam di laboratorium es.',
      'Bekerja sama menyiapkan tempat berteduh bagi tim ekspedisi.',
    ],
  },
  surya: {
    noun: 'Bintang',
    name: 'Surya',
    icon: 'sun',
    stories: [
      'Pecahkan teka-teki angka di istana emas Koko.',
      'Baca kisah yang tersimpan di halaman buku zamrud.',
      'Kirim pesan dalam bahasa Inggris kepada penjelajah langit.',
      'Lakukan penyelidikan dari menara Bintang Sains.',
      'Bantu warga Istana Senja mengambil keputusan yang adil.',
    ],
  },
  nusantara: { noun: 'Rumah adat', name: 'Nusantara', icon: 'house' },
};
function journey(id = wallet().active.id) {
  const theme = scenery[id],
    culture = id === 'nusantara';
  const stops = planets.map((p, i) => {
    const house = culture ? houses[p.id] : null;
    return {
      ...p,
      house,
      title: house?.name || theme.noun + ' ' + p.name,
      short: house?.short || p.name,
      art: (id === 'orbit' ? 'dunia' : id) + '-' + p.id,
      route: (culture ? 'adat/' : 'planet/') + p.id,
      story: house?.story || theme.stories?.[i] || p.story,
      discipline: culture
        ? ['Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'Sains', 'Pancasila'][i]
        : p.subject,
    };
  });
  return {
    ...theme,
    id,
    culture,
    stops,
    word: theme.noun.toLowerCase(),
    heading: culture ? 'Koko Menjelajah' : 'Petualangan',
    highlight: culture ? 'Nusantara' : theme.name + ' Koko',
  };
}
// Tautan dari rapor selalu membuka jenis materi yang menghasilkan nilai itu.
function lessonWorld(culture) {
  const id = wallet().active.id;
  return journey(culture ? 'nusantara' : id === 'nusantara' ? 'orbit' : id);
}
function scoreTitle(href, title) {
  const m = /^(misi|jelajah)\/([a-z]+)\/[012]\/[0-9]$/.exec(href);
  if (!m || !title?.includes(' · ')) return title;
  const p = lessonWorld(m[1] === 'jelajah').stops.find((x) => x.id === m[2]);
  return p ? p.title + title.slice(title.indexOf(' · ')) : title;
}

// js/learn.js








const grades = [...KELAS_SD, ...KELAS_SMP].sort((a, b) => a.kelas - b.kelas);
const missing = () =>
  page('Materi belum tersedia', 'Pilih kembali dari daftar kelas.', link('kelas', 'Pilih kelas'));
const mark = (st) =>
  st
    ? `<span class="badge">${st.benar}/${st.total} ${ico('star', 16, 'solid')}</span>`
    : ico('chevron-right', 20);
const listLink = (route, title, st) =>
  `<a class="line" href="#/${route}"><span>${esc(title)}</span>${mark(st)}</a>`;
const groupNames = ['PAUD & TK', 'Sekolah Dasar', 'SMP'];
const iconsBySubject = {
  matematika: 'calculator',
  ipas: 'leaf',
  'bahasa-indonesia': 'book-open-text',
  'bahasa-inggris': 'languages',
  'pendidikan-pancasila': 'landmark',
};
function classes(arg) {
  const p = profile(),
    history = prog();
  if (arg === undefined || arg === 'sd' || arg === 'smp') {
    const title = arg === 'sd' ? 'Sekolah Dasar' : arg === 'smp' ? 'SMP' : 'Pilih kelasmu';
    page(
      title,
      'Pilih kelas untuk melihat materi dan memulai latihan.',
      `<div class="classPicker">${groupNames
        .map((g, i) => {
          if (arg && g !== title) return '';
          const items = !i
            ? KELAS_TK.map((t) => ['0/' + t.id, t.jenjang, t.usia])
            : grades
                .filter((t) => (i === 1 ? t.kelas <= 6 : t.kelas > 6))
                .map((t) => [t.kelas, 'Kelas ' + t.kelas, t.mapel.length + ' mata pelajaran']);
          return `<section class="classSection ${['peach', 'blue', 'lilac'][i]}"><div>${img(['abc', 'tas', 'teropong'][i])}<h2>${g}</h2></div><div class="gradeLinks">${items.map(([route, text, sub]) => `<a href="#/kelas/${route}" class="${p.kelas === route && p.nama ? 'preferred' : ''}"><span><b>${text}</b><small>${sub}</small></span>${ico('arrow-right')}</a>`).join('')}</div></section>`;
        })
        .join(
          '',
        )}</div><div class="actions">${link('ujian', 'Latihan ujian SD dan SMP', 'list-checks', 'soft')}</div>`,
      arg ? back('kelas', 'Semua kelas') : back('', 'Beranda'),
    );
    return;
  }
  const n = Number(arg);
  if (n === 0) {
    const id = location.hash.split('/')[3];
    const stage = KELAS_TK.find((t) => t.id === id);
    page(
      stage?.jenjang || 'PAUD & TK',
      'Pilih satu permainan. Ajak pendamping untuk membaca bersama.',
      `<div class="columns ${stage ? 'single' : ''}">${KELAS_TK.filter((t) => !stage || t === stage)
        .map(
          (t, i) =>
            `<section class="sheet subject"><h2>${img(['abc', 'planet', 'bintang'][i])} ${t.jenjang} · ${t.usia}</h2>${t.aktivitas.map((a, j) => listLink('main/' + t.id + '/' + j, a, history['PAUD-' + t.id + j])).join('')}</section>`,
        )
        .join('')}</div>`,
      stage ? back('kelas/0', 'Semua aktivitas') : back('kelas', 'Semua kelas'),
    );
    return;
  }
  const item = grades.find((g) => g.kelas === n);
  if (!item) return missing();
  const start = specific(n);
  page(
    label(n),
    'Mulai dari topik kelasmu atau pilih materi lain di bawah.',
    `<a href="#/bab/${n}/matematika/${mainIndex + n - 1}" class="featureLesson">${img(n < 3 ? 'abc' : n < 7 ? 'tas' : 'teropong')}<span><b>${start.judul}</b><small>Matematika · ${start.soal.length} soal</small></span>${mark(history['K' + n + '-matematika-' + (mainIndex + n - 1)])}</a>
 <h2 class="sectionTitle">Materi tambahan</h2><div class="columns">${item.mapel
   .map((name) => {
     const key = slugMapel(name);
     const rows = MAPEL_MODUL[key].bab
       .map((b, j) => {
         if (b.kelas || (b.pemula && n > 2)) return '';
         return listLink(`bab/${n}/${key}/${j}`, b.judul, history[`K${n}-${key}-${j}`]);
       })
       .filter(Boolean);
     if (n < 3 && key !== 'matematika') rows.unshift(rows.pop());
     return `<section class="sheet subject"><h3>${ico(iconsBySubject[key], 24)}${name}</h3>${rows.join('')}</section>`;
   })
   .join('')}</div><div class="actions">${link('ujian', 'Latihan ujian', 'list-checks', 'soft')}</div>`,
    back('kelas', 'Semua kelas'),
  );
}

const meter = (pos, len) =>
  `<div class="meter" aria-hidden="true">${Array.from({ length: len }, (_, i) => `<i class="${i < pos ? 'filled' : i === pos ? 'now' : ''}"></i>`).join('')}</div>`;
const answerButtons = (s, pick, examMode = false) =>
  `<div role="group" aria-label="Pilih jawaban" class="answers ${s.opsi.length === 3 ? 'three' : ''}">${s.opsi.map((o, i) => `<button data-opt="${i}" data-size="${o.length > 10 ? 'long' : 'short'}" ${pick === o ? 'class="selected"' : ''} aria-pressed="${pick === o}" aria-label="${esc(o)}">${s.choiceArt ? s.choiceArt(o) : esc(o)}${pick === o && examMode ? ico('check', 18) : ''}</button>`).join('')}</div>`;
// Alat bantu pengurangan untuk kuis pembuka kelas 3.
function placeTool() {
  return (
    '<div class="placeTool"><div class="placeBoard" aria-hidden="true"><span></span><small>Puluhan</small><small>Satuan</small><span></span><b class="tens">6</b><b class="units">3</b><span>−</span><b>2</b><b>8</b></div><button type="button" class="textBtn" id="trade" aria-pressed="false">' +
    ico('lightbulb', 18) +
    ' Tukar satu puluhan</button><p role="status">Ada 6 puluhan dan 3 satuan.</p></div>'
  );
}
function bindTrade(el) {
  const trade = $('#trade', el);
  if (!trade) return;
  trade.onclick = (event) => {
    const active = trade.getAttribute('aria-pressed') !== 'true';
    trade.setAttribute('aria-pressed', active);
    $('.tens', el).textContent = active ? '5' : '6';
    $('.units', el).textContent = active ? '13' : '3';
    $('.placeTool p', el).textContent = active
      ? 'Sekarang ada 5 puluhan dan 13 satuan.'
      : 'Ada 6 puluhan dan 3 satuan.';
    trade.innerHTML =
      ico(active ? 'undo-2' : 'lightbulb', 18) + (active ? ' Kembalikan' : ' Tukar satu puluhan');
    if (event.isTrusted) beep();
  };
}
const steps = (s) => `<ol class="explain">${s.langkah.map((t) => `<li>${t}</li>`).join('')}</ol>`;
const banner = (good, note) =>
  `<div class="feedback ${good ? 'good' : 'try'}">${kokoFace(good ? 'happy' : 'support', 52)}<div><b>${good ? 'Benar, hebat!' : 'Yuk, coba lagi.'}</b><p>${esc(note)}</p></div></div>`;

const session = () => ({ pos: 0, first: [], chosen: [], reveal: [], finished: false });
function training(el, items, meta, state, done) {
  const { key, href, title } = meta;
  const i = state.pos,
    s = items[i],
    prev = state.chosen[i],
    correct = prev === s.kunci,
    revealed = state.reveal[i];
  const feedback =
    prev === undefined
      ? ''
      : correct
        ? banner(true, 'Lihat cara menemukan jawabannya.') + steps(s)
        : banner(false, s.jebakan?.[prev] || s.hint || s.langkah[0].replace(/<[^>]*>/g, '')) +
          (revealed
            ? `<p class="solution">Jawaban yang tepat adalah <b>${esc(s.kunci)}</b>.</p>${steps(s)}`
            : '');
  el.innerHTML = `<div class="task ${s.art || s.choiceArt ? 'visual' : ''}">
  <div class="row taskHead"><strong>Soal ${i + 1} dari ${items.length}</strong><button id="speak" class="textBtn">${ico('volume-2', 19)} Dengarkan</button></div>
  ${meter(i, items.length)}
  ${meta.tier === 0 && prev === undefined ? `<div class="coachHint">${kokoFace('think', 42)}<span>${esc(s.hint || s.langkah[0].replace(/<[^>]+>/g, ''))}</span></div>` : ''}
  <h2 tabindex="-1" class="question">${esc(s.tanya)}</h2>
  ${s === MAPEL_MODUL.matematika.bab[2].soal[0] ? placeTool() : s.art || ''}${answerButtons(s, prev)}
  <div role="status" class="feedbackBox">${feedback}</div>
  <div class="taskFoot">
   ${prev === undefined ? `<span>${ico('lightbulb', 18)} Pilih satu jawaban.</span>` : ''}
   ${!correct && prev !== undefined && !revealed ? `<button class="textBtn" id="show">${ico('eye', 19)} Lihat pembahasan</button>` : ''}
   ${correct || revealed ? `<button class="btn primary" id="next">${i === items.length - 1 ? 'Lihat hasil' : 'Soal berikutnya'} ${ico('arrow-right')}</button>` : ''}
  </div></div>`;
  if (s.art?.includes('apple')) {
    const msg = $('.taskFoot>span', el);
    if (msg) msg.textContent = 'Ketuk apel satu per satu, lalu pilih jawaban.';
  }
  bindTrade(el);
  const speakBtn = $('#speak', el);
  if (!(window.KokoDevice || 'speechSynthesis' in window)) speakBtn.hidden = true;
  speakBtn.onclick = () => speak(s.tanya + (s.choiceArt ? '' : ' Pilih antara ' + s.opsi.join(', ')));
  const choices = $$('[data-opt]', el);
  choices.forEach((b, j) => {
    if (correct) {
      b.disabled = true;
      if (s.opsi[j] === prev) b.className = 'correct';
    } else if (s.opsi[j] === prev) b.className = 'wrong';
    b.onclick = () => {
      const swapped = $('#trade', el)?.getAttribute('aria-pressed') === 'true';
      const pick = s.opsi[j];
      logChoice(meta, s, s.sourceIndex ?? i, pick === s.kunci, state.first[i] !== undefined);
      if (pick === s.kunci) pulseKoko();
      state.first[i] ??= pick;
      state.chosen[i] = pick;
      const ok = pick === s.kunci;
      beep(ok);
      training(el, items, meta, state, done);
      if (swapped) $('#trade', el)?.click();
      if (ok) {
        burst($('.feedback', el));
        focusEl($('#next', el));
      } else {
        focusEl($$('[data-opt]', el)[j]);
        const feed = $('.feedback', el);
        if (feed.getBoundingClientRect().bottom > innerHeight - ($('#dock')?.offsetHeight || 0))
          feed.scrollIntoView({ block: 'nearest' });
      }
    };
  });
  if ($('#show', el))
    $('#show', el).onclick = () => {
      const swapped = $('#trade', el)?.getAttribute('aria-pressed') === 'true';
      state.reveal[i] = true;
      training(el, items, meta, state, done);
      if (swapped) $('#trade', el)?.click();
      focusEl($('#next', el));
    };
  if ($('#next', el))
    $('#next', el).onclick = () => {
      stopVoice();
      if (i + 1 < items.length) {
        state.pos++;
        training(el, items, meta, state, done);
        focusEl($('.question', el));
        return;
      }
      state.finished = true;
      state.result = earn(
        key,
        title,
        href,
        items.filter((q, j) => q.kunci === state.first[j]).length,
        items.length,
      );
      done();
    };
}
function resultBox(el, st, meta, restart) {
  const pct = Math.round((100 * st.benar) / st.total);
  el.innerHTML = `<div class="result">
  ${img(st.stars === 3 ? 'piala' : 'bintang', 'reward')}<h2 tabindex="-1">${pct === 100 ? 'Semua benar!' : 'Latihan selesai!'}</h2>
  ${stars(st.stars)}<p><b>${st.benar} dari ${st.total}</b> benar pada pilihan pertama.</p>
  <p>${pct === 100 ? 'Kamu siap menjelajahi topik lain.' : 'Baca kembali petunjuknya, lalu coba lagi saat siap.'} Nilai terbaikmu ditampilkan di Progres.</p>
  ${rewardSummary(st.added)}<div class="actions"><button class="btn primary" id="again">${ico('rotate-ccw')} Coba lagi</button>${link('progres', 'Progres', 'trophy', 'soft')}</div>
 </div>`;
  $('#again', el).onclick = restart;
  focusEl($('h2', el));
  if (pct === 100) burst($('.result', el));
}
function standalone(items, meta, prev) {
  page(meta.title, '', '<div id="practice" class="sheet workspace"></div>', prev, 'narrow');
  const el = $('#practice');
  const run = () => {
    const st = session();
    training(el, items, meta, st, () => resultBox(el, st.result, meta, run));
  };
  run();
}
function activity(id, i) {
  const t = KELAS_TK.find((k) => k.id === id);
  if (!t || !t.aktivitas[i]) return missing();
  const meta = { key: 'PAUD-' + id + i, title: t.aktivitas[i], href: `main/${id}/${i}` };
  write('bk_last', { href: '#/' + meta.href, title: t.jenjang + ' · ' + meta.title });
  standalone(preschool[id][i], meta, back('kelas/0/' + id, t.jenjang));
}
function quick() {
  const g = location.hash.split('/')[2];
  const n = /^[0-9]$/.test(g) ? Number(g) : profile().kelas;
  const items = quizItems(n);
  standalone(
    items,
    { key: 'kuis-' + n, title: 'Kuis cepat · ' + label(n), href: 'kuis/' + n },
    back('', 'Beranda'),
  );
  const front = $('#practice');
  front.insertAdjacentHTML(
    'beforebegin',
    `<p class="helper">Ubah kelas kuis lewat <button class="textBtn" id="change">Profil</button>.</p>`,
  );
  $('#change').onclick = () => $('#profile').click();
}
function quizItems(n) {
  return n === 0
    ? preschool.tunas[0]
    : n === 3
      ? [MAPEL_MODUL.matematika.bab[2].soal[0], specific(3).soal[0], MAPEL_MODUL.ipas.bab[0].soal[0]]
      : (specific(n) || specific(3)).soal;
}

function example(el, key, bab) {
  const row = practiceExamples[key];
  const challenge = bab.soal[0];
  const [question, a, b, tip] = row || [
    challenge.tanya,
    challenge.kunci,
    challenge.opsi.find((o) => o !== challenge.kunci),
    challenge.langkah.join(' '),
  ];
  const reversed = question.length % 2 === 1;
  el.innerHTML = `<h2>Bandingkan dua jawaban</h2><p>${esc(question)}</p>${challenge.art && !row ? challenge.art : ''}
 <div class="answers">${(reversed ? [b, a] : [a, b]).map((o) => `<button>${esc(o)}</button>`).join('')}</div><div role="status" id="peek"></div>`;
  $$('.answers button', el).forEach(
    (btn) =>
      (btn.onclick = () => {
        const ok = btn.textContent === a;
        $$('.answers button', el).forEach((o) => (o.className = ''));
        btn.className = ok ? 'correct' : 'wrong';
        $('#peek', el).innerHTML = banner(ok, tip.replace(/<[^>]*>/g, ''));
        beep(ok);
      }),
  );
}
function lesson(n, key, i) {
  if (n === 0 && key === 'matematika' && i === 0) return activity('tunas', 0);
  const item = grades.find((g) => g.kelas === n);
  const mod = Object.hasOwn(MAPEL_MODUL, key) && MAPEL_MODUL[key],
    bab = mod?.bab?.[i];
  if (!item?.mapel.map(slugMapel).includes(key) || !bab || (bab.kelas && bab.kelas !== n))
    return missing();
  const lab = labFor(key, i, bab),
    meta = {
      key: `K${n}-${key}-${i}`,
      title: label(n) + ' · ' + bab.judul,
      href: `bab/${n}/${key}/${i}`,
    };
  let state = session();
  const labels = [
    ['ringkas', 'book-open', 'Ringkasan'],
    ['lab', lab ? 'flask-conical' : 'lightbulb', lab ? 'Coba lab' : 'Contoh'],
    ['misi', 'pencil-line', 'Latihan'],
    ['rapor', 'trophy', 'Rapor'],
  ];
  page(
    bab.judul,
    '',
    `<div class="tabs" aria-label="Bagian belajar">${labels.map(([id, icon, title]) => `<button data-ws="${id}">${ico(icon, 19)}${title}</button>`).join('')}</div><article class="sheet workspace" id="panel"></article><section class="forPrint"><h2>${label(n)} · ${mod.nama}</h2><p>Nama ___________________________</p>${bab.soal.map((s, j) => `<div>${j + 1}. ${esc(s.tanya)} ${s.art || ''}<p>${s.opsi.map(esc).join(' / ')}</p></div>`).join('')}</section>`,
    back('kelas/' + n, label(n) + ' · ' + mod.nama),
    'narrow',
  );
  const el = $('#panel');
  write('bk_last', { href: '#/' + meta.href, title: meta.title });
  function show(tab) {
    stopVoice();
    $$('[data-ws]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ws === tab));
    el.innerHTML = '';
    if (tab === 'ringkas') {
      el.innerHTML = `<h2>Inti materi</h2><ul>${bab.ringkas.map((t) => `<li>${t}</li>`).join('')}</ul>
    <aside>${koko()}<span><strong>Tips Koko</strong><br>${bab.tips}</span></aside>
    <div class="actions"><button class="btn primary" id="goMisi">Mulai latihan ${ico('arrow-right', 19)}</button><button class="btn soft" id="goLab">${lab ? 'Buka lab' : 'Coba contoh'}</button><button class="textBtn" id="print">${ico('printer', 19)} Cetak soal</button></div>`;
      $('#print').onclick = () => (window.KokoDevice ? window.KokoDevice.print() : window.print());
      $('#goMisi').onclick = () => show('misi');
      $('#goLab').onclick = () => show('lab');
    } else if (tab === 'lab') {
      if (lab === 'gerhana') mountGerhanaLab(el);
      else if (lab === 'pecahan') mountPecahanLab(el);
      else if (lab === 'blok') mountBlokLab(el, n === 2 ? 35 : 235);
      else example(el, key + '-' + i, bab);
    } else if (tab === 'misi') {
      if (state.finished) state = session();
      training(el, bab.soal, meta, state, () => show('rapor'));
    } else {
      const st = state.result || prog()[meta.key];
      if (st)
        resultBox(el, st, meta, () => {
          state = session();
          show('misi');
        });
      else {
        el.innerHTML = `<div class="result">${koko('mini', 85)}<h2>Belum ada hasil</h2><p>Selesaikan latihan untuk mengumpulkan bintang.</p><button class="btn primary" id="start">Ke latihan</button></div>`;
        $('#start').onclick = () => show('misi');
      }
    }
  }
  $$('[data-ws]').forEach((b) => (b.onclick = () => show(b.dataset.ws)));
  show('ringkas');
}

const examPacks = () => {
  const math = MAPEL_MODUL.matematika.bab,
    bindo = MAPEL_MODUL['bahasa-indonesia'].bab;
  return [
    [...specific(3).soal, ...math[0].soal],
    [...specific(4).soal, ...specific(5).soal, ...math[2].soal],
    [
      specific(6).soal[0],
      math[3].soal[0],
      specific(7).soal[2],
      specific(8).soal[2],
      specific(9).soal[0],
      bindo[0].soal[0],
      bindo[1].soal[0],
    ],
  ];
};
let clockId;
function stopExam() {
  clearInterval(clockId);
}
function exam(code) {
  const packs = examPacks(),
    j = UJIAN.findIndex((t) => t.kode === code);
  if (j < 0) {
    page(
      'Latihan ujian',
      'Contoh latihan mandiri dari materi yang tersedia. Soal ini bukan soal resmi sekolah.',
      `<div class="columns">${UJIAN.map((u, i) => `<article class="sheet pack"><h2>${u.kode}</h2><b>${u.nama}</b><p>${['Matematika kelas 3', 'Matematika kelas 4–5', 'Matematika dan Bahasa Indonesia kelas 6–9'][i]} · ${packs[i].length} soal</p>${link('ujian/' + u.kode, 'Pilih paket')}</article>`).join('')}</div>`,
    );
    return;
  }
  const items = packs[j],
    answers = [],
    flagged = new Set(),
    duration = items.length * 90;
  let i = 0,
    deadline = 0;
  page(
    'Latihan ' + code,
    '',
    `<article id="exam" class="sheet workspace"></article>`,
    back('ujian', 'Semua paket'),
    'narrow',
  );
  const el = $('#exam');
  const start = () => {
    stopExam();
    i = 0;
    deadline = 0;
    answers.length = 0;
    flagged.clear();
    el.innerHTML = `<h2>${items.length} soal latihan</h2><p>Pilih durasi. Kamu bisa menandai soal yang masih ragu. Pembahasan muncul setelah jawaban dikumpulkan. Jika waktu habis, jawaban dikumpulkan otomatis.</p><div class="actions"><button class="btn primary" id="relaxed">Tanpa batas waktu</button><button class="btn soft" id="timed">${ico('clock')} ${String(duration / 60).replace('.', ',')} menit</button></div>`;
    $('#relaxed').onclick = paint;
    $('#timed').onclick = () => {
      deadline = Date.now() + 1000 * duration;
      clockId = setInterval(tick, 500);
      paint();
    };
  };
  function tick() {
    if (!el.isConnected) {
      stopExam();
      return;
    }
    if (!deadline) return;
    const t = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (!t) return finish(true);
    $('#timer', el).textContent =
      String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
  }
  function paint() {
    const s = items[i],
      count = answers.filter(Boolean).length;
    el.innerHTML = `<div class="row"><b>Soal ${i + 1} dari ${items.length}</b><span id="timer">Tanpa batas waktu</span></div>
   <h2 class="question">${esc(s.tanya)}</h2>${s.art || ''}${answerButtons(s, answers[i], true)}
   <div class="row review"><button class="textBtn" id="flag" aria-pressed="${flagged.has(i)}">${ico('flag', 18)}${flagged.has(i) ? 'Hapus tanda' : 'Tandai ragu'}</button>${i + 1 < items.length ? `<button class="btn soft" id="forward">Berikutnya ${ico('chevron-right', 19)}</button>` : ''}</div>
   <div class="numbers">${items.map((_, k) => `<button class="round ${flagged.has(k) ? 'marked' : answers[k] ? 'answered' : ''}" data-number="${k}" aria-current="${i === k ? 'step' : 'false'}" aria-label="Soal ${k + 1}${flagged.has(k) ? ', ragu' : ''}${answers[k] ? ', dijawab' : ''}">${k + 1}</button>`).join('')}</div>
   <p>${count} dari ${items.length} dijawab · ${flagged.size} ditandai ragu</p>
   <button class="btn primary" id="submit">Kumpulkan</button>`;
    $$('[data-opt]', el).forEach(
      (b, k) =>
        (b.onclick = () => {
          answers[i] = s.opsi[k];
          paint();
          focusEl($$('[data-opt]', el)[k]);
        }),
    );
    $$('[data-number]', el).forEach(
      (b, k) =>
        (b.onclick = () => {
          i = k;
          paint();
          focusEl($$('[data-number]', el)[k]);
        }),
    );
    $('#flag').onclick = () => {
      if (flagged.has(i)) flagged.delete(i);
      else flagged.add(i);
      paint();
      focusEl($('#flag'));
    };
    if ($('#forward'))
      $('#forward').onclick = () => {
        i++;
        paint();
      };
    $('#submit').onclick = () => {
      if (count < items.length || flagged.size) {
        if (
          !confirm(
            `Masih ada ${items.length - count} soal kosong dan ${flagged.size} tanda ragu. Kumpulkan sekarang?`,
          )
        )
          return;
      }
      finish(false);
    };
    tick();
  }
  function finish(timeout) {
    stopExam();
    deadline = 0;
    const title = 'Latihan ' + code;
    items.forEach((q, j) => logChoice({ title, href: 'ujian/' + code }, q, j, q.kunci === answers[j]));
    const st = earn(
      'ujian-' + code,
      title,
      'ujian/' + code,
      items.filter((s, k) => s.kunci === answers[k]).length,
      items.length,
    );
    el.innerHTML = `<h2 tabindex="-1">${timeout ? 'Waktu habis. ' : ''}${st.benar} dari ${st.total} benar</h2>${stars(st.stars)}${rewardSummary(st.added)}
   ${items.map((s, k) => `<details class="guide"><summary>${k + 1}. ${esc(s.tanya)}${ico('chevron-down')}</summary><p>Jawabanmu <b>${esc(answers[k] || 'kosong')}</b>. Kunci <b>${esc(s.kunci)}</b>.</p>${steps(s)}</details>`).join('')}
   <div class="actions"><button id="redo" class="btn primary">Coba lagi</button>${link('progres', 'Progres', 'trophy', 'soft')}</div>`;
    $('#redo').onclick = start;
    focusEl($('h2', el));
  }
  start();
}
function oldMeta(key) {
  const m = key.match(/^K(\d)-([a-z-]+)-(\d+)$/);
  if (!m) return { title: 'Latihan sebelumnya', href: 'kelas' };
  return {
    title: label(Number(m[1])) + ' · ' + (MAPEL_MODUL[m[2]]?.bab?.[m[3]]?.judul || 'Latihan'),
    href: `bab/${m[1]}/${m[2]}/${m[3]}`,
  };
}
function progress() {
  const all = prog(),
    list = Object.entries(all)
      .filter(([, s]) => s && s.total > 0)
      .sort((a, b) => b[1].ts - a[1].ts);
  const total = list.reduce((sum, [, s]) => sum + Number(s.stars), 0);
  page(
    'Progres belajar',
    'Nilai terbaik di perangkat ini, diurutkan dari latihan terakhir.',
    list.length
      ? `<div class="featureLesson">${img('piala')}<span><b>${total} bintang di rapor</b><small>Dari ${list.length} latihan</small></span></div>
   ${rewardSummary(0)}<div class="sheet history">${list
     .map(([key, s], idx) => {
       const old = oldMeta(key);
       const href = /^[a-z0-9A-Z/-]+$/.test(s.href || '') ? s.href : old.href;
       return `<div class="score"><a href="#/${href}"><strong>${esc(scoreTitle(href, s.title || old.title))}</strong><span>${Number(s.benar)}/${Number(s.total)} ${stars(s.stars)}</span></a><button class="round erase" data-clear="${idx}" title="Hapus nilai" aria-label="Hapus nilai ${esc(scoreTitle(href, s.title || old.title))}">${ico('trash-2', 18)}</button></div>`;
     })
     .join('')}</div>${link('kelas', 'Belajar lagi')}`
      : `<div class="sheet result">${img('piala', 'reward')}<h2>Bintang pertamamu menunggu!</h2><p>Selesaikan satu latihan untuk melihat nilai dan bintang di sini.</p>${link('kuis', 'Coba kuis', 'play')}</div>`,
    back('', 'Beranda'),
    'narrow',
  );
  $('#app h1').insertAdjacentHTML('afterend', coachReport());
  $$('[data-clear]').forEach(
    (btn, idx) =>
      (btn.onclick = () =>
        guardAction(() => {
          if (
            !confirm(
              'Hapus nilai dari rapor? Saldo, kostum dan riwayat saran Koko tetap tersimpan. Nilai ini tidak bisa dikembalikan.',
            )
          )
            return;
          delete all[list[idx][0]];
          write('bk_progres_v1', all);
          progress();
        })),
  );
}

// js/galaxy.js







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
function mapHome(rest = '', previewId = '') {
  const active = wallet().active,
    preview = looks.find((l) => l.id === previewId);
  const skin = preview || active,
    world = journey(skin.id),
    n = selectedGrade(),
    all = prog();
  const task = nextTask(n, all, world);
  const count = missionCount(
    world.stops.flatMap((p) => missions(p, n)),
    all,
  );
  const backToCloset = 'kostum/' + skin.id;
  const intro = world.culture
    ? 'Pilih rumah adat dan temukan cerita dari lima daerah!'
    : world.id === 'surya'
      ? 'Ikuti jejak cahaya dan pilih bintang tujuanmu!'
      : 'Pilih ' + world.word + ', selesaikan misi, dan kumpulkan bintang!';

  const target = preview ? backToCloset : task ? task.href : 'kostum';
  const launchNote = preview
    ? 'Pratinjau peta'
    : !task
      ? 'Semua misi sempurna'
      : count === 15
        ? 'Perbaiki rekormu'
        : count
          ? 'Misi selanjutnya'
          : 'Misi pertama';
  const launchTitle = preview ? skin.name : task ? task.name : 'Semua tujuan sudah dijelajahi!';
  const detail = preview
    ? 'Intip peta tanpa menukar bintang.'
    : task
      ? (task.planet.house?.region || task.planet.title) +
        ' · ' +
        (task.items ? task.items.length + ' soal' : '3 pasangan')
      : 'Pilih kostum favoritmu di Stasiun Koko.';
  app.innerHTML = `<section class="galaxyStage ${preview ? 'trial' : ''}" data-look="${skin.id}" aria-labelledby="mapTitle">
 <div class="mapWrap">
 <div class="mapTitle"><h1 id="mapTitle">${world.heading} <span>${world.highlight}</span></h1>
 <p>${preview ? 'Ketuk gambar untuk mengenal setiap tujuan.' : intro}</p></div>
 <div class="mapHUD">${preview ? back(backToCloset, 'Kostum') : galaxyGrade(n)}
 ${preview ? `<span class="mapScore">${ico('eye', 18)} Pratinjau</span>` : `<a href="#/progres" class="mapScore" aria-label="${count} dari 15 misi selesai, buka progres">${ico('flag', 18)} ${count}/15 misi <span><i style="width:${(count * 100) / 15}%"></i></span></a>`}</div>
 <nav class="universe" aria-label="Peta ${world.name}">${mapRoute}
 ${world.stops
   .map((p, i) => {
     const ms = missions(p, n),
       score = missionCount(ms, all),
       tag = preview ? 'button' : 'a';
     return `<${tag} class="world world-${i}" ${preview ? 'data-visit="' + i + '"' : 'href="#/' + p.route + '"'} style="--planet:${p.color}" aria-label="${p.title}, ${p.subject}${preview ? '' : ', ' + score + ' dari 3 misi selesai'}">
 <span class="planetArt">${!preview && score === 3 ? ico('badge-check', 30, 'achieved') : ''}${img(p.art)}</span>
 <b>${p.title}</b>${world.culture ? `<small class="schoolTag">${p.discipline}</small>` : ''}
 ${preview ? '' : mapStatus(ms, all)}
 </${tag}>`;
   })
   .join('')}</nav>
 <section class="launch">
 <button id="hiKoko" title="Sapa Koko" aria-label="Sapa Koko">${img(worn(skin))}</button>
 <span class="speech" role="status"></span>
 <div class="missionCopy">
 <div>${ico(preview ? 'eye' : 'flag', 16)} ${launchNote}</div>
 <b>${esc(launchTitle)}</b><small>${detail}</small>
 </div>
 <a class="btn sun launchBtn" href="#/${target}">${ico(preview || !task ? 'shirt' : skin.id === 'orbit' ? 'rocket' : world.icon, 22)} ${preview ? 'Kembali' : task ? 'Mulai misi' : 'Pilih kostum'}</a>
 </section>
 <a class="station" href="#/${backToCloset}" title="Stasiun Koko · Buka koleksi kostum">${img(skin.id === 'orbit' ? 'dunia-stasiun' : buddy(skin))}<span>${ico('shirt', 18)} Kostum Koko</span></a>
 </div>
 ${preview ? '<dialog class="postcard" aria-labelledby="cardName"></dialog>' : ''}
 </section>${rest}`;
  if (preview) $$('[data-visit]').forEach((node, i) => (node.onclick = () => showPlace(world.stops[i])));
  bindGrade();
  const button = $('#hiKoko'),
    speech = $('.speech');
  const replies = [
    'Hai, ' + (profile().nama || 'teman') + '! Tos dulu!',
    'Yuk, pilih ' + world.word + ' favoritmu!',
    'Tukar bintangmu di Stasiun Koko!',
    'Coba lagi untuk menambah bintang!',
  ];

  let step = 0,
    timer;
  button.onclick = () => {
    speech.textContent = replies[step++ % replies.length];
    clearTimeout(timer);
    button.classList.remove('greet');
    button.querySelector('.burst')?.remove();
    void button.offsetWidth;
    button.classList.add('greet');
    burst(button);
    beep();
    timer = setTimeout(() => {
      speech.textContent = '';
      button.classList.remove('greet');
    }, 2900);
  };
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
function planetView(id, culture = false) {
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
  if (ok) burst($('.result'));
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
          beep(false);
          b.classList.add('incorrect');
          say.textContent = 'Belum cocok. Coba kartu kanan yang lain.';
          return;
        }
        done.add(pick);
        pulseKoko();
        beep();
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
function missionView(id, index, grade, culture = false) {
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

function closet(requested) {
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
  function draw(celebrate = false) {
    const { active, bought, balance, lifetime, spent } = wallet();
    const isActive = active.id === selected.id,
      owned = Object.hasOwn(bought, selected.id);
    const missing = selected.cost - balance;
    $('.closet').dataset.look = selected.id;
    $('#ownedText').textContent = Object.keys(bought).length + ' dari ' + looks.length + ' dimiliki';
    $('#costumes').innerHTML = looks
      .map((item) => {
        const unlocked = Object.hasOwn(bought, item.id),
          used = item.id === active.id;
        return `<button class="costume" data-item="${item.id}" aria-pressed="${item === selected}">${img(worn(item))}
    <span><b>${item.name}</b><small>${item.world}</small></span>
    ${used ? `<span class="owned wearing">${ico('check', 17)} Dipakai</span>` : unlocked ? `<span class="owned">Dimiliki</span>` : token(item.cost)}
    </button>`;
      })
      .join('');
    $('#walletNote').innerHTML =
      `<span>Saldo ${token(balance)}</span><small>${lifetime} diperoleh · ${spent} dipakai</small>`;
    panel.innerHTML = `<div class="lookDisplay ${celebrate ? 'equipping' : ''}">
    ${img(worn(selected), 'model')}${img(buddy(selected), 'familiar')}
    </div><h2>${selected.name}</h2>
    <p>${isActive ? 'Tema aktif' : 'Pratinjau'} · ${selected.world} · ${selected.pet}</p>
    <a class="mapPeek" href="#/pratinjau/${selected.id}">
       <span>${journey(selected.id)
         .stops.map((p) => img(p.art))
         .join('')}</span><b>${ico('eye', 19)} Lihat peta ${ico('chevron-right', 17)}</b>
     </a><div class="buying">
    ${isActive ? link('', 'Kembali ke peta', journey().icon, 'sun') : owned ? `<button id="wear" class="btn sun">${ico('shirt')} Pakai kostum</button>` : missing > 0 ? `<strong>Kurang ${missing} bintang</strong>${link('', 'Cari bintang', journey().icon, 'sun')}` : `<button id="buy" class="btn sun">Tukar ${token(selected.cost)} bintang</button>`}
    </div>`;
    $$('[data-item]').forEach(
      (btn) =>
        (btn.onclick = () => {
          const fromKey = btn.matches(':focus-visible');
          selected = looks.find((l) => l.id === btn.dataset.item);
          draw();
          if (fromKey) $('[data-item="' + selected.id + '"]').focus({ preventScroll: true });
          if (matchMedia('(max-width: 800px)').matches && panel.getBoundingClientRect().top < 0)
            panel.scrollIntoView({ block: 'start' });
        }),
    );
    if ($('#wear')) $('#wear').onclick = () => equip(false);
    if ($('#buy')) $('#buy').onclick = () => confirmTrade();
    if (celebrate) {
      burst($('.lookDisplay'));
      beep();
      toast(selected.name + ' dipakai!');
    }
  }
  function equip(pay) {
    const before = wallet().active.id;
    if (!selectLook(selected.id, pay)) {
      toast('Saldo belum cukup. Coba satu misi lagi.');
      draw();
      return;
    }
    draw(before !== selected.id);
    focusEl($('.buying a'));
  }
  function confirmTrade() {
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
  draw();
}

// js/play.js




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
      beep(ok);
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
      if (!ok) return;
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

// js/coach.js









// References point only at local questions. Never load markup from a backup.
const operations = { plus: 'Penjumlahan', minus: 'Pengurangan', times: 'Perkalian', divide: 'Pembagian' };
const levelNames = ['Pemanasan', 'Latihan', 'Tantangan'];
const historyKey = 'bk_coach_v1';
const skillGrade = (href, defaultGrade) => {
  const a = href.split('/');
  if (['misi', 'jelajah'].includes(a[0])) return Number(a[3]);
  if (['bab', 'kuis'].includes(a[0])) return Number(a[1]);
  return a[0] === 'main' ? 0 : defaultGrade;
};
const coachRef =
  /^(?:(?:misi|jelajah)\/[a-z-]+\/[012]\/\d|bab\/\d\/[a-z-]+\/\d{1,3}|main\/[a-z]+\/\d|kuis\/\d|ujian\/(?:STS|SAS|TKA)|plus|minus|times|divide|urutan)$/;
function sourceBank(href) {
  const [r, a, b, c] = href.split('/');
  if (!coachRef.test(href)) return [];
  if (r === 'bab') return MAPEL_MODUL[b]?.bab?.[+c]?.soal || [];
  if (r === 'kuis') return quizItems(+a);
  if (r === 'main') return preschool[a]?.[+b] || [];
  if (r === 'ujian') return examPacks()[UJIAN.findIndex((u) => u.kode === a)] || [];
  if (r === 'misi' || r === 'jelajah') {
    const p = lessonWorld(r === 'jelajah').stops.find((v) => v.id === a);
    if (!p) return [];
    const m = missions(p, +c)[+b];
    if (m.items) return m.items;
    return m.pairs.map(([left, right], i) => ({
      tanya: 'Mana pasangan yang tepat untuk “' + left + '”?',
      kunci: right,
      opsi: m.pairs.map((row) => row[1]),
      hint: 'Ingat pasangan dari misi ' + m.name + '.',
      langkah: [left + ' berpasangan dengan ' + right + '.'],
    }));
  }
  return [];
}
function identifySkill(meta, q) {
  if (meta.topic) return meta.topic;
  const t = q?.tanya || '';
  if (!/persamaan|aljabar|akar|pecahan|keliling|luas|volume|persen|pangkat|kuadrat|\/|%/i.test(t)) {
    if (/\d+\s*(?:x|×)\s*\d+|masing-masing berisi|^\d+\s*\+\s*\d+\s*\+/.test(t)) return 'times';
    if (/\d+\s*÷\s*\d+|dibagi rata|dibagikan rata/i.test(t)) return 'divide';
    if (/\d+\s*[−-]\s*\d+|yang tersisa|berapa sisa/i.test(t)) return 'minus';
    if (/\d+\s*\+\s*\d+|jumlah semua apel/i.test(t)) return 'plus';
  }
  return meta.href;
}
function topicTitle(id, title) {
  return (
    operations[id] || (id === 'urutan' ? 'Urutan bilangan' : title?.split(' · ').pop() || 'Latihan Koko')
  );
}
function logChoice(meta, q, index, ok, retry = false) {
  const id = identifySkill(meta, q),
    grade = meta.grade ?? skillGrade(meta.href, profile().kelas);
  if (!coachRef.test(id) || !Number.isInteger(grade) || grade < 0 || grade > 9) return;
  const list = read(historyKey, []),
    old = list.find((v) => v.id === id && v.grade === grade);
  const row = {
    id,
    grade,
    title: topicTitle(id, meta.sourceTitle || meta.title),
    tries: 0,
    correct: 0,
    mistakes: 0,
    recent: '',
    index: -1,
    ...old,
  };
  if (!retry) {
    row.tries++;
    row.correct += Number(ok);
    row.recent = (row.recent + (ok ? '1' : '0')).slice(-8);
  }
  if (!ok) {
    row.mistakes++;
    row.index = index;
  }
  if (!retry || !ok) write(historyKey, [row, ...list.filter((v) => v !== old)].slice(0, 240));
}
function validCoach(list) {
  return (
    Array.isArray(list) &&
    list.length <= 240 &&
    list.every(
      (v) =>
        v &&
        typeof v.id === 'string' &&
        coachRef.test(v.id) &&
        typeof v.title === 'string' &&
        v.title.length <= 300 &&
        Number.isInteger(v.grade) &&
        v.grade >= 0 &&
        v.grade <= 9 &&
        [v.tries, v.correct, v.mistakes].every((n) => Number.isSafeInteger(n) && n >= 0) &&
        v.correct <= v.tries &&
        typeof v.recent === 'string' &&
        /^[01]{0,8}$/.test(v.recent) &&
        Number.isInteger(v.index) &&
        v.index >= -1 &&
        v.index < 1000,
    )
  );
}
function mastery(row) {
  const last = row.recent.slice(-5);
  const yes = last.split('1').length - 1;
  if (last.endsWith('111') || (last.length === 5 && yes >= 4 && last.endsWith('1'))) return 2;
  return last.includes('0') && (yes / last.length < 0.7 || last.endsWith('0')) ? 0 : 1;
}
function needPractice(row) {
  const last = row.recent.slice(-5),
    wrong = last.split('0').length - 1;
  return mastery(row) === 2 ? -1 : wrong * 5 + (last.endsWith('0') ? 5 : 0) + Math.min(row.mistakes, 4);
}
function coachSummary(data) {
  const grade = data.bk_profil_v1?.kelas ?? 3;
  const rows = (data.bk_coach_v1 || []).filter((v) => v.grade === grade);
  if (!rows.length) return 'Belum ada riwayat jawaban';
  const top = rows.slice().sort((a, b) => needPractice(b) - needPractice(a))[0];
  return (
    (needPractice(top) > 0 ? 'Latih lagi · ' : 'Terakhir · ') +
    top.title +
    ' · ' +
    top.correct +
    '/' +
    top.tries +
    ' tepat'
  );
}
function nextSkill(grade) {
  const rows = read(historyKey, []).filter((v) => v.grade === grade);
  const weak = rows
    .filter((v) => needPractice(v) > 0)
    .sort((a, b) => needPractice(b) - needPractice(a))[0];
  if (weak) return weak;
  // One-time fallback for legacy report cards without answer history.
  if (!rows.length) {
    const older = Object.values(prog())
      .filter(
        (s) =>
          s.href &&
          coachRef.test(s.href) &&
          skillGrade(s.href, grade) === grade &&
          s.benar < s.total &&
          !rows.some((r) => r.id === s.href) &&
          sourceBank(s.href).length,
      )
      .sort((a, b) => a.benar / a.total - b.benar / b.total)[0];
    if (older && !rows.length)
      return {
        id: older.href,
        title: topicTitle(older.href, older.title),
        grade,
        recent: '0',
        legacy: true,
      };
  }
  const order = grade < 3 ? ['plus', 'minus', 'urutan'] : ['plus', 'minus', 'times', 'divide', 'urutan'];
  const options = order.map(
    (id) =>
      rows.find((v) => v.id === id) || {
        id,
        grade,
        title: topicTitle(id),
        recent: '',
        tries: 0,
        index: -1,
      },
  );
  return options.find((v) => !v.tries || mastery(v) < 2) || options.sort((a, b) => a.tries - b.tries)[0];
}
function practiceUrl(row) {
  return row.id === 'urutan' ? 'urutan' : 'latih/' + row.id;
}
function coachingCard() {
  const row = nextSkill(profile().kelas),
    again = row.recent.includes('0') && mastery(row) < 2;
  return `<a href="#/${practiceUrl(row)}" class="coachInvite">${img(worn())}<span><small>${again ? 'Saran Koko · Ayo coba lagi' : 'Saran Koko · Siap berlatih?'}</small><b>${esc(row.title)}</b></span>${ico('circle-play', 32)}</a>`;
}
function coachReport() {
  const grade = profile().kelas,
    rows = read(historyKey, []).filter((v) => v.grade === grade);
  return `<section class="coachReport">${coachingCard()}
  ${
    rows.length
      ? `<details class="guide"><summary>Perkembangan · ${label(grade)} ${ico('chevron-down')}</summary>
    <p>Jawaban tepat dihitung saat pertama memilih. Kesalahan saat mengulang ikut dicatat. Koko melihat lima soal terakhir tiap topik.</p>
    ${rows.map((r) => `<a href="#/${practiceUrl(r)}"><span>${esc(r.title)}<small>${r.correct}/${r.tries} tepat · ${r.mistakes} keliru</small></span><strong>${['Latih lagi', 'Berkembang', 'Lancar'][mastery(r)]}</strong>${ico('chevron-right', 17)}</a>`).join('')}</details>`
      : ''
  }</section>`;
}
function shuffleCards(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function mathTurn(id, grade, tier, index) {
  const roll = (n) => 1 + Math.floor(Math.random() * n);
  const max = [
    [5, 8, 10],
    [7, 10, 20],
    [15, 40, 99],
    [30, 99, 200],
    [80, 200, 500],
    [99, 500, 999],
  ][Math.min(5, grade)][tier];
  const small = roll(Math.max(2, Math.floor(max / 3))),
    big = small + roll(max - small);
  const multiplier = [3, 5, 7, 9, 10, 12][Math.min(5, Math.max(0, grade - 2 + tier))];
  let a, b, val, hint, how, op, text;
  if (id === 'plus') {
    a = big - small;
    b = small;
    val = big;
    op = '+';
    hint = 'Mulai dari ' + a + ', lalu maju ' + b + ' langkah.';
    how = 'Gabungkan kedua kelompok. Jumlahnya ' + val + '.';
    text = `Koko punya ${a} bintang. Ia mendapat ${b} lagi. Berapa semuanya?`;
  } else if (id === 'minus') {
    a = big;
    b = small;
    val = a - b;
    op = '−';
    hint = 'Mulai dari ' + a + ', lalu mundur ' + b + ' langkah.';
    how = `Cek dengan penjumlahan. ${val} + ${b} = ${a}.`;
    text = `Koko punya ${a} apel. Ia membagikan ${b} apel. Berapa sisanya?`;
  } else if (id === 'times') {
    a = roll(multiplier - 1) + 1;
    b = roll(multiplier) + (tier === 2 && grade > 4 ? 10 : 0);
    op = '×';
    val = a * b;
    hint = `Buat ${a} kelompok, masing-masing berisi ${b}.`;
    how = Array(a).fill(b).join(' + ') + ' = ' + val + '.';
    text = `Ada ${a} kotak. Tiap kotak berisi ${b} pensil. Berapa semua pensilnya?`;
  } else {
    b = roll(multiplier - 1) + 1;
    val = roll(multiplier) + (tier === 2 && grade > 4 ? 10 : 0);
    a = b * val;
    op = '÷';
    hint = `Bilangan berapa jika dikali ${b} hasilnya ${a}?`;
    how = `Cek dengan perkalian. ${val} × ${b} = ${a}.`;
    text = `Koko membagi ${a} kelereng sama rata ke ${b} kantong. Berapa isi tiap kantong?`;
  }
  const expr = a + ' ' + op + ' ' + b;
  const art =
    grade <= 1 && big <= 10 && (op === '+' || op === '−')
      ? `<div class="mathDots" aria-hidden="true">${Array.from({ length: big }, (_, j) => `<i class="${j >= (op === '+' ? a : val) ? (op === '+' ? 'bonus' : 'taken') : ''}">${ico('star', 24)}</i>`).join('')}</div>`
      : '';
  return {
    tanya: tier === 2 && index === 2 ? text : expr + ' = …',
    opsi: shuffleCards([val, val - 1, val + 1].map(String)),
    kunci: String(val),
    hint,
    art,
    langkah: [hint, expr + ' = ' + val + '.', how],
  };
}
function startCoach(requested) {
  const grade = profile().kelas,
    rows = read(historyKey, []),
    prev = rows.find((v) => v.id === requested && v.grade === grade);
  let row = prev || nextSkill(grade);
  if (
    Object.hasOwn(operations, requested) &&
    (grade >= 3 || ['plus', 'minus'].includes(requested)) &&
    !prev
  )
    row = { id: requested, title: topicTitle(requested), grade, recent: '', index: -1 };
  if (row.id === 'urutan') return orderGame();
  const id = row.id,
    isMath = Object.hasOwn(operations, id);
  const bank = sourceBank(id);
  if (!isMath && !bank.length)
    return page(
      'Pilih latihan',
      'Koko sudah menyiapkan latihan baru.',
      link('latih/plus', 'Penjumlahan'),
    );
  const tier = settings().level === 'easy' ? 0 : settings().level === 'hard' ? 2 : mastery(row);
  const first = row.index >= 0 && row.index < bank.length ? row.index : 0;
  const count = isMath ? 3 : Math.min(tier === 2 ? 5 : 3, bank.length);
  const items = [],
    seen = new Set();
  for (let j = 0; j < count; j++) {
    if (isMath) {
      let question;
      for (let tries = 0; tries < 30; tries++) {
        question = mathTurn(id, grade, tier, j);
        const signature = question.langkah[1];
        if (!seen.has(signature)) {
          seen.add(signature);
          break;
        }
      }
      items.push(question);
    } else {
      const src = (first + (tier === 2 ? -j : j) + bank.length) % bank.length,
        q = bank[src];
      const opsi = shuffleCards(q.opsi);
      if (tier === 0 && opsi.length > 2)
        opsi.splice(
          opsi.findIndex((o) => o !== q.kunci),
          1,
        );
      items.push({ ...q, opsi, sourceIndex: src });
    }
  }
  const title = topicTitle(id, row.title);
  const meta = {
    key: 'A-' + grade + '-' + id.replaceAll('/', '-') + '-' + tier,
    title: 'Koko · ' + title + ' · ' + levelNames[tier],
    sourceTitle: title,
    topic: id,
    grade,
    href: 'latih/' + id,
    tier,
  };
  const again = row.recent.includes('0') && mastery(row) < 2;
  const strong = rows.find((v) => v.id !== row.id && mastery(v) === 2 && Object.hasOwn(operations, v.id));
  const why =
    strong && again
      ? 'Kamu sudah lancar ' +
        strong.title.toLowerCase() +
        '. Sekarang kita latih ' +
        title.toLowerCase() +
        ', ya!'
      : row.legacy
        ? 'Kita coba lagi bagian yang belum sempurna di rapormu.'
        : again
          ? 'Bagian ini sempat membuatmu ragu. Kita coba pelan-pelan, ya.'
          : mastery(row) === 2
            ? 'Kamu sudah lancar. Yuk, coba tantangan baru!'
            : 'Yuk, tunjukkan caramu menjawab!';
  page(
    title,
    '',
    `<div class="coachBubble">${kokoFace('curious')}<div><b>${levelNames[tier]} · ${count} soal</b><p>${esc(why)}</p></div></div><article id="coachPanel" class="workspace sheet"></article>`,
    back('progres', 'Progres'),
    'narrow',
  );
  const el = $('#coachPanel'),
    state = session();
  training(el, items, meta, state, () => {
    const st = state.result;
    el.innerHTML = `<div class="result">${kokoFace(st.stars === 3 ? 'proud' : 'support', 88)}<h2 tabindex="-1">${st.stars === 3 ? 'Hebat, kamu bisa!' : 'Terima kasih sudah mencoba!'}</h2>${stars(st.stars)}
    <p>${st.benar} dari ${st.total} tepat di pilihan pertama.</p>${rewardSummary(st.added)}
    <div class="actions"><button class="btn soft" id="repeatCoach">${ico('rotate-ccw')}Latih lagi</button>${link('progres', 'Lihat progres', 'trophy')}</div></div>
    ${coachingCard()}`;
    $('#repeatCoach').onclick = () => startCoach(id);
    const suggestion = $('.coachInvite', el);
    suggestion.onclick = (e) => {
      if (suggestion.hash === location.hash) {
        e.preventDefault();
        router();
      }
    };
    focusEl($('h2', el));
    if (st.stars === 3) burst($('.result', el));
  });
}

// js/family.js





// Version 1 keeps its original keys until a family is set up. A single document
// then commits each profile change together with the ID to which it belongs.
const familyKey = 'bk_family_v2';
const childKeys = [
  'bk_profil_v1',
  'bk_options_v2',
  'bk_progres_v1',
  'bk_galaksi_v1',
  'bk_last',
  'bk_coach_v1',
];
let familyData;
function getFamily() {
  if (!familyData) familyData = rawRead(familyKey, null);
  return familyData;
}
function buildMasterSlot() {
  const allProg = {}, best = {}, bought = { orbit: 0 };
  for (const item of looks.slice(1)) bought[item.id] = item.cost;
  for (let n = 0; n <= 9; n++) {
    for (const p of planets) {
      for (const m of missions(p, n)) {
        const total = m.items?.length || m.pairs?.length || 3;
        allProg[m.key] = { stars: 3, best: total, total, ts: Date.now() };
        best[m.key] = 3;
      }
    }
  }
  // Semua 10 jenjang x 15 misi = bintang penuh; saldo tetap melimpah setelah semua 6 kostum terbuka
  return {
    id: 'master-koko',
    data: {
      bk_profil_v1: { nama: 'Master Koko', kelas: 3 },
      bk_options_v2: { level: 'auto', vibrate: true, liteMode: false, focusMode: false, still: false },
      bk_progres_v1: allProg,
      bk_galaksi_v1: { best, bought, active: 'surya' },
      bk_last: null,
      bk_coach_v1: null,
    },
  };
}
function ensureMasterProfile() {
  const f = getFamily();
  if (f && f.children.some((c) => c.id === 'master-koko')) return;
  const baseSlots = f ? f.children : [
    { id: 'awal', data: Object.fromEntries(childKeys.map((k) => [k, rawRead(k, null)])) },
  ];
  const next = {
    ...(f || {}),
    active: f?.active || 'awal',
    children: [...baseSlots, buildMasterSlot()],
  };
  saveFamily(next);
}
function familySlots() {
  return (
    getFamily()?.children || [
      { id: 'awal', data: Object.fromEntries(childKeys.map((k) => [k, rawRead(k, null)])) },
    ]
  );
}
function activeSlot() {
  return getFamily()?.children.find((c) => c.id === getFamily().active);
}
function saveFamily(next) {
  if (!rawWrite(familyKey, next)) return false;
  familyData = next;
  return true;
}
function writeChild(key, value) {
  const f = getFamily();
  return saveFamily({
    ...f,
    children: f.children.map((c) =>
      c.id === f.active ? { ...c, data: { ...c.data, [key]: value } } : c,
    ),
  });
}
function childName(slot, i) {
  return slot.data.bk_profil_v1?.nama || 'Penjelajah ' + (i + 1);
}
function slotLook(slot) {
  return looks.find((l) => l.id === slot.data.bk_galaksi_v1?.active) || looks[0];
}
function slotBalance(slot) {
  const bag = slot.data.bk_galaksi_v1;
  const sum = (vals) => Object.values(vals || {}).reduce((n, v) => n + Number(v || 0), 0);
  return Math.max(0, sum(bag?.best) - sum(bag?.bought));
}
const protectedFamily = () => !!getFamily()?.guard;
const familyDialog = () => $('#familyDialog');
function closeFamily() {
  familyDialog()?.close();
}
function familyPanel(title, markup, wide = false, boot = false) {
  const d = familyDialog();
  d.className = wide ? 'familyWide' : '';
  d.dataset.boot = String(boot);
  d.innerHTML =
    `<div class="row familyHead"><h2 id="familyTitle">${title}</h2>${boot ? '' : `<button id="xFamily" class="round" aria-label="Tutup">${ico('x')}</button>`}</div>` +
    markup;
  if ($('#xFamily')) $('#xFamily').onclick = closeFamily;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
  d.setAttribute('aria-modal', 'true');
  d.querySelector('input[autofocus],button[autofocus]')?.focus({ preventScroll: true });
}
function showChildren(boot = false) {
  stopVoice();
  const slots = familySlots();
  familyPanel(
    'Siapa yang belajar?',
    `<div class="kidGrid">${slots
      .map((s, i) => {
        const look = slotLook(s),
          chosen = s.id === (getFamily()?.active || 'awal');
        return `<button class="kidPick" data-switch="${s.id}" data-look="${look.id}" aria-pressed="${chosen}">
    <span class="kidSky galaxyStage" data-look="${look.id}">${img(worn(look))}${chosen ? ico('circle-check', 24) : ''}</span>
    <b>${esc(childName(s, i))}</b><small>${label(s.data.bk_profil_v1?.kelas ?? 3)}</small>
    <span class="kidStars">${img('bintang')} ${slotBalance(s)}</span></button>`;
      })
      .join('')}</div>
  <div class="familyLinks"><button class="btn soft" id="newChild">${ico('plus')}Tambah profil</button>
  <button class="textBtn" id="familyManager">${ico('lock', 19)}Area Orang Tua</button></div>`,
    true,
    boot,
  );
  $$('[data-switch]').forEach((b) => (b.onclick = () => switchChild(b.dataset.switch)));
  $('#newChild').onclick = () => parentGate(() => editChild(), boot);
  $('#familyManager').onclick = () => parentGate(managerPanel, boot);
}
function switchChild(id, reset = false) {
  const f = getFamily(),
    changed = f && id !== f.active;
  if (changed) {
    if (!f.children.some((c) => c.id === id)) return;
    if (!saveFamily({ ...f, active: id })) return;
  }
  closeFamily();
  if (!changed && !reset && familyDialog().dataset.boot !== 'true') return;
  stopExam();
  stopVoice();
  window.dispatchEvent(new Event('bk-change'));
  if (location.hash !== '#/') history.replaceState(null, '', '#/');
  router();
  if (changed || reset || familyDialog().dataset.boot === 'true') welcomeKoko();
}
function randomHex(bytes) {
  return Array.from(crypto.getRandomValues(new Uint8Array(bytes)), (b) =>
    b.toString(16).padStart(2, '0'),
  ).join('');
}
async function pinDigest(pin, salt) {
  const encode = (s) => new TextEncoder().encode(s);
  const key = await crypto.subtle.importKey('raw', encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: encode(salt), iterations: 600000, hash: 'SHA-256' },
    key,
    256,
  );
  return Array.from(new Uint8Array(bits), (v) => v.toString(16).padStart(2, '0')).join('');
}
function parentGate(action, boot = false, change = false) {
  let old = getFamily()?.guard;
  const setup = change || !old;
  const field = (id, label) =>
    `<label>${label}<input id="${id}" type="password" inputmode="numeric" minlength="4" maxlength="6" required pattern="[0-9]{4,6}" autocomplete="off"></label>`;
  familyPanel(
    setup ? (change ? 'Ganti PIN' : 'Buat PIN orang tua') : 'Area Orang Tua',
    `<form class="kidForm" id="pinGate">
     <p>${setup ? 'Orang tua, buat PIN 4–6 angka untuk melindungi profil dan rapor. Catat PIN di tempat aman. PIN tidak ikut dicadangkan dan tidak dapat diminta lewat email.' : 'Masukkan PIN orang tua untuk melanjutkan.'}</p>
     ${field('parentPin', setup ? 'PIN baru' : 'PIN orang tua')}${setup ? field('repeatPin', 'Ulangi PIN baru') : ''}
     <p role="alert" class="familyError"></p>
     <div class="actions"><button type="button" class="btn soft" id="pinCancel">Batal</button><button type="submit" class="btn primary">${setup ? 'Simpan PIN' : 'Lanjut'}</button></div></form>`,
    false,
    boot,
  );
  $('#pinCancel').onclick = () => (boot ? showChildren(true) : closeFamily());
  $('#pinGate').onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget,
      err = $('.familyError', form),
      btn = $('[type=submit]', form);
    if (btn.disabled) return;
    const pin = $('#parentPin').value;
    if (setup && pin !== $('#repeatPin').value) {
      err.textContent = 'Kedua PIN belum sama.';
      return;
    }
    if (!setup && old.until > Date.now()) {
      err.textContent = 'Coba lagi dalam ' + Math.ceil((old.until - Date.now()) / 1000) + ' detik.';
      return;
    }
    btn.disabled = true;
    err.textContent = 'Sebentar…';
    try {
      const salt = setup ? randomHex(16) : old.salt;
      const hash = await pinDigest(pin, salt);
      if (!form.isConnected || !familyDialog().open) return;
      if (!setup && hash !== old.hash) {
        const fails = (old.fails || 0) + 1,
          limit = fails >= 5;
        old = { ...old, fails: limit ? 0 : fails, until: limit ? Date.now() + 30000 : 0 };
        saveFamily({ ...getFamily(), guard: old });
        err.textContent = limit ? 'Tunggu 30 detik sebelum mencoba lagi.' : 'PIN belum cocok. Coba lagi.';
        $('#parentPin').value = '';
        return;
      }
      const initial = !getFamily();
      const f = getFamily() || { active: 'awal', children: familySlots() };
      if (!saveFamily({ ...f, guard: { salt, hash } })) {
        err.textContent = 'Tidak bisa menyimpan PIN di perangkat ini.';
        return;
      }
      if (initial) for (const k of childKeys) rawWrite(k, null);
      action();
    } catch (ex) {
      err.textContent = 'PIN belum bisa diproses. Periksa penyimpanan dan gunakan aplikasi terbaru.';
    } finally {
      btn.disabled = false;
    }
  };
}
function guardAction(fn) {
  if (!protectedFamily()) return fn();
  parentGate(() => {
    closeFamily();
    fn();
  });
}
function managerPanel() {
  const f = getFamily();
  familyPanel(
    'Area Orang Tua',
    `<p>Pilih anak untuk mengubah nama, kelas, atau tingkat latihan. Hapus profil juga tersedia jika ada lebih dari satu anak.</p>
  <div class="manageKids">${f.children
    .map((s, i) => {
      const rec = Object.values(s.data.bk_progres_v1 || {});
      return `<button data-manage="${s.id}">${img(worn(slotLook(s)))}<span><b>${esc(childName(s, i))}</b><small>${label(s.data.bk_profil_v1?.kelas ?? 3)} · ${rec.length} hasil · ${rec.reduce((n, r) => n + r.stars, 0)} bintang rapor</small><small>${esc(coachSummary(s.data))}</small></span>${ico('pencil-line', 19)}</button>`;
    })
    .join('')}</div>
  <div class="familyLinks"><button id="addChild" class="btn primary">${ico('plus')}Tambah profil</button><button id="changePin" class="textBtn">${ico('lock', 18)}Ganti PIN</button></div>
  <p class="managerNote">Untuk mencadangkan atau memulihkan satu profil, pilih anak lalu buka Profil. Tutup menu ini untuk mengunci kembali.</p>`,
    true,
  );
  $('#addChild').onclick = () => editChild();
  $('#changePin').onclick = () => parentGate(managerPanel, false, true);
  $$('[data-manage]').forEach((b) => (b.onclick = () => editChild(b.dataset.manage)));
}
function editChild(id) {
  const f = getFamily(),
    slot = f.children.find((x) => x.id === id),
    p = slot?.data.bk_profil_v1 || {},
    s = slot?.data.bk_options_v2 || {};
  familyPanel(
    slot ? 'Atur profil' : 'Tambah profil',
    `<form class="kidForm" id="editKid">
    <label>Nama panggilan<input required id="kidName" maxlength="24" value="${esc(p.nama || '')}" autocomplete="off"></label>
    <label>Kelas pilihan<select id="kidGrade">${$('#grade').innerHTML}</select></label>
    <label>Tingkat latihan Koko<select id="kidLevel">${levelOptions()}</select></label>
    <p>Otomatis mengikuti hasil belajar. Pilih Santai untuk lebih banyak bantuan, atau Tantangan untuk soal yang lebih sulit.</p>
    <p role="alert" class="familyError"></p>
    <div class="actions"><button id="kidCancel" type="button" class="btn soft">Kembali</button><button class="btn primary" type="submit">${slot ? 'Simpan' : 'Mulai belajar'}</button></div>
    ${slot && f.children.length > 1 ? `<button class="eraseKid textBtn" type="button" id="removeChild">${ico('trash-2', 18)}Hapus profil ini</button>` : ''}</form>`,
  );
  $('#kidGrade').value = p.kelas ?? 3;
  $('#kidLevel').value = s.level || 'auto';
  $('#kidCancel').onclick = managerPanel;
  $('#editKid').onsubmit = (e) => {
    e.preventDefault();
    const nama = $('#kidName').value.trim(),
      kelas = Number($('#kidGrade').value),
      level = $('#kidLevel').value;
    if (
      !nama ||
      f.children.some(
        (c) => c.id !== id && c.data.bk_profil_v1?.nama?.toLowerCase() === nama.toLowerCase(),
      )
    ) {
      $('.familyError').textContent = 'Gunakan nama panggilan yang berbeda.';
      return;
    }
    const child = {
      id: id || randomHex(10),
      data: { ...slot?.data, bk_profil_v1: { nama, kelas }, bk_options_v2: { ...s, level } },
    };
    if (
      !saveFamily({
        ...f,
        children: slot ? f.children.map((c) => (c.id === id ? child : c)) : [...f.children, child],
      })
    )
      return;
    if (slot && f.active !== id) managerPanel();
    else switchChild(child.id, true);
  };
  if ($('#removeChild'))
    $('#removeChild').onclick = () => {
      const name = childName(slot, f.children.indexOf(slot));
      familyPanel(
        'Hapus profil?',
        `<p>Semua nilai, saldo, riwayat latihan dan kostum <b>${esc(name)}</b> di perangkat ini akan terhapus. Simpan cadangan jika masih diperlukan.</p><div class="actions"><button id="keepKid" class="btn soft" autofocus>Batal</button><button id="eraseKid" class="btn dangerBtn">Hapus permanen</button></div>`,
      );
      $('#keepKid').onclick = managerPanel;
      $('#eraseKid').onclick = () => {
        const children = f.children.filter((c) => c.id !== id);
        if (!saveFamily({ ...f, children, active: f.active === id ? children[0].id : f.active })) return;
        switchChild(getFamily().active, true);
      };
    };
}
function levelOptions() {
  return '<option value="auto">Otomatis</option><option value="easy">Santai</option><option value="hard">Tantangan</option>';
}
function bindFamily() {
  document.body.insertAdjacentHTML(
    'beforeend',
    '<dialog id="familyDialog" aria-labelledby="familyTitle"></dialog>',
  );
  familyDialog().onclose = () => {
    if (!familyDialog().open) familyDialog().replaceChildren();
  };
  familyDialog().oncancel = (e) => {
    if (familyDialog().dataset.boot === 'true') {
      e.preventDefault();
      showChildren(true);
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && familyDialog().open && $('#pinGate, #editKid, #changePin, #eraseKid'))
      closeFamily();
  });
  $('#chooseChild').onclick = () => {
    $('#profil').close();
    showChildren();
  };
  $('#openParent').onclick = () => {
    $('#profil').close();
    parentGate(managerPanel);
  };
  $('#difficulty').innerHTML = levelOptions();
  $('#kidHome').onclick = () => {
    $('#profil').close();
    location.hash = '#/progres';
  };
  ensureMasterProfile();
  const realChildren = familySlots().filter((c) => c.id !== 'master-koko');
  if (realChildren.length > 1) showChildren(true);
  else if (window.KokoDevice) welcomeKoko();
}

// js/transfer.js



// Data ekspor hanya memuat kemajuan belajar, bukan isi aplikasi atau data lain di perangkat.
function collectLearning() {
  const state = wallet();
  return {
    format: 'bintang-kelas',
    version: 2,
    history: read(historyKey, []),
    profile: profile(),
    options: settings(),
    scores: prog(),
    bag: { active: state.active.id, best: state.best, bought: state.bought },
    last: read('bk_last', null),
  };
}
function mergeLearning(raw) {
  const assert = (ok) => {
    if (!ok) throw Error('Cadangan tidak cocok. Gunakan berkas JSON dari Bintang Kelas.');
  };
  const obj = (o) => o && typeof o === 'object' && !Array.isArray(o);
  const whole = (n, limit) => Number.isSafeInteger(n) && n >= 0 && n <= limit;
  const keyOk = (k) =>
    /^(?:K[0-9]-[a-z-]+-[0-9]+|(?:N|G|A)-[A-Za-z0-9-]{1,64}|PAUD-[a-z0-9-]+|kuis-[0-9]|ujian-[A-Za-z0-9-]+)$/.test(
      k,
    );
  assert(obj(raw) && raw.format === 'bintang-kelas' && [1, 2].includes(raw.version));
  const { profile: who, options, scores, bag, last } = raw;
  assert(obj(who) && typeof who.nama === 'string' && who.nama.length <= 50 && whole(who.kelas, 9));
  assert(obj(options) && obj(scores) && obj(bag) && obj(bag.best) && obj(bag.bought));
  const own = collectLearning(),
    merged = { ...own.scores },
    best = { ...own.bag.best },
    bought = { ...own.bag.bought };
  for (const [key, r] of Object.entries(scores)) {
    assert(
      keyOk(key) &&
        obj(r) &&
        whole(r.total, 1000) &&
        r.total > 0 &&
        whole(r.benar, r.total) &&
        whole(r.stars, 3),
    );
    const rec = {
      total: r.total,
      benar: r.benar,
      stars: r.stars,
      ts: whole(r.ts, 8640000000000000) ? r.ts : 0,
    };
    if (r.title !== undefined) {
      assert(typeof r.title === 'string' && r.title.length <= 300);
      rec.title = r.title;
    }
    if (r.href !== undefined) {
      assert(
        typeof r.href === 'string' &&
          /^(?:urutan|(?:bab|main|kuis|ujian|misi|jelajah|latih)\/[a-zA-Z0-9/-]{1,120})$/.test(r.href),
      );
      rec.href = r.href;
    }
    if (!merged[key] || rec.benar / rec.total > merged[key].benar / merged[key].total) merged[key] = rec;
    best[key] = Math.max(best[key] || 0, r.stars);
  }
  for (const [key, n] of Object.entries(bag.best)) {
    assert(keyOk(key) && whole(n, 3));
    best[key] = Math.max(best[key] || 0, n);
  }
  for (const [id, n] of Object.entries(bag.bought)) {
    assert(looks.some((l) => l.id === id && l.cost === n));
    bought[id] = n;
  }
  assert(Object.hasOwn(bought, bag.active) && typeof bag.active === 'string');
  const sum = (d) => Object.values(d).reduce((a, b) => a + b, 0);
  if (sum(bought) > sum(best))
    throw Error(
      'Dua koleksi memakai bintang yang sama. Pulihkan pada profil kosong agar saldo tetap benar.',
    );
  const history = own.history.slice();
  if (raw.version === 2) {
    assert(validCoach(raw.history));
    for (const entry of raw.history) {
      const i = history.findIndex((r) => r.id === entry.id && r.grade === entry.grade);
      const { id, grade, title, tries, correct, mistakes, recent, index } = entry;
      const row = { id, grade, title, tries, correct, mistakes, recent, index };
      if (i < 0) history.push(row);
      else if (tries > history[i].tries) history[i] = row;
    }
  }
  const data = {
    bk_coach_v1: history.slice(0, 240),
    bk_progres_v1: merged,
    bk_galaksi_v1: { best, bought, active: bag.active },
    bk_profil_v1: { nama: who.nama, kelas: who.kelas },
    bk_options_v2: {
      sound: options.sound === true,
      vibrate: options.vibrate !== false,
      lite: !!options.lite,
      level: ['auto', 'easy', 'hard'].includes(options.level) ? options.level : 'auto',
      still: options.still === true,
      focus: options.focus === true,
    },
  };
  if (last != null) {
    assert(
      obj(last) &&
        typeof last.href === 'string' &&
        /^#\/(bab|main)\/[a-z0-9/-]+$/.test(last.href) &&
        typeof last.title === 'string' &&
        last.title.length <= 300,
    );
    data.bk_last = { href: last.href, title: last.title };
  }
  return data;
}
function authorizeRestore() {
  return new Promise((resolve) => {
    parentGate(() => {
      resolve(true);
      closeFamily();
    });
    familyDialog().addEventListener('close', () => resolve(false), { once: true });
  });
}
function bindTransfer() {
  const field = $('#loadBackup'),
    status = $('#backupResult');
  $('#saveBackup').onclick = () =>
    guardAction(async () => {
      status.textContent = '';
      try {
        const data = JSON.stringify(collectLearning());
        if (window.KokoDevice) {
          await window.KokoDevice.save(data);
        } else {
          const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
          const a = document.createElement('a');
          a.href = url;
          a.download = 'Bintang-Kelas-' + new Date().toISOString().slice(0, 10) + '.json';
          document.body.append(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 30000);
        }
        status.textContent = 'Cadangan dibuat. Simpan di tempat pribadi.';
      } catch (e) {
        status.textContent =
          e.code === 'CANCEL' ? 'Penyimpanan dibatalkan.' : 'Cadangan belum tersimpan. Coba lagi.';
      }
    });
  $('#chooseBackup').onclick = () => field.click();
  field.onchange = async () => {
    const file = field.files?.[0];
    field.value = '';
    if (!file) return;
    status.textContent = '';
    try {
      if (file.size > 1048576) throw Error('Ukuran cadangan terlalu besar.');
      let raw;
      try {
        raw = JSON.parse(await file.text());
      } catch {
        throw Error('Berkas tidak dapat dibaca. Gunakan cadangan JSON.');
      }
      const who = getFamily()?.active;
      if (protectedFamily() && !(await authorizeRestore())) return;
      if (getFamily()?.active !== who || !$('#profil').open) return;
      const data = mergeLearning(raw);
      if (
        data.bk_profil_v1.nama &&
        getFamily()?.children.some(
          (c) =>
            c.id !== who &&
            c.data.bk_profil_v1?.nama?.toLowerCase() === data.bk_profil_v1.nama.toLowerCase(),
        )
      )
        throw Error(
          'Cadangan ini memakai nama profil lain. Pilih profil anak yang sesuai sebelum memulihkan.',
        );
      if (
        !confirm(
          'Profil saat ini adalah ' +
            (profile().nama || 'Penjelajah') +
            '. Pulihkan cadangan ' +
            (data.bk_profil_v1.nama || 'Bintang Kelas') +
            ' dengan ' +
            Object.keys(raw.scores).length +
            ' hasil? Nilai terbaik dan kostum digabung. Nama, kelas, kostum aktif, dan pengaturan akan mengikuti cadangan.',
        )
      )
        return;
      let saved = true;
      const f = getFamily();
      if (f)
        saved = saveFamily({
          ...f,
          children: f.children.map((c) => (c.id === who ? { ...c, data: { ...c.data, ...data } } : c)),
        });
      else for (const [key, value] of Object.entries(data)) saved = write(key, value) && saved;
      await window.KokoDevice?.flush();
      $('#profil').close();
      window.dispatchEvent(new Event('bk-change'));
      if (location.hash === '#/') window.dispatchEvent(new Event('hashchange'));
      else location.hash = '#/';
      toast(
        saved
          ? 'Cadangan dipulihkan. Lihat hasil di Progres.'
          : 'Data sementara. Penyimpanan perangkat dibatasi.',
      );
    } catch (error) {
      status.textContent = error.message || 'Cadangan gagal dibaca.';
    }
  };
}

// js/app.js











const nav = [
  ['', 'orbit', 'Galaksi'],
  ['kelas', 'book-open', 'Kelas'],
  ['lab', 'flask-conical', 'Lab'],
  ['progres', 'trophy', 'Progres'],
  ['kostum', 'shirt', 'Kostum'],
];
const navLinks = (items) =>
  items
    .map(([route, icon, text]) => `<a href="#/${route}" data-nav="${route}">${ico(icon, 20)}${text}</a>`)
    .join('');
$('#nav').innerHTML = navLinks(nav);
$('#mobileNav').innerHTML =
  navLinks([
    ...nav,
    ['latih', 'sparkles', 'Saran Koko'],
    ['urutan', 'rocket', 'Jalur angka'],
    ['kuis', 'play', 'Kuis cepat'],
    ['ujian', 'list-checks', 'Latihan ujian'],
    ['bantuan', 'circle-help', 'Bantuan'],
    ['privasi', 'lock', 'Privasi'],
  ]) + `<button id="mobileProfile">${ico('user-round')} Profil dan mode fokus</button>`;
$('#grade').innerHTML = Array.from(
  { length: 10 },
  (_, i) => `<option value="${i}">${label(i)}</option>`,
).join('');
$$('[data-close]').forEach((b) => {
  b.innerHTML = ico('x');
  b.onclick = () => b.closest('dialog').close();
});
$$('dialog').forEach(
  (d) =>
    (d.onclick = (e) => {
      if (e.target === d) {
        const r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
          d.close();
      }
    }),
);
$('#mobileNav').onclick = () => $('#menu').close();
$('#mobileProfile').onclick = () => {
  $('#menu').close();
  openProfile();
};
$('.skip').onclick = (e) => {
  e.preventDefault();
  app.focus();
};
function openProfile() {
  $('#name').setCustomValidity('');
  $('#name').oninput = () => $('#name').setCustomValidity('');
  $('#backupResult').textContent = '';
  $('#copyPanel').open = false;
  const p = profile(),
    s = settings();
  $('#name').value = p.nama || '';
  $('#grade').value = p.kelas ?? 3;
  $('#focusMode').checked = !!s.focus;
  $('#still').checked = !!s.still;
  $('#vibrate').checked = s.vibrate !== false;
  $('#liteMode').checked = !!s.lite;
  $('#difficulty').value = s.level || 'auto';
  $('#activeKid').innerHTML = img(worn()) + '<strong>' + esc(p.nama || 'Penjelajah') + '</strong>';
  $('#profil').showModal();
  $('#profil').scrollTop = 0;
}
function toggleSound() {
  const s = settings();
  s.sound = !s.sound;
  write('bk_options_v2', s);
  controls();
  $('#sound').focus({ preventScroll: true });
  if (s.sound) beep();
  else stopVoice();
  toast(s.sound ? 'Efek suara aktif' : 'Efek suara mati');
}
const iconButton = (id, icon, title) =>
  `<button class="round" id="${id}" aria-label="${title}" title="${title}">${ico(icon, 21)}</button>`;
function controls() {
  mobileDock();
  const routeWorld = journey();
  $$('[data-nav=""]').forEach(
    (a) => (a.innerHTML = ico(routeWorld.icon, 20) + (routeWorld.id === 'orbit' ? 'Galaksi' : 'Peta')),
  );
  const { sound } = settings(),
    fs = document.fullscreenElement;
  $('#controls').innerHTML =
    `<a href="#/kostum" class="purse" title="Saldo bintang · Buka kostum" aria-label="Saldo ${wallet().balance} bintang, buka koleksi kostum">${img('bintang')}<span data-balance>${wallet().balance}</span></a>` +
    iconButton(
      'sound',
      sound ? 'volume-2' : 'volume-x',
      sound ? 'Matikan efek suara' : 'Nyalakan efek suara',
    ) +
    (document.fullscreenEnabled
      ? iconButton('full', fs ? 'minimize' : 'maximize', fs ? 'Keluar dari layar penuh' : 'Layar penuh')
      : '') +
    `<button id="profile" title="Profil dan mode fokus" aria-label="Profil dan mode fokus">${koko('mini', 34)}<span>${esc(profile().nama || 'Profil')}</span>${ico('chevron-down', 16)}</button>` +
    iconButton('hamburger', 'menu', 'Buka menu');
  $('#sound').onclick = toggleSound;
  if ($('#full'))
    $('#full').onclick = async () => {
      try {
        await (document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen());
      } catch {
        toast('Layar penuh belum tersedia.');
      }
    };
  $('#profile').onclick = openProfile;
  $('#hamburger').onclick = () => $('#menu').showModal();
}
document.addEventListener('fullscreenchange', controls);
$('#profileForm').onsubmit = (e) => {
  e.preventDefault();
  const oldGrade = profile().kelas;
  const nama = $('#name').value.trim();
  if (
    nama &&
    getFamily()?.children.some(
      (c) =>
        c.id !== getFamily().active && c.data.bk_profil_v1?.nama?.toLowerCase() === nama.toLowerCase(),
    )
  ) {
    $('#name').setCustomValidity('Nama ini sudah dipakai profil lain. Pilih nama berbeda.');
    $('#name').reportValidity();
    return;
  }
  const authorise =
    $('#name').value.trim() !== profile().nama ||
    Number($('#grade').value) !== oldGrade ||
    $('#difficulty').value !== (settings().level || 'auto');
  const submit = () => {
    const a = write('bk_profil_v1', { nama: $('#name').value.trim(), kelas: Number($('#grade').value) });
    const b = write('bk_options_v2', {
      ...settings(),
      level: $('#difficulty').value,
      lite: $('#liteMode').checked,
      vibrate: $('#vibrate').checked,
      focus: $('#focusMode').checked,
      still: $('#still').checked,
    });
    $('#profil').close();
    applySettings();
    controls();
    if (a && b) toast('Profil tersimpan di perangkat ini.');
    if ($('.universe') || $('.planetView')) router();
    else if (
      location.hash.startsWith('#/kuis') &&
      (Number($('#grade').value) !== oldGrade || location.hash.split('/')[2])
    ) {
      if (location.hash !== '#/kuis') location.hash = '#/kuis';
      else quick();
    } else if (
      location.hash.startsWith('#/latih') ||
      location.hash.startsWith('#/urutan') ||
      location.hash.startsWith('#/progres')
    )
      router();
  };
  if (authorise) guardAction(submit);
  else submit();
};

const levels = [
  ['abc', 'PAUD & TK', 'Usia 3–6 tahun', '0', 'peach'],
  ['tas', 'Sekolah Dasar', 'Kelas 1–6', 'sd', 'blue'],
  ['teropong', 'SMP', 'Kelas 7–9', 'smp', 'lilac'],
];
function levelLinks() {
  return `<div class="levels">${levels.map(([pic, title, sub, path, tone]) => `<a href="#/kelas/${path}" class="level ${tone}">${img(pic)}<span><b>${title}</b><small>${sub}</small></span><i>${ico('arrow-right', 22)}</i></a>`).join('')}</div>`;
}

app.addEventListener('click', (event) => {
  const apple = event.target.closest('.buah');
  if (apple) {
    apple.setAttribute('aria-pressed', apple.getAttribute('aria-pressed') !== 'true');
    beep();
  }
});
function home() {
  const last = read('bk_last', null);
  const resume = last && /^#\/(bab|main)\/[a-z0-9/-]+$/.test(last.href);
  mapHome(` <div class="wrap homeBody">
  <div class="coachPair">${coachingCard()}${gameInvite()}</div><section class="levelBlock">
   <div class="row"><h2>Pilih jenjangmu<span class="titleRays">${rays}</span></h2><a href="#/kelas" class="more">Lihat semua kelas ${ico('arrow-right', 19)}</a></div>
   ${levelLinks()}
  </section>
  ${resume ? `<a class="resume" href="${esc(last.href)}">${koko()}<span><small>Lanjutkan belajar</small><strong>${esc(last.title)}</strong></span>${ico('arrow-right')}</a>` : ''}
  <section class="extras">
   <h2>Yuk, coba juga!</h2>
   <div class="activities">${[
     [buddy(), 'kuis', 'Kuis cepat', 'Jawab tiga soal bersama Koko.'],
     ['kimia', 'lab', 'Lab interaktif', 'Geser Bulan dan buat gerhana.'],
     ['piala', 'ujian', 'Latihan ujian', 'Coba soal SD dan SMP.'],
   ]
     .map(
       ([pic, h, t, d]) =>
         `<a class="${h === 'kuis' ? 'clear' : ''}" href="#/${h}">${img(pic)}<span><b>${t}</b><small>${d}</small></span>${ico('chevron-right')}</a>`,
     )
     .join('')}</div>
  </section>
  <details class="guide"><summary>${ico('circle-help')} Untuk orang tua dan pendamping ${ico('chevron-down')}</summary><p>Mulai dari jenjang anak. Dampingi saat mencoba satu soal, lalu ajak anak bercerita tentang cara ia menemukan jawabannya. Di menu Profil, pilih mode fokus untuk mengurangi hiasan.</p><a href="#/fitur" class="more">Baca panduan belajar ${ico('arrow-right', 18)}</a></details>
 </div>`);
}
function gameInvite() {
  return `<a class="coachInvite playInvite" href="#/urutan">${img('roket')}<span><small>Permainan sentuh</small><b>Jalur angka</b></span>${ico('circle-play', 32)}</a>`;
}
function gallery(sub) {
  page(
    'Lab interaktif',
    'Coba geser, susun, dan amati apa yang berubah.',
    `<div class="coachPair">${gameInvite()}${coachingCard()}</div><div class="labs">${LAB_LIST.map((l) => `<article class="sheet lab" id="lab-${l.id}"></article>`).join('')}</div>`,
  );
  mountGerhanaLab($('#lab-gerhana'));
  mountPecahanLab($('#lab-pecahan'));
  mountBlokLab($('#lab-blok'));
  if (LAB_LIST.some((l) => l.id === sub))
    requestAnimationFrame(() =>
      document.getElementById('lab-' + sub)?.scrollIntoView({ block: 'center' }),
    );
}
const info = {
  bantuan: ['Bantuan', 'Pilih pertanyaan untuk membaca jawabannya.'],
  fitur: [
    'Panduan belajar',
    'Mulai dengan satu bab. Pelajari contoh, lalu coba jawab dengan caramu sendiri.',
  ],
  akses: [
    'Akses terbuka',
    'PAUD, TK, SD, dan SMP bisa dicoba tanpa biaya, iklan, atau pendaftaran. Materi yang tersedia merupakan pilihan topik latihan.',
  ],
  privasi: [
    'Privasi',
    'Nama panggilan, kelas, kostum, saldo bintang, pilihan tampilan, bab terakhir, dan hasil belajar disimpan di perangkat ini. Tiap anak memiliki riwayat jawaban sendiri. PIN orang tua melindungi pengaturan profil dan penghapusan nilai. Siapa pun di perangkat ini dapat memilih profil untuk belajar. Menghapus data situs akan menghapus riwayat. Tombol Dengarkan menggunakan pembaca suara perangkat, yang dapat memerlukan koneksi internet.',
  ],
  syarat: [
    'Ketentuan penggunaan',
    'Bintang Kelas menyediakan materi pendamping dan latihan mandiri. Soal ujian merupakan contoh buatan untuk latihan. Hasilnya tidak menentukan nilai sekolah. Dampingi anak saat pertama kali menggunakan aplikasi.',
  ],
};
function information(k) {
  const [title, desc] = info[k];
  const tips = [
    [
      'Profil anak',
      'Pilih Profil lalu Area Orang Tua untuk membuat PIN. Tambah satu profil untuk tiap anak. Setiap anak punya rapor, kostum, saldo dan latihan sendiri.',
    ],
    [
      'Saran Koko',
      'Buka menu Lab atau Progres. Koko memilih latihan dari jawaban pertamamu dan soal yang perlu dicoba lagi. Pilih Otomatis agar tingkat latihan berubah mengikuti hasilmu.',
    ],
    [
      'Jalur angka',
      'Buka Lab lalu pilih Jalur angka. Seret atau ketuk dua kartu untuk menukar tempatnya. Geser roket atau gunakan tombol tambah dan kurang.',
    ],
    [
      'Petualangan Koko',
      'Pilih kelas dan tujuan di peta. Raih bintang dari misi atau latihan, lalu tukarkan di Kostum. Setiap aktivitas memberi hingga tiga bintang. Misi bersama untuk kelompok kelas yang sama hanya memberikan bintang sekali.',
    ],
    [
      '1. Pilih kelas dan bab',
      'Gunakan menu Kelas. Untuk PAUD dan TK, pilih aktivitas bergambar dan ketuk Dengarkan jika suara tersedia.',
    ],
    [
      '2. Coba dan bahas',
      'Baca ringkasan, buka contoh atau lab, lalu kerjakan latihan. Jika keliru, lihat petunjuk Koko. Gunakan tombol Cetak untuk menyiapkan lembar latihan.',
    ],
    [
      '3. Lihat perkembangan',
      'Nilai latihan dihitung dari jawaban pertama. Mencoba kembali membantu memahami soal. Hasil terbaik disimpan setelah latihan selesai. Untuk mulai lagi, buka Progres.',
    ],
  ];
  page(
    title,
    desc,
    `<div class="guideList">${k === 'bantuan' ? FAQ.map((f) => `<details class="guide"><summary>${f.t}${ico('chevron-down')}</summary><p>${f.j}</p></details>`).join('') : k === 'fitur' ? tips.map(([h, p]) => `<section><h2>${h}</h2><p>${p}</p></section>`).join('') : ''}</div><div class="actions">${link('kelas', 'Pilih kelas')}${link('progres', 'Lihat progres', 'trophy', 'soft')}<a class="btn primary webOnly apkBtn" href="https://github.com/maulana-mash/Bintang-Kelas/releases/latest/download/Bintang-Kelas-Android-1.2.apk" rel="noopener">${ico('download', 19)}Unduh APK Android (v1.2)</a></div>`,
  );
}
function router() {
  mobileDock();
  $('.tileGhost')?.remove();
  $('#kokoWelcome')?.remove();
  stopExam();
  stopVoice();
  $$('dialog[open]').forEach((d) => d.close());
  const [route, a, b, c] = location.hash.replace(/^#\/?/, '').split('?')[0].split('/');
  const target = ['bab', 'main'].includes(route)
    ? 'kelas'
    : ['planet', 'misi', 'adat', 'jelajah', 'galaksi', 'pratinjau'].includes(route)
      ? ''
      : route;
  $$('[data-nav]').forEach((el) => {
    if (el.dataset.nav === target) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  document.body.classList.toggle('landing', !route);
  if (!route || route === 'galaksi') home();
  else if (route === 'pratinjau') mapHome('', a);
  else if (route === 'planet' || route === 'adat') planetView(a, route === 'adat');
  else if (route === 'misi' || route === 'jelajah') missionView(a, b, c, route === 'jelajah');
  else if (route === 'kostum') closet(a);
  else if (route === 'kelas') classes(a);
  else if (route === 'lab') gallery(a);
  else if (route === 'latih') startCoach(location.hash.slice('#/latih/'.length));
  else if (route === 'urutan') orderGame();
  else if (route === 'bab') lesson(+a, b, +c);
  else if (route === 'main') activity(a, +b);
  else if (route === 'kuis' || route === 'coba-soal') quick();
  else if (route === 'ujian') exam(a);
  else if (route === 'progres') progress();
  else if (Object.hasOwn(info, route)) information(route);
  else page('Halaman belum tersedia', 'Pilih kelas untuk kembali belajar.', link('kelas', 'Pilih kelas'));
  document.title = route
    ? ($('h1')?.textContent || 'Belajar') + ' • Bintang Kelas'
    : ($('#mapTitle')?.textContent || 'Petualangan Koko') + ' • Bintang Kelas';
  window.scrollTo({ top: 0, behavior: 'instant' });
  app.focus({ preventScroll: true });
}
bindTransfer();
window.addEventListener('bk-change', () => {
  applyLook();
  applySettings();
});
applyLook();
applySettings();
controls();
window.addEventListener('bk-change', controls);
window.addEventListener('storage', (e) => {
  if (['bk_progres_v1', 'bk_galaksi_v1'].includes(e.key)) {
    applyLook();
    controls();
    if ($('.closet') && !$('dialog[open]')) closet();
    else if ($('.universe') && !$('dialog[open]')) router();
  }
});
window.addEventListener('hashchange', router);
router();
bindFamily();

})();
