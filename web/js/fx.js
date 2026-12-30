// Efek partikel lingkungan KokoFX untuk semua dunia Bintang Kelas (v1.7).
// Koordinat CSS, waktu dalam detik, hemat daya & menghormati prefers-reduced-motion.
const KokoFX = (() => {
  const pi = Math.PI,
    tau = 2 * pi,
    s = Math.sin,
    c = Math.cos;
  const frac = (x) => x - Math.floor(x),
    rand = (n) => frac(38912.363 * s(n * 41.59 + 0.3));
  function dot(g, x, y, r, color) {
    g.beginPath();
    g.arc(x, y, r, 0, tau);
    g.fillStyle = color;
    g.fill();
  }
  function line(g, x, y, u, v, width, color) {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(u, v);
    g.lineWidth = width;
    g.strokeStyle = color;
    g.stroke();
  }
  function icon(g, id, x, y, r, phase = 0, accent = false) {
    g.save();
    g.translate(x, y);
    g.scale(r / 24, r / 24);
    g.lineCap = 'round';
    g.lineJoin = 'round';
    if (id === 'orbit' || id === 'robotika') {
      g.rotate(0.11 * s(phase));
      g.beginPath();
      for (let j = 0; j < 10; j++) {
        let a = (pi * j) / 5 - pi / 2,
          R = j % 2 ? 12 : 24;
        g.lineTo(c(a) * R, s(a) * R);
      }
      g.closePath();
      g.lineWidth = 3;
      g.strokeStyle = id === 'robotika' ? '#a8fff2' : '#fff1ac';
      g.stroke();
      g.fillStyle = id === 'robotika' ? '#4df3d5' : accent ? '#ffab37' : '#ffdc42';
      g.fill();
    } else if (id==='dokter') {
      line(g,-16,0,16,0,7,'#95faee');line(g,0,-16,0,16,7,'#95faee');
    } else if(id==='detektif'){
      g.strokeStyle='#ffe5ad';g.lineWidth=4;g.beginPath();g.arc(-3,-4,12,0,tau);g.stroke();line(g,6,5,17,16,6,'#ffe5ad');
    } else if(id==='arsitek'){
      line(g,-18,16,18,16,4,'#ffe3ae');line(g,-18,16,-18,-16,4,'#ffe3ae');line(g,-18,-16,18,16,4,'#ffe3ae');
    } else if(id==='koki'){
      dot(g,0,-8,10,'#ffd4a1');line(g,0,0,0,20,6,'#ffe7bf');
    } else if (id === 'laut' || id === 'bajak' || id === 'laboratorium') {
      let col = id === 'laboratorium' ? '#6fffe9' : id === 'bajak' ? '#7ce8ff' : '#20d8fa';
      let f = g.createRadialGradient(-6, -6, 1, 0, 0, 23);
      f.addColorStop(0, '#fbffff55');
      f.addColorStop(0.73, col + '77');
      f.addColorStop(1, col + 'dd');
      dot(g, 0, 0, 22, f);
      g.lineWidth = 1.8;
      g.strokeStyle = '#c4f9ff';
      g.stroke();
      dot(g, 12, 10, 3, '#fff');
    } else if (id === 'rimba' || id === 'pertanian') {
      g.rotate(0.6 + 0.3 * s(phase));
      g.beginPath();
      g.moveTo(0, 22);
      g.bezierCurveTo(-32, 1, -7, -17, 0, -24);
      g.bezierCurveTo(28, 0, 10, 14, 0, 22);
      g.fillStyle = id === 'pertanian' ? '#e7f88d' : accent ? '#cef46a' : '#7bde74';
      g.fill();
      line(g, 0, 24, 0, -14, 2, '#2a8757');
    } else if (id === 'es' || id === 'transportasi') {
      g.rotate(0.26 * phase);
      for (let j = 0; j < 6; j++) {
        g.rotate(pi / 3);
        line(g, 0, 0, 0, 23, 3, id === 'transportasi' ? '#ffe0b5' : '#e0fcff');
      }
      dot(g, 0, 0, 4, 'white');
    } else if (id === 'surya' || id === 'prasejarah' || id === 'kerajaan') {
      g.rotate(0.16 * phase);
      const col = id === 'kerajaan' ? '#ffbbf6' : id === 'prasejarah' ? '#ffba72' : '#ffc641';
      for (let j = 0; j < 8; j++) {
        g.rotate(tau / 8);
        line(g, 0, 16, 0, 22, 3.2, col);
      }
      dot(g, 0, 0, 12, col);
    } else {
      g.rotate(0.12 * s(phase * 4));
      for (let i of [-1, 1]) line(g, i * 19, -19, i * 19, 21, 2.4, '#ffdf91');
      for (let j of [-16, 17]) line(g, -21, j, 21, j, 4, '#c58238');
      for (let i = 0; i < 3; i++) {
        const X = (i - 1) * 12,
          Y = -23 + i * 5;
        line(g, X, Y, X, 14, 6.5, '#e79e41');
      }
    }
    g.restore();
  }
  function paint(g, w, h, id, t, calm = false, burst = null) {
    g.save();
    const n = calm ? 6 : w < 590 ? 15 : 28;
    const tm = calm ? 3 : t;
    for (let i = 1; i <= n; i++) {
      const u = rand(i),
        v = rand(i + 10),
        z = rand(i + 21),
        phase = i + tm * 0.9;
      let x = w * u + 12 * s(phase * 0.55);
      let y = h * frac(v + tm * (id === 'laut' || id === 'laboratorium' ? -0.055 : 0.032) * (0.5 + z));
      g.globalAlpha = 0.16 + 0.44 * z;
      if (id === 'orbit' || id === 'surya' || id === 'kerajaan' || id === 'prasejarah') {
        const rgb =
          id === 'kerajaan' ? '#ffbbf6' : id === 'prasejarah' ? '#ffba72' : id === 'orbit' ? '#bfddff' : '#ffde5e';
        const rad = 1.4 + z * 2.2;
        dot(g, x, y, rad, rgb);
      } else if (id === 'nusantara') {
        g.save();
        g.translate(x, y);
        g.rotate(0.7 + s(phase * 0.6));
        g.beginPath();
        g.ellipse(0, 0, 2.8 + 1.8 * z, 6.5 + 2.5 * z, 0, 0, tau);
        g.fillStyle = i % 2 ? '#ffda5b' : '#ff9260';
        g.fill();
        g.restore();
      } else if (id === 'es' || id === 'transportasi') {
        dot(g, x, y, 1.5 + z * 2.8, id === 'transportasi' ? '#ffffff88' : '#ffffff');
      } else if (id === 'robotika') {
        line(g, x, y, x + 10 * z + 4, y, 2, '#6beedb');
        dot(g, x + 10 * z + 4, y, 2.2, '#ffffff');
      } else {
        icon(g, id, x, y, 4 + z * 7, phase);
      }
    }
    if (burst && !calm) {
      let a = t - burst.time;
      if (a >= 0 && a < 1.2)
        for (let j = 1; j <= 16; j++) {
          let b = rand(j * 2) * tau,
            f = rand(j + 5) * 110 + 90;
          g.globalAlpha = Math.min(1, (1.2 - a) * 2.5);
          icon(g, id, burst.x + c(b) * f * a, burst.y + s(b) * f * a - 100 * a + 150 * a * a, 5 + 6 * rand(j), a * 5 + j);
        }
    }
    g.restore();
  }
  return { paint, icon };
})();
export { KokoFX };
