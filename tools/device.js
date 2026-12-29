// Capacitor UMD dimuat lebih dahulu oleh tools/build.cjs.
const { Capacitor, registerPlugin } = capacitorExports;
const App = registerPlugin('App');
const Preferences = registerPlugin('Preferences');
const TextToSpeech = registerPlugin('TextToSpeech');
const tools = registerPlugin('KokoTools');
const keys = [
  'bk_profil_v1',
  'bk_options_v2',
  'bk_progres_v1',
  'bk_galaksi_v1',
  'bk_last',
  'bk_family_v2',
  'bk_coach_v1',
  'bk_daily_v1',
  'bk_relics_v1',
  'bk_finals_v1',
  'bk_house_v1',
];
const record = 'bintang-kelas-v1';
const platform = Capacitor.getPlatform();
const launch = () => {
  const tag = document.createElement('script');
  tag.src = './bintang.js';
  tag.onerror = () => {
    document.querySelector('#app').textContent = 'Gagal membuka aplikasi. Coba mulai ulang.';
  };
  document.head.appendChild(tag);
};
function warn(message) {
  const el = document.getElementById('notice');
  if (!el) return;
  el.textContent = message;
  setTimeout(() => {
    if (el.textContent === message) el.textContent = '';
  }, 5000);
}
async function start() {
  if (!Capacitor.isNativePlatform()) return;
  document.documentElement.classList.add('onPhone', platform);
  const snapshot = {};
  let queue = Promise.resolve(),
    loaded = false;
  const store = (key, value) => {
    snapshot[key] = value;
    const data = JSON.stringify(snapshot);
    if (loaded)
      queue = queue
        .then(() => Preferences.set({ key: record, value: data }))
        .catch(() => warn('Penyimpanan perangkat gagal. Simpan cadangan melalui Profil.'));
  };
  try {
    const { value } = await Preferences.get({ key: record });
    const saved = JSON.parse(value || '{}');
    for (const k of keys) {
      if (typeof saved[k] === 'string') {
        JSON.parse(saved[k]);
        snapshot[k] = saved[k];
        try {
          localStorage.setItem(k, saved[k]);
        } catch {}
      } else {
        try {
          const s = localStorage.getItem(k);
          if (s) snapshot[k] = s;
        } catch {}
      }
    }
    loaded = true;
  } catch {
    warn('Data perangkat tidak dapat dibaca. Coba buka kembali aplikasi.');
  }
  window.KokoDevice = {
    platform,
    read: (key) => snapshot[key],
    store,
    flush: () => queue,
    pulse: (finish) => tools.pulse({ finish }).catch(() => {}),
    save: (data, filename) => tools.save(filename ? { data, filename } : { data }),
    savePdf: (report, filename, pdfBase64) =>
      tools.savePdf({
        report: typeof report === 'string' ? report : JSON.stringify(report),
        filename: filename || 'Rapor-Bintang-Kelas.pdf',
        ...(pdfBase64 ? { pdfBase64 } : {}),
      }),
    say: (text, voice = {}) =>
      TextToSpeech.speak({
        text,
        lang: 'id-ID',
        rate: voice.rate ?? 0.87,
        pitch: voice.pitch ?? 1,
        volume: voice.volume ?? 1,
        category: 'playback',
      }).catch(() => warn('Suara Indonesia belum tersedia di perangkat ini.')),
    stop: () => TextToSpeech.stop().catch(() => {}),
    print: (title) => tools.printPage(title ? { title } : {}),
  };
  App.addListener('pause', () => {
    window.KokoDevice.stop();
    window.KokoBgm?.pause();
    document.querySelectorAll('video').forEach((v) => v.pause());
  });
  App.addListener('resume', () => {
    window.KokoBgm?.resume();
  });
  if (platform === 'android') {
    App.addListener('backButton', ({ canGoBack }) => {
      const greet = document.querySelector('#kokoWelcome');
      if (greet) {
        greet.remove();
        return;
      }
      const dialog = Array.from(document.querySelectorAll('dialog[open]')).pop();
      if (dialog) {
        if (dialog.dataset.boot === 'true')
          dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
        else dialog.close();
        return;
      }
      if (!location.hash || location.hash === '#/' || location.hash === '#/galaksi') {
        App.minimizeApp();
        return;
      }
      if (canGoBack) history.back();
      else location.hash = '#/';
    });
  }
}
start()
  .catch(() => warn('Gagal menyiapkan penyimpanan. Periksa menu Profil.'))
  .finally(launch);
