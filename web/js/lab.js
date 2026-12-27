// Simulasi interaktif dari Bintang Kelas.
import { $, $$, beep } from './ui.js';
export function mountBlokLab(container, target = 235) {
  const edits = [];
  let blok = { r: 0, p: 0, s: 0 };
  const paint = () => {
    const total = blok.r * 100 + blok.p * 10 + blok.s;
    const pas = total === target;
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
  container.innerHTML = `
    
    <h3>Gerhana Matahari</h3>
    <svg viewBox="0 0 360 150" style="background:#1c1850;border-radius:16px" role="img" aria-label="Simulasi gerhana matahari">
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
