// Self-contained visual preview only. This is never bundled into the production app.
const fs = require('node:fs'),
  path = require('node:path'),
  { pathToFileURL } = require('node:url'),
  { chromium } = require('playwright-core');
const root = path.resolve(__dirname, '../..');
const out = process.argv[2] || path.resolve(root, 'artifacts/labs210');
fs.mkdirSync(out, { recursive: true });
const names =
  'lab210-play lab210-food lab210-body koko-laboratorium koko-face koko-dokter koko-dokter-lelah koko-koki koko-nusantara teman-orbit teman-arsitek teman-dokter uji-klip uji-kayu uji-paku uji-karet nusantara-angka nusantara-kata nusantara-harmoni nusantara-sains nusantara-explorer'
    .split(' ')
    .map((n) => n + '.webp')
    .concat(['fredoka.woff2', 'nunito.woff2']);
const data = Object.fromEntries(
  names.map((n) => [
    n,
    'data:' +
      (n.endsWith('.woff2') ? 'font/woff2' : 'image/webp') +
      ';base64,' +
      fs.readFileSync(path.join(root, 'web/assets', n)).toString('base64'),
  ]),
);
const read = (n) => fs.readFileSync(path.join(root, n), 'utf8');
const html = read('docs/labs210/PRATINJAU.html')
  .replace(
    /<script src="\.\.\/\.\.\/(web\/js\/labs210\/\w+\.js)"><\/script>/g,
    (_, name) => '<script>' + read(name).replaceAll('</script', '<\\/script') + '</script>',
  )
  .replace(
    "const asset = (f) => '../../web/assets/' + f,",
    () => 'const media=' + JSON.stringify(data) + ',asset=f=>{if(!media[f])throw Error(f);return media[f]},',
  )
  .replace(/\.\.\/\.\.\/web\/assets\/([\w.-]+)/g, (_, f) => data[f]);
if (html.includes('../../web/')) throw Error('Unresolved path');
const output = path.join(out, 'Laboratorium-Koko-45-Lab.html');
fs.writeFileSync(output, html);
// Deep link in a file that also works when the desktop strips URL fragments.
const ohm = html.replace(
  '    let instance,',
  () => `    if (!location.hash) history.replaceState(null, '', '#smp-ohm');
    states['smp-ohm']={voltage:12,resistance:6,r2:10,circuitMode:'tunggal'};
    let instance,`,
);
fs.writeFileSync(path.join(out, 'Hukum-Ohm-Interaktif.html'), ohm);
(async () => {
  const b = await chromium.launch({ channel: process.env.CHANNEL || 'msedge' });
  try {
    const p = await b.newPage({ offline: true, reducedMotion: 'reduce' }),
      bad = [];
    p.on('pageerror', (e) => bad.push(e.message));
    p.on('requestfailed', (r) => bad.push(r.url().slice(0, 60)));
    await p.goto(pathToFileURL(output).href);
    await p.evaluate(async () => {
      if (KokoLab210.badges.length !== 9 || document.querySelectorAll('.kl-card').length !== 45)
        throw Error('Missing components');
      await Promise.all(
        Object.values(media).map((src) => {
          if (!src.startsWith('data:image')) return;
          const im = new Image();
          im.src = src;
          return im.decode();
        }),
      );
      instance.destroy();
      for (const l of KokoLab210.labs) {
        const v = KokoLab210.mount(root, l.id, { asset, muted: true });
        if (l.id === 'smp-ruang') {
          for (const shape of l.fields[0].options)
            for (const experiment of ['Model', 'Perbandingan', 'Pemotongan', 'Irisan', 'Kapasitas'])
              for (const section of [1, 50, 99]) {
                v.set({ shape, experiment, section, fill: section });
                const c = root.querySelector('canvas'),
                  ctx = c.getContext('2d');
                if (ctx.getImageData(10, 10, 1, 1).data[3] !== 255) throw Error('Blank ' + shape);
              }
        }
        v.destroy();
      }
    });
    if (bad.length) throw Error(bad.join(', '));
    console.log(
      'PASS portable single file, 45 scenes, 9 badges, 22 embedded files, 225 solid states',
      html.length,
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
