/* Vẽ chất liệu của làng: gạch, đá ong, ngói, gỗ, cửa sổ, cây, biển hiệu, cuộn phim.
   Tất cả vẽ bằng canvas lúc mở trang nên không phải tải ảnh. */
(function () {
  const PHONG = '"Phudu","Be Vietnam Pro",sans-serif';
  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function vai(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.lineCap = 'round'; g.lineJoin = 'round'; return [c, g]; }
  const chon = (r, a) => a[Math.floor(r() * a.length)];
  function hex(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  function pha(h, k) { const c = hex(h); return `rgb(${c.map(v => Math.max(0, Math.min(255, v * k | 0))).join()})`; }
  // viên đá, viên gạch méo nhẹ cho khỏi thẳng tắp
  function vien(g, r, x, y, w, h, meo) {
    const m = () => (r() - .5) * meo;
    g.beginPath(); g.moveTo(x + m(), y + m()); g.lineTo(x + w * .5, y + m() * .6); g.lineTo(x + w + m(), y + m());
    g.lineTo(x + w + m(), y + h + m()); g.lineTo(x + w * .45, y + h + m() * .6); g.lineTo(x + m(), y + h + m()); g.closePath(); g.fill();
  }
  function loang(g, r, W, H, n, mau, rmin, rmax) { // mảng loang ố
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = r() * H, R = rmin + r() * (rmax - rmin);
      for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) {
        if (x + dx < -R || x + dx > W + R || y + dy < -R || y + dy > H + R) continue;
        const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, R); gr.addColorStop(0, mau); gr.addColorStop(1, mau.replace(/[\d.]+\)$/, '0)'));
        g.fillStyle = gr; g.fillRect(x + dx - R, y + dy - R, 2 * R, 2 * R);
      }
    }
  }

  const Ve = {};

  Ve.gach = function (s = 11) { // 3 m × 3 m
    const [c, g] = vai(1024, 1024), r = rng(s); g.fillStyle = '#4d4037'; g.fillRect(0, 0, 1024, 1024);
    const hang = 24, h = 1024 / hang, w = 128, bang = ['#8d5441', '#7c4a3a', '#98614a', '#704337', '#a06f53', '#85503f'];
    for (let i = 0; i < hang; i++) for (let j = -1; j < 9; j++) {
      const x = j * w + (i % 2 ? w / 2 : 0), y = i * h; r.seed;
      const k = .8 + ((Math.sin(i * 12.9 + ((j + 8) % 8) * 78.2) * 43758.5) % 1 + 1) % 1 * .35;
      g.fillStyle = pha(bang[((i * 7 + ((j + 8) % 8) * 13) % bang.length)], k); vien(g, r, x + 3, y + 3, w - 6, h - 6, 4);
      g.fillStyle = 'rgba(255,214,170,.10)'; g.fillRect(x + 6, y + 4, w - 14, 3);
      g.fillStyle = 'rgba(20,10,10,.18)'; g.fillRect(x + 5, y + h - 9, w - 11, 4);
    }
    loang(g, r, 1024, 1024, 16, 'rgba(30,34,26,.34)', 60, 190); loang(g, r, 1024, 1024, 8, 'rgba(196,170,134,.16)', 50, 150);
    return c;
  };

  Ve.daOng = function () { // 3,2 m × 3,2 m
    const [c, g] = vai(1024, 1024), r = rng(23); g.fillStyle = '#3f3028'; g.fillRect(0, 0, 1024, 1024);
    const hang = 12, h = 1024 / hang, bang = ['#8f5f3f', '#7e5137', '#9a6a45', '#734a35', '#85603f'];
    for (let i = 0; i < hang; i++) { const n = 7, w = 1024 / n; for (let j = -1; j <= n; j++) {
      const x = j * w + (i % 2 ? w / 2 : 0), y = i * h; g.fillStyle = bang[(i * 3 + ((j + n) % n) * 7) % 5]; vien(g, r, x + 4, y + 4, w - 8, h - 8, 9);
      for (let k = 0; k < 26; k++) { g.fillStyle = r() < .6 ? 'rgba(40,24,18,.4)' : 'rgba(214,160,104,.20)'; g.beginPath(); g.ellipse(x + 12 + r() * (w - 24), y + 12 + r() * (h - 24), 2 + r() * 6, 1.5 + r() * 3, r() * 3, 0, 7); g.fill(); }
      g.fillStyle = 'rgba(255,205,150,.10)'; g.fillRect(x + 10, y + 6, w - 22, 4);
    } }
    loang(g, r, 1024, 1024, 14, 'rgba(34,42,28,.36)', 60, 200);
    return c;
  };

  Ve.voi = function (nen = '#c6a674', s = 5, troc = 4) { // tường vôi cũ, 4 m × 4 m
    const [c, g] = vai(1024, 1024), r = rng(s); g.fillStyle = nen; g.fillRect(0, 0, 1024, 1024);
    loang(g, r, 1024, 1024, 26, 'rgba(255,232,190,.20)', 60, 220); loang(g, r, 1024, 1024, 24, 'rgba(92,70,48,.24)', 50, 230); loang(g, r, 1024, 1024, 9, 'rgba(58,62,46,.30)', 40, 150);
    for (let i = 0; i < 46; i++) { // vệt nước mưa
      const x = r() * 1024, y = r() * 800, L = 120 + r() * 220, w = 5 + r() * 16; const gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, 'rgba(60,48,36,0)'); gr.addColorStop(.25, 'rgba(60,48,36,.15)'); gr.addColorStop(1, 'rgba(60,48,36,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y + L / 2, w, L / 2, 0, 0, 7); g.fill();
    }
    for (let m = 0; m < troc; m++) { // chỗ tróc vôi lộ gạch, mép vôi lượn tự nhiên
      const x = 130 + r() * 760, y = 130 + r() * 760, R = 26 + r() * 58, n = 40, d = []; const f1 = r() * 6, f2 = r() * 6, f3 = r() * 6; for (let a = 0; a < n; a++) { const t = a / n * 6.283; d.push(.82 + .24 * Math.sin(t * 2 + f1) + .17 * Math.sin(t * 3 + f2) + .11 * Math.sin(t * 7 + f3) + (r() - .5) * .16); }
      const duong = f => { g.beginPath(); for (let a = 0; a <= n; a++) { const t = a / n * 6.283, v = d[a % n] * R * f; g[a ? 'lineTo' : 'moveTo'](x + Math.cos(t) * v * 1.55, y + Math.sin(t) * v); } g.closePath(); };
      duong(1.09); g.fillStyle = 'rgba(255,236,200,.5)'; g.fill(); g.save(); duong(1); g.clip(); g.fillStyle = '#5b4438'; g.fillRect(x - 150, y - 130, 300, 260); for (let i = 0; i < 10; i++) for (let j = 0; j < 5; j++) { g.fillStyle = pha('#80503f', .78 + r() * .3); g.fillRect(x - 150 + j * 66 + (i % 2) * 33, y - 130 + i * 26, 62, 22); } g.restore(); duong(1); g.strokeStyle = 'rgba(40,24,16,.45)'; g.lineWidth = 4; g.stroke();
    }
    g.strokeStyle = 'rgba(70,52,38,.4)'; for (let i = 0; i < 9; i++) { let x = r() * 1024, y = r() * 1024; g.lineWidth = 1 + r() * 1.6; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) { x += (r() - .5) * 50; y += 10 + r() * 30; g.lineTo(x, y); } g.stroke(); }
    return c;
  };

  Ve.ngoi = function () { // ngói mũi, 2 m × 2 m
    const [c, g] = vai(1024, 1024), r = rng(31); g.fillStyle = '#2b1f1d'; g.fillRect(0, 0, 1024, 1024);
    const hang = 14, h = 1024 / hang, n = 12, w = 1024 / n, bang = ['#7d4636', '#6c3d32', '#8a5140', '#5f3a33', '#744a3b', '#55403a'];
    for (let i = -1; i <= hang; i++) for (let j = -1; j <= n; j++) {
      const x = j * w + (((i % 2) + 2) % 2 ? w / 2 : 0), y = i * h, ii = (i + hang) % hang, jj = (j + n) % n, m = bang[(ii * 5 + jj * 7 + ((ii * jj) % 3)) % 6];
      g.fillStyle = 'rgba(12,8,10,.75)'; mui(x + 2, y + 9); g.fillStyle = m; mui(x + 2, y);
      g.strokeStyle = 'rgba(255,196,150,.20)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 6, y + h * .62); g.quadraticCurveTo(x + w * .2, y + h * 1.02, x + w / 2, y + h * 1.16); g.stroke();
      g.fillStyle = 'rgba(20,12,12,.28)'; g.fillRect(x + 2, y - 2, w - 4, 12);
    }
    function mui(x, y) { const W = w - 4; g.beginPath(); g.moveTo(x, y - 4); g.lineTo(x + W, y - 4); g.lineTo(x + W, y + h * .58); g.quadraticCurveTo(x + W * .84, y + h * 1.02, x + W / 2, y + h * 1.2); g.quadraticCurveTo(x + W * .16, y + h * 1.02, x, y + h * .58); g.closePath(); g.fill(); }
    loang(g, r, 1024, 1024, 12, 'rgba(52,62,40,.36)', 50, 150);
    return c;
  };

  Ve.san = function () { // đường gạch lát nghiêng, 2,4 m × 2,4 m
    const [c, g] = vai(1024, 1024), r = rng(41); g.fillStyle = '#2f2622'; g.fillRect(0, 0, 1024, 1024);
    const d = 64, bang = ['#7d5644', '#6d4a3c', '#8a6350', '#624437', '#775a49'];
    for (let y = -2; y < 18; y++) for (let x = -2; x < 18; x++) { const k = ((x - y) % 4 + 4) % 4, q = bang[(((x + 16) % 16) * 5 + ((y + 16) % 16) * 3) % 5];
      g.fillStyle = q; if (k === 0) { vien(g, r, x * d + 3, y * d + 3, d * 2 - 6, d - 6, 4); g.fillStyle = 'rgba(255,220,180,.10)'; g.fillRect(x * d + 7, y * d + 5, d * 2 - 16, 3); } if (k === 3) { vien(g, r, x * d + 3, y * d + 3, d - 6, d * 2 - 6, 4); g.fillStyle = 'rgba(255,220,180,.10)'; g.fillRect(x * d + 7, y * d + 5, d - 16, 3); } }
    loang(g, r, 1024, 1024, 18, 'rgba(22,22,20,.34)', 60, 190);
    return c;
  };

  Ve.go = function () { // gỗ xoan, 1,6 m × 1,6 m, thớ dọc
    const [c, g] = vai(512, 512), r = rng(51); g.fillStyle = '#64412c'; g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 4; j++) { g.fillStyle = pha('#6b452f', .8 + r() * .35); g.fillRect(j * 128 + 2, 0, 124, 512); for (let k = 0; k < 24; k++) { g.strokeStyle = r() < .6 ? 'rgba(36,20,14,.28)' : 'rgba(222,160,108,.14)'; g.lineWidth = 1 + r() * 2; const x = j * 128 + 6 + r() * 114; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + (r() - .5) * 16, 170, x + (r() - .5) * 16, 340, x, 512); g.stroke(); } g.fillStyle = 'rgba(16,9,8,.7)'; g.fillRect(j * 128 - 2, 0, 4, 512); }
    return c;
  };

  Ve.cuaBuc = function () { // một ô cửa bức bàn đóng, 1,5 × 2,7
    const [c, g] = vai(288, 512), r = rng(61); g.drawImage(Ve.go(), 0, 0, 512, 512, 0, 0, 288, 512);
    for (const x of [0, 144]) { g.strokeStyle = 'rgba(22,12,9,.85)'; g.lineWidth = 5; g.strokeRect(x + 10, 14, 124, 484); g.strokeRect(x + 24, 214, 96, 128); g.strokeRect(x + 24, 360, 96, 122);
      g.strokeStyle = 'rgba(232,170,112,.22)'; g.lineWidth = 2; g.strokeRect(x + 28, 218, 88, 120); g.strokeRect(x + 28, 364, 88, 114);
      g.fillStyle = '#e79a45'; g.fillRect(x + 24, 30, 96, 166); g.fillStyle = '#41281b'; for (let k = 0; k < 7; k++) g.fillRect(x + 24 + k * 15, 30, 6, 166); g.fillRect(x + 24, 108, 96, 7); }
    return c;
  };

  Ve.canhCong = function () { // một cánh cổng gỗ lim
    const [c, g] = vai(512, 1024), r = rng(71), go = Ve.go(); for (let y = 0; y < 2; y++) g.drawImage(go, 0, y * 512);
    g.fillStyle = 'rgba(24,12,8,.28)'; g.fillRect(0, 0, 512, 1024);
    for (const y of [150, 480, 830]) { g.fillStyle = '#3c2519'; g.fillRect(0, y, 512, 54); g.fillStyle = 'rgba(240,180,118,.20)'; g.fillRect(0, y, 512, 4); for (let k = 0; k < 6; k++) { const x = 44 + k * 85; g.fillStyle = '#1d1311'; g.beginPath(); g.arc(x, y + 29, 13, 0, 7); g.fill(); g.fillStyle = '#9a7048'; g.beginPath(); g.arc(x - 2, y + 25, 9, 0, 7); g.fill(); } }
    return c;
  };

  // ----- cửa sổ sáng đèn, bóng người ngồi làm phim -----
  Ve.cuaSo = function (k) {
    const [c, g] = vai(512, 512), r = rng(80 + k), T = '#3b1f14';
    const gr = g.createRadialGradient(256, 130, 20, 256, 230, 400); gr.addColorStop(0, '#ffd68c'); gr.addColorStop(.42, '#ee9f48'); gr.addColorStop(1, '#8f4620'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
    g.fillStyle = 'rgba(122,62,30,.5)';
    const nguoi = (x, y, s, mau) => { g.fillStyle = mau; g.beginPath(); g.ellipse(x, y, 46 * s, 54 * s, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 20 * s, y + 30 * s); g.lineTo(x - 22 * s, y + 66 * s); g.bezierCurveTo(x - 92 * s, y + 78 * s, x - 112 * s, y + 130 * s, x - 118 * s, y + 320 * s); g.lineTo(x + 118 * s, y + 320 * s); g.bezierCurveTo(x + 112 * s, y + 130 * s, x + 92 * s, y + 78 * s, x + 22 * s, y + 66 * s); g.lineTo(x + 20 * s, y + 30 * s); g.fill(); };
    if (k === 0) { // ngồi dựng: màn hình có timeline
      g.fillRect(40, 60, 150, 10); for (let i = 0; i < 7; i++) g.fillRect(48 + i * 20, 20 + (i * 13) % 18, 13, 44);
      g.fillStyle = T; g.fillRect(120, 176, 300, 190); g.fillStyle = '#fff0c9'; g.fillRect(130, 186, 280, 170); g.fillStyle = '#c0703a'; g.fillRect(140, 196, 150, 86); const mau = ['#b4532f', '#7d8f6a', '#d28a3e']; for (let i = 0; i < 3; i++) { let x = 140; while (x < 388) { const w = 16 + r() * 52; g.fillStyle = mau[i]; g.fillRect(x, 294 + i * 19, Math.min(w, 400 - x) - 4, 14); x += w; } }
      g.fillStyle = T; g.fillRect(0, 398, 512, 120); nguoi(330, 292, .92, T); g.strokeStyle = T; g.lineWidth = 13; g.beginPath(); g.arc(330, 284, 54, Math.PI, 0); g.stroke(); g.fillRect(270, 276, 20, 42); g.fillRect(370, 276, 20, 42);
    } else if (k === 1) { // máy quay trên chân
      g.fillRect(30, 300, 190, 14); g.fillRect(50, 210, 46, 90); g.fillRect(106, 240, 60, 60);
      g.strokeStyle = T; g.lineWidth = 12; for (const x of [170, 262, 352]) { g.beginPath(); g.moveTo(262, 268); g.lineTo(x, 520); g.stroke(); } g.fillStyle = T; g.fillRect(190, 182, 140, 88); g.fillRect(326, 200, 46, 50); g.beginPath(); g.arc(222, 152, 34, 0, 7); g.arc(292, 146, 40, 0, 7); g.fill(); g.fillRect(160, 196, 34, 30);
      nguoi(92, 232, 1.0, T);
    } else if (k === 2) { // micro và người đọc lời
      g.fillRect(330, 0, 12, 130); g.fillRect(360, 250, 130, 12); g.fillRect(372, 176, 24, 74); g.fillRect(402, 190, 20, 60);
      nguoi(190, 210, 1.15, T); g.strokeStyle = T; g.lineWidth = 11; g.beginPath(); g.moveTo(512, 430); g.lineTo(380, 300); g.lineTo(330, 250); g.stroke(); g.fillStyle = T; g.save(); g.translate(322, 242); g.rotate(-.8); g.fillRect(-20, -44, 40, 74); g.beginPath(); g.arc(0, -44, 20, 0, 7); g.fill(); g.restore(); g.fillRect(0, 452, 512, 60);
    } else { // bàn vẽ
      g.fillRect(30, 90, 120, 90); g.fillRect(370, 70, 90, 120); nguoi(230, 220, 1.05, T); g.fillStyle = T; g.beginPath(); g.moveTo(40, 430); g.lineTo(470, 380); g.lineTo(512, 512); g.lineTo(0, 512); g.fill(); g.strokeStyle = T; g.lineWidth = 9; g.beginPath(); g.moveTo(440, 390); g.lineTo(420, 250); g.lineTo(350, 190); g.stroke(); g.beginPath(); g.moveTo(372, 168); g.lineTo(322, 210); g.lineTo(362, 236); g.fill();
    }
    g.fillStyle = '#2c180f'; for (let i = 0; i < 9; i++) g.fillRect(i * 64 - 5, 0, 10, 512); g.fillRect(0, 0, 512, 16); g.fillRect(0, 496, 512, 16); g.fillRect(0, 168, 512, 12); return c;
  };

  Ve.nenCua = function () { // khung kính mờ sáng nhỏ
    const [c, g] = vai(128, 128), gr = g.createRadialGradient(64, 50, 4, 64, 64, 92); gr.addColorStop(0, '#ffcf80'); gr.addColorStop(1, '#a85424'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.fillStyle = '#2c180f'; for (let i = 0; i < 5; i++) g.fillRect(i * 31, 0, 5, 128); g.fillRect(0, 60, 128, 6); return c;
  };

  // ----- cây -----
  function la(g, x, y, L, w, a) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * .45, -w, L, 0); g.quadraticCurveTo(L * .45, w, 0, 0); g.fill(); g.restore(); }
  Ve.cayDa = function (s = 91) {
    const [c, g] = vai(1024, 1024), r = rng(s); g.strokeStyle = '#33261f'; 
    const canh = (x, y, a, L, w, d) => { const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a + .25) * L * .5, y + Math.sin(a + .25) * L * .5, x2, y2); g.stroke(); if (d) for (let i = 0; i < 3; i++) canh(x2, y2, a + (i - 1) * .55, L * .55, w * .6, d - 1); };
    for (let i = 0; i < 6; i++) canh(500 + i * 9, 1024, -1.57 + (i - 2.5) * .04, 330, 36, 0); canh(512, 740, -2.4, 230, 34, 1); canh(520, 730, -1.5, 220, 36, 1); canh(530, 750, -.75, 230, 32, 1);
    for (let i = 0; i < 16; i++) { g.lineWidth = 2 + r() * 3; const x = 440 + r() * 150; g.beginPath(); g.moveTo(x, 520); g.lineTo(x + (r() - .5) * 12, 700 + r() * 250); g.stroke(); }
    const tan = []; for (const [X, Y, K] of [[250, 400, 120], [380, 250, 130], [540, 200, 120], [690, 270, 130], [800, 410, 120], [520, 380, 140], [150, 480, 70], [900, 490, 66], [400, 470, 80], [660, 470, 84]]) { const qx = X + (r() - .5) * 90, qy = Y + (r() - .5) * 70; for (let i = 0; i < 5; i++) { const a = r() * 6.283, d = Math.sqrt(r()); tan.push([qx + Math.cos(a) * d * K, qy + Math.sin(a) * d * K * .5, K * (.3 + r() * .3)]); } } tan.sort((a, b) => b[1] - a[1]);
    for (const [x, y, R] of tan) { g.fillStyle = '#1f2a22'; g.beginPath(); for (let a = 0; a < 16; a++) { const t = a / 16 * 6.283, q = R * (.82 + r() * .2); g.lineTo(x + Math.cos(t) * q, y + Math.sin(t) * q * .82); } g.fill(); }
    for (const [x, y, R] of tan) for (let p = 0; p < 3; p++) { const m = ['#1f2a22', '#2e3b2b', '#465138'][p]; for (let i = 0; i < [80, 52, 24][p]; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * R * [1.28, .95, .75][p]; g.fillStyle = m; la(g, x + Math.cos(a) * d, y + Math.sin(a) * d * .8 - p * R * .22, 20 + r() * 16, 6 + r() * 4, r() * 6.283); } }
    return c;
  };
  Ve.cau = function () {
    const [c, g] = vai(512, 1024), r = rng(97); g.strokeStyle = '#584a3b'; g.lineWidth = 17; g.beginPath(); g.moveTo(250, 1024); g.quadraticCurveTo(262, 600, 252, 262); g.stroke(); g.strokeStyle = '#322820'; g.lineWidth = 3; for (let y = 300; y < 1020; y += 24) { g.beginPath(); g.moveTo(246, y); g.lineTo(264, y + 3); g.stroke(); }
    g.strokeStyle = '#5d6a42'; g.lineWidth = 20; g.beginPath(); g.moveTo(252, 268); g.lineTo(252, 200); g.stroke();
    const tau = [-2.9, -2.5, -2.05, -1.6, -1.15, -.7, -.25, .15, -3.3]; tau.forEach((a, i) => { const L = 205 + r() * 45; let px = 252, py = 200; for (let t = 0; t <= 1; t += .028) { const x = 252 + Math.cos(a) * L * t, y = 200 + Math.sin(a) * L * t + t * t * 175; const h = Math.atan2(y - py, x - px); g.strokeStyle = '#46532f'; g.lineWidth = 5 * (1 - t) + 1; g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke(); const l = 66 * Math.sin(Math.PI * (.12 + t * .85)); g.fillStyle = i % 2 ? '#3a4a2e' : '#2b3926'; la(g, x, y, l, 5, h + .95); la(g, x, y, l, 5, h - .95); px = x; py = y; } });
    return c;
  };
  Ve.chuoi = function () {
    const [c, g] = vai(768, 768), r = rng(103); g.fillStyle = '#5c5a3a'; for (const [x, w] of [[330, 44], [400, 52], [460, 36]]) { g.beginPath(); g.moveTo(x - w / 2, 768); g.lineTo(x - w / 3, 420); g.lineTo(x + w / 3, 420); g.lineTo(x + w / 2, 768); g.fill(); }
    const L = [[-2.75, 300], [-.35, 310], [-2.35, 330], [-.8, 320], [-1.95, 350], [-1.2, 350], [-1.57, 340], [-3.05, 230], [-.1, 240]]; L.forEach(([a, l], i) => { const x0 = 360 + (i % 3) * 36, y0 = 440, x2 = x0 + Math.cos(a) * l, y2 = y0 + Math.sin(a) * l + 90, xm = x0 + Math.cos(a) * l * .55, ym = y0 + Math.sin(a) * l * .9 - 30, nx = -Math.sin(a), ny = Math.cos(a), W = 62; g.fillStyle = ['#2d4130', '#3d5337', '#4d6340'][i % 3]; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(xm + nx * W, ym + ny * W, x2, y2); g.quadraticCurveTo(xm - nx * W, ym - ny * W, x0, y0); g.fill(); g.strokeStyle = '#8b9160'; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(xm, ym, x2, y2); g.stroke(); g.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 4; k++) { const t = .35 + r() * .5, px = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * xm + t * t * x2, py = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * ym + t * t * y2, s = r() < .5 ? 1 : -1; g.beginPath(); g.moveTo(px + nx * 9 * s, py + ny * 9 * s); g.lineTo(px + nx * 80 * s + 6, py + ny * 80 * s); g.lineTo(px + nx * 80 * s - 9, py + ny * 80 * s + 7); g.fill(); } g.globalCompositeOperation = 'source-over'; });
    return c;
  };
  Ve.tre = function () {
    const [c, g] = vai(1024, 1024), r = rng(109); for (let i = 0; i < 30; i++) { const x0 = 330 + r() * 360, d = (x0 - 510) * (1 + r() * 1.5), h = 620 + r() * 330, x2 = Math.max(110, Math.min(914, x0 + d)), y2 = 1024 - h; g.strokeStyle = chon(r, ['#3c4630', '#4d5638', '#333c2b']); g.lineWidth = 6 + r() * 5; g.beginPath(); g.moveTo(x0, 1024); g.quadraticCurveTo(x0 + d * .1, 1024 - h * .75, x2, y2); g.stroke(); for (let k = 0; k < 56; k++) { const t = .32 + r() * .68, x = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * (x0 + d * .1) + t * t * x2, y = (1 - t) * (1 - t) * 1024 + 2 * t * (1 - t) * (1024 - h * .75) + t * t * y2; g.fillStyle = chon(r, ['#25301f', '#33402a', '#435034', '#1e281c']); la(g, x + (r() - .5) * 50, y + (r() - .5) * 36, 34 + r() * 30, 5, (d > 0 ? .5 : 2.6) + (r() - .5) * 1.3); } } return c;
  };
  Ve.xa = function () { // dải làng xa sau cùng, chỉ còn mảng tối
    const [c, g] = vai(2048, 512), r = rng(113); g.fillStyle = '#2a2a2b'; g.beginPath(); g.moveTo(0, 512); let x = 0; while (x < 2048) { const k = r(); if (k < .55) { const R = 40 + r() * 70; for (let a = Math.PI; a < 6.29; a += .35) g.lineTo(x + R + Math.cos(a) * R, 400 + Math.sin(a) * R * (.7 + r() * .3)); x += R * 1.7; } else { const w = 120 + r() * 90; g.lineTo(x, 400); g.lineTo(x + w * .18, 340); g.lineTo(x + w * .82, 340); g.lineTo(x + w, 400); x += w; } } g.lineTo(2048, 512); g.fill();
    for (let i = 0; i < 9; i++) { const X = 60 + r() * 1920; g.strokeStyle = '#2a2a2b'; g.lineWidth = 5; g.beginPath(); g.moveTo(X, 420); g.lineTo(X + 4, 210 + r() * 60); g.stroke(); const Y = 225 + r() * 30; for (let a = 0; a < 7; a++) { g.fillStyle = '#2a2a2b'; la(g, X + 4, Y, 62, 9, a * .55 - 3.4); } }
    for (let i = 0; i < 26; i++) { g.fillStyle = '#e8a552'; g.fillRect(r() * 2048, 410 + r() * 50, 6, 8); } return c;
  };

  // ----- chữ trên vật thể -----
  function giuaVua(g, chu, x, y, rong, co, dam = 800) { let s = co; g.font = `${dam} ${s}px ${PHONG}`; while (g.measureText(chu).width > rong && s > 8) { s -= 2; g.font = `${dam} ${s}px ${PHONG}`; } g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(chu, x, y); return s; }
  Ve.cuonThu = function () { // cuốn thư đắp vôi, hai đầu cuộn là hai lõi phim
    const W = 1536, H = 512, [c, g] = vai(W, H), r = rng(127);
    g.fillStyle = '#5d2a1f'; g.fillRect(96, 40, W - 192, H - 80); const gr = g.createLinearGradient(0, 40, 0, H - 40); gr.addColorStop(0, 'rgba(255,180,120,.16)'); gr.addColorStop(1, 'rgba(10,4,4,.35)'); g.fillStyle = gr; g.fillRect(96, 40, W - 192, H - 80);
    loang(g, r, W, H, 14, 'rgba(22,10,8,.28)', 40, 160);
    g.strokeStyle = '#d3a55e'; g.lineWidth = 9; g.strokeRect(150, 66, W - 300, H - 132); g.lineWidth = 3; g.strokeRect(166, 82, W - 332, H - 164);
    for (const x of [76, W - 76]) { g.fillStyle = '#c9a877'; g.fillRect(x - 56, 14, 112, H - 28); g.fillStyle = 'rgba(70,42,26,.45)'; g.fillRect(x + (x < W / 2 ? 28 : -56), 14, 28, H - 28); g.fillStyle = '#3d2319'; for (let y = 36; y < H - 40; y += 42) { g.fillRect(x - 44, y, 18, 24); g.fillRect(x + 26, y, 18, 24); } g.fillStyle = '#a98355'; g.fillRect(x - 62, 6, 124, 20); g.fillRect(x - 62, H - 26, 124, 20); }
    const ve = (dx, dy, m) => { g.fillStyle = m; giuaVua(g, 'LÀNG NGHỀ', W / 2 + dx, 196 + dy, 760, 116, 700); giuaVua(g, 'Ê ĐÍT TƠ', W / 2 + dx, 410 + dy, W - 400, 236, 900); };
    ve(0, 9, 'rgba(18,6,4,.85)'); ve(0, 0, '#f4d596'); return c;
  };
  Ve.cauDoi = function (chu) { // câu đối dọc, mỗi tiếng một hàng
    const CC = 940, [c, g] = vai(192, CC), r = rng(131 + chu.length); g.fillStyle = '#d9c7a3'; g.fillRect(0, 0, 192, CC); loang(g, r, 192, CC, 16, 'rgba(120,92,62,.26)', 30, 90); g.strokeStyle = '#7b3b28'; g.lineWidth = 7; g.strokeRect(12, 12, 168, CC - 24);
    const t = chu.toUpperCase().split(' '), b = (CC - 76) / t.length; let co = 104; g.font = `800 ${co}px ${PHONG}`; const dai = Math.max(...t.map(w => g.measureText(w).width)); co = Math.min(co, Math.floor(co * 146 / dai)); t.forEach((w, i) => { g.fillStyle = '#5a2018'; giuaVua(g, w, 96, 38 + b * i + b * .62, 150, co, 800); }); return c;
  };
  Ve.bien = function (chu, kieu, phu) { // biển xưởng
    const W = 1024, H = phu === 'to' ? 224 : 256, [c, g] = vai(W, H), r = rng(139 + chu.length), K = { son: ['#4a1d17', '#e9c27c', '#b98a4a'], kem: ['#dcc49a', '#7c2c1e', '#9a5a3a'], xanh: ['#2f4a42', '#ecd9ae', '#b9a06c'], cham: ['#2a3a4a', '#ecd3a0', '#a98d5c'] }[kieu];
    g.fillStyle = K[0]; g.fillRect(0, 0, W, H); loang(g, r, W, H, 12, 'rgba(0,0,0,.22)', 40, 160); loang(g, r, W, H, 5, 'rgba(255,220,170,.10)', 40, 160); g.strokeStyle = K[2]; g.lineWidth = 8; g.strokeRect(16, 16, W - 32, H - 32); g.fillStyle = 'rgba(0,0,0,.4)'; giuaVua(g, chu.toUpperCase(), W / 2, H * .69 + 6, W - 110, 140, 800); g.fillStyle = K[1]; giuaVua(g, chu.toUpperCase(), W / 2, H * .69, W - 110, 140, 800); return c;
  };
  Ve.cuonPhim = function (anh, lech) { // dải phim phơi: khung dọc + lỗ răng
    const n = 5, [c, g] = vai(192, 288 * n); g.fillStyle = '#2a1710'; g.fillRect(0, 0, 192, 288 * n); const so = 10, w = anh.width / so;
    for (let i = 0; i < n; i++) { const k = [0, 7, 9, 3, 5, 8, 1, 6, 2, 4][(i + lech * 2 + (lech > 2 ? 1 : 0)) % so]; g.drawImage(anh, k * w, 0, w, anh.height, 24, i * 288 + 10, 144, 268); }
    g.fillStyle = 'rgba(255,160,70,.16)'; g.fillRect(0, 0, 192, 288 * n); g.fillStyle = '#ffd89a'; for (let y = 10; y < 288 * n; y += 36) { g.fillRect(5, y, 12, 18); g.fillRect(175, y, 12, 18); } return c;
  };
  Ve.oTrong = function (chu) { const [c, g] = vai(288, 512); const gr = g.createRadialGradient(144, 430, 10, 144, 380, 330); gr.addColorStop(0, '#c9652a'); gr.addColorStop(.5, '#4a2115'); gr.addColorStop(1, '#1b0f0c'); g.fillStyle = gr; g.fillRect(0, 0, 288, 512); g.fillStyle = '#f2cf91'; giuaVua(g, chu.toUpperCase(), 144, 250, 236, 54, 700); return c; };
  // ----- cửa xưởng đang đỏ lửa: trong nhà có người làm, ngoài treo biển "Đang ra lò" -----
  const NGUOI = (g, x, y, s, mau) => { g.fillStyle = mau; g.beginPath(); g.ellipse(x, y, 46 * s, 54 * s, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 20 * s, y + 30 * s); g.lineTo(x - 22 * s, y + 66 * s); g.bezierCurveTo(x - 92 * s, y + 78 * s, x - 112 * s, y + 130 * s, x - 118 * s, y + 320 * s); g.lineTo(x + 118 * s, y + 320 * s); g.bezierCurveTo(x + 112 * s, y + 130 * s, x + 92 * s, y + 78 * s, x + 22 * s, y + 66 * s); g.lineTo(x + 20 * s, y + 30 * s); g.fill(); };
  Ve.dangLam = function (loai, chu) { // 960 × 540
    const W = 960, H = 540, [c, g] = vai(W, H), r = rng(211), T = '#3b1f14', X = 'rgba(122,62,30,.55)', S = '#ffe9b8';
    const gr = g.createRadialGradient(480, 110, 30, 480, 250, 640); gr.addColorStop(0, '#ffd68c'); gr.addColorStop(.4, '#ee9f48'); gr.addColorStop(1, '#7d3b1b'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const o = (m, x, y, w, h) => { g.fillStyle = m; g.fillRect(x, y, w, h); };
    const net = (m, w, ...d) => { g.strokeStyle = m; g.lineWidth = w; g.beginPath(); d.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke(); };
    const ban = y => { o(T, 0, y, W, 18); o(T, 40, y, 22, H); o(T, W - 62, y, 22, H); };
    if (loai === 'motion') { // hai màn hình: khối nhà dựng lên và đường chuyển động
      for (let i = 0; i < 9; i++) o(X, 60 + i * 24, 64 + (i * 17) % 22, 15, 66); o(X, 50, 130, 236, 10);
      o(T, 92, 176, 372, 226); o(S, 104, 188, 348, 202); [[130, 88], [176, 128], [222, 62], [268, 152], [314, 104], [360, 74]].forEach(([x, h], i) => o(['#c0703a', '#a4512c', '#d28a3e'][i % 3], x, 376 - h, 38, h)); o('#8a4a2a', 118, 376, 320, 5);
      o(T, 500, 176, 372, 226); o(S, 512, 188, 348, 202); g.strokeStyle = '#b4532f'; g.lineWidth = 7; g.beginPath(); g.moveTo(540, 356); g.bezierCurveTo(650, 356, 690, 222, 832, 222); g.stroke(); net('#d28a3e', 4, [540, 356], [650, 356]); net('#d28a3e', 4, [832, 222], [690, 222]); for (const [x, y] of [[540, 356], [832, 222], [650, 356], [690, 222]]) { g.save(); g.translate(x, y); g.rotate(.785); o(T, -9, -9, 18, 18); g.restore(); }
      o(T, 262, 400, 30, 40); o(T, 670, 400, 30, 40); ban(436); NGUOI(g, 482, 318, .95, T);
    } else if (loai === 'quang-cao') { // bàn chụp món hàng giữa hai đèn
      o(X, 300, 60, 360, 300); net(T, 9, [150, 180], [150, H]); net(T, 9, [810, 180], [810, H]); g.fillStyle = T; g.beginPath(); g.moveTo(92, 96); g.lineTo(236, 132); g.lineTo(236, 226); g.lineTo(92, 262); g.fill(); g.beginPath(); g.moveTo(868, 96); g.lineTo(724, 132); g.lineTo(724, 226); g.lineTo(868, 262); g.fill(); o(S, 228, 130, 12, 98); o(S, 720, 130, 12, 98);
      g.fillStyle = 'rgba(255,236,190,.35)'; g.beginPath(); g.moveTo(240, 130); g.lineTo(600, 380); g.lineTo(360, 400); g.lineTo(240, 228); g.fill(); g.beginPath(); g.moveTo(720, 130); g.lineTo(360, 380); g.lineTo(600, 400); g.lineTo(720, 228); g.fill();
      o(T, 300, 392, 360, 20); o(T, 330, 412, 18, H); o(T, 612, 412, 18, H); g.fillStyle = T; g.beginPath(); g.moveTo(430, 282); g.lineTo(530, 282); g.lineTo(514, 392); g.lineTo(446, 392); g.fill(); g.lineWidth = 11; g.strokeStyle = T; g.beginPath(); g.arc(532, 326, 24, -1.4, 1.5); g.stroke(); net('#8a4a2a', 5, [462, 262], [470, 236], [460, 210]); net('#8a4a2a', 5, [496, 262], [504, 232], [494, 200]);
    } else if (loai === 'canh-quay') { // máy quay trên chân, người ngồi coi lại cảnh
      net(T, 13, [300, 300], [214, H]); net(T, 13, [300, 300], [300, H]); net(T, 13, [300, 300], [386, H]); o(T, 210, 206, 176, 98); o(T, 384, 226, 54, 58); g.beginPath(); g.arc(250, 176, 38, 0, 7); g.arc(334, 168, 46, 0, 7); g.fill(); o(T, 176, 222, 40, 34);
      o(X, 560, 70, 300, 10); for (let i = 0; i < 6; i++) o(X, 572 + i * 48, 26 + (i % 3) * 6, 34, 46); o(T, 590, 196, 300, 190); o(S, 602, 208, 276, 166); o('#c0703a', 602, 300, 276, 74); g.fillStyle = '#d28a3e'; g.beginPath(); g.arc(742, 300, 42, Math.PI, 0); g.fill(); o('#8a4a2a', 602, 298, 276, 5); o(T, 724, 384, 30, 50); o(T, 500, 430, 460, 18); NGUOI(g, 690, 330, .86, T);
    } else { // đồ án: bảng vẽ sơ đồ, hai bạn ngồi máy
      o(T, 200, 138, 560, 214); o(S, 212, 150, 536, 190); const h = (x, y, m) => o(m, x, y, 104, 46); h(246, 170, '#c0703a'); h(428, 170, '#d28a3e'); h(610, 170, '#a4512c'); h(336, 272, '#7d8f6a'); h(520, 272, '#c0703a'); net('#8a4a2a', 5, [350, 193], [428, 193]); net('#8a4a2a', 5, [532, 193], [610, 193]); net('#8a4a2a', 5, [480, 216], [480, 244], [388, 244], [388, 272]); net('#8a4a2a', 5, [480, 244], [572, 244], [572, 272]);
      ban(470); o(T, 404, 396, 152, 76); o('#d99a52', 412, 404, 136, 60); NGUOI(g, 236, 384, .84, T); NGUOI(g, 724, 388, .8, T);
    }
    g.fillStyle = '#2c180f'; for (const x of [0, 235, 475, 715, 950]) g.fillRect(x, 0, 10, H); g.fillRect(0, 0, W, 12); g.fillRect(0, H - 12, W, 12);
    // biển treo
    net('#24130c', 5, [352, 0], [352, 22]); net('#24130c', 5, [608, 0], [608, 22]); o('rgba(20,8,4,.45)', 302, 28, 364, 92); o('#6d241a', 298, 20, 364, 92); g.strokeStyle = '#e0b268'; g.lineWidth = 4; g.strokeRect(307, 29, 346, 74); g.fillStyle = '#f6d9a0'; giuaVua(g, chu.toUpperCase(), 480, 84, 320, 54, 800); return c;
  };
  Ve.tamPhoi = function (anh, ten, ngang) { // một tấm phim đem phơi: lỗ răng hai mép, tên ở chân tấm
    const W = 640, A = ngang ? 360 : 1138, H = A + (ngang ? 128 : 190), [c, g] = vai(W, H); g.fillStyle = '#24130d'; g.fillRect(0, 0, W, H);
    const m = 36; if (anh) { const w = W - m * 2, k = Math.max(w / anh.width, (A - 20) / anh.height), dw = anh.width * k, dh = anh.height * k; g.save(); g.beginPath(); g.rect(m, 20, w, A - 20); g.clip(); g.drawImage(anh, m + (w - dw) / 2, 20 + (A - 20 - dh) / 2, dw, dh); g.restore(); }
    g.fillStyle = '#e9c184'; for (let y = 14; y < H - 20; y += 44) { g.fillRect(9, y, 17, 24); g.fillRect(W - 26, y, 17, 24); }
    g.fillStyle = '#f3dcae'; giuaVua(g, ten.toUpperCase(), W / 2, A + (ngang ? 84 : 118), W - 96, ngang ? 68 : 84, 800); return c;
  };
  Ve.giay = function () { // tờ giấy dán bảng
    const [c, g] = vai(1024, 640), r = rng(223); g.fillStyle = '#e6d3ab'; g.fillRect(0, 0, 1024, 640); loang(g, r, 1024, 640, 18, 'rgba(255,246,220,.30)', 60, 220); loang(g, r, 1024, 640, 16, 'rgba(140,104,62,.16)', 50, 180); g.strokeStyle = 'rgba(122,59,40,.75)'; g.lineWidth = 5; g.strokeRect(20, 20, 984, 600); g.lineWidth = 2; g.strokeRect(30, 30, 964, 580); return c;
  };
  Ve.van = function () { // tấm ván khắc chữ của sáu bước
    const [c, g] = vai(384, 512), go = Ve.go(); g.drawImage(go, 0, 0, 512, 512, 0, 0, 384, 512); g.fillStyle = 'rgba(40,18,10,.52)'; g.fillRect(0, 0, 384, 512); g.strokeStyle = '#a97a3f'; g.lineWidth = 6; g.strokeRect(16, 16, 352, 480); g.fillStyle = '#1d1311'; for (const x of [34, 350]) for (const y of [34, 478]) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } return c;
  };
  Ve.manVai = function () { // màn vải bãi chiếu
    const [c, g] = vai(1024, 576), r = rng(227), gr = g.createRadialGradient(512, 270, 60, 512, 288, 640); gr.addColorStop(0, '#f6e7c6'); gr.addColorStop(.6, '#dcc497'); gr.addColorStop(1, '#8d7048'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 576); for (let i = 0; i < 26; i++) { const x = r() * 1024, w = 14 + r() * 50, l = g.createLinearGradient(x - w, 0, x + w, 0); l.addColorStop(0, 'rgba(96,66,38,0)'); l.addColorStop(.5, 'rgba(96,66,38,.10)'); l.addColorStop(1, 'rgba(96,66,38,0)'); g.fillStyle = l; g.fillRect(x - w, 0, w * 2, 576); } g.strokeStyle = '#6b2418'; g.lineWidth = 26; g.strokeRect(0, 0, 1024, 576); return c;
  };
  Ve.khanGia = function (k) { // hàng người ngồi xem, nhìn từ sau lưng
    const [c, g] = vai(1536, 384), r = rng(229 + k), T = k ? '#2a1a15' : '#1d1311'; let x = 60 + k * 40; let i = k; while (x < 1480) { const s = .82 + r() * .3, y = 190 - (s - .8) * 90; NGUOI(g, x, y, s, T); g.fillStyle = T; if (i % 3 === 1) { g.beginPath(); g.moveTo(x - 92 * s, y + 4); g.quadraticCurveTo(x - 30 * s, y - 50 * s, x, y - 92 * s); g.quadraticCurveTo(x + 30 * s, y - 50 * s, x + 92 * s, y + 4); g.fill(); } else if (i % 3 === 2) { g.beginPath(); g.arc(x, y - 52 * s, 22 * s, 0, 7); g.fill(); } x += 205 + r() * 70; i++; } return c;
  };
  Ve.trongDinh = function () { // trong đình nhìn qua cửa giữa: bàn dựng phim dưới đèn
    const [c, g] = vai(384, 448), gr = g.createRadialGradient(192, 90, 10, 192, 200, 330); gr.addColorStop(0, '#ffe2a0'); gr.addColorStop(.45, '#f0a34c'); gr.addColorStop(1, '#8f4620'); g.fillStyle = gr; g.fillRect(0, 0, 384, 448); const T = '#3b1f14'; g.fillStyle = 'rgba(122,62,30,.5)'; g.fillRect(40, 40, 16, 330); g.fillRect(328, 40, 16, 330); g.fillStyle = T; g.fillRect(190, 0, 5, 54); g.beginPath(); g.moveTo(150, 84); g.lineTo(234, 84); g.lineTo(206, 50); g.lineTo(178, 50); g.fill(); g.fillStyle = '#fff3cf'; g.fillRect(172, 84, 40, 9); g.fillStyle = T; g.fillRect(104, 190, 176, 116); g.fillStyle = '#ffe9b8'; g.fillRect(112, 198, 160, 100); const m = ['#b4532f', '#7d8f6a', '#d28a3e']; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { g.fillStyle = m[(i + j) % 3]; g.fillRect(118 + j * 38 + i * 5, 212 + i * 27, 30, 18); } g.fillStyle = T; g.fillRect(178, 306, 28, 26); g.fillRect(56, 330, 272, 16); g.fillRect(74, 346, 14, 102); g.fillRect(296, 346, 14, 102); return c;
  };
  Ve.tron = function () { const [c, g] = vai(4, 4); g.fillStyle = '#fff'; g.fillRect(0, 0, 4, 4); return c; };
  Ve.PHONG = PHONG; window.Ve = Ve;
})();
