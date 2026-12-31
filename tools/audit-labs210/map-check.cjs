const path = require('node:path');
const root = path.resolve(__dirname, '../..');
require(path.join(root, 'web/js/labs210/catalog.js'));
const map = require(path.join(root, 'materi-v210/lab-question-map-210.json'));
const labs = new Map(KokoLab210.labs.map((l) => [l.id, l])),
  errors = [];
for (const [q, row] of Object.entries(map)) {
  const l = labs.get(row.id);
  if (!l) {
    errors.push([q, row.id]);
    continue;
  }
  for (const [k, v] of Object.entries(row.parameters || {})) {
    const f = l.fields.find((f) => f.key === k);
    if (
      !f ||
      (f.options
        ? !f.options.includes(v)
        : !Number.isFinite(v) ||
          v < f.min ||
          v > f.max ||
          Math.abs((v - f.min) / f.step - Math.round((v - f.min) / f.step)) > 1e-6)
    )
      errors.push([q, l.id, k, v]);
  }
}
console.log(
  'Checked',
  Object.keys(map).length,
  'mappings. Field/domain mismatches:',
  errors.length,
  errors.slice(0, 8),
);
if (errors.length) process.exitCode = 1;
