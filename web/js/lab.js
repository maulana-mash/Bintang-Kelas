// Simulasi interaktif 100% offline dari Bintang Kelas (6 lab SVG/HTML).
import { $, $$, beep } from './ui.js';

export function mountBlokLab(container, target = 235) {
  if (!container) return;
  const edits = [];
  let blok = { r: 0, p: 0, s: 0 };
  const paint = () => {
    const total = blok.r * 100 + blok.p * 10 + blok.s;
    const pas = total === target;
    container.classList.toggle('labSolved', pas);
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
        <b style="font:700 18px var(--f-d)">Susun balok hingga ${target}</b>
        <strong aria-live="polite" style="font:700 28px var(--f-num);color:${pas ? '#17734b' : '#2459a8'}">${total}</strong>
      </div>
      <div class="blok-mini">
        ${'<span class="blk r">100</span>'.repeat(blok.r)}
        ${'<span class="blk p">10</span>'.repeat(blok.p)}
        ${'<span class="blk s">1</span>'.repeat(blok.s)}
        ${total === 0 ? '<span style="font-size:13px;color:var(--ink-muted)">Belum ada balok. Ketuk tombol di bawah untuk menambah.</span>' : ''}
      </div>
      <div class="blok-ctrl">
        <button type="button" style="min-height:44px;padding:8px 14px" data-add="r" ${target < 100 ? 'hidden' : ''}>+100</button>
        <button type="button" style="min-height:44px;padding:8px 14px" data-add="p">+10</button>
        <button type="button" style="min-height:44px;padding:8px 14px" data-add="s">+1</button>
        <button type="button" style="min-height:44px;padding:8px 14px" data-undo ${edits.length ? '' : 'disabled'}>Batalkan</button>
        <button type="button" style="min-height:44px;padding:8px 14px" data-reset="1">Ulangi</button>
      </div>
      <small style="color:${pas ? '#17734b' : 'var(--ink-muted)'};font-weight:700">
        ${pas ? `Pas! ${blok.r} ratusan + ${blok.p} puluhan + ${blok.s} satuan = ${target}.` : total > target ? 'Terlalu banyak. Batalkan balok terakhir atau ulangi.' : 'Tambahkan balok sesuai nilai tempatnya.'}
      </small>
    `;
    $$('[data-add]', container).forEach((b) => {
      b.disabled = blok[b.dataset.add] === 9;
      b.onclick = () => {
        const k = b.dataset.add;
        if (blok[k] >= 9) return;
        edits.push(k);
        blok[k]++;
        if (blok.r * 100 + blok.p * 10 + blok.s === target) beep();
        paint();
        $('[data-add="' + k + '"]', container).focus({ preventScroll: true });
      };
    });
    $('[data-undo]', container).onclick = () => {
      if (edits.length) blok[edits.pop()]--;
      paint();
      $(edits.length ? '[data-undo]' : '[data-reset]', container).focus({ preventScroll: true });
    };
    $('[data-reset]', container).onclick = () => {
      edits.length = 0;
      blok = { r: 0, p: 0, s: 0 };
      paint();
      $('[data-reset]', container).focus({ preventScroll: true });
    };
  };
  paint();
}

export function mountGerhanaLab(container) {
  if (!container) return;
  container.innerHTML = `
    <h3>Gerhana Matahari</h3>
    <svg viewBox="0 0 360 150" style="width:100%;max-width:100%;background:#1c1850;border-radius:16px" role="img" aria-label="Simulasi gerhana matahari">
      <circle cx="180" cy="75" r="56" fill="#ffd21f" opacity=".25"/>
      <circle cx="180" cy="75" r="42" fill="#ffe6a3"/>
      <circle class="moonC" cx="120" cy="75" r="44" fill="#1c1850" stroke="#91d7df" stroke-width="2"/>
    </svg>
    <label style="font-size:14px;font-weight:700;display:grid;gap:6px">Geser posisi Bulan
      <input type="range" step="2" class="moonR" min="70" max="290" value="120">
    </label>
    <p class="moonTxt" aria-live="polite" style="font-size:14px;font-weight:700;color:var(--ink)"></p>
  `;
  const r = $('.moonR', container);
  const paint = () => {
    const x = Number(r.value);
    $('.moonC', container).setAttribute('cx', String(x));
    const d = Math.abs(x - 180);
    $('svg', container)?.classList.toggle('isTotal', d <= 2);
    $('.moonTxt', container).textContent =
      d <= 2
        ? 'Gerhana Matahari Total: Matahari tertutup penuh, korona tampak.'
        : d < 86
          ? 'Gerhana Matahari Sebagian: sebagian cahaya tertutup Bulan.'
          : 'Tidak terjadi gerhana: cahaya Matahari penuh menuju Bumi.';
  };
  r.oninput = paint;
  paint();
}

export function mountPecahanLab(container) {
  if (!container) return;
  container.innerHTML = `
    <h3>Pecahan visual</h3>
    <div class="fracBar" style="display:flex;gap:4px;height:52px"></div>
    <label style="font-size:14px;font-weight:700;display:grid;gap:6px">Pembilang: <span class="numV">3</span>
      <input type="range" class="numR" min="1" max="8" value="3">
    </label>
    <label style="font-size:14px;font-weight:700;display:grid;gap:6px">Penyebut: <span class="denV">4</span>
      <input type="range" class="denR" min="2" max="8" value="4">
    </label>
    <p class="fracTxt" aria-live="polite" style="font-size:14.5px;font-weight:700;color:#17734b"></p>
  `;
  const nr = $('.numR', container),
    dr = $('.denR', container);
  const paint = () => {
    const den = Number(dr.value);
    let num = Number(nr.value);
    if (num > den) {
      num = den;
      nr.value = String(den);
    }
    nr.max = String(den);
    $('.numV', container).textContent = String(num);
    $('.denV', container).textContent = String(den);
    $('.fracBar', container).innerHTML = Array.from(
      { length: den },
      (_, i) =>
        `<div style="flex:1;border-radius:10px;background:${i < num ? '#f7c76c' : '#d8e6f6'};border:1.5px solid #9ab7d9"></div>`,
    ).join('');
    const pct = Math.round((num / den) * 100);
    $('.fracTxt', container).textContent =
      `Nilai: ${num}/${den} ${(100 * num) % den ? '≈' : '='} ${(num / den).toFixed(2).replace('.', ',')} = ${pct}%`;
  };
  nr.oninput = paint;
  dr.oninput = paint;
  paint();
}

const EN_HOURS = [
  'twelve',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
];

function englishTime(h, m) {
  const hr = EN_HOURS[h % 12] || 'twelve';
  const next = EN_HOURS[(h % 12) + 1] || 'one';
  if (m === 0) return `${hr} o’clock`;
  if (m === 15) return `a quarter past ${hr}`;
  if (m === 30) return `half past ${hr}`;
  if (m === 45) return `a quarter to ${next}`;
  if (m < 30) return `${m} past ${hr}`;
  return `${60 - m} to ${next}`;
}

export function mountJamLab(container) {
  if (!container) return;
  let hour = 8,
    min = 30;
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const ang = ((i + 1) * 30 - 90) * (Math.PI / 180);
    const tx = (100 + 70 * Math.cos(ang)).toFixed(1);
    const ty = (105 + 70 * Math.sin(ang)).toFixed(1);
    return `<text x="${tx}" y="${ty}" text-anchor="middle" font-size="14" font-weight="800" fill="#231c5c">${i + 1}</text>`;
  }).join('');

  container.innerHTML = `
    <h3>Lab Jam &amp; Waktu</h3>
    <div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap">
      <svg viewBox="0 0 200 200" style="width:154px;max-width:100%;height:auto;flex-shrink:0" role="img" aria-label="Simulasi jam analog">
        <circle cx="100" cy="100" r="90" fill="#fffdf6" stroke="#5c47c2" stroke-width="8"/>
        ${ticks}
        <line class="minH" x1="100" y1="100" x2="100" y2="34" stroke="#2459a8" stroke-width="5" stroke-linecap="round"/>
        <line class="hrH" x1="100" y1="100" x2="100" y2="54" stroke="#e63743" stroke-width="7" stroke-linecap="round"/>
        <circle cx="100" cy="100" r="6" fill="#231c5c"/>
      </svg>
      <div style="text-align:center;min-width:120px">
        <strong class="jamDig" aria-live="polite" style="display:block;font:800 30px var(--f-num);color:#2459a8">08:30</strong>
        <span class="jamId" style="display:block;font-size:13.5px;font-weight:700;color:var(--ink)"></span>
        <span class="jamEn" style="display:block;font-size:13.5px;font-weight:800;color:#17734b;margin-top:3px"></span>
      </div>
    </div>
    <label style="font-size:14px;font-weight:700;display:grid;gap:4px">Jam: <span class="jamHV">8</span>
      <input type="range" class="jamHR" min="1" max="12" value="8">
    </label>
    <label style="font-size:14px;font-weight:700;display:grid;gap:4px">Menit: <span class="jamMV">30</span>
      <input type="range" class="jamMR" min="0" max="55" step="5" value="30">
    </label>
    <div class="blok-ctrl">
      <button type="button" style="min-height:44px;padding:6px 11px" data-min="0">:00 Tepat</button>
      <button type="button" style="min-height:44px;padding:6px 11px" data-min="15">:15 Quarter past</button>
      <button type="button" style="min-height:44px;padding:6px 11px" data-min="30">:30 Half past</button>
      <button type="button" style="min-height:44px;padding:6px 11px" data-min="45">:45 Quarter to</button>
    </div>
  `;

  const hrR = $('.jamHR', container),
    minR = $('.jamMR', container);
  const paint = () => {
    hour = Number(hrR.value);
    min = Number(minR.value);
    const mAng = (min * 6 - 90) * (Math.PI / 180);
    const hAng = (((hour % 12) + min / 60) * 30 - 90) * (Math.PI / 180);
    $('.minH', container).setAttribute('x2', (100 + 62 * Math.cos(mAng)).toFixed(1));
    $('.minH', container).setAttribute('y2', (100 + 62 * Math.sin(mAng)).toFixed(1));
    $('.hrH', container).setAttribute('x2', (100 + 42 * Math.cos(hAng)).toFixed(1));
    $('.hrH', container).setAttribute('y2', (100 + 42 * Math.sin(hAng)).toFixed(1));
    $('.jamHV', container).textContent = String(hour);
    $('.jamMV', container).textContent = String(min).padStart(2, '0');
    $('.jamDig', container).textContent = `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
    $('.jamId', container).textContent =
      min === 0 ? `Pukul ${hour} tepat` : `Pukul ${hour} lebih ${min} menit`;
    $('.jamEn', container).textContent = `English: ${englishTime(hour, min)}`;
  };
  hrR.oninput = paint;
  minR.oninput = paint;
  $$('[data-min]', container).forEach((b) => {
    b.onclick = () => {
      minR.value = b.dataset.min;
      beep();
      paint();
    };
  });
  paint();
}

export function mountListrikLab(container) {
  if (!container) return;
  let mode = 'seri',
    sw = true,
    l1 = true;

  const paint = () => {
    const on1 = sw && l1;
    const on2 = mode === 'seri' ? sw && l1 : sw;
    const wire = (active) => (active ? '#ffca2c' : '#6f7ba8');
    const bulb = (x, y, lit, installed, label) => `
      <g>
        ${lit ? `<circle cx="${x}" cy="${y}" r="24" fill="#ffe169" opacity=".32"/>` : ''}
        <circle cx="${x}" cy="${y}" r="15" fill="${installed ? (lit ? '#fff29c' : '#2d3258') : '#1c1850'}" stroke="${installed ? (lit ? '#ffba08' : '#8d99c7') : '#ff6b7a'}" stroke-width="2.5" ${installed ? '' : 'stroke-dasharray="4 3"'}/>
        <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="10" font-weight="800" fill="${installed ? (lit ? '#5c3c00' : '#cdd5f3') : '#ff8f9b'}">${installed ? label : 'LEPAS'}</text>
      </g>`;

    const svgBody =
      mode === 'seri'
        ? `
          <rect x="28" y="42" width="264" height="86" rx="14" fill="none" stroke="${wire(on1)}" stroke-width="4"/>
          ${bulb(120, 42, on1, l1, 'L1')}
          ${bulb(212, 42, on2, true, 'L2')}
        `
        : `
          <rect x="28" y="34" width="264" height="96" rx="14" fill="none" stroke="${wire(on2)}" stroke-width="4"/>
          <line x1="92" y1="34" x2="92" y2="82" stroke="${wire(on1)}" stroke-width="4"/>
          <line x1="92" y1="82" x2="228" y2="82" stroke="${wire(on1)}" stroke-width="4"/>
          <line x1="228" y1="34" x2="228" y2="82" stroke="${wire(on1)}" stroke-width="4"/>
          ${bulb(160, 82, on1, l1, 'L1')}
          ${bulb(160, 34, on2, true, 'L2')}
        `;

    container.innerHTML = `
      <h3>Lab Rangkaian Listrik</h3>
      <svg viewBox="0 0 320 155" style="width:100%;max-width:100%;background:#1c1850;border-radius:16px" role="img" aria-label="Simulasi rangkaian listrik seri dan paralel">
        ${svgBody}
        <rect x="14" y="68" width="28" height="36" rx="6" fill="#2d7dd2" stroke="#9be7ff" stroke-width="2"/>
        <text x="28" y="90" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">3V</text>
        <rect x="132" y="118" width="56" height="22" rx="11" fill="${sw ? '#17734b' : '#b8324b'}"/>
        <text x="160" y="133" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">${sw ? 'ON' : 'OFF'}</text>
      </svg>
      <div class="blok-ctrl">
        <button type="button" style="min-height:44px;padding:6px 12px" data-cmode="seri" aria-pressed="${mode === 'seri'}">Seri</button>
        <button type="button" style="min-height:44px;padding:6px 12px" data-cmode="paralel" aria-pressed="${mode === 'paralel'}">Paralel</button>
        <button type="button" style="min-height:44px;padding:6px 12px" data-sw="1">Sakelar: ${sw ? 'ON' : 'OFF'}</button>
        <button type="button" style="min-height:44px;padding:6px 12px" data-l1="1">Lampu 1: ${l1 ? 'Terpasang' : 'Dilepas'}</button>
      </div>
      <p class="elecTxt" aria-live="polite" style="font-size:14px;font-weight:700;color:var(--ink)">${
        !sw
          ? 'Sakelar terbuka (OFF): arus listrik terputus sehingga semua lampu padam.'
          : mode === 'seri'
            ? l1
              ? 'Rangkaian Seri: arus mengalir dalam satu jalur sehingga L1 dan L2 menyala bersama.'
              : 'Rangkaian Seri: L1 dilepas membuat satu-satunya jalur putus, sehingga L2 ikut padam!'
            : l1
              ? 'Rangkaian Paralel: tiap lampu punya cabang sendiri sehingga L1 dan L2 menyala terang.'
              : 'Rangkaian Paralel: meski L1 dilepas, L2 tetap menyala karena cabang arusnya tetap tertutup!'
      }</p>
    `;
    $$('[data-cmode]', container).forEach((b) => {
      b.onclick = () => {
        mode = b.dataset.cmode;
        beep();
        paint();
      };
    });
    $('[data-sw]', container).onclick = () => {
      sw = !sw;
      beep();
      paint();
    };
    $('[data-l1]', container).onclick = () => {
      l1 = !l1;
      beep();
      paint();
    };
  };
  paint();
}

const MAG_ITEMS = [
  { id: 'paku', name: 'Paku Besi', pulls: true, note: 'Besi adalah bahan feromagnetis sehingga ditarik kuat oleh magnet.' },
  { id: 'klip', name: 'Klip Baja', pulls: true, note: 'Baja mengandung besi sehingga mudah menempel pada magnet.' },
  { id: 'kayu', name: 'Penggaris Kayu', pulls: false, note: 'Kayu adalah bahan nonmagnetis sehingga tidak ditarik magnet.' },
  { id: 'plastik', name: 'Tutup Plastik', pulls: false, note: 'Plastik bersifat nonmagnetis sehingga tidak bereaksi terhadap magnet.' },
];

export function mountMagnetLab(container) {
  if (!container) return;
  let leftFlip = false,
    rightFlip = false,
    itemId = 'paku';

  const paint = () => {
    const lLeft = leftFlip ? 'S' : 'U';
    const lRight = leftFlip ? 'U' : 'S';
    const rLeft = rightFlip ? 'U' : 'S';
    const rRight = rightFlip ? 'S' : 'U';
    const attract = lRight !== rLeft;
    const shift = attract ? 16 : -14;
    const item = MAG_ITEMS.find((x) => x.id === itemId) || MAG_ITEMS[0];
    const poleColor = (p) => (p === 'U' ? '#e63743' : '#2473de');

    container.innerHTML = `
      <h3>Lab Kutub &amp; Sifat Magnet</h3>
      <svg viewBox="0 0 320 112" style="width:100%;max-width:100%;background:#1c1850;border-radius:16px" role="img" aria-label="Simulasi interaksi dua kutub magnet">
        <g transform="translate(${24 + shift},34)">
          <rect x="0" y="0" width="52" height="42" rx="6" fill="${poleColor(lLeft)}"/>
          <rect x="52" y="0" width="52" height="42" rx="6" fill="${poleColor(lRight)}"/>
          <text x="26" y="27" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${lLeft}</text>
          <text x="78" y="27" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${lRight}</text>
        </g>
        <g transform="translate(${192 - shift},34)">
          <rect x="0" y="0" width="52" height="42" rx="6" fill="${poleColor(rLeft)}"/>
          <rect x="52" y="0" width="52" height="42" rx="6" fill="${poleColor(rRight)}"/>
          <text x="26" y="27" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${rLeft}</text>
          <text x="78" y="27" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${rRight}</text>
        </g>
        <text x="160" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="${attract ? '#7ef4b8' : '#ffd166'}">${
          attract ? `${lRight} ↔ ${rLeft} · TARIK-MENARIK` : `${lRight} ← → ${rLeft} · TOLAK-MENOLAK`
        }</text>
      </svg>
      <div class="blok-ctrl">
        <button type="button" style="min-height:44px;padding:6px 12px" data-flip="L">Balik Magnet Kiri</button>
        <button type="button" style="min-height:44px;padding:6px 12px" data-flip="R">Balik Magnet Kanan</button>
      </div>
      <p class="magTxt" aria-live="polite" style="font-size:14px;font-weight:700;color:var(--ink)">${
        attract
          ? `Kutub ${lRight} bertemu kutub ${rLeft} (tak senama): kedua magnet saling tarik-menarik.`
          : `Kutub ${lRight} bertemu kutub ${rLeft} (senama): kedua magnet saling tolak-menolak.`
      }</p>
      <div style="border-top:1px dashed #c8d6ea;padding-top:10px;margin-top:4px">
        <small style="display:block;font-weight:800;margin-bottom:6px;color:var(--ink-muted)">Uji benda terhadap magnet:</small>
        <div class="blok-ctrl">
          ${MAG_ITEMS.map((x) => `<button type="button" style="min-height:44px;padding:6px 10px" data-magitem="${x.id}" aria-pressed="${x.id === item.id}">${x.name}</button>`).join('')}
        </div>
        <small class="magItemTxt" style="display:block;margin-top:6px;font-weight:700;color:${item.pulls ? '#17734b' : '#9c4221'}">${
          item.pulls ? 'Menempel kuat! ' : 'Tidak tertarik. '
        }${item.note}</small>
      </div>
    `;
    $$('[data-flip]', container).forEach((b) => {
      b.onclick = () => {
        if (b.dataset.flip === 'L') leftFlip = !leftFlip;
        else rightFlip = !rightFlip;
        beep();
        paint();
      };
    });
    $$('[data-magitem]', container).forEach((b) => {
      b.onclick = () => {
        itemId = b.dataset.magitem;
        beep();
        paint();
      };
    });
  };
  paint();
}
