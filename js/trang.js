/* Nối nội dung, tay cuộn, thanh dựng phim và ngôi làng lại với nhau. */
(function () {
  const ND = window.NOI_DUNG, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const lay = d => d.split('.').reduce((o, k) => o && o[k], ND), GIA = g => g || ND.chuThayThe.gia;
  const ts = new URLSearchParams(location.search), DUNG = ts.has('dung');
  // tạo thẻ: the('p.ten', 'chữ') hoặc the('ul#cua', [con, con])
  function the(mo, trong, tt) { const [, ten, id, lop] = mo.match(/^(\w+)(?:#([\w-]+))?(?:\.([\w-]+(?:\.[\w-]+)*))?$/), e = document.createElement(ten); if (id) e.id = id; if (lop) e.className = lop.replace(/\./g, ' '); if (Array.isArray(trong)) e.append(...trong.filter(Boolean)); else if (trong) e.textContent = trong.replace(/(\d)–(\d+) /g, '$1\u2060–\u2060$2\u00a0'); for (const k in tt || {}) e.setAttribute(k, tt[k]); return e; }
  const lien = (loai, chu, lop) => { const l = ND.lienHe[loai]; if (!l) return null; const a = the('a' + (lop ? '.' + lop : ''), chu, { href: loai === 'email' ? 'mailto:' + l : l }); if (loai !== 'email') { a.target = '_blank'; a.rel = 'noopener'; } return a; };
  const canhTinh = (id, alt) => { const p = the('picture.anh-tinh'); p.innerHTML = `<source media="(max-aspect-ratio: 9/10)" data-srcset="anh/tinh-${id}-doc.jpg"><img data-src="anh/tinh-${id}.jpg" loading="lazy" alt="">`; p.lastChild.alt = alt; return p; };
  const phan = (id, nhan, alt, con) => { const s = the('section#' + id, [canhTinh(id, alt), ...con], { 'aria-label': nhan }); $('#noi-dung').append(s); return s; };
  const clip = m => ({ ma: m, ...ND.kho[m] });

  // ---- ô video dùng chung ----
  function oVideo(v, lop) { const b = the('button.o-cua' + lop + '.' + v.khung, null, { type: 'button', 'aria-label': `Xem to: ${v.ten}, ${v.phu}` }), e = the('video', null, { muted: '', playsinline: '', preload: 'none', poster: v.anh }); e.muted = e.loop = e.playsInline = true; e.dataset.src = v.video; b.append(e); b.onclick = () => moTo(v); return b; }
  function chay(b, co) { const v = b.querySelector('video'); if (!v) return; if (co && !man.open) { if (!v.src) v.src = v.dataset.src; if (v.paused && !DUNG) v.play().catch(() => { }); } else if (!v.paused) v.pause(); }

  // ---- đổ nội dung ----
  const C = ND.cong, nutXem = the('button.chinh', C.nutXem, { type: 'button', 'data-di': 'san-phoi' });
  phan('cong', C.nhan, 'Cổng làng lúc chập tối, trên cổng đề Làng Nghề Ê Đít Tơ', [the('div.chu', [the('h1', [the('span.an', ND.ten + '. '), the('span', C.tieuDe)]), the('p', C.moTa), the('p.nut', [nutXem, lien('tiktok', C.nutDat)])])]);

  const P = ND.sanPhoi, tamV = [...P.saoNgang.slice(0, 5), ...P.saoDoc.slice(0, 6)].map(clip), tamO = tamV.map(v => { const b = the('button.tam.' + v.khung, null, { type: 'button', 'aria-label': `Xem ${v.ten}, ${v.phu}` }), i = the('img', null, { alt: '', 'data-src': v.anh, loading: 'lazy' }); b.append(i, the('span', v.ten)); b.onclick = () => moTo(v); return b; });
  phan('san-phoi', P.nhan, 'Những tấm phim treo trên sào tre giữa đường làng', [the('div.chu', [the('h2', P.tieuDe), the('p', P.moTa)]), the('ul#phoi', tamO.map(b => the('li', [b])))]);

  const XO = ND.xuong.slice(0, 6).map(x => {
    const ds = x.mau.map(clip).filter(v => v.video), n = ds.length && ds[0].khung === 'doc' ? 3 : 1, o = [], nhan = [];
    const li = (ds.length ? ds.slice(0, n) : [null]).map(v => { const b = v ? oVideo(v, '') : the('div.o-cua.trong.ngang', [the('span', ND.chuThayThe.video)]), t = v ? the('p.ten-clip', [the('b', v.ten), the('span', v.phu)]) : null; o.push(b); nhan.push(t); return the('li', [b, t]); });
    const e = phan(x.ma, x.nhan, `Mặt tiền ${x.ten.toLowerCase()} sáng đèn`, [the('div.chu', [the('h2', x.ten), the('p', x.moTa), the('dl', [['Dài', x.thoiLuong], ['Cần đưa', x.canDua], ['Giá', GIA(x.gia)]].map(([a, b]) => the('div', [the('dt', a), the('dd', b)]))), the('p.nut', [lien('tiktok', x.nutDat, 'chinh'), the('button', 'Xem các gói', { type: 'button', 'data-di': 'bang-gia' })])]), the('ul.cua', li)]); e.classList.add('xuong'); if (n === 3) e.classList.add('ba-cua'); return { o, nhan, ngang: n === 1 };
  });

  const G = ND.bangGia, giay = the('div.giay', [the('div.cuon', [the('header', [the('h2', G.tieuDe), the('p', G.moTa)]), the('div.cac-nhom', ND.xuong.slice(0, 6).map(x => { const co = x.goi.some(g => g.gia); return the('section.nhom', [the('h3', x.nhan), the('ul', x.goi.map(g => the('li', [the('span', g.ten), co ? the('b', GIA(g.gia)) : null]))), co ? null : the('p.bao', GIA(''))]); })), the('p.nut', [lien('tiktok', C.nutDat, 'chinh')])])]);
  phan('bang-gia', G.nhan, 'Bảng gỗ đầu sân đình, dán tờ giấy ghi các gói', [giay]);

  const Q = ND.kenh, noiV = Q.noiBat.slice(0, 3).map(clip), noiO = noiV.map(v => oVideo(v, '')), noiT = noiV.map(v => the('p.ten-clip', [the('b', v.ten), v.luotXem ? the('span', v.luotXem) : null]));
  phan('kenh', Q.nhan, 'Màn chiếu bóng giữa sân đình, hàng người ngồi xem', [the('div.chu', [the('h2', Q.tieuDe), the('p', Q.moTa), the('p.nut', [lien('tiktok', Q.nut, 'chinh')]), noiV.some(v => v.luotXem) ? the('p.nho', Q.ghiChu) : null]), the('ul.cua', noiO.map((b, i) => the('li', [b, noiT[i]])))]);

  const B = ND.cachDat, buocO = B.buoc.slice(0, 6).map((b, i) => the('li', [the('span.so', String(i + 1)), the('h3', b.ten), the('p', b.moTa)]));
  phan('cach-dat', B.nhan, 'Sáu tấm ván khắc treo trước hiên đình', [the('div.chu', [the('h2', B.tieuDe)]), the('ol#buoc', buocO)]);

  const Z = ND.cuoiLang;
  phan('lien-he', Z.nhan, 'Cửa đình mở, trong nhà sáng đèn', [the('div.chu', [the('h2', Z.tieuDe), the('p', Z.moTa), the('p.nut', [lien('tiktok', Z.nutTiktok, 'chinh'), lien('zalo', Z.nutZalo), lien('email', Z.nutEmail)]), ND.lienHe.email ? the('p.nho', ND.lienHe.email) : null])]);

  $$('[data-chu]').forEach(e => { e.textContent = lay(e.dataset.chu) || ''; }); $$('[data-lien]').forEach(e => { const l = ND.lienHe[e.dataset.lien]; if (l) { e.href = l; e.target = '_blank'; e.rel = 'noopener'; } else e.remove(); });

  // ---- xem to ----
  const man = $('#man'), mv = man.querySelector('video');
  function moTo(s) { man.className = s.khung; mv.src = s.video; mv.poster = s.anh; $('#man-ten').textContent = s.ten; $('#man-ai').textContent = s.phu; const l = $('#man-link'); l.hidden = !s.link; if (s.link) { l.href = s.link; l.textContent = s.nut; } man.showModal(); mv.play().catch(() => { }); }
  $('#man-dong').onclick = () => man.close(); man.addEventListener('close', () => { mv.pause(); mv.removeAttribute('src'); mv.load(); }); man.addEventListener('click', e => { if (e.target === man) man.close(); });

  // ---- thanh dựng phim ----
  const DS = [['cong', C.nhan], ['san-phoi', P.nhan], ...ND.xuong.slice(0, 6).map(x => [x.ma, x.nhan, 1]), ['bang-gia', G.nhan], ['kenh', Q.nhan], ['cach-dat', B.nhan], ['lien-he', Z.nhan]];
  const nutDoan = DS.map(([id, ten, x]) => { const b = the('button' + (x ? '.duoi' : ''), [the('span', ten)], { type: 'button', 'data-di': id }); b.style.backgroundImage = `url(anh/tl-${id}.jpg)`; $('#lop').append(b); return b; });
  const nhomX = the('div.nhom-xuong', [the('span', 'Sáu xưởng')], { 'aria-hidden': 'true' }); $('#lop').append(nhomX);
  const xepDoan = (b, a, c) => { b.style.setProperty('--a', a.toFixed(5)); b.style.setProperty('--b', c.toFixed(5)); };

  const giam = matchMedia('(prefers-reduced-motion: reduce)'); let canh = null, p = 0, dich = 0;

  // ---- bản đứng yên ----
  function dungYen() {
    document.body.className = 'tinh'; $$('[data-srcset]').forEach(e => e.srcset = e.dataset.srcset); $$('img[data-src]').forEach(e => e.src = e.dataset.src); $$('[data-di]').forEach(b => b.onclick = () => $('#' + b.dataset.di).scrollIntoView());
    DS.forEach((d, i) => xepDoan(nutDoan[i], i / DS.length, (i + 1) / DS.length)); xepDoan(nhomX, 2 / DS.length, 8 / DS.length);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) nutDoan.forEach(b => b.toggleAttribute('aria-current', b.dataset.di === e.target.id)); }), { rootMargin: '-45% 0px -45%' }); $$('main > section').forEach(s => io.observe(s));
  }
  giam.addEventListener('change', () => location.reload());

  // ---- bản chuyển động ----
  async function batDau() {
    if (giam.matches || ts.has('tinh')) return dungYen();
    const chu = JSON.stringify(ND); try { await Promise.race([Promise.all([700, 800, 900].map(d => document.fonts.load(d + ' 80px Phudu', chu))), new Promise(r => setTimeout(r, 2500))]); } catch (e) { }
    document.body.className = 'dong';
    try { canh = await taoCanh($('#lang'), ND, { dung: DUNG, giuAnh: DUNG }); } catch (e) { console.error(e); } if (!canh) return dungYen();
    xepDuong(); addEventListener('resize', () => { const q = tram(p), g = (p - q.a) / (q.b - q.a), id = q.id, doi = canh.dungDoc() !== laDoc; canh.co(); if (!doi) doCo(); else { xepDuong(); const m = D.T.find(t => t.id === id); p = dich = m.a + g * (m.b - m.a); scrollTo(0, p * mot()); } });
    noiDieuKhien(); const q = ts.get('p'), h = D.T.find(t => '#' + t.id === location.hash); if (ts.has('o')) p = dich = D.T.find(t => t.id === ts.get('o')).diem; else if (q !== null) p = dich = +q * D.tong; else if (h) p = dich = h.diem; else p = dich = scrollY / mot(); if (p) scrollTo(0, p * mot());
    requestAnimationFrame(khung); window.LANG_SAN_SANG = true; window.LANG = { canh, duong: () => D };
  }
  let D, laDoc; const kep = (x, b = 1) => Math.min(b, Math.max(0, x));
  function xepDuong() { D = canh.duong(); laDoc = canh.dungDoc(); $('#quang').style.height = (D.tong + 1) * 100 + 'vh'; DS.forEach(([id], i) => { const t = D.T.find(t => t.id === id); xepDoan(nutDoan[i], t.a / D.tong, t.b / D.tong); }); const x = D.T.filter(t => ND.xuong.some(n => n.ma === t.id)); xepDoan(nhomX, x[0].a / D.tong, x.at(-1).b / D.tong); doCo(); }
  // cỡ chữ trên bảng giá và ván khắc lấy theo lúc máy quay đứng lại
  const co = new Map(); function doCo() { const g = (e, q) => co.set(e, [Math.round((q[1][0] - q[0][0]) * innerWidth), Math.round((q[3][1] - q[0][1]) * $('#lang').clientHeight)]); canh.ve(D.T.find(t => t.id === 'bang-gia').diem, 0); g(giay, canh.gocGiay()); canh.ve(D.T.find(t => t.id === 'cach-dat').diem, 0); buocO.forEach((b, i) => g(b, canh.gocVan(i))); for (const [e, [w, h]] of co) { e.style.width = w + 'px'; e.style.height = h + 'px'; } }
  const mot = () => Math.max(1, document.documentElement.scrollHeight - innerHeight) / D.tong, tram = s => D.T.find(t => s < t.b) || D.T.at(-1);

  // đi gần thì máy quay đi, đi xa thì cắt cảnh như cắt phim
  let bay = null; const huyBay = () => { bay = null; };
  function bayToi(q) { const a = scrollY / mot(), d = Math.abs(q - a); if (d < .02) return; if (d > 3.1) { const c = $('#cat'); c.classList.add('toi'); setTimeout(() => { huyBay(); scrollTo(0, q * mot()); dich = p = q; setTimeout(() => c.classList.remove('toi'), 90); }, 240); } else bay = { a, b: q, t0: performance.now(), tg: 700 + d * 620 }; }
  const toiTram = id => bayToi(D.T.find(t => t.id === id).diem);

  function noiDieuKhien() {
    addEventListener('scroll', () => { dich = kep(scrollY / mot(), D.tong); }, { passive: true }); ['wheel', 'touchstart', 'keydown'].forEach(n => addEventListener(n, huyBay, { passive: true }));
    $$('main [data-di]').forEach(b => b.onclick = () => toiTram(b.dataset.di)); $('.toi-noi-dung').onclick = e => { e.preventDefault(); toiTram('san-phoi'); };
    nutDoan.forEach(b => b.onclick = e => { if (e.detail === 0) toiTram(b.dataset.di); }); // bàn phím
    const r = $('#ranh'); let keo = null; const vt = e => { const b = r.getBoundingClientRect(); return kep((e.clientX - b.left) / b.width) * D.tong; };
    r.addEventListener('pointerdown', e => { huyBay(); keo = { x: e.clientX, di: false, nut: e.target.closest('button') }; r.setPointerCapture(e.pointerId); });
    r.addEventListener('pointermove', e => { if (!keo) return; if (Math.abs(e.clientX - keo.x) > 4) keo.di = true; if (keo.di) scrollTo(0, vt(e) * mot()); });
    r.addEventListener('pointerup', e => { if (keo && !keo.di) keo.nut ? toiTram(keo.nut.dataset.di) : bayToi(vt(e)); keo = null; }); r.addEventListener('pointercancel', () => keo = null);
  }

  // ép một khung chữ nhật vào đúng bốn góc của ô trong cảnh
  function epGoc(e, w, h, q) { const [a, b, c, d] = q, dx1 = b[0] - c[0], dx2 = d[0] - c[0], sx = a[0] - b[0] + c[0] - d[0], dy1 = b[1] - c[1], dy2 = d[1] - c[1], sy = a[1] - b[1] + c[1] - d[1], D = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / D, k = (dx1 * sy - sx * dy1) / D; const m = [(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (d[0] - a[0] + k * d[0]) / h, (d[1] - a[1] + k * d[1]) / h, 0, k / h, 0, 0, 1, 0, a[0], a[1], 0, 1]; e.style.transform = `matrix3d(${m.map(v => +v.toFixed(7)).join()})`; }
  // đặt khung chữ vừa khít vật mà không phóng chữ, cho chữ nét
  function datKhung(e, q) { const w = Math.round(q[1][0] - q[0][0]), h = Math.round(q[3][1] - q[0][1]); if (e._w !== w || e._h !== h) { e._w = w; e._h = h; e.style.width = w + 'px'; e.style.height = h + 'px'; } e.style.transform = `translate(${q[0][0].toFixed(2)}px,${q[0][1].toFixed(2)}px)`; }
  // bảng giá, ván khắc: nhìn nghiêng thì nghiêng theo, đứng thẳng thì giữ chữ nét
  function datBang(e, q) { const [w, h] = co.get(e); if (Math.abs(q[0][1] - q[1][1]) < 1.5 && Math.abs(q[1][0] - q[0][0] - w) < 5) e.style.transform = `translate(${q[0][0].toFixed(2)}px,${q[0][1].toFixed(2)}px)`; else if (q.every(c => c[2] > .1)) epGoc(e, w, h, q); }
  const hien = (e, a) => { const v = a > .01; e.style.opacity = a.toFixed(3); e.style.visibility = v ? 'visible' : 'hidden'; if (e.inert === v) e.inert = !v; }, giau = (e, v) => { const x = v ? '' : 'hidden'; if (e.style.visibility !== x) e.style.visibility = x; };
  const SEC = Object.fromEntries($$('main > section').map(s => [s.id, s]));
  let truoc = 0, cu = -1, cham = 0, dem = 0;

  function oVaTen(b, ten, q, W, kho, mep) { const th = q.every(c => c[2] > .1); giau(b, th); if (ten) giau(ten, th); if (!th) return chay(b, false); epGoc(b, kho[0], kho[1], q); const rong = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), mx = (q[2][0] + q[3][0]) / 2, my = Math.max(q[2][1], q[3][1]); if (ten) { ten.style.transform = `translate(${mx.toFixed(1)}px,${(my + Math.max(6, rong * mep)).toFixed(1)}px) translateX(-50%)`; ten.style.opacity = laDoc ? 1 - bac(.3, .62, Math.abs(mx / W - .5)) : 1; } chay(b, mx > -rong * .4 && mx < W + rong * .4); }

  // máy yếu thì giảm độ nét của cảnh; giảm mà không nhanh hơn thì trả lại và thôi
  let tong = 0, nhipCu = 0, thoi = false;
  function do_nhip(ms) {
    if (thoi || ms > 120) return; tong += ms; if (ms > 30) cham++; if (++dem < 90) return;
    const tb = tong / dem, nang = cham > 60; tong = dem = cham = 0;
    if (nhipCu) { if (tb > nhipCu * .88) { canh.netLai(); thoi = true; return; } nhipCu = 0; }
    if (nang && canh.nheBot()) nhipCu = tb;
  }
  function khung(t) {
    requestAnimationFrame(khung); if (document.hidden) return; const ms = t - truoc, dt = Math.min(.05, ms / 1000); truoc = t; do_nhip(ms);
    if (bay) { const k = kep((t - bay.t0) / bay.tg), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; dich = bay.a + (bay.b - bay.a) * e; scrollTo(0, dich * mot()); if (k >= 1) bay = null; }
    p += (dich - p) * (1 - Math.exp(-dt * 7)); if (Math.abs(dich - p) < .0005 || DUNG) p = dich;
    canh.ve(p, t / 1000); const W = innerWidth, H = $('#lang').clientHeight, px = g => g.map(c => [c[0] * W, c[1] * H, c[2]]);

    for (const m of D.T) { const a = bac(m.vao, m.vao + .22, p) * (1 - bac(m.ra, m.ra + .22, p)), e = SEC[m.id]; m.an = a; if (m.id !== 'san-phoi') hien(e, a); }
    { const m = D.T[1], a = p > m.a && p < m.ra + .25; hien(SEC['san-phoi'], a ? 1 : 0); SEC['san-phoi'].querySelector('.chu').style.opacity = m.an.toFixed(3); if (a) tamO.forEach((b, i) => { const q = canh.gocTam(i), v = canh.tam[i] && q.every(c => c[2] > 1); const gan = v && Math.abs(q[0][2]) < 8.5; giau(b, gan); if (gan) datKhung(b, px(q)); }); }
    XO.forEach((x, i) => { const m = D.T[i + 2]; if (m.an > .01) x.o.forEach((b, j) => oVaTen(b, x.nhan[j], px(canh.goc(i, j)), W, x.ngang ? [640, 360] : [360, 640], x.ngang ? .035 : .085)); else x.o.forEach(b => chay(b, false)); });
    { const m = D.T.find(t => t.id === 'bang-gia'); if (m.an > .01) { datBang(giay, px(canh.gocGiay())); const c = giay.firstChild, du = Math.max(0, c.offsetHeight - giay.clientHeight); c.style.transform = du ? `translateY(${(-du * bac(m.giu[0] + .25, m.giu[1] - .3, p)).toFixed(1)}px)` : ''; } }
    { const m = D.T.find(t => t.id === 'kenh'); noiO.forEach((b, i) => m.an > .01 ? oVaTen(b, noiT[i], px(canh.gocMan(i, noiO.length)), W, [360, 640], .04) : chay(b, false)); }
    { const m = D.T.find(t => t.id === 'cach-dat'); if (m.an > .01) buocO.forEach((b, i) => datBang(b, px(canh.gocVan(i)))); }

    // thanh dựng phim
    if (Math.abs(p - cu) > .0008) { cu = p; $('#dau-doc').style.left = p / D.tong * 100 + '%'; const f = Math.round(p * 2 * 24), h2 = n => String(n).padStart(2, '0'); $('#ma-gio').textContent = `00:00:${h2(Math.floor(f / 24))}:${h2(f % 24)}`; const id = tram(p).id; nutDoan.forEach(b => b.toggleAttribute('aria-current', b.dataset.di === id)); }
  }
  batDau();
})();
