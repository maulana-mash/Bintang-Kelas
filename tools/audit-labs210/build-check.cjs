// Exercise the existing web bundler on a scratch copy without modifying the app or writing a release.
const fs = require('node:fs'),
  path = require('node:path'),
  os = require('node:os'),
  { execFileSync } = require('node:child_process');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../..');
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'bintang-kl210-'));
function copy(name) {
  const target = path.join(scratch, name);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(root, name), target);
}
try {
  for (const name of [
    'web/styles.css',
    'web/index.html',
    'tools/assets200.cjs',
    'materi-v117/dunia-baru-v117.json',
    'materi-v117/kasus-detektif-v117.json',
    'materi-v117/naskah-suara-v117.json',
    'materi-v117/rencana-lab-berjenjang-v117.json',
  ])
    copy(name);
  for (const file of fs.readdirSync(path.join(root, 'web/js'), { recursive: true }))
    if (file.endsWith('.js')) copy('web/js/' + file);
  for (const file of fs.readdirSync(path.join(root, 'web/assets')))
    if (/\.(webp|woff2|png|svg|txt)$/.test(file)) copy('web/assets/' + file);
  const source = fs.readFileSync(path.join(root, 'web/build.cjs'), 'utf8');
  const modules = ['catalog', 'art', 'space', 'studio', 'awards'].map((n) => 'labs210/' + n);
  const extra = modules
    .filter((m) => !source.includes(m))
    .map((m) => JSON.stringify(m) + ',')
    .join('\n');
  fs.writeFileSync(path.join(scratch, 'web/build.cjs'), source.replace("'labs200',", extra + "\n'labs200',"));
  execFileSync(process.execPath, ['web/build.cjs', '--portable'], { cwd: scratch, stdio: 'inherit' });
  for (const file of ['bintang.js', 'Bintang-Kelas.html']) {
    const content = fs.readFileSync(path.join(scratch, 'web', file), 'utf8');
    for (const m of modules) assert.equal(content.split('// js/' + m + '.js').length, 2);
    if (file.endsWith('html'))
      for (const sheet of ['body', 'food', 'play'])
        assert(content.includes('"lab210-' + sheet + '.webp":"data:image/webp;base64,'));
    console.log('PASS', file, content.length);
    if (file.endsWith('html') && process.argv[2] && source.includes("'labLogic210'")) {
      const probe = require('node:child_process').spawnSync(
        process.execPath,
        [
          path.join(
            __dirname,
            process.argv.includes('--ohm')
              ? 'ohm.cjs'
              : process.argv.includes('--audit')
                ? 'release-audit.cjs'
                : 'integration.cjs',
          ),
          path.join(scratch, 'web', file),
          process.argv[2],
        ],
        { stdio: 'inherit' },
      );
      if (probe.status !== 0) process.exitCode = probe.status || 1;
    }
  }
} finally {
  const local = path.resolve(scratch);
  if (path.dirname(local) === path.resolve(os.tmpdir()) && path.basename(local).startsWith('bintang-kl210-'))
    fs.rmSync(local, { recursive: true, force: true });
}
