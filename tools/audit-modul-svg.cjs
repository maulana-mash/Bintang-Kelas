// Audit bounding-box teks & validitas seluruh SVG modul belajar (Bintang Kelas v2.2.0).
// Jalankan: node tools/audit-modul-svg.cjs
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const strip = (s) =>
  s
    .replace(/^import\s*\{[^}]*\}\s*from\s*['"]\.\/[\w/-]+\.js['"];?\r?$/gm, '')
    .replace(/^export /gm, '');

const decodeXml = (s) =>
  String(s || '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

// Estimasi konservatif lebar piksel huruf Nunito/Fredoka tebal (sans-serif rounded).
function estimateTextWidth(text, fontSize, fontWeight) {
  const boldBoost = Number(fontWeight) >= 700 ? 1.07 : 1.0;
  let w = 0;
  for (const ch of text) {
    if ('ilIj!.,:;|\'"` '.includes(ch)) w += 0.30;
    else if ('frt-()[]{}'.includes(ch)) w += 0.38;
    else if ('WMm@%—–'.includes(ch)) w += 0.86;
    else if ('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.includes(ch)) w += 0.68;
    else if ('0123456789'.includes(ch)) w += 0.58;
    else if (ch.charCodeAt(0) > 127) w += 0.64;
    else w += 0.55;
  }
  return w * fontSize * boldBoost;
}

const ctx = { console };
ctx.globalThis = ctx;
for (const rel of [
  'web/js/modulVisuals220.js',
  'web/js/modulPartA220.js',
  'web/js/modulPartB220.js',
  'web/js/modulData220.js',
]) {
  const body = strip(fs.readFileSync(path.join(root, rel), 'utf8'));
  vm.runInNewContext(body, ctx, { filename: rel });
}

const dataMap = ctx.KokoModulData220 || {};
const modules = Array.isArray(dataMap) ? dataMap : Object.values(dataMap);

const badSvg = [];
const overflowHits = [];

for (const m of modules) {
  const svg = String(m.visual?.svg || '');
  if (!svg.includes('<svg')) {
    badSvg.push({ id: m.id, reason: 'NO_SVG' });
    continue;
  }
  if (/undefined|\bNaN\b|\[object /i.test(svg)) {
    const snippet = (svg.match(/.{0,24}(?:undefined|\bNaN\b|\[object ).{0,24}/i) || [''])[0];
    badSvg.push({ id: m.id, reason: 'BAD_TOKEN', snippet });
  }
  const vbMatch = svg.match(/viewBox=["']\s*([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s*["']/);
  if (!vbMatch) {
    badSvg.push({ id: m.id, reason: 'NO_VIEWBOX' });
    continue;
  }
  const vbX = Number(vbMatch[1]);
  const vbY = Number(vbMatch[2]);
  const vbW = Number(vbMatch[3]);
  const vbH = Number(vbMatch[4]);

  // Track <g transform="translate(dx, dy)"> offsets so local coords don't false-positive
  const gStack = [{ dx: 0, dy: 0 }];
  const tokens = svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>/g);
  for (const tok of tokens) {
    if (tok[0].startsWith('<g')) {
      const top = gStack[gStack.length - 1];
      const tr = (tok[1] || '').match(/translate\(\s*([\d.-]+)(?:[\s,]+([\d.-]+))?\s*\)/);
      const dx = tr ? Number(tr[1]) : 0;
      const dy = tr ? Number(tr[2] || 0) : 0;
      gStack.push({ dx: top.dx + dx, dy: top.dy + dy });
      continue;
    }
    if (tok[0] === '</g>') {
      if (gStack.length > 1) gStack.pop();
      continue;
    }
    const off = gStack[gStack.length - 1];
    const attrs = tok[2];
    const inner = tok[3];
    const x = Number((attrs.match(/\bx=["']([\d.-]+)["']/) || [0, 0])[1]) + off.dx;
    const y = Number((attrs.match(/\by=["']([\d.-]+)["']/) || [0, 0])[1]) + off.dy;
    const fsVal = Number((attrs.match(/font-size=["']([\d.]+)["']/) || [0, 12])[1]);
    const fwVal = (attrs.match(/font-weight=["']([\d]+)["']/) || [0, '700'])[1];
    const anchor = (attrs.match(/text-anchor=["'](\w+)["']/) || [0, 'start'])[1];

    // If textLength is explicitly set, browser compresses to fit — treat width as textLength
    const explicitLen = attrs.match(/textLength=["']([\d.]+)["']/);
    const segments = [];
    if (/<tspan\b/.test(inner)) {
      let curY = y;
      for (const sm of inner.matchAll(/<tspan\b([^>]*)>([\s\S]*?)<\/tspan>/g)) {
        const sa = sm[1];
        const sx = sa.match(/\bx=["']([\d.-]+)["']/);
        const sy = sa.match(/\by=["']([\d.-]+)["']/);
        const sdy = sa.match(/\bdy=["']([\d.-]+)["']/);
        if (sy) curY = Number(sy[1]) + off.dy;
        else if (sdy) curY += Number(sdy[1]);
        segments.push({
          x: sx ? Number(sx[1]) + off.dx : x,
          y: curY,
          fs: Number((sa.match(/font-size=["']([\d.]+)["']/) || [0, fsVal])[1]),
          fw: (sa.match(/font-weight=["']([\d]+)["']/) || [0, fwVal])[1],
          text: decodeXml(sm[2].replace(/<[^>]+>/g, '')),
        });
      }
    } else {
      segments.push({ x, y, fs: fsVal, fw: fwVal, text: decodeXml(inner.replace(/<[^>]+>/g, '')) });
    }

    for (const seg of segments) {
      if (!seg.text.trim()) continue;
      const w = explicitLen ? Number(explicitLen[1]) : estimateTextWidth(seg.text, seg.fs, seg.fw);
      const left = anchor === 'middle' ? seg.x - w / 2 : anchor === 'end' ? seg.x - w : seg.x;
      const right = anchor === 'middle' ? seg.x + w / 2 : anchor === 'end' ? seg.x : seg.x + w;
      if (left < vbX + 2 || right > vbX + vbW - 2 || seg.y > vbY + vbH - 1 || seg.y - seg.fs < vbY - 1) {
        overflowHits.push({
          id: m.id,
          vb: `${vbW}x${vbH}`,
          left: Math.round(left),
          right: Math.round(right),
          y: Math.round(seg.y),
          fs: seg.fs,
          text: seg.text.slice(0, 60),
        });
      }
    }
  }
}

console.log(`Modul diperiksa: ${modules.length} | SVG rusak: ${badSvg.length} | Teks meluber/terpotong: ${overflowHits.length}`);
if (badSvg.length) {
  console.log('--- BAD SVGs ---');
  for (const b of badSvg) console.log(' ', b);
}
if (overflowHits.length) {
  const unique = new Map();
  for (const h of overflowHits) {
    const k = `${h.id}|${h.text}`;
    if (!unique.has(k)) unique.set(k, h);
  }
  console.log(`--- OVERFLOW (${unique.size} unik) ---`);
  for (const h of [...unique.values()].slice(0, 80)) {
    console.log(`  ${h.id} [${h.vb}] L=${h.left} R=${h.right} y=${h.y} fs=${h.fs}: "${h.text}"`);
  }
}
if (badSvg.length || overflowHits.length) process.exitCode = 1;
