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
  music:
    '<path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />',
  'music-off':
    '<path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /><path d="m2 2 20 20" />',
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
  msgTimer = setTimeout(() => (el.textContent = ''), 2400);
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
  if (typeof bgmSync === 'function') bgmSync();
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
  if (typeof bgmDuck === 'function') bgmDuck(false);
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
  if (window.KokoDevice) {
    if (typeof bgmDuck === 'function') bgmDuck(true, Math.min(12000, Math.max(2200, normal.length * 85)));
    return window.KokoDevice.say(normal);
  }
  if (!('speechSynthesis' in window)) return toast('Fitur suara tidak tersedia.');
  stopVoice();
  const utter = new SpeechSynthesisUtterance(normal);
  utter.lang = 'id-ID';
  utter.rate = 0.87;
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
    ket: 'Latihan berjenjang untuk menguji pemahaman konsep tengah semester.',
    cap: 'Terbuka penuh',
    warna: 'toska',
    ikon: 'calendar',
  },
  {
    kode: 'SAS',
    nama: 'Sumatif Akhir Semester',
    ket: 'Campuran topik inti dan penerapan soal cerita akhir semester.',
    cap: 'Terbuka penuh',
    warna: 'biru',
    ikon: 'layers',
  },
  {
    kode: 'TKA',
    nama: 'Tes Kemampuan Akademik',
    ket: 'Numerasi dan literasi kritis HOTS untuk latihan kelas 6 SD dan kelas 9 SMP.',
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
    desc: 'Mengenal warna, bentuk, ukuran, tubuh, hewan, dan berhitung benda.',
    aktivitas: [
      'Hitung Apel 1–5',
      'Kenal Warna Dasar',
      'Lingkaran, Persegi & Segitiga',
      'Besar–Kecil & Panjang–Pendek',
      'Bagian Tubuh & Fungsinya',
      'Suara & Tempat Hidup Hewan',
    ],
  },
  {
    id: 'daun',
    jenjang: 'TK A',
    usia: '4–5 tahun',
    warna: 'biru',
    art: 'bulan',
    desc: 'Huruf vokal, angka 1–10, pola warna dan bentuk, serta kebiasaan baik.',
    aktivitas: [
      'Huruf Vokal A, I, U, E, O',
      'Hitung Mundur 10–1',
      'Lanjutkan Pola Warna',
      'Hitung Benda 6–10',
      'Pola Bentuk Sederhana',
      'Kebiasaan Baik Harian',
    ],
  },
  {
    id: 'bunga',
    jenjang: 'TK B',
    usia: '5–6 tahun',
    warna: 'mawar',
    art: 'bintang',
    desc: 'Suku kata, penjumlahan, pengurangan awal, waktu, dan siap masuk SD.',
    aktivitas: [
      'Susun Suku Kata',
      'Menjumlahkan Bintang',
      'Mana Lebih Banyak',
      'Pengurangan Sederhana 1–10',
      'Mengenal Jam & Waktu',
      'Membaca Kata Bermakna',
    ],
  },
];

const KELAS_SMP = [
  { kelas: 7, label: '7', warna: 'laut', art: 'satelit', mapel: ['Matematika'] },
  { kelas: 8, label: '8', warna: 'mawar', art: 'rover', mapel: ['Matematika'] },
  { kelas: 9, label: '9', warna: 'senja', art: 'teleskop', mapel: ['Matematika', 'Bahasa Indonesia'] },
];

// Konten lengkap tiap mata pelajaran (standar PPA 2025, 17 Kaidah Puspendik, dan EYD Edisi V)
const MAPEL_MODUL = {
  matematika: {
    nama: 'Matematika',
    lab: 'blok',
    bab: [
      {
        judul: 'Bilangan Cacah & Nilai Tempat',
        ringkas: [
          'Setiap angka memiliki nilai sesuai posisinya: puluh ribuan, ribuan, ratusan, puluhan, dan satuan.',
          'Contoh: pada bilangan 235, angka 2 bernilai 200, angka 3 bernilai 30, dan angka 5 bernilai 5.',
          'Saat membandingkan dua bilangan, selalu mulai dari nilai tempat paling kiri.',
        ],
        tips: 'Jangan terkecoh oleh angka satuan yang besar; periksa nilai tempat terbesar terlebih dahulu.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Pada bilangan 472, berapakah nilai angka 7?',
            opsi: ['7', '47', '70', '700'],
            kunci: '70',
            jebakan: {
              7: 'Angka satuannya adalah 2, sedangkan angka 7 menempati posisi puluhan.',
              47: 'Bilangan 47 menggabungkan ratusan dan puluhan tanpa memisahkan nilai tempatnya.',
              700: 'Nilai 700 berlaku apabila angka 7 berada di posisi ratusan.',
            },
            langkah: [
              'Urutkan posisi: 4 (ratusan), 7 (puluhan), dan 2 (satuan).',
              'Nilai 7 puluhan = 7 × 10 = <b>70</b>.',
            ],
          },
          {
            tanya: 'Di antara bilangan berikut, manakah yang nilainya lebih besar daripada 419?',
            opsi: ['409', '418', '419', '491'],
            kunci: '491',
            jebakan: {
              409: 'Ratusannya sama-sama 4, tetapi puluhannya 0 lebih kecil daripada 1.',
              418: 'Ratusan dan puluhannya sama, tetapi satuan 8 lebih kecil daripada 9.',
              419: 'Bilangan 419 sama besar dengan 419, bukan lebih besar.',
            },
            langkah: [
              'Bandingkan ratusan: semua sama-sama 4.',
              'Bandingkan puluhan: 9 lebih besar daripada 1, sehingga <b>491</b> lebih besar daripada 419.',
            ],
          },
          {
            tanya: 'Bilangan yang tersusun atas 3 ribuan, 5 ratusan, 0 puluhan, dan 8 satuan adalah ....',
            opsi: ['3.058', '3.508', '3.580', '3.850'],
            kunci: '3.508',
            jebakan: {
              '3.058': 'Pada 3.058, angka 5 menempati puluhan, bukan ratusan.',
              '3.580': 'Pada 3.580, angka 8 berada di puluhan dan satuannya 0.',
              '3.850': 'Posisi ratusan dan puluhan tertukar.',
            },
            langkah: [
              'Tuliskan sesuai kolom: 3.000 + 500 + 0 + 8.',
              'Hasil gabungannya adalah <b>3.508</b>.',
            ],
          },
          {
            tanya: 'Skor gim empat tim adalah: Elang 2.450, Rajawali 2.540, Merpati 2.405, dan Garuda 2.504. Tim manakah yang memperoleh skor tertinggi?',
            opsi: ['Elang', 'Garuda', 'Merpati', 'Rajawali'],
            kunci: 'Rajawali',
            jebakan: {
              Elang: 'Ratusan Elang adalah 4, masih lebih kecil daripada 5.',
              Garuda: 'Ratusan Garuda adalah 5, tetapi puluhannya 0 lebih kecil daripada 4 milik Rajawali.',
              Merpati: 'Merpati memiliki skor paling kecil, yaitu 2.405.',
            },
            langkah: [
              'Semua ribuan sama (2). Lihat ratusan terbesar: Garuda (2.504) dan Rajawali (2.540).',
              'Bandingkan puluhan: 4 lebih besar daripada 0, jadi skor tertinggi adalah <b>Rajawali</b>.',
            ],
          },
          {
            tanya: 'Koko memiliki kartu angka 2, 5, 7, dan 1. Bilangan terbesar berangka empat yang dapat disusun tanpa mengulang kartu adalah ....',
            opsi: ['5.721', '7.251', '7.512', '7.521'],
            kunci: '7.521',
            jebakan: {
              '5.721': 'Letakkan kartu terbesar (7) di posisi ribuan agar nilainya paling besar.',
              '7.251': 'Ratusan 2 lebih kecil daripada 5.',
              '7.512': 'Puluhan 1 lebih kecil daripada 2.',
            },
            langkah: [
              'Untuk mendapat nilai terbesar, urutkan angka dari terbesar ke terkecil di kiri ke kanan.',
              'Urutannya 7, 5, 2, 1 sehingga menjadi <b>7.521</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Pecahan, Desimal & Persen',
        ringkas: [
          'Pecahan menunjukkan bagian dari satu utuh yang dibagi sama besar.',
          'Pembilang berada di atas (bagian yang dipilih), sedangkan penyebut berada di bawah (jumlah seluruh bagian).',
          'Untuk membandingkan desimal, samakan banyak angka di belakang koma (misalnya 0,5 = 0,50).',
        ],
        tips: 'Saat menjumlahkan pecahan berpenyebut sama, jumlahkan pembilangnya saja; penyebutnya tetap.',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Di antara bilangan desimal berikut, manakah yang paling besar?',
            opsi: ['0,05', '0,25', '0,45', '0,5'],
            kunci: '0,5',
            jebakan: {
              '0,05': 'Angka persepuluhannya 0, jadi nilainya paling kecil.',
              '0,25': 'Angka 25 tampak besar, tetapi 0,5 sama dengan 0,50 yang lebih besar daripada 0,25.',
              '0,45': 'Bandingkan 0,45 dengan 0,50; lima puluh perseratus lebih besar.',
            },
            langkah: [
              'Samakan menjadi dua angka di belakang koma: 0,05; 0,25; 0,45; dan 0,50.',
              'Nilai terbesar adalah 0,50 atau <b>0,5</b>.',
            ],
          },
          {
            tanya: 'Sebuah kue dipotong menjadi 8 bagian sama besar lalu dimakan 3 bagian. Pecahan yang menyatakan bagian kue yang dimakan adalah ....',
            opsi: ['3/8', '3/5', '5/8', '8/3'],
            kunci: '3/8',
            jebakan: {
              '3/5': 'Angka 5 adalah sisa kue, bukan jumlah seluruh bagian.',
              '5/8': 'Pecahan 5/8 menyatakan bagian kue yang tersisa, bukan yang dimakan.',
              '8/3': 'Pembilang dan penyebutnya tertukar.',
            },
            langkah: [
              'Total semua bagian (penyebut) = 8.',
              'Bagian yang dimakan (pembilang) = 3, sehingga pecahannya adalah <b>3/8</b>.',
            ],
          },
          {
            tanya: 'Bentuk pecahan biasa paling sederhana dari 0,75 adalah ....',
            opsi: ['1/4', '2/3', '3/4', '4/5'],
            kunci: '3/4',
            jebakan: {
              '1/4': 'Nilai 1/4 sama dengan 0,25.',
              '2/3': 'Nilai 2/3 mendekati 0,67.',
              '4/5': 'Nilai 4/5 sama dengan 0,80.',
            },
            langkah: [
              'Ubah 0,75 menjadi 75/100.',
              'Bagi pembilang dan penyebut dengan 25: 75 ÷ 25 = 3 dan 100 ÷ 25 = 4, hasilnya <b>3/4</b>.',
            ],
          },
          {
            tanya: 'Hasil penjumlahan 2/9 + 5/9 adalah ....',
            opsi: ['7/18', '7/9', '10/9', '10/18'],
            kunci: '7/9',
            jebakan: {
              '7/18': 'Penyebut yang sudah sama tidak perlu ikut dijumlahkan.',
              '10/9': 'Operasinya penjumlahan (2 + 5), bukan perkalian (2 × 5).',
              '10/18': 'Pembilang dikalikan dan penyebut dijumlahkan; keduanya kurang tepat.',
            },
            langkah: [
              'Penyebut sudah sama, yaitu 9.',
              'Jumlahkan pembilang: 2 + 5 = 7, sehingga hasilnya <b>7/9</b>.',
            ],
          },
          {
            tanya: 'Harga sebuah tas adalah Rp80.000 dan toko memberikan potongan 25%. Berapakah harga tas yang harus dibayar?',
            opsi: ['Rp20.000', 'Rp55.000', 'Rp60.000', 'Rp65.000'],
            kunci: 'Rp60.000',
            jebakan: {
              'Rp20.000': 'Rp20.000 adalah besar potongannya, bukan harga yang harus dibayar.',
              'Rp55.000': 'Potongan 25% berarti 1/4 dari Rp80.000, bukan Rp25.000.',
              'Rp65.000': 'Periksa kembali pengurangan Rp80.000 − Rp20.000.',
            },
            langkah: [
              'Hitung potongan: 25% = 1/4, sehingga 1/4 × Rp80.000 = Rp20.000.',
              'Harga bayar = Rp80.000 − Rp20.000 = <b>Rp60.000</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Operasi Hitung Bersusun & Porogapit',
        ringkas: [
          'Penjumlahan dan pengurangan bersusun selalu dikerjakan mulai dari kolom satuan (kanan ke kiri).',
          'Jika angka atas lebih kecil pada pengurangan, tukar 1 puluhan menjadi 10 satuan.',
          'Pada pembagian porogapit, ulangi urutan: bagi, kali, kurang, lalu turunkan angka berikutnya.',
        ],
        tips: 'Pastikan sisa pembagian sementara selalu lebih kecil daripada bilangan pembaginya.',
        lab: 'blok',
        soal: [
          {
            tanya: 'Berapakah hasil 63 − 28?',
            opsi: ['34', '35', '45', '91'],
            kunci: '35',
            jebakan: {
              34: 'Hitung ulang 13 − 8 = 5, bukan 4.',
              45: 'Tukar satu puluhan menjadi 10 satuan. Sekarang ada 13 satuan dan tersisa 5 puluhan.',
              91: 'Perhatikan tanda operasinya: minus berarti dikurangi, bukan ditambah.',
            },
            langkah: [
              'Tukar 1 puluhan: 6 menjadi 5 dan 3 menjadi 13.',
              'Hitung 13 − 8 = 5 dan 5 − 2 = 3, sehingga hasilnya <b>35</b>.',
            ],
          },
          {
            tanya: 'Berapakah hasil 156 ÷ 4?',
            opsi: ['29', '31', '38', '39'],
            kunci: '39',
            jebakan: {
              29: 'Pembagian 15 ÷ 4 menghasilkan 3 sisa 3; jika memilih 2, sisanya 7 (lebih besar dari 4).',
              31: 'Sisa 3 jangan dibuang; turunkan angka 6 menjadi 36.',
              38: 'Hasil 36 ÷ 4 adalah 9 tepat, bukan 8.',
            },
            langkah: [
              'Ambil 15 ÷ 4 = 3, sisa 3.',
              'Turunkan angka 6 menjadi 36, lalu 36 ÷ 4 = 9. Hasil akhirnya <b>39</b>.',
            ],
          },
          {
            tanya: 'Berapakah hasil 27 × 14?',
            opsi: ['358', '368', '378', '388'],
            kunci: '378',
            jebakan: {
              358: 'Periksa kembali penjumlahan simpanan pada kolom puluhan.',
              368: 'Hasil 108 + 270 adalah 378, bukan 368.',
              388: 'Ada kelebihan 1 puluhan saat menjumlahkan hasil parsial.',
            },
            langkah: [
              'Pecah 14 menjadi 10 + 4.',
              'Hitung (27 × 10) + (27 × 4) = 270 + 108 = <b>378</b>.',
            ],
          },
          {
            tanya: 'Sebanyak 48 siswa akan berangkat berkemah dengan mobil berkapasitas 7 siswa per mobil. Berapakah jumlah mobil paling sedikit yang harus disiapkan?',
            opsi: ['6 mobil', '7 mobil', '8 mobil', '9 mobil'],
            kunci: '7 mobil',
            jebakan: {
              '6 mobil': 'Enam mobil hanya memuat 42 siswa; masih ada 6 siswa yang belum mendapat tempat.',
              '8 mobil': 'Tujuh mobil sudah cukup untuk menampung hingga 49 siswa.',
              '9 mobil': 'Jumlah ini melebihi kebutuhan paling sedikit.',
            },
            langkah: [
              'Bagi 48 ÷ 7 = 6 sisa 6 siswa.',
              'Sisa 6 siswa tetap memerlukan 1 mobil lagi, jadi dibutuhkan 6 + 1 = <b>7 mobil</b>.',
            ],
          },
          {
            tanya: 'Di koperasi sekolah tersedia 125 buku tulis. Hari ini terjual 48 buku, lalu datang kiriman 60 buku baru. Berapakah banyak buku tulis sekarang?',
            opsi: ['113 buku', '127 buku', '137 buku', '147 buku'],
            kunci: '137 buku',
            jebakan: {
              '113 buku': 'Sisa setelah terjual adalah 77 buku; tambahkan 60 buku kiriman baru.',
              '127 buku': 'Periksa kembali penjumlahan puluhan: 77 + 60 = 137.',
              '147 buku': 'Periksa kembali pengurangan 125 − 48 = 77, bukan 87.',
            },
            langkah: [
              'Sisa buku setelah terjual: 125 − 48 = 77 buku.',
              'Tambah kiriman baru: 77 + 60 = <b>137 buku</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Rasio, Skala, Data & Peluang',
        ringkas: [
          'Rasio membandingkan dua besaran dengan satuan yang sama.',
          'Rata-rata adalah jumlah seluruh nilai dibagi banyaknya data, sedangkan modus adalah nilai yang paling sering muncul.',
          'Pada perbandingan berbalik nilai, makin banyak pekerja berarti makin sedikit waktu yang diperlukan.',
        ],
        tips: 'Cermati lebih dahulu apakah hubungan dua besaran searah (senilai) atau berlawanan (berbalik nilai).',
        lab: 'pecahan',
        soal: [
          {
            tanya: 'Sebanyak 6 tukang menyelesaikan pagar dalam 12 hari. Jika pekerjaan yang sama dikerjakan 8 tukang dengan kecepatan sama, berapa hari pekerjaan itu selesai?',
            opsi: ['9 hari', '10 hari', '14 hari', '16 hari'],
            kunci: '9 hari',
            jebakan: {
              '10 hari': 'Waktu tidak sekadar berkurang 2 hari; hitung dahulu total kerja 6 × 12 = 72.',
              '14 hari': 'Pekerja bertambah sehingga waktu seharusnya berkurang, bukan bertambah.',
              '16 hari': 'Ini perbandingan berbalik nilai, bukan senilai.',
            },
            langkah: [
              'Total kerja = 6 × 12 = 72 hari-orang.',
              'Dibagi 8 tukang: 72 ÷ 8 = <b>9 hari</b>.',
            ],
          },
          {
            tanya: 'Perbandingan banyak kelereng biru dan merah milik Raka adalah 2 : 5. Jika jumlah kelereng biru ada 12 butir, berapakah banyak kelereng merah?',
            opsi: ['15 butir', '24 butir', '30 butir', '42 butir'],
            kunci: '30 butir',
            jebakan: {
              '15 butir': 'Satu bagian rasio bernilai 12 ÷ 2 = 6 butir, bukan 3 butir.',
              '24 butir': 'Angka 24 adalah 4 bagian, sedangkan kelereng merah memiliki 5 bagian.',
              '42 butir': 'Angka 42 adalah jumlah seluruh kelereng biru dan merah, bukan merah saja.',
            },
            langkah: [
              'Nilai 1 bagian = 12 ÷ 2 = 6 butir.',
              'Kelereng merah = 5 × 6 = <b>30 butir</b>.',
            ],
          },
          {
            tanya: 'Nilai ulangan IPA Rani adalah 7, 8, 9, 8, dan 8. Berapakah nilai rata-rata ulangan Rani?',
            opsi: ['7,5', '8', '8,2', '8,5'],
            kunci: '8',
            jebakan: {
              '7,5': 'Jumlah semua nilai adalah 40, lalu bagi dengan 5 ulangan.',
              '8,2': 'Periksa kembali penjumlahan 7 + 8 + 9 + 8 + 8 = 40.',
              '8,5': 'Jangan hanya merata-ratakan nilai tertinggi dan terendah.',
            },
            langkah: [
              'Jumlah nilai = 7 + 8 + 9 + 8 + 8 = 40.',
              'Rata-rata = 40 ÷ 5 = <b>8</b>.',
            ],
          },
          {
            tanya: 'Pada sebuah peta berskala 1 : 200.000, jarak Kota A ke Kota B adalah 4 cm. Berapakah jarak sebenarnya kedua kota tersebut?',
            opsi: ['0,8 km', '8 km', '80 km', '800 km'],
            kunci: '8 km',
            jebakan: {
              '0,8 km': 'Ingat bahwa 1 km = 100.000 cm, bukan 1.000.000 cm.',
              '80 km': 'Pembagian 800.000 cm dengan 100.000 menghasilkan 8 km, bukan 80 km.',
              '800 km': 'Satuan cm belum diubah menjadi kilometer.',
            },
            langkah: [
              'Jarak sebenarnya = 4 × 200.000 cm = 800.000 cm.',
              'Karena 1 km = 100.000 cm, maka 800.000 ÷ 100.000 = <b>8 km</b>.',
            ],
          },
          {
            tanya: 'Di dalam kantong terdapat 3 bola kuning, 4 bola hijau, dan 5 bola biru. Jika satu bola diambil secara acak, berapakah peluang terambilnya bola hijau?',
            opsi: ['1/4', '1/3', '5/12', '1/2'],
            kunci: '1/3',
            jebakan: {
              '1/4': 'Peluang 1/4 (3/12) adalah peluang bola kuning.',
              '5/12': 'Peluang 5/12 adalah peluang bola biru.',
              '1/2': 'Bola hijau berjumlah 4 dari total 12 bola, bukan setengahnya.',
            },
            langkah: [
              'Jumlah semua bola = 3 + 4 + 5 = 12 bola.',
              'Peluang bola hijau = 4/12 = <b>1/3</b>.',
            ],
          },
        ],
      },
      {
        judul: 'FPB, KPK & Pola Bilangan',
        minKelas: 4,
        maxKelas: 6,
        ringkas: [
          'KPK (Kelipatan Persekutuan Terkecil) dipakai untuk soal jadwal yang bertemu atau menyala bersamaan lagi.',
          'FPB (Faktor Persekutuan Terbesar) dipakai untuk membagi beberapa jenis barang ke dalam paket sama banyak.',
          'Pola bilangan dapat dikenali dengan mengamati selisih tetap atau hasil kali antar suku berurutan.',
        ],
        tips: 'Bertemu bersamaan lagi = cari KPK; membagi rata ke paket terbanyak = cari FPB.',
        soal: [
          {
            tanya: 'Kelipatan persekutuan terkecil (KPK) dari 6 dan 8 adalah ....',
            opsi: ['12', '16', '24', '48'],
            kunci: '24',
            jebakan: {
              12: 'Bilangan 12 habis dibagi 6, tetapi tidak habis dibagi 8.',
              16: 'Bilangan 16 habis dibagi 8, tetapi tidak habis dibagi 6.',
              48: 'Bilangan 48 memang kelipatan bersama, tetapi bukan yang terkecil.',
            },
            langkah: [
              'Kelipatan 6: 6, 12, 18, <b>24</b>, ....',
              'Kelipatan 8: 8, 16, <b>24</b>, 32, .... Jadi KPK-nya adalah <b>24</b>.',
            ],
          },
          {
            tanya: 'Faktor persekutuan terbesar (FPB) dari 18 dan 24 adalah ....',
            opsi: ['3', '6', '8', '12'],
            kunci: '6',
            jebakan: {
              3: 'Angka 3 adalah faktor bersama, tetapi masih ada yang lebih besar.',
              8: 'Angka 8 membagi 24, tetapi tidak membagi habis 18.',
              12: 'Angka 12 membagi 24, tetapi tidak membagi habis 18.',
            },
            langkah: [
              'Faktor 18: 1, 2, 3, <b>6</b>, 9, 18.',
              'Faktor 24: 1, 2, 3, 4, <b>6</b>, 8, 12, 24. Faktor bersama terbesarnya adalah <b>6</b>.',
            ],
          },
          {
            tanya: 'Lampu taman A menyala setiap 4 menit, sedangkan lampu taman B menyala setiap 6 menit. Jika pukul 18.00 keduanya menyala bersamaan, pada pukul berapakah keduanya menyala bersamaan lagi?',
            opsi: ['18.06', '18.10', '18.12', '18.24'],
            kunci: '18.12',
            jebakan: {
              '18.06': 'Enam menit habis dibagi 6, tetapi belum habis dibagi 4.',
              '18.10': 'Jangan menjumlahkan 4 + 6; gunakan KPK dari 4 dan 6.',
              '18.24': 'Dua puluh empat memang kelipatan bersama, tetapi yang pertama adalah 12 menit.',
            },
            langkah: [
              'Cari KPK dari 4 dan 6, yaitu 12 menit.',
              'Tambahkan ke pukul 18.00: 18.00 + 12 menit = <b>18.12</b>.',
            ],
          },
          {
            tanya: 'Ibu menyiapkan 24 jeruk dan 36 apel untuk dibagikan ke dalam beberapa parsel dengan isi sama banyak. Berapakah jumlah parsel terbanyak yang dapat dibuat?',
            opsi: ['6 parsel', '8 parsel', '12 parsel', '18 parsel'],
            kunci: '12 parsel',
            jebakan: {
              '6 parsel': 'Enam memang bisa membagi keduanya, tetapi masih ada pembagi bersama yang lebih besar.',
              '8 parsel': 'Jumlah 36 apel tidak habis dibagi 8.',
              '18 parsel': 'Jumlah 24 jeruk tidak habis dibagi 18.',
            },
            langkah: [
              'Cari FPB dari 24 dan 36.',
              'Faktor persekutuan terbesarnya adalah <b>12 parsel</b> (masing-masing 2 jeruk dan 3 apel).',
            ],
          },
          {
            tanya: 'Perhatikan pola bilangan berikut: 3, 7, 11, 15, .... Bilangan ketujuh pada pola tersebut adalah ....',
            opsi: ['19', '23', '27', '31'],
            kunci: '27',
            jebakan: {
              19: 'Bilangan 19 adalah suku kelima, bukan suku ketujuh.',
              23: 'Bilangan 23 adalah suku keenam.',
              31: 'Bilangan 31 adalah suku kedelapan.',
            },
            langkah: [
              'Selisih tiap langkah adalah +4.',
              'Lanjutkan: suku ke-5 = 19, suku ke-6 = 23, suku ke-7 = <b>27</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Pengukuran Waktu, Panjang, Berat & Kecepatan',
        minKelas: 2,
        maxKelas: 6,
        ringkas: [
          'Satu jam = 60 menit; 1 meter = 100 sentimeter; 1 kilogram = 1.000 gram.',
          'Durasi kegiatan dihitung dengan mengurangi waktu selesai oleh waktu mulai.',
          'Kecepatan tetap dirumuskan sebagai jarak dibagi waktu tempuh.',
        ],
        tips: 'Samakan satuan panjang atau waktu terlebih dahulu sebelum menjumlahkan atau membagi.',
        lab: 'jam',
        soal: [
          {
            tanya: 'Pita milik Sari panjangnya 2 m lebih 35 cm. Berapakah panjang pita tersebut dalam sentimeter?',
            opsi: ['55 cm', '205 cm', '235 cm', '2.035 cm'],
            kunci: '235 cm',
            jebakan: {
              '55 cm': 'Ingat bahwa 1 m = 100 cm, bukan 10 cm.',
              '205 cm': 'Tambahkan 35 cm ke 200 cm, bukan 5 cm.',
              '2.035 cm': 'Angka 2 m sama dengan 200 cm, bukan 2.000 cm.',
            },
            langkah: [
              'Ubah 2 m menjadi 200 cm.',
              'Jumlahkan: 200 cm + 35 cm = <b>235 cm</b>.',
            ],
          },
          {
            tanya: 'Lomba menggambar dimulai pukul 08.15 dan selesai pukul 09.45. Berapa lama lomba tersebut berlangsung?',
            opsi: ['1 jam 15 menit', '1 jam 30 menit', '1 jam 45 menit', '2 jam 30 menit'],
            kunci: '1 jam 30 menit',
            jebakan: {
              '1 jam 15 menit': 'Selisih menit dari 15 ke 45 adalah 30 menit.',
              '1 jam 45 menit': 'Kurangkan 45 menit dengan 15 menit.',
              '2 jam 30 menit': 'Selisih jam dari 08 ke 09 adalah 1 jam.',
            },
            langkah: [
              'Dari 08.15 ke 09.15 adalah 1 jam.',
              'Dari 09.15 ke 09.45 adalah 30 menit, jadi totalnya <b>1 jam 30 menit</b>.',
            ],
          },
          {
            tanya: 'Ibu membeli 1,5 kg gula dan 500 g tepung. Berapakah berat seluruh belanjaan Ibu dalam gram?',
            opsi: ['650 g', '1.550 g', '2.000 g', '2.500 g'],
            kunci: '2.000 g',
            jebakan: {
              '650 g': 'Satuan kg harus dikali 1.000 untuk diubah menjadi gram.',
              '1.550 g': 'Tepung seberat 500 g, bukan 50 g.',
              '2.500 g': 'Periksa kembali 1.500 + 500 = 2.000.',
            },
            langkah: [
              'Ubah 1,5 kg = 1.500 g.',
              'Jumlahkan: 1.500 g + 500 g = <b>2.000 g</b>.',
            ],
          },
          {
            tanya: 'Sebuah bus melaju dengan kecepatan tetap 60 km/jam selama 2 jam 30 menit. Berapakah jarak yang ditempuh bus tersebut?',
            opsi: ['120 km', '138 km', '150 km', '180 km'],
            kunci: '150 km',
            jebakan: {
              '120 km': 'Jarak 120 km baru untuk 2 jam; tambahkan jarak selama 30 menit (setengah jam).',
              '138 km': 'Ingat 30 menit adalah 0,5 jam, bukan 0,3 jam.',
              '180 km': 'Jarak 180 km adalah untuk 3 jam penuh.',
            },
            langkah: [
              'Ubah 2 jam 30 menit = 2,5 jam.',
              'Jarak = 60 km/jam × 2,5 jam = <b>150 km</b>.',
            ],
          },
          {
            tanya: 'Dina bersepeda sejauh 12 km dalam waktu 40 menit. Jika kecepatannya tetap, berapa menit waktu yang diperlukan untuk menempuh 18 km?',
            opsi: ['48 menit', '50 menit', '60 menit', '72 menit'],
            kunci: '60 menit',
            jebakan: {
              '48 menit': 'Jarak bertambah 1,5 kali lipat (18 ÷ 12 = 1,5), bukan 1,2 kali.',
              '50 menit': 'Jangan sekadar menambah selisih jarak ke menit.',
              '72 menit': 'Hitung waktu per 6 km: 20 menit, lalu kalikan 3 untuk 18 km.',
            },
            langkah: [
              'Untuk 12 km perlu 40 menit, artinya setiap 6 km perlu 20 menit.',
              'Karena 18 km = 3 × 6 km, maka waktunya 3 × 20 = <b>60 menit</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Bangun Datar, Sudut, Keliling & Luas',
        minKelas: 3,
        maxKelas: 6,
        ringkas: [
          'Sudut siku-siku besarnya tepat 90°, sudut lancip kurang dari 90°, dan sudut tumpul antara 90° sampai 180°.',
          'Keliling adalah jumlah panjang seluruh sisi terluar, sedangkan luas adalah ukuran daerah di dalamnya.',
          'Luas segitiga = 1/2 × alas × tinggi.',
        ],
        tips: 'Jangan lupa membagi dua saat menghitung luas segitiga.',
        soal: [
          {
            tanya: 'Sudut yang besarnya 125° termasuk jenis sudut ....',
            opsi: ['lancip', 'siku-siku', 'tumpul', 'lurus'],
            kunci: 'tumpul',
            jebakan: {
              lancip: 'Sudut lancip besarnya kurang dari 90°.',
              'siku-siku': 'Sudut siku-siku besarnya tepat 90°.',
              lurus: 'Sudut lurus besarnya tepat 180°.',
            },
            langkah: [
              'Bandingkan 125° dengan 90° dan 180°.',
              'Karena 90° < 125° < 180°, sudut tersebut adalah sudut <b>tumpul</b>.',
            ],
          },
          {
            tanya: 'Sebuah segitiga memiliki alas 10 cm dan tinggi 6 cm. Berapakah luas segitiga tersebut?',
            opsi: ['16 cm²', '30 cm²', '32 cm²', '60 cm²'],
            kunci: '30 cm²',
            jebakan: {
              '16 cm²': 'Luas tidak dihitung dengan menjumlahkan alas dan tinggi.',
              '32 cm²': 'Gunakan rumus 1/2 × alas × tinggi.',
              '60 cm²': 'Angka 60 adalah alas × tinggi; jangan lupa dibagi 2.',
            },
            langkah: [
              'Gunakan rumus luas segitiga: 1/2 × alas × tinggi.',
              'Hitung 1/2 × 10 × 6 = <b>30 cm²</b>.',
            ],
          },
          {
            tanya: 'Taman berbentuk persegi panjang memiliki panjang 12 m dan lebar 8 m. Jika di sekeliling taman akan dipasang pagar, berapakah panjang pagar yang dibutuhkan?',
            opsi: ['20 m', '40 m', '48 m', '96 m'],
            kunci: '40 m',
            jebakan: {
              '20 m': 'Panjang 20 m baru dua sisi (1 panjang + 1 lebar), belum keempat sisinya.',
              '48 m': 'Periksa kembali 2 × (12 + 8).',
              '96 m': 'Angka 96 m² adalah luas taman, sedangkan pagar mengikuti keliling.',
            },
            langkah: [
              'Pagar dipasang mengelilingi tepi taman sehingga dicari kelilingnya.',
              'Keliling = 2 × (12 + 8) = 2 × 20 = <b>40 m</b>.',
            ],
          },
          {
            tanya: 'Banyak sumbu simetri lipat pada sebuah persegi adalah ....',
            opsi: ['1', '2', '4', '6'],
            kunci: '4',
            jebakan: {
              1: 'Persegi bisa dilipat simetris lebih dari satu arah.',
              2: 'Dua sumbu simetri dimiliki persegi panjang, sedangkan persegi memiliki tambahan 2 lipatan diagonal.',
              6: 'Persegi hanya memiliki 2 lipatan tengah dan 2 lipatan diagonal.',
            },
            langkah: [
              'Persegi dapat dilipat simetris secara tegak, mendatar, serta dua arah diagonal.',
              'Total sumbu simetri lipatnya ada <b>4</b>.',
            ],
          },
          {
            tanya: 'Lantai ruang kelas berukuran 6 m × 4 m akan dipasangi ubin persegi berukuran sisi 50 cm. Berapakah banyak ubin yang dibutuhkan?',
            opsi: ['48 ubin', '80 ubin', '96 ubin', '120 ubin'],
            kunci: '96 ubin',
            jebakan: {
              '48 ubin': 'Satu meter persegi (100 cm × 100 cm) memuat 4 ubin 50 cm × 50 cm, bukan 2 ubin.',
              '80 ubin': 'Hitung luas lantai 24 m² dikali 4 ubin per m².',
              '120 ubin': 'Periksa kembali hasil perkalian 24 × 4.',
            },
            langkah: [
              'Luas lantai = 600 cm × 400 cm = 240.000 cm².',
              'Luas 1 ubin = 50 × 50 = 2.500 cm², sehingga banyak ubin = 240.000 ÷ 2.500 = <b>96 ubin</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Bangun Ruang & Volume',
        minKelas: 5,
        maxKelas: 9,
        ringkas: [
          'Kubus memiliki 6 sisi berbentuk persegi yang sama besar; volumenya s × s × s.',
          'Balok memiliki panjang (p), lebar (l), dan tinggi (t); volumenya p × l × t.',
          'Hubungan satuan isi yang penting: 1 liter = 1 dm³ = 1.000 cm³.',
        ],
        tips: 'Pastikan panjang, lebar, dan tinggi memakai satuan yang sama sebelum dikalikan.',
        soal: [
          {
            tanya: 'Banyak rusuk yang dimiliki sebuah kubus adalah ....',
            opsi: ['6', '8', '12', '16'],
            kunci: '12',
            jebakan: {
              6: 'Angka 6 adalah banyak sisi kubus, bukan rusuknya.',
              8: 'Angka 8 adalah banyak titik sudut kubus.',
              16: 'Kubus memiliki 4 rusuk alas, 4 rusuk atas, dan 4 rusuk tegak.',
            },
            langkah: [
              'Hitung 4 rusuk di bawah + 4 rusuk di atas + 4 rusuk tegak.',
              'Total rusuk kubus adalah <b>12</b>.',
            ],
          },
          {
            tanya: 'Sebuah kubus memiliki panjang rusuk 5 cm. Berapakah volume kubus tersebut?',
            opsi: ['25 cm³', '75 cm³', '125 cm³', '150 cm³'],
            kunci: '125 cm³',
            jebakan: {
              '25 cm³': 'Angka 25 adalah luas satu sisi persegi (5 × 5).',
              '75 cm³': 'Volume adalah 5 × 5 × 5, bukan 5 × 15.',
              '150 cm³': 'Angka 150 cm² adalah luas permukaan kubus (6 × 25), bukan volumenya.',
            },
            langkah: [
              'Gunakan rumus volume kubus: s × s × s.',
              'Hitung 5 × 5 × 5 = <b>125 cm³</b>.',
            ],
          },
          {
            tanya: 'Sebuah kotak balok berukuran panjang 10 cm, lebar 6 cm, dan tinggi 4 cm. Berapakah volumenya?',
            opsi: ['20 cm³', '60 cm³', '200 cm³', '240 cm³'],
            kunci: '240 cm³',
            jebakan: {
              '20 cm³': 'Volume diperoleh dengan perkalian, bukan penjumlahan 10 + 6 + 4.',
              '60 cm³': 'Angka 60 adalah luas alas balok (10 × 6), belum dikali tinggi.',
              '200 cm³': 'Periksa kembali 60 × 4 = 240.',
            },
            langkah: [
              'Volume balok = p × l × t.',
              'Hitung 10 × 6 × 4 = <b>240 cm³</b>.',
            ],
          },
          {
            tanya: 'Akuarium balok berukuran panjang 50 cm, lebar 30 cm, dan tinggi 40 cm diisi air penuh. Berapa liter air di dalam akuarium tersebut?',
            opsi: ['6 liter', '12 liter', '60 liter', '600 liter'],
            kunci: '60 liter',
            jebakan: {
              '6 liter': 'Volume 60.000 cm³ dibagi 1.000 menghasilkan 60 liter, bukan 6 liter.',
              '12 liter': 'Periksa kembali perkalian 50 × 30 × 40 = 60.000 cm³.',
              '600 liter': 'Ingat 1 liter = 1.000 cm³, bukan 100 cm³.',
            },
            langkah: [
              'Volume = 50 × 30 × 40 = 60.000 cm³.',
              'Karena 1 liter = 1.000 cm³, maka 60.000 ÷ 1.000 = <b>60 liter</b>.',
            ],
          },
          {
            tanya: 'Sebuah bak mandi balok berluas alas 2.000 cm² berisi 50 liter air. Berapakah ketinggian permukaan air di dalam bak tersebut?',
            opsi: ['15 cm', '20 cm', '25 cm', '40 cm'],
            kunci: '25 cm',
            jebakan: {
              '15 cm': 'Ubah 50 liter menjadi 50.000 cm³, lalu bagi dengan 2.000 cm².',
              '20 cm': 'Hasil 20 × 2.000 adalah 40.000 cm³ (40 liter).',
              '40 cm': 'Hasil 40 × 2.000 adalah 80.000 cm³ (80 liter).',
            },
            langkah: [
              'Ubah 50 liter = 50.000 cm³.',
              'Tinggi air = Volume ÷ Luas alas = 50.000 ÷ 2.000 = <b>25 cm</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Bilangan Bulat & Operasi Aljabar',
        minKelas: 7,
        maxKelas: 9,
        ringkas: [
          'Bilangan negatif semakin jauh di kiri nol, nilainya semakin kecil (misalnya −8 < −3).',
          'Mengurangi bilangan negatif sama dengan menjumlahkan lawannya: a − (−b) = a + b.',
          'Dalam aljabar, hanya suku sejenis (variabel dan pangkat sama) yang dapat dijumlahkan atau dikurangkan.',
        ],
        tips: 'Bayangkan garis bilangan atau termometer saat menghitung penjumlahan dan pengurangan bilangan negatif.',
        soal: [
          {
            tanya: 'Suhu ruang pendingin mula-mula −4°C. Setelah listrik padam, suhunya naik 9°C. Berapakah suhu ruang pendingin sekarang?',
            opsi: ['−13°C', '−5°C', '5°C', '13°C'],
            kunci: '5°C',
            jebakan: {
              '−13°C': 'Suhu naik berarti bergerak ke kanan pada garis bilangan (+9), bukan dikurangi.',
              '−5°C': 'Dari −4 naik 4 sudah mencapai 0°C, lalu naik 5 lagi menjadi +5°C.',
              '13°C': 'Tanda negatif pada −4 tidak boleh diabaikan.',
            },
            langkah: [
              'Hitung −4 + 9.',
              'Hasilnya adalah <b>5°C</b>.',
            ],
          },
          {
            tanya: 'Hasil dari 12 − (−7) + (−5) adalah ....',
            opsi: ['0', '10', '14', '24'],
            kunci: '14',
            jebakan: {
              0: 'Ingat bahwa 12 − (−7) = 12 + 7 = 19, bukan 12 − 7.',
              10: 'Periksa kembali 19 − 5 = 14.',
              24: 'Bagian + (−5) berarti dikurangi 5, bukan ditambah 5.',
            },
            langkah: [
              'Ubah tanda: 12 + 7 − 5.',
              'Hitung berurutan: 19 − 5 = <b>14</b>.',
            ],
          },
          {
            tanya: 'Bentuk paling sederhana dari 4x + 3y − 2x + 5y adalah ....',
            opsi: ['2x + 8y', '2x − 2y', '6x + 8y', '10xy'],
            kunci: '2x + 8y',
            jebakan: {
              '2x − 2y': 'Tanda di depan 5y adalah positif, sehingga 3y + 5y = 8y.',
              '6x + 8y': 'Perhatikan tanda minus di depan 2x: 4x − 2x = 2x.',
              '10xy': 'Suku bervariabel x dan y tidak sejenis sehingga tidak dapat digabung.',
            },
            langkah: [
              'Kelompokkan suku sejenis: (4x − 2x) + (3y + 5y).',
              'Hasil penyederhanaannya adalah <b>2x + 8y</b>.',
            ],
          },
          {
            tanya: 'Jika nilai a = −3 dan b = 4, berapakah nilai dari 2a + 3b?',
            opsi: ['−18', '−6', '6', '18'],
            kunci: '6',
            jebakan: {
              '−18': 'Nilai 3b adalah positif 12, bukan negatif.',
              '−6': 'Hitung −6 + 12 = +6, bukan −6.',
              18: 'Nilai 2a = 2 × (−3) = −6, bukan +6.',
            },
            langkah: [
              'Substitusi nilai: 2(−3) + 3(4) = −6 + 12.',
              'Hasilnya adalah <b>6</b>.',
            ],
          },
          {
            tanya: 'Keliling sebuah persegi panjang adalah 38 cm. Jika panjangnya (x + 5) cm dan lebarnya x cm, berapakah nilai x?',
            opsi: ['5', '7', '12', '14'],
            kunci: '7',
            jebakan: {
              5: 'Jika x = 5, kelilingnya 2(10 + 5) = 30 cm.',
              12: 'Jika x = 12, kelilingnya 2(17 + 12) = 58 cm.',
              14: 'Ingat bahwa 2x + 5 = 19, sehingga 2x = 14 dan x = 7.',
            },
            langkah: [
              'Keliling = 2(p + l) → 2(x + 5 + x) = 38 → 2x + 5 = 19.',
              'Kurangi 5 di kedua ruas: 2x = 14, jadi x = <b>7</b>.',
            ],
          },
        ],
      },
      {
        judul: 'SPLDV, Fungsi Linear & Pythagoras',
        minKelas: 8,
        maxKelas: 9,
        ringkas: [
          'Pada fungsi linear f(x) = mx + c, nilai m adalah gradien (kemiringan garis) dan c adalah titik potong sumbu-y.',
          'Sistem persamaan linear dua variabel (SPLDV) dapat diselesaikan dengan eliminasi atau substitusi.',
          'Pada segitiga siku-siku berlaku a² + b² = c² dengan c sebagai sisi miring terpanjang.',
        ],
        tips: 'Pada soal cerita SPLDV, tuliskan terlebih dahulu pemisalan variabel x dan y secara jelas.',
        soal: [
          {
            tanya: 'Diketahui fungsi f(x) = 3x − 4. Berapakah nilai f(5)?',
            opsi: ['7', '11', '15', '19'],
            kunci: '11',
            jebakan: {
              7: 'Kalikan 3 × 5 = 15 terlebih dahulu sebelum dikurangi 4.',
              15: 'Jangan lupa mengurangkan dengan 4.',
              19: 'Operasinya dikurangi 4, bukan ditambah 4.',
            },
            langkah: [
              'Ganti x dengan 5: f(5) = 3(5) − 4.',
              'Hitung 15 − 4 = <b>11</b>.',
            ],
          },
          {
            tanya: 'Gradien garis yang melalui titik A(1, 2) dan B(4, 11) adalah ....',
            opsi: ['2', '3', '4', '9'],
            kunci: '3',
            jebakan: {
              2: 'Hitung (11 − 2) ÷ (4 − 1) = 9 ÷ 3.',
              4: 'Selisih x adalah 4 − 1 = 3.',
              9: 'Angka 9 adalah selisih y saja, belum dibagi selisih x.',
            },
            langkah: [
              'Gunakan rumus gradien m = (y₂ − y₁) / (x₂ − x₁).',
              'Hitung m = (11 − 2) / (4 − 1) = 9 / 3 = <b>3</b>.',
            ],
          },
          {
            tanya: 'Harga 2 buku dan 1 pena adalah Rp11.000, sedangkan harga 1 buku dan 1 pena adalah Rp7.000. Berapakah harga 1 buku?',
            opsi: ['Rp3.000', 'Rp4.000', 'Rp5.000', 'Rp6.000'],
            kunci: 'Rp4.000',
            jebakan: {
              'Rp3.000': 'Rp3.000 adalah harga 1 pena, bukan 1 buku.',
              'Rp5.000': 'Kurangkan kedua persamaan: (2b + p) − (b + p) = 11.000 − 7.000.',
              'Rp6.000': 'Jika buku Rp6.000, maka pena Rp1.000 dan 2 buku + 1 pena menjadi Rp13.000.',
            },
            langkah: [
              'Kurangkan persamaan pertama dengan kedua: (2b + p) − (b + p) = 11.000 − 7.000.',
              'Diperoleh b = <b>Rp4.000</b>.',
            ],
          },
          {
            tanya: 'Sebuah tangga sepanjang 5 m disandarkan pada dinding tegak. Jika kaki tangga berjarak 3 m dari dinding, berapa meter tinggi ujung atas tangga dari tanah?',
            opsi: ['2 m', '4 m', '6 m', '8 m'],
            kunci: '4 m',
            jebakan: {
              '2 m': 'Gunakan kuadrat sisi pada Teorema Pythagoras, bukan langsung mengurangkan 5 − 3.',
              '6 m': 'Tinggi sisi siku-siku tidak mungkin melebihi panjang tangga (sisi miring).',
              '8 m': 'Tangga adalah sisi miring terpanjang (5 m).',
            },
            langkah: [
              'Hitung t² = 5² − 3² = 25 − 9 = 16.',
              'Akar kuadrat dari 16 adalah <b>4 m</b>.',
            ],
          },
          {
            tanya: 'Tarif ojek daring adalah biaya awal Rp5.000 ditambah Rp2.000 per kilometer. Jika total ongkos perjalanan Bima adalah Rp19.000, berapakah jarak yang ditempuhnya?',
            opsi: ['5 km', '6 km', '7 km', '9 km'],
            kunci: '7 km',
            jebakan: {
              '5 km': 'Untuk 5 km, ongkosnya 5.000 + 10.000 = Rp15.000.',
              '6 km': 'Untuk 6 km, ongkosnya 5.000 + 12.000 = Rp17.000.',
              '9 km': 'Kurangi dulu total ongkos dengan biaya awal Rp5.000 sebelum dibagi Rp2.000.',
            },
            langkah: [
              'Model fungsi: 5.000 + 2.000x = 19.000.',
              'Kurangi 5.000: 2.000x = 14.000, sehingga x = <b>7 km</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Persamaan Kuadrat, Kesebangunan & Statistika TKA',
        minKelas: 9,
        maxKelas: 9,
        ringkas: [
          'Persamaan kuadrat ax² + bx + c = 0 dapat diselesaikan dengan pemfaktoran atau rumus kuadrat.',
          'Dua bangun sebangun memiliki sudut bersesuaian sama besar dan perbandingan sisi bersesuaian senilai.',
          'Median membagi data terurut tepat di tengah; perubahan satu nilai ekstrem lebih kuat memengaruhi rata-rata daripada median.',
        ],
        tips: 'Pada soal kesebangunan bayangan, pastikan perbandingan tinggi dan panjang bayangan ditulis sejajar.',
        soal: [
          {
            tanya: 'Salah satu akar persamaan kuadrat x² − 7x + 12 = 0 adalah ....',
            opsi: ['−4', '−3', '2', '3'],
            kunci: '3',
            jebakan: {
              '−4': 'Substitusi −4 menghasilkan 16 + 28 + 12 = 56 ≠ 0.',
              '−3': 'Cari dua bilangan yang jumlahnya −7 dan hasil kalinya +12, yaitu −3 dan −4 sehingga faktornya (x − 3)(x − 4).',
              2: 'Substitusi 2 menghasilkan 4 − 14 + 12 = 2 ≠ 0.',
            },
            langkah: [
              'Faktorkan: (x − 3)(x − 4) = 0.',
              'Akar-akarnya adalah x = <b>3</b> atau x = 4.',
            ],
          },
          {
            tanya: 'Pada saat yang sama, tongkat setinggi 1,5 m menghasilkan bayangan sepanjang 2 m, sedangkan sebuah tiang bendera menghasilkan bayangan 8 m. Berapakah tinggi tiang bendera tersebut?',
            opsi: ['4 m', '5 m', '6 m', '10,5 m'],
            kunci: '6 m',
            jebakan: {
              '4 m': 'Bayangan tiang 4 kali lipat bayangan tongkat (8 ÷ 2 = 4), kalikan 1,5 × 4.',
              '5 m': 'Periksa kembali perkalian 1,5 × 4.',
              '10,5 m': 'Gunakan perbandingan senilai, bukan penjumlahan selisih bayangan.',
            },
            langkah: [
              'Perbandingan senilai: tinggi / 8 = 1,5 / 2.',
              'Tinggi tiang = 1,5 × (8 ÷ 2) = 1,5 × 4 = <b>6 m</b>.',
            ],
          },
          {
            tanya: 'Nilai rata-rata ulangan 5 siswa adalah 80. Ketika nilai seorang siswa baru digabungkan, rata-ratanya menjadi 82. Berapakah nilai siswa baru tersebut?',
            opsi: ['84', '88', '90', '92'],
            kunci: '92',
            jebakan: {
              84: 'Rata-rata naik 2 poin untuk keenam siswa, jadi siswa baru harus membawa tambahan 6 × 2 = 12 poin di atas 80.',
              88: 'Hitung jumlah baru 6 × 82 = 492 dikurangi jumlah lama 5 × 80 = 400.',
              90: 'Periksa kembali 492 − 400 = 92.',
            },
            langkah: [
              'Jumlah nilai 5 siswa = 5 × 80 = 400; jumlah nilai 6 siswa = 6 × 82 = 492.',
              'Nilai siswa baru = 492 − 400 = <b>92</b>.',
            ],
          },
          {
            tanya: 'Sebuah foto berukuran 20 cm × 30 cm diperbesar sebangun sehingga lebarnya menjadi 30 cm. Berapakah panjang foto setelah diperbesar?',
            opsi: ['40 cm', '42 cm', '45 cm', '50 cm'],
            kunci: '45 cm',
            jebakan: {
              '40 cm': 'Foto tidak sekadar ditambah 10 cm pada kedua sisi; skalanya 30 ÷ 20 = 1,5 kali.',
              '42 cm': 'Kalikan 30 cm dengan faktor skala 1,5.',
              '50 cm': 'Hasil 30 × 1,5 adalah 45 cm.',
            },
            langkah: [
              'Faktor perbesaran = 30 ÷ 20 = 1,5.',
              'Panjang baru = 30 × 1,5 = <b>45 cm</b>.',
            ],
          },
          {
            tanya: 'Data skor 7 peserta lomba adalah 60, 65, 70, 72, 75, 78, dan 98. Ukuran pemusatan manakah yang paling tahan terhadap satu skor 98 yang jauh lebih tinggi?',
            opsi: ['Jangkauan', 'Median', 'Modus', 'Rata-rata'],
            kunci: 'Median',
            jebakan: {
              Jangkauan: 'Jangkauan langsung membesar drastis karena menghitung nilai maksimum dikurangi minimum.',
              Modus: 'Data tersebut tidak memiliki nilai yang berulang sehingga tidak bermodus.',
              'Rata-rata': 'Rata-rata ikut tertarik naik ketika ada satu nilai ekstrem sangat tinggi.',
            },
            langkah: [
              'Median hanya bergantung pada urutan nilai tengah (72), bukan besar nilai ekstrem di ujung.',
              'Jadi ukuran yang paling tahan terhadap nilai ekstrem adalah <b>Median</b>.',
            ],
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
        judul: 'Bumi, Bulan, Tata Surya & Gerhana',
        ringkas: [
          'Rotasi Bumi pada porosnya menyebabkan pergantian siang dan malam serta gerak semu harian Matahari.',
          'Gerhana Matahari terjadi ketika Bulan berada tepat di antara Matahari dan Bumi.',
          'Daerah bayangan inti yang sangat gelap disebut umbra (gerhana total), sedangkan bayangan kabur disebut penumbra (gerhana sebagian).',
        ],
        tips: 'Ingat urutan Matahari–Bulan–Bumi (M-B-B) untuk Gerhana Matahari dan M-B-Bl untuk Gerhana Bulan.',
        lab: 'gerhana',
        soal: [
          {
            tanya: 'Saat terjadi Gerhana Matahari, benda langit yang berada tepat di tengah adalah ....',
            opsi: ['Bulan', 'Bumi', 'Mars', 'Matahari'],
            kunci: 'Bulan',
            jebakan: {
              Bumi: 'Bumi berada di tengah ketika terjadi Gerhana Bulan, bukan Gerhana Matahari.',
              Mars: 'Mars berada di luar orbit Bumi sehingga tidak dapat menghalangi cahaya Matahari ke Bumi.',
              Matahari: 'Matahari selalu menjadi sumber cahaya di salah satu ujung.',
            },
            langkah: [
              'Gerhana Matahari terjadi karena cahaya Matahari menuju Bumi tertutup oleh Bulan.',
              'Jadi benda langit di tengah adalah <b>Bulan</b>.',
            ],
          },
          {
            tanya: 'Peristiwa pergantian siang dan malam di permukaan Bumi disebabkan oleh ....',
            opsi: [
              'revolusi Bulan mengelilingi Bumi',
              'revolusi Bumi mengelilingi Matahari',
              'rotasi Bulan pada porosnya',
              'rotasi Bumi pada porosnya',
            ],
            kunci: 'rotasi Bumi pada porosnya',
            jebakan: {
              'revolusi Bulan mengelilingi Bumi': 'Revolusi Bulan menyebabkan perubahan fase Bulan (sabit, purnama).',
              'revolusi Bumi mengelilingi Matahari': 'Revolusi Bumi menyebabkan pergantian musim dan perbedaan lama siang–malam.',
              'rotasi Bulan pada porosnya': 'Rotasi Bulan tidak mengatur siang dan malam di Bumi.',
            },
            langkah: [
              'Bumi berputar pada porosnya sekali setiap ±24 jam.',
              'Bagian yang menghadap Matahari mengalami siang, jadi penyebabnya adalah <b>rotasi Bumi pada porosnya</b>.',
            ],
          },
          {
            tanya: 'Pengamat di Bumi yang tepat berada di dalam daerah bayangan umbra Bulan akan menyaksikan ....',
            opsi: [
              'Gerhana Bulan Sebagian',
              'Gerhana Bulan Total',
              'Gerhana Matahari Sebagian',
              'Gerhana Matahari Total',
            ],
            kunci: 'Gerhana Matahari Total',
            jebakan: {
              'Gerhana Bulan Sebagian': 'Gerhana Bulan terjadi ketika Bulan masuk bayangan Bumi.',
              'Gerhana Bulan Total': 'Gerhana Bulan terjadi saat Bulan berada di bayangan inti Bumi.',
              'Gerhana Matahari Sebagian': 'Gerhana Matahari Sebagian diamati dari daerah penumbra.',
            },
            langkah: [
              'Umbra adalah bayangan inti yang menutup cahaya Matahari sepenuhnya.',
              'Pengamat di daerah umbra Bulan menyaksikan <b>Gerhana Matahari Total</b>.',
            ],
          },
          {
            tanya: 'Planet terbesar di Tata Surya yang tersusun atas gas dan memiliki Bintik Merah Besar adalah ....',
            opsi: ['Jupiter', 'Mars', 'Saturnus', 'Venus'],
            kunci: 'Jupiter',
            jebakan: {
              Mars: 'Mars adalah planet berbatu yang lebih kecil daripada Bumi.',
              Saturnus: 'Saturnus adalah planet terbesar kedua yang terkenal dengan cincin esnya.',
              Venus: 'Venus adalah planet terpanas yang ukurannya hampir sama dengan Bumi.',
            },
            langkah: [
              'Planet terbesar di Tata Surya adalah <b>Jupiter</b>.',
            ],
          },
          {
            tanya: 'Pada malam hari, Bulan tampak bercahaya terang di langit meskipun bukan bintang. Mengapa hal tersebut terjadi?',
            opsi: [
              'Bulan menghasilkan panas sendiri di intinya',
              'Bulan memantulkan cahaya Matahari ke Bumi',
              'Atmosfer Bulan membakar gas di sekitarnya',
              'Cahaya lampu dari Bumi menyinari Bulan',
            ],
            kunci: 'Bulan memantulkan cahaya Matahari ke Bumi',
            jebakan: {
              'Bulan menghasilkan panas sendiri di intinya': 'Bulan tidak memancarkan cahaya sendiri seperti bintang.',
              'Atmosfer Bulan membakar gas di sekitarnya': 'Bulan hampir tidak memiliki atmosfer.',
              'Cahaya lampu dari Bumi menyinari Bulan': 'Cahaya lampu kota terlalu redup untuk menerangi Bulan.',
            },
            langkah: [
              'Bulan merupakan satelit alami yang tidak memiliki sumber cahaya sendiri.',
              'Permukaannya tampak terang karena <b>memantulkan cahaya Matahari ke Bumi</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Makanan Bergizi, Pencernaan & Pernapasan',
        ringkas: [
          'Urutan saluran pencernaan manusia: mulut → kerongkongan → lambung → usus halus → usus besar → anus.',
          'Pencernaan mekanis dilakukan gigi dan otot lambung, sedangkan sari makanan diserap terutama di usus halus.',
          'Saat bernapas, oksigen masuk melalui hidung, tenggorokan, trakea, bronkus, hingga alveolus di paru-paru.',
        ],
        tips: 'Bedakan kerongkongan (jalur makanan ke lambung) dengan tenggorokan/trakea (jalur udara ke paru-paru).',
        soal: [
          {
            tanya: 'Penyerapan sari-sari makanan ke dalam aliran darah paling utama terjadi di ....',
            opsi: ['kerongkongan', 'lambung', 'mulut', 'usus halus'],
            kunci: 'usus halus',
            jebakan: {
              kerongkongan: 'Kerongkongan hanya menyalurkan makanan dari mulut menuju lambung.',
              lambung: 'Lambung melumatkan makanan dengan asam lambung dan enzim, belum menyerap sari makanan utama.',
              mulut: 'Mulut mengunyah dan memulai pemecahan karbohidrat dengan air liur.',
            },
            langkah: [
              'Setelah dicerna halus di lambung, bubur makanan masuk ke usus halus.',
              'Dinding berjonjot pada <b>usus halus</b> menyerap sari makanan ke dalam darah.',
            ],
          },
          {
            tanya: 'Pertukaran gas oksigen dan karbon dioksida di dalam paru-paru berlangsung pada bagian ....',
            opsi: ['alveolus', 'bronkus', 'rongga hidung', 'trakea'],
            kunci: 'alveolus',
            jebakan: {
              bronkus: 'Bronkus adalah cabang saluran udara menuju paru-paru kiri dan kanan.',
              'rongga hidung': 'Rongga hidung menyaring debu dan menghangatkan udara masuk.',
              trakea: 'Trakea adalah batang tenggorokan penyalur udara.',
            },
            langkah: [
              'Alveolus berbentuk kantong udara tipis yang dikelilingi pembuluh darah kapiler.',
              'Pertukaran oksigen dan karbon dioksida berlangsung di <b>alveolus</b>.',
            ],
          },
          {
            tanya: 'Zat gizi utama yang berperan membangun dan memperbaiki sel tubuh yang rusak adalah ....',
            opsi: ['air', 'karbohidrat', 'protein', 'vitamin'],
            kunci: 'protein',
            jebakan: {
              air: 'Air membantu pelarutan dan pengaturan suhu tubuh.',
              karbohidrat: 'Karbohidrat berperan sebagai sumber tenaga utama.',
              vitamin: 'Vitamin membantu menjaga daya tahan tubuh dan kelancaran metabolisme.',
            },
            langkah: [
              'Protein (seperti pada telur, ikan, tempe, dan tahu) berfungsi sebagai zat pembangun.',
              'Jadi jawabannya adalah <b>protein</b>.',
            ],
          },
          {
            tanya: 'Budi sering makan mi instan tanpa sayur dan jarang minum air putih sehingga ia mengalami sembelit. Saran perubahan pola makan yang paling tepat untuk Budi adalah ....',
            opsi: [
              'menambah porsi makanan berserat dan air putih',
              'mengganti air putih dengan minuman bersoda',
              'mengurangi waktu tidur setiap malam',
              'menghindari seluruh buah dan sayuran',
            ],
            kunci: 'menambah porsi makanan berserat dan air putih',
            jebakan: {
              'mengganti air putih dengan minuman bersoda': 'Minuman bersoda tinggi gula tidak membantu melancarkan buang air besar.',
              'mengurangi waktu tidur setiap malam': 'Kurang tidur justru menurunkan kebugaran tubuh.',
              'menghindari seluruh buah dan sayuran': 'Buah dan sayur justru kaya serat yang dibutuhkan usus besar.',
            },
            langkah: [
              'Sembelit terjadi karena feses keras dan kurang gerak di usus besar.',
              'Serat dari sayur/buah dan cukup air putih melunakkan feses, sehingga perlu <b>menambah porsi makanan berserat dan air putih</b>.',
            ],
          },
          {
            tanya: 'Mengapa rongga hidung memiliki rambut halus dan selaput lendir?',
            opsi: [
              'Mempercepat denyut jantung saat berlari',
              'Menghasilkan oksigen baru dari dalam tubuh',
              'Menyaring debu dan melembapkan udara yang masuk',
              'Menyerap sari makanan sebelum masuk kerongkongan',
            ],
            kunci: 'Menyaring debu dan melembapkan udara yang masuk',
            jebakan: {
              'Mempercepat denyut jantung saat berlari': 'Denyut jantung diatur oleh sistem peredaran darah dan saraf.',
              'Menghasilkan oksigen baru dari dalam tubuh': 'Oksigen berasal dari udara luar, bukan diproduksi hidung.',
              'Menyerap sari makanan sebelum masuk kerongkongan': 'Hidung adalah organ pernapasan, bukan pencernaan.',
            },
            langkah: [
              'Rambut hidung menyaring partikel debu, sedangkan selaput lendir melembapkan dan menghangatkan udara.',
              'Fungsinya adalah <b>menyaring debu dan melembapkan udara yang masuk</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Gaya, Gerak, Energi & Magnet',
        ringkas: [
          'Gaya adalah tarikan atau dorongan yang dapat mengubah kecepatan, arah gerak, dan bentuk benda.',
          'Gaya gesek menahan gerak benda; permukaan kasar memperbesar gesekan, permukaan licin memperkecil gesekan.',
          'Kutub magnet senama tolak-menolak, sedangkan kutub berbeda jenis tarik-menarik.',
        ],
        tips: 'Uji langsung pasangan kutub U–S dan benda magnetis di tab Coba lab.',
        lab: 'magnet',
        soal: [
          {
            tanya: 'Apa yang terjadi jika kutub Utara magnet didekatkan ke kutub Utara magnet lain?',
            opsi: ['Berputar cepat', 'Tarik-menarik', 'Tidak bereaksi', 'Tolak-menolak'],
            kunci: 'Tolak-menolak',
            jebakan: {
              'Berputar cepat': 'Kedua kutub yang sama langsung saling menjauh, bukan berputar cepat.',
              'Tarik-menarik': 'Kutub yang saling menarik adalah kutub berbeda jenis (Utara dan Selatan).',
              'Tidak bereaksi': 'Kedua magnet memiliki medan magnet sehingga pasti saling memengaruhi.',
            },
            langkah: [
              'Utara dan Utara adalah dua kutub senama.',
              'Kutub magnet senama saling <b>tolak-menolak</b>.',
            ],
          },
          {
            tanya: 'Di antara kelompok benda berikut, manakah yang seluruhnya dapat ditarik kuat oleh magnet?',
            opsi: [
              'Karet penghapus dan penggaris plastik',
              'Kertas karton dan rautan kayu',
              'Paku besi dan klip kertas baja',
              'Sendok kayu dan botol kaca',
            ],
            kunci: 'Paku besi dan klip kertas baja',
            jebakan: {
              'Karet penghapus dan penggaris plastik': 'Karet dan plastik adalah bahan nonmagnetis.',
              'Kertas karton dan rautan kayu': 'Kertas dan kayu tidak ditarik magnet.',
              'Sendok kayu dan botol kaca': 'Kayu dan kaca termasuk bahan nonmagnetis.',
            },
            langkah: [
              'Benda feromagnetis tersusun dari besi, baja, nikel, atau kobalt.',
              'Jadi kelompok yang tepat adalah <b>paku besi dan klip kertas baja</b>.',
            ],
          },
          {
            tanya: 'Perubahan bentuk energi yang terjadi saat setrika listrik digunakan adalah ....',
            opsi: [
              'energi gerak menjadi energi listrik',
              'energi kimia menjadi energi cahaya',
              'energi listrik menjadi energi bunyi',
              'energi listrik menjadi energi panas',
            ],
            kunci: 'energi listrik menjadi energi panas',
            jebakan: {
              'energi gerak menjadi energi listrik': 'Itu adalah prinsip kerja generator atau dinamo.',
              'energi kimia menjadi energi cahaya': 'Contohnya adalah senter baterai atau lilin menyala.',
              'energi listrik menjadi energi bunyi': 'Contohnya adalah bel listrik atau pengeras suara.',
            },
            langkah: [
              'Setrika mendapat aliran listrik untuk memanaskan pelat logamnya.',
              'Perubahannya adalah <b>energi listrik menjadi energi panas</b>.',
            ],
          },
          {
            tanya: 'Ban sepeda yang sudah halus sangat berbahaya saat hujan karena mudah tergelincir. Alur kasar pada ban sepeda baru dibuat bertujuan untuk ....',
            opsi: [
              'memperbesar gaya gesek dengan permukaan jalan',
              'memperkecil gaya gravitasi di jalan basah',
              'mengurangi berat sepeda saat dikayuh',
              'menghilangkan seluruh gaya dorong pedal',
            ],
            kunci: 'memperbesar gaya gesek dengan permukaan jalan',
            jebakan: {
              'memperkecil gaya gravitasi di jalan basah': 'Alur ban tidak mengubah gaya gravitasi Bumi.',
              'mengurangi berat sepeda saat dikayuh': 'Fungsi utama alur ban bukan mengurangi massa.',
              'menghilangkan seluruh gaya dorong pedal': 'Sepeda tetap memerlukan dorongan kayuhan untuk maju.',
            },
            langkah: [
              'Jalan basah bersifat licin (gesekan kecil).',
              'Alur kasar pada ban berfungsi <b>memperbesar gaya gesek dengan permukaan jalan</b>.',
            ],
          },
          {
            tanya: 'Rantai sepeda yang berkarat terasa berat dikayuh, lalu kembali ringan setelah diberi oli pelumas. Prinsip gaya yang diterapkan adalah ....',
            opsi: [
              'memperbesar gaya gravitasi pada roda',
              'memperkecil gaya gesek antarlogam',
              'menambah gaya magnet pada rantai',
              'mengubah gaya otot menjadi gaya pegas',
            ],
            kunci: 'memperkecil gaya gesek antarlogam',
            jebakan: {
              'memperbesar gaya gravitasi pada roda': 'Pelumas tidak memengaruhi gravitasi.',
              'menambah gaya magnet pada rantai': 'Oli tidak membuat logam menjadi magnet.',
              'mengubah gaya otot menjadi gaya pegas': 'Tidak ada pegas yang digerakkan oleh oli.',
            },
            langkah: [
              'Oli pelumas melapisi permukaan logam sehingga gesekan berkurang.',
              'Prinsipnya adalah <b>memperkecil gaya gesek antarlogam</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Bagian Tumbuhan, Fotosintesis & Perkembangbiakan',
        ringkas: [
          'Akar menyerap air dan mineral, batang menyalurkannya, dan daun memasak makanan melalui fotosintesis.',
          'Fotosintesis memerlukan cahaya matahari, air, karbon dioksida, serta klorofil, lalu menghasilkan glukosa dan oksigen.',
          'Penyerbukan adalah jatuhnya serbuk sari ke kepala putik sebagai awal perkembangbiakan generatif.',
        ],
        tips: 'Ingat bahan masuk fotosintesis (air + CO₂ + cahaya) dan hasilnya (makanan + oksigen).',
        soal: [
          {
            tanya: 'Bagian tumbuhan yang berfungsi utama menyerap air dan mineral dari dalam tanah adalah ....',
            opsi: ['akar', 'bunga', 'daun', 'kelopak'],
            kunci: 'akar',
            jebakan: {
              bunga: 'Bunga berperan sebagai alat perkembangbiakan generatif.',
              daun: 'Daun berperan utama dalam fotosintesis dan penguapan.',
              kelopak: 'Kelopak melindungi bunga saat masih kuncup.',
            },
            langkah: [
              'Rambut-rambut <b>akar</b> menembus tanah untuk menyerap air dan unsur hara.',
            ],
          },
          {
            tanya: 'Gas yang dilepaskan tumbuhan hijau ke udara sebagai hasil fotosintesis adalah ....',
            opsi: ['karbon dioksida', 'metana', 'nitrogen', 'oksigen'],
            kunci: 'oksigen',
            jebakan: {
              'karbon dioksida': 'Karbon dioksida justru gas yang diserap daun untuk fotosintesis.',
              metana: 'Metana bukan hasil proses fotosintesis.',
              nitrogen: 'Nitrogen tidak diproduksi melalui fotosintesis.',
            },
            langkah: [
              'Fotosintesis mengubah air dan karbon dioksida menjadi glukosa serta gas <b>oksigen</b>.',
            ],
          },
          {
            tanya: 'Peristiwa jatuhnya serbuk sari ke kepala putik pada bunga disebut ....',
            opsi: ['fotosintesis', 'metamorfosis', 'penguapan', 'penyerbukan'],
            kunci: 'penyerbukan',
            jebakan: {
              fotosintesis: 'Fotosintesis adalah proses pembuatan makanan di daun.',
              metamorfosis: 'Metamorfosis adalah perubahan bentuk tubuh pada hewan tertentu.',
              penguapan: 'Penguapan adalah keluarnya uap air dari permukaan daun.',
            },
            langkah: [
              'Serbuk sari dari benang sari berpindah ke kepala putik melalui proses <b>penyerbukan</b>.',
            ],
          },
          {
            tanya: 'Dua pot tanaman sejenis disiram sama banyak. Pot A diletakkan di halaman terang, sedangkan Pot B ditutup kotak kardus gelap selama seminggu. Kondisi yang paling mungkin terjadi pada Pot B adalah ....',
            opsi: [
              'daunnya menguning dan pertumbuhannya melemah',
              'daunnya bertambah hijau pekat dan rimbun',
              'bunganya mekar dua kali lebih cepat',
              'akarnya berubah menjadi batang berkayu',
            ],
            kunci: 'daunnya menguning dan pertumbuhannya melemah',
            jebakan: {
              'daunnya bertambah hijau pekat dan rimbun': 'Tanpa cahaya matahari, tumbuhan tidak dapat berfotosintesis dan membentuk klorofil secara optimal.',
              'bunganya mekar dua kali lebih cepat': 'Kekurangan energi cahaya justru menghambat pertumbuhan.',
              'akarnya berubah menjadi batang berkayu': 'Ketiadaan cahaya tidak mengubah akar menjadi batang.',
            },
            langkah: [
              'Tanaman membutuhkan cahaya matahari untuk fotosintesis dan menjaga zat hijau daun.',
              'Di tempat gelap, <b>daunnya menguning dan pertumbuhannya melemah</b>.',
            ],
          },
          {
            tanya: 'Contoh tumbuhan yang berkembang biak secara vegetatif alami menggunakan tunas adalah ....',
            opsi: ['jagung dan padi', 'kacang tanah dan kedelai', 'mangga dan rambutan', 'pisang dan bambu'],
            kunci: 'pisang dan bambu',
            jebakan: {
              'jagung dan padi': 'Jagung dan padi berkembang biak secara generatif dengan biji.',
              'kacang tanah dan kedelai': 'Keduanya berkembang biak dengan biji.',
              'mangga dan rambutan': 'Keduanya secara alami berkembang biak dengan biji.',
            },
            langkah: [
              'Tunas baru tumbuh langsung di dekat induk pada tanaman <b>pisang dan bambu</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Wujud Zat & Perubahannya',
        ringkas: [
          'Zat padat memiliki bentuk dan volume tetap; zat cair mengikuti wadah; gas mengisi seluruh ruang.',
          'Menerima panas menyebabkan mencair (padat→cair), menguap (cair→gas), dan menyublim (padat→gas).',
          'Melepaskan panas menyebabkan membeku (cair→padat), mengembun (gas→cair), dan mengkristal (gas→padat).',
        ],
        tips: 'Perhatikan arah panasnya: jika makin panas biasanya mencair atau menguap; jika makin dingin biasanya membeku atau mengembun.',
        soal: [
          {
            tanya: 'Benda yang volumenya tetap, tetapi bentuknya selalu mengikuti bentuk wadahnya adalah zat ....',
            opsi: ['cair', 'gas', 'padat', 'plasma'],
            kunci: 'cair',
            jebakan: {
              gas: 'Gas memiliki bentuk dan volume yang berubah mengikuti seluruh ruang wadah.',
              padat: 'Zat padat mempertahankan bentuk dan volumenya sendiri.',
              plasma: 'Bukan merupakan wujud zat cair di dalam wadah sehari-hari.',
            },
            langkah: [
              'Air yang dituang dari botol ke gelas berubah bentuk mengikuti gelas, tetapi volumenya tetap.',
              'Sifat tersebut dimiliki zat <b>cair</b>.',
            ],
          },
          {
            tanya: 'Pada pagi hari sering tampak titik-titik air di permukaan daun meskipun malam sebelumnya tidak hujan. Peristiwa perubahan wujud yang terjadi adalah ....',
            opsi: ['membeku', 'mencair', 'mengembun', 'menguap'],
            kunci: 'mengembun',
            jebakan: {
              membeku: 'Membeku mengubah cair menjadi padat (es).',
              mencair: 'Mencair mengubah padat menjadi cair.',
              menguap: 'Menguap mengubah air menjadi gas/uap.',
            },
            langkah: [
              'Uap air di udara mendingin pada malam hari lalu berubah menjadi titik-titik air.',
              'Perubahan gas menjadi cair disebut <b>mengembun</b>.',
            ],
          },
          {
            tanya: 'Kapur barus yang diletakkan di lemari pakaian lama-kelamaan mengecil dan habis tanpa menjadi cairan. Perubahan wujud tersebut disebut ....',
            opsi: ['membeku', 'mengembun', 'menguap', 'menyublim'],
            kunci: 'menyublim',
            jebakan: {
              membeku: 'Membeku adalah perubahan dari cair ke padat.',
              mengembun: 'Mengembun adalah perubahan dari gas ke cair.',
              menguap: 'Menguap adalah perubahan dari cair ke gas.',
            },
            langkah: [
              'Kapur barus berubah langsung dari zat padat menjadi gas beraroma.',
              'Proses padat ke gas disebut <b>menyublim</b>.',
            ],
          },
          {
            tanya: 'Bagian luar gelas berisi es batu menjadi basah oleh butiran air. Penjelasan ilmiah yang paling tepat untuk kejadian tersebut adalah ....',
            opsi: [
              'air es merembes menembus dinding kaca gelas',
              'es batu menyublim melalui lubang kecil kaca',
              'uap air di udara sekitar gelas mendingin lalu mengembun',
              'kaca gelas mencair sedikit karena suhu dingin',
            ],
            kunci: 'uap air di udara sekitar gelas mendingin lalu mengembun',
            jebakan: {
              'air es merembes menembus dinding kaca gelas': 'Kaca bersifat kedap air sehingga air tidak menembusnya.',
              'es batu menyublim melalui lubang kecil kaca': 'Tidak ada lubang yang ditembus uap es.',
              'kaca gelas mencair sedikit karena suhu dingin': 'Kaca hanya meleleh pada suhu sangat tinggi.',
            },
            langkah: [
              'Dinding gelas yang dingin menurunkan suhu uap air di udara luar.',
              'Akibatnya <b>uap air di udara sekitar gelas mendingin lalu mengembun</b>.',
            ],
          },
          {
            tanya: 'Agar pakaian basah lebih cepat kering tanpa mesin pengering, tindakan yang paling efektif adalah ....',
            opsi: [
              'melipat pakaian rapat lalu meletakkannya di tempat teduh',
              'membentangkan pakaian di tempat terbuka yang hangat dan berangin',
              'menutup pakaian dengan plastik rapat di dalam ruangan',
              'menumpuk beberapa pakaian basah pada satu gantungan',
            ],
            kunci: 'membentangkan pakaian di tempat terbuka yang hangat dan berangin',
            jebakan: {
              'melipat pakaian rapat lalu meletakkannya di tempat teduh': 'Permukaan yang tertutup memperlambat penguapan.',
              'menutup pakaian dengan plastik rapat di dalam ruangan': 'Uap air terperangkap sehingga penguapan terhambat.',
              'menumpuk beberapa pakaian basah pada satu gantungan': 'Luas permukaan penguapan menjadi sempit.',
            },
            langkah: [
              'Penguapan makin cepat jika permukaan diperluas, suhu hangat, dan ada aliran angin.',
              'Cara terbaik adalah <b>membentangkan pakaian di tempat terbuka yang hangat dan berangin</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Ekosistem, Rantai Makanan & Pelestarian Alam',
        ringkas: [
          'Rantai makanan menunjukkan aliran energi dari produsen (tumbuhan) ke konsumen tingkat I, II, III, lalu pengurai.',
          'Hubungan saling menguntungkan disebut simbiosis mutualisme (misalnya lebah dan bunga).',
          'Hilangnya satu makhluk hidup dalam rantai makanan dapat mengganggu keseimbangan ekosistem.',
        ],
        tips: 'Tanyakan: siapa pemangsanya dan siapa mangsanya saat menganalisis dampak perubahan populasi.',
        soal: [
          {
            tanya: 'Pada rantai makanan rumput → belalang → katak → ular, makhluk hidup yang berperan sebagai produsen adalah ....',
            opsi: ['belalang', 'katak', 'rumput', 'ular'],
            kunci: 'rumput',
            jebakan: {
              belalang: 'Belalang adalah konsumen tingkat I (pemakan tumbuhan).',
              katak: 'Katak adalah konsumen tingkat II.',
              ular: 'Ular adalah konsumen tingkat III.',
            },
            langkah: [
              'Produsen adalah makhluk hidup yang membuat makanannya sendiri melalui fotosintesis.',
              'Jadi produsennya adalah <b>rumput</b>.',
            ],
          },
          {
            tanya: 'Jamur dan bakteri yang menguraikan sisa daun serta bangkai menjadi zat hara tanah berperan sebagai ....',
            opsi: ['konsumen tingkat I', 'konsumen tingkat II', 'pengurai', 'produsen'],
            kunci: 'pengurai',
            jebakan: {
              'konsumen tingkat I': 'Konsumen tingkat I adalah herbivora pemakan tumbuhan.',
              'konsumen tingkat II': 'Konsumen tingkat II memakan konsumen tingkat I.',
              produsen: 'Produsen adalah tumbuhan hijau.',
            },
            langkah: [
              'Organisme pemecah sisa makhluk hidup menjadi unsur hara disebut <b>pengurai</b> (dekomposer).',
            ],
          },
          {
            tanya: 'Hubungan antara lebah yang mendapat nektar dan bunga yang terbantu proses penyerbukannya disebut simbiosis ....',
            opsi: ['komensalisme', 'kompetisi', 'mutualisme', 'parasitisme'],
            kunci: 'mutualisme',
            jebakan: {
              komensalisme: 'Komensalisme menguntungkan satu pihak, sedangkan pihak lain tidak untung dan tidak rugi.',
              kompetisi: 'Kompetisi adalah persaingan memperebutkan sumber daya yang sama.',
              parasitisme: 'Parasitisme merugikan salah satu pihak.',
            },
            langkah: [
              'Kedua makhluk hidup sama-sama memperoleh manfaat.',
              'Hubungan saling menguntungkan disebut simbiosis <b>mutualisme</b>.',
            ],
          },
          {
            tanya: 'Di sawah terdapat rantai makanan: padi → tikus → ular → elang. Apabila populasi ular menurun drastis akibat perburuan liar, dampak yang paling mungkin terjadi dalam waktu dekat adalah ....',
            opsi: [
              'populasi elang bertambah pesat',
              'populasi padi meningkat tajam',
              'populasi tikus meningkat tajam',
              'seluruh padi berubah menjadi pengurai',
            ],
            kunci: 'populasi tikus meningkat tajam',
            jebakan: {
              'populasi elang bertambah pesat': 'Elang kehilangan sumber makanannya sehingga jumlahnya cenderung turun.',
              'populasi padi meningkat tajam': 'Tikus bertambah banyak sehingga tanaman padi justru lebih banyak dimakan.',
              'seluruh padi berubah menjadi pengurai': 'Padi tetap produsen, bukan pengurai.',
            },
            langkah: [
              'Ular adalah pemangsa tikus.',
              'Jika ular berkurang drastis, pemangsa tikus sedikit sehingga <b>populasi tikus meningkat tajam</b>.',
            ],
          },
          {
            tanya: 'Hutan bakau (mangrove) di tepi pantai sangat penting dilestarikan karena berfungsi untuk ....',
            opsi: [
              'menahan abrasi ombak dan menjadi tempat hidup biota laut',
              'mengubah air laut menjadi air tawar secara langsung',
              'menghentikan seluruh angin laut sepanjang tahun',
              'menghasilkan bahan bakar minyak bagi kapal nelayan',
            ],
            kunci: 'menahan abrasi ombak dan menjadi tempat hidup biota laut',
            jebakan: {
              'mengubah air laut menjadi air tawar secara langsung': 'Akar bakau menyaring garam bagi dirinya, bukan mengubah seluruh laut jadi tawar.',
              'menghentikan seluruh angin laut sepanjang tahun': 'Bakau meredam angin kencang, bukan menghentikan semua angin.',
              'menghasilkan bahan bakar minyak bagi kapal nelayan': 'Hutan bakau bukan penghasil bahan bakar minyak.',
            },
            langkah: [
              'Akar bakau yang kuat menahan kikisan ombak (abrasi) sekaligus menjadi tempat berlindung ikan dan kepiting.',
              'Fungsinya adalah <b>menahan abrasi ombak dan menjadi tempat hidup biota laut</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Cahaya, Bunyi & Listrik Sederhana',
        ringkas: [
          'Cahaya merambat lurus, menembus benda bening, dapat dipantulkan, dan dibiaskan.',
          'Bunyi dihasilkan benda bergetar dan membutuhkan medium (padat, cair, atau gas) untuk merambat.',
          'Pada rangkaian seri, jika satu lampu padam semua lampu padam; pada rangkaian paralel, lampu lain tetap menyala.',
        ],
        tips: 'Bandingkan langsung rangkaian seri dan paralel pada tab Coba lab.',
        lab: 'listrik',
        soal: [
          {
            tanya: 'Pensil yang dimasukkan sebagian ke dalam gelas berisi air jernih tampak seperti patah. Peristiwa ini membuktikan bahwa cahaya dapat ....',
            opsi: ['dibiaskan', 'dipadatkan', 'diserap total', 'merambat melingkar'],
            kunci: 'dibiaskan',
            jebakan: {
              dipadatkan: 'Cahaya bukan zat yang dapat dipadatkan.',
              'diserap total': 'Jika diserap total, pensil tidak akan terlihat.',
              'merambat melingkar': 'Cahaya merambat lurus dalam satu medium yang sama.',
            },
            langkah: [
              'Cahaya berpindah antara dua medium berbeda kerapatan (udara dan air) sehingga arah rambatnya berbelok.',
              'Peristiwa pembelokan cahaya ini disebut <b>dibiaskan</b>.',
            ],
          },
          {
            tanya: 'Mengapa para astronot di ruang angkasa hampa udara berkomunikasi menggunakan radio, bukan berbicara langsung?',
            opsi: [
              'Bunyi memerlukan medium untuk merambat',
              'Cahaya Matahari menghapus suara manusia',
              'Gravitasi membuat pita suara berhenti bergetar',
              'Suhu dingin mengubah suara menjadi cahaya',
            ],
            kunci: 'Bunyi memerlukan medium untuk merambat',
            jebakan: {
              'Cahaya Matahari menghapus suara manusia': 'Cahaya tidak menghapus gelombang bunyi.',
              'Gravitasi membuat pita suara berhenti bergetar': 'Pita suara tetap dapat bergetar di dalam helm berudara.',
              'Suhu dingin mengubah suara menjadi cahaya': 'Gelombang bunyi tidak berubah menjadi cahaya karena suhu.',
            },
            langkah: [
              'Ruang angkasa hampa udara sehingga tidak ada partikel perantara getaran.',
              'Karena <b>bunyi memerlukan medium untuk merambat</b>, dipakai gelombang radio.',
            ],
          },
          {
            tanya: 'Dua lampu dipasang dalam rangkaian paralel ke sebuah baterai. Jika salah satu lampu dilepas dari dudukannya, keadaan lampu yang satunya adalah ....',
            opsi: [
              'langsung padam seketika',
              'menyala redup lalu padam',
              'tetap menyala karena punya jalur arus sendiri',
              'berkedip bergantian tanpa baterai',
            ],
            kunci: 'tetap menyala karena punya jalur arus sendiri',
            jebakan: {
              'langsung padam seketika': 'Semua lampu ikut padam adalah ciri rangkaian seri, bukan paralel.',
              'menyala redup lalu padam': 'Jalur cabang paralel yang lain tetap tertutup sehingga arus mengalir penuh.',
              'berkedip bergantian tanpa baterai': 'Lampu tetap membutuhkan sumber energi baterai.',
            },
            langkah: [
              'Rangkaian paralel memiliki cabang jalur arus terpisah bagi setiap lampu.',
              'Jadi lampu lainnya <b>tetap menyala karena punya jalur arus sendiri</b>.',
            ],
          },
          {
            tanya: 'Kabel listrik di rumah dilapisi bahan plastik atau karet pada bagian luarnya dengan tujuan ....',
            opsi: [
              'menambah besar arus listrik di dalam tembaga',
              'menghemat panjang kabel yang dipasang',
              'melindungi pengguna dari sengatan listrik sebagai isolator',
              'mengubah arus listrik menjadi panas lebih cepat',
            ],
            kunci: 'melindungi pengguna dari sengatan listrik sebagai isolator',
            jebakan: {
              'menambah besar arus listrik di dalam tembaga': 'Plastik dan karet tidak menghantarkan listrik.',
              'menghemat panjang kabel yang dipasang': 'Pelapis tidak mengurangi panjang kabel.',
              'mengubah arus listrik menjadi panas lebih cepat': 'Kabel justru harus aman dan tidak panas berlebih.',
            },
            langkah: [
              'Plastik dan karet adalah isolator (penghambat arus listrik).',
              'Tujuannya adalah <b>melindungi pengguna dari sengatan listrik sebagai isolator</b>.',
            ],
          },
          {
            tanya: 'Lampu-lampu di setiap ruangan rumah dipasang secara paralel, bukan seri. Alasan paling tepat dari pilihan instalasi tersebut adalah ....',
            opsi: [
              'setiap ruangan dapat dinyalakan atau dimatikan secara terpisah',
              'semua ruangan selalu menyala bersama sepanjang hari',
              'jumlah kabel yang dipakai jauh lebih sedikit',
              'baterai tidak diperlukan lagi untuk lampu senter',
            ],
            kunci: 'setiap ruangan dapat dinyalakan atau dimatikan secara terpisah',
            jebakan: {
              'semua ruangan selalu menyala bersama sepanjang hari': 'Justru rangkaian seri yang memaksa semua lampu menyala atau mati bersamaan.',
              'jumlah kabel yang dipakai jauh lebih sedikit': 'Rangkaian paralel umumnya memakai kabel lebih banyak daripada seri.',
              'baterai tidak diperlukan lagi untuk lampu senter': 'Tidak berhubungan dengan instalasi listrik rumah.',
            },
            langkah: [
              'Dengan rangkaian paralel dan sakelar tiap cabang, lampu kamar bisa dimatikan tanpa memadamkan lampu ruang tamu.',
              'Jadi alasannya adalah <b>setiap ruangan dapat dinyalakan atau dimatikan secara terpisah</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Siklus Air, Cuaca & Keragaman Geografis Indonesia',
        ringkas: [
          'Siklus air meliputi penguapan (evaporasi), pembentukan awan (kondensasi), hujan (presipitasi), dan penyerapan ke tanah (infiltrasi).',
          'Indonesia terletak di antara dua benua (Asia dan Australia) serta dua samudra (Hindia dan Pasifik).',
          'Wilayah Indonesia bercorak maritim dan agraris sehingga kaya hasil laut sekaligus pertanian.',
        ],
        tips: 'Ingat urutan siklus air: naik jadi uap → berkumpul jadi awan → turun jadi hujan → meresap ke tanah.',
        soal: [
          {
            tanya: 'Tahap perubahan uap air di atmosfer yang mendingin dan berkumpul membentuk awan pada siklus air disebut ....',
            opsi: ['evaporasi', 'infiltrasi', 'kondensasi', 'presipitasi'],
            kunci: 'kondensasi',
            jebakan: {
              evaporasi: 'Evaporasi adalah penguapan air dari laut, sungai, atau danau.',
              infiltrasi: 'Infiltrasi adalah meresapnya air hujan ke dalam pori-pori tanah.',
              presipitasi: 'Presipitasi adalah turunnya titik air hujan ke permukaan Bumi.',
            },
            langkah: [
              'Uap air mendingin menjadi butiran air kecil penyusun awan.',
              'Tahap pengembunan membentuk awan ini disebut <b>kondensasi</b>.',
            ],
          },
          {
            tanya: 'Hampir seluruh halaman permukiman kota ditutup beton tanpa ruang tanah terbuka. Dampak yang paling mungkin terjadi saat hujan deras adalah ....',
            opsi: [
              'cadangan air tanah meningkat drastis',
              'infiltrasi terhambat sehingga mudah terjadi genangan banjir',
              'penguapan air laut langsung berhenti',
              'awan hujan tidak dapat terbentuk lagi',
            ],
            kunci: 'infiltrasi terhambat sehingga mudah terjadi genangan banjir',
            jebakan: {
              'cadangan air tanah meningkat drastis': 'Beton menutup pori tanah sehingga air sulit meresap ke dalam tanah.',
              'penguapan air laut langsung berhenti': 'Beton di kota tidak menghentikan penguapan di laut.',
              'awan hujan tidak dapat terbentuk lagi': 'Pembentukan awan tetap berlangsung di atmosfer.',
            },
            langkah: [
              'Permukaan kedap air menghalangi proses infiltrasi (resapan).',
              'Air mengalir di permukaan sehingga <b>infiltrasi terhambat dan mudah terjadi genangan banjir</b>.',
            ],
          },
          {
            tanya: 'Indonesia disebut negara maritim karena ....',
            opsi: [
              'seluruh wilayahnya berupa padang pasir luas',
              'wilayah perairan lautnya sangat luas dengan ribuan pulau',
              'tidak memiliki pegunungan atau dataran tinggi',
              'hanya memiliki satu musim dingin sepanjang tahun',
            ],
            kunci: 'wilayah perairan lautnya sangat luas dengan ribuan pulau',
            jebakan: {
              'seluruh wilayahnya berupa padang pasir luas': 'Indonesia beriklim tropis dengan hutan dan laut luas.',
              'tidak memiliki pegunungan atau dataran tinggi': 'Indonesia memiliki banyak gunung dan dataran tinggi.',
              'hanya memiliki satu musim dingin sepanjang tahun': 'Indonesia memiliki dua musim, yaitu hujan dan kemarau.',
            },
            langkah: [
              'Sebagian besar wilayah Indonesia adalah laut yang menghubungkan ribuan pulau.',
              'Oleh karena itu, Indonesia disebut negara maritim karena <b>wilayah perairan lautnya sangat luas dengan ribuan pulau</b>.',
            ],
          },
          {
            tanya: 'Contoh sumber daya alam yang dapat diperbarui secara alami adalah ....',
            opsi: [
              'air, cahaya matahari, dan hutan',
              'batu bara, minyak bumi, dan gas alam',
              'emas, timah, dan nikel',
              'minyak bumi, bauksit, dan besi',
            ],
            kunci: 'air, cahaya matahari, dan hutan',
            jebakan: {
              'batu bara, minyak bumi, dan gas alam': 'Bahan bakar fosil memerlukan jutaan tahun untuk terbentuk sehingga tidak dapat diperbarui.',
              'emas, timah, dan nikel': 'Barang tambang logam jumlahnya terbatas dan tidak dapat diperbarui.',
              'minyak bumi, bauksit, dan besi': 'Ketiganya termasuk sumber daya tambang tak terbarukan.',
            },
            langkah: [
              'Air mengalami siklus, cahaya matahari terus tersedia, dan hutan dapat ditanam kembali.',
              'Kelompok yang dapat diperbarui adalah <b>air, cahaya matahari, dan hutan</b>.',
            ],
          },
          {
            tanya: 'Secara geografis, wilayah Indonesia berada di antara dua samudra, yaitu ....',
            opsi: [
              'Samudra Arktik dan Samudra Atlantik',
              'Samudra Atlantik dan Samudra Hindia',
              'Samudra Hindia dan Samudra Pasifik',
              'Samudra Pasifik dan Samudra Arktik',
            ],
            kunci: 'Samudra Hindia dan Samudra Pasifik',
            jebakan: {
              'Samudra Arktik dan Samudra Atlantik': 'Kedua samudra tersebut tidak mengapit Indonesia.',
              'Samudra Atlantik dan Samudra Hindia': 'Samudra Atlantik berada di antara Amerika dan Eropa–Afrika.',
              'Samudra Pasifik dan Samudra Arktik': 'Samudra Arktik terletak di sekitar Kutub Utara.',
            },
            langkah: [
              'Indonesia diapit Benua Asia–Australia serta <b>Samudra Hindia dan Samudra Pasifik</b>.',
            ],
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
        judul: 'Ide Pokok, Gagasan Pendukung & Simpulan Paragraf',
        ringkas: [
          'Ide pokok adalah inti pembahasan utama yang menjiwai seluruh paragraf.',
          'Paragraf deduktif menempatkan kalimat utama di awal, sedangkan paragraf induktif menempatkannya di akhir.',
          'Simpulan merangkum inti seluruh informasi penting secara ringkas dan akurat.',
        ],
        tips: 'Setelah membaca paragraf, tanyakan pada dirimu: paragraf ini sebenarnya membicarakan hal utama apa?',
        soal: [
          {
            tanya: 'Paragraf yang kalimat utamanya terletak di awal paragraf disebut paragraf ....',
            opsi: ['campuran', 'deduktif', 'induktif', 'naratif'],
            kunci: 'deduktif',
            jebakan: {
              campuran: 'Paragraf campuran menempatkan kalimat utama di awal dan ditegaskan lagi di akhir.',
              induktif: 'Paragraf induktif menempatkan kalimat utama di akhir paragraf.',
              naratif: 'Naratif adalah jenis teks cerita, bukan letak kalimat utama.',
            },
            langkah: [
              'Ingat kunci mudah: D = Depan (Deduktif di awal paragraf).',
              'Jadi jawabannya adalah <b>deduktif</b>.',
            ],
          },
          {
            tanya: 'Bacalah paragraf berikut! "Kebun sekolah kami sangat bermanfaat. Siswa belajar menanam bayam dan kangkung di sana. Hasil panennya diolah menjadi sayur bergizi saat kegiatan makan bersama." Ide pokok paragraf tersebut adalah ....',
            opsi: [
              'cara memasak sayur kangkung',
              'jadwal kegiatan makan bersama',
              'manfaat kebun sekolah bagi siswa',
              'teknik menyiram tanaman bayam',
            ],
            kunci: 'manfaat kebun sekolah bagi siswa',
            jebakan: {
              'cara memasak sayur kangkung': 'Paragraf tidak menjelaskan langkah memasak.',
              'jadwal kegiatan makan bersama': 'Tidak ada informasi jadwal dalam paragraf.',
              'teknik menyiram tanaman bayam': 'Penyiraman tidak dibahas dalam teks.',
            },
            langkah: [
              'Kalimat pertama menjadi inti yang dijelaskan oleh kalimat kedua dan ketiga.',
              'Ide pokoknya adalah <b>manfaat kebun sekolah bagi siswa</b>.',
            ],
          },
          {
            tanya: 'Bacalah paragraf berikut! "Sampah plastik menyumbat selokan. Air hujan meluap ke jalan raya dan halaman rumah warga. Oleh karena itu, kebiasaan membuang sampah sembarangan harus segera dihentikan." Letak kalimat utama paragraf tersebut berada di ....',
            opsi: [
              'akhir paragraf (induktif)',
              'awal dan akhir paragraf (campuran)',
              'awal paragraf (deduktif)',
              'tengah paragraf',
            ],
            kunci: 'akhir paragraf (induktif)',
            jebakan: {
              'awal dan akhir paragraf (campuran)': 'Kalimat pertama hanya menyebutkan salah satu penyebab, bukan simpulan umum.',
              'awal paragraf (deduktif)': 'Dua kalimat pertama berisi akibat khusus yang mengarah ke simpulan akhir.',
              'tengah paragraf': 'Kalimat tengah masih berupa gagasan penjelas.',
            },
            langkah: [
              'Frasa "Oleh karena itu" pada kalimat terakhir menandai simpulan umum paragraf.',
              'Kalimat utamanya berada di <b>akhir paragraf (induktif)</b>.',
            ],
          },
          {
            tanya: 'Perhatikan bacaan berikut! "Rina membawa botol minum sendiri ke sekolah. Ia juga memakai kotak bekal yang bisa dicuci ulang dan menolak kantong plastik sekali pakai." Simpulan yang paling tepat tentang Rina adalah ....',
            opsi: [
              'Rina berusaha mengurangi sampah plastik sekali pakai',
              'Rina lupa membawa uang saku ke kantin',
              'Rina tidak menyukai makanan yang dijual di sekolah',
              'Rina menjual botol minum kepada teman-temannya',
            ],
            kunci: 'Rina berusaha mengurangi sampah plastik sekali pakai',
            jebakan: {
              'Rina lupa membawa uang saku ke kantin': 'Teks tidak menyebutkan hal tentang uang saku.',
              'Rina tidak menyukai makanan yang dijual di sekolah': 'Tidak ada keterangan bahwa Rina tidak menyukai makanan kantin.',
              'Rina menjual botol minum kepada teman-temannya': 'Rina membawa botol untuk dipakai sendiri.',
            },
            langkah: [
              'Ketiga kebiasaan Rina sama-sama bertujuan mencegah timbulnya sampah sekali pakai.',
              'Simpulannya: <b>Rina berusaha mengurangi sampah plastik sekali pakai</b>.',
            ],
          },
          {
            tanya: 'Fungsi utama gagasan pendukung di dalam sebuah paragraf adalah ....',
            opsi: [
              'mengganti topik bacaan menjadi cerita baru',
              'menjelaskan atau memberi contoh bagi ide pokok',
              'menghilangkan kalimat utama agar lebih pendek',
              'menulis daftar pustaka di setiap kalimat',
            ],
            kunci: 'menjelaskan atau memberi contoh bagi ide pokok',
            jebakan: {
              'mengganti topik bacaan menjadi cerita baru': 'Gagasan pendukung harus tetap padu dengan ide pokok.',
              'menghilangkan kalimat utama agar lebih pendek': 'Kalimat utama justru diperkuat, bukan dihilangkan.',
              'menulis daftar pustaka di setiap kalimat': 'Daftar pustaka diletakkan di akhir karya tulis, bukan tiap paragraf.',
            },
            langkah: [
              'Gagasan pendukung merinci, menguraikan, atau mencontohkan inti paragraf.',
              'Fungsinya adalah <b>menjelaskan atau memberi contoh bagi ide pokok</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Kalimat Efektif, Kata Baku & EYD Edisi V',
        ringkas: [
          'Kalimat efektif singkat, jelas, tidak boros kata, dan memiliki struktur subjek–predikat yang utuh.',
          'Kata depan "di", "ke", dan "dari" yang menunjukkan tempat ditulis terpisah, sedangkan awalan "di-" ditulis serangkai.',
          'Huruf kapital dipakai di awal kalimat, nama orang, nama geografi, hari, dan kata ganti Tuhan.',
        ],
        tips: 'Uji kata "di": jika bisa diganti menjadi "me-" (ditulis → menulis), tulis serangkai; jika menunjuk tempat (di sekolah), tulis terpisah.',
        soal: [
          {
            tanya: 'Manakah penulisan kalimat yang paling efektif?',
            opsi: [
              'Para siswa berbaris rapi.',
              'Para siswa-siswa berbaris rapi.',
              'Semua para siswa berbaris rapi.',
              'Siswa semuanya pada berbaris rapi.',
            ],
            kunci: 'Para siswa berbaris rapi.',
            jebakan: {
              'Para siswa-siswa berbaris rapi.': 'Kata "para" sudah bermakna jamak sehingga tidak perlu diulang dengan "siswa-siswa".',
              'Semua para siswa berbaris rapi.': 'Kata "semua" dan "para" sama-sama menyatakan jamak sehingga boros kata.',
              'Siswa semuanya pada berbaris rapi.': 'Kata "pada" dan "semuanya" membuat kalimat tidak baku dan bertele-tele.',
            },
            langkah: [
              'Hindari bentuk penanda jamak ganda.',
              'Kalimat paling tepat adalah <b>Para siswa berbaris rapi.</b>',
            ],
          },
          {
            tanya: 'Manakah penulisan kata depan dan imbuhan "di" yang tepat sesuai EYD Edisi V?',
            opsi: [
              'Buku cerita itu diletakkan di atas meja.',
              'Buku cerita itu diletakkan diatas meja.',
              'Buku cerita itu di letakkan di atas meja.',
              'Buku cerita itu di letakkan diatas meja.',
            ],
            kunci: 'Buku cerita itu diletakkan di atas meja.',
            jebakan: {
              'Buku cerita itu diletakkan diatas meja.': 'Kata "di atas" menyatakan tempat sehingga harus ditulis terpisah.',
              'Buku cerita itu di letakkan di atas meja.': 'Kata "diletakkan" adalah kata kerja pasif berawalan di- sehingga harus serangkai.',
              'Buku cerita itu di letakkan diatas meja.': 'Kedua bentuk penulisan "di" pada kalimat ini tertukar.',
            },
            langkah: [
              '"diletakkan" (bisa diubah menjadi "meletakkan") ditulis serangkai; "di atas" (tempat) ditulis terpisah.',
              'Kalimat yang benar adalah <b>Buku cerita itu diletakkan di atas meja.</b>',
            ],
          },
          {
            tanya: 'Kelompok kata yang seluruhnya merupakan kata baku sesuai KBBI adalah ....',
            opsi: [
              'aktifitas, analisa, resiko',
              'aktivitas, analisis, risiko',
              'aktivitas, analisa, risiko',
              'aktifitas, analisis, resiko',
            ],
            kunci: 'aktivitas, analisis, risiko',
            jebakan: {
              'aktifitas, analisa, resiko': 'Ketiganya merupakan bentuk tidak baku.',
              'aktivitas, analisa, risiko': 'Bentuk baku dari "analisa" adalah "analisis".',
              'aktifitas, analisis, resiko': 'Bentuk bakunya adalah "aktivitas" dan "risiko".',
            },
            langkah: [
              'Menurut KBBI, bentuk baku yang benar adalah <b>aktivitas, analisis, risiko</b>.',
            ],
          },
          {
            tanya: 'Penulisan huruf kapital dan tanda baca yang tepat sesuai EYD Edisi V adalah ....',
            opsi: [
              'Pada hari senin, Dito berkunjung ke sungai Brantas.',
              'Pada hari Senin, Dito berkunjung ke Sungai Brantas.',
              'Pada Hari Senin, dito berkunjung ke Sungai Brantas.',
              'Pada hari Senin Dito berkunjung ke sungai brantas.',
            ],
            kunci: 'Pada hari Senin, Dito berkunjung ke Sungai Brantas.',
            jebakan: {
              'Pada hari senin, Dito berkunjung ke sungai Brantas.': 'Nama hari (Senin) dan nama geografi lengkap (Sungai Brantas) harus kapital.',
              'Pada Hari Senin, dito berkunjung ke Sungai Brantas.': 'Kata "hari" tidak kapital dan nama orang "Dito" wajib kapital.',
              'Pada hari Senin Dito berkunjung ke sungai brantas.': 'Kurang tanda koma setelah keterangan awal dan "Sungai Brantas" belum kapital.',
            },
            langkah: [
              'Kata "hari" ditulis kecil, sedangkan "Senin", "Dito", dan "Sungai Brantas" diawali huruf kapital.',
              'Penulisan yang benar adalah <b>Pada hari Senin, Dito berkunjung ke Sungai Brantas.</b>',
            ],
          },
          {
            tanya: 'Perhatikan kalimat berikut: "Kami membeli apel, jeruk, dan mangga di pasar." Tanda koma sebelum kata "dan" pada kalimat tersebut digunakan untuk ....',
            opsi: [
              'memisahkan unsur perincian terakhir sebelum kata penghubung',
              'mengakhiri kalimat tanya tidak langsung',
              'menggantikan kata kerja yang hilang',
              'memulai kalimat langsung dari seorang tokoh',
            ],
            kunci: 'memisahkan unsur perincian terakhir sebelum kata penghubung',
            jebakan: {
              'mengakhiri kalimat tanya tidak langsung': 'Kalimat tersebut adalah kalimat berita, bukan pertanyaan.',
              'menggantikan kata kerja yang hilang': 'Kata kerjanya ("membeli") sudah ada secara lengkap.',
              'memulai kalimat langsung dari seorang tokoh': 'Kalimat tersebut bukan kutipan langsung.',
            },
            langkah: [
              'Dalam EYD Edisi V, perincian tiga unsur atau lebih memakai tanda koma sebelum kata "dan".',
              'Fungsinya adalah <b>memisahkan unsur perincian terakhir sebelum kata penghubung</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Kosakata, Sinonim, Antonim & Imbuhan',
        ringkas: [
          'Sinonim adalah kata yang memiliki makna sama atau mirip, sedangkan antonim adalah kata yang berlawanan makna.',
          'Makna kata sebaiknya dipahami sesuai konteks kalimatnya.',
          'Imbuhan (awalan dan akhiran) mengubah jenis atau makna kata dasar, misalnya "ajar" menjadi "belajar" atau "pengajar".',
        ],
        tips: 'Coba ganti kata dalam kalimat dengan sinonimnya; jika maksud kalimat tetap sama, pilihanmu tepat.',
        soal: [
          {
            tanya: 'Bacalah kalimat berikut! "Petugas memeriksa kabel listrik dengan saksama sebelum sakelar dinyalakan." Sinonim kata "saksama" pada kalimat tersebut adalah ....',
            opsi: ['ceroboh', 'singkat', 'teliti', 'tergesa'],
            kunci: 'teliti',
            jebakan: {
              ceroboh: 'Ceroboh adalah lawan kata (antonim) dari saksama.',
              singkat: 'Singkat merujuk pada waktu atau ukuran, bukan ketelitian.',
              tergesa: 'Tergesa berarti terburu-buru, berlawanan dengan saksama.',
            },
            langkah: [
              'Dalam KBBI, saksama berarti teliti dan cermat.',
              'Sinonim yang tepat adalah <b>teliti</b>.',
            ],
          },
          {
            tanya: 'Antonim kata "hemat" pada kalimat "Keluarga kami selalu hidup hemat" adalah ....',
            opsi: ['boros', 'cermat', 'cukup', 'sederhana'],
            kunci: 'boros',
            jebakan: {
              cermat: 'Cermat bermakna sejalan dengan hemat.',
              cukup: 'Cukup bukan lawan kata dari hemat.',
              sederhana: 'Sederhana bermakna dekat dengan hemat.',
            },
            langkah: [
              'Lawan kata dari hemat (berhati-hati memakai uang/sumber daya) adalah <b>boros</b>.',
            ],
          },
          {
            tanya: 'Kata dasar "sapu" jika mendapat awalan "meN-" berubah menjadi ....',
            opsi: ['menapu', 'mensapu', 'menyapu', 'mesapu'],
            kunci: 'menyapu',
            jebakan: {
              menapu: 'Huruf s luluh menjadi ny, bukan n.',
              mensapu: 'Huruf s pada kata dasar bersuku kata dua luluh ketika bertemu meN-.',
              mesapu: 'Bentuk ini tidak sesuai kaidah peluluhan K-T-S-P.',
            },
            langkah: [
              'Kata dasar berawalan s (kaidah K-T-S-P) luluh menjadi "meny-" saat diberi awalan meN-.',
              'Jadi meN- + sapu = <b>menyapu</b>.',
            ],
          },
          {
            tanya: 'Makna imbuhan "ber-" pada kalimat "Adik bersepeda ke taman setiap sore" adalah ....',
            opsi: [
              'memiliki bagian tubuh',
              'mengeluarkan hasil',
              'menggunakan atau mengendarai',
              'menyatakan jumlah kelompok',
            ],
            kunci: 'menggunakan atau mengendarai',
            jebakan: {
              'memiliki bagian tubuh': 'Contohnya "berkumis" atau "bersayap".',
              'mengeluarkan hasil': 'Contohnya "bertelur" atau "berbuah".',
              'menyatakan jumlah kelompok': 'Contohnya "bertiga" atau "berdua".',
            },
            langkah: [
              'Bersepeda berarti mengendarai sepeda.',
              'Makna imbuhannya adalah <b>menggunakan atau mengendarai</b>.',
            ],
          },
          {
            tanya: 'Bacalah kalimat berikut! "Hujan deras membuat sungai di desa itu meluap." Makna kata "meluap" yang paling tepat sesuai konteks adalah ....',
            opsi: [
              'berubah menjadi uap karena panas matahari',
              'melimpah keluar melewati tepi sungai',
              'mengering hingga tampak dasar batunya',
              'membeku menjadi lapisan es tebal',
            ],
            kunci: 'melimpah keluar melewati tepi sungai',
            jebakan: {
              'berubah menjadi uap karena panas matahari': 'Itu makna kata "menguap", bukan "meluap".',
              'mengering hingga tampak dasar batunya': 'Hujan deras menambah air, bukan mengeringkan.',
              'membeku menjadi lapisan es tebal': 'Air sungai yang meluap tidak membeku.',
            },
            langkah: [
              'Air sungai bertambah banyak akibat hujan deras hingga meluber keluar tanggul.',
              'Artinya adalah <b>melimpah keluar melewati tepi sungai</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Teks Prosedur, Petunjuk & Formulir',
        ringkas: [
          'Teks prosedur memandu pembaca melakukan sesuatu melalui langkah-langkah yang urut dan logis.',
          'Kalimat dalam teks prosedur menggunakan kata kerja perintah (kalimat imperatif) dan keterangan cara yang jelas.',
          'Saat mengisi formulir, data diri harus ditulis sesuai fakta yang benar, rapi, dan lengkap.',
        ],
        tips: 'Uji urutan teks prosedur dengan membayangkan dirimu mempraktikkannya langkah demi langkah.',
        soal: [
          {
            tanya: 'Tujuan utama penulisan teks prosedur adalah ....',
            opsi: [
              'memandu langkah melakukan atau membuat sesuatu secara urut',
              'menceritakan kisah dongeng masa lampau',
              'menggambarkan keindahan alam pegunungan',
              'memengaruhi pembaca agar membeli barang mahal',
            ],
            kunci: 'memandu langkah melakukan atau membuat sesuatu secara urut',
            jebakan: {
              'menceritakan kisah dongeng masa lampau': 'Itu tujuan teks narasi atau dongeng.',
              'menggambarkan keindahan alam pegunungan': 'Itu tujuan teks deskripsi.',
              'memengaruhi pembaca agar membeli barang mahal': 'Itu tujuan teks iklan atau persuasi.',
            },
            langkah: [
              'Teks prosedur berisi tahapan kerja agar pembaca berhasil melakukan suatu kegiatan.',
              'Tujuannya adalah <b>memandu langkah melakukan atau membuat sesuatu secara urut</b>.',
            ],
          },
          {
            tanya: 'Perhatikan langkah acak mencuci tangan berikut: (1) Bilas dengan air mengalir hingga bersih. (2) Basahi kedua tangan dengan air. (3) Gosok seluruh bagian tangan dengan sabun selama 20 detik. (4) Keringkan tangan dengan handuk bersih. Urutan yang tepat adalah ....',
            opsi: [
              '(2) – (1) – (3) – (4)',
              '(2) – (3) – (1) – (4)',
              '(3) – (2) – (1) – (4)',
              '(3) – (1) – (2) – (4)',
            ],
            kunci: '(2) – (3) – (1) – (4)',
            jebakan: {
              '(2) – (1) – (3) – (4)': 'Sabun harus dibilas setelah digosokkan, bukan sebelumnya.',
              '(3) – (2) – (1) – (4)': 'Tangan dibasahi lebih dahulu sebelum diberi sabun.',
              '(3) – (1) – (2) – (4)': 'Membasahi tangan dilakukan di awal, bukan setelah membilas.',
            },
            langkah: [
              'Urutan logis: basahi (2) → beri sabun dan gosok (3) → bilas (1) → keringkan (4).',
              'Jawabannya adalah <b>(2) – (3) – (1) – (4)</b>.',
            ],
          },
          {
            tanya: 'Manakah kalimat perintah (imperatif) yang paling santun dan jelas untuk teks petunjuk?',
            opsi: [
              'Aduk adonan perlahan hingga tercampur rata.',
              'Adonan sedang diaduk oleh ibu di dapur.',
              'Apakah kamu suka mengaduk adonan kue?',
              'Mengaduk adonan kue terasa sangat menyenangkan.',
            ],
            kunci: 'Aduk adonan perlahan hingga tercampur rata.',
            jebakan: {
              'Adonan sedang diaduk oleh ibu di dapur.': 'Itu kalimat berita pasif, bukan kalimat perintah.',
              'Apakah kamu suka mengaduk adonan kue?': 'Itu kalimat tanya.',
              'Mengaduk adonan kue terasa sangat menyenangkan.': 'Itu kalimat pernyataan pendapat.',
            },
            langkah: [
              'Kalimat perintah memakai kata kerja dasar/berpartikel -lah di awal (Aduk ...).',
              'Pilihan yang tepat adalah <b>Aduk adonan perlahan hingga tercampur rata.</b>',
            ],
          },
          {
            tanya: 'Pada label botol obat sirup tertulis: "Anak usia 6–12 tahun: 3 kali sehari 1 sendok takar sesudah makan." Cara penggunaan yang tepat untuk anak usia 9 tahun adalah ....',
            opsi: [
              'minum 1 sendok takar pada pagi, siang, dan malam sesudah makan',
              'minum 3 sendok takar sekaligus sebelum tidur',
              'minum 1 sendok takar setiap jam saat perut kosong',
              'minum 3 botol sirup dalam satu hari',
            ],
            kunci: 'minum 1 sendok takar pada pagi, siang, dan malam sesudah makan',
            jebakan: {
              'minum 3 sendok takar sekaligus sebelum tidur': 'Aturan 3 kali sehari 1 sendok berarti dibagi menjadi 3 waktu, bukan sekaligus.',
              'minum 1 sendok takar setiap jam saat perut kosong': 'Obat harus diminum 3 kali sehari sesudah makan, bukan setiap jam.',
              'minum 3 botol sirup dalam satu hari': 'Takarannya adalah sendok takar, bukan botol.',
            },
            langkah: [
              'Anak 9 tahun masuk rentang 6–12 tahun dengan aturan 3 × 1 sendok takar sesudah makan.',
              'Jadi caranya adalah <b>minum 1 sendok takar pada pagi, siang, dan malam sesudah makan</b>.',
            ],
          },
          {
            tanya: 'Saat mengisi kolom "Tempat, Tanggal Lahir" pada formulir pendaftaran perpustakaan, penulisan yang benar adalah ....',
            opsi: [
              'Surabaya, 14 Mei 2015',
              '14 Mei 2015, Surabaya',
              'Jalan Melati Nomor 8',
              'Kelas V SDN Harapan',
            ],
            kunci: 'Surabaya, 14 Mei 2015',
            jebakan: {
              '14 Mei 2015, Surabaya': 'Urutannya harus tempat terlebih dahulu, baru tanggal lahir.',
              'Jalan Melati Nomor 8': 'Itu untuk kolom alamat rumah.',
              'Kelas V SDN Harapan': 'Itu untuk kolom kelas atau asal sekolah.',
            },
            langkah: [
              'Ikuti urutan kolom: nama kota lahir diikuti koma lalu tanggal, bulan, dan tahun.',
              'Penulisan yang tepat adalah <b>Surabaya, 14 Mei 2015</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Unsur Cerita, Puisi & Majas',
        ringkas: [
          'Unsur intrinsik cerita meliputi tokoh, watak, latar (tempat, waktu, suasana), alur, dan amanat.',
          'Amanat adalah pesan moral baik yang dapat dipetik pembaca dari sebuah cerita.',
          'Majas menghidupkan bahasa: simile (membandingkan dengan "seperti/bagaikan"), personifikasi (benda mati seolah hidup), dan hiperbola (melebih-lebihkan).',
        ],
        tips: 'Untuk mengenali watak tokoh, amati ucapan dan tindakannya di dalam cerita.',
        soal: [
          {
            tanya: 'Bacalah kutipan cerita berikut! "Meskipun sandalnya putus, Bimo tetap mengantar nenek menyeberang jalan yang ramai sebelum pulang ke rumah." Watak tokoh Bimo dalam kutipan tersebut adalah ....',
            opsi: ['ceroboh', 'peduli', 'pemalu', 'sombong'],
            kunci: 'peduli',
            jebakan: {
              ceroboh: 'Tindakan Bimo justru menunjukkan perhatian terhadap keselamatan orang lain.',
              pemalu: 'Tidak ada petunjuk bahwa Bimo bersikap malu-malu.',
              sombong: 'Bimo tidak membanggakan diri dalam kutipan tersebut.',
            },
            langkah: [
              'Bimo mendahulukan membantu nenek menyeberang meski mengalami kendala.',
              'Watak yang tampak adalah <b>peduli</b>.',
            ],
          },
          {
            tanya: 'Pesan moral yang ingin disampaikan pengarang kepada pembaca melalui sebuah cerita disebut ....',
            opsi: ['alur', 'amanat', 'latar', 'tokoh'],
            kunci: 'amanat',
            jebakan: {
              alur: 'Alur adalah rangkaian jalannya peristiwa dalam cerita.',
              latar: 'Latar menunjukkan tempat, waktu, dan suasana cerita.',
              tokoh: 'Tokoh adalah pelaku dalam cerita.',
            },
            langkah: [
              'Nilai pelajaran atau pesan baik dalam cerita disebut <b>amanat</b>.',
            ],
          },
          {
            tanya: 'Kalimat "Angin sore berbisik lembut di antara dedaunan kelapa" menggunakan majas ....',
            opsi: ['hiperbola', 'ironi', 'personifikasi', 'simile'],
            kunci: 'personifikasi',
            jebakan: {
              hiperbola: 'Hiperbola melebih-lebihkan suatu keadaan secara ekstrem.',
              ironi: 'Ironi menyatakan sindiran dengan makna berkebalikan.',
              simile: 'Simile memakai kata pembanding seperti "bagai" atau "laksana".',
            },
            langkah: [
              'Angin (benda tak hidup) digambarkan melakukan tindakan manusia ("berbisik").',
              'Majas tersebut adalah <b>personifikasi</b>.',
            ],
          },
          {
            tanya: 'Bacalah kutipan fabel berikut! "Kancil lupa menutup keran air di pinggir kebun. Keesokan harinya, ladang wortel tergenang dan semua hewan kesulitan mendapat air minum." Amanat yang paling tepat dari kutipan tersebut adalah ....',
            opsi: [
              'kelalaian kecil dapat merugikan banyak pihak',
              'wortel selalu tumbuh subur di tanah tergenang',
              'hewan hutan sebaiknya tidak menanam sayuran',
              'keran air tidak perlu dipasang di dekat kebun',
            ],
            kunci: 'kelalaian kecil dapat merugikan banyak pihak',
            jebakan: {
              'wortel selalu tumbuh subur di tanah tergenang': 'Genangan justru menjadi masalah dalam cerita.',
              'hewan hutan sebaiknya tidak menanam sayuran': 'Cerita tidak melarang berkebun.',
              'keran air tidak perlu dipasang di dekat kebun': 'Masalahnya adalah kelalaian menutup keran, bukan keberadaan keran.',
            },
            langkah: [
              'Lupa menutup keran menyebabkan kebun tergenang dan warga hutan kekurangan air minum.',
              'Amanatnya adalah <b>kelalaian kecil dapat merugikan banyak pihak</b>.',
            ],
          },
          {
            tanya: 'Kalimat "Suara sorak penonton di stadion menggelegar membelah langit" menggunakan majas ....',
            opsi: ['hiperbola', 'litotes', 'metafora', 'simile'],
            kunci: 'hiperbola',
            jebakan: {
              litotes: 'Litotes justru merendahkan keadaan dari kenyataan sebenarnya.',
              metafora: 'Metafora membandingkan dua hal secara langsung tanpa melebih-lebihkan secara ekstrem.',
              simile: 'Simile menggunakan kata pembanding seperti "bagaikan" atau "seperti".',
            },
            langkah: [
              'Ungkapan "membelah langit" melebih-lebihkan kerasnya suara penonton.',
              'Majas tersebut adalah <b>hiperbola</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Fakta, Opini, Infografis & Literasi Kritis',
        minKelas: 5,
        ringkas: [
          'Fakta adalah pernyataan yang benar-benar terjadi dan dapat dibuktikan lewat data atau pengamatan.',
          'Opini adalah pendapat, penilaian pribadi, atau dugaan yang bisa berbeda antarorang.',
          'Saat membaca infografis atau berita digital, periksa data angka, satuan, dan kejelasan sumbernya sebelum dibagikan.',
        ],
        tips: 'Kata seperti "paling enak", "seharusnya", dan "menurut saya" biasanya menandai opini.',
        soal: [
          {
            tanya: 'Manakah di antara kalimat berikut yang merupakan pernyataan fakta?',
            opsi: [
              'Gunung Semeru memiliki ketinggian sekitar 3.676 meter di atas permukaan laut.',
              'Pemandangan Gunung Semeru adalah yang paling indah di dunia.',
              'Mendaki gunung terasa jauh lebih seru daripada berenang di pantai.',
              'Semua pelajar seharusnya mencoba mendaki gunung minimal sekali.',
            ],
            kunci: 'Gunung Semeru memiliki ketinggian sekitar 3.676 meter di atas permukaan laut.',
            jebakan: {
              'Pemandangan Gunung Semeru adalah yang paling indah di dunia.': 'Penilaian "paling indah" adalah pendapat pribadi (opini).',
              'Mendaki gunung terasa jauh lebih seru daripada berenang di pantai.': 'Rasa seru bersifat subjektif (opini).',
              'Semua pelajar seharusnya mencoba mendaki gunung minimal sekali.': 'Kata "seharusnya" menunjukkan saran atau opini.',
            },
            langkah: [
              'Ketinggian gunung dapat diverifikasi melalui pengukuran objektif.',
              'Jadi fakta terdapat pada kalimat <b>Gunung Semeru memiliki ketinggian sekitar 3.676 meter di atas permukaan laut.</b>',
            ],
          },
          {
            tanya: 'Perhatikan data kunjungan perpustakaan sekolah: Senin 32 siswa, Selasa 45 siswa, Rabu 38 siswa, Kamis 50 siswa, dan Jumat 35 siswa. Pernyataan yang sesuai dengan data tersebut adalah ....',
            opsi: [
              'Kunjungan tertinggi terjadi pada hari Kamis sebanyak 50 siswa.',
              'Kunjungan hari Senin lebih banyak daripada hari Rabu.',
              'Jumlah pengunjung pada hari Selasa dan Jumat sama banyak.',
              'Total pengunjung selama lima hari kurang dari 150 siswa.',
            ],
            kunci: 'Kunjungan tertinggi terjadi pada hari Kamis sebanyak 50 siswa.',
            jebakan: {
              'Kunjungan hari Senin lebih banyak daripada hari Rabu.': 'Hari Senin 32 siswa, lebih sedikit daripada Rabu (38 siswa).',
              'Jumlah pengunjung pada hari Selasa dan Jumat sama banyak.': 'Selasa 45 siswa, sedangkan Jumat 35 siswa.',
              'Total pengunjung selama lima hari kurang dari 150 siswa.': 'Totalnya 32 + 45 + 38 + 50 + 35 = 200 siswa.',
            },
            langkah: [
              'Bandingkan seluruh angka: 32, 45, 38, 50, dan 35.',
              'Angka tertinggi adalah 50 pada hari Kamis, sehingga pernyataan pertama tepat.',
            ],
          },
          {
            tanya: 'Sebuah poster lomba menulis memuat informasi: "Batas pengiriman naskah: 20 Mei. Tema: Lingkungan Hijau. Peserta: Siswa SD dan SMP. Panjang teks: 300–500 kata." Jika Nisa menulis 210 kata dan mengirimkannya pada 18 Mei, hal yang perlu diperbaiki Nisa adalah ....',
            opsi: [
              'menambah isi tulisan hingga mencapai minimal 300 kata',
              'mengubah tanggal pengiriman menjadi sesudah 20 Mei',
              'mengganti tema menjadi kisah luar angkasa',
              'mempersingkat tulisan menjadi 100 kata saja',
            ],
            kunci: 'menambah isi tulisan hingga mencapai minimal 300 kata',
            jebakan: {
              'mengubah tanggal pengiriman menjadi sesudah 20 Mei': 'Pengiriman 18 Mei sudah tepat sebelum batas akhir.',
              'mengganti tema menjadi kisah luar angkasa': 'Tema lomba sudah ditetapkan, yaitu Lingkungan Hijau.',
              'mempersingkat tulisan menjadi 100 kata saja': 'Jumlah 210 kata justru masih kurang dari batas minimal 300 kata.',
            },
            langkah: [
              'Syarat panjang teks adalah 300–500 kata, sedangkan Nisa baru menulis 210 kata.',
              'Nisa perlu <b>menambah isi tulisan hingga mencapai minimal 300 kata</b>.',
            ],
          },
          {
            tanya: 'Kamu menerima pesan berantai yang mengabarkan sekolah libur besok, tetapi tidak mencantumkan pengirim resmi maupun surat edaran. Langkah literasi kritis yang paling tepat adalah ....',
            opsi: [
              'memeriksa kebenarannya kepada guru atau pengumuman resmi sekolah',
              'langsung meneruskannya ke semua grup kelas agar cepat tersebar',
              'menambahkan tulisan sendiri agar pesan tampak lebih meyakinkan',
              'memutuskan tidak berangkat sekolah tanpa bertanya',
            ],
            kunci: 'memeriksa kebenarannya kepada guru atau pengumuman resmi sekolah',
            jebakan: {
              'langsung meneruskannya ke semua grup kelas agar cepat tersebar': 'Menyebarkan kabar tanpa verifikasi berisiko menyebarkan hoaks.',
              'menambahkan tulisan sendiri agar pesan tampak lebih meyakinkan': 'Mengubah informasi yang belum pasti justru menyesatkan orang lain.',
              'memutuskan tidak berangkat sekolah tanpa bertanya': 'Keputusan penting harus didasarkan pada sumber resmi.',
            },
            langkah: [
              'Informasi tanpa sumber jelas wajib diverifikasi terlebih dahulu.',
              'Langkah terbaik adalah <b>memeriksa kebenarannya kepada guru atau pengumuman resmi sekolah</b>.',
            ],
          },
          {
            tanya: 'Perhatikan dua kalimat berikut! (1) "Baterai bekas mengandung logam berat yang dapat mencemari tanah." (2) "Sebaiknya tiap RT menyediakan kotak khusus pengumpulan baterai bekas." Hubungan kedua kalimat tersebut adalah ....',
            opsi: [
              'kalimat (1) berupa fakta dan kalimat (2) berupa saran opini',
              'kalimat (1) berupa opini dan kalimat (2) berupa data statistik',
              'keduanya merupakan kalimat tanya',
              'keduanya bertentangan makna',
            ],
            kunci: 'kalimat (1) berupa fakta dan kalimat (2) berupa saran opini',
            jebakan: {
              'kalimat (1) berupa opini dan kalimat (2) berupa data statistik': 'Kalimat (1) dapat dibuktikan secara ilmiah, sedangkan kalimat (2) memakai kata "sebaiknya".',
              'keduanya merupakan kalimat tanya': 'Keduanya adalah kalimat pernyataan.',
              'keduanya bertentangan makna': 'Kalimat (2) justru memberi solusi atas masalah di kalimat (1).',
            },
            langkah: [
              'Kandungan logam berat pada baterai adalah fakta ilmiah; kata "sebaiknya" menandai saran/opini.',
              'Jadi <b>kalimat (1) berupa fakta dan kalimat (2) berupa saran opini</b>.',
            ],
          },
        ],
      },
    ],
  },
  'bahasa-inggris': {
    nama: 'Bahasa Inggris',
    lab: 'jam',
    bab: [
      {
        judul: 'Daily Activities & Present Simple',
        ringkas: [
          'Use Present Simple for daily habits and routines (e.g., I wake up at 6 a.m.).',
          'Add -s or -es to the verb when the subject is he, she, or it (e.g., She reads a book).',
          'Use "Do" with I/you/we/they and "Does" with he/she/it in questions.',
        ],
        tips: 'Remember: He, She, and It love the ending -s or -es on positive verbs!',
        soal: [
          {
            tanya: 'Complete the sentence: "Rani ____ to school every morning."',
            opsi: ['go', 'goes', 'going', 'went'],
            kunci: 'goes',
            jebakan: {
              go: 'Rani is singular (she), so add -es to "go".',
              going: 'Present Simple does not use -ing without "is/am/are".',
              went: '"Every morning" shows a daily habit, not past tense.',
            },
            langkah: [
              'Subject Rani = she (third-person singular).',
              'Time marker "every morning" uses Present Simple, so the answer is <b>goes</b>.',
            ],
          },
          {
            tanya: 'Complete the sentence: "My brothers ____ football on Sunday."',
            opsi: ['play', 'played', 'playing', 'plays'],
            kunci: 'play',
            jebakan: {
              played: '"On Sunday" describes a routine, not a finished past action.',
              playing: 'Use base verb for Present Simple routines.',
              plays: '"My brothers" is plural (they), so do not add -s.',
            },
            langkah: [
              '"My brothers" means more than one person (they).',
              'With "they", use the base verb <b>play</b>.',
            ],
          },
          {
            tanya: 'Choose the correct question: "____ Dimas drink milk every morning?"',
            opsi: ['Are', 'Do', 'Does', 'Is'],
            kunci: 'Does',
            jebakan: {
              Are: 'Use "Do/Does" before an action verb like "drink".',
              Do: 'Dimas is singular (he), so use "Does", not "Do".',
              Is: 'Do not pair "Is" with the base verb "drink".',
            },
            langkah: [
              'The verb is "drink" and the subject is Dimas (he).',
              'Therefore the question starts with <b>Does</b>.',
            ],
          },
          {
            tanya: 'Read the routine: "Nadia wakes up at 05:30, takes a bath, eats breakfast, and rides her bicycle at 06:30." What does Nadia do right after taking a bath?',
            opsi: [
              'She eats breakfast.',
              'She goes to sleep.',
              'She rides her bicycle.',
              'She wakes up.',
            ],
            kunci: 'She eats breakfast.',
            jebakan: {
              'She goes to sleep.': 'Sleeping is not mentioned in her morning routine.',
              'She rides her bicycle.': 'She rides her bicycle after eating breakfast.',
              'She wakes up.': 'Waking up happens before taking a bath.',
            },
            langkah: [
              'Follow the order: wake up → take a bath → eat breakfast → ride bicycle.',
              'Right after taking a bath, <b>She eats breakfast.</b>',
            ],
          },
          {
            tanya: 'Which sentence is grammatically correct?',
            opsi: [
              'He does not like spicy food.',
              'He do not likes spicy food.',
              'He does not likes spicy food.',
              'He not like spicy food.',
            ],
            kunci: 'He does not like spicy food.',
            jebakan: {
              'He do not likes spicy food.': 'Subject "He" needs "does", and the main verb returns to base form.',
              'He does not likes spicy food.': 'After "does not", use the base verb "like" without -s.',
              'He not like spicy food.': 'A negative Present Simple sentence requires "does not".',
            },
            langkah: [
              'Pattern for he/she/it negative: subject + does not + base verb.',
              'The correct sentence is <b>He does not like spicy food.</b>',
            ],
          },
        ],
      },
      {
        judul: 'Numbers, Time, Days & Food',
        ringkas: [
          '"Half past seven" means 07:30; "quarter past" means :15; "quarter to" means :45.',
          'Use "some" in positive sentences and "any" in negative or question sentences for food.',
          'Use "How many" for countable items (apples, books) and "How much" for uncountable items (water, sugar).',
        ],
        tips: 'Explore analog clocks and English time expressions in the Coba lab tab!',
        lab: 'jam',
        soal: [
          {
            tanya: 'What time is "half past eight"?',
            opsi: ['07:30', '08:15', '08:30', '08:45'],
            kunci: '08:30',
            jebakan: {
              '07:30': 'Half past eight means 30 minutes after 8, not after 7.',
              '08:15': '08:15 is quarter past eight.',
              '08:45': '08:45 is quarter to nine.',
            },
            langkah: [
              'Half = 30 minutes; past eight = after 8 o’clock.',
              'So it is <b>08:30</b>.',
            ],
          },
          {
            tanya: 'What time is "a quarter to ten"?',
            opsi: ['09:15', '09:45', '10:15', '10:45'],
            kunci: '09:45',
            jebakan: {
              '09:15': '09:15 is a quarter past nine.',
              '10:15': '10:15 is a quarter past ten.',
              '10:45': '10:45 is a quarter to eleven.',
            },
            langkah: [
              '"A quarter to ten" means 15 minutes before 10:00.',
              '10:00 minus 15 minutes is <b>09:45</b>.',
            ],
          },
          {
            tanya: 'If today is Wednesday, what day will it be the day after tomorrow?',
            opsi: ['Friday', 'Monday', 'Thursday', 'Tuesday'],
            kunci: 'Friday',
            jebakan: {
              Monday: 'Monday is two days before Wednesday.',
              Thursday: 'Thursday is tomorrow, not the day after tomorrow.',
              Tuesday: 'Tuesday was yesterday.',
            },
            langkah: [
              'Today = Wednesday, tomorrow = Thursday, the day after tomorrow = <b>Friday</b>.',
            ],
          },
          {
            tanya: 'Complete the question: "____ apples are in the basket?"',
            opsi: ['How long', 'How many', 'How much', 'How old'],
            kunci: 'How many',
            jebakan: {
              'How long': '"How long" asks about duration or length.',
              'How much': 'Use "How much" for uncountable nouns like milk or rice.',
              'How old': '"How old" asks about age.',
            },
            langkah: [
              '"Apples" is a plural countable noun.',
              'Therefore use <b>How many</b>.',
            ],
          },
          {
            tanya: 'Menu board: "Fried Rice Rp15.000, Orange Juice Rp7.000, Milk Rp6.000." Sinta orders one Fried Rice and two glasses of Milk. How much does she pay?',
            opsi: ['Rp21.000', 'Rp22.000', 'Rp27.000', 'Rp29.000'],
            kunci: 'Rp27.000',
            jebakan: {
              'Rp21.000': 'That only counts one glass of Milk instead of two.',
              'Rp22.000': 'That is the price of Fried Rice plus Orange Juice.',
              'Rp29.000': 'Two glasses of Milk cost Rp12.000, not Rp14.000.',
            },
            langkah: [
              'One Fried Rice (Rp15.000) + two glasses of Milk (2 × Rp6.000 = Rp12.000).',
              'Total = <b>Rp27.000</b>.',
            ],
          },
        ],
      },
      {
        judul: 'My Classroom, Animals & Prepositions',
        ringkas: [
          'Prepositions of place tell where an object is: in (di dalam), on (di atas permukaan), under (di bawah), beside (di samping), behind (di belakang).',
          'Use "There is" for one singular object and "There are" for two or more plural objects.',
          'Animals live in different habitats: fish in water, birds in trees, and camels in deserts.',
        ],
        tips: 'Point to things around your desk and make one short sentence with in, on, or under.',
        soal: [
          {
            tanya: 'The book is resting on top of the table. Which sentence matches this position?',
            opsi: [
              'The book is behind the table.',
              'The book is in the table.',
              'The book is on the table.',
              'The book is under the table.',
            ],
            kunci: 'The book is on the table.',
            jebakan: {
              'The book is behind the table.': '"Behind" means di belakang.',
              'The book is in the table.': '"In" means inside an enclosed space.',
              'The book is under the table.': '"Under" means below the table.',
            },
            langkah: [
              'Touching the top surface of an object uses the preposition "on".',
              'The right sentence is <b>The book is on the table.</b>',
            ],
          },
          {
            tanya: 'Complete the sentence: "____ three erasers in my pencil case."',
            opsi: ['There am', 'There are', 'There is', 'There was'],
            kunci: 'There are',
            jebakan: {
              'There am': '"Am" is only used with "I".',
              'There is': '"Three erasers" is plural, so do not use "There is".',
              'There was': '"Was" is singular past tense.',
            },
            langkah: [
              '"Three erasers" is plural.',
              'Use <b>There are</b> for plural nouns.',
            ],
          },
          {
            tanya: 'Which animal has a very long neck and eats leaves from tall trees?',
            opsi: ['Elephant', 'Giraffe', 'Penguin', 'Rabbit'],
            kunci: 'Giraffe',
            jebakan: {
              Elephant: 'An elephant has a long trunk, not a long neck.',
              Penguin: 'A penguin is a swimming bird living in cold regions.',
              Rabbit: 'A rabbit is small with long ears.',
            },
            langkah: [
              'The animal famous for its very long neck is a <b>Giraffe</b>.',
            ],
          },
          {
            tanya: 'In the classroom, we use a ____ to write on the whiteboard.',
            opsi: ['board marker', 'broom', 'calendar', 'pillow'],
            kunci: 'board marker',
            jebakan: {
              broom: 'A broom is used to sweep the floor.',
              calendar: 'A calendar shows dates and months.',
              pillow: 'A pillow is used for sleeping, not writing.',
            },
            langkah: [
              'The writing tool for a whiteboard is a <b>board marker</b>.',
            ],
          },
          {
            tanya: 'Clue: "The cat is sleeping under the chair, and the bag is beside the door." Where is the cat?',
            opsi: [
              'Below the chair',
              'Inside the bag',
              'Near the door',
              'On top of the chair',
            ],
            kunci: 'Below the chair',
            jebakan: {
              'Inside the bag': 'The bag is beside the door, and the cat is not inside it.',
              'Near the door': 'That describes the bag, not the cat.',
              'On top of the chair': '"Under" means below, not on top.',
            },
            langkah: [
              '"Under the chair" has the same meaning as <b>Below the chair</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Yesterday’s Story & Future Plans',
        minKelas: 5,
        ringkas: [
          'Use Past Simple for finished actions in the past (yesterday, last week, two days ago).',
          'Regular verbs add -ed (played, visited), while irregular verbs change form (go → went, eat → ate, see → saw).',
          'Use "will" or "be going to" + base verb to talk about future plans.',
        ],
        tips: 'Check the time marker first: "yesterday" → Past Simple; "tomorrow" → Future.',
        soal: [
          {
            tanya: 'Complete the sentence: "Last Sunday, my family ____ to the museum."',
            opsi: ['go', 'goes', 'going', 'went'],
            kunci: 'went',
            jebakan: {
              go: '"Last Sunday" indicates past time, so use the past verb.',
              goes: '"Goes" is Present Simple.',
              going: 'Past Simple does not use -ing alone.',
            },
            langkah: [
              '"Last Sunday" requires Past Simple; the past form of "go" is <b>went</b>.',
            ],
          },
          {
            tanya: 'Complete the sentence: "Did Edo ____ his homework last night?"',
            opsi: ['finish', 'finished', 'finishes', 'finishing'],
            kunci: 'finish',
            jebakan: {
              finished: 'After "Did", the main verb returns to its base form.',
              finishes: 'Do not add -es after "Did".',
              finishing: 'Use the base verb after "Did".',
            },
            langkah: [
              'Past Simple questions follow: Did + subject + base verb.',
              'So the answer is <b>finish</b>.',
            ],
          },
          {
            tanya: 'Complete the sentence: "Tomorrow, we ____ plant ten trees in the school yard."',
            opsi: ['did', 'was', 'were', 'will'],
            kunci: 'will',
            jebakan: {
              did: '"Did" is used for past actions.',
              was: '"Was" is singular past tense.',
              were: '"Were" is plural past tense.',
            },
            langkah: [
              '"Tomorrow" refers to future time; use <b>will</b> + base verb "plant".',
            ],
          },
          {
            tanya: 'Read the note: "Yesterday it rained heavily, so Maya stayed at home and painted a rainbow." Why did Maya stay at home?',
            opsi: [
              'Because it rained heavily',
              'Because she went to the zoo',
              'Because tomorrow is a holiday',
              'Because she lost her paintbrush',
            ],
            kunci: 'Because it rained heavily',
            jebakan: {
              'Because she went to the zoo': 'The note does not mention a zoo.',
              'Because tomorrow is a holiday': 'No holiday is mentioned.',
              'Because she lost her paintbrush': 'She actually painted a rainbow at home.',
            },
            langkah: [
              'The conjunction "so" shows cause and effect: heavy rain caused her to stay home.',
              'Answer: <b>Because it rained heavily</b>.',
            ],
          },
          {
            tanya: 'Which pair of present and past verbs is completely correct?',
            opsi: [
              'eat – eated',
              'run – runned',
              'see – saw',
              'write – writed',
            ],
            kunci: 'see – saw',
            jebakan: {
              'eat – eated': '"Eat" is irregular; its past form is "ate".',
              'run – runned': '"Run" is irregular; its past form is "ran".',
              'write – writed': '"Write" is irregular; its past form is "wrote".',
            },
            langkah: [
              'The only correct irregular past pair is <b>see – saw</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Reading Short Notices, Directions & Dialogues',
        minKelas: 4,
        ringkas: [
          'Short notices give quick rules or schedules (e.g., "Keep Quiet", "Open 08:00–16:00").',
          'Direction phrases help guide someone: go straight, turn left, turn right, across from, next to.',
          'Read every line of a dialogue carefully to understand who speaks and what they agree on.',
        ],
        tips: 'Look for key action words in notices and maps before picking an answer.',
        soal: [
          {
            tanya: 'You see a sign in the school library: "PLEASE KEEP QUIET." What should students do?',
            opsi: [
              'Play loud music near the shelves',
              'Run around the reading tables',
              'Speak softly or read silently',
              'Take books home without permission',
            ],
            kunci: 'Speak softly or read silently',
            jebakan: {
              'Play loud music near the shelves': 'Loud music disturbs readers.',
              'Run around the reading tables': 'Running creates noise and danger.',
              'Take books home without permission': 'The notice is about keeping silent, not borrowing rules.',
            },
            langkah: [
              '"Keep quiet" means do not make noise.',
              'Students should <b>speak softly or read silently</b>.',
            ],
          },
          {
            tanya: 'A zoo gate sign reads: "Open Tuesday to Sunday, 08:00–16:00. Closed on Monday." When can visitors enter the zoo?',
            opsi: [
              'Monday at 10:00',
              'Saturday at 11:00',
              'Sunday at 18:00',
              'Wednesday at 07:00',
            ],
            kunci: 'Saturday at 11:00',
            jebakan: {
              'Monday at 10:00': 'The zoo is closed on Monday.',
              'Sunday at 18:00': '18:00 is after closing time (16:00).',
              'Wednesday at 07:00': '07:00 is before opening time (08:00).',
            },
            langkah: [
              'Saturday is between Tuesday and Sunday, and 11:00 is between 08:00 and 16:00.',
              'Visitors can enter on <b>Saturday at 11:00</b>.',
            ],
          },
          {
            tanya: 'Map instruction: "Walk straight along Star Street, then turn right at the corner. The bakery is next to the post office." Where is the bakery?',
            opsi: [
              'Beside the post office',
              'Far behind the school',
              'Inside the post office',
              'On the left before the street',
            ],
            kunci: 'Beside the post office',
            jebakan: {
              'Far behind the school': 'No school is mentioned in the clue.',
              'Inside the post office': '"Next to" means beside, not inside.',
              'On the left before the street': 'The instruction says turn right at the corner.',
            },
            langkah: [
              '"Next to" means right beside.',
              'So the bakery is <b>beside the post office</b>.',
            ],
          },
          {
            tanya: 'Dialogue: Andi: "Could you lend me your ruler?" Bella: "Sure, here you are." Andi: "Thank you!" What does Bella do?',
            opsi: [
              'She buys a new ruler.',
              'She lends Andi her ruler.',
              'She refuses Andi’s request.',
              'She searches for her eraser.',
            ],
            kunci: 'She lends Andi her ruler.',
            jebakan: {
              'She buys a new ruler.': 'No buying happens in the dialogue.',
              'She refuses Andi’s request.': '"Sure, here you are" means she agrees and hands it over.',
              'She searches for her eraser.': 'They are talking about a ruler, not an eraser.',
            },
            langkah: [
              'Bella says "Sure, here you are", which means <b>she lends Andi her ruler</b>.',
            ],
          },
          {
            tanya: 'Park notice: "DO NOT FEED THE FISH." What does this notice mean?',
            opsi: [
              'Visitors must not give food to the fish.',
              'Visitors should bring bread for the fish.',
              'Visitors may swim inside the fish pond.',
              'Visitors are invited to catch the fish.',
            ],
            kunci: 'Visitors must not give food to the fish.',
            jebakan: {
              'Visitors should bring bread for the fish.': '"Do not" means prohibition, not permission.',
              'Visitors may swim inside the fish pond.': 'The sign is about feeding, not swimming.',
              'Visitors are invited to catch the fish.': 'Catching fish is not allowed by this sign.',
            },
            langkah: [
              '"Do not feed" is a prohibition meaning <b>visitors must not give food to the fish</b>.',
            ],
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
        judul: 'Nilai & Lambang Pancasila Sehari-hari',
        ringkas: [
          'Sila 1 (Bintang): beriman dan menghormati kebebasan beribadah.',
          'Sila 2 (Rantai): bersikap adil, santun, dan peduli kepada sesama manusia.',
          'Sila 3 (Pohon Beringin): menjaga persatuan dan bangga pada Indonesia.',
          'Sila 4 (Kepala Banteng): mengutamakan musyawarah untuk mufakat.',
          'Sila 5 (Padi dan Kapas): bersikap adil dan menghargai hak semua orang.',
        ],
        tips: 'Hubungkan setiap sila dengan satu perbuatan nyata yang bisa kamu lakukan hari ini di sekolah.',
        soal: [
          {
            tanya: 'Memilih ketua kelas bersama-sama melalui diskusi mencerminkan pengamalan sila ke-....',
            opsi: ['kedua', 'ketiga', 'keempat', 'kelima'],
            kunci: 'keempat',
            jebakan: {
              kedua: 'Sila kedua berfokus pada nilai kemanusiaan dan empati.',
              ketiga: 'Sila ketiga berfokus pada persatuan dan cinta tanah air.',
              kelima: 'Sila kelima berfokus pada keadilan sosial bagi seluruh rakyat.',
            },
            langkah: [
              'Berdiskusi untuk mencapai keputusan bersama disebut musyawarah.',
              'Musyawarah merupakan inti sila <b>keempat</b>.',
            ],
          },
          {
            tanya: 'Lambang sila kedua Pancasila pada perisai Garuda Pancasila adalah ....',
            opsi: ['bintang emas', 'kepala banteng', 'pohon beringin', 'rantai emas'],
            kunci: 'rantai emas',
            jebakan: {
              'bintang emas': 'Bintang emas melambangkan sila pertama.',
              'kepala banteng': 'Kepala banteng melambangkan sila keempat.',
              'pohon beringin': 'Pohon beringin melambangkan sila ketiga.',
            },
            langkah: [
              'Mata rantai persegi dan lingkaran melambangkan hubungan manusia yang saling membantu.',
              'Lambang sila kedua adalah <b>rantai emas</b>.',
            ],
          },
          {
            tanya: 'Ketika temanmu yang berbeda agama sedang beribadah, sikap yang mencerminkan sila pertama Pancasila adalah ....',
            opsi: [
              'menjaga ketenangan dan menghormati waktu ibadahnya',
              'mengajaknya bermain saat ia sedang berdoa',
              'membuat kegaduhan di dekat tempat ibadah',
              'memintanya mengikuti cara ibadah kita saja',
            ],
            kunci: 'menjaga ketenangan dan menghormati waktu ibadahnya',
            jebakan: {
              'mengajaknya bermain saat ia sedang berdoa': 'Tunggu hingga teman selesai beribadah terlebih dahulu.',
              'membuat kegaduhan di dekat tempat ibadah': 'Kegaduhan mengganggu kekhusyukan ibadah orang lain.',
              'memintanya mengikuti cara ibadah kita saja': 'Setiap warga berhak menjalankan ibadah sesuai keyakinannya.',
            },
            langkah: [
              'Sila pertama mengajarkan toleransi antarumat beragama.',
              'Sikap terbaik adalah <b>menjaga ketenangan dan menghormati waktu ibadahnya</b>.',
            ],
          },
          {
            tanya: 'Di kelas terjadi bencana banjir di rumah salah satu teman. Seluruh siswa menyisihkan sebagian uang saku secara sukarela untuk membantu. Sikap ini paling erat mencerminkan sila ....',
            opsi: ['keempat', 'kedua', 'kelima', 'pertama'],
            kunci: 'kedua',
            jebakan: {
              keempat: 'Sila keempat menonjolkan musyawarah mufakat.',
              kelima: 'Meskipun ada unsur kepedulian sosial, aksi menolong sesama yang terkena musibah adalah inti kemanusiaan pada sila kedua.',
              pertama: 'Sila pertama menonjolkan ketuhanan dan ibadah.',
            },
            langkah: [
              'Kepedulian dan solidaritas membantu sesama yang tertimpa musibah adalah nilai Kemanusiaan yang Adil dan Beradab.',
              'Hal itu mencerminkan sila <b>kedua</b>.',
            ],
          },
          {
            tanya: 'Pengurus kelas membagi tugas piket secara merata tanpa membedakan teman dekat atau bukan. Tindakan tersebut mencerminkan sila ....',
            opsi: ['kelima', 'ketiga', 'kedua', 'pertama'],
            kunci: 'kelima',
            jebakan: {
              ketiga: 'Sila ketiga menekankan persatuan dalam keberagaman.',
              kedua: 'Pembagian beban dan hak yang adil tanpa pilih kasih adalah ciri khusus sila kelima.',
              pertama: 'Sila pertama berfokus pada ketuhanan.',
            },
            langkah: [
              'Berlaku adil dalam membagi hak dan kewajiban di kelompok adalah nilai Keadilan Sosial.',
              'Sikap tersebut mencerminkan sila <b>kelima</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Hak, Kewajiban & Norma di Masyarakat',
        ringkas: [
          'Kewajiban adalah hal yang harus dilaksanakan dengan penuh tanggung jawab, sedangkan hak adalah hal yang layak diterima.',
          'Hak dan kewajiban berjalan seimbang: laksanakan kewajiban sambil tetap menghormati hak orang lain.',
          'Norma (agama, kesusilaan, kesopanan, dan hukum) menjaga ketertiban hidup bermasyarakat.',
        ],
        tips: 'Sebelum menuntut hakmu, periksa apakah kewajibanmu sudah dijalankan dengan baik.',
        soal: [
          {
            tanya: 'Di antara pernyataan berikut, manakah yang merupakan kewajiban siswa di sekolah?',
            opsi: [
              'Mendapat penjelasan materi dari guru',
              'Mendapat rapor hasil belajar',
              'Mengikuti pelajaran dengan tertib',
              'Menggunakan ruang perpustakaan',
            ],
            kunci: 'Mengikuti pelajaran dengan tertib',
            jebakan: {
              'Mendapat penjelasan materi dari guru': 'Mendapat pembelajaran adalah hak siswa.',
              'Mendapat rapor hasil belajar': 'Menerima nilai rapor adalah hak setelah menyelesaikan tugas belajar.',
              'Menggunakan ruang perpustakaan': 'Memanfaatkan fasilitas sekolah adalah hak siswa.',
            },
            langkah: [
              'Kewajiban adalah tanggung jawab yang harus dilaksanakan siswa.',
              'Jadi jawabannya adalah <b>Mengikuti pelajaran dengan tertib</b>.',
            ],
          },
          {
            tanya: 'Pengendara sepeda motor wajib memakai helm dan berhenti saat lampu lalu lintas berwarna merah. Aturan tersebut termasuk norma ....',
            opsi: ['agama', 'hukum', 'kesopanan', 'kesusilaan'],
            kunci: 'hukum',
            jebakan: {
              agama: 'Norma agama bersumber dari ajaran kitab suci.',
              kesopanan: 'Norma kesopanan mengatur tata krama pergaulan sehari-hari.',
              kesusilaan: 'Norma kesusilaan bersumber dari hati nurani manusia.',
            },
            langkah: [
              'Peraturan lalu lintas ditetapkan secara resmi oleh negara dan memiliki sanksi tegas.',
              'Aturan ini termasuk norma <b>hukum</b>.',
            ],
          },
          {
            tanya: 'Seseorang merasa bersalah dan segera mengembalikan dompet yang ditemukannya di jalan kepada pemiliknya. Perbuatan tersebut didorong oleh norma ....',
            opsi: ['hukum', 'kesopanan', 'kesusilaan', 'mode'],
            kunci: 'kesusilaan',
            jebakan: {
              hukum: 'Dorongan kejujuran yang muncul dari rasa bersalah dalam diri adalah hati nurani.',
              kesopanan: 'Norma kesopanan terkait tata krama seperti cara berbicara atau berpakaian.',
              mode: 'Mode bukan termasuk empat norma masyarakat.',
            },
            langkah: [
              'Norma yang bersumber dari suara hati nurani tentang baik dan buruk adalah norma <b>kesusilaan</b>.',
            ],
          },
          {
            tanya: 'Dika ingin bermain musik dengan suara sangat keras pada pukul 22.00 di rumah yang berdempetan dengan tetangga. Pertimbangan paling bijak terkait hak dan kewajiban adalah ....',
            opsi: [
              'mengecilkan volume atau memakai penyuara telinga agar tidak mengganggu hak istirahat tetangga',
              'tetap memutar keras karena itu dilakukan di dalam kamarnya sendiri',
              'meminta semua tetangga pindah jika merasa terganggu',
              'membuka semua jendela agar suara terdengar sampai ujung jalan',
            ],
            kunci: 'mengecilkan volume atau memakai penyuara telinga agar tidak mengganggu hak istirahat tetangga',
            jebakan: {
              'tetap memutar keras karena itu dilakukan di dalam kamarnya sendiri': 'Hak pribadi dibatasi oleh hak ketenangan orang lain.',
              'meminta semua tetangga pindah jika merasa terganggu': 'Tindakan tersebut tidak adil dan melanggar kerukunan warga.',
              'membuka semua jendela agar suara terdengar sampai ujung jalan': 'Justru memperbesar gangguan pada jam istirahat.',
            },
            langkah: [
              'Hak menikmati musik harus dijalankan tanpa melanggar hak tetangga untuk beristirahat.',
              'Pilihan terbaik: <b>mengecilkan volume atau memakai penyuara telinga agar tidak mengganggu hak istirahat tetangga</b>.',
            ],
          },
          {
            tanya: 'Mengucapkan "permisi" saat berjalan melewati orang yang lebih tua merupakan penerapan norma ....',
            opsi: ['agama', 'hukum', 'kesopanan', 'lalu lintas'],
            kunci: 'kesopanan',
            jebakan: {
              agama: 'Norma agama mengatur ibadah dan perintah Tuhan.',
              hukum: 'Tidak ada sanksi pidana untuk kata permisi.',
              'lalu lintas': 'Bukan merupakan kategori empat norma dasar.',
            },
            langkah: [
              'Tata krama berbicara dan bersikap santun di pergaulan merupakan norma <b>kesopanan</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Bhinneka Tunggal Ika & Keragaman Nusantara',
        ringkas: [
          'Semboyan Bhinneka Tunggal Ika berarti berbeda-beda tetapi tetap satu jua.',
          'Indonesia kaya akan rumah adat (Rumah Gadang, Tongkonan, Honai, Joglo, Betang), bahasa daerah, tarian, dan kuliner.',
          'Keragaman budaya adalah kekayaan bangsa yang harus saling dihormati dan dilestarikan.',
        ],
        tips: 'Kunjungi dunia Nusantara dengan kostum Penjelajah Nusantara untuk mengenal 5 rumah adat Indonesia.',
        soal: [
          {
            tanya: 'Arti semboyan negara "Bhinneka Tunggal Ika" adalah ....',
            opsi: [
              'berbeda-beda tetapi tetap satu jua',
              'bersatu hanya dengan teman sedaerah',
              'memiliki satu bahasa daerah saja',
              'seragam dalam seluruh adat istiadat',
            ],
            kunci: 'berbeda-beda tetapi tetap satu jua',
            jebakan: {
              'bersatu hanya dengan teman sedaerah': 'Persatuan Indonesia mencakup seluruh suku dan daerah.',
              'memiliki satu bahasa daerah saja': 'Indonesia memiliki ratusan bahasa daerah dengan bahasa persatuan bahasa Indonesia.',
              'seragam dalam seluruh adat istiadat': 'Semboyan ini justru menghargai keberagaman adat.',
            },
            langkah: [
              'Bhinneka Tunggal Ika bermakna <b>berbeda-beda tetapi tetap satu jua</b>.',
            ],
          },
          {
            tanya: 'Pasangan rumah adat dan daerah asalnya yang tepat adalah ....',
            opsi: [
              'Honai – Jawa Tengah',
              'Joglo – Pegunungan Papua',
              'Rumah Gadang – Sumatera Barat',
              'Tongkonan – Kalimantan Tengah',
            ],
            kunci: 'Rumah Gadang – Sumatera Barat',
            jebakan: {
              'Honai – Jawa Tengah': 'Honai berasal dari Pegunungan Papua.',
              'Joglo – Pegunungan Papua': 'Joglo berasal dari Jawa.',
              'Tongkonan – Kalimantan Tengah': 'Tongkonan berasal dari Toraja, Sulawesi Selatan.',
            },
            langkah: [
              'Rumah adat beratap gonjong dari Sumatera Barat adalah <b>Rumah Gadang</b>.',
            ],
          },
          {
            tanya: 'Di sekolahmu ada siswa pindahan yang logat bicaranya berbeda dengan kebanyakan teman sekelas. Sikap yang paling tepat adalah ....',
            opsi: [
              'menghargai logatnya dan berteman dengan ramah',
              'menirukan logatnya untuk bahan tertawaan',
              'memintanya diam sepanjang jam istirahat',
              'menghindari kerja kelompok bersamanya',
            ],
            kunci: 'menghargai logatnya dan berteman dengan ramah',
            jebakan: {
              'menirukan logatnya untuk bahan tertawaan': 'Mengejek logat termasuk perundungan yang memecah persatuan.',
              'memintanya diam sepanjang jam istirahat': 'Setiap siswa berhak berbicara dan diterima di kelas.',
              'menghindari kerja kelompok bersamanya': 'Perbedaan daerah tidak boleh menghalangi kerja sama.',
            },
            langkah: [
              'Keragaman logat adalah kekayaan budaya Nusantara.',
              'Sikap yang tepat adalah <b>menghargai logatnya dan berteman dengan ramah</b>.',
            ],
          },
          {
            tanya: 'Bahasa yang berperan sebagai alat pemersatu ketika masyarakat dari berbagai suku di Indonesia saling berkomunikasi adalah ....',
            opsi: [
              'bahasa asing',
              'bahasa daerah masing-masing saja',
              'bahasa Indonesia',
              'bahasa isyarat rahasia',
            ],
            kunci: 'bahasa Indonesia',
            jebakan: {
              'bahasa asing': 'Bahasa asing dipakai untuk pergaulan internasional, bukan bahasa persatuan nasional.',
              'bahasa daerah masing-masing saja': 'Bahasa daerah dilestarikan, tetapi antarsuku memerlukan bahasa bersama.',
              'bahasa isyarat rahasia': 'Komunikasi antardaerah membutuhkan bahasa resmi yang dipahami semua warga.',
            },
            langkah: [
              'Sesuai Sumpah Pemuda 1928, bahasa persatuan bangsa adalah <b>bahasa Indonesia</b>.',
            ],
          },
          {
            tanya: 'Sekolah mengadakan pekan budaya Nusantara. Contoh tindakan nyata pelajar untuk melestarikan budaya daerah adalah ....',
            opsi: [
              'mempelajari lagu atau tarian daerah dengan rasa bangga',
              'menganggap budaya daerah lain lebih rendah',
              'menolak tampil jika bukan budaya modern',
              'melupakan bahasa ibu di lingkungan keluarga',
            ],
            kunci: 'mempelajari lagu atau tarian daerah dengan rasa bangga',
            jebakan: {
              'menganggap budaya daerah lain lebih rendah': 'Semua budaya daerah memiliki nilai luhur yang setara.',
              'menolak tampil jika bukan budaya modern': 'Budaya daerah perlu terus dikenalkan kepada generasi muda.',
              'melupakan bahasa ibu di lingkungan keluarga': 'Bahasa daerah tetap perlu dijaga bersama bahasa Indonesia.',
            },
            langkah: [
              'Pelestarian dimulai dari mengenal dan mempraktikkannya dengan bangga.',
              'Tindakan nyatanya adalah <b>mempelajari lagu atau tarian daerah dengan rasa bangga</b>.',
            ],
          },
        ],
      },
      {
        judul: 'Musyawarah, Gotong Royong & Peduli Lingkungan',
        ringkas: [
          'Musyawarah bertujuan mencari mufakat dengan menghargai semua pendapat peserta.',
          'Jika hasil musyawarah berbeda dengan usulan kita, kita tetap menerima dan melaksanakannya dengan lapang dada.',
          'Gotong royong meringankan pekerjaan berat sekaligus mempererat kebersamaan warga.',
        ],
        tips: 'Saat berdiskusi kelompok, dengarkan gagasan teman sampai selesai sebelum memberi tanggapan.',
        soal: [
          {
            tanya: 'Dalam musyawarah menentukan tujuan karya wisata, usulan kelas memilih kebun raya, sedangkan kamu mengusulkan pantai. Sikap yang paling bijak adalah ....',
            opsi: [
              'menerima keputusan bersama dan ikut menyukseskan kegiatan',
              'membujuk teman lain agar membatalkan kesepakatan',
              'meninggalkan ruang diskusi sambil marah',
              'menyalahkan ketua kelas atas hasil musyawarah',
            ],
            kunci: 'menerima keputusan bersama dan ikut menyukseskan kegiatan',
            jebakan: {
              'membujuk teman lain agar membatalkan kesepakatan': 'Kesepakatan musyawarah harus dihormati bersama.',
              'meninggalkan ruang diskusi sambil marah': 'Sikap emosional merusak suasana kebersamaan.',
              'menyalahkan ketua kelas atas hasil musyawarah': 'Keputusan musyawarah adalah keputusan seluruh peserta.',
            },
            langkah: [
              'Prinsip musyawarah adalah lapang dada terhadap hasil mufakat.',
              'Sikap yang bijak adalah <b>menerima keputusan bersama dan ikut menyukseskan kegiatan</b>.',
            ],
          },
          {
            tanya: 'Manfaat utama gotong royong saat membersihkan taman sekolah bersama seluruh kelas adalah ....',
            opsi: [
              'pekerjaan cepat selesai dan rasa kebersamaan makin erat',
              'hanya beberapa siswa yang kelelahan bekerja',
              'taman menjadi sepi dari kegiatan siswa',
              'setiap siswa bisa menghindari tanggung jawabnya',
            ],
            kunci: 'pekerjaan cepat selesai dan rasa kebersamaan makin erat',
            jebakan: {
              'hanya beberapa siswa yang kelelahan bekerja': 'Gotong royong justru membagi beban secara merata.',
              'taman menjadi sepi dari kegiatan siswa': 'Taman yang bersih justru nyaman digunakan bersama.',
              'setiap siswa bisa menghindari tanggung jawabnya': 'Gotong royong melatih tanggung jawab bersama.',
            },
            langkah: [
              'Bekerja bersama membuat tugas berat menjadi ringan sekaligus menumbuhkan persaudaraan.',
              'Manfaatnya adalah <b>pekerjaan cepat selesai dan rasa kebersamaan makin erat</b>.',
            ],
          },
          {
            tanya: 'Jika dalam musyawarah belum tercapai kata sepakat setelah diskusi panjang, cara penyelesaian demokratis yang dapat ditempuh adalah ....',
            opsi: [
              'pemungutan suara terbanyak (voting) secara jujur',
              'menyerahkan keputusan hanya kepada peserta terkuat',
              'menghentikan musyawarah tanpa mencari solusi',
              'membiarkan semua peserta bertengkar sendiri',
            ],
            kunci: 'pemungutan suara terbanyak (voting) secara jujur',
            jebakan: {
              'menyerahkan keputusan hanya kepada peserta terkuat': 'Keputusan demokratis tidak ditentukan oleh kekuatan fisik atau paksaan.',
              'menghentikan musyawarah tanpa mencari solusi': 'Masalah bersama tetap memerlukan keputusan.',
              'membiarkan semua peserta bertengkar sendiri': 'Pertengkaran merusak persatuan.',
            },
            langkah: [
              'Jika mufakat belum tercapai, mekanisme demokratis berikutnya adalah <b>pemungutan suara terbanyak (voting) secara jujur</b>.',
            ],
          },
          {
            tanya: 'Kamu melihat keran air di tempat cuci tangan sekolah masih mengalir deras padahal tidak ada yang memakainya. Tindakan tanggung jawab yang tepat adalah ....',
            opsi: [
              'segera menutup keran air hingga rapat',
              'membiarkannya karena bukan kamu yang membuka',
              'memotretnya saja lalu pergi bermain',
              'menunggu petugas kebersihan datang sore nanti',
            ],
            kunci: 'segera menutup keran air hingga rapat',
            jebakan: {
              'membiarkannya karena bukan kamu yang membuka': 'Menjaga fasilitas umum dan menghemat air adalah tanggung jawab bersama.',
              'memotretnya saja lalu pergi bermain': 'Air bersih akan terus terbuang sia-sia.',
              'menunggu petugas kebersihan datang sore nanti': 'Tindakan sederhana bisa langsung dilakukan saat itu juga.',
            },
            langkah: [
              'Kepedulian lingkungan dimulai dari tindakan langsung menghemat sumber daya.',
              'Langkah terbaik adalah <b>segera menutup keran air hingga rapat</b>.',
            ],
          },
          {
            tanya: 'Salah satu etika penting saat menyampaikan pendapat dalam diskusi kelompok adalah ....',
            opsi: [
              'mengangkat tangan dan berbicara dengan bahasa sopan serta alasan jelas',
              'memotong pembicaraan teman ketika tidak setuju',
              'meninggikan suara agar pendapat lain tidak terdengar',
              'meremehkan ide teman yang berbeda pendapat',
            ],
            kunci: 'mengangkat tangan dan berbicara dengan bahasa sopan serta alasan jelas',
            jebakan: {
              'memotong pembicaraan teman ketika tidak setuju': 'Dengarkan teman sampai selesai sebelum menanggapi.',
              'meninggikan suara agar pendapat lain tidak terdengar': 'Kualitas gagasan ditentukan oleh alasan, bukan kerasnya suara.',
              'meremehkan ide teman yang berbeda pendapat': 'Setiap peserta berhak dihormati gagasannya.',
            },
            langkah: [
              'Diskusi yang sehat mengutamakan kesantunan, giliran bicara, dan argumen yang masuk akal.',
              'Etika yang tepat adalah <b>mengangkat tangan dan berbicara dengan bahasa sopan serta alasan jelas</b>.',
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

// Daftar 6 lab interaktif nyata (100% offline SVG/HTML)
const LAB_LIST = [
  {
    id: 'gerhana',
    judul: 'Lab Gerhana Matahari',
    mapel: 'IPAS · Kelas 5–6',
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
  {
    id: 'jam',
    judul: 'Lab Jam & Waktu',
    mapel: 'Matematika & Bahasa Inggris · Kelas 2–5',
    ket: 'Putar jarum jam analog untuk membaca waktu digital dan frasa bahasa Inggrisnya.',
  },
  {
    id: 'listrik',
    judul: 'Lab Rangkaian Listrik',
    mapel: 'IPAS · Kelas 5–6',
    ket: 'Bandingkan rangkaian seri dan paralel dengan sakelar serta lepas-pasang lampu.',
  },
  {
    id: 'magnet',
    judul: 'Lab Kutub Magnet',
    mapel: 'IPAS · Kelas 4–6',
    ket: 'Balik kutub magnet U/S dan uji benda magnetis maupun nonmagnetis.',
  },
];

// FAQ spesifik Bintang Kelas (akses terbuka penuh)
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
    j: 'Tersedia enam simulasi langsung: Lab Gerhana Matahari, Lab Visualisasi Pecahan, Lab Blok Nilai Tempat, Lab Jam & Waktu, Lab Rangkaian Listrik, serta Lab Kutub Magnet.',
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
// Simulasi interaktif 100% offline dari Bintang Kelas (6 lab SVG/HTML).


function mountBlokLab(container, target = 235) {
  if (!container) return;
  const edits = [];
  let blok = { r: 0, p: 0, s: 0 };
  const paint = () => {
    const total = blok.r * 100 + blok.p * 10 + blok.s;
    const pas = total === target;
    container.classList.toggle('labSolved', pas);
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
  if (!container) return;
  container.innerHTML = `
    <h3>Gerhana Matahari</h3>
    <svg viewBox="0 0 360 150" style="width:100%;max-width:100%;background:#1c1850;border-radius:16px" role="img" aria-label="Simulasi gerhana matahari">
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
    $('svg', container)?.classList.toggle('isTotal', d <= 2);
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
  if (!container) return;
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

const EN_HOURS = [
  'twelve',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
];

function englishTime(h, m) {
  const hr = EN_HOURS[h % 12] || 'twelve';
  const next = EN_HOURS[(h % 12) + 1] || 'one';
  if (m === 0) return `${hr} o’clock`;
  if (m === 15) return `a quarter past ${hr}`;
  if (m === 30) return `half past ${hr}`;
  if (m === 45) return `a quarter to ${next}`;
  if (m < 30) return `${m} past ${hr}`;
  return `${60 - m} to ${next}`;
}

function mountJamLab(container) {
  if (!container) return;
  let hour = 8,
    min = 30;
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const ang = ((i + 1) * 30 - 90) * (Math.PI / 180);
    const tx = (100 + 70 * Math.cos(ang)).toFixed(1);
    const ty = (105 + 70 * Math.sin(ang)).toFixed(1);
    return `<text x="${tx}" y="${ty}" text-anchor="middle" font-size="14" font-weight="800" fill="#231c5c">${i + 1}</text>`;
  }).join('');

  container.innerHTML = `
    <h3>Lab Jam &amp; Waktu</h3>
    <div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap">
      <svg viewBox="0 0 200 200" style="width:154px;max-width:100%;height:auto;flex-shrink:0" role="img" aria-label="Simulasi jam analog">
        <circle cx="100" cy="100" r="90" fill="#fffdf6" stroke="#5c47c2" stroke-width="8"/>
        ${ticks}
        <line class="minH" x1="100" y1="100" x2="100" y2="34" stroke="#2459a8" stroke-width="5" stroke-linecap="round"/>
        <line class="hrH" x1="100" y1="100" x2="100" y2="54" stroke="#e63743" stroke-width="7" stroke-linecap="round"/>
        <circle cx="100" cy="100" r="6" fill="#231c5c"/>
      </svg>
      <div style="text-align:center;min-width:120px">
        <strong class="jamDig" aria-live="polite" style="display:block;font:800 30px var(--f-num);color:#2459a8">08:30</strong>
        <span class="jamId" style="display:block;font-size:13.5px;font-weight:700;color:var(--ink)"></span>
        <span class="jamEn" style="display:block;font-size:13.5px;font-weight:800;color:#17734b;margin-top:3px"></span>
      </div>
    </div>
    <label style="font-size:14px;font-weight:700;display:grid;gap:4px">Jam: <span class="jamHV">8</span>
      <input type="range" class="jamHR" min="1" max="12" value="8">
    </label>
    <label style="font-size:14px;font-weight:700;display:grid;gap:4px">Menit: <span class="jamMV">30</span>
      <input type="range" class="jamMR" min="0" max="55" step="5" value="30">
    </label>
    <div class="blok-ctrl">
      <button type="button" style="min-height:44px;padding:6px 11px" data-min="0">:00 Tepat</button>
      <button type="button" style="min-height:44px;padding:6px 11px" data-min="15">:15 Quarter past</button>
      <button type="button" style="min-height:44px;padding:6px 11px" data-min="30">:30 Half past</button>
      <button type="button" style="min-height:44px;padding:6px 11px" data-min="45">:45 Quarter to</button>
    </div>
  `;

  const hrR = $('.jamHR', container),
    minR = $('.jamMR', container);
  const paint = () => {
    hour = Number(hrR.value);
    min = Number(minR.value);
    const mAng = (min * 6 - 90) * (Math.PI / 180);
    const hAng = (((hour % 12) + min / 60) * 30 - 90) * (Math.PI / 180);
    $('.minH', container).setAttribute('x2', (100 + 62 * Math.cos(mAng)).toFixed(1));
    $('.minH', container).setAttribute('y2', (100 + 62 * Math.sin(mAng)).toFixed(1));
    $('.hrH', container).setAttribute('x2', (100 + 42 * Math.cos(hAng)).toFixed(1));
    $('.hrH', container).setAttribute('y2', (100 + 42 * Math.sin(hAng)).toFixed(1));
    $('.jamHV', container).textContent = String(hour);
    $('.jamMV', container).textContent = String(min).padStart(2, '0');
    $('.jamDig', container).textContent = `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
    $('.jamId', container).textContent =
      min === 0 ? `Pukul ${hour} tepat` : `Pukul ${hour} lebih ${min} menit`;
    $('.jamEn', container).textContent = `English: ${englishTime(hour, min)}`;
  };
  hrR.oninput = paint;
  minR.oninput = paint;
  $$('[data-min]', container).forEach((b) => {
    b.onclick = () => {
      minR.value = b.dataset.min;
      beep();
      paint();
    };
  });
  paint();
}

function mountListrikLab(container) {
  if (!container) return;
  let mode = 'seri',
    sw = true,
    l1 = true;

  const paint = () => {
    const on1 = sw && l1;
    const on2 = mode === 'seri' ? sw && l1 : sw;
    const wire = (active) => (active ? '#ffca2c' : '#6f7ba8');
    const bulb = (x, y, lit, installed, label) => `
      <g>
        ${lit ? `<circle cx="${x}" cy="${y}" r="24" fill="#ffe169" opacity=".32"/>` : ''}
        <circle cx="${x}" cy="${y}" r="15" fill="${installed ? (lit ? '#fff29c' : '#2d3258') : '#1c1850'}" stroke="${installed ? (lit ? '#ffba08' : '#8d99c7') : '#ff6b7a'}" stroke-width="2.5" ${installed ? '' : 'stroke-dasharray="4 3"'}/>
        <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="10" font-weight="800" fill="${installed ? (lit ? '#5c3c00' : '#cdd5f3') : '#ff8f9b'}">${installed ? label : 'LEPAS'}</text>
      </g>`;

    const svgBody =
      mode === 'seri'
        ? `
          <rect x="28" y="42" width="264" height="86" rx="14" fill="none" stroke="${wire(on1)}" stroke-width="4"/>
          ${bulb(120, 42, on1, l1, 'L1')}
          ${bulb(212, 42, on2, true, 'L2')}
        `
        : `
          <rect x="28" y="34" width="264" height="96" rx="14" fill="none" stroke="${wire(on2)}" stroke-width="4"/>
          <line x1="92" y1="34" x2="92" y2="82" stroke="${wire(on1)}" stroke-width="4"/>
          <line x1="92" y1="82" x2="228" y2="82" stroke="${wire(on1)}" stroke-width="4"/>
          <line x1="228" y1="34" x2="228" y2="82" stroke="${wire(on1)}" stroke-width="4"/>
          ${bulb(160, 82, on1, l1, 'L1')}
          ${bulb(160, 34, on2, true, 'L2')}
        `;

    container.innerHTML = `
      <h3>Lab Rangkaian Listrik</h3>
      <svg viewBox="0 0 320 155" style="width:100%;max-width:100%;background:#1c1850;border-radius:16px" role="img" aria-label="Simulasi rangkaian listrik seri dan paralel">
        ${svgBody}
        <rect x="14" y="68" width="28" height="36" rx="6" fill="#2d7dd2" stroke="#9be7ff" stroke-width="2"/>
        <text x="28" y="90" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">3V</text>
        <rect x="132" y="118" width="56" height="22" rx="11" fill="${sw ? '#17734b' : '#b8324b'}"/>
        <text x="160" y="133" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">${sw ? 'ON' : 'OFF'}</text>
      </svg>
      <div class="blok-ctrl">
        <button type="button" style="min-height:44px;padding:6px 12px" data-cmode="seri" aria-pressed="${mode === 'seri'}">Seri</button>
        <button type="button" style="min-height:44px;padding:6px 12px" data-cmode="paralel" aria-pressed="${mode === 'paralel'}">Paralel</button>
        <button type="button" style="min-height:44px;padding:6px 12px" data-sw="1">Sakelar: ${sw ? 'ON' : 'OFF'}</button>
        <button type="button" style="min-height:44px;padding:6px 12px" data-l1="1">Lampu 1: ${l1 ? 'Terpasang' : 'Dilepas'}</button>
      </div>
      <p class="elecTxt" aria-live="polite" style="font-size:14px;font-weight:700;color:var(--ink)">${
        !sw
          ? 'Sakelar terbuka (OFF): arus listrik terputus sehingga semua lampu padam.'
          : mode === 'seri'
            ? l1
              ? 'Rangkaian Seri: arus mengalir dalam satu jalur sehingga L1 dan L2 menyala bersama.'
              : 'Rangkaian Seri: L1 dilepas membuat satu-satunya jalur putus, sehingga L2 ikut padam!'
            : l1
              ? 'Rangkaian Paralel: tiap lampu punya cabang sendiri sehingga L1 dan L2 menyala terang.'
              : 'Rangkaian Paralel: meski L1 dilepas, L2 tetap menyala karena cabang arusnya tetap tertutup!'
      }</p>
    `;
    $$('[data-cmode]', container).forEach((b) => {
      b.onclick = () => {
        mode = b.dataset.cmode;
        beep();
        paint();
      };
    });
    $('[data-sw]', container).onclick = () => {
      sw = !sw;
      beep();
      paint();
    };
    $('[data-l1]', container).onclick = () => {
      l1 = !l1;
      beep();
      paint();
    };
  };
  paint();
}

const MAG_ITEMS = [
  { id: 'paku', name: 'Paku Besi', pulls: true, note: 'Besi adalah bahan feromagnetis sehingga ditarik kuat oleh magnet.' },
  { id: 'klip', name: 'Klip Baja', pulls: true, note: 'Baja mengandung besi sehingga mudah menempel pada magnet.' },
  { id: 'kayu', name: 'Penggaris Kayu', pulls: false, note: 'Kayu adalah bahan nonmagnetis sehingga tidak ditarik magnet.' },
  { id: 'plastik', name: 'Tutup Plastik', pulls: false, note: 'Plastik bersifat nonmagnetis sehingga tidak bereaksi terhadap magnet.' },
];

function mountMagnetLab(container) {
  if (!container) return;
  let leftFlip = false,
    rightFlip = false,
    itemId = 'paku';

  const paint = () => {
    const lLeft = leftFlip ? 'S' : 'U';
    const lRight = leftFlip ? 'U' : 'S';
    const rLeft = rightFlip ? 'U' : 'S';
    const rRight = rightFlip ? 'S' : 'U';
    const attract = lRight !== rLeft;
    const shift = attract ? 16 : -14;
    const item = MAG_ITEMS.find((x) => x.id === itemId) || MAG_ITEMS[0];
    const poleColor = (p) => (p === 'U' ? '#e63743' : '#2473de');

    container.innerHTML = `
      <h3>Lab Kutub &amp; Sifat Magnet</h3>
      <svg viewBox="0 0 320 112" style="width:100%;max-width:100%;background:#1c1850;border-radius:16px" role="img" aria-label="Simulasi interaksi dua kutub magnet">
        <g transform="translate(${24 + shift},34)">
          <rect x="0" y="0" width="52" height="42" rx="6" fill="${poleColor(lLeft)}"/>
          <rect x="52" y="0" width="52" height="42" rx="6" fill="${poleColor(lRight)}"/>
          <text x="26" y="27" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${lLeft}</text>
          <text x="78" y="27" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${lRight}</text>
        </g>
        <g transform="translate(${192 - shift},34)">
          <rect x="0" y="0" width="52" height="42" rx="6" fill="${poleColor(rLeft)}"/>
          <rect x="52" y="0" width="52" height="42" rx="6" fill="${poleColor(rRight)}"/>
          <text x="26" y="27" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${rLeft}</text>
          <text x="78" y="27" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${rRight}</text>
        </g>
        <text x="160" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="${attract ? '#7ef4b8' : '#ffd166'}">${
          attract ? `${lRight} ↔ ${rLeft} · TARIK-MENARIK` : `${lRight} ← → ${rLeft} · TOLAK-MENOLAK`
        }</text>
      </svg>
      <div class="blok-ctrl">
        <button type="button" style="min-height:44px;padding:6px 12px" data-flip="L">Balik Magnet Kiri</button>
        <button type="button" style="min-height:44px;padding:6px 12px" data-flip="R">Balik Magnet Kanan</button>
      </div>
      <p class="magTxt" aria-live="polite" style="font-size:14px;font-weight:700;color:var(--ink)">${
        attract
          ? `Kutub ${lRight} bertemu kutub ${rLeft} (tak senama): kedua magnet saling tarik-menarik.`
          : `Kutub ${lRight} bertemu kutub ${rLeft} (senama): kedua magnet saling tolak-menolak.`
      }</p>
      <div style="border-top:1px dashed #c8d6ea;padding-top:10px;margin-top:4px">
        <small style="display:block;font-weight:800;margin-bottom:6px;color:var(--ink-muted)">Uji benda terhadap magnet:</small>
        <div class="blok-ctrl">
          ${MAG_ITEMS.map((x) => `<button type="button" style="min-height:44px;padding:6px 10px" data-magitem="${x.id}" aria-pressed="${x.id === item.id}">${x.name}</button>`).join('')}
        </div>
        <small class="magItemTxt" style="display:block;margin-top:6px;font-weight:700;color:${item.pulls ? '#17734b' : '#9c4221'}">${
          item.pulls ? 'Menempel kuat! ' : 'Tidak tertarik. '
        }${item.note}</small>
      </div>
    `;
    $$('[data-flip]', container).forEach((b) => {
      b.onclick = () => {
        if (b.dataset.flip === 'L') leftFlip = !leftFlip;
        else rightFlip = !rightFlip;
        beep();
        paint();
      };
    });
    $$('[data-magitem]', container).forEach((b) => {
      b.onclick = () => {
        itemId = b.dataset.magitem;
        beep();
        paint();
      };
    });
  };
  paint();
}

// js/materi.js



// Data pertanyaan memakai kontrak opsi, kunci, dan langkah milik aplikasi awal.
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
const miniShape = (name) => `<svg width="34" viewBox="0 0 60 60" fill="#7053d8">${shapes[name]}</svg>`;
const sizeBall = (r, color) =>
  `<svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" fill="${color}"/></svg>`;
const barArt = (w, color) =>
  `<svg width="110" height="28" viewBox="0 0 110 28" aria-hidden="true"><rect x="4" y="6" width="${w}" height="16" rx="8" fill="${color}"/></svg>`;
const clockMini = (hour) => {
  const rad = ((hour % 12) * 30 - 90) * (Math.PI / 180);
  const hx = (32 + 13 * Math.cos(rad)).toFixed(1);
  const hy = (32 + 13 * Math.sin(rad)).toFixed(1);
  return `<svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="Jam pukul ${hour}"><circle cx="32" cy="32" r="28" fill="#fffaf0" stroke="#4f3fb8" stroke-width="4"/><line x1="32" y1="32" x2="32" y2="11" stroke="#2459a8" stroke-width="3" stroke-linecap="round"/><line x1="32" y1="32" x2="${hx}" y2="${hy}" stroke="#e63743" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="3.5" fill="#1c1850"/></svg>`;
};
const subtractArt = (total, cut) =>
  rowArt(
    `<span>${img('bintang').repeat(total - cut)}</span><span style="opacity:.32;text-decoration:line-through">${img('bintang').repeat(cut)}</span>`,
  );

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
const shapePattern = (a, b, c) =>
  soal(
    'Bentuk apa yang berikutnya?',
    [a, b, c],
    a,
    'Amati urutan dua bentuk pertama, lalu ulangi polanya.',
    `Setelah ${b.toLowerCase()} muncul ${a.toLowerCase()} lagi.`,
    rowArt([a, b, a, b].map(miniShape).join('') + '?'),
    miniShape,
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
    // Indeks 0..2 dipertahankan kontrak opsinya untuk pengujian otomatis qa.cjs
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
    // Indeks 3: Besar–Kecil & Panjang–Pendek
    [
      soal(
        'Bola mana yang lebih besar?',
        ['Kiri', 'Kanan'],
        'Kiri',
        'Bandingkan ukuran lingkaran di kiri dan di kanan.',
        'Bola di sebelah kiri berukuran lebih besar.',
        rowArt(`<span>${sizeBall(26, '#e63743')}</span><span>${sizeBall(13, '#2473de')}</span>`),
      ),
      soal(
        'Pita mana yang lebih panjang?',
        ['Atas', 'Bawah'],
        'Bawah',
        'Lihat ujung kanan kedua pita.',
        'Pita di bagian bawah memanjang lebih jauh ke kanan.',
        rowArt(`<div style="display:grid;gap:6px">${barArt(46, '#ffcd16')}${barArt(98, '#129865')}</div>`),
      ),
      soal(
        'Bola mana yang lebih kecil?',
        ['Kiri', 'Kanan'],
        'Kanan',
        'Cari bola yang ukurannya paling mungil.',
        'Bola di sebelah kanan lebih kecil daripada bola kiri.',
        rowArt(`<span>${sizeBall(24, '#7053d8')}</span><span>${sizeBall(12, '#ff8f32')}</span>`),
      ),
    ],
    // Indeks 4: Bagian Tubuh & Fungsinya
    [
      soal(
        'Bagian tubuh untuk melihat warna pelangi adalah ....',
        ['Kaki', 'Mata', 'Telinga'],
        'Mata',
        'Kita menatap gambar dengan mata.',
        'Mata membantu kita melihat bentuk dan warna.',
      ),
      soal(
        'Bagian tubuh untuk mendengar suara musik adalah ....',
        ['Hidung', 'Mata', 'Telinga'],
        'Telinga',
        'Bunyi masuk melalui kedua sisi kepala kita.',
        'Telinga membantu kita mendengar suara.',
      ),
      soal(
        'Bagian tubuh untuk memegang pensil dan melambai adalah ....',
        ['Hidung', 'Tangan', 'Telinga'],
        'Tangan',
        'Kita menulis dan mengambil benda dengan jari-jari tangan.',
        'Tangan dipakai untuk memegang dan merapikan benda.',
      ),
    ],
    // Indeks 5: Suara & Tempat Hidup Hewan
    [
      soal(
        'Hewan apakah yang berbunyi "meong"?',
        ['Bebek', 'Kucing', 'Sapi'],
        'Kucing',
        'Hewan ini berbulu lembut dan suka bermain bola benang.',
        'Kucing berbunyi meong.',
      ),
      soal(
        'Di manakah ikan hidup dan berenang?',
        ['Di air', 'Di awan', 'Di atas pohon'],
        'Di air',
        'Ikan bernapas memakai insang di dalam air.',
        'Ikan hidup di air seperti sungai, kolam, dan laut.',
      ),
      soal(
        'Hewan apakah yang memiliki sayap untuk terbang di udara?',
        ['Burung', 'Ikan', 'Kura-kura'],
        'Burung',
        'Hewan ini sering bertengger di dahan pohon.',
        'Burung terbang di udara dengan sayapnya.',
      ),
    ],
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
        n === 10 ? [7, 8, 9] : n === 7 ? [4, 5, 6] : [1, 2, 3],
        n - 2,
        'Saat mundur, kurangi satu setiap langkah.',
        `${n}, ${n - 1}, lalu ${n - 2}.`,
        rowArt(`${n} · ${n - 1} · ?`),
      ),
    ),
    [pattern('Biru', 'Merah'), pattern('Kuning', 'Biru'), pattern('Merah', 'Kuning')],
    // Indeks 3: Hitung Benda 6–10
    [
      count(6, [5, 6, 7]),
      count(8, [7, 8, 9]),
      count(9, [8, 9, 10]),
    ],
    // Indeks 4: Pola Bentuk Sederhana
    [
      shapePattern('Lingkaran', 'Persegi', 'Segitiga'),
      shapePattern('Segitiga', 'Lingkaran', 'Persegi'),
      shapePattern('Persegi', 'Segitiga', 'Lingkaran'),
    ],
    // Indeks 5: Kebiasaan Baik Harian
    [
      soal(
        'Sebelum makan siang, sebaiknya kita ....',
        ['mencuci tangan dengan sabun', 'langsung tidur di lantai', 'melempar sendok ke meja'],
        'mencuci tangan dengan sabun',
        'Tangan yang bersih melindungi perut dari kuman.',
        'Mencuci tangan pakai sabun menjaga tubuh tetap sehat.',
      ),
      soal(
        'Setelah selesai bermain balok, apa yang sebaiknya dilakukan?',
        ['Membiarkan berserakan', 'Merapikan kembali ke kotak', 'Menyembunyikan di bawah meja'],
        'Merapikan kembali ke kotak',
        'Mainan yang rapi mudah ditemukan lagi besok.',
        'Merapikan mainan melatih sikap mandiri dan rapi.',
      ),
      soal(
        'Banyak teman ingin bermain perosotan. Cara yang tertib adalah ....',
        ['mengantre sesuai urutan', 'mendorong teman di depan', 'menyerobot dari samping'],
        'mengantre sesuai urutan',
        'Semua anak akan mendapat giliran jika tertib.',
        'Mengantre membuat bermain bersama menjadi aman dan menyenangkan.',
      ),
    ],
  ],
  bunga: [
    words.map(([a, b, w]) =>
      soal(
        `Lengkapi kata “${w}”.`,
        ['KU', 'LA', 'PI'],
        b,
        'Ucapkan kata itu perlahan dalam dua suku kata.',
        `${a} dan ${b} menjadi ${w.toUpperCase()}.`,
        rowArt(a + ' + …'),
      ),
    ),
    [add(2, 1), add(3, 2), add(4, 4)],
    [more(1, 3), more(4, 2), more(3, 4)],
    // Indeks 3: Pengurangan Sederhana 1–10
    [
      soal(
        'Ada 5 bintang, lalu 2 bintang dicoret. Berapa bintang yang tersisa?',
        ['2', '3', '4'],
        '3',
        'Hitung bintang yang masih terang di sebelah kiri.',
        '5 − 2 = 3 bintang.',
        subtractArt(5, 2),
      ),
      soal(
        'Ada 7 bintang, lalu 3 bintang dicoret. Berapa bintang yang tersisa?',
        ['3', '4', '5'],
        '4',
        'Kurangi 7 dengan 3 langkah mundur.',
        '7 − 3 = 4 bintang.',
        subtractArt(7, 3),
      ),
      soal(
        'Ada 9 bintang, lalu 4 bintang dicoret. Berapa bintang yang tersisa?',
        ['4', '5', '6'],
        '5',
        'Hitung sisa bintang setelah 4 diambil.',
        '9 − 4 = 5 bintang.',
        subtractArt(9, 4),
      ),
    ],
    // Indeks 4: Mengenal Jam & Waktu
    [
      soal(
        'Jarum pendek menunjuk angka 3 dan jarum panjang di 12. Pukul berapakah ini?',
        ['Pukul 2', 'Pukul 3', 'Pukul 6'],
        'Pukul 3',
        'Lihat angka yang ditunjuk jarum merah pendek.',
        'Jarum pendek di 3 dan jarum panjang di 12 menunjukkan pukul 3 tepat.',
        rowArt(clockMini(3)),
      ),
      soal(
        'Jarum pendek menunjuk angka 7 dan jarum panjang di 12. Pukul berapakah ini?',
        ['Pukul 5', 'Pukul 7', 'Pukul 9'],
        'Pukul 7',
        'Amati arah jarum merah pendek pada jam.',
        'Jam tersebut menunjukkan pukul 7 tepat.',
        rowArt(clockMini(7)),
      ),
      soal(
        'Saat Matahari terbit dan kita bersiap berangkat ke sekolah, waktu itu disebut ....',
        ['malam hari', 'pagi hari', 'tengah malam'],
        'pagi hari',
        'Matahari baru muncul di timur pada awal hari.',
        'Kita berangkat sekolah pada pagi hari.',
      ),
    ],
    // Indeks 5: Membaca Kata Bermakna
    [
      soal(
        'Gabungkan suku kata "MA" dan "TA". Kata apakah yang terbentuk?',
        ['MATA', 'PATA', 'TAMA'],
        'MATA',
        'Baca suku kata pertama (MA), lalu sambungkan dengan TA.',
        'MA + TA membentuk kata MATA.',
        rowArt('MA + TA'),
      ),
      soal(
        'Kata manakah yang menunjukkan nama buah?',
        ['Apel', 'Kursi', 'Sepatu'],
        'Apel',
        'Cari benda yang bisa dimakan dan tumbuh di pohon.',
        'Apel adalah nama buah yang sehat.',
      ),
      soal(
        'Bacalah kalimat pendek ini: "Siti minum susu." Apa yang diminum Siti?',
        ['Bola', 'Buku', 'Susu'],
        'Susu',
        'Perhatikan kata tepat setelah kata "minum".',
        'Siti meminum susu.',
      ),
    ],
  ],
};

// Satu topik utama per kelas (masing-masing 4 soal berjenjang L1–L3 sesuai standar @guru).
// Kontrak: tetap 4 soal agar earn() dengan salah 1 soal menghasilkan 2 bintang (galaxy.cjs).
const topics = [
  [
    'Berhitung sampai 10',
    'Angka menunjukkan banyaknya benda. Hitung satu kali untuk setiap benda secara urut.',
    'Mulai menghitung dari kiri agar tidak ada benda yang terlewat.',
    [
      count(3, [2, 3, 5]),
      add(2, 2),
      soal(
        'Ada 6 apel di piring. Sebanyak 2 apel dimakan. Berapa apel yang tersisa?',
        ['3', '4', '8'],
        '4',
        'Kurangi jumlah awal dengan apel yang dimakan.',
        '6 − 2 = 4 apel.',
      ),
      soal(
        'Koko memetik 4 jeruk pagi ini dan 5 jeruk sore ini. Berapa jumlah seluruh jeruk Koko?',
        ['8', '9', '10'],
        '9',
        'Gabungkan jeruk pagi dan sore.',
        '4 + 5 = 9 jeruk.',
      ),
    ],
  ],
  [
    'Puluhan dan satuan',
    'Sepuluh satuan dapat dikelompokkan menjadi satu puluhan.',
    'Pada bilangan dua angka, angka di kiri menunjukkan puluhan dan angka di kanan menunjukkan satuan.',
    [
      soal(
        'Berapa banyak puluhan dalam bilangan 42?',
        ['2', '4', '40'],
        '4',
        'Pisahkan 42 menjadi 40 dan 2.',
        '40 sama dengan 4 puluhan.',
      ),
      soal(
        'Hasil dari 27 + 10 adalah ....',
        ['17', '37', '47'],
        '37',
        'Tambahkan satu puluhan pada angka 2.',
        '2 puluhan menjadi 3 puluhan, satuannya tetap 7 sehingga menjadi 37.',
      ),
      soal(
        'Bilangan yang terdiri atas 5 puluhan dan 6 satuan adalah ....',
        ['56', '65', '506'],
        '56',
        'Tulis puluhan di kiri dan satuan di kanan.',
        '50 + 6 = 56.',
      ),
      soal(
        'Di kelas ada 34 buku cerita. Guru menambah 12 buku lagi. Berapa jumlah buku cerita sekarang?',
        ['44', '46', '56'],
        '46',
        'Jumlahkan satuan dengan satuan (4 + 2), lalu puluhan dengan puluhan (3 + 1).',
        '34 + 12 = 46 buku.',
      ),
    ],
  ],
  [
    'Perkalian sebagai penjumlahan',
    'Perkalian mewakili beberapa kelompok dengan jumlah isi yang sama.',
    'Bayangkan atau gambar setiap kelompok untuk mengecek totalnya.',
    [
      soal(
        'Tiga kotak masing-masing berisi 4 pensil. Berapakah jumlah seluruh pensil?',
        ['7', '12', '16'],
        '12',
        'Ada tiga kelompok berisi empat pensil.',
        '4 + 4 + 4 = 3 × 4 = 12 pensil.',
      ),
      soal(
        'Bentuk perkalian yang tepat untuk 6 + 6 + 6 + 6 adalah ....',
        ['4 × 6', '6 + 4', '6 × 6'],
        '4 × 6',
        'Hitung berapa kali angka 6 dijumlahkan.',
        'Ada 4 kelompok berisi 6, sehingga ditulis 4 × 6.',
      ),
      soal(
        'Sebuah rak memiliki 4 tingkat. Setiap tingkat memuat 8 buku. Berapakah total buku di rak tersebut?',
        ['24', '28', '32'],
        '32',
        'Kalikan banyak tingkat dengan isi tiap tingkat.',
        '4 × 8 = 32 buku.',
      ),
    ],
  ],
  [
    'Keliling dan luas',
    'Keliling mengukur panjang tepi terluar bangun, sedangkan luas mengukur daerah di dalamnya.',
    'Keliling memakai satuan panjang (cm), sedangkan luas memakai satuan persegi (cm²).',
    [
      soal(
        'Keliling persegi dengan panjang sisi 6 cm adalah ....',
        ['12 cm', '24 cm', '36 cm'],
        '24 cm',
        'Persegi memiliki empat sisi yang sama panjang.',
        'Keliling = 4 × 6 = 24 cm.',
      ),
      soal(
        'Persegi panjang berukuran 8 cm × 3 cm memiliki luas ....',
        ['11 cm²', '22 cm²', '24 cm²'],
        '24 cm²',
        'Kalikan panjang dengan lebar.',
        'Luas = 8 × 3 = 24 cm².',
      ),
      soal(
        'Luas sebuah persegi adalah 49 cm². Panjang sisi persegi tersebut adalah ....',
        ['7 cm', '12 cm', '14 cm'],
        '7 cm',
        'Cari bilangan yang jika dikalikan dirinya sendiri menghasilkan 49.',
        '7 × 7 = 49, jadi panjang sisinya 7 cm.',
      ),
      soal(
        'Lapangan kecil berbentuk persegi panjang berukuran 9 m × 5 m. Berapa meter panjang garis keliling lapangan itu?',
        ['14 m', '28 m', '45 m'],
        '28 m',
        'Jumlahkan keempat sisi: 2 × (panjang + lebar).',
        '2 × (9 + 5) = 2 × 14 = 28 m.',
      ),
    ],
  ],
  [
    'Pecahan senilai',
    'Pecahan berbeda dapat menyatakan bagian yang sama besar dari satu keseluruhan.',
    'Kalikan atau bagi pembilang dan penyebut dengan bilangan sama selain nol.',
    [
      soal(
        'Pecahan yang senilai dengan 1/2 adalah ....',
        ['1/4', '2/4', '2/3'],
        '2/4',
        'Kalikan pembilang dan penyebut dengan 2.',
        '1 × 2 = 2 dan 2 × 2 = 4, sehingga senilai dengan 2/4.',
      ),
      soal(
        'Bentuk paling sederhana dari 6/8 adalah ....',
        ['2/4', '3/4', '3/8'],
        '3/4',
        'Bagi pembilang dan penyebut dengan FPB-nya, yaitu 2.',
        '6 ÷ 2 = 3 dan 8 ÷ 2 = 4, hasilnya 3/4.',
      ),
      soal(
        'Pecahan 3/5 sama dengan berapa persen?',
        ['35%', '50%', '60%'],
        '60%',
        'Ubah penyebut 5 menjadi 100 dengan mengalikan 20.',
        '3/5 = 60/100 = 60%.',
      ),
      soal(
        'Rani memakan 2/6 potong piza dan Edo memakan 1/3 potong piza berukuran sama. Pernyataan yang benar adalah ....',
        ['Bagian Edo lebih banyak', 'Bagian Rani lebih banyak', 'Keduanya memakan bagian sama besar'],
        'Keduanya memakan bagian sama besar',
        'Sederhanakan pecahan 2/6 dengan membagi 2.',
        '2/6 = 1/3, sehingga keduanya memakan bagian sama besar.',
      ),
    ],
  ],
  [
    'Rata-rata dan median',
    'Rata-rata adalah jumlah nilai dibagi banyak data. Median adalah nilai tengah dari data yang sudah diurutkan.',
    'Selalu urutkan data dari terkecil ke terbesar sebelum menentukan median.',
    [
      soal(
        'Rata-rata dari bilangan 6, 8, dan 10 adalah ....',
        ['7', '8', '9'],
        '8',
        'Jumlahkan ketiganya lalu bagi dengan 3.',
        '(6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8.',
      ),
      soal(
        'Median dari data 7, 3, 10, 5, dan 4 adalah ....',
        ['5', '7', '10'],
        '5',
        'Urutkan dahulu dari yang terkecil ke terbesar.',
        'Urutan: 3, 4, 5, 7, 10. Nilai tengahnya adalah 5.',
      ),
      soal(
        'Rata-rata dari 4 nilai ulangan adalah 9. Berapakah jumlah keempat nilai tersebut?',
        ['13', '27', '36'],
        '36',
        'Balikkan operasi pembagian rata-rata menjadi perkalian.',
        'Jumlah nilai = 4 × 9 = 36.',
      ),
      soal(
        'Data tinggi kecambah (cm) dalam 4 hari adalah 4, 6, 8, dan 10. Berapakah median data tersebut?',
        ['6', '7', '8'],
        '7',
        'Karena banyak data genap (4), ambil rata-rata dua nilai tengah.',
        'Nilai tengahnya 6 dan 8, sehingga median = (6 + 8) ÷ 2 = 7.',
      ),
    ],
  ],
  [
    'Persamaan linear satu variabel',
    'Persamaan tetap setara apabila kedua ruas dikenai operasi hitung yang sama.',
    'Untuk mencari nilai x, lakukan operasi kebalikan secara seimbang di kedua ruas.',
    [
      soal(
        'Jika 2x + 3 = 15, berapakah nilai x?',
        ['6', '9', '12'],
        '6',
        'Kurangi 3 pada kedua ruas terlebih dahulu.',
        '2x = 12, sehingga x = 6.',
      ),
      soal(
        'Diketahui 5x − 7 = 18. Nilai x yang memenuhi adalah ....',
        ['2', '5', '11'],
        '5',
        'Tambahkan 7 pada kedua ruas.',
        '5x = 25, sehingga x = 5.',
      ),
      soal(
        'Tiga buku berharga sama dan satu pena Rp2.000 dibeli seharga Rp17.000. Berapakah harga satu buku?',
        ['Rp5.000', 'Rp6.000', 'Rp15.000'],
        'Rp5.000',
        'Kurangi total harga dengan harga pena terlebih dahulu.',
        'Rp17.000 − Rp2.000 = Rp15.000, lalu dibagi 3 menjadi Rp5.000.',
      ),
      soal(
        'Jika 3(x − 2) = 12, berapakah nilai x?',
        ['4', '6', '8'],
        '6',
        'Bagi kedua ruas dengan 3 terlebih dahulu.',
        'x − 2 = 4, sehingga x = 6.',
      ),
    ],
  ],
  [
    'Teorema Pythagoras',
    'Pada segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat kedua sisi siku-sikunya.',
    'Sisi miring (hipotenusa) selalu merupakan sisi terpanjang di depan sudut 90°.',
    [
      soal(
        'Sisi siku-siku sebuah segitiga panjangnya 3 cm dan 4 cm. Berapa cm panjang sisi miringnya?',
        ['5 cm', '7 cm', '12 cm'],
        '5 cm',
        'Hitung akar kuadrat dari 3² + 4².',
        '√(9 + 16) = √25 = 5 cm.',
      ),
      soal(
        'Sisi miring segitiga siku-siku 13 cm dan salah satu sisi siku-sikunya 5 cm. Panjang sisi lainnya adalah ....',
        ['8 cm', '12 cm', '18 cm'],
        '12 cm',
        'Kurangkan kuadrat sisi diketahui dari kuadrat sisi miring.',
        '13² − 5² = 169 − 25 = 144, akarnya 12 cm.',
      ),
      soal(
        'Manakah tiga panjang sisi yang membentuk segitiga siku-siku?',
        ['4, 5, 6', '5, 6, 8', '6, 8, 10'],
        '6, 8, 10',
        'Uji apakah jumlah kuadrat dua sisi pendek sama dengan kuadrat sisi terpanjang.',
        '6² + 8² = 36 + 64 = 100 = 10².',
      ),
      soal(
        'Kapal berlayar 8 km ke timur, lalu berbelok 6 km ke utara. Berapa km jarak terpendek kapal dari titik awal?',
        ['10 km', '12 km', '14 km'],
        '10 km',
        'Lintasan timur dan utara saling tegak lurus membentuk segitiga siku-siku.',
        '√(8² + 6²) = √(64 + 36) = √100 = 10 km.',
      ),
    ],
  ],
  [
    'Persamaan kuadrat',
    'Bentuk umum persamaan kuadrat adalah ax² + bx + c = 0 dengan a tidak sama dengan nol.',
    'Jika hasil kali dua faktor sama dengan nol, sekurang-kurangnya satu faktor bernilai nol.',
    [
      soal(
        'Akar-akar persamaan kuadrat x² − 9 = 0 adalah ....',
        ['−9 dan 9', '−3 dan 3', '3 dan 9'],
        '−3 dan 3',
        'Faktorkan selisih dua kuadrat: (x − 3)(x + 3) = 0.',
        'Diperoleh x = −3 dan x = 3.',
      ),
      soal(
        'Faktorisasi yang tepat untuk x² + 5x + 6 adalah ....',
        ['(x + 1)(x + 6)', '(x + 2)(x + 3)', '(x − 2)(x − 3)'],
        '(x + 2)(x + 3)',
        'Cari dua bilangan dengan jumlah 5 dan hasil kali 6.',
        'Bilangan tersebut adalah 2 dan 3, sehingga (x + 2)(x + 3).',
      ),
      soal(
        'Jika (x − 4)(x + 1) = 0, maka nilai x yang memenuhi adalah ....',
        ['−4 atau 1', '4 atau −1', '4 atau 1'],
        '4 atau −1',
        'Samakan setiap faktor dengan nol.',
        'x − 4 = 0 → x = 4, atau x + 1 = 0 → x = −1.',
      ),
      soal(
        'Sebuah taman persegi panjang memiliki panjang (x + 2) m dan lebar x m dengan luas 15 m². Berapakah nilai x?',
        ['2', '3', '5'],
        '3',
        'Bentuk persamaan x(x + 2) = 15 → x² + 2x − 15 = 0.',
        '(x + 5)(x − 3) = 0; karena panjang positif maka x = 3.',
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
        : [isi, 'Contoh soal: ' + items[0].tanya + ' ' + items[0].langkah.join(' ')],
    tips,
    soal: items,
    kelas: i + 1,
    lab: [2, 5].includes(i + 1) ? (i === 1 ? 'blok' : 'pecahan') : null,
  }),
);
const specific = (n) => MAPEL_MODUL.matematika.bab[mainIndex + n - 1];
const labFor = (key, i, bab) => {
  if (bab?.lab) return bab.lab;
  if (bab?.kelas) return bab.lab;
  if (key === 'matematika' && i < 2) return bab.lab;
  if (key === 'ipas' && i === 0) return 'gerhana';
  return null;
};

// Aktivitas pembuka Fase A (Kelas 1–2) yang diperkaya jadi 5 soal per mapel.
const starter = {
  'bahasa-indonesia': [
    'Bunyi Awal, Suku Kata & Kalimat Sederhana',
    'Gabungkan bunyi huruf menjadi suku kata, lalu rangkai menjadi kata dan kalimat yang bermakna.',
    [
      soal('Huruf awal kata “bola” adalah ....', ['A', 'B', 'L'], 'B', 'Ucapkan bo-la dengan jelas.', 'Bunyi pertama adalah huruf B.'),
      soal(
        'Gabungkan suku kata SA dan PI menjadi kata utuh.',
        ['PISA', 'SAPA', 'SAPI'],
        'SAPI',
        'Baca suku kata SA terlebih dahulu.',
        'SA dan PI membentuk kata SAPI.',
      ),
      soal(
        'Kata manakah yang diawali huruf M?',
        ['Apel', 'Bola', 'Mata'],
        'Mata',
        'Amati huruf paling kiri tiap kata.',
        'Kata Mata diawali huruf M.',
      ),
      soal(
        'Saat meminta bantuan teman mengambilkan pensil, kata santun yang kita ucapkan adalah ....',
        ['Halo', 'Maaf', 'Tolong'],
        'Tolong',
        'Gunakan kata ajaib untuk meminta bantuan dengan sopan.',
        'Kita mengucapkan tolong ketika meminta bantuan.',
      ),
      soal(
        'Bacalah kalimat berikut: "Beni menyiram bunga di taman." Di manakah Beni menyiram bunga?',
        ['Di dapur', 'Di kelas', 'Di taman'],
        'Di taman',
        'Cari keterangan tempat pada akhir kalimat.',
        'Beni menyiram bunga di taman.',
      ),
    ],
  ],
  'bahasa-inggris': [
    'Greetings, Colors, Numbers & Family',
    'Good morning berarti selamat pagi. Red berarti merah, blue berarti biru. Mother berarti ibu dan father berarti ayah.',
    [
      soal(
        'Apa arti kata “blue”?',
        ['Biru', 'Hijau', 'Merah'],
        'Biru',
        'Bayangkan warna langit cerah di siang hari.',
        'Blue berarti biru.',
      ),
      soal(
        'Apa bahasa Inggris untuk angka dua?',
        ['One', 'Three', 'Two'],
        'Two',
        'Hitung berurutan: one, two, three.',
        'Two berarti dua.',
      ),
      soal(
        'Apa warna apel ini dalam bahasa Inggris?',
        ['Blue', 'Green', 'Red'],
        'Red',
        'Amati warna buah apel pada gambar.',
        'Red berarti merah.',
        rowArt(apples(1)),
      ),
      soal(
        'Sapaan "Good morning" diucapkan pada waktu ....',
        ['malam hari', 'pagi hari', 'sore hari'],
        'pagi hari',
        'Morning berarti pagi.',
        'Good morning berarti selamat pagi.',
      ),
      soal(
        'Apa arti kata “mother” dalam bahasa Indonesia?',
        ['Ayah', 'Ibu', 'Kakak'],
        'Ibu',
        'Mother adalah orang tua perempuan.',
        'Mother berarti ibu.',
      ),
    ],
  ],
  'pendidikan-pancasila': [
    'Berteman, Aturan & Sikap Santun',
    'Kita saling menolong, mendengarkan teman, mematuhi aturan bermain, dan memakai kata santun setiap hari.',
    [
      soal(
        'Temanmu terjatuh saat berlari di halaman. Apa tindakan yang baik?',
        ['Mengejek', 'Menertawakan', 'Menolong'],
        'Menolong',
        'Bayangkan jika kamu yang terjatuh.',
        'Tawarkan bantuan dan panggil guru bila diperlukan.',
      ),
      soal(
        'Saat teman sedang bercerita di depan kelas, sikap kita adalah ....',
        ['berteriak', 'memotong', 'mendengarkan'],
        'mendengarkan',
        'Beri teman kesempatan berbicara sampai selesai.',
        'Mendengarkan adalah cara menghargai teman.',
      ),
      soal(
        'Kamu tidak sengaja menjatuhkan kotak pensil teman. Kata yang segera kamu ucapkan adalah ....',
        ['Maaf', 'Permisi', 'Selamat'],
        'Maaf',
        'Ucapkan kata santun saat berbuat salah tanpa sengaja.',
        'Mengucapkan maaf dan membantu merapikannya menjaga kerukunan.',
      ),
      soal(
        'Agar rumah tetap nyaman ditinggali bersama keluarga, sepatu sepulang sekolah sebaiknya ....',
        ['dilempar di ruang tamu', 'disimpan di rak sepatu', 'ditinggal di halaman'],
        'disimpan di rak sepatu',
        'Ikuti aturan kerapian di rumah.',
        'Menyimpan sepatu di rak menjaga rumah tetap rapi.',
      ),
      soal(
        'Setelah diberi hadiah buku oleh paman, kita mengucapkan ....',
        ['Maaf', 'Terima kasih', 'Tolong'],
        'Terima kasih',
        'Tunjukkan rasa syukur saat menerima kebaikan.',
        'Mengucapkan terima kasih menunjukkan sikap santun.',
      ),
    ],
  ],
};
Object.entries(starter).forEach(([key, [judul, isi, items]]) =>
  MAPEL_MODUL[key].bab.push({ judul, ringkas: [isi], tips: items[0].hint, soal: items, pemula: true }),
);

const practiceExamples = {
  'matematika-2': [
    'Ubah 63 menjadi puluhan dan satuan agar 8 satuan bisa dikurangkan.',
    '5 puluhan + 13 satuan',
    '6 puluhan + 13 satuan',
    'Satu puluhan ditukar dengan 10 satuan sehingga nilainya tetap 63.',
  ],
  'matematika-3': [
    'Jika banyak pekerja bertambah dengan kecepatan sama, waktu pengerjaan akan ....',
    'Berkurang',
    'Bertambah',
    'Beban pekerjaan dibagi kepada lebih banyak pekerja (berbalik nilai).',
  ],
  'matematika-4': [
    'Dua lonceng berbunyi setiap 4 menit dan 6 menit. Untuk mencari kapan berbunyi bersamaan lagi, kita mencari ....',
    'KPK dari 4 dan 6',
    'FPB dari 4 dan 6',
    'Kejadian bertemu bersamaan lagi selalu memakai KPK.',
  ],
  'matematika-6': [
    'Pagar akan dipasang mengelilingi tepi taman persegi panjang. Ukuran yang dicari adalah ....',
    'Keliling taman',
    'Luas taman',
    'Pagar mengikuti panjang garis tepi (keliling), bukan daerah bagian dalam.',
  ],
  'matematika-7': [
    'Satu liter air setara dengan berapa sentimeter kubik (cm³)?',
    '1.000 cm³',
    '100 cm³',
    'Satu liter = 1 dm³ = 1.000 cm³.',
  ],
  'matematika-8': [
    'Manakah bilangan yang nilainya lebih besar pada garis bilangan: −3 atau −8?',
    '−3',
    '−8',
    'Semakin ke kanan pada garis bilangan, nilainya semakin besar.',
  ],
  'matematika-9': [
    'Pada segitiga siku-siku dengan sisi 3 cm, 4 cm, dan 5 cm, sisi miringnya adalah ....',
    '5 cm',
    '3 cm',
    'Sisi miring (hipotenusa) selalu merupakan sisi terpanjang.',
  ],
  'matematika-10': [
    'Jika satu nilai ulangan jauh lebih tinggi dari lainnya, ukuran yang paling stabil adalah ....',
    'Median',
    'Rata-rata',
    'Median hanya melihat nilai tengah urutan data sehingga tahan terhadap nilai ekstrem.',
  ],
  'ipas-1': [
    'Setelah makanan dikunyah di mulut, saluran berikutnya menuju lambung adalah ....',
    'Kerongkongan',
    'Usus halus',
    'Urutan saluran pencernaan: mulut → kerongkongan → lambung → usus halus → usus besar.',
  ],
  'ipas-3': [
    'Gas apakah yang dihasilkan tumbuhan hijau saat berfotosintesis di siang hari?',
    'Oksigen',
    'Karbon dioksida',
    'Tumbuhan menyerap karbon dioksida dan melepaskan oksigen.',
  ],
  'ipas-4': [
    'Titik-titik air di bagian luar gelas berisi es batu terjadi karena peristiwa ....',
    'Mengembun',
    'Mencair',
    'Uap air di udara sekitar gelas mendingin lalu berubah menjadi butiran air.',
  ],
  'ipas-5': [
    'Pada rantai makanan padi → tikus → ular, jika ular berkurang maka populasi tikus akan ....',
    'Meningkat',
    'Langsung punah',
    'Pemangsa tikus berkurang sehingga tikus berkembang biak lebih banyak.',
  ],
  'ipas-7': [
    'Tahap terbentuknya awan dari uap air yang mendingin disebut ....',
    'Kondensasi',
    'Evaporasi',
    'Evaporasi adalah penguapan, sedangkan kondensasi adalah pengembunan membentuk awan.',
  ],
  'bahasa-indonesia-0': [
    '“Kucingku suka bermain. Ia mengejar bola dan melompat.” Pilih ide pokok paragraf tersebut.',
    'Kucingku suka bermain.',
    'Kucingku mengejar bola.',
    'Mengejar bola dan melompat adalah gagasan pendukung yang menjelaskan kalimat utama.',
  ],
  'bahasa-indonesia-1': [
    'Pilih penulisan nama kota dan kata depan yang tepat sesuai EYD Edisi V.',
    'Rani pergi ke Semarang.',
    'Rani pergi kesemarang.',
    'Kata depan "ke" ditulis terpisah dan nama kota diawali huruf kapital.',
  ],
  'bahasa-indonesia-2': [
    'Kata dasar "sapu" bila diberi awalan meN- menjadi ....',
    'menyapu',
    'mensapu',
    'Huruf s luluh menjadi meny- sesuai kaidah peluluhan K-T-S-P.',
  ],
  'bahasa-indonesia-3': [
    'Manakah yang termasuk kalimat perintah pada teks prosedur?',
    'Aduk adonan hingga rata.',
    'Ibu sedang mengaduk adonan.',
    'Kalimat perintah memakai kata kerja dasar/imperatif di awal.',
  ],
  'bahasa-indonesia-4': [
    'Kalimat "Angin sore berbisik di dedaunan" memakai majas ....',
    'Personifikasi',
    'Hiperbola',
    'Benda tak hidup (angin) diberi sifat manusia (berbisik).',
  ],
  'bahasa-indonesia-5': [
    'Manakah pernyataan yang tergolong fakta?',
    'Air mendidih pada suhu 100°C di tekanan normal.',
    'Minuman hangat adalah minuman paling nikmat.',
    'Fakta dapat dibuktikan melalui pengukuran, sedangkan "paling nikmat" adalah opini.',
  ],
  'bahasa-inggris-0': [
    'Choose the right verb: "He ____ a book every day."',
    'reads',
    'read',
    'With he/she/it in Present Simple, add -s to the verb.',
  ],
  'bahasa-inggris-2': [
    'Choose the right starter for plural objects: "____ two cats on the sofa."',
    'There are',
    'There is',
    'Use "There are" for two or more objects.',
  ],
  'bahasa-inggris-3': [
    'Choose the right past verb: "Yesterday, Koko ____ to the park."',
    'went',
    'go',
    '"Yesterday" shows Past Simple; the past form of go is went.',
  ],
  'bahasa-inggris-4': [
    'A sign says "DO NOT LITTER." What should you do with your wrapper?',
    'Put it in the trash bin',
    'Drop it on the grass',
    '"Do not litter" means keep the place clean and throw trash into the bin.',
  ],
  'pendidikan-pancasila-0': [
    'Dua teman berbeda pendapat saat diskusi kelompok. Sikap yang tepat adalah ....',
    'Mengajak bermusyawarah',
    'Memaksakan pendapat sendiri',
    'Musyawarah memberi kesempatan semua pihak didengar untuk mencapai mufakat.',
  ],
  'pendidikan-pancasila-1': [
    'Boleh meminjam buku perpustakaan merupakan ....',
    'Hak siswa',
    'Kewajiban siswa',
    'Meminjam adalah hak, sedangkan mengembalikan tepat waktu adalah kewajiban.',
  ],
  'pendidikan-pancasila-2': [
    'Semboyan Bhinneka Tunggal Ika mengajarkan kita untuk ....',
    'Menghargai perbedaan budaya sebagai satu bangsa',
    'Memilih teman yang satu daerah saja',
    'Keberagaman suku, bahasa, dan adat adalah kekayaan persatuan Indonesia.',
  ],
  'pendidikan-pancasila-3': [
    'Usulanmu tidak terpilih dalam musyawarah kelas. Sikap terbaik adalah ....',
    'Tetap melaksanakan keputusan bersama',
    'Menolak ikut kegiatan kelas',
    'Hasil musyawarah mufakat dilaksanakan dengan tanggung jawab bersama.',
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
  if (typeof bgmSetLook === 'function' && !location.hash.startsWith('#/kostum') && !location.hash.startsWith('#/pratinjau'))
    bgmSetLook(active.id);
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

// js/bgm.js



// ============================================================================
// Mesin Soundscape & Musik Dunia Koko (BGS + BGM Adaptif 100% Offline)
// - 6 Dunia unik: Orbit, Laut, Rimba, Es, Nusantara, Surya
// - Lapisan 1 (BGS): Atmosfer lingkungan stereo terus-menerus + kejadian alam
//   organik acak (gelembung & paus, kicau burung, suling & angklung, bintang
//   jatuh, kristal aurora, harpa & burung api) agar terasa hidup di dalam game.
// - Lapisan 2 (BGM): Komposisi 4 bagian (A Tema -> B Petualangan -> C Jeda
//   Keajaiban -> D Puncak Ceria = 16 bar / 256 langkah) + variasi generatif
//   halus & stereo delay hangat agar tidak monoton berulang-ulang.
// - Lapisan 3 (Reaktif): Adaptif konteks halaman (explore / focusPlay / closet)
//   + stinger musikal sesuai tangga nada kostum saat tap Koko, ganti kostum,
//   jawaban benar/keliru, dan misi selesai.
// ============================================================================

const bgmHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const bgmPick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const bgmRand = (min, max) => min + Math.random() * (max - min);

const BGM_WORLDS = {
  orbit: {
    name: 'Galaksi Ungu · Ruang Angkasa',
    shortName: 'Galaksi Ungu',
    bpm: 112,
    swing: 0.025,
    scale: [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84], // C Major Pentatonic
    leadVoice: 'spaceRhodes',
    counterVoice: 'stardust',
    bassVoice: 'warmBass',
    padType: 'sine',
    percMode: 'orbit',
    ambFreq: 310,
    ambQ: 1.4,
    ambGain: 0.14,
    ambLfoHz: 0.11,
    ambLfoDepth: 140,
    droneMidi: [48, 55],
    droneGain: 0.036,
    delayL: 0.27,
    delayR: 0.4,
    delaySend: 0.34,
    eventMin: 2.8,
    eventMax: 5.4,
    leadVol: 0.11,
    counterVol: 0.06,
    bassVol: 0.115,
    padVol: 0.038,
    sections: {
      // A: Tema Melayang Angkasa (4 bar, 64 langkah)
      A: {
        chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]],
        bass: [48, 45, 41, 43],
        lead: [
          72, 0, 0, 76, 79, 0, 76, 0, 84, 0, 81, 0, 79, 0, 0, 0,
          76, 0, 0, 72, 74, 0, 76, 0, 79, 0, 76, 74, 72, 0, 0, 0,
          69, 0, 72, 0, 76, 0, 79, 0, 81, 0, 79, 76, 74, 0, 0, 0,
          74, 0, 79, 0, 83, 0, 79, 0, 76, 0, 74, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 0, 79, 0, 0, 0, 84, 0, 0, 79, 0, 0, 0, 76, 0, 0,
          0, 0, 76, 0, 0, 0, 81, 0, 0, 76, 0, 0, 0, 72, 0, 0,
          0, 0, 77, 0, 0, 0, 81, 0, 0, 77, 0, 0, 0, 72, 0, 0,
          0, 0, 79, 0, 0, 0, 83, 0, 0, 79, 0, 74, 0, 0, 0, 0,
        ],
        energy: 0.78,
      },
      // B: Menjelajah Planet Baru
      B: {
        chords: [[53, 57, 60, 64], [55, 59, 62, 67], [52, 55, 59, 64], [57, 60, 64, 67]],
        bass: [41, 43, 40, 45],
        lead: [
          81, 0, 79, 0, 76, 0, 72, 76, 79, 0, 81, 0, 84, 0, 0, 0,
          83, 0, 81, 0, 79, 0, 74, 79, 83, 0, 79, 0, 76, 0, 0, 0,
          79, 0, 76, 0, 74, 0, 76, 79, 84, 0, 83, 0, 79, 0, 0, 0,
          81, 0, 79, 76, 74, 0, 76, 0, 72, 0, 0, 0, 76, 0, 79, 0,
        ],
        counter: [
          0, 72, 0, 77, 0, 81, 0, 77, 0, 72, 0, 77, 0, 81, 0, 84,
          0, 74, 0, 79, 0, 83, 0, 79, 0, 74, 0, 79, 0, 83, 0, 79,
          0, 71, 0, 76, 0, 79, 0, 76, 0, 71, 0, 76, 0, 79, 0, 83,
          0, 72, 0, 76, 0, 81, 0, 76, 0, 72, 0, 76, 0, 81, 0, 76,
        ],
        energy: 1.0,
      },
      // C: Jeda Keajaiban Nebula (drum rehat, suasana angkasa menonjol)
      C: {
        chords: [[53, 57, 60, 67], [60, 64, 67, 74], [50, 53, 57, 64], [55, 59, 62, 69]],
        bass: [41, 48, 38, 43],
        lead: [
          84, 0, 0, 0, 81, 0, 0, 0, 79, 0, 0, 76, 74, 0, 0, 0,
          76, 0, 0, 0, 79, 0, 0, 0, 84, 0, 0, 0, 0, 0, 0, 0,
          81, 0, 0, 0, 79, 0, 76, 0, 74, 0, 0, 72, 74, 0, 0, 0,
          79, 0, 0, 0, 83, 0, 0, 0, 86, 0, 0, 84, 79, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 88, 0, 0, 0, 84, 0, 0, 0, 81, 0, 0, 0, 0,
          0, 0, 0, 86, 0, 0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 0,
          0, 0, 0, 84, 0, 0, 0, 81, 0, 0, 0, 77, 0, 0, 0, 0,
          0, 0, 0, 83, 0, 0, 0, 86, 0, 0, 0, 91, 0, 0, 0, 0,
        ],
        energy: 0.25,
      },
      // D: Terbang Bersama Roket Koko (klimaks ceria kembali ke A)
      D: {
        chords: [[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 67]],
        bass: [48, 43, 45, 41],
        lead: [
          84, 0, 81, 0, 79, 0, 76, 79, 84, 0, 86, 0, 84, 0, 79, 0,
          83, 0, 79, 0, 76, 0, 74, 76, 79, 0, 83, 0, 79, 0, 0, 0,
          81, 0, 79, 0, 76, 0, 72, 76, 79, 0, 81, 0, 84, 0, 81, 0,
          79, 0, 76, 0, 74, 0, 72, 74, 76, 0, 79, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 79, 0, 84, 0, 88,
          0, 74, 0, 79, 0, 83, 0, 79, 0, 74, 0, 79, 0, 83, 0, 79,
          0, 72, 0, 76, 0, 81, 0, 76, 0, 72, 0, 76, 0, 81, 0, 84,
          0, 72, 0, 77, 0, 81, 0, 79, 0, 74, 0, 79, 0, 83, 0, 79,
        ],
        energy: 0.95,
      },
    },
  },

  laut: {
    name: 'Samudra Bintang · Bawah Laut',
    shortName: 'Samudra Bintang',
    bpm: 102,
    swing: 0.06,
    scale: [53, 55, 57, 60, 62, 65, 67, 69, 72, 74, 77], // F Major Pentatonic
    leadVoice: 'marimba',
    counterVoice: 'aquaHarp',
    bassVoice: 'deepWave',
    padType: 'sine',
    percMode: 'laut',
    ambFreq: 250,
    ambQ: 1.9,
    ambGain: 0.24,
    ambLfoHz: 0.14,
    ambLfoDepth: 175,
    droneMidi: [41, 48],
    droneGain: 0.034,
    delayL: 0.31,
    delayR: 0.46,
    delaySend: 0.38,
    eventMin: 2.3,
    eventMax: 4.6,
    leadVol: 0.125,
    counterVol: 0.068,
    bassVol: 0.12,
    padVol: 0.038,
    sections: {
      A: {
        chords: [[53, 57, 60, 64], [55, 60, 64, 67], [50, 53, 57, 60], [58, 62, 65, 69]],
        bass: [41, 48, 38, 46],
        lead: [
          69, 0, 0, 72, 77, 0, 74, 0, 72, 0, 69, 0, 72, 0, 0, 0,
          72, 0, 0, 76, 79, 0, 76, 0, 74, 0, 72, 0, 67, 0, 0, 0,
          69, 0, 74, 0, 77, 0, 81, 0, 79, 0, 77, 74, 72, 0, 0, 0,
          70, 0, 74, 0, 77, 0, 74, 0, 72, 0, 76, 0, 77, 0, 0, 0,
        ],
        counter: [
          0, 0, 77, 0, 0, 81, 0, 0, 0, 77, 0, 0, 81, 0, 84, 0,
          0, 0, 76, 0, 0, 79, 0, 0, 0, 76, 0, 0, 79, 0, 84, 0,
          0, 0, 74, 0, 0, 77, 0, 0, 0, 81, 0, 0, 77, 0, 74, 0,
          0, 0, 74, 0, 0, 77, 0, 0, 0, 79, 0, 0, 84, 0, 0, 0,
        ],
        energy: 0.72,
      },
      B: {
        chords: [[58, 62, 65, 69], [53, 57, 60, 64], [55, 58, 62, 65], [55, 60, 64, 67]],
        bass: [46, 41, 43, 48],
        lead: [
          77, 0, 74, 0, 70, 0, 74, 77, 81, 0, 77, 0, 74, 0, 0, 0,
          81, 0, 77, 0, 72, 0, 74, 77, 79, 0, 77, 0, 72, 0, 0, 0,
          74, 0, 77, 0, 79, 0, 81, 0, 82, 0, 81, 79, 77, 0, 74, 0,
          76, 0, 79, 0, 84, 0, 81, 79, 76, 0, 74, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 74, 0, 77, 0, 81, 0, 77, 0, 74, 0, 77, 0, 82, 0, 81,
          0, 72, 0, 77, 0, 81, 0, 77, 0, 72, 0, 77, 0, 81, 0, 77,
          0, 70, 0, 74, 0, 79, 0, 74, 0, 70, 0, 74, 0, 79, 0, 82,
          0, 72, 0, 76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 79, 0, 72,
        ],
        energy: 0.95,
      },
      C: {
        // Jeda arus laut tenang: paus & gelembung terdengar jelas!
        chords: [[50, 53, 57, 64], [58, 62, 65, 69], [53, 57, 60, 67], [55, 60, 64, 69]],
        bass: [38, 46, 41, 48],
        lead: [
          81, 0, 0, 0, 77, 0, 0, 0, 74, 0, 0, 72, 69, 0, 0, 0,
          74, 0, 0, 0, 77, 0, 0, 0, 81, 0, 0, 0, 0, 0, 0, 0,
          79, 0, 0, 0, 77, 0, 74, 0, 72, 0, 0, 69, 72, 0, 0, 0,
          76, 0, 0, 0, 79, 0, 0, 0, 84, 0, 0, 81, 79, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 81, 0, 0, 0, 77, 0, 0, 0, 74, 0, 0, 0, 0,
          0, 0, 0, 82, 0, 0, 0, 77, 0, 0, 0, 74, 0, 0, 0, 0,
          0, 0, 0, 81, 0, 0, 0, 77, 0, 0, 0, 72, 0, 0, 0, 0,
          0, 0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 76, 0, 0, 0, 0,
        ],
        energy: 0.22,
      },
      D: {
        chords: [[53, 57, 60, 65], [58, 62, 65, 70], [50, 53, 57, 62], [55, 60, 64, 67]],
        bass: [41, 46, 38, 48],
        lead: [
          77, 0, 81, 0, 84, 0, 81, 77, 79, 0, 77, 0, 74, 0, 72, 0,
          74, 0, 77, 0, 82, 0, 81, 77, 74, 0, 77, 0, 79, 0, 0, 0,
          81, 0, 77, 0, 74, 0, 72, 74, 77, 0, 81, 0, 77, 0, 74, 0,
          76, 0, 74, 0, 72, 0, 74, 76, 77, 0, 81, 0, 77, 0, 0, 0,
        ],
        counter: [
          0, 77, 0, 81, 0, 84, 0, 81, 0, 77, 0, 72, 0, 77, 0, 81,
          0, 74, 0, 77, 0, 82, 0, 77, 0, 74, 0, 77, 0, 81, 0, 77,
          0, 74, 0, 77, 0, 81, 0, 77, 0, 74, 0, 77, 0, 81, 0, 74,
          0, 76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 79, 0, 77, 0, 0,
        ],
        energy: 0.92,
      },
    },
  },

  rimba: {
    name: 'Hutan Kunang-kunang · Rimba',
    shortName: 'Hutan Rimba',
    bpm: 108,
    swing: 0.045,
    scale: [55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79], // G Major Pentatonic
    leadVoice: 'kalimba',
    counterVoice: 'woodFlute',
    bassVoice: 'warmBass',
    padType: 'triangle',
    percMode: 'rimba',
    ambFreq: 840,
    ambQ: 1.5,
    ambGain: 0.15,
    ambLfoHz: 0.16,
    ambLfoDepth: 340,
    droneMidi: [43, 50],
    droneGain: 0.028,
    delayL: 0.25,
    delayR: 0.37,
    delaySend: 0.3,
    eventMin: 2.1,
    eventMax: 4.4,
    leadVol: 0.13,
    counterVol: 0.065,
    bassVol: 0.115,
    padVol: 0.03,
    sections: {
      A: {
        chords: [[55, 59, 62, 66], [54, 57, 62, 66], [52, 55, 59, 62], [55, 60, 64, 67]],
        bass: [43, 50, 40, 48],
        lead: [
          71, 0, 74, 0, 79, 0, 76, 74, 71, 0, 67, 0, 71, 0, 74, 0,
          74, 0, 78, 0, 81, 0, 78, 74, 76, 0, 74, 0, 71, 0, 0, 0,
          76, 0, 79, 0, 83, 0, 79, 0, 76, 0, 74, 71, 74, 0, 0, 0,
          72, 0, 76, 0, 79, 0, 76, 0, 74, 0, 78, 0, 79, 0, 0, 0,
        ],
        counter: [
          79, 0, 0, 0, 0, 0, 83, 0, 79, 0, 0, 0, 74, 0, 0, 0,
          78, 0, 0, 0, 0, 0, 81, 0, 78, 0, 0, 0, 74, 0, 0, 0,
          79, 0, 0, 0, 0, 0, 83, 0, 79, 0, 0, 0, 76, 0, 0, 0,
          79, 0, 0, 0, 76, 0, 0, 0, 81, 0, 0, 0, 78, 0, 0, 0,
        ],
        energy: 0.78,
      },
      B: {
        chords: [[55, 60, 64, 67], [55, 59, 62, 67], [57, 60, 64, 67], [54, 57, 62, 66]],
        bass: [48, 43, 45, 50],
        lead: [
          79, 0, 76, 0, 72, 0, 76, 79, 83, 0, 79, 0, 76, 0, 0, 0,
          83, 0, 79, 0, 74, 0, 76, 79, 81, 0, 79, 0, 74, 0, 0, 0,
          76, 0, 79, 0, 81, 0, 84, 0, 83, 0, 81, 79, 76, 0, 74, 0,
          78, 0, 81, 0, 86, 0, 83, 81, 78, 0, 74, 0, 76, 0, 0, 0,
        ],
        counter: [
          0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 83, 0, 0, 0, 79, 0,
          0, 0, 83, 0, 0, 0, 79, 0, 0, 0, 81, 0, 0, 0, 74, 0,
          0, 0, 84, 0, 0, 0, 81, 0, 0, 0, 79, 0, 0, 0, 76, 0,
          0, 0, 86, 0, 0, 0, 81, 0, 0, 0, 78, 0, 0, 0, 74, 0,
        ],
        energy: 1.0,
      },
      C: {
        // Jeda hutan berkilau kunang-kunang (seruling kayu bernyanyi lembut)
        chords: [[52, 55, 59, 66], [55, 60, 64, 71], [55, 59, 62, 69], [54, 57, 62, 67]],
        bass: [40, 48, 43, 50],
        lead: [
          79, 0, 0, 0, 76, 0, 0, 0, 74, 0, 0, 71, 74, 0, 0, 0,
          76, 0, 0, 0, 79, 0, 0, 0, 83, 0, 0, 0, 0, 0, 0, 0,
          81, 0, 0, 0, 79, 0, 74, 0, 71, 0, 0, 74, 76, 0, 0, 0,
          78, 0, 0, 0, 81, 0, 0, 0, 83, 0, 0, 81, 78, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 83, 0, 0, 0, 79, 0, 0, 0, 76, 0, 0, 0, 0,
          0, 0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 76, 0, 0, 0, 0,
          0, 0, 0, 83, 0, 0, 0, 79, 0, 0, 0, 74, 0, 0, 0, 0,
          0, 0, 0, 86, 0, 0, 0, 81, 0, 0, 0, 78, 0, 0, 0, 0,
        ],
        energy: 0.25,
      },
      D: {
        chords: [[55, 59, 62, 67], [52, 55, 59, 64], [55, 60, 64, 67], [54, 57, 62, 66]],
        bass: [43, 40, 48, 50],
        lead: [
          83, 0, 79, 0, 76, 0, 74, 76, 79, 0, 83, 0, 86, 0, 83, 0,
          79, 0, 76, 0, 74, 0, 71, 74, 76, 0, 79, 0, 76, 0, 0, 0,
          79, 0, 76, 0, 72, 0, 76, 79, 84, 0, 83, 0, 79, 0, 76, 0,
          78, 0, 76, 0, 74, 0, 76, 78, 79, 0, 83, 0, 79, 0, 0, 0,
        ],
        counter: [
          0, 74, 0, 79, 0, 83, 0, 79, 0, 74, 0, 79, 0, 83, 0, 86,
          0, 71, 0, 76, 0, 79, 0, 76, 0, 71, 0, 76, 0, 79, 0, 76,
          0, 72, 0, 76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 79, 0, 76,
          0, 74, 0, 78, 0, 81, 0, 78, 0, 74, 0, 78, 0, 79, 0, 0,
        ],
        energy: 0.94,
      },
    },
  },

  es: {
    name: 'Aurora Salju · Negeri Es',
    shortName: 'Aurora Salju',
    bpm: 106,
    swing: 0.02,
    scale: [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86], // D Major Pentatonic
    leadVoice: 'celesta',
    counterVoice: 'stardust',
    bassVoice: 'warmBass',
    padType: 'sine',
    percMode: 'es',
    ambFreq: 1100,
    ambQ: 1.7,
    ambGain: 0.14,
    ambLfoHz: 0.09,
    ambLfoDepth: 420,
    droneMidi: [50, 57],
    droneGain: 0.036,
    delayL: 0.3,
    delayR: 0.44,
    delaySend: 0.4,
    eventMin: 2.4,
    eventMax: 5.0,
    leadVol: 0.112,
    counterVol: 0.062,
    bassVol: 0.105,
    padVol: 0.042,
    sections: {
      A: {
        chords: [[62, 66, 69, 73], [61, 64, 69, 73], [59, 62, 66, 69], [59, 62, 67, 71]],
        bass: [50, 45, 47, 43],
        lead: [
          74, 0, 78, 0, 81, 0, 86, 0, 85, 0, 81, 0, 78, 0, 0, 0,
          76, 0, 81, 0, 85, 0, 81, 0, 78, 0, 76, 0, 74, 0, 0, 0,
          78, 0, 81, 0, 83, 0, 86, 0, 85, 0, 83, 81, 78, 0, 0, 0,
          79, 0, 78, 0, 76, 0, 78, 79, 81, 0, 85, 0, 86, 0, 0, 0,
        ],
        counter: [
          0, 0, 86, 0, 0, 81, 0, 0, 0, 86, 0, 0, 81, 0, 78, 0,
          0, 0, 85, 0, 0, 81, 0, 0, 0, 85, 0, 0, 81, 0, 76, 0,
          0, 0, 83, 0, 0, 78, 0, 0, 0, 83, 0, 0, 78, 0, 74, 0,
          0, 0, 83, 0, 0, 79, 0, 0, 0, 85, 0, 0, 88, 0, 0, 0,
        ],
        energy: 0.72,
      },
      B: {
        chords: [[59, 62, 67, 71], [62, 66, 69, 74], [61, 64, 69, 73], [59, 62, 66, 71]],
        bass: [43, 50, 45, 47],
        lead: [
          83, 0, 81, 0, 79, 0, 78, 79, 83, 0, 86, 0, 83, 0, 0, 0,
          86, 0, 85, 0, 81, 0, 78, 81, 86, 0, 81, 0, 78, 0, 0, 0,
          85, 0, 81, 0, 76, 0, 81, 85, 88, 0, 85, 0, 81, 0, 0, 0,
          83, 0, 81, 78, 76, 0, 78, 0, 74, 0, 0, 0, 78, 0, 81, 0,
        ],
        counter: [
          0, 79, 0, 83, 0, 86, 0, 83, 0, 79, 0, 83, 0, 86, 0, 91,
          0, 78, 0, 81, 0, 86, 0, 81, 0, 78, 0, 81, 0, 86, 0, 81,
          0, 76, 0, 81, 0, 85, 0, 81, 0, 76, 0, 81, 0, 85, 0, 88,
          0, 78, 0, 83, 0, 86, 0, 83, 0, 78, 0, 83, 0, 86, 0, 83,
        ],
        energy: 0.94,
      },
      C: {
        // Jeda salju & aurora berkilau tenang
        chords: [[59, 62, 66, 73], [59, 62, 67, 74], [62, 66, 69, 76], [61, 64, 69, 76]],
        bass: [47, 43, 50, 45],
        lead: [
          86, 0, 0, 0, 83, 0, 0, 0, 81, 0, 0, 78, 76, 0, 0, 0,
          79, 0, 0, 0, 83, 0, 0, 0, 86, 0, 0, 0, 0, 0, 0, 0,
          85, 0, 0, 0, 81, 0, 78, 0, 76, 0, 0, 74, 78, 0, 0, 0,
          81, 0, 0, 0, 85, 0, 0, 0, 88, 0, 0, 86, 81, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 90, 0, 0, 0, 86, 0, 0, 0, 83, 0, 0, 0, 0,
          0, 0, 0, 91, 0, 0, 0, 86, 0, 0, 0, 83, 0, 0, 0, 0,
          0, 0, 0, 88, 0, 0, 0, 86, 0, 0, 0, 81, 0, 0, 0, 0,
          0, 0, 0, 88, 0, 0, 0, 85, 0, 0, 0, 81, 0, 0, 0, 0,
        ],
        energy: 0.2,
      },
      D: {
        chords: [[62, 66, 69, 74], [59, 62, 67, 71], [61, 64, 69, 73], [62, 66, 69, 74]],
        bass: [50, 43, 45, 50],
        lead: [
          86, 0, 85, 0, 81, 0, 78, 81, 86, 0, 88, 0, 86, 0, 81, 0,
          83, 0, 81, 0, 79, 0, 78, 79, 83, 0, 86, 0, 83, 0, 0, 0,
          85, 0, 81, 0, 78, 0, 76, 78, 81, 0, 85, 0, 88, 0, 85, 0,
          86, 0, 81, 0, 78, 0, 76, 78, 81, 0, 85, 0, 86, 0, 0, 0,
        ],
        counter: [
          0, 78, 0, 81, 0, 86, 0, 81, 0, 78, 0, 81, 0, 86, 0, 90,
          0, 79, 0, 83, 0, 86, 0, 83, 0, 79, 0, 83, 0, 86, 0, 83,
          0, 76, 0, 81, 0, 85, 0, 81, 0, 76, 0, 81, 0, 85, 0, 88,
          0, 78, 0, 81, 0, 86, 0, 81, 0, 78, 0, 81, 0, 86, 0, 0,
        ],
        energy: 0.9,
      },
    },
  },

  nusantara: {
    name: 'Pesona Nusantara · Gamelan & Suling',
    shortName: 'Pesona Nusantara',
    bpm: 110,
    swing: 0.02,
    scale: [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84], // Slendro ceria (C D E G A)
    leadVoice: 'gamelan',
    counterVoice: 'bonang',
    bassVoice: 'gong',
    padType: 'sine',
    percMode: 'nusantara',
    ambFreq: 560,
    ambQ: 1.5,
    ambGain: 0.13,
    ambLfoHz: 0.13,
    ambLfoDepth: 220,
    droneMidi: [48, 55],
    droneGain: 0.03,
    delayL: 0.26,
    delayR: 0.39,
    delaySend: 0.32,
    eventMin: 2.3,
    eventMax: 4.8,
    leadVol: 0.115,
    counterVol: 0.064,
    bassVol: 0.14,
    padVol: 0.026,
    sections: {
      A: {
        // Balungan Slendro ceria menyambut penjelajah Nusantara
        chords: [[60, 64, 67], [62, 67, 69], [60, 64, 69], [62, 67, 72]],
        bass: [48, 50, 45, 48],
        lead: [
          72, 0, 74, 0, 76, 0, 79, 0, 81, 0, 79, 0, 76, 0, 74, 0,
          76, 0, 79, 0, 81, 0, 84, 0, 81, 0, 79, 0, 74, 0, 0, 0,
          79, 0, 81, 0, 84, 0, 81, 79, 76, 0, 74, 0, 72, 0, 74, 0,
          76, 0, 79, 0, 76, 0, 74, 0, 72, 0, 74, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 79, 0, 84, 0, 79, 0, 84, 0, 81, 0, 84, 0, 79, 0, 76,
          0, 79, 0, 81, 0, 84, 0, 81, 0, 79, 0, 76, 0, 79, 0, 74,
          0, 81, 0, 84, 0, 81, 0, 79, 0, 76, 0, 79, 0, 74, 0, 76,
          0, 79, 0, 84, 0, 79, 0, 76, 0, 74, 0, 76, 0, 79, 0, 72,
        ],
        energy: 0.8,
      },
      B: {
        // Kotekan riang keliling pulau Nusantara
        chords: [[64, 67, 72], [62, 67, 69], [60, 67, 69], [62, 67, 72]],
        bass: [52, 50, 45, 48],
        lead: [
          84, 0, 81, 0, 79, 0, 81, 84, 81, 0, 79, 0, 76, 0, 79, 0,
          81, 0, 79, 0, 76, 0, 74, 76, 79, 0, 81, 0, 79, 0, 0, 0,
          76, 0, 79, 0, 84, 0, 81, 0, 79, 0, 76, 74, 72, 0, 76, 0,
          79, 0, 81, 0, 84, 0, 81, 79, 76, 0, 74, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 84, 0, 86, 0, 84, 0, 81, 0, 84, 0, 81, 0, 79, 0, 81,
          0, 81, 0, 84, 0, 81, 0, 79, 0, 81, 0, 79, 0, 76, 0, 79,
          0, 79, 0, 84, 0, 81, 0, 84, 0, 79, 0, 76, 0, 74, 0, 79,
          0, 81, 0, 84, 0, 86, 0, 84, 0, 81, 0, 79, 0, 76, 0, 74,
        ],
        energy: 1.0,
      },
      C: {
        // Jeda Suling Bambu syahdu di desa adat (kendang melambat, gong berdenyut lembut)
        chords: [[60, 67, 69], [62, 67, 72], [60, 64, 69], [62, 67, 74]],
        bass: [45, 50, 48, 50],
        lead: [
          81, 0, 0, 0, 79, 0, 76, 0, 74, 0, 0, 72, 74, 0, 0, 0,
          76, 0, 0, 0, 79, 0, 81, 0, 84, 0, 0, 0, 0, 0, 0, 0,
          81, 0, 0, 79, 76, 0, 0, 74, 72, 0, 0, 74, 76, 0, 0, 0,
          79, 0, 0, 0, 81, 0, 0, 79, 74, 0, 0, 76, 72, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 84, 0, 0, 0, 81, 0, 0, 0, 79, 0, 0, 0, 0,
          0, 0, 0, 86, 0, 0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 0,
          0, 0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 76, 0, 0, 0, 0,
          0, 0, 0, 81, 0, 0, 0, 79, 0, 0, 0, 84, 0, 0, 0, 0,
        ],
        energy: 0.28,
        useFluteLead: true,
      },
      D: {
        // Pesta Panen Nusantara (semua gamelan + kendang kembali riang)
        chords: [[60, 64, 67], [62, 67, 72], [60, 64, 69], [62, 67, 72]],
        bass: [48, 50, 45, 48],
        lead: [
          79, 0, 84, 0, 81, 0, 79, 76, 79, 0, 81, 0, 84, 0, 81, 0,
          86, 0, 84, 0, 81, 0, 79, 81, 79, 0, 76, 0, 74, 0, 0, 0,
          76, 0, 79, 0, 81, 0, 84, 0, 81, 0, 79, 76, 74, 0, 76, 0,
          79, 0, 76, 0, 74, 0, 72, 74, 76, 0, 79, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 84, 0, 79, 0, 84, 0, 81, 0, 84, 0, 86, 0, 84, 0, 81,
          0, 81, 0, 86, 0, 84, 0, 81, 0, 79, 0, 81, 0, 79, 0, 76,
          0, 79, 0, 81, 0, 84, 0, 81, 0, 79, 0, 76, 0, 79, 0, 74,
          0, 76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 74, 0, 72, 0, 0,
        ],
        energy: 0.96,
      },
    },
  },

  surya: {
    name: 'Istana Senja · Pangeran Surya',
    shortName: 'Istana Senja',
    bpm: 118,
    swing: 0.02,
    scale: [57, 59, 61, 64, 66, 69, 71, 73, 76, 78, 81], // A Major Pentatonic / Royal
    leadVoice: 'royalHorn',
    counterVoice: 'sunHarp',
    bassVoice: 'warmBass',
    padType: 'triangle',
    percMode: 'surya',
    ambFreq: 420,
    ambQ: 1.4,
    ambGain: 0.15,
    ambLfoHz: 0.12,
    ambLfoDepth: 190,
    droneMidi: [45, 52],
    droneGain: 0.036,
    delayL: 0.25,
    delayR: 0.38,
    delaySend: 0.35,
    eventMin: 2.4,
    eventMax: 4.9,
    leadVol: 0.108,
    counterVol: 0.064,
    bassVol: 0.12,
    padVol: 0.038,
    sections: {
      A: {
        chords: [[57, 61, 64, 69], [56, 59, 64, 68], [54, 57, 61, 66], [57, 62, 66, 69]],
        bass: [45, 40, 42, 50],
        lead: [
          69, 0, 73, 0, 76, 0, 81, 0, 80, 0, 76, 73, 76, 0, 0, 0,
          76, 0, 80, 0, 83, 0, 80, 76, 78, 0, 76, 0, 73, 0, 0, 0,
          73, 0, 76, 0, 78, 0, 81, 0, 80, 0, 78, 76, 73, 0, 0, 0,
          74, 0, 76, 0, 78, 0, 80, 78, 81, 0, 80, 0, 81, 0, 0, 0,
        ],
        counter: [
          0, 76, 0, 81, 0, 85, 0, 81, 0, 76, 0, 81, 0, 85, 0, 81,
          0, 76, 0, 80, 0, 83, 0, 80, 0, 76, 0, 80, 0, 83, 0, 80,
          0, 73, 0, 78, 0, 81, 0, 78, 0, 73, 0, 78, 0, 81, 0, 78,
          0, 74, 0, 78, 0, 81, 0, 78, 0, 76, 0, 80, 0, 83, 0, 80,
        ],
        energy: 0.82,
      },
      B: {
        chords: [[57, 62, 66, 69], [56, 59, 64, 68], [54, 57, 61, 64], [57, 61, 64, 69]],
        bass: [50, 40, 42, 45],
        lead: [
          81, 0, 78, 0, 74, 0, 78, 81, 86, 0, 85, 0, 81, 0, 0, 0,
          83, 0, 80, 0, 76, 0, 80, 83, 88, 0, 83, 0, 80, 0, 0, 0,
          85, 0, 81, 0, 78, 0, 76, 78, 81, 0, 85, 0, 81, 0, 0, 0,
          83, 0, 81, 0, 80, 0, 76, 80, 81, 0, 0, 0, 85, 0, 81, 0,
        ],
        counter: [
          0, 74, 0, 78, 0, 81, 0, 86, 0, 81, 0, 78, 0, 81, 0, 86,
          0, 76, 0, 80, 0, 83, 0, 88, 0, 83, 0, 80, 0, 83, 0, 88,
          0, 73, 0, 78, 0, 81, 0, 85, 0, 81, 0, 78, 0, 81, 0, 85,
          0, 76, 0, 81, 0, 85, 0, 81, 0, 76, 0, 81, 0, 85, 0, 81,
        ],
        energy: 1.0,
      },
      C: {
        // Jeda senja keemasan di balkon istana (harpa & burung api berbisik)
        chords: [[54, 57, 61, 68], [57, 62, 66, 73], [57, 61, 64, 71], [56, 59, 64, 71]],
        bass: [42, 50, 45, 40],
        lead: [
          85, 0, 0, 0, 81, 0, 0, 0, 78, 0, 0, 76, 73, 0, 0, 0,
          78, 0, 0, 0, 81, 0, 0, 0, 86, 0, 0, 0, 0, 0, 0, 0,
          85, 0, 0, 0, 81, 0, 76, 0, 73, 0, 0, 76, 81, 0, 0, 0,
          80, 0, 0, 0, 83, 0, 0, 0, 88, 0, 0, 85, 83, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 88, 0, 0, 0, 85, 0, 0, 0, 81, 0, 0, 0, 0,
          0, 0, 0, 90, 0, 0, 0, 86, 0, 0, 0, 81, 0, 0, 0, 0,
          0, 0, 0, 88, 0, 0, 0, 85, 0, 0, 0, 81, 0, 0, 0, 0,
          0, 0, 0, 92, 0, 0, 0, 88, 0, 0, 0, 83, 0, 0, 0, 0,
        ],
        energy: 0.24,
      },
      D: {
        chords: [[57, 61, 64, 69], [57, 62, 66, 69], [56, 59, 64, 68], [57, 61, 64, 69]],
        bass: [45, 50, 40, 45],
        lead: [
          81, 0, 85, 0, 88, 0, 85, 81, 83, 0, 81, 0, 78, 0, 76, 0,
          78, 0, 81, 0, 86, 0, 85, 81, 83, 0, 81, 0, 78, 0, 0, 0,
          80, 0, 83, 0, 88, 0, 85, 83, 80, 0, 78, 0, 76, 0, 80, 0,
          81, 0, 83, 0, 85, 0, 83, 80, 81, 0, 85, 0, 81, 0, 0, 0,
        ],
        counter: [
          0, 81, 0, 85, 0, 88, 0, 85, 0, 81, 0, 76, 0, 81, 0, 85,
          0, 78, 0, 81, 0, 86, 0, 81, 0, 78, 0, 81, 0, 86, 0, 81,
          0, 76, 0, 80, 0, 83, 0, 88, 0, 83, 0, 80, 0, 83, 0, 80,
          0, 76, 0, 81, 0, 85, 0, 88, 0, 85, 0, 81, 0, 81, 0, 0,
        ],
        energy: 0.98,
      },
    },
  },
};

const BGM_ORDER = ['A', 'B', 'C', 'D'];

const bgm = {
  ctx: null,
  master: null,
  musBus: null,
  ambBus: null,
  spaceSend: null,
  contextFilter: null,
  noiseBuf: null,
  pinkBuf: null,
  ambNodes: null,
  timer: 0,
  eventTimer: 0,
  swapTimer: 0,
  duckTimer: 0,
  step: 0,
  cycle: 0,
  nextTime: 0,
  look: 'orbit',
  context: 'explore', // 'explore' | 'focusPlay' | 'closet'
  playing: false,
  unlocked: false,
  ducked: false,
  pausedByHost: false,
};

function bgmEnabled() {
  const s = settings();
  if (s.focus) return false;
  return s.music !== false;
}

function bgmBusTargets() {
  if (bgm.context === 'focusPlay') return { master: 0.5, mus: 0.56, amb: 0.95 };
  if (bgm.context === 'closet') return { master: 0.72, mus: 0.92, amb: 1.15 };
  return { master: 0.68, mus: 0.86, amb: 1.05 };
}

function bgmTargetVol() {
  if (bgm.ducked) return 0.14;
  return bgmBusTargets().master;
}

function bgmContextCutoff() {
  return bgm.context === 'focusPlay' ? 3200 : bgm.context === 'closet' ? 7400 : 6600;
}

function applyBusBalance(tc = 0.28) {
  if (!bgm.ctx || !bgm.musBus || !bgm.ambBus) return;
  const t = bgm.ctx.currentTime;
  const mix = bgmBusTargets();
  bgm.musBus.gain.setTargetAtTime(mix.mus, t, tc);
  bgm.ambBus.gain.setTargetAtTime(mix.amb, t, tc);
}

function ensureBgmAudio() {
  if (bgm.ctx) return bgm.ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  const c = new AC();

  const master = c.createGain();
  master.gain.value = 0.0001;

  const contextFilter = c.createBiquadFilter();
  contextFilter.type = 'lowpass';
  contextFilter.frequency.value = bgmContextCutoff();
  contextFilter.Q.value = 0.55;

  const comp = c.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.knee.value = 20;
  comp.ratio.value = 3.5;
  comp.attack.value = 0.006;
  comp.release.value = 0.15;

  const initMix = bgmBusTargets();
  const musBus = c.createGain();
  musBus.gain.value = initMix.mus;

  const ambBus = c.createGain();
  ambBus.gain.value = initMix.amb;

  // Warm Stereo Space Delay / Reverb Send (membuat suara terasa luas seperti game konsol)
  const spaceSend = c.createGain();
  spaceSend.gain.value = 0.34;
  const delayL = c.createDelay(1.0);
  const delayR = c.createDelay(1.0);
  delayL.delayTime.value = 0.28;
  delayR.delayTime.value = 0.41;
  const fbL = c.createGain();
  const fbR = c.createGain();
  fbL.gain.value = 0.27;
  fbR.gain.value = 0.27;
  const spaceLP = c.createBiquadFilter();
  spaceLP.type = 'lowpass';
  spaceLP.frequency.value = 2400;
  const panL = c.createStereoPanner ? c.createStereoPanner() : null;
  const panR = c.createStereoPanner ? c.createStereoPanner() : null;
  if (panL && panR) {
    panL.pan.value = -0.58;
    panR.pan.value = 0.58;
    spaceSend.connect(delayL);
    spaceSend.connect(delayR);
    delayL.connect(spaceLP);
    delayR.connect(spaceLP);
    delayL.connect(fbR);
    fbR.connect(delayR);
    delayR.connect(fbL);
    fbL.connect(delayL);
    delayL.connect(panL);
    delayR.connect(panR);
    panL.connect(contextFilter);
    panR.connect(contextFilter);
  } else {
    spaceSend.connect(delayL);
    delayL.connect(fbL);
    fbL.connect(spaceLP);
    spaceLP.connect(delayL);
    delayL.connect(contextFilter);
  }

  musBus.connect(contextFilter);
  musBus.connect(spaceSend);
  ambBus.connect(master);
  contextFilter.connect(master);
  master.connect(comp);
  comp.connect(c.destination);

  // Buffer derau singkat (shaker / perc)
  const sLen = Math.floor(c.sampleRate * 0.14);
  const sBuf = c.createBuffer(1, sLen, c.sampleRate);
  const sData = sBuf.getChannelData(0);
  for (let i = 0; i < sLen; i++) sData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sLen * 0.32));

  // Buffer pink noise 3 detik mulus untuk atmosfer laut/angin/hutan/aurora
  const pLen = Math.floor(c.sampleRate * 3.0);
  const pBuf = c.createBuffer(1, pLen, c.sampleRate);
  const pData = pBuf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < pLen; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.969 * b2 + w * 0.153852;
    b3 = 0.8665 * b3 + w * 0.3104856;
    b4 = 0.55 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.016898;
    const s = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.28;
    pData[i] = Math.max(-0.95, Math.min(0.95, s));
    b6 = w * 0.115926;
  }

  bgm.ctx = c;
  bgm.master = master;
  bgm.musBus = musBus;
  bgm.ambBus = ambBus;
  bgm.spaceSend = spaceSend;
  bgm.contextFilter = contextFilter;
  bgm.noiseBuf = sBuf;
  bgm.pinkBuf = pBuf;
  bgm.delayNodes = { delayL, delayR };
  return c;
}

function connectPanned(node, panVal, dest) {
  if (bgm.ctx?.createStereoPanner) {
    const p = bgm.ctx.createStereoPanner();
    p.pan.value = Math.max(-0.85, Math.min(0.85, panVal || 0));
    node.connect(p);
    p.connect(dest);
    return p;
  }
  node.connect(dest);
  return null;
}

// ============================================================================
// LAPISAN 1 (BGS): Atmosfer Dunia Hidup & Kejadian Alam Organik per Kostum
// ============================================================================
function stopWorldAmbience() {
  if (!bgm.ambNodes) return;
  const { nodes, gain } = bgm.ambNodes;
  const c = bgm.ctx;
  if (c && gain) {
    try {
      const t = c.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), t);
      gain.gain.linearRampToValueAtTime(0.0001, t + 0.18);
    } catch {}
  }
  window.setTimeout(() => {
    for (const n of nodes) {
      try {
        n.stop?.();
        n.disconnect?.();
      } catch {}
    }
  }, 220);
  bgm.ambNodes = null;
}

function startWorldAmbience(lookId) {
  stopWorldAmbience();
  const c = bgm.ctx;
  if (!c || !bgm.ambBus || c.state !== 'running') return;
  const w = BGM_WORLDS[lookId] || BGM_WORLDS.orbit;
  const t = c.currentTime;
  const nodes = [];

  const envGain = c.createGain();
  envGain.gain.setValueAtTime(0.0001, t);
  envGain.gain.linearRampToValueAtTime(1, t + 0.7);
  envGain.connect(bgm.ambBus);
  nodes.push(envGain);

  // 1. Lapisan angin/ombak/nebula berkelanjutan dengan modulasi LFO lambat
  const noise = c.createBufferSource();
  noise.buffer = bgm.pinkBuf;
  noise.loop = true;
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(w.ambFreq, t);
  bp.Q.value = w.ambQ;
  const lfo = c.createOscillator();
  const lfoGain = c.createGain();
  lfo.type = 'sine';
  lfo.frequency.value = w.ambLfoHz;
  lfoGain.gain.value = w.ambLfoDepth;
  lfo.connect(lfoGain);
  lfoGain.connect(bp.frequency);
  const nGain = c.createGain();
  nGain.gain.value = w.ambGain;
  noise.connect(bp);
  bp.connect(nGain);
  nGain.connect(envGain);
  noise.start(t);
  lfo.start(t);
  nodes.push(noise, bp, lfo, lfoGain, nGain);

  // 2. Drone harmonik lembut (bernapas pelan agar ruang terasa hangat & dalam)
  const dGain = c.createGain();
  dGain.gain.value = w.droneGain;
  const dLfo = c.createOscillator();
  const dLfoG = c.createGain();
  dLfo.frequency.value = 0.08;
  dLfoG.gain.value = w.droneGain * 0.35;
  dLfo.connect(dLfoG);
  dLfoG.connect(dGain.gain);
  dGain.connect(envGain);
  dLfo.start(t);
  nodes.push(dGain, dLfo, dLfoG);

  w.droneMidi.forEach((m, idx) => {
    const o = c.createOscillator();
    o.type = 'sine';
    o.frequency.value = bgmHz(m) + (idx === 1 ? 0.6 : -0.4);
    connectPanned(o, idx === 0 ? -0.35 : 0.35, dGain);
    o.start(t);
    nodes.push(o);
  });

  // Update stereo delay times sesuai tema dunia
  if (bgm.delayNodes) {
    bgm.delayNodes.delayL.delayTime.setTargetAtTime(w.delayL, t, 0.2);
    bgm.delayNodes.delayR.delayTime.setTargetAtTime(w.delayR, t, 0.2);
    bgm.spaceSend.gain.setTargetAtTime(w.delaySend, t, 0.2);
  }

  bgm.ambNodes = { nodes, gain: envGain, look: lookId };
}

function triggerWorldEvent(lookId) {
  const c = bgm.ctx;
  if (!c || !bgm.ambBus || c.state !== 'running' || !bgm.playing) return;
  const t = c.currentTime + 0.02;
  const pan = bgmRand(-0.72, 0.72);
  const w = BGM_WORLDS[lookId] || BGM_WORLDS.orbit;

  if (lookId === 'orbit') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0) {
      // Bintang jatuh melintas stereo + kilau stardust
      const src = c.createBufferSource();
      src.buffer = bgm.pinkBuf;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 4.5;
      bp.frequency.setValueAtTime(2400, t);
      bp.frequency.exponentialRampToValueAtTime(420, t + 0.75);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.22, t + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
      src.connect(bp);
      bp.connect(g);
      connectPanned(g, pan, bgm.ambBus);
      src.start(t);
      src.stop(t + 0.82);
      [96, 91, 88, 84].forEach((m, i) => playVoice('stardust', m, t + 0.06 + i * 0.065, 0.22, 0.068, pan));
    } else if (kind === 1) {
      // Radar lembut pesawat ruang angkasa Koko
      [84, 91].forEach((m, i) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine';
        o.frequency.value = bgmHz(m);
        g.gain.setValueAtTime(0.0001, t + i * 0.18);
        g.gain.linearRampToValueAtTime(0.064, t + i * 0.18 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.18 + 0.36);
        o.connect(g);
        connectPanned(g, pan, bgm.musBus);
        o.start(t + i * 0.18);
        o.stop(t + i * 0.18 + 0.4);
      });
    } else {
      // Kilau rasi bintang
      [79, 84, 88, 91].forEach((m, i) => playVoice('stardust', m, t + i * 0.08, 0.25, 0.062, pan));
    }
    return;
  }

  if (lookId === 'laut') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0 || kind === 1) {
      // Gelembung bawah laut naik beruntun!
      const count = 4 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) {
        const bt = t + i * bgmRand(0.065, 0.11);
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine';
        const base = bgmRand(340, 680) + i * 55;
        o.frequency.setValueAtTime(base, bt);
        o.frequency.exponentialRampToValueAtTime(base * 1.85, bt + 0.075);
        g.gain.setValueAtTime(0.0001, bt);
        g.gain.linearRampToValueAtTime(0.088, bt + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, bt + 0.085);
        o.connect(g);
        connectPanned(g, pan + (i % 2 ? 0.15 : -0.15), bgm.ambBus);
        o.start(bt);
        o.stop(bt + 0.095);
      }
    } else {
      // Nyanyian paus ramah di kejauhan
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(196, t);
      o.frequency.exponentialRampToValueAtTime(262, t + 0.7);
      o.frequency.exponentialRampToValueAtTime(174, t + 1.65);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.095, t + 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.75);
      o.connect(g);
      connectPanned(g, pan, bgm.ambBus);
      o.start(t);
      o.stop(t + 1.8);
    }
    return;
  }

  if (lookId === 'rimba') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0 || kind === 1) {
      // Kicau burung hutan tropis ceria (multi-nada cepat)
      const chirps = kind === 0 ? [[1950, 2750, 2100], [2150, 3050, 2400]] : [[2300, 1750, 2600], [2400, 3100, 2500], [2100, 2700, 2200]];
      chirps.forEach(([f1, f2, f3], idx) => {
        const ct = t + idx * 0.16;
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f1, ct);
        o.frequency.exponentialRampToValueAtTime(f2, ct + 0.055);
        o.frequency.exponentialRampToValueAtTime(f3, ct + 0.12);
        g.gain.setValueAtTime(0.0001, ct);
        g.gain.linearRampToValueAtTime(0.078, ct + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, ct + 0.13);
        o.connect(g);
        connectPanned(g, pan, bgm.ambBus);
        o.start(ct);
        o.stop(ct + 0.14);
      });
    } else {
      // Kelap-kelip kunang-kunang (kalimba tinggi lembut)
      [79, 83, 86, 91].forEach((m, i) => playVoice('kalimba', m, t + i * 0.075, 0.2, 0.072, pan));
    }
    return;
  }

  if (lookId === 'es') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0 || kind === 1) {
      // Gemerincing kristal salju & es
      const notes = bgmPick([[86, 90, 93, 98], [93, 90, 86, 81], [86, 93, 97, 98]]);
      notes.forEach((m, i) => playVoice('celesta', m, t + i * 0.07, 0.34, 0.068, pan * (i % 2 ? 1 : -0.6)));
    } else {
      // Kilau pita aurora di langit
      [74, 78, 81, 86].forEach((m, i) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine';
        o.frequency.value = bgmHz(m);
        g.gain.setValueAtTime(0.0001, t + i * 0.08);
        g.gain.linearRampToValueAtTime(0.042, t + 0.45 + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
        o.connect(g);
        connectPanned(g, (i - 1.5) * 0.35, bgm.ambBus);
        o.start(t + i * 0.08);
        o.stop(t + 1.55);
      });
    }
    return;
  }

  if (lookId === 'nusantara') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0) {
      // Cengkok Suling Bambu Sunda/Jawa organik!
      const phrase = bgmPick([[79, 81, 84, 81, 79], [76, 79, 81, 79, 74], [84, 81, 79, 76, 74]]);
      let pt = t;
      phrase.forEach((m, i) => {
        const len = i === phrase.length - 1 ? 0.55 : 0.16;
        playVoice('suling', m, pt, len, 0.095, pan);
        pt += len * 0.88;
      });
    } else if (kind === 1) {
      // Kocokan Angklung Bambu ceria (tremolo cepat 6 ketukan)
      const root = bgmPick([72, 74, 76, 79]);
      for (let i = 0; i < 6; i++) {
        playVoice('kalimba', root, t + i * 0.048, 0.09, 0.078, pan);
        playVoice('kalimba', root + 12, t + i * 0.048 + 0.012, 0.08, 0.042, pan);
      }
    } else {
      // Gaung Gong Ageng & kicau suling
      playVoice('gong', 36, t, 1.4, 0.14, 0);
      playVoice('suling', 84, t + 0.25, 0.45, 0.078, pan);
    }
    return;
  }

  if (lookId === 'surya') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0) {
      // Glissando Harpa Istana Emas menyapu stereo
      [69, 73, 76, 81, 85, 88, 93].forEach((m, i) =>
        playVoice('sunHarp', m, t + i * 0.052, 0.42, 0.075, -0.6 + i * 0.2),
      );
    } else if (kind === 1) {
      // Kepakan & seruan merdu Burung Api (Phoenix)
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(880, t);
      o.frequency.exponentialRampToValueAtTime(1480, t + 0.18);
      o.frequency.exponentialRampToValueAtTime(1320, t + 0.45);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.074, t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      o.connect(g);
      connectPanned(g, pan, bgm.ambBus);
      o.start(t);
      o.stop(t + 0.58);
      [81, 85, 88].forEach((m, i) => playVoice('stardust', m, t + 0.1 + i * 0.06, 0.28, 0.055, pan));
    } else {
      // Lonceng angin istana senja
      [81, 88, 93].forEach((m, i) => playVoice('celesta', m, t + i * 0.12, 0.45, 0.065, pan));
    }
  }
}

function scheduleNextWorldEvent() {
  clearTimeout(bgm.eventTimer);
  if (!bgm.playing) return;
  const w = BGM_WORLDS[bgm.look] || BGM_WORLDS.orbit;
  const waitMs = bgmRand(w.eventMin, w.eventMax) * 1000;
  bgm.eventTimer = window.setTimeout(() => {
    if (!bgm.playing) return;
    triggerWorldEvent(bgm.look);
    scheduleNextWorldEvent();
  }, waitMs);
}

// ============================================================================
// LAPISAN 2 (BGM): Sintesis Instrumen Hangat & Penjadwal 16-Bar Berevolusi
// ============================================================================
function playVoice(voice, midi, t, dur, vol, pan = 0) {
  if (!midi || !bgm.ctx || !bgm.musBus) return;
  const c = bgm.ctx,
    freq = bgmHz(midi),
    dest = bgm.musBus;

  if (voice === 'gamelan' || voice === 'bonang') {
    const detune = voice === 'bonang' ? 4.0 : 2.7;
    const o1 = c.createOscillator(), o2 = c.createOscillator(), o3 = c.createOscillator();
    const g = c.createGain(), g3 = c.createGain();
    o1.type = 'sine';
    o2.type = 'triangle';
    o3.type = 'sine';
    o1.frequency.setValueAtTime(freq, t);
    o2.frequency.setValueAtTime(freq + detune, t);
    o3.frequency.setValueAtTime(freq * 2.756, t);
    const tail = Math.max(0.28, dur * 2.1);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    g3.gain.setValueAtTime(0.0001, t);
    g3.gain.linearRampToValueAtTime(vol * 0.22, t + 0.003);
    g3.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o1.connect(g);
    o2.connect(g);
    o3.connect(g3);
    connectPanned(g, pan, dest);
    connectPanned(g3, pan, dest);
    o1.start(t); o2.start(t); o3.start(t);
    o1.stop(t + tail + 0.04); o2.stop(t + tail + 0.04); o3.stop(t + 0.15);
    return;
  }

  if (voice === 'gong') {
    const o1 = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain();
    o1.type = 'sine'; o2.type = 'triangle';
    o1.frequency.setValueAtTime(freq, t);
    o2.frequency.setValueAtTime(freq * 1.498, t);
    const tail = Math.max(0.95, dur * 2.4);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    o1.connect(g); o2.connect(g);
    connectPanned(g, pan, dest);
    o1.start(t); o2.start(t);
    o1.stop(t + tail + 0.05); o2.stop(t + tail + 0.05);
    return;
  }

  if (voice === 'suling' || voice === 'woodFlute') {
    const o = c.createOscillator(), vib = c.createOscillator(), vibG = c.createGain(), g = c.createGain();
    o.type = voice === 'suling' ? 'sine' : 'triangle';
    o.frequency.setValueAtTime(freq * (voice === 'suling' ? 0.97 : 0.99), t);
    o.frequency.exponentialRampToValueAtTime(freq, t + 0.045);
    vib.frequency.value = voice === 'suling' ? 5.6 : 4.8;
    vibG.gain.value = freq * (voice === 'suling' ? 0.012 : 0.006);
    vib.connect(vibG);
    vibG.connect(o.frequency);
    const tail = Math.max(0.32, dur * 1.65);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.045);
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    o.connect(g);
    connectPanned(g, pan, dest);
    o.start(t); vib.start(t);
    o.stop(t + tail + 0.04); vib.stop(t + tail + 0.04);
    return;
  }

  if (voice === 'marimba' || voice === 'kalimba') {
    const o1 = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), g2 = c.createGain();
    o1.type = 'sine'; o2.type = 'triangle';
    o1.frequency.setValueAtTime(freq, t);
    o2.frequency.setValueAtTime(freq * (voice === 'marimba' ? 4 : 3), t);
    const tail = Math.max(0.24, dur * 1.6);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.linearRampToValueAtTime(vol * 0.24, t + 0.003);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
    o1.connect(g); o2.connect(g2);
    connectPanned(g, pan, dest);
    connectPanned(g2, pan, dest);
    o1.start(t); o2.start(t);
    o1.stop(t + tail + 0.04); o2.stop(t + 0.07);
    return;
  }

  if (voice === 'celesta' || voice === 'stardust' || voice === 'aquaHarp' || voice === 'sunHarp') {
    const o1 = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), g2 = c.createGain();
    o1.type = voice === 'sunHarp' ? 'triangle' : 'sine';
    o2.type = 'sine';
    o1.frequency.setValueAtTime(freq, t);
    o2.frequency.setValueAtTime(freq * 2, t);
    g2.gain.value = voice === 'celesta' ? 0.28 : 0.2;
    const tail = Math.max(0.32, dur * 2.2);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.007);
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    o1.connect(g); o2.connect(g2); g2.connect(g);
    connectPanned(g, pan, dest);
    o1.start(t); o2.start(t);
    o1.stop(t + tail + 0.04); o2.stop(t + tail + 0.04);
    return;
  }

  if (voice === 'spaceRhodes' || voice === 'royalHorn') {
    const o1 = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), g2 = c.createGain();
    o1.type = 'triangle';
    o2.type = voice === 'royalHorn' ? 'sawtooth' : 'sine';
    o1.frequency.setValueAtTime(freq, t);
    o2.frequency.setValueAtTime(freq * (voice === 'royalHorn' ? 1.004 : 2), t);
    g2.gain.value = voice === 'royalHorn' ? 0.25 : 0.22;
    f.type = 'lowpass';
    f.frequency.setValueAtTime(voice === 'royalHorn' ? 2100 : 3000, t);
    f.frequency.exponentialRampToValueAtTime(950, t + Math.max(0.24, dur * 1.4));
    const tail = Math.max(0.28, dur * 1.65);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + (voice === 'royalHorn' ? 0.025 : 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    o1.connect(f); o2.connect(g2); g2.connect(f); f.connect(g);
    connectPanned(g, pan, dest);
    o1.start(t); o2.start(t);
    o1.stop(t + tail + 0.04); o2.stop(t + tail + 0.04);
    return;
  }

  // warmBass / deepWave
  const o = c.createOscillator(), g = c.createGain();
  o.type = voice === 'deepWave' ? 'sine' : 'triangle';
  o.frequency.setValueAtTime(freq, t);
  const tail = Math.max(0.22, dur * 1.5);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.014);
  g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
  o.connect(g);
  connectPanned(g, pan, dest);
  o.start(t);
  o.stop(t + tail + 0.04);
}

function playPad(chord, type, t, barDur, vol) {
  if (!chord || !bgm.ctx || !bgm.musBus) return;
  const c = bgm.ctx;
  chord.forEach((m, i) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(bgmHz(m), t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.22);
    g.gain.setValueAtTime(vol * 0.82, t + Math.max(0.3, barDur - 0.26));
    g.gain.exponentialRampToValueAtTime(0.0001, t + barDur + 0.04);
    o.connect(g);
    connectPanned(g, (i - (chord.length - 1) / 2) * 0.28, bgm.musBus);
    o.start(t);
    o.stop(t + barDur + 0.08);
  });
}

function playPerc(mode, stepInBar, t, energy) {
  if (!bgm.ctx || !bgm.musBus || energy < 0.35) return;
  const c = bgm.ctx;
  const scale = energy * (bgm.context === 'focusPlay' ? 0.55 : 1);
  const hit = (f1, f2, amp, len, pan = 0) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(amp * scale, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.02);
    o.connect(g);
    connectPanned(g, pan, bgm.musBus);
    o.start(t);
    o.stop(t + len + 0.03);
  };
  const shaker = (hp, amp, len, pan = 0) => {
    if (!bgm.noiseBuf) return;
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = bgm.noiseBuf;
    f.type = 'highpass';
    f.frequency.value = hp;
    g.gain.setValueAtTime(amp * scale, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    src.connect(f); f.connect(g);
    connectPanned(g, pan, bgm.musBus);
    src.start(t);
    src.stop(t + len + 0.01);
  };

  if (mode === 'orbit' || mode === 'surya') {
    if (stepInBar === 0 || stepInBar === 8 || (mode === 'surya' && stepInBar === 10))
      hit(126, 46, 0.12, 0.09);
    if (stepInBar === 4 || stepInBar === 12) shaker(2800, 0.048, 0.065, 0.15);
    if (stepInBar % 4 === 2) shaker(6600, 0.025, 0.032, -0.2);
  } else if (mode === 'laut') {
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10) hit(148, 66, 0.09, 0.08);
    if (stepInBar === 4 || stepInBar === 12) hit(290, 200, 0.045, 0.045, 0.25);
    if (stepInBar % 4 === 2) shaker(5600, 0.02, 0.04, -0.25);
  } else if (mode === 'rimba') {
    if (stepInBar === 0 || stepInBar === 8) hit(120, 56, 0.09, 0.075);
    if (stepInBar === 4 || stepInBar === 12 || stepInBar === 14) hit(640, 500, 0.048, 0.032, 0.3);
    if (stepInBar % 4 === 2) shaker(5800, 0.02, 0.035, -0.3);
  } else if (mode === 'es') {
    if (stepInBar === 0 || stepInBar === 8) hit(112, 52, 0.07, 0.08);
    if (stepInBar % 4 === 2) shaker(7400, 0.025, 0.055, (stepInBar % 8 === 2 ? -0.3 : 0.3));
  } else if (mode === 'nusantara') {
    // Pola Kendang: dung (rendah) + tak (tajam)
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 8) hit(162, 74, 0.115, 0.095, -0.1);
    if (stepInBar === 3 || stepInBar === 4 || stepInBar === 11 || stepInBar === 12 || stepInBar === 14)
      hit(510, 320, 0.055, 0.036, 0.25);
  }
}

function scheduleBgmStep() {
  if (!bgm.playing || !bgm.ctx || bgm.ctx.state !== 'running') return;
  const w = BGM_WORLDS[bgm.look] || BGM_WORLDS.orbit;
  const stepDur = 60 / w.bpm / 4;
  const barDur = stepDur * 16;

  while (bgm.nextTime < bgm.ctx.currentTime + 0.16) {
    const totalStep = bgm.step % 256;
    const secIdx = Math.floor(totalStep / 64);
    const secKey = BGM_ORDER[secIdx];
    const sec = w.sections[secKey];
    const inSec = totalStep % 64;
    const bar = Math.floor(inSec / 16);
    const stepInBar = inSec % 16;
    const swingOff = stepInBar % 2 === 1 ? stepDur * (w.swing || 0) : 0;
    const t = bgm.nextTime + swingOff;
    const human = bgmRand(0.9, 1.07);
    const focusSoft = bgm.context === 'focusPlay' ? 0.72 : 1;

    // 1. Pad akor hangat tiap awal bar
    if (stepInBar === 0) {
      playPad(sec.chords[bar], w.padType, t, barDur, w.padVol * human);
    }

    // 2. Melodi utama (+ variasi oktav halus atau ornamen pada putaran berikutnya agar tidak terasa monoton)
    const leadNote = sec.lead[inSec];
    if (leadNote) {
      const leadVoice = sec.useFluteLead ? 'suling' : w.leadVoice;
      const shift = bgm.cycle % 2 === 1 && secKey === 'D' && stepInBar % 8 === 0 && leadNote < 82 ? 12 : 0;
      playVoice(leadVoice, leadNote + shift, t, stepDur * (secKey === 'C' ? 2.6 : 1.9), w.leadVol * human * focusSoft, -0.14);
    }

    // 3. Melodi balasan / arpeggio di sisi stereo berlawanan
    const counterNote = sec.counter[inSec];
    if (counterNote && (secKey !== 'C' || stepInBar % 4 === 3)) {
      playVoice(w.counterVoice, counterNote, t, stepDur * 1.4, w.counterVol * human, 0.26);
    }

    // 4. Bass / Gong dinamis mengikuti energi bagian (A/B/C/D)
    const root = sec.bass[bar];
    if (w.bassVoice === 'gong') {
      if (stepInBar === 0 || (sec.energy > 0.5 && stepInBar === 8))
        playVoice('gong', stepInBar === 0 ? root : root + 7, t, stepDur * 4, w.bassVol * (stepInBar === 0 ? 1 : 0.72), 0);
    } else if (sec.energy < 0.35) {
      if (stepInBar === 0) playVoice(w.bassVoice, root, t, stepDur * 6, w.bassVol * 0.75, 0);
    } else if (stepInBar === 0 || stepInBar === 6 || stepInBar === 8 || (sec.energy > 0.9 && stepInBar === 14)) {
      const bNote = stepInBar === 6 || stepInBar === 14 ? root + 7 : root;
      playVoice(w.bassVoice, bNote, t, stepDur * 1.8, w.bassVol * human * focusSoft, 0);
    }

    // 5. Perkusi organik
    playPerc(w.percMode, stepInBar, t, sec.energy);

    bgm.nextTime += stepDur;
    bgm.step = (bgm.step + 1) % 256;
    if (bgm.step === 0) bgm.cycle++;
  }
}

// ============================================================================
// LAPISAN 3: Stinger Interaktif sesuai Tangga Nada & Instrumen Kostum Aktif
// ============================================================================
function bgmStinger(kind = 'koko', lookOverride) {
  const s = settings();
  if (!s.sound && s.music === false) return;
  const c = ensureBgmAudio();
  if (!c) return;
  if (c.state === 'suspended') {
    c.resume().catch(() => {});
  }
  if (c.state !== 'running') return;
  const id = BGM_WORLDS[lookOverride] ? lookOverride : bgm.look;
  const w = BGM_WORLDS[id] || BGM_WORLDS.orbit;
  const t = c.currentTime + 0.015;
  const sc = w.scale;

  // Pastikan master sedikit terbuka bila efek suara aktif walau BGM mati
  if (!bgm.playing && bgm.master && s.sound) {
    fadeMaster(0.58, 0.03);
    window.setTimeout(() => {
      if (!bgm.playing) fadeMaster(0.0001, 0.45);
    }, 850);
  }

  if (kind === 'koko') {
    const notes = [sc[5], sc[7], sc[9]];
    notes.forEach((m, i) => playVoice(w.leadVoice, m, t + i * 0.065, 0.22, 0.14, (i - 1) * 0.25));
  } else if (kind === 'win') {
    [sc[5], sc[7], sc[8], sc[10]].forEach((m, i) =>
      playVoice(w.leadVoice, m, t + i * 0.055, 0.26, 0.14, (i - 1.5) * 0.2),
    );
  } else if (kind === 'nudge') {
    playVoice('marimba', sc[4], t, 0.14, 0.11, -0.1);
    playVoice('marimba', sc[3], t + 0.09, 0.18, 0.1, 0.1);
  } else if (kind === 'fanfare') {
    [sc[5], sc[7], sc[8], sc[10]].forEach((m, i) =>
      playVoice(w.leadVoice, m, t + i * 0.085, i === 3 ? 0.65 : 0.2, 0.16, (i - 1.5) * 0.22),
    );
    playVoice(w.counterVoice, sc[10] + 12, t + 0.28, 0.55, 0.08, 0);
  } else if (kind === 'switch' || kind === 'equip') {
    // Signature World Entrance Flourish unik untuk masing-masing kostum!
    const boost = kind === 'equip' ? 1.15 : 0.9;
    [sc[5], sc[6], sc[7], sc[9], sc[10]].forEach((m, i) =>
      playVoice(w.leadVoice, m, t + i * 0.055, 0.28, 0.12 * boost, -0.5 + i * 0.25),
    );
    if (id === 'nusantara') playVoice('gong', 48, t, 1.1, 0.15 * boost, 0);
    else if (id === 'laut') triggerWorldEvent('laut');
    else if (id === 'rimba') triggerWorldEvent('rimba');
    else if (id === 'es') triggerWorldEvent('es');
    else if (id === 'surya') playVoice('sunHarp', sc[10] + 12, t + 0.22, 0.5, 0.08 * boost, 0.3);
    else if (id === 'orbit') playVoice('stardust', sc[10] + 12, t + 0.2, 0.45, 0.075 * boost, -0.3);
  }
}

function fadeMaster(target, sec = 0.22) {
  if (!bgm.ctx || !bgm.master) return;
  const t = bgm.ctx.currentTime;
  bgm.master.gain.cancelScheduledValues(t);
  bgm.master.gain.setValueAtTime(Math.max(0.0001, bgm.master.gain.value), t);
  bgm.master.gain.linearRampToValueAtTime(Math.max(0.0001, target), t + sec);
}

function startBgmLoop() {
  if (!bgmEnabled() || bgm.pausedByHost || document.hidden) return;
  const c = ensureBgmAudio();
  if (!c) return;
  if (c.state === 'suspended') {
    c.resume().then(() => {
      if (bgmEnabled() && !bgm.pausedByHost && !document.hidden) beginScheduler();
    }).catch(() => {});
    return;
  }
  beginScheduler();
}

function beginScheduler() {
  if (!bgm.ctx || bgm.ctx.state !== 'running') return;
  if (!bgm.playing) {
    bgm.playing = true;
    bgm.nextTime = bgm.ctx.currentTime + 0.05;
    bgm.timer = window.setInterval(scheduleBgmStep, 35);
    startWorldAmbience(bgm.look);
    scheduleBgmStep();
    scheduleNextWorldEvent();
  }
  applyBusBalance(0.08);
  fadeMaster(bgmTargetVol(), 0.32);
  updateMusicBtn();
}

function stopBgmLoop(immediate = false) {
  clearTimeout(bgm.swapTimer);
  clearTimeout(bgm.eventTimer);
  if (bgm.timer) {
    clearInterval(bgm.timer);
    bgm.timer = 0;
  }
  bgm.playing = false;
  stopWorldAmbience();
  if (bgm.ctx && bgm.master) {
    fadeMaster(0.0001, immediate ? 0.04 : 0.18);
    if (immediate && bgm.ctx.state === 'running') {
      bgm.ctx.suspend().catch(() => {});
    }
  }
  updateMusicBtn();
}

function updateMusicBtn() {
  const btn = document.getElementById('music');
  if (!btn) return;
  const on = bgmEnabled();
  btn.classList.toggle('musicOn', on && bgm.playing);
  btn.setAttribute('aria-pressed', String(on));
  const title = on ? 'Matikan musik & suara dunia (' + bgmTrackName(bgm.look) + ')' : 'Nyalakan musik & suara dunia';
  btn.title = title;
  btn.setAttribute('aria-label', title);
}

function bgmTrackName(id = bgm.look) {
  return (BGM_WORLDS[id] || BGM_WORLDS.orbit).name;
}

function bgmSetContext(ctxMode = 'explore') {
  const next = ['explore', 'focusPlay', 'closet'].includes(ctxMode) ? ctxMode : 'explore';
  if (bgm.context === next) return;
  bgm.context = next;
  if (bgm.ctx && bgm.contextFilter) {
    bgm.contextFilter.frequency.setTargetAtTime(bgmContextCutoff(), bgm.ctx.currentTime, 0.25);
  }
  applyBusBalance(0.28);
  if (bgm.playing) fadeMaster(bgmTargetVol(), 0.3);
}

function bgmSetLook(lookId, withFlourish = false) {
  const next = BGM_WORLDS[lookId] ? lookId : 'orbit';
  if (bgm.look === next) return;
  clearTimeout(bgm.swapTimer);
  if (!bgm.playing || !bgm.ctx) {
    bgm.look = next;
    bgm.step = 0;
    bgm.cycle = 0;
    updateMusicBtn();
    return;
  }
  fadeMaster(0.0001, 0.18);
  bgm.swapTimer = window.setTimeout(() => {
    bgm.look = next;
    bgm.step = 0;
    bgm.cycle = 0;
    startWorldAmbience(next);
    scheduleNextWorldEvent();
    updateMusicBtn();
    if (bgm.ctx && bgm.playing) {
      bgm.nextTime = bgm.ctx.currentTime + 0.04;
      fadeMaster(bgmTargetVol(), 0.32);
      if (withFlourish) bgmStinger('switch', next);
    }
  }, 190);
}

function bgmSync() {
  const activeId = wallet().active.id;
  const h = location.hash || '';
  const inCloset = h.startsWith('#/kostum') || h.startsWith('#/pratinjau');
  const inFocusPlay = /^#\/(bab|main|misi|jelajah|kuis|coba-soal|ujian|latih|urutan|lab)\b/.test(h);
  bgmSetContext(inCloset ? 'closet' : inFocusPlay ? 'focusPlay' : 'explore');
  if (!inCloset) bgmSetLook(activeId, false);
  if (!bgmEnabled() || bgm.pausedByHost || document.hidden) {
    stopBgmLoop(false);
  } else if (bgm.unlocked) {
    startBgmLoop();
  } else {
    updateMusicBtn();
  }
}

function bgmDuck(active, autoReleaseMs = 0) {
  clearTimeout(bgm.duckTimer);
  bgm.ducked = !!active;
  if (bgm.playing && bgm.ctx) fadeMaster(bgmTargetVol(), active ? 0.12 : 0.35);
  if (active && autoReleaseMs > 0) {
    bgm.duckTimer = window.setTimeout(() => bgmDuck(false), autoReleaseMs);
  }
}

function bgmToggle() {
  const s = settings();
  const next = s.music === false;
  s.music = next;
  write('bk_options_v2', s);
  bgm.unlocked = true;
  if (next) {
    bgm.pausedByHost = false;
    const inPreview = location.hash.startsWith('#/kostum') || location.hash.startsWith('#/pratinjau');
    if (!inPreview) bgmSetLook(wallet().active.id, false);
    startBgmLoop();
  } else {
    stopBgmLoop(false);
  }
  return next;
}

function bgmInit() {
  bgm.look = wallet().active.id;
  const unlock = () => {
    bgm.unlocked = true;
    if (bgmEnabled() && !bgm.pausedByHost && !document.hidden) startBgmLoop();
  };
  for (const ev of ['pointerdown', 'keydown', 'click']) {
    window.addEventListener(ev, unlock, { passive: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopBgmLoop(true);
    else if (bgm.unlocked && bgmEnabled() && !bgm.pausedByHost) startBgmLoop();
  });
  window.addEventListener('pagehide', () => stopBgmLoop(true));
  window.KokoBgm = {
    pause: () => {
      bgm.pausedByHost = true;
      stopBgmLoop(true);
    },
    resume: () => {
      bgm.pausedByHost = false;
      if (bgm.unlocked && bgmEnabled() && !document.hidden) startBgmLoop();
    },
    setLook: bgmSetLook,
    setContext: bgmSetContext,
    stinger: bgmStinger,
    triggerEvent: () => triggerWorldEvent(bgm.look),
    duck: bgmDuck,
    state: () => ({
      enabled: bgmEnabled(),
      playing: bgm.playing,
      unlocked: bgm.unlocked,
      look: bgm.look,
      context: bgm.context,
      section: BGM_ORDER[Math.floor((bgm.step % 256) / 64)],
      cycle: bgm.cycle,
      ambienceActive: !!bgm.ambNodes,
      mix: bgmBusTargets(),
      trackName: bgmTrackName(bgm.look),
      bpm: (BGM_WORLDS[bgm.look] || BGM_WORLDS.orbit).bpm,
      ducked: bgm.ducked,
      ctxState: bgm.ctx?.state || 'uninitialized',
    }),
  };
}

// js/expeditions.js



// Tiap planet mempunyai dua misi tanya jawab (4 soal berjenjang) dan satu misi memasangkan.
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
        'Apa arti good morning?|Selamat pagi|Selamat tidur|Sampai nanti|Morning berarti pagi hari.',
      ),
      pair('Warna kesukaan', 'Red|Merah', 'Blue|Biru', 'Yellow|Kuning'),
      q(
        'Teman kecil',
        'Apa arti kata cat?|Kucing|Ikan|Sapi|Kucing berbunyi meong. Dalam bahasa Inggris disebut cat.',
        'Apa arti kata dog?|Anjing|Ayam|Kelinci|Dog adalah hewan yang menggonggong.',
        'Apa arti kata fish?|Ikan|Ular|Burung|Fish adalah ikan yang hidup di air.',
        'Apa arti kata bird?|Burung|Gajah|Katak|Bird adalah burung yang memiliki sayap.',
      ),
    ],
    sains: [
      simple('Mencari warna', preschool.tunas[1]),
      pair('Suara hewan', 'Kucing|Meong', 'Bebek|Kwek', 'Sapi|Moo'),
      q(
        'Tubuhku hebat',
        'Kita melihat warna dengan apa?|Mata|Kaki|Telinga|Mata membantu kita melihat warna dan bentuk.',
        'Kita mendengar bunyi dengan apa?|Telinga|Kaki|Hidung|Telinga membantu kita mendengar bunyi.',
        'Kita mencium harum bunga dengan apa?|Hidung|Mata|Kaki|Hidung mengenali aroma.',
        'Kita melangkah dan berlari dengan apa?|Kaki|Telinga|Rambut|Kaki membantu kita berjalan dan berlari.',
      ),
    ],
    harmoni: [
      q(
        'Teman baru',
        'Teman baru datang. Apa katamu?|Halo|Pergi|Diam|Kita menyapa teman baru dengan ramah.',
        'Ingin meminjam mainan teman. Apa yang kamu lakukan?|Minta izin|Merebut|Menyembunyikan|Tanyakan dulu apakah boleh meminjam.',
        'Teman membantumu merapikan buku. Apa katamu?|Terima kasih|Pergi|Diam|Kita berterima kasih saat dibantu.',
        'Kamu tidak sengaja menyenggol teman. Apa katamu?|Maaf|Diam saja|Tertawa|Mengucapkan maaf menjaga kerukunan.',
      ),
      pair('Kata baik', 'Minta bantuan|Tolong', 'Selesai dibantu|Terima kasih', 'Berbuat salah|Maaf'),
      q(
        'Bermain bersama',
        'Satu ayunan untuk dua anak. Bagaimana caranya?|Bergiliran|Berebut|Mendorong|Bergiliran membuat semua anak bisa bermain.',
        'Mainan selesai dipakai. Apa yang sebaiknya dilakukan?|Rapikan|Lempar|Tinggalkan|Kembalikan mainan ke tempat semula.',
        'Teman tampak bersedih. Apa yang bisa kamu lakukan?|Menemani|Mengejek|Mengganggu|Tanyakan dengan ramah apakah ia ingin ditemani.',
        'Sebelum makan bersama, sebaiknya kita ....|Cuci tangan|Lari-larian|Berteriak|Mencuci tangan menjaga kebersihan dan kesehatan.',
      ),
    ],
  },
  {
    angka: [
      pair('Kode penjumlahan', '3 + 4|7', '8 + 2|10', '6 + 3|9'),
      q(
        'Bekal perjalanan',
        'Ada 10 biskuit di kotak. Koko memakan 3 biskuit. Berapa sisanya?|7|6|13|Ambil 3 dari 10, tersisa 7 biskuit.',
        'Dua kantong masing-masing berisi 5 apel. Berapa jumlah semuanya?|10|7|12|Gabungkan isi kedua kantong: 5 + 5 = 10.',
        'Sebanyak 12 jeruk dibagi rata kepada 3 teman. Berapa jeruk yang diterima tiap teman?|4|3|9|Empat jeruk untuk setiap teman karena 4 + 4 + 4 = 12.',
        'Koko berjalan 6 langkah maju lalu 2 langkah lagi. Berapa jumlah langkah Koko?|8|4|12|Tambahkan langkah pertama dan kedua: 6 + 2 = 8.',
      ),
    ],
    kata: [
      q(
        'Sandi huruf awal',
        'Kata manakah yang diawali huruf R?|Roket|Komet|Bulan|Roket diawali bunyi dan huruf R.',
        'Lengkapi kata bin...ng agar bermakna benda langit.|ta|tu|ku|Bin dan tang membentuk kata bintang.',
        'Kata manakah yang terdiri atas dua suku kata?|Buku|Sepatu|Matahari|Buku dipenggal menjadi bu-ku.',
        'Kata manakah yang menunjukkan nama tempat?|Sekolah|Menulis|Merah|Sekolah adalah kata benda penunjuk tempat.',
      ),
      pair('Lawan kata', 'Besar|Kecil', 'Cepat|Lambat', 'Panjang|Pendek'),
      q(
        'Pesan dari Koko',
        'Manakah penulisan nama orang yang benar?|Rani|rani|rAni|Nama orang selalu diawali huruf kapital.',
        'Manakah yang termasuk kalimat tanya?|Siapa namamu?|Ayo masuk!|Ini tas baru.|Kalimat tanya diakhiri tanda tanya.',
        'Koko membaca buku cerita. Benda apakah yang dibaca Koko?|Buku cerita|Pensil warna|Meja kayu|Kata setelah membaca memberi tahu objek yang dibaca.',
        'Tanda baca untuk mengakhiri kalimat berita "Ibu menanam melati" adalah ....|Titik (.)|Tanda tanya (?)|Koma (,)|Kalimat berita diakhiri tanda titik.',
      ),
    ],
    explorer: [
      q(
        'Hello, explorer!',
        'Good morning diucapkan pada waktu ....|Pagi|Sore|Malam|Morning berarti pagi.',
        'Apa arti "My name is Koko"?|Namaku Koko|Rumahku Koko|Guruku Koko|Name berarti nama.',
        'Ungkapan "See you" berarti ....|Sampai jumpa|Selamat tidur|Maaf|See you digunakan saat berpisah.',
        'Jika teman berkata "Thank you", balasan yang santun adalah ....|You are welcome|Good night|Stand up|You are welcome berarti sama-sama.',
      ),
      pair('Isi tas sekolah', 'Book|Buku', 'Pencil|Pensil', 'Ruler|Penggaris'),
      q(
        'Counting stars',
        'Lanjutkan urutan angka: one, two, ....|Three|Five|Eight|Urutannya one, two, three.',
        'How many fingers are on one hand, including the thumb?|Five|Four|Two|Satu tangan memiliki lima jari (five).',
        'Kata "seven" berarti angka ....|Tujuh|Enam|Sembilan|Urutan angka: six (6), seven (7), eight (8).',
        'Ada 3 apel merah dan 4 apel hijau. Berapa jumlah semuanya dalam bahasa Inggris?|Seven|Six|Eight|3 + 4 = 7, dalam bahasa Inggris disebut seven.',
      ),
    ],
    sains: [
      q(
        'Kebun mini',
        'Bagian tumbuhan yang menyerap air dari tanah adalah ....|Akar|Bunga|Buah|Air dan mineral diserap terutama melalui akar.',
        'Bagian tumbuhan yang umumnya berwarna hijau karena klorofil adalah ....|Daun|Akar|Biji|Daun hijau mengandung klorofil untuk fotosintesis.',
        'Apa sumber cahaya alami bagi tanaman di halaman?|Matahari|Tanah|Air|Tumbuhan memakai cahaya Matahari untuk membuat makanan.',
        'Mengapa tanaman di pot perlu disiram secara teratur?|Mendapat air untuk tumbuh|Agar pot berubah warna|Supaya tidak tertiup angin|Air membantu mengangkut zat hara dan fotosintesis.',
      ),
      pair(
        'Tempat hidup hewan',
        'Ikan badut|Terumbu karang',
        'Cacing tanah|Tanah lembap',
        'Beruang kutub|Es Arktik',
      ),
      q(
        'Siang dan malam',
        'Benda langit yang memancarkan cahaya sendiri adalah ....|Matahari|Bulan|Bumi|Matahari adalah bintang yang memancarkan cahayanya sendiri.',
        'Satelit alami yang mengelilingi Bumi adalah ....|Bulan|Mars|Venus|Bulan mengorbit mengelilingi Bumi.',
        'Apa yang menyebabkan pergantian siang dan malam?|Bumi berputar pada porosnya|Awan bergerak cepat|Bulan berhenti berputar|Sisi Bumi yang menghadap Matahari mengalami siang.',
        'Ke arah manakah Matahari tampak terbit setiap pagi?|Timur|Barat|Utara|Karena Bumi berotasi dari barat ke timur, Matahari terbit di timur.',
      ),
    ],
    harmoni: [
      q(
        'Sahabat sekelas',
        'Ada siswa baru di kelasmu. Tindakan yang ramah adalah ....|Mengajak berkenalan|Mengabaikan|Mengejek|Menyapa membuat teman baru merasa diterima.',
        'Saat teman sedang berbicara, sikap yang sopan adalah ....|Mendengarkan|Memotong|Berteriak|Setiap orang berhak didengar sampai selesai.',
        'Temanmu menyukai hobi yang berbeda darimu. Sikapmu adalah ....|Menghargai|Memaksa|Menertawakan|Setiap orang bebas memiliki kegemaran yang berbeda.',
        'Kamu melihat teman kesulitan membawa tumpukan buku. Tindakanmu adalah ....|Menawarkan bantuan|Pura-pura tidak melihat|Menertawakan|Saling menolong mempererat persahabatan.',
      ),
      pair(
        'Pilih ungkapan',
        'Butuh bantuan|Tolong',
        'Menerima hadiah|Terima kasih',
        'Tidak sengaja menyenggol|Maaf',
      ),
      q(
        'Tanggung jawab tim',
        'Siapa yang bertanggung jawab menjaga kebersihan kelas?|Semua warga kelas|Ketua kelas saja|Guru saja|Kelas dipakai bersama dan dirawat bersama.',
        'Menunggu giliran secara tertib disebut ....|Mengantre|Berebut|Menyerobot|Mengantre memberi kesempatan adil sesuai urutan.',
        'Buku pinjaman perpustakaan sudah selesai dibaca. Langkah berikutnya adalah ....|Mengembalikan tepat waktu|Mencoret halaman|Menyimpan selamanya|Buku pinjaman harus dikembalikan agar teman lain dapat membacanya.',
        'Saat bekerja kelompok, tugas sebaiknya ....|Dibagi secara adil|Dikerjakan satu anak saja|Ditunda sampai lupa|Pembagian tugas adil membuat semua anggota ikut belajar.',
      ),
    ],
  },
  {
    angka: [
      pair('Pecahan dan persen', '1/2|50%', '1/4|25%', '3/4|75%'),
      q(
        'Waktu peluncuran',
        'Roket terbang selama 2 jam. Berapa menit lama penerbangan itu?|120 menit|60 menit|200 menit|Satu jam sama dengan 60 menit, jadi 2 × 60 = 120 menit.',
        'Pesawat berangkat pukul 07.15 dan tiba pukul 08.00. Berapa menit perjalanannya?|45 menit|55 menit|75 menit|Dari menit ke-15 sampai menit ke-60 ada 45 menit.',
        'Tiga misi masing-masing berlangsung 30 menit. Berapa lama seluruhnya?|1 jam 30 menit|1 jam|3 jam|3 × 30 = 90 menit = 1 jam 30 menit.',
        'Lampu mercusuar A berkedip tiap 3 detik dan B tiap 4 detik. Jika berkedip bersama sekarang, berapa detik lagi keduanya berkedip bersama?|12 detik|7 detik|24 detik|KPK dari 3 dan 4 adalah 12 detik.',
      ),
    ],
    kata: [
      q(
        'Membaca petunjuk',
        '“Roket Koko meluncur cepat. Dalam sesaat, roket itu hilang di balik awan.” Ide pokok paragraf tersebut adalah ....|Roket melaju cepat|Awan berubah warna|Koko berlari di taman|Kalimat kedua menjelaskan betapa cepatnya roket meluncur.',
        'Sinonim kata "cermat" adalah ....|Teliti|Lalai|Ragu|Cermat dan teliti sama-sama berarti berhati-hati dan saksama.',
        'Manakah kalimat yang paling efektif?|Murid membaca buku.|Para murid-murid membaca buku.|Semua para murid membaca buku.|Hindari pengulangan penanda jamak.',
        'Kalimat "Pohon kelapa melambai tertiup angin pantai" menggunakan majas ....|Personifikasi|Hiperbola|Simile|Pohon diberi perilaku manusia ("melambai").',
      ),
      pair('Makna serupa', 'Luas|Lapang', 'Sulit|Sukar', 'Gembira|Senang'),
      q(
        'Catatan perjalanan',
        'Manakah penulisan kata depan tempat yang benar sesuai EYD V?|di planet|diplanet|di-planet|Kata depan "di" ditulis terpisah dari nama tempat.',
        'Manakah bentuk kata baku sesuai KBBI?|Aktivitas|Aktifitas|Aktipitas|Bentuk baku dalam KBBI adalah aktivitas.',
        'Tujuan utama teks prosedur atau petunjuk adalah ....|Menjelaskan langkah melakukan sesuatu|Menceritakan mimpi semalam|Menilai watak tokoh|Teks petunjuk memandu urutan langkah kerja.',
        'Manakah kalimat yang memuat fakta terukur?|Suhu air mendidih 100 derajat Celsius.|Air hangat adalah yang paling enak.|Semua orang harus suka teh hangat.|Suhu 100°C dapat dibuktikan dengan termometer.',
      ),
    ],
    explorer: [
      q(
        'Mission control',
        'Complete: "She ____ a star every night."|draws|draw|drawing|Subject "she" in Present Simple takes -s (draws).',
        'Complete: "We ____ ready for launch."|are|is|am|"We" pairs with "are".',
        'Complete: "A rocket can ____ very high."|fly|flies|flew|After "can", use the base verb "fly".',
        'Complete: "____ your brother like astronomy?"|Does|Do|Are|"Your brother" is singular (he), so use "Does".',
      ),
      pair('Arah penerbangan', 'Left|Kiri', 'Right|Kanan', 'Straight ahead|Lurus ke depan'),
      q(
        'Space diary',
        'Complete: "Yesterday, Koko ____ an interesting book."|read|reads|reading|The past form of "read" is also spelled "read".',
        'What time is "half past nine"?|09:30|09:15|10:30|Half past nine means 30 minutes after 9.',
        'Complete: "There ____ two planets in the picture."|are|is|am|"Two planets" is plural, so use "are".',
        'Notice: "KEEP THE LAB CLEAN." What does it tell students to do?|Throw trash in the bin|Leave food on the desk|Turn off the computer|Keep clean means maintain tidiness and throw trash properly.',
      ),
    ],
    sains: [
      q(
        'Cahaya dan bayangan',
        'Saat Gerhana Matahari, benda langit yang berada di tengah adalah ....|Bulan|Bumi|Mars|Bulan menutupi cahaya Matahari menuju Bumi.',
        'Bayangan inti yang sangat gelap saat gerhana disebut ....|Umbra|Penumbra|Orbit|Umbra adalah bagian bayangan yang tertutup cahaya penuh.',
        'Mengapa Bulan tampak bercahaya terang pada malam hari?|Memantulkan cahaya Matahari|Menghasilkan cahaya sendiri|Selalu terbakar di angkasa|Permukaan Bulan memantulkan sinar Matahari ke Bumi.',
        'Pensil di dalam gelas berisi air tampak bengkok karena cahaya dapat ....|Dibiaskan|Diserap habis|Dibekukan|Cahaya berbelok saat melintasi udara ke air (pembiasan).',
      ),
      pair(
        'Perubahan wujud',
        'Es menjadi air|Mencair',
        'Air menjadi uap|Menguap',
        'Uap menjadi air|Mengembun',
      ),
      q(
        'Energi dan gaya',
        'Kutub magnet yang sejenis jika didekatkan akan ....|Tolak-menolak|Tarik-menarik|Melebur|Dua kutub utara atau dua kutub selatan saling menolak.',
        'Energi pada baterai sebelum digunakan tersimpan sebagai energi ....|Kimia|Bunyi|Gerak|Reaksi kimia di dalam baterai menghasilkan energi listrik.',
        'Mengapa sepatu beralas beralur kasar membantu kita tidak tergelincir?|Memperbesar gaya gesek|Menghilangkan gravitasi|Mengurangi massa tubuh|Permukaan kasar memperbesar gesekan dengan lantai.',
        'Pada rangkaian listrik paralel, jika satu lampu dilepas maka lampu lainnya ....|Tetap menyala|Ikut padam|Meledak|Setiap cabang paralel memiliki jalur arus sendiri.',
      ),
    ],
    harmoni: [
      q(
        'Forum bersama',
        'Tujuan utama musyawarah adalah ....|Mencapai mufakat|Menang sendiri|Membatasi pendapat|Musyawarah mencari keputusan bersama yang adil.',
        'Sikap adil saat memimpin diskusi adalah ....|Memberi giliran bicara|Hanya mendengar teman dekat|Memotong pendapat teman|Semua anggota berhak menyampaikan gagasannya.',
        'Saat keputusan musyawarah telah disepakati, kita wajib ....|Melaksanakannya dengan tanggung jawab|Meninggalkan tim|Mengejek usulan teman|Kesepakatan bersama dijalankan dengan lapang dada.',
        'Semboyan Bhinneka Tunggal Ika mengajarkan kita untuk ....|Menghargai keragaman Nusantara|Menolak budaya daerah lain|Memilih teman sedaerah saja|Perbedaan budaya justru memperkaya persatuan bangsa.',
      ),
      pair('Lambang Pancasila', 'Sila pertama|Bintang', 'Sila kedua|Rantai', 'Sila ketiga|Pohon beringin'),
      q(
        'Misi gotong royong',
        'Contoh hak siswa di sekolah adalah ....|Mendapat penjelasan materi|Merawat meja kelas|Menaati tata tertib|Siswa berhak memperoleh pembelajaran dari guru.',
        'Merawat alat praktikum bersama termasuk ....|Kewajiban|Hadiah|Hukuman|Pengguna bertanggung jawab menjaga fasilitas bersama.',
        'Manfaat bekerja sama saat kerja bakti adalah ....|Pekerjaan terasa lebih ringan|Teman menjadi tersisih|Muncul rasa saling menyalahkan|Pembagian tugas mengurangi beban tiap anggota.',
        'Melihat keran air di sekolah masih mengalir tanpa dipakai, tindakanmu adalah ....|Segera menutup keran|Membiarkan mengalir|Pergi tanpa peduli|Menghemat air adalah wujud peduli lingkungan.',
      ),
    ],
  },
  {
    angka: [
      pair('Aljabar kilat', '2x = 14|x = 7', '3x + 1 = 10|x = 3', '5x − 10 = 0|x = 2'),
      q(
        'Logika lintasan',
        'Roket menempuh 240 km dalam 3 menit dengan kecepatan tetap. Berapa km per menit kecepatannya?|80|60|720|Kecepatan = 240 ÷ 3 = 80 km per menit.',
        'Pada skala 1 : 500, panjang 4 cm pada gambar mewakili berapa meter sebenarnya?|20 m|2 m|200 m|4 × 500 = 2.000 cm = 20 m.',
        'Peluang mengambil bola biru dari 3 bola biru dan 5 bola merah adalah ....|3/8|3/5|5/8|Ada 3 bola biru dari total 8 bola.',
        'Rata-rata 4 nilai adalah 80. Jika masuk 1 nilai baru yaitu 90, berapa rata-rata kelima nilai itu?|82|84|85|Total baru = (4 × 80) + 90 = 410; rata-rata = 410 ÷ 5 = 82.',
      ),
    ],
    kata: [
      q(
        'Laporan observasi',
        'Kalimat yang dapat diuji kebenarannya melalui pengukuran adalah ....|Suhu ruang 25 derajat Celsius.|Ruang itu terasa sangat nyaman.|Warnanya paling indah di sekolah.|Suhu dapat diukur secara objektif dengan termometer.',
        'Konjungsi yang menyatakan hubungan sebab adalah ....|karena|meskipun|kemudian|Kata "karena" memperkenalkan alasan atau sebab.',
        'Dalam laporan ilmiah, fungsi utama data hasil pengamatan adalah ....|Mendukung simpulan secara objektif|Menggantikan judul laporan|Memperpanjang paragraf|Data menjadi bukti yang dapat diperiksa ulang.',
        'Manakah pasangan kata baku yang keduanya benar sesuai KBBI?|Analisis dan praktik|Analisa dan praktek|Analisis dan praktek|Bentuk baku KBBI adalah analisis dan praktik.',
      ),
      pair(
        'Bahasa ilmiah',
        'Hipotesis|Dugaan sementara',
        'Observasi|Pengamatan',
        'Simpulan|Hasil penalaran',
      ),
      q(
        'Sunting pesan',
        'Bentuk kata baku yang tepat sesuai KBBI adalah ....|Risiko|Resiko|Riziko|Bentuk baku yang benar adalah risiko.',
        'Manakah kalimat yang paling hemat dan efektif?|Tim membahas rute penerbangan.|Tim membahas tentang rute penerbangan.|Tim membahas soal tentang rute penerbangan.|Kata kerja "membahas" langsung diikuti objek tanpa "tentang".',
        'Manakah yang merupakan kalimat pasif?|Data diperiksa oleh Koko.|Koko memeriksa data.|Koko sedang bekerja di lab.|Pada kalimat pasif, subjek dikenai tindakan (berawalan di-).',
        'Manakah penulisan yang sesuai EYD Edisi V?|di antara kita|diantara kita|di-antara kita|Kata depan "di" yang menunjukkan posisi ditulis terpisah.',
      ),
    ],
    explorer: [
      q(
        'Captain’s log',
        'Complete: "If it rains tomorrow, we ____ stay inside."|will|did|would have|First conditional uses "if + present simple, will + base verb".',
        'Complete: "Koko has lived in this station ____ 2020."|since|for|during|"Since" marks the starting point of time.',
        'Complete: "The stars ____ very bright last night."|were|was|are|"Stars" is plural and "last night" is past tense.',
        'Complete: "Neither too fast ____ too slow is safe for landing."|nor|or|and|"Neither" always pairs with "nor".',
      ),
      pair('Irregular verbs', 'Go|Went', 'Write|Wrote', 'See|Saw'),
      q(
        'Radio messages',
        'Complete: "The rocket ____ by the crew yesterday."|was checked|checks|will check|Past passive uses "was/were + past participle".',
        'Complete: "She is very interested ____ space science."|in|at|to|The correct collocation is "interested in".',
        'Which word means the same as "reliable"?|Trustworthy|Uncertain|Careless|Reliable describes someone or something you can trust.',
        'Message: "Launch delayed by 45 minutes from 09:30." What is the new launch time?|10:15|10:05|10:45|09:30 + 45 minutes = 10:15.',
      ),
    ],
    sains: [
      q(
        'Gaya dan energi',
        'Sebuah benda bermassa 2 kg mengalami percepatan 3 m/s². Besar resultan gayanya adalah ....|6 N|1,5 N|5 N|Gunakan Hukum II Newton: F = m × a = 2 × 3 = 6 N.',
        'Alat untuk mengukur kuat arus listrik adalah ....|Amperemeter|Voltmeter|Barometer|Kuat arus listrik berunit ampere dan diukur dengan amperemeter.',
        'Gelombang manakah yang dapat merambat di ruang hampa?|Cahaya|Bunyi|Gelombang air|Cahaya adalah gelombang elektromagnetik yang tidak memerlukan medium.',
        'Jika kutub Utara magnet didekatkan ke kutub Selatan magnet lain, keduanya akan ....|Tarik-menarik|Tolak-menolak|Kehilangan sifat magnet|Kutub magnet tak senama saling tarik-menarik.',
      ),
      pair('Satuan SI', 'Energi|Joule', 'Daya|Watt', 'Frekuensi|Hertz'),
      q(
        'Jejak energi',
        'Benda bermassa 2 kg bergerak dengan kelajuan 4 m/s. Energi kinetiknya adalah ....|16 J|8 J|32 J|Ek = 1/2 × m × v² = 1/2 × 2 × 16 = 16 J.',
        'Pada rangkaian listrik seri, kuat arus yang mengalir di tiap komponen adalah ....|Sama besar|Terbagi berbeda|Selalu nol|Rangkaian seri hanya memiliki satu jalur aliran arus.',
        'Perpindahan kalor dari Matahari ke Bumi menembus ruang hampa terjadi secara ....|Radiasi|Konduksi|Konveksi|Radiasi tidak membutuhkan medium perantara.',
        'Pada ekosistem sawah, penurunan drastis populasi ular dalam jangka pendek menyebabkan populasi tikus ....|Meningkat|Tetap sama|Menghilang seketika|Berkurangnya pemangsa membuat jumlah mangsa meningkat.',
      ),
    ],
    harmoni: [
      q(
        'Ruang diskusi',
        'Sebuah usulan ditolak dalam rapat. Tindakan yang membangun adalah ....|Meminta alasan dan meninjau data|Menyerang pribadi teman|Keluar dari tim|Kritik berbasis data membantu memperbaiki gagasan bersama.',
        'Mengapa notulen rapat penting dibuat?|Mencatat kesepakatan dan tugas|Menentukan siapa pemenang|Membatasi jumlah peserta|Notulen membantu seluruh anggota mengingat keputusan bersama.',
        'Cara santun menanggapi pendapat yang berbeda adalah ....|Menanyakan dasar alasannya|Memutus pembicaraan|Mengabaikan pembicara|Bertanya membantu kita memahami sudut pandang orang lain.',
        'Apabila mufakat belum tercapai setelah diskusi panjang, langkah demokratis berikutnya adalah ....|Pemungutan suara secara adil|Memaksakan kehendak ketua|Membatalkan seluruh kegiatan|Voting jujur menjadi alternatif demokratis setelah musyawarah.',
      ),
      pair(
        'Kehidupan bersama',
        'Toleransi|Menghargai perbedaan',
        'Musyawarah|Membahas keputusan',
        'Gotong royong|Bekerja bersama',
      ),
      q(
        'Warga digital',
        'Kamu menerima pesan berantai tanpa sumber jelas. Langkah awal paling bijak adalah ....|Memeriksa ke sumber resmi|Segera meneruskan ke grup|Mengubah judulnya|Verifikasi ke sumber tepercaya mencegah penyebaran hoaks.',
        'Sebelum mengunggah foto teman di ruang publik digital, kita perlu ....|Meminta izin terlebih dahulu|Menambah filter warna|Menambah musik latar|Meminta izin menghormati hak privasi teman.',
        'Cara menghargai karya digital atau tulisan milik teman adalah ....|Mencantumkan nama pembuat dan meminta izin|Menghapus nama pembuatnya|Mengakui sebagai karya sendiri|Mencantumkan kredit menghormati hak cipta.',
        'Ketika terjadi perbedaan pendapat di kolom komentar daring, etika warga digital adalah ....|Menyampaikan tanggapan santun tanpa menghina|Memakai kata kasar agar menang|Menyebarkan data pribadi lawan bicara|Etika digital mengutamakan kesantunan dan penghormatan privasi.',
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



// Ringkasan ditulis untuk anak dan diselaraskan dengan EYD Edisi V. Rujukan dicatat di NUSANTARA.md.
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
      'Ujung atap Rumah Gadang yang runcing disebut ....|Gonjong|Tangga|Pintu|Gonjong adalah bagian atap yang melengkung dan meruncing.',
  },
  kata: {
    name: 'Tongkonan',
    short: 'Tongkonan',
    region: 'Sulawesi Selatan',
    people: 'Toraja',
    story:
      'Lihat kedua ujung atap Tongkonan yang menjulang. Lengkungnya mirip perahu. Di bawahnya, tiang-tiang kayu menopang lantai rumah.',
    fact: 'Dinding Tongkonan dapat dihiasi ukiran merah, kuning, dan hitam. Coba ceritakan satu bagian rumah ini kepada teman tanpa menyebut namanya.',
    clue: 'Pilih rumah panggung dengan satu atap besar melengkung seperti perahu.',
    check:
      'Lengkung atap Tongkonan mirip ....|Perahu|Bola|Meja|Perhatikan dua ujung atap yang terangkat seperti haluan dan buritan perahu.',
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

// Misi pertama mengenalkan gambar, wilayah, dan ciri khas. Materi ini sama di setiap jenjang.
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
        'Ada satu tamu. Datang satu lagi. Ada berapa tamu sekarang?|2|1|3|Satu ditambah satu menjadi dua.',
        'Koko membawa tiga bunga ke Rumah Gadang. Satu diberikan kepada teman. Sisa berapa?|2|1|3|Dari tiga bunga, ambil satu sehingga tersisa dua.',
        'Ada dua gambar Rumah Gadang dan satu gambar Joglo. Berapa gambar semuanya?|3|1|2|Dua ditambah satu menjadi tiga.',
      ),
    ],
    [
      pair('Kode anak tangga', '2 + 1|3', '4 + 2|6', '5 − 1|4'),
      missionQuiz(
        'Pola gonjong',
        'Koko menggambar dua Rumah Gadang. Setiap gambar punya empat gonjong. Berapa gonjong seluruhnya?|8|4|6|Jumlahkan empat dan empat sehingga menjadi delapan.',
        'Di halaman ada 9 ikat padi. Tiga ikat dibawa ke rangkiang. Berapa yang masih di halaman?|6|5|12|Di halaman tersisa 9 − 3 = 6 ikat.',
        'Pola hiasan Koko adalah merah, kuning, merah, kuning. Apa warna berikutnya?|Merah|Kuning|Hijau|Pola dua warna dimulai lagi dari merah.',
      ),
    ],
    [
      pair('Bagian dari hiasan', '1 dari 2|50%', '1 dari 4|25%', '3 dari 4|75%'),
      missionQuiz(
        'Denah Rumah Gadang',
        'Koko menggambar lantai persegi panjang berukuran 12 cm dan 5 cm. Berapakah luas gambar itu?|60 cm²|17 cm²|34 cm²|Luas persegi panjang adalah panjang kali lebar: 12 × 5 = 60 cm².',
        'Berapakah keliling gambar berukuran 12 cm dan 5 cm itu?|34 cm|17 cm|60 cm|Jumlahkan keempat sisinya: 12 + 5 + 12 + 5 = 34 cm.',
        'Dari 24 motif yang digambar, seperempatnya berwarna merah. Berapa banyak motif merah?|6|4|8|Seperempat dari 24 adalah 24 ÷ 4 = 6.',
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
        'Panjang denah 9 cm dengan skala 1 : 200. Berapakah panjang sebenarnya?|18 m|1,8 m|180 m|9 × 200 = 1.800 cm. Setiap 100 cm sama dengan 1 m.',
        'Model rumah memiliki panjang 8 cm dan lebar 5 cm. Jika kedua ukuran dilipatgandakan, luasnya menjadi ....|4 kali|2 kali|8 kali|Panjang dan lebar sama-sama dikali dua, sehingga luas dikali 2 × 2 = 4 kali.',
        'Tiga gambar rumah memiliki 2, 4, dan 6 gonjong. Berapakah rata-ratanya?|4|3|6|Jumlahnya 12, dibagi 3 gambar menghasilkan 4.',
      ),
    ],
  ],
  kata: [
    [
      pair('Huruf awal', 'Atap|A', 'Rumah|R', 'Tiang|T'),
      missionQuiz(
        'Bunyi di Tongkonan',
        'Kata Toraja dimulai dengan huruf apa?|T|J|R|Dengarkan bunyi pertama To-ra-ja.',
        'Lengkapi kata a...ap agar menjadi atap.|t|b|m|Huruf t melengkapi a-t-a-p.',
        'Kata manakah yang berbunyi sama di akhir dengan kata kayu?|Layu|Meja|Padi|Kayu dan layu sama-sama berakhir dengan bunyi ayu.',
      ),
    ],
    [
      pair('Merangkai kata', 'To + raja|Toraja', 'Ru + mah|Rumah', 'U + kiran|Ukiran'),
      missionQuiz(
        'Cerita di bawah atap',
        '“Nina melihat ukiran di dinding Tongkonan.” Siapakah yang melihat ukiran?|Nina|Koko|Ibu|Pelaku yang melakukan kegiatan dalam kalimat adalah Nina.',
        'Kata yang menggambarkan bentuk atap Tongkonan adalah ....|Melengkung|Berlari|Bernyanyi|Melengkung menjelaskan bentuk atap.',
        'Pilih kalimat tanya yang tepat.|Di mana Tongkonan berada?|Apa warna ukiran.|Atap itu tinggi!|Kalimat tanya diakhiri tanda tanya.',
      ),
    ],
    [
      pair('Ragam kata', 'Mengukir|Kata kerja', 'Tiang|Kata benda', 'Tinggi|Kata sifat'),
      missionQuiz(
        'Menulis deskripsi',
        '“Atap Tongkonan bagaikan perahu.” Kata yang menunjukkan perbandingan adalah ....|Bagaikan|Atap|Tongkonan|Bagaikan menghubungkan dua hal yang dibandingkan.',
        'Kalimat manakah yang berisi pendapat (opini)?|Ukirannya paling indah.|Atapnya melengkung.|Rumah itu bertiang.|Frasa "paling indah" merupakan penilaian pribadi.',
        'Pilih penulisan yang tepat sesuai EYD V.|di Sulawesi Selatan|di sulawesi selatan|diSulawesi Selatan|Kata depan "di" ditulis terpisah dan nama wilayah diawali huruf kapital.',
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
        '“Atap Tongkonan melengkung seperti perahu.” Majas yang dipakai adalah ....|Perumpamaan|Personifikasi|Hiperbola|Kata "seperti" menandai perbandingan langsung (simile/perumpamaan).',
        'Manakah pernyataan paling objektif untuk laporan pengamatan?|Ada ukiran pada dinding.|Ukirannya sungguh memesona.|Atap ini yang terbaik.|Keberadaan ukiran dapat diperiksa langsung lewat pengamatan.',
        '“Tiang menyangga lantai. ... bagian bawahnya terbuka.” Penghubung penanda informasi tambahan adalah ....|Selain itu,|Namun,|Sebaliknya,|Kedua kalimat memberi informasi yang saling melengkapi.',
      ),
    ],
  ],
  explorer: [
    [
      pair('Kata pertamaku', 'House|Rumah', 'Roof|Atap', 'Door|Pintu'),
      missionQuiz(
        'Hello, Honai!',
        'Apa arti kata "house"?|Rumah|Daun|Buku|House berarti rumah.',
        'Koko menunjuk pintu. Apa bahasa Inggrisnya?|Door|Sky|Star|Door berarti pintu.',
        'Mana kata bahasa Inggris untuk bulat?|Round|Red|Big|Round berarti bulat, seperti bentuk Honai.',
      ),
    ],
    [
      pair('Bagian Honai', 'Wall|Dinding', 'Roof|Atap', 'Door|Pintu'),
      missionQuiz(
        'My round house',
        '“The house is round.” Apa bentuk rumah itu?|Bulat|Persegi|Segitiga|Round berarti bulat.',
        '“The door is small.” Kata "small" berarti ....|Kecil|Besar|Tinggi|Small dan big berlawanan arti.',
        'Apa bahasa Inggris untuk kayu?|Wood|Water|Wind|Wood berarti kayu, bahan dinding Honai.',
      ),
    ],
    [
      pair('Kamus kecil Papua', 'Straw|Jerami', 'Wood|Kayu', 'Warm|Hangat'),
      missionQuiz(
        'Describe a Honai',
        '“A Honai ____ a round shape.” Pilih kata yang tepat.|has|have|having|A Honai adalah subjek tunggal sehingga memakai has.',
        '“The roof is made of straw.” Apa bahan atap ini?|Jerami|Batu|Besi|Made of menyatakan bahan; straw berarti jerami.',
        'Mana kalimat tanya yang tepat?|Is the house warm?|Are the house warm?|Is warm the house?|Letakkan "Is" sebelum subjek tunggal "the house" lalu "warm".',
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
        '“People build the walls with wood.” Choose the passive form.|The walls are built with wood.|The walls is built with wood.|The walls are build with wood.|"Walls" is plural, so use "are" and the past participle "built".',
        '“It is cold outside, ____ the inside feels warm.” Choose a contrast.|but|because|so|"But" connects two contrasting ideas.',
        '“The thick roof helps keep the house warm.” What is the purpose of the roof in this sentence?|To retain heat|To let rain in|To cool the room|"To retain heat" means to keep warmth inside.',
      ),
    ],
  ],
  sains: [
    [
      pair('Di pendopo', 'Mata|Melihat', 'Telinga|Mendengar', 'Kulit|Meraba'),
      missionQuiz(
        'Teduh di Joglo',
        'Bagian yang ada di atas kepala saat kita berteduh adalah ....|Atap|Lantai|Rumput|Atap menaungi kita dari panas dan hujan.',
        'Kita berdiri di atas bagian apa di pendopo?|Lantai|Atap|Awan|Lantai berada di bawah kaki.',
        'Apa yang bisa kita rasakan pada kulit saat angin bertiup?|Embusan udara|Warna merah|Cahaya biru|Kulit kita merasakan embusan udara yang bergerak.',
      ),
    ],
    [
      pair('Bagian dan fungsi', 'Atap|Menaungi', 'Tiang|Menopang', 'Lantai|Tempat berpijak'),
      missionQuiz(
        'Mengamati pendopo',
        'Apa yang membuat bagian bawah atap terasa teduh?|Sinar Matahari terhalang|Lantai berbunyi|Tiang bertambah tinggi|Atap menghalangi cahaya langsung dari Matahari.',
        'Kertas tipis di pendopo bergerak saat tertiup angin. Apa penyebabnya?|Udara bergerak|Warna kertas|Bentuk lantai|Aliran udara mendorong kertas.',
        'Bahan manakah yang cocok untuk model tiang kecil yang kukuh?|Stik kayu|Kapas lepas|Air|Stik kayu lebih kaku dan dapat menahan beban kecil.',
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
        'Bagian samping pendopo yang terbuka membantu ....|Udara mengalir|Menghentikan semua angin|Menghasilkan listrik|Udara segar dapat bergerak melewati sisi terbuka.',
        'Mengapa air hujan dapat mengalir dari bagian atas atap miring ke tepi?|Tarikan gravitasi|Tarikan magnet|Pantulan cahaya|Gravitasi menarik air menuju tempat yang lebih rendah.',
        'Untuk membandingkan suhu di tempat teduh dan di bawah Matahari, gunakan ....|Termometer|Kompas|Penggaris|Termometer digunakan untuk mengukur suhu.',
      ),
    ],
    [
      pair('Besaran dan satuan', 'Gaya|Newton', 'Tekanan|Pascal', 'Luas|Meter persegi'),
      missionQuiz(
        'Beban pada model Joglo',
        'Empat tiang model memikul beban 80 N secara merata. Berapakah gaya pada tiap tiang?|20 N|40 N|320 N|Bagi 80 N secara merata ke empat tiang: 80 ÷ 4 = 20 N.',
        'Kaki satu tiang model mendapat gaya 20 N dengan luas alas 0,01 m². Berapakah tekanannya?|2.000 Pa|0,2 Pa|200 Pa|Tekanan = gaya ÷ luas = 20 ÷ 0,01 = 2.000 Pa.',
        'Jika gaya tetap dan luas alas menjadi dua kali semula, tekanannya ....|Menjadi setengah|Menjadi dua kali|Tetap|Tekanan berbanding terbalik dengan luas bidang tekan.',
      ),
    ],
  ],
  harmoni: [
    [
      pair('Kata ramah', 'Dibantu|Terima kasih', 'Bersalah|Maaf', 'Minta bantuan|Tolong'),
      missionQuiz(
        'Bertamu ke Betang',
        'Sebelum masuk ke rumah orang lain, sebaiknya kita ....|Meminta izin|Berteriak|Berlari masuk|Meminta izin menunjukkan sikap sopan.',
        'Teman ingin memakai mainan yang sama. Apa yang bisa kita lakukan?|Bergiliran|Berebut|Menyembunyikan|Bergiliran memberi kesempatan adil kepada semua.',
        'Kita selesai bermain bersama. Apa yang dilakukan berikutnya?|Merapikan mainan|Membuang mainan|Meninggalkan semua|Merapikan bersama membuat ruang tetap nyaman.',
      ),
    ],
    [
      pair('Hidup rukun', 'Berbeda ide|Berdiskusi', 'Lantai kotor|Menyapu', 'Teman bicara|Mendengarkan'),
      missionQuiz(
        'Berbagi ruang',
        'Dua keluarga ingin memakai ruang bersama pada waktu yang sama. Apa langkah pertama?|Membicarakan jadwal|Mengunci ruang itu|Mengusir keluarga lain|Bicarakan kebutuhan masing-masing sebelum memutuskan.',
        'Bagaimana cara membuat pekerjaan membersihkan rumah lebih ringan?|Bekerja bersama|Menyuruh satu orang|Menambah sampah|Gotong royong meringankan pekerjaan berat.',
        'Teman membawa makanan daerah yang belum kamu kenal. Apa sikapmu?|Bertanya dengan sopan|Mengejek namanya|Membuangnya|Rasa ingin tahu dapat disampaikan sambil menghormati teman.',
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
        'Sebelum membagi tugas di ruang bersama, sebaiknya ....|Mendengarkan kebutuhan semua|Memilih teman sendiri|Menentukan sepihak|Masukan semua pihak membantu membuat kesepakatan adil.',
        'Temanmu berhalangan hadir saat jadwal bersih-bersih. Usulan yang adil adalah ....|Menyepakati tukar giliran|Menghapus namanya|Mengabaikan tugasnya|Tukar giliran tetap memberi tanggung jawab yang setara.',
        'Kelompok memilih usulan temanmu. Apa yang sebaiknya kamu lakukan?|Membantu melaksanakannya|Merusak rencana|Mengejek teman|Menghormati kesepakatan menjaga kerukunan.',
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
        'Rapat selalu diadakan saat sebagian warga bekerja. Perbaikan yang paling inklusif adalah ....|Mencari waktu bersama dan menampung usulan tertulis|Menutup usulan mereka|Tetap memakai waktu yang sama|Saluran masukan tambahan memastikan warga tetap terwakili.',
        'Dua pihak berbeda pendapat tentang jam tenang. Apa yang perlu dilakukan sebelum mencari jalan tengah?|Mengidentifikasi kebutuhan setiap pihak|Memilih pendapat terkeras|Menghentikan semua diskusi|Memahami kepentingan kedua pihak membantu menemukan kompromi.',
        'Bagaimana cara menilai keberhasilan aturan ruang bersama?|Meninjau keluhan dan pengalaman penghuni|Hanya menghitung jumlah aturan|Bertanya kepada satu pengurus saja|Evaluasi perlu melihat dampak nyata aturan bagi penghuninya.',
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
          if (
            b.kelas ||
            (b.pemula && n > 2) ||
            (b.minKelas && n < b.minKelas) ||
            (b.maxKelas && n > b.maxKelas)
          )
            return '';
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
      if (typeof bgmStinger === 'function') bgmStinger(ok ? 'win' : 'nudge');
      else beep(ok);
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
  if (st.stars > 0 && typeof bgmStinger === 'function') bgmStinger('fanfare');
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
  if (
    !item?.mapel.map(slugMapel).includes(key) ||
    !bab ||
    (bab.kelas && bab.kelas !== n) ||
    (bab.minKelas && n < bab.minKelas) ||
    (bab.maxKelas && n > bab.maxKelas)
  )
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
      else if (lab === 'jam') mountJamLab(el);
      else if (lab === 'listrik') mountListrikLab(el);
      else if (lab === 'magnet') mountMagnetLab(el);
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
    ipas = MAPEL_MODUL.ipas.bab,
    bindo = MAPEL_MODUL['bahasa-indonesia'].bab;
  return [
    // STS (8 soal): Matematika dasar + IPAS + Bahasa Indonesia kelas 3–4
    [
      specific(3).soal[0],
      specific(3).soal[2],
      math[0].soal[0],
      math[0].soal[3],
      math[2].soal[0],
      ipas[4].soal[1],
      bindo[0].soal[1],
      bindo[1].soal[0],
    ],
    // SAS (9 soal): Campuran Matematika, IPAS, dan Bahasa Indonesia kelas 4–6
    [
      specific(4).soal[0],
      specific(5).soal[2],
      math[1].soal[4],
      math[4].soal[2],
      math[5].soal[3],
      math[6].soal[4],
      ipas[5].soal[3],
      ipas[6].soal[2],
      bindo[3].soal[1],
    ],
    // TKA (9 soal): Numerasi & Literasi Kritis HOTS kelas 6 SD dan kelas 9 SMP
    [
      specific(6).soal[2],
      math[3].soal[0],
      math[7].soal[3],
      specific(7).soal[2],
      specific(8).soal[3],
      math[9].soal[4],
      math[10].soal[2],
      bindo[5].soal[1],
      bindo[5].soal[2],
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
      `<div class="columns">${UJIAN.map((u, i) => `<article class="sheet pack"><h2>${u.kode}</h2><b>${u.nama}</b><p>${['Matematika, IPAS & Bahasa Indonesia kelas 3–4', 'Campuran topik inti & HOTS kelas 4–6', 'Numerasi & literasi kritis kelas 6 SD–9 SMP'][i]} · ${packs[i].length} soal</p>${link('ujian/' + u.kode, 'Pilih paket')}</article>`).join('')}</div>`,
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
  if (typeof bgmSetLook === 'function') bgmSetLook(skin.id);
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
    button.classList.remove('greet', 'kokoTap');
    button.querySelector('.burst')?.remove();
    void button.offsetWidth;
    button.classList.add('greet', 'kokoTap');
    burst(button);
    if (typeof bgmStinger === 'function') bgmStinger('koko');
    else beep();
    timer = setTimeout(() => {
      speech.textContent = '';
      button.classList.remove('greet', 'kokoTap');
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
  function draw(celebrate = false, react = '') {
    const { active, bought, balance, lifetime, spent } = wallet();
    const isActive = active.id === selected.id,
      owned = Object.hasOwn(bought, selected.id);
    const missing = selected.cost - balance;
    $('.closet').dataset.look = selected.id;
    if (typeof bgmSetLook === 'function') bgmSetLook(selected.id, react === 'preview');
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
    const animClass = celebrate ? 'equipping' : react === 'preview' ? 'switching' : '';
    panel.innerHTML = `<div class="lookDisplay ${animClass}" role="button" tabindex="0" aria-label="Sapa Koko dengan kostum ${esc(selected.name)}">
    <span class="kokoAura" aria-hidden="true"></span>${img(worn(selected), 'model')}${img(buddy(selected), 'familiar')}
    </div><h2>${selected.name}</h2>
    <p>${isActive ? 'Tema aktif' : 'Pratinjau'} · ${selected.world} · ${selected.pet}</p>
    <a class="mapPeek" href="#/pratinjau/${selected.id}">
       <span>${journey(selected.id)
         .stops.map((p) => img(p.art))
         .join('')}</span><b>${ico('eye', 19)} Lihat peta ${ico('chevron-right', 17)}</b>
     </a><div class="buying">
    ${isActive ? link('', 'Kembali ke peta', journey().icon, 'sun') : owned ? `<button id="wear" class="btn sun">${ico('shirt')} Pakai kostum</button>` : missing > 0 ? `<strong>Kurang ${missing} bintang</strong>${link('', 'Cari bintang', journey().icon, 'sun')}` : `<button id="buy" class="btn sun">Tukar ${token(selected.cost)} bintang</button>`}
    </div>`;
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
      music: options.music !== false,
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
  $('#bgMusic').checked = s.music !== false;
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
function toggleMusic() {
  const on = bgmToggle();
  controls();
  $('#music')?.focus({ preventScroll: true });
  if (settings().focus && on) toast('Musik latar aktif (jeda saat Mode fokus)');
  else toast(on ? 'Musik: ' + bgmTrackName() : 'Musik latar mati');
}
const iconButton = (id, icon, title) =>
  `<button class="round" id="${id}" aria-label="${title}" title="${title}">${ico(icon, 21)}</button>`;
function controls() {
  mobileDock();
  const routeWorld = journey();
  $$('[data-nav=""]').forEach(
    (a) => (a.innerHTML = ico(routeWorld.icon, 20) + (routeWorld.id === 'orbit' ? 'Galaksi' : 'Peta')),
  );
  const { sound, music, focus } = settings(),
    musicOn = music !== false && !focus,
    fs = document.fullscreenElement;
  $('#controls').innerHTML =
    `<a href="#/kostum" class="purse" title="Saldo bintang · Buka kostum" aria-label="Saldo ${wallet().balance} bintang, buka koleksi kostum">${img('bintang')}<span data-balance>${wallet().balance}</span></a>` +
    iconButton(
      'music',
      musicOn ? 'music' : 'music-off',
      musicOn ? 'Matikan musik latar (' + bgmTrackName() + ')' : 'Nyalakan musik latar',
    ) +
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
  $('#music').onclick = toggleMusic;
  $('#music').classList.toggle('musicOn', musicOn && !!window.KokoBgm?.state().playing);
  $('#music').setAttribute('aria-pressed', String(musicOn));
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
      music: $('#bgMusic').checked,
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
  mountJamLab($('#lab-jam'));
  mountListrikLab($('#lab-listrik'));
  mountMagnetLab($('#lab-magnet'));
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
    `<div class="guideList">${k === 'bantuan' ? FAQ.map((f) => `<details class="guide"><summary>${f.t}${ico('chevron-down')}</summary><p>${f.j}</p></details>`).join('') : k === 'fitur' ? tips.map(([h, p]) => `<section><h2>${h}</h2><p>${p}</p></section>`).join('') : ''}</div><div class="actions">${link('kelas', 'Pilih kelas')}${link('progres', 'Lihat progres', 'trophy', 'soft')}<a class="btn primary webOnly apkBtn" href="https://github.com/maulana-mash/Bintang-Kelas/releases/latest/download/Bintang-Kelas-Android-1.3.apk" rel="noopener">${ico('download', 19)}Unduh APK Android (v1.3)</a></div>`,
  );
}
function router() {
  mobileDock();
  $('.tileGhost')?.remove();
  $('#kokoWelcome')?.remove();
  const noticeEl = $('#notice');
  if (noticeEl) noticeEl.textContent = '';
  $$('.burst').forEach((b) => b.remove());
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
  bgmSync();
  window.scrollTo({ top: 0, behavior: 'instant' });
  app.focus({ preventScroll: true });
}
bindTransfer();
bgmInit();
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
