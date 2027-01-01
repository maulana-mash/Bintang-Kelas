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
    let saved = {};
    try {
      const parsed = JSON.parse(value || '{}');
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) saved = parsed;
    } catch {
      warn('Sebagian data cadangan perangkat tidak terbaca. Memulihkan kunci yang tersedia.');
    }
    let migratedFromLocal = false;
    for (const k of keys) {
      let ok = false;
      if (typeof saved[k] === 'string') {
        try {
          JSON.parse(saved[k]);
          snapshot[k] = saved[k];
          ok = true;
          try {
            localStorage.setItem(k, saved[k]);
          } catch {}
        } catch {}
      }
      if (!ok) {
        try {
          const s = localStorage.getItem(k);
          if (typeof s === 'string' && s.length) {
            JSON.parse(s);
            snapshot[k] = s;
            migratedFromLocal = true;
          }
        } catch {}
      }
    }
    loaded = true;
    if (migratedFromLocal && Object.keys(snapshot).length) {
      const data = JSON.stringify(snapshot);
      queue = queue
        .then(() => Preferences.set({ key: record, value: data }))
        .catch(() => {});
    }
  } catch {
    loaded = true;
    warn('Data perangkat tidak dapat dibaca. Coba buka kembali aplikasi.');
  }
  window.KokoDevice = {
    platform,
    setIcon: platform === 'android' ? (skin) => tools.setIcon({ skin }) : undefined,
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
    speakNeural: (text, opts = {}) => tools.speakNeural({text, ...opts}),
    stopNeural: () => tools.stopNeural().catch(() => {}),
    volumeNeural: (volume) => tools.volumeNeural({volume}).catch(() => {}),
    say: (text, voice = {}) => platform === 'android' ? tools.speakNeural({text,...voice}) :
      TextToSpeech.speak({
        text,
        lang: 'id-ID',
        rate: voice.rate ?? 0.87,
        pitch: voice.pitch ?? 1,
        volume: voice.volume ?? 1,
        category: 'playback',
      }).catch(() => warn('Suara Indonesia belum tersedia di perangkat ini.')),
    stop: () => platform === 'android' ? tools.stopNeural().catch(() => {}) : TextToSpeech.stop().catch(() => {}),
    print: (title) => tools.printPage(title ? { title } : {}),
    dataPackStatus: platform === 'android' ? () => tools.dataPackStatus() : undefined,
    downloadDataPack: platform === 'android' ? (opts) => tools.downloadDataPack(opts) : undefined,
    removeDataPack: platform === 'android' ? () => tools.removeDataPack() : undefined,
    onDataPackProgress: platform === 'android' ? (cb) => tools.addListener('dataPackProgress', cb) : undefined,
    applyDataPackState: (st) => {
      if (st && st.installed && st.basePath && Array.isArray(st.files)) {
        window.__bkDataPackBase = Capacitor.convertFileSrc(st.basePath);
        window.__bkDataPackFiles = new Set(st.files);
      } else {
        window.__bkDataPackBase = '';
        window.__bkDataPackFiles = new Set();
      }
      window.__bkDataPackStatus = st || { installed: false, bytes: 0, fileCount: 0 };
    },
  };
  if (platform === 'android') {
    try {
      const st = await tools.dataPackStatus();
      window.KokoDevice.applyDataPackState(st);
    } catch {}
  }
  App.addListener('pause', () => {
    window.KokoFlushIcon?.();
    window.KokoDevice.stop();
    window.KokoBgm?.pause();
    document.querySelectorAll('video').forEach((v) => v.pause());
  });
  App.addListener('resume', () => {
    if (!document.querySelector('#videoDialog[open]')) window.KokoBgm?.resume();
  });
  if (platform === 'android') {
    App.addListener('backButton', ({ canGoBack }) => {
      const splash = document.querySelector('#launch19');
      if (splash) {
        document.getElementById('launchSkip')?.click();
        return;
      }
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
