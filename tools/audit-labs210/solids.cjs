const { chromium } = require('playwright-core'),
  path = require('node:path'),
  fs = require('node:fs');
const url = require('node:url').pathToFileURL(
  path.resolve(__dirname, '../../docs/labs210/PRATINJAU.html'),
).href;
const out = process.argv[2] || path.resolve(__dirname, '../../artifacts/labs210');
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch({ channel: process.env.CHANNEL || 'msedge' });
  try {
    const p = await b.newPage({
      viewport: { width: 1140, height: 720 },
      reducedMotion: 'reduce',
      offline: true,
    });
    await p.goto(url + '#smp-ruang');
    await p.evaluate(() => {
      instance.destroy();
      const api = KokoLab210,
        l = api.labs.find((l) => l.id === 'smp-ruang');
      const g = document.createElement('div');
      g.style = 'display:grid;grid-template-columns:repeat(6,1fr)';
      for (const shape of l.fields[0].options)
        for (const fold of [0, 100]) {
          const c = document.createElement('canvas');
          c.width = 500;
          c.height = 300;
          c.style = 'width:100%;display:block';
          const node = document.createElement('div');
          node.append(c, shape);
          g.append(node);
          const angle = fold
            ? shape.startsWith('Limas') || shape.startsWith('Kerucut')
              ? { pitch: Math.PI / 2, yaw: 0 }
              : { pitch: 0, yaw: 0 }
            : {};
          api.draw(c.getContext('2d'), l, { ...l.defaults, shape, fold }, 0, asset, null, angle);
        }
      document.body.replaceChildren(g);
    });
    await p.screenshot({ path: path.join(out, 'geometri.png'), fullPage: true });
  } finally {
    await b.close();
  }
})();
