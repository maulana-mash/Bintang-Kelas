// Visual-First Interactive Stimulus & Fase Fondasi (PAUD/TK) Engine — Bintang Kelas v2.2.0
// Pure SVG + interactive tap-to-count (0 KB gambar eksternal, 100% offline).

export const PAUD_ELEMEN_220 = [
  { key: 'semua', label: 'Semua Tema Bermain', warna: 'violet' },
  { key: 'budi', label: 'Nilai Agama & Budi Pekerti', warna: 'emerald' },
  { key: 'jati', label: 'Jati Diri & Kebiasaan Baik', warna: 'amber' },
  { key: 'steam', label: 'Literasi, Berhitung & Sains Awal', warna: 'sky' },
];

// Pemetaan stop peta G-v19-*-0 ke 3 Elemen CP Fase Fondasi (Kurikulum Merdeka PAUD)
export function paudElemenForStop220(stop) {
  if (stop === 'harmoni') return 'budi';
  if (stop === 'explorer') return 'jati';
  return 'steam';
}

// Pemetaan aktivitas preschool (PAUD/TK A/TK B) ke Elemen Fase Fondasi + SVG badge mini
export function paudActivityMeta220(stageId, idx, title) {
  const t = String(title || '').toLowerCase();
  if (/kebiasaan baik|sopan|berbagi|doa|tolong|rapi/.test(t)) return { elemen: 'jati', badge: 'Jati Diri', icon: 'sun', color: '#f59f00', bg: '#fff4d6' };
  if (/bagian tubuh/.test(t)) return { elemen: 'jati', badge: 'Jati Diri', icon: 'body', color: '#ec4899', bg: '#ffe3f1' };
  if (/warna/.test(t)) return { elemen: 'steam', badge: 'Warna & Pola', icon: 'colors', color: '#7950f2', bg: '#efe9ff' };
  if (/lingkaran|persegi|segitiga|bentuk/.test(t)) return { elemen: 'steam', badge: 'Bentuk', icon: 'shapes', color: '#1098ad', bg: '#e3fafc' };
  if (/besar|panjang/.test(t)) return { elemen: 'steam', badge: 'Ukuran', icon: 'size', color: '#2f9e44', bg: '#e6f9ed' };
  if (/hewan|suara/.test(t)) return { elemen: 'steam', badge: 'Alam & Hewan', icon: 'leaf', color: '#37b24d', bg: '#e8faec' };
  if (/huruf|suku kata|membaca|kata/.test(t)) return { elemen: 'steam', badge: 'Literasi', icon: 'abc', color: '#4263eb', bg: '#e7edff' };
  if (/jam|waktu/.test(t)) return { elemen: 'steam', badge: 'Waktu', icon: 'clock', color: '#e8590c', bg: '#fff0e6' };
  return { elemen: 'steam', badge: 'Berhitung', icon: 'count', color: '#e03131', bg: '#ffe8e8' };
}

export function paudMiniIcon220(icon) {
  const map = {
    count: `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="24" cy="27" r="14" fill="#ff5a5f"/><path d="M24 13c0-5 4-8 8-8-1 5-4 8-8 8z" fill="#40c057"/><path d="M18 22a4 6 0 0 0-2 8" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".65"/></svg>`,
    colors: `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="17" cy="18" r="9" fill="#ff6b6b"/><circle cx="31" cy="18" r="9" fill="#ffd43b"/><circle cx="24" cy="31" r="9" fill="#339af0"/></svg>`,
    shapes: `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="14" cy="16" r="8" fill="#fcc419"/><rect x="26" y="8" width="15" height="15" rx="3" fill="#4dabf7"/><polygon points="24,25 36,42 12,42" fill="#51cf66"/></svg>`,
    size: `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="14" cy="30" r="7" fill="#74c0fc"/><circle cx="32" cy="24" r="13" fill="#339af0"/></svg>`,
    body: `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="24" cy="24" r="16" fill="#ffd8a8"/><circle cx="18" cy="21" r="2.6" fill="#2b2b2b"/><circle cx="30" cy="21" r="2.6" fill="#2b2b2b"/><circle cx="14" cy="27" r="3" fill="#ff8787" opacity=".45"/><circle cx="34" cy="27" r="3" fill="#ff8787" opacity=".45"/><path d="M18 29q6 6 12 0" stroke="#c92a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`,
    leaf: `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M10 36C10 18 24 8 40 8c0 16-10 30-28 30z" fill="#51cf66"/><path d="M12 36C20 26 28 19 36 12" stroke="#2b8a3e" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>`,
    abc: `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><rect x="6" y="10" width="22" height="22" rx="6" fill="#4c6ef5"/><rect x="20" y="18" width="22" height="22" rx="6" fill="#ff922b"/><text x="17" y="26" text-anchor="middle" fill="#fff" font-weight="900" font-size="14" font-family="Fredoka,sans-serif">A</text><text x="31" y="34" text-anchor="middle" fill="#fff" font-weight="900" font-size="14" font-family="Fredoka,sans-serif">B</text></svg>`,
    clock: `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="24" cy="24" r="17" fill="#fff" stroke="#f76707" stroke-width="4"/><path d="M24 24V13M24 24l8 5" stroke="#241e54" stroke-width="3.2" stroke-linecap="round"/><circle cx="24" cy="24" r="2.6" fill="#f76707"/></svg>`,
    sun: `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="24" cy="24" r="10" fill="#fcc419"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l3.5 3.5M33.5 33.5L37 37M37 11l-3.5 3.5M14.5 33.5L11 37" stroke="#f59f00" stroke-width="3.2" stroke-linecap="round"/></svg>`,
  };
  return map[icon] || map.count;
}

const COLOR_HEX_220 = {
  merah: '#fa5252',
  biru: '#339af0',
  kuning: '#fcc419',
  hijau: '#40c057',
  jingga: '#ff922b',
  oranye: '#ff922b',
  ungu: '#9775fa',
  putih: '#ffffff',
  hitam: '#343a40',
  'merah muda': '#f06595',
  pink: '#f06595',
  cokelat: '#a66d3c',
  coklat: '#a66d3c',
  emas: '#fab005',
  perak: '#adb5bd',
};

function itemSvg220(kind, fill) {
  const k = String(kind || 'star');
  if (k === 'apple') {
    const f = fill || '#fa5252';
    return `<svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true"><circle cx="22" cy="25" r="13" fill="${f}"/><path d="M22 12c0-4 3-7 7-7-1 4-3 7-7 7z" fill="#40c057"/><path d="M16 21a4 6 0 0 0-2 7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/></svg>`;
  }
  if (k === 'fish') {
    const f = fill || '#339af0';
    return `<svg viewBox="0 0 48 40" width="44" height="36" aria-hidden="true"><polygon points="34,20 46,10 46,30" fill="${f}" opacity=".85"/><ellipse cx="21" cy="20" rx="16" ry="11" fill="${f}"/><circle cx="13" cy="17" r="2.6" fill="#fff"/><circle cx="12.5" cy="17" r="1.3" fill="#241e54"/></svg>`;
  }
  if (k === 'leaf') {
    return `<svg viewBox="0 0 44 44" width="38" height="38" aria-hidden="true"><path d="M8 34C8 17 20 8 36 8c0 16-9 28-26 28z" fill="${fill || '#40c057'}"/><path d="M10 34c8-9 15-15 23-22" stroke="#2b8a3e" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>`;
  }
  if (k === 'cake') {
    return `<svg viewBox="0 0 44 44" width="38" height="38" aria-hidden="true"><polygon points="11,22 33,22 30,37 14,37" fill="#e8b87d"/><path d="M9 22c0-8 6-12 13-12s13 4 13 12z" fill="${fill || '#f783ac'}"/><circle cx="22" cy="9" r="3.4" fill="#fa5252"/></svg>`;
  }
  if (k === 'ball') {
    const f = fill || '#4dabf7';
    return `<svg viewBox="0 0 44 44" width="38" height="38" aria-hidden="true"><circle cx="22" cy="22" r="15" fill="${f}"/><path d="M10 15q12 10 24-1M10 29q12-10 24 1" stroke="#fff" stroke-width="2" fill="none" opacity=".55"/></svg>`;
  }
  if (k === 'flower') {
    return `<svg viewBox="0 0 44 44" width="38" height="38" aria-hidden="true"><circle cx="22" cy="11" r="6.5" fill="${fill || '#f06595'}"/><circle cx="33" cy="20" r="6.5" fill="${fill || '#f06595'}"/><circle cx="28" cy="32" r="6.5" fill="${fill || '#f06595'}"/><circle cx="16" cy="32" r="6.5" fill="${fill || '#f06595'}"/><circle cx="11" cy="20" r="6.5" fill="${fill || '#f06595'}"/><circle cx="22" cy="22" r="6" fill="#fcc419"/></svg>`;
  }
  return `<svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true"><polygon points="22,4 27.6,15.4 40,17.2 31,26 33.1,38.4 22,32.5 10.9,38.4 13,26 4,17.2 16.4,15.4" fill="${fill || '#fcc419'}" stroke="#f08c00" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
}

function detectObject220(txt) {
  if (/apel|buah|jeruk|mangga/.test(txt)) return 'apple';
  if (/ikan|gelembung|paus|kerang/.test(txt)) return 'fish';
  if (/daun|pohon|tunas|biji/.test(txt)) return 'leaf';
  if (/kue|roti|donat|permen/.test(txt)) return 'cake';
  if (/bunga|mawar|melati/.test(txt)) return 'flower';
  if (/bola|balon|roda/.test(txt)) return 'ball';
  return 'star';
}

function detectColorFill220(seg) {
  for (const [name, hex] of Object.entries(COLOR_HEX_220)) {
    if (new RegExp(`\\b${name}\\b`, 'i').test(seg)) return hex;
  }
  return null;
}

function shapeBadgeSvg220(name) {
  if (/bulat|lingkaran|bola|roda/.test(name)) return `<svg viewBox="0 0 80 80" width="76" height="76" aria-hidden="true"><circle cx="40" cy="40" r="30" fill="#fcc419" stroke="#e67700" stroke-width="4"/></svg>`;
  if (/segitiga/.test(name)) return `<svg viewBox="0 0 80 80" width="76" height="76" aria-hidden="true"><polygon points="40,10 72,68 8,68" fill="#51cf66" stroke="#2b8a3e" stroke-width="4" stroke-linejoin="round"/></svg>`;
  if (/persegi|kotak|kubus/.test(name)) return `<svg viewBox="0 0 80 80" width="76" height="76" aria-hidden="true"><rect x="12" y="12" width="56" height="56" rx="10" fill="#4dabf7" stroke="#1971c2" stroke-width="4"/></svg>`;
  if (/bintang/.test(name)) return `<svg viewBox="0 0 80 80" width="76" height="76" aria-hidden="true"><polygon points="40,6 49.5,27 72,29.5 55,44.5 59.5,67 40,55.5 20.5,67 25,44.5 8,29.5 30.5,27" fill="#ffd43b" stroke="#f08c00" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
  return '';
}

function tapGroup220(count, kind, fill, crossed = 0, label = '') {
  const n = Math.min(12, Math.max(0, Number(count) || 0));
  const chips = Array.from({ length: n }, (_, i) => {
    const isOut = i >= n - crossed;
    return `<button type="button" class="paudTap220 ${isOut ? 'isOut220' : ''}" aria-label="Hitung benda ${i + 1}">${itemSvg220(kind, fill)}</button>`;
  }).join('');
  return `<div class="paudGroup220">${label ? `<span class="paudGLabel220">${label}</span>` : ''}<div class="paudItems220">${chips}</div></div>`;
}

// Otomatis ubah soal teks PAUD/TK (G-v19-*-0 & preschool) menjadi stimulus visual interaktif!
export function paudAutoArt220(s) {
  if (!s || !s.tanya) return '';
  const q = String(s.tanya);
  const low = q.toLowerCase();
  const obj = detectObject220(low);

  // 1. Pola warna berurutan: "kuning, biru, kuning, biru"
  const colorList = low.match(/(merah muda|merah|biru|kuning|hijau|jingga|oranye|ungu|putih|hitam|pink|cokelat|coklat)/g);
  if (/bergantian|pola|lanjut|berikutnya/.test(low) && colorList && colorList.length >= 3) {
    const tiles = colorList.slice(0, 6).map((c) => {
      const hex = COLOR_HEX_220[c] || '#ced4da';
      const border = c === 'putih' ? 'border:2px solid #cbd5e1;' : '';
      return `<span class="paudPatTile220" style="background:${hex};${border}" title="${c}" aria-label="${c}"></span>`;
    }).join('');
    return `<div class="paudVis220 paudPattern220" aria-label="Pola warna bergambar">${tiles}<span class="paudPatAsk220">?</span></div>`;
  }

  // 1b. Pola urutan angka: "1, 2, 3, 4"
  const numSeq = low.match(/\b(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d+))?(?:\s*,\s*(\d+))?/);
  if (numSeq) {
    const nums = numSeq.slice(1).filter(Boolean);
    const blocks = nums.map((n, idx) => `<span class="paudNumTile220" data-tone="${idx % 4}">${n}</span>`).join('');
    return `<div class="paudVis220 paudPattern220" aria-label="Urutan angka">${blocks}<span class="paudPatAsk220">?</span></div>`;
  }

  // 2. Pengurangan: "membawa 5 kue ... memakan/ambil/hilang/memberi 2"
  const subM = low.match(/(\d+)\s+([a-z]+).*?(?:makan|memakan|ambil|diambil|memberi|diberikan|hilang|jatuh|pecah|terbang|pulang|pergi)\s+(\d+)/);
  if (subM) {
    const a = Number(subM[1]), b = Number(subM[3]);
    if (a >= 2 && a <= 10 && b >= 1 && b < a) {
      return `<div class="paudVis220" data-paud-count="true">
        ${tapGroup220(a, detectObject220(subM[2]), detectColorFill220(q), b, 'Awal')}
        <span class="paudOp220 minus">−${b}</span>
        <span class="paudCounter220" aria-live="polite">Ketuk untuk hitung</span>
      </div>`;
    }
  }

  // 3. Perbandingan/Penjumlahan "X <obj A> [di kiri/kanan/meja] dan/lalu Y <obj B>"
  const twoM = low.match(/(\d+)\s+([a-z]+(?:\s+[a-z]+){0,3}?)(?:\s+(?:di|pada|dalam)\s+[a-z]+)?\s*(?:,|dan|serta|lalu|kemudian|ditambah)\s*(?:[a-z]+\s+){0,2}?(\d+)\s+([a-z]+(?:\s+[a-z]+){0,2})/);
  if (twoM) {
    const n1 = Number(twoM[1]), p1 = twoM[2], n2 = Number(twoM[3]), p2 = twoM[4];
    if (n1 >= 1 && n1 <= 10 && n2 >= 1 && n2 <= 10) {
      const k1 = detectObject220(p1), k2 = detectObject220(p2);
      const c1 = detectColorFill220(p1), c2 = detectColorFill220(p2);
      const isCompare = /lebih banyak|lebih sedikit|mana yang/.test(low);
      return `<div class="paudVis220" data-paud-count="true">
        ${tapGroup220(n1, k1, c1, 0, isCompare ? p1 : '')}
        <span class="paudOp220">${isCompare ? 'vs' : '+'}</span>
        ${tapGroup220(n2, k2, c2, 0, isCompare ? p2 : '')}
        <span class="paudCounter220" aria-live="polite">Ketuk untuk hitung</span>
      </div>`;
    }
  }

  // 4. Hitung 1 angka sederhana (1..10)
  const oneM = low.match(/\b([1-9]|10)\s+(bintang|apel|ikan|daun|kue|bunga|bola|balon|jeruk|mangga|benih|kerang|batu)\b/);
  if (oneM) {
    return `<div class="paudVis220" data-paud-count="true">
      ${tapGroup220(Number(oneM[1]), detectObject220(oneM[2]), detectColorFill220(low))}
      <span class="paudCounter220" aria-live="polite">Ketuk untuk hitung</span>
    </div>`;
  }

  // 5. Bentuk geometri (bulat/segitiga/persegi/bintang)
  const sh = shapeBadgeSvg220(low);
  if (sh && /bentuk|berbentuk|sudut|sisi/.test(low)) {
    return `<div class="paudVis220 paudCenter220">${sh}</div>`;
  }

  // 6. Huruf awal / vokal
  const litM = q.match(/huruf\s+['"]?([A-Za-z])['"]?|diawali\s+huruf\s+['"]?([A-Za-z])['"]?/i);
  if (litM) {
    const ch = (litM[1] || litM[2]).toUpperCase();
    return `<div class="paudVis220 paudCenter220"><span class="paudLetterBlock220">${ch}</span><span class="paudLetterBlock220 soft">${ch.toLowerCase()}</span></div>`;
  }

  // 6b. Suku kata bertanda hubung: "'pi-nguin'", "'ba-lon'"
  const sylM = q.match(/['"]([a-zA-Z]+(?:-[a-zA-Z]+)+)['"]/);
  if (sylM && /suku|tepuk|kata|baca/.test(low)) {
    const parts = sylM[1].split('-').filter(Boolean);
    const chips = parts.map((pt, idx) => `<button type="button" class="paudTap220 paudSylChip220" data-tone="${idx % 4}" aria-label="Suku kata ${pt}">${pt}</button>`).join('<span class="paudSylDot220">·</span>');
    return `<div class="paudVis220" data-paud-count="true">${chips}<span class="paudCounter220" aria-live="polite">Ketuk &amp; tepuk tiap suku kata</span></div>`;
  }

  // 7. Jam analog sederhana ("pukul 7", "jam 8")
  const clkM = low.match(/(?:pukul|jam)\s+(\d{1,2})/);
  if (clkM) {
    const h = Number(clkM[1]) % 12;
    const ang = h * 30 - 90;
    const hx = 40 + Math.cos((ang * Math.PI) / 180) * 18;
    const hy = 40 + Math.sin((ang * Math.PI) / 180) * 18;
    return `<div class="paudVis220 paudCenter220"><svg viewBox="0 0 80 80" width="84" height="84" aria-label="Jam pukul ${clkM[1]}"><circle cx="40" cy="40" r="34" fill="#fff" stroke="#f76707" stroke-width="5"/><circle cx="40" cy="40" r="3.5" fill="#241e54"/><line x1="40" y1="40" x2="40" y2="14" stroke="#339af0" stroke-width="3.5" stroke-linecap="round"/><line x1="40" y1="40" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#e03131" stroke-width="5" stroke-linecap="round"/></svg></div>`;
  }

  // 8. Default lembut & penuh warna (tidak pernah kering tulisan saja!)
  return `<div class="paudVis220 paudCenter220 paudSoft220">${itemSvg220(obj, detectColorFill220(low))}<span class="paudHintTag220">Dengarkan &amp; amati bersama Koko</span></div>`;
}

// Hias teks opsi PAUD (swatch warna bila opsi berupa nama warna)
export function paudOptionDecor220(label) {
  const low = String(label || '').trim().toLowerCase();
  for (const [name, hex] of Object.entries(COLOR_HEX_220)) {
    if (low === name) {
      const border = name === 'putih' ? 'border:1.5px solid #cbd5e1;' : '';
      return `<span class="paudSwatch220" style="background:${hex};${border}" aria-hidden="true"></span>`;
    }
  }
  return '';
}

export function bindPaudCount220(root) {
  const boxes = [...(root?.querySelectorAll?.('[data-paud-count="true"]') || [])];
  for (const box of boxes) {
    let n = 0;
    const out = box.querySelector('.paudCounter220');
    box.querySelectorAll('.paudTap220').forEach((btn) => {
      btn.onclick = () => {
        if (btn.classList.contains('isCounted220')) return;
        btn.classList.add('isCounted220');
        n++;
        if (out) out.textContent = `${n}`;
      };
    });
  }
}
