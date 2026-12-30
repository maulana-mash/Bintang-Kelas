function bridgeMock(os) {
  const calls = (window.calls = {}),
    ev = (window.events = {});
  if (os === 'android') window.androidBridge = {};
  else window.webkit = { messageHandlers: { bridge: {} } };
  window.Capacitor = {
    PluginHeaders: Object.entries({
      Preferences: ['get', 'set'],
      App: ['minimizeApp', 'addListener', 'removeListener'],
      TextToSpeech: ['speak', 'stop'],
      KokoTools: ['speakNeural','stopNeural','volumeNeural','setIcon', 'save', 'savePdf', 'pulse', 'printPage'],
    }).map(([name, items]) => ({
      name,
      methods: items.map((m) => ({ name: m, rtype: m === 'addListener' ? 'callback' : 'promise' })),
    })),
    nativeCallback: (id, fn, args, cb) => {
      ev[args.eventName] = cb;
      return '1';
    },
    nativePromise: async (id, fn, args = {}) => {
      calls[id + '.' + fn] = args;
      if (window.__kokoMockHandler) {
        const override = await window.__kokoMockHandler(id, fn, args);
        if (override !== undefined) return override;
      }
      if (id === 'Preferences') {
        if (fn === 'get') return { value: sessionStorage.getItem(args.key) };
        sessionStorage.setItem(args.key, args.value);
      }
      if (id === 'KokoTools' && fn === 'savePdf') {
        return { status: 'saved', bytes: 4096, pages: 1, filename: args.filename || 'Rapor-Bintang-Kelas.pdf' };
      }
      if (id === 'KokoTools' && fn === 'printPage') {
        return { status: 'print_dialog_opened', title: args.title || 'Rapor Bintang Kelas' };
      }
      return {};
    },
  };
  document.addEventListener('DOMContentLoaded', () => {
    const html = document.documentElement;
    html.style.setProperty('--safe-area-inset-top', '34px');
    html.style.setProperty('--safe-area-inset-bottom', '20px');
  });
}

module.exports = bridgeMock;
