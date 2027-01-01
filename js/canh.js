/* Dựng ngôi làng và máy quay (WebGL2, không dùng thư viện ngoài). */
(function () {
  const VS = `#version 300 es
  layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec2 aU; layout(location=3) in vec3 aC; layout(location=4) in vec2 aE;
  uniform mat4 uVP, uM; uniform float uT; out vec3 vP, vN, vC; out vec2 vU; out float vE;
  void main(){ vec3 p=aP; if(aE.y>0.){ float s=aE.y*aE.y; p.x+=sin(uT*.9+aP.z*.7+aP.x*1.3)*.045*s; p.z+=sin(uT*.7+aP.x*2.1)*.07*s; }
    vec4 w=uM*vec4(p,1.); vP=w.xyz; vN=mat3(uM)*aN; vU=aU; vC=aC; vE=aE.x; gl_Position=uVP*w; }`;
  const TROI = `
  float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
  float fbm(vec2 p){ return nn(p)*.55+nn(p*2.1+7.)*.28+nn(p*4.3+3.)*.17; }
  vec3 troi(vec3 d){ float e=d.y; float tay=pow(max(dot(normalize(vec3(d.x,0.,d.z)),vec3(.12,0.,-.993)),0.),2.2);
    vec3 tren=vec3(.016,.034,.050), giua=vec3(.052,.084,.100), thap=mix(vec3(.085,.088,.088),vec3(.56,.235,.085),tay);
    vec3 c=mix(thap,giua,smoothstep(-.02,.30,e)); c=mix(c,tren,smoothstep(.22,.85,e)); c+=vec3(.75,.36,.12)*tay*exp(-max(e,0.)*11.)*.55;
    vec2 q=vec2(atan(d.x,-d.z)*2.2,e*9.); float m=fbm(q*vec2(1.,1.)+vec2(3.,0.)); float may=smoothstep(.50,.53,m)*smoothstep(.0,.06,e)*smoothstep(.62,.2,e);
    vec3 cm=mix(vec3(.062,.078,.088),vec3(.40,.175,.085),tay*smoothstep(.5,.05,e)); c=mix(c,cm,may*.55); float may2=smoothstep(.60,.62,m); c=mix(c,cm*1.28,may2*may*.5);
    return c; }
  vec3 suong(vec3 d){ float tay=pow(max(dot(normalize(vec3(d.x,0.,d.z)),vec3(.12,0.,-.993)),0.),2.2); vec3 c=mix(mix(vec3(.085,.088,.088),vec3(.56,.235,.085),tay),vec3(.052,.084,.100),smoothstep(-.02,.30,d.y)); return c+vec3(.75,.36,.12)*tay*exp(-max(d.y,0.)*11.)*.55; }
  vec3 xuat(vec3 c, vec2 fc, float t){ c*=1.18; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,.94); c+=(h21(floor(fc*.75)+fract(t)*91.)-.5)*.032; return c; }`;
  const FS = `#version 300 es
  precision highp float; in vec3 vP,vN,vC; in vec2 vU; in float vE; uniform sampler2D uTex; uniform vec3 uCam; uniform float uT,uAn; uniform int uLoai; uniform int uN; uniform vec4 uDen[16]; uniform vec4 uMau[16]; out vec4 o;
  ${TROI}
  void main(){ vec4 t=texture(uTex,vU); if(uLoai==1){ float g=t.a, a=clamp((g-.45)/max(fwidth(g),.0001)+.5,0.,1.); if(a<.05) discard; t.rgb/=max(g,.25); t.a=a; }
    vec3 V=uCam-vP; float d=length(V); V/=d; 
    if(uLoai==2){ vec3 n=normalize(vec3((fbm(vP.xz*vec2(1.2,3.)+uT*.12)-.5)*.16,1.,(fbm(vP.xz*vec2(1.5,4.)-uT*.1+9.)-.5)*.16)); vec3 r=reflect(-V,n); vec3 c=troi(vec3(r.x,abs(r.y),r.z))*.5+vec3(.006,.014,.016); for(int i=0;i<uN;i++){ vec3 L=uDen[i].xyz-vP; float q=length(L); L/=q; c+=uMau[i].rgb*pow(max(dot(r,L),0.),90.)*.35; } o=vec4(xuat(c,gl_FragCoord.xy,uT),.62); return; }
    vec3 n=normalize(vN); if(uLoai!=1 && dot(n,V)<0.) n=-n; vec3 al=pow(t.rgb*vC,vec3(2.2));
    vec3 nen=mix(vec3(.030,.026,.026),vec3(.085,.115,.145),n.y*.5+.5); nen+=vec3(.50,.235,.10)*pow(max(dot(n,normalize(vec3(.12,.30,-.95))),0.),1.3)*.55; nen+=vec3(.055,.072,.090)*max(dot(n,normalize(vec3(-.4,.45,.8))),0.);
    vec3 s=vec3(0.); for(int i=0;i<uN;i++){ vec3 L=uDen[i].xyz-vP; float q2=dot(L,L), R=uDen[i].w; if(q2>R*R) continue; float q=sqrt(q2); L/=q; float df=uLoai==1?.55+.45*max(dot(n,L),0.):max(dot(n,L)*.86+.14,0.); float w=1.-q/R; s+=uMau[i].rgb*df*w*w/(1.+q2*uMau[i].a); }
    float m=max(s.r,max(s.g,s.b)); if(m>.001){ float x=pow(m,.5)*5.+(nn(vP.xy*9.+vP.zz*7.)-.5)*.5; float b=floor(x), f=smoothstep(.36,.64,fract(x)); float k=(b+f)/5.; s*=mix(1.,k*k/m,.62); }
    vec3 c=al*(nen+s); c=mix(c,al*1.05,clamp(vE,0.,1.)); if(vE>1.) c=al*vE;
    vec3 dir=-V; float sm=1.-exp(-max(d-9.,0.)*uAn); if(sm>.002){ vec3 fc=suong(normalize(vec3(dir.x,max(dir.y,.02)*.6+.03,dir.z))); c=mix(c,fc*.8,sm*(1.-.55*clamp(vE,0.,1.))); }
    o=vec4(xuat(c,gl_FragCoord.xy,uT),uLoai==1?t.a:1.); }`;
  const VS2 = `#version 300 es
  const vec2 q[3]=vec2[3](vec2(-1,-1),vec2(3,-1),vec2(-1,3)); uniform mat4 uInv; out vec3 vD; void main(){ vec2 p=q[gl_VertexID]; vec4 a=uInv*vec4(p,1.,1.); vec4 b=uInv*vec4(p,-1.,1.); vD=a.xyz/a.w-b.xyz/b.w; gl_Position=vec4(p,.99999,1.); }`;
  const FS2 = `#version 300 es
  precision highp float; in vec3 vD; uniform float uT; uniform float uLat; out vec4 o; ${TROI}
  void main(){ vec3 d=normalize(vD); d.y*=uLat; vec3 c=troi(d); if(d.y>.1){ vec2 g=vec2(atan(d.x,-d.z),d.y)*46.; vec2 i=floor(g); float h=h21(i); vec2 f=fract(g)-.5-vec2(h21(i+3.)-.5,h21(i+5.)-.5)*.7; float s=step(.90,h)*smoothstep(.085,.02,length(f)); c+=vec3(.62,.60,.50)*s*(.55+.45*sin(uT*1.3+h*80.))*smoothstep(.1,.45,d.y); } o=vec4(xuat(c,gl_FragCoord.xy,uT),1.); }`;
  const VS3 = `#version 300 es
  uniform mat4 uVP; uniform vec3 uPh,uTr,uP; uniform vec2 uS; out vec2 v; const vec2 q[4]=vec2[4](vec2(-1,-1),vec2(1,-1),vec2(-1,1),vec2(1,1)); void main(){ v=q[gl_VertexID]; gl_Position=uVP*vec4(uP+uPh*v.x*uS.x+uTr*v.y*uS.y,1.); }`;
  const FS3 = `#version 300 es
  precision highp float; in vec2 v; uniform vec4 uC; out vec4 o; void main(){ float r=length(v); float a=pow(max(1.-r,0.),2.4); a+=smoothstep(.10,.03,r)*.0; o=vec4(uC.rgb*a*uC.a,0.); }`;

  // ---- toán ----
  const M = {
    nhan(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
    phoi(f, as, n, x) { const t = 1 / Math.tan(f / 2); return new Float32Array([t / as, 0, 0, 0, 0, t, 0, 0, 0, 0, (x + n) / (n - x), -1, 0, 0, 2 * x * n / (n - x), 0]); },
    nhin(e, c) { let f = cz(tru(c, e)), s = cz(ch(f, [0, 1, 0])), u = ch(s, f); return [new Float32Array([s[0], u[0], -f[0], 0, s[1], u[1], -f[1], 0, s[2], u[2], -f[2], 0, -dot(s, e), -dot(u, e), dot(f, e), 1]), s, u, f]; },
    dv() { return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); },
    ban(x, y, z, a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, x, y, z, 1]); },
    nghich(m) { const a = Array.from(m), o = Array(16).fill(0); for (let i = 0; i < 4; i++) o[i * 5] = 1; for (let i = 0; i < 4; i++) { let p = i; for (let r = i + 1; r < 4; r++) if (Math.abs(a[i * 4 + r]) > Math.abs(a[i * 4 + p])) p = r; for (let c = 0; c < 4; c++) { [a[c * 4 + i], a[c * 4 + p]] = [a[c * 4 + p], a[c * 4 + i]];[o[c * 4 + i], o[c * 4 + p]] = [o[c * 4 + p], o[c * 4 + i]]; } const d = a[i * 4 + i]; for (let c = 0; c < 4; c++) { a[c * 4 + i] /= d; o[c * 4 + i] /= d; } for (let r = 0; r < 4; r++) if (r !== i) { const k = a[i * 4 + r]; for (let c = 0; c < 4; c++) { a[c * 4 + r] -= k * a[c * 4 + i]; o[c * 4 + r] -= k * o[c * 4 + i]; } } } return new Float32Array(o); },
  };
  const tru = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], ch = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], cz = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
  const tron = (a, b, t) => a + (b - a) * t, bac = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  window.bac = bac;

  // ---- lưới hình ----
  function Khoi() { const me = {}; const k = {
    me, bien: null,
    tam(tex, p, u, tint = [1, 1, 1], e = 0, lac) { if (k.bien) p = p.map(k.bien); const m = me[tex] || (me[tex] = []), n = cz(ch(tru(p[1], p[0]), tru(p[3], p[0]))); const T = Array.isArray(tint[0]) ? tint : [tint, tint, tint, tint]; for (const i of [0, 1, 2, 0, 2, 3]) m.push(...p[i], ...n, ...u[i], ...T[i], e, lac ? lac[i] : 0); },
    // mặt đứng: nhìn từ +z (huong 'z'), từ +x ('x'), từ -x ('-x'), từ -z ('-z')
    dung(tex, h, a0, a1, y0, y1, c, s, tint, e, kin) { const P = { z: (a, y) => [a, y, c], '-z': (a, y) => [a, y, c], x: (a, y) => [c, y, a], '-x': (a, y) => [c, y, a] }[h]; const lat = (h === 'x' || h === '-z'); const A = lat ? [a1, a0] : [a0, a1]; const u = kin ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [[A[0] / s, y0 / s], [A[1] / s, y0 / s], [A[1] / s, y1 / s], [A[0] / s, y1 / s]]; k.tam(tex, [P(A[0], y0), P(A[1], y0), P(A[1], y1), P(A[0], y1)], u, tint, e); },
    hop(tex, x0, y0, z0, x1, y1, z1, s, t = [1, 1, 1], e = 0) { k.dung(tex, 'z', x0, x1, y0, y1, z1, s, t, e); k.dung(tex, '-z', x0, x1, y0, y1, z0, s, t, e); k.dung(tex, 'x', z0, z1, y0, y1, x1, s, t, e); k.dung(tex, '-x', z0, z1, y0, y1, x0, s, t, e); k.bang(tex, x0, z0, x1, z1, y1, s, t, e); k.tam(tex, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [[x0 / s, z0 / s], [x1 / s, z0 / s], [x1 / s, z1 / s], [x0 / s, z1 / s]], t, e); },
    bang(tex, x0, z0, x1, z1, y, s, t, e) { k.tam(tex, [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], [[x0 / s, -z1 / s], [x1 / s, -z1 / s], [x1 / s, -z0 / s], [x0 / s, -z0 / s]], t, e); },
    thanh(tex, a, b, r, s, t, e) { const d = cz(tru(b, a)), up = Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0], x = cz(ch(d, up)), y = ch(x, d), g = []; for (let i = 0; i < 6; i++) { const q = i / 6 * 6.2832; g.push([0, 1, 2].map(j => (x[j] * Math.cos(q) + y[j] * Math.sin(q)) * r)); } const L = Math.hypot(...tru(b, a)); for (let i = 0; i < 6; i++) { const p = g[i], q = g[(i + 1) % 6]; k.tam(tex, [a.map((v, j) => v + p[j]), a.map((v, j) => v + q[j]), b.map((v, j) => v + q[j]), b.map((v, j) => v + p[j])], [[i / 6, 0], [(i + 1) / 6, 0], [(i + 1) / 6, L / s], [i / 6, L / s]], t, e); } },
    tien(tex, x, y, z, pr, t = [1, 1, 1], N = 16) { let h = 0; for (let j = 0; j + 1 < pr.length; j++) { const [r0, y0] = pr[j], [r1, y1] = pr[j + 1]; for (let i = 0; i < N; i++) { const a = i / N * 6.2832, b = (i + 1) / N * 6.2832, P = (r, yy, q) => [x + Math.cos(q) * r, y + yy, z - Math.sin(q) * r]; if (r0 + r1 < .001) continue; k.tam(tex, [P(r0 || .001, y0, a), P(r0 || .001, y0, b), P(r1 || .001, y1, b), P(r1 || .001, y1, a)], [[a / 6, y0], [b / 6, y0], [b / 6, y1], [a / 6, y1]], t); } } },
    cay(tex, x, y, z, w, h, t = [1, 1, 1], goc = 0) { const c = Math.cos(goc) * w / 2, s = Math.sin(goc) * w / 2; k.tam(tex, [[x - c, y, z - s], [x + c, y, z + s], [x + c, y + h, z + s], [x - c, y + h, z - s]], [[0, 0], [1, 0], [1, 1], [0, 1]], t, 0); },
    // mái bốn phía, đầu đao cong
    maiDao(cx, y, cz0, a, b, h, r, cong, t = [1, 1, 1]) { const N = 14, V = 6, H = v => h * Math.pow(v, 1.35), nang = u => cong * Math.pow(Math.abs(u), 5);
      const mat = (pt, L) => { for (let i = 0; i < N; i++) for (let j = 0; j < V; j++) { const u0 = -1 + 2 * i / N, u1 = -1 + 2 * (i + 1) / N, v0 = j / V, v1 = (j + 1) / V, S = Math.hypot(b, h), w0 = tron(L, L * .5, v0), w1 = tron(L, L * .5, v1); k.tam('ngoi', [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)], [[u0 * w0 / 2, v0 * S / 2], [u1 * w0 / 2, v0 * S / 2], [u1 * w1 / 2, v1 * S / 2], [u0 * w1 / 2, v1 * S / 2]], t); } for (let i = 0; i < N; i++) { const u0 = -1 + 2 * i / N, u1 = -1 + 2 * (i + 1) / N, p = pt(u0, 0), q = pt(u1, 0); k.tam('gach', [[p[0], p[1] - .11, p[2]], [q[0], q[1] - .11, q[2]], q, p], [[u0, 0], [u1, 0], [u1, .04], [u0, .04]], [.8, .66, .56]); } };
      const ra = u => 1 + .05 * Math.pow(Math.abs(u), 5);
      const truoc = (sg) => (u, v) => { const q = sg * u; return [cx + tron(q * a * ra(u), q * r, v), y + H(v) + nang(u) * Math.pow(1 - v, 2.2), cz0 + sg * tron(b * ra(u), 0, v)]; }, ben = (sg) => (u, v) => { const q = -sg * u; return [cx + sg * tron(a * ra(u), r, v), y + H(v) + nang(u) * Math.pow(1 - v, 2.2), cz0 + tron(q * b * ra(u), 0, v)]; };
      mat(truoc(1), a); mat(truoc(-1), a); mat(ben(1), b); mat(ben(-1), b);
      for (const sx of [1, -1]) for (const sz of [1, -1]) { let p = null; for (let j = 0; j <= 7; j++) { const v = j / 7, q = truoc(sz)(sx * sz, v); q[1] += .05; if (p) k.thanh('voi', p, q, .07, 1, [.74, .64, .54]); p = q; } const e = truoc(sz)(sx * sz, 0); k.thanh('voi', [e[0], e[1] + .05, e[2]], [e[0] + sx * .2, e[1] + .38, e[2] + sz * .1], .045, 1, [.74, .64, .54]); }
      k.hop('voi', cx - r - .12, y + h - .06, cz0 - .1, cx + r + .12, y + h + .2, cz0 + .1, 4, [.8, .7, .58]); for (const s of [1, -1]) { k.thanh('voi', [cx + s * (r + .02), y + h + .1, cz0], [cx + s * (r + .28), y + h + .62, cz0], .09, 1, [.8, .7, .58]); } },
    // mái hai dốc chạy dọc đường
    maiNha(x0, x1, z0, z1, y, h, duoi, nhoTr, nhoS, t = [1, 1, 1]) { const xm = (x0 + x1) / 2, V = 5; for (const s of [0, 1]) { const xe = s ? x1 + duoi : x0 - duoi, Zn = z0 - nhoTr, Zx = z1 + nhoS; let p = [xe, y - duoi * .32]; for (let j = 1; j <= V; j++) { const v = j / V, q = [tron(xe, xm, v), y - duoi * .32 + (h + duoi * .32) * Math.pow(v, 1.18)], S = Math.hypot(h, xm - x0); const A = s ? [Zx, Zn] : [Zn, Zx]; k.tam('ngoi', [[p[0], p[1], A[0]], [p[0], p[1], A[1]], [q[0], q[1], A[1]], [q[0], q[1], A[0]]], [[A[0] / 2, (v - 1 / V) * S / 2], [A[1] / 2, (v - 1 / V) * S / 2], [A[1] / 2, v * S / 2], [A[0] / 2, v * S / 2]], t); p = q; } k.hop('go', xe - .04, y - duoi * .32 - .1, Zn, xe + .04, y - duoi * .32 + .015, Zx, 1.6, [.66, .6, .56]); } k.hop('voi', xm - .11, y + h - .08, z0 - nhoTr, xm + .11, y + h + .16, z1 + nhoS, 4, [.62, .54, .46]); for (const z of [z0 - nhoTr, z1 + nhoS]) k.hop('voi', xm - .13, y + h - .05, z - .1, xm + .13, y + h + .27, z + .1, 4, [.62, .54, .46]); },
  }; return k; }

  // ================= LÀNG =================
  // Mỗi xưởng dựng trong hệ riêng: mặt tiền nhìn về +x, tâm ở z = 0, rồi xoay vào đúng bên đường.
  const XUONG = [[-1, -25.5], [1, -37], [-1, -48.5], [1, -60], [-1, -71.5], [1, -83]];
  const dat3 = ([ben, zc]) => ben < 0 ? p => [p[0], p[1], zc + p[2]] : p => [-p[0], p[1], zc - p[2]];
  const MAT = -6.42; // mặt ô cửa, trong hệ riêng của xưởng
  function oCua(ds) { const n = Math.min(3, ds.length); if (n && ds[0].khung === 'doc') { const z = { 1: [0], 2: [1.1, -1.1], 3: [1.95, 0, -1.95] }[n]; return z.map(v => ({ z: v, y: .62, w: 1.5, h: 2.667 })); } return [{ z: 0, y: .64, w: 4.5, h: 2.53 }]; }
  const SAO = [-8.2, -15.2], BANG = { x: -2.6, z: -97 }, MAN = { x: 3.7, z: -106 }, VAN = -114.6;

  function dungLang(nd, CUA) {
    const k = Khoi(), R = 1.4, VOM = 2.35, SEN = [[.17, 0], [.1, .05], [.1, .09], [.2, .17], [.23, .25], [.19, .34], [.1, .42], [.03, .49], [0, .52]], CHUM = [[.62, 0], [.84, .18], [1, .42], [.98, .62], [.78, .84], [.6, .9], [.66, .97], [.56, 1], [.5, .9], [0, .88]];
    // ---- đất, đường ----
    k.bang('voi', -46, -175, 46, -.95, -.02, 4, [.34, .29, .24]); k.bang('voi', -40, -.95, -2.6, .2, -.04, 4, [.3, .27, .22]); k.bang('voi', 2.6, -.95, 40, .2, -.04, 4, [.3, .27, .22]);
    k.bang('san', -2.62, -1.8, 2.62, 40, 0, 2.4, [1, 1, 1]); k.bang('san', -3.45, -20, 4.3, -1.8, 0, 2.4); k.bang('san', -4.4, -90, 4.4, -20, 0, 2.4); k.bang('san', -12, -126, 12, -90, 0, 2.4);
    for (const s of [1, -1]) { // lan can qua ao
      k.hop('gach', s * 2.62 - .13, -.9, .6, s * 2.62 + .13, .52, 30, 3, [.95, .92, .9]); k.hop('voiTron', s * 2.62 - .2, .52, .6, s * 2.62 + .2, .62, 30, 4, [.9, .84, .76]);
      for (let z = 1.1; z < 9; z += 3.3) { k.hop('voiTron', s * 2.62 - .21, 0, z - .21, s * 2.62 + .21, .98, z + .21, 4, [.9, .84, .76]); k.hop('voiTron', s * 2.62 - .28, .98, z - .28, s * 2.62 + .28, 1.07, z + .28, 4, [.95, .88, .8]); k.tien('voiTron', s * 2.62, 1.07, z, SEN, [.95, .86, .76]); }
    }
    // ---- tường làng đá ong ----
    for (const s of [1, -1]) { const a = s > 0 ? 3.9 : -24, b = s > 0 ? 24 : -3.9; k.hop('daOng', a, -1, -.95, b, 2.75, -.35, 3.2, [1, 1, 1]); k.hop('voi', a, 2.75, -1.05, b, 2.9, -.25, 4, [.7, .62, .52]); for (let x = 4.4; x < 24; x += 1.25) k.hop('gach', s * x - .36, 2.9, -.9, s * x + .36, 3.35, -.4, 3, [.95, .9, .86]); }
    // ---- cổng ----
    const X = 3.9, TR = 0, SAU = -1.9, Y = 6.1, N = 18, mv = [1, .96, .88], toi = [.5, .47, .44];
    const mt = (z, h) => { const P = (x0, x1, y0a, y0b, y1) => { const A = h === 'z' ? [x0, x1, y0a, y0b] : [x1, x0, y0b, y0a]; const t = y => { const q = .52 + .48 * bac(0, 1.5, y); return mv.map(v => v * q); }; k.tam('voi', [[A[0], A[2], z], [A[1], A[3], z], [A[1], y1, z], [A[0], y1, z]], [[A[0] / 4, A[2] / 4], [A[1] / 4, A[3] / 4], [A[1] / 4, y1 / 4], [A[0] / 4, y1 / 4]], [t(A[2]), t(A[3]), mv, mv]); };
      for (const s of [-1, 1]) { const a = s < 0 ? -X : R, b = s < 0 ? -R : X; P(a, b, 0, 0, 1.5); P(a, b, 1.5, 1.5, Y); }
      for (let i = 0; i < N; i++) { const a = Math.PI - i / N * Math.PI, b = Math.PI - (i + 1) / N * Math.PI; P(Math.cos(a) * R, Math.cos(b) * R, VOM + Math.sin(a) * R, VOM + Math.sin(b) * R, Y); } };
    mt(TR, 'z'); mt(SAU, '-z'); k.dung('voi', 'x', SAU, TR, 0, Y, X, 4, [.8, .76, .7]); k.dung('voi', '-x', SAU, TR, 0, Y, -X, 4, [.8, .76, .7]);
    k.dung('gach', 'x', SAU, TR, 0, VOM, -R, 3, [1, 1, 1]); k.dung('gach', '-x', SAU, TR, 0, VOM, R, 3, [1, 1, 1]);
    for (let i = 0; i < N; i++) { const a = i / N * Math.PI, b = (i + 1) / N * Math.PI, p = [Math.cos(a) * R, VOM + Math.sin(a) * R], q = [Math.cos(b) * R, VOM + Math.sin(b) * R]; k.tam('gach', [[p[0], p[1], SAU], [p[0], p[1], TR], [q[0], q[1], TR], [q[0], q[1], SAU]], [[0, a * R / 3], [.63, a * R / 3], [.63, b * R / 3], [0, b * R / 3]], [1, 1, 1]); // vòm gạch nổi
      const r2 = R + .3, p2 = [Math.cos(a) * r2, VOM + Math.sin(a) * r2], q2 = [Math.cos(b) * r2, VOM + Math.sin(b) * r2], sang = i % 2 ? [1.12, 1, .94] : [.9, .8, .74]; k.tam('gach', [[p[0], p[1], .09], [p2[0], p2[1], .09], [q2[0], q2[1], .09], [q[0], q[1], .09]], [[.02, .004], [.1, .004], [.1, .036], [.02, .036]], sang); k.tam('gach', [[p2[0], p2[1], 0], [q2[0], q2[1], 0], [q2[0], q2[1], .09], [p2[0], p2[1], .09]], [[0, 0], [.1, 0], [.1, .03], [0, .03]], toi); }
    for (const s of [1, -1]) { // trụ biểu + câu đối
      k.hop('voi', s * 3.3 - .47, 0, 0, s * 3.3 + .47, 5.2, .3, 4, [1, .95, .87]); k.hop('voi', s * 3.3 - .6, 0, 0, s * 3.3 + .6, .5, .42, 4, [.72, .66, .6]); k.hop('voi', s * 3.3 - .58, 5.2, 0, s * 3.3 + .58, 5.34, .42, 4, [1, .92, .82]);
      const x = s * 3.3; k.tam(s > 0 ? 'doiP' : 'doiT', [[x - .34, 1.62, .315], [x + .34, 1.62, .315], [x + .34, 4.95, .315], [x - .34, 4.95, .315]], [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 1, 1]);
      // ngọn trụ búp sen
      const tx = s * 3.45; k.hop('voiTron', tx - .36, Y, -.55, tx + .36, 7.35, .17, 4, [1, .94, .85]); k.hop('voiTron', tx - .5, 7.35, -.69, tx + .5, 7.48, .31, 4, [1, .92, .82]); k.hop('voiTron', tx - .42, 6.75, -.61, tx + .42, 6.84, .23, 4, [1, .92, .82]);
      k.tien('voiTron', tx, 7.48, -.19, SEN.map(([r, h]) => [r * 1.9, h * 1.9]), [1, .9, .78], 18);
    }
    // gờ chỉ, mái vẩy, vọng lâu
    k.hop('voi', -X - .12, 5.82, SAU - .1, X + .12, 5.96, .2, 4, [1, .92, .82]); k.hop('voi', -X - .24, 5.96, SAU - .2, X + .24, Y + .06, .34, 4, [.9, .82, .72]);
    k.maiDao(0, 6.24, -.95, 2.75, 1.55, .85, 2.1, .34); k.hop('voi', -2, 6.3, -1.75, 2, 8.25, -.15, 4, [1, .95, .86]);
    for (const x of [-1.25, 0, 1.25]) { k.tam('nenCua', [[x - .36, 7.12, -.13], [x + .36, 7.12, -.13], [x + .36, 7.98, -.13], [x - .36, 7.98, -.13]], [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 1, 1], 1.05); k.hop('voi', x - .46, 7.98, -.15, x + .46, 8.08, -.02, 4, [1, .9, .78]); k.hop('voi', x - .46, 7.02, -.15, x + .46, 7.12, -.02, 4, [1, .9, .78]); }
    k.hop('voi', -2.1, 8.2, -1.85, 2.1, 8.32, -.05, 4, [1, .92, .82]); k.maiDao(0, 8.34, -.95, 2.75, 1.5, 1.15, 1.35, .52);
    // cuốn thư tên làng
    k.tam('cuonThu', [[-2.62, 4.02, .3], [2.62, 4.02, .3], [2.62, 5.77, .3], [-2.62, 5.77, .3]], [[0, 0], [1, 0], [1, 1], [0, 1]], [1.06, 1.06, 1.06]); k.hop('voi', -2.35, 4.1, 0, 2.35, 5.7, .28, 4, [.5, .42, .36]);
    // đèn chao tôn soi biển
    const chao = (x, y, z, hx, hz) => { k.thanh('go', [hx, y + .28, hz], [x, y + .34, z], .022, 1, [.3, .3, .3]); k.thanh('go', [x, y + .34, z], [x, y + .12, z], .03, 1, [.3, .3, .3]); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832, b = (i + 1) / 10 * 6.2832; k.tam('tron', [[x + Math.cos(a) * .24, y, z + Math.sin(a) * .24], [x + Math.cos(b) * .24, y, z + Math.sin(b) * .24], [x + Math.cos(b) * .05, y + .15, z + Math.sin(b) * .05], [x + Math.cos(a) * .05, y + .15, z + Math.sin(a) * .05]], [[0, 0], [1, 0], [1, 1], [0, 1]], [.34, .42, .40]); } k.thanh('tron', [x, y + .07, z], [x, y - .06, z], .05, 1, [1, .86, .56], 2.4); };
    chao(-1.5, 6.15, 1.25, -1.5, .2); chao(1.5, 6.15, 1.25, 1.5, .2);
    const nha = (s, xm, z1, dai, tang, kieu) => { // s=-1 trái, 1 phải ; z1 đầu gần, chạy về -z
      const z0 = z1 - dai, sau = 4.6, x0 = s < 0 ? xm - sau : xm, x1 = s < 0 ? xm : xm + sau, H = tang === 2 ? 5.7 : 3.1, h = s < 0 ? 'x' : '-x', c = xm, ra = -s * .03; const tg = kieu.tuong, tt = kieu.tint, sz = { gach: 3, voi: 4, voiXanh: 4, daOng: 3.2 }[tg];
      k.hop(tg, x0, 0, z0, x1, H, z1, sz, tt); k.hop('gach', x0 - .05, 0, z0 - .05, x1 + .05, .36, z1 + .05, 3, [.66, .6, .56]);
      for (const z of [z0, z1]) k.tam(tg, z === z1 ? [[x0, H, z], [x1, H, z], [(x0 + x1) / 2, H + 1.9, z], [(x0 + x1) / 2, H + 1.9, z]] : [[x1, H, z], [x0, H, z], [(x0 + x1) / 2, H + 1.9, z], [(x0 + x1) / 2, H + 1.9, z]], [[x0 / sz, H / sz], [x1 / sz, H / sz], [(x0 + x1) / 2 / sz, (H + 1.9) / sz], [(x0 + x1) / 2 / sz, (H + 1.9) / sz]], tt);
      k.maiNha(x0, x1, z0, z1, H, 2.05, .75, .3, .3);
      const ao = (tex, zA, zB, y0, y1, e, lui = 0) => k.dung(tex, h, zA, zB, y0, y1, c + ra * (1 + lui), 1, [1, 1, 1], e, true), kh = (zA, zB, y0, y1) => { const a = Math.min(c, c + ra * 4), b = Math.max(c, c + ra * 4); k.hop('go', a, y1, zA - .1, b, y1 + .1, zB + .1, 1.6, [.7, .62, .56]); k.hop('go', a, y0 - .1, zA - .14, b, y0, zB + .14, 1.6, [.7, .62, .56]); k.hop('go', a, y0, zA - .1, b, y1, zA, 1.6, [.7, .62, .56]); k.hop('go', a, y0, zB, b, y1, zB + .1, 1.6, [.7, .62, .56]); };
      const zc = (z0 + z1) / 2; // cửa sổ bóng người + cửa đi
      const [wa, wb] = kieu.cs; ao('cs' + kieu.bong, z0 + wa, z0 + wa + 1.7, 1.0, 2.5, 1); kh(z0 + wa, z0 + wa + 1.7, 1.0, 2.5); ao('cuaBuc', z0 + wb, z0 + wb + 1.4, .3, 2.62, 0); ao('cuaBuc', z0 + wb, z0 + wb + 1.4, .3, 2.62, .16, .2); kh(z0 + wb, z0 + wb + 1.4, .3, 2.62);
      if (tang === 2) { for (const d of [.9, 3.1, 5.0]) if (d + 1 < dai) { ao('nenCua', z0 + d, z0 + d + .95, 3.7, 4.95, 1); kh(z0 + d, z0 + d + .95, 3.7, 4.95); } if (!kieu.tron) { const a = Math.min(c, c - s * .7), b = Math.max(c, c - s * .7); k.hop('voi', a, 3.1, z0 + .2, b, 3.24, z1 - .2, 4, [.8, .74, .68]); for (let z = z0 + .3; z < z1 - .2; z += .24) k.thanh('tron', [c - s * .66, 3.24, z], [c - s * .66, 3.95, z], .016, 1, [.2, .24, .24]); k.thanh('tron', [c - s * .66, 3.95, z0 + .2], [c - s * .66, 3.95, z1 - .2], .028, 1, [.24, .28, .28]); } }
      // biển treo vuông góc với đường để đi tới là đọc được
      if (kieu.bien) { const zb = z1 - kieu.cho, yb = tang === 2 ? 3.35 : 2.34, xa = c - s * .12, xb = c - s * 1.62; const A = Math.min(xa, xb), B = Math.max(xa, xb); k.tam(kieu.bien, [[A, yb, zb + .03], [B, yb, zb + .03], [B, yb + .38, zb + .03], [A, yb + .38, zb + .03]], [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 1, 1], .1); k.hop('go', A, yb, zb - .03, B, yb + .38, zb + .025, 1.6, [.5, .45, .42]); k.thanh('tron', [c, yb + .5, zb], [xb - s * .1, yb + .5, zb], .022, 1, [.2, .2, .2]); for (const x of [A + .15, B - .15]) k.thanh('tron', [x, yb + .5, zb], [x, yb + .38, zb], .01, 1, [.2, .2, .2]); }
    };
    // ---- nhà thường, biển là mấy việc lẻ làng cũng nhận ----
    nha(-1, -3.35, -3.1, 7.2, 1, { tuong: 'voi', tint: [.95, .9, .82], bong: 0, cs: [3.9, 1.3], bien: 'bienPhuDe', cho: 5.9 });
    nha(1, 3.5, -4.2, 7.6, 1, { tuong: 'gach', tint: [1, 1, 1], bong: 1, cs: [4.4, 1.6], bien: 'bienLocTieng', cho: 5.4 });
    nha(-1, -3.35, -11.2, 7.0, 2, { tuong: 'voiXanh', tint: [1, 1, 1], bong: 3, cs: [3.7, 1.2], bien: 'bienChinhMau', cho: 5.2, tron: 1 });
    nha(1, 3.5, -13, 8.2, 2, { tuong: 'voi', tint: [1, .86, .74], bong: 2, cs: [4.8, 1.8], bien: 'bienDoiKho', cho: 4.6, tron: 1 });
    nha(1, 4.2, -22.6, 8.6, 1, { tuong: 'daOng', tint: [1, 1, 1], bong: 0, cs: [4.8, 1.8] });
    nha(-1, -3.9, -32.4, 9, 2, { tuong: 'voi', tint: [.9, .86, .8], bong: 3, cs: [4.6, 1.5] });
    nha(1, 3.9, -43.9, 9, 1, { tuong: 'gach', tint: [1, 1, 1], bong: 1, cs: [4.6, 1.5] });
    nha(-1, -3.9, -55.3, 9, 1, { tuong: 'daOng', tint: [1, 1, 1], bong: 2, cs: [4.6, 1.5] });
    nha(1, 3.9, -67, 9, 2, { tuong: 'voi', tint: [1, .88, .76], bong: 0, cs: [4.6, 1.5] });
    nha(-1, -3.9, -78.5, 9, 1, { tuong: 'voiXanh', tint: [1, 1, 1], bong: 1, cs: [4.6, 1.5] });

    // ---- SÁU XƯỞNG ----
    const KIEU = { 'clip-nhac': ['go', [.5, .44, .4], [.95, .82, .72], [.8, .72, .62], 'voi'], motion: ['voiXanh', [.62, .66, .64], [.72, .66, .6], [.8, .86, .82], 'voiXanh'], 'hoat-hinh': ['gach', [.66, .58, .54], [.95, .8, .68], [.9, .82, .78], 'gach'], 'quang-cao': ['voi', [.74, .5, .4], [.9, .74, .62], [.9, .72, .6], 'voi'], 'canh-quay': ['daOng', [.68, .62, .56], [.86, .74, .64], [1, .95, .9], 'daOng'], 'do-an': ['voi', [.66, .64, .56], [.8, .7, .6], [.95, .9, .8], 'voi'] };
    XUONG.forEach((vt, i) => { const x = nd.xuong[i]; if (!x) return; k.bien = dat3(vt);
      const [vach, tv, tg, tuongT, tuong] = KIEU[x.ma] || KIEU['clip-nhac'], A = -4.7, B = 4.7, xT = -6.55, HX = 4.45, st = { gach: 3, daOng: 3.2 }[tuong] || 4, sv = { go: 1.6, gach: 3, daOng: 3.2 }[vach] || 4, C = CUA[i], lon = C[0].w > 3;
      k.bang('san', -6.6, A - .5, -4.3, B + .5, .005, 2.4, [.92, .9, .88]);
      k.hop('gach', -11.5, 0, A - .3, xT + 1.05, .36, B + .3, 3, [.9, .84, .8]); k.hop('voi', xT + .95, .36, A - .3, xT + 1.1, .42, B + .3, 4, [.9, .82, .72]); k.bang('san', -11.5, A - .3, xT + 1, B + .3, .365, 2.4, [1.08, 1, .94]);
      k.hop(tuong, -11.4, .3, A, xT - .25, HX, B, st, tuongT); k.maiNha(-11.4, xT, A, B, HX, 2.5, 1.15, .45, .45);
      for (const z of [A, B]) k.tam(tuong, z === B ? [[-11.4, HX, z], [xT, HX, z], [-8.97, HX + 2.35, z], [-8.97, HX + 2.35, z]] : [[xT, HX, z], [-11.4, HX, z], [-8.97, HX + 2.35, z], [-8.97, HX + 2.35, z]], [[0, 0], [1.2, 0], [.6, .6], [.6, .6]], tuongT);
      k.dung(vach, 'x', A, B, .36, HX, xT - .2, sv, tv);
      const cot = lon ? [A + .15, -2.47, 2.47, B - .15] : [A + .15, A + 1.72, -.975, .975, B - 1.72, B - .15]; for (const z of cot) { k.thanh('go', [xT + .12, .5, z], [xT + .12, HX - .1, z], .125, 1.6, tg); k.thanh('voi', [xT + .12, .36, z], [xT + .12, .52, z], .2, 1, [.8, .74, .68]); }
      k.hop('go', xT, 3.42, A, xT + .16, 3.56, B, 1.6, tg); k.hop('go', xT, HX - .2, A, xT + .2, HX, B, 1.6, tg); k.hop('go', xT - .1, .36, A, xT + .1, .5, B, 1.6, tg.map(v => v * .85));
      for (const [a, b] of [[A + .28, A + 1.6], [B - 1.6, B - .28]]) { const s = a > 0 ? .34 : .9; k.dung('cuaBuc', 'x', a, b, .5, 3.42, xT + .02, 1, [s, s, s], 0, true); }
      C.forEach((o, j) => { const a = o.z - o.w / 2, b = o.z + o.w / 2, y1 = o.y + o.h; k.dung('o' + i + j, 'x', a, b, o.y, y1, MAT - .01, 1, [1, 1, 1], 1, true); for (const q of [a - .09, b]) k.hop('go', MAT - .1, .5, q, MAT + .07, 3.42, q + .09, 1.6, [1, .86, .74]); k.hop('go', MAT - .1, o.y - .1, a, MAT + .07, o.y, b, 1.6, [1, .86, .74]); k.hop('go', MAT - .1, y1, a, MAT + .07, y1 + .1, b, 1.6, [1, .86, .74]); });
      const bw = lon ? 2.25 : 1.95; k.tam('bienX' + i, [[xT + .3, 3.62, bw], [xT + .3, 3.62, -bw], [xT + .36, 4.28, -bw], [xT + .36, 4.28, bw]], [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 1, 1], .12); k.hop('go', xT + .1, 3.6, -bw - .05, xT + .27, 4.3, bw + .05, 1.6, [.6, .5, .44]);
      // đồ nghề trước hiên
      k.tien('voiTron', -5.1, 0, -3.9, CHUM.map(([q, w]) => [.34 * q * 1.15, w * .8]), [.52, .34, .25], 20); if (i % 2 === 0) { k.tien('voiTron', -5.0, 0, 3.9, CHUM.map(([q, w]) => [.3 * q * 1.15, w * .7]), [.52, .34, .25], 20); k.tien('voiTron', -4.6, 0, 3.6, CHUM.map(([q, w]) => [.2 * q * 1.15, w * .46]), [.5, .36, .28], 20); }
      else { k.hop('go', -5.2, .4, 2.9, -4.7, .46, 4.4, 1.6, [.9, .78, .66]); for (const [a, b] of [[-5.15, 2.98], [-4.75, 2.98], [-5.15, 4.32], [-4.75, 4.32]]) k.thanh('go', [a, 0, b], [a, .42, b], .035, 1.6, [.7, .6, .5]); }
      k.cay('cau', -7.1, 0, 5.9, 4.2, 9.8, [1, 1, 1], .5); k.cay('chuoi', -7.0, 0, 6.1, 3.1, 3.5, [1, 1, 1], 1.1); k.cay('chuoi2', -7.3, 0, -5.8, 3.2, 3.5, [1, 1, 1], 1.1); k.cay(i % 2 ? 'cayDa2' : 'tre', -14.5, -.5, 4, 11, 10.5, [.85, .9, .95], 1.57); k.cay('tre', -14.5, -.5, -5, 9, 9.5, [.85, .9, .95], 1.57);
      k.bien = null; });
    k.tien('voiTron', 2.9, 0, -3.4, CHUM.map(([q, w]) => [.3 * q * 1.15, w * .7]), [.52, .34, .25], 20); k.tien('voiTron', 3.0, 0, -12.3, CHUM.map(([q, w]) => [.34 * q * 1.15, w * .8]), [.52, .34, .25], 20);

    // ---- phim phơi trên sào tre, dọc đường ----
    const phoi = (z, y, x0, x1, n, lech) => { k.thanh('tron', [x0, y, z], [x1, y + .05, z], .045, 1, [.56, .46, .26]); for (let i = 0; i < n; i++) { const x = tron(x0 + .6, x1 - .6, (i + .5) / n) + ((i * 37) % 10 - 5) * .018, w = .44, L = 1.5 + ((i * 53 + lech * 17) % 10) * .085, N = 7, t = 'phim' + ((i * 2 + lech) % 5), dz = ((i * 29) % 7 - 3) * .03; for (let j = 0; j < N; j++) { const a = j / N, b = (j + 1) / N, f = L / 3.3; k.tam(t, [[x - w / 2, y - b * L, z + dz], [x + w / 2, y - b * L, z + dz], [x + w / 2, y - a * L, z + dz], [x - w / 2, y - a * L, z + dz]], [[0, 1 - b * f], [1, 1 - b * f], [1, 1 - a * f], [0, 1 - a * f]], [.9, .82, .76], .34, [b, b, a, a]); } } };
    phoi(-20, 4.7, -3.3, 3.5, 5, 3); phoi(-33, 4.8, -3.8, 4, 6, 2); phoi(-43.4, 4.8, -3.8, 4, 6, 4); phoi(-55, 4.8, -3.8, 4, 6, 1); phoi(-66.4, 4.8, -3.8, 4, 6, 0); phoi(-78, 4.8, -3.8, 4, 6, 3);
    // ---- cột đèn, dây điện ----
    const cotDen = [[2.95, -3.3, 1], [-2.95, -11.0, -1], [2.95, -16.7, 1], [-3.0, -19.6, -1], [3.5, -21.9, 1], [-3.5, -31.6, -1], [3.6, -43.2, 1], [-3.6, -54.5, -1], [3.6, -66.2, 1], [-3.6, -77.6, -1], [3.6, -89.2, 1]];
    for (const [x, z, s] of cotDen) { k.thanh('go', [x, 0, z], [x, 5.6, z], .09, 1.6, [.5, .44, .4]); k.hop('go', x - .5, 5.1, z - .04, x + .5, 5.18, z + .04, 1.6, [.4, .36, .34]); k.thanh('tron', [x, 3.95, z], [x - s * .75, 4.05, z], .024, 1, [.2, .2, .2]); chao(x - s * .75, 3.62, z, x - s * .75, z); }
    for (let i = 0; i + 1 < cotDen.length; i++) { const a = cotDen[i], b = cotDen[i + 1]; for (const d of [-.4, .4]) { let p = [a[0] + d, 5.2, a[1]]; for (let j = 1; j <= 8; j++) { const t = j / 8, q = [tron(a[0], b[0], t) + d, 5.2 - Math.sin(Math.PI * t) * .55, tron(a[1], b[1], t)]; k.thanh('tron', p, q, .011, 1, [.09, .09, .09]); p = q; } } }

    // ---- SÂN ĐÌNH ----
    const longDen = []; for (const [z, y, n] of [[-92.6, 5.4, 7], [-101.5, 5.9, 8], [-111.4, 6.2, 8]]) { for (const s of [1, -1]) k.thanh('go', [s * 8.6, 0, z], [s * 8.6, y + .2, z], .09, 1.6, [.5, .44, .4]); let p = [-8.6, y + .1, z]; const N = n * 2; for (let j = 1; j <= N; j++) { const t = j / N, q = [-8.6 + 17.2 * t, y + .1 - Math.sin(Math.PI * t) * .9, z]; k.thanh('tron', p, q, .012, 1, [.1, .09, .09]); if (j % 2) { const m = j % 4 === 1 ? [1, .42, .2] : [1, .72, .36]; k.tien('tron', q[0], q[1] - .58, z, [[.07, 0], [.19, .1], [.235, .24], [.19, .38], [.07, .48], [0, .49]], m, 12); longDen.push([q[0], q[1] - .34, z, m]); } p = q; } }
    for (const s of [1, -1]) { k.hop('daOng', s > 0 ? 11.4 : -12, 0, -126, s > 0 ? 12 : -11.4, 1.5, -90.4, 3.2, [.9, .9, .9]); k.hop('voi', s > 0 ? 11.3 : -12.1, 1.5, -126, s > 0 ? 12.1 : -11.3, 1.62, -90.3, 4, [.7, .62, .52]); k.hop('daOng', s > 0 ? 4.6 : -12, 0, -90.9, s > 0 ? 12 : -4.6, 1.5, -90.3, 3.2, [.9, .9, .9]); k.cay('cayDa', s * 15, -.5, -96, 14, 13, [.85, .9, .95]); k.cay('tre', s * 14.5, -.5, -108, 9, 10.5, [.8, .85, .9]); k.cay('cau', s * 9.6, 0, -113.5, 4.2, 10.4); k.cay('chuoi2', s * 10.3, 0, -112.6, 3.6, 3.8); k.cay('cau2', s * 13.5, 0, -119, 4.6, 11.5, [.8, .84, .9]); }
    // đình: bậc tam cấp, hiên cột gỗ, cửa giữa mở
    const ZD = -119.4; for (let i = 0; i < 3; i++) k.hop('daOng', -7.2 + i * .25, 0, ZD - 7, 7.2 - i * .25, .2 * (i + 1), ZD + 2.9 - i * .38, 3.2, [1, .95, .9]);
    k.hop('voi', -6.3, .6, ZD - 6, 6.3, 4.4, ZD - .05, 4, [.86, .74, .6]); k.maiDao(0, 4.35, ZD - 2.2, 8.5, 5.0, 4.2, 5.2, 1.15, [1, .96, .92]);
    for (const x of [-5.9, -3.7, -1.45, 1.45, 3.7, 5.9]) { k.thanh('go', [x, .6, ZD + 1.7], [x, 4.3, ZD + 1.7], .17, 1.6, [1, .8, .66]); k.thanh('voi', [x, .6, ZD + 1.7], [x, .8, ZD + 1.7], .27, 1, [.8, .74, .68]); } k.hop('go', -6.3, 3.85, ZD + 1.6, 6.3, 4.2, ZD + 1.8, 1.6, [.95, .76, .62]);
    for (const x of [-4.8, -2.55, 2.55, 4.8]) k.dung('cuaBuc', 'z', x - .85, x + .85, .7, 3.5, ZD, 1, [1, .92, .84], .1, true); k.dung('trongDinh', 'z', -1.15, 1.15, .6, 3.3, ZD + .005, 1, [1, 1, 1], 1, true); for (const s of [1, -1]) k.hop('go', s * 1.15 - .1, .6, ZD - .02, s * 1.15 + .1, 3.45, ZD + .1, 1.6, [1, .8, .66]); k.hop('go', -1.3, 3.3, ZD - .02, 1.3, 3.46, ZD + .1, 1.6, [1, .8, .66]);
    k.tam('bienDinh', [[-1.75, 3.52, ZD + 1.86], [1.75, 3.52, ZD + 1.86], [1.75, 4.3, ZD + 1.94], [-1.75, 4.3, ZD + 1.94]], [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 1, 1], .2);

    // ---- cây quanh cổng và xa ----
    k.cay('cayDa', 9.4, -.4, -3.4, 15, 13.2, [1, 1, 1]); k.cay('cayDa2', -15.5, -.5, -5.5, 14, 11.5, [.85, .88, .92]); k.cay('tre', -9.2, -.2, -3.0, 8.6, 9.2); k.cay('cau', 5.3, 0, -2.5, 4.2, 9.4); k.cay('cau2', 15, 0, -7, 4.6, 10.8, [.8, .84, .9]); k.cay('chuoi', -5.7, -.3, .9, 3.7, 3.5); k.cay('chuoi', 7.3, -.5, .7, 3.4, 3.1, [.95, .95, .95]); k.cay('chuoi2', 13.3, -.5, 1.1, 4.2, 3.7, [.9, .9, .95]); k.cay('chuoi2', -12.5, -.5, .8, 4.3, 3.8, [.85, .88, .92]);
    k.cay('tre', 11, 0, -12, 9, 10.5); k.cay('cayDa', 3, -1, -134, 26, 20, [.7, .74, .8]); k.cay('tre', -12, -1, -130, 12, 12, [.7, .74, .8]); k.cay('tre', 13, -1, -130, 12, 12, [.7, .74, .8]);
    k.tam('xa', [[-95, -2, -165], [95, -2, -165], [95, 15, -165], [-95, 15, -165]], [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 1, 1]);
    // bờ ao
    for (const s of [1, -1]) { const a = s > 0 ? 2.75 : -40, b = s > 0 ? 40 : -2.75; k.tam('gach', [[a, -.62, .5], [b, -.62, .5], [b, -.05, -.35], [a, -.05, -.35]], [[a / 3, 0], [b / 3, 0], [b / 3, .3], [a / 3, .3]], [.5, .5, .4]); }
    for (let i = 0; i < 20; i++) { const x = (i % 2 ? 1 : -1) * (3.6 + (i * 1.73) % 8), z = 1.6 + (i * 2.39) % 9; for (let j = 0; j < 8; j++) { const a = j / 8 * 6.28, b = (j + 1) / 8 * 6.28, r = .28 + (i % 4) * .07; k.tam('tron', [[x, -.585, z], [x + Math.cos(a) * r, -.57, z + Math.sin(a) * r], [x + Math.cos(b) * r, -.57, z + Math.sin(b) * r], [x, -.585, z]], [[0, 0], [1, 0], [1, 1], [0, 1]], [.30, .38, .27]); } }
    return { me: k.me, cotDen, longDen };
  }
  function canhCua() { const k = Khoi(), N = 9, R = 1.38; for (let i = 0; i < N; i++) { const x0 = i / N * R, x1 = (i + 1) / N * R, y = x => 2.35 + Math.sqrt(Math.max(0, R * R - (R - x) * (R - x))); for (const [z, l] of [[.05, 0], [-.05, 1]]) { const p = [[x0, .03, z], [x1, .03, z], [x1, y(x1), z], [x0, y(x0), z]], u = [[x0 / R, 0], [x1 / R, 0], [x1 / R, y(x1) / 3.75], [x0 / R, y(x0) / 3.75]]; k.tam('canhCong', l ? [p[1], p[0], p[3], p[2]] : p, l ? [u[1], u[0], u[3], u[2]] : u, [1, .95, .9]); } } k.tam('go', [[R, .03, -.05], [R, .03, .05], [R, 3.72, .05], [R, 3.72, -.05]], [[0, 0], [.1, 0], [.1, 2], [0, 2]], [.5, .45, .4]); return k.me; }

  // vật dời chỗ được: tấm phim phơi, sào, bảng, màn chiếu, ván khắc. Hình gốc rộng 1, treo từ y = 0 xuống y = -1.
  const treo = (tex, e, N = 1, lac = 0) => { const k = Khoi(); for (let j = 0; j < N; j++) { const a = j / N, b = (j + 1) / N; k.tam(tex, [[-.5, -b, 0], [.5, -b, 0], [.5, -a, 0], [-.5, -a, 0]], [[0, 1 - b], [1, 1 - b], [1, 1 - a], [0, 1 - a]], [1, 1, 1], e, lac ? [b * lac, b * lac, a * lac, a * lac] : 0); } return k.me; };
  const khoiSao = () => { const k = Khoi(); k.thanh('tron', [-3.35, 0, 0], [3.45, .04, 0], .045, 1, [.56, .46, .26]); return k.me; };
  const khoiBang = () => { const k = Khoi(); k.hop('go', -.5, -1, -.06, .5, 0, 0, 1.6, [.62, .5, .42]); return k.me; };
  const khoiCot = () => { const k = Khoi(); k.thanh('go', [0, 0, 0], [0, 1, 0], .1, 1.6, [.9, .74, .62]); return k.me; };

  // chỗ đứng của từng vật, theo màn ngang hay màn dọc
  function boTri(doc, nd) {
    const A = nd.sanPhoi.saoNgang.slice(0, 5), B = nd.sanPhoi.saoDoc.slice(0, 6), tam = [], sao = [], kn = 488 / 640, kd = 1328 / 640;
    const hang = (z, y, ds, w, g, tyle, lech = 0) => { const r = ds.length * w + (ds.length - 1) * g; ds.forEach((ma, i) => tam.push({ ma, z, x: lech - r / 2 + w / 2 + i * (w + g), y: y - .05, w, h: w * tyle })); if (ds.length) sao.push([z, y]); };
    if (doc) { [0, 2, 4].forEach((a, i) => hang(SAO[0] + i * .05, 4.5 - i * 1.3, A.slice(a, a + 2), 1.42, .14, kn)); [0, 3].forEach((a, i) => hang(SAO[1] + i * .05, 4.5 - i * 2.06, B.slice(a, a + 3), .9, .1, kd)); }
    else { hang(SAO[0], 4.05, A.slice(0, 3), 2.0, .16, kn); hang(SAO[0] + .05, 2.36, A.slice(3), 2.0, .16, kn, 1.08); hang(SAO[1], 4.0, B, .98, .13, kd); }
    const van = []; for (let i = 0; i < 6; i++) van.push(doc ? { x: (i % 2 ? .76 : -.76), y: 4.62 - Math.floor(i / 2) * 1.35, w: 1.46, h: 1.34 } : { x: (i - 2.5) * 1.3, y: 4.0, w: 1.22, h: 1.5 });
    return { tam, sao, van, giay: doc ? { x: BANG.x, y: 4.95, w: 2.4, h: 4.5 } : { x: BANG.x, y: 4.0, w: 6.5, h: 3.35 }, man: doc ? { x: 1.9, y: 4.7, w: 3.05, h: 2.3 } : { x: MAN.x, y: 4.75, w: 5.7, h: 3.5 } };
  }
  function oMan(m, n, doc) { const w = doc ? .86 : 1.48, h = w * 16 / 9, g = doc ? .1 : .26, r = n * w + (n - 1) * g; return Array.from({ length: n }, (_, i) => ({ x: m.x - r / 2 + w / 2 + i * (w + g), y: m.y - (doc ? .15 : .26), w, h })); }

  // ================= MÁY QUAY =================
  // s tính bằng số màn hình đã cuộn. Mốc: [s, vị trí, điểm nhìn, dời khung]
  function duongQuay(doc, nd, CUA) {
    const K = [], T = []; let s = 0; const O = [0, 0, 0], them = (ds, e, c, l = O) => { s += ds; K.push([s, e, c, l]); return s; };
    const tram = (id, a, b, vao, ra, diem) => T.push({ id, a, b, vao, ra, diem });
    if (doc) { them(0, [0, 1.75, 17.2], [0, 2.15, 0]); them(.8, [0, 1.7, 10.5], [0, 2.5, 0]); them(.8, [0, 1.65, 2.4], [0, 2.2, -9]); } else { them(0, [-1.5, 1.55, 14.2], [-1.15, 1.85, 0], [-.25, .43, 0]); them(.85, [-.45, 1.6, 8.6], [-.25, 2.1, 0], [-.125, .215, 0]); them(.75, [0, 1.65, 2.4], [0, 2.25, -9]); }
    tram('cong', 0, s, -1, .3, 0);
    { const l = doc ? [0, -.2, 0] : O, a = s, y = doc ? 1.9 : 2.0, v = them(.7, [0, y, -2.3], [0, y + .1, SAO[0]], l); them(.9, [0, y, -2.45], [0, y + .1, SAO[0]], l); them(.9, [0, y, -9.3], [0, y + .1, SAO[1]], l); const r = them(.9, [0, y, -9.45], [0, y + .1, SAO[1]], l); tram('san-phoi', a + .15, r + .25, v - .1, r, v + .3); T.at(-1).giua = v + 1.35; }
    XUONG.forEach((vt, i) => { const x = nd.xuong[i]; if (!x) return; const [ben, zc] = vt, P = dat3(vt), C = CUA[i], a = s + .25, zt = i ? XUONG[i - 1][1] : 0;
      if (i) them(.5, [0, 1.8, zt - 5.6], [ben * 1.2, 2.2, zt - 20]); else them(.65, [.5, 1.8, -16.6], [-1.4, 2.2, -28.5]);
      if (doc && C.length > 1) { const l = [0, -.38, 0]; let v; C.forEach((o, j) => { const t = them(j ? .4 : .7, P([-.6, 1.6, o.z]), P([-6.5, 1.6, o.z]), l); if (!j) v = t; them(.5, P([-.62, 1.6, o.z]), P([-6.5, 1.6, o.z]), l); }); tram(x.ma, a, s + .25, v - .15, s, v + .2); }
      else if (doc) { const l = [0, -.42, 0], v = them(.6, P([2.6, 1.7, 0]), P([-6.5, 1.7, 0]), l); them(.9, P([2.45, 1.7, 0]), P([-6.5, 1.7, 0]), l); tram(x.ma, a, s + .25, v - .15, s, v + .2); }
      else { them(.3, P([.7, 1.9, 3]), P([-6.5, 2.2, -1.5])); const v = them(.3, P([.35, 2.06, 1.4]), P([-6.5, 2.14, 1.25])); them(1.0, P([-.05, 2.06, 1.3]), P([-6.5, 2.14, 1.25])); tram(x.ma, a, s + .25, v - .12, s, v + .35); } });
    { const a = s + .25, zg = doc ? BANG.z + 4.75 : BANG.z + 5.9, y = doc ? 2.55 : 2.2, l = doc ? [0, -.06, 0] : O; them(.55, [0, 1.9, -87.6], [-1.2, 2.2, -100]); const v = them(.6, [BANG.x, y, zg], [BANG.x, y, BANG.z], l); them(doc ? 2.1 : 1.1, [BANG.x, y, zg - .08], [BANG.x, y, BANG.z], l); tram('bang-gia', a, s + .2, v - .42, s, v + .12); T.at(-1).giu = [v, s]; }
    { const a = s + .2, x = doc ? 1.9 : MAN.x - 1.35, l = doc ? [0, -.2, 0] : O; them(.5, [2.3, 1.9, -94.6], [2.6, 2.2, MAN.z]); const v = them(.55, [x, 2.0, MAN.z + (doc ? 5.7 : 6.5)], [x, doc ? 2.0 : 2.35, MAN.z], l); them(1, [x, 2.0, MAN.z + (doc ? 5.6 : 6.3)], [x, doc ? 2.0 : 2.35, MAN.z], l); tram('kenh', a, s + .2, v - .35, s, v + .3); }
    { const a = s + .2, l = doc ? [0, -.14, 0] : [0, 0, 0], y = doc ? 2.1 : 2.3; them(.5, [doc ? -1.2 : -1.3, 1.9, -104.4], [-.4, 2.3, -116]); const v = them(.5, [0, y, VAN + (doc ? 5.9 : 6.1)], [0, y + .1, VAN], l); them(1.1, [0, y, VAN + (doc ? 5.8 : 6.0)], [0, y + .1, VAN], l); tram('cach-dat', a, s + .2, v - .35, s, v + .3); }
    { const a = s + .2, l = doc ? [0, -.34, 0] : [-.3, -.02, 0]; const v = them(.75, [0, 1.75, -110.6], [0, 2.6, -119], l); them(.95, [0, 1.75, -111.1], [0, 2.6, -119], l); tram('lien-he', a, s, v - .25, 1e9, s); }
    for (let i = 0; i < T.length; i++) { T[i].a = i ? T[i - 1].b : 0; } T.at(-1).b = s; return { K, T, tong: s };
  }
  function mau(K, p) { // nội suy Hermite giữ êm, không vọt
    let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], t = Math.min(1, Math.max(0, (p - a[0]) / h)); const doc = (j, g, q) => { if (j <= 0 || j >= K.length - 1) return 0; const d0 = (K[j][g][q] - K[j - 1][g][q]) / (K[j][0] - K[j - 1][0]), d1 = (K[j + 1][g][q] - K[j][g][q]) / (K[j + 1][0] - K[j][0]); return d0 * d1 <= 0 ? 0 : 2 * d0 * d1 / (d0 + d1); };
    const t2 = t * t, t3 = t2 * t; return [1, 2, 3].map(g => [0, 1, 2].map(q => (2 * t3 - 3 * t2 + 1) * a[g][q] + (t3 - 2 * t2 + t) * h * doc(i, g, q) + (-2 * t3 + 3 * t2) * b[g][q] + (t3 - t2) * h * doc(i + 1, g, q)));
  }

  window.taoCanh = async function (cv, nd, tuy = {}) {
    const gl = cv.getContext('webgl2', { antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!tuy.giuAnh }); if (!gl) return null;
    const pr = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
    const P1 = pr(VS, FS), P2 = pr(VS2, FS2), P3 = pr(VS3, FS3);
    const anh = s => new Promise(r => { if (!s) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = s; });
    const kho = nd.kho, mauX = nd.xuong.map(x => x.mau.map(m => kho[m]).filter(v => v && v.video)), CUA = mauX.map(oCua);
    const canAnh = [...new Set([...nd.sanPhoi.saoNgang, ...nd.sanPhoi.saoDoc, ...nd.xuong.flatMap(x => x.mau)])].filter(m => kho[m]), [phim, ...a0] = await Promise.all([anh(window.ANH_PHIM), ...canAnh.map(m => anh(window.ANH_CUA[m] || (location.protocol === 'file:' ? '' : kho[m].anh)))]), ANH = {}; canAnh.forEach((m, i) => ANH[m] = a0[i]);
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic'), tx = {};
    const nap = (ten, c, lap = true) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const w = lap ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); tx[ten] = t; };
    nap('gach', Ve.gach()); nap('daOng', Ve.daOng()); nap('voi', Ve.voi()); nap('voiTron', Ve.voi('#c6a674', 12, 0)); nap('voiXanh', Ve.voi('#8fa08c', 8)); nap('ngoi', Ve.ngoi()); nap('san', Ve.san()); nap('go', Ve.go()); nap('tron', Ve.tron());
    for (const [n, c] of [['cuaBuc', Ve.cuaBuc()], ['canhCong', Ve.canhCong()], ['cs0', Ve.cuaSo(0)], ['cs1', Ve.cuaSo(1)], ['cs2', Ve.cuaSo(2)], ['cs3', Ve.cuaSo(3)], ['nenCua', Ve.nenCua()], ['cayDa', Ve.cayDa()], ['cayDa2', Ve.cayDa(17)], ['cau', Ve.cau()], ['chuoi', Ve.chuoi()], ['tre', Ve.tre()], ['xa', Ve.xa()], ['cuonThu', Ve.cuonThu()], ['doiP', Ve.cauDoi('Đêm canh từng nhịp nhạc')], ['doiT', Ve.cauDoi('Ngày mài từng khung hình')], ['bienPhuDe', Ve.bien('Phụ đề', 'kem')], ['bienLocTieng', Ve.bien('Lọc tiếng', 'xanh')], ['bienChinhMau', Ve.bien('Chỉnh màu', 'son')], ['bienDoiKho', Ve.bien('Đổi khổ', 'cham')], ['bienDinh', Ve.bien(nd.ten, 'son', 'to')], ['trongDinh', Ve.trongDinh()], ['giay', Ve.giay()], ['van', Ve.van()], ['manVai', Ve.manVai()], ['khanGia0', Ve.khanGia(0)], ['khanGia1', Ve.khanGia(1)]]) nap(n, c, false);
    tx.cau2 = tx.cau; tx.chuoi2 = tx.chuoi; for (let i = 0; i < 5; i++) nap('phim' + i, Ve.cuonPhim(phim, i), false);
    const MB = ['son', 'cham', 'xanh', 'kem', 'cham', 'xanh']; nd.xuong.slice(0, 6).forEach((x, i) => { nap('bienX' + i, Ve.bien(x.ten, MB[i], 'to'), false); CUA[i].forEach((_, j) => { const ma = x.mau[j]; nap('o' + i + j, mauX[i].length ? ANH[ma] || Ve.oTrong(kho[ma].ten) : Ve.dangLam(x.ma, nd.chuThayThe.video), false); }); });

    const CAY = new Set(['cayDa', 'cayDa2', 'cau', 'cau2', 'chuoi', 'chuoi2', 'tre', 'xa', 'khanGia0', 'khanGia1']);
    const nen = me => Object.entries(me).map(([t, a]) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); let of = 0;[3, 3, 2, 3, 2].forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 52, of); of += n * 4; }); return { t, v, n: a.length / 13 }; });
    const L = dungLang(nd, CUA), lang = nen(L.me), canh = nen(canhCua()); const kw = Khoi(); kw.bang('tron', -60, .2, -2.7, 45, -.6, 1); kw.bang('tron', 2.7, .2, 60, 45, -.6, 1); const ao = nen(kw.me);
    const BT = { true: boTri(true, nd), false: boTri(false, nd) }, tamMe = {}; for (const t of BT.false.tam) { nap('tp-' + t.ma, Ve.tamPhoi(ANH[t.ma], kho[t.ma].ten, kho[t.ma].khung === 'ngang'), false); tamMe[t.ma] = nen(treo('tp-' + t.ma, .62, 6, .8)); }
    const mSao = nen(khoiSao()), mBang = nen(khoiBang()), mCot = nen(khoiCot()), mGiay = nen(treo('giay', .5)), mMan = nen(treo('manVai', .92)), mVan = nen(treo('van', .2)), mKhan = [nen(treo('khanGia0', .0)), nen(treo('khanGia1', .0))];
    const DQ = { true: duongQuay(true, nd, CUA), false: duongQuay(false, nd, CUA) };

    const DV = M.dv(); let W = 0, H = 0, giam = 1; const ra = { CUA, mauX };
    ra.co = function () { const dpr = Math.min(window.devicePixelRatio || 1, innerWidth < 800 ? 1.75 : 2, Math.sqrt(3.0e6 / (cv.clientWidth * cv.clientHeight))) * giam; W = Math.round(cv.clientWidth * dpr); H = Math.round(cv.clientHeight * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } };
    ra.nheBot = () => { if (giam < .55) return false; giam *= .8; ra.co(); return true; }; ra.netLai = () => { giam = Math.min(1, giam / .8); ra.co(); }; // máy yếu thì giảm độ nét của cảnh
    ra.dungDoc = () => cv.clientWidth / cv.clientHeight < .9; ra.duong = () => DQ[ra.dungDoc()]; ra.cho = () => BT[ra.dungDoc()];
    const tl = (x, y, z, sx, sy, sz = 1) => new Float32Array([sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0, x, y, z, 1]);
    // vật treo dạt sang hai bên khi máy quay tới gần
    const dat = (x, d) => { const k = 1 - bac(1.7, 4.3, d); return [x + (x < 0 ? -1 : 1) * k * (3.5 - Math.abs(x) * .55), 1 - k * .72]; }, nang = d => 1.9 * (1 - bac(1.2, 3.8, d));

    ra.ve = function (s, t) {
      const as = W / H, doc = as < .9, bt = BT[doc]; const [e, c, lk] = mau(DQ[doc].K, s); let f; if (doc) f = Math.min(62, Math.max(60.5, 2 * Math.atan(Math.tan(15.2 * Math.PI / 180) / as) * 180 / Math.PI)) * Math.PI / 180; else f = as >= 1.6 ? 46 * Math.PI / 180 : 2 * Math.atan(Math.tan(23 * Math.PI / 180) * 1.6 / as);
      if (!doc && cv.clientHeight < 520) { const q = DQ[false].T.find(t => t.id === 'cach-dat'); f *= 1 - .22 * bac(q.vao - .3, q.vao + .3, s) * (1 - bac(q.ra, q.ra + .5, s)); } // màn lùn: tiến gần sáu tấm ván
      const th = tuy.dung ? 0 : 1; e[0] += Math.sin(t * .5) * .012 * th; e[1] += Math.sin(t * .37) * .014 * th; // tay máy: thở rất nhẹ
      const [V, ph, tr] = M.nhin(e, c), Ph = M.phoi(f, as, .08, 260); Ph[8] = lk[0]; Ph[9] = lk[1]; const PV = M.nhan(Ph, V); ra.PV = PV; ra.mat = e;
      const mo = bac(.45, 1.42, s), nh = q => 1 - (Math.sin(t * 11 + q * 7) * Math.sin(t * 7.3 + q * 3) > .86 ? .12 : 0) * th, huong = cz(tru(c, e));
      // đèn: [x, y, z, bán kính, r, g, b, suy giảm], chỉ giữ 16 đèn gần nhất
      const A = [1.0, .53, .215], D = []; const den = (x, y, z, R, k, m = A, q = .16) => { const v = [x - e[0], y - e[1], z - e[2]], l = Math.hypot(...v); if (l > 36 || (dot(v, huong) < -R)) return; D.push([x, y, z, R, m[0] * k, m[1] * k, m[2] * k, q, l]); };
      if (e[2] > -6) { den(-1.5, 5.85, 1.55, 10, 1.75 * nh(1)); den(1.5, 5.85, 1.55, 10, 1.75); den(0, 2.9, -3.2, 9, 1.5); den(0, 1.15, .3, 8, 1.25 * mo, A, .3); den(0, 7.5, .5, 5, .4); }
      for (const [x, z, b] of L.cotDen) den(x - b * .75, 3.5, z, 11, 2.05 * nh(z), A, .15);
      if (e[2] < 6) XUONG.forEach((vt, i) => { if (!CUA[i]) return; const P = dat3(vt), xg = .22 + .78 * (1 - bac(7, 17, Math.abs(e[2] - vt[1]))); den(...P([-4.9, 3.2, 2.3]), 9.5, 2.4 * xg, A, .16); den(...P([-4.9, 3.2, -2.3]), 9.5, 2.4 * xg * nh(5 + i), A, .16); if (Math.abs(e[2] - vt[1]) < 12) den(...P([-5.0, 1.6, 0]), 6, 1.1 * xg, i ? [1, .62, .32] : [.9, .36, .34], .4); });
      if (e[2] < -60) { den(BANG.x, 5.3, BANG.z + 2.2, 9, 2.6, A, .14); den(bt.man.x, 2.9, MAN.z + 1.6, 9, 1.9, [1, .8, .55], .16); den(0, 2.1, -117.6, 9, 2.6, A, .15); den(-4, 4.6, -113.2, 10, 1.7, A, .15); den(4, 4.6, -113.2, 10, 1.7, A, .15); den(-5.5, 4.6, -101.5, 11, 1.3, [1, .46, .2], .14); den(5.5, 4.6, -93, 11, 1.3, [1, .46, .2], .14); den(-5.5, 4.4, -92.6, 11, 1.2, [1, .46, .2], .14); }
      D.sort((a, b) => a[8] - b[8]); const n = Math.min(16, D.length), d1 = new Float32Array(64), d2 = new Float32Array(64); for (let i = 0; i < n; i++) { d1.set(D[i].slice(0, 4), i * 4); d2.set(D[i].slice(4, 8), i * 4); }
      gl.viewport(0, 0, W, H); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clearColor(0, 0, 0, 1); gl.clearStencil(0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
      const troi = (lat) => { gl.useProgram(P2.p); gl.uniformMatrix4fv(P2.u.uInv, false, M.nghich(PV)); gl.uniform1f(P2.u.uT, t); gl.uniform1f(P2.u.uLat, lat); gl.disable(gl.DEPTH_TEST); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); };
      const loai = (v) => gl.uniform1i(P1.u.uLoai, v);
      const chung = () => { gl.useProgram(P1.p); gl.uniform3fv(P1.u.uCam, e); gl.uniform1f(P1.u.uT, tuy.dung ? 2 : t); gl.uniform1f(P1.u.uAn, .021); gl.uniform1i(P1.u.uN, n); gl.uniform4fv(P1.u.uDen, d1); gl.uniform4fv(P1.u.uMau, d2); gl.uniform1i(P1.u.uTex, 0); };
      const veMe = (ds, VP, mm) => { gl.uniformMatrix4fv(P1.u.uVP, false, VP); gl.uniformMatrix4fv(P1.u.uM, false, mm); for (const m of ds) { const cay = CAY.has(m.t); loai(cay ? 1 : 0); cay ? gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE) : gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.bindTexture(gl.TEXTURE_2D, tx[m.t]); gl.bindVertexArray(m.v); gl.drawArrays(gl.TRIANGLES, 0, m.n); } gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); };
      const goc = -mo * 1.72, c1 = M.ban(-1.39, 0, -.55, -goc), c2 = M.ban(1.39, 0, -.55, goc); const lat2 = M.nhan(c2, new Float32Array([-1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]));
      const coAo = e[2] > .5; gl.activeTexture(gl.TEXTURE0);
      if (coAo) { // bóng nước
        gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.ALWAYS, 1, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE); gl.colorMask(false, false, false, false); gl.depthMask(false); chung(); gl.uniformMatrix4fv(P1.u.uVP, false, PV); gl.uniformMatrix4fv(P1.u.uM, false, DV); loai(0); gl.bindTexture(gl.TEXTURE_2D, tx.tron); for (const m of ao) { gl.bindVertexArray(m.v); gl.drawArrays(gl.TRIANGLES, 0, m.n); } gl.colorMask(true, true, true, true); gl.depthMask(true); gl.stencilFunc(gl.EQUAL, 1, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP); troi(-1); chung(); const g = new Float32Array([1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 0, -1.2, 0, 1]); veMe(lang, M.nhan(PV, g), DV); gl.disable(gl.STENCIL_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); troi(1); gl.disable(gl.STENCIL_TEST);
      } else troi(1);
      chung(); veMe(lang, PV, DV); if (e[2] > -14) { veMe(canh, PV, c1); veMe(canh, PV, lat2); }
      // vật treo
      ra.tam = bt.tam.map(q => { const d = e[2] - q.z, [x, w] = dat(q.x, d); if (d > -4 && d < 40) veMe(tamMe[q.ma], PV, tl(x, q.y + nang(d), q.z, q.w * w, q.h)); return d > 2.6; }); for (const [z, y] of bt.sao) if (e[2] - z > -4 && e[2] - z < 40) veMe(mSao, PV, tl(0, y + nang(e[2] - z), z, 1, 1));
      if (e[2] < -60) { const g = bt.giay, m = bt.man; veMe(mBang, PV, tl(g.x, g.y + .16, BANG.z - .02, g.w + .36, g.h + .32)); veMe(mGiay, PV, tl(g.x, g.y, BANG.z, g.w, g.h)); for (const q of [-1, 1]) { veMe(mCot, PV, tl(g.x + q * (g.w / 2 + .26), 0, BANG.z - .04, 1.1, g.y + .5, 1.1)); veMe(mCot, PV, tl(m.x + q * (m.w / 2 + .2), 0, MAN.z, .8, m.y + .4, .8)); } veMe(mSao, PV, tl(m.x - .05 * m.w / 6.8, m.y + .08, MAN.z - .02, (m.w + .6) / 6.8, 1)); veMe(mMan, PV, tl(m.x, m.y, MAN.z, m.w, m.h)); const kw = doc ? 3.5 : 6.6; if (e[2] - MAN.z > 2.2) { veMe(mKhan[0], PV, tl(m.x + .1, doc ? 1.55 : 1.3, MAN.z + .6, kw, kw / 4)); veMe(mKhan[1], PV, tl(m.x - .2, doc ? 1.3 : 1.05, MAN.z + 1.35, kw, kw / 4)); }
        const keo = 3.6 * (1 - bac(3.7, 5.5, e[2] - VAN)); for (const q of bt.van) veMe(mVan, PV, tl(q.x, q.y + keo, VAN, q.w, q.h)); for (const y of doc ? [4.66] : [4.04]) veMe(mSao, PV, tl(0, y + keo, VAN, doc ? 1 : 1.3, 1)); }
      if (coAo) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.uniformMatrix4fv(P1.u.uVP, false, PV); gl.uniformMatrix4fv(P1.u.uM, false, DV); loai(2); gl.bindTexture(gl.TEXTURE_2D, tx.tron); for (const m of ao) { gl.bindVertexArray(m.v); gl.drawArrays(gl.TRIANGLES, 0, m.n); } }
      // quầng đèn
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.useProgram(P3.p); gl.uniformMatrix4fv(P3.u.uVP, false, PV); gl.uniform3fv(P3.u.uPh, ph); gl.uniform3fv(P3.u.uTr, tr); gl.bindVertexArray(lang[0].v);
      const qu = (x, y, z, r, k, m = [1, .58, .24], sy = r) => { gl.uniform3f(P3.u.uP, x, y, z); gl.uniform2f(P3.u.uS, r, sy); gl.uniform4f(P3.u.uC, m[0], m[1], m[2], k); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
      if (e[2] > 1) { for (const x of [-1.5, 1.5]) { qu(x, 6.08, 1.28, 1.5, .34); qu(x, 6.08, 1.3, .3, .8, [1, .82, .5]); } qu(0, 1.9, -6, 3.6, .16 * mo); qu(0, 1.7, -.42, .07 + mo * .5, 1.5 * (1 - mo) * (1 - mo), [1, .6, .25], 2.3); for (const x of [-1.25, 0, 1.25]) qu(x, 7.55, 0, .9, .13); }
      for (const [x, z, b] of L.cotDen) { const X = x - b * .75, l = Math.hypot(X - e[0], z - e[2]); if (l > .6 && l < 60) { qu(X, 3.56, z, 1.7, .30 * nh(z)); qu(X, 3.56, z, .3, .75, [1, .82, .5]); } }
      if (e[2] < -40) { for (const [x, y, z, m] of L.longDen) qu(x, y, z, .95, .34, m); if (e[2] < -60) { qu(bt.man.x, bt.man.y - bt.man.h / 2, MAN.z + .3, 4.4, .10, [1, .8, .5]); qu(0, 2, -119, 2.6, .28); } }
      if (e[2] < 1.5) for (let i = 0; i < 26; i++) { const q = i * 12.9898, l = 1.5 + ((i * 1.37 + t * .02) % 11), a = Math.sin(q) * 2.6 + Math.sin(t * .22 + i) * .3; qu(e[0] + huong[0] * l - huong[2] * a, 1 + ((i * .731 + t * .03) % 1) * 3, e[2] + huong[2] * l + huong[0] * a, .022, .42 * (.5 + .5 * Math.sin(t * 1.1 + i)), [1, .72, .4]); }
      gl.depthMask(true); gl.disable(gl.BLEND);
    };
    ra.chieu = function (q) { const m = ra.PV, w = m[3] * q[0] + m[7] * q[1] + m[11] * q[2] + m[15]; return [(m[0] * q[0] + m[4] * q[1] + m[8] * q[2] + m[12]) / w * .5 + .5, .5 - (m[1] * q[0] + m[5] * q[1] + m[9] * q[2] + m[13]) / w * .5, w]; };
    ra.goc = (i, j) => { const o = CUA[i][j], a = o.w / 2, P = dat3(XUONG[i]); return [[MAT, o.y + o.h, o.z + a], [MAT, o.y + o.h, o.z - a], [MAT, o.y, o.z - a], [MAT, o.y, o.z + a]].map(q => ra.chieu(P(q))); };
    const phang = (o, z) => [[o.x - o.w / 2, o.y, z], [o.x + o.w / 2, o.y, z], [o.x + o.w / 2, o.y - o.h, z], [o.x - o.w / 2, o.y - o.h, z]].map(ra.chieu);
    ra.gocTam = i => { const q = ra.cho().tam[i]; return phang(q, q.z); }; ra.gocGiay = () => phang(ra.cho().giay, BANG.z); ra.gocMan = (i, n) => phang(oMan(ra.cho().man, n, ra.dungDoc())[i], MAN.z + .01); ra.gocVan = i => phang(ra.cho().van[i], VAN);
    ra.co(); return ra;
  };
})();
