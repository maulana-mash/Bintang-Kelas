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
      KokoTools: ['save', 'pulse', 'printPage'],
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
      if (id === 'Preferences') {
        if (fn === 'get') return { value: sessionStorage.getItem(args.key) };
        sessionStorage.setItem(args.key, args.value);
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
