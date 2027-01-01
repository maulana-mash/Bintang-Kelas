// Bintang Kelas v2.2.0 — Bagian B: Modul Fokus Bahasa Indonesia, Bahasa Inggris & Pendidikan Pancasila
// Ekspor: MODUL_PART_B_220 (Object map { [id]: modul }) & globalThis.KokoModulPartB220
// 100% teks murni + inline SVG prosedural tajam (0 gambar raster, 0 audio/video baru, EYD Edisi V).

const svgEscB220 = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const svgWrapB220 = (w, h, body, bg = '#fbfaff') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="presentation" style="font-family:Nunito,Fredoka,system-ui,sans-serif"><rect width="${w}" height="${h}" rx="14" fill="${bg}"/>${body}</svg>`;

const svgFitFsB220 = (text, base, maxW) => {
  const s = String(text ?? '');
  if (!s.length) return base;
  const est = s.length * base * 0.62;
  return est <= maxW ? base : Math.max(8.4, Number(((maxW / (s.length * 0.62))).toFixed(1)));
};

const svgWrapLinesB220 = (text, maxChars, maxLines = 2) => {
  const words = String(text ?? '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= maxChars) cur += ' ' + w;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  if (lines.length <= maxLines) return lines;
  const out = lines.slice(0, maxLines);
  const last = out[maxLines - 1];
  out[maxLines - 1] = last.length > maxChars - 1 ? last.slice(0, maxChars - 1) + '…' : last;
  return out;
};

const svgFootB220 = (text, x, y, w, h, bg, fg, baseFs = 12.5) => {
  const t = String(text ?? '').replace(/\s+/g, ' ').trim();
  const maxW = w - 24;
  if (t.length * baseFs * 0.62 <= maxW) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${bg}"/><text x="${x + w / 2}" y="${y + Math.round(h * 0.65)}" text-anchor="middle" font-size="${baseFs}" font-weight="800" fill="${fg}">${svgEscB220(t)}</text>`;
  }
  const smallFs = Math.max(9.6, Number((maxW / (t.length * 0.62)).toFixed(1)));
  if (smallFs >= 9.6 && t.length <= 102) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${bg}"/><text x="${x + w / 2}" y="${y + Math.round(h * 0.64)}" text-anchor="middle" font-size="${smallFs}" font-weight="800" fill="${fg}">${svgEscB220(t)}</text>`;
  }
  const lines = svgWrapLinesB220(t, Math.floor(maxW / (9.4 * 0.6)), 2);
  return `<rect x="${x}" y="${y}" width="${w}" height="${Math.max(h, 32)}" rx="10" fill="${bg}"/><text x="${x + w / 2}" y="${y + 13}" text-anchor="middle" font-size="9.4" font-weight="800" fill="${fg}">${lines.map((ln, i) => `<tspan x="${x + w / 2}" dy="${i === 0 ? 0 : 12}">${svgEscB220(ln)}</tspan>`).join('')}</text>`;
};

// 1. Blok Suku Kata / Struktur Kalimat berwarna sejajar
function svgBlocksB220(title, blocks, footer = '') {
  const n = blocks.length;
  const gap = 14;
  const padX = 22;
  const bw = Math.floor((640 - padX * 2 - gap * (n - 1)) / n);
  const items = blocks
    .map((b, i) => {
      const x = padX + i * (bw + gap);
      const arrow =
        i < n - 1
          ? `<text x="${x + bw + gap / 2}" y="112" text-anchor="middle" font-size="22" font-weight="800" fill="#5840d6">${svgEscB220(b.sep || '+')}</text>`
          : '';
      return `<g>
        <rect x="${x}" y="54" width="${bw}" height="96" rx="14" fill="${b.bg}" stroke="${b.stroke || '#c8bff5'}" stroke-width="2"/>
        <rect x="${x + 10}" y="64" width="${bw - 20}" height="24" rx="12" fill="${b.badgeBg || '#4b35c4'}"/>
        <text x="${x + bw / 2}" y="80" text-anchor="middle" font-size="${svgFitFsB220(b.tag, 12, bw - 28)}" font-weight="800" fill="#ffffff">${svgEscB220(b.tag)}</text>
        <text x="${x + bw / 2}" y="115" text-anchor="middle" font-size="${svgFitFsB220(b.main, b.main.length > 12 ? 15 : 20, bw - 18)}" font-weight="900" fill="#1f194d">${svgEscB220(b.main)}</text>
        <text x="${x + bw / 2}" y="138" text-anchor="middle" font-size="${svgFitFsB220(b.sub || '', 12, bw - 18)}" font-weight="700" fill="#3f396b">${svgEscB220(b.sub || '')}</text>
      </g>${arrow}`;
    })
    .join('');
  const foot = footer ? svgFootB220(footer, 22, 164, 596, 32, '#ece8ff', '#241e54', 12.5) : '';
  return svgWrapB220(
    640,
    footer ? 210 : 168,
    `<text x="320" y="32" text-anchor="middle" font-size="${svgFitFsB220(title, 16, 600)}" font-weight="900" fill="#241e54">${svgEscB220(title)}</text>${items}${foot}`,
  );
}

// 2. Diagram Alir Berurutan (3–4 langkah)
function svgFlowB220(title, steps, footer = '') {
  const n = steps.length;
  const gap = 22;
  const padX = 18;
  const bw = Math.floor((640 - padX * 2 - gap * (n - 1)) / n);
  const body = steps
    .map((st, i) => {
      const x = padX + i * (bw + gap);
      const arrow =
        i < n - 1
          ? `<path d="M${x + bw + 4} 102 L${x + bw + gap - 5} 102" stroke="#5840d6" stroke-width="3" stroke-linecap="round"/><path d="M${x + bw + gap - 10} 96 L${x + bw + gap - 3} 102 L${x + bw + gap - 10} 108" fill="none" stroke="#5840d6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
          : '';
      return `<g>
        <rect x="${x}" y="52" width="${bw}" height="100" rx="14" fill="${st.bg || '#f4f1ff'}" stroke="${st.stroke || '#c4b8f7'}" stroke-width="2"/>
        <circle cx="${x + 22}" cy="72" r="12" fill="${st.accent || '#4b35c4'}"/>
        <text x="${x + 22}" y="77" text-anchor="middle" font-size="12.5" font-weight="900" fill="#ffffff">${i + 1}</text>
        <text x="${x + 40}" y="77" font-size="${svgFitFsB220(st.head, 13, bw - 48)}" font-weight="900" fill="#1f194d">${svgEscB220(st.head)}</text>
        <text x="${x + 12}" y="106" font-size="${svgFitFsB220(st.line1 || '', 12.5, bw - 22)}" font-weight="700" fill="#2c265c">${svgEscB220(st.line1 || '')}</text>
        <text x="${x + 12}" y="126" font-size="${svgFitFsB220(st.line2 || '', 12, bw - 22)}" font-weight="700" fill="#474178">${svgEscB220(st.line2 || '')}</text>
      </g>${arrow}`;
    })
    .join('');
  const foot = footer ? svgFootB220(footer, 18, 166, 604, 30, '#e9f8f2', '#0f5c43', 12) : '';
  return svgWrapB220(
    640,
    footer ? 210 : 168,
    `<text x="320" y="32" text-anchor="middle" font-size="${svgFitFsB220(title, 16, 600)}" font-weight="900" fill="#241e54">${svgEscB220(title)}</text>${body}${foot}`,
  );
}

// 3. Kartu Grid 2×2 (4 konsep/situasi/majas/rambu)
function svgGrid4B220(title, cards) {
  const body = cards
    .slice(0, 4)
    .map((c, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 18 + col * 308;
      const y = 48 + row * 94;
      return `<g>
        <rect x="${x}" y="${y}" width="296" height="82" rx="14" fill="${c.bg || '#ffffff'}" stroke="${c.stroke || '#cfc6f7'}" stroke-width="2"/>
        <rect x="${x + 10}" y="${y + 10}" width="276" height="24" rx="8" fill="${c.accent || '#4b35c4'}"/>
        <text x="${x + 20}" y="${y + 26}" font-size="${svgFitFsB220(c.head, 13, 256)}" font-weight="900" fill="#ffffff">${svgEscB220(c.head)}</text>
        <text x="${x + 16}" y="${y + 52}" font-size="${svgFitFsB220(c.line1 || '', 12.2, 266)}" font-weight="800" fill="#1f194d">${svgEscB220(c.line1 || '')}</text>
        <text x="${x + 16}" y="${y + 70}" font-size="${svgFitFsB220(c.line2 || '', 11.4, 266)}" font-weight="700" fill="#464075">${svgEscB220(c.line2 || '')}</text>
      </g>`;
    })
    .join('');
  return svgWrapB220(
    640,
    244,
    `<text x="320" y="30" text-anchor="middle" font-size="${svgFitFsB220(title, 16, 600)}" font-weight="900" fill="#241e54">${svgEscB220(title)}</text>${body}`,
  );
}

// 4. Perbandingan Dua Kolom (Kiri vs Kanan)
function svgCompareB220(title, left, right, footer = '') {
  const drawCol = (x, c) => `<g>
    <rect x="${x}" y="48" width="290" height="140" rx="14" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/>
    <rect x="${x}" y="48" width="290" height="34" rx="14" fill="${c.accent}"/>
    <rect x="${x}" y="68" width="290" height="14" fill="${c.accent}"/>
    <text x="${x + 145}" y="70" text-anchor="middle" font-size="${svgFitFsB220(c.head, 14, 264)}" font-weight="900" fill="#ffffff">${svgEscB220(c.head)}</text>
    ${(c.lines || [])
      .slice(0, 4)
      .map(
        (ln, i) =>
          `<text x="${x + 14}" y="${105 + i * 22}" font-size="${svgFitFsB220(ln, 12.5, 262)}" font-weight="${i === 0 ? 800 : 700}" fill="#1f194d">${svgEscB220(ln)}</text>`,
      )
      .join('')}
  </g>`;
  const foot = footer ? svgFootB220(footer, 18, 200, 604, 30, '#ece8ff', '#241e54', 12) : '';
  return svgWrapB220(
    640,
    footer ? 242 : 204,
    `<text x="320" y="30" text-anchor="middle" font-size="${svgFitFsB220(title, 16, 600)}" font-weight="900" fill="#241e54">${svgEscB220(title)}</text>
     ${drawCol(18, left)}
     <circle cx="320" cy="118" r="18" fill="#ffda48" stroke="#855a00" stroke-width="2"/>
     <text x="320" y="123" text-anchor="middle" font-size="12" font-weight="900" fill="#241e54">VS</text>
     ${drawCol(332, right)}${foot}`,
  );
}

// 5. Garis Waktu (Timeline 3–5 titik)
function svgTimelineB220(title, points, footer = '') {
  const n = points.length;
  const startX = 64;
  const endX = 576;
  const step = n > 1 ? (endX - startX) / (n - 1) : 0;
  const nodes = points
    .map((p, i) => {
      const cx = Math.round(startX + i * step);
      return `<g>
        <circle cx="${cx}" cy="92" r="16" fill="${p.color || '#4b35c4'}" stroke="#ffffff" stroke-width="3"/>
        <text x="${cx}" y="97" text-anchor="middle" font-size="${svgFitFsB220(p.badge || String(i + 1), 12, 26)}" font-weight="900" fill="#ffffff">${svgEscB220(p.badge || String(i + 1))}</text>
        <text x="${cx}" y="62" text-anchor="middle" font-size="${svgFitFsB220(p.top, 12.5, 110)}" font-weight="900" fill="#241e54">${svgEscB220(p.top)}</text>
        <rect x="${cx - 56}" y="118" width="112" height="52" rx="10" fill="${p.bg || '#f4f1ff'}" stroke="#cfc6f7" stroke-width="1.5"/>
        <text x="${cx}" y="139" text-anchor="middle" font-size="${svgFitFsB220(p.label, 12, 102)}" font-weight="800" fill="#1f194d">${svgEscB220(p.label)}</text>
        <text x="${cx}" y="158" text-anchor="middle" font-size="${svgFitFsB220(p.sub || '', 11.2, 102)}" font-weight="700" fill="#464075">${svgEscB220(p.sub || '')}</text>
      </g>`;
    })
    .join('');
  const foot = footer ? svgFootB220(footer, 20, 182, 600, 28, '#ece8ff', '#241e54', 11.8) : '';
  return svgWrapB220(
    640,
    footer ? 222 : 184,
    `<text x="320" y="28" text-anchor="middle" font-size="${svgFitFsB220(title, 16, 600)}" font-weight="900" fill="#241e54">${svgEscB220(title)}</text>
     <line x1="${startX}" y1="92" x2="${endX}" y2="92" stroke="#5840d6" stroke-width="5" stroke-linecap="round"/>
     ${nodes}${foot}`,
  );
}

// 6. Visual Khusus: Denah Sekolah & Mata Angin
function svgSchoolMapB220() {
  return svgWrapB220(
    640,
    240,
    `<text x="275" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">Denah Sederhana Koridor Sekolah</text>
     <g transform="translate(555,48)">
       <circle cx="0" cy="0" r="28" fill="#ece8ff" stroke="#5840d6" stroke-width="2"/>
       <path d="M0 -18 L6 0 L0 -5 L-6 0 Z" fill="#c0392b"/>
       <path d="M0 18 L6 0 L0 5 L-6 0 Z" fill="#5840d6"/>
       <text x="0" y="-20" text-anchor="middle" font-size="11" font-weight="900" fill="#1f194d">U</text>
       <text x="0" y="28" text-anchor="middle" font-size="10" font-weight="800" fill="#464075">S</text>
       <text x="21" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#464075">T</text>
       <text x="-21" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#464075">B</text>
     </g>
     <rect x="24" y="46" width="150" height="58" rx="12" fill="#e6f7f1" stroke="#146c51" stroke-width="2"/>
     <text x="99" y="72" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0f5c43">Kelas 2A</text>
     <text x="99" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#146c51">Sebelah Kiri</text>
     <rect x="190" y="46" width="158" height="58" rx="12" fill="#fff5d6" stroke="#b07200" stroke-width="2"/>
     <text x="269" y="72" text-anchor="middle" font-size="13.5" font-weight="900" fill="#6b4400">Perpustakaan</text>
     <text x="269" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c5200">Di Antara 2 Ruang</text>
     <rect x="364" y="46" width="144" height="58" rx="12" fill="#ece8ff" stroke="#5840d6" stroke-width="2"/>
     <text x="436" y="72" text-anchor="middle" font-size="13.5" font-weight="900" fill="#241e54">Ruang Guru</text>
     <text x="436" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4b35c4">Sebelah Kanan</text>
     <rect x="24" y="116" width="484" height="28" rx="8" fill="#e2e6f5"/>
     <text x="266" y="135" text-anchor="middle" font-size="12.5" font-weight="800" fill="#241e54">←  Koridor Utama Sekolah  →</text>
     <rect x="160" y="156" width="218" height="52" rx="12" fill="#fdecec" stroke="#c0392b" stroke-width="2"/>
     <text x="269" y="180" text-anchor="middle" font-size="13.5" font-weight="900" fill="#7f1d1d">Lapangan Upacara</text>
     <text x="269" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">Di Seberang Perpustakaan</text>
     <text x="320" y="229" text-anchor="middle" font-size="12" font-weight="800" fill="#3a3366">Periksa arah hadap sebelum menentukan kanan dan kiri!</text>`,
  );
}

// 7. Visual Khusus: Gunung Alur Cerita / Narrative Curve
function svgStoryArcB220(title, labels) {
  return svgWrapB220(
    640,
    225,
    `<text x="320" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">${svgEscB220(title)}</text>
     <path d="M40 170 L165 162 L335 64 L475 138 L600 156" fill="none" stroke="#5840d6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
     <circle cx="95" cy="166" r="10" fill="#146c51"/><circle cx="245" cy="116" r="10" fill="#b07200"/><circle cx="335" cy="64" r="12" fill="#c0392b"/><circle cx="475" cy="138" r="10" fill="#2563eb"/><circle cx="575" cy="154" r="10" fill="#5840d6"/>
     <text x="95" y="194" text-anchor="middle" font-size="12" font-weight="900" fill="#0f5c43">${svgEscB220(labels[0])}</text>
     <text x="220" y="102" text-anchor="middle" font-size="12" font-weight="900" fill="#7c5200">${svgEscB220(labels[1])}</text>
     <text x="335" y="46" text-anchor="middle" font-size="13" font-weight="900" fill="#991b1b">${svgEscB220(labels[2])}</text>
     <text x="488" y="122" text-anchor="middle" font-size="12" font-weight="900" fill="#1d4ed8">${svgEscB220(labels[3])}</text>
     <text x="565" y="186" text-anchor="middle" font-size="12" font-weight="900" fill="#3a28a0">${svgEscB220(labels[4])}</text>`,
  );
}

// 8. Visual Khusus: Pola Rima Puisi (a-b-a-b vs a-a-a-a)
function svgRhymeB220() {
  return svgWrapB220(
    640,
    210,
    `<text x="320" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">Mengenali Pola Rima Akhir Baris Puisi</text>
     <rect x="20" y="46" width="290" height="148" rx="14" fill="#f4f1ff" stroke="#b9aef2" stroke-width="2"/>
     <text x="165" y="70" text-anchor="middle" font-size="14" font-weight="900" fill="#4b35c4">Rima Silang (a – b – a – b)</text>
     <text x="36" y="98" font-size="13" font-weight="700" fill="#1f194d">Pagi cerah membuka har<tspan fill="#c0392b" font-weight="900">i</tspan>  (a)</text>
     <text x="36" y="122" font-size="13" font-weight="700" fill="#1f194d">Embun berkilau di atas dau<tspan fill="#146c51" font-weight="900">n</tspan>  (b)</text>
     <text x="36" y="146" font-size="13" font-weight="700" fill="#1f194d">Ayo belajar sepenuh hat<tspan fill="#c0392b" font-weight="900">i</tspan>  (a)</text>
     <text x="36" y="170" font-size="13" font-weight="700" fill="#1f194d">Bekal ilmu sepanjang tahu<tspan fill="#146c51" font-weight="900">n</tspan>  (b)</text>
     <rect x="330" y="46" width="290" height="148" rx="14" fill="#fffaf0" stroke="#e9c46a" stroke-width="2"/>
     <text x="475" y="70" text-anchor="middle" font-size="14" font-weight="900" fill="#824d00">Rima Terus (a – a – a – a)</text>
     <text x="346" y="98" font-size="13" font-weight="700" fill="#1f194d">Langkah kecil terus melaj<tspan fill="#4b35c4" font-weight="900">u</tspan>  (a)</text>
     <text x="346" y="122" font-size="13" font-weight="700" fill="#1f194d">Membuka lembar demi buk<tspan fill="#4b35c4" font-weight="900">u</tspan>  (a)</text>
     <text x="346" y="146" font-size="13" font-weight="700" fill="#1f194d">Hingga terang cita-citak<tspan fill="#4b35c4" font-weight="900">u</tspan>  (a)</text>
     <text x="346" y="170" font-size="13" font-weight="700" fill="#1f194d">Menjadi bintang kelas maj<tspan fill="#4b35c4" font-weight="900">u</tspan>  (a)</text>`,
  );
}

// 9. Visual Khusus: Mini Infografis Grafik Batang
function svgBarChartB220() {
  return svgWrapB220(
    640,
    225,
    `<text x="320" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">Cara Membaca Infografis: Jumlah Buku Dipinjam (Perpustakaan)</text>
     <line x1="76" y1="54" x2="76" y2="174" stroke="#241e54" stroke-width="2"/>
     <line x1="76" y1="174" x2="540" y2="174" stroke="#241e54" stroke-width="2"/>
     <text x="66" y="64" text-anchor="end" font-size="11.5" font-weight="800" fill="#464075">120</text>
     <text x="66" y="118" text-anchor="end" font-size="11.5" font-weight="800" fill="#464075">60</text>
     <text x="66" y="174" text-anchor="end" font-size="11.5" font-weight="800" fill="#464075">0</text>
     <rect x="115" y="102" width="66" height="72" rx="8" fill="#5840d6"/><text x="148" y="96" text-anchor="middle" font-size="12.5" font-weight="900" fill="#241e54">72</text><text x="148" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#241e54">Cerita</text>
     <rect x="225" y="64" width="66" height="110" rx="8" fill="#146c51"/><text x="258" y="58" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0f5c43">110</text><text x="258" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#241e54">Sains</text>
     <rect x="335" y="120" width="66" height="54" rx="8" fill="#b07200"/><text x="368" y="114" text-anchor="middle" font-size="12.5" font-weight="900" fill="#7c5200">54</text><text x="368" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#241e54">Sejarah</text>
     <rect x="445" y="88" width="66" height="86" rx="8" fill="#2563eb"/><text x="478" y="82" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1d4ed8">86</text><text x="478" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#241e54">Komik Edu</text>
     <text x="320" y="214" text-anchor="middle" font-size="12" font-weight="800" fill="#464075">Selalu cek: 1) Judul  ·  2) Satuan Sumbu (buah/ribuan/%)  ·  3) Sumber &amp; Tahun Data</text>`,
  );
}

// 10. Visual Khusus: 6 Posisi Prepositions of Place (Bola & Kotak)
function svgPrepositionsB220() {
  const cells = [
    { label: 'IN (di dalam)', draw: (x, y) => `<rect x="${x + 56}" y="${y + 24}" width="64" height="44" rx="6" fill="#ece8ff" stroke="#4b35c4" stroke-width="2.5"/><circle cx="${x + 88}" cy="${y + 48}" r="13" fill="#e11d48"/>` },
    { label: 'ON (di atas nempel)', draw: (x, y) => `<rect x="${x + 56}" y="${y + 38}" width="64" height="34" rx="6" fill="#ece8ff" stroke="#4b35c4" stroke-width="2.5"/><circle cx="${x + 88}" cy="${y + 24}" r="13" fill="#e11d48"/>` },
    { label: 'UNDER (di bawah)', draw: (x, y) => `<rect x="${x + 52}" y="${y + 18}" width="72" height="14" rx="4" fill="#4b35c4"/><line x1="${x + 60}" y1="${y + 32}" x2="${x + 60}" y2="${y + 72}" stroke="#4b35c4" stroke-width="4"/><line x1="${x + 116}" y1="${y + 32}" x2="${x + 116}" y2="${y + 72}" stroke="#4b35c4" stroke-width="4"/><circle cx="${x + 88}" cy="${y + 58}" r="13" fill="#e11d48"/>` },
    { label: 'NEXT TO (di samping)', draw: (x, y) => `<rect x="${x + 42}" y="${y + 30}" width="54" height="40" rx="6" fill="#ece8ff" stroke="#4b35c4" stroke-width="2.5"/><circle cx="${x + 116}" cy="${y + 55}" r="13" fill="#e11d48"/>` },
    { label: 'BEHIND (di belakang)', draw: (x, y) => `<circle cx="${x + 104}" cy="${y + 36}" r="13" fill="#e11d48"/><rect x="${x + 56}" y="${y + 30}" width="56" height="42" rx="6" fill="#ece8ff" stroke="#4b35c4" stroke-width="2.5"/>` },
    { label: 'BETWEEN (di antara 2)', draw: (x, y) => `<rect x="${x + 26}" y="${y + 32}" width="38" height="38" rx="6" fill="#ece8ff" stroke="#4b35c4" stroke-width="2.5"/><circle cx="${x + 88}" cy="${y + 56}" r="13" fill="#e11d48"/><rect x="${x + 112}" y="${y + 32}" width="38" height="38" rx="6" fill="#ece8ff" stroke="#4b35c4" stroke-width="2.5"/>` },
  ];
  const body = cells
    .map((c, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = 18 + col * 206;
      const y = 44 + row * 104;
      return `<g><rect x="${x}" y="${y}" width="192" height="94" rx="12" fill="#ffffff" stroke="#d5cdf6" stroke-width="1.8"/>${c.draw(x, y)}<text x="${x + 96}" y="${y + 87}" text-anchor="middle" font-size="12" font-weight="900" fill="#241e54">${svgEscB220(c.label)}</text></g>`;
    })
    .join('');
  return svgWrapB220(
    640,
    256,
    `<text x="320" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">Visual Posisi Benda — Prepositions of Place</text>${body}`,
  );
}

// 11. Visual Khusus: Jam 4 Zona Bahasa Inggris
function svgClockZonesB220() {
  return svgWrapB220(
    640,
    228,
    `<text x="320" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">4 Zona Utama Membaca Jam dalam Bahasa Inggris</text>
     <g transform="translate(320,124)">
       <path d="M0 -72 A72 72 0 0 1 0 72 Z" fill="#e6f7f1"/>
       <path d="M0 72 A72 72 0 0 1 0 -72 Z" fill="#fff5d6"/>
       <circle cx="0" cy="0" r="72" fill="none" stroke="#4b35c4" stroke-width="3.5"/>
       <line x1="0" y1="0" x2="0" y2="-50" stroke="#4b35c4" stroke-width="4" stroke-linecap="round"/>
       <line x1="0" y1="0" x2="36" y2="0" stroke="#146c51" stroke-width="4" stroke-linecap="round"/>
       <circle cx="0" cy="0" r="5" fill="#241e54"/>
       <text x="0" y="-54" text-anchor="middle" font-size="12" font-weight="900" fill="#241e54">12</text>
       <text x="58" y="4" text-anchor="middle" font-size="12" font-weight="900" fill="#0f5c43">3</text>
       <text x="0" y="64" text-anchor="middle" font-size="12" font-weight="900" fill="#241e54">6</text>
       <text x="-58" y="4" text-anchor="middle" font-size="12" font-weight="900" fill="#7c5200">9</text>
       <text x="30" y="-20" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f5c43">PAST</text>
       <text x="-30" y="-20" text-anchor="middle" font-size="11.5" font-weight="900" fill="#7c5200">TO</text>
     </g>
     <rect x="20" y="54" width="186" height="54" rx="12" fill="#fff5d6" stroke="#c88a00" stroke-width="2"/>
     <text x="113" y="76" text-anchor="middle" font-size="13" font-weight="900" fill="#6b4400">:45 → A quarter to [H+1]</text>
     <text x="113" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c5200">07:45 = quarter to eight</text>
     <rect x="434" y="54" width="186" height="54" rx="12" fill="#e6f7f1" stroke="#146c51" stroke-width="2"/>
     <text x="527" y="76" text-anchor="middle" font-size="13" font-weight="900" fill="#0f5c43">:15 → A quarter past [H]</text>
     <text x="527" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#146c51">07:15 = quarter past seven</text>
     <rect x="20" y="138" width="186" height="54" rx="12" fill="#ece8ff" stroke="#5840d6" stroke-width="2"/>
     <text x="113" y="160" text-anchor="middle" font-size="13" font-weight="900" fill="#241e54">:00 → [H] o’clock</text>
     <text x="113" y="180" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4b35c4">07:00 = seven o’clock</text>
     <rect x="434" y="138" width="186" height="54" rx="12" fill="#ece8ff" stroke="#5840d6" stroke-width="2"/>
     <text x="527" y="160" text-anchor="middle" font-size="13" font-weight="900" fill="#241e54">:30 → Half past [H]</text>
     <text x="527" y="180" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4b35c4">07:30 = half past seven</text>`,
  );
}

// 12. Visual Khusus: Peta Giving Directions (Belok Kiri/Kanan/Lurus)
function svgDirectionsMapB220() {
  return svgWrapB220(
    640,
    236,
    `<text x="320" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">City Map — Giving &amp; Asking Directions</text>
     <rect x="22" y="102" width="596" height="36" fill="#d9dff2"/>
     <rect x="292" y="42" width="44" height="176" fill="#d9dff2"/>
     <text x="150" y="125" text-anchor="middle" font-size="12" font-weight="900" fill="#241e54">MELATI STREET</text>
     <text x="485" y="125" text-anchor="middle" font-size="12" font-weight="900" fill="#241e54">MELATI STREET</text>
     <rect x="34" y="46" width="116" height="48" rx="10" fill="#e6f7f1" stroke="#146c51" stroke-width="2"/><text x="92" y="75" text-anchor="middle" font-size="13" font-weight="900" fill="#0f5c43">School</text>
     <rect x="164" y="46" width="116" height="48" rx="10" fill="#fff5d6" stroke="#b07200" stroke-width="2"/><text x="222" y="75" text-anchor="middle" font-size="13" font-weight="900" fill="#6b4400">Library</text>
     <rect x="350" y="46" width="122" height="48" rx="10" fill="#ece8ff" stroke="#5840d6" stroke-width="2"/><text x="411" y="75" text-anchor="middle" font-size="13" font-weight="900" fill="#241e54">Post Office</text>
     <rect x="486" y="46" width="120" height="48" rx="10" fill="#fdecec" stroke="#c0392b" stroke-width="2"/><text x="546" y="75" text-anchor="middle" font-size="13" font-weight="900" fill="#7f1d1d">Hospital</text>
     <rect x="350" y="148" width="122" height="48" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/><text x="411" y="177" text-anchor="middle" font-size="13" font-weight="900" fill="#0c4a6e">City Park</text>
     <path d="M314 210 L314 120 L405 120" fill="none" stroke="#e11d48" stroke-width="4" stroke-dasharray="7 5" stroke-linecap="round"/>
     <polygon points="414,120 401,113 401,127" fill="#e11d48"/>
     <rect x="34" y="152" width="244" height="58" rx="10" fill="#ffffff" stroke="#c7bff5" stroke-width="1.8"/>
     <text x="46" y="173" font-size="12" font-weight="900" fill="#241e54">↑ Go straight · ← Turn left · → Turn right</text>
     <text x="46" y="194" font-size="11.5" font-weight="700" fill="#464075">Post Office is ACROSS FROM City Park.</text>`,
  );
}

// 13. Visual Khusus: Transformasi Silang Passive Voice
function svgPassiveCrossB220() {
  return svgWrapB220(
    640,
    220,
    `<text x="320" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">Pola Tukar Posisi: Active Voice → Passive Voice</text>
     <rect x="24" y="48" width="166" height="44" rx="10" fill="#ece8ff" stroke="#5840d6" stroke-width="2"/><text x="107" y="75" text-anchor="middle" font-size="13.5" font-weight="900" fill="#241e54">Active: The chef (S)</text>
     <rect x="218" y="48" width="188" height="44" rx="10" fill="#fff5d6" stroke="#b07200" stroke-width="2"/><text x="312" y="75" text-anchor="middle" font-size="13.5" font-weight="900" fill="#6b4400">cooks (V1)</text>
     <rect x="434" y="48" width="182" height="44" rx="10" fill="#e6f7f1" stroke="#146c51" stroke-width="2"/><text x="525" y="75" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0f5c43">the soup (O)</text>
     <path d="M510 96 L125 144" stroke="#146c51" stroke-width="3" stroke-linecap="round"/>
     <path d="M125 96 L510 144" stroke="#5840d6" stroke-width="2.5" stroke-dasharray="6 4" stroke-linecap="round"/>
     <path d="M312 96 L312 144" stroke="#b07200" stroke-width="3" stroke-linecap="round"/>
     <rect x="24" y="148" width="174" height="46" rx="10" fill="#e6f7f1" stroke="#146c51" stroke-width="2.5"/><text x="111" y="176" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0f5c43">The soup (S baru)</text>
     <rect x="214" y="148" width="204" height="46" rx="10" fill="#fff5d6" stroke="#b07200" stroke-width="2.5"/><text x="316" y="176" text-anchor="middle" font-size="13.5" font-weight="900" fill="#6b4400">is cooked (be + V3)</text>
     <rect x="434" y="148" width="182" height="46" rx="10" fill="#ece8ff" stroke="#5840d6" stroke-width="2"/><text x="525" y="176" text-anchor="middle" font-size="13.5" font-weight="900" fill="#241e54">by the chef</text>`,
  );
}

// 14. Visual Khusus: Perisai 5 Simbol Garuda Pancasila
function svgGarudaShieldB220() {
  return svgWrapB220(
    640,
    258,
    `<text x="320" y="26" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">Diagram Perisai 5 Simbol Sila Pancasila</text>
     <g transform="translate(220,42)">
       <path d="M20 8 H180 V106 C180 154 136 184 100 198 C64 184 20 154 20 106 Z" fill="#ffffff" stroke="#241e54" stroke-width="4"/>
       <line x1="20" y1="100" x2="180" y2="100" stroke="#241e54" stroke-width="5"/>
       <line x1="100" y1="8" x2="100" y2="196" stroke="#241e54" stroke-width="3"/>
       <rect x="22" y="10" width="76" height="87" fill="#c0392b"/><rect x="102" y="10" width="76" height="87" fill="#ffffff"/>
       <rect x="22" y="103" width="76" height="58" fill="#ffffff"/><rect x="102" y="103" width="76" height="58" fill="#c0392b"/>
       <rect x="66" y="64" width="68" height="68" rx="10" fill="#1e1b4b" stroke="#ffda48" stroke-width="3"/>
       <polygon points="100,74 106,90 123,90 109,100 114,116 100,106 86,116 91,100 77,90 94,90" fill="#ffda48"/>
       <text x="58" y="48" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">Sila 4</text>
       <text x="58" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fde68a">Banteng</text>
       <text x="142" y="48" text-anchor="middle" font-size="11.5" font-weight="900" fill="#146c51">Sila 3</text>
       <text x="142" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f5c43">Beringin</text>
       <text x="58" y="132" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f5c43">Sila 5</text>
       <text x="58" y="147" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7c5200">Padi-Kapas</text>
       <text x="142" y="132" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">Sila 2</text>
       <text x="142" y="147" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffda48">Rantai</text>
     </g>
     <rect x="18" y="54" width="194" height="44" rx="10" fill="#fdecec" stroke="#c0392b" stroke-width="1.8"/><text x="28" y="73" font-size="12" font-weight="900" fill="#7f1d1d">4. Kepala Banteng</text><text x="28" y="90" font-size="11" font-weight="700" fill="#991b1b">Musyawarah &amp; mufakat</text>
     <rect x="18" y="110" width="194" height="44" rx="10" fill="#fff5d6" stroke="#b07200" stroke-width="1.8"/><text x="28" y="129" font-size="12" font-weight="900" fill="#6b4400">5. Padi dan Kapas</text><text x="28" y="146" font-size="11" font-weight="700" fill="#7c5200">Adil, hemat &amp; makmur</text>
     <rect x="18" y="166" width="194" height="44" rx="10" fill="#ece8ff" stroke="#4b35c4" stroke-width="1.8"/><text x="28" y="185" font-size="12" font-weight="900" fill="#241e54">1. Bintang Emas (Tengah)</text><text x="28" y="202" font-size="11" font-weight="700" fill="#4b35c4">Ketuhanan Yang Maha Esa</text>
     <rect x="428" y="54" width="194" height="44" rx="10" fill="#e6f7f1" stroke="#146c51" stroke-width="1.8"/><text x="438" y="73" font-size="12" font-weight="900" fill="#0f5c43">3. Pohon Beringin</text><text x="438" y="90" font-size="11" font-weight="700" fill="#146c51">Persatuan Indonesia</text>
     <rect x="428" y="110" width="194" height="44" rx="10" fill="#fff5d6" stroke="#b07200" stroke-width="1.8"/><text x="438" y="129" font-size="12" font-weight="900" fill="#6b4400">2. Rantai Emas</text><text x="438" y="146" font-size="11" font-weight="700" fill="#7c5200">Kemanusiaan &amp; empati</text>
     <rect x="428" y="166" width="194" height="44" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/><text x="438" y="185" font-size="12" font-weight="900" fill="#1e293b">Garis Hitam Tengah</text><text x="438" y="202" font-size="11" font-weight="700" fill="#334155">Melambangkan Khatulistiwa</text>`,
  );
}

// 15. Visual Khusus: Piramida 7 Tingkat Peraturan Perundang-undangan
function svgHierarchyPyramidB220() {
  const tiers = [
    { w: 180, label: '1. UUD NRI Tahun 1945', bg: '#4b35c4', fg: '#ffffff' },
    { w: 238, label: '2. Ketetapan MPR (Tap MPR)', bg: '#5840d6', fg: '#ffffff' },
    { w: 298, label: '3. UU / Perppu (DPR + Presiden)', bg: '#2563eb', fg: '#ffffff' },
    { w: 360, label: '4. Peraturan Pemerintah (PP)', bg: '#0f766e', fg: '#ffffff' },
    { w: 422, label: '5. Peraturan Presiden (Perpres)', bg: '#15803d', fg: '#ffffff' },
    { w: 486, label: '6. Perda Provinsi (DPRD Prov + Gubernur)', bg: '#b45309', fg: '#ffffff' },
    { w: 552, label: '7. Perda Kabupaten / Kota (DPRD + Bupati/Wali Kota)', bg: '#991b1b', fg: '#ffffff' },
  ];
  const rows = tiers
    .map((t, i) => {
      const y = 42 + i * 28;
      const x = Math.round((640 - t.w) / 2);
      return `<rect x="${x}" y="${y}" width="${t.w}" height="24" rx="7" fill="${t.bg}"/><text x="320" y="${y + 16}" text-anchor="middle" font-size="12" font-weight="900" fill="${t.fg}">${svgEscB220(t.label)}</text>`;
    })
    .join('');
  return svgWrapB220(
    640,
    252,
    `<text x="320" y="26" text-anchor="middle" font-size="15.5" font-weight="900" fill="#241e54">Hierarki Peraturan Perundang-undangan (UU No. 12 Tahun 2011)</text>${rows}`,
  );
}

// 16. Visual Khusus: Timbangan Seimbang (Kewajiban ↔ Hak / Fakta ↔ Opini)
function svgScaleB220(title, leftHead, leftSub, rightHead, rightSub, footer) {
  return svgWrapB220(
    640,
    218,
    `<text x="320" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">${svgEscB220(title)}</text>
     <polygon points="320,118 292,164 348,164" fill="#5840d6"/>
     <rect x="266" y="164" width="108" height="12" rx="6" fill="#241e54"/>
     <line x1="120" y1="118" x2="520" y2="118" stroke="#241e54" stroke-width="5" stroke-linecap="round"/>
     <circle cx="320" cy="118" r="8" fill="#ffda48" stroke="#241e54" stroke-width="2.5"/>
     <rect x="34" y="54" width="212" height="58" rx="14" fill="#e6f7f1" stroke="#146c51" stroke-width="2.2"/>
     <text x="140" y="79" text-anchor="middle" font-size="14" font-weight="900" fill="#0f5c43">${svgEscB220(leftHead)}</text>
     <text x="140" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#146c51">${svgEscB220(leftSub)}</text>
     <rect x="394" y="54" width="212" height="58" rx="14" fill="#ece8ff" stroke="#5840d6" stroke-width="2.2"/>
     <text x="500" y="79" text-anchor="middle" font-size="14" font-weight="900" fill="#241e54">${svgEscB220(rightHead)}</text>
     <text x="500" y="99" text-anchor="middle" font-size="${svgFitFsB220(rightSub, 12, 194)}" font-weight="700" fill="#4b35c4">${svgEscB220(rightSub)}</text>
     ${svgFootB220(footer, 24, 180, 592, 28, '#fff5d6', '#6b4400', 11.5)}`,
  );
}

// 17. Visual Khusus: Siklus 3R Lingkungan
function svgCycle3RB220() {
  return svgWrapB220(
    640,
    216,
    `<text x="320" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">Prinsip 3R Peduli Lingkungan di Rumah &amp; Sekolah</text>
     <rect x="22" y="54" width="182" height="114" rx="16" fill="#e6f7f1" stroke="#146c51" stroke-width="2.2"/>
     <text x="113" y="82" text-anchor="middle" font-size="16" font-weight="900" fill="#0f5c43">1. REDUCE</text>
     <text x="113" y="104" text-anchor="middle" font-size="12.5" font-weight="800" fill="#146c51">Kurangi Sampah</text>
     <text x="113" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1f194d">Bawa botol minum &amp;</text>
     <text x="113" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1f194d">kotak bekal sendiri</text>
     <rect x="229" y="54" width="182" height="114" rx="16" fill="#ece8ff" stroke="#5840d6" stroke-width="2.2"/>
     <text x="320" y="82" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">2. REUSE</text>
     <text x="320" y="104" text-anchor="middle" font-size="12.5" font-weight="800" fill="#4b35c4">Pakai Ulang</text>
     <text x="320" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1f194d">Pakai tas kain &amp; sisi</text>
     <text x="320" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1f194d">kosong kertas bekas</text>
     <rect x="436" y="54" width="182" height="114" rx="16" fill="#fff5d6" stroke="#b07200" stroke-width="2.2"/>
     <text x="527" y="82" text-anchor="middle" font-size="16" font-weight="900" fill="#6b4400">3. RECYCLE</text>
     <text x="527" y="104" text-anchor="middle" font-size="12.5" font-weight="800" fill="#7c5200">Daur Ulang</text>
     <text x="527" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1f194d">Olah botol/kertas</text>
     <text x="527" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1f194d">jadi kompos/karya</text>
     <text x="320" y="196" text-anchor="middle" font-size="12.5" font-weight="800" fill="#241e54">Urutan terbaik: Kurangi dulu (Reduce) → Pakai ulang (Reuse) → Daur ulang (Recycle)</text>`,
  );
}

// 18. Visual Khusus: 5 Siluet Rumah Adat Nusantara
function svgHousesB220() {
  const houses = [
    { x: 18, name: 'Rumah Gadang', region: 'Sumatera Barat', shape: 'M24 94 Q60 66 96 94 L104 62 Q76 80 60 60 Q44 80 16 62 Z', fill: '#c0392b' },
    { x: 140, name: 'Joglo', region: 'Jawa Tengah', shape: 'M14 96 L44 74 L60 54 L76 74 L106 96 Z', fill: '#824d00' },
    { x: 262, name: 'Rumah Betang', region: 'Kalimantan Tengah', shape: 'M12 88 L60 62 L108 88 Z', fill: '#146c51' },
    { x: 384, name: 'Tongkonan', region: 'Sulawesi Selatan', shape: 'M12 64 Q60 92 108 64 L96 96 L24 96 Z', fill: '#4b35c4' },
    { x: 506, name: 'Honai', region: 'Papua', shape: 'M26 96 A34 38 0 0 1 94 96 Z', fill: '#b45309' },
  ];
  const body = houses
    .map(
      (h) => `<g transform="translate(${h.x},44)">
        <rect x="0" y="0" width="116" height="156" rx="12" fill="#ffffff" stroke="#d5cdf6" stroke-width="1.8"/>
        <path d="${h.shape}" fill="${h.fill}"/>
        <rect x="28" y="96" width="60" height="26" rx="4" fill="#f3efe6" stroke="${h.fill}" stroke-width="2"/>
        <text x="58" y="138" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1f194d">${svgEscB220(h.name)}</text>
        <text x="58" y="151" text-anchor="middle" font-size="10.5" font-weight="700" fill="#464075">${svgEscB220(h.region)}</text>
      </g>`,
    )
    .join('');
  return svgWrapB220(
    640,
    218,
    `<text x="320" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">Ciri Khas Atap 5 Rumah Adat Nusantara</text>${body}`,
  );
}

// 19. Visual Khusus: 3 Tangga Degrees of Comparison
function svgComparisonStepsB220() {
  return svgWrapB220(
    640,
    218,
    `<text x="320" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#241e54">3 Tingkat Perbandingan — Degrees of Comparison</text>
     <rect x="34" y="130" width="166" height="62" rx="12" fill="#e6f7f1" stroke="#146c51" stroke-width="2"/>
     <text x="117" y="154" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0f5c43">1. Positive (Setara)</text>
     <text x="117" y="176" text-anchor="middle" font-size="12" font-weight="800" fill="#146c51">as tall as</text>
     <rect x="236" y="92" width="168" height="100" rx="12" fill="#ece8ff" stroke="#5840d6" stroke-width="2"/>
     <text x="320" y="120" text-anchor="middle" font-size="13.5" font-weight="900" fill="#241e54">2. Comparative (2 hal)</text>
     <text x="320" y="144" text-anchor="middle" font-size="13" font-weight="900" fill="#4b35c4">taller than</text>
     <text x="320" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#464075">more careful than</text>
     <rect x="440" y="50" width="168" height="142" rx="12" fill="#fff5d6" stroke="#b07200" stroke-width="2"/>
     <text x="524" y="80" text-anchor="middle" font-size="13.5" font-weight="900" fill="#6b4400">3. Superlative (≥ 3 hal)</text>
     <text x="524" y="106" text-anchor="middle" font-size="13.5" font-weight="900" fill="#7c5200">the tallest</text>
     <text x="524" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6b4400">the most careful</text>
     <text x="524" y="156" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">Wajib ada "the"!</text>`,
  );
}

export const MODUL_PART_B_220 = {
  // =========================================================================
  // A. BAHASA INDONESIA — 22 MODUL FOKUS (KELAS 1–9, 0 SEL KOSONG)
  // =========================================================================
  'g1-bindo-1-huruf-suku': {
    id: 'g1-bindo-1-huruf-suku',
    mapel: 'bahasa-indonesia',
    kelas: [1, 2],
    judul: 'Mengenal Huruf Vokal, Konsonan, dan Suku Kata',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-indonesia', index: 6 },
    keywords: ['huruf vokal', 'konsonan', 'suku kata', 'bunyi awal', 'mengeja', 'abjad', 'pemenggalan kata'],
    visual: {
      svg: svgBlocksB220(
        'Cara Merangkai Huruf Menjadi Suku Kata & Kata Utuh',
        [
          { tag: 'Suku 1 (KV)', main: 'se', sub: 's (kons) + e (vok)', bg: '#e6f7f1', stroke: '#146c51', badgeBg: '#146c51', sep: '−' },
          { tag: 'Suku 2 (KV)', main: 'pe', sub: 'p (kons) + e (vok)', bg: '#fff5d6', stroke: '#b07200', badgeBg: '#b07200', sep: '−' },
          { tag: 'Suku 3 (KV)', main: 'da', sub: 'd (kons) + a (vok)', bg: '#ece8ff', stroke: '#5840d6', badgeBg: '#5840d6', sep: '→' },
          { tag: 'Kata Utuh', main: 'sepeda', sub: '3 tepuk tangan!', bg: '#fdecec', stroke: '#c0392b', badgeBg: '#c0392b' },
        ],
        '5 Huruf Vokal: a, i, u, e, o  ·  21 Huruf lainnya adalah Konsonan',
      ),
      caption: 'Setiap satu tepuk tangan saat melafalkan kata melambangkan satu suku kata.',
      alt: 'Diagram 4 blok warna merangkai suku kata se, pe, da menjadi kata sepeda',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Huruf Vokal dan Konsonan Bekerja Sama?',
        isi: [
          'Bayangkan huruf vokal (a, i, u, e, o) seperti suara penyanyi utama yang membuka mulut dengan lega. Tanpa vokal, huruf konsonan seperti b, k, m, p, s, dan t sulit diucapkan dengan jelas.',
          'Saat satu huruf konsonan digandengkan dengan satu huruf vokal, lahirlah suku kata (misalnya ba, bi, bu, be, bo). Dua atau tiga suku kata yang disusun berurutan akan membentuk kata bermakna.',
          "Cobalah menepuk tangan pelan setiap kali mengucapkan satu potongan bunyi: \"ma–ta\" (2 tepukan = 2 suku kata) dan \"se–pe–da\" (3 tepukan = 3 suku kata). Cara tepuk suku kata membuat membaca kata baru terasa seperti bermain irama!"
        ],
        poin: [
          'Jumlah huruf abjad Indonesia ada 26: terdiri atas 5 vokal (a, i, u, e, o) dan 21 konsonan.',
          'Setiap suku kata dalam bahasa Indonesia selalu memuat minimal satu huruf vokal sebagai inti bunyinya.',
          'Bertepuk tangan sekali di tiap hentian napas membantu anak mendengar jumlah suku kata secara alami.'
        ],
        tabel: {
          headers: ['Pola Suku Kata', 'Arti Pola', 'Contoh Kata', 'Jumlah Suku'],
          rows: [
            ['KV + KV', 'Konsonan–Vokal + Konsonan–Vokal', 'ro-ti, bo-la, me-ja', '2 suku kata'],
            ['V + KV', 'Vokal tunggal + Konsonan–Vokal', 'i-bu, a-pi, u-bi', '2 suku kata'],
            ['KV + KVK', 'Diakhiri huruf konsonan penutup', 'ka-pal, bu-lan, ta-man', '2 suku kata'],
            ['KV + KV + KVK', 'Tiga hentian bunyi', 'se-li-mut, ke-rin-ci', '3 suku kata'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Langkah Cepat Mengeja & Memenggal Kata',
        isi: ['Membaca tidak perlu mengeja satu-satu huruf ("b-o-l-a"), cukup langsung membunyikan satu suku kata utuh ("bo" lalu "la").'],
        poin: [
          'Kenali bunyi vokal di dalam suku kata lebih dahulu agar mulut siap membentuk suaranya.',
          'Pisahkan kata panjang menjadi potongan 2–3 huruf per suku kata.',
          'Gabungkan bunyinya tanpa jeda panjang hingga terdengar kata utuh yang akrab di telinga.'
        ],
        rumus: [
          { label: 'Pola baca cepat', teks: 'Bunyi Suku 1 + Bunyi Suku 2 (+ Suku 3) → Kata Utuh' },
          { label: 'Cek jumlah suku', teks: 'Jumlah suku kata = jumlah hentian tepuk tangan saat melafalkan' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Memenggal Kata Panjang',
        isi: ['Mari kita latih memenggal benda yang akrab di kamar tidur dengan bantuan tepukan.'],
        poin: ['Ucapkan perlahan dan dengarkan di mana suara berhenti sejenak.'],
        contohAnalog: {
          tanya: 'Berapa banyak suku kata pada kata "selimut" dan bagaimana pemenggalannya?',
          langkah: [
            "Pecah kata \"meja\" dengan tepukan bunyi: me – ja (2 suku kata).",
            "Amati suku kata pertama \"me\": huruf konsonan m bertemu huruf vokal e.",
            "Amati suku kata kedua \"ja\": huruf konsonan j bertemu huruf vokal a.",
            "Gabungkan bunyinya tanpa terputus: me-ja → \"meja\" (terdiri atas 2 vokal dan 2 konsonan)."
          ],
          hasil: 'Kata "selimut" memiliki 3 suku kata dengan pemenggalan se-li-mut.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Huruf Kembar Mirip yang Sering Tertukar',
        isi: ['Huruf b dan d serta p dan q adalah pasangan cermin yang paling sering menipu mata pemula.'],
        poin: [
          'Trik tangan kiri dan kanan: kepalkan kedua tangan dengan jempol ke atas; tangan kiri membentuk "b" (perut di kanan), tangan kanan membentuk "d" (perut di kiri).',
          'Jangan melompati konsonan penutup di ujung kata, karena "kaki" berbeda arti dengan "kaku" dan "paku" berbeda dengan "palu".',
          'Gabungan huruf "ng" dan "ny" adalah SATU bunyi konsonan utuh (contoh: bu-nga, bukan bun-ga).'
        ],
      },
    ],
    ringkasCepat: [
      'Huruf vokal ada 5 (a, i, u, e, o) dan konsonan ada 21.',
      'Gabungan huruf membentuk suku kata, lalu suku kata dirangkai menjadi kata bermakna.',
      'Tepuk tangan per hentian bunyi membantu menghitung jumlah suku kata dengan tepat.',
      'Perhatikan huruf cermin b vs d serta bunyi ganda "ng" dan "ny".'
    ],
  },

  'g1-bindo-1-baca-kata': {
    id: 'g1-bindo-1-baca-kata',
    mapel: 'bahasa-indonesia',
    kelas: [1],
    judul: 'Membaca Kata dan Kalimat Pendek Sehari-hari',
    durasiMenit: 6,
    keywords: ['kalimat pendek', 'membaca lancar', 'nama benda', 'spasi', 'makna kata', 'membaca nyaring'],
    visual: {
      svg: svgBlocksB220(
        'Susunan Kalimat Pendek yang Mudah Dipahami',
        [
          { tag: 'Siapa?', main: 'Nadia', sub: 'Huruf kapital di awal', bg: '#e6f7f1', stroke: '#146c51', badgeBg: '#146c51', sep: '+' },
          { tag: 'Melakukan apa?', main: 'menyiram', sub: 'Kata kegiatan', bg: '#fff5d6', stroke: '#b07200', badgeBg: '#b07200', sep: '+' },
          { tag: 'Benda / Tempat', main: 'melati.', sub: 'Ditutup tanda titik (.)', bg: '#ece8ff', stroke: '#5840d6', badgeBg: '#5840d6' },
        ],
        'Gunakan spasi di antara tiap kata agar mata mudah membaca batas katanya!',
      ),
      caption: 'Tiga bagian inti kalimat pendek: pelaku, kegiatan, dan benda/tempat sasaran.',
      alt: 'Tiga blok warna membentuk kalimat Nadia menyiram melati',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Dari Kata Tunggal Menjadi Kalimat Bermakna',
        isi: [
          'Satu kata seperti "sepatu" atau "minum" baru menyebutkan nama benda atau kegiatan saja. Ketika beberapa kata dirangkai secara urut—misalnya "Bagas melipat selimut."—barulah terbentuk kalimat pendek yang menyampaikan cerita utuh.',
          'Jarak kosong di antara dua kata disebut spasi. Bayangkan spasi seperti napas kecil agar kata-kata tidak saling bertabrakan.',
          "Bayangkan kata-kata seperti kepingan puzzle: \"Ibu\" (siapa), \"menyiram\" (melakukan apa), dan \"bunga\" (benda apa). Jika kepingan disusun acak (\"bunga menyiram ibu\"), artinya jadi aneh! Begitu disusun urut (\"Ibu menyiram bunga\"), pesannya langsung jernih."
        ],
        poin: [
          'Kalimat pendek selalu diawali huruf kapital (huruf besar) pada huruf paling pertama.',
          'Kalimat berita yang memberi kabar ditutup dengan tanda titik (.).',
          'Membaca dengan suara sedang membantu telinga ikut memeriksa apakah bunyinya sudah masuk akal.'
        ],
        tabel: {
          headers: ["Unsur Kalimat Pendek", "Pertanyaan Bantuan", "Contoh Kata", "Hasil Kalimat Utuh"],
          rows: [
            ["Pelaku (Siapa?)", "Siapa yang melakukan?", "Adik / Kucing / Ayah", "Adik membaca buku."],
            ["Kegiatan (Sedang apa?)", "Apa yang dikerjakan?", "membaca / minum / menyapu", "Kucing minum susu."],
            ["Benda / Tempat (Apa/Di mana?)", "Apa yang dikenai?", "buku / susu / halaman", "Ayah menyapu halaman."],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Resep Menyusun Kalimat Pendek',
        isi: ['Jika melihat kartu kata acak, cari dulu siapa orang atau hewan yang bergerak.'],
        poin: [
          'Langkah 1: Letakkan nama pelaku (Siapa?) di bagian paling depan.',
          'Langkah 2: Letakkan kata kegiatan (Sedang apa?) tepat di belakang pelaku.',
          'Langkah 3: Letakkan benda atau tempat di akhir, lalu tutup dengan tanda titik.'
        ],
        rumus: [
          { label: 'Pola kalimat pendek', teks: '[Pelaku] + [Kegiatan] + [Benda / Tempat] + .' },
          { label: 'Contoh utuh', teks: 'Kakak + mencuci + gelas + .' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyusun Kartu Kata Acak',
        isi: ['Amati cara merapikan tiga kata acak menjadi satu kalimat utuh.'],
        poin: ['Pastikan huruf pertama di awal kalimat diubah menjadi huruf kapital.'],
        contohAnalog: {
          tanya: 'Susunlah kata acak "mangga − mengupas − bibi" menjadi kalimat yang tepat.',
          langkah: [
            'Cari pelakunya terlebih dahulu: "Bibi" (ubah "b" menjadi kapital "B").',
            'Cari kata kegiatannya: "mengupas".',
            'Letakkan bendanya di akhir lalu tutup dengan tanda titik: "mangga.".'
          ],
          hasil: 'Bibi mengupas mangga.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Kebiasaan yang Membuat Salah Arti',
        isi: ['Membaca terlalu cepat sering membuat kita hanya melihat huruf depan lalu menebak sisa katanya.'],
        poin: [
          'Periksa kata mirip sampai huruf terakhir: "buku" ≠ "batu", "sapu" ≠ "satu", "lari" ≠ "hari".',
          'Saat menulis di buku, beri jarak sekitar satu jari kelingking (spasi) di antara dua kata.',
          'Berhenti sebentar di tanda titik sebelum memulai kalimat selanjutnya.'
        ],
      },
    ],
    ringkasCepat: [
      'Kalimat pendek tersusun dari pelaku, kegiatan, dan benda atau tempat.',
      'Beri spasi di antara tiap kata, huruf kapital di awal, dan tanda titik di akhir.',
      'Baca setiap kata hingga huruf terakhir agar maknanya tidak meleset.',
      "Susun kalimat pendek dengan urutan alami: Pelaku (Siapa) → Kegiatan (Melakukan apa) → Benda/Tempat."
    ],
  },

  'g1-bindo-1-sapaan-santun': {
    id: 'g1-bindo-1-sapaan-santun',
    mapel: 'bahasa-indonesia',
    kelas: [1, 2],
    judul: 'Kata Sapaan & Empat Kata Ajaib (Tolong, Maaf, Terima Kasih, Permisi)',
    durasiMenit: 6,
    keywords: ['kata ajaib', 'sapaan', 'tolong', 'maaf', 'terima kasih', 'permisi', 'berbicara santun'],
    visual: {
      svg: svgGrid4B220('Empat Kata Ajaib dalam Percakapan Sehari-hari', [
        { head: '1. TOLONG', line1: 'Saat meminta bantuan orang lain', line2: 'Contoh: "Tolong ambilkan penghapus."', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        { head: '2. TERIMA KASIH', line1: 'Setelah dibantu atau diberi sesuatu', line2: 'Contoh: "Terima kasih, Kakak!"', bg: '#ece8ff', stroke: '#5840d6', accent: '#5840d6' },
        { head: '3. MAAF', line1: 'Ketika tidak sengaja berbuat salah', line2: 'Contoh: "Maaf, aku menjatuhkan bukumu."', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
        { head: '4. PERMISI', line1: 'Saat lewat di depan orang / masuk ruang', line2: 'Contoh: "Permisi, Bu, saya mau lewat."', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
      ]),
      caption: 'Memilih kata ajaib sesuai situasi membuat teman, guru, dan keluarga merasa dihargai.',
      alt: 'Empat kartu warna menjelaskan situasi pemakaian kata tolong, terima kasih, maaf, dan permisi',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Empat Kata Ini Disebut Kata Ajaib?',
        isi: [
          'Kata santun disebut "kata ajaib" karena mampu mencairkan suasana, menenangkan hati orang yang kesal, dan mempererat persahabatan tanpa biaya apa pun.',
          'Selain empat kata ajaib (tolong, terima kasih, maaf, permisi), kita juga memakai kata sapaan yang hangat sesuai waktu: Selamat pagi, Selamat siang, Selamat sore, dan Selamat malam.',
          "Empat kata ajaib—Tolong, Maaf, Terima Kasih, dan Permisi—bekerja seperti kunci ramah yang membuat orang lain senang membantu kita. Mengucapkan kata sapaan yang tepat (Bu Guru, Pak, Kak, atau nama teman) menunjukkan rasa hormat dan sopan santun sejak dini."
        ],
        poin: [
          'Kata sapaan (Ibu, Bapak, Kakak, Nenek, atau nama teman) ditulis dengan huruf kapital saat dipakai menyapa langsung.',
          'Ungkapan santun yang tulus selalu disertai sikap tubuh ramah dan nada suara lembut.',
          'Membalas "Terima kasih" dengan "Sama-sama" melengkapi percakapan yang sopan.'
        ],
        tabel: {
          headers: ['Situasi Nyata', 'Kata Ajaib Tepat', 'Tindakan Pendukung'],
          rows: [
            ['Tidak bisa menjangkau buku di rak atas', 'Tolong', 'Sebutkan nama/sapaan dengan ramah'],
            ['Teman meminjamkan pensil warna', 'Terima kasih', 'Kembalikan barang dalam keadaan rapi'],
            ['Tidak sengaja menyenggol meja teman', 'Maaf', 'Bantu merapikan barang yang jatuh'],
            ['Berjalan melewati dua guru yang duduk', 'Permisi', 'Sedikit membungkukkan badan dan tersenyum'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Rumus Menyusun Kalimat Santun',
        isi: ['Sertakan sapaan di depan atau belakang kata ajaib agar kalimat terasa semakin akrab dan hormat.'],
        poin: [
          'Meminta bantuan: [Sapaan] + "tolong" + [hal yang diminta].',
          'Meminta maaf: "Maaf" + [sapaan] + [akui kesalahan] + [tawarkan perbaikan].',
          'Menyapa: [Salam waktu] + [sapaan sopan].'
        ],
        rumus: [
          { label: 'Pola minta tolong', teks: 'Kakak, tolong bantu aku membuka botol ini, ya.' },
          { label: 'Pola minta maaf', teks: 'Maaf ya, aku tidak sengaja. Biar aku bantu rapikan.' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menghadapi Kesalahan Tidak Sengaja',
        isi: ['Bayangkan situasi berikut terjadi di meja kelas saat jam istirahat.'],
        poin: ['Jangan lari atau menyalahkan orang lain; segera ucapkan maaf dan bantu membereskan.'],
        contohAnalog: {
          tanya: 'Rafa tidak sengaja menyenggol kotak pensil milik Lala hingga isinya berserakan di lantai. Kalimat santun apa yang sebaiknya diucapkan Rafa?',
          langkah: [
            'Kenali situasinya: Rafa melakukan kekeliruan yang tidak disengaja.',
            'Pilih kata ajaib yang tepat: "maaf".',
            'Lengkapi dengan tindakan bertanggung jawab, yaitu ikut memungut dan merapikan.'
          ],
          hasil: '"Maaf ya, Lala, aku tidak sengaja menyenggol kotak pensilmu. Biar aku bantu merapikannya."',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Sikap yang Mengurangi Kesantunan',
        isi: ['Kata yang baik akan terasa kurang nyaman bila diucapkan sambil berteriak atau memaksa.'],
        poin: [
          'Hindari memotong pembicaraan saat orang lain belum selesai berbicara.',
          'Jangan memberi julukan yang mengejek fisik atau nama orang tua teman.',
          'Saat menerima bantuan, jangan lupa mengucapkan "terima kasih" sebelum pergi.'
        ],
      },
    ],
    ringkasCepat: [
      'Tolong (minta bantu), Terima kasih (usai dibantu), Maaf (berbuat salah), Permisi (lewat/masuk).',
      'Sertakan sapaan sopan (Bu, Pak, Kak, atau nama teman) dan salam sesuai waktu.',
      'Ucapkan dengan nada lembut, tatapan ramah, dan tidak memotong pembicaraan.',
      "Empat kata ajaib: Tolong (minta bantuan), Maaf (akui salah), Terima Kasih (balas kebaikan), dan Permisi (lewat/meminta izin)."
    ],
  },

  'g1-bindo-1-cerita-gambar': {
    id: 'g1-bindo-1-cerita-gambar',
    mapel: 'bahasa-indonesia',
    kelas: [1],
    judul: 'Memahami Cerita Bergambar dan Urutan Peristiwa',
    durasiMenit: 6,
    keywords: ['cerita bergambar', 'tokoh', 'tempat kejadian', 'urutan gambar', 'pesan cerita', 'menyimak'],
    visual: {
      svg: svgFlowB220(
        'Alur 3 Panel Cerita Bergambar (Awal → Tengah → Akhir)',
        [
          { head: 'Panel 1: Awal', line1: 'Kenalkan tokoh &', line2: 'tempat kejadiannya', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
          { head: 'Panel 2: Tengah', line1: 'Ada kegiatan atau', line2: 'masalah yang muncul', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
          { head: 'Panel 3: Akhir', line1: 'Masalah selesai &', line2: 'perasaan tokoh lega', bg: '#ece8ff', stroke: '#5840d6', accent: '#5840d6' },
        ],
        'Amati ekspresi wajah, cuaca, dan benda di gambar untuk memahami isi cerita!',
      ),
      caption: 'Cerita bergambar selalu mengalir urut dari awal pengenalan, peristiwa tengah, sampai penyelesaian akhir.',
      alt: 'Diagram 3 panel cerita bergambar menunjukkan urutan awal, tengah, dan akhir',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Membaca Petunjuk dari Gambar dan Teks Bersamaan',
        isi: [
          'Dalam cerita bergambar, ilustrasi dan kalimat saling bekerja sama. Kadang teks hanya bilang "Kiki pulang basah kuyup", sementara gambarnya memperlihatkan langit mendung dan payung yang tertinggal di sekolah.',
          'Dengan mengamati gambar secara teliti, kita bisa mengetahui siapa tokohnya, di mana lokasinya, kapan waktunya (siang/malam), serta bagaimana perasaan tokoh tersebut.',
          "Membaca cerita bergambar seperti menonton film pendek yang berhenti di beberapa bingkai: ekspresi wajah tokoh (tersenyum, kaget, murung) dan benda di latar gambar sering menyimpan petunjuk penting yang melengkapi kalimat cerita!"
        ],
        poin: [
          'Tokoh: pelaku dalam cerita (bisa manusia maupun hewan).',
          'Ekspresi wajah: senyum lebar (gembira), mata berkaca-kaca (sedih), alis berkerut (bingung/marah).',
          'Urutan sebab–akibat: kejadian yang menjadi penyebab selalu datang LEBIH DULU daripada akibatnya.'
        ],
        tabel: {
          headers: ["Urutan Cerita", "Kata Penanda Waktu", "Apa yang Biasanya Terjadi?"],
          rows: [
            ["1. Awal (Mula-mula)", "Pagi itu, mula-mula, pertama", "Pengenalan tokoh, tempat, dan kegiatan awal"],
            ["2. Tengah (Kejadian)", "Tiba-tiba, kemudian, lalu", "Muncul masalah kecil atau kejadian utama"],
            ["3. Akhir (Penutup)", "Akhirnya, sesudah itu", "Masalah selesai dan tokoh mendapat pelajaran baik"],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Tiga Pertanyaan Detektif Saat Menyimak Cerita',
        isi: ['Biasakan menjawab tiga pertanyaan singkat ini begitu selesai membaca satu cerita bergambar.'],
        poin: [
          'Siapa tokoh utamanya?',
          'Di mana dan kapan peristiwa itu berlangsung?',
          'Apa yang terjadi di awal, tengah, dan akhir cerita?'
        ],
        rumus: [
          { label: 'Urutan logis', teks: 'Sebab (Awal) → Usaha/Kejadian (Tengah) → Hasil (Akhir)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengurutkan Tiga Kejadian Acak',
        isi: ['Mari kita susun tiga panel acak tentang Kiki si tupai kecil.'],
        poin: ['Tanyakan: peristiwa mana yang harus terjadi lebih dulu supaya peristiwa lain mungkin terjadi?'],
        contohAnalog: {
          tanya: 'Ada tiga gambar acak: (1) Kiki makan kenari bersama adiknya, (2) Kiki menemukan pohon kenari di tepi bukit, (3) Kiki memetik buah kenari yang matang. Mana urutan yang benar?',
          langkah: [
            'Kiki tidak bisa memetik kenari sebelum menemukan pohonnya → awal pasti nomor (2).',
            'Setelah menemukan pohon, barulah Kiki memetik buahnya → tengah nomor (3).',
            'Setelah kenari terkumpul, Kiki bisa memakannya bersama adiknya → akhir nomor (1).'
          ],
          hasil: 'Urutan yang logis adalah (2) → (3) → (1).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Mengarang di Luar Gambar & Teks',
        isi: ['Kadang kita langsung menebak akhir cerita hanya dari satu gambar pertama saja.'],
        poin: [
          'Periksa semua panel dari kiri ke kanan (dan dari atas ke bawah) sampai selesai.',
          'Pastikan jawaban atas pertanyaan cerita benar-benar terbukti oleh kalimat atau detail di dalam gambar.',
          "Perhatikan perubahan detail kecil antar gambar (seperti benda jatuh, cuaca berubah, atau senyum tokoh) agar urutan panel tidak tertukar!"
        ],
      },
    ],
    ringkasCepat: [
      'Gambar dan teks saling melengkapi untuk menjelaskan tokoh, latar, dan perasaan.',
      'Kejadian sebab selalu mendahului kejadian akibat (Awal → Tengah → Akhir).',
      'Gunakan pertanyaan siapa, di mana, dan apa yang terjadi untuk memahami isi cerita.',
      "Urutkan cerita bergambar dengan melihat alur Awal → Tengah (masalah/kejadian) → Akhir (penyelesaian)."
    ],
  },

  'g1-bindo-2-tanda-baca': {
    id: 'g1-bindo-2-tanda-baca',
    mapel: 'bahasa-indonesia',
    kelas: [2, 3],
    judul: 'Huruf Kapital dan Tanda Baca Titik, Tanya, dan Seru',
    durasiMenit: 6,
    keywords: ['huruf kapital', 'tanda titik', 'tanda tanya', 'tanda seru', 'kalimat berita', 'kalimat tanya', 'kalimat perintah'],
    visual: {
      svg: svgBlocksB220(
        'Tiga Lencana Tanda Baca di Akhir Kalimat',
        [
          { tag: 'Kalimat Berita', main: 'Titik  ( . )', sub: 'Memberi informasi', bg: '#e6f7f1', stroke: '#146c51', badgeBg: '#146c51', sep: '·' },
          { tag: 'Kalimat Tanya', main: 'Tanya  ( ? )', sub: 'Menanyakan sesuatu', bg: '#ece8ff', stroke: '#5840d6', badgeBg: '#5840d6', sep: '·' },
          { tag: 'Perintah / Seruan', main: 'Seru  ( ! )', sub: 'Ajakan / rasa kagum', bg: '#fff5d6', stroke: '#b07200', badgeBg: '#b07200' },
        ],
        'Huruf Kapital Wajib: Awal kalimat · Nama orang · Hari & Bulan · Nama kota/tempat',
      ),
      caption: 'Pilih tanda baca penutup kalimat sesuai maksud pembicara: memberi kabar, bertanya, atau mengajak/memerintah.',
      alt: 'Tiga blok warna menjelaskan tanda titik, tanda tanya, dan tanda seru',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Tanda Baca Seperti Rambu Lalu Lintas dalam Bacaan',
        isi: [
          'Bayangkan jalan raya tanpa lampu lalu lintas—semua kendaraan akan bingung kapan harus berhenti. Begitu pula tulisan: huruf kapital menandai awal kalimat atau nama khusus, sedangkan tanda titik (.), tanya (?), dan seru (!) memberi tahu pembaca nada suara yang tepat.',
          'Tanpa tanda baca, satu kalimat bisa salah dipahami: "Kamu sudah makan." (memberi kabar) berbeda nada dan maknanya dengan "Kamu sudah makan?" (bertanya).',
          "Bayangkan tanda baca seperti rambu lalu lintas di dalam bacaan: huruf kapital adalah lampu hijau penanda awal kalimat, tanda titik (.) adalah tanda berhenti penuh, tanda tanya (?) mengajak nada suara naik untuk bertanya, dan tanda seru (!) menunjukkan ajakan, perintah, atau rasa kagum!"
        ],
        poin: [
          'Huruf kapital wajib dipakai pada: huruf pertama awal kalimat, nama orang (Ardi, Siti), nama hari (Senin–Minggu), nama bulan (Januari–Desember), dan nama kota/geografi (Bandung, Sungai Brantas).',
          'Tanda titik (.) menutup kalimat berita yang berisi pernyataan fakta atau cerita.',
          'Tanda tanya (?) menutup kalimat yang mengandung kata tanya (apa, siapa, kapan, di mana, mengapa, bagaimana, berapa).',
          'Tanda seru (!) menutup kalimat perintah, larangan, ajakan ("Ayo..."), atau seruan kagum ("Wah, indahnya!").'
        ],
        tabel: {
          headers: ['Jenis Kalimat', 'Kata Penanda Umum', 'Tanda Akhir', 'Contoh Kalimat Benar'],
          rows: [
            ['Berita', 'Pernyataan biasa', 'Titik (.)', 'Rina berlatih biola setiap Rabu.'],
            ['Tanya', 'Apa, Siapa, Kapan, Di mana, Berapa', 'Tanya (?)', 'Di mana kamu meletakkan topi biru?'],
            ['Perintah / Ajakan', 'Tolong, Ayo, Mari, Jangan, -lah', 'Seru (!)', 'Ayo kita bersihkan papan tulis bersama!'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Cek Empat Langkah Menyunting Kalimat',
        isi: ['Setiap selesai menulis satu kalimat, jalankan 4 pemeriksaan cepat dari kiri ke kanan.'],
        poin: [
          '1. Apakah huruf paling depan sudah kapital?',
          '2. Apakah nama orang, hari, bulan, dan kota sudah kapital?',
          '3. Apakah nama benda/hewan biasa di tengah kalimat tetap huruf kecil?',
          '4. Apakah tanda akhir (., ?, atau !) sudah menempel rapi tanpa spasi di belakang kata terakhir?'
        ],
        rumus: [
          { label: 'Aturan spasi tanda baca', teks: 'Kata terakhir + tanda baca (langsung nempel) + 1 spasi + kalimat baru' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Memperbaiki Huruf Kapital dan Tanda Baca',
        isi: ['Amati kalimat mentah yang belum diberi huruf kapital dan tanda akhir berikut.'],
        poin: ['Tandai dulu semua kata khusus (nama orang dan kota) sebelum memilih tanda baca.'],
        contohAnalog: {
          tanya: 'Perbaiki penulisan kalimat: "kapan ardi berkunjung ke bandung"',
          langkah: [
            'Huruf pertama awal kalimat "kapan" diubah menjadi "Kapan".',
            'Nama orang "ardi" menjadi "Ardi" dan nama kota "bandung" menjadi "Bandung".',
            'Karena kalimat menanyakan waktu (diawali kata tanya "Kapan"), tutup dengan tanda tanya (?).'
          ],
          hasil: 'Kapan Ardi berkunjung ke Bandung?',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan Kapital yang Sering Muncul',
        isi: ['Tidak semua kata penting di tengah kalimat memakai huruf kapital!'],
        poin: [
          'Nama benda biasa, buah, bunga, atau hewan di tengah kalimat ditulis huruf kecil (contoh: "Ibu membeli mangga dan jeruk di pasar.").',
          'Jangan memberi spasi sebelum tanda titik/tanya/seru: tulis "Siapa namamu?" bukan "Siapa namamu ?".',
          'Kata "hari" dan "bulan" tetap kecil, yang kapital hanya NAMANYA: "hari Selasa", "bulan Agustus".'
        ],
      },
    ],
    ringkasCepat: [
      'Huruf kapital dipakai di awal kalimat, nama orang, nama hari, nama bulan, dan nama kota.',
      'Kalimat berita diakhiri (.), kalimat tanya diakhiri (?), dan perintah/ajakan diakhiri (!).',
      'Tanda baca ditulis menempel langsung pada huruf terakhir tanpa spasi sebelumnya.',
      "Huruf kapital wajib dipakai di awal kalimat, nama orang, nama hari, nama bulan, dan nama tempat/kota."
    ],
  },

  'g1-bindo-2-kalimat-spo': {
    id: 'g1-bindo-2-kalimat-spo',
    mapel: 'bahasa-indonesia',
    kelas: [2, 3],
    judul: 'Menyusun Kalimat Berpola S–P–O–K',
    durasiMenit: 6,
    keywords: ['kalimat spo', 'spok', 'subjek', 'predikat', 'objek', 'keterangan', 'kata kerja'],
    visual: {
      svg: svgBlocksB220(
        'Kereta Kalimat Berpola S – P – O – K',
        [
          { tag: 'S (Subjek)', main: 'Nenek', sub: 'Siapa pelakunya?', bg: '#e6f7f1', stroke: '#146c51', badgeBg: '#146c51', sep: '+' },
          { tag: 'P (Predikat)', main: 'merajut', sub: 'Melakukan apa?', bg: '#fff5d6', stroke: '#b07200', badgeBg: '#b07200', sep: '+' },
          { tag: 'O (Objek)', main: 'syal wol', sub: 'Apa sasarannya?', bg: '#ece8ff', stroke: '#5840d6', badgeBg: '#5840d6', sep: '+' },
          { tag: 'K (Keterangan)', main: 'di teras', sub: 'Di mana / kapan?', bg: '#fdecec', stroke: '#c0392b', badgeBg: '#c0392b' },
        ],
        'Syarat minimal kalimat utuh adalah S + P. Objek langsung menempel setelah Predikat tanpa kata depan!',
      ),
      caption: 'Bayangkan kalimat seperti rangkaian gerbong kereta: Subjek, Predikat, Objek, dan Keterangan.',
      alt: 'Empat gerbong warna S P O K membentuk kalimat Nenek merajut syal wol di teras',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Empat Gerbong Penyusun Kalimat Lengkap',
        isi: [
          'Kalimat yang rapi ibarat rangkaian gerbong kereta yang tersusun teratur: Subjek (S) sebagai lokomotif pelaku, Predikat (P) sebagai kegiatan atau keadaan, Objek (O) sebagai benda yang dikenai pekerjaan, dan Keterangan (K) untuk melengkapi tempat, waktu, atau cara.',
          'Dengan mengenal fungsi S–P–O–K, kita lebih mudah memahami maksud bacaan sekaligus menulis cerita yang tidak berbelit-belit.',
          "Bayangkan pola kalimat S–P–O–K seperti gerbong kereta yang rapi: lokomotifnya adalah SUBJEK (pelaku) diikuti PREDIKAT (aksi/kegiatan), lalu gerbong tambahan berupa OBJEK (sasaran langsung tanpa kata depan) dan KETERANGAN (waktu atau tempat)."
        ],
        poin: [
          'Subjek (S): menjawab pertanyaan "Siapa?" atau "Apa yang dibicarakan?"',
          'Predikat (P): biasanya berupa kata kerja (memanen, melukis, membaca) atau kata sifat/keadaan.',
          'Objek (O): benda/orang yang langsung dikenai kata kerja aktif (me-...) dan dapat dipindahkan ke depan saat diubah menjadi kalimat pasif (di-...).',
          'Keterangan (K): tambahan informasi tempat ("di kebun"), waktu ("kemarin sore"), atau alat ("dengan kuas").'
        ],
        tabel: {
          headers: ['Unsur', 'Pertanyaan Uji', 'Contoh dalam Kalimat', 'Ciri Khusus'],
          rows: [
            ['Subjek (S)', 'Siapa / apa pelakunya?', 'Paman', 'Biasanya kata benda atau nama orang'],
            ['Predikat (P)', 'Sedang melakukan apa?', 'memanen', 'Kata kerja inti dalam kalimat'],
            ['Objek (O)', 'Apa yang dikenai kerja?', 'jagung manis', 'Tanpa kata depan di/ke/dari'],
            ['Keterangan (K)', 'Di mana / kapan / bagaimana?', 'pada pagi hari', 'Bisa dipindah ke awal kalimat'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Trik Menemukan S–P–O–K Tanpa Bingung',
        isi: ['Mulailah selalu dengan mencari PREDIKAT (kata kegiatannya), baru temukan unsur di kiri dan kanannya.'],
        poin: [
          '1. Temukan kata kerjanya → itu Predikat (P).',
          '2. Tanyakan "Siapa yang [P]?" → jawabannya adalah Subjek (S).',
          '3. Tanyakan "Apa yang di-[P]?" → jawabannya adalah Objek (O).',
          '4. Sisa informasi tempat/waktu berawalan di/ke/pada/sejak → itu Keterangan (K).'
        ],
        rumus: [
          { label: 'Uji Objek (Pasif)', teks: 'Paman memanen jagung → Jagung dipanen Paman (terbukti "jagung" = Objek!)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Membedah Unsur Kalimat',
        isi: ['Gunakan uji empat pertanyaan untuk menemukan objek dalam kalimat tentang kegiatan kebun.'],
        poin: ['Bedakan benda sasaran kegiatan dengan keterangan waktunya.'],
        contohAnalog: {
          tanya: 'Pada kalimat "Paman memanen jagung manis di kebun.", bagian manakah yang berperan sebagai objek?',
          langkah: [
            'Temukan Predikat (kata kerja): "memanen".',
            'Tanyakan "Siapa yang memanen?" → "Paman" (Subjek).',
            'Tanyakan "Apa yang dipanen Paman?" → "jagung manis" (Objek, tanpa kata depan).',
            'Bagian "di kebun" menjawab "di mana?" sehingga berperan sebagai Keterangan Tempat.'
          ],
          hasil: 'Objek pada kalimat tersebut adalah "jagung manis".',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Objek vs Keterangan Tempat!',
        isi: ['Inilah jebakan yang paling sering mengecoh siswa kelas 2–4 SD.'],
        poin: [
          'Pada "Tono bermain di lapangan", kata "di lapangan" BUKAN objek karena diawali kata depan "di" (pola kalimatnya S–P–K).',
          'Tidak semua kalimat wajib punya Objek; kalimat seperti "Adik tidur pulas" sudah lengkap dengan pola S–P–K.',
          "Pada kalimat aktif berpredikat \"me-\" transitif (seperti \"membaca\", \"menulis\"), Objek bisa diubah menjadi Subjek saat kalimat dijadikan pasif (\"Buku dibaca Rani\"), sedangkan Keterangan tidak bisa!"
        ],
      },
    ],
    ringkasCepat: [
      'S = pelaku, P = kegiatan/keadaan, O = sasaran kegiatan, K = tempat/waktu/cara.',
      'Cara tercepat membedah kalimat adalah mencari Predikat (kata kerja) lebih dahulu.',
      'Frasa berawalan "di", "ke", "dari", atau "pada" adalah Keterangan, bukan Objek.',
      "Uji cepat fungsi kalimat: Subjek = Siapa, Predikat = Melakukan apa, Objek = Apa (tanpa di/ke), Keterangan = Di mana/Kapan."
    ],
  },

  'g1-bindo-2-denah-petunjuk': {
    id: 'g1-bindo-2-denah-petunjuk',
    mapel: 'bahasa-indonesia',
    kelas: [2, 3],
    judul: 'Membaca Denah Sekolah dan Petunjuk Arah',
    durasiMenit: 6,
    keywords: ['denah', 'petunjuk arah', 'kanan', 'kiri', 'di depan', 'di antara', 'di seberang', 'mata angin'],
    visual: {
      svg: svgSchoolMapB220(),
      caption: 'Perhatikan simbol mata angin (U = Utara) serta kata posisi: di samping, di antara, dan di seberang.',
      alt: 'Denah koridor sekolah berisi Kelas 2A, Perpustakaan, Ruang Guru, dan Lapangan Upacara beserta arah mata angin',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Denah Sangat Membantu Kita?',
        isi: [
          'Denah adalah gambaran sederhana tampak dari atas (seperti pandangan burung yang terbang di langit) untuk menunjukkan letak ruangan, bangunan, dan jalan agar pengunjung mudah menemukan tujuan.',
          'Membaca denah melatih kita memadukan arah mata angin (Utara, Selatan, Timur, Barat) dengan kata posisi sehari-hari (lurus, belok kiri, belok kanan, di antara, dan di seberang).',
          "Membaca denah melatih kita membayangkan posisi diri berdiri di atas jalan pada peta: arah kompas (Utara, Selatan, Timur, Barat) selalu tetap seperti patokan matahari terbit di Timur, sedangkan arah belok kanan/kiri bergantung ke mana wajah kita sedang menghadap!"
        ],
        poin: [
          'Di antara: sebuah tempat diapit oleh DUA tempat lain di sisi kiri dan kanannya.',
          'Di seberang: dua tempat saling berhadapan dan dipisahkan oleh jalan, koridor, atau lapangan.',
          'Arah mata angin baku pada peta/denah: panah Utara (U) hampir selalu menunjuk ke arah atas kertas.'
        ],
        tabel: {
          headers: ['Kata Posisi', 'Makna Visual di Denah', 'Contoh pada Denah Sekolah'],
          rows: [
            ['Di sebelah kiri / kanan', 'Tepat bersebelahan di satu sisi', 'Kelas 2A di sebelah kiri Perpustakaan'],
            ['Di antara A dan B', 'Berada di tengah diapit 2 ruang', 'Perpustakaan di antara Kelas 2A & Ruang Guru'],
            ['Di seberang', 'Berhadapan terpisah koridor/jalan', 'Lapangan di seberang Perpustakaan'],
            ['Di sudut / pojok', 'Berada di ujung pertemuan dua jalan', 'Pos satpam di sudut gerbang sekolah'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Tiga Langkah Membaca Denah Tanpa Tersesat',
        isi: ['Selalu tempatkan dirimu seolah-olah sedang berjalan di atas garis jalan pada denah.'],
        poin: [
          '1. Tandai titik awal perjalananmu (misalnya Gerbang Sekolah).',
          '2. Cek tanda mata angin (U = atas, S = bawah, T = kanan, B = kiri).',
          '3. Ikuti jalur dengan jari sambil memutar arah pandang tubuhmu di setiap belokan.'
        ],
        rumus: [
          { label: 'Mata angin baku', teks: 'Atas = Utara · Bawah = Selatan · Kanan = Timur · Kiri = Barat' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Lokasi Ruang pada Koridor',
        isi: ['Gunakan urutan deretan ruangan untuk menjawab posisi tempat yang ditanyakan.'],
        poin: ['Tulis urutan singkat [Kiri] — [Tengah] — [Kanan] bila soal hanya berbentuk cerita tanpa gambar.'],
        contohAnalog: {
          tanya: 'Di sisi utara koridor berderet dari barat ke timur: Ruang Kelas 2A, Perpustakaan, lalu Ruang Guru. Di manakah letak Perpustakaan?',
          langkah: [
            'Susun urutannya dari kiri (barat) ke kanan (timur): [Kelas 2A] — [Perpustakaan] — [Ruang Guru].',
            'Amati tetangga kiri (Kelas 2A) dan tetangga kanan (Ruang Guru).',
            'Karena diapit dua ruangan tersebut, kata posisi yang paling tepat adalah "di antara".'
          ],
          hasil: 'Perpustakaan terletak di antara Ruang Kelas 2A dan Ruang Guru.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Hati-Hati Kanan & Kiri Bisa Terbalik!',
        isi: ['Arah kanan dan kiri bergantung pada arah hadap orang yang berjalan, berbeda dengan Utara/Selatan yang selalu tetap.'],
        poin: [
          'Saat berjalan ke arah Utara (ke atas denah), sisi kananmu = Timur (kanan kertas).',
          'Saat berjalan ke arah Selatan (ke bawah denah), sisi kananmu justru = Barat (kiri kertas)!',
          "Ingat urutan searah jarum jam kompas agar tidak tertukar: Utara (atas) → Timur (kanan) → Selatan (bawah) → Barat (kiri) — disingkat U–T–S–B!"
        ],
      },
    ],
    ringkasCepat: [
      'Denah adalah gambaran tampak atas yang menunjukkan letak ruangan dan jalan.',
      'Pahami beda "di antara" (diapit dua tempat) dan "di seberang" (berhadapan dipisahkan jalan).',
      'Utara/Selatan/Timur/Barat bersifat tetap, sedangkan kanan/kiri mengikuti arah hadap kita.',
      "Hafalkan arah kompas searah jarum jam: Utara (atas) – Timur (kanan) – Selatan (bawah) – Barat (kiri)."
    ],
  },

  'g1-bindo-2-puisi-cerita': {
    id: 'g1-bindo-2-puisi-cerita',
    mapel: 'bahasa-indonesia',
    kelas: [2],
    judul: 'Membaca Fabel dan Puisi Anak dengan Intonasi Tepat',
    durasiMenit: 6,
    keywords: ['fabel', 'puisi anak', 'bait', 'baris', 'intonasi', 'pesan moral', 'tokoh hewan'],
    visual: {
      svg: svgCompareB220(
        'Perbedaan Fabel (Cerita Hewan) vs Puisi Anak',
        {
          head: 'Fabel (Cerita Hewan)',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '• Ditulis dalam bentuk paragraf',
            '• Tokoh hewan bisa berbicara',
            '• Punya alur awal–masalah–akhir',
            '• Menyimpan nasihat kebaikan',
          ],
        },
        {
          head: 'Puisi Anak',
          bg: '#ece8ff',
          stroke: '#5840d6',
          accent: '#5840d6',
          lines: [
            '• Ditulis dalam baris dan bait',
            '• Memakai pilihan kata indah',
            '• Punya bunyi akhir berirama',
            '• Dibaca dengan intonasi & ekspresi',
          ],
        },
        'Keduanya mengajarkan kepekaan bahasa serta nilai kebaikan sehari-hari!',
      ),
      caption: 'Fabel berbentuk paragraf bertokoh hewan, sedangkan puisi anak tersusun dari baris dan bait berirama.',
      alt: 'Perbandingan dua kolom antara ciri Fabel dan ciri Puisi Anak',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengenal Fabel dan Keindahan Puisi Anak',
        isi: [
          'Fabel adalah cerita fiksi dengan tokoh hewan yang dapat berbicara, berpikir, dan berperilaku seperti manusia—misalnya semut yang rajin atau kura-kura yang sabar. Fabel selalu menyisipkan nasihat kebaikan (amanat) agar mudah diingat anak-anak.',
          'Puisi anak mengekspresikan perasaan kagum, senang, atau sayang dalam bentuk baris-baris pendek yang dikelompokkan menjadi bait.',
          "Fabel mengajarkan budi pekerti lewat kisah hewan yang dekat dengan dunia anak (seperti kancil yang cerdik atau semut yang rajin), sedangkan puisi melukiskan perasaan indah dengan kalimat pendek berirama yang enak didengar saat dibacakan penuh penghayatan."
        ],
        poin: [
          'Lafal: pengucapan setiap huruf dan suku kata secara jelas (tidak bergumam).',
          'Intonasi: naik-turunnya nada suara mengikuti tanda baca dan suasana cerita.',
          'Ekspresi: mimik wajah ceria saat bait gembira, dan tenang saat bait menyentuh hati.'
        ],
        tabel: {
          headers: ["Perbandingan", "Fabel (Cerita Hewan)", "Puisi Anak"],
          rows: [
            ["Bentuk tulisan", "Paragraf cerita berurutan", "Baris-baris pendek tersusun dalam bait"],
            ["Tokoh / Ciri utama", "Hewan berperilaku seperti manusia", "Memiliki rima (persamaan bunyi) & diksi indah"],
            ["Cara membacakan", "Suara ekspresif membedakan tiap tokoh", "Lafal jelas, jeda antarbaris, intonasi sesuai rasa"],
            ["Hal yang dicari", "Pesan moral / amanat perilaku baik", "Isi perasaan & keindahan makna tiap bait"],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Cara Menemukan Pesan Baik (Amanat) dalam Fabel',
        isi: ['Lihat siapa yang berhasil dan siapa yang rugi di bagian akhir fabel.'],
        poin: [
          '1. Amati sifat tokoh utama (rajin, jujur, suka menolong, atau sombong/malas).',
          '2. Perhatikan akibat yang diterima tokoh dari sifat tersebut.',
          '3. Ubah pelajaran itu menjadi kalimat nasihat singkat untuk kehidupan nyata.'
        ],
        rumus: [
          { label: 'Struktur puisi', teks: 'Beberapa Baris (Larik) → 1 Bait  ·  Baca = Lafal + Intonasi + Ekspresi' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyimpulkan Pesan Fabel',
        isi: ['Simak cuplikan kisah pendek dua ekor berang-berang di tepi sungai.'],
        poin: ['Hubungkan kebiasaan tokoh di awal dengan keselamatannya di akhir cerita.'],
        contohAnalog: {
          tanya: 'Bino si berang-berang menumpuk ranting bendungan sedikit demi sedikit sejak pagi sebelum hujan turun, sedangkan temannya menunda-nunda. Saat hujan lebat datang, rumah Bino tetap aman. Apa pesan cerita tersebut?',
          langkah: [
            'Bandingkan sikap Bino (bersiap sejak awal) dengan temannya (menunda pekerjaan).',
            'Amati akibatnya: rumah Bino kokoh dan selamat saat hujan lebat.',
            'Simpulkan pesan moralnya dalam satu kalimat sederhana.'
          ],
          hasil: 'Rajin bersiap sejak awal dan tidak menunda pekerjaan membuat kita siap menghadapi kesulitan.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Hindari Membaca Puisi Seperti Membaca Pengumuman',
        isi: ['Membaca datar dan terlalu cepat menghilangkan keindahan irama puisi.'],
        poin: [
          'Beri jeda sejenak di akhir setiap baris dan jeda agak panjang di antara dua bait.',
          'Jangan mencampuradukkan jumlah baris dengan jumlah bait: 1 bait biasanya berisi 2–4 baris.',
          "Sesuaikan ekspresi wajah dan volume suara dengan suasana puisi: lembut dan pelan untuk puisi sedih/haru, lantang dan bersemangat untuk puisi perjuangan/gembira!"
        ],
      },
    ],
    ringkasCepat: [
      'Fabel adalah cerita bertokoh hewan yang menyampaikan pesan moral lewat akibat perbuatan tokoh.',
      'Puisi terdiri atas baris-baris yang dikelompokkan ke dalam bait.',
      'Membaca puisi dan fabel yang menarik memadukan lafal jelas, intonasi, jeda, dan ekspresi.',
      "Fabel adalah cerita tokoh hewan yang menyimpan amanat moral, sedangkan puisi tersusun atas baris dan bait berirama."
    ],
  },

  // --- PECAHAN bindo-0: Ide Pokok vs Simpulan Paragraf ---
  'bindo-0a-ide-pokok': {
    id: 'bindo-0a-ide-pokok',
    mapel: 'bahasa-indonesia',
    kelas: [3, 4, 5, 6, 7, 8, 9],
    judul: 'Ide Pokok dan Gagasan Pendukung Paragraf',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 0 },
    keywords: ['ide pokok', 'gagasan utama', 'kalimat utama', 'gagasan pendukung', 'deduktif', 'induktif', 'campuran', 'paragraf'],
    visual: {
      svg: svgCompareB220(
        'Letak Kalimat Utama: Paragraf Deduktif vs Induktif',
        {
          head: 'Deduktif (Awal Paragraf)',
          bg: '#ece8ff',
          stroke: '#5840d6',
          accent: '#4b35c4',
          lines: [
            '★ Kalimat 1: UMUM (Ide Pokok)',
            '  Kalimat 2: Penjelas / contoh 1',
            '  Kalimat 3: Penjelas / contoh 2',
            'Pola: Umum → Khusus (paling sering)',
          ],
        },
        {
          head: 'Induktif (Akhir Paragraf)',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '  Kalimat 1: Fakta / contoh 1',
            '  Kalimat 2: Fakta / contoh 2',
            '★ Kalimat 3: UMUM (Ide Pokok)',
            'Penanda: "Jadi...", "Oleh karena itu..."',
          ],
        },
        'Paragraf Campuran menempatkan kalimat utama di AWAL lalu menegaskan ulang di AKHIR.',
      ),
      caption: 'Kenali posisi kalimat paling umum dalam paragraf untuk langsung menemukan ide pokoknya.',
      alt: 'Perbandingan letak kalimat utama pada paragraf deduktif di awal dan induktif di akhir',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Bayangkan Paragraf Seperti Payung dan Tetes Hujan',
        isi: [
          'Sebuah paragraf yang baik ibarat satu payung besar: kain payung yang memayungi semuanya adalah IDE POKOK (gagasan utama), sedangkan rangka penopang dan rincian di bawahnya adalah GAGASAN PENDUKUNG.',
          'Ide pokok selalu bersemayam di dalam kalimat utama. Kalimat-kalimat lain bertugas menjelaskan, memberi contoh, atau merinci alasan agar kalimat utama mudah dipercaya pembaca.',
          "Bayangkan sebuah paragraf seperti payung besar: IDE POKOK adalah kanopi payungnya yang menaungi seluruh isi, sedangkan kalimat-kalimat penjelas adalah jari-jari penyangganya yang memberi contoh, rincian, atau alasan. Paragraf deduktif menaruh payung itu di kalimat pertama, sedangkan induktif menaruhnya di kalimat terakhir."
        ],
        poin: [
          'Deduktif: kalimat utama di awal paragraf (pola umum → khusus).',
          'Induktif: kalimat utama di akhir paragraf, biasanya diawali kata simpul seperti "jadi", "oleh sebab itu", "dengan demikian".',
          'Campuran: kalimat utama disebut di awal lalu diperkuat lagi dengan kalimat penegas di akhir.'
        ],
        tabel: {
          headers: ['Ciri Kalimat Utama', 'Ciri Kalimat Penjelas (Pendukung)'],
          rows: [
            ['Maknanya paling luas dan umum', 'Maknanya sempit, berupa contoh atau rincian'],
            ['Dapat berdiri sendiri tanpa bingung', 'Sering memakai kata rujukan ("itu", "hal tersebut", "ia")'],
            ['Hanya ada satu inti bahasan per paragraf', 'Bisa terdiri atas 2–5 kalimat tambahan'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Tiga Langkah Cepat Menemukan Ide Pokok',
        isi: ['Tidak perlu bingung memilih di antara 5 kalimat panjang; uji saja kalimat pertama dan terakhir terlebih dahulu.'],
        poin: [
          '1. Baca kalimat pertama dan kalimat terakhir paragraf secara cermat.',
          '2. Singkirkan kalimat yang memuat kata rujukan ("misalnya", "selain itu", "bahkan", "hal ini") karena itu pasti kalimat penjelas.',
          '3. Padatkan isi kalimat utama menjadi frasa/kalimat inti singkat tanpa mengubah topik utamanya.'
        ],
        rumus: [
          { label: 'Struktur paragraf', teks: '1 Kalimat Utama (Ide Pokok) + Beberapa Kalimat Penjelas (Gagasan Pendukung)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Membedakan Kalimat Utama dan Penjelas',
        isi: ['Amati paragraf tentang taman baca keliling di pedesaan berikut.'],
        poin: ['Tentukan kalimat mana yang memayungi semua kalimat lain.'],
        contohAnalog: {
          tanya: 'Bacalah: "Taman baca keliling membawa banyak manfaat bagi warga desa. Anak-anak dapat meminjam buku cerita tanpa pergi jauh ke kota. Para orang tua juga dapat membaca buku keterampilan bertani setiap akhir pekan." Apa ide pokok paragraf itu?',
          langkah: [
            'Periksa kalimat 1: "Taman baca keliling membawa banyak manfaat bagi warga desa." → bersifat umum.',
            'Periksa kalimat 2 dan 3: merinci manfaat untuk anak-anak dan orang tua → keduanya gagasan pendukung.',
            'Ambil inti kalimat 1 secara padat.'
          ],
          hasil: 'Manfaat taman baca keliling bagi warga desa.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan Pilihan Jawaban Terlalu Sempit',
        isi: ['Pembuat soal sering menjadikan satu kalimat penjelas yang menarik sebagai pengecoh pilihan ganda.'],
        poin: [
          'Jika sebuah pilihan hanya menyebut satu contoh kecil (misalnya "orang tua membaca buku bertani"), itu terlalu sempit karena tidak mencakup anak-anak.',
          'Ide pokok tidak harus menyalin kalimat utama kata demi kata—boleh diringkas selama inti gagasannya tetap sama.',
          "Jangan langsung menyimpulkan ide pokok hanya dari kata yang paling panjang—uji apakah kalimat penjelas nomor 2, 3, dan 4 benar-benar sedang menjelaskan gagasan tersebut!"
        ],
      },
    ],
    ringkasCepat: [
      'Ide pokok adalah inti paragraf yang berada di kalimat utama (deduktif di awal, induktif di akhir).',
      'Kalimat yang diawali "misalnya", "selain itu", atau "hal tersebut" adalah kalimat penjelas.',
      'Pilih rumusan ide pokok yang memayungi seluruh isi paragraf, tidak terlalu sempit maupun melebar.',
      "Kenali letak kalimat utama: deduktif (awal paragraf), induktif (akhir paragraf, sering ditandai \"jadi/oleh karena itu\"), atau campuran."
    ],
  },

  'bindo-0b-simpulan-paragraf': {
    id: 'bindo-0b-simpulan-paragraf',
    mapel: 'bahasa-indonesia',
    kelas: [3, 4, 5, 6, 7, 8, 9],
    judul: 'Cara Membuat Simpulan Paragraf yang Tepat',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-indonesia', index: 0 },
    keywords: ['simpulan paragraf', 'kesimpulan', 'ringkasan', 'merangkum', 'gagasan penting', 'makna tersirat', 'oleh karena itu'],
    visual: {
      svg: svgFlowB220(
        'Proses Menyaring Paragraf Menjadi Satu Simpulan Tepat',
        [
          { head: 'Temukan Ide Pokok', line1: 'Ambil topik utama', line2: 'dari kalimat utama', bg: '#ece8ff', stroke: '#5840d6', accent: '#5840d6' },
          { head: 'Saring Inti Penjelas', line1: 'Buang contoh kecil,', line2: 'simpan sebab/akibat', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
          { head: 'Gabung 1 Kalimat', line1: 'Padat, jelas, dan', line2: 'sesuai isi teks asli', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        ],
        'Simpulan yang baik TIDAK boleh menambah fakta baru yang tidak disebut di teks!',
      ),
      caption: 'Simpulan memadukan ide pokok dengan inti penjelas penting menjadi satu pernyataan akhir yang utuh.',
      alt: 'Diagram 3 langkah menyaring ide pokok dan inti penjelas menjadi satu kalimat simpulan',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Apa Bedanya Ide Pokok dan Simpulan?',
        isi: [
          'Banyak siswa mengira ide pokok dan simpulan itu persis sama. Padahal, ide pokok biasanya berupa topik inti yang sangat ringkas ("manfaat kompos"), sedangkan simpulan adalah pernyataan pendapat akhir atau rangkuman menyeluruh yang menghubungkan ide pokok dengan inti rincian dalam paragraf.',
          'Bayangkan kamu baru menonton film 10 menit lalu temanmu bertanya, "Jadi intinya apa?". Satu kalimat padat yang kamu ucapkan itulah simpulan!',
          "Membuat simpulan ibarat memeras sari buah jeruk dari seluruh paragraf: kamu menyatukan ide pokok dengan pesan penting dari kalimat penjelas menjadi satu kalimat padat yang 100% didukung oleh isi bacaan."
        ],
        poin: [
          'Simpulan mencakup gagasan utama sekaligus informasi penting dari kalimat penjelas.',
          'Simpulan dapat bersifat tersurat (terlihat di kalimat terakhir berpenanda "jadi / maka") maupun tersirat (disimpulkan sendiri dari hubungan sebab–akibat di teks).',
          'Simpulan selalu ditulis dalam kalimat utuh yang efektif, tidak bertele-tele.'
        ],
        tabel: {
          headers: ['Aspek', 'Ide Pokok', 'Simpulan Paragraf'],
          rows: [
            ['Bentuk', 'Bisa berupa frasa pendek atau klausa inti', 'Kalimat pernyataan akhir yang utuh'],
            ['Cakupan', 'Hanya inti dari kalimat utama', 'Menggabungkan ide pokok + inti penjelas penting'],
            ['Sifat', 'Fokus pada topik bahasan', 'Fokus pada pesan/hasil akhir keseluruhan teks'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Rumus Menyusun Simpulan Anti-Meleset',
        isi: ['Gunakan uji sebab–akibat atau perbandingan bila tidak ada kalimat penutup bertanda "jadi".'],
        poin: [
          '1. Cek apakah ada kata kunci penutup ("jadi", "oleh karena itu", "dengan demikian", "hasilnya").',
          '2. Jika tidak ada, gabungkan [Topik Utama] + [Inti Dampak/Alasan dari kalimat penjelas].',
          '3. Uji kebenaran: apakah setiap kata pada simpulanmu didukung bukti di dalam paragraf?'
        ],
        rumus: [
          { label: 'Formula simpulan', teks: 'Simpulan = Ide Pokok + Inti Sebab/Akibat Penting (0 asumsi luar)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyimpulkan Paragraf Tanpa Kata "Jadi"',
        isi: ['Susun simpulan tersirat dari paragraf mengenai kebiasaan membawa botol minum sendiri.'],
        poin: ['Cari benang merah antara dua manfaat yang disebutkan.'],
        contohAnalog: {
          tanya: 'Bacalah: "Membawa botol minum isi ulang dari rumah mengurangi tumpukan botol plastik sekali pakai di tempat sampah sekolah. Selain itu, siswa juga dapat menghemat uang jajan setiap hari." Apa simpulan paling tepat?',
          langkah: [
            'Topik utama: kebiasaan membawa botol minum isi ulang dari rumah.',
            'Dua dampak penting: mengurangi sampah plastik (ramah lingkungan) dan menghemat uang jajan.',
            'Satukan keduanya ke dalam satu kalimat utuh.'
          ],
          hasil: 'Membawa botol minum isi ulang dari rumah bermanfaat menjaga lingkungan sekaligus menghemat pengeluaran siswa.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Tiga Ciri Pilihan Simpulan yang Salah',
        isi: ['Coret pilihan jawaban pada soal pilihan ganda apabila mengandung salah satu ciri berikut.'],
        poin: [
          'Mengandung kata mutlak ekstrem ("semua", "selalu", "pasti tidak pernah") padahal teks hanya menyebut sebagian.',
          'Menambahkan informasi di luar bacaan (walau di dunia nyata benar, jika tidak ada di teks → bukan simpulan teks itu!).',
          'Bertentangan dengan data atau sebab–akibat di dalam paragraf.'
        ],
      },
    ],
    ringkasCepat: [
      'Simpulan memadukan ide pokok dan inti penjelas penting dalam satu kalimat utuh.',
      'Perhatikan kata penanda seperti "jadi", "oleh karena itu", atau hubungan sebab–akibat.',
      'Tolak pilihan simpulan yang menambah fakta di luar teks atau memakai kata ekstrem tanpa bukti.',
      "Simpulan yang tepat merangkum inti seluruh paragraf secara ringkas tanpa keluar dari fakta teks."
    ],
  },

  // --- PECAHAN bindo-1: Kalimat Efektif | Kata Baku | EYD V ---
  'bindo-1a-kalimat-efektif': {
    id: 'bindo-1a-kalimat-efektif',
    mapel: 'bahasa-indonesia',
    kelas: [4, 5, 6, 7, 8, 9],
    judul: 'Kalimat Efektif dan Anti-Boros Kata',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 1 },
    keywords: ['kalimat efektif', 'pleonasme', 'hemat kata', 'subjek ganda', 'kesejajaran', 'kelogisan kalimat'],
    visual: {
      svg: svgCompareB220(
        'Pangkas Pemborosan Kata Agar Kalimat Jadi Efektif',
        {
          head: 'Tidak Efektif (Boros / Salah)',
          bg: '#fdecec',
          stroke: '#c0392b',
          accent: '#c0392b',
          lines: [
            '✗ Para hadirin sekalian berdiri.',
            '✗ Adik naik ke atas tangga.',
            '✗ Belajar giat agar supaya lulus.',
            '✗ Bagi siswa harap berkumpul.',
          ],
        },
        {
          head: 'Efektif (Hemat & Jelas)',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '✓ Hadirin berdiri. / Para tamu...',
            '✓ Adik menaiki tangga.',
            '✓ Belajar giat agar lulus.',
            '✓ Siswa harap berkumpul.',
          ],
        },
        '4 Syarat Kalimat Efektif: Utuh S–P · Hemat Kata · Sejajar Bentuk · Masuk Akal (Logis)',
      ),
      caption: 'Menghapus kata yang maknanya berulang (pleonasme) langsung membuat kalimat jauh lebih tajam dan jelas.',
      alt: 'Perbandingan empat pasang contoh kalimat boros versus kalimat efektif',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Kalimat Efektif Itu Penting?',
        isi: [
          'Kalimat efektif adalah kalimat yang menyampaikan pesan secara tepat, singkat, jelas, dan langsung dipahami pembaca tanpa kebingungan. Bayangkan ransel sekolah: kalau kita membawa tiga penggaris yang sama, tas jadi berat tanpa manfaat tambahan—itulah pemborosan kata (pleonasme).',
          'Selain hemat kata, kalimat efektif wajib memiliki Subjek dan Predikat yang jelas, bentuk kata yang sejajar pada perincian, serta masuk akal (logis).',
          "Kalimat efektif ibarat jalan lurus bebas hambatan: pesan penulis langsung sampai ke pikiran pembaca tanpa kata ganda yang mubazir (seperti \"para siswa-siswa\" atau \"sangat amat indah sekali\") dan memiliki struktur Subjek–Predikat yang utuh."
        ],
        poin: [
          'Hindari jamak ganda: jangan gabungkan "para / banyak / semua" dengan kata ulang ("para siswa-siswa" → "para siswa" atau "siswa-siswa").',
          'Hindari sinonim berdampingan: "agar supaya", "demi untuk", "hanya ... saja", "sangat ... sekali".',
          'Hindari kata depan ("bagi", "kepada", "di", "dalam") di depan Subjek karena merusak fungsi subjek.'
        ],
        tabel: {
          headers: ['Jenis Kesalahan', 'Contoh Keliru', 'Perbaikan Efektif'],
          rows: [
            ['Jamak ganda', 'Banyak buku-buku di rak.', 'Banyak buku di rak.'],
            ['Pleonasme arah', 'Mundur ke belakang perlahan.', 'Mundur perlahan.'],
            ['Subjek hilang', 'Di sekolah mengadakan lomba.', 'Sekolah mengadakan lomba.'],
            ['Tidak sejajar', 'Ia gemar melukis, bernyanyi, dan tarian.', 'Ia gemar melukis, bernyanyi, dan menari.'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Empat Uji Cepat Kalimat Efektif',
        isi: ['Saat diminta menyunting kalimat di soal, periksa 4 hal ini berurutan.'],
        poin: [
          '1. Cek Subjek: apakah ada "di/bagi/untuk" yang menghalangi subjek di depan?',
          '2. Cek Kata Dobel: adakah dua kata sama arti ("agar supaya", "sangat cepat sekali", "para ...-...")?',
          '3. Cek Kesejajaran: apakah kata kerja dalam daftar memakai imbuhan setara (me-, me-, dan me-)?',
          '4. Cek Logika: "Waktu dan tempat kami persilakan" (salah—yang dipersilakan orangnya, bukan waktunya!).'
        ],
        rumus: [
          { label: 'Prinsip hemat', teks: '1 Makna = Cukup 1 Kata (buang sinonim ganda & kata ulang berlebih)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyunting Kalimat Tidak Efektif',
        isi: ['Pangkas dua pemborosan sekaligus pada pengumuman berikut.'],
        poin: ['Tandai kata yang bermakna sama lalu pilih salah satu saja.'],
        contohAnalog: {
          tanya: 'Perbaiki agar efektif: "Kepada para peserta-peserta lomba diharapkan segera masuk ke dalam aula agar supaya acara dimulai."',
          langkah: [
            'Hapus "Kepada" di depan subjek dan hilangkan jamak ganda "para peserta-peserta" → "Para peserta lomba".',
            'Ringkas pleonasme "masuk ke dalam" → "memasuki" atau "masuk ke".',
            'Pilih salah satu dari "agar supaya" → cukup "agar".'
          ],
          hasil: 'Para peserta lomba diharapkan segera memasuki aula agar acara dimulai.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Kalimat Populer yang Sering Dikira Benar',
        isi: ['Di acara sekolah, beberapa ungkapan lisan terasa akrab padahal tidak logis secara bahasa baku.'],
        poin: [
          'Salah: "Untuk mempersingkat waktu, marilah..." → Benar: "Untuk menghemat waktu, marilah..." (waktu tidak bisa dipotong/dipersingkat!).',
          'Salah: "Pencuri berhasil ditangkap warga." → Lebih tepat: "Warga berhasil menangkap pencuri." (kata "berhasil" tidak tepat bagi pelaku kejahatan).',
          "Hindari pleonasme (kata bermakna ganda) seperti \"naik ke atas\", \"turun ke bawah\", \"hanya ... saja\", dan \"agar supaya\"—pilih salah satu saja agar kalimat hemat dan tajam!"
        ],
      },
    ],
    ringkasCepat: [
      'Kalimat efektif wajib memiliki Subjek–Predikat jelas, hemat kata, sejajar, dan logis.',
      'Hindari jamak ganda ("para siswa-siswa") dan sinonim kembar ("agar supaya", "sangat ... sekali").',
      'Jangan menaruh kata depan "di/bagi/kepada" sebelum subjek kalimat.',
      "Ciri kalimat efektif: berstruktur S–P jelas, hemat kata (tanpa pleonasme), logis, dan memakai kata baku EYD V."
    ],
  },

  'bindo-1b-kata-baku': {
    id: 'bindo-1b-kata-baku',
    mapel: 'bahasa-indonesia',
    kelas: [4, 5, 6, 7, 8, 9],
    judul: 'Kata Baku dan Tidak Baku Sesuai KBBI',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-indonesia', index: 1 },
    keywords: ['kata baku', 'tidak baku', 'kbbi', 'ejaan baku', 'serapan', 'apotek', 'praktik', 'aktivitas'],
    visual: {
      svg: svgGrid4B220('4 Pola Utama Perubahan Kata Serapan Menjadi Baku (KBBI)', [
        { head: 'Huruf i → e', line1: 'apotik → apotek · atlit → atlet', line2: 'antri → antre · nasehat → nasihat*', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
        { head: 'Huruf f ↔ v & p', line1: 'aktifitas → aktivitas · kreatip → kreatif', line2: 'efektip → efektif · nafas → napas', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        { head: 'Gugus kw/kh/h', line1: 'kwalitas → kualitas · jadwal (bukan jadual)', line2: 'tehnik → teknik · faham → paham', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        { head: 'Huruf e ↔ i / o', line1: 'praktek → praktik · sistim → sistem', line2: 'resiko → risiko · karir → karier', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
      ]),
      caption: 'Mengelompokkan kata baku menurut pola hurufnya jauh lebih mudah diingat daripada menghafal acak.',
      alt: 'Empat kartu pola ejaan kata baku dan tidak baku sesuai KBBI',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Kapan Kita Wajib Menggunakan Kata Baku?',
        isi: [
          'Kata baku adalah kata yang cara penulisan dan pengucapannya sudah ditetapkan secara resmi dalam Kamus Besar Bahasa Indonesia (KBBI). Kata tidak baku biasanya muncul karena pengaruh bahasa lisan sehari-hari, dialek daerah, atau ejaan asing yang belum disesuaikan.',
          'Kita wajib memakai kata baku pada tulisan resmi: soal ujian, laporan praktikum, surat resmi, berita, artikel ilmiah, dan pengumuman sekolah.',
          "Kata baku adalah ejaan resmi bahasa Indonesia menurut Kamus Besar Bahasa Indonesia (KBBI) yang wajib dipakai pada teks pelajaran, surat resmi, dan karya tulis ilmiah—berbeda dengan bahasa percakapan santai yang sering terpengaruh lafal sehari-hari."
        ],
        poin: [
          'Kata sifat berakhiran "-if" memakai huruf f (aktif, kreatif, sportif), sedangkan kata benda berakhiran "-itas" memakai huruf v (aktivitas, kreativitas, sportivitas).',
          'Kata serapan yang berujung "-ik" memakai i pada bentuk dasarnya: praktik (bukan praktek), teknik (bukan tehnik).',
          'Cek KBBI untuk kata yang sering berbeda antara ucapan lisan dan tulisan resmi.'
        ],
        tabel: {
          headers: ['Tidak Baku (✗)', 'Baku KBBI (✓)', 'Tidak Baku (✗)', 'Baku KBBI (✓)'],
          rows: [
            ['apotik', 'apotek', 'ijasah', 'ijazah'],
            ['aktifitas', 'aktivitas', 'jadual', 'jadwal'],
            ['praktek', 'praktik', 'kwalitas', 'kualitas'],
            ['nasehat', 'nasihat', 'resiko', 'risiko'],
            ['sistim', 'sistem', 'tehnik', 'teknik'],
            ['antri', 'antre', 'karir', 'karier'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Pola Mudah Mengingat Pasangan "-if" dan "-itas"',
        isi: ['Gunakan trik perubahan huruf f → v saat kata sifat berubah menjadi kata benda "-itas".'],
        poin: [
          'aktif (f) → aktivitas (v) · kreatif (f) → kreativitas (v) · efektif (f) → efektivitas (v).',
          'Jangan tulis "kwalitas" atau "kwitansi" → huruf "kw" diserap menjadi "ku": kualitas, kuitansi.'
        ],
        rumus: [
          { label: 'Pola f → v', teks: 'aktif → aktivitas  ·  kreatif → kreativitas  ·  efektif → efektivitas' },
          { label: 'Pola kw → ku', teks: 'kwalitas → kualitas  ·  kwitansi → kuitansi  ·  kwantitas → kuantitas' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengoreksi Kata Tidak Baku dalam Paragraf',
        isi: ['Temukan dan perbaiki tiga kata tidak baku pada pengumuman sekolah berikut.'],
        poin: ['Pindai kata serapan yang sering keliru ejaannya.'],
        contohAnalog: {
          tanya: 'Perbaiki kata tidak baku dalam kalimat: "Sesuai jadual, siswa mengikuti praktek sains untuk meningkatkan kwalitas belajar."',
          langkah: [
            'Cek kata "jadual" → bentuk baku KBBI adalah "jadwal".',
            'Cek kata "praktek" → bentuk baku KBBI adalah "praktik".',
            'Cek kata "kwalitas" → bentuk baku KBBI adalah "kualitas".'
          ],
          hasil: 'Sesuai jadwal, siswa mengikuti praktik sains untuk meningkatkan kualitas belajar.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Kata Jebakan yang Terdengar "Lebih Baku" Padahal Salah',
        isi: ['Beberapa kata sering terbalik karena kebiasaan papan nama di jalan!'],
        poin: [
          'Banyak papan bertuliskan "Apotik" atau "Praktek Dokter", padahal yang baku di KBBI adalah "apotek" dan "praktik".',
          'Kata "sekadar" (bukan "sekedar"), "merek" (bukan "merk"), "teladan" (bukan "tauladan"), dan "mengubah" (bukan "merubah").',
          "Hati-hati pasangan serapan asing yang sering salah tulis: \"analisis\" (bukan \"analisa\"), \"kualitas\" (bukan \"kwalitas\"), \"aktivitas\" (bukan \"aktifitas\"), dan \"kreativitas\" (bukan \"kreatifitas\")!"
        ],
      },
    ],
    ringkasCepat: [
      'Kata baku mengikuti pedoman resmi KBBI dan wajib dipakai dalam ragam tulisan resmi.',
      'Ingat pasangan f → v (aktif → aktivitas, kreatif → kreativitas) dan kw → ku (kualitas, kuitansi).',
      'Hafalkan kata langganan ujian: apotek, praktik, nasihat, sistem, risiko, jadwal, ijazah, teknik, antre.',
      "Gunakan kata baku KBBI pada teks resmi, laporan, dan ujian—waspadai akhiran \"-itas\" (aktivitas, kreativitas) yang memakai huruf v."
    ],
  },

  'bindo-1c-eyd-v': {
    id: 'bindo-1c-eyd-v',
    mapel: 'bahasa-indonesia',
    kelas: [4, 5, 6, 7, 8, 9],
    judul: 'EYD Edisi V: Kapital, Koma & "di-" Pisah vs Sambung',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 1 },
    keywords: ['eyd v', 'kata depan di', 'imbuhan di', 'tanda koma', 'huruf miring', 'huruf kapital', 'partikel pun'],
    visual: {
      svg: svgCompareB220(
        'Uji Cepat 2 Detik: "di" Pisah vs "di-" Sambung',
        {
          head: 'di + SPASI (Kata Depan)',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '• Menunjukkan TEMPAT / LOKASI',
            '• TIDAK bisa diubah menjadi me-',
            '• Contoh: di kelas, di atas, di sana',
            '• Berlaku sama untuk "ke" & "dari"',
          ],
        },
        {
          head: 'di- SAMBUNG (Imbuhan Pasif)',
          bg: '#ece8ff',
          stroke: '#5840d6',
          accent: '#4b35c4',
          lines: [
            '• Membentuk KATA KERJA pasif',
            '• BISA diubah menjadi me- (aktif)',
            '• Contoh: ditulis ↔ menulis',
            '• Contoh: dibaca ↔ membaca',
          ],
        },
        'Tes kilat: "di dapur" tidak bisa jadi "mendapur" → PISAH! "dimasak" bisa jadi "memasak" → SAMBUNG!',
      ),
      caption: 'Mengubah "di" menjadi awalan "me-" adalah cara paling cepat dan akurat untuk menguji pemisahan kata.',
      alt: 'Perbandingan aturan penulisan kata depan di terpisah versus imbuhan di- serangkai',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Empat Pilar EYD Edisi V yang Paling Sering Diujikan',
        isi: [
          'Ejaan Bahasa Indonesia yang Disempurnakan (EYD) Edisi V adalah pedoman resmi tata tulis bahasa Indonesia saat ini. Empat aturan yang paling sering diuji dari SD hingga SMP adalah pemisahan kata depan "di/ke/dari", pemakaian tanda koma, huruf kapital unsur geografi, dan huruf miring.',
          'Memahami alasan di balik tiap aturan membuatmu tidak perlu menghafal secara kaku.',
          "Bayangkan EYD Edisi V sebagai buku aturan lalu lintas penulisan bahasa Indonesia modern: satu perbedaan spasi saja (\"di makan\" vs \"dimakan\") atau satu tanda koma yang salah tempat dapat mengubah makna kalimat secara drastis!"
        ],
        poin: [
          'Kata depan penunjuk tempat (di, ke, dari) ditulis TERPISAH; imbuhan pasif (di-) ditulis SERANGKAI.',
          'Tanda koma wajib sebelum kata "dan" atau "atau" pada perincian ≥ 3 unsur ("buku, pensil, dan penggaris").',
          'Tanda koma dipakai sebelum kata penghubung pertentangan ("tetapi", "melainkan", "sedangkan").',
          'Huruf miring dipakai untuk judul buku/majalah dalam kalimat dan kata bahasa asing/daerah yang belum diserap.'
        ],
        tabel: {
          headers: ['Kaidah EYD V', 'Contoh Benar (✓)', 'Catatan Penting'],
          rows: [
            ['Perincian ≥ 3 unsur', 'Ibu membeli bayam, wortel, dan tahu.', 'Ada koma sebelum "dan"'],
            ['Nama geografi', 'Gunung Bromo, Sungai Musi, Danau Toba', 'Kapital jika diikuti nama diri'],
            ['Jenis (bukan lokasi)', 'jeruk bali, pisang ambon, gula jawa', 'Huruf kecil karena nama jenis'],
            ['Partikel "pun"', 'Apa pun, siapa pun, walaupun, meskipun', 'Terpisah, kecuali 12 kata penghubung baku'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Uji Balik "di-" dan Aturan Tanda Koma Anak Kalimat',
        isi: ['Cek urutan anak kalimat sebelum menaruh koma!'],
        poin: [
          'Anak kalimat DI DEPAN induk kalimat → PAKAI KOMA: "Karena hujan deras, lomba ditunda."',
          'Anak kalimat DI BELAKANG induk kalimat → TANPA KOMA: "Lomba ditunda karena hujan deras."'
        ],
        rumus: [
          { label: 'Koma klausa', teks: '[Konjungsi + Anak Kalimat], [Induk Kalimat].  ≠  [Induk] + [karena/ketika/jika + Anak].' },
          { label: 'Uji di-', teks: 'di + kata → coba ubah ke me-: bisa = sambung, tidak bisa = pisah' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyunting EYD V Secara Menyeluruh',
        isi: ['Periksa kata depan, koma perincian, dan nama geografi dalam satu kalimat.'],
        poin: ['Uji setiap kemunculan "di" satu per satu!'],
        contohAnalog: {
          tanya: 'Sunting sesuai EYD V: "Budi membaca buku diperpustakaan sedangkan adiknya menggambar gunung semeru dan sungai brantas."',
          langkah: [
            'Uji "diperpustakaan": menunjuk tempat (tidak bisa jadi "memperpustakaan") → tulis pisah: "di perpustakaan".',
            'Sebelum kata penghubung pertentangan "sedangkan" → beri tanda koma (,).',
            'Nama geografi diikuti nama diri → kapital: "Gunung Semeru" dan "Sungai Brantas".'
          ],
          hasil: 'Budi membaca buku di perpustakaan, sedangkan adiknya menggambar Gunung Semeru dan Sungai Brantas.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan "di mana", "di samping", dan "keluar" vs "ke luar"',
        isi: ['Perhatikan beda kata kerja berlawanan dengan "masuk" dan keterangan arah!'],
        poin: [
          '"keluar" (lawan kata "masuk") ditulis serangkai ("Ia keluar dari ruangan"), sedangkan "ke luar" (lawan "ke dalam") ditulis terpisah ("Ia melangkah ke luar rumah").',
          '"di mana" selalu ditulis terpisah dan hanya untuk kalimat tanya/penunjuk tempat, bukan pengganti "yang".',
          "Pada EYD Edisi V, kata \"di-\" sebagai KATA DEPAN penunjuk tempat selalu ditulis TERPISAH (\"di sekolah\", \"di atas meja\"), sedangkan \"di-\" sebagai AWALAN kata kerja pasif selalu SERANGKAI (\"dibaca\", \"ditulis\")."
        ],
      },
    ],
    ringkasCepat: [
      'Kata depan tempat (di, ke, dari) ditulis terpisah; awalan kata kerja pasif (di-) ditulis serangkai.',
      'Gunakan koma pada perincian ≥ 3 unsur sebelum "dan/atau", serta sebelum "tetapi/melainkan/sedangkan".',
      'Anak kalimat di depan induk kalimat dipisahkan tanda koma; nama geografi diikuti nama diri ditulis kapital.',
      "Uji cepat \"di-\": jika bisa diubah menjadi \"me-\" (dibaca ↔ membaca) → serangkai; jika menunjuk tempat (di kelas) → pisah!"
    ],
  },

  // --- PECAHAN bindo-2: Sinonim/Antonim vs Imbuhan ---
  'bindo-2a-sinonim-antonim': {
    id: 'bindo-2a-sinonim-antonim',
    mapel: 'bahasa-indonesia',
    kelas: [3, 4, 5, 6, 7, 8, 9],
    judul: 'Sinonim, Antonim, dan Makna Kata dalam Konteks',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-indonesia', index: 2 },
    keywords: ['sinonim', 'antonim', 'persamaan kata', 'lawan kata', 'makna konteks', 'denotasi', 'konotasi'],
    visual: {
      svg: svgScaleB220(
        'Sinonim (Setara Makna) vs Antonim (Berlawanan Makna)',
        'SINONIM (=)',
        'hemat = cermat · tekun = gigih',
        'ANTONIM (×)',
        'hemat × boros · maju × mundur',
        'Selalu baca kalimat lengkapnya untuk memastikan makna kata sesuai konteks!',
      ),
      caption: 'Sinonim menyeimbangkan dua kata bermakna sepadan, sedangkan antonim memasangkan dua makna bertolak belakang.',
      alt: 'Diagram timbangan membandingkan sinonim bermakna sama dan antonim bermakna berlawanan',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Memahami Hubungan Makna Kata dan Konteks Kalimat',
        isi: [
          'Sinonim adalah dua kata atau lebih yang bentuknya berbeda tetapi maknanya sama atau sangat mirip (misalnya "indah = elok", "bantuan = pertolongan"). Antonim adalah pasangan kata yang maknanya saling berlawanan ("luas × sempit", "jujur × curang").',
          'Satu kata dalam bahasa Indonesia bisa memiliki makna lugas (denotasi, makna kamus sebenarnya) dan makna kias (konotasi, makna tambahan sesuai suasana kalimat). Karena itu, kita harus selalu membaca seluruh kalimatnya.',
          "Sinonim (persamaan makna) membuat karanganmu tidak membosankan karena kaya variasi kata, sedangkan antonim (lawan makna) mempertegas perbandingan. Ingat, satu kata bisa memiliki sinonim berbeda tergantung kalimatnya (misal \"cerah\" untuk cuaca ≠ \"cerah\" untuk masa depan)!"
        ],
        poin: [
          'Sinonim membantu kita menghindari pengulangan kata yang sama berulang-ulang saat mengarang.',
          'Antonim membantu menjelaskan perbandingan atau pertentangan ide dengan tajam.',
          'Kata berpolisemi seperti "bunga" bisa berarti kembang tanaman (denotasi) atau "bunga desa / bunga tabungan" (makna konteks lain).'
        ],
        tabel: {
          headers: ['Kata Dasar', 'Sinonim (Persamaan)', 'Antonim (Lawan Kata)'],
          rows: [
            ['tekun', 'rajin, gigih, ulet', 'malas, lengah'],
            ['hemat', 'cermat, irit', 'boros, royal'],
            ['lestari', 'kekal, terjaga, abadi', 'punah, rusak'],
            ['sederhana', 'bersahaja, lugas', 'mewah, rumit'],
            ['curam', 'terjal', 'landai'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Uji Ganti Kata di Dalam Kalimat',
        isi: ['Cara terbaik mengecek sinonim adalah memasukkan kata pilihan langsung ke dalam kalimat soal.'],
        poin: [
          '1. Ganti kata yang bergaris bawah dengan opsi sinonim yang kamu pilih.',
          '2. Baca ulang kalimatnya: apakah rasa bahasa dan maksud kalimat tetap utuh?',
          '3. Pastikan kelas katanya sama (kata kerja diganti kata kerja, kata sifat diganti kata sifat).'
        ],
        rumus: [
          { label: 'Uji substitusi', teks: 'Sinonim tepat → dapat menggantikan kata asal tanpa mengubah kelas kata & arti kalimat' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Sinonim Berdasarkan Konteks',
        isi: ['Perhatikan makna kata "keras" yang berbeda pada dua kalimat berikut.'],
        poin: ['Jangan terpaku pada satu arti saja; lihat benda yang diterangkan kata sifat tersebut.'],
        contohAnalog: {
          tanya: 'Pada kalimat "Suara peluit wasit terdengar sangat keras hingga ke tepi lapangan.", sinonim kata "keras" yang paling tepat adalah ... (padat / nyaring / kaku).',
          langkah: [
            'Perhatikan kata yang dijelaskan: "Suara peluit" (berkaitan dengan bunyi).',
            'Uji setiap pilihan: "padat" dan "kaku" untuk benda padat, bukan suara.',
            'Uji "nyaring": "Suara peluit wasit terdengar sangat nyaring..." → makna cocok sempurna!'
          ],
          hasil: 'nyaring (lantang/jelas terdengar).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Perintah Soal Sinonim vs Antonim!',
        isi: ['Kesalahan paling konyol di ujian adalah memilih sinonim padahal soal menanyakan antonim (atau sebaliknya).'],
        poin: [
          'Garis bawahi kata perintahnya: "persamaan kata / sinonim / padanan" vs "lawan kata / antonim".',
          'Bentuk negasi dengan "tidak ..." (misalnya lawan "hemat" = "tidak hemat") kurang tepat jika tersedia kata antonim aslinya ("boros").',
          "Selalu uji pilihan sinonim dengan menggantikan langsung kata tersebut ke dalam kalimat aslinya—jika bunyi dan maknanya tetap pas, itulah sinonim kontekstual yang tepat!"
        ],
      },
    ],
    ringkasCepat: [
      'Sinonim = makna sama/mirip; Antonim = makna berlawanan.',
      'Uji ketepatan sinonim dengan memasukkannya langsung ke dalam kalimat konteks dan cek kelas katanya.',
      'Selalu baca teliti apakah soal menanyakan persamaan (sinonim) atau lawan kata (antonim).',
      "Periksa konteks kalimat saat memilih sinonim/antonim karena nuansa makna kata bisa berubah mengikuti kalimatnya."
    ],
  },

  'bindo-2b-imbuhan': {
    id: 'bindo-2b-imbuhan',
    mapel: 'bahasa-indonesia',
    kelas: [3, 4, 5, 6, 7, 8, 9],
    judul: 'Imbuhan (Awalan, Akhiran, Sisipan & Peluluhan K-T-S-P)',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 2 },
    keywords: ['imbuhan', 'awalan me', 'akhiran', 'sisipan', 'konfiks', 'peluluhan ktsp', 'kata dasar'],
    visual: {
      svg: svgBlocksB220(
        'Cara Kerja Imbuhan (Afiksasi) & Hukum Peluluhan K-T-S-P',
        [
          { tag: 'Awalan (Prefiks)', main: 'meN-', sub: 'di depan kata dasar', bg: '#ece8ff', stroke: '#5840d6', badgeBg: '#4b35c4', sep: '+' },
          { tag: 'Kata Dasar', main: 'sapu', sub: 's + vokal "a" → LULUH!', bg: '#fff5d6', stroke: '#b07200', badgeBg: '#b07200', sep: '+' },
          { tag: 'Akhiran (Sufiks)', main: '-kan', sub: 'di belakang dasar', bg: '#e6f7f1', stroke: '#146c51', badgeBg: '#146c51', sep: '→' },
          { tag: 'Kata Berimbuhan', main: 'menyapukan', sub: 'huruf "s" luluh', bg: '#fdecec', stroke: '#c0392b', badgeBg: '#c0392b' },
        ],
        'Hukum K-T-S-P: k, t, s, p + VOKAL → LULUH  ·  Kluster (pr-, tr-, kr-, st-) → TIDAK LULUH',
      ),
      caption: 'Imbuhan mengubah jenis dan makna kata dasar; perhatikan huruf pertama dan kedua saat memakai awalan meN- atau peN-.',
      alt: 'Diagram 4 blok imbuhan meN- + sapu + -kan menjadi menyapukan dengan aturan peluluhan K-T-S-P',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Empat Jenis Imbuhan dan Tugasnya',
        isi: [
          'Imbuhan (afiks) adalah potongan bunyi yang ditempelkan pada kata dasar untuk membentuk kata baru yang lebih kaya makna. Dari satu kata dasar "tulis", imbuhan bisa melahirkan "menulis" (melakukan), "ditulis" (pasif), "penulis" (pelaku), dan "tulisan" (hasil).',
          'Ada empat jenis posisi imbuhan: awalan (prefiks: meN-, ber-, ter-, di-, peN-, se-), akhiran (sufiks: -kan, -i, -an), sisipan (infiks: -el-, -er-, -em- seperti getar → gemetar, tunjuk → telunjuk), dan gabungan sekaligus (konfiks: ke-an, pe-an, ber-an).',
          "Imbuhan (awalan, sisipan, akhiran, dan konfiks) bekerja seperti peralatan bengkel kata yang dapat mengubah kata benda menjadi kata kerja (\"sapu\" → \"menyapu\") atau kata sifat menjadi kata benda (\"indah\" → \"keindahan\"). Kuncinya adalah hukum peluluhan huruf K–T–S–P!"
        ],
        poin: [
          'Hukum Peluluhan K-T-S-P berlaku saat meN- atau peN- bertemu kata dasar berawalan huruf k, t, s, p yang diikuti huruf VOKAL.',
          'Jika huruf k, t, s, p diikuti huruf KONSONAN (gugus konsonan/kluster seperti proses, transfer, kritik, stabil), huruf awal TIDAK luluh.',
          'Jika kata dasar hanya 1 suku kata (bom, cat, pel, tik), gunakan "menge-" (mengebom, mengecat, mengepel, mengetik).'
        ],
        tabel: {
          headers: ['Huruf Awal + Kedua', 'Aturan meN- / peN-', 'Contoh Benar (✓)', 'Bentuk Salah (✗)'],
          rows: [
            ['k + vokal', 'k luluh → meng- / peng-', 'kupas → mengupas', 'mengkupas'],
            ['t + vokal', 't luluh → men- / pen-', 'terjemah → menerjemahkan', 'menterjemahkan'],
            ['s + vokal', 's luluh → meny- / peny-', 'sukses → menyukseskan', 'mensukseskan'],
            ['p + vokal', 'p luluh → mem- / pem-', 'pesona → memesona', 'mempesona'],
            ['k/t/s/p + konsonan', 'TIDAK luluh (kluster)', 'proses → memproses', 'memroses'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Tiga Pertanyaan Sebelum Menempelkan Awalan meN-',
        isi: ['Cek kata dasar dengan tiga saringan singkat ini agar 100% akurat.'],
        poin: [
          '1. Apakah kata dasarnya cuma 1 suku kata (cat, pel, bor)? → Pakai "menge-" (mengecat).',
          '2. Apakah huruf pertama adalah k, t, s, atau p? Jika bukan, tidak ada peluluhan.',
          '3. Cek huruf KEDUA: jika vokal (a/i/u/e/o) → LULUH; jika konsonan → TIDAK LULUH.'
        ],
        rumus: [
          { label: '1 Suku Kata', teks: 'meN- + {cat, pel, las, bor, tik} → mengecat, mengepel, mengelas, mengebor, mengetik' },
          { label: 'KTSP + Vokal', teks: 'k→meng · t→men · s→meny · p→mem (huruf awal melebur)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menerapkan Peluluhan K-T-S-P vs Kluster',
        isi: ['Bandingkan dua kata dasar yang sama-sama diawali huruf "p", tetapi huruf keduanya berbeda.'],
        poin: ['Amati huruf kedua: "e" (vokal) pada "pesona" vs "r" (konsonan) pada "produksi".'],
        contohAnalog: {
          tanya: 'Bagaimana bentuk baku gabungan "meN- + pesona" dan "meN- + produksi"?',
          langkah: [
            'Pada "pesona": huruf ke-1 "p" diikuti vokal "e" → berlaku peluluhan K-T-S-P → "memesona".',
            'Pada "produksi": huruf ke-1 "p" diikuti konsonan "r" (kluster pr-) → tidak luluh → "memproduksi".',
            'Periksa kesesuaian keduanya dengan pedoman KBBI.'
          ],
          hasil: 'memesona dan memproduksi.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Pengecualian Resmi yang Wajib Diingat',
        isi: ['Beberapa kata berimbuhan sangat sering meleset di koran maupun percakapan.'],
        poin: [
          'Yang baku: mengubah (dari "ubah", bukan "merubah"!), memengaruhi (dari "pengaruh"), mengonsumsi (dari "konsumsi"), mencolok (dari "colok", bukan "menyolok").',
          'Pengecualian tetap: "punya" → "mempunyai" (bukan "memunyai"), dan "kaji" → "mengkaji" (ilmu) / "mengaji" (Al-Qur’an).',
          "Huruf K–T–S–P HANYA luluh jika diikuti huruf VOKAL (sapu → menyapu, tulis → menulis); jika diikuti gugus konsonan (seperti \"kritik\", \"program\", \"syukur\", \"traktir\"), huruf depannya TIDAK luluh (mengkritik, memprogram)!"
        ],
      },
    ],
    ringkasCepat: [
      'Imbuhan terdiri atas awalan, akhiran, sisipan (-el-, -er-, -em-), dan konfiks (ke-an, pe-an).',
      'Hukum K-T-S-P meluluhkan k, t, s, p bila diikuti vokal; kluster konsonan (pr-, tr-, kr-) tidak luluh.',
      'Kata dasar 1 suku kata memakai "menge-" (mengecat, mengetik); bentuk baku dari "ubah" adalah "mengubah".',
      "Hukum K–T–S–P: luluh jika huruf kedua vokal (tulis → menulis), tetapi tetap utuh jika gugus konsonan (kritik → mengkritik)."
    ],
  },

  // --- PECAHAN bindo-3: Teks Prosedur vs Formulir & Surat ---
  'bindo-3a-teks-prosedur': {
    id: 'bindo-3a-teks-prosedur',
    mapel: 'bahasa-indonesia',
    kelas: [4, 5, 6, 7, 8, 9],
    judul: 'Teks Prosedur dan Petunjuk Langkah Urut',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 3 },
    keywords: ['teks prosedur', 'langkah-langkah', 'kalimat imperatif', 'konjungsi kronologis', 'petunjuk pemakaian', 'alat dan bahan'],
    visual: {
      svg: svgFlowB220(
        'Struktur Lengkap Teks Prosedur yang Jelas',
        [
          { head: '1. Tujuan', line1: 'Hasil apa yang', line2: 'ingin dicapai', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
          { head: '2. Alat & Bahan', line1: 'Daftar benda +', line2: 'takaran akurat', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
          { head: '3. Langkah Urut', line1: 'Kalimat perintah', line2: 'logis 1 → 2 → 3', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
          { head: '4. Penutup', line1: 'Tips akhir / hasil', line2: 'siap digunakan', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
        ],
        'Ciri bahasa wajib: Kata kerja perintah (tuangkan, aduk) · Urutan waktu (pertama, lalu) · Ukuran pasti',
      ),
      caption: 'Teks prosedur memandu pembaca selangkah demi selangkah agar tidak gagal saat mempraktikkan kegiatan.',
      alt: 'Diagram 4 tahap teks prosedur dari tujuan, alat dan bahan, langkah urut, hingga penutup',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Urutan Langkah Tidak Boleh Terbalik?',
        isi: [
          'Teks prosedur adalah panduan tertulis yang menjelaskan cara membuat sesuatu (resep, kerajinan), cara menggunakan alat (petunjuk blender/termometer), atau cara melakukan kegiatan (gerakan pemanasan, mencuci tangan).',
          'Setiap langkah saling bergantung: kita tidak bisa menempelkan kertas sebelum mengoleskan lem, dan tidak bisa menyeduh teh sebelum menuangkan air panas.',
          "Teks prosedur ibarat resep koki atau buku panduan merakit mainan: jika satu langkah tertukar urutannya (misal memasukkan telur sebelum menyalakan kompor) atau takarannya samar, hasilnya bisa gagal!"
        ],
        poin: [
          'Kalimat imperatif (perintah): memakai kata kerja dasar atau akhiran -kan/-i/-lah ("Potonglah...", "Aduk hingga rata").',
          'Konjungsi kronologis (urutan waktu): pertama, kemudian, selanjutnya, setelah itu, akhirnya.',
          'Kriteria & batasan jelas: sebutkan angka atau tanda berhasil ("rebus selama 5 menit", "lipat menjadi dua sama besar").'
        ],
        tabel: {
          headers: ['Jenis Prosedur', 'Fokus Isi', 'Contoh Nyata'],
          rows: [
            ['Cara Membuat', 'Memerlukan bagian Alat & Bahan lengkap', 'Cara membuat kompos daun kering'],
            ['Cara Menggunakan', 'Fokus tombol, urutan aman & perawatan', 'Petunjuk penggunaan mikroskop sekolah'],
            ['Cara Melakukan', 'Fokus urutan gerakan/sikap (tanpa bahan)', 'Prosedur evakuasi saat gempa di sekolah'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Cara Mengisi Langkah Rumpang atau Mengurutkan Prosedur Acak',
        isi: ['Cari petunjuk sebab–akibat pada kata benda yang muncul di langkah sebelum dan sesudahnya.'],
        poin: [
          '1. Tahap "siapkan / cuci / nyalakan" selalu di awal.',
          '2. Tahap proses utama ("campurkan / aduk / jahit / rebus") di tengah.',
          '3. Tahap penyelesaian ("matikan / sajikan / rapikan") di akhir.'
        ],
        rumus: [
          { label: 'Pola kalimat langkah', teks: '[Kata Kerja Perintah] + [Objek] + [Ukuran / Cara / Waktu]' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Melengkapi Langkah Kosong Teks Prosedur',
        isi: ['Perhatikan jembatan logis antara langkah (1) dan langkah (3) berikut.'],
        poin: ['Tulis kalimat pengisi memakai kata kerja perintah agar seragam dengan langkah lain.'],
        contohAnalog: {
          tanya: 'Perhatikan urutan: (1) Siapkan gelas bersih dan satu kantong teh. (2) ... (3) Celupkan kantong teh hingga air berubah kecokelatan. (4) Tambahkan gula secukupnya lalu aduk rata. Kalimat apa yang tepat untuk nomor (2)?',
          langkah: [
            'Langkah (1) baru menyiapkan gelas kosong dan kantong teh.',
            'Langkah (3) sudah mencelupkan kantong teh ke dalam air panas.',
            'Berarti tindakan yang hilang di antara keduanya adalah menuangkan air panas ke dalam gelas.'
          ],
          hasil: 'Tuangkan air panas secukupnya ke dalam gelas.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Hindari Langkah Kabur Tanpa Takaran',
        isi: ['Instruksi yang tidak spesifik membuat hasil praktik berbeda-beda atau berisiko gagal.'],
        poin: [
          'Kurang jelas: "Panaskan sebentar." → Lebih baik: "Panaskan dengan api kecil selama 3 menit hingga mendidih."',
          'Jangan lupa mencantumkan peringatan keselamatan bila memakai benda tajam, panas, atau listrik.',
          "Ciri bahasa khas teks prosedur adalah kalimat perintah (imperatif: \"Tuangkan\", \"Aduk\"), kata penghubung urutan (\"pertama\", \"kemudian\", \"setelah itu\"), serta ukuran/waktu yang terukur jelas."
        ],
      },
    ],
    ringkasCepat: [
      'Struktur teks prosedur: Tujuan, Alat & Bahan (bila perlu), Langkah-langkah urut, dan Penutup.',
      'Gunakan kalimat perintah (imperatif), konjungsi kronologis, serta ukuran/kriteria yang jelas.',
      'Saat mengurutkan langkah acak, cek hubungan sebab–akibat antarlangkah dari persiapan hingga hasil akhir.',
      "Struktur utuh teks prosedur terdiri atas Tujuan, Alat & Bahan (bila membuat sesuatu), dan Langkah-langkah kronologis."
    ],
  },

  'bindo-3b-formulir-surat': {
    id: 'bindo-3b-formulir-surat',
    mapel: 'bahasa-indonesia',
    kelas: [4, 5, 6, 7, 8, 9],
    judul: 'Formulir, Surat Pribadi, dan Memo Sederhana',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-indonesia', index: 3 },
    keywords: ['formulir', 'daftar riwayat hidup', 'surat pribadi', 'surat resmi', 'memo', 'tanda tangan', 'identitas diri'],
    visual: {
      svg: svgCompareB220(
        'Anatomi Formulir Resmi vs Surat Pribadi',
        {
          head: 'Formulir / Daftar Riwayat Hidup',
          bg: '#ece8ff',
          stroke: '#5840d6',
          accent: '#4b35c4',
          lines: [
            '1. Judul formulir (atas)',
            '2. Data diri: Nama, TTL, Alamat',
            '3. Isian khusus: Hobi / Prestasi',
            '4. Kota, tanggal + Tanda tangan',
          ],
        },
        {
          head: 'Surat Pribadi (Keluarga/Teman)',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '1. Kota & tanggal surat (kanan atas)',
            '2. Alamat tujuan & Salam pembuka',
            '3. Paragraf pembuka, isi, penutup',
            '4. Salam penutup + Nama pengirim',
          ],
        },
        'Surat resmi sekolah memiliki KOP SURAT & NOMOR SURAT; surat pribadi dan memo tidak memerlukannya.',
      ),
      caption: 'Formulir menata informasi seragam dalam kolom, sedangkan surat menyampaikan pesan secara runtut dari pembuka ke penutup.',
      alt: 'Perbandingan bagian-bagian formulir dan bagian-bagian surat pribadi',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Fungsi Formulir, Surat, dan Memo dalam Komunikasi Tertulis',
        isi: [
          'Formulir adalah lembar isian berpola tetap (seperti formulir pendaftaran ekskul, pengiriman paket, atau daftar riwayat hidup) yang memudahkan panitia membaca data puluhan orang secara seragam dan cepat.',
          'Surat pribadi ditulis dengan bahasa akrab namun santun untuk sahabat atau kerabat, sedangkan surat dinas/resmi memakai bahasa baku dan kop lembaga. Memo (memorandum) adalah pesan singkat dan langsung pada intinya, biasanya untuk rekan kerja atau panitia kegiatan.',
          "Formulir menghimpun biodata secara seragam agar petugas cepat memproses pendaftaran lomba atau keanggotaan perpustakaan, sementara surat pribadi dan surat dinas dibedakan tegas oleh ragam bahasa dan keberadaan kop serta nomor surat."
        ],
        poin: [
          'Pengisian formulir wajib jujur, lengkap, terbaca jelas (sering diminta huruf kapital), dan sesuai petunjuk kolom.',
          'Daftar Riwayat Hidup memuat identitas diri, riwayat pendidikan, keahlian/hobi, dan prestasi.',
          'Bagian penutup formulir dan surat mencantumkan kota, tanggal, tanda tangan, serta nama terang.'
        ],
        tabel: {
          headers: ['Kolom Formulir', 'Cara Mengisi yang Benar', 'Kesalahan yang Dihindari'],
          rows: [
            ['Nama lengkap', 'Tulis sesuai akta/rapor tanpa nama julukan', 'Menulis nama panggilan saja'],
            ['Tempat, tanggal lahir', 'Surabaya, 14 Mei 2015', 'Lupa tanda koma atau salah urutan'],
            ['Alamat rumah', 'Jalan, nomor, RT/RW, kelurahan, kota', 'Hanya menulis nama kota saja'],
            ['Kode pos', '5 digit angka resmi wilayah', 'Mengisi nomor telepon di kolom pos'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Urutan Bagian Surat Pribadi yang Runtut',
        isi: ['Ingat 6 bagian pokok surat pribadi dari atas ke bawah agar tidak ada yang tertinggal.'],
        poin: [
          '1. Tempat & tanggal penulisan surat (Malang, 10 Januari 2027).',
          '2. Tujuan surat ("Untuk sahabatku Rara di Yogyakarta").',
          '3. Salam pembuka ("Halo Rara," / "Salam rindu,") → Paragraf pembuka, isi, penutup.',
          '4. Salam penutup ("Sahabatmu,") → Tanda tangan & nama pengirim.'
        ],
        rumus: [
          { label: 'Format TTL baku', teks: '[Nama Kota/Kabupaten], [Tanggal] [Nama Bulan Kapital] [Tahun]' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengubah Narasi Menjadi Isian Formulir',
        isi: ['Pindahkan data dari paragraf cerita ke kolom formulir pendaftaran perpustakaan dengan tepat.'],
        poin: ['Cocokkan tiap potongan fakta ke nama kolomnya secara persis.'],
        contohAnalog: {
          tanya: 'Data: "Naila Putri lahir di Gresik pada 8 Agustus 2014 dan tinggal di Jalan Kenanga 12." Bagaimana penulisan kolom "Tempat, tanggal lahir" yang benar?',
          langkah: [
            'Ambil nama kota lahir: "Gresik" (huruf awal kapital).',
            'Beri tanda koma lalu spasi, diikuti tanggal, bulan (kapital), dan tahun: "8 Agustus 2014".',
            'Jangan memasukkan alamat rumah ke dalam kolom tempat lahir.'
          ],
          hasil: 'Gresik, 8 Agustus 2014',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Bagian Surat Resmi dan Surat Pribadi',
        isi: ['Soal sering menguji bagian mana yang HANYA ada pada surat resmi/dinas.'],
        poin: [
          'Kop surat (kepala surat), nomor surat, lampiran, dan perihal HANYA ada di surat dinas/resmi—tidak ada di surat pribadi.',
          'Pada formulir bertuliskan "Coret yang tidak perlu" (misalnya Laki-laki / Perempuan), coret pilihan yang BUKAN dirimu, bukan melingkari keduanya.',
          "Pada penulisan tempat dan tanggal surat sesuai EYD V, gunakan tanda koma setelah nama kota dan TANPA tanda titik di akhir: \"Surabaya, 12 Mei 2027\" (bukan \"Surabaya 12 Mei 2027.\")."
        ],
      },
    ],
    ringkasCepat: [
      'Formulir diisi jujur, rapi, lengkap, dan sesuai kolom petunjuk (misalnya "Kota, tanggal lahir").',
      'Surat pribadi memakai bahasa akrab santun tanpa kop surat; surat dinas memakai kop, nomor, dan bahasa baku.',
      'Memo menyampaikan pesan singkat dan langsung pada tindakan yang diminta.',
      "Isi formulir dengan data asli dan rapi; bedakan surat pribadi (bahasa akrab, tanpa kop) dengan surat dinas (resmi, berkop & bernomor)."
    ],
  },

  // --- PECAHAN bindo-4: Unsur Cerita | Puisi & Rima | Majas & Ungkapan ---
  'bindo-4a-unsur-cerita': {
    id: 'bindo-4a-unsur-cerita',
    mapel: 'bahasa-indonesia',
    kelas: [4, 5, 6, 7, 8, 9],
    judul: 'Unsur Intrinsik Cerita: Tokoh, Latar, Alur & Amanat',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 4 },
    keywords: ['unsur intrinsik', 'tokoh', 'watak', 'protagonis', 'antagonis', 'latar', 'alur', 'sudut pandang', 'amanat'],
    visual: {
      svg: svgStoryArcB220('Gunung Alur Cerita (Plot) dari Awal hingga Amanat', [
        '1. Pengenalan',
        '2. Muncul Masalah',
        '3. Klimaks (Puncak)',
        '4. Peleraian',
        '5. Penyelesaian',
      ]),
      caption: 'Alur cerita naik menuju puncak konflik (klimaks), lalu mereda menuju penyelesaian yang menyimpan amanat.',
      alt: 'Grafik gunung alur cerita dari pengenalan, muncul masalah, klimaks, peleraian, hingga penyelesaian',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Enam Batu Bata Pembangun Setiap Cerita Fiksi',
        isi: [
          'Setiap dongeng, cerpen, atau novel dibangun dari dalam oleh unsur intrinsik. Tanpa unsur-unsur ini, sebuah cerita terasa pincang atau membingungkan.',
          'Memahami watak tokoh, latar, alur, sudut pandang, tema, dan amanat membuat kita mampu menangkap pesan terdalam yang ingin disampaikan pengarang.',
          "Bayangkan cerita fiksi seperti panggung drama: TOKOH adalah para aktornya, WATAK adalah sifat mereka, LATAR adalah dekorasi tempat–waktu–suasananya, ALUR adalah rangkaian adegannya, SUDUT PANDANG adalah posisi kamera narator, dan AMANAT adalah pesan kebaikan yang dibawa pulang penonton!"
        ],
        poin: [
          'Tokoh & Watak: protagonis (tokoh utama pembawa nilai baik), antagonis (penentang/pemicu konflik), tritagonis (penengah/pembantu). Watak dapat terlihat dari dialog, tindakan, maupun penuturan langsung pengarang.',
          'Latar (Setting): latar tempat (di dermaga), latar waktu (menjelang senja), dan latar suasana (tegang, haru, meriah).',
          'Alur: alur maju (kronologis), alur mundur (kilas balik/flashback), dan alur campuran.',
          'Sudut pandang: orang ke-1 (aku, saya, kami) vs orang ke-3 (nama tokoh, ia, dia, mereka).'
        ],
        tabel: {
          headers: ['Unsur Intrinsik', 'Pertanyaan Kunci', 'Contoh Jawaban Tepat'],
          rows: [
            ['Tema', 'Pokok bahasan besarnya apa?', 'Persahabatan / Kejujuran'],
            ['Latar', 'Di mana, kapan, suasananya bagaimana?', 'Di perpustakaan, sore hujan, sunyi'],
            ['Konflik', 'Masalah apa yang dihadapi tokoh?', 'Kunci ruang pameran hilang menjelang acara'],
            ['Amanat', 'Nasihat apa yang bisa kita petik?', 'Jangan menuduh teman sebelum mencari bukti'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Cara Cepat Mengenali Watak & Sudut Pandang',
        isi: ['Cari bukti teks yang paling nyata sebelum menyimpulkan watak tokoh.'],
        poin: [
          'Watak tersurat: ditulis langsung oleh pengarang ("Bima anak yang pemalu").',
          'Watak tersirat: disimpulkan dari perbuatan ("Bima mengembalikan dompet yang ditemukannya ke pos satpam" → jujur).',
          'Sudut pandang: lihat kata ganti pelaku di luar tanda petik dialog (bukan di dalam ucapan langsung!).'
        ],
        rumus: [
          { label: 'Bedakan Tema vs Amanat', teks: 'Tema = Topik Inti (singkat)  ≠  Amanat = Pesan Moral / Nasihat (kalimat ajakan)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menganalisis Watak Tersirat & Latar Suasana',
        isi: ['Baca kutipan singkat tentang Dira menjelang pentas drama kelas.'],
        poin: ['Amati reaksi tubuh dan ucapan tokoh untuk menemukan latar suasana dan watak.'],
        contohAnalog: {
          tanya: 'Kutipan: "Tangan Dira gemetar memegang naskah saat tirai panggung mulai dibuka, tetapi ia menarik napas panjang lalu melangkah maju menggantikan temannya yang mendadak serak." Bagaimana latar suasana dan watak Dira?',
          langkah: [
            "Baca kutipan cerita tentang Dira secara cermat, perhatikan tindakan, ucapan, dan reaksi tokoh terhadap situasi.",
            "Simpulkan watak Dira secara tersirat dari bukti perbuatannya (bukan sekadar menebak), lalu identifikasi suasana hati yang tergambar sebagai latar suasana.",
            "Periksa kata ganti pada kalimat narasi di luar tanda petik dialog untuk memastikan sudut pandang penceritaan (orang ke-1 atau ke-3).",
            "Rangkum nilai atau pelajaran baik yang dapat dipetik pembaca sebagai amanat cerita."
          ],
          hasil: 'Latar suasana tegang/gugup; watak Dira berani, peduli, dan bertanggung jawab.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Dialog "Aku" dengan Sudut Pandang Orang Ke-1!',
        isi: ['Ini jebakan paling licin pada soal sudut pandang SMP.'],
        poin: [
          'Jika narator menulis: `"Aku siap berangkat!" seru Raka sambil menyandang tasnya.` → di luar tanda petik memakai nama "Raka" dan "-nya", berarti sudut pandangnya ORANG KE-3, bukan orang ke-1!',
          'Sudut pandang selalu dilihat dari kalimat NARASI di luar dialog.',
          "Bedakan TEMA (gagasan pokok cerita secara singkat, misal \"persahabatan\") dengan AMANAT (pesan moral berbentuk ajakan/nasihat, misal \"kita harus setia membantu sahabat saat kesusahan\")."
        ],
      },
    ],
    ringkasCepat: [
      'Unsur intrinsik cerita: tema, tokoh & watak, latar (tempat/waktu/suasana), alur, sudut pandang, dan amanat.',
      'Tema adalah pokok masalah singkat; amanat adalah nasihat kebaikan bagi pembaca.',
      'Cek sudut pandang dari kalimat narasi di luar tanda petik dialog (aku/saya = ke-1; ia/nama = ke-3).',
      "Enam unsur intrinsik cerita: tema, tokoh & watak, latar (tempat/waktu/suasana), alur, sudut pandang, dan amanat."
    ],
  },

  'bindo-4b-puisi-rima': {
    id: 'bindo-4b-puisi-rima',
    mapel: 'bahasa-indonesia',
    kelas: [4, 5, 6, 7, 8, 9],
    judul: 'Puisi, Bait, Rima, dan Pilihan Kata (Diksi)',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-indonesia', index: 4 },
    keywords: ['puisi', 'bait', 'larik', 'rima', 'sajak', 'diksi', 'imaji', 'pantun', 'makna puisi'],
    visual: {
      svg: svgRhymeB220(),
      caption: 'Rima dilihat dari kesamaan bunyi vokal/suku akhir pada tiap baris dalam satu bait.',
      alt: 'Perbandingan bait puisi berima silang a-b-a-b dan rima terus a-a-a-a',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Unsur Lahir dan Unsur Batin dalam Puisi',
        isi: [
          'Puisi memadatkan perasaan dan pengalaman menjadi baris-baris (larik) yang tersusun dalam bait. Berbeda dengan prosa yang panjang lebar, setiap kata (diksi) dalam puisi dipilih dengan sangat hemat agar memunculkan bayangan indra (imaji) di benak pembaca.',
          'Salah satu keindahan bunyi puisi adalah rima (persajakan), yaitu pengulangan bunyi akhir yang teratur—termasuk pada pantun Nusantara yang khas berima a–b–a–b.',
          "Puisi adalah seni memadatkan perasaan yang luas ke dalam kata-kata pilihan (diksi) yang indah dan berirama. Pada puisi lama seperti pantun dan syair, aturan jumlah baris, suku kata, dan pola bunyi akhir (rima) sangat terikat, sedangkan puisi modern lebih bebas mengekspresikan suasana hati."
        ],
        poin: [
          'Unsur fisik (tampak di luar): diksi (pilihan kata), tipografi (bentuk baris/bait), rima (bunyi akhir), dan imaji (citraan penglihatan, pendengaran, perabaan).',
          'Unsur batin (terasa di dalam): tema, rasa (sedih/kagum/bangga), nada, dan amanat.',
          'Pantun terdiri atas 4 baris per bait: baris 1–2 sampiran, baris 3–4 isi, bersajak a–b–a–b, 8–12 suku kata per baris.'
        ],
        tabel: {
          headers: ['Jenis Rima', 'Pola Huruf', 'Ciri Mudah'],
          rows: [
            ['Rima Silang', 'a – b – a – b', 'Baris 1 sama bunyi dengan 3; baris 2 dengan 4 (khas pantun)'],
            ['Rima Terus / Sama', 'a – a – a – a', 'Keempat baris berakhiran bunyi yang sama (khas syair)'],
            ['Rima Pasangan', 'a – a – b – b', 'Baris 1–2 berpasangan, lalu baris 3–4 berpasangan'],
            ['Rima Peluk', 'a – b – b – a', 'Baris 1 dan 4 memeluk baris 2 dan 3 di tengah'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Cara Memparafrasakan (Menafsirkan) Isi Puisi',
        isi: ['Jika menemui puisi yang berkias, ubahlah perlahan menjadi kalimat biasa (parafrase).'],
        poin: [
          '1. Cari kata-kata kias ("pelita", "embun pagi", "senja usia") dan tafsirkan maknanya.',
          '2. Periksa suasana dominan yang terbangun dari pilihan katanya.',
          '3. Rangkai ulang menjadi 1–2 kalimat berita sederhana untuk menemukan isi bait.'
        ],
        rumus: [
          { label: 'Struktur Pantun', teks: 'Baris 1–2 = Sampiran (pengantar bunyi)  ·  Baris 3–4 = Isi (pesan utama)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Pola Rima & Isi Pantun',
        isi: ['Amati bunyi akhir dan isi dari pantun nasihat berikut.'],
        poin: ['Fokuskan pencarian pesan/amanat pantun HANYA pada baris 3 dan 4.'],
        contohAnalog: {
          tanya: 'Bacalah pantun: "Berlayar perahu ke Pulau Rawa / Membawa kain tenun berpola / Jika ingin cerdas dan berwibawa / Rajinlah membaca sejak muda." Apa pola rima dan amanat pantun tersebut?',
          langkah: [
            'Cek bunyi akhir tiap baris: Ra-wa (a), ber-po-la (b — bunyi -la), ber-wi-ba-wa (a — bunyi -wa), mu-da (b — bunyi -a/da). Pola rimanya a–b–a–b (rima silang).',
            'Abaikan sampiran (baris 1–2) saat mencari pesan.',
            'Baca isi di baris 3–4: ajakan rajin membaca sejak muda agar menjadi cerdas dan berwibawa.'
          ],
          hasil: 'Pola rima silang (a–b–a–b); amanatnya adalah anjuran rajin membaca sejak muda agar tumbuh cerdas dan berwibawa.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Mengambil Amanat dari Sampiran Pantun!',
        isi: ['Banyak siswa keliru menjawab "pesan pantun adalah berlayar naik perahu" padahal itu hanya sampiran.'],
        poin: [
          'Baris 1–2 pantun hanyalah sampiran pembentuk irama; pesan selalu berada di baris 3–4.',
          'Pada syair (a–a–a–a), keempat barisnya SEMUA berupa isi tanpa sampiran.',
          "Cek rima dari SUKU KATA TERAKHIR setiap baris (bukan hanya 1 huruf terakhir!): \"padi\" dan \"budi\" berima sama (-di), sehingga pola pantun yang tepat selalu a–b–a–b."
        ],
      },
    ],
    ringkasCepat: [
      'Puisi tersusun dari larik (baris) dan bait dengan diksi hemat, imaji, dan rima.',
      'Kenali pola rima: silang (a-b-a-b), terus (a-a-a-a), pasangan (a-a-b-b), dan peluk (a-b-b-a).',
      'Pada pantun, pesan selalu berada di baris ke-3 dan ke-4 (bukan sampiran).',
      "Ciri wajib pantun: 4 baris per bait, 8–12 suku kata, rima a–b–a–b, baris 1–2 sampiran, dan baris 3–4 isi/pesan."
    ],
  },

  'bindo-4c-majas-ungkapan': {
    id: 'bindo-4c-majas-ungkapan',
    mapel: 'bahasa-indonesia',
    kelas: [4, 5, 6, 7, 8, 9],
    judul: 'Majas (Personifikasi, Metafora, Simile, Hiperbola) & Ungkapan',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 4 },
    keywords: ['majas', 'personifikasi', 'metafora', 'simile', 'hiperbola', 'ungkapan', 'idiom', 'gaya bahasa'],
    visual: {
      svg: svgGrid4B220('Empat Majas Utama yang Paling Sering Muncul di SD & SMP', [
        { head: '1. PERSONIFIKASI', line1: 'Benda mati bertingkah seperti manusia', line2: '"Awan kelabu menangis di langit sore."', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
        { head: '2. SIMILE (ASOSIASI)', line1: 'Membandingkan pakai "seperti/bagai"', line2: '"Wajahnya cerah bagai mentari pagi."', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        { head: '3. METAFORA', line1: 'Perbandingan langsung TANPA "seperti"', line2: '"Perpustakaan adalah gudang ilmu."', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        { head: '4. HIPERBOLA', line1: 'Melebih-lebihkan secara dramatis', line2: '"Sorak penonton mengguncang stadion."', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
      ]),
      caption: 'Majas membuat kalimat terasa hidup, puitis, dan mudah dibayangkan pembaca.',
      alt: 'Empat kartu berwarna menjelaskan majas personifikasi, simile, metafora, dan hiperbola beserta contoh',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Majas dan Ungkapan: Bahasa Kias yang Menghidupkan Kalimat',
        isi: [
          'Majas (gaya bahasa) melukiskan sesuatu secara kias agar kalimat tidak terasa kaku. Selain empat majas utama (personifikasi, simile, metafora, hiperbola), bahasa Indonesia juga kaya akan ungkapan (idiom), yaitu gabungan dua kata atau lebih yang membentuk makna baru berbeda dari arti asalnya.',
          'Contoh ungkapan populer: "banting tulang" (bekerja keras), "rendah hati" (tidak sombong), "buah tangan" (oleh-oleh), "ringan tangan" (suka menolong), dan "besar kepala" (sombong).',
          "Majas membuat tulisan terasa hidup seperti lukisan: bukannya menulis \"angin bertiup pelan\", penulis memakai personifikasi \"angin berbisik lembut membelai dedaunan\". Adapun ungkapan (idiom) seperti \"ringan tangan\" (suka menolong) memiliki makna baru yang tidak bisa diterjemahkan kata per kata!"
        ],
        poin: [
          'Personifikasi: memberi sifat/tindakan manusia kepada benda mati atau alam (berbisik, menari, tersenyum, berlari).',
          'Simile (Asosiasi): membandingkan dua hal dengan kata pembanding eksplisit ("seperti", "bagai", "laksana", "ibarat", "bak").',
          'Metafora: menyamakan langsung dua hal tanpa kata pembanding ("kutu buku", "jendela dunia", "raja siang").',
          'Hiperbola: membesarkan gambaran melampaui kenyataan wajar untuk memberi kesan kuat.'
        ],
        tabel: {
          headers: ['Ungkapan (Idiom)', 'Makna Sebenarnya', 'Contoh Kalimat'],
          rows: [
            ['buah tangan', 'oleh-oleh', 'Paman membawa buah tangan batik dari Solo.'],
            ['rendah hati', 'tidak sombong', 'Walau juara pertama, ia tetap rendah hati.'],
            ['lapang dada', 'ikhlas / sabar menerima', 'Tim kami menerima kekalahan dengan lapang dada.'],
            ['gulung tikar', 'bangkrut / tutup usaha', 'Toko itu hampir gulung tikar sebelum berinovasi.'],
            ['angkat kaki', 'pergi meninggalkan tempat', 'Penonton mulai angkat kaki saat hujan lebat.'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Pohon Keputusan 3 Detik Menebak Majas',
        isi: ['Ajukan tiga pertanyaan cepat berikut saat membaca kalimat bermajas.'],
        poin: [
          'Apakah ada kata "seperti / bagai / laksana / bak"? → SIMILE.',
          'Apakah ada benda mati melakukan perbuatan manusia? → PERSONIFIKASI.',
          'Apakah gambarannya dilebih-lebihkan sampai mustahil? → HIPERBOLA.',
          'Apakah membandingkan langsung tanpa kata "seperti"? → METAFORA.'
        ],
        rumus: [
          { label: 'Pembeda cepat', teks: 'Ada "seperti" = Simile  ·  Tanpa "seperti" = Metafora  ·  Benda hidup = Personifikasi' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Majas pada Larik Puisi',
        isi: ['Amati subjek dan kata kerja pada kutipan larik puisi pantai berikut.'],
        poin: ['Tanyakan: mungkinkah benda itu benar-benar melakukan tindakan tersebut?'],
        contohAnalog: {
          tanya: 'Larik puisi berbunyi: "Ombak kecil berlari-lari mengejar tepi pantai." Majas apakah yang digunakan?',
          langkah: [
            'Kenali subjeknya: "Ombak kecil" adalah benda alam (air laut), bukan makhluk berkaki.',
            'Kenali tindakannya: "berlari-lari mengejar" adalah tindakan khas manusia/makhluk hidup.',
            'Gaya bahasa yang menghidupkan benda mati seperti manusia disebut majas personifikasi.'
          ],
          hasil: 'Majas personifikasi.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan "Rendah Hati" vs "Rendah Diri" dan "Tinggi Hati"',
        isi: ['Tiga ungkapan mirip ini sangat sering menjadi jebakan di soal ujian!'],
        poin: [
          'Rendah hati = baik hati, tidak sombong (positif).',
          'Rendah diri = minder, kurang percaya diri (negatif).',
          'Tinggi hati / besar kepala = sombong (negatif).'
        ],
      },
    ],
    ringkasCepat: [
      'Personifikasi menghidupkan benda mati; Simile memakai "seperti/bagai"; Metafora membandingkan langsung; Hiperbola melebih-lebihkan.',
      'Ungkapan (idiom) menghasilkan makna kias baru: buah tangan (oleh-oleh), rendah hati (tidak sombong).',
      'Jangan tertukar "rendah hati" (baik/santun) dengan "rendah diri" (minder).',
      "Empat majas populer: Personifikasi (benda mati seperti manusia), Simile (pakai bak/bagai/seperti), Metafora (kiasan langsung), dan Hiperbola (melebih-lebihkan)."
    ],
  },

  // --- PECAHAN bindo-5: Fakta vs Opini | Infografis & Literasi Kritis ---
  'bindo-5a-fakta-opini': {
    id: 'bindo-5a-fakta-opini',
    mapel: 'bahasa-indonesia',
    kelas: [5, 6, 7, 8, 9],
    judul: 'Membedakan Fakta Teruji vs Opini Pribadi',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-indonesia', index: 5 },
    keywords: ['fakta', 'opini', 'objektif', 'subjektif', 'pendapat', 'bukti data', 'perkiraan'],
    visual: {
      svg: svgScaleB220(
        'Memisahkan Fakta Terbukti dari Opini Pribadi',
        'FAKTA (Objektif)',
        'Bisa diukur · Ada tanggal/angka pasti',
        'OPINI (Subjektif)',
        'Penilaian · Saran · Dugaan ("mungkin")',
        'Uji 1 pertanyaan: Apakah semua orang yang mengecek alat ukur/arsip akan dapat jawaban sama? Ya = Fakta!',
      ),
      caption: 'Fakta berdiri di atas data yang dapat diverifikasi siapa saja, sedangkan opini lahir dari selera, saran, atau prediksi.',
      alt: 'Diagram timbangan membandingkan ciri kalimat fakta objektif dan opini subjektif',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Membedakan Fakta dan Opini Sangat Penting?',
        isi: [
          'Setiap hari kita membaca berita, iklan, ulasan makanan, dan komentar media sosial yang sering mencampurkan fakta dengan opini dalam satu paragraf.',
          'Fakta adalah keadaan atau peristiwa nyata yang telah terjadi dan dapat dibuktikan kebenarannya lewat pengukuran, dokumen resmi, atau pengamatan bersama. Opini adalah pendapat, penilaian selera, saran, atau perkiraan pribadi yang bisa berbeda antara satu orang dan orang lain.',
          "Di tengah banjir berita digital, membedakan FAKTA dan OPINI adalah perisai literasi terkuat: fakta dapat dibuktikan dengan foto, data angka terukur, tanggal, atau dokumen resmi, sedangkan opini adalah penilaian, perasaan, saran, atau dugaan pribadi yang tiap orang bisa berbeda pendapat."
        ],
        poin: [
          'Ciri fakta: objektif (hasil sama bagi semua pengamat), memuat data pasti (jumlah, tanggal, lokasi, hasil pengukuran), peristiwa sudah/sedang terjadi.',
          'Ciri opini: subjektif (tergantung sudut pandang), memakai kata penilaian ("paling indah", "sangat lezat", "membosankan"), saran ("sebaiknya", "seharusnya"), atau perkiraan ("mungkin", "diperkirakan", "akan").'
        ],
        tabel: {
          headers: ['Aspek Uji', 'Kalimat Fakta', 'Kalimat Opini'],
          rows: [
            ['Sifat', 'Objektif — berlaku sama untuk semua', 'Subjektif — bisa berbeda tiap orang'],
            ['Waktu kejadian', 'Sudah atau sedang nyata terjadi', 'Sering berupa harapan/prediksi masa depan'],
            ['Kata penanda', 'Angka terukur, tanggal, nama tempat resmi', 'Menurut, sebaiknya, mungkin, paling enak, diduga'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Uji Detektor Fakta vs Opini',
        isi: ['Cek dua tanda utama ini pada setiap kalimat sebelum memutuskan.'],
        poin: [
          '1. Cari kata sifat selera atau saran: "terbaik, tercantik, enak, sebaiknya, harusnya" → langsung tandai OPINI.',
          '2. Cari kata belum pasti: "sekitar, diperkirakan, diprediksi, akan, mungkin" → OPINI / DUGAAN.',
          '3. Jika tersisa informasi nyata berbukti konkret → FAKTA.'
        ],
        rumus: [
          { label: 'Detektor cepat', teks: 'Data Pasti + Sudah Terjadi = Fakta  ·  Selera / Saran / Prediksi = Opini' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Memilah Fakta dan Opini dalam Ulasan',
        isi: ['Bandingkan dua kalimat mengenai perpustakaan daerah berikut.'],
        poin: ['Bedakan antara angka katalog resmi dan penilaian rasa nyaman pribadi.'],
        contohAnalog: {
          tanya: 'Manakah kalimat fakta? (A) Perpustakaan kota memiliki 12.400 koleksi buku cetak pada tahun 2025. (B) Ruang baca lantai dua adalah tempat paling nyaman di seluruh kota.',
          langkah: [
            'Uji (A): angka 12.400 koleksi dan tahun 2025 dapat dicek siapa saja pada arsip resmi perpustakaan → Fakta.',
            'Uji (B): frasa "paling nyaman" bersifat penilaian subjektif (orang lain mungkin lebih nyaman di taman baca) → Opini.',
            'Tentukan kalimat fakta yang diminta.'
          ],
          hasil: 'Kalimat (A) adalah fakta, sedangkan kalimat (B) adalah opini.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan Angka di Dalam Kalimat Opini!',
        isi: ['Banyak siswa otomatis memilih kalimat yang mengandung angka sebagai fakta—padahal belum tentu!'],
        poin: [
          'Kalimat "Diperkirakan sekitar 500 penonton akan memadati lapangan besok sore" mengandung angka 500, TETAPI memakai kata "diperkirakan", "sekitar", dan "akan" → ini tetap OPINI/PREDIKSI!',
          'Fakta menuntut kejadian yang sudah terbukti, bukan ramalan masa depan.',
          "Kata kunci detektor OPINI: \"menurut saya\", \"sebaiknya\", \"sangat indah\", \"paling enak\", \"seharusnya\", \"mungkin\", \"diperkirakan\", dan \"akan\"."
        ],
      },
    ],
    ringkasCepat: [
      'Fakta bersifat objektif, nyata terjadi, dan dapat dibuktikan dengan data atau pengamatan.',
      'Opini berupa penilaian subjektif ("paling enak"), saran ("sebaiknya"), atau dugaan ("mungkin/diperkirakan").',
      'Angka yang didahului kata "diperkirakan" atau "akan" tetap termasuk opini, bukan fakta.',
      "Fakta bersifat objektif dan sudah terbukti nyata, sedangkan opini bersifat subjektif (pendapat, saran, pujian, atau perkiraan)."
    ],
  },

  'bindo-5b-infografis-literasi': {
    id: 'bindo-5b-infografis-literasi',
    mapel: 'bahasa-indonesia',
    kelas: [5, 6, 7, 8, 9],
    judul: 'Membaca Infografis, Tabel, dan Literasi Kritis',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-indonesia', index: 5 },
    keywords: ['infografis', 'grafik batang', 'tabel data', 'literasi kritis', 'hoaks', 'sumber data', 'persentase'],
    visual: {
      svg: svgBarChartB220(),
      caption: 'Infografis memadukan angka, label, dan tinggi batang agar perbandingan antarkategori terlihat dalam sekejap.',
      alt: 'Grafik batang peminjaman buku perpustakaan dengan 4 kategori dan catatan cek judul, satuan, serta sumber data',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Membaca Data Visual Secara Teliti dan Kritis',
        isi: [
          'Infografis adalah penyajian informasi yang menggabungkan teks ringkas, angka, ikon, dan grafik (batang, garis, atau lingkaran) agar pembaca cepat menangkap tren data.',
          'Literasi kritis berarti tidak menelan mentah-mentah judul yang menghebohkan: kita mengecek angka aslinya, satuan sumbunya, tahun pengumpulan data, dan kredibilitas lembaga penerbitnya.',
          "Infografis menggabungkan teks singkat, ikon, dan grafik agar data rumit terbaca dalam sekali pandang. Membaca infografis secara kritis berarti memeriksa judul, satuan angka, tren tertinggi–terendah, serta sumber datanya sebelum menarik kesimpulan."
        ],
        poin: [
          'Grafik batang cocok untuk membandingkan jumlah antar kategori (misalnya jenis buku terlaris).',
          'Grafik garis cocok untuk melihat naik-turunnya perubahan dari waktu ke waktu (misalnya curah hujan Jan–Des).',
          'Diagram lingkaran menunjukkan porsi bagian (%) terhadap keseluruhan 100%.'
        ],
        tabel: {
          headers: ['Elemen Infografis', 'Apa yang Harus Dicek?', 'Dampak Jika Terlewat'],
          rows: [
            ['Judul & Subjudul', 'Topik dan periode waktunya', 'Salah menyimpulkan wilayah atau tahun data'],
            ['Satuan & Skala', 'Buah, ribuan, juta, atau persen (%)', 'Salah baca nilai 10× hingga 1.000× lipat!'],
            ['Legenda Warna', 'Arti warna tiap batang/garis', 'Tertukar antara kelompok A dan kelompok B'],
            ['Sumber Resmi', 'BPS, BMKG, sekolah, atau anonim', 'Rawan terkecoh infografis palsu / hoaks'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Tiga Langkah Membandingkan Data Infografis',
        isi: ['Saat menjawab soal tabel/grafik, hitung selisih atau jumlah angkanya langsung di kertas coretan.'],
        poin: [
          '1. Baca judul dan catatan satuan di pinggir sumbu (misalnya "dalam puluhan eksemplar").',
          '2. Cari nilai tertinggi (maksimum), terendah (minimum), dan selisihnya (maks − min).',
          '3. Cocokkan pernyataan soal satu per satu terhadap angka di grafik, jangan hanya mengira-ngira dari tinggi gambar.'
        ],
        rumus: [
          { label: 'Uji pernyataan grafik', teks: 'Selisih = Nilai Terbesar − Nilai Terkecil  ·  Total = Jumlah Seluruh Kategori' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengolah Data pada Grafik Batang',
        isi: ['Gunakan data peminjaman buku pada gambar infografis di atas untuk menghitung selisih kategori.'],
        poin: ['Pastikan membaca angka tepat di puncak batang masing-masing kategori.'],
        contohAnalog: {
          tanya: 'Berdasarkan grafik peminjaman buku (Cerita: 72, Sains: 110, Sejarah: 54, Komik Edu: 86), berapakah selisih peminjaman buku paling banyak dan paling sedikit?',
          langkah: [
            'Temukan kategori tertinggi: buku Sains = 110 eksemplar.',
            'Temukan kategori terendah: buku Sejarah = 54 eksemplar.',
            'Hitung selisihnya: 110 − 54 = 56 eksemplar.'
          ],
          hasil: 'Selisih peminjaman kategori terbanyak dan tersedikit adalah 56 eksemplar.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Waspadai Grafik dengan Sumbu Terpotong & Hoaks Visual',
        isi: ['Tidak semua grafik yang terlihat cantik menyajikan skala yang jujur.'],
        poin: [
          'Jika sumbu angka tidak dimulai dari 0 (misalnya mulai dari 95 ke 100), selisih kecil bisa terlihat seolah sangat raksasa—selalu baca angkanya, bukan hanya tinggi batangnya!',
          'Infografis tanpa nama sumber, tanpa tahun, dan memakai huruf besar provokatif patut diragukan dan wajib diverifikasi.',
          "Hati-hati membandingkan persentase (%) antar dua kelompok yang jumlah totalnya berbeda: 50% dari 20 siswa (10 siswa) lebih sedikit daripada 25% dari 100 siswa (25 siswa)!"
        ],
      },
    ],
    ringkasCepat: [
      'Pilih grafik sesuai fungsinya: batang (perbandingan), garis (tren waktu), lingkaran (persentase porsi).',
      'Selalu baca judul, satuan sumbu, legenda warna, dan sumber data sebelum menarik kesimpulan.',
      'Jangan terkecoh tampilan batang semata; selalu bandingkan angka pastinya secara kritis.',
      "Baca infografis secara utuh: judul → satuan sumbu → angka tertinggi/terendah → sumber data, lalu cek kewajaran perhitungannya."
    ],
  },
  // =========================================================================
  // B. BAHASA INGGRIS — 24 MODUL FOKUS (KELAS 1–9, 0 SEL KOSONG)
  // =========================================================================
  'g1-bing-1-greetings': {
    id: 'g1-bing-1-greetings',
    mapel: 'bahasa-inggris',
    kelas: [1, 2],
    judul: 'Greetings, Polite Words, and Self-Introduction',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-inggris', index: 7 },
    keywords: ['greetings', 'good morning', 'good afternoon', 'good evening', 'good night', 'my name is', 'thank you', 'polite words'],
    visual: {
      svg: svgTimelineB220(
        'Memilih Salam Bahasa Inggris Sesuai Waktu Hari',
        [
          { top: '05.00–12.00', badge: 'AM', label: 'Good morning', sub: 'Selamat pagi', color: '#b07200', bg: '#fff5d6' },
          { top: '12.00–17.00', badge: 'PM', label: 'Good afternoon', sub: 'Siang / sore', color: '#146c51', bg: '#e6f7f1' },
          { top: '17.00–21.00', badge: 'EVE', label: 'Good evening', sub: 'Baru bertemu', color: '#5840d6', bg: '#ece8ff' },
          { top: 'Mau tidur', badge: 'ZZZ', label: 'Good night', sub: 'Pamit tidur', color: '#1e1b4b', bg: '#e2e6f5' },
        ],
        'Ingat: Good evening untuk MENYAPA malam hari · Good night hanya saat BERPISAH / tidur!',
      ),
      caption: 'Sesuaikan sapaan bahasa Inggris dengan posisi waktu serta situasi bertemu atau berpisah.',
      alt: 'Garis waktu empat sapaan bahasa Inggris: Good morning, Good afternoon, Good evening, dan Good night',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Sapaan Ramah, Perkenalan Diri, dan Kata Sopan',
        isi: [
          'Ketika bertemu guru atau teman baru, kita membuka percakapan dengan greeting (salam sapaan) sesuai waktu, lalu menyebutkan nama sendiri menggunakan "My name is ...".',
          'Bahasa Inggris juga memiliki kata ajaib sopan seperti "Please" (tolong), "Thank you" (terima kasih), dan "Sorry" (maaf) yang membuat pembicaraan terdengar hangat.',
          "Bayangkan greeting seperti senyum pembuka saat bertemu orang baru: memilih salam yang pas dengan jam di jam dinding (pagi, siang, sore/malam) membuat lawan bicara langsung merasa dihargai dan ramah!"
        ],
        poin: [
          'Good morning = Selamat pagi · Good afternoon = Selamat siang/sore.',
          'Good evening = Selamat malam (saat datang/bertemu) · Good night = Selamat tidur (saat berpisah).',
          'Perkenalan: "Hello, my name is Dira. Nice to meet you!" → Balas: "Nice to meet you too!"'
        ],
        tabel: {
          headers: ['Ungkapan Pembuka', 'Balasan Tepat', 'Arti Singkat'],
          rows: [
            ['How are you?', 'I am fine, thank you.', 'Apa kabar? / Saya baik, terima kasih.'],
            ['What is your name?', 'My name is ...', 'Siapa namamu? / Nama saya ...'],
            ['Thank you!', 'You are welcome.', 'Terima kasih! / Sama-sama.'],
            ['See you tomorrow!', 'See you!', 'Sampai jumpa besok!'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Pola Perkenalan 3 Kalimat Singkat',
        isi: ['Gabungkan salam, nama, dan sapaan ramah menjadi perkenalan yang lengkap.'],
        poin: [
          '1. Salam waktu: "Good morning!"',
          '2. Sebut nama: "My name is [Nama]."',
          '3. Tutup ramah: "Nice to meet you!"'
        ],
        rumus: [
          { label: 'Self-Introduction', teks: 'Hello! My name is [Nama]. I am a student. Nice to meet you!' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Memilih Greeting Sesuai Jam Pertemuan',
        isi: ['Perhatikan pukul pertemuan untuk memilih salam yang tidak keliru.'],
        poin: ['Jam 12.00 sampai sekitar 17.00 selalu menggunakan "Good afternoon".'],
        contohAnalog: {
          tanya: 'Sinta bertemu guru barunya di gerbang sekolah pada pukul 14.00. Salam bahasa Inggris apa yang tepat diucapkan Sinta?',
          langkah: [
            'Perhatikan waktunya: pukul 14.00 termasuk siang menuju sore (antara 12.00–17.00).',
            'Cocokkan pada garis waktu salam: "Good afternoon".',
            'Tambahkan sapaan sopan untuk guru: "Good afternoon, Ma’am" (bu guru) atau "Good afternoon, Sir" (pak guru).'
          ],
          hasil: 'Good afternoon, Ma’am / Sir.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Good Evening dan Good Night!',
        isi: ['Ini kekeliruan nomor satu bagi pelajar Indonesia saat menerjemahkan "Selamat malam".'],
        poin: [
          'Saat baru tiba di acara makan malam pukul 19.30, ucapkan "Good evening!" (BUKAN "Good night!").',
          'Ucapkan "Good night!" hanya saat pamit pulang malam hari atau hendak pergi tidur.',
          "Saat memperkenalkan teman, bedakan \"This is my friend, Rafi\" (untuk orang di dekat kita) dengan \"My name is ...\" (untuk diri sendiri)."
        ],
      },
    ],
    ringkasCepat: [
      'Good morning (pagi), Good afternoon (siang/sore), Good evening (sapaan malam), Good night (pamit tidur).',
      'Balas "How are you?" dengan "I am fine, thank you" dan "Thank you" dengan "You are welcome".',
      'Perkenalkan diri dengan "Hello, my name is ... Nice to meet you."',
      "Gunakan \"Good morning/afternoon/evening\" untuk menyapa sesuai waktu, dan \"Good night\" khusus saat berpisah tidur di malam hari."
    ],
  },

  'g1-bing-1-colors-numbers': {
    id: 'g1-bing-1-colors-numbers',
    mapel: 'bahasa-inggris',
    kelas: [1],
    judul: 'Colors and Counting Numbers 1–10',
    durasiMenit: 6,
    labRef: 'paud-warna',
    keywords: ['colors', 'red', 'blue', 'yellow', 'green', 'numbers', 'one to ten', 'plural s'],
    visual: {
      svg: svgBlocksB220(
        'Urutan Menyebut Benda dalam Bahasa Inggris (Jumlah → Warna → Benda)',
        [
          { tag: '1. Number', main: 'three', sub: 'Jumlah (≥ 2 = jamak)', bg: '#e6f7f1', stroke: '#146c51', badgeBg: '#146c51', sep: '+' },
          { tag: '2. Color', main: 'yellow', sub: 'Warna selalu di tengah', bg: '#fff5d6', stroke: '#b07200', badgeBg: '#b07200', sep: '+' },
          { tag: '3. Object(s)', main: 'balls', sub: 'Tambah -s jika ≥ 2!', bg: '#ece8ff', stroke: '#5840d6', badgeBg: '#4b35c4' },
        ],
        'Bahasa Indonesia: "tiga bola kuning"  →  Bahasa Inggris: "three yellow balls" (warna di depan benda!)',
      ),
      caption: 'Dalam bahasa Inggris, kata sifat warna selalu diletakkan sebelum nama bendanya.',
      alt: 'Tiga blok warna menjelaskan urutan Number + Color + Object(s) pada frasa three yellow balls',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Kosakata Warna Dasar dan Bilangan 1–10',
        isi: [
          'Menghafal warna dan angka 1–10 membuat kita bisa mendeskripsikan pensil, tas, balon, dan mainan di sekitar kelas dalam bahasa Inggris.',
          'Perbedaan terpenting dari bahasa Indonesia adalah urutan katanya: bahasa Inggris menempatkan warna SEBELUM nama benda ("blue hat", bukan "hat blue").',
          "Dalam bahasa Inggris, urutan kata warna dan benda BERBALIK dengan bahasa Indonesia! Jika di Indonesia kita bilang \"balon biru\" (benda dulu baru warna), di bahasa Inggris kita bilang \"blue balloon\" (WARNA dulu baru BENDA)!"
        ],
        poin: [
          'Warna dasar: red (merah), blue (biru), yellow (kuning), green (hijau), orange (jingga), purple (ungu), pink (merah muda), brown (cokelat), black (hitam), white (putih).',
          'Angka 1–5: one (1), two (2), three (3), four (4), five (5).',
          'Angka 6–10: six (6), seven (7), eight (8), nine (9), ten (10).'
        ],
        tabel: {
          headers: ['Angka', 'Bahasa Inggris', 'Warna Populer', 'Arti'],
          rows: [
            ['1 / 2 / 3', 'one / two / three', 'red / blue', 'merah / biru'],
            ['4 / 5 / 6', 'four / five / six', 'yellow / green', 'kuning / hijau'],
            ['7 / 8', 'seven / eight', 'purple / orange', 'ungu / jingga'],
            ['9 / 10', 'nine / ten', 'black / white', 'hitam / putih'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Aturan Tunggal (1) vs Jamak (≥ 2)',
        isi: ['Amati perubahan ujung kata benda saat jumlahnya bertambah dari 1 menjadi lebih dari 1.'],
        poin: [
          '1 benda (singular): pakai "one" atau "a" tanpa -s → "one red apple" / "a blue cup".',
          '≥ 2 benda (plural): tambahkan -s di akhir nama benda → "five red apples", "four blue cups".'
        ],
        rumus: [
          { label: 'Pola frasa benda', teks: '[Number] + [Color] + [Object (+s jika ≥ 2)]' },
          { label: 'Tanya warna & jumlah', teks: 'What color is it? → It is green.  ·  How many? → Seven.' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menerjemahkan Jumlah, Warna, dan Benda',
        isi: ['Ubah frasa bahasa Indonesia berikut menjadi bahasa Inggris dengan urutan yang benar.'],
        poin: ['Cek urutan [Angka] → [Warna] → [Benda + s].'],
        contohAnalog: {
          tanya: 'Bagaimana cara mengatakan "tiga bola kuning" dalam bahasa Inggris?',
          langkah: [
            'Terjemahkan jumlahnya: tiga → "three".',
            'Terjemahkan warnanya: kuning → "yellow".',
            'Terjemahkan bendanya dan beri akhiran -s karena jumlahnya 3 (≥ 2): bola → "balls".',
            'Rangkai sesuai pola: "three yellow balls".'
          ],
          hasil: 'Three yellow balls.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Ejaan Angka yang Sering Keliru',
        isi: ['Beberapa angka memiliki huruf sunyi atau huruf vokal tersembunyi.'],
        poin: [
          '2 = "two" (pakai w, bukan "to"); 4 = "four" (pakai u, bukan "for").',
          '8 = "eight" (memuat "gh" yang tidak dibaca keras).',
          'Jangan menulis "balls yellow" — warna WAJIB di depan benda!'
        ],
      },
    ],
    ringkasCepat: [
      'Angka 1–10: one, two, three, four, five, six, seven, eight, nine, ten.',
      'Urutan bahasa Inggris: [Number] + [Color] + [Object(s)] (contoh: four red hats).',
      'Tambahkan -s pada nama benda apabila jumlahnya ≥ 2.',
      "Urutan baku bahasa Inggris: Angka + Warna + Benda (contoh: \"three red apples\", bukan \"apples red three\")."
    ],
  },

  'g1-bing-1-family-things': {
    id: 'g1-bing-1-family-things',
    mapel: 'bahasa-inggris',
    kelas: [1],
    judul: 'My Family and Everyday Things at Home',
    durasiMenit: 6,
    keywords: ['family', 'mother', 'father', 'sister', 'brother', 'grandmother', 'grandfather', 'this is', 'he she'],
    visual: {
      svg: svgGrid4B220('Mengenal Anggota Keluarga & Kata Ganti He / She', [
        { head: 'GRANDPARENTS (Kakek & Nenek)', line1: 'Grandfather (He) · Grandmother (She)', line2: 'Orang tua dari ayah atau ibu kita', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        { head: 'PARENTS (Ayah & Ibu)', line1: 'Father (He) · Mother (She)', line2: '"This is my mother. She is kind."', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
        { head: 'SIBLINGS (Saudara)', line1: 'Brother (laki-laki) · Sister (perempuan)', line2: '"He is my brother. She is my sister."', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        { head: 'THINGS AT HOME (Benda Rumah)', line1: 'Table, chair, bed, lamp, door, cup', line2: 'Dekat: This is a... · Jauh: That is a...', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
      ]),
      caption: 'Pasangkan setiap anggota keluarga dengan kata ganti He (laki-laki) atau She (perempuan) yang tepat.',
      alt: 'Empat kartu mengenal anggota keluarga, kata ganti He/She, dan benda sehari-hari di rumah',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Keluarga Inti dan Benda di Sekitar Rumah',
        isi: [
          'Keluarga adalah orang-orang terdekat yang menyayangi kita setiap hari. Dalam bahasa Inggris, setiap anggota keluarga punya nama panggilan khusus dan kata ganti orang yang menyesuaikan jenis kelaminnya.',
          'Untuk menunjuk benda rumah, kita menggunakan "This is..." bila benda dekat bisa dipegang, dan "That is..." bila benda agak jauh.',
          "Mengenal sebutan anggota keluarga (father, mother, brother, sister, grandfather, grandmother) dan benda rumah membantu kita bercerita hangat tentang rumah kita kepada teman baru dalam bahasa Inggris."
        ],
        poin: [
          'Laki-laki (He): father (ayah), brother (saudara laki-laki), grandfather (kakek), uncle (paman).',
          'Perempuan (She): mother (ibu), sister (saudara perempuan), grandmother (nenek), aunt (bibi).',
          'Benda rumah: bed (tempat tidur), pillow (bantal), table (meja), chair (kursi), lamp (lampu), clock (jam dinding), cup (cangkir).'
        ],
        tabel: {
          headers: ['Anggota Keluarga', 'Arti', 'Kata Ganti', 'Contoh Kalimat'],
          rows: [
            ['father / grandfather', 'ayah / kakek', 'He', 'He is tall and friendly.'],
            ['mother / grandmother', 'ibu / nenek', 'She', 'She cooks warm soup.'],
            ['brother', 'saudara laki-laki', 'He', 'He likes playing football.'],
            ['sister', 'saudara perempuan', 'She', 'She draws flowers.'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Pola Memperkenalkan Keluarga dan Menunjuk Benda',
        isi: ['Gunakan "my" untuk milik saya dan "a/an" untuk menyebut satu benda tunggal.'],
        poin: [
          'Memperkenalkan orang: "This is my [family member]. He/She is ..."',
          'Menunjuk 1 benda dekat: "This is a chair." · Menunjuk 1 benda jauh: "That is a window."'
        ],
        rumus: [
          { label: 'Orang', teks: 'This is my [mother/father]. + [She/He] is ...' },
          { label: 'Benda', teks: 'This is (dekat) · That is (jauh) + a/an + [benda]' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Memilih Kata Ganti He atau She',
        isi: ['Tentukan kata ganti yang tepat untuk kalimat tentang kakek berikut.'],
        poin: ['Cek dulu siapa yang diceritakan: laki-laki (He) atau perempuan (She).'],
        contohAnalog: {
          tanya: 'Lengkapi kalimat berikut: "This is my grandfather. ___ is sixty years old." (He / She)',
          langkah: [
            'Pahami makna "grandfather", yaitu kakek (laki-laki).',
            'Ingat: kata ganti tunggal laki-laki adalah "He", sedangkan perempuan adalah "She".',
            'Letakkan "He" di awal kalimat kedua.'
          ],
          hasil: 'He ("This is my grandfather. He is sixty years old.").',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar "He/She" dengan "It"!',
        isi: ['Dalam bahasa Inggris, kata ganti orang berbeda dengan kata ganti benda mati.'],
        poin: [
          'Gunakan "He/She" untuk manusia (ayah, ibu, kakak), dan gunakan "It" untuk 1 benda mati (table, lamp, book).',
          'Bedakan "brother" (saudara laki-laki) dan "sister" (saudara perempuan).',
          "Gunakan \"an\" (bukan \"a\") di depan kata benda tunggal yang bunyi awalnya huruf vokal (a, i, u, e, o), misalnya \"an apple\" dan \"an umbrella\"!"
        ],
      },
    ],
    ringkasCepat: [
      'Father, brother, grandfather memakai kata ganti "He"; mother, sister, grandmother memakai "She".',
      'Gunakan "It" untuk menunjuk satu benda di rumah (bed, chair, lamp, cup).',
      'Pakai "This is..." untuk benda/orang dekat dan "That is..." untuk yang jauh.',
      "Pakai \"He\" (laki-laki), \"She\" (perempuan), dan \"It\" (1 benda/hewan), serta \"a/an\" untuk 1 benda tunggal."
    ],
  },

  // --- PECAHAN bing-0: Daily Activities Vocabulary | Simple Present Tense ---
  'bing-0a-daily-activities': {
    id: 'bing-0a-daily-activities',
    mapel: 'bahasa-inggris',
    kelas: [3, 4, 5, 6],
    judul: 'Daily Activities Vocabulary & Adverbs of Frequency',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-inggris', index: 0 },
    labRef: 'paud-jam',
    keywords: ['daily activities', 'wake up', 'brush teeth', 'have breakfast', 'always', 'usually', 'sometimes', 'never'],
    visual: {
      svg: svgTimelineB220(
        'Skala Keseringan — Adverbs of Frequency (0% sampai 100%)',
        [
          { top: '0%', badge: '0', label: 'Never', sub: 'Tidak pernah', color: '#c0392b', bg: '#fdecec' },
          { top: '40%', badge: '40', label: 'Sometimes', sub: 'Kadang-kadang', color: '#b07200', bg: '#fff5d6' },
          { top: '80%', badge: '80', label: 'Usually', sub: 'Biasanya', color: '#2563eb', bg: '#e0f2fe' },
          { top: '100%', badge: '100', label: 'Always', sub: 'Selalu', color: '#146c51', bg: '#e6f7f1' },
        ],
        'Letakkan always/usually/sometimes/never SEBELUM kata kerja utama: "I always study at 7 p.m."',
      ),
      caption: 'Adverbs of frequency menjelaskan seberapa sering kita melakukan kegiatan harian.',
      alt: 'Garis skala 0 persen hingga 100 persen menampilkan never, sometimes, usually, dan always',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Kosakata Rutinitas dari Pagi hingga Malam',
        isi: [
          'Daily activities adalah rangkaian kegiatan yang kita lakukan berulang setiap hari—mulai dari bangun tidur, mandi, sarapan, pergi ke sekolah, belajar, hingga tidur malam.',
          'Untuk menceritakan seberapa sering kita melakukannya, kita menyelipkan adverbs of frequency (always, usually, often, sometimes, never) di dalam kalimat.',
          "Bayangkan jadwal harianmu seperti garis waktu dari alarm berbunyi pukul 05.30 (\"wake up\") hingga tidur malam (\"go to bed\"). Menambahkan adverb of frequency (always, usually, sometimes, never) membuat ceritamu lebih hidup karena menjelaskan seberapa sering kegiatan itu dilakukan!"
        ],
        poin: [
          'Pagi: wake up (bangun), make the bed (merapikan kasur), take a bath (mandi), brush teeth (gosok gigi), have breakfast (sarapan), go to school.',
          'Siang/Sore: have lunch (makan siang), take a nap (tidur siang), do homework (mengerjakan PR), play badminton.',
          'Malam: have dinner (makan malam), read a book, go to bed (tidur malam).'
        ],
        tabel: {
          headers: ['Waktu Hari', 'Frasa Kegiatan Populer', 'Arti Bahasa Indonesia'],
          rows: [
            ['In the morning', 'wake up · brush teeth · have breakfast', 'bangun · gosok gigi · sarapan'],
            ['In the afternoon', 'go home · take a nap · do homework', 'pulang · tidur siang · kerjakan PR'],
            ['In the evening', 'have dinner · study · wash dishes', 'makan malam · belajar · cuci piring'],
            ['At night', 'pray · go to bed / sleep', 'berdoa · pergi tidur'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Posisi Adverb of Frequency & Preposisi Waktu',
        isi: ['Perhatikan di mana kata "always/never" diletakkan serta pasangan in/at yang benar!'],
        poin: [
          'Posisi sebelum kata kerja biasa: Subject + [always/usually/often/sometimes/never] + Verb.',
          'Posisi setelah "be" (am/is/are): Subject + be + [always/never] + Adjective ("She is always punctual").',
          'Preposisi waktu: "in the morning / afternoon / evening", tetapi "at night" dan "at 6 o’clock"!'
        ],
        rumus: [
          { label: 'Urutan kata', teks: 'I + always + have breakfast + at 6 a.m.' },
          { label: 'Preposisi waktu', teks: 'in the morning/afternoon/evening  ·  at night  ·  at [jam]' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyusun Kalimat Rutinitas dengan Frequency Adverb',
        isi: ['Susun kata acak berikut menjadi kalimat rutinitas harian yang wajar.'],
        poin: ['Letakkan "usually" tepat di antara subjek dan kata kerja.'],
        contohAnalog: {
          tanya: 'Susunlah: "at 7 p.m. − usually − homework − I − do − my"',
          langkah: [
            'Letakkan subjek di awal: "I".',
            'Letakkan adverb of frequency sebelum kata kerja: "usually do".',
            'Tambahkan objek "my homework" lalu keterangan waktu di akhir "at 7 p.m.".'
          ],
          hasil: 'I usually do my homework at 7 p.m.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan "in the night" dan "have a breakfast"',
        isi: ['Dua detail kecil ini membedakan bahasa Inggris yang natural dari terjemahan kaku.'],
        poin: [
          'Gunakan "at night" (bukan "in the night") dan "at 6 o’clock" (bukan "in 6 o’clock").',
          'Untuk makan pagi/siang/malam, ucapkan "have breakfast / have lunch / have dinner" TANPA kata "a".',
          "Posisi adverb of frequency: diletakkan SEBELUM kata kerja biasa (\"I always study\"), tetapi SESUDAH to be (\"I am always ready\")!"
        ],
      },
    ],
    ringkasCepat: [
      'Hafalkan rutinitas pokok: wake up, take a bath, have breakfast, go to school, do homework, go to bed.',
      'Urutan keseringan: never (0%) < sometimes < often < usually < always (100%).',
      'Gunakan "in the morning/afternoon/evening", tetapi "at night" dan "at [jam]".',
      "Letakkan always/usually/sometimes/never sebelum verb biasa (\"She usually walks\") dan sesudah am/is/are."
    ],
  },

  'bing-0b-present-simple': {
    id: 'bing-0b-present-simple',
    mapel: 'bahasa-inggris',
    kelas: [3, 4, 5, 6],
    judul: 'Simple Present Tense (S + V1 / V1-s/es)',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 0 },
    keywords: ['present simple', 'simple present', 'verb s es', 'does', 'do not', 'does not', 'he she it', 'daily habits'],
    visual: {
      svg: svgCompareB220(
        'Dua Kelompok Subjek pada Simple Present Tense',
        {
          head: 'I / You / We / They (Jamak)',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '(+) Pakai Verb 1 polos: play, go',
            '(−) Pakai don’t + V1',
            '(?) Pakai Do + S + V1?',
            'Contoh: They study every night.',
          ],
        },
        {
          head: 'He / She / It / 1 Nama (Tunggal)',
          bg: '#ece8ff',
          stroke: '#5840d6',
          accent: '#4b35c4',
          lines: [
            '(+) Wajib tambah -s / -es / -ies!',
            '(−) Pakai doesn’t + V1 (polos!)',
            '(?) Pakai Does + S + V1 (polos!)?',
            'Contoh: She studies every night.',
          ],
        },
        'Begitu "does / doesn’t" muncul, akhiran -s/-es pada kata kerja langsung HILANG kembali ke V1!',
      ),
      caption: 'Kunci Simple Present Tense ada pada membedakan subjek He/She/It dengan I/You/We/They.',
      alt: 'Perbandingan aturan Simple Present Tense untuk subjek I/You/We/They melawan He/She/It',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Kapan Kita Menggunakan Simple Present Tense?',
        isi: [
          'Simple Present Tense dipakai untuk dua hal utama: kebiasaan yang berulang (routines) dan kebenaran umum/fakta ilmiah ("The sun rises in the east", "Water boils at 100°C").',
          'Aturan emasnya sederhana: hanya subjek tunggal orang ketiga (he, she, it, my mother, the cat) yang menempelkan akhiran -s atau -es pada kata kerja dalam kalimat positif.',
          "Simple Present Tense dipakai untuk kebiasaan sehari-hari dan fakta alam yang selalu benar (\"The sun rises in the east\"). Aturan emasnya cuma satu: jika subjeknya satu orang/benda (He, She, It), kata kerjanya mendapat akhiran -s/-es (\"reads\", \"watches\", \"studies\")!"
        ],
        poin: [
          'Akhiran biasa → tambah -s: read → reads, swim → swims, drink → drinks.',
          'Akhiran -o, -ch, -sh, -ss, -x → tambah -es: go → goes, watch → watches, wash → washes, fix → fixes.',
          'Konsonan + y → ubah y jadi -ies: study → studies, fly → flies, carry → carries (tetapi vokal + y tetap -s: play → plays).'
        ],
        tabel: {
          headers: ['Bentuk Kalimat', 'Subjek I/You/We/They', 'Subjek He/She/It'],
          rows: [
            ['Positif (+)', 'We read comics.', 'She reads comics.'],
            ['Negatif (−)', 'We do not (don’t) read comics.', 'She does not (doesn’t) read comics.'],
            ['Tanya (?)', 'Do we read comics?', 'Does she read comics?'],
            ['Khusus "have"', 'I have a bike.', 'He has a bike.'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Rumus Positif, Negatif, dan Tanya',
        isi: ['Ingat "magnet does": begitu "does" hadir di kalimat tanya atau negatif, ia menyedot akhiran -s dari kata kerja!'],
        poin: [
          '(+) S + V1(s/es) + O.',
          '(−) S + do/does + not + V1 + O.',
          '(?) Do/Does + S + V1 + O?'
        ],
        rumus: [
          { label: 'Aturan -es', teks: 'Ujung -o, -ch, -sh, -ss, -x → +es  (go → goes, watch → watches)' },
          { label: 'Magnet Does', teks: 'Does she play? (✓)   ≠   Does she plays? (✗)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Melengkapi Kata Kerja Sesuai Subjek',
        isi: ['Ganti nama orang menjadi "he/she/they" di kepala sebelum menentukan akhiran verb.'],
        poin: ['Hitung jumlah orang pada subjek: 1 orang = he/she, ≥ 2 orang = they.'],
        contohAnalog: {
          tanya: 'Lengkapi kalimat berikut: "My aunt always ___ (water) the orchids at 6 a.m."',
          langkah: [
            'Kenali subjeknya: "My aunt" (bibiku) = 1 orang perempuan = setara "She".',
            'Kalimat berbentuk positif dan menyatakan kebiasaan ("always").',
            'Karena subjek "She", tambahkan akhiran -s pada "water" → "waters".'
          ],
          hasil: 'waters ("My aunt always waters the orchids at 6 a.m.").',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Tiga Jebakan Paling Sering di Simple Present',
        isi: ['Periksa tiga hal ini sebelum mengumpulkan jawaban!'],
        poin: [
          'Double -s: jangan menulis "He doesn’t likes milk" → benar "He doesn’t like milk".',
          'Kata "have": untuk he/she/it berubah menjadi "has" (bukan "haves"), tetapi setelah doesn’t tetap "doesn’t have"!',
          'Subjek gabungan "Rina and Budi" berjumlah 2 orang (setara "They") → pakai V1 polos ("Rina and Budi walk to school").'
        ],
      },
    ],
    ringkasCepat: [
      'Simple Present dipakai untuk kebiasaan rutin dan fakta umum.',
      'Tambahkan -s / -es / -ies pada kata kerja kalimat positif khusus untuk He, She, It, atau 1 nama.',
      'Setelah do/does/don’t/doesn’t, kata kerja selalu kembali ke bentuk dasar (V1).',
      "Untuk He/She/It, tambahkan -s/-es pada kalimat positif (\"She plays\"), dan gunakan \"does/doesn’t\" + V1 untuk tanya/negatif."
    ],
  },

  // --- PECAHAN bing-1: Numbers, Days & Telling Time | Food, Drinks & Likes ---
  'bing-1a-numbers-days-time': {
    id: 'bing-1a-numbers-days-time',
    mapel: 'bahasa-inggris',
    kelas: [2, 3, 4, 5, 6],
    judul: 'Numbers, Days of the Week & Telling Time',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 1 },
    labRef: 'sd-jam',
    keywords: ['telling time', 'o clock', 'half past', 'quarter past', 'quarter to', 'days of the week', 'a.m.', 'p.m.'],
    visual: {
      svg: svgClockZonesB220(),
      caption: 'Belahan kanan jam (menit 1–30) memakai PAST (lewat), sedangkan belahan kiri (menit 31–59) memakai TO (menuju jam berikutnya).',
      alt: 'Diagram jam analog terbagi zona kanan PAST dan zona kiri TO dengan contoh o clock, quarter past, half past, dan quarter to',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Membaca Jam Analog dan Mengenal Hari dalam Bahasa Inggris',
        isi: [
          'Membaca jam dalam bahasa Inggris bisa memakai gaya digital sederhana ("seven thirty") atau gaya standar analog ("half past seven"). Gaya standar selalu menyebut MENIT lebih dulu, baru diikuti kata "past" (lewat) atau "to" (menuju) dan angka JAM-nya.',
          'Selain jam, kita perlu menguasai 7 nama hari (Monday–Sunday) yang wajib diawali huruf kapital serta perbedaan a.m. (pagi hingga menjelang siang) dan p.m. (siang hingga malam).',
          "Dalam bahasa Inggris, menyebut jam analog memakai dua sisi: menit 01–30 memakai \"past\" (lewat dari jam sebelumnya), sedangkan menit 31–59 memakai \"to\" (kurang berapa menit menuju jam berikutnya, misal 07:45 = \"a quarter to eight\")!"
        ],
        poin: [
          'Tepat (:00) = o’clock · Lewat 15 menit (:15) = a quarter past · Lewat 30 menit (:30) = half past · Kurang 15 menit (:45) = a quarter to [jam berikutnya].',
          'Urutan 7 hari: Monday (Senin), Tuesday (Selasa), Wednesday (Rabu), Thursday (Kamis), Friday (Jumat), Saturday (Sabtu), Sunday (Minggu).',
          'Gunakan preposisi "on" sebelum nama hari ("on Monday") dan "at" sebelum jam ("at half past six").'
        ],
        tabel: {
          headers: ['Jam Digital', 'Cara Baca Standar (Past / To)', 'Arti Indonesia'],
          rows: [
            ['06:00', 'It is six o’clock.', 'Pukul 6 tepat'],
            ['06:15', 'It is a quarter past six.', 'Pukul 6 lewat 15 menit'],
            ['06:30', 'It is half past six.', 'Pukul setengah tujuh (6 lewat 30)'],
            ['06:45', 'It is a quarter to seven.', 'Pukul 7 kurang 15 menit'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Rumus Cepat Menit :45 ("Quarter To")',
        isi: ['Saat melihat menit > 30, hitung sisa menit menuju 60 dan TAMBAHKAN 1 pada angka jam!'],
        poin: [
          'Menit :01–:30 → [menit] past [H].',
          'Menit :31–:59 → [60 − menit] to [H + 1].',
          'Contoh 08:50 → sisa 10 menit menuju 9 → "ten to nine".'
        ],
        rumus: [
          { label: 'Zona PAST (1–30)', teks: '[Menit] + past + [Jam sekarang]' },
          { label: 'Zona TO (31–59)', teks: '[60 − Menit] + to + [Jam + 1]' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengubah Jam :45 Menjadi Kalimat Bahasa Inggris',
        isi: ['Terapkan rumus zona TO pada pukul 04:45 berikut.'],
        poin: ['Ingat: 04:45 berarti 15 menit lagi menuju pukul 5!'],
        contohAnalog: {
          tanya: 'Bagaimana cara membaca pukul 04:45 menggunakan pola "quarter to"?',
          langkah: [
            'Perhatikan menit :45 → sisa menuju 60 adalah 15 menit ("a quarter to").',
            'Tambahkan 1 pada jam 4: 4 + 1 = 5 ("five").',
            'Susun lengkapnya: "It is a quarter to five."'
          ],
          hasil: 'It is a quarter to five.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan Jam 06:30 & Ejaan Tuesday vs Thursday',
        isi: ['Dua kesalahan ini paling sering muncul di kuis kelas 3–6 SD.'],
        poin: [
          'Di Indonesia 06:30 disebut "setengah tujuh", TETAPI dalam bahasa Inggris 06:30 adalah "half past SIX" (setengah lewat 6), BUKAN "half past seven"!',
          'Bedakan Tuesday (Selasa) dan Thursday (Kamis), serta ingat huruf "d" pada Wednesday.',
          "Bedakan akhiran angka belasan \"-teen\" (14 = fourteen) dengan puluhan \"-ty\" (40 = forty, TANPA huruf u!)."
        ],
      },
    ],
    ringkasCepat: [
      'Jam: :00 (o’clock), :15 (quarter past), :30 (half past), :45 (quarter to jam + 1).',
      '06:30 = half past six (lewat 30 menit dari pukul 6, bukan seven!).',
      'Nama hari selalu huruf kapital dan memakai preposisi "on" (on Friday); jam memakai "at" (at 7 o’clock).',
      "Menit 01–30 pakai \"past\" (half past six = 06:30); menit 31–59 pakai \"to\" menuju jam berikutnya (a quarter to eight = 07:45)."
    ],
  },

  'bing-1b-food-drinks-likes': {
    id: 'bing-1b-food-drinks-likes',
    mapel: 'bahasa-inggris',
    kelas: [2, 3, 4, 5, 6],
    judul: 'Food, Drinks, Some/Any & Expressing Likes/Dislikes',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-inggris', index: 1 },
    keywords: ['food', 'drinks', 'some', 'any', 'like', 'likes', 'favorite food', 'countable', 'uncountable'],
    visual: {
      svg: svgCompareB220(
        'Kapan Memakai SOME vs ANY untuk Makanan & Minuman?',
        {
          head: 'SOME (Beberapa / Sedikit)',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '• Kalimat POSITIF (+):',
            '  "I have some apples and milk."',
            '• Tawaran sopan (?):',
            '  "Would you like some tea?"',
          ],
        },
        {
          head: 'ANY (Ada / Tidak Ada Sama Sekali)',
          bg: '#fff5d6',
          stroke: '#b07200',
          accent: '#b07200',
          lines: [
            '• Kalimat NEGATIF (−):',
            '  "There isn’t any sugar left."',
            '• Pertanyaan umum (?):',
            '  "Do you have any oranges?"',
          ],
        },
        'Catatan edukatif umum: contoh makanan/minuman pada modul ini hanya untuk latihan kosakata bahasa Inggris.',
      ),
      caption: 'Pilih "some" pada kalimat positif atau tawaran ramah, dan pilih "any" pada kalimat negatif atau pertanyaan umum.',
      alt: 'Perbandingan pemakaian kata some dan any pada kalimat makanan dan minuman',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Kosakata Makanan, Minuman, dan Menyatakan Kesukaan',
        isi: [
          'Membicarakan makanan dan minuman kesukaan sangat berguna saat memesan di kantin atau bercerita dengan teman. Dalam bahasa Inggris, kita juga mengenal benda yang bisa dihitung satu per satu (countable: banana, egg, cookie) dan yang tidak dihitung satuan (uncountable: rice, water, soup, milk, bread).',
          'Untuk menyatakan suka atau tidak suka, gunakan "like / likes" serta "don’t like / doesn’t like" mengikuti subjeknya.',
          "Di meja makan bahasa Inggris, ada makanan yang bisa dihitung satu per satu (countable: two apples, three eggs) dan ada yang tidak bisa dihitung satuan tanpa wadahnya (uncountable: water, milk, rice, sugar, soup)."
        ],
        poin: [
          'Food: rice (nasi), noodles (mi), bread (roti), soup (sup), fried egg (telur goreng), chicken (ayam), banana, mango, watermelon.',
          'Drinks: water (air), milk (susu), orange juice (jus jeruk), warm tea (teh hangat).',
          'Tastes (Rasa): sweet (manis), salty (asin), sour (asam), spicy (pedas), bitter (pahit).'
        ],
        tabel: {
          headers: ['Subjek', 'Suka (+)', 'Tidak Suka (−)', 'Bertanya (?)'],
          rows: [
            ['I / You / We / They', 'I like mango juice.', 'They don’t like spicy soup.', 'Do you like noodles?'],
            ['He / She', 'She likes fried rice.', 'He doesn’t like bitter tea.', 'Does he like apples?'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Satuan Takaran untuk Makanan/Minuman Tak Terhitung',
        isi: ['Agar bisa dihitung, benda uncountable (air, teh, nasi, roti) dipasangkan dengan wadah atau potongannya.'],
        poin: [
          'a glass of milk (segelas susu) · a cup of tea (secangkir teh).',
          'a bowl of soup (semangkuk sup) · a plate of fried rice (sepiring nasi goreng) · a slice of bread (seiris roti).'
        ],
        rumus: [
          { label: 'Wadah + Makanan', teks: 'a [glass / cup / bowl / plate / slice] of + [uncountable food/drink]' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Memilih Some atau Any dengan Tepat',
        isi: ['Lengkapi percakapan singkat di dapur berikut.'],
        poin: ['Cek apakah kalimatnya positif (+), negatif (−), atau pertanyaan umum (?).'],
        contohAnalog: {
          tanya: 'Lengkapi: "We have ___ ripe bananas on the table, but we do not have ___ milk in the fridge." (some / any)',
          langkah: [
            'Bagian pertama ("We have ... ripe bananas") adalah kalimat POSITIF → gunakan "some".',
            'Bagian kedua ("we do not have ... milk") adalah kalimat NEGATIF ("do not") → gunakan "any".',
            'Gabungkan keduanya menjadi satu kalimat utuh.'
          ],
          hasil: 'some ... any ("We have some ripe bananas on the table, but we do not have any milk in the fridge.").',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Menambah -s pada Rice, Water, atau Milk!',
        isi: ['Kata benda uncountable tidak memiliki bentuk jamak berakhiran -s.'],
        poin: [
          'Salah: "two waters", "some rices", "three breads" → Benar: "two glasses of water", "some rice", "three slices of bread".',
          'Saat menawarkan makanan dengan "Would you like ...?", gunakan "some" (bukan "any") agar terdengar hangat dan sopan.',
          "Perhatikan akhiran -s pada subjek tunggal saat menyatakan kesukaan: \"I like milk\", tetapi \"He/She likes milk\" dan \"Does she like milk?\"."
        ],
      },
    ],
    ringkasCepat: [
      'Pakai "some" pada kalimat positif dan tawaran sopan ("Would you like some...?"); pakai "any" pada kalimat negatif dan tanya.',
      'Gunakan "like / don’t like" untuk I/You/We/They, dan "likes / doesn’t like" untuk He/She.',
      'Pasangkan makanan/minuman tak terhitung dengan wadahnya: a bowl of soup, a glass of milk, a slice of bread.',
      "Gunakan \"some\" pada kalimat positif & tawaran sopan, serta \"any\" pada kalimat negatif dan pertanyaan umum."
    ],
  },

  // --- PECAHAN bing-2: Classroom & Animals | Prepositions of Place ---
  'bing-2a-classroom-animals': {
    id: 'bing-2a-classroom-animals',
    mapel: 'bahasa-inggris',
    kelas: [2, 3, 4, 5, 6],
    judul: 'My Classroom, Animals & There Is / There Are',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-inggris', index: 2 },
    keywords: ['classroom', 'animals', 'there is', 'there are', 'singular', 'plural', 'whiteboard', 'irregular plural'],
    visual: {
      svg: svgCompareB220(
        'Membedakan THERE IS (Tunggal) vs THERE ARE (Jamak)',
        {
          head: 'THERE IS (1 Benda / Tak Terhitung)',
          bg: '#ece8ff',
          stroke: '#5840d6',
          accent: '#4b35c4',
          lines: [
            '• Diikuti: a / an / one',
            '• Contoh: There is a globe.',
            '• Contoh: There is an owl.',
            '• Negatif: There isn’t a ruler.',
          ],
        },
        {
          head: 'THERE ARE (≥ 2 Benda Jamak)',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '• Diikuti: two, three, many, some',
            '• Benda ditambah -s / -es / plural',
            '• Contoh: There are six desks.',
            '• Negatif: There aren’t any pens.',
          ],
        },
        'Gunakan "an" sebelum bunyi vokal (an eraser, an owl, an elephant) · "a" sebelum bunyi konsonan!',
      ),
      caption: 'Hitung jumlah benda tepat setelah ruang kosong untuk menentukan apakah memakai There is atau There are.',
      alt: 'Perbandingan penggunaan There is untuk benda tunggal dan There are untuk benda jamak',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Benda di Ruang Kelas, Nama Hewan, dan Menyatakan Keberadaan',
        isi: [
          'Untuk menyebutkan apa saja yang ada di dalam kelas atau di kebun binatang, bahasa Inggris tidak memakai "Have", melainkan struktur "There is" (ada satu) dan "There are" (ada dua atau lebih).',
          'Mengenali bentuk tunggal (singular) dan jamak (plural) benda serta hewan adalah kunci utama agar kalimatmu tepat.',
          "Bayangkan kamu menjadi pemandu wisata kelas atau kebun binatang: gunakan \"There is\" saat menunjuk tepat SATU benda/hewan (\"There is a board\"), dan langsung ganti ke \"There are\" begitu jumlahnya DUA atau lebih (\"There are five zebras\")!"
        ],
        poin: [
          'Benda kelas: whiteboard (papan tulis), marker (spidol), eraser (penghapus), ruler (penggaris), bookshelf (rak buku), globe, map, calendar, desk, chair.',
          'Nama hewan: rabbit (kelinci), turtle (kura-kura), owl (burung hantu), deer (rusa), giraffe (jerapah), dolphin (lumba-lumba), elephant (gajah), butterfly (kupu-kupu).',
          'Bentuk jamak tak beraturan (irregular plural): child → children, mouse → mice, goose → geese, fish → fish, sheep → sheep.'
        ],
        tabel: {
          headers: ['Bentuk Tunggal (1)', 'Bentuk Jamak (≥ 2)', 'Aturan Perubahan'],
          rows: [
            ['a desk / a rabbit', 'five desks / three rabbits', 'Umum: tambah -s'],
            ['a box / a brush', 'two boxes / four brushes', 'Akhiran -x, -sh, -ch, -s → tambah -es'],
            ['a butterfly', 'many butterflies', 'Konsonan + y → ubah jadi -ies'],
            ['a child / a mouse', 'three children / two mice', 'Tak beraturan (wajib hafal)'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Pola Kalimat Positif, Negatif, dan Tanya Keberadaan',
        isi: ['Untuk bertanya "Apakah ada...?", cukup balik posisi menjadi "Is there...?" atau "Are there...?".'],
        poin: [
          'Positif: There is a/an [1 noun] · There are [≥ 2 nouns].',
          'Tanya: Is there a map in the class? · Are there twenty chairs in the room?'
        ],
        rumus: [
          { label: 'Tunggal vs Jamak', teks: 'There is + 1 benda (a/an/one)   ·   There are + ≥ 2 benda (plural)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Melengkapi Kalimat dengan There Is / There Are',
        isi: ['Periksa jumlah hewan pada kalimat tentang taman satwa berikut.'],
        poin: ['Amati apakah kata benda di belakangnya tunggal atau jamak.'],
        contohAnalog: {
          tanya: 'Lengkapi: "___ a tall giraffe near the pond, and ___ five playful rabbits under the tree." (There is / There are)',
          langkah: [
            'Bagian pertama: "a tall giraffe" hanya 1 ekor (ada "a") → gunakan "There is".',
            'Bagian kedua: "five playful rabbits" berjumlah 5 ekor (jamak) → gunakan "There are".',
            'Periksa kesesuaian keduanya dalam kalimat.'
          ],
          hasil: 'There is ... There are.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Menerjemahkan "Di kelas ada..." Menjadi "In class have..."!',
        isi: ['Kesalahan terjemahan langsung dari bahasa Indonesia ini sangat sering terjadi.'],
        poin: [
          'Salah: "In my class have 20 desks." → Benar: "There are 20 desks in my class."',
          'Jangan menambahkan -s pada kata "children", "mice", "sheep", atau "fish" (salah: "childrens", "sheeps").',
          "Jika ada daftar beberapa benda setelah \"There...\", perhatikan benda PERTAMA-nya: \"There is a book and two pens on the desk.\""
        ],
      },
    ],
    ringkasCepat: [
      'Gunakan "There is" untuk 1 benda/hewan dan "There are" untuk ≥ 2 benda/hewan.',
      'Pakai "an" sebelum bunyi vokal (an eraser, an owl) dan "a" sebelum bunyi konsonan.',
      'Hafalkan irregular plural: child → children, mouse → mice, fish → fish, sheep → sheep.',
      "Gunakan \"There is\" untuk benda tunggal/uncountable dan \"There are\" untuk benda jamak (≥ 2), bukan kata \"have\"."
    ],
  },

  'bing-2b-prepositions-place': {
    id: 'bing-2b-prepositions-place',
    mapel: 'bahasa-inggris',
    kelas: [2, 3, 4, 5, 6],
    judul: 'Prepositions of Place (in, on, under, next to, behind, between)',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-inggris', index: 2 },
    keywords: ['prepositions of place', 'in', 'on', 'under', 'beside', 'next to', 'behind', 'in front of', 'between'],
    visual: {
      svg: svgPrepositionsB220(),
      caption: 'Amati posisi bola merah terhadap kotak ungu untuk membedakan in, on, under, next to, behind, dan between.',
      alt: 'Enam ilustrasi posisi bola merah terhadap kotak: in, on, under, next to, behind, dan between',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menjelaskan Posisi Benda Secara Presisi',
        isi: [
          'Prepositions of place adalah kata depan yang menjawab pertanyaan "Where is it?" (Di mana letaknya?). Dengan melihat posisi bola terhadap kotak pada gambar di atas, kamu bisa langsung membedakan enam kata depan lokasi utama tanpa menghafal buta.',
          'Selain enam posisi di gambar, ada juga "in front of" (di depan), "above" (di atas melayang tidak menyentuh), dan "among" (di antara tiga benda atau lebih).',
          "Prepositions of place bekerja seperti GPS mini yang menjelaskan posisi tepat suatu benda terhadap benda lain: di dalam kotak (in), menempel di permukaan atas (on), di bawah (under), di sebelah (next to), di depan (in front of), di belakang (behind), atau di antara dua benda (between)."
        ],
        poin: [
          'in = di dalam ruang/wadah tertutup (in the bag, in the pencil case).',
          'on = menempel di atas permukaan, termasuk dinding dan lantai (on the table, on the wall).',
          'under = di bawah benda lain (under the chair, under the tree).',
          'beside / next to = tepat di samping · in front of = di depan · behind = di belakang · between = di tengah DUA benda.'
        ],
        tabel: {
          headers: ['Preposition', 'Arti & Visual Kunci', 'Contoh Kalimat'],
          rows: [
            ['in', 'Di dalam ruang/wadah', 'The markers are in the box.'],
            ['on', 'Menempel di permukaan', 'The calendar is on the wall.'],
            ['under', 'Di bawah benda', 'The cat sleeps under the bench.'],
            ['next to / beside', 'Bersebelahan langsung', 'Rina sits next to Dita.'],
            ['in front of / behind', 'Di depan / di belakang', 'The board is in front of the desks.'],
            ['between', 'Diapit DUA benda', 'The lamp is between the bed and the desk.'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Pola Bertanya dan Menjawab Lokasi Benda',
        isi: ['Sesuaikan "is" (tunggal) atau "are" (jamak) dengan jumlah benda yang ditanyakan!'],
        poin: [
          'Tunggal: "Where is the ruler?" → "It is under the notebook."',
          'Jamak: "Where are the pencils?" → "They are in the pencil case."'
        ],
        rumus: [
          { label: 'Pola lokasi', teks: 'The [object(s)] + is/are + [preposition] + the [reference].' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Memilih Preposisi Berdasarkan Posisi Nyata',
        isi: ['Tentukan preposisi yang tepat untuk poster yang ditempel pada dinding kelas.'],
        poin: ['Ingat: benda yang menempel pada permukaan datar atau vertikal selalu memakai "on".'],
        contohAnalog: {
          tanya: 'Lengkapi: "There are four colorful posters ___ the classroom wall, and a trash bin ___ the teacher’s desk." (on / under)',
          langkah: [
            'Poster menempel langsung di permukaan dinding → gunakan "on" ("on the classroom wall").',
            'Tempat sampah berada di bagian bawah meja guru → gunakan "under" ("under the teacher’s desk").',
            'Baca ulang kalimat untuk memastikan maknanya masuk akal.'
          ],
          hasil: 'on ... under.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan ON vs ABOVE dan BETWEEN vs AMONG!',
        isi: ['Dua pasangan ini sering jadi pembeda jawaban tepat di kelas 4–6 SD.'],
        poin: [
          'ON = menempel pada permukaan (buku di atas meja, jam menempel di dinding); ABOVE = di atas tanpa menyentuh (lampu gantung di atas meja).',
          'BETWEEN = di antara tepat DUA benda (between A and B); AMONG = berada di tengah tiga benda atau lebih.',
          "Bedakan \"in front of\" (di depan, menghadap atau membelakangi di luar) dengan \"behind\" (di belakang/tersembunyi di balik benda lain)."
        ],
      },
    ],
    ringkasCepat: [
      'in (di dalam), on (menempel permukaan), under (di bawah), next to/beside (di samping), in front of (di depan), behind (di belakang).',
      'Gunakan "between" untuk diapit DUA benda dan "above" jika melayang di atas tanpa menyentuh.',
      'Sesuaikan "is" untuk benda tunggal dan "are" untuk benda jamak.',
      "Hafalkan 6 preposisi inti: in (dalam), on (atas menempel), under (bawah), next to (sebelah), behind (belakang), between (di antara 2)."
    ],
  },

  // --- PECAHAN bing-3: Simple Past Tense | Future Plans ---
  'bing-3a-past-simple': {
    id: 'bing-3a-past-simple',
    mapel: 'bahasa-inggris',
    kelas: [5, 6],
    judul: 'Simple Past Tense: Yesterday’s Story',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 3 },
    keywords: ['past simple', 'simple past', 'yesterday', 'last week', 'verb 2', 'regular verb', 'irregular verb', 'did'],
    visual: {
      svg: svgTimelineB220(
        'Garis Waktu Simple Past Tense (Peristiwa Selesai di Masa Lampau)',
        [
          { top: 'Two days ago', badge: 'V2', label: 'Visited', sub: 'Regular (+ed)', color: '#4b35c4', bg: '#ece8ff' },
          { top: 'Yesterday', badge: 'V2', label: 'Bought / Went', sub: 'Irregular verb', color: '#146c51', bg: '#e6f7f1' },
          { top: 'NOW (Sekarang)', badge: '•', label: 'Bercerita ulang', sub: 'Kejadian sdh usai', color: '#b07200', bg: '#fff5d6' },
        ],
        'Positif (+) pakai Verb 2  ·  Negatif (−) & Tanya (?) pakai did / didn’t + Verb 1 polos!',
      ),
      caption: 'Semua peristiwa yang sudah selesai di masa lalu memakai Verb 2 pada kalimat positif dan did/didn’t + Verb 1 pada tanya/negatif.',
      alt: 'Garis waktu Simple Past Tense menunjukkan kejadian dua hari lalu dan kemarin memakai Verb 2',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menceritakan Kejadian Kemarin dengan Regular & Irregular Verbs',
        isi: [
          'Simple Past Tense digunakan untuk menceritakan aktivitas yang terjadi dan SUDAH SELESAI di masa lalu, ditandai keterangan waktu seperti yesterday (kemarin), last night (tadi malam), last week (pekan lalu), atau three days ago (tiga hari lalu).',
          'Kata kerja bentuk lampau (Verb 2) terbagi menjadi dua kelompok: beraturan (regular: cukup ditambah -d/-ed) dan tak beraturan (irregular: bentuk katanya berubah khusus sehingga perlu dihafal).',
          "Simple Past Tense adalah mesin waktu untuk menceritakan kejadian yang sudah SELESAI di masa lalu (yesterday, last week, two days ago). Kata kerjanya berubah ke bentuk ke-2 (V2)—ada yang teratur berakhiran -ed (\"walked\") dan ada yang tak beraturan (\"go → went\", \"eat → ate\")!"
        ],
        poin: [
          'Regular verbs: visit → visited, clean → cleaned, cook → cooked, play → played, study → studied.',
          'Irregular verbs: go → went, eat → ate, drink → drank, see → saw, buy → bought, make → made, take → took, write → wrote.',
          'Untuk kalimat tanpa kata kerja aksi (kata sifat/lokasi), gunakan "was" (I/He/She/It) dan "were" (You/We/They).'
        ],
        tabel: {
          headers: ['Verb 1 (Dasar)', 'Verb 2 (Lampau)', 'Jenis', 'Arti'],
          rows: [
            ['visit / watch', 'visited / watched', 'Regular (+ed)', 'mengunjungi / menonton'],
            ['go / come', 'went / came', 'Irregular', 'pergi / datang'],
            ['buy / bring', 'bought / brought', 'Irregular', 'membeli / membawa'],
            ['eat / drink', 'ate / drank', 'Irregular', 'makan / minum'],
            ['am, is / are', 'was / were', 'To be lampau', 'adalah / berada'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Rumus Positif, Negatif, dan Tanya Past Simple',
        isi: ['Kabar baiknya: pada Simple Past, SEMUA subjek (I, you, he, she, we, they) memakai Verb 2 dan "did" yang sama!'],
        poin: [
          '(+) S + V2 + O (She bought three notebooks yesterday).',
          '(−) S + did not (didn’t) + V1 + O (She didn’t buy a pen).',
          '(?) Did + S + V1 + O? (Did she buy three notebooks?).'
        ],
        rumus: [
          { label: 'Aturan Did', teks: 'Did / didn’t + Verb 1 polos (JANGAN pakai Verb 2 lagi!)' },
          { label: 'To Be Lampau', teks: 'I/He/She/It + was   ·   You/We/They + were' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengubah Kalimat ke Past Simple',
        isi: ['Lengkapi dua kalimat pengalaman liburan kemarin dengan tepat.'],
        poin: ['Bedakan kalimat positif (pakai V2) dan kalimat negatif dengan didn’t (kembali V1).'],
        contohAnalog: {
          tanya: 'Lengkapi: "Yesterday, Maya ___ (buy) three notebooks, but she didn’t ___ (take) her umbrella."',
          langkah: [
            'Klausa 1 berbentuk positif dengan penanda "Yesterday" → ubah "buy" ke V2 tak beraturan yaitu "bought".',
            'Klausa 2 memakai "didn’t" → kata kerja wajib tetap V1 yaitu "take" (bukan "took").',
            'Gabungkan menjadi kalimat lengkap.'
          ],
          hasil: 'bought ... take.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Dua Kesalahan Klasik Past Simple',
        isi: ['Hindari dua jebakan ini saat mengerjakan soal cerita lampau.'],
        poin: [
          'Double past: salah "Did you went?" atau "He didn’t ate" → benar "Did you go?" dan "He didn’t eat".',
          'Jangan memberi akhiran -ed pada irregular verb: salah "goed", "buyed", "eated" → benar "went", "bought", "ate".',
          "Perhatikan bentuk lampau to be: \"I/He/She/It\" memakai \"was\" (\"I was happy\"), sedangkan \"You/We/They\" memakai \"were\" (\"They were at school\")."
        ],
      },
    ],
    ringkasCepat: [
      'Penanda waktu Simple Past: yesterday, last week, last night, ... ago.',
      'Kalimat positif memakai Verb 2 (regular +ed atau irregular); negatif & tanya memakai did/didn’t + Verb 1.',
      'Gunakan was (I/he/she/it) dan were (you/we/they) bila tidak ada kata kerja aksi.',
      "Simple Past memakai V2 di kalimat positif (\"She went\"), dan kembali ke V1 setelah \"did/didn’t\" (\"Did she go?\")."
    ],
  },

  'bing-3b-future-plans': {
    id: 'bing-3b-future-plans',
    mapel: 'bahasa-inggris',
    kelas: [5, 6],
    judul: 'Future Plans: Will & Be Going To',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-inggris', index: 3 },
    keywords: ['future plans', 'will', 'be going to', 'tomorrow', 'next week', 'tonight', 'prediction', 'future tense'],
    visual: {
      svg: svgCompareB220(
        'Memilih WILL vs BE GOING TO untuk Masa Depan',
        {
          head: 'WILL + Verb 1',
          bg: '#ece8ff',
          stroke: '#5840d6',
          accent: '#4b35c4',
          lines: [
            '• Keputusan SPONTAN saat bicara',
            '• Janji / tawaran bantuan cepat',
            '• Negatif: will not (won’t) + V1',
            '• Contoh: "I’ll help you carry that!"',
          ],
        },
        {
          head: 'am / is / are + GOING TO + V1',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '• RENCANA yang sudah disiapkan',
            '• Prediksi dengan tanda jelas di depan',
            '• Wajib ada to be (am/is/are)!',
            '• Contoh: "She is going to draw a map."',
          ],
        },
        'Penanda waktu masa depan: tomorrow · tonight · next week · next holiday · soon',
      ),
      caption: 'Keduanya diikuti Verb 1 polos, bedanya "be going to" menekankan rencana yang sudah diniatkan sebelumnya.',
      alt: 'Perbandingan pemakaian will dan be going to untuk rencana dan keputusan masa depan',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menceritakan Rencana Esok Hari dan Akhir Pekan',
        isi: [
          'Ketika bercerita tentang kegiatan yang BELUM terjadi (tomorrow, tonight, next Sunday, next holiday), kita memakai Simple Future dengan dua pola utama: "will + V1" dan "be going to + V1".',
          'Bayangkan "be going to" seperti rencana yang sudah tertulis di kalender, sedangkan "will" seperti janji atau ide cepat yang muncul seketika saat bercakap-cakap.',
          "Keduanya membicarakan masa depan, tetapi nuansanya berbeda: gunakan \"will\" untuk keputusan spontan saat itu juga atau janji (\"Wait, I will help you!\"), dan gunakan \"be going to\" untuk rencana yang sudah dipersiapkan sejak awal (\"We are going to visit Bali next holiday\")!"
        ],
        poin: [
          'I am going to ... · He / She / It is going to ... · You / We / They are going to ...',
          'Will dipakai sama untuk semua subjek (I/you/he/she/we/they will + V1) dan bentuk negatif singkatnya adalah "won’t".',
          'Kata kerja setelah "will" maupun "going to" SELALU berupa Verb 1 dasar (tanpa -s, tanpa -ed, tanpa -ing).'
        ],
        tabel: {
          headers: ['Subjek', 'Pola Be Going To', 'Pola Will'],
          rows: [
            ['I', 'I am going to visit Bali.', 'I will call you tonight.'],
            ['He / She / It', 'She is going to bake a cake.', 'He will bring a compass.'],
            ['You / We / They', 'We are going to plant trees.', 'They will join the choir.'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Rumus Positif, Negatif, dan Tanya Future Plans',
        isi: ['Cek pasangan to be (am/is/are) sebelum menuliskan "going to".'],
        poin: [
          'Will: (+) S + will + V1 · (−) S + won’t + V1 · (?) Will + S + V1?',
          'Going to: (+) S + am/is/are + going to + V1 · (?) Am/Is/Are + S + going to + V1?'
        ],
        rumus: [
          { label: 'Will', teks: 'Subject + will / won’t + Verb 1 polos' },
          { label: 'Be going to', teks: 'Subject + am / is / are + going to + Verb 1 polos' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Melengkapi Kalimat Rencana Masa Depan',
        isi: ['Pilih pasangan to be dan bentuk kata kerja yang tepat untuk rencana besok.'],
        poin: ['Pastikan "going to" didahului am/is/are dan diikuti Verb 1.'],
        contohAnalog: {
          tanya: 'Lengkapi: "Next Saturday, my brother and I ___ going to ___ (visit) the botanical garden."',
          langkah: [
            'Hitung subjeknya: "my brother and I" = 2 orang (setara "We").',
            'Pasangan to be untuk "We" adalah "are".',
            'Setelah "going to" wajib memakai Verb 1 polos yaitu "visit".'
          ],
          hasil: 'are ... visit ("Next Saturday, my brother and I are going to visit the botanical garden.").',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Hilangkan Am/Is/Are Sebelum Going To!',
        isi: ['Kesalahan yang paling sering muncul di kelas 5–6 SD adalah menulis "She going to swim".'],
        poin: [
          'Wajib lengkap: "She IS going to swim", "I AM going to study", "They ARE going to camp".',
          'Jangan menambahkan "to" setelah "will": salah "I will to go" → benar "I will go".',
          "Dalam kalimat tanya, pindahkan \"Will\" atau \"Am/Is/Are\" ke paling depan (\"Will you join us?\" / \"Are you going to play?\"), lalu tetap gunakan Verb 1 polos."
        ],
      },
    ],
    ringkasCepat: [
      'Gunakan "will + V1" untuk keputusan spontan/janji, dan "am/is/are going to + V1" untuk rencana matang.',
      'Jangan pernah lupa "am/is/are" sebelum "going to", dan jangan menaruh "to" setelah "will".',
      'Penanda waktu masa depan: tomorrow, tonight, next week, next month, soon.',
      "Pakai \"will + V1\" untuk keputusan spontan/prediksi dan \"am/is/are going to + V1\" untuk rencana yang sudah disiapkan."
    ],
  },

  // --- PECAHAN bing-4: Notices | Directions | Polite Dialogues ---
  'bing-4a-notices-messages': {
    id: 'bing-4a-notices-messages',
    mapel: 'bahasa-inggris',
    kelas: [4, 5, 6],
    judul: 'Short Notices, Caution Signs & Short Messages',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-inggris', index: 4 },
    keywords: ['notice', 'caution', 'sign', 'prohibition', 'short message', 'no littering', 'keep quiet', 'staff only'],
    visual: {
      svg: svgGrid4B220('Empat Jenis Papan Pemberitahuan (Notice & Sign) di Tempat Umum', [
        { head: 'PROHIBITION (Larangan)', line1: '"NO LITTERING" · "DO NOT TOUCH"', line2: 'Makna: Visitors MUST NOT do it!', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
        { head: 'CAUTION (Peringatan Bahaya)', line1: '"CAUTION: WET FLOOR"', line2: 'Makna: Be careful / watch your step!', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        { head: 'INSTRUCTION (Aturan/Imbauan)', line1: '"KEEP QUIET" · "QUEUE HERE"', line2: 'Makna: Visitors SHOULD / MUST obey.', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
        { head: 'INFORMATION (Jadwal / Akses)', line1: '"OPEN 08:00–16:00" · "STAFF ONLY"', line2: 'Memberi info jam buka / batas akses.', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
      ]),
      caption: 'Kenali 4 fungsi papan notice: melarang, memperingatkan bahaya, mengimbau aturan, atau memberi info jadwal.',
      alt: 'Empat kartu warna menjelaskan jenis papan pemberitahuan bahasa Inggris: larangan, peringatan, aturan, dan informasi',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Memahami Pesan Singkat di Papan Umum & Memo Pendek',
        isi: [
          'Notice atau sign sengaja ditulis sangat singkat (2–5 kata) agar orang yang sedang berjalan cepat dapat langsung menangkap maksudnya. Soal ujian biasanya menanyakan arti notice, tujuan penulisannya, serta di mana papan tersebut biasa dipasang.',
          'Short message adalah pesan singkat tertulis (misalnya catatan di meja atau pesan singkat) yang selalu memiliki tiga bagian: penerima (To/Dear), isi pesan singkat, dan pengirim di bagian bawah.',
          "Notice (pemberitahuan singkat) di tempat umum seperti \"Keep Off the Grass\" atau \"Silence Please\" dirancang pendek supaya pejalan kaki langsung paham larangan atau anjurannya dalam 2 detik!"
        ],
        poin: [
          '"No + V-ing" / "Do not + V1" → larangan keras (must not / are not allowed to).',
          '"Caution / Warning / Beware of" → peringatan keselamatan (to warn people to be careful).',
          '"Keep + Adjective" ("Keep Clean", "Keep Quiet") → ajakan menjaga ketertiban/kebersihan.'
        ],
        tabel: {
          headers: ['Teks Notice', 'Lokasi Umum', 'Makna Setara di Soal'],
          rows: [
            ['Keep Quiet', 'Perpustakaan / ruang ujian', 'Visitors must not make noise.'],
            ['No Littering', 'Taman / sekolah / pantai', 'We must throw trash in the bin.'],
            ['Wet Floor', 'Koridor / kamar mandi umum', 'Walk carefully so you do not slip.'],
            ['Staff Only', 'Ruang karyawan / dapur kafe', 'Only employees may enter the room.'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Pola Menerjemahkan Notice ke Pilihan Jawaban',
        isi: ['Cocokkan kata kunci pada papan notice dengan modal verb bahasa Inggris pada pilihan jawaban!'],
        poin: [
          'No ... / Do not ... ↔ must not / cannot / are forbidden to.',
          'Caution / Wet / Slippery ↔ should be careful / might fall.',
          'Only ... ↔ others are not allowed to.'
        ],
        rumus: [
          { label: 'Struktur Short Message', teks: 'To / Dear [Penerima] → [Isi Instruksi/Kabar] → [Nama Pengirim]' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menafsirkan Papan Pemberitahuan',
        isi: ['Analisis siapa yang diizinkan dan siapa yang dilarang oleh papan berikut.'],
        poin: ['Perhatikan kata pembatas "ONLY" yang membatasi izin hanya untuk satu kelompok.'],
        contohAnalog: {
          tanya: 'Di pintu ruang arsip sekolah terpasang papan bertuliskan "STAFF ONLY". Siapakah yang diperbolehkan masuk ke ruangan tersebut?',
          langkah: [
            'Pahami makna kata "staff" (pegawai/petugas) dan "only" (hanya).',
            'Artinya hanya pegawai atau petugas resmi yang boleh masuk.',
            'Siswa atau tamu tidak diperbolehkan masuk tanpa izin.'
          ],
          hasil: 'Hanya pegawai atau petugas sekolah yang diperbolehkan masuk (Only school staff may enter).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Pengirim dan Penerima pada Short Message!',
        isi: ['Ini jebakan yang sering mengecoh siswa yang membaca terburu-buru.'],
        poin: [
          'Nama setelah "To:" atau "Dear" di bagian ATAS adalah PENERIMA pesan (receiver).',
          'Nama di bagian PALING BAWAH adalah PENGIRIM pesan (sender / writer).',
          "Perhatikan kata larangan halus pada rambu: \"No smoking\", \"Do not touch\", \"Keep out\", dan \"Authorized personnel only\" semuanya berarti DILARANG dilakukan/dimasuki."
        ],
      },
    ],
    ringkasCepat: [
      'No/Do not = larangan (must not); Caution = peringatan berhati-hati; Keep = imbauan menjaga.',
      'Hubungkan isi notice dengan lokasi wajarnya (Keep Quiet → library; Wet Floor → corridor).',
      'Pada short message: nama di atas ("Dear/To") = penerima, nama di bawah = pengirim.',
      "Cek tujuan notice/caution (melarang, memperingatkan bahaya, atau memberi instruksi) serta lokasi tempat rambu itu dipasang."
    ],
  },

  'bing-4b-giving-directions': {
    id: 'bing-4b-giving-directions',
    mapel: 'bahasa-inggris',
    kelas: [4, 5, 6],
    judul: 'Giving and Asking Directions',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-inggris', index: 4 },
    keywords: ['directions', 'go straight', 'turn left', 'turn right', 'across from', 't-junction', 'crossroads', 'corner'],
    visual: {
      svg: svgDirectionsMapB220(),
      caption: 'Ikuti garis merah putus-putus: berjalan lurus ke utara lalu belok kanan di Melati Street menuju Post Office.',
      alt: 'Peta blok kota Melati Street menampilkan School, Library, Post Office, Hospital, dan City Park dengan jalur panah arah',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Bertanya dan Memberi Petunjuk Arah dengan Sopan',
        isi: [
          'Ketika ingin mencari kantor pos, rumah sakit, atau taman kota di peta, kita memulai pertanyaan dengan "Excuse me" (Permisi), lalu mendengarkan petunjuk arah langkah demi langkah.',
          'Kosakata arah selalu memadukan perintah gerakan (go straight, turn left, turn right) dengan nama persimpangan (crossroads, T-junction) dan patokan bangunan (next to, across from, at the corner).',
          "Memberi petunjuk arah dalam bahasa Inggris cukup merangkai tiga langkah sederhana: jalan lurus (\"Go straight ahead\"), belok di persimpangan (\"Turn left/right at the T-junction\"), lalu sebutkan patokan di dekat tujuan (\"It is next to the bank\")!"
        ],
        poin: [
          'Gerakan: go straight / go ahead (jalan lurus), turn left (belok kiri), turn right (belok kanan), pass / go past (lewati).',
          'Persimpangan: crossroads / intersection (perempatan), T-junction (pertigaan), roundabout (bundaran).',
          'Patokan posisi: on your left/right (di sebelah kiri/kananmu), across from / opposite (di seberang jalan), at the corner (di sudut jalan).'
        ],
        tabel: {
          headers: ['Frasa Arah', 'Arti Indonesia', 'Contoh Pemakaian'],
          rows: [
            ['Go straight ahead', 'Jalan terus lurus', 'Go straight ahead for two blocks.'],
            ['Turn left / Turn right', 'Belok kiri / Belok kanan', 'Turn right at the crossroads.'],
            ['Across from / Opposite', 'Di seberang jalan', 'The Post Office is across from City Park.'],
            ['At the corner of...', 'Di pojok/sudut jalan...', 'The Library is at the corner of Melati Street.'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Pola Dialog Bertanya & Menjawab Arah',
        isi: ['Gunakan pembuka sopan "Excuse me" dan penutup "Thank you" setiap bertanya arah.'],
        poin: [
          'Bertanya: "Excuse me, how do I get to the hospital?" / "Could you tell me the way to the library?"',
          'Menjawab: "[Gerakan 1], then [gerakan 2]. It is [patokan posisi]."'
        ],
        rumus: [
          { label: 'Asking', teks: 'Excuse me, how do I get to [Place]?  /  Where is [Place]?' },
          { label: 'Giving', teks: 'Go straight, turn [left/right] at [Street]. It is [next to / across from] [Landmark].' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Membaca Rute pada Peta Melati Street',
        isi: ['Gunakan gambar peta di atas untuk mencari letak Hospital dari persimpangan tengah.'],
        poin: ['Amati posisi Hospital terhadap Post Office di sisi utara Melati Street.'],
        contohAnalog: {
          tanya: 'Pada peta Melati Street di atas, kamu berjalan lurus ke utara dari bawah lalu belok kanan di perempatan. Bangunan apakah yang terletak di sebelah kanan (timur) Post Office?',
          langkah: [
            'Ikuti panah merah putus-putus ke utara lalu belok kanan ke Melati Street.',
            'Temukan bangunan Post Office di sisi kiri jalan (utara).',
            'Lihat bangunan tepat di sebelahnya ke arah timur: Hospital.'
          ],
          hasil: 'Hospital (The Hospital is next to the Post Office).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan "Next To" vs "Across From"!',
        isi: ['Keduanya sama-sama dekat, tetapi dipisahkan atau tidak oleh jalan raya.'],
        poin: [
          '"Next to / beside" = bersebelahan di sisi jalan yang SAMA (School is next to Library).',
          '"Across from / opposite" = berhadapan DIPISAHKAN jalan raya (Post Office is across from City Park).',
          "Bedakan jenis persimpangan jalan: \"T-junction\" = pertigaan huruf T, \"crossroads / intersection\" = perempatan jalan, dan \"roundabout\" = bundaran."
        ],
      },
    ],
    ringkasCepat: [
      'Gerakan utama: go straight, turn left, turn right, go past.',
      'Persimpangan: crossroads (perempatan), T-junction (pertigaan), roundabout (bundaran).',
      'Bedakan next to (sebelahan satu sisi) dengan across from/opposite (berhadapan di seberang jalan).',
      "Rangkai petunjuk arah dengan: Go straight → Turn left/right at (T-junction/crossroads) → posisi akhir (next to / across from)."
    ],
  },

  'bing-4c-polite-dialogues': {
    id: 'bing-4c-polite-dialogues',
    mapel: 'bahasa-inggris',
    kelas: [4, 5, 6],
    judul: 'Polite Dialogues: Asking Help, Offering & Permission',
    durasiMenit: 6,
    babRef: { mapel: 'bahasa-inggris', index: 4 },
    keywords: ['polite dialogue', 'may i', 'can you help me', 'would you like', 'permission', 'offering', 'certainly', 'sorry'],
    visual: {
      svg: svgGrid4B220('Empat Situasi Percakapan Sopan dalam Bahasa Inggris', [
        { head: 'ASKING PERMISSION (Minta Izin)', line1: '"May I borrow your ruler, please?"', line2: '✓ "Sure, here you are." / ✗ "Sorry, I’m using it."', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
        { head: 'ASKING FOR HELP (Minta Tolong)', line1: '"Could you help me open this window?"', line2: '✓ "Of course! Let me help you."', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        { head: 'OFFERING HELP (Menawarkan)', line1: '"Would you like some help?" / "May I help?"', line2: '✓ "Yes, please!" / ✗ "No, thanks. I’m okay."', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        { head: 'APOLOGIZING (Minta Maaf)', line1: '"I am sorry for being late."', line2: 'Balasan: "That’s okay / Never mind."', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
      ]),
      caption: 'Pemakaian modal sopan seperti May, Could, dan Would menjadikan dialog terasa hangat dan beradab.',
      alt: 'Empat kartu dialog sopan bahasa Inggris: minta izin, minta tolong, menawarkan bantuan, dan minta maaf',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menggunakan Modal Sopan (May, Could, Would) dalam Percakapan',
        isi: [
          'Dalam percakapan sehari-hari di kelas, kita sering meminjam alat tulis, meminta izin ke toilet, menawarkan bantuan kepada guru, atau menolak tawaran secara halus.',
          'Kata "May I...?", "Could you...?", dan "Would you like...?" terasa jauh lebih sopan dibandingkan perintah langsung.',
          "Menambahkan kata \"Could you...\", \"May I...\", atau \"Would you like...\" mengubah perintah kaku menjadi percakapan hangat dan beradab—ibarat menambahkan kata \"Tolong\" dan \"Permisi\" saat berbicara dengan guru atau orang tua!"
        ],
        poin: [
          'Meminta izin (Permission): "May I go to the restroom?" / "Can I borrow your eraser?"',
          'Meminta bantuan (Request): "Could you pass me the book, please?"',
          'Menawarkan sesuatu/bantuan (Offering): "Can I help you carry those books?" / "Would you like a glass of water?"',
          'Menolak secara sopan: "No, thank you" atau "I am sorry, I cannot right now."'
        ],
        tabel: {
          headers: ['Fungsi Dialog', 'Kalimat Pembuka', 'Menerima (✓)', 'Menolak Halus (✗)'],
          rows: [
            ['Permission', 'May I use your pen?', 'Sure, go ahead.', 'Sorry, I need it now.'],
            ['Asking Help', 'Could you help me?', 'Certainly / Of course!', 'Sorry, I am busy right now.'],
            ['Offering', 'Would you like some juice?', 'Yes, please. Thank you!', 'No, thanks. I am full.'],
            ['Apologizing', 'I’m sorry I dropped it.', 'Never mind / It’s okay.', '—'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Kunci Menjawab Soal Melengkapi Dialog Rumpang',
        isi: ['Baca kalimat SEBELUM dan SESUDAH titik-titik dialog secara bersamaan!'],
        poin: [
          'Jika balasan di bawahnya "Sure, here you are", berarti pembicara pertama sedang MEMINJAM / MEMINTA sesuatu.',
          'Jika balasan di bawahnya "Yes, please" atau "No, thanks", berarti pembicara pertama sedang MENAWARKAN sesuatu.',
          'Jika balasan di bawahnya "Never mind / That’s alright", berarti pembicara pertama baru saja MEMINTA MAAF.'
        ],
        rumus: [
          { label: 'Clue balasan', teks: '"Here you are" ← Borrow/Pass · "Never mind" ← Sorry · "You’re welcome" ← Thank you' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Melengkapi Dialog Kelas Berdasarkan Balasan',
        isi: ['Gunakan petunjuk dari respons pembicara kedua untuk memilih kalimat pertama.'],
        poin: ['Perhatikan frasa "Yes, please. These boxes are quite heavy."'],
        contohAnalog: {
          tanya: 'Lengkapi dialog: Reno: "___" / Bu Sari: "Yes, please. These art boxes are quite heavy. Thank you, Reno!"',
          langkah: [
            "Baca baik-baik ucapan balasan dari pembicara kedua untuk menemukan petunjuk maksud percakapan (meminjam, meminta tolong, atau menawarkan).",
            "Pilih ungkapan sopan yang sepadan: \"May I borrow...?\" untuk izin/pinjam, \"Could you help me...?\" untuk meminta bantuan, atau \"Would you like...?\" untuk menawarkan.",
            "Periksa kesesuaian kata kerja setelah modal (May/Could/Would selalu diikuti Verb 1 murni tanpa -s atau to).",
            "Baca ulang seluruh dialog dari atas ke bawah agar alur tanya-jawabnya terasa alami dan santun."
          ],
          hasil: 'May I help you carry those boxes, Ma’am?',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan "Never Mind" vs "You Are Welcome"!',
        isi: ['Kedua respons ini sering tertukar di pilihan jawaban dialog!'],
        poin: [
          '"You are welcome / My pleasure" adalah balasan untuk "Thank you".',
          '"Never mind / That’s okay / Don’t worry" adalah balasan untuk "I am sorry".',
          "Jangan menjawab \"Yes, I mind\" jika kamu BERSEDIA membantu saat ditanya \"Do you mind opening the window?\"—jawablah \"Not at all / Of course not\" (artinya tidak keberatan sama sekali)!"
        ],
      },
    ],
    ringkasCepat: [
      'Gunakan "May I...?" untuk izin, "Could you...?" untuk minta tolong, dan "Would you like...?" untuk menawarkan.',
      'Baca balasan lawan bicara untuk menebak kalimat rumpang ("Never mind" ← Sorry; "You’re welcome" ← Thank you).',
      'Selalu sertakan "please" dan "thank you" agar percakapan santun.',
      "Gunakan modal sopan May/Could/Would + V1 untuk meminta izin, meminta bantuan, dan menawarkan pertolongan."
    ],
  },
  // --- PECAHAN bing-5: Descriptive | Recount | Procedure Text (SMP 7–9) ---
  'bing-5a-descriptive-text': {
    id: 'bing-5a-descriptive-text',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Descriptive Text (Identification & Description)',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 5 },
    keywords: ['descriptive text', 'identification', 'description', 'specific participant', 'adjectives', 'simple present'],
    visual: {
      svg: svgFlowB220(
        'Struktur Descriptive Text — Menggambarkan 1 Objek Spesifik',
        [
          { head: '1. Identification', line1: 'Kenalkan 1 objek', line2: 'khusus (nama/lokasi)', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
          { head: '2. Description', line1: 'Rinci rupa, ukuran,', line2: 'sifat, & keunikan', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
          { head: 'Language Features', line1: 'Simple Present +', line2: 'vivid adjectives', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        ],
        'Kunci Descriptive: membahas SATU objek spesifik ("My Cat Milo", "Prambanan Temple"), bukan umum!',
      ),
      caption: 'Descriptive text membantu pembaca seolah-olah melihat langsung satu orang, tempat, atau benda tertentu.',
      alt: 'Diagram 3 tahap Descriptive Text: Identification, Description, dan Language Features',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Tujuan Sosial dan Struktur Umum Descriptive Text',
        isi: [
          'Descriptive text adalah teks yang menggambarkan SATU orang, hewan, benda, atau tempat tertentu secara terperinci (specific participant), misalnya "My Favorite Backpack", "Borobudur Temple", atau "My Science Teacher".',
          'Tujuannya (social function) adalah "to describe a particular/specific person, place, or thing" sehingga pembaca dapat membayangkan ciri fisik, sifat, dan keistimewaannya dengan jelas.',
          "Descriptive text ibarat memotret satu orang, hewan peliharaan, atau tempat favorit tertentu memakai kata sifat (adjectives) yang hidup—pembaca seolah bisa membayangkan warna bulu, tinggi badan, dan kebiasaan unik objek spesifik tersebut!"
        ],
        poin: [
          'Identification (paragraf awal): memperkenalkan objek spesifik yang akan dibahas.',
          'Description (paragraf lanjutan): menjabarkan rincian bagian, warna, ukuran, kebiasaan, dan keunikan objek.',
          'Ciri kebahasaan: Simple Present Tense (is/are, has/have, V1-s/es), kata sifat (adjectives: spacious, ancient, friendly, fluffy), dan specific participant.'
        ],
        tabel: {
          headers: ['Elemen', 'Ciri di Dalam Teks', 'Contoh Kalimat'],
          rows: [
            ['Identification', 'Menyebut nama khusus objek', 'Prambanan is the largest Hindu temple in Indonesia.'],
            ['Description', 'Ciri fisik, ukuran, keunikan', 'It has tall, pointed stone towers with fine carvings.'],
            ['Adjectives', 'Kata sifat pencerah gambaran', 'tall, ancient, smooth, cheerful, quiet'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Urutan Kata Sifat (Order of Adjectives) Ringkas',
        isi: ['Jika memakai dua kata sifat sebelum benda, letakkan pendapat/ukuran sebelum warna.'],
        poin: [
          'Opinion / Size → Color → Noun: "a small brown rabbit", "a tall ancient tower".',
          'Gunakan "has" (untuk 1 objek) untuk menyebut ciri bawaan: "It has soft white fur."'
        ],
        rumus: [
          { label: 'Tujuan teks', teks: 'To describe a specific [person / place / thing] in detail' },
          { label: 'Pola ciri', teks: 'It is + [Adjective]   ·   It has + [Size/Color] + [Part]' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Bagian Identification vs Description',
        isi: ['Tentukan fungsi paragraf berikut pada sebuah teks deskriptif tentang wisata alam.'],
        poin: ['Paragraf yang memperkenalkan nama dan lokasi pertama kali selalu Identification.'],
        contohAnalog: {
          tanya: 'Paragraf 1 berbunyi: "Mount Bromo is an active volcano located in East Java. It is one of the most famous landmarks in Indonesia." Termasuk bagian struktur apakah paragraf tersebut?',
          langkah: [
            'Perhatikan fungsinya: baru memperkenalkan nama tempat spesifik (Mount Bromo) dan letaknya di Jawa Timur.',
            'Belum merinci detail kawah, suhu, atau lautan pasir.',
            'Bagian pengenalan objek spesifik dalam Descriptive Text disebut Identification.'
          ],
          hasil: 'Identification.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Descriptive Text vs Report Text!',
        isi: ['Keduanya sama-sama memakai Simple Present Tense—perhatikan cakupan subjeknya!'],
        poin: [
          'Judul "My Pet Cat, Snowy" (1 kucing spesifik milik penulis) → DESCRIPTIVE TEXT.',
          'Judul "Cats" atau "Volcanoes" (membahas seluruh spesies/fenomena ilmiah secara umum) → REPORT TEXT.',
          "Ciri bahasa khas Descriptive text: Simple Present Tense, fokus pada SATU objek spesifik (\"My Grandmother\", \"Borobudur Temple\"), dan banyak kata sifat (tall, friendly, ancient)."
        ],
      },
    ],
    ringkasCepat: [
      'Descriptive text menggambarkan SATU objek spesifik (Identification → Description).',
      'Ciri bahasanya: Simple Present Tense, specific participant, dan banyak kata sifat (adjectives).',
      'Jika topiknya umum/ilmiah untuk satu kategori keseluruhan, itu Report text, bukan Descriptive.',
      "Struktur Descriptive text: Identification (memperkenalkan 1 objek spesifik) diikuti Description (rincian fisik, sifat, dan kebiasaan)."
    ],
  },

  'bing-5b-recount-text': {
    id: 'bing-5b-recount-text',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Recount Text (Orientation, Events & Re-orientation)',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 5 },
    keywords: ['recount text', 'orientation', 'events', 're-orientation', 'past tense', 'chronological', 'personal experience'],
    visual: {
      svg: svgFlowB220(
        'Alur Kronologis Recount Text (Menceritakan Pengalaman Lampau)',
        [
          { head: '1. Orientation', line1: 'Who, where, when?', line2: 'Setting pengalaman', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
          { head: '2. Series of Events', line1: 'First... Then... Next...', line2: 'Urutan peristiwa (V2)', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
          { head: '3. Re-orientation', line1: 'Kesan / perasaan', line2: 'penutup (opsional)', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        ],
        'Ciri bahasa wajib: Simple Past Tense (V2 / was–were) + kata urutan waktu (First, After that, Finally)',
      ),
      caption: 'Recount text merangkai kejadian nyata di masa lalu secara berurutan dari awal hingga penutup tanpa konflik dongeng.',
      alt: 'Diagram 3 tahap Recount Text: Orientation, Series of Events, dan Re-orientation',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menceritakan Kembali Pengalaman Nyata Secara Kronologis',
        isi: [
          'Recount text bertujuan menceritakan kembali pengalaman pribadi atau peristiwa bersejarah yang benar-benar terjadi di masa lampau secara runtut (to retell past events or personal experiences).',
          'Berbeda dengan Narrative text (dongeng yang memiliki konflik tajam/complication), Recount text mengalir kronologis mengikuti urutan waktu kejadian.',
          "Recount text seperti halaman buku harian (diary) yang menceritakan pengalaman nyata di masa lalu secara kronologis dari awal hingga akhir—misalnya kisah studi tur kelas ke museum atau pengalaman pertama naik kereta api."
        ],
        poin: [
          'Orientation: mengenalkan siapa yang terlibat (who), di mana (where), dan kapan kejadiannya (when).',
          'Events: rangkaian kejadian dari awal sampai akhir yang dihubungkan time connectives (first, then, after that, later, finally).',
          'Re-orientation: rangkuman kesan atau perasaan penulis di akhir ("It was an unforgettable trip!").'
        ],
        tabel: {
          headers: ['Bagian Recount', 'Pertanyaan yang Dijawab', 'Penanda Khas'],
          rows: [
            ['Orientation', 'Who? Where? When?', 'Last month, my class visited...'],
            ['Events', 'What happened in order?', 'First..., Next..., After lunch..., Finally...'],
            ['Re-orientation', 'How did the writer feel?', 'We were tired but very happy.'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Ciri Kebahasaan Pengenal Recount Text',
        isi: ['Cari kombinasi Simple Past Tense (V2) dan urutan peristiwa nyata!'],
        poin: [
          'Action verbs bentuk lampau (V2): went, joined, photographed, arrived, learned.',
          'Time connectives: first, second, then, after that, before, finally.',
          'Personal participant (I, we, my family, our class) pada personal recount, atau tokoh sejarah pada historical recount.'
        ],
        rumus: [
          { label: 'Tujuan teks', teks: 'To retell the writer’s past experience / historical event chronologically' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Genre & Tujuan Teks Recount',
        isi: ['Analisis cuplikan paragraf pembuka lomba klub robotika berikut.'],
        poin: ['Amati kata kerja lampau ("joined", "registered") dan tidak adanya konflik dongeng.'],
        contohAnalog: {
          tanya: 'Teks dibuka: "Last month, my robotics club joined a regional competition in Malang. First, we registered our robot at the main hall..." Jenis teks apakah ini dan apa tujuannya?',
          langkah: [
            'Temukan penanda waktu lampau ("Last month") dan kata kerja V2 ("joined", "registered").',
            'Teks menceritakan pengalaman nyata penulis secara berurutan ("First...") tanpa klimaks dongeng.',
            'Simpulkan genre dan tujuannya: Recount text — to retell the writer’s past experience.'
          ],
          hasil: 'Recount text, dengan tujuan menceritakan kembali pengalaman lomba klub robotika di masa lalu (to retell past experiences).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bedakan Recount Text vs Narrative Text!',
        isi: ['Keduanya sama-sama memakai Past Tense (V2), tetapi tujuannya berbeda jauh.'],
        poin: [
          'Recount = kisah nyata / catatan perjalanan / biografi sejarah tanpa klimaks fiksi → tujuan "to retell past events".',
          'Narrative = dongeng / fabel / legenda yang memuat konflik (Complication) → tujuan "to entertain/amuse the readers".',
          "Perhatikan penanda urutan waktu (time connectives) seperti \"First\", \"Then\", \"After that\", dan \"Finally\" untuk menyusun paragraf acak atau menjawab urutan peristiwa."
        ],
      },
    ],
    ringkasCepat: [
      'Recount text (Orientation → Events → Re-orientation) menceritakan pengalaman/peristiwa lampau secara kronologis.',
      'Ciri bahasanya: Simple Past Tense (V2 / was–were) dan kata sambung waktu (first, then, finally).',
      'Recount tidak memiliki Complication fiksi seperti Narrative.',
      "Struktur Recount text: Orientation (siapa/kapan/di mana), Events (rangkaian kejadian urut memakai V2), dan Re-orientation (kesan penutup)."
    ],
  },

  'bing-5c-procedure-text': {
    id: 'bing-5c-procedure-text',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Procedure Text (Goal, Materials & Imperative Steps)',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 5 },
    keywords: ['procedure text', 'how to make', 'how to operate', 'ingredients', 'materials', 'steps', 'imperative verb', 'sequence words'],
    visual: {
      svg: svgFlowB220(
        'Struktur Procedure Text dalam Bahasa Inggris',
        [
          { head: '1. Goal / Aim', line1: 'Judul "How to..."', line2: 'Tujuan akhir teks', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
          { head: '2. Materials', line1: 'Ingredients / Tools', line2: '+ takaran (200 ml)', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
          { head: '3. Steps', line1: 'First, Cut... Pour...', line2: 'Imperative V1 polos', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        ],
        'Kalimat perintah bahasa Inggris langsung dimulai dengan Verb 1 polos TANPA subjek: "Stir gently for 2 minutes."',
      ),
      caption: 'Judul "How to..." dan daftar kata kerja perintah (Cut, Mix, Press, Pour) adalah ciri khas Procedure Text.',
      alt: 'Diagram 3 tahap Procedure Text: Goal/Aim, Materials/Ingredients, dan Imperative Steps',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Tujuan dan Ciri Bahasa Procedure Text (Resep & Manual)',
        isi: [
          'Procedure text menjelaskan cara membuat sesuatu (recipe: "How to Make Mango Smoothie") atau cara mengoperasikan alat (manual: "How to Use a Digital Thermometer") melalui langkah-langkah berurutan.',
          'Tujuannya adalah "to explain / to show how to make or operate something step by step".',
          "Procedure text memandu pembaca langkah demi langkah mencapai satu hasil nyata—seperti resep jus buah atau panduan mengoperasikan mesin cuci—dengan kalimat perintah lugas yang langsung diawali kata kerja V1!"
        ],
        poin: [
          'Goal / Aim: biasanya sekaligus menjadi judul ("How to Make ...", "How to Operate ...").',
          'Materials / Ingredients / Equipment: daftar bahan dan alat (pada manual singkat kadang opsional).',
          'Steps / Methods: urutan tindakan menggunakan imperative verbs (Verb 1 tanpa subjek) dan temporal conjunctions (First, Second, Then, Next, After that, Finally).'
        ],
        tabel: {
          headers: ['Imperative Verb', 'Arti', 'Adverb / Ukuran Pendukung'],
          rows: [
            ['Slice / Chop / Peel', 'Iris / Cincang / Kupas', 'thinly / into small pieces'],
            ['Pour / Stir / Mix', 'Tuang / Aduk / Campur', 'slowly / gently / until smooth'],
            ['Boil / Simmer / Bake', 'Rebus / Didihkan pelan / Panggang', 'for 10 minutes / at 180°C'],
            ['Press / Plug in / Switch off', 'Tekan / Colokkan / Matikan', 'firmly / before cleaning'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Pola Kalimat Imperatif Positif dan Larangan',
        isi: ['Pada langkah prosedur, jangan menaruh subjek "You" di depan kata kerja perintah!'],
        poin: [
          'Perintah positif: [Sequence word], + [Verb 1] + [Object] + [Manner/Time].',
          'Larangan keselamatan: "Do not / Don’t + Verb 1 ..." ("Do not touch the hot pan").'
        ],
        rumus: [
          { label: 'Imperative Step', teks: '[First / Next / Finally], [Verb 1] + [Object] + [Adverb/Duration].' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Makna Kata Rujukan dalam Procedure Text',
        isi: ['Soal reading SMP sering menanyakan kata "it" atau "them" merujuk pada bahan apa.'],
        poin: ['Tarik mundur satu kalimat tepat sebelum kata ganti tersebut untuk melihat benda asalnya.'],
        contohAnalog: {
          tanya: 'Bacalah langkah: "Peel two ripe avocados and remove the seeds. Then, mash them in a clean bowl." Kata "them" merujuk pada ...',
          langkah: [
            "Temukan kata ganti rujukan (\"it\" untuk 1 benda/bahan tunggal, \"them\" untuk ≥ 2 benda jamak) pada langkah yang ditanyakan.",
            "Mundur membaca satu hingga dua kalimat tepat SEBELUM kata rujukan tersebut.",
            "Cocokkan makna aksinya (misal \"blend them\" merujuk pada potongan buah & susu yang baru saja dimasukkan ke blender).",
            "Pastikan jumlah tunggal/jamak cocok dengan pilihan jawaban yang merujuk pada bahan tersebut."
          ],
          hasil: 'The two ripe (peeled) avocados.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Periksa Kalimat Larangan & Urutan Waktu pada Soal',
        isi: ['Soal sering menanyakan "What should we do BEFORE / AFTER step X?".'],
        poin: [
          'Kata "before" meminta langkah SEBELUMNYA; kata "after" meminta langkah SESUDAHNYA—jangan terbalik!',
          'Imperative verb selalu Verb 1 polos (Pour, Mix), bukan V-ing atau V2.',
          "Tujuan (purpose/social function) Procedure text selalu diawali frasa \"To tell / To show / To explain HOW TO make/operate ...\"."
        ],
      },
    ],
    ringkasCepat: [
      'Struktur Procedure Text: Goal ("How to..."), Materials/Ingredients, dan Steps.',
      'Ciri bahasa: imperative verbs (V1 polos tanpa subjek), sequence words (First, Then, Finally), dan takaran jelas.',
      'Hati-hati membaca soal rujukan (it/them) serta kata "before" vs "after".',
      "Struktur Procedure text: Goal (tujuan), Materials/Ingredients (bahan/alat), dan Steps (kalimat imperatif V1 berurutan)."
    ],
  },

  // --- PECAHAN bing-6: Narrative | Report | Passive Voice (SMP 7–9) ---
  'bing-6a-narrative-text': {
    id: 'bing-6a-narrative-text',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Narrative Text (Orientation, Complication & Resolution)',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 6 },
    keywords: ['narrative text', 'orientation', 'complication', 'resolution', 'coda', 'moral value', 'fable', 'legend'],
    visual: {
      svg: svgStoryArcB220('Generic Structure of Narrative Text', [
        '1. Orientation',
        '2. Complication',
        '3. Climax',
        '4. Resolution',
        '5. Coda / Moral',
      ]),
      caption: 'Konflik (Complication) adalah jantung Narrative Text yang membedakannya dari Recount Text.',
      alt: 'Grafik kurva cerita Narrative Text: Orientation, Complication, Climax, Resolution, dan Coda',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menikmati Dongeng, Legenda, dan Fabel dalam Bahasa Inggris',
        isi: [
          'Narrative text adalah teks cerita imajinatif (fable, folktale, legend, fairy tale, myth) yang bertujuan menghibur pembaca sekaligus menanamkan pesan moral (to entertain/amuse the readers and teach a moral value).',
          'Setiap Narrative text pasti memiliki konflik atau masalah (Complication) yang harus dihadapi tokoh sebelum mencapai penyelesaian (Resolution).',
          "Narrative text membawa pembaca bertualang dalam kisah imajinatif (dongeng, fabel, legenda seperti Malin Kundang atau Timun Mas) yang selalu memiliki puncak masalah (Complication), jalan keluar (Resolution), dan pelajaran hidup (Moral Value)!"
        ],
        poin: [
          'Orientation: pembuka ("Once upon a time", "Long ago") memperkenalkan tokoh, tempat, dan waktu.',
          'Complication: munculnya konflik/masalah yang memuncak hingga klimaks.',
          'Resolution: cara konflik diselesaikan (happy ending atau sad ending).',
          'Coda / Re-orientation (opsional): pelajaran moral yang tersurat di akhir kisah.'
        ],
        tabel: {
          headers: ['Ciri Kebahasaan Narrative', 'Contoh dalam Teks'],
          rows: [
            ['Past Tense (V2)', 'lived, found, shouted, promised, forgave'],
            ['Adverbs of time (dongeng)', 'Once upon a time, One day, Long ago'],
            ['Direct speech (dialog)', '"Please help me!" cried the little deer.'],
            ['Saying & thinking verbs', 'said, replied, thought, realized, wondered'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Cara Menemukan Moral Value pada Soal Narrative',
        isi: ['Moral value jarang ditulis mentah-mentah—simpulkan dari nasib tokoh utama di Resolution!'],
        poin: [
          '1. Amati sifat tokoh yang menang/selamat (jujur, sabar, cerdas, rendah hati).',
          '2. Amati sifat tokoh yang kalah/menyesal (serakah, sombong, ingkar janji).',
          '3. Pilih kalimat nasihat universal yang paling pas ("Honesty is the best policy", "Never underestimate others", "Greed brings disaster").'
        ],
        rumus: [
          { label: 'Tujuan Narrative', teks: 'To entertain / amuse the readers and deliver a moral lesson' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Bagian Complication & Moral Value',
        isi: ['Analisis cuplikan fabel tentang burung bangau dan kepiting berikut.'],
        poin: ['Cari titik di mana masalah besar mulai mengancam tokoh.'],
        contohAnalog: {
          tanya: 'Dalam fabel, seekor rubah sombong mengejek landak yang berjalan lambat. Suatu hari kaki rubah terjepit akar pohon dan tak ada yang mau menolong selain si landak yang sabar. Apa pesan moral (moral value) cerita itu?',
          langkah: [
            'Amati kesalahan rubah: sombong dan meremehkan makhluk yang tampak lemah.',
            'Amati penyelesaiannya: justru si landak yang dulu diejek menyelamatkan rubah.',
            'Rumuskan pesan moralnya dalam bahasa Inggris.'
          ],
          hasil: 'Never look down on others; kindness and humility matter more than pride (Jangan meremehkan orang lain).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar "Legend" vs "Fable" vs "Folktale"',
        isi: ['Soal sering menanyakan jenis cerita naratif yang sedang dibaca.'],
        poin: [
          'Fable = tokoh utamanya hewan yang berbicara (The Mouse Deer and the Crocodile).',
          'Legend = kisah asal-usul tempat/alam (The Legend of Lake Toba, Tangkuban Perahu).',
          'Fairy tale = dongeng berkekuatan ajaib/peri/kerajaan (Cinderella, Timun Mas).'
        ],
      },
    ],
    ringkasCepat: [
      'Struktur Narrative Text: Orientation → Complication (konflik) → Resolution → (Coda/Moral).',
      'Tujuan utamanya adalah menghibur pembaca (to entertain/amuse) dan memberi pelajaran moral.',
      'Ciri bahasanya: Past Tense (V2), direct speech, dan penanda dongeng ("Once upon a time").',
      "Struktur Narrative text: Orientation → Complication (konflik/masalah) → Resolution (penyelesaian) → Re-orientation/Moral Value."
    ],
  },

  'bing-6b-report-text': {
    id: 'bing-6b-report-text',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Report Text (General Classification & Factual Description)',
    durasiMenit: 7,
    babRef: { mapel: 'bahasa-inggris', index: 6 },
    keywords: ['report text', 'general classification', 'factual description', 'general nouns', 'technical terms', 'scientific facts'],
    visual: {
      svg: svgCompareB220(
        'Membedakan REPORT TEXT (Umum/Ilmiah) vs DESCRIPTIVE TEXT (Spesifik)',
        {
          head: 'REPORT TEXT (Umum & Ilmiah)',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '• Subjek UMUM 1 kategori/spesies',
            '• Contoh: "Dolphins", "Mangroves"',
            '• General Classification → Description',
            '• Fakta ilmiah & istilah teknis',
          ],
        },
        {
          head: 'DESCRIPTIVE TEXT (1 Objek Khusus)',
          bg: '#ece8ff',
          stroke: '#5840d6',
          accent: '#4b35c4',
          lines: [
            '• Subjek 1 objek SPESIFIK milik/nama',
            '• Contoh: "My Cat Milo", "Monas"',
            '• Identification → Description',
            '• Kesan pribadi & ciri khusus objek',
          ],
        },
        'Keduanya memakai Simple Present Tense — lihat apakah subjeknya UMUM (Report) atau SPESIFIK (Descriptive)!',
      ),
      caption: 'Report text menyajikan hasil pengamatan ilmiah secara objektif tentang seluruh kelompok benda, hewan, atau gejala alam.',
      alt: 'Perbandingan Report Text ilmiah umum melawan Descriptive Text objek spesifik',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menyajikan Informasi Faktual Ilmiah Secara Umum',
        isi: [
          'Report text (information report) adalah teks nonfiksi yang menyajikan informasi faktual tentang suatu kategori objek secara umum—misalnya seluruh spesies paus ("Whales"), ekosistem bakau ("Mangrove Forests"), atau fenomena pelangi ("Rainbows").',
          'Tujuan sosialnya adalah "to present factual information about something in general as a result of systematic observation".',
          "Report text ibarat artikel ensiklopedia singkat yang menyajikan fakta ilmiah hasil pengamatan tentang satu kategori umum secara objektif—misalnya \"Komodo Dragons\", \"Tsunamis\", atau \"Mangrove Forests\" tanpa melibatkan pendapat pribadi penulis."
        ],
        poin: [
          'General Classification (paragraf 1): definisi umum dan pengelompokan ilmiah objek ("Komodo dragons are the largest living lizards on Earth").',
          'Description (paragraf 2 dst.): menjelaskan habitat, bagian tubuh, perilaku, makanan, atau manfaat secara objektif.',
          'Ciri bahasa: Simple Present Tense (karena fakta ilmiah), general nouns ("Owls", "Coral reefs"), relating verbs (is, are, belong to, consist of), istilah ilmiah/teknis (nocturnal, mammal, photosynthesis), dan sering memakai Passive Voice.'
        ],
        tabel: {
          headers: ['Paragraf', 'Struktur Report Text', 'Isi yang Biasa Ditemukan'],
          rows: [
            ['Paragraf 1', 'General Classification', 'Definisi, kelas ilmiah (mammal/reptile), asal umum'],
            ['Paragraf 2', 'Description (Physical)', 'Ukuran rata-rata, warna, ciri tubuh khas'],
            ['Paragraf 3', 'Description (Habitat & Diet)', 'Tempat hidup, pola makan, kebiasaan bertahan hidup'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Cara Menjawab Soal Main Idea per Paragraf pada Report Text',
        isi: ['Setiap paragraf Description pada Report text hampir selalu punya satu subtopik tunggal (misalnya paragraf 2 = habitat, paragraf 3 = diet).'],
        poin: [
          '1. Baca kalimat pertama tiap paragraf untuk menandai subtopiknya.',
          '2. Gunakan kata sifat objektif, bukan perasaan pribadi ("I love..." TIDAK muncul di Report text!).',
          '3. Cek sinonim istilah ilmiah dari kalimat penjelas di sebelahnya.'
        ],
        rumus: [
          { label: 'Tujuan Report', teks: 'To give general factual information about [class of things]' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Membedakan Judul Report Text vs Descriptive Text',
        isi: ['Tentukan mana teks Report di antara dua paragraf pembuka tentang hewan berikut.'],
        poin: ['Cari subjek jamak umum ("Owls") vs subjek tunggal milik pribadi ("My owl, Hooty").'],
        contohAnalog: {
          tanya: 'Paragraf A: "Owls are nocturnal birds that hunt mainly at night using keen hearing." Paragraf B: "My uncle’s parrot, Rio, can imitate three songs." Manakah yang merupakan Report Text?',
          langkah: [
            'Periksa Paragraf A: membahas burung hantu secara umum ("Owls") disertai istilah ilmiah ("nocturnal birds") → Report Text.',
            'Periksa Paragraf B: membahas satu burung khusus bernama Rio milik paman → Descriptive Text.',
            'Simpulkan pilihan yang tepat.'
          ],
          hasil: 'Paragraf A adalah Report Text (sedangkan Paragraf B adalah Descriptive Text).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Report Text Tidak Sama dengan Laporan Berita (News Item)!',
        isi: ['Kata "report" dalam pelajaran bahasa Inggris SMP merujuk pada teks fakta ilmiah ensiklopedis.'],
        poin: [
          'Report text memakai Simple Present Tense karena menjelaskan fakta umum yang terus berlaku, bukan kejadian berita kemarin.',
          'Jangan tertukar istilah General Classification (Report) dengan Identification (Descriptive).',
          "Ciri bahasa Report text: memakai kata benda umum jamak (\"Dolphins are mammals\"), istilah ilmiah (habitat, carnivorous), dan Simple Present Tense."
        ],
      },
    ],
    ringkasCepat: [
      'Report text (General Classification → Description) menjelaskan fakta umum satu kategori objek secara objektif.',
      'Ciri bahasa: Simple Present Tense, general nouns, istilah teknis/ilmiah, dan sering menggunakan Passive Voice.',
      'Report membahas kategori umum ("Whales"), sedangkan Descriptive membahas satu objek spesifik ("My Cat").',
      "Struktur Report text terdiri atas General Classification (definisi/pengelompokan umum) dan Description (ciri fisik, habitat, perilaku)."
    ],
  },

  'bing-6c-passive-voice': {
    id: 'bing-6c-passive-voice',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Passive Voice (be + Verb 3 across Tenses)',
    durasiMenit: 8,
    babRef: { mapel: 'bahasa-inggris', index: 6 },
    keywords: ['passive voice', 'active to passive', 'be verb 3', 'past participle', 'is are v3', 'was were v3', 'by agent'],
    visual: {
      svg: svgPassiveCrossB220(),
      caption: 'Kunci mengubah kalimat aktif ke pasif: tukar posisi Objek menjadi Subjek baru, lalu ubah kata kerja menjadi be + Verb 3.',
      alt: 'Diagram silang transformasi Active Voice The chef cooks the soup menjadi Passive Voice The soup is cooked by the chef',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Kapan dan Mengapa Kita Memakai Passive Voice?',
        isi: [
          'Dalam Active Voice, fokus kita pada PELAKU ("The museum staff cleaned the statues"). Dalam Passive Voice, fokus berpindah ke OBJEK yang dikenai tindakan atau hasilnya ("The statues were cleaned by the museum staff").',
          'Passive Voice sangat sering muncul dalam teks sains (Report), resep/proses produksi, dan berita ketika hasil perbuatannya lebih penting daripada siapa pelakunya.',
          "Active voice menyoroti SIAPA pelakunya (\"Koko painted the wall\"), sedangkan Passive voice membalik sorotan kamera ke APA yang menerima tindakan (\"The wall was painted by Koko\")—sangat sering dipakai dalam berita, teks ilmiah, dan proses pembuatan produk!"
        ],
        poin: [
          'Syarat wajib Passive Voice hanya dua: ada bentuk "BE" (sesuai tense & jumlah subjek baru) + "VERB 3" (past participle).',
          'Pelaku di belakang ("by ...") bersifat opsional dan sering dihilangkan jika sudah jelas atau tidak diketahui ("Rice is grown in Java").',
          'Hanya kata kerja transitif (yang memiliki objek) yang dapat diubah menjadi kalimat pasif.'
        ],
        tabel: {
          headers: ['Tense', 'Pola Active', 'Pola Passive (be + V3)', 'Contoh Passive'],
          rows: [
            ['Simple Present', 'S + V1(s/es) + O', 'S + am/is/are + V3', 'Coffee is grown in Gayo.'],
            ['Simple Past', 'S + V2 + O', 'S + was/were + V3', 'The bridge was built in 1998.'],
            ['Present Continuous', 'S + is/are + V-ing + O', 'S + am/is/are + being + V3', 'The hall is being decorated.'],
            ['Future / Modal', 'S + will/can/must + V1 + O', 'S + will/can/must + be + V3', 'Plastic can be recycled.'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Tiga Langkah Anti-Salah Mengubah Aktif → Pasif',
        isi: ['Kerjakan tiga langkah ini satu per satu agar bentuk "be" dan "V3" tidak pernah meleset.'],
        poin: [
          '1. Pindahkan OBJEK kalimat aktif ke paling depan sebagai Subjek baru, lalu cek tunggal/jamaknya.',
          '2. Identifikasi TENSE kalimat aktif → pilih "be" yang cocok (is/are, was/were, will be, can be).',
          '3. Ubah kata kerja utamanya menjadi VERB 3 (past participle), lalu tambahkan "by + pelaku" jika perlu.'
        ],
        rumus: [
          { label: 'Rumus Inti Passive', teks: 'Subject (Objek Lama) + BE (sesuai tense & tunggal/jamak) + VERB 3 (+ by ...)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengubah Kalimat Simple Past Aktif ke Pasif',
        isi: ['Ikuti tiga langkah perubahan pada kalimat berita museum berikut.'],
        poin: ['Periksa jumlah subjek baru ("statues" = jamak) dan tense ("cleaned" = lampau).'],
        contohAnalog: {
          tanya: 'Ubahlah ke bentuk Passive Voice: "The museum staff cleaned the ancient statues yesterday."',
          langkah: [
            'Pindahkan objek "The ancient statues" menjadi Subjek baru di depan.',
            'Cek tense ("cleaned" + "yesterday" = Simple Past) dan jumlah subjek baru ("statues" = jamak) → pilih "were".',
            'Tambahkan V3 dari "clean" yaitu "cleaned", lalu lengkapi "by the museum staff yesterday".'
          ],
          hasil: 'The ancient statues were cleaned by the museum staff yesterday.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jebakan Verb 2 vs Verb 3 Tak Beraturan!',
        isi: ['Passive Voice WAJIB memakai Verb 3, BUKAN Verb 2!'],
        poin: [
          'Hafalkan V1–V2–V3 rawan tertukar: write–wrote–written, break–broke–broken, speak–spoke–spoken, eat–ate–eaten, take–took–taken, give–gave–given, choose–chose–chosen.',
          'Salah: "The glass was broke." → Benar: "The glass was broken."',
          'Jika subjek aktif berupa kata ganti (I, he, she, we, they), saat pindah ke belakang "by" berubah menjadi object pronoun (by me, by him, by her, by us, by them).'
        ],
      },
    ],
    ringkasCepat: [
      'Inti Passive Voice adalah: Subject baru (objek lama) + BE + Verb 3.',
      'Sesuaikan "be" dengan tense dan tunggal/jamak: is/are (Present), was/were (Past), modal + be (Future/Modal).',
      'Wajib cek bentuk Verb 3 tak beraturan (written, broken, spoken, taken, eaten).',
      "Rumus wajib Passive Voice: Objek jadi Subjek + [to be sesuai tense] + Verb 3 (+ by pelaku jika perlu)."
    ],
  },

  // --- PENDALAMAN g1-bing-smp-* (SMP 7–9 dengan Visual SVG & Tabel) ---
  'g1-bing-smp-tenses': {
    id: 'g1-bing-smp-tenses',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Mastering Simple Present, Past, and Future Tenses',
    durasiMenit: 8,
    keywords: ['simple present', 'simple past', 'simple future', 'tenses', 'time signal', 'verb 2', 'will', 'does did'],
    visual: {
      svg: svgTimelineB220(
        'Peta Terpadu 3 Tense Utama SMP pada Garis Waktu',
        [
          { top: 'PAST (Lampau)', badge: 'V2', label: 'Simple Past', sub: 'yesterday / ago', color: '#4b35c4', bg: '#ece8ff' },
          { top: 'PRESENT (Rutin)', badge: 'V1s', label: 'Simple Present', sub: 'every day / always', color: '#146c51', bg: '#e6f7f1' },
          { top: 'FUTURE (Depan)', badge: 'WILL', label: 'Simple Future', sub: 'tomorrow / next', color: '#b07200', bg: '#fff5d6' },
        ],
        'Aturan Emas: Setelah DO / DOES / DID / WILL, kata kerja SELALU kembali ke Verb 1 polos!',
      ),
      caption: 'Temukan penanda waktu (time signal) di kalimat lebih dahulu untuk mengunci tense dalam 3 detik.',
      alt: 'Garis waktu tiga tense bahasa Inggris: Simple Past, Simple Present, dan Simple Future beserta time signal',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Kata Kerja Bahasa Inggris Berubah Mengikuti Waktu?',
        isi: [
          'Dalam bahasa Indonesia, kata "membaca" tidak berubah bentuk untuk kemarin, setiap hari, maupun besok. Sebaliknya, bahasa Inggris menandai waktu langsung pada perubahan kata kerja (verb) dan kata bantu (auxiliary: do/does, did, will).',
          'Menguasai perbandingan tiga tense dasar secara berdampingan mencegah kebingungan saat menghadapi teks campuran SMP.',
          "Kunci menaklukkan soal tenses SMP adalah menjadi detektif penanda waktu (time signal): \"every day / always\" mengunci Simple Present, \"yesterday / last year / in 2020\" mengunci Simple Past, dan \"tomorrow / next week\" mengunci Simple Future!"
        ],
        poin: [
          'Simple Present: fakta & kebiasaan (every day, always, usually) → V1 / V1-s/es (bantu do/does).',
          'Simple Past: selesai di masa lalu (yesterday, last week, in 2021, two hours ago) → V2 (bantu did).',
          'Simple Future: rencana/prediksi mendatang (tomorrow, next month, soon) → will + V1 atau am/is/are going to + V1.'
        ],
        tabel: {
          headers: ['Tense', 'Positif (+)', 'Negatif (−)', 'Tanya (?)'],
          rows: [
            ['Simple Present', 'S + V1(s/es)', 'S + do/does not + V1', 'Do/Does + S + V1?'],
            ['Simple Past', 'S + V2', 'S + did not + V1', 'Did + S + V1?'],
            ['Simple Future', 'S + will + V1', 'S + won’t + V1', 'Will + S + V1?'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Strategi 3 Langkah Menentukan Verb pada Soal Tenses',
        isi: ['Jangan menebak dari bunyi semata; ikuti urutan analisis berikut.'],
        poin: [
          '1. Pindai TIME SIGNAL (yesterday → Past; usually → Present; tomorrow → Future).',
          '2. Cek jenis kalimat: positif (+), negatif (−), atau tanya (?).',
          '3. Cek apakah sudah ada kata bantu (do/does/did/will) → jika ada, verb wajib kembali V1!'
        ],
        rumus: [
          { label: 'Reset ke V1', teks: 'do / does / did / will / can / must  +  VERB 1 POLOS' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menganalisis Time Signal dan Kata Bantu Did',
        isi: ['Tentukan bentuk kata kerja tepat pada kalimat tanya lampau berikut.'],
        poin: ['Amati keberadaan "Did" di awal kalimat!'],
        contohAnalog: {
          tanya: 'Lengkapi kalimat: "Did Raka ___ (send) the science report last Friday?"',
          langkah: [
            'Penanda waktu "last Friday" menunjukkan Simple Past Tense.',
            'Kalimat berbentuk pertanyaan yang sudah memakai kata bantu "Did" di awal.',
            'Setelah "Did", kata kerja wajib kembali ke V1 ("send", bukan "sent").'
          ],
          hasil: 'send ("Did Raka send the science report last Friday?").',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Kesalahan Klasik Double Tense',
        isi: ['Menumpuk dua penanda tense dalam satu kalimat adalah jebakan tersering di ujian SMP.'],
        poin: [
          'Salah: "Did you went?", "Does she writes?", "Will he goes?" → Benar: "Did you go?", "Does she write?", "Will he go?".',
          'Untuk kalimat tanpa kata kerja aksi (adjektiva/lokasi), pakai to be (am/is/are; was/were; will be), BUKAN do/does/did.',
          "Cek juga apakah subjeknya tunggal atau jamak sebelum memilih am/is/are, was/were, atau V1 vs V1-s/es!"
        ],
      },
    ],
    ringkasCepat: [
      'Temukan time signal lebih dahulu: every day (Present), yesterday/ago (Past), tomorrow/next (Future).',
      'Kata kerja selalu kembali ke V1 polos setelah do, does, did, dan will.',
      'Kalimat nominal (tanpa verb aksi) memakai am/is/are (Present), was/were (Past), dan will be (Future).',
      "Selalu baca time signal dulu: Present (rutin/fakta: V1/V1-s), Past (lampau: V2 / did+V1), Future (akan datang: will+V1)."
    ],
  },

  'g1-bing-smp-comparison': {
    id: 'g1-bing-smp-comparison',
    mapel: 'bahasa-inggris',
    kelas: [7, 8],
    judul: 'Degrees of Comparison and Quantifiers',
    durasiMenit: 7,
    keywords: ['comparison', 'comparative', 'superlative', 'more than', 'the most', 'as as', 'much', 'many', 'quantifiers'],
    visual: {
      svg: svgComparisonStepsB220(),
      caption: 'Naiki tangga perbandingan: Positive (setara), Comparative (2 hal + than), dan Superlative (paling di antara ≥ 3 hal + the).',
      alt: 'Diagram tiga anak tangga perbandingan: Positive as tall as, Comparative taller than, dan Superlative the tallest',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Membandingkan Sifat dan Memilih Quantifier Tepat',
        isi: [
          'Degrees of Comparison memiliki tiga tingkatan untuk membandingkan kata sifat: Positive (setara: as...as), Comparative (lebih daripada: -er/more ... than), dan Superlative (paling di antara ≥ 3: the ...-est / the most ...).',
          'Quantifiers menyatakan banyaknya benda berdasarkan jenisnya: dapat dihitung (countable: many, a few) atau tidak dapat dihitung (uncountable: much, a little).',
          "Degrees of Comparison membantu kita membandingkan dua benda (Comparative: taller than / more interesting than) hingga memilih juara nomor satu dari tiga benda atau lebih (Superlative: the tallest / the most interesting)!"
        ],
        poin: [
          '1 suku kata: tall → taller → the tallest; big → bigger → the biggest; wide → wider → the widest.',
          '2 suku kata berakhiran -y: easy → easier → the easiest; busy → busier → the busiest.',
          '≥ 2 suku kata panjang: useful → more useful → the most useful; comfortable → more/the most comfortable.',
          'Irregular (tak beraturan): good → better → the best; bad → worse → the worst; little → less → the least; much/many → more → the most.'
        ],
        tabel: {
          headers: ['Quantifier', 'Jenis Benda', 'Arti', 'Contoh Benar'],
          rows: [
            ['many / a few', 'Countable jamak', 'banyak / sedikit', 'many books · a few chairs'],
            ['much / a little', 'Uncountable', 'banyak / sedikit', 'much water · a little sugar'],
            ['a lot of / some', 'Keduanya (fleksibel)', 'banyak / beberapa', 'a lot of friends · a lot of time'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Kata Kunci Cepat Penentu Comparative vs Superlative',
        isi: ['Cek apakah ada kata "than" atau "the / of all / in the ..." di sekitar titik-titik soal!'],
        poin: [
          'Ada kata "than" (membandingkan 2 objek) → Comparative (-er / more).',
          'Ada kata "the" / "among the three" / "in the class" / "of all" → Superlative (-est / most).'
        ],
        rumus: [
          { label: 'Comparative', teks: 'A + be + [adj-er / more adj] + than + B' },
          { label: 'Superlative', teks: 'A + be + THE + [adj-est / most adj] + (in/of ...)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Memilih Bentuk Superlative yang Tepat',
        isi: ['Hitung jumlah objek yang dibandingkan dan jumlah suku kata sifatnya.'],
        poin: ['Tiga jembatan (≥ 3) selalu mengarah ke Superlative.'],
        contohAnalog: {
          tanya: 'Lengkapi: "Among the three bridges in the town, the eastern bridge is the ___ (wide)."',
          langkah: [
            'Perhatikan jumlah objek: "three bridges" (3 benda) dan kata "the" → gunakan Superlative.',
            'Hitung suku kata "wide": 1 suku kata berakhiran -e.',
            'Tambahkan "-st" pada "wide" → "widest" ("the widest").'
          ],
          hasil: 'widest ("the widest").',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Menggabungkan "More" dengan "-er"!',
        isi: ['Bentuk ganda adalah kesalahan paling umum pada bab perbandingan.'],
        poin: [
          'Salah: "more faster", "the most tallest", "more better" → Benar: "faster", "the tallest", "better".',
          'Ingat: "money", "information", "homework", dan "advice" termasuk uncountable → pakai "much / a little", BUKAN "many".',
          "Hafalkan 3 bentuk tak beraturan (irregular) yang paling sering keluar: good → better → the best; bad → worse → the worst; far → farther/further → the farthest."
        ],
      },
    ],
    ringkasCepat: [
      'Positive (as + adj + as), Comparative (-er/more + than untuk 2 hal), Superlative (the + -est/most untuk ≥ 3 hal).',
      'Hafalkan irregular: good–better–best, bad–worse–worst, far–farther–farthest.',
      'Many/a few untuk countable jamak; much/a little untuk uncountable (water, money, information).',
      "1 suku kata tambah -er/-est (faster/the fastest); ≥ 2–3 suku kata panjang pakai more/the most; jangan pernah menggandakan keduanya!"
    ],
  },

  'g1-bing-smp-functional': {
    id: 'g1-bing-smp-functional',
    mapel: 'bahasa-inggris',
    kelas: [7, 8, 9],
    judul: 'Announcement, Invitation & Greeting Card',
    durasiMenit: 7,
    keywords: ['announcement', 'invitation', 'greeting card', 'purpose', 'receiver', 'sender', 'rsvp', 'congratulations'],
    visual: {
      svg: svgGrid4B220('Anatomi Cepat 3 Teks Fungsional Pendek SMP', [
        { head: 'ANNOUNCEMENT (Pengumuman)', line1: 'Tujuan: To inform / to announce', line2: 'Isi: Siapa sasaran, acara, waktu, kontak', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
        { head: 'INVITATION (Undangan)', line1: 'Tujuan: To invite someone to an event', line2: 'Wajib ada: Day/Date, Time, Venue, RSVP', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        { head: 'GREETING CARD (Kartu Ucapan)', line1: 'Tujuan: To congratulate / wish / sympathize', line2: 'Struktur: Receiver (Dear) → Body → Sender', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        { head: 'KUNCI MEMINDAI CEPAT', line1: 'Atas (To/Dear) = PENERIMA (Receiver)', line2: 'Bawah (Regards/From) = PENGIRIM (Sender)', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
      ]),
      caption: 'Kenali fungsi masing-masing teks fungsional dan posisi penerima (atas) vs pengirim (bawah) agar tidak terkecoh.',
      alt: 'Empat kartu menjelaskan tujuan dan struktur Announcement, Invitation, Greeting Card, serta posisi penerima dan pengirim',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Membedakan Tujuan & Rincian Teks Fungsional Pendek',
        isi: [
          'Teks fungsional pendek menyampaikan informasi praktis sehari-hari secara padat. Meski pendek, soal ujian sering menyelipkan jebakan pada tujuan teks (purpose), identitas pengirim/penerima, atau rincian RSVP.',
          'Greeting card tidak hanya untuk selamat ulang tahun/juara (congratulations), tetapi juga untuk doa kesembuhan (get well soon), simpati duka (condolence), atau terima kasih (thank-you card).',
          "Short functional texts (Announcement, Invitation, dan Greeting Card) adalah teks praktis kehidupan nyata: pengumuman menyampaikan info ke banyak orang, undangan mengajak hadir pada tanggal–jam–tempat tertentu, dan kartu ucapan menyampaikan selamat, simpati, atau doa hangat."
        ],
        poin: [
          'Announcement: ditujukan kepada khalayak ramai ("Attention all students!", "To all club members").',
          'Invitation: mengajak orang tertentu menghadiri kegiatan ("You are cordially invited to...", "Please come to...").',
          'Greeting card: mengekspresikan ucapan selamat, harapan baik, atau simpati kepada seseorang.'
        ],
        tabel: {
          headers: ['Ungkapan Kunci di Teks', 'Jenis Kartu / Teks', 'Tujuan (Purpose)'],
          rows: [
            ['Congratulations on winning...', 'Greeting Card (Achievement)', 'To congratulate someone on an achievement'],
            ['Wishing you a speedy recovery', 'Greeting Card (Get Well)', 'To wish someone to recover soon'],
            ['You are invited to attend...', 'Invitation Card', 'To invite the reader to an event'],
            ['Attention! The rehearsal is moved...', 'Announcement', 'To inform readers about a schedule change'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Teknik Scanning 4 Titik Tanpa Menerjemahkan Semua Kata',
        isi: ['Pindai empat informasi pokok ini sebelum membaca opsi jawaban.'],
        poin: [
          '1. Atas ("Dear/To") → siapa penerimanya?',
          '2. Kalimat inti → mengundang, mengumumkan, mengucapkan selamat, atau mendoakan?',
          '3. Rincian jadwal → Day/Date, Time, Place/Venue, Dress code, RSVP.',
          '4. Bawah ("Warm regards / Committee") → siapa pengirimnya?'
        ],
        rumus: [
          { label: 'Arti RSVP', teks: 'RSVP (Répondez s’il vous plaît) = Mohon konfirmasi kehadiran ke kontak tertera' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Tujuan Kartu Ucapan',
        isi: ['Analisis cuplikan kartu ucapan singkat dari Mira kepada Nadia berikut.'],
        poin: ['Cari frasa kunci harapan kesembuhan ("speedy recovery").'],
        contohAnalog: {
          tanya: 'Teks bertuliskan: "Dear Nadia, wishing you a speedy recovery so we can play badminton again. Warm hug, Mira." Apa tujuan Mira menulis kartu tersebut?',
          langkah: [
            'Kenali penerima: Nadia ("Dear Nadia") dan pengirim: Mira (di bagian bawah).',
            'Amati ungkapan inti: "wishing you a speedy recovery" (semoga lekas sembuh).',
            'Simpulkan tujuan: menyampaikan simpati dan mendoakan Nadia segera sembuh.'
          ],
          hasil: 'To express sympathy and wish Nadia a quick recovery (mendoakan Nadia lekas sembuh).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Hati-Hati Jebakan "Who wrote the text?" vs "To whom is it addressed?"',
        isi: ['Dua pertanyaan ini menanyakan dua orang yang BERLAWANAN!'],
        poin: [
          '"Who wrote / sent the card?" → cari nama di PALING BAWAH.',
          '"To whom is the card addressed / Who received it?" → cari nama setelah "Dear / To" di PALING ATAS.',
          "Perhatikan frasa tujuan teks: Announcement (\"to inform/announce...\"), Invitation (\"to invite someone to attend...\"), Greeting Card (\"to congratulate / to express sympathy / to wish...\")."
        ],
      },
    ],
    ringkasCepat: [
      'Announcement (to inform), Invitation (to invite), Greeting Card (to congratulate / wish / sympathize).',
      'Nama setelah "To/Dear" di atas adalah penerima; nama di paling bawah adalah pengirim.',
      'RSVP pada undangan meminta penerima mengonfirmasi apakah bisa hadir atau tidak.',
      "Baca cepat 5W pada pengumuman/undangan (What, Who, When, Where, RSVP) serta bedakan pengirim (bawah) vs penerima (atas)."
    ],
  },

  'g1-bing-smp-conjunction': {
    id: 'g1-bing-smp-conjunction',
    mapel: 'bahasa-inggris',
    kelas: [8, 9],
    judul: 'Conjunctions, Cause–Effect & Conditional Type 1',
    durasiMenit: 8,
    keywords: ['conjunction', 'because', 'because of', 'although', 'despite', 'so that', 'in order to', 'conditional type 1', 'if clause'],
    visual: {
      svg: svgCompareB220(
        'Penghubung + Klausa (S + V) vs + Frasa Benda / V1',
        {
          head: '+ KLAUSA LENGKAP (S + V)',
          bg: '#ece8ff',
          stroke: '#5840d6',
          accent: '#4b35c4',
          lines: [
            '• because + S + V (sebab)',
            '• although / even though + S + V',
            '• so that + S + can/will + V1 (tujuan)',
            '• If + S + V1(s), S + will + V1',
          ],
        },
        {
          head: '+ FRASA BENDA / V1 POLOS',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '• because of + Noun / V-ing',
            '• despite / in spite of + Noun / V-ing',
            '• in order to / to + V1 polos (tujuan)',
            '• Contoh: "in order to win the race"',
          ],
        },
        'Cek tepat DI BELAKANG titik-titik soal: ada Subjek+Verb, Frasa Benda, atau langsung Verb 1?',
      ),
      caption: 'Memeriksa bentuk kata tepat setelah bagian rumpang langsung menentukan kata penghubung yang benar.',
      alt: 'Perbandingan kata penghubung diikuti klausa lengkap melawan diikuti frasa benda atau Verb 1 polos',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menghubungkan Sebab–Akibat, Tujuan, Pertentangan, dan Pengandaian',
        isi: [
          'Conjunction (kata penghubung) merekatkan dua gagasan agar hubungan logisnya jelas: apakah itu sebab–akibat, tujuan, atau pertentangan. Memilih penghubung yang salah bukan hanya keliru tata bahasa, tetapi juga membalik makna kalimat.',
          'Sementara itu, Conditional Sentence Type 1 menyatakan kemungkinan nyata yang akan terjadi di masa depan apabila syarat pada klausa "If" terpenuhi.',
          "Conjunctions bekerja seperti jembatan logika antar gagasan: menghubungkan sebab–akibat (because / so / therefore), pertentangan (although / however / but), tujuan (in order to / so that), dan pengandaian nyata masa depan (Conditional Type 1)!"
        ],
        poin: [
          'Sebab–akibat: because (+ S+V), because of (+ Noun/V-ing), so / therefore (+ akibat).',
          'Tujuan: in order to / to (+ V1 polos), so that (+ S + can/will + V1).',
          'Pertentangan: although / even though (+ S+V), despite / in spite of (+ Noun/V-ing), but / however.',
          'Conditional Type 1: If + Simple Present, Subject + will/can/may + V1.'
        ],
        tabel: {
          headers: ['Hubungan Makna', 'Diikuti Klausa (S + V)', 'Diikuti Noun / V-ing / V1'],
          rows: [
            ['Sebab (Cause)', 'because it rained heavily', 'because of the heavy rain'],
            ['Pertentangan (Contrast)', 'although she was tired', 'despite her tiredness'],
            ['Tujuan (Purpose)', 'so that he can pass the test', 'in order to pass the test'],
            ['Syarat Nyata (Type 1)', 'If you study regularly, you will improve.', '—'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Uji Struktur Belakang Titik-Titik',
        isi: ['Gunakan uji struktur 2 langkah ini untuk menyelesaikan semua soal conjunction SMP.'],
        poin: [
          '1. Pahami hubungan maknanya dulu: sebab, tujuan, atau pertentangan?',
          '2. Lihat tepat di belakang titik-titik: ada Subjek + Kata Kerja (pakai because/although/so that), hanya Kata Benda (because of/despite), atau langsung V1 (in order to/to)?'
        ],
        rumus: [
          { label: 'Tujuan', teks: 'in order to + V1   ≠   so that + S + can/will + V1' },
          { label: 'Conditional Type 1', teks: 'If + S + V1(s/es), S + will / can + V1' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Memilih "In Order To" vs "So That"',
        isi: ['Analisis kata tepat setelah ruang kosong pada kalimat berikut.'],
        poin: ['Cari apakah ada subjek baru ("he") dan modal ("can") setelah bagian kosong.'],
        contohAnalog: {
          tanya: 'Pilih penghubung tepat: "Davin saves part of his allowance ___ he can buy a new compass." (in order to / so that)',
          langkah: [
            'Makna kalimat menyatakan TUJUAN menabung (agar bisa membeli kompas).',
            'Periksa bagian tepat setelah ruang kosong: "he can buy..." = klausa lengkap (Subjek "he" + modal "can" + V1 "buy").',
            'Karena "in order to" hanya boleh diikuti V1 langsung tanpa subjek, pilihan yang benar adalah "so that".'
          ],
          hasil: 'so that ("Davin saves part of his allowance so that he can buy a new compass.").',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Dua Larangan Keras pada Conjunction & If-Clause!',
        isi: ['Jangan pernah melakukan dua kekeliruan ini dalam bahasa Inggris baku.'],
        poin: [
          'Jangan menggandakan although + but dalam satu kalimat: salah "Although it rained, but they came." → benar "Although it rained, they came."',
          'Jangan menaruh "will" di dalam klausa "If" pada Type 1: salah "If it will rain, we will stay." → benar "If it rains, we will stay."',
          "Bedakan \"because + Klausa (S + V)\" dengan \"because of + Kata Benda (Noun Phrase)\": \"because it rained\" vs \"because of the rain\"!"
        ],
      },
    ],
    ringkasCepat: [
      'Because/Although/So that + Klausa (S+V); Because of/Despite + Noun/V-ing; In order to + V1.',
      'Jangan pernah menggabungkan "although" dan "but" dalam satu kalimat yang sama.',
      'Conditional Type 1: If + Simple Present (tanpa will!), S + will/can + V1.',
      "Because + S+V vs because of + Noun; jangan gabungkan although + but dalam satu kalimat."
    ],
  },
  // =========================================================================
  // C. PENDIDIKAN PANCASILA — 21 MODUL FOKUS (KELAS 1–9, 0 SEL KOSONG)
  // =========================================================================
  'g1-ppkn-1-aturan-rumah': {
    id: 'g1-ppkn-1-aturan-rumah',
    mapel: 'pendidikan-pancasila',
    kelas: [1, 2],
    judul: 'Aturan di Rumah, Budaya 5S (Salim), dan Sikap Santun',
    durasiMenit: 6,
    babRef: { mapel: 'pendidikan-pancasila', index: 6 },
    keywords: ['aturan rumah', 'aturan bermain', 'budaya 5s', 'salim', 'sopan santun', 'pamit', 'antre', 'disiplin'],
    visual: {
      svg: svgGrid4B220('Empat Aturan Emas di Rumah dan Saat Bermain', [
        { head: '1. PAMIT & SALIM', line1: 'Ucapkan salam & salim ke ayah/ibu', line2: 'Orang tua tenang tahu tujuan kita', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        { head: '2. RAPIKAN MAINAN', line1: 'Kembalikan ke kotak selesai main', line2: 'Rumah aman, tidak ada yang tersandung', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
        { head: '3. BERMAIN BERGILIRAN', line1: 'Antre perosotan / ayunan dengan sabar', line2: 'Tidak berebut & tidak curang', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        { head: '4. PATUHI JAM PULANG', line1: 'Pulang sebelum gelap / sesuai janji', line2: 'Cuci tangan & kaki setiba di rumah', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
      ]),
      caption: 'Aturan dan budaya 5S menjaga setiap anak tetap aman, ramah, dan disayang keluarga maupun teman.',
      alt: 'Empat kartu warna berisi aturan di rumah dan saat bermain: pamit dan salim, merapikan mainan, bermain bergiliran, dan patuh jam pulang',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Aturan dan Budaya 5S Membuat Semua Nyaman?',
        isi: [
          'Bayangkan permainan petak umpet atau perosotan tanpa aturan sama sekali: semua anak saling dorong, ada yang terjatuh, dan permainan langsung bubar. Aturan adalah kesepakatan bersama yang menjaga rumah tetap rapi dan permainan tetap adil.',
          'Selain mematuhi aturan di rumah—seperti bangun tepat waktu, merapikan sepatu di rak, dan meminta izin sebelum bermain—anak Indonesia membiasakan budaya 5S: Senyum, Sapa, Salam, Sopan, dan Santun. Mulai dari salim mencium tangan orang tua saat pamit, menyapa guru dengan ramah, antre tertib, berbicara lembut, hingga mengucap terima kasih setiap selesai dibantu.',
          "Bayangkan bermain sepak bola tanpa garis batas dan tanpa aturan—semua berebut bola sampai bertabrakan dan permainan tidak seru lagi! Aturan di rumah dan saat bermain justru dibuat supaya semua anggota keluarga merasa aman, barang mudah ditemukan kembali, dan permainan berlangsung adil."
        ],
        poin: [
          'Budaya 5S & salim: berpamitan dan salim kepada orang tua, menyapa guru serta teman dengan senyum hangat, dan berbicara sopan.',
          'Aturan bermain: mengantre dan bergiliran dengan sabar, menjaga keselamatan teman, serta tidak mengejek yang kalah.',
          'Aturan pulang: kembali sesuai waktu janji, merapikan mainan, mencuci tangan dan kaki, lalu mengucapkan terima kasih saat dibantu.'
        ],
        tabel: {
          headers: ['Situasi', 'Contoh Sikap 5S & Patuh Aturan', 'Manfaat Langsung'],
          rows: [
            ['Berangkat / pulang', 'Salim ke orang tua & menaruh sepatu di rak', 'Orang tua tenang dan rumah tetap rapi'],
            ['Bertemu guru & teman', 'Senyum, sapa ramah, dan ucapkan salam', 'Suasana sekolah akrab dan penuh hormat'],
            ['Taman bermain', 'Mengantre giliran naik perosotan dengan sabar', 'Tidak ada teman yang terdorong atau terjatuh'],
            ['Setelah dibantu', 'Berbicara lembut dan mengucap terima kasih', 'Teman dan keluarga merasa dihargai'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Tiga Pertanyaan Uji Sebelum Bertindak',
        isi: ['Setiap hendak melakukan sesuatu di rumah atau saat bermain, tanyakan 3 hal singkat ini pada diri sendiri.'],
        poin: [
          '1. Apakah ini aman bagiku dan bagi temanku?',
          '2. Apakah ini sesuai kesepakatan dengan orang tua?',
          '3. Apakah orang lain akan merasa nyaman dengan sikapku?'
        ],
        rumus: [
          { label: 'Prinsip tertib', teks: 'Patuh Aturan → Semua Aman + Nyaman + Permainan Berjalan Lancar' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menerapkan Aturan Saat Bermain Bersama',
        isi: ['Simak situasi antre permainan di taman kampung berikut.'],
        poin: ['Ingat manfaat bergiliran secara adil bagi semua teman.'],
        contohAnalog: {
          tanya: 'Di taman hanya ada satu ayunan, sedangkan ada tiga anak yang ingin memainkannya. Apa sikap yang paling adil sesuai aturan bermain?',
          langkah: [
            'Perhatikan jumlah ayunan (1) dan jumlah anak (3).',
            'Jika berebut, ayunan bisa rusak atau ada anak yang terpukul.',
            'Kesepakatan terbaik adalah mengantre dan bergiliran, misalnya setiap anak mendapat 10 ayunan lalu berganti.'
          ],
          hasil: 'Mengantre dengan sabar dan sepakat bermain secara bergiliran secara adil.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Hanya Patuh Saat Dilihat Orang Tua!',
        isi: ['Disiplin sejati berarti tetap menaati aturan meski sedang tidak diawasi.'],
        poin: [
          'Tetap mengembalikan mainan dan mematikan keran air walaupun ibu sedang di ruang lain.',
          'Jika tidak sengaja melanggar aturan, akui dengan jujur dan segera perbaiki.',
          "Aturan rumah bukan untuk membatasi kebebasan anak, melainkan melatih disiplin, keselamatan, dan kepedulian kepada seluruh penghuni rumah."
        ],
      },
    ],
    ringkasCepat: [
      'Aturan di rumah dan saat bermain dibuat agar semua orang merasa aman, adil, dan nyaman.',
      'Biasakan budaya 5S (Senyum, Sapa, Salam, Sopan, Santun) termasuk salim kepada orang tua dan guru.',
      'Antre bergiliran tanpa curang, rapikan mainan sendiri, dan patuhi aturan meski tidak diawasi.',
      "Aturan yang dipatuhi bersama menciptakan suasana rumah dan waktu bermain yang aman, tertib, dan menyenangkan."
    ],
  },

  'g1-ppkn-1-aku-istimewa': {
    id: 'g1-ppkn-1-aku-istimewa',
    mapel: 'pendidikan-pancasila',
    kelas: [1],
    judul: 'Mengenal Diri Sendiri dan Menghargai Perbedaan Teman',
    durasiMenit: 6,
    keywords: ['identitas diri', 'keberagaman teman', 'menghargai perbedaan', 'hobi', 'ciri fisik', 'tidak mengejek'],
    visual: {
      svg: svgCompareB220(
        'Setiap Anak Itu Unik & Istimewa — Perbedaan Memperkaya Pertemanan',
        {
          head: 'Beda Ciri & Kegemaran',
          bg: '#ece8ff',
          stroke: '#5840d6',
          accent: '#4b35c4',
          lines: [
            '• Rambut lurus vs rambut keriting',
            '• Gemar melukis vs gemar berlari',
            '• Asal suku & bahasa daerah beragam',
            '• Makanan kesukaan berbeda-beda',
          ],
        },
        {
          head: 'Sikap Sahabat yang Hebat',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '✓ Mengajak semua teman bermain',
            '✓ Memuji keahlian masing-masing',
            '✓ Tidak pernah mengejek fisik/nama',
            '✓ Saling membantu saat kesulitan',
          ],
        },
        'Seperti kotak pensil warna: gambar menjadi jauh lebih indah karena warnanya bermacam-macam!',
      ),
      caption: 'Mengenal kelebihan diri sendiri dan menghargai keunikan teman membuat kelas terasa hangat bagi semua.',
      alt: 'Perbandingan keberagaman ciri fisik dan hobi dengan sikap menghargai teman di sekolah',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Aku Istimewa, Temanku Juga Istimewa',
        isi: [
          'Coba lihat kotak pensil warna di mejamu: andaikan semua pensil warnanya cuma abu-abu, gambarmu tentu kurang ceria. Begitu juga teman-teman di kelas! Ada yang rambutnya ikal, ada yang berkacamata, ada yang jago berhitung, dan ada yang pandai bernyanyi.',
          'Mengenal identitas diri (nama lengkap, nama panggilan, alamat, anggota keluarga, dan hobi) melatih kita percaya diri sekaligus menghargai keistimewaan orang lain.',
          "Sama seperti sebuah orkestra yang merdu karena memadukan suara gitar, seruling, dan gendang yang berbeda, kelas kita menjadi hangat dan kuat karena setiap anak memiliki keunikan fisik, kegemaran, serta bakat yang saling melengkapi!"
        ],
        poin: [
          'Setiap anak memiliki kelebihan dan hal yang masih perlu dilatih — tidak ada yang lebih rendah.',
          'Perbedaan warna kulit, bentuk rambut, agama, bahasa ibu, dan hobi adalah anugerah Tuhan Yang Maha Esa.',
          'Teman yang saling menghargai dapat saling melengkapi dalam kerja kelompok.'
        ],
        tabel: {
          headers: ["Bentuk Perbedaan Teman", "Contoh di Kelas", "Sikap Menghargai yang Tepat"],
          rows: [
            ["Ciri fisik", "Tinggi–pendek, rambut lurus–keriting, warna kulit", "Tidak mengejek; berteman akrab tanpa membeda-bedakan"],
            ["Kegemaran / Hobi", "Suka menggambar, membaca, sepak bola, atau menyanyi", "Saling mendukung dan bergantian memilih permainan bersama"],
            ["Bakat & Kelebihan", "Cepat berhitung, rapi menulis, ramah menyapa", "Saling belajar dan bekerja sama dalam tugas kelompok"],
            ["Suku & Bahasa Daerah", "Jawa, Sunda, Minang, Bugis, Papua, dan lainnya", "Menghormati logat serta memakai Bahasa Indonesia saat bersama"],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Tiga Cara Menunjukkan Sikap Menghargai Teman',
        isi: ['Terapkan tiga kebiasaan sederhana ini di sekolah setiap hari.'],
        poin: [
          '1. Panggil teman dengan nama aslinya yang baik, bukan julukan ejekan.',
          '2. Dengarkan cerita teman tentang hobi atau makanan daerahnya dengan ramah.',
          '3. Ajak teman baru atau teman yang berbeda hobi ikut bermain bersama.'
        ],
        rumus: [
          { label: 'Semboyan persahabatan', teks: 'Berbeda Hobi & Ciri ≠ Bermusuhan  ·  Berbeda = Saling Melengkapi!' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menyikapi Perbedaan Hobi Saat Istirahat',
        isi: ['Lihat bagaimana Dito dan Edo tetap rukun meski kegemaran mereka berbeda.'],
        poin: ['Cari jalan tengah agar keduanya sama-sama senang.'],
        contohAnalog: {
          tanya: 'Dito suka menggambar hewan, sedangkan Edo lebih suka melipat kertas origami. Bagaimana sikap yang tepat agar keduanya tetap rukun?',
          langkah: [
            'Hargai kegemaran masing-masing tanpa mengejek pilihan teman.',
            'Mereka bisa duduk berdampingan sambil berkarya, atau saling bertukar ilmu (Dito mengajari gambar, Edo mengajari melipat perahu kertas).',
            'Keduanya justru memperoleh keterampilan baru bersama.'
          ],
          hasil: 'Tetap saling menghargai, duduk bersama membuat karya masing-masing, atau saling mengajari hobinya secara bergantian.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Tolak Ejekan & Pilih-Pilih Teman!',
        isi: ['Mengejek ciri fisik, logat daerah, atau pakaian teman bisa melukai hati dengan dalam.'],
        poin: [
          'Jika melihat teman diejek, hibur teman yang sedih dan beri tahu guru dengan tenang.',
          'Banggalah pada keunikan dirimu tanpa perlu merendahkan orang lain.',
          "Menganggap hobi atau penampilan sendiri paling hebat lalu mengucilkan teman yang berbeda melanggar semangat persatuan dan menyakiti perasaan teman."
        ],
      },
    ],
    ringkasCepat: [
      'Setiap anak punya identitas, ciri fisik, dan kegemaran unik yang patut disyukuri.',
      'Menghargai perbedaan berarti tidak mengejek dan tetap berteman akrab dengan siapa saja.',
      'Perbedaan bakat justru membuat kerja sama di kelas semakin lengkap dan seru.',
      "Menghargai perbedaan fisik, hobi, dan bakat teman tanpa mengejek adalah wujud nyata kasih sayang dan kerukunan."
    ],
  },

  'g1-ppkn-1-lambang-garuda': {
    id: 'g1-ppkn-1-lambang-garuda',
    mapel: 'pendidikan-pancasila',
    kelas: [1],
    judul: 'Mengenal Garuda Pancasila dan Bendera Merah Putih',
    durasiMenit: 6,
    keywords: ['garuda pancasila', 'bendera merah putih', 'lagu indonesia raya', 'lambang negara', 'sila pancasila', 'upacara'],
    visual: {
      svg: svgCompareB220(
        'Identitas Bangsa Indonesia yang Wajib Kita Kenal & Hormati',
        {
          head: 'Bendera Sang Merah Putih',
          bg: '#fdecec',
          stroke: '#c0392b',
          accent: '#c0392b',
          lines: [
            '• Warna MERAH di atas = BERANI',
            '• Warna PUTIH di bawah = SUCI',
            '• Dikibarkan saat upacara bendera',
            '• Hormat tegak & khidmat saat naik',
          ],
        },
        {
          head: 'Garuda Pancasila & Lagu Kebangsaan',
          bg: '#fff5d6',
          stroke: '#b07200',
          accent: '#b07200',
          lines: [
            '• Lambang negara: Garuda Pancasila',
            '• Pita kaki: Bhinneka Tunggal Ika',
            '• Lagu kebangsaan: Indonesia Raya',
            '• Pencipta lagu: W. R. Supratman',
          ],
        },
        'Saat upacara bendera: berdiri tegak, tidak bercanda, dan menyanyikan Indonesia Raya dengan penuh semangat!',
      ),
      caption: 'Bendera Merah Putih, Garuda Pancasila, dan lagu Indonesia Raya adalah jati diri pemersatu bangsa Indonesia.',
      alt: 'Perbandingan makna Bendera Merah Putih dan simbol Garuda Pancasila beserta lagu Indonesia Raya',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Tiga Simbol Kebanggaan Negara Indonesia',
        isi: [
          'Setiap hari Senin di halaman sekolah, kita melihat Bendera Merah Putih dikibarkan sambil menyanyikan lagu "Indonesia Raya", dan di atas papan tulis kelas terpasang burung Garuda Pancasila. Ketiganya adalah simbol pemersatu seluruh rakyat Indonesia dari Sabang sampai Merauke.',
          'Mengenal makna warna bendera dan lambang negara menumbuhkan rasa cinta tanah air sejak kelas 1 SD.',
          "Sesuai UU No. 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan, Garuda Pancasila berwarna kuning keemasan (melambangkan keagungan dan kejayaan) dengan kepala menoleh lurus ke kanan (kebajikan). Jumlah bulunya sengaja menyimpan tanggal kemerdekaan kita: 17 helai pada masing-masing sayap, 8 helai pada ekor, 19 helai pada pangkal ekor (bawah perisai), dan 45 helai di leher — jika digabung membentuk 17 Agustus 1945! Kedua kaki Garuda mencengkeram pita putih bertuliskan \"Bhinneka Tunggal Ika\" (dari Kitab Sutasoma karya Mpu Tantular) yang berarti berbeda-beda tetapi tetap satu jua."
        ],
        poin: [
          'Bendera negara: Sang Merah Putih — Merah melambangkan keberanian, Putih melambangkan kesucian dan ketulusan.',
          'Lambang negara: Garuda Pancasila — di dadanya terdapat perisai berisi 5 simbol sila Pancasila, dan kakinya mencengkeram pita "Bhinneka Tunggal Ika".',
          'Lagu kebangsaan: "Indonesia Raya" ciptaan Wage Rudolf (W. R.) Supratman.'
        ],
        tabel: {
          headers: ['Simbol Negara', 'Nama Resmi', 'Sikap Hormat Anak Indonesia'],
          rows: [
            ['Bendera', 'Sang Merah Putih', 'Menghormat tegak saat pengibaran, tidak mencoret bendera'],
            ['Lambang', 'Garuda Pancasila', 'Merawat gambar di dinding kelas dan mengamalkan 5 silanya'],
            ['Lagu Kebangsaan', 'Indonesia Raya', 'Berdiri tegak dan menyanyi khidmat tanpa bergurau'],
            ['Bahasa Persatuan', 'Bahasa Indonesia', 'Berbahasa santun dan jelas kepada siapa saja'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Mengingat Arti Warna & Sikap Upacara',
        isi: ['Ingat posisi warna bendera agar tidak pernah terbalik saat menggambar!'],
        poin: [
          'Atas = Merah (Berani) · Bawah = Putih (Suci).',
          'Jumlah sila Pancasila ada 5, tersusun dari Bintang (1), Rantai (2), Beringin (3), Banteng (4), sampai Padi dan Kapas (5).',
          "Perhatikan perisai di dada Garuda: terdapat 5 lambang sila Pancasila — Bintang (Sila 1: Ketuhanan), Rantai Emas bermata persegi & bulat (Sila 2: Kemanusiaan), Pohon Beringin berakar gantung (Sila 3: Persatuan), Kepala Banteng (Sila 4: Musyawarah/Kerakyatan), serta Padi dan Kapas (Sila 5: Pangan & Sandang untuk Keadilan Sosial)."
        ],
        tabel: {
          headers: ["Bagian Garuda / Perisai", "Detail Resmi (UU No. 24 Tahun 2009)", "Makna Sederhana untuk Anak"],
          rows: [
            ["Bulu Sayap & Ekor", "17 helai tiap sayap · 8 helai ekor", "Tanggal 17 dan Bulan 8 (Agustus)"],
            ["Bulu Pangkal Ekor & Leher", "19 helai pangkal ekor · 45 helai leher", "Tahun 1945 → 17 Agustus 1945"],
            ["Pita \"Bhinneka Tunggal Ika\"", "Dicengkeram kedua kaki Garuda", "Berbeda-beda suku/agama tetapi tetap satu jua"],
            ["5 Lambang Perisai", "Bintang · Rantai · Beringin · Banteng · Padi & Kapas", "Pedoman 5 sila Pancasila dalam satu kesatuan"],
          ],
        },
        rumus: [
          { label: 'Bendera Indonesia', teks: 'MERAH (Atas = Berani)  /  PUTIH (Bawah = Suci)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Sikap Khidmat Saat Upacara Bendera',
        isi: ['Amati situasi saat lagu Indonesia Raya mulai berkumandang di lapangan sekolah.'],
        poin: ['Tunjukkan rasa hormat melalui sikap tubuh dan suara yang tertib.'],
        contohAnalog: {
          tanya: 'Ketika Bendera Merah Putih sedang dikibarkan dan lagu "Indonesia Raya" dinyanyikan, teman di sebelahmu mengajak bercanda. Apa yang seharusnya kamu lakukan?',
          langkah: [
            "Ingat bahwa bendera Sang Merah Putih, lambang Garuda Pancasila, dan lagu \"Indonesia Raya\" adalah simbol resmi negara yang dilindungi UU No. 24 Tahun 2009.",
            "Saat pengibaran bendera berlangsung, jangan ikut tertawa, berbicara, atau bermain-main dengan teman.",
            "Tetap berdiri tegak, pandangan ke bendera, dan memberi hormat dengan khidmat sampai lagu selesai.",
            "Setelah barisan dibubarkan, baru ingatkan teman dengan kata-kata sopan agar tetap tertib di upacara berikutnya."
          ],
          hasil: 'Tetap berdiri tegak memberi hormat dengan khidmat dan mengingatkan teman secara tenang setelah upacara selesai.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Menggambar Bendera Terbalik!',
        isi: ['Perhatikan warna bagian atas dan bawah saat mewarnai bendera di buku gambar.'],
        poin: [
          'Bendera Indonesia selalu MERAH di atas dan PUTIH di bawah (jika putih di atas dan merah di bawah, itu bendera Polandia!).',
          'Pencipta lagu "Indonesia Raya" adalah W. R. Supratman (bukan pencipta lagu anak lainnya).',
          "Jangan tertukar jumlah bulu Garuda: 17 pada tiap sayap, 8 pada ekor, 19 pada pangkal ekor (bawah perisai), dan 45 pada leher (17–8–1945)."
        ],
      },
    ],
    ringkasCepat: [
      'Bendera negara kita adalah Sang Merah Putih: Merah (atas) = berani, Putih (bawah) = suci.',
      'Lambang negara kita adalah Garuda Pancasila dengan pita "Bhinneka Tunggal Ika".',
      'Lagu kebangsaan "Indonesia Raya" diciptakan oleh W. R. Supratman dan dinyanyikan dengan sikap tegak khidmat.',
      "Sesuai UU No. 24 Tahun 2009, jumlah bulu Garuda (17 sayap, 8 ekor, 19 pangkal ekor, 45 leher) melambangkan 17 Agustus 1945, dan perisainya memuat 5 lambang sila Pancasila."
    ],
  },

  'g1-ppkn-2-aturan-sekolah': {
    id: 'g1-ppkn-2-aturan-sekolah',
    mapel: 'pendidikan-pancasila',
    kelas: [2],
    judul: 'Mematuhi Aturan di Sekolah dan Kebersihan Bersama',
    durasiMenit: 6,
    keywords: ['tata tertib sekolah', 'piket kelas', 'seragam', 'kebersihan sekolah', 'disiplin belajar', 'perpustakaan'],
    visual: {
      svg: svgFlowB220(
        'Alur Hari Sekolah yang Tertib & Nyaman',
        [
          { head: 'Datang Tepat', line1: 'Tiba sebelum bel,', line2: 'seragam rapi & salam', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
          { head: 'Piket & Belajar', line1: 'Papan bersih, simak', line2: 'guru & angkat tangan', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
          { head: 'Istirahat Rapi', line1: 'Antre di kantin,', line2: 'buang sampah di tong', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
          { head: 'Pulang Tertib', line1: 'Kursi dirapikan,', line2: 'tidak corat-coret', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
        ],
        'Sekolah bersih & tertib adalah tanggung jawab SELURUH warga sekolah, bukan hanya petugas kebersihan!',
      ),
      caption: 'Tata tertib sekolah membantu setiap siswa belajar dengan fokus di lingkungan yang bersih dan aman.',
      alt: 'Diagram 4 tahap rutinitas tertib sekolah dari datang tepat waktu hingga pulang rapi',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Tata Tertib Sekolah dan Tanggung Jawab Piket Kelas',
        isi: [
          'Sekolah adalah rumah kedua tempat puluhan hingga ratusan anak belajar bersama setiap hari. Tanpa tata tertib sekolah—seperti jadwal masuk, aturan seragam, jadwal piket, dan aturan tenang di perpustakaan—suasana belajar akan gaduh dan kotor.',
          'Jadwal piket kelas melatih kita membagi tugas secara adil: ada yang menyapu lantai, menghapus papan tulis, merapikan buku sudut baca, dan mengosongkan tempat sampah.',
          "Bayangkan sekolah seperti rumah kedua yang dihuni ratusan siswa dan guru. Jika setiap anak membuang satu bungkus jajanan sembarangan saja, halaman langsung penuh ratusan sampah! Sebaliknya, jika semua anak tertib antre, memakai seragam rapi, dan melaksanakan piket, belajar jadi nyaman dan sehat."
        ],
        poin: [
          'Datang tepat waktu sebelum bel masuk berbunyi agar tidak mengganggu pelajaran yang sudah dimulai.',
          'Angkat tangan dan tunggu dipersilakan guru sebelum berbicara atau bertanya di kelas.',
          'Jaga fasilitas bersama: tidak mencoret meja/dinding, mengembalikan buku perpustakaan tepat waktu, dan membuang sampah pada tempatnya.'
        ],
        tabel: {
          headers: ['Ruang Sekolah', 'Aturan Utama', 'Akibat Jika Dilanggar'],
          rows: [
            ['Ruang Kelas', 'Menyimak penjelasan, melaksanakan piket', 'Kelas kotor dan teman sulit berkonsentrasi'],
            ['Perpustakaan', 'Berbicara pelan, kembalikan buku ke raknya', 'Mengganggu pembaca lain dan buku terselip'],
            ['Kantin', 'Mengantre tertib dan buang bungkus ke tong', 'Desak-desakan dan mengundang lalat/semut'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Cara Melaksanakan Piket Kelas yang Adil dan Cepat',
        isi: ['Piket selesai dalam 5 menit jika semua anggota regu bekerja bersama sesuai bagiannya.'],
        poin: [
          '1. Bagi tugas merata (menyapu, mengelap papan, merapikan meja, membuang sampah).',
          '2. Datang 10 menit lebih awal pada hari giliran piketmu.',
          '3. Periksa kembali kerapian kelas sebelum bel masuk berbunyi.'
        ],
        rumus: [
          { label: 'Prinsip piket', teks: 'Tugas Dibagi Rata + Kerjakan Bersama → Kelas Bersih, Belajar Nyaman!' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Sikap Bertanggung Jawab di Hari Piket',
        isi: ['Perhatikan apa yang sebaiknya dilakukan jika melihat kelas masih berdebu saat giliran piket.'],
        poin: ['Mulailah langsung mengambil peran tanpa saling menunggu.'],
        contohAnalog: {
          tanya: 'Hari Rabu adalah jadwal piket kelompok Rara, tetapi baru Rara dan Toni yang tiba di kelas sementara lantai masih penuh potongan kertas. Apa tindakan terbaik mereka?',
          langkah: [
            'Ingat tanggung jawab regu piket untuk menjaga kebersihan kelas.',
            'Rara dan Toni langsung membagi tugas—satu menyapu dan satu lagi mengambil pengki serta membuang sampah ke tong.',
            'Saat teman seregu lainnya datang, mereka melanjutkan merapikan papan tulis dan meja.'
          ],
          hasil: 'Langsung mulai berbagi tugas menyapu dan membuang sampah bersama tanpa saling menyalahkan.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Menganggap Kebersihan Hanya Tugas Penjaga Sekolah!',
        isi: ['Menjaga kelas tetap bersih adalah kewajiban semua siswa, guru, dan warga sekolah.'],
        poin: [
          'Membuang bungkus jajanan ke laci meja membuat kelas bau dan mengundang serangga.',
          'Jika melihat sampah jatuh di lorong, langsung pungut dan masukkan ke tempat sampah terdekat.',
          "Tata tertib sekolah berlaku di SEMUA area sekolah—termasuk perpustakaan (tenang), kantin (antre rapi), dan toilet (siram bersih setelah digunakan), bukan hanya di dalam ruang kelas!"
        ],
      },
    ],
    ringkasCepat: [
      'Tata tertib sekolah meliputi datang tepat waktu, berseragam rapi, menjaga ketenangan belajar, dan merawat fasilitas.',
      'Piket kelas dijalankan bersama secara adil agar kelas selalu bersih dan sehat.',
      'Kebersihan sekolah adalah tanggung jawab seluruh warga sekolah.',
      "Mematuhi tata tertib kelas, kantin, perpustakaan, dan jadwal piket melatih tanggung jawab sejak dini."
    ],
  },

  'g1-ppkn-2-rukun-kerjasama': {
    id: 'g1-ppkn-2-rukun-kerjasama',
    mapel: 'pendidikan-pancasila',
    kelas: [2],
    judul: 'Hidup Rukun dan Kerja Sama di Rumah dan Lingkungan',
    durasiMenit: 6,
    keywords: ['hidup rukun', 'kerja sama', 'berbagi', 'tolong menolong', 'tetangga', 'damai', 'keluarga'],
    visual: {
      svg: svgCompareB220(
        'Bekerja Sendiri vs Bekerja Sama dengan Rukun',
        {
          head: 'Bekerja Sendiri / Bertengkar',
          bg: '#fdecec',
          stroke: '#c0392b',
          accent: '#c0392b',
          lines: [
            '• Pekerjaan berat terasa lama sekali',
            '• Badan cepat lelah dan kesal',
            '• Suasana rumah & kelas jadi tegang',
            '• Teman menjauh karena egois',
          ],
        },
        {
          head: 'Hidup Rukun & Kerja Sama',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '✓ Pekerjaan berat terasa ringan',
            '✓ Selesai jauh lebih cepat & rapi',
            '✓ Hati tenang, suasana akrab ceria',
            '✓ Persaudaraan & tetangga makin erat',
          ],
        },
        'Pepatah Nusantara: "Berat sama dipikul, ringan sama dijinjing" — kerja sama selalu mempercepat kebaikan!',
      ),
      caption: 'Hidup rukun dan kerja sama mengubah tugas berat menjadi ringan sekaligus mempererat kasih sayang.',
      alt: 'Perbandingan suasana bekerja sendiri melawan hidup rukun dan bekerja sama',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Makna Hidup Rukun di Keluarga, Sekolah, dan Lingkungan Tetangga',
        isi: [
          'Hidup rukun berarti hidup berdampingan dengan damai, saling menyayangi, mau berbagi, dan tidak mudah bertengkar. Ketika suasana rukun terjaga, kerja sama di rumah maupun di lingkungan sekitar berjalan penuh senyum.',
          'Anak kelas 2 SD sudah bisa membantu banyak hal sesuai kemampuannya: membantu ibu melipat handuk, menyiram tanaman bersama ayah, berbagi mainan dengan adik, dan menyapa tetangga dengan ramah.',
          "Cobalah mematahkan sebatang lidi—sangat mudah patah! Sekarang gabungkan seratus lidi menjadi sapu lidi yang diikat kuat—sangat kokoh dan sanggup menyapu halaman luas dengan cepat. Itulah gambaran nyata kekuatan hidup rukun dan kerja sama!"
        ],
        poin: [
          'Rukun di rumah: menyayangi adik, menghormati kakak dan orang tua, membantu pekerjaan ringan.',
          'Rukun di sekolah: meminjamkan alat tulis jika teman lupa membawa, bekerja sama saat tugas kelompok.',
          'Rukun di masyarakat: ikut membersihkan halaman sekitar rumah, menyapa tetangga, tidak membuat keributan di jam istirahat warga.'
        ],
        tabel: {
          headers: ["Lingkungan", "Contoh Hidup Rukun & Kerja Sama", "Manfaat yang Dirasakan"],
          rows: [
            ["Keluarga (Rumah)", "Membantu menyapu, merapikan meja makan, berbagi mainan dengan adik", "Pekerjaan cepat selesai dan suasana rumah hangat"],
            ["Sekolah", "Piket membersihkan kelas, diskusi kelompok adil, menolong teman jatuh", "Kelas bersih, belajar kompak, punya banyak sahabat"],
            ["Tetangga / Masyarakat", "Kerja bakti membersihkan selokan, menjenguk tetangga sakit", "Lingkungan sehat, bebas banjir, warga saling menjaga"],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Kunci Kerja Sama yang Baik vs yang Keliru',
        isi: ['Tidak semua bentuk "kerja sama" itu baik—pastikan tujuannya benar dan jujur!'],
        poin: [
          'Kerja sama BAIK (✓): membersihkan taman, mendekorasi kelas, mengangkat meja bersama, diskusi kelompok.',
          'Kerja sama KELIRU (✗): menyontek jawaban saat ulangan atau bersekongkol menyembunyikan kesalahan!'
        ],
        rumus: [
          { label: 'Uji kerja sama', teks: 'Tujuan Baik + Semua Ikut Berperan + Jujur = Kerja Sama Terpuji!' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Kerja Sama Keluarga di Akhir Pekan',
        isi: ['Lihat bagaimana satu keluarga menyelesaikan kerja bakti rumah dengan cepat.'],
        poin: ['Sesuaikan pembagian tugas dengan usia dan tenaga masing-masing anggota keluarga.'],
        contohAnalog: {
          tanya: 'Pada Minggu pagi, keluarga Bima ingin membersihkan halaman rumah yang penuh daun gugur. Bagaimana cara pembagian kerja sama yang sesuai untuk anak kelas 2 SD?',
          langkah: [
            'Ayah dan ibu menangani tugas berat seperti memangkas dahan tinggi dan mengangkat karung sampah besar.',
            'Bima mengambil tugas yang aman dan sesuai tenaganya, misalnya menyapu daun kering di teras dan menyiram pot bunga.',
            'Semua ikut bergerak sehingga halaman cepat bersih dan tetap aman.'
          ],
          hasil: 'Membagi tugas sesuai kemampuan—Bima menyapu daun kering atau menyiram tanaman sementara orang tua mengerjakan bagian yang lebih berat.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Hati-Hati Jebakan Soal: Menyontek Bukan Kerja Sama!',
        isi: ['Soal ujian PPKn sering menguji apakah siswa bisa membedakan kerja sama terpuji dan kecurangan.'],
        poin: [
          'Memberi contekan saat ulangan BUKAN sikap tolong-menolong maupun kerja sama, melainkan perbuatan tidak jujur.',
          'Cara menolong teman yang kesulitan belajar adalah belajar bersama SEBELUM ulangan tiba.',
          "Membiarkan satu teman mengerjakan seluruh tugas kelompok sementara anggota lain hanya mengobrol BUKAN kerja sama yang adil—setiap anggota wajib mengambil bagian tugas!"
        ],
      },
    ],
    ringkasCepat: [
      'Hidup rukun berarti hidup damai, saling menyayangi, berbagi, dan menghormati sesama.',
      'Kerja sama membuat pekerjaan berat menjadi ringan, cepat selesai, dan mempererat persatuan.',
      'Kerja sama hanya dilakukan dalam kebaikan—menyontek saat ulangan bukan kerja sama.',
      "Kerja sama seperti sapu lidi yang terikat kuat: pekerjaan berat terasa ringan, cepat selesai, dan mempererat persahabatan."
    ],
  },

  // --- PECAHAN ppkn-0: Lambang Garuda | Penerapan Sila 1–5 ---
  'ppkn-0a-lambang-garuda': {
    id: 'ppkn-0a-lambang-garuda',
    mapel: 'pendidikan-pancasila',
    kelas: [2, 3, 4, 5, 6],
    judul: 'Lambang dan Simbol Perisai Garuda Pancasila',
    durasiMenit: 7,
    babRef: { mapel: 'pendidikan-pancasila', index: 0 },
    keywords: ['perisai garuda', 'bintang', 'rantai', 'pohon beringin', 'kepala banteng', 'padi kapas', 'bulu garuda', 'lambang pancasila'],
    visual: {
      svg: svgGarudaShieldB220(),
      caption: 'Kelima simbol tersusun pada perisai Garuda: Bintang di tengah, lalu berputar berlawanan arah jarum jam dari Rantai (kanan bawah) ke Padi-Kapas (kiri bawah).',
      alt: 'Diagram perisai Garuda Pancasila menampilkan posisi dan makna simbol Sila 1 Bintang, Sila 2 Rantai, Sila 3 Pohon Beringin, Sila 4 Kepala Banteng, dan Sila 5 Padi dan Kapas',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Makna Tersembunyi pada Perisai dan Jumlah Bulu Garuda',
        isi: [
          'Garuda Pancasila dirancang bukan sekadar hiasan dinding, melainkan buku sejarah dan pedoman nilai bangsa yang diringkas dalam satu lambang! Di dada burung Garuda tergantung perisai yang melambangkan perjuangan dan perlindungan diri untuk mencapai tujuan bangsa.',
          'Garis hitam tebal melintang di tengah perisai melambangkan garis Khatulistiwa yang melintasi Kepulauan Indonesia, sedangkan jumlah helai bulunya mengabadikan tanggal Proklamasi Kemerdekaan Indonesia: 17 Agustus 1945.',
          "Ketentuan resmi Lambang Negara diatur dalam UU No. 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan (Bab V Pasal 46–57). Burung Garuda berwarna kuning keemasan melambangkan keagungan dan kejayaan bangsa, kepalanya menoleh lurus ke kanan melambangkan kebajikan, dan kedua kakinya mencengkeram erat pita putih bertuliskan semboyan \"Bhinneka Tunggal Ika\" (kutipan Kitab Sutasoma karya Mpu Tantular) yang bermakna berbeda-beda tetapi tetap satu jua."
        ],
        poin: [
          'Sila 1 — Bintang Emas berlatar hitam: cahaya kerohanian dari Tuhan Yang Maha Esa bagi seluruh manusia.',
          'Sila 2 — Rantai Emas (mata persegi = laki-laki, mata bulat = perempuan): ikatan kemanusiaan yang saling membutuhkan dan setara.',
          'Sila 3 — Pohon Beringin berakar gantung: negara Indonesia tempat berteduh bersama dengan beragam suku/budaya yang bersatu.',
          'Sila 4 — Kepala Banteng: hewan sosial yang gemar berkumpul—melambangkan musyawarah mengambil keputusan bersama.',
          'Sila 5 — Padi dan Kapas: pangan (padi) dan sandang (kapas) sebagai syarat utama kemakmuran dan keadilan sosial tanpa membeda-bedakan.'
        ],
        tabel: {
          headers: ['Bagian Bulu Garuda', 'Jumlah Helai', 'Makna Tanggal Proklamasi'],
          rows: [
            ['Masing-masing sayap', '17 helai', 'Tanggal 17'],
            ['Ekor', '8 helai', 'Bulan ke-8 (Agustus)'],
            ['Pangkal ekor (bawah perisai)', '19 helai', 'Angka tahun 19..'],
            ['Leher', '45 helai', 'Angka tahun ..45 → 17 Agustus 1945!'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Trik Cepat Mengingat Urutan 5 Simbol Tanpa Tertukar',
        isi: ['Hafalkan jembatan keledai singkat 5 kata berurutan dari Sila 1 sampai Sila 5!'],
        poin: [
          '1. Bin-tang (Tuhan di langit) · 2. Ran-tai (manusia saling bergandengan) · 3. Be-ri-ngin (pohon pemersatu) · 4. Ban-teng (kumpul bermusyawarah) · 5. Pa-di & Ka-pas (makan & pakaian adil makmur).',
          "Selain urutan simbolnya, perhatikan pula warna dasar 5 ruang perisai sesuai UU No. 24 Tahun 2009: ruang tengah Bintang berlatar HITAM (warna alam/keabadian), Rantai & Kepala Banteng berlatar MERAH (keberanian), sedangkan Pohon Beringin & Padi–Kapas berlatar PUTIH (kesucian dan kebenaran)."
        ],
        tabel: {
          headers: ["Sila", "Lambang Perisai & Warna Latar", "Makna Filosofis (UU No. 24 Tahun 2009)"],
          rows: [
            ["Sila 1", "Bintang bersudut lima (emas, latar hitam)", "Cahaya kerohanian dari Tuhan Yang Maha Esa bagi seluruh rakyat"],
            ["Sila 2", "Rantai emas (persegi & bulat, latar merah)", "Mata persegi (laki-laki) & bulat (perempuan) saling terkait erat dalam kemanusiaan"],
            ["Sila 3", "Pohon Beringin berakar gantung (latar putih)", "Tempat berteduh seluruh bangsa Indonesia dengan keragaman suku & budaya yang menyatu"],
            ["Sila 4", "Kepala Banteng (hitam, latar merah)", "Hewan sosial yang suka berkumpul — melambangkan musyawarah untuk mufakat"],
            ["Sila 5", "Padi dan Kapas (latar putih)", "Pangan (padi) dan sandang (kapas) sebagai syarat utama keadilan & kemakmuran bersama"],
          ],
        },
        rumus: [
          { label: 'Bulu Proklamasi', teks: 'Sayap 17 · Ekor 8 · Pangkal Ekor 19 · Leher 45 → 17–08–1945' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengaitkan Bentuk Simbol dengan Filosofinya',
        isi: ['Analisis makna dua bentuk mata rantai pada lambang Sila ke-2 berikut.'],
        poin: ['Ingat: mata rantai Sila ke-2 tidak semuanya bulat—ada persegi dan lingkaran yang saling bertaut!'],
        contohAnalog: {
          tanya: 'Mengapa simbol Rantai Emas pada Sila ke-2 Pancasila tersusun dari mata rantai berbentuk persegi dan lingkaran yang saling menyambung tidak terputus?',
          langkah: [
            "Identifikasi dua bentuk mata rantai emas pada perisai Sila ke-2 sesuai UU No. 24 Tahun 2009: persegi dan lingkaran.",
            "Mata rantai berbentuk persegi melambangkan laki-laki, sedangkan mata rantai berbentuk lingkaran melambangkan perempuan.",
            "Keduanya dirangkai berselang-seling tanpa putus membentuk lingkaran tertutup sebagai simbol bahwa manusia saling membutuhkan, setara, dan harus tolong-menolong.",
            "Simpulkan nilainya: kesatuan tersebut mencerminkan Sila ke-2, \"Kemanusiaan yang adil dan beradab\"."
          ],
          hasil: 'Melambangkan laki-laki (persegi) dan perempuan (lingkaran) yang saling membutuhkan serta bersatu dalam kemanusiaan yang adil dan beradab.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Dua Detail yang Paling Sering Tertukar di Soal Ujian',
        isi: ['Periksa dua bagian ini dengan cermat!'],
        poin: [
          'Kepala burung Garuda menoleh ke KANAN (dari sudut pandang burung Garuda itu sendiri, yaitu ke kiri kita saat melihat gambar), melambangkan kebajikan dan kebenaran.',
          'Jangan tertukar jumlah bulu pangkal ekor (19) dengan bulu leher (45)!',
          "Semboyan pada pita putih yang dicengkeram Garuda adalah \"Bhinneka Tunggal Ika\" (bukan \"Tut Wuri Handayani\", yang merupakan semboyan pendidikan), dan dasar hukum resminya adalah UU No. 24 Tahun 2009."
        ],
      },
    ],
    ringkasCepat: [
      'Lima simbol perisai: 1 Bintang, 2 Rantai, 3 Pohon Beringin, 4 Kepala Banteng, 5 Padi dan Kapas.',
      'Jumlah bulu Garuda melambangkan 17–8–1945 (sayap 17, ekor 8, pangkal ekor 19, leher 45).',
      'Garis hitam tebal di tengah perisai melambangkan garis Khatulistiwa.',
      "Sesuai UU No. 24 Tahun 2009, warna emas Garuda melambangkan keagungan, kepala menoleh ke kanan melambangkan kebajikan, dan pita \"Bhinneka Tunggal Ika\" berarti berbeda-beda tetapi tetap satu jua."
    ],
  },

  'ppkn-0b-penerapan-sila': {
    id: 'ppkn-0b-penerapan-sila',
    mapel: 'pendidikan-pancasila',
    kelas: [2, 3, 4, 5, 6],
    judul: 'Penerapan Nilai Sila 1–5 Pancasila dalam Kehidupan Sehari-hari',
    durasiMenit: 7,
    babRef: { mapel: 'pendidikan-pancasila', index: 0 },
    keywords: ['penerapan pancasila', 'pengamalan sila', 'sila pertama', 'sila kedua', 'sila ketiga', 'sila keempat', 'sila kelima'],
    visual: {
      svg: svgFlowB220(
        'Cara Menentukan Nomor Sila dari Cerita Kasus Sehari-hari',
        [
          { head: 'Sila 1 & 2', line1: '1: Ibadah/agama', line2: '2: Empati/menolong', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
          { head: 'Sila 3', line1: 'Persatuan, cinta', line2: 'budaya & produk RI', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
          { head: 'Sila 4', line1: 'Musyawarah, rapat', line2: '& hargai pendapat', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
          { head: 'Sila 5', line1: 'Adil, hemat, kerja', line2: 'keras, hargai karya', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        ],
        'Temukan KATA KUNCI tindakan utama di dalam cerita untuk langsung mengunci nomor silanya!',
      ),
      caption: 'Setiap sila Pancasila punya fokus tindakan khas sehingga mudah dikenali dalam soal cerita sehari-hari.',
      alt: 'Diagram 4 kelompok kata kunci pengamalan Sila 1 sampai Sila 5 Pancasila',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menghidupkan Kelima Sila di Rumah, Sekolah, dan Masyarakat',
        isi: [
          'Pancasila bukan hanya untuk dihafal saat upacara bendera, melainkan pedoman sikap nyata setiap hari. Satu tindakan kecil—seperti memberi kesempatan teman beribadah, menjenguk teman sakit, atau menabung uang saku—sudah merupakan pengamalan Pancasila!',
          'Agar tidak pernah tertukar antara Sila 2 dan Sila 5 (yang paling sering membingungkan), kenali kata kunci inti tiap sila pada tabel di bawah ini.',
          "Bayangkan kelima sila Pancasila seperti lima jari tangan yang bekerja bersama: ibu jari hingga kelingking saling menopang saat kamu memegang pensil. Di kehidupan nyata, setiap lambang perisai Garuda mengingatkan aksi konkretnya — Bintang (ibadah & toleransi agama), Rantai (empati sesama), Beringin (persatuan bangsa), Banteng (musyawarah), serta Padi & Kapas (adil & hidup hemat)."
        ],
        poin: [
          'Sila 1 (Ketuhanan): rajin beribadah, berdoa sebelum belajar, toleransi antarumat beragama, tidak mengganggu ibadah teman.',
          'Sila 2 (Kemanusiaan): menjenguk teman sakit, membantu korban bencana, bersikap sopan dan tidak membeda-bedakan derajat manusia.',
          'Sila 3 (Persatuan): ikut upacara khidmat, mencintai produk dalam negeri, menjaga kerukunan antarsuku, gotong royong demi kesatuan.',
          'Sila 4 (Kerakyatan): memilih ketua kelas secara musyawarah/voting, menerima keputusan bersama dengan lapang dada, tidak memaksakan kehendak.',
          'Sila 5 (Keadilan Sosial): bersikap adil kepada sesama, hidup hemat & suka menabung, menghargai hasil karya orang lain, menjaga fasilitas umum.'
        ],
        tabel: {
          headers: ['Sila', 'Kata Kunci Utama', 'Contoh Nyata di Sekolah'],
          rows: [
            ['Sila 1', 'Doa, ibadah, syukur, toleransi agama', 'Memberi waktu teman melaksanakan ibadah dengan tenang'],
            ['Sila 2', 'Empati, santun, tolong-menolong, HAM', 'Menggalang bantuan buku bagi siswa terdampak banjir'],
            ['Sila 3', 'Persatuan, cinta tanah air, kerukunan', 'Memakai batik buatan perajin lokal dengan bangga'],
            ['Sila 4', 'Musyawarah, pendapat, keputusan bersama', 'Berdiskusi menentukan jadwal piket dan menghormati hasilnya'],
            ['Sila 5', 'Adil, hemat, menabung, hargai karya', 'Tidak pamer/boros dan memuji lukisan hasil karya teman'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Pembeda Tajam Sila 2 vs Sila 5',
        isi: ['Gunakan dua saringan ini jika ragu antara Sila 2 dan Sila 5!'],
        poin: [
          'Fokus pada rasa kasihan/empati/martabat manusia/sopan santun → SILA KE-2.',
          'Fokus pada pembagian adil, hak–kewajiban seimbang, hidup hemat/menabung, kerja keras, atau menghargai hasil karya → SILA KE-5.'
        ],
        rumus: [
          { label: 'Sila 2 vs Sila 5', teks: 'Empati & Martabat Manusia = Sila 2  ·  Adil, Hemat, Kerja Keras & Karya = Sila 5' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menganalisis Kasus Pengamalan Pancasila',
        isi: ['Tentukan sila yang paling tepat untuk kebiasaan hemat berikut.'],
        poin: ['Cari kata kunci: tidak boros, menabung, dan berbagi sebagian tabungan untuk kebutuhan kelas.'],
        contohAnalog: {
          tanya: 'Farhan selalu menyisihkan sebagian uang jajannya ke celengan dan menghindari gaya hidup boros. Sikap Farhan mencerminkan pengamalan sila ke berapa?',
          langkah: [
            "Cermati tindakan utama Farhan dalam cerita: rutin menyisihkan uang jajan untuk ditabung dan menjauhi gaya hidup boros.",
            "Ingat lambang Sila ke-5 (Padi dan Kapas — kemakmuran & keadilan sosial) yang mengajarkan sikap adil, kerja keras, hemat, dan tidak bergaya hidup mewah.",
            "Uji perbandingan dengan sila lain: kasus ini tidak berfokus pada ibadah (Sila 1), menolong musibah (Sila 2), persatuan suku (Sila 3), maupun rapat bersama (Sila 4).",
            "Kunci jawaban: perilaku hemat dan suka menabung adalah pengamalan Sila ke-5."
          ],
          hasil: 'Sila ke-5 (Keadilan sosial bagi seluruh rakyat Indonesia).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Hati-Hati Soal "Menghargai Teman Berbeda Agama vs Berbeda Suku"',
        isi: ['Perhatikan jenis perbedaan yang diceritakan dalam soal!'],
        poin: [
          'Menghargai teman berbeda AGAMA / cara beribadah → fokus SILA KE-1.',
          'Menghargai teman berbeda SUKU / BAHASA DAERAH demi menjaga keutuhan bangsa → fokus SILA KE-3.',
          "Mengikuti musyawarah pemilihan ketua kelas dengan tertib dan menerima hasilnya meski calon pilihanmu kalah termasuk pengamalan SILA KE-4 (lambang Kepala Banteng), bukan Sila ke-5."
        ],
      },
    ],
    ringkasCepat: [
      'Sila 1 = ibadah & toleransi agama; Sila 2 = empati, santun & kemanusiaan; Sila 3 = persatuan & cinta tanah air.',
      'Sila 4 = musyawarah & menghargai pendapat; Sila 5 = adil, hemat, menabung & menghargai hasil karya.',
      'Baca kata kunci utama cerita untuk membedakan Sila 1 vs 3 dan Sila 2 vs 5.',
      "Setiap sila terhubung langsung ke lambang perisainya: Bintang (1), Rantai (2), Beringin (3), Banteng (4), dan Padi–Kapas (5)."
    ],
  },

  // --- PECAHAN ppkn-1: Hak & Kewajiban | Jenis-Jenis Norma ---
  'ppkn-1a-hak-kewajiban': {
    id: 'ppkn-1a-hak-kewajiban',
    mapel: 'pendidikan-pancasila',
    kelas: [3, 4, 5, 6],
    judul: 'Hak dan Kewajiban Seimbang di Rumah dan Sekolah',
    durasiMenit: 6,
    babRef: { mapel: 'pendidikan-pancasila', index: 1 },
    keywords: ['hak', 'kewajiban', 'tanggung jawab', 'seimbang', 'hak anak', 'kewajiban siswa', 'fasilitas umum'],
    visual: {
      svg: svgScaleB220(
        'Keseimbangan Hak dan Kewajiban dalam Hidup Sehari-hari',
        'KEWAJIBAN (Dilakukan Dulu)',
        'Belajar, piket, patuh tata tertib, hemat',
        'HAK (Diperoleh dengan Layak)',
        'Ilmu, nilai adil, kelas bersih, kasih sayang',
        'Utamakan melaksanakan KEWAJIBAN secara bertanggung jawab sebelum menuntut HAK!',
      ),
      caption: 'Hak dan kewajiban bagaikan dua sisi timbangan yang harus selalu seimbang agar tidak merugikan orang lain.',
      alt: 'Diagram timbangan seimbang antara kewajiban yang dilaksanakan dan hak yang diterima',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Apa Itu Hak, Kewajiban, dan Tanggung Jawab?',
        isi: [
          'Hak adalah segala sesuatu yang pantas dan seharusnya kita terima (misalnya mendapatkan kasih sayang orang tua, memperoleh pelajaran dari guru, dan bermain di lingkungan bersih). Kewajiban adalah segala sesuatu yang wajib kita laksanakan dengan penuh kesadaran.',
          'Tanggung jawab adalah kesadaran diri untuk menuntaskan kewajiban serta siap menanggung akibat dari pilihan kita. Bayangkan jika semua orang menuntut hak kelas bersih tetapi tidak ada satu pun yang mau piket—tentu kelas tetap kotor!',
          "Bayangkan hak dan kewajiban seperti dua sisi sekeping uang logam yang tidak bisa dipisahkan: sebelum menikmati hak mendapatkan ruangan kelas yang bersih dan listrik yang terang, kita wajib menjalankan kewajiban menjaga kebersihan serta mematikan lampu ketika ruangan kosong."
        ],
        poin: [
          'Di rumah — Hak: mendapat makanan bergizi, tempat tinggal aman, waktu belajar & istirahat. Kewajiban: menghormati orang tua, membantu pekerjaan ringan, merapikan kamar.',
          'Di sekolah — Hak: bertanya kepada guru, memakai perpustakaan, mendapat penilaian adil. Kewajiban: mematuhi tata tertib, belajar sungguh-sungguh, menjaga kebersihan kelas.',
          'Di masyarakat — Hak: menikmati jalan dan taman bersih, hidup tenang. Kewajiban: membuang sampah di tempatnya, ikut kerja bakti, menaati rambu lalu lintas.'
        ],
        tabel: {
          headers: ['Lingkungan', 'Contoh Hak', 'Pasangan Kewajibannya'],
          rows: [
            ['Rumah', 'Mendapat aliran listrik & air bersih', 'Menghemat lampu dan menutup keran air'],
            ['Sekolah', 'Meminjam buku cerita di perpustakaan', 'Merawat buku dan mengembalikan tepat waktu'],
            ['Masyarakat', 'Menikmati taman kota yang rindang', 'Tidak memetik bunga atau merusak bangku taman'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Prinsip Batas Hak Kita',
        isi: ['Hak kita tidak boleh melanggar hak orang lain di sekitar kita!'],
        poin: [
          'Kamu berhak mendengarkan musik di rumah, TETAPI kewajibanmu mengecilkan volumenya agar tidak mengganggu hak tetangga untuk beristirahat.',
          'Dahulukan kewajiban sebelum menuntut hak, maka hakmu akan terpenuhi dengan harmonis.'
        ],
        rumus: [
          { label: 'Aturan emas', teks: 'Kewajiban Dilaksanakan dengan Tanggung Jawab → Hak Terpenuhi Secara Adil' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menentukan Pasangan Hak dan Kewajiban Energi',
        isi: ['Hubungkan hak memakai penerangan rumah dengan kewajiban penghematan energi.'],
        poin: ['Cari tindakan nyata yang menjaga ketersediaan fasilitas bagi semua.'],
        contohAnalog: {
          tanya: 'Setiap anggota keluarga memiliki hak menggunakan listrik untuk belajar pada malam hari. Kewajiban apa yang wajib menyertai hak tersebut?',
          langkah: [
            'Pahami haknya: menggunakan listrik (lampu belajar, kipas angin) saat diperlukan.',
            'Cari kewajiban penyeimbangnya: memakai listrik secara hemat agar tidak boros dan tagihan/sumber energi terjaga.',
            'Sebutkan tindakan konkretnya: mematikan lampu dan alat elektronik segera setelah selesai belajar.'
          ],
          hasil: 'Menghemat penggunaan listrik dengan mematikan lampu dan perangkat elektronik saat sudah tidak digunakan.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Mana yang Hak dan Mana yang Kewajiban!',
        isi: ['Gunakan uji kata kerja sederhana: "menerima/mendapatkan" vs "melaksanakan/menjaga".'],
        poin: [
          'Jika frasanya "mendapatkan nilai", "memperoleh perlindungan", "menggunakan fasilitas" → HAK.',
          'Jika frasanya "mematuhi", "menjaga", "melaksanakan", "menghormati" → KEWAJIBAN.',
          "Jangan menuntut hak secara berlebihan sambil mengabaikan kewajiban! Urutan bijak warga negara yang baik adalah menunaikan kewajiban terlebih dahulu lalu menerima hak dengan penuh tanggung jawab."
        ],
      },
    ],
    ringkasCepat: [
      'Hak adalah sesuatu yang pantas diterima; kewajiban adalah tugas yang wajib dijalankan.',
      'Laksanakan kewajiban dengan penuh tanggung jawab terlebih dahulu agar hak terwujud seimbang.',
      'Pelaksanaan hak pribadi dibatasi oleh kewajiban menghormati hak orang lain.',
      "Keseimbangan hak dan kewajiban di rumah, sekolah, dan masyarakat menciptakan ketertiban, keadilan, dan kenyamanan bersama."
    ],
  },

  'ppkn-1b-jenis-norma': {
    id: 'ppkn-1b-jenis-norma',
    mapel: 'pendidikan-pancasila',
    kelas: [3, 4, 5, 6, 7, 8, 9],
    judul: 'Empat Jenis Norma di Masyarakat dan Sanksinya',
    durasiMenit: 7,
    babRef: { mapel: 'pendidikan-pancasila', index: 1 },
    keywords: ['norma agama', 'norma kesusilaan', 'norma kesopanan', 'norma hukum', 'sanksi norma', 'hati nurani', 'tata tertib'],
    visual: {
      svg: svgGrid4B220('Empat Jenis Norma Masyarakat — Sumber & Sanksinya', [
        { head: '1. NORMA AGAMA', line1: 'Sumber: Wahyu Tuhan / Kitab Suci', line2: 'Sanksi: Dosa / balasan di akhirat', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
        { head: '2. NORMA KESUSILAAN', line1: 'Sumber: Hati nurani manusia (jujur/adil)', line2: 'Sanksi: Rasa bersalah & penyesalan batin', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        { head: '3. NORMA KESOPANAN', line1: 'Sumber: Pergaulan & adat masyarakat', line2: 'Sanksi: Teguran, malu, dikucilkan warga', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        { head: '4. NORMA HUKUM', line1: 'Sumber: Lembaga resmi negara (UU)', line2: 'Sanksi: Tegas & memaksa (denda / penjara)', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
      ]),
      caption: 'Cara tercepat membedakan empat norma adalah mengecek SUMBER aturannya dan jenis SANKSINYA.',
      alt: 'Empat kartu warna merinci sumber dan sanksi Norma Agama, Kesusilaan, Kesopanan, dan Hukum',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Masyarakat Membutuhkan Empat Norma Sekaligus?',
        isi: [
          'Norma adalah aturan atau kaidah hidup yang menjadi pedoman tingkah laku manusia dalam bermasyarakat agar tercipta ketertiban dan rasa aman. Indonesia mengenal empat jenis norma yang saling menguatkan: Agama, Kesusilaan, Kesopanan, dan Hukum.',
          'Keempatnya memiliki ciri unik yang sangat mudah dibedakan dari SUMBER pembuatnya dan SANKSI yang diterima pelanggarnya.',
          "Bayangkan persimpangan jalan raya yang ramai tanpa lampu lalu lintas dan tanpa rambu—semua kendaraan akan saling serobot hingga macet dan kecelakaan! Empat norma (Agama, Kesusilaan, Kesopanan, dan Hukum) hadir seperti rambu pengatur kehidupan agar manusia saling menghormati."
        ],
        poin: [
          'Norma Agama: berasal dari Tuhan Yang Maha Esa (beribadah, berbuat baik, dilarang mencuri) → sanksi berupa dosa.',
          'Norma Kesusilaan: lahir dari bisikan hati nurani manusia secara universal (berkata jujur, tidak menyontek, tidak menyakiti sesama) → sanksi rasa menyesal/bersalah dalam batin.',
          'Norma Kesopanan: lahir dari tata pergaulan setempat (memberi salam, makan tidak berbunyi, menerima dengan tangan kanan) → sanksi cemoohan, teguran, atau rasa malu.',
          'Norma Hukum: dibuat secara tertulis oleh lembaga negara yang berwenang (UU Lalu Lintas, wajib pakai helm, larangan korupsi) → bersifat MEMAKSA dengan sanksi tegas (tilang, denda, penjara).'
        ],
        tabel: {
          headers: ['Norma', 'Sumber', 'Sifat Sanksi', 'Contoh Penerapan'],
          rows: [
            ['Agama', 'Tuhan YME', 'Tidak langsung (dosa)', 'Beribadah tepat waktu dan jujur'],
            ['Kesusilaan', 'Hati nurani', 'Batin (menyesal, gelisah)', 'Mengembalikan uang kembalian berlebih'],
            ['Kesopanan', 'Pergaulan masyarakat', 'Sosial (teguran, malu)', 'Mengucap permisi saat melewati orang tua'],
            ['Hukum', 'Negara / UU tertulis', 'Tegas & memaksa (denda/penjara)', 'Mematuhi lampu merah dan memakai helm'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Saringan Kilat Membedakan Kesusilaan vs Kesopanan',
        isi: ['Dua norma ini paling sering membuat siswa tertukar! Gunakan uji berikut.'],
        poin: [
          'Apakah perbuatan itu menyangkut JUJUR / EMPATI / HATI NURANI yang berlaku di seluruh dunia (walau tak ada orang yang melihat)? → KESUSILAAN.',
          'Apakah perbuatan itu menyangkut TATA KRAMA / ETIKA PERGAULAN (cara berbicara, berpakaian, bertamu, antre)? → KESOPANAN.'
        ],
        rumus: [
          { label: 'Pembeda Kunci', teks: 'Hati Nurani (menyesal) = Kesusilaan  ·  Tata Krama (ditegur/malu) = Kesopanan  ·  UU/Denda = Hukum' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Norma dari Situasi Nyata',
        isi: ['Analisis kasus uang kembalian berlebih di warung berikut.'],
        poin: ['Amati apa yang mendorong anak mengembalikan uang meskipun penjual tidak sadar.'],
        contohAnalog: {
          tanya: 'Penjual alat tulis keliru memberi uang kembalian lebih Rp5.000 kepada Nando. Meski penjual tidak menyadarinya, hati Nando merasa tidak tenang sehingga ia segera mengembalikan uang itu. Norma apakah yang terutama mendorong Nando?',
          langkah: [
            'Perhatikan kata kunci: "hati Nando merasa tidak tenang" (suara hati nurani tentang kejujuran).',
            'Tidak ada polisi (bukan sanksi hukum langsung) dan bukan soal cara duduk/salam (bukan kesopanan).',
            'Aturan yang bersumber dari bisikan hati nurani manusia disebut Norma Kesusilaan.'
          ],
          hasil: 'Norma Kesusilaan.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Satu Perbuatan Bisa Melanggar Lebih dari Satu Norma!',
        isi: ['Contohnya, mencuri melanggar Norma Agama (dosa), Norma Kesusilaan (hati nurani), sekaligus Norma Hukum (dipenjara).'],
        poin: [
          'Jika soal menanyakan norma yang memiliki sanksi paling TEGAS dan MEMAKSA secara nyata oleh negara, jawabannya selalu NORMA HUKUM.',
          'Norma kesopanan bisa sedikit berbeda antar daerah/budaya, sedangkan norma kesusilaan bersifat universal.',
          "Norma Kesusilaan bersumber dari hati nurani (sanksinya rasa bersalah/menyesal meski tak dilihat orang lain), sedangkan Norma Kesopanan bersumber dari tata pergaulan masyarakat (sanksinya teguran atau cemoohan)."
        ],
      },
    ],
    ringkasCepat: [
      'Empat norma: Agama (Tuhan → dosa), Kesusilaan (hati nurani → menyesal), Kesopanan (pergaulan → teguran/malu), Hukum (negara → denda/penjara).',
      'Norma Hukum adalah satu-satunya norma tertulis negara dengan sanksi tegas dan memaksa.',
      'Bedakan Kesusilaan (kejujuran batin) dengan Kesopanan (tata krama pergaulan).',
      "Empat norma saling melengkapi: Agama (Tuhan), Kesusilaan (hati nurani), Kesopanan (pergaulan), dan Hukum (negara, sanksi tegas memaksa)."
    ],
  },

  // --- PECAHAN ppkn-2: Bhinneka & Toleransi | Keragaman Nusantara (sd-budaya) ---
  'ppkn-2a-bhinneka-toleransi': {
    id: 'ppkn-2a-bhinneka-toleransi',
    mapel: 'pendidikan-pancasila',
    kelas: [3, 4, 5, 6],
    judul: 'Bhinneka Tunggal Ika dan Sikap Toleransi',
    durasiMenit: 6,
    babRef: { mapel: 'pendidikan-pancasila', index: 2 },
    keywords: ['bhinneka tunggal ika', 'toleransi', 'kitab sutasoma', 'mpu tantular', 'persatuan', 'anti diskriminasi'],
    visual: {
      svg: svgBlocksB220(
        'Asal-Usul dan Makna Semboyan Bhinneka Tunggal Ika',
        [
          { tag: 'Bhinna + Ika', main: 'Berbeda-beda', sub: 'Suku, agama, budaya', bg: '#ece8ff', stroke: '#5840d6', badgeBg: '#4b35c4', sep: '+' },
          { tag: 'Tunggal', main: 'Tetap Satu', sub: 'Bangsa Indonesia', bg: '#e6f7f1', stroke: '#146c51', badgeBg: '#146c51', sep: '+' },
          { tag: 'Sumber Sejarah', main: 'Sutasoma', sub: 'Karya Mpu Tantular', bg: '#fff5d6', stroke: '#b07200', badgeBg: '#b07200' },
        ],
        'Ditulis di pita cengkeraman Garuda Pancasila: "Berbeda-beda tetapi tetap satu jua"!',
      ),
      caption: 'Semboyan Bhinneka Tunggal Ika berasal dari Kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit.',
      alt: 'Tiga blok menjelaskan makna Bhinneka Tunggal Ika dan asalnya dari Kitab Sutasoma karya Mpu Tantular',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Makna Bhinneka Tunggal Ika dan Toleransi yang Benar',
        isi: [
          'Indonesia adalah negara kepulauan dengan ribuan pulau, ratusan suku bangsa dan bahasa daerah, serta enam agama yang diakui secara resmi. Semboyan "Bhinneka Tunggal Ika" (berbeda-beda tetapi tetap satu jua) yang dikutip dari Kitab Sutasoma karya Mpu Tantular mengingatkan kita bahwa perbedaan bukan alasan untuk terpecah belah.',
          'Toleransi adalah sikap saling menghormati, menghargai, dan memberi ruang bagi orang lain yang berbeda keyakinan, suku, maupun pendapat agar semua bisa hidup rukun berdampingan.',
          "Semboyan \"Bhinneka Tunggal Ika\" tercantum resmi pada pita putih Lambang Negara Garuda Pancasila (diatur dalam UU No. 24 Tahun 2009) dan berasal dari Kitab Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit. Artinya \"Berbeda-beda tetapi tetap satu jua\"—ibarat taman bunga yang indah justru karena bermekaran mawar, melati, dan anggrek beraneka warna dalam satu halaman."
        ],
        poin: [
          'Enam agama resmi di Indonesia: Islam, Kristen Protestan, Katolik, Hindu, Buddha, dan Konghucu.',
          'Toleransi aktif berarti menjaga ketenangan saat umat lain beribadah, tetap bergaul akrab tanpa membedakan, dan menolak ejekan bernuansa SARA.',
          'Menghindari sikap etnosentrisme (menganggap suku/budaya sendiri paling unggul dan merendahkan budaya lain).'
        ],
        tabel: {
          headers: ['Sikap Memperkuat Persatuan (✓)', 'Sikap Merusak Persatuan (✗)'],
          rows: [
            ['Menghormati perayaan hari besar teman', 'Membuat keributan dekat rumah ibadah'],
            ['Berteman tanpa membeda-bedakan asal daerah', 'Hanya mau berkelompok dengan satu suku saja'],
            ['Memuji keunikan tarian/makanan daerah lain', 'Mengejek logat bahasa daerah teman'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Empat Pilar Sikap Toleran di Sekolah',
        isi: ['Praktekkan empat langkah ini agar lingkungan sekolah nyaman untuk semua latar belakang.'],
        poin: [
          '1. Saling sapa dan bekerja sama dalam tugas sekolah tanpa memandang suku atau agama.',
          '2. Memberi kesempatan teman menunaikan ibadah sesuai keyakinannya.',
          '3. Menggunakan Bahasa Indonesia yang baik saat berkumpul dengan teman dari beragam daerah.',
          '4. Melaporkan dengan bijak jika terjadi perundungan terhadap perbedaan.'
        ],
        rumus: [
          { label: 'Rumus Persatuan', teks: 'Keberagaman + Toleransi + Saling Menghargai = Persatuan Bangsa yang Kokoh' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Sikap Toleransi dalam Kerja Kelompok',
        isi: ['Amati cara kelompok belajar mengatur jadwal latihan saat ada teman yang beribadah.'],
        poin: ['Cari jadwal bersama yang menghormati waktu ibadah setiap anggota.'],
        contohAnalog: {
          tanya: 'Kelompok belajar berencana latihan drama pada Minggu pagi, tetapi salah satu anggota harus beribadah di gereja hingga pukul 10.00. Keputusan apa yang mencerminkan Bhinneka Tunggal Ika?',
          langkah: [
            'Hargai kewajiban ibadah teman sebagai bagian dari hak kebebasan beragama.',
            'Musyawarahkan pergeseran waktu latihan menjadi Minggu siang pukul 13.00 atau Sabtu sore.',
            'Semua anggota dapat beribadah dengan tenang sekaligus berlatih lengkap bersama.'
          ],
          hasil: 'Menggeser jadwal latihan ke waktu lain agar teman tersebut dapat beribadah dengan tenang lalu tetap ikut berlatih bersama.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Toleransi Berbeda dengan Mencampuradukkan Ibadah!',
        isi: ['Pahami batas toleransi yang sehat dan saling menghormati.'],
        poin: [
          'Toleransi berarti menghormati hak orang lain beribadah dan menjaga kerukunan sosial, BUKAN memaksa orang lain mengikuti ibadah agama yang berbeda.',
          'Jangan tertukar pengarang Kitab Sutasoma (Mpu Tantular) dengan Kitab Negarakertagama (Mpu Prapanca).',
          "Menghindari sikap etnosentrisme (menganggap suku atau budaya sendiri paling unggul lalu merendahkan budaya daerah lain) merupakan kunci utama menjaga persatuan Indonesia."
        ],
      },
    ],
    ringkasCepat: [
      'Bhinneka Tunggal Ika berarti "berbeda-beda tetapi tetap satu jua", berasal dari Kitab Sutasoma karya Mpu Tantular.',
      'Toleransi diwujudkan lewat saling menghormati ibadah, menolak diskriminasi, dan menghindari sikap merasa paling unggul.',
      'Bahasa Indonesia berfungsi sebagai bahasa pemersatu antarsuku di Nusantara.',
      "Semboyan Bhinneka Tunggal Ika dari Kitab Sutasoma (Mpu Tantular) terukir pada pita Garuda Pancasila sesuai UU No. 24 Tahun 2009."
    ],
  },

  'ppkn-2b-keragaman-nusantara': {
    id: 'ppkn-2b-keragaman-nusantara',
    mapel: 'pendidikan-pancasila',
    kelas: [3, 4, 5, 6],
    judul: 'Keragaman Suku, Rumah Adat, Tari & Budaya Nusantara',
    durasiMenit: 7,
    babRef: { mapel: 'pendidikan-pancasila', index: 2 },
    labRef: 'sd-budaya',
    keywords: ['rumah adat', 'tari daerah', 'alat musik tradisional', 'suku bangsa', 'budaya nusantara', 'rumah gadang', 'joglo', 'honai'],
    visual: {
      svg: svgHousesB220(),
      caption: 'Bentuk atap rumah adat Nusantara dirancang cerdas mengikuti iklim dan alam daerahnya masing-masing!',
      alt: 'Lima siluet rumah adat Indonesia: Rumah Gadang, Joglo, Rumah Betang, Tongkonan, dan Honai beserta asal provinsinya',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Budaya Setiap Daerah di Nusantara Begitu Unik?',
        isi: [
          'Kondisi geografis Indonesia yang terdiri atas pegunungan dingin, pantai, hutan hujan, dan ribuan pulau melahirkan kekayaan budaya luar biasa. Lihat contohnya pada gambar di atas: Honai di pegunungan Papua dibuat bundar dan beratap jerami tebal agar menyimpan hangat di suhu dingin, sedangkan Rumah Betang di Kalimantan berbentuk panggung tinggi untuk menghindari banjir sungai.',
          'Mengenal rumah adat, tarian, alat musik, dan lagu daerah membuat kita bangga sekaligus ikut melestarikan warisan leluhur Nusantara.',
          "Bayangkan perjalanan dari ujung barat Aceh hingga ujung timur Papua: setiap provinsi memiliki rumah adat yang pintar beradaptasi dengan alamnya (rumah panggung tahan banjir/gempa, Honai bundar menahan dingin pegunungan Papua), makanan khas, alat musik, dan tarian yang memperkaya identitas bangsa."
        ],
        poin: [
          'Sumatera: Rumah Gadang (Sumbar), Tari Saman (Aceh), Tari Piring (Sumbar), alat musik Gordang/Saluang.',
          'Jawa & Bali: Rumah Joglo (Jateng/DIY), Gapura Candi Bentar (Bali), Angklung (Jabar), Gamelan (Jawa/Bali), Tari Pendet & Kecak (Bali).',
          'Kalimantan, Sulawesi & Papua: Rumah Betang (Kalteng), Tongkonan (Sulsel), Tari Kipas Pakarena (Sulsel), Sasando (NTT), Kolintang (Sulut), Tifa & Rumah Honai (Papua).'
        ],
        tabel: {
          headers: ['Daerah / Provinsi', 'Rumah Adat', 'Tari / Alat Musik Khas'],
          rows: [
            ['Aceh', 'Krong Bade', 'Tari Saman / Rapai'],
            ['Sumatera Barat', 'Rumah Gadang', 'Tari Piring / Saluang'],
            ['Jawa Barat', 'Imah Badak Heuay', 'Tari Jaipong / Angklung'],
            ['Jawa Tengah & DIY', 'Rumah Joglo', 'Tari Serimpi / Gamelan'],
            ['Sulawesi Selatan', 'Tongkonan', 'Tari Pakarena / Kecapi'],
            ['NTT & Papua', 'Musalaki / Honai', 'Sasando (NTT) / Tifa (Papua)'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Trik Cepat Mengingat Pasangan Budaya Nusantara',
        isi: ['Kelompokkan dari barat ke timur Indonesia agar memori visualmu tersusun rapi seperti peta!'],
        poin: [
          'Barat (Sumatera): Saman (Aceh), Gadang & Piring (Sumbar).',
          'Tengah (Jawa–Bali–Kalimantan–Sulawesi): Angklung (Jabar), Joglo (Jateng), Kecak (Bali), Betang (Kalteng), Tongkonan (Sulsel).',
          'Timur (NTT–Maluku–Papua): Sasando (NTT), Tifa & Honai (Papua).'
        ],
        rumus: [
          { label: 'Pelestarian Budaya', teks: 'Kenali → Banggakan → Praktikkan / Pelajari → Jaga agar tidak punah!' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengaitkan Bentuk Rumah Adat dengan Wilayah Asalnya',
        isi: ['Gunakan ciri khas atap pada gambar di atas untuk menebak asal rumah adat.'],
        poin: ['Amati atap melengkung runcing seperti tanduk kerbau atau perahu.'],
        contohAnalog: {
          tanya: 'Rumah adat apakah yang memiliki atap melengkung tajam menyerupai tanduk kerbau (gonjong) dan berasal dari Sumatera Barat?',
          langkah: [
            'Cocokkan ciri atap "gonjong" (runcing seperti tanduk kerbau) pada diagram 5 rumah adat.',
            'Temukan nama dan provinsinya: Rumah Gadang dari Sumatera Barat.',
            'Bedakan dengan Tongkonan (atap melengkung seperti perahu dari Toraja, Sulawesi Selatan).'
          ],
          hasil: 'Rumah Gadang dari Sumatera Barat.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Pasangan Budaya yang Sering Tertukar di Soal!',
        isi: ['Hati-hati pada dua pasang daerah berdekatan berikut.'],
        poin: [
          'Angklung berasal dari Jawa Barat (Sunda), sedangkan Gamelan berkembang kuat di Jawa Tengah, DIY, Jawa Timur, dan Bali.',
          'Rumah Gadang (atap tanduk kerbau, Sumatera Barat) ≠ Tongkonan (atap perahu, Toraja, Sulawesi Selatan).',
          "Jangan mencampuradukkan asal daerah budaya terkenal: Tari Kecak & Pendet dari Bali, Tari Saman dari Aceh, Tari Piring dari Sumatera Barat, dan Wayang Kulit berkembang kuat di Jawa."
        ],
      },
    ],
    ringkasCepat: [
      'Keragaman rumah adat, tari, alat musik, dan lagu daerah dipengaruhi oleh alam dan sejarah tiap wilayah.',
      'Pasangan wajib hafal: Gadang (Sumbar), Joglo (Jateng), Betang (Kalteng), Tongkonan (Sulsel), Honai (Papua), Angklung (Jabar), Sasando (NTT), Tifa (Papua).',
      'Cobalah fitur "Buka di Lab" untuk menjelajahi peta budaya Nusantara secara interaktif!',
      "Lestarikan budaya daerah dengan mempelajarinya, bangga memakai produk lokal, dan saling menghormati adat istiadat suku lain."
    ],
  },

  // --- PECAHAN ppkn-3: Musyawarah | Gotong Royong & Peduli Lingkungan ---
  'ppkn-3a-musyawarah-mufakat': {
    id: 'ppkn-3a-musyawarah-mufakat',
    mapel: 'pendidikan-pancasila',
    kelas: [3, 4, 5, 6],
    judul: 'Musyawarah dan Pengambilan Keputusan Bersama',
    durasiMenit: 6,
    babRef: { mapel: 'pendidikan-pancasila', index: 3 },
    keywords: ['musyawarah', 'mufakat', 'voting', 'suara terbanyak', 'pendapat', 'lapang dada', 'keputusan bersama'],
    visual: {
      svg: svgFlowB220(
        'Alur Musyawarah Demokratis Menuju Keputusan Bersama',
        [
          { head: '1. Sampaikan Ide', line1: 'Angkat tangan, sopan,', line2: 'tanpa memotong', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
          { head: '2. Diskusi Adil', line1: 'Timbang manfaat bagi', line2: 'kepentingan bersama', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
          { head: '3. Mufakat / Voting', line1: 'Utamakan mufakat;', line2: 'bila buntu → voting', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
          { head: '4. Laksanakan', line1: 'Terima lapang dada', line2: '& jalankan bersama', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
        ],
        'Pengamalan Sila ke-4 Pancasila: Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan.',
      ),
      caption: 'Musyawarah mengutamakan kesepakatan bersama (mufakat); pemungutan suara (voting) adalah jalan terakhir bila mufakat belum tercapai.',
      alt: 'Diagram 4 langkah musyawarah mulai dari menyampaikan pendapat, diskusi, mufakat atau voting, hingga pelaksanaan bersama',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Musyawarah untuk Mufakat: Cara Bijak Memutuskan Urusan Bersama',
        isi: [
          'Ketika satu kelas ingin memilih ketua kelas, menentukan warna cat mading, atau memilih tujuan kunjungan belajar, setiap anak pasti punya usul yang berbeda. Musyawarah adalah pembahasan bersama untuk menyatukan pendapat demi mencapai kesepakatan (mufakat) yang terbaik bagi kepentingan bersama.',
          'Jika setelah berdiskusi panjang mufakat tetap belum tercapai, barulah diambil pemungutan suara terbanyak (voting) secara jujur dan adil.',
          "Saat sekelompok teman ingin memilih tujuan karya wisata, ada yang ingin ke museum dan ada yang ingin ke kebun raya. Jika semua hanya berteriak memaksakan keinginan, rencana gagal total! Musyawarah—cerminan Sila ke-4 Pancasila—mengajak semua duduk tenang, mendengarkan alasan tiap pihak, dan mencari titik temu terbaik (mufakat)."
        ],
        poin: [
          'Asas utama musyawarah di Indonesia adalah KEKELUARGAAN dan KEPENTINGAN BERSAMA di atas kepentingan pribadi.',
          'Setiap peserta memiliki hak yang sama untuk mengemukakan usul dan kewajiban yang sama untuk mendengarkan pendapat orang lain.',
          'Begitu keputusan sah diambil, SEMUA peserta (termasuk yang usulnya tidak terpilih) wajib menghormati dan melaksanakannya dengan lapang dada.'
        ],
        tabel: {
          headers: ['Sikap Terpuji dalam Musyawarah (✓)', 'Sikap yang Harus Dihindari (✗)'],
          rows: [
            ['Mengangkat tangan sebelum berbicara', 'Memotong pembicaraan teman dengan keras'],
            ['Menerima hasil meski usul pribadi tidak dipilih', 'Marah atau keluar ruangan karena tidak setuju'],
            ['Mengutamakan manfaat untuk semua anggota', 'Memaksakan kehendak pribadi atau kelompok kecil'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Urutan Cara Pengambilan Keputusan Bersama',
        isi: ['Ingat hierarki cara mengambil keputusan dalam demokrasi Pancasila!'],
        poin: [
          'Pilihan 1 (Utama): Musyawarah hingga tercapai MUFAKAT (semua setuju).',
          'Pilihan 2 (Jika buntu/deadlock): VOTING (pemungutan suara terbanyak) secara jujur.'
        ],
        rumus: [
          { label: 'Urutan keputusan', teks: 'Musyawarah Mufakat (Utama)  →  Voting Suara Terbanyak (Jika Mufakat Buntu)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Sikap Lapang Dada Saat Usul Tidak Terpilih',
        isi: ['Amati sikap dewasa saat rapat kelas menentukan tema mading sekolah.'],
        poin: ['Tolak sikap ngambek; utamakan kekompakan kelas!'],
        contohAnalog: {
          tanya: 'Dalam rapat kelas, Arga mengusulkan tema mading "Robot Masa Depan", tetapi mayoritas kelas akhirnya menyepakati tema "Satwa Langka Indonesia". Sikap apa yang wajib ditunjukkan Arga?',
          langkah: [
            'Ingat prinsip Sila ke-4: menghormati keputusan bersama yang diambil secara sah.',
            'Terima hasil musyawarah dengan lapang dada tanpa mengejek atau menolak bekerja.',
            'Ikut membantu menyukseskan mading bertema "Satwa Langka Indonesia" dengan sepenuh hati.'
          ],
          hasil: 'Menerima keputusan kelas dengan lapang dada dan ikut aktif membantu pembuatan mading bertema "Satwa Langka Indonesia".',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Voting Bukan Langkah Pertama!',
        isi: ['Banyak siswa mengira musyawarah selalu berarti langsung angkat tangan hitung suara terbanyak.'],
        poin: [
          'Sebelum voting, peserta wajib BERDISKUSI lebih dulu mencari titik temu agar suara minoritas tetap didengar.',
          'Keputusan tidak sah bila diambil sepihak oleh satu orang saja tanpa mendengarkan anggota lain.',
          "Jika mufakat tidak tercapai setelah diskusi mendalam, pemungutan suara terbanyak (voting) boleh ditempuh sebagai jalan terakhir—dan hasilnya tetap mengikat seluruh peserta."
        ],
      },
    ],
    ringkasCepat: [
      'Musyawarah adalah pembahasan bersama untuk mencapai mufakat demi kepentingan bersama (Sila ke-4).',
      'Utamakan musyawarah mufakat lebih dulu; voting dilakukan hanya bila mufakat belum tercapai.',
      'Semua peserta wajib melaksanakan keputusan bersama dengan lapang dada meski usulnya tidak terpilih.',
      "Musyawarah mengutamakan kepentingan bersama di atas kepentingan pribadi sesuai nilai Sila ke-4 Pancasila."
    ],
  },

  'ppkn-3b-gotong-royong-lingkungan': {
    id: 'ppkn-3b-gotong-royong-lingkungan',
    mapel: 'pendidikan-pancasila',
    kelas: [3, 4, 5, 6],
    judul: 'Gotong Royong dan Peduli Lingkungan (Prinsip 3R)',
    durasiMenit: 6,
    babRef: { mapel: 'pendidikan-pancasila', index: 3 },
    keywords: ['gotong royong', 'kerja bakti', 'peduli lingkungan', '3r', 'reduce', 'reuse', 'recycle', 'sampah organik'],
    visual: {
      svg: svgCycle3RB220(),
      caption: 'Prinsip 3R dimulai dari langkah paling berdampak: mengurangi sampah sejak awal (Reduce), memakai ulang (Reuse), lalu mendaur ulang (Recycle).',
      alt: 'Diagram tiga kartu prinsip 3R lingkungan: Reduce kurangi sampah, Reuse pakai ulang, dan Recycle daur ulang',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Gotong Royong sebagai Budaya Asli & Aksi Nyata Menjaga Bumi',
        isi: [
          'Gotong royong adalah bekerja bersama-sama secara sukarela tanpa mengharap imbalan untuk kepentingan umum—seperti kerja bakti membersihkan selokan sebelum musim hujan, memperbaiki jembatan desa, atau menanam pohon peneduh di halaman sekolah.',
          'Gotong royong menjaga lingkungan makin efektif bila dipadukan dengan pemilahan sampah (organik vs anorganik) serta prinsip 3R (Reduce, Reuse, Recycle).',
          "Gotong royong adalah warisan luhur bangsa Indonesia—mulai dari tradisi Subak di Bali hingga kerja bakti membersihkan selokan kampung. Ketika digabungkan dengan prinsip 3R (Reduce, Reuse, Recycle), lingkungan tetap asri, sehat, dan bebas banjir."
        ],
        poin: [
          'Sampah organik (sisa sayur, kulit buah, daun gugur) mudah terurai alami dan dapat diolah menjadi pupuk kompos.',
          'Sampah anorganik (botol plastik, kaleng, kaca) sangat lambat terurai sehingga perlu dikurangi, dipakai ulang, atau disetor ke bank sampah/daur ulang.',
          'Menjaga selokan bersih lewat kerja bakti mencegah banjir dan mengurangi sarang nyamuk.'
        ],
        tabel: {
          headers: ['Prinsip 3R', 'Arti', 'Contoh Konkret Anak Sekolah'],
          rows: [
            ['Reduce', 'Mengurangi timbulnya sampah', 'Membawa botol minum isi ulang dan kotak bekal sendiri'],
            ['Reuse', 'Memakai ulang benda layak pakai', 'Memakai sisi kosong kertas bekas untuk coretan hitungan'],
            ['Recycle', 'Mengolah kembali jadi benda baru', 'Mengolah daun kering jadi kompos atau botol jadi pot tanam'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Cara Membedakan Reduce, Reuse, dan Recycle di Soal',
        isi: ['Amati apakah benda itu DICEGAH sejak awal, DIPAKAI LAGI apa adanya, atau DIUBAH BENTUKNYA!'],
        poin: [
          'Tidak jadi membeli plastik sekali pakai → REDUCE.',
          'Menggunakan kembali tas belanja kain atau toples bekas untuk wadah pensil → REUSE.',
          'Melebur/menghancurkan/mengomposkan limbah menjadi produk baru → RECYCLE.'
        ],
        rumus: [
          { label: 'Urutan Prioritas 3R', teks: '1. Reduce (Cegah) → 2. Reuse (Pakai Ulang) → 3. Recycle (Olah Baru)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengelompokkan Aksi Peduli Lingkungan',
        isi: ['Tentukan jenis tindakan 3R dari kebiasaan membawa tas kain berikut.'],
        poin: ['Amati apakah tindakan ini mengurangi kantong plastik baru dan memakai tas berulang kali.'],
        contohAnalog: {
          tanya: 'Ibu selalu membawa tas belanja kain yang sama setiap kali ke pasar agar tidak menerima kantong plastik sekali pakai. Prinsip 3R manakah yang diterapkan?',
          langkah: [
            'Membawa tas kain mencegah bertambahnya sampah kantong plastik baru → menerapkan Reduce.',
            'Memakai tas kain yang sama berulang kali di setiap belanja → menerapkan Reuse.',
            'Tidak ada proses pengolahan bahan limbah menjadi benda baru (bukan Recycle).'
          ],
          hasil: 'Reduce (mengurangi kantong plastik sekali pakai) sekaligus Reuse (memakai ulang tas kain berkali-kali).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Hindari Membakar Sampah Plastik di Halaman!',
        isi: ['Sebagian orang mengira membakar sampah plastik adalah cara cepat membersihkan halaman—padahal sangat berbahaya!'],
        poin: [
          'Pembakaran plastik melepaskan asap beracun yang mencemari udara dan mengganggu pernapasan warga sekitar.',
          'Cara benar adalah memilah sampah organik untuk kompos dan menyalurkan plastik bersih ke bank sampah atau tempat sampah terpilah.',
          "Bedakan REUSE (memakai ulang langsung tanpa mengubah bentuk, misal botol kaca jadi vas bunga) dengan RECYCLE (mengolah ulang bahan bekas di pabrik/kerajinan menjadi produk baru)."
        ],
      },
    ],
    ringkasCepat: [
      'Gotong royong adalah kerja bersama secara sukarela untuk kepentingan umum yang memperkuat persatuan.',
      'Pilah sampah organik (mudah terurai → kompos) dan anorganik (plastik/kaleng → bank sampah/3R).',
      'Prioritas 3R: Reduce (kurangi), Reuse (pakai ulang), Recycle (daur ulang); hindari membakar plastik.',
      "Gotong royong menjaga lingkungan bukan hanya tugas petugas kebersihan, melainkan tanggung jawab seluruh warga setiap hari."
    ],
  },

  // --- PECAHAN ppkn-4: Sejarah Pancasila | UUD NRI 1945 & Konstitusi (SMP 7–9) ---
  'ppkn-4a-sejarah-pancasila': {
    id: 'ppkn-4a-sejarah-pancasila',
    mapel: 'pendidikan-pancasila',
    kelas: [7, 8, 9],
    judul: 'Sejarah Lahirnya Pancasila: BPUPKI, Piagam Jakarta & PPKI',
    durasiMenit: 8,
    babRef: { mapel: 'pendidikan-pancasila', index: 4 },
    keywords: ['bpupki', 'ppki', 'hari lahir pancasila', 'piagam jakarta', 'panitia sembilan', 'soekarno', '1 juni 1945', '18 agustus 1945'],
    visual: {
      svg: svgTimelineB220(
        'Garis Waktu Perumusan hingga Pengesahan Pancasila (1945)',
        [
          { top: '29 Mei–1 Jun', badge: '1', label: 'Sidang BPUPKI I', sub: 'Usul dasar negara', color: '#4b35c4', bg: '#ece8ff' },
          { top: '1 Juni 1945', badge: '2', label: 'Pidato Soekarno', sub: 'Nama "Pancasila"', color: '#c0392b', bg: '#fdecec' },
          { top: '22 Juni 1945', badge: '3', label: 'Piagam Jakarta', sub: 'Panitia Sembilan', color: '#b07200', bg: '#fff5d6' },
          { top: '18 Agt 1945', badge: '4', label: 'Sidang PPKI', sub: 'Pancasila disahkan!', color: '#146c51', bg: '#e6f7f1' },
        ],
        '1 Juni = Hari Lahir Pancasila (penamaan oleh Soekarno)  ·  18 Agustus = Pengesahan resmi oleh PPKI!',
      ),
      caption: 'Rumusan Pancasila melewati musyawarah panjang para pendiri bangsa hingga disahkan secara konstitusional pada 18 Agustus 1945.',
      alt: 'Garis waktu sejarah Pancasila 1945: Sidang BPUPKI I, Pidato 1 Juni, Piagam Jakarta 22 Juni, dan Pengesahan PPKI 18 Agustus',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Perjalanan Sejarah Perumusan Dasar Negara Indonesia',
        isi: [
          'Dasar negara Pancasila tidak muncul seketika, melainkan ditempa melalui diskusi penuh semangat persatuan di Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia (BPUPKI / Dokuritsu Junbi Cosakai) yang diketuai dr. K. R. T. Radjiman Wedyodiningrat.',
          'Pada Sidang BPUPKI I (29 Mei–1 Juni 1945), tiga tokoh utama—Mr. Moh. Yamin (29 Mei), Prof. Dr. Soepomo (31 Mei), dan Ir. Soekarno (1 Juni)—menyampaikan gagasan dasar negara. Pada 1 Juni 1945 itulah Ir. Soekarno memperkenalkan nama "Pancasila", yang diperingati sebagai Hari Lahir Pancasila.',
          "Perjalanan lahirnya Pancasila adalah kisah keteladanan persatuan para pendiri bangsa: sejak sidang pertama BPUPKI (29 Mei–1 Juni 1945), kompromi Panitia Sembilan dalam Piagam Jakarta (22 Juni 1945), hingga pengesahan resmi Pancasila oleh PPKI pada 18 Agustus 1945 sehari setelah Proklamasi."
        ],
        poin: [
          'Panitia Sembilan (diketuai Ir. Soekarno) merumuskan Piagam Jakarta (Jakarta Charter) pada 22 Juni 1945.',
          'Menjelang sidang PPKI pada 18 Agustus 1945, Drs. Moh. Hatta berdialog dengan tokoh Islam demi menjaga keutuhan bangsa dari Indonesia bagian timur: tujuh kata pada sila pertama Piagam Jakarta disepakati diubah menjadi "Ketuhanan Yang Maha Esa".',
          'Sidang PPKI 18 Agustus 1945 menghasilkan 3 keputusan bersejarah: (1) Mengesahkan UUD 1945 (beserta Pancasila dalam Pembukaan alinea IV), (2) Memilih Ir. Soekarno sebagai Presiden & Drs. Moh. Hatta sebagai Wakil Presiden, (3) Membentuk KNIP.'
        ],
        tabel: {
          headers: ['Tanggal (1945)', 'Lembaga / Tokoh', 'Peristiwa Bersejarah'],
          rows: [
            ['29 Mei – 1 Juni', 'Sidang BPUPKI I', 'Moh. Yamin, Soepomo, & Soekarno mengusulkan dasar negara'],
            ['1 Juni', 'Ir. Soekarno', 'Memperkenalkan nama "Pancasila" (Hari Lahir Pancasila)'],
            ['22 Juni', 'Panitia Sembilan', 'Menyepakati Piagam Jakarta (rancangan mukadimah)'],
            ['10–17 Juli', 'Sidang BPUPKI II', 'Merancang batang tubuh UUD 1945'],
            ['18 Agustus', 'Sidang PPKI I', 'Mengesahkan UUD 1945 & Pancasila resmi (Sila 1 diubah demi persatuan)'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Teladan Pendiri Bangsa dalam Proses Perumusan Pancasila',
        isi: ['Pahami nilai karakter yang sering ditanyakan di soal Ujian SMP dari peristiwa 18 Agustus 1945!'],
        poin: [
          'Mengutamakan persatuan dan keutuhan NKRI di atas kepentingan golongan sendiri.',
          'Menyelesaikan perbedaan pendapat secara musyawarah yang arif dan tanpa paksaan.'
        ],
        rumus: [
          { label: 'Beda 2 Tanggal Kunci', teks: '1 Juni 1945 = Lahirnya Istilah Pancasila  ·  18 Agustus 1945 = Pengesahan Resmi oleh PPKI' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Membedakan Tugas BPUPKI vs PPKI',
        isi: ['Cermati peran masing-masing lembaga persiapan kemerdekaan berikut.'],
        poin: ['BPUPKI = merancang/menyelidiki; PPKI = mengesahkan secara resmi setelah proklamasi!'],
        contohAnalog: {
          tanya: 'Lembaga apakah yang bertugas mengesahkan Pancasila dalam Pembukaan UUD NRI Tahun 1945 pada 18 Agustus 1945, dan nilai keteladanan apa yang menonjol dari perubahan sila pertama saat itu?',
          langkah: [
            'Ingat perbedaan peran: BPUPKI (ketua Radjiman) bertugas merancang sebelum proklamasi, sedangkan PPKI (ketua Soekarno) mengesahkan pada 18 Agustus 1945.',
            'Perubahan tujuh kata sila pertama Piagam Jakarta menjadi "Ketuhanan Yang Maha Esa" dilakukan demi merangkul saudara-saudara dari kawasan timur Indonesia.',
            'Nilai keteladanannya adalah mengutamakan persatuan bangsa dan toleransi di atas kepentingan golongan.'
          ],
          hasil: 'PPKI; nilai keteladanannya adalah semangat persatuan, toleransi, musyawarah, dan rela berkorban demi keutuhan bangsa.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar 1 Juni vs 1 Oktober vs 18 Agustus!',
        isi: ['Tiga tanggal ini paling sering dijadikan pengecoh di soal PPKn SMP!'],
        poin: [
          '1 Juni = Hari Lahir Pancasila (Pidato Soekarno di BPUPKI, 1945).',
          '18 Agustus = Pengesahan UUD 1945 & Pancasila oleh PPKI (Hari Konstitusi RI).',
          '1 Oktober = Hari Kesaktian Pancasila (peringatan sejarah 1965, bukan hari lahirnya!).'
        ],
      },
    ],
    ringkasCepat: [
      'Sidang BPUPKI I (29 Mei–1 Juni 1945) merumuskan dasar negara; 1 Juni 1945 diperingati sebagai Hari Lahir Pancasila.',
      'Panitia Sembilan menyusun Piagam Jakarta (22 Juni 1945), lalu PPKI mengesahkan UUD 1945 & Pancasila pada 18 Agustus 1945.',
      'Perubahan sila pertama pada 18 Agustus 1945 meneladankan sikap mengutamakan persatuan NKRI di atas golongan.',
      "Urutan tonggak penting: 1 Juni 1945 (Hari Lahir Pancasila), 22 Juni 1945 (Piagam Jakarta), 17 Agustus 1945 (Proklamasi), dan 18 Agustus 1945 (Pengesahan UUD 1945 & Pancasila)."
    ],
  },

  'ppkn-4b-uud-konstitusi': {
    id: 'ppkn-4b-uud-konstitusi',
    mapel: 'pendidikan-pancasila',
    kelas: [7, 8, 9],
    judul: 'UUD NRI Tahun 1945, Makna Pembukaan & Konstitusi',
    durasiMenit: 8,
    babRef: { mapel: 'pendidikan-pancasila', index: 4 },
    keywords: ['uud 1945', 'konstitusi', 'pembukaan uud', 'alinea pembukaan', 'amandemen', 'hukum dasar', 'tujuan negara'],
    visual: {
      svg: svgGrid4B220('Pokok Makna Empat Alinea Pembukaan UUD NRI Tahun 1945', [
        { head: 'ALINEA I — Anti Penjajahan', line1: 'Kemerdekaan ialah hak segala bangsa', line2: 'Penjajahan harus dihapuskan (prikemanusiaan)', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
        { head: 'ALINEA II — Cita-Cita Bangsa', line1: 'Merdeka, bersatu, berdaulat, adil, makmur', line2: 'Perjuangan telah mengantarkan ke gerbang merdeka', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        { head: 'ALINEA III — Motivasi Spiritual', line1: '"Atas berkat rahmat Allah Yang Maha Kuasa..."', line2: 'Kemerdekaan bukan semata usaha, jg rahmat Tuhan', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
        { head: 'ALINEA IV — Tujuan & Dasar Negara', line1: '4 Tujuan Negara + UUD + Bentuk Republik', line2: '+ Rumusan resmi 5 Sila Pancasila!', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
      ]),
      caption: 'Pembukaan UUD NRI Tahun 1945 tidak boleh diubah (amandemen) karena memuat kaidah dasar berdirinya NKRI.',
      alt: 'Empat kartu menjelaskan isi pokok Alinea I, II, III, dan IV Pembukaan UUD NRI Tahun 1945',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Kedudukan UUD NRI Tahun 1945 sebagai Hukum Dasar Tertinggi',
        isi: [
          'Konstitusi adalah hukum dasar suatu negara yang dapat berbentuk tertulis (Undang-Undang Dasar) maupun tidak tertulis (konvensi, seperti pidato kenegaraan Presiden setiap 16 Agustus di depan DPR). Di Indonesia, konstitusi tertulisnya adalah UUD Negara Republik Indonesia Tahun 1945.',
          'UUD NRI Tahun 1945 terdiri atas dua bagian utama: Pembukaan (4 alinea) dan Pasal-pasal. Sebagai hukum dasar tertinggi, seluruh peraturan di bawahnya (UU, PP, Perpres, Perda) tidak boleh bertentangan dengan UUD 1945.',
          "Bayangkan negara seperti sebuah kapal besar yang berlayar di samudra: UUD NRI Tahun 1945 adalah kompas sekaligus hukum dasar tertinggi yang mengarahkan tujuan pelayaran (alinea Pembukaan) serta membagi tugas kapten dan awak kapal (lembaga negara) agar tak saling bertabrakan."
        ],
        poin: [
          'Empat Tujuan Negara di Alinea IV: (1) Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia, (2) Memajukan kesejahteraan umum, (3) Mencerdaskan kehidupan bangsa, (4) Ikut melaksanakan ketertiban dunia.',
          'Amandemen (perubahan) UUD 1945 dilakukan oleh MPR sebanyak 4 kali (1999, 2000, 2001, 2002) HANYA pada bagian pasal-pasal.',
          'Kesepakatan dasar amandemen MPR: TIDAK mengubah Pembukaan UUD 1945, mempertahankan bentuk NKRI, dan mempertegas sistem presidensial.'
        ],
        tabel: {
          headers: ['Bagian UUD 1945', 'Boleh Diamandemen?', 'Alasan Konstitusional'],
          rows: [
            ['Pembukaan (4 Alinea)', 'TIDAK BOLEH diubah', 'Mengubah Pembukaan berarti membubarkan negara proklamasi 1945'],
            ['Pasal-pasal (Batang Tubuh)', 'BOLEH (Pasal 37 UUD 1945)', 'Disesuaikan kebutuhan zaman tanpa menyimpang dari Pembukaan'],
            ['Bentuk NKRI (Pasal 37 ayat 5)', 'TIDAK BOLEH diubah', 'Harga mati kesatuan bangsa Indonesia'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Empat Pokok Pikiran dalam Pembukaan UUD 1945',
        isi: ['Setiap pokok pikiran Pembukaan memancarkan sila-sila Pancasila!'],
        poin: [
          'Pokok Pikiran I: Persatuan (Sila ke-3).',
          'Pokok Pikiran II: Keadilan Sosial (Sila ke-5).',
          'Pokok Pikiran III: Kedaulatan Rakyat (Sila ke-4).',
          'Pokok Pikiran IV: Ketuhanan & Kemanusiaan (Sila ke-1 & ke-2).'
        ],
        rumus: [
          { label: 'Kode 4 Pokok Pikiran', teks: 'I = Sila 3 (Persatuan) · II = Sila 5 (Adil) · III = Sila 4 (Rakyat) · IV = Sila 1 & 2' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengaitkan Program Negara dengan Alinea IV Pembukaan',
        isi: ['Cocokkan kebijakan pendidikan dengan salah satu tujuan negara pada Alinea IV.'],
        poin: ['Lihat tujuan ke-3 pada Alinea IV Pembukaan UUD NRI Tahun 1945.'],
        contohAnalog: {
          tanya: 'Program beasiswa pendidikan dan pembangunan perpustakaan di wilayah 3T merupakan perwujudan langsung tujuan negara dalam Pembukaan UUD NRI Tahun 1945 alinea ke berapa dan bunyi tujuan yang mana?',
          langkah: [
            'Keempat tujuan negara tercantum dalam Alinea IV Pembukaan UUD NRI Tahun 1945.',
            'Beasiswa dan perpustakaan berkaitan langsung dengan peningkatan kualitas pendidikan rakyat.',
            'Cocokkan dengan rumusan tujuan ke-3: "mencerdaskan kehidupan bangsa".'
          ],
          hasil: 'Alinea IV Pembukaan UUD NRI Tahun 1945, yaitu tujuan "mencerdaskan kehidupan bangsa".',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Hati-Hati Urutan Pokok Pikiran Pembukaan ≠ Urutan 1–2–3–4–5!',
        isi: ['Ini jebakan favorit di ujian PPKn SMP kelas 8 dan 9!'],
        poin: [
          'Pokok Pikiran PERTAMA bukan Sila 1, melainkan SILA KE-3 (Persatuan)!',
          'Konvensi adalah aturan ketatanegaraan tidak tertulis yang tetap dipelihara, berbeda dengan hukum tertulis UUD.',
          "Pembukaan UUD NRI Tahun 1945 TIDAK boleh diubah oleh siapa pun karena memuat dasar negara Pancasila dan cita-cita proklamasi—mengubah Pembukaan berarti membubarkan negara hasil Proklamasi 17 Agustus 1945!"
        ],
      },
    ],
    ringkasCepat: [
      'UUD NRI Tahun 1945 adalah konstitusi dan hukum dasar tertulis tertinggi di Indonesia.',
      'Pembukaan UUD 1945 (4 alinea) memuat tujuan negara & Pancasila (Alinea IV) dan tidak boleh diubah.',
      'Amandemen dilakukan MPR sebanyak 4 kali (1999–2002) hanya pada pasal-pasal dengan tetap menjaga NKRI.',
      "Empat Pokok Pikiran Pembukaan UUD 1945 berturut-turut mencerminkan Sila 3 (Persatuan), Sila 5 (Keadilan Sosial), Sila 4 (Kedaulatan Rakyat), dan Sila 1–2 (Ketuhanan & Kemanusiaan)."
    ],
  },

  // --- PECAHAN ppkn-5: Demokrasi & Pemilu | Bela Negara & NKRI (SMP 7–9) ---
  'ppkn-5a-demokrasi-pemilu': {
    id: 'ppkn-5a-demokrasi-pemilu',
    mapel: 'pendidikan-pancasila',
    kelas: [7, 8, 9],
    judul: 'Demokrasi Pancasila dan Asas Pemilu LUBER JURDIL',
    durasiMenit: 7,
    babRef: { mapel: 'pendidikan-pancasila', index: 5 },
    keywords: ['demokrasi pancasila', 'pemilu', 'luber jurdil', 'kpu', 'bawaslu', 'pemilihan osis', 'suara rakyat'],
    visual: {
      svg: svgGrid4B220('Enam Asas Pemilu Indonesia: L U B E R  &  J U R D I L', [
        { head: 'L — LANGSUNG & U — UMUM', line1: 'Langsung: memilih sendiri tanpa diwakilkan', line2: 'Umum: terbuka bagi semua WNI yg memenuhi syarat', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
        { head: 'BE — BEBAS & R — RAHASIA', line1: 'Bebas: tanpa tekanan / paksaan siapa pun', line2: 'Rahasia: pilihan di bilik suara tak diketahui orang lain', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        { head: 'JUR — JUJUR', line1: 'Panitia, peserta, & pemilih berlaku jujur', line2: 'Tidak ada kecurangan hitung suara / politik uang', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        { head: 'DIL — ADIL', line1: 'Semua pemilih & calon diperlakukan setara', line2: 'Aturan kampanye & hak suara sama tanpa diskriminasi', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
      ]),
      caption: 'Pemilu di Indonesia dilaksanakan setiap 5 tahun sekali dengan asas Langsung, Umum, Bebas, Rahasia, Jujur, dan Adil.',
      alt: 'Empat kartu warna menguraikan enam asas Pemilu Indonesia: Langsung, Umum, Bebas, Rahasia, Jujur, dan Adil',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Demokrasi Pancasila: Dari Rakyat, Oleh Rakyat, untuk Rakyat',
        isi: [
          'Demokrasi berarti pemerintahan yang kekuasaan tertingginya berada di tangan rakyat. Demokrasi Pancasila memadukan kebebasan berpendapat dengan nilai ketuhanan, kemanusiaan, musyawarah mufakat, dan tanggung jawab hukum—bukan kebebasan tanpa batas.',
          'Wujud nyata demokrasi di negara kita adalah Pemilihan Umum (Pemilu) setiap 5 tahun sekali untuk memilih Presiden–Wakil Presiden, DPR, DPD, dan DPRD. Di sekolah, latihan demokrasi paling dekat adalah pemilihan Ketua OSIS secara LUBER JURDIL.',
          "Dalam Demokrasi Pancasila, rakyat memegang kekuasaan tertinggi melalui wakil yang dipilih secara langsung, umum, bebas, rahasia, jujur, dan adil (LUBER JURDIL). Di sekolah, kamu sudah berlatih demokrasi sejak dini saat memilih ketua kelas atau pengurus OSIS tanpa paksaan!"
        ],
        poin: [
          'Pasal 1 ayat (2) UUD NRI Tahun 1945: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar."',
          'Penyelenggara Pemilu: KPU (Komisi Pemilihan Umum) sebagai pelaksana, Bawaslu sebagai pengawas, dan DKPP sebagai penegak kode etik.',
          'Syarat utama pemilih dalam Pemilu nasional: WNI berusia ≥ 17 tahun atau sudah/pernah menikah dan terdaftar dalam daftar pemilih.'
        ],
        tabel: {
          headers: ['Asas Pemilu', 'Makna Singkat', 'Contoh Pelanggaran yang Dilarang'],
          rows: [
            ['Langsung', 'Pemilih mencoblos sendiri', 'Menitipkan surat suara ke orang lain'],
            ['Umum', 'Berlaku bagi semua WNI bersyarat', 'Melarang warga tertentu memilih karena suku'],
            ['Bebas', 'Menentukan pilihan sesuai hati nurani', 'Mengancam pemilih agar memilih calon tertentu'],
            ['Rahasia', 'Pilihan dijamin tidak diketahui orang lain', 'Memaksa pemilih memfoto surat suara di bilik'],
            ['Jujur & Adil', 'Tanpa manipulasi & perlakuan setara', 'Menggelembungkan suara atau politik uang'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Budaya Demokrasi di Lingkungan Sekolah',
        isi: ['Pelajar SMP mempraktikkan demokrasi setiap hari sebelum berusia 17 tahun!'],
        poin: [
          '1. Menyampaikan kritik dengan data dan bahasa santun, bukan ujaran kebencian.',
          '2. Ikut pemilihan Ketua OSIS secara jujur sesuai hati nurani (bukan ikut-ikutan/tekanan).',
          '3. Mendukung program pengurus OSIS terpilih walau bukan calon pilihan kita.'
        ],
        rumus: [
          { label: 'Asas Pemilu (Pasal 22E)', teks: 'LUBER (Langsung, Umum, Bebas, Rahasia) + JURDIL (Jujur, Adil) tiap 5 tahun' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengidentifikasi Pelanggaran Asas Pemilu',
        isi: ['Analisis kasus pemilihan Ketua OSIS di sekolah berikut.'],
        poin: ['Cocokkan perbuatan paksaan dengan salah satu dari enam asas LUBER JURDIL.'],
        contohAnalog: {
          tanya: 'Pada pemilihan Ketua OSIS, seorang kakak kelas mengintip ke bilik suara agar mengetahui siapa yang dipilih adik kelasnya. Asas pemilu manakah yang dilanggar?',
          langkah: [
            'Perhatikan tindakan pelanggarannya: mengintip isi pilihan pemilih di dalam bilik suara.',
            'Asas yang menjamin pilihan pemilih tidak diketahui oleh pihak mana pun adalah asas RAHASIA.',
            'Tindakan mengintip juga mengganggu rasa aman dalam asas BEBAS.'
          ],
          hasil: 'Melanggar asas Rahasia (sekaligus mengganggu kebebasan memilih).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Kebebasan Berpendapat Tetap Punya Batas Hukum & Etika!',
        isi: ['Demokrasi tidak berarti boleh menyebarkan fitnah atau merusak fasilitas umum.'],
        poin: [
          'Menyampaikan pendapat di muka umum dijamin UUD 1945 (Pasal 28E), tetapi wajib menghormati hak orang lain, tertib, dan tidak menyebarkan hoaks.',
          'Ingat: KPU = penyelenggara teknis Pemilu; Bawaslu = pengawas Pemilu (jangan tertukar!).',
          "Bedakan asas RAHASIA (pilihan pemilih di bilik suara tidak diketahui orang lain) dengan asas BEBAS (pemilih menentukan pilihan sesuai hati nurani tanpa tekanan/intimidasi)."
        ],
      },
    ],
    ringkasCepat: [
      'Demokrasi Pancasila menjunjung kedaulatan rakyat yang selaras dengan musyawarah dan aturan hukum.',
      'Enam asas Pemilu: Langsung, Umum, Bebas, Rahasia, Jujur, dan Adil (LUBER JURDIL) tiap 5 tahun.',
      'Penyelenggara Pemilu adalah KPU dan pengawasnya adalah Bawaslu; di sekolah dipraktikkan lewat pemilihan OSIS.',
      "Enam asas Pemilu di Indonesia adalah LUBER JURDIL: Langsung, Umum, Bebas, Rahasia, Jujur, dan Adil."
    ],
  },

  'ppkn-5b-bela-negara-nkri': {
    id: 'ppkn-5b-bela-negara-nkri',
    mapel: 'pendidikan-pancasila',
    kelas: [7, 8, 9],
    judul: 'Bela Negara, Wawasan Nusantara dan Keutuhan NKRI',
    durasiMenit: 7,
    babRef: { mapel: 'pendidikan-pancasila', index: 5 },
    keywords: ['bela negara', 'nkri', 'wawasan nusantara', 'pasal 27 ayat 3', 'ancaman nonmiliter', 'cinta tanah air', 'pelajar'],
    visual: {
      svg: svgCompareB220(
        'Bela Negara Bukan Hanya Angkat Senjata — Peran Pelajar Indonesia',
        {
          head: 'Ancaman Militer vs Nonmiliter',
          bg: '#fdecec',
          stroke: '#c0392b',
          accent: '#c0392b',
          lines: [
            '• Militer: agresi, pelanggaran wilayah',
            '• Nonmiliter: hoaks, perpecahan SARA,',
            '  narkoba, pencemaran, hilangnya budaya',
            '• TNI = komponen utama pertahanan',
          ],
        },
        {
          head: 'Wujud Bela Negara oleh Pelajar',
          bg: '#e6f7f1',
          stroke: '#146c51',
          accent: '#146c51',
          lines: [
            '✓ Belajar tekun & berprestasi (PKn)',
            '✓ Melestarikan budaya & produk lokal',
            '✓ Menolak hoaks & ujaran kebencian',
            '✓ Disiplin, Pramuka, PMR, Paskibra',
          ],
        },
        'Pasal 27 ayat (3) UUD NRI Tahun 1945: "Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."',
      ),
      caption: 'Sebagai komponen pendukung bangsa, pelajar ikut membela negara lewat belajar giat, prestasi, dan menjaga persatuan.',
      alt: 'Perbandingan ancaman militer/nonmiliter dan wujud nyata bela negara yang dapat dilakukan pelajar',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Makna Bela Negara dan Sistem Pertahanan Rakyat Semesta',
        isi: [
          'Bela negara adalah tekad, sikap, dan perilaku warga negara yang dijiwai kecintaan kepada NKRI berdasarkan Pancasila dan UUD 1945 dalam menjamin kelangsungan hidup bangsa. Banyak siswa mengira bela negara hanya tugas tentara—padahal Pasal 27 ayat (3) UUD 1945 menyatakan bela negara adalah HAK sekaligus KEWAJIBAN setiap warga negara sesuai profesinya!',
          'Wawasan Nusantara memandang Kepulauan Indonesia beserta lautan di antaranya sebagai SATU kesatuan utuh politik, ekonomi, sosial budaya, dan pertahanan keamanan (bukan terpisah oleh laut, melainkan dipersatukan oleh laut!).',
          "Bela negara (Pasal 27 Ayat 3 & Pasal 30 UUD NRI 1945) tidak melulu berarti mengangkat senjata di medan perang! Wawasan Nusantara memandang seluruh pulau dan lautan Indonesia sebagai satu kesatuan utuh politik, ekonomi, sosial budaya, dan pertahanan keamanan yang wajib dijaga tiap warga sesuai profesinya."
        ],
        poin: [
          'Pasal 30 ayat (1)–(2) UUD 1945: Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) — TNI & Polri sebagai kekuatan utama, rakyat sebagai kekuatan pendukung.',
          'Empat bentuk keikutsertaan bela negara (UU No. 3 Tahun 2002): (1) Pendidikan Kewarganegaraan, (2) Pelatihan dasar kemiliteran wajib, (3) Pengabdian sebagai prajurit TNI, (4) Pengabdian sesuai profesi.',
          'Lima nilai dasar bela negara: cinta tanah air, sadar berbangsa & bernegara, setia pada Pancasila, rela berkorban, dan memiliki kemampuan awal bela negara.'
        ],
        tabel: {
          headers: ['Profesi / Peran', 'Wujud Nyata Pengabdian Bela Negara'],
          rows: [
            ['Pelajar SMP', 'Belajar sungguh-sungguh, ikut Pendidikan Pancasila, Pramuka/PMR, anti-hoaks'],
            ['Atlet / Seniman', 'Mengharumkan nama Indonesia di ajang internasional & menjaga seni tradisi'],
            ['Dokter / Guru', 'Mengabdi melayani kesehatan & pendidikan rakyat hingga daerah terpencil'],
            ['Petani / Pengusaha', 'Menjaga ketahanan pangan dan memajukan produk dalam negeri'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Membedakan Dua Pasal Kunci Bela Negara di UUD 1945',
        isi: ['Dua pasal ini sangat sering muncul berpasangan di soal SMP!'],
        poin: [
          'Pasal 27 ayat (3): hak dan kewajiban ikut serta dalam UPAYA PEMBELAAN NEGARA.',
          'Pasal 30 ayat (1): hak dan kewajiban ikut serta dalam usaha PERTAHANAN DAN KEAMANAN NEGARA.'
        ],
        rumus: [
          { label: 'Wawasan Nusantara', teks: 'Laut & Pulau Indonesia = Satu Kesatuan Utuh (IPOLEKSOSBUDHANKAM)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Bela Negara Menghadapi Ancaman Nonmiliter Digital',
        isi: ['Amati peran siswa SMP saat menemukan berita bohong yang memecah belah antarwarga.'],
        poin: ['Ancaman nonmiliter dilawan dengan literasi kritis dan menjaga persatuan.'],
        contohAnalog: {
          tanya: 'Beredar pesan berantai yang menghasut kebencian antarsuku di grup obrolan warga. Tindakan bela negara apakah yang paling tepat dilakukan pelajar?',
          langkah: [
            'Kenali jenis ancamannya: ancaman nonmiliter di bidang sosial budaya yang merusak persatuan.',
            'Jangan meneruskan pesan tersebut; periksa kebenarannya lewat sumber resmi terlebih dahulu.',
            'Ingatkan anggota grup dengan sopan agar tidak menyebarkan kabar yang belum terverifikasi dan tetap menjaga kerukunan.'
          ],
          hasil: 'Tidak menyebarkan pesan hasutan tersebut, memverifikasi fakta dari sumber terpercaya, dan mengajak sekitar menjaga persatuan.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Bela Negara ≠ Wajib Berperang Bagi Pelajar!',
        isi: ['Soal ujian sering menjebak dengan pilihan "pelajar harus meninggalkan sekolah untuk ikut latihan senjata".'],
        poin: [
          'Jalur bela negara paling tepat bagi pelajar adalah melalui Pendidikan Pancasila/Kewarganegaraan, prestasi akademik/nonakademik, taat aturan, dan kegiatan ekstrakurikuler positif.',
          'Bedakan tugas utama TNI (pertahanan negara) dengan Polri (keamanan & ketertiban masyarakat serta penegakan hukum).',
          "Sistem pertahanan Indonesia adalah Sishankamrata (Sistem Pertahanan dan Keamanan Rakyat Semesta): TNI–Polri sebagai komponen utama, sedangkan seluruh rakyat dan sumber daya nasional sebagai komponen pendukung/cadangan."
        ],
      },
    ],
    ringkasCepat: [
      'Bela negara adalah hak dan kewajiban setiap warga negara (Pasal 27 ayat 3 UUD NRI Tahun 1945).',
      'Sishankamrata menempatkan TNI & Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung.',
      'Wujud bela negara pelajar: belajar giat, berprestasi, mencintai budaya lokal, disiplin, dan melawan hoaks.',
      "Wawasan Nusantara menyatukan seluruh daratan, perairan, dan ruang udara Indonesia dalam bingkai keutuhan NKRI."
    ],
  },

  // --- PENDALAMAN g1-ppkn-smp-* (SMP 7–9 dengan Visual SVG & Tabel) ---
  'g1-ppkn-smp-tata-urutan': {
    id: 'g1-ppkn-smp-tata-urutan',
    mapel: 'pendidikan-pancasila',
    kelas: [7, 8, 9],
    judul: 'Tata Urutan Peraturan Perundang-undangan (UU No. 12 Tahun 2011)',
    durasiMenit: 8,
    keywords: ['tata urutan', 'hierarki peraturan', 'uu no 12 tahun 2011', 'perppu', 'perpres', 'perda', 'lex superior'],
    visual: {
      svg: svgHierarchyPyramidB220(),
      caption: 'Aturan di tingkat lebih bawah TIDAK BOLEH bertentangan dengan aturan di atasnya; UUD NRI 1945 berada di puncak!',
      alt: 'Piramida 7 tingkat tata urutan peraturan perundang-undangan Indonesia menurut UU Nomor 12 Tahun 2011',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Peraturan Negara Disusun Bertingkat Seperti Piramida?',
        isi: [
          'Indonesia adalah negara hukum (Pasal 1 ayat 3 UUD NRI Tahun 1945). Agar ribuan aturan dari tingkat pusat sampai kabupaten/kota tidak saling bertabrakan, Pasal 7 UU Nomor 12 Tahun 2011 menetapkan tujuh jenjang tata urutan (hierarki) peraturan perundang-undangan.',
          'Berlaku asas "Lex superior derogat legi inferiori": hukum yang lebih tinggi mengesampingkan hukum yang lebih rendah. Jika sebuah Peraturan Daerah (Perda) bertentangan dengan Undang-Undang di atasnya, Perda tersebut dapat dibatalkan!',
          "Bayangkan piramida hukum seperti tangga berjenjang: peraturan di anak tangga bawah (seperti Perda Kabupaten/Kota) boleh merinci aturan lokal, tetapi isinya TIDAK PERNAH boleh bertentangan dengan peraturan di atasnya hingga puncak piramida, yaitu UUD NRI Tahun 1945!"
        ],
        poin: [
          '1. UUD NRI Tahun 1945 (ditetapkan MPR) · 2. Ketetapan MPR (Tap MPR).',
          '3. Undang-Undang (UU: DPR bersama Presiden) / Perppu (Presiden dalam kegentingan memaksa, wajib disetujui DPR).',
          '4. Peraturan Pemerintah (PP: Presiden untuk menjalankan UU) · 5. Peraturan Presiden (Perpres: Presiden).',
          '6. Peraturan Daerah Provinsi (DPRD Provinsi + Gubernur) · 7. Peraturan Daerah Kabupaten/Kota (DPRD Kab/Kota + Bupati/Wali Kota).'
        ],
        tabel: {
          headers: ['Tingkat', 'Jenis Peraturan', 'Lembaga Pembentuk'],
          rows: [
            ['1 & 2', 'UUD NRI 1945 & Tap MPR', 'MPR (Majelis Permusyawaratan Rakyat)'],
            ['3', 'UU / Perppu', 'DPR + Presiden (Perppu oleh Presiden lalu persetujuan DPR)'],
            ['4 & 5', 'PP & Perpres', 'Presiden (PP melaksanakan perintah UU)'],
            ['6 & 7', 'Perda Provinsi & Perda Kab/Kota', 'DPRD bersama Kepala Daerah (Gubernur / Bupati / Wali Kota)'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Jembatan Keledai 7 Tingkat Hierarki Hukum RI',
        isi: ['Hafalkan singkatan berurutan dari puncak piramida ke dasar!'],
        poin: [
          'UUD → Tap MPR → UU/Perppu → PP → Perpres → Perda Prov → Perda Kab/Kota.',
          'Asas pengujian (judicial review): UU terhadap UUD diuji oleh Mahkamah Konstitusi (MK); peraturan di bawah UU terhadap UU diuji oleh Mahkamah Agung (MA).'
        ],
        rumus: [
          { label: 'Uji Materi', teks: 'UU vs UUD 1945 → MK (Mahkamah Konstitusi)  ·  Di bawah UU vs UU → MA (Mahkamah Agung)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengurutkan Hierarki dan Lembaga Penguji',
        isi: ['Terapkan piramida 7 tingkat untuk membandingkan kedudukan PP, Perda, dan UU.'],
        poin: ['Tentukan dari paling tinggi ke paling rendah serta aturan jika terjadi pertentangan.'],
        contohAnalog: {
          tanya: 'Urutkan dari tingkat tertinggi ke terendah: Peraturan Presiden (Perpres), Peraturan Pemerintah (PP), Perda Kabupaten, dan Undang-Undang (UU). Mana lembaga penguji bila Perda bertentangan dengan UU?',
          langkah: [
            'Cocokkan posisi tiap peraturan pada piramida UU No. 12 Tahun 2011: UU (tingkat 3) → PP (tingkat 4) → Perpres (tingkat 5) → Perda Kabupaten (tingkat 7).',
            'Karena Perda berada di bawah UU, pengujiannya terhadap UU menjadi kewenangan Mahkamah Agung (MA).',
            'Simpulkan urutan dan nama lembaganya.'
          ],
          hasil: 'Urutan: UU → PP → Perpres → Perda Kabupaten. Lembaga pengujinya adalah Mahkamah Agung (MA).',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Posisi PP vs Perpres & Kewenangan MK vs MA!',
        isi: ['Dua pasangan ini paling sering menjadi jebakan di ujian SMP kelas 8 dan 9.'],
        poin: [
          'Peraturan Pemerintah (PP, tingkat 4) SELALU lebih tinggi daripada Peraturan Presiden (Perpres, tingkat 5)!',
          'UU vs UUD = Mahkamah Konstitusi (MK); peraturan di bawah UU (PP/Perpres/Perda) vs UU = Mahkamah Agung (MA).',
          "Jangan lewatkan TAP MPR pada urutan ke-2 tepat di bawah UUD NRI Tahun 1945 sesuai Pasal 7 Ayat (1) UU No. 12 Tahun 2011!"
        ],
      },
    ],
    ringkasCepat: [
      'Hierarki UU No. 12 Tahun 2011: UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota.',
      'Peraturan lebih rendah tidak boleh bertentangan dengan peraturan di atasnya.',
      'MK menguji UU terhadap UUD 1945; MA menguji peraturan di bawah UU terhadap UU.',
      "Urutan 7 tingkat (UU No. 12 Tahun 2011): UUD 1945 → TAP MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota."
    ],
  },

  'g1-ppkn-smp-sumpah-pemuda': {
    id: 'g1-ppkn-smp-sumpah-pemuda',
    mapel: 'pendidikan-pancasila',
    kelas: [8, 9],
    judul: 'Kebangkitan Nasional 1908 dan Semangat Sumpah Pemuda 1928',
    durasiMenit: 7,
    keywords: ['kebangkitan nasional', 'budi utomo', 'sumpah pemuda', '28 oktober 1928', 'kongres pemuda', 'persatuan pemuda'],
    visual: {
      svg: svgTimelineB220(
        'Tonggak Persatuan Bangsa: 1908 → 1928 → 1945',
        [
          { top: '20 Mei 1908', badge: '08', label: 'Budi Utomo', sub: 'Kebangkitan Nasional', color: '#4b35c4', bg: '#ece8ff' },
          { top: '28 Okt 1928', badge: '28', label: 'Sumpah Pemuda', sub: '1 Tanah Air, Bangsa, Bahasa', color: '#c0392b', bg: '#fdecec' },
          { top: '17 Agt 1945', badge: '45', label: 'Proklamasi RI', sub: 'Indonesia Merdeka!', color: '#146c51', bg: '#e6f7f1' },
        ],
        'Dari perjuangan kedaerahan yang mudah dipecah belah → menjadi gerakan nasional bersatu padu!',
      ),
      caption: 'Budi Utomo (1908) menyalakan kesadaran nasional, Sumpah Pemuda (1928) menyatukan tekad pemuda, hingga tercapai Proklamasi 1945.',
      alt: 'Garis waktu tonggak sejarah persatuan Indonesia: Budi Utomo 1908, Sumpah Pemuda 1928, dan Proklamasi 1945',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Mengapa Perjuangan Berubah dari Bersifat Kedaerahan ke Nasional?',
        isi: [
          'Sebelum tahun 1908, perlawanan terhadap penjajah berlangsung sendiri-sendiri di tiap daerah sehingga mudah dipatahkan dengan politik adu domba (devide et impera). Lahirnya organisasi modern pertama, Budi Utomo, pada 20 Mei 1908 oleh dr. Soetomo dkk. (atas gagasan dr. Wahidin Soedirohoesodo) menandai babak baru perjuangan lewat pendidikan dan organisasi—yang diperingati sebagai Hari Kebangkitan Nasional.',
          'Dua puluh tahun kemudian, organisasi pemuda kedaerahan (Jong Java, Jong Sumatranen Bond, Jong Ambon, Jong Celebes, dsb.) meleburkan ego daerahnya dalam Kongres Pemuda II pada 27–28 Oktober 1928 di Batavia dan melahirkan ikrar Sumpah Pemuda.',
          "Sebelum tahun 1908, perjuangan melawan penjajah masih bersifat kedaerahan dan mudah dipecah belah. Berdirinya Budi Utomo (20 Mei 1908 — Hari Kebangkitan Nasional) mengubah strategi menjadi perjuangan organisasi modern, lalu memuncak pada ikrar Sumpah Pemuda (28 Oktober 1928) yang menyatukan seluruh pemuda lintas pulau!"
        ],
        poin: [
          'Isi 3 Ikrar Sumpah Pemuda (28 Oktober 1928): (1) Bertumpah darah yang satu, tanah air Indonesia; (2) Berbangsa yang satu, bangsa Indonesia; (3) Menjunjung bahasa persatuan, bahasa Indonesia.',
          'Ketua Kongres Pemuda II: Soegondo Djojopoespito; Wakil: R. M. Djoko Marsaid; Sekretaris sekaligus penulis rumusan ikrar: Mohammad Yamin.',
          'Pada penutupan Kongres Pemuda II itulah lagu "Indonesia Raya" ciptaan W. R. Supratman pertama kali diperdengarkan dengan gesekan biola!'
        ],
        tabel: {
          headers: ['Peristiwa', 'Tanggal', 'Tokoh Kunci', 'Makna Utama'],
          rows: [
            ['Budi Utomo', '20 Mei 1908', 'dr. Soetomo & dr. Wahidin', 'Hari Kebangkitan Nasional — awal organisasi modern'],
            ['Kongres Pemuda I', '30 Apr–2 Mei 1926', 'M. Tabrani', 'Menggagas persatuan organisasi pemuda daerah'],
            ['Kongres Pemuda II', '27–28 Okt 1928', 'Soegondo, Moh. Yamin, W.R. Supratman', 'Ikrar Sumpah Pemuda & pengenalan Indonesia Raya'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Cermati Redaksi Asli Butir Ketiga Sumpah Pemuda!',
        isi: ['Perhatikan kata kerja berbeda pada butir 1–2 vs butir 3!'],
        poin: [
          'Butir 1 & 2 memakai "MENGAKU" (satu tanah air, satu bangsa).',
          'Butir 3 memakai "MENJUNJUNG BAHASA PERSATUAN, BAHASA INDONESIA" — bukan menghapus bahasa daerah, melainkan menjadikan Bahasa Indonesia pemersatu sambil tetap melestarikan ratusan bahasa daerah!'
        ],
        rumus: [
          { label: 'Trilogi Sumpah Pemuda', teks: 'Satu Tanah Air · Satu Bangsa · Menjunjung Bahasa Persatuan (Bahasa Indonesia)' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Mengamalkan Semangat Sumpah Pemuda Masa Kini',
        isi: ['Hubungkan teladan pemuda 1928 dengan peran nyata pelajar SMP hari ini.'],
        poin: ['Cari tindakan yang memperkuat persatuan, bahasa, dan prestasi anak muda.'],
        contohAnalog: {
          tanya: 'Mengapa butir ketiga Sumpah Pemuda berbunyi "menjunjung bahasa persatuan, bahasa Indonesia" dan bukan "berbahasa satu"?',
          langkah: [
            'Indonesia memiliki ratusan bahasa daerah (Jawa, Sunda, Minang, Bugis, Batak, Papua, dll.) yang merupakan kekayaan budaya bangsa.',
            'Jika berbunyi "berbahasa satu", seolah-olah bahasa daerah harus dihapus.',
            'Kata "menjunjung bahasa persatuan" menunjukkan kearifan pemuda 1928: Bahasa Indonesia mempersatukan seluruh suku, sementara bahasa daerah tetap dihormati dan dilestarikan.'
          ],
          hasil: 'Agar Bahasa Indonesia menjadi pemersatu antarsuku tanpa menghapus atau mematikan keberagaman bahasa daerah Nusantara.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Jangan Tertukar Ketua vs Penggagas Budi Utomo!',
        isi: ['Dua nama tokoh 1908 ini sering dipertanyakan di soal SMP.'],
        poin: [
          'Penggagas ide dana belajar & organisasi: dr. Wahidin Soedirohoesodo.',
          'Ketua pertama Budi Utomo (mahasiswa STOVIA): dr. Soetomo.',
          "Perhatikan ketepatan isi ikrar Sumpah Pemuda ketiga: \"menjunjung bahasa persatuan, bahasa Indonesia\" (bukan \"berbahasa satu\" secara sempit—bahasa daerah tetap dihormati dan dilestarikan!)."
        ],
      },
    ],
    ringkasCepat: [
      '20 Mei 1908 (Budi Utomo) = Hari Kebangkitan Nasional; perjuangan beralih dari kedaerahan ke organisasi modern nasional.',
      '28 Oktober 1928 (Kongres Pemuda II) melahirkan Sumpah Pemuda: satu tanah air, satu bangsa, dan menjunjung bahasa persatuan Bahasa Indonesia.',
      'Lagu "Indonesia Raya" pertama kali diperdengarkan W. R. Supratman dengan biola pada Kongres Pemuda II.',
      "Tiga ikrar Sumpah Pemuda 28 Oktober 1928: bertumpah darah satu (Indonesia), berbangsa satu (Indonesia), dan menjunjung bahasa persatuan (Bahasa Indonesia)."
    ],
  },

  'g1-ppkn-smp-kedaulatan-nkri': {
    id: 'g1-ppkn-smp-kedaulatan-nkri',
    mapel: 'pendidikan-pancasila',
    kelas: [8, 9],
    judul: 'Kedaulatan Rakyat, Lembaga Negara dan Otonomi Daerah',
    durasiMenit: 8,
    keywords: ['kedaulatan rakyat', 'lembaga negara', 'presiden', 'dpr', 'mpr', 'mk', 'ma', 'bpk', 'otonomi daerah'],
    visual: {
      svg: svgGrid4B220('Pembagian Kekuasaan Lembaga Negara Indonesia (Pasca-Amandemen)', [
        { head: 'EKSEKUTIF (Pelaksana UU)', line1: 'Presiden & Wakil Presiden', line2: 'Kepala negara + kepala pemerintahan (dibantu menteri)', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
        { head: 'LEGISLATIF (Pembentuk UU)', line1: 'MPR · DPR · DPD', line2: 'DPR: Legislasi, Anggaran (APBN), Pengawasan', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
        { head: 'YUDIKATIF (Kehakiman)', line1: 'MA · MK · KY', line2: 'Menegakkan hukum & keadilan secara merdeka', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
        { head: 'EKSAMINATIF (Keuangan)', line1: 'BPK (Badan Pemeriksa Keuangan)', line2: 'Memeriksa pengelolaan & tanggung jawab keuangan negara', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
      ]),
      caption: 'Semua lembaga tinggi negara berkedudukan sejajar di bawah UUD NRI Tahun 1945 dan saling mengawasi (checks and balances).',
      alt: 'Empat kartu pembagian kekuasaan lembaga negara Indonesia: Eksekutif, Legislatif, Yudikatif, dan Eksaminatif BPK',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Kedaulatan Rakyat, Pembagian Kekuasaan & Otonomi Daerah',
        isi: [
          'Kedaulatan adalah kekuasaan tertinggi dalam suatu negara (sifatnya asli, permanen, tunggal, dan tidak terbatas). Indonesia menganut teori Kedaulatan Rakyat sekaligus Kedaulatan Hukum: rakyat pemegang kekuasaan tertinggi, tetapi pelaksanaannya tetap tunduk pada UUD NRI Tahun 1945.',
          'Karena wilayah Indonesia sangat luas, diterapkan asas Desentralisasi / Otonomi Daerah: pemerintah daerah diberi kewenangan mengatur urusan daerahnya sendiri dalam bingkai NKRI, kecuali 6 urusan absolut yang tetap dipegang pemerintah pusat.',
          "Menurut Pasal 1 Ayat (2) UUD NRI Tahun 1945, kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD. Agar roda pemerintahan dekat dengan kebutuhan warga di pelosok pulau, Indonesia menerapkan Otonomi Daerah sambil tetap menjaga 6 urusan strategis absolut di tangan pemerintah pusat."
        ],
        poin: [
          'Tiga fungsi DPR: Legislasi (membentuk UU bersama Presiden), Anggaran (membahas APBN), dan Pengawasan (mengawasi kinerja pemerintah).',
          'Kewenangan MK: menguji UU terhadap UUD 1945, memutus sengketa hasil Pemilu, memutus sengketa antarlembaga negara, memutus pembubaran parpol.',
          'Enam urusan absolut pemerintah pusat (TIDAK diserahkan ke daerah): Politik luar negeri, Pertahanan, Keamanan, Yustisi (peradilan), Moneter & fiskal nasional (mata uang/pajak pusat), dan Agama.'
        ],
        tabel: {
          headers: ['Lembaga', 'Rumpun', 'Tugas Pokok Utama'],
          rows: [
            ['Presiden', 'Eksekutif', 'Menjalankan pemerintahan & UU (sistem presidensial)'],
            ['DPR', 'Legislatif', 'Fungsi legislasi, anggaran (APBN), dan pengawasan'],
            ['MPR', 'Legislatif', 'Mengubah & menetapkan UUD, melantik Presiden/Wapres'],
            ['MA & MK', 'Yudikatif', 'Kasasi & uji aturan di bawah UU (MA); uji UU & sengketa Pemilu (MK)'],
            ['BPK', 'Eksaminatif', 'Memeriksa pengelolaan keuangan negara secara mandiri'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Jembatan Keledai 6 Urusan Absolut Pemerintah Pusat',
        isi: ['Ingat 6 urusan yang HANYA boleh diatur pemerintah pusat di Jakarta!'],
        poin: [
          'POL-HAN-KAM-YUS-MON-AG: Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter/fiskal, dan Agama.',
          'Urusan seperti pendidikan daerah, kesehatan daerah, pariwisata, pasar, dan kebersihan kota dapat dikelola lewat Otonomi Daerah!'
        ],
        rumus: [
          { label: '6 Urusan Pusat', teks: 'Politik LN · Pertahanan · Keamanan · Yustisi · Moneter/Fiskal · Agama' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Membedakan Kewenangan Pemerintah Pusat vs Daerah',
        isi: ['Uji apakah pencetakan mata uang rupiah boleh dilakukan oleh pemerintah provinsi.'],
        poin: ['Cocokkan dengan 6 urusan absolut pemerintah pusat!'],
        contohAnalog: {
          tanya: 'Bolehkah sebuah pemerintah provinsi menerbitkan mata uang sendiri atau membentuk tentara sendiri atas nama otonomi daerah? Jelaskan alasannya.',
          langkah: [
            'Periksa 6 urusan absolut pemerintah pusat: moneter/fiskal nasional (mata uang) dan pertahanan (tentara/TNI) termasuk di dalamnya.',
            'Otonomi daerah berjalan dalam bingkai Negara Kesatuan (NKRI), bukan negara bagian merdeka.',
            'Oleh karena itu, kedua urusan tersebut mutlak menjadi kewenangan pemerintah pusat.'
          ],
          hasil: 'Tidak boleh, karena urusan moneter (mata uang) dan pertahanan merupakan bagian dari 6 urusan absolut pemerintah pusat demi menjaga keutuhan NKRI.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Pasca-Amandemen, MPR Bukan Lagi Lembaga Tertinggi Negara!',
        isi: ['Pembaruan penting pasca-amandemen UUD 1945 ini sering menjadi jebakan ujian SMP.'],
        poin: [
          'Sebelum amandemen, MPR adalah lembaga tertinggi; SESUDAH amandemen, kedaulatan langsung di tangan rakyat dan semua lembaga negara (MPR, DPR, Presiden, MA, MK, BPK) berkedudukan SEJAJAR di bawah UUD 1945.',
          'Dalam sistem presidensial, Presiden TIDAK bertanggung jawab kepada DPR dan tidak dapat membubarkan DPR.',
          "Indonesia adalah negara KESATUAN (NKRI) yang menerapkan desentralisasi/otonomi daerah—BUKAN negara federal/serikat yang terdiri atas negara bagian berdaulat sendiri."
        ],
      },
    ],
    ringkasCepat: [
      'Indonesia menganut Kedaulatan Rakyat dan Kedaulatan Hukum (Pasal 1 ayat 2 & 3 UUD 1945).',
      'Lembaga negara (Eksekutif, Legislatif, Yudikatif, BPK) berkedudukan sejajar di bawah UUD 1945.',
      'Enam urusan absolut pusat dalam otonomi daerah: Politik LN, Pertahanan, Keamanan, Yustisi, Moneter/Fiskal, dan Agama.',
      "Dalam sistem presidensial Indonesia, Presiden adalah kepala negara sekaligus kepala pemerintahan yang dipilih langsung oleh rakyat."
    ],
  },

  'g1-ppkn-smp-harmoni-global': {
    id: 'g1-ppkn-smp-harmoni-global',
    mapel: 'pendidikan-pancasila',
    kelas: [7, 8, 9],
    judul: 'Harmoni dalam Keberagaman dan Etika Kewargaan Digital',
    durasiMenit: 7,
    keywords: ['harmoni keberagaman', 'etika digital', 'saring sebelum sharing', 'jejak digital', 'globalisasi', 'anti perundungan', 'hoaks'],
    visual: {
      svg: svgFlowB220(
        'Saringan 4 Langkah Kewargaan Digital — Saring Sebelum Sharing!',
        [
          { head: '1. Cek Sumber', line1: 'Apakah dari media /', line2: 'lembaga resmi jelas?', bg: '#ece8ff', stroke: '#5840d6', accent: '#4b35c4' },
          { head: '2. Cek Fakta', line1: 'Bandingkan ≥ 2 sumber', line2: '& tanggal terbitnya', bg: '#e6f7f1', stroke: '#146c51', accent: '#146c51' },
          { head: '3. Cek Etika', line1: 'Bermanfaat? Tidak', line2: 'menyakiti / SARA?', bg: '#fff5d6', stroke: '#b07200', accent: '#b07200' },
          { head: '4. Jaga Privasi', line1: 'Rahasiakan password,', line2: 'OTP & alamat rumah', bg: '#fdecec', stroke: '#c0392b', accent: '#c0392b' },
        ],
        'Jejak digital bertahan sangat lama — jadikan ruang internet sehangat dan sesantun ruang kelas nyata!',
      ),
      caption: 'Etika kewargaan digital menerapkan nilai Pancasila di dunia maya: jujur, santun, kritis terhadap hoaks, dan peduli privasi.',
      alt: 'Diagram 4 langkah etika kewargaan digital: cek sumber, cek fakta, cek etika, dan jaga privasi',
    },
    sections: [
      {
        id: 'konsep',
        judul: 'Menjaga Harmoni Budaya di Era Globalisasi & Ruang Digital',
        isi: [
          'Globalisasi memudahkan kita mengenal ilmu pengetahuan, teknologi, dan budaya dari seluruh dunia hanya lewat satu layar ponsel. Dampak positifnya luar biasa, tetapi kita juga menghadapi tantangan berupa hoaks, perundungan siber (cyberbullying), gaya hidup konsumtif, serta lunturnya jati diri budaya lokal.',
          'Kewargaan digital yang berlandaskan Pancasila berarti membawa kesantunan, toleransi, dan tanggung jawab dari dunia nyata ke setiap komentar, pesan, dan unggahan di internet.',
          "Di era internet, satu komentar atau unggahan di media sosial bisa terbaca ribuan orang dalam hitungan detik dan meninggalkan jejak digital permanen. Menjadi warga digital yang cerdas berarti menerapkan nilai Pancasila di layar gawai: saring informasi sebelum berbagi, santun berkomentar, dan lindungi data pribadi!"
        ],
        poin: [
          'Saring sebelum sharing: jangan meneruskan berita sensasional tanpa mengecek sumber resmi, tanggal, dan keaslian foto/videonya.',
          'Jejak digital (digital footprint): setiap komentar dan unggahan dapat tersimpan selamanya — tulislah hanya hal yang patut kamu pertanggungjawabkan.',
          'Sikap bijak menghadapi globalisasi: selektif menyerap ilmu dan etos kerja positif, sambil menolak hal yang bertentangan dengan nilai Pancasila dan tetap bangga pada budaya Nusantara.'
        ],
        tabel: {
          headers: ['Situasi di Ruang Digital', 'Tindakan Warga Digital Bijak (✓)', 'Tindakan Berisiko (✗)'],
          rows: [
            ['Menerima pesan berantai heboh', 'Verifikasi ke situs resmi; hentikan bila palsu', 'Langsung teruskan ke semua grup'],
            ['Melihat teman diejek di kolom komentar', 'Beri dukungan sopan, laporkan (report), beri tahu guru/ortu', 'Ikut menertawakan atau membalas kasar'],
            ['Diminta kode OTP / alamat rumah online', 'Tolak dan lindungi data pribadi segera', 'Membagikan demi hadiah undian palsu'],
          ],
        },
      },
      {
        id: 'rumus',
        judul: 'Rumus T.H.I.N.K. Sebelum Menulis Komentar Online',
        isi: ['Gunakan 5 uji singkat sebelum menekan tombol "Kirim"!'],
        poin: [
          'T (True) — Apakah benar sesuai fakta?',
          'H (Helpful) — Apakah membantu orang lain?',
          'I (Inspiring) — Apakah membawa kebaikan?',
          'N (Necessary) — Apakah memang perlu diunggah?',
          'K (Kind) — Apakah bahasanya santun dan tidak melukai hati?'
        ],
        rumus: [
          { label: 'Filter Globalisasi', teks: 'Pancasila sebagai Filter → Terima Ilmu & Inovasi Positif · Tolak Hoaks & Perpecahan' },
        ],
      },
      {
        id: 'contoh',
        judul: 'Contoh Menerapkan Etika Digital Saat Menghadapi Berita Heboh',
        isi: ['Tentukan langkah cerdas ketika menerima tautan "libur sekolah mendadak" dari akun tidak resmi.'],
        poin: ['Bandingkan informasi dengan pengumuman resmi sekolah atau dinas pendidikan.'],
        contohAnalog: {
          tanya: 'Di media sosial beredar tangkapan layar buram berisi kabar "besok seluruh sekolah diliburkan" tanpa logo resmi dan tanpa tanggal yang jelas. Apa langkah paling bijak yang harus dilakukan siswa?',
          langkah: [
            'Kenali ciri hoaks: gambar buram, tanpa nama penerbit resmi, dan tanpa tanggal pasti.',
            'Jangan meneruskan tangkapan layar itu ke grup kelas agar tidak menimbulkan kepanikan.',
            'Konfirmasi langsung ke saluran resmi sekolah, wali kelas, atau situs resmi Dinas Pendidikan setempat.'
          ],
          hasil: 'Tidak meneruskan kabar tersebut dan memverifikasinya terlebih dahulu melalui pengumuman resmi sekolah atau wali kelas.',
        },
      },
      {
        id: 'hati-hati',
        judul: 'Hati-Hati: Akun Anonim Tetap Terikat Etika dan Hukum!',
        isi: ['Sebagian orang mengira memakai nama samaran di internet membuat mereka bebas menghina orang lain.'],
        poin: [
          'Fitnah, perundungan siber, dan penyebaran hoaks melanggar Norma Kesusilaan, Norma Kesopanan, sekaligus aturan hukum informasi elektronik yang berlaku.',
          'Hormati hak cipta: selalu cantumkan sumber saat mengutip tulisan, foto, atau karya orang lain untuk tugas sekolah.',
          "Jangan pernah membagikan kode OTP, kata sandi, alamat rumah lengkap, atau foto kartu identitas pribadi ke orang asing maupun kolom komentar publik."
        ],
      },
    ],
    ringkasCepat: [
      'Gunakan Pancasila sebagai filter menghadapi globalisasi: serap hal positif, jaga budaya bangsa.',
      'Terapkan prinsip "Saring Sebelum Sharing" dan cek sumber resmi untuk memutus rantai hoaks.',
      'Jaga jejak digital, lindungi data pribadi/OTP, tolak cyberbullying, dan cantumkan sumber karya.',
      "Terapkan rumus \"Saring Sebelum Sharing\": cek sumber, cek tanggal, dan cek dampak kata-kata sebelum mengirim pesan digital."
    ],
  },
};

if (typeof globalThis !== 'undefined') {
  globalThis.KokoModulPartB220 = MODUL_PART_B_220;
}
