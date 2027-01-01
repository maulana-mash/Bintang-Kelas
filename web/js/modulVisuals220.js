// Pustaka Helper Visual SVG Prosedural Ringan — Bintang Kelas v2.2.0
// 100% inline SVG vektor (0 gambar raster, 0 audio/video baru), kontras tinggi >= 4,5:1, responsif viewBox.
// Ekspor: helper individu + MODUL_VISUALS_220 & globalThis.KokoModulVisuals220.

export const vis220Esc = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

export function vis220Wrap(w, h, body, bg = '#f8f9ff') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="presentation" style="max-width:100%;height:auto;display:block;font-family:Nunito,Fredoka,system-ui,sans-serif"><rect width="${w}" height="${h}" rx="16" fill="${bg}" stroke="#dbe4ff" stroke-width="1.5"/>${body}</svg>`;
}

export function vis220WrapLines(text, maxChars = 48, maxLines = 3) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const words = clean.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if ((cur + ' ' + w).length <= maxChars) {
      cur += ' ' + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  if (lines.length <= maxLines) return lines;
  const trimmed = lines.slice(0, maxLines);
  const last = trimmed[maxLines - 1];
  trimmed[maxLines - 1] = last.length > maxChars - 1 ? last.slice(0, Math.max(1, maxChars - 1)) + '…' : last;
  return trimmed;
}

export function vis220Header(title, w = 640, subtitle = '') {
  const t = String(title ?? '').trim();
  const maxW = w - 36;
  const fs = t.length > 80 ? 11.2 : t.length > 68 ? 12.2 : t.length > 56 ? 13.5 : 15.5;
  const est = t.length * fs * 0.62;
  let headEl = '';
  if (est > maxW && t.length > 48) {
    const lines = vis220WrapLines(t, Math.max(38, Math.floor(maxW / (12.2 * 0.62))), 2);
    headEl = `<text x="${w / 2}" y="19" text-anchor="middle" font-size="12.2" font-weight="900" fill="#1e1b4b">${lines.map((ln, i) => `<tspan x="${w / 2}" dy="${i === 0 ? 0 : 14}">${vis220Esc(ln)}</tspan>`).join('')}</text>`;
  } else {
    headEl = `<text x="${w / 2}" y="28" text-anchor="middle" font-size="${fs}" font-weight="900" fill="#1e1b4b">${vis220Esc(t)}</text>`;
  }
  const sub = subtitle
    ? `<text x="${w / 2}" y="46" text-anchor="middle" font-size="${subtitle.length > 84 ? 10 : 11.5}" font-weight="700" fill="#475569">${vis220Esc(subtitle)}</text>`
    : '';
  return headEl + sub;
}

export function vis220Footer(text, y, w = 640, bg = '#e0e7ff', fg = '#1e1b4b') {
  const t = String(text ?? '').replace(/\s+/g, ' ').trim();
  const pillW = w - 40;
  const singleFs = t.length > 96 ? 9.8 : t.length > 84 ? 10.6 : t.length > 72 ? 11.3 : 12;
  const estSingle = t.length * singleFs * 0.62;
  if (estSingle <= pillW - 22) {
    return `<rect x="20" y="${y}" width="${pillW}" height="32" rx="10" fill="${bg}"/><text x="${w / 2}" y="${y + 20}" text-anchor="middle" font-size="${singleFs}" font-weight="800" fill="${fg}">${vis220Esc(t)}</text>`;
  }
  const lines = vis220WrapLines(t, Math.floor((pillW - 24) / (9.8 * 0.60)), 2);
  const pillH = 34;
  return `<rect x="20" y="${y}" width="${pillW}" height="${pillH}" rx="10" fill="${bg}"/><text x="${w / 2}" y="${y + 14}" text-anchor="middle" font-size="9.8" font-weight="800" fill="${fg}">${lines.map((ln, i) => `<tspan x="${w / 2}" dy="${i === 0 ? 0 : 12.5}">${vis220Esc(ln)}</tspan>`).join('')}</text>`;
}

// 1. Balok Rasio & Perbandingan
export function vis220RatioBars(title, rows, footer = '') {
  // rows: [{ label, count, color, stroke, unitText }]
  const maxC = Math.max(...rows.map((r) => r.count), 1);
  const startX = 148;
  const maxW = 360;
  const gap = 6;
  const boxW = Math.min(58, Math.floor((maxW - gap * (maxC - 1)) / maxC));
  const body = rows
    .map((r, ri) => {
      const y = 62 + ri * 54;
      const boxes = Array.from({ length: r.count }, (_, bi) => {
        const bx = startX + bi * (boxW + gap);
        return `<rect x="${bx}" y="${y}" width="${boxW}" height="38" rx="8" fill="${r.color}" stroke="${r.stroke || '#1e1b4b'}" stroke-width="2"/><text x="${bx + boxW / 2}" y="${y + 24}" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">${vis220Esc(r.unitText || '1')}</text>`;
      }).join('');
      const endX = startX + r.count * (boxW + gap) + 8;
      return `<text x="136" y="${y + 24}" text-anchor="end" font-size="13.5" font-weight="800" fill="#1e1b4b">${vis220Esc(r.label)}</text>${boxes}<text x="${endX}" y="${y + 24}" font-size="13" font-weight="800" fill="#334155">${vis220Esc(r.totalLabel || `${r.count} bagian`)}</text>`;
    })
    .join('');
  const h = 76 + rows.length * 54 + (footer ? 42 : 8);
  const foot = footer ? vis220Footer(footer, h - 42) : '';
  return vis220Wrap(640, h, vis220Header(title) + body + foot);
}

// 2. Peta Skala & Denah
export function vis220ScaleMap(title = 'Peta Skala 1 : 50.000', scaleLabel = '1 : 50.000', cmDist = 4, realDist = '2 km') {
  const grid = Array.from({ length: 11 }, (_, i) => {
    const x = 40 + i * 56;
    return `<line x1="${x}" y1="54" x2="${x}" y2="210" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>`;
  }).join('') +
    Array.from({ length: 4 }, (_, i) => {
      const y = 54 + i * 52;
      return `<line x1="40" y1="${y}" x2="600" y2="${y}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>`;
    }).join('');
  const body = `
    <rect x="40" y="54" width="560" height="156" rx="12" fill="#ecfeff" stroke="#0e7490" stroke-width="2"/>
    ${grid}
    <path d="M96 168 Q220 120 320 132 T528 96" fill="none" stroke="#0284c7" stroke-width="4" stroke-dasharray="9 6"/>
    <circle cx="96" cy="168" r="11" fill="#dc2626" stroke="#ffffff" stroke-width="3"/>
    <text x="96" y="195" text-anchor="middle" font-size="12.5" font-weight="900" fill="#7f1d1d">Kota A (Rumah)</text>
    <circle cx="528" cy="96" r="11" fill="#15803d" stroke="#ffffff" stroke-width="3"/>
    <text x="528" y="80" text-anchor="middle" font-size="12.5" font-weight="900" fill="#14532d">Kota B (Taman)</text>
    <rect x="218" y="106" width="204" height="32" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="320" y="127" text-anchor="middle" font-size="13" font-weight="900" fill="#0c4a6e">Jarak Peta = ${vis220Esc(cmDist)} cm</text>
    <rect x="52" y="64" width="142" height="28" rx="8" fill="#1e1b4b"/>
    <text x="123" y="83" text-anchor="middle" font-size="12.5" font-weight="900" fill="#ffffff">Skala ${vis220Esc(scaleLabel)}</text>
    <line x1="96" y1="226" x2="320" y2="226" stroke="#1e1b4b" stroke-width="3"/>
    <line x1="96" y1="219" x2="96" y2="233" stroke="#1e1b4b" stroke-width="3"/>
    <line x1="152" y1="221" x2="152" y2="231" stroke="#1e1b4b" stroke-width="2"/>
    <line x1="208" y1="221" x2="208" y2="231" stroke="#1e1b4b" stroke-width="2"/>
    <line x1="264" y1="221" x2="264" y2="231" stroke="#1e1b4b" stroke-width="2"/>
    <line x1="320" y1="219" x2="320" y2="233" stroke="#1e1b4b" stroke-width="3"/>
    <text x="96" y="246" text-anchor="middle" font-size="11" font-weight="800" fill="#1e1b4b">0 cm</text>
    <text x="320" y="246" text-anchor="middle" font-size="11" font-weight="800" fill="#1e1b4b">${vis220Esc(cmDist)} cm</text>
    <rect x="352" y="216" width="248" height="32" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
    <text x="476" y="237" text-anchor="middle" font-size="13" font-weight="900" fill="#14532d">Jarak Sebenarnya = ${vis220Esc(realDist)}</text>
  `;
  return vis220Wrap(640, 264, vis220Header(title) + body);
}

// 3. Diagram Batang & Garis Statistika
export function vis220BarLineChart(title, items, meanVal = null, footer = '') {
  // items: [{ label, val, color? }]
  const maxV = Math.max(...items.map((d) => d.val), 10);
  const ceilMax = Math.ceil(maxV / 10) * 10 || 10;
  const chartX = 64;
  const chartY = 56;
  const chartW = 532;
  const chartH = 144;
  const step = chartW / items.length;
  const bw = Math.min(54, Math.floor(step * 0.54));
  const palette = ['#4f46e5', '#0891b2', '#059669', '#d97706', '#e11d48', '#7c3aed'];
  const yTicks = [0, 0.25, 0.5, 0.75, 1]
    .map((f) => {
      const y = chartY + chartH - f * chartH;
      const v = Math.round(ceilMax * f);
      return `<line x1="${chartX}" y1="${y}" x2="${chartX + chartW}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/><text x="${chartX - 8}" y="${y + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#475569">${v}</text>`;
    })
    .join('');
  const pts = [];
  const bars = items
    .map((d, i) => {
      const cx = chartX + step * i + step / 2;
      const bh = (d.val / ceilMax) * chartH;
      const y = chartY + chartH - bh;
      pts.push(`${cx.toFixed(1)},${y.toFixed(1)}`);
      const col = d.color || palette[i % palette.length];
      return `<rect x="${cx - bw / 2}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="${col}" fill-opacity="0.88"/><text x="${cx}" y="${y - 6}" text-anchor="middle" font-size="12" font-weight="900" fill="#1e1b4b">${vis220Esc(d.val)}</text><text x="${cx}" y="${chartY + chartH + 18}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${vis220Esc(d.label)}</text>`;
    })
    .join('');
  const poly = `<polyline points="${pts.join(' ')}" fill="none" stroke="#1e1b4b" stroke-width="2.5" stroke-linejoin="round"/>` +
    pts
      .map((p) => {
        const [x, y] = p.split(',');
        return `<circle cx="${x}" cy="${y}" r="4.5" fill="#ffffff" stroke="#1e1b4b" stroke-width="2.5"/>`;
      })
      .join('');
  const meanLine =
    meanVal !== null
      ? (() => {
          const my = chartY + chartH - (meanVal / ceilMax) * chartH;
          return `<line x1="${chartX}" y1="${my}" x2="${chartX + chartW}" y2="${my}" stroke="#be123c" stroke-width="2.2" stroke-dasharray="6 4"/><rect x="${chartX + chartW - 118}" y="${my - 22}" width="116" height="20" rx="6" fill="#be123c"/><text x="${chartX + chartW - 60}" y="${my - 8}" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">Mean = ${vis220Esc(meanVal)}</text>`;
        })()
      : '';
  const axes = `<line x1="${chartX}" y1="${chartY}" x2="${chartX}" y2="${chartY + chartH}" stroke="#334155" stroke-width="2"/><line x1="${chartX}" y1="${chartY + chartH}" x2="${chartX + chartW}" y2="${chartY + chartH}" stroke="#334155" stroke-width="2"/>`;
  const foot = footer ? vis220Footer(footer, 232) : '';
  return vis220Wrap(640, footer ? 274 : 234, vis220Header(title) + yTicks + bars + poly + meanLine + axes + foot);
}

// 4. Peluang: Dadu, Koin & Diagram Pohon
export function vis220ProbTree(title = 'Ruang Sampel: 1 Koin dan 1 Dadu') {
  const pips = [
    [120, 108],
    [104, 92],
    [136, 124],
    [136, 92],
    [104, 124],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#1e1b4b"/>`)
    .join('');
  const body = `
    <rect x="24" y="54" width="192" height="162" rx="14" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
    <text x="120" y="74" text-anchor="middle" font-size="13" font-weight="900" fill="#312e81">Dadu 6 Sisi</text>
    <rect x="86" y="80" width="68" height="68" rx="12" fill="#ffffff" stroke="#1e1b4b" stroke-width="3"/>
    ${pips}
    <text x="120" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#1e1b4b">S = {1, 2, 3, 4, 5, 6}</text>
    <text x="120" y="186" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4338ca">n(S) = 6 · P(genap) = 3/6 = 1/2</text>
    <text x="120" y="204" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Koin: S = {A, G} → n(S) = 2</text>

    <rect x="230" y="54" width="386" height="162" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <text x="423" y="74" text-anchor="middle" font-size="13" font-weight="900" fill="#78350f">Diagram Pohon 2 Koin (A = Angka, G = Gambar)</text>
    <circle cx="272" cy="142" r="18" fill="#d97706"/>
    <text x="272" y="147" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">Mulai</text>
    <line x1="290" y1="134" x2="360" y2="104" stroke="#78350f" stroke-width="2.5"/>
    <line x1="290" y1="150" x2="360" y2="180" stroke="#78350f" stroke-width="2.5"/>
    <circle cx="378" cy="104" r="16" fill="#0284c7"/>
    <text x="378" y="109" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">A</text>
    <circle cx="378" cy="180" r="16" fill="#059669"/>
    <text x="378" y="185" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">G</text>
    <line x1="394" y1="98" x2="462" y2="88" stroke="#0284c7" stroke-width="2.2"/>
    <line x1="394" y1="110" x2="462" y2="120" stroke="#0284c7" stroke-width="2.2"/>
    <line x1="394" y1="174" x2="462" y2="164" stroke="#059669" stroke-width="2.2"/>
    <line x1="394" y1="186" x2="462" y2="196" stroke="#059669" stroke-width="2.2"/>
    <rect x="466" y="76" width="132" height="24" rx="7" fill="#e0f2fe"/><text x="532" y="92" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">A → (A, A)</text>
    <rect x="466" y="108" width="132" height="24" rx="7" fill="#e0f2fe"/><text x="532" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">G → (A, G)</text>
    <rect x="466" y="152" width="132" height="24" rx="7" fill="#dcfce7"/><text x="532" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">A → (G, A)</text>
    <rect x="466" y="184" width="132" height="24" rx="7" fill="#dcfce7"/><text x="532" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">G → (G, G)</text>
  `;
  return vis220Wrap(
    640,
    264,
    vis220Header(title) + body + vis220Footer('P(A) = n(A) ÷ n(S) · Nilai peluang selalu di antara 0 (mustahil) dan 1 (pasti)', 224),
  );
}

// 5. Batang Pecahan Senilai
export function vis220FractionBars(title, rows, footer = '') {
  // rows: [{ num, den, color, label }]
  const bx = 110;
  const bw = 420;
  const body = rows
    .map((r, ri) => {
      const y = 56 + ri * 46;
      const segW = bw / r.den;
      const segs = Array.from({ length: r.den }, (_, i) => {
        const fill = i < r.num ? r.color : '#f1f5f9';
        const fg = i < r.num ? '#ffffff' : '#64748b';
        return `<rect x="${bx + i * segW}" y="${y}" width="${segW}" height="32" fill="${fill}" stroke="#1e293b" stroke-width="1.6"/><text x="${bx + i * segW + segW / 2}" y="${y + 21}" text-anchor="middle" font-size="${r.den > 8 ? 10 : 12}" font-weight="800" fill="${fg}">1/${r.den}</text>`;
      }).join('');
      return `<text x="98" y="${y + 21}" text-anchor="end" font-size="14" font-weight="900" fill="#1e1b4b">${vis220Esc(r.label || `${r.num}/${r.den}`)}</text>${segs}<text x="${bx + bw + 12}" y="${y + 21}" font-size="12.5" font-weight="800" fill="#334155">= ${vis220Esc(r.eq || `${Math.round((r.num / r.den) * 100)}%`)}</text>`;
    })
    .join('');
  const h = 68 + rows.length * 46 + (footer ? 42 : 8);
  return vis220Wrap(640, h, vis220Header(title) + body + (footer ? vis220Footer(footer, h - 42) : ''));
}

// 6. Blok Nilai Tempat (Cacah atau Desimal)
export function vis220PlaceValue(title, cols, footer = '') {
  // cols: [{ place, digit, value, bg, accent }] (juga mendukung alias label/val/sub/color)
  const bgs = ['#eef2ff', '#ecfdf5', '#fffbeb', '#fff1f2', '#ecfeff'];
  const accs = ['#4338ca', '#0f766e', '#d97706', '#be123c', '#0e7490'];
  const n = cols.length;
  const gap = 10;
  const pad = 22;
  const cw = Math.floor((640 - pad * 2 - gap * (n - 1)) / n);
  const body = cols
    .map((c, i) => {
      const x = pad + i * (cw + gap);
      const bg = c.bg || bgs[i % bgs.length];
      const accent = c.accent || c.color || accs[i % accs.length];
      const place = c.place || c.label || '';
      const digit = c.digit ?? c.val ?? '';
      const value = c.value || c.sub || '';
      return `<rect x="${x}" y="54" width="${cw}" height="114" rx="12" fill="${bg}" stroke="${accent}" stroke-width="2"/>
        <rect x="${x + 6}" y="62" width="${cw - 12}" height="24" rx="8" fill="${accent}"/>
        <text x="${x + cw / 2}" y="78" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">${vis220Esc(place)}</text>
        <text x="${x + cw / 2}" y="124" text-anchor="middle" font-size="30" font-weight="900" fill="#0f172a">${vis220Esc(digit)}</text>
        <text x="${x + cw / 2}" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">${vis220Esc(value)}</text>`;
    })
    .join('');
  return vis220Wrap(640, footer ? 220 : 182, vis220Header(title) + body + (footer ? vis220Footer(footer, 178) : ''));
}

// 7. Grid 10x10 Persen & Konversi
export function vis220PercentGrid(title, filled = 35, label = '35% = 35/100 = 7/20 = 0,35') {
  const gx = 36;
  const gy = 54;
  const cell = 16;
  let cells = '';
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      const idx = r * 10 + c;
      const on = idx < filled;
      cells += `<rect x="${gx + c * cell}" y="${gy + r * cell}" width="${cell - 2}" height="${cell - 2}" rx="2.5" fill="${on ? '#0d9488' : '#e2e8f0'}"/>`;
    }
  }
  const body = `${cells}
    <rect x="224" y="56" width="388" height="156" rx="14" fill="#f0fdfa" stroke="#0f766e" stroke-width="2"/>
    <text x="418" y="84" text-anchor="middle" font-size="15" font-weight="900" fill="#134e4a">${vis220Esc(filled)} kotak berwarna dari 100 kotak</text>
    <rect x="246" y="100" width="104" height="46" rx="10" fill="#0d9488"/><text x="298" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="#ccfbf1">Persen</text><text x="298" y="137" text-anchor="middle" font-size="16" font-weight="900" fill="#ffffff">${vis220Esc(filled)}%</text>
    <text x="364" y="129" text-anchor="middle" font-size="18" font-weight="900" fill="#0f766e">=</text>
    <rect x="378" y="100" width="104" height="46" rx="10" fill="#4f46e5"/><text x="430" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="#e0e7ff">Desimal</text><text x="430" y="137" text-anchor="middle" font-size="16" font-weight="900" fill="#ffffff">0,${String(filled).padStart(2, '0')}</text>
    <text x="496" y="129" text-anchor="middle" font-size="18" font-weight="900" fill="#0f766e">=</text>
    <rect x="510" y="100" width="84" height="46" rx="10" fill="#d97706"/><text x="552" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="#fef3c7">Pecahan</text><text x="552" y="137" text-anchor="middle" font-size="15" font-weight="900" fill="#ffffff">${vis220Esc(filled)}/100</text>
    <text x="418" y="176" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">${vis220Esc(label)}</text>
    <text x="418" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">Persen (%) selalu berarti "per seratus" (÷ 100)</text>
  `;
  return vis220Wrap(640, 232, vis220Header(title) + body);
}

// 8. Pohon Faktor FPB & KPK
export function vis220FactorTree(title = 'Pohon Faktor Prima: 24 dan 36') {
  const node = (x, y, txt, prime = false) =>
    `<circle cx="${x}" cy="${y}" r="18" fill="${prime ? '#059669' : '#e0e7ff'}" stroke="${prime ? '#065f46' : '#4338ca'}" stroke-width="2.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13.5" font-weight="900" fill="${prime ? '#ffffff' : '#1e1b4b'}">${vis220Esc(txt)}</text>`;
  const body = `
    <rect x="20" y="52" width="286" height="174" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="163" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#1e1b4b">24 = 2³ × 3</text>
    <line x1="150" y1="98" x2="104" y2="128" stroke="#64748b" stroke-width="2"/><line x1="176" y1="98" x2="216" y2="128" stroke="#64748b" stroke-width="2"/>
    <line x1="204" y1="146" x2="164" y2="176" stroke="#64748b" stroke-width="2"/><line x1="228" y1="146" x2="258" y2="176" stroke="#64748b" stroke-width="2"/>
    <line x1="248" y1="192" x2="226" y2="210" stroke="#64748b" stroke-width="2"/><line x1="268" y1="192" x2="284" y2="210" stroke="#64748b" stroke-width="2"/>
    ${node(163, 96, '24', false)}
    ${node(100, 136, '2', true)}${node(216, 136, '12', false)}
    ${node(160, 182, '2', true)}${node(258, 182, '6', false)}
    <text x="72" y="210" font-size="11.5" font-weight="800" fill="#065f46">Lingkaran hijau = prima</text>
    <text x="256" y="218" text-anchor="middle" font-size="11.5" font-weight="900" fill="#065f46">2 × 3</text>

    <rect x="322" y="52" width="298" height="174" rx="14" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
    <text x="471" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#713f12">36 = 2² × 3² → Aturan Cepat</text>
    <rect x="340" y="88" width="262" height="54" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
    <text x="471" y="108" text-anchor="middle" font-size="12.5" font-weight="900" fill="#14532d">FPB (Bagi Sama Rata)</text>
    <text x="471" y="129" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">Faktor SAMA, pangkat KECIL = 2² × 3 = 12</text>
    <rect x="340" y="154" width="262" height="54" rx="10" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.5"/>
    <text x="471" y="174" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1e1b4b">KPK (Bertemu Bersama Lagi)</text>
    <text x="471" y="195" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">SEMUA faktor, pangkat BESAR = 2³ × 3² = 72</text>
  `;
  return vis220Wrap(640, 240, vis220Header(title) + body);
}

// 9. Pola & Barisan Bilangan
export function vis220NumberPattern(title, terms, jumpLabel, footer = '') {
  const n = terms.length;
  const startX = 48;
  const span = 544;
  const step = span / Math.max(n - 1, 1);
  let arcs = '';
  for (let i = 0; i < n - 1; i++) {
    const x1 = startX + i * step;
    const x2 = startX + (i + 1) * step;
    const mx = (x1 + x2) / 2;
    arcs += `<path d="M${x1 + 16} 94 Q${mx} 52 ${x2 - 16} 94" fill="none" stroke="#0d9488" stroke-width="2.5"/><text x="${mx}" y="68" text-anchor="middle" font-size="12" font-weight="900" fill="#0f766e">${vis220Esc(jumpLabel)}</text>`;
  }
  const nodes = terms
    .map((t, i) => {
      const cx = startX + i * step;
      const isQ = String(t).includes('?');
      return `<circle cx="${cx}" cy="116" r="24" fill="${isQ ? '#fef3c7' : '#4f46e5'}" stroke="${isQ ? '#d97706' : '#312e81'}" stroke-width="2.5"/><text x="${cx}" y="122" text-anchor="middle" font-size="16" font-weight="900" fill="${isQ ? '#92400e' : '#ffffff'}">${vis220Esc(t)}</text><text x="${cx}" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">U${i + 1}</text>`;
    })
    .join('');
  return vis220Wrap(640, footer ? 214 : 176, vis220Header(title) + arcs + nodes + (footer ? vis220Footer(footer, 172) : ''));
}

// 10. Tangga Satuan (Panjang / Berat)
export function vis220UnitStairs(title, units, downLabel = 'Turun 1 tangga = × 10', upLabel = 'Naik 1 tangga = ÷ 10') {
  const n = units.length;
  const stepW = 72;
  const stepH = 22;
  const ox = 64;
  const oy = 56;
  const stairs = units
    .map((u, i) => {
      const x = ox + i * stepW;
      const y = oy + i * stepH;
      return `<rect x="${x}" y="${y}" width="${stepW + 6}" height="24" rx="6" fill="${i % 2 === 0 ? '#4f46e5' : '#0284c7'}"/><text x="${x + (stepW + 6) / 2}" y="${y + 16}" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">${vis220Esc(u)}</text>`;
    })
    .join('');
  const arrows = `
    <path d="M180 58 L548 164" stroke="#15803d" stroke-width="3" stroke-dasharray="6 4"/>
    <rect x="334" y="64" width="244" height="28" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
    <text x="456" y="83" text-anchor="middle" font-size="12" font-weight="900" fill="#14532d">↘ ${vis220Esc(downLabel)}</text>
    <rect x="44" y="182" width="244" height="28" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.5"/>
    <text x="166" y="201" text-anchor="middle" font-size="12" font-weight="900" fill="#991b1b">↖ ${vis220Esc(upLabel)}</text>
  `;
  return vis220Wrap(640, 232, vis220Header(title) + stairs + arrows);
}

// 11. Segitiga Rumus Serbaguna (JKW, ρ=m/V, V=I×R, W=F×s)
export function vis220TriangleFormula(title, top, left, right, formulas, footer = '') {
  const fCards = formulas
    .map((f, i) => {
      const y = 60 + i * 48;
      return `<rect x="292" y="${y}" width="322" height="38" rx="10" fill="#ffffff" stroke="#c7d2fe" stroke-width="2"/><text x="308" y="${y + 24}" font-size="13" font-weight="900" fill="#1e1b4b">${vis220Esc(f)}</text>`;
    })
    .join('');
  const tri = `
    <polygon points="146,56 44,202 248,202" fill="#eef2ff" stroke="#4338ca" stroke-width="3" stroke-linejoin="round"/>
    <line x1="89" y1="138" x2="203" y2="138" stroke="#4338ca" stroke-width="2.5"/>
    <line x1="146" y1="138" x2="146" y2="202" stroke="#4338ca" stroke-width="2.5"/>
    <text x="146" y="114" text-anchor="middle" font-size="24" font-weight="900" fill="#1e1b4b">${vis220Esc(top)}</text>
    <text x="108" y="182" text-anchor="middle" font-size="22" font-weight="900" fill="#0f766e">${vis220Esc(left)}</text>
    <text x="184" y="182" text-anchor="middle" font-size="22" font-weight="900" fill="#b45309">${vis220Esc(right)}</text>
    <text x="146" y="178" text-anchor="middle" font-size="14" font-weight="900" fill="#4338ca">×</text>
  `;
  return vis220Wrap(640, footer ? 256 : 220, vis220Header(title) + tri + fCards + (footer ? vis220Footer(footer, 214) : ''));
}

// 12. Jenis-Jenis Sudut
export function vis220Angles(title = 'Empat Jenis Sudut Utama') {
  const cards = [
    { x: 20, name: 'Sudut Lancip', deg: '0° < θ < 90°', col: '#0284c7', bg: '#e0f2fe', d: 'M52 152 L130 152 M52 152 L114 96', arc: 'M84 152 A32 32 0 0 0 76 130' },
    { x: 174, name: 'Sudut Siku-Siku', deg: 'Tepat 90°', col: '#059669', bg: '#dcfce7', d: 'M206 152 L284 152 M206 152 L206 86', arc: 'M206 132 L226 132 L226 152' },
    { x: 328, name: 'Sudut Tumpul', deg: '90° < θ < 180°', col: '#d97706', bg: '#fef3c7', d: 'M398 152 L456 152 M398 152 L352 98', arc: 'M426 152 A28 28 0 0 0 380 130' },
    { x: 482, name: 'Sudut Lurus', deg: 'Tepat 180°', col: '#7c3aed', bg: '#f3e8ff', d: 'M498 142 L606 142', arc: 'M530 142 A22 22 0 0 1 574 142' },
  ];
  const body = cards
    .map(
      (c) => `<rect x="${c.x}" y="54" width="142" height="148" rx="14" fill="${c.bg}" stroke="${c.col}" stroke-width="2"/>
      <path d="${c.d}" fill="none" stroke="#1e1b4b" stroke-width="3.5" stroke-linecap="round"/>
      <path d="${c.arc}" fill="none" stroke="${c.col}" stroke-width="2.5"/>
      <text x="${c.x + 71}" y="176" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1e1b4b">${c.name}</text>
      <text x="${c.x + 71}" y="193" text-anchor="middle" font-size="11.5" font-weight="800" fill="${c.col}">${c.deg}</text>`,
    )
    .join('');
  return vis220Wrap(640, 218, vis220Header(title) + body);
}

// 13. Bangun Datar (Keliling vs Luas / Bangun Dasar)
export function vis220Shapes2D(title = 'Keliling (Tepi) vs Luas (Daerah Dalam)', mode = 'area') {
  if (mode === 'basic') {
    const body = `
      <rect x="24" y="54" width="184" height="144" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <circle cx="116" cy="116" r="38" fill="#4f46e5" fill-opacity="0.2" stroke="#4f46e5" stroke-width="4"/>
      <text x="116" y="174" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1e1b4b">Lingkaran</text>
      <text x="116" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">1 sisi lengkung, 0 sudut</text>

      <rect x="228" y="54" width="184" height="144" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <polygon points="320,76 274,150 366,150" fill="#059669" fill-opacity="0.2" stroke="#059669" stroke-width="4" stroke-linejoin="round"/>
      <text x="320" y="174" text-anchor="middle" font-size="13.5" font-weight="900" fill="#14532d">Segitiga</text>
      <text x="320" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">3 sisi lurus, 3 titik sudut</text>

      <rect x="432" y="54" width="184" height="144" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <rect x="478" y="84" width="92" height="64" rx="4" fill="#d97706" fill-opacity="0.2" stroke="#d97706" stroke-width="4"/>
      <text x="524" y="174" text-anchor="middle" font-size="13.5" font-weight="900" fill="#78350f">Segiempat</text>
      <text x="524" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">4 sisi lurus, 4 titik sudut</text>
    `;
    return vis220Wrap(640, 214, vis220Header(title) + body);
  }
  const body = `
    <rect x="24" y="54" width="186" height="150" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
    <polygon points="117,74 58,154 176,154" fill="#818cf8" fill-opacity="0.25" stroke="#4338ca" stroke-width="3"/>
    <line x1="117" y1="74" x2="117" y2="154" stroke="#be123c" stroke-width="2.2" stroke-dasharray="4 3"/>
    <text x="128" y="120" font-size="12" font-weight="900" fill="#be123c">t</text>
    <text x="117" y="170" text-anchor="middle" font-size="12" font-weight="900" fill="#1e1b4b">alas (a)</text>
    <text x="117" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">L = ½ × a × t</text>

    <rect x="226" y="54" width="188" height="150" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <polygon points="274,84 366,84 390,152 250,152" fill="#34d399" fill-opacity="0.25" stroke="#047857" stroke-width="3"/>
    <line x1="274" y1="84" x2="274" y2="152" stroke="#be123c" stroke-width="2.2" stroke-dasharray="4 3"/>
    <text x="320" y="78" text-anchor="middle" font-size="11.5" font-weight="900" fill="#14532d">a</text>
    <text x="320" y="168" text-anchor="middle" font-size="11.5" font-weight="900" fill="#14532d">b (sejajar a)</text>
    <text x="284" y="124" font-size="12" font-weight="900" fill="#be123c">t</text>
    <text x="320" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">L = ½ × (a + b) × t</text>

    <rect x="430" y="54" width="186" height="150" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <circle cx="523" cy="118" r="42" fill="#fbbf24" fill-opacity="0.25" stroke="#b45309" stroke-width="3"/>
    <line x1="523" y1="118" x2="565" y2="118" stroke="#be123c" stroke-width="2.5"/>
    <circle cx="523" cy="118" r="3.5" fill="#1e1b4b"/>
    <text x="544" y="112" text-anchor="middle" font-size="12" font-weight="900" fill="#be123c">r</text>
    <text x="523" y="176" text-anchor="middle" font-size="11.5" font-weight="800" fill="#78350f">K = 2πr · L = πr²</text>
    <text x="523" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">π ≈ 22/7 atau 3,14</text>
  `;
  return vis220Wrap(640, 220, vis220Header(title) + body);
}

// 14. Bangun Ruang 3D
export function vis220Solids3D(title = 'Bangun Ruang & Rumus Volume', mode = 'poly') {
  if (mode === 'curved') {
    const body = `
      <rect x="22" y="54" width="188" height="154" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <ellipse cx="116" cy="84" rx="38" ry="12" fill="#38bdf8" fill-opacity="0.35" stroke="#0369a1" stroke-width="2.5"/>
      <line x1="78" y1="84" x2="78" y2="148" stroke="#0369a1" stroke-width="2.5"/>
      <line x1="154" y1="84" x2="154" y2="148" stroke="#0369a1" stroke-width="2.5"/>
      <ellipse cx="116" cy="148" rx="38" ry="12" fill="#38bdf8" fill-opacity="0.2" stroke="#0369a1" stroke-width="2.5"/>
      <text x="116" y="180" text-anchor="middle" font-size="13" font-weight="900" fill="#0c4a6e">Tabung</text>
      <text x="116" y="197" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">V = π × r² × t</text>

      <rect x="226" y="54" width="188" height="154" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <polygon points="320,72 280,148 360,148" fill="#fbbf24" fill-opacity="0.3" stroke="#b45309" stroke-width="2.5"/>
      <ellipse cx="320" cy="148" rx="40" ry="11" fill="#fbbf24" fill-opacity="0.35" stroke="#b45309" stroke-width="2.5"/>
      <text x="320" y="180" text-anchor="middle" font-size="13" font-weight="900" fill="#78350f">Kerucut</text>
      <text x="320" y="197" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">V = ⅓ × π × r² × t</text>

      <rect x="430" y="54" width="188" height="154" rx="14" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="524" cy="116" r="40" fill="#a78bfa" fill-opacity="0.28" stroke="#6d28d9" stroke-width="2.5"/>
      <ellipse cx="524" cy="116" rx="40" ry="13" fill="none" stroke="#6d28d9" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="524" y="180" text-anchor="middle" font-size="13" font-weight="900" fill="#4c1d95">Bola</text>
      <text x="524" y="197" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">V = 4/3 × π × r³</text>
    `;
    return vis220Wrap(640, 224, vis220Header(title) + body);
  }
  const body = `
    <rect x="22" y="54" width="188" height="154" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
    <polygon points="82,92 134,92 152,76 100,76" fill="#a5b4fc" stroke="#312e81" stroke-width="2"/>
    <rect x="82" y="92" width="52" height="52" fill="#818cf8" fill-opacity="0.45" stroke="#312e81" stroke-width="2"/>
    <polygon points="134,92 152,76 152,128 134,144" fill="#6366f1" fill-opacity="0.55" stroke="#312e81" stroke-width="2"/>
    <text x="116" y="176" text-anchor="middle" font-size="13" font-weight="900" fill="#1e1b4b">Kubus (6 sisi sama)</text>
    <text x="116" y="194" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4338ca">V = s³ · LP = 6 × s²</text>

    <rect x="226" y="54" width="188" height="154" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <polygon points="266,98 346,98 368,80 288,80" fill="#6ee7b7" stroke="#065f46" stroke-width="2"/>
    <rect x="266" y="98" width="80" height="46" fill="#34d399" fill-opacity="0.45" stroke="#065f46" stroke-width="2"/>
    <polygon points="346,98 368,80 368,126 346,144" fill="#10b981" fill-opacity="0.55" stroke="#065f46" stroke-width="2"/>
    <text x="320" y="176" text-anchor="middle" font-size="13" font-weight="900" fill="#14532d">Balok (p × l × t)</text>
    <text x="320" y="194" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">V = p × l × t</text>

    <rect x="430" y="54" width="188" height="154" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <polygon points="524,74 476,142 544,142" fill="#fcd34d" fill-opacity="0.5" stroke="#92400e" stroke-width="2"/>
    <polygon points="524,74 544,142 572,126" fill="#f59e0b" fill-opacity="0.5" stroke="#92400e" stroke-width="2"/>
    <text x="524" y="176" text-anchor="middle" font-size="13" font-weight="900" fill="#78350f">Limas (1 puncak)</text>
    <text x="524" y="194" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">V = ⅓ × L_alas × t</text>
  `;
  return vis220Wrap(640, 224, vis220Header(title) + body);
}

// 15. Garis Bilangan Bulat
export function vis220NumberLine(title = 'Garis Bilangan Bulat: −3 + 7 = +4', start = -3, jump = 7) {
  const min = -6;
  const max = 6;
  const xOf = (v) => 56 + ((v - min) / (max - min)) * 528;
  const ticks = Array.from({ length: max - min + 1 }, (_, i) => {
    const v = min + i;
    const x = xOf(v);
    const col = v < 0 ? '#be123c' : v > 0 ? '#047857' : '#1e1b4b';
    return `<line x1="${x}" y1="124" x2="${x}" y2="140" stroke="${col}" stroke-width="${v === 0 ? 3 : 2}"/><text x="${x}" y="158" text-anchor="middle" font-size="12.5" font-weight="900" fill="${col}">${v < 0 ? '−' + Math.abs(v) : v}</text>`;
  }).join('');
  const sx = xOf(start);
  const ex = xOf(start + jump);
  const mx = (sx + ex) / 2;
  const body = `
    <line x1="36" y1="132" x2="604" y2="132" stroke="#1e293b" stroke-width="3"/>
    <polygon points="36,132 46,126 46,138" fill="#1e293b"/>
    <polygon points="604,132 594,126 594,138" fill="#1e293b"/>
    ${ticks}
    <path d="M${sx} 122 Q${mx} 52 ${ex} 122" fill="none" stroke="#4f46e5" stroke-width="3.5"/>
    <circle cx="${sx}" cy="132" r="6" fill="#be123c"/>
    <circle cx="${ex}" cy="132" r="7" fill="#059669" stroke="#ffffff" stroke-width="2"/>
    <rect x="${mx - 58}" y="58" width="116" height="24" rx="8" fill="#4f46e5"/>
    <text x="${mx}" y="74" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">${jump >= 0 ? 'Maju +' + jump : 'Mundur ' + jump}</text>
  `;
  return vis220Wrap(
    640,
    218,
    vis220Header(title) + body + vis220Footer('Makin ke kanan bilangan makin BESAR · Makin ke kiri bilangan makin KECIL', 176),
  );
}

// 16. Timbangan Aljabar / PLSV
export function vis220BalanceScale(title = 'Timbangan PLSV: 2x + 3 = 11', left = '2x + 3', right = '11', step = 'Kurangi 3 di kedua ruas → 2x = 8 → x = 4') {
  const body = `
    <polygon points="320,170 284,202 356,202" fill="#4338ca"/>
    <line x1="124" y1="142" x2="516" y2="142" stroke="#1e1b4b" stroke-width="5" stroke-linecap="round"/>
    <circle cx="320" cy="142" r="8" fill="#f59e0b" stroke="#1e1b4b" stroke-width="2.5"/>
    <rect x="86" y="88" width="156" height="48" rx="12" fill="#e0e7ff" stroke="#4338ca" stroke-width="2.5"/>
    <text x="164" y="118" text-anchor="middle" font-size="18" font-weight="900" fill="#1e1b4b">${vis220Esc(left)}</text>
    <rect x="398" y="88" width="156" height="48" rx="12" fill="#dcfce7" stroke="#059669" stroke-width="2.5"/>
    <text x="476" y="118" text-anchor="middle" font-size="18" font-weight="900" fill="#14532d">${vis220Esc(right)}</text>
    <text x="320" y="118" text-anchor="middle" font-size="24" font-weight="900" fill="#4338ca">=</text>
    <text x="164" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#4338ca">Ruas Kiri</text>
    <text x="476" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">Ruas Kanan</text>
  `;
  return vis220Wrap(640, 254, vis220Header(title) + body + vis220Footer(step, 212));
}

// 17. Bidang Kartesius (Linear / SPLDV / Parabola)
export function vis220CoordGrid(title, mode = 'linear', footer = '') {
  const ox = 220;
  const oy = 148;
  let grid = '';
  for (let i = -5; i <= 5; i++) {
    const x = ox + i * 32;
    grid += `<line x1="${x}" y1="56" x2="${x}" y2="212" stroke="#e2e8f0" stroke-width="1"/>`;
  }
  for (let j = -2; j <= 3; j++) {
    const y = oy - j * 28;
    grid += `<line x1="60" y1="${y}" x2="380" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
  }
  const axes = `<line x1="60" y1="${oy}" x2="384" y2="${oy}" stroke="#334155" stroke-width="2"/><line x1="${ox}" y1="54" x2="${ox}" y2="214" stroke="#334155" stroke-width="2"/><text x="378" y="${oy - 6}" font-size="11" font-weight="900" fill="#334155">x</text><text x="${ox + 8}" y="64" font-size="11" font-weight="900" fill="#334155">y</text>`;
  let curve = '';
  let info = '';
  if (mode === 'spldv') {
    curve = `
      <line x1="124" y1="204" x2="348" y2="64" stroke="#4f46e5" stroke-width="3.5"/>
      <line x1="108" y1="84" x2="348" y2="188" stroke="#059669" stroke-width="3.5"/>
      <circle cx="252" cy="124" r="6.5" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
      <text x="264" y="118" font-size="12" font-weight="900" fill="#991b1b">Titik Potong (x, y)</text>
    `;
    info = `
      <rect x="404" y="64" width="212" height="138" rx="12" fill="#ffffff" stroke="#c7d2fe" stroke-width="2"/>
      <text x="510" y="88" text-anchor="middle" font-size="13" font-weight="900" fill="#1e1b4b">Makna Solusi SPLDV</text>
      <text x="418" y="112" font-size="12" font-weight="800" fill="#4f46e5">━ Garis 1: a₁x + b₁y = c₁</text>
      <text x="418" y="134" font-size="12" font-weight="800" fill="#059669">━ Garis 2: a₂x + b₂y = c₂</text>
      <text x="418" y="160" font-size="12" font-weight="800" fill="#991b1b">● Titik potong = pasangan</text>
      <text x="418" y="178" font-size="12" font-weight="800" fill="#991b1b">  (x, y) yg memenuhi keduanya!</text>
    `;
  } else if (mode === 'parabola') {
    curve = `
      <path d="M124 64 Q220 232 316 64" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
      <circle cx="156" cy="${oy}" r="6" fill="#dc2626"/>
      <circle cx="284" cy="${oy}" r="6" fill="#dc2626"/>
      <text x="150" y="${oy + 18}" text-anchor="middle" font-size="11.5" font-weight="900" fill="#991b1b">x₁</text>
      <text x="290" y="${oy + 18}" text-anchor="middle" font-size="11.5" font-weight="900" fill="#991b1b">x₂</text>
    `;
    info = `
      <rect x="404" y="64" width="212" height="138" rx="12" fill="#faf5ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="510" y="88" text-anchor="middle" font-size="13" font-weight="900" fill="#4c1d95">Akar Persamaan Kuadrat</text>
      <text x="418" y="112" font-size="12" font-weight="800" fill="#1e1b4b">ax² + bx + c = 0</text>
      <text x="418" y="136" font-size="12" font-weight="800" fill="#047857">D &gt; 0 → 2 akar real (x₁, x₂)</text>
      <text x="418" y="158" font-size="12" font-weight="800" fill="#b45309">D = 0 → 1 akar kembar</text>
      <text x="418" y="180" font-size="12" font-weight="800" fill="#991b1b">D &lt; 0 → tidak memotong x</text>
    `;
  } else {
    curve = `
      <line x1="92" y1="204" x2="348" y2="76" stroke="#4f46e5" stroke-width="3.5"/>
      <line x1="156" y1="172" x2="284" y2="172" stroke="#d97706" stroke-width="2.5" stroke-dasharray="5 3"/>
      <line x1="284" y1="172" x2="284" y2="108" stroke="#059669" stroke-width="2.5" stroke-dasharray="5 3"/>
      <circle cx="156" cy="172" r="5.5" fill="#1e1b4b"/>
      <circle cx="284" cy="108" r="5.5" fill="#1e1b4b"/>
      <text x="220" y="188" text-anchor="middle" font-size="12" font-weight="900" fill="#b45309">Δx (mendatar)</text>
      <text x="316" y="144" font-size="12" font-weight="900" fill="#047857">Δy</text>
    `;
    info = `
      <rect x="404" y="64" width="212" height="138" rx="12" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="510" y="88" text-anchor="middle" font-size="13" font-weight="900" fill="#1e1b4b">Rumus Garis Lurus</text>
      <text x="418" y="114" font-size="13" font-weight="900" fill="#4338ca">y = mx + c</text>
      <text x="418" y="138" font-size="12" font-weight="800" fill="#047857">m = Δy ÷ Δx (gradien)</text>
      <text x="418" y="160" font-size="12" font-weight="800" fill="#1e1b4b">m &gt; 0 : naik ke kanan ↗</text>
      <text x="418" y="182" font-size="12" font-weight="800" fill="#991b1b">m &lt; 0 : turun ke kanan ↘</text>
    `;
  }
  return vis220Wrap(640, footer ? 260 : 224, vis220Header(title) + grid + axes + curve + info + (footer ? vis220Footer(footer, 220) : ''));
}

// 18. Teorema Pythagoras Visual (a² + b² = c²)
export function vis220Pythagoras(title = 'Bukti Visual Teorema Pythagoras: 3² + 4² = 5²') {
  const body = `
    <rect x="64" y="106" width="60" height="60" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
    <text x="94" y="140" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">a² = 9</text>
    <rect x="124" y="166" width="80" height="54" fill="#dcfce7" stroke="#059669" stroke-width="2.5"/>
    <text x="164" y="198" text-anchor="middle" font-size="14" font-weight="900" fill="#14532d">b² = 16</text>
    <polygon points="124,106 124,166 204,166" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>
    <rect x="124" y="152" width="14" height="14" fill="none" stroke="#b45309" stroke-width="2"/>
    <text x="136" y="138" font-size="12" font-weight="900" fill="#1e3a8a">3</text>
    <text x="164" y="160" text-anchor="middle" font-size="12" font-weight="900" fill="#14532d">4</text>
    <text x="174" y="128" font-size="13" font-weight="900" fill="#be123c">c = 5</text>

    <rect x="278" y="60" width="336" height="156" rx="14" fill="#fff1f2" stroke="#be123c" stroke-width="2"/>
    <text x="446" y="86" text-anchor="middle" font-size="14.5" font-weight="900" fill="#881337">c² = a² + b² (Sisi Miring Terpanjang)</text>
    <text x="298" y="114" font-size="13" font-weight="800" fill="#1e1b4b">• Cari miring (c): c = √(a² + b²)</text>
    <text x="298" y="138" font-size="13" font-weight="800" fill="#1e1b4b">• Cari tegak (a): a = √(c² − b²)</text>
    <text x="298" y="162" font-size="13" font-weight="800" fill="#1e1b4b">• Tripel wajib hafal: (3,4,5) · (5,12,13) · (8,15,17)</text>
    <text x="298" y="190" font-size="12" font-weight="800" fill="#be123c">Ingat: c selalu menghadap sudut siku-siku 90°!</text>
  `;
  return vis220Wrap(640, 234, vis220Header(title) + body);
}

// 19. Kesebangunan Segitiga
export function vis220SimilarTriangles(title = 'Dua Segitiga Sebangun (Faktor Skala k = 2)') {
  const body = `
    <polygon points="88,180 184,180 184,116" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
    <rect x="172" y="168" width="12" height="12" fill="none" stroke="#2563eb" stroke-width="2"/>
    <text x="136" y="198" text-anchor="middle" font-size="13" font-weight="900" fill="#1e3a8a">4 cm</text>
    <text x="196" y="152" font-size="13" font-weight="900" fill="#1e3a8a">3 cm</text>
    <text x="122" y="140" font-size="13" font-weight="900" fill="#1e3a8a">5 cm</text>

    <text x="256" y="148" text-anchor="middle" font-size="14" font-weight="900" fill="#0f766e">× 2 →</text>

    <polygon points="310,180 502,180 502,68" fill="#dcfce7" stroke="#059669" stroke-width="3"/>
    <rect x="488" y="166" width="14" height="14" fill="none" stroke="#059669" stroke-width="2"/>
    <text x="406" y="198" text-anchor="middle" font-size="13.5" font-weight="900" fill="#14532d">8 cm</text>
    <text x="516" y="128" font-size="13.5" font-weight="900" fill="#14532d">6 cm</text>
    <text x="386" y="114" font-size="13.5" font-weight="900" fill="#14532d">10 cm</text>
  `;
  return vis220Wrap(
    640,
    254,
    vis220Header(title) + body + vis220Footer('Sebangun (~): sudut bersesuaian SAMA besar & sisi bersesuaian SEBANDING (3/6 = 4/8 = 5/10)', 214),
  );
}

// 20. Jam Analog Dasar
export function vis220Clock(title = 'Membaca Jam Analog: Pukul 03.00 dan 03.30') {
  const mkClock = (cx, cy, hAngle, mAngle, label, sub) => {
    const nums = Array.from({ length: 12 }, (_, i) => {
      const n = i + 1;
      const rad = ((n * 30 - 90) * Math.PI) / 180;
      const tx = cx + Math.cos(rad) * 44;
      const ty = cy + Math.sin(rad) * 44 + 4;
      return `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="900" fill="#1e1b4b">${n}</text>`;
    }).join('');
    const hRad = ((hAngle - 90) * Math.PI) / 180;
    const mRad = ((mAngle - 90) * Math.PI) / 180;
    return `<circle cx="${cx}" cy="${cy}" r="56" fill="#ffffff" stroke="#4f46e5" stroke-width="3.5"/>
      ${nums}
      <line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(hRad) * 28).toFixed(1)}" y2="${(cy + Math.sin(hRad) * 28).toFixed(1)}" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(mRad) * 40).toFixed(1)}" y2="${(cy + Math.sin(mRad) * 40).toFixed(1)}" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="4.5" fill="#1e1b4b"/>
      <text x="${cx}" y="${cy + 78}" text-anchor="middle" font-size="14" font-weight="900" fill="#1e1b4b">${vis220Esc(label)}</text>
      <text x="${cx}" y="${cy + 95}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">${vis220Esc(sub)}</text>`;
  };
  return vis220Wrap(
    640,
    244,
    vis220Header(title) +
      mkClock(186, 114, 90, 0, 'Pukul 03.00 (Tepat)', 'Pendek merah → 3 · Panjang biru → 12') +
      mkClock(454, 114, 105, 180, 'Pukul 03.30 (Setengah 4)', 'Pendek antara 3–4 · Panjang → 6'),
  );
}

// 21. Kelompok Benda Berhitung / Array Perkalian
export function vis220Counters(title, rows = 3, cols = 4, footer = '3 kelompok × 4 = 4 + 4 + 4 = 12') {
  const palette = ['#4f46e5', '#059669', '#d97706', '#e11d48'];
  let groups = '';
  const gw = Math.min(168, Math.floor((580 - (rows - 1) * 16) / rows));
  const totalW = rows * gw + (rows - 1) * 16;
  const startX = (640 - totalW) / 2;
  for (let g = 0; g < rows; g++) {
    const gx = startX + g * (gw + 16);
    const col = palette[g % palette.length];
    let dots = '';
    const colsPerRow = Math.min(cols, 5);
    for (let d = 0; d < cols; d++) {
      const r = Math.floor(d / colsPerRow);
      const c = d % colsPerRow;
      const dx = gx + 24 + c * ((gw - 48) / Math.max(colsPerRow - 1, 1));
      const dy = 96 + r * 28;
      dots += `<circle cx="${cols === 1 ? gx + gw / 2 : dx}" cy="${dy}" r="10" fill="${col}"/>`;
    }
    groups += `<rect x="${gx}" y="60" width="${gw}" height="104" rx="14" fill="#ffffff" stroke="${col}" stroke-width="2.5"/><text x="${gx + gw / 2}" y="78" text-anchor="middle" font-size="11.5" font-weight="900" fill="${col}">Kelompok ${g + 1} (${cols})</text>${dots}`;
  }
  return vis220Wrap(640, 218, vis220Header(title) + groups + vis220Footer(footer, 176));
}

// 22. Diagram Porogapit / Bersusun
export function vis220LongDivision(title = 'Langkah Porogapit: 78 ÷ 3 = 26') {
  const body = `
    <rect x="34" y="54" width="218" height="162" rx="14" fill="#ffffff" stroke="#4f46e5" stroke-width="2"/>
    <text x="150" y="84" font-size="20" font-weight="900" fill="#059669">26</text>
    <line x1="118" y1="92" x2="196" y2="92" stroke="#1e1b4b" stroke-width="3"/>
    <path d="M118 92 Q108 112 118 128" fill="none" stroke="#1e1b4b" stroke-width="3"/>
    <text x="92" y="118" font-size="20" font-weight="900" fill="#4338ca">3</text>
    <text x="134" y="118" font-size="20" font-weight="900" fill="#1e1b4b">78</text>
    <text x="134" y="142" font-size="18" font-weight="800" fill="#be123c">6  −</text>
    <line x1="130" y1="148" x2="184" y2="148" stroke="#64748b" stroke-width="2"/>
    <text x="134" y="168" font-size="18" font-weight="900" fill="#1e1b4b">18</text>
    <text x="134" y="190" font-size="18" font-weight="800" fill="#be123c">18 −</text>
    <line x1="130" y1="196" x2="184" y2="196" stroke="#64748b" stroke-width="2"/>
    <text x="152" y="211" font-size="16" font-weight="900" fill="#059669">0</text>

    <rect x="270" y="54" width="346" height="162" rx="14" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
    <text x="443" y="78" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1e1b4b">4 Langkah Berulang: Ba – Ka – Ku – Tu</text>
    <text x="288" y="106" font-size="12.5" font-weight="800" fill="#047857">1. Bagi (Ba): 7 ÷ 3 = 2 (tulis 2 di atas)</text>
    <text x="288" y="132" font-size="12.5" font-weight="800" fill="#4338ca">2. Kali (Ka): 2 × 3 = 6 (tulis di bawah 7)</text>
    <text x="288" y="158" font-size="12.5" font-weight="800" fill="#be123c">3. Kurang (Ku): 7 − 6 = 1</text>
    <text x="288" y="184" font-size="12.5" font-weight="800" fill="#b45309">4. Turun (Tu): turunkan 8 → 18 ÷ 3 = 6, sisa 0!</text>
  `;
  return vis220Wrap(640, 232, vis220Header(title) + body);
}

// 23. Tata Surya (Matahari + 8 Planet)
export function vis220SolarSystem(title = 'Susunan 8 Planet dalam Tata Surya') {
  const planets = [
    { name: 'Merk.', x: 118, r: 7, c: '#94a3b8' },
    { name: 'Venus', x: 164, r: 10, c: '#f59e0b' },
    { name: 'Bumi', x: 214, r: 11, c: '#2563eb' },
    { name: 'Mars', x: 264, r: 9, c: '#dc2626' },
    { name: 'Jupiter', x: 344, r: 22, c: '#d97706' },
    { name: 'Saturnus', x: 424, r: 18, c: '#eab308', ring: true },
    { name: 'Uranus', x: 500, r: 13, c: '#06b6d4' },
    { name: 'Neptunus', x: 564, r: 13, c: '#1d4ed8' },
  ];
  const body = `
    <rect x="20" y="50" width="600" height="148" rx="14" fill="#0f172a"/>
    <circle cx="54" cy="124" r="34" fill="#fbbf24" stroke="#f59e0b" stroke-width="4"/>
    <text x="54" y="128" text-anchor="middle" font-size="10.5" font-weight="900" fill="#78350f">Matahari</text>
    <line x1="298" y1="62" x2="298" y2="184" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
    <text x="206" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#93c5fd">Planet Dalam (Berbatu)</text>
    <text x="454" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#fde68a">Planet Luar (Raksasa Gas/Es)</text>
    ${planets
      .map(
        (p) =>
          `${p.ring ? `<ellipse cx="${p.x}" cy="124" rx="30" ry="7" fill="none" stroke="#fde047" stroke-width="2.5"/>` : ''}<circle cx="${p.x}" cy="124" r="${p.r}" fill="${p.c}"/><text x="${p.x}" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#f8fafc">${p.name}</text>`,
      )
      .join('')}
  `;
  return vis220Wrap(
    640,
    248,
    vis220Header(title) + body + vis220Footer('Sabuk Asteroid memisahkan Mars (planet dalam) dan Jupiter (planet luar)', 208),
  );
}

// 24. Gerhana Matahari vs Gerhana Bulan
export function vis220Eclipse(title = 'Posisi Matahari – Bumi – Bulan saat Gerhana') {
  const body = `
    <rect x="20" y="52" width="600" height="84" rx="12" fill="#0f172a"/>
    <text x="34" y="72" font-size="12" font-weight="900" fill="#fde047">1. Gerhana Matahari (Siang): Matahari — Bulan — Bumi</text>
    <circle cx="90" cy="106" r="22" fill="#fbbf24"/>
    <polygon points="90,84 440,106 90,128" fill="#fbbf24" fill-opacity="0.14"/>
    <polygon points="280,96 432,106 280,116" fill="#020617" fill-opacity="0.85"/>
    <circle cx="280" cy="106" r="10" fill="#cbd5e1"/>
    <circle cx="446" cy="106" r="18" fill="#2563eb"/>
    <text x="280" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e2e8f0">Bulan (Fase Baru)</text>
    <text x="446" y="132" text-anchor="middle" font-size="10.5" font-weight="800" fill="#93c5fd">Bumi</text>
    <text x="536" y="109" text-anchor="middle" font-size="11" font-weight="800" fill="#fca5a5">Umbra = Total</text>

    <rect x="20" y="146" width="600" height="84" rx="12" fill="#1e1b4b"/>
    <text x="34" y="166" font-size="12" font-weight="900" fill="#a5b4fc">2. Gerhana Bulan (Malam): Matahari — Bumi — Bulan</text>
    <circle cx="90" cy="200" r="22" fill="#fbbf24"/>
    <polygon points="296,182 466,200 296,218" fill="#020617" fill-opacity="0.75"/>
    <circle cx="296" cy="200" r="18" fill="#2563eb"/>
    <circle cx="456" cy="200" r="10" fill="#dc2626"/>
    <text x="296" y="226" text-anchor="middle" font-size="10.5" font-weight="800" fill="#93c5fd">Bumi</text>
    <text x="456" y="224" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fca5a5">Bulan Purnama</text>
    <text x="546" y="203" text-anchor="middle" font-size="11" font-weight="800" fill="#fde68a">Aman dilihat langsung</text>
  `;
  return vis220Wrap(640, 244, vis220Header(title) + body);
}

// 25. Isi Piringku Gizi Seimbang
export function vis220PlateGizi(title = 'Panduan Isi Piringku — Gizi Seimbang') {
  const body = `
    <circle cx="176" cy="144" r="82" fill="#ffffff" stroke="#334155" stroke-width="4"/>
    <path d="M176 144 L176 64 A80 80 0 0 1 252 168 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <path d="M176 144 L252 168 A80 80 0 0 1 176 224 Z" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <path d="M176 144 L176 224 A80 80 0 0 1 100 168 Z" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
    <path d="M176 144 L100 168 A80 80 0 0 1 176 64 Z" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
    <text x="210" y="116" text-anchor="middle" font-size="11.5" font-weight="900" fill="#92400e">Karbo</text>
    <text x="206" y="192" text-anchor="middle" font-size="11.5" font-weight="900" fill="#991b1b">Lauk</text>
    <text x="144" y="192" text-anchor="middle" font-size="11.5" font-weight="900" fill="#9a3412">Buah</text>
    <text x="138" y="122" text-anchor="middle" font-size="11.5" font-weight="900" fill="#14532d">Sayur</text>

    <rect x="292" y="58" width="322" height="170" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <text x="310" y="84" font-size="13" font-weight="900" fill="#92400e">● Makanan Pokok (⅓ piring): Tenaga (karbohidrat)</text>
    <text x="310" y="112" font-size="13" font-weight="900" fill="#14532d">● Sayuran (⅓ piring): Serat, vitamin &amp; mineral</text>
    <text x="310" y="140" font-size="13" font-weight="900" fill="#991b1b">● Lauk-Pauk (⅙ piring): Protein pembangun sel</text>
    <text x="310" y="168" font-size="13" font-weight="900" fill="#9a3412">● Buah-Buahan (⅙ piring): Vitamin &amp; daya tahan</text>
    <text x="310" y="200" font-size="12.5" font-weight="900" fill="#0369a1">+ Air putih cukup, cuci tangan, &amp; aktif bergerak!</text>
  `;
  return vis220Wrap(640, 244, vis220Header(title) + body);
}

// 26. Alur Sistem Organ (Pencernaan / Pernapasan / Peredaran Darah)
export function vis220BodyFlow(title, steps, footer = '') {
  // steps: [{ head, detail, bg, accent }] (4-6 steps, 2 rows if >4)
  const n = steps.length;
  const perRow = n <= 4 ? n : Math.ceil(n / 2);
  const gap = 14;
  const pad = 20;
  const bw = Math.floor((640 - pad * 2 - gap * (perRow - 1)) / perRow);
  const bh = 74;
  const rows = Math.ceil(n / perRow);
  const items = steps
    .map((s, i) => {
      const r = Math.floor(i / perRow);
      const c = i % perRow;
      const x = pad + c * (bw + gap);
      const y = 54 + r * (bh + 18);
      const next =
        c < perRow - 1 && i < n - 1
          ? `<text x="${x + bw + gap / 2}" y="${y + 42}" text-anchor="middle" font-size="16" font-weight="900" fill="#4338ca">→</text>`
          : '';
      const fitFs = (txt, base, maxW) => {
        const len = String(txt || '').length;
        if (!len) return base;
        const est = len * base * 0.60;
        return est <= maxW ? base : Math.max(8.2, Number(((maxW / (len * 0.60))).toFixed(1)));
      };
      const maxTxtW = bw - 18;
      const headFs = fitFs(s.head || '', 12, bw - 44);
      const d1Fs = fitFs(s.detail || '', 11, maxTxtW);
      const d2Fs = fitFs(s.detail2 || '', 10.2, maxTxtW);
      return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" fill="${s.bg || '#eef2ff'}" stroke="${s.accent || '#4338ca'}" stroke-width="2"/>
        <rect x="${x + 8}" y="${y + 8}" width="22" height="22" rx="11" fill="${s.accent || '#4338ca'}"/>
        <text x="${x + 19}" y="${y + 23}" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">${i + 1}</text>
        <text x="${x + 36}" y="${y + 23}" font-size="${headFs}" font-weight="900" fill="#1e1b4b">${vis220Esc(s.head)}</text>
        <text x="${x + 10}" y="${y + 47}" font-size="${d1Fs}" font-weight="700" fill="#334155">${vis220Esc(s.detail || '')}</text>
        <text x="${x + 10}" y="${y + 63}" font-size="${d2Fs}" font-weight="700" fill="#475569">${vis220Esc(s.detail2 || '')}</text>${next}`;
    })
    .join('');
  const h = 64 + rows * (bh + 18) + (footer ? 36 : 4);
  return vis220Wrap(640, h, vis220Header(title) + items + (footer ? vis220Footer(footer, h - 40) : ''));
}

// 27. Magnet / Gaya & Hukum Newton
export function vis220ForceMagnet(title, mode = 'magnet') {
  if (mode === 'newton') {
    const body = `
      <rect x="24" y="54" width="188" height="148" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="118" y="78" text-anchor="middle" font-size="13" font-weight="900" fill="#1e1b4b">Hukum I (Kelembaman)</text>
      <rect x="86" y="100" width="64" height="36" rx="8" fill="#4f46e5"/>
      <text x="118" y="123" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">ΣF = 0</text>
      <text x="118" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Diam tetap diam,</text>
      <text x="118" y="178" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">gerak lurus beraturan</text>

      <rect x="226" y="54" width="188" height="148" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="320" y="78" text-anchor="middle" font-size="13" font-weight="900" fill="#14532d">Hukum II (Percepatan)</text>
      <rect x="268" y="100" width="104" height="36" rx="8" fill="#059669"/>
      <text x="320" y="123" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">ΣF = m × a</text>
      <text x="320" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Gaya besar → makin cepat</text>
      <text x="320" y="178" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Massa besar → makin berat</text>

      <rect x="428" y="54" width="188" height="148" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <text x="522" y="78" text-anchor="middle" font-size="13" font-weight="900" fill="#78350f">Hukum III (Aksi-Reaksi)</text>
      <rect x="458" y="100" width="128" height="36" rx="8" fill="#d97706"/>
      <text x="522" y="123" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">F_aksi = −F_reaksi</text>
      <text x="522" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Sama besar, berlawanan</text>
      <text x="522" y="178" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">arah pada dua benda</text>
    `;
    return vis220Wrap(640, 218, vis220Header(title) + body);
  }
  const body = `
    <rect x="24" y="56" width="286" height="132" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <text x="167" y="80" text-anchor="middle" font-size="13" font-weight="900" fill="#14532d">Kutub Tak Senama → TARIK-MENARIK</text>
    <rect x="48" y="104" width="46" height="34" fill="#dc2626"/><text x="71" y="126" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">U</text>
    <rect x="94" y="104" width="46" height="34" fill="#2563eb"/><text x="117" y="126" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">S</text>
    <text x="167" y="127" text-anchor="middle" font-size="16" font-weight="900" fill="#059669">→ ←</text>
    <rect x="194" y="104" width="46" height="34" fill="#dc2626"/><text x="217" y="126" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">U</text>
    <rect x="240" y="104" width="46" height="34" fill="#2563eb"/><text x="263" y="126" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">S</text>
    <text x="167" y="168" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Selatan (S) bertemu Utara (U)</text>

    <rect x="330" y="56" width="286" height="132" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
    <text x="473" y="80" text-anchor="middle" font-size="13" font-weight="900" fill="#881337">Kutub Senama → TOLAK-MENOLAK</text>
    <rect x="354" y="104" width="46" height="34" fill="#2563eb"/><text x="377" y="126" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">S</text>
    <rect x="400" y="104" width="46" height="34" fill="#dc2626"/><text x="423" y="126" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">U</text>
    <text x="473" y="127" text-anchor="middle" font-size="16" font-weight="900" fill="#be123c">← →</text>
    <rect x="500" y="104" width="46" height="34" fill="#dc2626"/><text x="523" y="126" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">U</text>
    <rect x="546" y="104" width="46" height="34" fill="#2563eb"/><text x="569" y="126" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">S</text>
    <text x="473" y="168" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">Utara (U) bertemu Utara (U)</text>
  `;
  return vis220Wrap(
    640,
    240,
    vis220Header(title) + body + vis220Footer('Gaya magnet paling kuat di kedua kutub · Menarik besi, baja, nikel, dan kobalt', 200),
  );
}

// 28. Tumbuhan & Fotosintesis
export function vis220PlantPhoto(title = 'Proses Fotosintesis di Daun Tumbuhan') {
  const body = `
    <rect x="20" y="52" width="600" height="176" rx="14" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
    <rect x="20" y="182" width="600" height="46" rx="10" fill="#92400e" fill-opacity="0.24"/>
    <circle cx="88" cy="96" r="26" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>
    <text x="88" y="100" text-anchor="middle" font-size="11" font-weight="900" fill="#78350f">Cahaya</text>
    <path d="M118 104 L260 120" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 4"/>
    <rect x="306" y="114" width="16" height="78" rx="6" fill="#15803d"/>
    <ellipse cx="268" cy="128" rx="44" ry="20" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
    <ellipse cx="362" cy="118" rx="44" ry="20" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>
    <path d="M314 192 Q290 212 268 218 M314 192 L314 220 M314 192 Q342 210 364 218" stroke="#78350f" stroke-width="3" fill="none"/>
    <text x="150" y="160" font-size="12" font-weight="900" fill="#0369a1">CO₂ masuk lewat stomata →</text>
    <text x="174" y="210" font-size="12" font-weight="900" fill="#78350f">Akar serap Air (H₂O) ↑</text>
    <rect x="424" y="72" width="182" height="44" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
    <text x="515" y="90" text-anchor="middle" font-size="12" font-weight="900" fill="#14532d">Hasil 1: Glukosa (C₆H₁₂O₆)</text>
    <text x="515" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Makanan &amp; cadangan pati</text>
    <rect x="424" y="126" width="182" height="44" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="515" y="144" text-anchor="middle" font-size="12" font-weight="900" fill="#0c4a6e">Hasil 2: Oksigen (O₂)</text>
    <text x="515" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Dilepas ke udara untuk bernapas</text>
  `;
  return vis220Wrap(
    640,
    274,
    vis220Header(title) + body + vis220Footer('6CO₂ + 6H₂O + Cahaya (Klorofil) → C₆H₁₂O₆ (Glukosa) + 6O₂ (Oksigen)', 234),
  );
}

// 29. Segitiga 6 Perubahan Wujud Zat
export function vis220PhaseTriangle(title = 'Segitiga Enam Perubahan Wujud Zat') {
  const body = `
    <rect x="252" y="54" width="136" height="40" rx="12" fill="#4f46e5"/>
    <text x="320" y="79" text-anchor="middle" font-size="15" font-weight="900" fill="#ffffff">GAS</text>

    <rect x="52" y="176" width="136" height="40" rx="12" fill="#0284c7"/>
    <text x="120" y="201" text-anchor="middle" font-size="15" font-weight="900" fill="#ffffff">PADAT</text>

    <rect x="452" y="176" width="136" height="40" rx="12" fill="#059669"/>
    <text x="520" y="201" text-anchor="middle" font-size="15" font-weight="900" fill="#ffffff">CAIR</text>

    <line x1="188" y1="188" x2="452" y2="188" stroke="#dc2626" stroke-width="2.8"/>
    <text x="320" y="182" text-anchor="middle" font-size="12" font-weight="900" fill="#b91c1c">Mencair (serap kalor) →</text>
    <line x1="452" y1="204" x2="188" y2="204" stroke="#2563eb" stroke-width="2.8"/>
    <text x="320" y="220" text-anchor="middle" font-size="12" font-weight="900" fill="#1d4ed8">← Membeku (lepas kalor)</text>

    <line x1="128" y1="172" x2="262" y2="96" stroke="#dc2626" stroke-width="2.5"/>
    <text x="150" y="122" text-anchor="middle" font-size="11.5" font-weight="900" fill="#b91c1c">Menyublim ↗</text>
    <text x="236" y="144" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1d4ed8">↙ Mengkristal</text>

    <line x1="512" y1="172" x2="378" y2="96" stroke="#dc2626" stroke-width="2.5"/>
    <text x="488" y="122" text-anchor="middle" font-size="11.5" font-weight="900" fill="#b91c1c">↖ Menguap</text>
    <text x="406" y="144" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1d4ed8">Mengembun ↘</text>
  `;
  return vis220Wrap(
    640,
    270,
    vis220Header(title) + body + vis220Footer('Merah = Menyerap Kalor (dipanaskan) · Biru = Melepas Kalor (didinginkan)', 232),
  );
}

// 30. Rantai Makanan & Aliran Energi
export function vis220FoodChain(title = 'Rantai Makanan & Arah Aliran Energi') {
  const nodes = [
    { role: 'Produsen', name: 'Padi / Rumput', sub: 'Fotosintesis', bg: '#dcfce7', ac: '#15803d' },
    { role: 'Konsumen I', name: 'Belalang / Tikus', sub: 'Herbivor', bg: '#fef3c7', ac: '#b45309' },
    { role: 'Konsumen II', name: 'Katak / Ular', sub: 'Karnivor', bg: '#ffedd5', ac: '#c2410c' },
    { role: 'Konsumen III', name: 'Elang', sub: 'Puncak', bg: '#fee2e2', ac: '#b91c1c' },
    { role: 'Pengurai', name: 'Jamur & Bakteri', sub: 'Zat hara', bg: '#f3e8ff', ac: '#7c3aed' },
  ];
  const bw = 108;
  const gap = 14;
  const ox = 22;
  const items = nodes
    .map((n, i) => {
      const x = ox + i * (bw + gap);
      const arr = i < nodes.length - 1 ? `<text x="${x + bw + gap / 2}" y="116" text-anchor="middle" font-size="16" font-weight="900" fill="#1e1b4b">→</text>` : '';
      return `<rect x="${x}" y="58" width="${bw}" height="106" rx="12" fill="${n.bg}" stroke="${n.ac}" stroke-width="2"/>
        <rect x="${x + 6}" y="66" width="${bw - 12}" height="22" rx="8" fill="${n.ac}"/>
        <text x="${x + bw / 2}" y="81" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">${n.role}</text>
        <text x="${x + bw / 2}" y="114" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1e1b4b">${n.name}</text>
        <text x="${x + bw / 2}" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${n.sub}</text>${arr}`;
    })
    .join('');
  return vis220Wrap(
    640,
    218,
    vis220Header(title) + items + vis220Footer('Panah (→) berarti "dimakan oleh" sekaligus arah mengalirnya energi!', 176),
  );
}

// 31. Gelombang Transversal atau Pembiasan/Lensa Optik
export function vis220WaveOptics(title, mode = 'wave') {
  if (mode === 'optics') {
    const body = `
      <line x1="34" y1="136" x2="606" y2="136" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>
      <ellipse cx="320" cy="136" rx="14" ry="66" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
      <circle cx="212" cy="136" r="5" fill="#dc2626"/><text x="212" y="156" text-anchor="middle" font-size="12" font-weight="900" fill="#991b1b">F₁</text>
      <circle cx="428" cy="136" r="5" fill="#dc2626"/><text x="428" y="156" text-anchor="middle" font-size="12" font-weight="900" fill="#991b1b">F₂ (Fokus)</text>
      <line x1="120" y1="136" x2="120" y2="88" stroke="#1e1b4b" stroke-width="4"/>
      <polygon points="120,82 114,94 126,94" fill="#1e1b4b"/>
      <text x="120" y="156" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1e1b4b">Benda (s)</text>
      <path d="M120 88 L320 88 L508 178" fill="none" stroke="#d97706" stroke-width="2.5"/>
      <path d="M120 88 L508 178" fill="none" stroke="#059669" stroke-width="2.5"/>
      <line x1="508" y1="136" x2="508" y2="178" stroke="#7c3aed" stroke-width="4"/>
      <text x="518" y="176" font-size="11.5" font-weight="900" fill="#5b21b6">Bayangan (s')</text>
    `;
    return vis220Wrap(
      640,
      244,
      vis220Header(title) + body + vis220Footer("1/f = 1/s + 1/s'  ·  Perbesaran M = |s' ÷ s|  ·  Lensa cembung bersifat mengumpulkan sinar (+f)", 202),
    );
  }
  const body = `
    <line x1="40" y1="126" x2="600" y2="126" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/>
    <path d="M48 126 Q114 48 180 126 T312 126 T444 126 T576 126" fill="none" stroke="#4f46e5" stroke-width="4"/>
    <line x1="114" y1="86" x2="114" y2="126" stroke="#dc2626" stroke-width="2.5"/>
    <text x="132" y="112" font-size="12" font-weight="900" fill="#be123c">A (Amplitudo)</text>
    <line x1="114" y1="68" x2="378" y2="68" stroke="#059669" stroke-width="2.5"/>
    <line x1="114" y1="62" x2="114" y2="74" stroke="#059669" stroke-width="2.5"/>
    <line x1="378" y1="62" x2="378" y2="74" stroke="#059669" stroke-width="2.5"/>
    <rect x="184" y="54" width="124" height="24" rx="7" fill="#dcfce7"/>
    <text x="246" y="70" text-anchor="middle" font-size="12" font-weight="900" fill="#14532d">1 λ (Panjang Gel.)</text>
    <text x="114" y="182" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">1 bukit</text>
    <text x="246" y="182" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">+ 1 lembah = 1 gelombang penuh</text>
  `;
  return vis220Wrap(
    640,
    244,
    vis220Header(title) + body + vis220Footer('Cepat rambat v = λ × f = λ ÷ T   ·   Frekuensi f = n ÷ t (Hz)   ·   T = 1 ÷ f (s)', 202),
  );
}

// 32. Rangkaian Listrik Seri vs Paralel
export function vis220Circuit(title = 'Perbandingan Rangkaian Listrik Seri vs Paralel') {
  const body = `
    <rect x="22" y="54" width="288" height="148" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <text x="166" y="76" text-anchor="middle" font-size="13.5" font-weight="900" fill="#78350f">Rangkaian SERI (1 Jalur)</text>
    <rect x="54" y="94" width="224" height="62" rx="8" fill="none" stroke="#1e293b" stroke-width="3"/>
    <circle cx="124" cy="94" r="14" fill="#fde047" stroke="#b45309" stroke-width="2.5"/><text x="124" y="98" text-anchor="middle" font-size="10.5" font-weight="900" fill="#78350f">L₁</text>
    <circle cx="208" cy="94" r="14" fill="#fde047" stroke="#b45309" stroke-width="2.5"/><text x="208" y="98" text-anchor="middle" font-size="10.5" font-weight="900" fill="#78350f">L₂</text>
    <rect x="142" y="144" width="48" height="22" rx="5" fill="#1e1b4b"/><text x="166" y="159" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">+ V −</text>
    <text x="166" y="188" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">1 lampu padam → semua padam · R_s = R₁ + R₂</text>

    <rect x="330" y="54" width="288" height="148" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <text x="474" y="76" text-anchor="middle" font-size="13.5" font-weight="900" fill="#14532d">Rangkaian PARALEL (Bercabang)</text>
    <rect x="366" y="90" width="216" height="68" rx="8" fill="none" stroke="#1e293b" stroke-width="3"/>
    <line x1="366" y1="124" x2="582" y2="124" stroke="#1e293b" stroke-width="3"/>
    <circle cx="474" cy="90" r="13" fill="#fde047" stroke="#047857" stroke-width="2.5"/><text x="474" y="94" text-anchor="middle" font-size="10.5" font-weight="900" fill="#14532d">L₁</text>
    <circle cx="474" cy="124" r="13" fill="#fde047" stroke="#047857" stroke-width="2.5"/><text x="474" y="128" text-anchor="middle" font-size="10.5" font-weight="900" fill="#14532d">L₂</text>
    <rect x="450" y="148" width="48" height="20" rx="5" fill="#1e1b4b"/><text x="474" y="162" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">+ V −</text>
    <text x="474" y="188" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">1 padam → lain tetap nyala · 1/R_p = 1/R₁ + 1/R₂</text>
  `;
  return vis220Wrap(640, 218, vis220Header(title) + body);
}

// 33. Siklus Air 7 Tahap
export function vis220WaterCycle(title = 'Tujuh Tahap Siklus Air (Hidrologi)') {
  const body = `
    <rect x="20" y="52" width="600" height="172" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
    <circle cx="80" cy="86" r="22" fill="#fbbf24"/>
    <path d="M220 90 Q242 66 276 78 Q304 64 328 84 Q352 88 344 106 L220 106 Z" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
    <text x="282" y="96" text-anchor="middle" font-size="11" font-weight="900" fill="#1e293b">3. Kondensasi</text>
    <path d="M404 92 Q428 68 462 80 Q494 68 514 88 Q530 94 522 108 L404 108 Z" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
    <text x="462" y="97" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">4. Presipitasi</text>
    <line x1="436" y1="114" x2="430" y2="146" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="5 3"/>
    <line x1="464" y1="114" x2="458" y2="146" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="5 3"/>
    <line x1="492" y1="114" x2="486" y2="146" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="5 3"/>
    <polygon points="360,224 470,138 620,224" fill="#86efac" stroke="#15803d" stroke-width="2"/>
    <rect x="20" y="182" width="368" height="42" fill="#38bdf8"/>
    <text x="116" y="207" text-anchor="middle" font-size="12" font-weight="900" fill="#0c4a6e">Laut / Sungai (1. Evaporasi ↑)</text>
    <text x="286" y="162" text-anchor="middle" font-size="11" font-weight="900" fill="#14532d">2. Transpirasi ↑</text>
    <text x="456" y="186" text-anchor="middle" font-size="11" font-weight="900" fill="#14532d">5. Aliran Permukaan ↙</text>
    <text x="498" y="212" text-anchor="middle" font-size="11" font-weight="900" fill="#78350f">6. Infiltrasi ↓ · 7. Air Tanah</text>
  `;
  return vis220Wrap(640, 240, vis220Header(title) + body);
}

// 34. Geografis & 3 Zona Waktu Indonesia
export function vis220IndoMap(title = 'Tiga Zona Waktu & Letak Geografis Indonesia') {
  const zones = [
    { x: 24, name: 'WIB (UTC+7)', area: 'Sumatra, Jawa, Kalbar, Kalteng', time: '07.00', bg: '#dbeafe', ac: '#1d4ed8' },
    { x: 226, name: 'WITA (UTC+8)', area: 'Bali, Nusa Tenggara, Kalsel/tim/ut, Sulawesi', time: '08.00 (+1 jam)', bg: '#dcfce7', ac: '#15803d' },
    { x: 428, name: 'WIT (UTC+9)', area: 'Maluku, Maluku Utara & Papua', time: '09.00 (+2 jam)', bg: '#fef3c7', ac: '#b45309' },
  ];
  const body = zones
    .map(
      (z) => `<rect x="${z.x}" y="58" width="188" height="128" rx="14" fill="${z.bg}" stroke="${z.ac}" stroke-width="2"/>
      <rect x="${z.x + 12}" y="68" width="164" height="26" rx="8" fill="${z.ac}"/>
      <text x="${z.x + 94}" y="86" text-anchor="middle" font-size="12.5" font-weight="900" fill="#ffffff">${z.name}</text>
      <text x="${z.x + 94}" y="122" text-anchor="middle" font-size="16" font-weight="900" fill="#0f172a">${z.time}</text>
      <text x="${z.x + 94}" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">${z.area.slice(0, 26)}</text>
      <text x="${z.x + 94}" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">${z.area.slice(26)}</text>`,
    )
    .join('');
  return vis220Wrap(
    640,
    236,
    vis220Header(title) + body + vis220Footer('Diapit 2 Benua (Asia & Australia) & 2 Samudra (Hindia & Pasifik) · Negara Maritim & Agraris', 196),
  );
}

// 35. Skala pH 0-14 atau Apung-Melayang-Tenggelam
export function vis220PhScale(title = 'Skala pH (0–14) & Indikator Lakmus', mode = 'ph') {
  if (mode === 'density') {
    const body = `
      <rect x="24" y="54" width="184" height="150" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="52" y="102" width="128" height="86" rx="8" fill="#38bdf8" fill-opacity="0.45"/>
      <rect x="94" y="88" width="44" height="28" rx="6" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <text x="116" y="74" text-anchor="middle" font-size="13" font-weight="900" fill="#0c4a6e">TERAPUNG</text>
      <text x="116" y="176" text-anchor="middle" font-size="12" font-weight="900" fill="#0c4a6e">ρ_benda &lt; ρ_cair</text>

      <rect x="228" y="54" width="184" height="150" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="256" y="102" width="128" height="86" rx="8" fill="#38bdf8" fill-opacity="0.45"/>
      <rect x="298" y="128" width="44" height="28" rx="6" fill="#059669" stroke="#065f46" stroke-width="2"/>
      <text x="320" y="74" text-anchor="middle" font-size="13" font-weight="900" fill="#0c4a6e">MELAYANG</text>
      <text x="320" y="176" text-anchor="middle" font-size="12" font-weight="900" fill="#0c4a6e">ρ_benda = ρ_cair</text>

      <rect x="432" y="54" width="184" height="150" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="460" y="102" width="128" height="86" rx="8" fill="#38bdf8" fill-opacity="0.45"/>
      <rect x="502" y="158" width="44" height="28" rx="6" fill="#475569" stroke="#0f172a" stroke-width="2"/>
      <text x="524" y="74" text-anchor="middle" font-size="13" font-weight="900" fill="#0c4a6e">TENGGELAM</text>
      <text x="524" y="144" text-anchor="middle" font-size="12" font-weight="900" fill="#0c4a6e">ρ_benda &gt; ρ_cair</text>
    `;
    return vis220Wrap(640, 220, vis220Header(title) + body);
  }
  const cols = ['#dc2626', '#ea580c', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0284c7', '#2563eb', '#4f46e5', '#6d28d9', '#581c87'];
  const bw = 38;
  const ox = 35;
  const bar = cols
    .map(
      (c, i) => `<rect x="${ox + i * bw}" y="66" width="${bw - 2}" height="44" rx="5" fill="${c}"/><text x="${ox + i * bw + (bw - 2) / 2}" y="93" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">${i}</text>`,
    )
    .join('');
  const labels = `
    <rect x="35" y="122" width="246" height="58" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
    <text x="158" y="144" text-anchor="middle" font-size="13" font-weight="900" fill="#991b1b">ASAM (pH &lt; 7)</text>
    <text x="158" y="164" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7f1d1d">Lakmus biru → MERAH · Mis. cuka, jeruk</text>
    <rect x="291" y="122" width="58" height="58" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
    <text x="320" y="148" text-anchor="middle" font-size="11.5" font-weight="900" fill="#14532d">NETRAL</text>
    <text x="320" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">pH = 7</text>
    <rect x="359" y="122" width="246" height="58" rx="10" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.5"/>
    <text x="482" y="144" text-anchor="middle" font-size="13" font-weight="900" fill="#1e1b4b">BASA (pH &gt; 7)</text>
    <text x="482" y="164" text-anchor="middle" font-size="11.5" font-weight="800" fill="#312e81">Lakmus merah → BIRU · Mis. sabun, kapur</text>
  `;
  return vis220Wrap(640, 198, vis220Header(title) + bar + labels);
}

// 36. Tuas Jenis I, II, III
export function vis220Lever(title = 'Tiga Jenis Tuas (Pengungkit) — Ingat: T – B – K') {
  const items = [
    { x: 22, name: 'Jenis I (T di Tengah)', ex: 'Gunting, Jungkat-jungkit', p1: 'B', p2: 'T', p3: 'K', bg: '#eef2ff', ac: '#4338ca' },
    { x: 226, name: 'Jenis II (B di Tengah)', ex: 'Gerobak dorong, Pemecah kemiri', p1: 'T', p2: 'B', p3: 'K', bg: '#ecfdf5', ac: '#059669' },
    { x: 430, name: 'Jenis III (K di Tengah)', ex: 'Pinset, Stapler, Sekop', p1: 'T', p2: 'K', p3: 'B', bg: '#fffbeb', ac: '#d97706' },
  ];
  const body = items
    .map(
      (it) => `<rect x="${it.x}" y="54" width="188" height="136" rx="14" fill="${it.bg}" stroke="${it.ac}" stroke-width="2"/>
      <text x="${it.x + 94}" y="76" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1e1b4b">${it.name}</text>
      <line x1="${it.x + 24}" y1="122" x2="${it.x + 164}" y2="122" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="${it.x + 34}" cy="122" r="14" fill="${it.p1 === 'T' ? '#dc2626' : '#4338ca'}"/><text x="${it.x + 34}" y="127" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">${it.p1}</text>
      <circle cx="${it.x + 94}" cy="122" r="14" fill="${it.p2 === 'T' ? '#dc2626' : '#059669'}"/><text x="${it.x + 94}" y="127" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">${it.p2}</text>
      <circle cx="${it.x + 154}" cy="122" r="14" fill="${it.p3 === 'T' ? '#dc2626' : '#d97706'}"/><text x="${it.x + 154}" y="127" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">${it.p3}</text>
      <text x="${it.x + 94}" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">${it.ex}</text>`,
    )
    .join('');
  return vis220Wrap(
    640,
    240,
    vis220Header(title) + body + vis220Footer('Syarat setimbang: W × Lb = F × Lk   ·   Keuntungan Mekanis KM = W ÷ F = Lk ÷ Lb', 200),
  );
}

// 37. Sel Tumbuhan vs Sel Hewan
export function vis220CellCompare(title = 'Perbandingan Sel Tumbuhan vs Sel Hewan') {
  const body = `
    <rect x="24" y="54" width="286" height="164" rx="14" fill="#ecfdf5" stroke="#15803d" stroke-width="2"/>
    <text x="167" y="76" text-anchor="middle" font-size="13.5" font-weight="900" fill="#14532d">Sel Tumbuhan (Bentuk Kaku)</text>
    <rect x="52" y="88" width="124" height="106" rx="12" fill="#bbf7d0" stroke="#15803d" stroke-width="4"/>
    <rect x="78" y="108" width="58" height="44" rx="10" fill="#38bdf8" fill-opacity="0.55" stroke="#0284c7" stroke-width="2"/>
    <circle cx="152" cy="158" r="14" fill="#7c3aed"/>
    <ellipse cx="70" cy="166" rx="10" ry="6" fill="#15803d"/>
    <text x="188" y="108" font-size="11.5" font-weight="800" fill="#14532d">✓ Dinding sel</text>
    <text x="188" y="130" font-size="11.5" font-weight="800" fill="#14532d">✓ Kloroplas</text>
    <text x="188" y="152" font-size="11.5" font-weight="800" fill="#0369a1">✓ Vakuola besar</text>
    <text x="188" y="174" font-size="11.5" font-weight="800" fill="#5b21b6">✓ Nukleus &amp; mito.</text>

    <rect x="330" y="54" width="286" height="164" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
    <text x="473" y="76" text-anchor="middle" font-size="13.5" font-weight="900" fill="#881337">Sel Hewan (Bentuk Lentur)</text>
    <ellipse cx="412" cy="142" rx="60" ry="50" fill="#fecdd3" stroke="#be123c" stroke-width="3"/>
    <circle cx="412" cy="142" r="16" fill="#7c3aed"/>
    <ellipse cx="380" cy="164" rx="10" ry="5" fill="#d97706"/>
    <text x="486" y="108" font-size="11.5" font-weight="800" fill="#9f1239">✕ Tanpa dinding sel</text>
    <text x="486" y="130" font-size="11.5" font-weight="800" fill="#9f1239">✕ Tanpa kloroplas</text>
    <text x="486" y="152" font-size="11.5" font-weight="800" fill="#b45309">✓ Lisosom &amp; sentriol</text>
    <text x="486" y="174" font-size="11.5" font-weight="800" fill="#5b21b6">✓ Nukleus &amp; mito.</text>
  `;
  return vis220Wrap(640, 234, vis220Header(title) + body);
}

// 38. Diagram Punnett Mendel atau Model Atom
export function vis220PunnettAtom(title, mode = 'punnett') {
  if (mode === 'atom') {
    const body = `
      <circle cx="176" cy="142" r="64" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>
      <circle cx="176" cy="142" r="38" fill="none" stroke="#64748b" stroke-width="2"/>
      <circle cx="176" cy="142" r="18" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
      <text x="176" y="146" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">p⁺ &amp; n⁰</text>
      <circle cx="176" cy="104" r="6" fill="#2563eb"/><circle cx="176" cy="180" r="6" fill="#2563eb"/>
      <circle cx="240" cy="142" r="6" fill="#2563eb"/><circle cx="112" cy="142" r="6" fill="#2563eb"/>

      <rect x="284" y="58" width="330" height="164" rx="14" fill="#ffffff" stroke="#c7d2fe" stroke-width="2"/>
      <text x="449" y="82" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1e1b4b">3 Partikel Subatom &amp; Notasi ᴬ_Z X</text>
      <text x="302" y="108" font-size="12.5" font-weight="800" fill="#991b1b">● Proton (p⁺): bermuatan positif, di inti (= Z)</text>
      <text x="302" y="132" font-size="12.5" font-weight="800" fill="#475569">● Neutron (n⁰): netral, di inti (= A − Z)</text>
      <text x="302" y="156" font-size="12.5" font-weight="800" fill="#1d4ed8">● Elektron (e⁻): negatif, mengelilingi inti</text>
      <text x="302" y="186" font-size="12" font-weight="800" fill="#047857">Ion positif (kation) = lepas e⁻ · Negatif (anion) = tangkap e⁻</text>
    `;
    return vis220Wrap(640, 238, vis220Header(title) + body);
  }
  const body = `
    <rect x="52" y="64" width="216" height="148" rx="12" fill="#ffffff" stroke="#4338ca" stroke-width="2"/>
    <line x1="124" y1="64" x2="124" y2="212" stroke="#4338ca" stroke-width="2"/>
    <line x1="196" y1="64" x2="196" y2="212" stroke="#4338ca" stroke-width="2"/>
    <line x1="52" y1="112" x2="268" y2="112" stroke="#4338ca" stroke-width="2"/>
    <line x1="52" y1="162" x2="268" y2="162" stroke="#4338ca" stroke-width="2"/>
    <text x="88" y="94" text-anchor="middle" font-size="13" font-weight="900" fill="#4338ca">P: Bb×Bb</text>
    <text x="160" y="94" text-anchor="middle" font-size="15" font-weight="900" fill="#1e1b4b">B</text>
    <text x="232" y="94" text-anchor="middle" font-size="15" font-weight="900" fill="#1e1b4b">b</text>
    <text x="88" y="142" text-anchor="middle" font-size="15" font-weight="900" fill="#1e1b4b">B</text>
    <text x="88" y="192" text-anchor="middle" font-size="15" font-weight="900" fill="#1e1b4b">b</text>
    <rect x="128" y="116" width="64" height="42" rx="6" fill="#dcfce7"/><text x="160" y="143" text-anchor="middle" font-size="15" font-weight="900" fill="#14532d">BB</text>
    <rect x="200" y="116" width="64" height="42" rx="6" fill="#dcfce7"/><text x="232" y="143" text-anchor="middle" font-size="15" font-weight="900" fill="#14532d">Bb</text>
    <rect x="128" y="166" width="64" height="42" rx="6" fill="#dcfce7"/><text x="160" y="193" text-anchor="middle" font-size="15" font-weight="900" fill="#14532d">Bb</text>
    <rect x="200" y="166" width="64" height="42" rx="6" fill="#fef3c7"/><text x="232" y="193" text-anchor="middle" font-size="15" font-weight="900" fill="#92400e">bb</text>

    <rect x="294" y="64" width="322" height="148" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
    <text x="455" y="90" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1e1b4b">Hasil Persilangan Monohibrid F₂</text>
    <text x="312" y="118" font-size="12.5" font-weight="800" fill="#14532d">• Rasio Fenotipe: 3 Dominan : 1 Resesif</text>
    <text x="312" y="144" font-size="12.5" font-weight="800" fill="#312e81">• Rasio Genotipe: 1 BB : 2 Bb : 1 bb</text>
    <text x="312" y="170" font-size="12" font-weight="800" fill="#92400e">• Sifat resesif (bb) hanya muncul bila</text>
    <text x="312" y="188" font-size="12" font-weight="800" fill="#92400e">  berpasangan homozigot resesif (tanpa B)</text>
  `;
  return vis220Wrap(640, 232, vis220Header(title) + body);
}

// 39. Kartu Konsep 2x2 / 3-Kolom Serbaguna (auto-wrap & anti-potong)
export function vis220ConceptCards(title, cards, footer = '') {
  // cards: [{ tag, head, sub, bg, accent }]
  const n = cards.length;
  const cols = n === 3 ? 3 : 2;
  const rows = Math.ceil(n / cols);
  const gap = 14;
  const pad = 20;
  const cw = Math.floor((640 - pad * 2 - gap * (cols - 1)) / cols);
  const maxHeadChars = Math.max(18, Math.floor((cw - 24) / (12.2 * 0.64)));
  const maxSubChars = Math.max(24, Math.floor((cw - 24) / (10.2 * 0.59)));
  const maxSubLines = n <= 3 ? 4 : 3;
  const parsed = cards.map((c) => {
    const headLines = vis220WrapLines(c.head || '', maxHeadChars, 2);
    const subLines = vis220WrapLines(c.sub || '', maxSubChars, maxSubLines);
    const needH = 44 + headLines.length * 15 + subLines.length * 13.5 + 12;
    return { c, headLines, subLines, needH };
  });
  const ch = Math.max(n <= 3 ? 114 : 96, ...parsed.map((p) => p.needH));
  const items = parsed
    .map(({ c, headLines, subLines }, i) => {
      const r = Math.floor(i / cols);
      const col = i % cols;
      const x = pad + col * (cw + gap);
      const y = 52 + r * (ch + 12);
      const headY = y + 50;
      const subY = headY + (headLines.length - 1) * 15 + 18;
      const headSvg = `<text x="${x + 12}" y="${headY}" font-size="${headLines.length > 1 ? 11.5 : 12.4}" font-weight="900" fill="#1e1b4b">${headLines.map((ln, li) => `<tspan x="${x + 12}" dy="${li === 0 ? 0 : 14}">${vis220Esc(ln)}</tspan>`).join('')}</text>`;
      const subSvg = subLines.length
        ? `<text x="${x + 12}" y="${subY}" font-size="10.2" font-weight="700" fill="#334155">${subLines.map((ln, li) => `<tspan x="${x + 12}" dy="${li === 0 ? 0 : 13.2}">${vis220Esc(ln)}</tspan>`).join('')}</text>`
        : '';
      return `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="12" fill="${c.bg || '#eef2ff'}" stroke="${c.accent || '#4338ca'}" stroke-width="2"/>
        <rect x="${x + 10}" y="${y + 10}" width="${Math.min(cw - 20, 146)}" height="22" rx="8" fill="${c.accent || '#4338ca'}"/>
        <text x="${x + 18}" y="${y + 25}" font-size="10.5" font-weight="900" fill="#ffffff">${vis220Esc(vis220WrapLines(c.tag || '', 20, 1)[0] || '')}</text>
        ${headSvg}${subSvg}`;
    })
    .join('');
  const h = 58 + rows * (ch + 12) + (footer ? 40 : 6);
  return vis220Wrap(640, h, vis220Header(title) + items + (footer ? vis220Footer(footer, h - 40) : ''));
}

// 40. Lima Lambang Perisai Pancasila (catatan: siluet resmi Garuda Pancasila gunakan aset terverifikasi UU No. 24/2009)
export function vis220PancasilaShield(title = 'Lima Lambang Perisai Pancasila') {
  const sila = [
    { no: 'Sila 1', label: 'Bintang', sub: 'Ketuhanan YME', bg: '#1e1b4b', fg: '#fde047', sym: '<polygon points="0,-16 4.7,-5 16,-5 6.8,2.5 10.5,14 0,7 -10.5,14 -6.8,2.5 -16,-5 -4.7,-5" fill="#fde047"/>' },
    { no: 'Sila 2', label: 'Rantai', sub: 'Kemanusiaan', bg: '#b91c1c', fg: '#fde047', sym: '<circle cx="-7" cy="0" r="8" fill="none" stroke="#fde047" stroke-width="3.5"/><rect x="0" y="-8" width="14" height="16" rx="3" fill="none" stroke="#fde047" stroke-width="3.5"/>' },
    { no: 'Sila 3', label: 'Pohon Beringin', sub: 'Persatuan', bg: '#f8fafc', fg: '#15803d', sym: '<rect x="-4" y="2" width="8" height="14" fill="#78350f"/><circle cx="0" cy="-6" r="14" fill="#15803d"/>' },
    { no: 'Sila 4', label: 'Kepala Banteng', sub: 'Musyawarah', bg: '#b91c1c', fg: '#f8fafc', sym: '<path d="M-15,-12 Q-8,-20 0,-10 Q8,-20 15,-12 L10,-4 L10,10 Q0,16 -10,10 L-10,-4 Z" fill="#1e293b" stroke="#f8fafc" stroke-width="1.8"/>' },
    { no: 'Sila 5', label: 'Padi & Kapas', sub: 'Keadilan Sosial', bg: '#f8fafc', fg: '#166534', sym: '<path d="M-10,14 Q-12,-4 -4,-14" fill="none" stroke="#d97706" stroke-width="3.5"/><circle cx="6" cy="-8" r="5" fill="#e2e8f0" stroke="#166534" stroke-width="2"/><circle cx="10" cy="1" r="5" fill="#e2e8f0" stroke="#166534" stroke-width="2"/><circle cx="5" cy="9" r="5" fill="#e2e8f0" stroke="#166534" stroke-width="2"/>' },
  ];
  const cards = sila.map((s, i) => {
    const x = 18 + i * 122;
    return `<rect x="${x}" y="54" width="114" height="126" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="${x + 12}" y="64" width="90" height="58" rx="12" fill="${s.bg}"/>
      <g transform="translate(${x + 57},93)">${s.sym}</g>
      <text x="${x + 57}" y="139" text-anchor="middle" font-size="10.5" font-weight="900" fill="#4338ca">${s.no}</text>
      <text x="${x + 57}" y="155" text-anchor="middle" font-size="11" font-weight="900" fill="#1e1b4b">${vis220Esc(s.label)}</text>
      <text x="${x + 57}" y="170" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">${vis220Esc(s.sub)}</text>`;
  }).join('');
  return vis220Wrap(640, 234, vis220Header(title) + cards + vis220Footer('Bulu Garuda (UU No. 24/2009): 17 sayap · 8 ekor · 19 pangkal ekor · 45 leher = 17-08-1945', 190));
}

// 41. Arah Mata Angin (8 Penjuru)
export function vis220CompassDirections(title = 'Delapan Arah Mata Angin') {
  const cx = 190, cy = 132, r = 68;
  const pts = [
    ['U', 0, -1], ['TL', 0.707, -0.707], ['T', 1, 0], ['TG', 0.707, 0.707],
    ['S', 0, 1], ['BD', -0.707, 0.707], ['B', -1, 0], ['BL', -0.707, -0.707],
  ];
  const labels = pts.map(([l, dx, dy]) => {
    const main = l.length === 1;
    return `<line x1="${cx}" y1="${cy}" x2="${(cx + dx * (r - 12)).toFixed(1)}" y2="${(cy + dy * (r - 12)).toFixed(1)}" stroke="${main ? '#1d4ed8' : '#94a3b8'}" stroke-width="${main ? 3 : 1.8}"/>
      <text x="${(cx + dx * (r + 8)).toFixed(1)}" y="${(cy + dy * (r + 8) + 4).toFixed(1)}" text-anchor="middle" font-size="${main ? 12.5 : 10}" font-weight="900" fill="${main ? '#be123c' : '#334155'}">${l}</text>`;
  }).join('');
  const legend = `<rect x="330" y="66" width="286" height="128" rx="14" fill="#eef2ff" stroke="#c7d2fe" stroke-width="2"/>
    <text x="348" y="92" font-size="12" font-weight="900" fill="#1e1b4b">U = Utara · T = Timur · S = Selatan · B = Barat</text>
    <text x="348" y="116" font-size="11" font-weight="800" fill="#334155">TL = Timur Laut (antara U &amp; T)</text>
    <text x="348" y="138" font-size="11" font-weight="800" fill="#334155">TG = Tenggara (antara T &amp; S)</text>
    <text x="348" y="160" font-size="11" font-weight="800" fill="#334155">BD = Barat Daya (antara S &amp; B)</text>
    <text x="348" y="182" font-size="11" font-weight="800" fill="#334155">BL = Barat Laut (antara B &amp; U)</text>`;
  return vis220Wrap(640, 232, vis220Header(title) + `<circle cx="${cx}" cy="${cy}" r="${r - 6}" fill="#ffffff" stroke="#312e81" stroke-width="2.5"/>` + labels + `<circle cx="${cx}" cy="${cy}" r="6" fill="#be123c"/>` + legend);
}

function svgNumberLine(title, min = 0, max = 10, jumps = [], footer = '') {
  const span = Math.max(1, max - min);
  const x0 = 46;
  const x1 = 594;
  const px = (v) => x0 + ((v - min) / span) * (x1 - x0);
  const step = span <= 12 ? 1 : span <= 24 ? 2 : Math.ceil(span / 10);
  let ticks = '';
  for (let v = min; v <= max; v += step) {
    const x = px(v);
    ticks += `<line x1="${x.toFixed(1)}" y1="128" x2="${x.toFixed(1)}" y2="144" stroke="#334155" stroke-width="2"/>
      <text x="${x.toFixed(1)}" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="#1e1b4b">${v}</text>`;
  }
  const arcs = (Array.isArray(jumps) ? jumps : []).map((j, i) => {
    const xa = px(j.from);
    const xb = px(j.to);
    const xm = (xa + xb) / 2;
    const h = 40 + (i % 2) * 18;
    const col = j.color || (i % 2 === 0 ? '#2563eb' : '#0f766e');
    return `<path d="M ${xa.toFixed(1)} 132 Q ${xm.toFixed(1)} ${(132 - h * 1.45).toFixed(1)} ${xb.toFixed(1)} 132" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="${xa.toFixed(1)}" cy="136" r="4.5" fill="${col}"/>
      <circle cx="${xb.toFixed(1)}" cy="136" r="5" fill="${col}" stroke="#fff" stroke-width="1.5"/>
      <rect x="${(xm - 56).toFixed(1)}" y="${(132 - h - 22).toFixed(1)}" width="112" height="20" rx="8" fill="${col}"/>
      <text x="${xm.toFixed(1)}" y="${(132 - h - 8).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">${vis220Esc(String(j.label || '').slice(0, 20))}</text>`;
  }).join('');
  const h = footer ? 220 : 186;
  const body = `${vis220Header(title)}
    <line x1="28" y1="136" x2="612" y2="136" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
    <polygon points="616,136 606,130 606,142" fill="#334155"/>
    <polygon points="24,136 34,130 34,142" fill="#334155"/>
    ${ticks}${arcs}${footer ? vis220Footer(footer, 178) : ''}`;
  return vis220Wrap(640, h, body);
}

function svgRatioBars(title, rows = [], footer = '') {
  const safeRows = (Array.isArray(rows) ? rows : []).map((r, i) => {
    const count = Math.max(1, Number(r.count ?? r.units ?? r.val ?? 1) || 1);
    return {
      label: r.label || '',
      count,
      color: r.color || ['#2563eb', '#0f766e', '#d97706', '#7c3aed'][i % 4],
      stroke: r.stroke || '#1e1b4b',
      unitText: r.unitText || '1',
      totalLabel: r.totalLabel || r.note || `${count} bagian`,
    };
  });
  return vis220RatioBars(title, safeRows, footer);
}

function svgFlowSteps(title, steps = [], footer = '') {
  const list = Array.isArray(steps) ? steps : [];
  const n = Math.max(1, list.length);
  const gap = 16;
  const pad = 22;
  const cw = (640 - pad * 2 - gap * (n - 1)) / n;
  const cards = list.map((st, i) => {
    const x = pad + i * (cw + gap);
    const col = ['#4338ca', '#0f766e', '#d97706', '#dc2626', '#7c3aed'][i % 5];
    const arrow = i < n - 1
      ? `<polygon points="${(x + cw + 3).toFixed(1)},92 ${(x + cw + gap - 3).toFixed(1)},98 ${(x + cw + 3).toFixed(1)},104" fill="#64748b"/>`
      : '';
    return `<rect x="${x.toFixed(1)}" y="52" width="${cw.toFixed(1)}" height="94" rx="12" fill="#fff" stroke="${col}" stroke-width="2"/>
      <rect x="${x.toFixed(1)}" y="52" width="${cw.toFixed(1)}" height="24" rx="10" fill="${col}"/>
      <text x="${(x + cw / 2).toFixed(1)}" y="68" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">${vis220Esc(st.head || st.label || `Langkah ${i + 1}`)}</text>
      <text x="${(x + cw / 2).toFixed(1)}" y="96" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1e1b4b">${vis220Esc(String(st.line1 || st.sub || '').slice(0, 22))}</text>
      <text x="${(x + cw / 2).toFixed(1)}" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${vis220Esc(String(st.line2 || '').slice(0, 24))}</text>
      <text x="${(x + cw / 2).toFixed(1)}" y="134" text-anchor="middle" font-size="10.5" font-weight="800" fill="${col}">${vis220Esc(String(st.line3 || '').slice(0, 24))}</text>
      ${arrow}`;
  }).join('');
  const h = footer ? 198 : 162;
  return vis220Wrap(640, h, vis220Header(title) + cards + (footer ? vis220Footer(footer, 156) : ''));
}

function svgClockFace(title, clocks = [], footer = '') {
  const list = Array.isArray(clocks) && clocks.length ? clocks : [{ h: 7, m: 0, label: '07.00' }, { h: 9, m: 30, label: '09.30' }];
  const n = list.length;
  const cw = 600 / n;
  const items = list.map((c, i) => {
    const cx = 20 + cw * (i + 0.5);
    const cy = 112;
    const r = Math.min(52, cw * 0.36);
    const hrAngle = (((Number(c.h || 0) % 12) + Number(c.m || 0) / 60) * 30 - 90) * Math.PI / 180;
    const minAngle = ((Number(c.m || 0) * 6) - 90) * Math.PI / 180;
    let marks = '';
    for (let k = 1; k <= 12; k++) {
      const a = (k * 30 - 90) * Math.PI / 180;
      const lx = cx + Math.cos(a) * (r - 12);
      const ly = cy + Math.sin(a) * (r - 12) + 3.5;
      marks += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="#334155">${k}</text>`;
    }
    return `<circle cx="${cx.toFixed(1)}" cy="${cy}" r="${r}" fill="#fff" stroke="#312e81" stroke-width="3.5"/>
      ${marks}
      <line x1="${cx.toFixed(1)}" y1="${cy}" x2="${(cx + Math.cos(hrAngle) * r * 0.5).toFixed(1)}" y2="${(cy + Math.sin(hrAngle) * r * 0.5).toFixed(1)}" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
      <line x1="${cx.toFixed(1)}" y1="${cy}" x2="${(cx + Math.cos(minAngle) * r * 0.72).toFixed(1)}" y2="${(cy + Math.sin(minAngle) * r * 0.72).toFixed(1)}" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="${cx.toFixed(1)}" cy="${cy}" r="4" fill="#1e1b4b"/>
      <text x="${cx.toFixed(1)}" y="${cy + r + 22}" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1e1b4b">${vis220Esc(c.label || '')}</text>`;
  }).join('');
  const h = footer ? 236 : 200;
  return vis220Wrap(640, h, vis220Header(title) + items + (footer ? vis220Footer(footer, 194) : ''));
}

function svgPlaceValue(title, cols = [], footer = '') {
  const bgs = ['#eef2ff', '#ecfdf5', '#fffbeb', '#fff1f2', '#ecfeff'];
  const accs = ['#4338ca', '#0f766e', '#d97706', '#be123c', '#0e7490'];
  const safe = (Array.isArray(cols) ? cols : []).map((c, i) => ({
    place: c.place || c.label || '',
    digit: c.digit ?? c.val ?? '',
    value: c.value || c.sub || '',
    bg: c.bg || bgs[i % bgs.length],
    accent: c.accent || c.color || accs[i % accs.length],
  }));
  return vis220PlaceValue(title, safe, footer);
}

function svgFractionPie(title, pies = [], footer = '') {
  const list = Array.isArray(pies) && pies.length ? pies : [{ num: 1, den: 2, label: '1/2', sub: '', color: '#2563eb' }];
  const n = list.length;
  const cw = 600 / n;
  const items = list.map((p, i) => {
    const cx = 20 + cw * (i + 0.5);
    const cy = 112;
    const r = Math.min(50, cw * 0.34);
    const den = Math.max(1, Number(p.den || 2));
    const num = Math.max(0, Math.min(den, Number(p.num || 1)));
    const col = p.color || ['#2563eb', '#0f766e', '#7c3aed', '#d97706'][i % 4];
    let slices = '';
    for (let s = 0; s < den; s++) {
      const a0 = (s / den) * Math.PI * 2 - Math.PI / 2;
      const a1 = ((s + 1) / den) * Math.PI * 2 - Math.PI / 2;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const large = (a1 - a0) > Math.PI ? 1 : 0;
      const fill = s < num ? col : '#f1f5f9';
      slices += `<path d="M ${cx.toFixed(1)} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fill}" stroke="#fff" stroke-width="2"/>`;
    }
    return `${slices}<circle cx="${cx.toFixed(1)}" cy="${cy}" r="${r}" fill="none" stroke="#334155" stroke-width="2"/>
      <text x="${cx.toFixed(1)}" y="${cy + r + 20}" text-anchor="middle" font-size="14" font-weight="900" fill="${col}">${vis220Esc(p.label || `${num}/${den}`)}</text>
      <text x="${cx.toFixed(1)}" y="${cy + r + 36}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${vis220Esc(String(p.sub || '').slice(0, 26))}</text>`;
  }).join('');
  const h = footer ? 248 : 210;
  return vis220Wrap(640, h, vis220Header(title) + items + (footer ? vis220Footer(footer, 206) : ''));
}

function svgCompareCards(title, cards = [], footer = '') {
  const mapped = (Array.isArray(cards) ? cards : []).map((c, i) => ({
    tag: c.badge || c.tag || `Poin ${i + 1}`,
    head: c.head || '',
    sub: [c.line1, c.line2].filter(Boolean).join(' · ') || c.sub || '',
    accent: c.accent || ['#4338ca', '#0f766e', '#d97706', '#be123c'][i % 4],
    bg: c.bg || ['#eef2ff', '#ecfdf5', '#fffbeb', '#fff1f2'][i % 4],
  }));
  return vis220ConceptCards(title, mapped, footer);
}

function svgBarChart(title, labels = [], values = [], unit = '', meanVal = null, footer = '') {
  const items = (Array.isArray(labels) ? labels : []).map((lbl, i) => ({
    label: String(lbl),
    val: Number((values || [])[i] ?? 0),
    unit,
  }));
  return vis220BarLineChart(title, items, meanVal, footer);
}

function svgLineChart(title, labels = [], values = [], unit = '', footer = '') {
  const vals = (Array.isArray(values) ? values : []).map(Number);
  const lbls = Array.isArray(labels) ? labels : [];
  const n = Math.max(2, vals.length);
  const minV = Math.min(...vals, 0) === 0 && Math.min(...vals) > 10 ? Math.min(...vals) - 2 : Math.min(...vals) - 2;
  const maxV = Math.max(...vals, 1) + 2;
  const x0 = 56;
  const x1 = 594;
  const y0 = 158;
  const y1 = 62;
  const pts = vals.map((v, i) => {
    const x = x0 + (i / (n - 1)) * (x1 - x0);
    const y = y0 - ((v - minV) / Math.max(1, maxV - minV)) * (y0 - y1);
    return { x, y, v, l: lbls[i] || '' };
  });
  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const dots = pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" fill="#4338ca" stroke="#fff" stroke-width="2"/>
    <text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1e1b4b">${p.v}${vis220Esc(unit || '')}</text>
    <text x="${p.x.toFixed(1)}" y="${y0 + 18}" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">${vis220Esc(String(p.l))}</text>`).join('');
  const h = footer ? 232 : 196;
  const body = `${vis220Header(title)}
    <line x1="${x0 - 8}" y1="${y0}" x2="${x1 + 10}" y2="${y0}" stroke="#64748b" stroke-width="2"/>
    <line x1="${x0 - 8}" y1="${y1 - 6}" x2="${x0 - 8}" y2="${y0}" stroke="#64748b" stroke-width="2"/>
    <polyline points="${poly}" fill="none" stroke="#4338ca" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}${footer ? vis220Footer(footer, 188) : ''}`;
  return vis220Wrap(640, h, body);
}

function svgRightTriangle(title, a = 'a', b = 'b', c = 'c', footer = '') {
  const body = `${vis220Header(title)}
    <polygon points="180,164 410,164 180,62" fill="#e0e7ff" stroke="#312e81" stroke-width="3" stroke-linejoin="round"/>
    <rect x="180" y="148" width="16" height="16" fill="none" stroke="#dc2626" stroke-width="2.5"/>
    <text x="150" y="118" text-anchor="end" font-size="13.5" font-weight="900" fill="#1d4ed8">${vis220Esc(a)}</text>
    <text x="295" y="184" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0f766e">${vis220Esc(b)}</text>
    <text x="315" y="102" text-anchor="start" font-size="14" font-weight="900" fill="#be123c">${vis220Esc(c)}</text>
    ${footer ? vis220Footer(footer, 198) : ''}`;
  return vis220Wrap(640, footer ? 242 : 200, body);
}

function svgFoodChain(title, nodes = [], footer = '') {
  const list = Array.isArray(nodes) && nodes.length ? nodes : [];
  if (!list.length) return vis220FoodChain(title);
  const steps = list.map((n) => ({
    head: n.role || '',
    line1: n.name || '',
    line2: n.sub || '',
    line3: '',
  }));
  return svgFlowSteps(title, steps, footer || 'Energi mengalir satu arah dari produsen menuju konsumen lalu pengurai');
}

function svgDensityBeaker(title = 'Massa Jenis (ρ = m ÷ V)') {
  const body = `${vis220Header(title)}
    <rect x="90" y="64" width="130" height="118" rx="8" fill="#dbeafe" stroke="#1e3a8a" stroke-width="3"/>
    <rect x="92" y="88" width="126" height="92" rx="4" fill="#93c5fd" opacity="0.7"/>
    <rect x="130" y="74" width="50" height="28" rx="5" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
    <text x="155" y="198" text-anchor="middle" font-size="12" font-weight="900" fill="#1d4ed8">Terapung (ρ &lt; air)</text>

    <rect x="255" y="64" width="130" height="118" rx="8" fill="#dbeafe" stroke="#1e3a8a" stroke-width="3"/>
    <rect x="257" y="88" width="126" height="92" rx="4" fill="#93c5fd" opacity="0.7"/>
    <rect x="295" y="120" width="50" height="28" rx="5" fill="#10b981" stroke="#065f46" stroke-width="2"/>
    <text x="320" y="198" text-anchor="middle" font-size="12" font-weight="900" fill="#0f766e">Melayang (ρ = air)</text>

    <rect x="420" y="64" width="130" height="118" rx="8" fill="#dbeafe" stroke="#1e3a8a" stroke-width="3"/>
    <rect x="422" y="88" width="126" height="92" rx="4" fill="#93c5fd" opacity="0.7"/>
    <rect x="460" y="150" width="50" height="28" rx="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
    <text x="485" y="198" text-anchor="middle" font-size="12" font-weight="900" fill="#be123c">Tenggelam (ρ &gt; air)</text>
    ${vis220Footer('Rumus: ρ = massa (m) ÷ volume (V) · Air murni ≈ 1 g/cm³ = 1.000 kg/m³', 214)}`;
  return vis220Wrap(640, 256, body);
}

function svgHeartCircuit(title = 'Empat Ruang Jantung & Peredaran Darah Ganda') {
  const body = `${vis220Header(title)}
    <rect x="30" y="86" width="130" height="66" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
    <text x="95" y="114" text-anchor="middle" font-size="13" font-weight="900" fill="#0c4a6e">PARU-PARU</text>
    <text x="95" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Tukar CO₂ → O₂</text>

    <rect x="235" y="64" width="84" height="52" rx="8" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="277" y="88" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1e3a8a">Serambi</text>
    <text x="277" y="102" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1e3a8a">Kanan</text>
    <rect x="235" y="118" width="84" height="58" rx="8" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
    <text x="277" y="144" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1e3a8a">Bilik</text>
    <text x="277" y="158" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1e3a8a">Kanan</text>

    <rect x="321" y="64" width="84" height="52" rx="8" fill="#fecaca" stroke="#b91c1c" stroke-width="2"/>
    <text x="363" y="88" text-anchor="middle" font-size="10.5" font-weight="900" fill="#7f1d1d">Serambi</text>
    <text x="363" y="102" text-anchor="middle" font-size="10.5" font-weight="900" fill="#7f1d1d">Kiri</text>
    <rect x="321" y="118" width="84" height="58" rx="8" fill="#fca5a5" stroke="#b91c1c" stroke-width="2"/>
    <text x="363" y="144" text-anchor="middle" font-size="10.5" font-weight="900" fill="#7f1d1d">Bilik</text>
    <text x="363" y="158" text-anchor="middle" font-size="10.5" font-weight="900" fill="#7f1d1d">Kiri</text>

    <rect x="480" y="86" width="130" height="66" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
    <text x="545" y="114" text-anchor="middle" font-size="13" font-weight="900" fill="#78350f">SELURUH TUBUH</text>
    <text x="545" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Pakai O₂ → CO₂</text>

    <path d="M 235 148 L 160 132" stroke="#1d4ed8" stroke-width="3" fill="none"/>
    <path d="M 160 102 L 321 76" stroke="#dc2626" stroke-width="2.8" fill="none" stroke-dasharray="5 3"/>
    <path d="M 405 148 L 480 132" stroke="#dc2626" stroke-width="3" fill="none"/>
    <path d="M 480 102 L 319 76" stroke="#1d4ed8" stroke-width="2.5" fill="none" stroke-dasharray="5 3"/>
    ${vis220Footer('Kecil: Bilik kanan → Paru → Serambi kiri · Besar: Bilik kiri → Tubuh → Serambi kanan', 194)}`;
  return vis220Wrap(640, 236, body);
}

function svgPunnett(title = 'Diagram Punnett', row = ['B', 'b'], col = ['B', 'b'], cells = ['BB', 'Bb', 'Bb', 'bb']) {
  const c = Array.isArray(cells) && cells.length >= 4 ? cells : ['BB', 'Bb', 'Bb', 'bb'];
  const body = `${vis220Header(title)}
    <rect x="200" y="64" width="80" height="44" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/>
    <text x="240" y="92" text-anchor="middle" font-size="15" font-weight="900" fill="#312e81">×</text>
    <rect x="280" y="64" width="80" height="44" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
    <text x="320" y="92" text-anchor="middle" font-size="16" font-weight="900" fill="#1e1b4b">${vis220Esc(col[0] || '')}</text>
    <rect x="360" y="64" width="80" height="44" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
    <text x="400" y="92" text-anchor="middle" font-size="16" font-weight="900" fill="#1e1b4b">${vis220Esc(col[1] || '')}</text>

    <rect x="200" y="108" width="80" height="44" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
    <text x="240" y="136" text-anchor="middle" font-size="16" font-weight="900" fill="#1e1b4b">${vis220Esc(row[0] || '')}</text>
    <rect x="280" y="108" width="80" height="44" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>
    <text x="320" y="136" text-anchor="middle" font-size="16" font-weight="900" fill="#4338ca">${vis220Esc(c[0])}</text>
    <rect x="360" y="108" width="80" height="44" fill="#fef3c7" stroke="#4338ca" stroke-width="2"/>
    <text x="400" y="136" text-anchor="middle" font-size="16" font-weight="900" fill="#92400e">${vis220Esc(c[1])}</text>

    <rect x="200" y="152" width="80" height="44" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
    <text x="240" y="180" text-anchor="middle" font-size="16" font-weight="900" fill="#1e1b4b">${vis220Esc(row[1] || '')}</text>
    <rect x="280" y="152" width="80" height="44" fill="#fef3c7" stroke="#4338ca" stroke-width="2"/>
    <text x="320" y="180" text-anchor="middle" font-size="16" font-weight="900" fill="#92400e">${vis220Esc(c[2])}</text>
    <rect x="360" y="152" width="80" height="44" fill="#dcfce7" stroke="#4338ca" stroke-width="2"/>
    <text x="400" y="180" text-anchor="middle" font-size="16" font-weight="900" fill="#166534">${vis220Esc(c[3])}</text>
    ${vis220Footer('Rasio genotipe: 1 BB : 2 Bb : 1 bb · Fenotipe dominan : resesif = 3 : 1', 206)}`;
  return vis220Wrap(640, 248, body);
}

function svgAtomModel(title = 'Struktur Atom Netral Karbon (₆C¹²)') {
  const body = `${vis220Header(title)}
    <circle cx="260" cy="134" r="68" fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="6 4"/>
    <circle cx="260" cy="134" r="42" fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="6 4"/>
    <circle cx="260" cy="134" r="20" fill="#fecaca" stroke="#dc2626" stroke-width="2.5"/>
    <text x="260" y="138" text-anchor="middle" font-size="10.5" font-weight="900" fill="#7f1d1d">6p⁺ 6n⁰</text>
    <circle cx="260" cy="92" r="6" fill="#2563eb"/><circle cx="260" cy="176" r="6" fill="#2563eb"/>
    <circle cx="192" cy="134" r="6" fill="#2563eb"/><circle cx="328" cy="134" r="6" fill="#2563eb"/>
    <circle cx="260" cy="66" r="6" fill="#2563eb"/><circle cx="260" cy="202" r="6" fill="#2563eb"/>
    <rect x="374" y="80" width="234" height="106" rx="12" fill="#eef2ff" stroke="#c7d2fe" stroke-width="2"/>
    <text x="392" y="106" font-size="12" font-weight="900" fill="#dc2626">● Proton (+) = Z = 6 (di inti)</text>
    <text x="392" y="130" font-size="12" font-weight="900" fill="#475569">● Neutron (0) = A − Z = 6</text>
    <text x="392" y="154" font-size="12" font-weight="900" fill="#2563eb">● Elektron (−) = 6 (di kulit)</text>
    <text x="392" y="174" font-size="11" font-weight="700" fill="#334155">Konfigurasi kulit: 2, 4</text>`;
  return vis220Wrap(640, 224, body);
}

export const MODUL_VISUALS_220 = {
  vis220Esc,
  vis220Wrap,
  vis220Header,
  vis220Footer,
  vis220RatioBars,
  vis220ScaleMap,
  vis220BarLineChart,
  vis220ProbTree,
  vis220FractionBars,
  vis220PlaceValue,
  vis220PercentGrid,
  vis220FactorTree,
  vis220NumberPattern,
  vis220UnitStairs,
  vis220TriangleFormula,
  vis220Angles,
  vis220Shapes2D,
  vis220Solids3D,
  vis220NumberLine,
  vis220BalanceScale,
  vis220CoordGrid,
  vis220Pythagoras,
  vis220SimilarTriangles,
  vis220Clock,
  vis220Counters,
  vis220LongDivision,
  vis220SolarSystem,
  vis220Eclipse,
  vis220PlateGizi,
  vis220BodyFlow,
  vis220ForceMagnet,
  vis220PlantPhoto,
  vis220PhaseTriangle,
  vis220FoodChain,
  vis220WaveOptics,
  vis220Circuit,
  vis220WaterCycle,
  vis220IndoMap,
  vis220PhScale,
  vis220Lever,
  vis220CellCompare,
  vis220PunnettAtom,
  vis220ConceptCards,
  vis220PancasilaShield,
  vis220CompassDirections,
  vis220WrapLines,
  // Adapter 35 helper svg* untuk modulPartA220.js
  svgNumberLine,
  svgRatioBars,
  svgShapes2D: (title) => vis220Shapes2D(title),
  svgFlowSteps,
  svgClockFace,
  svgPlaceValue,
  svgFractionPie,
  svgFactorTree: (title) => vis220FactorTree(title),
  svgCompareCards,
  svgUnitStairs: (title, units, downLabel, upLabel) => vis220UnitStairs(title, units, downLabel, upLabel),
  svgTriangleFormula: (title, top, left, right, formulas, footer) => vis220TriangleFormula(title, top, left, right, formulas, footer),
  svgAngles: (title) => vis220Angles(title),
  svgSolids3D: (title, mode) => vis220Solids3D(title, mode || 'poly'),
  svgMapScale: (title, scaleLabel, cmDist, realDist) => vis220ScaleMap(title, scaleLabel, parseFloat(cmDist) || 4, realDist || '2 km'),
  svgBarChart,
  svgProbTree: (title) => vis220ProbTree(title),
  svgCoordGrid: (title, mode, footer) => vis220CoordGrid(title, mode || 'linear', footer || ''),
  svgRightTriangle,
  svgLineChart,
  svgSolarSystem: (title) => vis220SolarSystem(title),
  svgEclipse: (title) => vis220Eclipse(title),
  svgMagnetField: (title) => vis220ForceMagnet(title, 'magnet'),
  svgPhotosynthesis: (title) => vis220PlantPhoto(title),
  svgPhaseTriangle: (title) => vis220PhaseTriangle(title),
  svgFoodChain,
  svgCircuitCompare: (title) => vis220Circuit(title),
  svgWaterCycle: (title) => vis220WaterCycle(title),
  svgPhScale: (title) => vis220PhScale(title),
  svgDensityBeaker,
  svgLever: (title) => vis220Lever(title),
  svgCellCompare: (title) => vis220CellCompare(title),
  svgWaveOptics: (title, mode) => vis220WaveOptics(title, mode || 'wave'),
  svgHeartCircuit,
  svgPunnett,
  svgAtomModel,
};

if (typeof globalThis !== 'undefined') {
  globalThis.KokoModulVisuals220 = MODUL_VISUALS_220;
}
