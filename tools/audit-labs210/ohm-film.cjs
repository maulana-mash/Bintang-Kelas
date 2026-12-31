// Render side-by-side from the same canvas renderer as the Lab. Silent, no assets from the network.
const { chromium } = require('playwright-core'),
  fs = require('node:fs'),
  path = require('node:path'),
  { spawn } = require('node:child_process'),
  { once } = require('node:events');
const out = path.resolve(process.argv[2] || 'artifacts/labs210');
const url = require('node:url').pathToFileURL(path.join(out, 'Hukum-Ohm-Interaktif.html')).href;
(async () => {
  const b = await chromium.launch({ channel: process.env.CHANNEL || 'msedge' });
  let encoder;
  try {
    const page = await b.newPage({ offline: true, reducedMotion: 'reduce' });
    await page.goto(url);
    await page.evaluate(async () => {
      await document.fonts.ready;
      instance.destroy();
      const K = KokoLab210,
        l = K.labs.find((l) => l.id === 'smp-ohm'),
        cc = document.createElement('canvas'),
        cams = [{}, {}, {}];
      cc.width = 1664;
      cc.height = 936;
      const c = cc.getContext('2d'),
        mascot = new Image();
      mascot.src = asset('koko-laboratorium.webp');
      await mascot.decode();
      function box(x, y, w, h, r, col) {
        c.beginPath();
        c.roundRect(x, y, w, h, r);
        c.fillStyle = col;
        c.fill();
      }
      function label(text, x, y, size, color = '#262054', align = 'left', face = 'Fredoka') {
        c.fillStyle = color;
        c.textBaseline = 'middle';
        c.textAlign = align;
        c.font = '600 ' + size + 'px ' + face + ', sans-serif';
        c.fillText(text, x, y);
      }
      window.ohmFrame = (t) => {
        const volts =
          t < 3.25
            ? 12
            : t < 5.25
              ? Math.round((5.25 - t) * 6)
              : t < 6.35
                ? 0
                : t < 8.35
                  ? Math.round((t - 6.35) * 6)
                  : 12;
        const r2 =
          t < 9
            ? 10
            : t < 10.9
              ? Math.round(10 + ((t - 9) * 10) / 1.9)
              : t < 12
                ? 20
                : t < 13.6
                  ? Math.round(20 - ((t - 12) * 10) / 1.6)
                  : 10;
        box(0, 0, 1664, 936, 0, '#f3f3ff');
        box(39, 32, 1586, 149, 34, '#302673');
        c.drawImage(mascot, 61, 34, 150, 150);
        label('Laboratorium Koko', 231, 77, 29, '#ffdf6c');
        label('Hukum Ohm', 229, 129, 57, 'white');
        const stats = [
          ['Tegangan', volts + ' V', '#ffdc6d'],
          ['Resistor R₁', '6 Ω', '#6aeed8'],
          ['Resistor R₂', r2 + ' Ω', '#ffb66b'],
        ];
        stats.forEach(([name, value, color], j) => {
          const x = 976 + j * 244;
          label(name, x, 80, 24, '#e0dafa', 'center', 'Nunito');
          label(value, x, 130, 43, color, 'center');
        });
        ['tunggal', 'seri', 'paralel'].forEach((mode, i) => {
          const x = 40 + 534 * i;
          const st = { ...l.defaults, voltage: volts, resistance: 6, r2, circuitMode: mode };
          const m = K.ohmState(st);
          box(x, 214, 518, 493, 26, '#dcdcf6');
          box(x, 208, 518, 491, 26, '#fff');
          label(K.ohmModes[mode], x + 259, 248, 37, '#36277f', 'center');
          c.save();
          c.translate(x + 9, 286);
          c.beginPath();
          c.roundRect(0, 0, 500, 300, 20);
          c.clip();
          K.draw(c, l, st, t, asset, null, cams[i]);
          c.restore();
          label('Hambatan total', x + 128, 619, 21, '#544f78', 'center', 'Nunito');
          label('Arus total', x + 383, 619, 21, '#544f78', 'center', 'Nunito');
          label(K.ohmValue(m.R, 'Ω'), x + 128, 662, 33, '#36277f', 'center');
          label(K.ohmValue(m.I, 'A'), x + 383, 662, 33, '#047565', 'center');
        });
        const caption =
          t < 3.25
            ? 'Baterainya sama. Mengapa arusnya berbeda?'
            : t < 5.25
              ? 'Turunkan tegangan baterai. Perhatikan ketiga amperemeter.'
              : t < 6.35
                ? 'Pada 0 volt, arus berhenti.'
                : t < 9
                  ? 'Naikkan kembali tegangan. Arus pun membesar.'
                  : t < 13.6
                    ? 'Ubah R₂ saja. Apa yang terjadi pada rangkaian tunggal?'
                    : 'Di rangkaian paralel, arus kedua cabang bergabung kembali.';
        label(caption, 832, 766, 38, '#292263', 'center');
        label(
          'Titik kuning memperlihatkan arah arus konvensional. Geraknya hanya ilustrasi.',
          832,
          827,
          26,
          '#615780',
          'center',
          'Nunito',
        );
        box(230, 885, 1204, 9, 5, '#dfdaf2');
        box(230, 885, Math.max(1, (1204 * t) / 17), 9, 5, '#6049d4');
        return cc.toDataURL('image/jpeg', 0.96).split(',')[1];
      };
    });
    encoder = spawn(
      'ffmpeg',
      [
        '-loglevel',
        'error',
        '-y',
        '-f',
        'image2pipe',
        '-vcodec',
        'mjpeg',
        '-framerate',
        '24',
        '-i',
        'pipe:0',
        '-an',
        '-pix_fmt',
        'yuv420p',
        '-c:v',
        'libx264',
        '-threads',
        '3',
        '-preset',
        'veryfast',
        '-crf',
        '17',
        '-movflags',
        '+faststart',
        path.join(out, 'Perbandingan-Hukum-Ohm.mp4'),
      ],
      { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
    );
    const done = once(encoder, 'close');
    for (let i = 0; i < 17 * 24; i += 4) {
      const frames = await page.evaluate((i) => [0, 1, 2, 3].map((j) => window.ohmFrame((i + j) / 24)), i);
      for (const image of frames)
        if (!encoder.stdin.write(Buffer.from(image, 'base64'))) await once(encoder.stdin, 'drain');
    }
    encoder.stdin.end();
    const [code] = await done;
    if (code !== 0) throw Error('ffmpeg ' + code);
    console.log('PASS MP4 • 408 frames, 24 fps');
  } finally {
    if (encoder?.exitCode === null) encoder.kill();
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
