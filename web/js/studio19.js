// Arena Permainan Koko (6 permainan terpisah dari 45 Lab). Hanya aktivitas selesai yang masuk misi harian.
const rooms19 = [
  ['cahaya', 'Studio Cahaya RGB', 'laboratorium-sains', 'Cocokkan warna target dengan mengatur intensitas sinar RGB.', '#d9d7ff'],
  ['tuas', 'Jembatan dan Keseimbangan Beban', 'laboratorium-angka', 'Tentukan posisi beban untuk menyeimbangkan jembatan.', '#ffe4a9'],
  ['bola', 'Balapan Gravitasi Antarplanet', 'dunia-sains', 'Jatuhkan tiga bola bersamaan di Bumi, Bulan, dan Mars.', '#c5f1ff'],
  ['teman', 'Mencari Pasangan Teman Koko', 'teman-prasejarah', 'Balik kartu dengan pilihan 4, 6, 8, atau 12 pasangan.', '#c3f5dc'],
  ['robot', 'Petualangan Coding Bersama Bip', 'teman-robotika', 'Susun perintah berulang, hindari rintangan, dan cari jalur terpendek.', '#ffdbda'],
  ['air', 'Teka-Teki Takaran Air', 'laut-sains', 'Pecahkan variasi kapasitas wadah dan target volume air.', '#cce5ff'],
];
function gallery19() {
  const cards = rooms19
    .map(
      ([id, name, art, desc, color]) =>
        `<a href="#/studio/${id}" style="--tint:${color}">${img(art)}<span><b>${name}</b><small>${desc}</small></span>${ico('chevron-right')}</a>`,
    )
    .join('');
  return `<section class="studioIndex" aria-label="Arena Permainan Koko"><h2>Arena Permainan Koko</h2><p class="lb210ArenaLead">Enam permainan tantangan terpisah dari 45 Laboratorium Koko.</p><div class="roomList">${cards}</div><div class="actions">${link('irama', 'Ikuti irama', 'music', 'soft')}${link('audio-latih', 'Latihan dunia', 'headphones', 'soft')}</div></section>`;
}
function studio19(id) {
  const spec = rooms19.find((r) => r[0] === id);
  if (!spec) return unknown();
  const [, name, art, desc, tint] = spec;
  page(
    name,
    desc,
    `<article class="sheet desk19" style="--tint:${tint}">
    <div class="brief19">${img(worn())}<strong id="task19"></strong></div>
    <div id="scene19"></div><div id="pad19"></div><div id="hint19" role="status"></div>
    <div class="row"><button class="textBtn" id="reset19">${ico('rotate-ccw', 18)} Mulai ulang</button>${link('lab', 'Kembali ke Lab', 'flask-conical', 'soft')}</div>
    </article>`,
    back('lab', 'Kembali ke Lab'),
    'narrow',
  );
  const stage = $('#scene19'),
    pad = $('#pad19'),
    hint = $('#hint19'),
    task = $('#task19');
  $('#reset19').onclick = () => studio19(id);
  let won = false;
  const finish = (msg) => {
    if (won || !stage.isConnected) return;
    won = true;
    hint.textContent = msg;
    hint.classList.add('solved');
    recordDailyActivity('studio-' + id);
    pulseKoko(true);
    burst(hint);
    bgmStinger('win');
  };
  const range = (title, min, max, value, key, unit = '') =>
    `<label>${title} <output id="num${key}">${value}${unit}</output><input type="range" aria-label="${title}" id="drag${key}" min="${min}" max="${max}" value="${value}"></label>`;
  const bind = (fn, unit = '') =>
    $$('input', pad).forEach((el, i) => {
      el.oninput = () => {
        $('#num' + i).textContent = el.value + unit;
        fn();
      };
    });
  const values = () => $$('input', pad).map((v) => Number(v.value));

  if (id === 'cahaya') {
    const targets = [
      ['Putih Terang', [100, 100, 100], 'Semua sinar penuh bergabung menjadi putih.'],
      ['Kuning Cerah', [100, 100, 0], 'Merah dan hijau tanpa biru menghasilkan kuning.'],
      ['Sian Laut', [0, 100, 100], 'Hijau dan biru menghasilkan sian.'],
      ['Magenta Galaksi', [100, 0, 100], 'Merah dan biru menghasilkan magenta.'],
    ];
    let tIdx = 0;
    stage.innerHTML = '<div class="light19"><i></i><i></i><i></i></div>';
    pad.innerHTML =
      `<div class="labPresets" id="rgbTargets">${targets.map(([n], i) => labButton(`data-t="${i}"`, n)).join('')}</div>` +
      ['Merah', 'Hijau', 'Biru'].map((t, i) => range(t, 0, 100, i === 0 ? 100 : 35, i, '%')).join('');
    const update = () => {
      const a = values();
      const [tName, goal, noteTxt] = targets[tIdx];
      task.textContent = `Cocokkan warna target: ${tName} (R ${goal[0]}% · G ${goal[1]}% · B ${goal[2]}%).`;
      $$('.light19 i').forEach((e, i) => (e.style.opacity = a[i] / 100));
      $$('[data-t]', pad).forEach((b, i) => b.setAttribute('aria-pressed', String(i === tIdx)));
      const match = goal.every((g, i) => Math.abs(a[i] - g) <= 5);
      if (match) finish(`Cocok! ${tName} tercapai. ${noteTxt}`);
      else {
        hint.classList.remove('solved');
        won = false;
        hint.textContent = a.every((v) => !v)
          ? 'Tanpa cahaya, panggung gelap.'
          : `Saat ini R ${a[0]}% · G ${a[1]}% · B ${a[2]}%. Sesuaikan hingga mendekati target ${tName}.`;
      }
    };
    bind(update, '%');
    $$('[data-t]', pad).forEach((b) => {
      b.onclick = () => {
        tIdx = Number(b.dataset.t);
        won = false;
        update();
      };
    });
    update();
  } else if (id === 'tuas') {
    const puzzles = [
      { leftW: 2, rightW: 3, label: 'Level 1 · 2 kg vs 3 kg' },
      { leftW: 4, rightW: 2, label: 'Level 2 · 4 kg vs 2 kg' },
      { leftW: 3, rightW: 5, label: 'Level 3 · 3 kg vs 5 kg' },
    ];
    let pIdx = 0;
    const renderBridge = () => {
      const { leftW, rightW } = puzzles[pIdx];
      won = false;
      hint.classList.remove('solved');
      task.textContent = `Seimbangkan jembatan! Beban kiri ${leftW} kg dan kanan ${rightW} kg.`;
      stage.innerHTML = `<div class="beam19"><i>${leftW} kg</i><i>${rightW} kg</i></div><div class="pivot19"></div>`;
      pad.innerHTML =
        `<div class="labPresets">${puzzles.map((p, i) => labButton(`data-lv="${i}" aria-pressed="${i === pIdx}"`, p.label)).join('')}</div>` +
        range('Jarak kiri', 1, 6, 2, 0, ' m') +
        range('Jarak kanan', 1, 6, 4, 1, ' m') +
        '<div class="labPresets">' +
        ['Kiri', 'Kanan']
          .map((side, i) =>
            [-1, 1]
              .map((delta) => labButton(`data-weight="${i}" data-step="${delta}"`, side + (delta === 1 ? ' +1 m' : ' −1 m')))
              .join(''),
          )
          .join('') +
        '</div>';
      const update = () => {
        const [a, b] = values(),
          d = rightW * b - leftW * a;
        $('.beam19').style.transform = 'rotate(' + Math.max(-18, Math.min(18, d * 2.4)) + 'deg)';
        $$('.beam19 i').forEach((e, i) => (e.style.left = 50 + (i ? b : -a) * 7 + '%'));
        if (!d) finish(`Seimbang! Kiri ${leftW} × ${a} = ${leftW * a} dan Kanan ${rightW} × ${b} = ${rightW * b}.`);
        else {
          won = false;
          hint.classList.remove('solved');
          hint.textContent = `Kiri ${leftW} × ${a} = ${leftW * a} · Kanan ${rightW} × ${b} = ${rightW * b}. Geser beban di sisi yang turun lebih dekat ke tengah.`;
        }
      };
      bind(update, ' m');
      $$('[data-lv]', pad).forEach((b) => {
        b.onclick = () => {
          pIdx = Number(b.dataset.lv);
          renderBridge();
        };
      });
      $$('[data-weight]', pad).forEach((button) => {
        button.onclick = () => {
          const r = $('#drag' + button.dataset.weight);
          r.value = Math.max(1, Math.min(6, Number(r.value) + Number(button.dataset.step)));
          r.dispatchEvent(new Event('input'));
        };
      });
      update();
    };
    renderBridge();
  } else if (id === 'bola') {
    task.textContent = 'Jatuhkan tiga bola secara bersamaan di Bumi, Bulan, dan Mars! Mana yang paling lambat?';
    const names = ['Bumi', 'Bulan', 'Mars'];
    const gs = [9.81, 1.62, 3.71];
    stage.innerHTML = `<div class="lb210Race">${names.map((n, i) => `<div class="lb210Lane"><span>${n}</span><div class="lb210Track"><i data-rball="${i}"></i></div><b data-rtime="${i}">—</b></div>`).join('')}</div>`;
    pad.innerHTML =
      range('Tinggi jatuh', 1, 20, 10, 0, ' m') +
      '<div class="actions"><button type="button" class="btn primary" id="raceAll19">Jatuhkan Serentak!</button></div>';
    const balls = $$('[data-rball]', stage);
    const times = $$('[data-rtime]', stage);
    const resetRace = () => {
      // Bersihkan hasil lama tiap kali ketinggian berubah!
      times.forEach((el) => (el.textContent = '—'));
      balls.forEach((b) => {
        b.getAnimations().forEach((a) => a.cancel());
        b.style.top = '0%';
      });
      won = false;
      hint.classList.remove('solved');
      hint.textContent = 'Model tanpa hambatan udara. Tekan Jatuhkan Serentak untuk memulai balapan.';
    };
    bind(resetRace, ' m');
    resetRace();
    $('#raceAll19', pad).onclick = () => {
      const h = values()[0];
      let finished = 0;
      const summary = [];
      balls.forEach((b, i) => {
        const t = Math.sqrt((2 * h) / gs[i]);
        b.getAnimations().forEach((a) => a.cancel());
        const done = () => {
          if (!stage.isConnected) return;
          const labelT = t.toFixed(2).replace('.', ',') + ' dtk';
          times[i].textContent = labelT;
          summary[i] = `${names[i]} ${labelT}`;
          if (++finished === 3) {
            finish(`Selesai (h = ${h} m): ${summary.join(' · ')}. Bulan paling lambat karena gravitasinya paling kecil (1,62 m/s²).`);
          }
        };
        if (calm()) {
          b.style.top = '82%';
          done();
          return;
        }
        const frames = Array.from({ length: 41 }, (_, j) => ({ top: 82 * (j / 40) ** 2 + '%' }));
        b.animate(frames, { duration: Math.min(3200, t * 700), fill: 'forwards' }).onfinish = done;
      });
    };
  } else if (id === 'teman') {
    const pairSizes = [4, 6, 8, 12];
    let targetPairs = 6;
    const allPals = [...looks.map((l) => ({ id: l.id, buddy: l.pet })), ...NEW_WORLDS.map((w) => ({ id: w.id, buddy: w.buddy }))].filter(
      (v, i, arr) => arr.findIndex((x) => x.id === v.id) === i,
    );
    const buildPairs = () => {
      won = false;
      hint.classList.remove('solved');
      const pool = shuffleCards(allPals.slice()).slice(0, targetPairs);
      const deck = shuffleCards([...pool, ...pool]);
      task.textContent = `Temukan ${targetPairs} pasang teman Koko. Pilih tingkat kesulitan sesukamu.`;
      pad.innerHTML = `<div class="labPresets" aria-label="Pilih jumlah pasangan">${pairSizes.map((n) => labButton(`data-psize="${n}" aria-pressed="${n === targetPairs}"`, `${n} pasang`)).join('')}</div>`;
      stage.innerHTML = `<div class="pairs19 pairs-${targetPairs}">${deck.map((w, i) => `<button type="button" aria-label="Kartu ${i + 1}"><span>${i + 1}</span>${img('teman-' + w.id)}</button>`).join('')}</div>`;
      $$('[data-psize]', pad).forEach((b) => {
        b.onclick = () => {
          targetPairs = Number(b.dataset.psize);
          buildPairs();
        };
      });
      let last = -1,
        busy = false,
        pairs = 0,
        turns = 0;
      const cards = $$('.pairs19 button', stage);
      hint.textContent = `0/${targetPairs} pasang · 0 giliran`;
      cards.forEach((b, i) => {
        b.onclick = () => {
          if (busy || b.disabled || i === last || !stage.isConnected) return;
          b.classList.add('open');
          b.setAttribute('aria-label', deck[i].buddy);
          if (last === -1) {
            last = i;
            hint.textContent = deck[i].buddy + ' muncul. Cari kembarannya.';
            return;
          }
          const j = last;
          last = -1;
          turns++;
          if (deck[j].id === deck[i].id) {
            b.disabled = cards[j].disabled = true;
            pairs++;
            beep();
            if (pairs === targetPairs) return finish(`${targetPairs} pasangan ditemukan dalam ${turns} giliran!`);
          } else {
            busy = true;
            setTimeout(() => {
              for (const k of [j, i]) {
                cards[k].classList.remove('open');
                cards[k].setAttribute('aria-label', 'Kartu ' + (k + 1));
              }
              busy = false;
            }, 820);
          }
          hint.textContent = `${pairs}/${targetPairs} pasang · ${turns} giliran`;
        };
      });
    };
    buildPairs();
  } else if (id === 'robot') {
    const levels = [
      { name: 'Level 1', walls: [1, 5, 7, 10, 12], best: 6 },
      { name: 'Level 2', walls: [2, 4, 6, 9, 13], best: 6 },
    ];
    let lv = 0;
    const dirs = ['↑', '→', '↓', '←'];
    const dirNames = ['Atas', 'Kanan', 'Bawah', 'Kiri'];
    const renderRobot = () => {
      const { walls, best } = levels[lv];
      const moves = [];
      let mult = 1;
      won = false;
      hint.classList.remove('solved');
      task.textContent = `Susun perintah (boleh pakai ulang 2×/3×) agar Bip mencapai bintang! Jalur terpendek: ${best} langkah.`;
      stage.innerHTML =
        '<div class="grid19">' +
        Array.from({ length: 16 }, (_, i) => `<div class="${walls.includes(i) ? 'rock' : ''}">${i === 15 ? img('bintang') : ''}</div>`).join('') +
        img('teman-robotika', 'bip19') +
        '</div>';
      pad.innerHTML =
        `<div class="labPresets">${levels.map((l, i) => labButton(`data-rlv="${i}" aria-pressed="${i === lv}"`, l.name)).join('')} ${[1, 2, 3].map((m) => labButton(`data-rmult="${m}" aria-pressed="${m === mult}"`, m === 1 ? '1×' : `Ulang ${m}×`)).join('')}</div>` +
        '<div class="actions">' +
        dirs.map((d, i) => `<button type="button" class="btn soft" aria-label="${dirNames[i]}" data-direction="${i}">${d}</button>`).join('') +
        '</div><div class="actions"><button type="button" class="btn soft" id="undo19">Hapus satu</button><button type="button" id="run19" class="btn primary">Jalankan</button></div>';
      pad.before(hint);
      const bip = $('.bip19', stage),
        set = (i) => (bip.style.transform = `translate(${(i % 4) * 100}%,${Math.floor(i / 4) * 100}%)`);
      const expand = () => moves.flatMap((m) => Array(m.count).fill(m.dir));
      const show = () => {
        set(0);
        const totalSteps = expand().length;
        hint.textContent =
          moves.map((m) => (m.count > 1 ? `${m.count}×${dirs[m.dir]}` : dirs[m.dir])).join(' ') +
            (totalSteps ? ` (${totalSteps} langkah)` : '') || 'Ketuk panah atau Ulang 2×/3× untuk menyusun program Bip.';
      };
      show();
      $$('[data-rlv]', pad).forEach((b) => {
        b.onclick = () => {
          lv = Number(b.dataset.rlv);
          renderRobot();
        };
      });
      $$('[data-rmult]', pad).forEach((b) => {
        b.onclick = () => {
          mult = Number(b.dataset.rmult);
          $$('[data-rmult]', pad).forEach((x) => x.setAttribute('aria-pressed', String(Number(x.dataset.rmult) === mult)));
        };
      });
      $$('[data-direction]', pad).forEach((b, i) => {
        b.onclick = () => {
          if (expand().length + mult <= 16) moves.push({ dir: i, count: mult });
          show();
        };
      });
      $('#undo19', pad).onclick = () => {
        moves.pop();
        show();
      };
      $('#run19', pad).onclick = async () => {
        const controls = $$('button', pad);
        controls.forEach((b) => (b.disabled = true));
        set(0);
        let pos = 0;
        const steps = expand();
        hint.textContent = 'Bip bergerak…';
        for (const dir of steps) {
          if (!calm()) await new Promise((r) => setTimeout(r, 320));
          if (!stage.isConnected) return;
          const n = pos + [-4, 1, 4, -1][dir];
          if (n < 0 || n >= 16 || walls.includes(n) || Math.abs((n % 4) - (pos % 4)) > 1) {
            hint.textContent = 'Jalan tertutup batu! Hapus langkah terakhir atau mulai ulang.';
            break;
          }
          pos = n;
          set(n);
          if (pos === 15) {
            const bonus = steps.length <= best ? ' Hebat, jalur terpendek!' : ` (${steps.length} langkah · terpendek ${best}).`;
            finish('Paket sampai!' + bonus);
            controls.forEach((b) => (b.disabled = false));
            return;
          }
        }
        if (hint.textContent === 'Bip bergerak…') hint.textContent = 'Belum sampai bintang. Tambahkan perintah lagi.';
        controls.forEach((b) => (b.disabled = false));
      };
    };
    renderRobot();
  } else {
    const puzzles = [
      { capA: 5, capB: 3, goal: 4, label: '5 L & 3 L → 4 L' },
      { capA: 7, capB: 4, goal: 6, label: '7 L & 4 L → 6 L' },
      { capA: 8, capB: 5, goal: 2, label: '8 L & 5 L → 2 L' },
    ];
    let pIdx = 0;
    const renderJugs = () => {
      const { capA, capB, goal } = puzzles[pIdx];
      let a = 0,
        b = 0,
        turn = 0;
      won = false;
      hint.classList.remove('solved');
      task.textContent = `Sisakan tepat ${goal} liter di tabung besar (${capA} L) memakai tabung kecil (${capB} L).`;
      stage.innerHTML = '<div class="jugs19"><div><i></i><b></b></div><div><i></i><b></b></div></div>';
      pad.innerHTML = `<div class="labPresets">${puzzles.map((p, i) => labButton(`data-jp="${i}" aria-pressed="${i === pIdx}"`, p.label)).join('')}</div><div class="jugActions" id="jugOps19"></div>`;
      $$('[data-jp]', pad).forEach((btn) => {
        btn.onclick = () => {
          pIdx = Number(btn.dataset.jp);
          renderJugs();
        };
      });
      const update = () => {
        $$('.jugs19>div', stage).forEach((e, i) => {
          const val = i ? b : a,
            cap = i ? capB : capA;
          $('i', e).style.height = (val / cap) * 100 + '%';
          $('b', e).textContent = `${val} / ${cap} L`;
        });
        if (a === goal) {
          finish(`Tepat ${goal} liter di tabung besar dalam ${turn} langkah!`);
          $$('#jugOps19 button', pad).forEach((btn) => (btn.disabled = true));
        } else {
          hint.textContent = `Langkah ${turn} · Target ${goal} L pada tabung ${capA} L.`;
        }
      };
      const ops = [
        [`Isi ${capA} L`, () => (a = capA)],
        [`Isi ${capB} L`, () => (b = capB)],
        ['Besar → kecil', () => { const v = Math.min(a, capB - b); a -= v; b += v; }],
        ['Kecil → besar', () => { const v = Math.min(b, capA - a); b -= v; a += v; }],
        ['Kosongkan besar', () => (a = 0)],
        ['Kosongkan kecil', () => (b = 0)],
      ];
      const opHost = $('#jugOps19', pad);
      for (const [labelOp, op] of ops) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn soft';
        btn.textContent = labelOp;
        opHost.append(btn);
        btn.onclick = () => {
          const before = a * 100 + b;
          op();
          if (before !== a * 100 + b) turn++;
          update();
        };
      }
      update();
    };
    renderJugs();
  }
}
