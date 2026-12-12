/* Mechanism animations (kinematics, cams, gears) */
(() => {
const { def, G, D, drawGear, meshAngle } = window.ANIM;
const { TAU, D2R } = G;
const deg = v => (v / D2R).toFixed(1) + '°';
const split = (a, frac = .64) => a.mini ? [{ x: 0, y: 0, w: a.W, h: a.H }, null] : [{ x: 0, y: 0, w: a.W, h: a.H * frac }, { x: 44, y: a.H * frac + 10, w: a.W - 60, h: a.H * (1 - frac) - 26 }];

/* ping-pong over valid crank range */
function crankRange(ok) {
  const N = ok.length; if (ok.every(Boolean)) return { full: true };
  let best = null;
  for (let i = 0; i < N; i++) if (ok[i] && !ok[(i - 1 + N) % N]) { let L = 0; while (L < N && ok[(i + L) % N]) L++; if (!best || L > best.len) best = { s: i, len: L }; }
  return best ? { full: false, s: best.s, len: best.len, N } : null;
}
function crankAt(R, t) { if (R.full) return t; const u = .5 - .5 * Math.cos(t * .5); return (R.s + u * (R.len - 1)) / R.N * TAU; }

/* ================= FOUR BAR ================= */
def('fourbar', { t: 'Four-bar chain', s: "Change the link lengths and Grashof's law decides which link can rotate fully", tags: ['ie', 'me'], ar: .68, init(a) {
  a.slider('a', 'Crank a', 10, 80, 1, 30); a.slider('b', 'Coupler b', 20, 140, 1, 90); a.slider('c', 'Rocker c', 20, 140, 1, 70); a.slider('d', 'Frame d', 20, 140, 1, 100); a.slider('sp', 'Speed', 0, 3, .1, 1);
  let key = '', R, curve = [], phis = [], mus = [], bb;
  const solve = (th, S) => { const A = G.pol(S.a, th), B = G.cc(A, S.b, [S.d, 0], S.c, 1); return B ? { A, B } : null; };
  const cp = (A, B) => { const u = G.sub(B, A), L = G.len(u); return G.add(G.add(A, G.mul(u, .5)), G.mul(G.perp(u), .45)); };
  function prep(S) {
    const N = 720, ok = []; curve = []; phis = []; mus = [];
    let xs = [0, S.d, -S.a, S.a, S.d + S.c, S.d - S.c], ys = [S.a, -S.a, S.c, -S.c];
    for (let i = 0; i < N; i++) { const r = solve(i / N * TAU, S); ok.push(!!r); if (r) { const P = cp(r.A, r.B); xs.push(P[0], r.B[0]); ys.push(P[1], r.B[1]); phis.push(Math.atan2(r.B[1], r.B[0] - S.d) / D2R); mus.push(Math.acos(G.clamp((S.b * S.b + S.c * S.c - G.len(G.sub(r.A, [S.d, 0])) ** 2) / (2 * S.b * S.c), -1, 1)) / D2R); } else { phis.push(NaN); mus.push(NaN); } }
    R = crankRange(ok);
    if (R) for (let i = 0; i < (R.full ? N : R.len); i++) { const th = R.full ? i / N * TAU : (R.s + i) / N * TAU; const r = solve(th, S); if (r) curve.push(cp(r.A, r.B)); }
    bb = [Math.min(...xs) - 8, Math.min(...ys) - 14, Math.max(...xs) + 8, Math.max(...ys) + 8];
  }
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), k = [S.a, S.b, S.c, S.d].join(); if (k !== key) { key = k; prep(S); }
    const [r1, r2] = split(a), T = D.view(a.W, a.H, bb, a.mini ? 10 : 18, r1);
    const L = [S.a, S.b, S.c, S.d], s = Math.min(...L), l = Math.max(...L), pq = L.reduce((x, y) => x + y) - s - l;
    D.hatchLine(c, ...T([-12, -4]), ...T([S.d + 12, -4]));
    if (!R) { D.text(c, 'These lengths cannot be assembled', a.W / 2, r1.h / 2, P.bad, 14, 'center'); a.out('<span>Not assemblable: one link is longer than the sum of the other three.</span>'); return; }
    D.path(c, T, curve, P.vio, 1.4, [4, 3], R.full);
    const th = crankAt(R, a.time * S.sp * 1.4), r = solve(th, S); if (!r) return;
    const O2 = [0, 0], O4 = [S.d, 0], Pc = cp(r.A, r.B);
    D.circle(c, T, O2, S.a, P.line, 1, [3, 4]);
    c.save(); c.globalAlpha = .18; c.fillStyle = P.fg; c.beginPath(); [r.A, r.B, Pc].forEach((p, i) => { const q = T(p); i ? c.lineTo(...q) : c.moveTo(...q); }); c.fill(); c.restore();
    D.link(c, T, r.A, Pc, P.fg, 3, .5); D.link(c, T, r.B, Pc, P.fg, 3, .5);
    D.link(c, T, O2, r.A, P.acc, 8); D.link(c, T, r.A, r.B, P.fg, 7); D.link(c, T, O4, r.B, P.vio, 7);
    D.ground(c, T, O2); D.ground(c, T, O4); [O2, O4, r.A, r.B].forEach(p => D.pin(c, T, p)); D.dot(c, ...T(Pc), 4, P.vio);
    if (!a.mini) {
      D.text(c, 'a', ...T(G.mul(r.A, .5)).map((v, i) => v + (i ? -10 : 8)), P.acc, 13); D.text(c, 'b', ...T(G.lerp(r.A, r.B, .5)).map((v, i) => v + (i ? -12 : 0)), P.fg, 13); D.text(c, 'c', ...T(G.lerp(O4, r.B, .5)).map((v, i) => v + (i ? 0 : 10)), P.vio, 13);
      D.plot(c, r2, [{ ys: phis, col: P.vio }, { ys: mus, col: P.warn }], { xr: [0, 360], mark: ((th / D2R) % 360 + 360) % 360, title: 'Rocker angle φ (violet) and transmission angle μ (amber) vs crank angle θ', xl: 'θ 0–360°' });
      const mu = Math.acos(G.clamp((S.b ** 2 + S.c ** 2 - G.len(G.sub(r.A, O4)) ** 2) / (2 * S.b * S.c), -1, 1)) / D2R;
      let type; const sh = L.indexOf(s);
      if (s + l < pq) type = sh === 3 ? 'Double crank (shortest link is the frame)' : sh === 1 ? 'Double rocker (shortest link is the coupler)' : 'Crank-rocker (shortest link is next to the frame)';
      else if (Math.abs(s + l - pq) < 1e-9) type = 'Change-point mechanism (s + l = p + q)'; else type = 'Triple rocker (non-Grashof)';
      const mv = mus.filter(isFinite);
      a.out(`<span>s + l = <b>${s + l}</b></span><span>p + q = <b>${pq}</b></span><span>${s + l <= pq ? 'Grashof' : 'Non-Grashof'}: <b>${type}</b></span><span>μ = <b>${mu.toFixed(1)}°</b> (min ${Math.min(...mv).toFixed(0)}°, max ${Math.max(...mv).toFixed(0)}°)</span>`);
    }
  };
} });

/* ================= SLIDER CRANK ================= */
def('slidercrank', { t: 'Slider-crank mechanism', s: 'Piston displacement, velocity and acceleration over one crank revolution', tags: ['ie', 'me'], ar: .66, init(a) {
  a.slider('r', 'Crank radius r', 10, 60, 1, 30); a.slider('n', 'n = l / r', 2, 8, .1, 3.5); a.slider('e', 'Offset e', 0, 30, 1, 0); a.slider('sp', 'Speed', 0, 3, .1, 1);
  let key = '', X = [], V = [], Acc = [];
  const xB = (th, S) => { const l = S.r * S.n; return S.r * Math.cos(th) + Math.sqrt(Math.max(0, l * l - (S.r * Math.sin(th) - S.e) ** 2)); };
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), l = S.r * S.n, k = [S.r, S.n, S.e].join();
    if (k !== key) { key = k; X = []; V = []; Acc = []; const N = 360, h = TAU / N; for (let i = 0; i <= N; i++) { const t = i * h; X.push(xB(t, S)); V.push((xB(t + h, S) - xB(t - h, S)) / (2 * h)); Acc.push((xB(t + h, S) - 2 * xB(t, S) + xB(t - h, S)) / (h * h)); } }
    const [r1, r2] = split(a), T = D.view(a.W, a.H, [-S.r - 10, -S.r - 16, l + S.r + 30, S.r + 14], a.mini ? 8 : 18, r1);
    const th = a.time * S.sp * 1.6, A = G.pol(S.r, th), B = [xB(th, S), S.e];
    D.hatchLine(c, ...T([l - S.r - 20, S.e - 7]), ...T([l + S.r + 26, S.e - 7]));
    D.circle(c, T, [0, 0], S.r, P.line, 1, [3, 4]);
    D.link(c, T, [0, 0], A, P.acc, 8); D.link(c, T, A, B, P.fg, 7);
    D.block(c, T, B, 34, 22, 0, P.fg); D.ground(c, T, [0, 0]); [[0, 0], A, B].forEach(p => D.pin(c, T, p));
    if (!a.mini) {
      const tt = ((th / D2R) % 360 + 360) % 360;
      const w = r2.w / 3 - 8;
      D.plot(c, { ...r2, w }, [{ ys: X, col: P.acc }], { xr: [0, 360], mark: tt, title: 'Displacement x' });
      D.plot(c, { ...r2, x: r2.x + w + 12, w }, [{ ys: V, col: P.good }], { xr: [0, 360], mark: tt, title: 'Velocity / ω' });
      D.plot(c, { ...r2, x: r2.x + 2 * w + 24, w }, [{ ys: Acc, col: P.bad }], { xr: [0, 360], mark: tt, title: 'Acceleration / ω²' });
      const st = Math.sqrt((l + S.r) ** 2 - S.e ** 2) - Math.sqrt(Math.max(0, (l - S.r) ** 2 - S.e ** 2));
      const qr = S.e ? (() => { const a1 = Math.asin(S.e / (l + S.r)), a2 = Math.asin(Math.min(1, S.e / (l - S.r))); const fw = Math.PI + a2 - a1; return (fw / (TAU - fw)).toFixed(3); })() : '1 (no offset)';
      a.out(`<span>l = <b>${l.toFixed(1)}</b></span><span>Stroke = <b>${st.toFixed(1)}</b></span><span>Time ratio = <b>${qr}</b></span><span>v<sub>p</sub> ≈ ωr(sin θ + sin 2θ / 2n)</span>`);
    }
  };
} });

/* ================= QUICK RETURN ================= */
def('quickreturn', { t: 'Crank and slotted lever quick return', s: 'The ram cuts on the long arc and returns on the short arc', tags: ['ie', 'me'], ar: .7, init(a) {
  a.slider('d', 'Centre distance OC', 40, 90, 1, 60); a.slider('r', 'Crank radius r', 15, 55, 1, 30); a.slider('sp', 'Speed', 0, 3, .1, 1);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(); if (S.r >= S.d - 5) S.r = S.d - 5;
    const Lv = S.d + S.r + 30, yr = Lv - 6, [r1, r2] = split(a, .72);
    const T = D.view(a.W, a.H, [-Lv * .75, -12, Lv * .75, Lv + 14], a.mini ? 8 : 16, r1);
    const th = a.time * S.sp * 1.3 + Math.PI / 2, Cc = [0, S.d], Pp = G.add(Cc, G.pol(S.r, th)), u = G.mul(Pp, 1 / G.len(Pp)), Q = G.mul(u, Lv), xr = yr * u[0] / u[1];
    const beta = 2 * Math.acos(S.r / S.d), ret = ((th - (-Math.PI / 2 - beta / 2)) % TAU + TAU) % TAU < beta;
    c.save(); const cc = T(Cc); c.lineWidth = 6; c.globalAlpha = .25;
    c.strokeStyle = P.good; c.beginPath(); c.arc(cc[0], cc[1], S.r * T.s, -(-Math.PI / 2 + beta / 2), -(-Math.PI / 2 - beta / 2) - TAU, true); c.stroke();
    c.strokeStyle = P.bad; c.beginPath(); c.arc(cc[0], cc[1], S.r * T.s, -(-Math.PI / 2 - beta / 2), -(-Math.PI / 2 + beta / 2), true); c.stroke(); c.restore();
    D.hatchLine(c, ...T([-Lv * .7, yr + 9]), ...T([Lv * .7, yr + 9]));
    D.link(c, T, [0, 0], Q, P.vio, 9); D.link(c, T, Cc, Pp, P.acc, 7);
    D.block(c, T, Pp, 18, 12, -G.ang(u) + Math.PI / 2 + Math.PI / 2, P.fg);
    D.link(c, T, [xr - 34, yr], [xr + 34, yr], P.fg, 10); D.block(c, T, [xr, yr], 14, 12, 0, P.fg);
    const tip = T([xr + 34, yr]); c.fillStyle = P.fg; c.beginPath(); c.moveTo(tip[0], tip[1]); c.lineTo(tip[0] + 6, tip[1] + 12); c.lineTo(tip[0] - 4, tip[1] + 12); c.fill();
    D.ground(c, T, [0, 0]); D.ground(c, T, Cc, 10); [[0, 0], Cc, Pp].forEach(p => D.pin(c, T, p));
    if (!a.mini) {
      const ys = []; for (let i = 0; i <= 360; i++) { const t = i * D2R, p = G.add(Cc, G.pol(S.r, t)); ys.push(yr * p[0] / p[1]); }
      D.plot(c, r2, [{ ys, col: P.vio }], { xr: [0, 360], mark: ((th / D2R) % 360 + 360) % 360, title: 'Ram position vs crank angle' });
      D.text(c, ret ? 'Return stroke' : 'Cutting stroke', 16, 20, ret ? P.bad : P.good, 13);
      const b = beta / D2R; a.out(`<span>Return angle β = 2 cos⁻¹(r/OC) = <b>${b.toFixed(1)}°</b></span><span>Cutting angle α = <b>${(360 - b).toFixed(1)}°</b></span><span>Time ratio α/β = <b>${((360 - b) / b).toFixed(3)}</b></span><span>Stroke ≈ <b>${(2 * Lv * S.r / S.d).toFixed(1)}</b></span>`);
    }
  };
} });

/* ================= DEGREES OF FREEDOM ================= */
const DOF = [
  { n: 'Four-bar chain', N: 4, j: 4, h: 0, pts: { O2: [0, 0], A: [1, 1.7], B: [3.6, 2.3], O4: [4.2, 0] }, L: [['O2', 'A'], ['A', 'B'], ['B', 'O4']], gnd: ['O2', 'O4'], J: ['O2', 'A', 'B', 'O4'] },
  { n: 'Slider-crank', N: 4, j: 4, h: 0, pts: { O: [0, 0], A: [1.1, 1.4], B: [4.2, 0] }, L: [['O', 'A'], ['A', 'B']], gnd: ['O'], slide: 'B', J: ['O', 'A', 'B', 'B'] },
  { n: 'Five-bar chain', N: 5, j: 5, h: 0, pts: { O1: [0, 0], A: [.7, 1.7], C: [2.3, 2.7], B: [3.8, 1.7], O2: [4.6, 0] }, L: [['O1', 'A'], ['A', 'C'], ['C', 'B'], ['B', 'O2']], gnd: ['O1', 'O2'], J: ['O1', 'A', 'C', 'B', 'O2'] },
  { n: 'Watt six-bar', N: 6, j: 7, h: 0, pts: { O1: [0, 0], A: [.5, 1.6], B: [2.6, 1.9], C: [1.9, 3.2], D: [4.6, 2.6], O2: [3, 0], O3: [5.4, 0] }, L: [['O1', 'A'], ['A', 'B'], ['B', 'C'], ['C', 'A'], ['B', 'O2'], ['C', 'D'], ['D', 'O3']], gnd: ['O1', 'O2', 'O3'], J: ['O1', 'A', 'B', 'C', 'D', 'O2', 'O3'] },
  { n: 'Cam and follower', N: 3, j: 2, h: 1, cam: true, J: [] },
  { n: 'Triangle (structure)', N: 3, j: 3, h: 0, pts: { A: [0, 0], B: [4, 0], C: [2, 2.8] }, L: [['A', 'C'], ['C', 'B']], gnd: ['A', 'B'], J: ['A', 'B', 'C'] },
];
def('dof', { t: 'Degrees of freedom (Kutzbach / Grübler)', s: 'Count the links and pairs, then F = 3(n − 1) − 2j − h', tags: ['ie', 'me'], ar: .55, init(a) {
  a.seg('m', DOF.map((d, i) => [i, d.n]), 0);
  return () => {
    const d = DOF[a.st.m], c = a.ctx, P = a.pal(), T = D.view(a.W, a.H, [-.6, -.9, 6, 3.6], a.mini ? 8 : 20, a.mini ? null : { x: 0, y: 0, w: a.W * .62, h: a.H });
    const ph = (a.time * .8) % (d.N + d.j + 3), wob = Math.sin(a.time * 2) * .12;
    if (d.cam) {
      const ctr = T([2, .9]); c.save(); c.translate(...ctr); c.rotate(a.time); c.beginPath(); c.ellipse(0, 0, 1.1 * T.s, .75 * T.s, 0, 0, TAU); c.fillStyle = P.surf2; c.fill(); c.strokeStyle = P.acc; c.lineWidth = 2; c.stroke(); c.restore();
      const top = .75 + .35 * (1 - Math.cos(2 * a.time)) / 2 + .02; D.link(c, T, [2, top], [2, 3.4], P.vio, 8); D.ground(c, T, [2, .9]); D.pin(c, T, [2, .9]);
      D.block(c, T, [2, 2.9], 22, 14, 0, P.mu);
    } else {
      const pts = { ...d.pts }; if (d.N - (d.h ? 0 : 0) > 3 && d.j - 3 * (d.N - 1) + 2 * d.j !== 0) { const k = Object.keys(pts)[1]; pts[k] = G.add(pts[k], [wob * (3 * (d.N - 1) - 2 * d.j - d.h > 0 ? 1 : 0), 0]); }
      if (d.n === 'Watt six-bar') { c.save(); c.globalAlpha = .15; c.fillStyle = P.fg; c.beginPath(); ['A', 'B', 'C'].forEach((k, i) => { const q = T(pts[k]); i ? c.lineTo(...q) : c.moveTo(...q); }); c.fill(); c.restore(); }
      D.hatchLine(c, ...T([-.4, -.25]), ...T([Math.max(...Object.values(pts).map(p => p[0])) + .4, -.25]));
      d.L.forEach((l, i) => D.link(c, T, pts[l[0]], pts[l[1]], ph > i && ph < d.N ? P.acc : P.fg, 6));
      (d.gnd || []).forEach(k => D.ground(c, T, pts[k], 12));
      if (d.slide) D.block(c, T, pts[d.slide], 30, 20, 0, ph > d.L.length && ph < d.N ? P.acc : P.fg);
      Object.keys(pts).forEach((k, i) => { D.pin(c, T, pts[k], ph >= d.N && ph - d.N > d.J.indexOf(k) && d.J.includes(k) ? P.good : P.fg, 5); if (!a.mini) D.text(c, k, T(pts[k])[0] + 9, T(pts[k])[1] - 10, P.sub, 11); });
    }
    if (!a.mini) {
      const F = 3 * (d.N - 1) - 2 * d.j - d.h, x = a.W * .66;
      D.text(c, d.n, x, 40, P.fg, 18); D.text(c, `n = ${d.N} links (frame included)`, x, 76, ph < d.N ? P.acc : P.mu, 14);
      D.text(c, `j = ${d.j} lower pairs`, x, 100, ph >= d.N && ph < d.N + d.j ? P.good : P.mu, 14); D.text(c, `h = ${d.h} higher pairs`, x, 124, P.mu, 14);
      D.text(c, `F = 3(${d.N} − 1) − 2(${d.j}) − ${d.h}`, x, 164, P.fg, 15, 'left', 'middle', true); D.text(c, `F = ${F}`, x, 196, F === 1 ? P.good : F === 0 ? P.bad : P.warn, 26);
      D.text(c, F === 0 ? 'Structure: no motion' : F === 1 ? 'Constrained: one input drives it' : F < 0 ? 'Superstructure' : `Unconstrained: needs ${F} inputs`, x, 228, P.mu, 13);
      a.out(`<span>Kutzbach: <b>F = 3(n − 1) − 2j − h</b></span><span>Grübler (F = 1, h = 0): <b>3n − 2j − 4 = 0</b></span>`);
    }
  };
} });

/* ================= CAM ================= */
const MOT = {
  uv: u => [u, 1, 0], uarm: u => u < .5 ? [2 * u * u, 4 * u, 4] : [1 - 2 * (1 - u) ** 2, 4 * (1 - u), -4],
  shm: u => [(1 - Math.cos(Math.PI * u)) / 2, Math.PI / 2 * Math.sin(Math.PI * u), Math.PI ** 2 / 2 * Math.cos(Math.PI * u)],
  cyc: u => [u - Math.sin(TAU * u) / TAU, 1 - Math.cos(TAU * u), TAU * Math.sin(TAU * u)],
};
function camS(phi, S) { // returns [s, ds/dphi, d2s] phi in rad
  const b1 = S.b1 * D2R, d1 = S.d1 * D2R, b2 = S.b2 * D2R; phi = ((phi % TAU) + TAU) % TAU;
  const m = MOT[S.mo];
  if (phi < b1) { const [f, v, ac] = m(phi / b1); return [S.h * f, S.h * v / b1, S.h * ac / b1 ** 2]; }
  if (phi < b1 + d1) return [S.h, 0, 0];
  if (phi < b1 + d1 + b2) { const [f, v, ac] = m((phi - b1 - d1) / b2); return [S.h * (1 - f), -S.h * v / b2, -S.h * ac / b2 ** 2]; }
  return [0, 0, 0];
}
def('cam', { t: 'Cam profile synthesis', s: 'Choose a follower motion and watch the profile build from the displacement diagram', tags: ['ie', 'me'], ar: .66, init(a) {
  a.seg('mo', [['uv', 'Uniform velocity'], ['uarm', 'Uniform accel.'], ['shm', 'SHM'], ['cyc', 'Cycloidal']], 'shm', 'Motion');
  a.seg('fo', [['k', 'Knife edge'], ['r', 'Roller']], 'k', 'Follower');
  a.slider('r0', 'Base circle radius', 20, 50, 1, 30); a.slider('h', 'Lift h', 5, 40, 1, 25); a.slider('b1', 'Rise angle', 30, 180, 5, 120); a.slider('d1', 'Dwell', 0, 120, 5, 60); a.slider('b2', 'Return angle', 30, 180, 5, 90); a.slider('e', 'Offset e', 0, 20, 1, 0); a.slider('sp', 'Speed', 0, 3, .1, 1);
  let key = '', pitch = [], prof = [], sv = [], vv = [], av = [];
  return () => {
    const S = { ...a.st }, c = a.ctx, P = a.pal(); if (S.b1 + S.d1 + S.b2 > 360) S.d1 = Math.max(0, 360 - S.b1 - S.b2);
    const rr = S.fo === 'r' ? 8 : 0, rp = S.r0 + rr, e = Math.min(S.e, rp - 2), y0 = Math.sqrt(rp * rp - e * e);
    const k = JSON.stringify(S);
    if (k !== key) { key = k; pitch = []; prof = []; sv = []; vv = []; av = [];
      for (let i = 0; i <= 360; i++) { const ph = i * D2R, [s, v, ac] = camS(ph, S); sv.push(s); vv.push(v); av.push(ac); pitch.push(G.rot([e, y0 + s], -ph)); }
      for (let i = 0; i < 360; i++) { if (!rr) { prof.push(pitch[i]); continue; } const p0 = pitch[(i + 359) % 360], p1 = pitch[i + 1], t = G.sub(p1, p0), n = G.perp(t), L = G.len(n), nn = G.mul(n, 1 / L); const q = G.add(pitch[i], G.mul(nn, rr)), q2 = G.sub(pitch[i], G.mul(nn, rr)); prof.push(G.len(q) < G.len(q2) ? q : q2); }
    }
    const [r1, r2] = split(a, .64), R = S.r0 + S.h + rr;
    const T = D.view(a.W, a.H, [-R - 6, -R - 6, R + 6, R + S.h + 40], a.mini ? 6 : 14, a.mini ? r1 : { ...r1, w: a.W * .5 });
    const th = a.time * S.sp * 1.2, [s] = camS(th, S), Cc = T([0, 0]);
    c.save(); c.translate(...Cc); c.rotate(-th); c.beginPath(); prof.forEach((p, i) => i ? c.lineTo(p[0] * T.s, -p[1] * T.s) : c.moveTo(p[0] * T.s, -p[1] * T.s)); c.closePath();
    c.fillStyle = P.surf2; c.fill(); c.strokeStyle = P.acc; c.lineWidth = 2; c.stroke();
    c.setLineDash([3, 4]); c.strokeStyle = P.line; c.beginPath(); c.arc(0, 0, S.r0 * T.s, 0, TAU); c.stroke(); c.setLineDash([]);
    c.strokeStyle = P.acc; c.globalAlpha = .5; c.beginPath(); c.moveTo(0, 0); c.lineTo(S.r0 * .7 * T.s, 0); c.stroke(); c.restore();
    D.pin(c, T, [0, 0]);
    const tipY = y0 + s;
    if (rr) { D.link(c, T, [e, tipY], [e, tipY + S.h + 34], P.vio, 7); D.circle(c, T, [e, tipY], rr, P.vio, 2, null, P.bg); D.pin(c, T, [e, tipY], P.vio, 3); }
    else { D.link(c, T, [e, tipY + 4], [e, tipY + S.h + 34], P.vio, 7); const tp = T([e, tipY]); c.fillStyle = P.vio; c.beginPath(); c.moveTo(tp[0], tp[1]); c.lineTo(tp[0] - 6, tp[1] - 10); c.lineTo(tp[0] + 6, tp[1] - 10); c.fill(); }
    const g = T([e, R + 8]); D.hatchLine(c, g[0] - 22, g[1] - 4, g[0] - 10, g[1] - 4); D.hatchLine(c, g[0] + 10, g[1] - 4, g[0] + 22, g[1] - 4);
    if (!a.mini) {
      const tt = ((th / D2R) % 360 + 360) % 360, px = a.W * .53, pw = a.W * .44, ph = (a.H - 30) / 3 - 10;
      D.plot(c, { x: px, y: 12, w: pw, h: ph }, [{ ys: sv, col: P.acc }], { xr: [0, 360], mark: tt, title: 'Displacement s', vlines: [S.b1, S.b1 + S.d1, S.b1 + S.d1 + S.b2] });
      D.plot(c, { x: px, y: 22 + ph, w: pw, h: ph }, [{ ys: vv, col: P.good }], { xr: [0, 360], mark: tt, title: 'Velocity / ω' });
      D.plot(c, { x: px, y: 32 + 2 * ph, w: pw, h: ph }, [{ ys: av, col: P.bad }], { xr: [0, 360], mark: tt, title: 'Acceleration / ω²' });
      const b1 = S.b1 * D2R, vmax = { uv: S.h / b1, uarm: 2 * S.h / b1, shm: Math.PI * S.h / (2 * b1), cyc: 2 * S.h / b1 }[S.mo], amax = { uv: Infinity, uarm: 4 * S.h / b1 ** 2, shm: Math.PI ** 2 * S.h / (2 * b1 ** 2), cyc: TAU * S.h / b1 ** 2 }[S.mo];
      a.out(`<span>s = <b>${s.toFixed(2)}</b></span><span>v<sub>max</sub> (rise) = <b>${G.fmt(vmax, 3)} ω</b></span><span>a<sub>max</sub> (rise) = <b>${isFinite(amax) ? G.fmt(amax, 4) + ' ω²' : '∞ at the ends'}</b></span>`);
    }
  };
} });

/* ================= GEAR MESH ================= */
def('gearmesh', { t: 'Involute gears in mesh', s: 'Line of action, path of contact, contact ratio and interference', tags: ['ie', 'me'], ar: .62, init(a) {
  a.slider('z1', 'Pinion teeth z₁', 10, 40, 1, 16); a.slider('z2', 'Gear teeth z₂', 10, 60, 1, 28); a.seg('phi', [[14.5, '14.5°'], [20, '20°'], [25, '25°']], 20, 'Pressure angle'); a.slider('sp', 'Speed', 0, 2, .1, .6);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), m = 4, ph = S.phi * D2R, r1 = S.z1 * m / 2, r2 = S.z2 * m / 2, C = r1 + r2;
    const T = D.view(a.W, a.H, [-r1 - m - 2, -Math.max(r1, r2) - m - 2, C + r2 + m + 2, Math.max(r1, r2) + m + 2], a.mini ? 4 : 18);
    const t1 = a.time * S.sp, t2 = meshAngle([0, 0], t1, S.z1, [C, 0], S.z2);
    drawGear(c, T, [0, 0], S.z1, m, t1, P.acc, P.bg, { phi: ph }); drawGear(c, T, [C, 0], S.z2, m, t2, P.vio, P.bg, { phi: ph });
    if (a.mini) return;
    const u = [Math.sin(ph), Math.cos(ph)], Pp = [r1, 0], ra1 = r1 + m, ra2 = r2 + m;
    const tE = -r1 * Math.sin(ph) + Math.sqrt((r1 * Math.sin(ph)) ** 2 + ra1 ** 2 - r1 ** 2);
    const tS = r2 * Math.sin(ph) - Math.sqrt((r2 * Math.sin(ph)) ** 2 + ra2 ** 2 - r2 ** 2);
    const T1 = G.add(Pp, G.mul(u, -r1 * Math.sin(ph))), T2 = G.add(Pp, G.mul(u, r2 * Math.sin(ph)));
    D.path(c, T, [T1, T2], P.mu, 1.2, [5, 4]); D.circle(c, T, [0, 0], r1 * Math.cos(ph), P.acc, 1, [2, 3]); D.circle(c, T, [C, 0], r2 * Math.cos(ph), P.vio, 1, [2, 3]);
    D.path(c, T, [G.add(Pp, G.mul(u, Math.max(tS, -r1 * Math.sin(ph)))), G.add(Pp, G.mul(u, Math.min(tE, r2 * Math.sin(ph))))], P.good, 4);
    const pb = Math.PI * m * Math.cos(ph), off = ((t1 * r1 * Math.cos(ph)) % pb + pb) % pb;
    for (let k = -3; k < 6; k++) { const t = tS + off + k * pb - pb; if (t >= tS && t <= tE) D.dot(c, ...T(G.add(Pp, G.mul(u, t))), 5, P.warn); }
    D.dot(c, ...T(Pp), 3, P.fg); D.text(c, 'P', ...T(Pp).map((v, i) => v + (i ? 12 : 8)), P.fg, 12);
    const CR = (tE - tS) / pb, intf = tS < -r1 * Math.sin(ph) - 1e-9 || tE > r2 * Math.sin(ph) + 1e-9;
    a.out(`<span>Gear ratio = <b>${(S.z2 / S.z1).toFixed(3)}</b></span><span>Path of contact = <b>${(tE - tS).toFixed(2)} m</b> (module m = 1)</span><span>Contact ratio = <b>${CR.toFixed(3)}</b></span><span>${intf ? '<b style="color:var(--bad)">Interference: an addendum reaches past the tangency point</b>' : 'No interference'}</span>`.replace(/(\d+\.\d+) m<\/b>/, (_, v) => (v / m).toFixed(2) + ' m</b>'));
  };
} });

/* ================= GEAR TRAINS ================= */
def('geartrain', { t: 'Gear trains', s: 'Simple, compound and epicyclic trains, with the tabulation method', tags: ['ie', 'me'], ar: .6, init(a) {
  a.seg('mode', [['s', 'Simple'], ['c', 'Compound'], ['e', 'Epicyclic']], a.mini ? 'e' : 's', 'Train');
  a.slider('z1', 'z₁ (sun in epicyclic)', 12, 40, 1, 20); a.slider('z2', 'z₂ (planet)', 12, 40, 1, 14); a.slider('z3', 'z₃', 12, 40, 1, 26); a.slider('z4', 'z₄', 12, 40, 1, 30);
  a.seg('fix', [['ring', 'Ring fixed'], ['sun', 'Sun fixed']], 'ring', 'Epicyclic: fixed member'); a.slider('sp', 'Input speed', 0, 2, .1, .5);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), m = 3, t = a.time * S.sp;
    if (S.mode === 's') {
      const c2 = [m * (S.z1 + S.z2) / 2, 0], c3 = [c2[0] + m * (S.z2 + S.z3) / 2, 0];
      const T = D.view(a.W, a.H, [-S.z1 * m / 2 - m, -Math.max(S.z1, S.z2, S.z3) * m / 2 - m, c3[0] + S.z3 * m / 2 + m, Math.max(S.z1, S.z2, S.z3) * m / 2 + m], a.mini ? 4 : 20);
      const a2 = meshAngle([0, 0], t, S.z1, c2, S.z2), a3 = meshAngle(c2, a2, S.z2, c3, S.z3);
      drawGear(c, T, [0, 0], S.z1, m, t, P.acc); drawGear(c, T, c2, S.z2, m, a2, P.mu); drawGear(c, T, c3, S.z3, m, a3, P.vio);
      a.out(`<span>Driver 1 → idler 2 → follower 3</span><span>N₃ / N₁ = z₁ / z₃ = <b>${(S.z1 / S.z3).toFixed(3)}</b></span><span>Train value = <b>${(S.z1 / S.z3).toFixed(3)}</b>; the idler changes direction only</span>`);
    } else if (S.mode === 'c') {
      const c2 = [m * (S.z1 + S.z2) / 2, 0], ang = -50 * D2R, c4 = G.add(c2, G.pol(m * (S.z3 + S.z4) / 2, ang));
      const xs = [-S.z1 * m / 2, c2[0] + S.z2 * m / 2, c4[0] + S.z4 * m / 2], ys = [S.z1 * m / 2 + m, S.z2 * m / 2 + m, c4[1] - S.z4 * m / 2 - m];
      const T = D.view(a.W, a.H, [Math.min(...xs) - m, Math.min(...ys), Math.max(...xs) + m, Math.max(...ys)], a.mini ? 4 : 20);
      const a2 = meshAngle([0, 0], t, S.z1, c2, S.z2), a4 = meshAngle(c2, a2, S.z3, c4, S.z4);
      drawGear(c, T, [0, 0], S.z1, m, t, P.acc); drawGear(c, T, c2, S.z2, m, a2, P.mu); drawGear(c, T, c4, S.z4, m, a4, P.vio); drawGear(c, T, c2, S.z3, m, a2, P.fg, P.surf2);
      const v = S.z1 * S.z3 / (S.z2 * S.z4);
      a.out(`<span>Gears 2 and 3 share a shaft</span><span>N₄ / N₁ = (z₁ × z₃) / (z₂ × z₄) = <b>${v.toFixed(4)}</b></span><span>Speed ratio N₁ / N₄ = <b>${(1 / v).toFixed(3)}</b></span>`);
    } else {
      const zs = S.z1, zp = S.z2, zr = zs + 2 * zp, Rr = zr * m / 2, Ra = (zs + zp) * m / 2;
      const T = D.view(a.W, a.H, [-Rr - 2.6 * m, -Rr - 2.6 * m, Rr + 2.6 * m, Rr + 2.6 * m], a.mini ? 4 : 14, a.mini ? null : { x: 0, y: 0, w: a.W * .55, h: a.H });
      // tabulation: arm fixed, sun +x ; add y
      let x, y; if (S.fix === 'ring') { x = 1; y = zs / zr; /* ring: y - x zs/zr = 0 */ } else { y = 1; x = -1; }
      const k = 1 / (x + y || 1), w = { arm: y * k, sun: (x + y) * k, planet: (y - x * zs / zp) * k, ring: (y - x * zs / zr) * k };
      // drive: in ring-fixed mode sun is the input; in sun-fixed mode ring is the input
      const base = S.fix === 'ring' ? t / (w.sun || 1) : t / (w.ring || 1), th = { arm: base * w.arm, sun: base * w.sun, ring: base * w.ring };
      const ctr = T([0, 0]);
      c.save(); c.translate(...ctr); c.rotate(-th.ring); c.fillStyle = P.surf2; c.strokeStyle = P.vio; c.lineWidth = 1.6;
      c.beginPath(); c.arc(0, 0, (Rr + 2.4 * m) * T.s, 0, TAU); c.arc(0, 0, (Rr + m * .9) * T.s, 0, TAU, true); c.fill(); c.stroke();
      for (let i = 0; i < zr; i++) { const q = i * TAU / zr, hw = Math.PI / zr * .5; c.beginPath(); [[Rr + m, -hw * 1.2], [Rr - m * .9, -hw * .6], [Rr - m * .9, hw * .6], [Rr + m, hw * 1.2]].forEach(([r, d], j) => { const p = G.pol(r * T.s, q + d); j ? c.lineTo(p[0], -p[1]) : c.moveTo(p[0], -p[1]); }); c.closePath(); c.fill(); c.stroke(); }
      c.restore();
      drawGear(c, T, [0, 0], zs, m, th.sun, P.acc);
      for (let i = 0; i < 3; i++) { const b = th.arm + i * TAU / 3, cp = G.pol(Ra, b); drawGear(c, T, cp, zp, m, meshAngle([0, 0], th.sun, zs, cp, zp), P.mu, P.bg, { pitch: false }); }
      for (let i = 0; i < 3; i++) D.link(c, T, [0, 0], G.pol(Ra, th.arm + i * TAU / 3), P.fg, 4, .55);
      if (!a.mini) {
        const X = a.W * .58; let yy = 34; D.text(c, 'Tabulation method', X, yy, P.fg, 15); yy += 28;
        const row = (cells, col) => { cells.forEach((s, i) => D.text(c, s, X + [0, 118, 172, 226, 286][i] * Math.min(1, a.W / 900), yy, col || P.mu, 12, 'left', 'middle', i > 0)); yy += 24; };
        row(['Condition', 'Arm', 'Sun', 'Planet', 'Ring'], P.fg);
        row(['Arm fixed, sun +1', '0', '+1', (-zs / zp).toFixed(2), (-zs / zr).toFixed(2)]);
        row(['Arm fixed, sun +x', '0', 'x', `−${(zs / zp).toFixed(2)}x`, `−${(zs / zr).toFixed(2)}x`]);
        row(['Add y to all', 'y', 'x+y', `y−${(zs / zp).toFixed(2)}x`, `y−${(zs / zr).toFixed(2)}x`]);
        yy += 6; D.text(c, S.fix === 'ring' ? `Ring fixed ⇒ y = ${(zs / zr).toFixed(3)}x` : 'Sun fixed ⇒ x + y = 0', X, yy, P.acc, 13); yy += 24;
        D.text(c, `Arm : ${S.fix === 'ring' ? 'Sun' : 'Ring'} = ${(S.fix === 'ring' ? w.arm / w.sun : w.arm / w.ring).toFixed(4)}`, X, yy, P.fg, 14, 'left', 'middle', true);
        a.out(`<span>z<sub>ring</sub> = z<sub>sun</sub> + 2 z<sub>planet</sub> = <b>${zr}</b></span><span>${S.fix === 'ring' ? `N<sub>arm</sub> / N<sub>sun</sub> = z<sub>s</sub> / (z<sub>s</sub> + z<sub>r</sub>) = <b>${(zs / (zs + zr)).toFixed(4)}</b>` : `N<sub>arm</sub> / N<sub>ring</sub> = z<sub>r</sub> / (z<sub>s</sub> + z<sub>r</sub>) = <b>${(zr / (zs + zr)).toFixed(4)}</b>`}</span>`);
      }
    }
  };
} });

/* ================= HOOKE'S JOINT ================= */
def('hooke', { t: "Universal (Hooke's) coupling", s: 'Constant input speed gives a fluctuating output speed, twice per revolution', tags: ['ie'], ar: .62, init(a) {
  a.slider('al', 'Shaft angle α', 0, 45, 1, 25, v => v + '°'); a.slider('sp', 'Speed', 0, 2, .1, .6);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), al = S.al * D2R, th = a.time * S.sp * 2;
    const phi = Math.atan2(Math.sin(th), Math.cos(th) * Math.cos(al)), ratio = t => Math.cos(al) / (1 - Math.cos(t) ** 2 * Math.sin(al) ** 2);
    const [r1, r2] = split(a, .6), cy = r1.h / 2, R = Math.min(r1.h * .34, a.W * .13);
    const x1 = a.W * .2, x2 = a.W * .8, jx = a.W * .5;
    c.strokeStyle = P.mu; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, cy); c.lineTo(jx, cy); c.stroke();
    c.strokeStyle = P.vio; c.beginPath(); c.moveTo(jx, cy); c.lineTo(jx + (x2 - jx) * Math.cos(al), cy + (x2 - jx) * Math.sin(al)); c.stroke();
    const yoke = (x, y, ang, col, flat) => { c.save(); c.translate(x, y); c.rotate(flat); c.strokeStyle = col; c.lineWidth = 3; const h = R * .55 * Math.cos(ang), w = 14; c.beginPath(); c.moveTo(w, -h); c.lineTo(0, -h); c.lineTo(0, h); c.lineTo(w, h); c.stroke(); c.restore(); };
    yoke(jx - 18, cy, th, P.mu, 0); yoke(jx + 18 * Math.cos(al), cy + 18 * Math.sin(al), phi + Math.PI / 2, P.vio, Math.PI + al);
    D.dot(c, jx, cy, 6, P.acc);
    const dial = (x, y, ang, col, lab) => { c.save(); c.strokeStyle = P.line; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, R * .55, 0, TAU); c.stroke(); D.arrow(c, x, y, x + R * .5 * Math.cos(-ang), y + R * .5 * Math.sin(-ang), col, 2.5, 9); if (!a.mini) D.text(c, lab, x, y + R * .55 + 14, P.mu, 12, 'center'); c.restore(); };
    dial(x1, cy, th, P.mu, `θ = ${((th / D2R) % 360).toFixed(0)}°`); dial(x2, cy, phi, P.vio, `φ = ${(((phi / D2R) % 360 + 360) % 360).toFixed(0)}°`);
    if (!a.mini) {
      const ys = []; for (let i = 0; i <= 360; i++) ys.push(ratio(i * D2R));
      D.plot(c, r2, [{ ys, col: P.vio }], { xr: [0, 360], yr: [Math.cos(al) - .05, 1 / Math.cos(al) + .05], mark: (th / D2R) % 360, title: 'ω₂ / ω₁ = cos α / (1 − cos²θ sin²α)' });
      a.out(`<span>tan θ = tan φ cos α</span><span>max = 1/cos α = <b>${(1 / Math.cos(al)).toFixed(4)}</b> (θ = 0°, 180°)</span><span>min = cos α = <b>${Math.cos(al).toFixed(4)}</b> (θ = 90°, 270°)</span><span>Fluctuation = <b>${(Math.tan(al) * Math.sin(al)).toFixed(4)}</b></span>`);
    }
  };
} });

/* ================= STEERING ================= */
def('steering', { t: 'Steering gear: Ackermann and Davis', s: 'Correct steering needs all four wheel axes to meet at one point', tags: ['ie', 'me'], ar: .66, init(a) {
  a.slider('L', 'Wheelbase b', 120, 260, 2, 200); a.slider('c', 'Pivot distance c', 80, 160, 2, 120); a.slider('th', 'Max inner angle θ', 5, 40, 1, 28, v => v + '°'); a.slider('sp', 'Speed', 0, 2, .1, .7);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), th = Math.max(.02, S.th * D2R * Math.abs(Math.sin(a.time * S.sp))), left = Math.sin(a.time * S.sp) >= 0;
    const phi = Math.atan(1 / (1 / Math.tan(th) + S.c / S.L)), R = S.L / Math.tan(th) + S.c / 2;
    const T = D.view(a.W, a.H, [-S.c / 2 - 40, -40, S.c / 2 + Math.min(R, 520) + 20, S.L + 40], a.mini ? 6 : 16);
    const sx = left ? 1 : -1; c.save(); if (!left) { c.translate(a.W, 0); c.scale(-1, 1); }
    const Ti = [S.c / 2, S.L], To = [-S.c / 2, S.L], Ri = [S.c / 2, 0], Ro = [-S.c / 2, 0], I = [S.c / 2 + S.L / Math.tan(th), 0];
    D.link(c, T, Ri, Ro, P.mu, 5); D.link(c, T, Ti, To, P.mu, 5); D.link(c, T, [0, 0], [0, S.L], P.mu, 5);
    const wheel = (p, ang, col) => { const h = 26, q = T(p); c.save(); c.translate(...q); c.rotate(-ang); c.fillStyle = col; D.rrect(c, -6, -h * T.s / 2 / 1.3, 12, h * T.s / 1.3, 3); c.fill(); c.restore(); };
    wheel(Ri, 0, P.fg); wheel(Ro, 0, P.fg); wheel(Ti, -th, P.acc); wheel(To, -phi, P.vio);
    D.path(c, T, [Ti, I], P.acc, 1.2, [5, 4]); D.path(c, T, [To, I], P.vio, 1.2, [5, 4]); D.path(c, T, [Ro, I], P.mu, 1.2, [5, 4]);
    D.dot(c, ...T(I), 6, P.good);
    const alpha = Math.atan(S.c / (2 * S.L)), arm = 22;
    D.link(c, T, Ti, G.add(Ti, G.rot([-arm * Math.sin(alpha), -arm * Math.cos(alpha)], -th)), P.fg, 3); D.link(c, T, To, G.add(To, G.rot([arm * Math.sin(alpha), -arm * Math.cos(alpha)], -phi)), P.fg, 3);
    c.restore();
    if (!a.mini) a.out(`<span>Condition: cot φ − cot θ = c / b</span><span>θ (inner) = <b>${(th / D2R).toFixed(1)}°</b>, φ (outer) = <b>${(phi / D2R).toFixed(1)}°</b></span><span>Turning radius ≈ <b>${R.toFixed(0)}</b></span><span>Davis gear: tan α = c / 2b ⇒ α = <b>${(alpha / D2R).toFixed(1)}°</b></span>`);
  };
} });

/* ================= INVERSIONS ================= */
const INV = { fb: ['Crank-rocker (frame fixed)', 'Double crank (shortest link fixed)', 'Crank-rocker (coupler fixed)', 'Double rocker (link opposite the shortest fixed)'],
  sc: ['Reciprocating engine and compressor (frame fixed)', 'Whitworth quick return and Gnome rotary engine (crank fixed)', 'Oscillating cylinder engine and crank and slotted lever (connecting rod fixed)', 'Hand pump, also called the pendulum pump (slider fixed)'] };
def('inversions', { t: 'Inversions of a kinematic chain', s: 'The same chain gives a different mechanism for each link you fix', tags: ['me'], ar: .6, init(a) {
  a.seg('ch', [['fb', 'Four-bar chain'], ['sc', 'Slider-crank chain']], 'sc', 'Chain'); a.seg('fx', [[1, 'Fix link 1'], [2, 'Fix link 2'], [3, 'Fix link 3'], [4, 'Fix link 4']], 1, 'Fixed link'); a.slider('sp', 'Speed', 0, 2, .1, .7);
  const fb = { a: 30, b: 80, c: 60, d: 70 }, sc = { r: 30, l: 85 };
  function pose(ch, th) {
    if (ch === 'fb') { const A = G.pol(fb.a, th), B = G.cc(A, fb.b, [fb.d, 0], fb.c, 1); return { pts: { O2: [0, 0], O4: [fb.d, 0], A, B }, links: [['O2', 'O4'], ['O2', 'A'], ['A', 'B'], ['O4', 'B']] }; }
    const A = G.pol(sc.r, th), B = [A[0] + Math.sqrt(sc.l ** 2 - A[1] ** 2), 0];
    return { pts: { O: [0, 0], X: [1, 0], A, B, Bx: [B[0] + 1, 0] }, links: [['O', 'X'], ['O', 'A'], ['A', 'B'], ['B', 'Bx']] };
  }
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), th = a.time * S.sp * 1.5, ref = pose(S.ch, .9), cur = pose(S.ch, th), k = S.fx - 1;
    const [p0, q0] = ref.links[k].map(n => ref.pts[n]), [p, q] = cur.links[k].map(n => cur.pts[n]);
    const rot = G.ang(G.sub(q0, p0)) - G.ang(G.sub(q, p)), tr = x => G.add(p0, G.rot(G.sub(x, p), rot));
    const pts = {}; for (const n in cur.pts) pts[n] = tr(cur.pts[n]);
    const T = D.view(a.W, a.H, [-130, -120, 190, 120], a.mini ? 4 : 16, a.mini ? null : { x: 0, y: 0, w: a.W, h: a.H - 34 });
    const cols = [P.mu, P.acc, P.fg, P.vio];
    if (S.ch === 'fb') {
      cur.links.forEach((l, i) => D.link(c, T, pts[l[0]], pts[l[1]], cols[i], i === k ? 9 : 7, i === k ? .55 : 1));
      cur.links[k].forEach(n => D.ground(c, T, pts[n]));
      ['O2', 'O4', 'A', 'B'].forEach(n => D.pin(c, T, pts[n]));
    } else {
      const dir = G.sub(pts.X, pts.O), ang = G.ang(dir);
      D.link(c, T, G.add(pts.O, G.mul(dir, -40)), G.add(pts.O, G.mul(dir, 150)), cols[0], 5, k === 0 ? .55 : .9);
      D.link(c, T, pts.O, pts.A, cols[1], 8, k === 1 ? .55 : 1); D.link(c, T, pts.A, pts.B, cols[2], 7, k === 2 ? .55 : 1);
      D.block(c, T, pts.B, 32, 20, ang, k === 3 ? P.mu : cols[3]);
      cur.links[k].slice(0, 1).forEach(n => D.ground(c, T, pts[n]));
      if (k === 2) D.ground(c, T, pts.B); if (k === 0) { const g1 = T(G.add(pts.O, G.mul(dir, 60))); D.hatchLine(c, g1[0] - 40, g1[1] + 6, g1[0] + 60, g1[1] + 6); }
      [pts.O, pts.A, pts.B].forEach(x => D.pin(c, T, x));
    }
    if (!a.mini) { D.text(c, INV[S.ch][k], a.W / 2, a.H - 18, P.fg, 14, 'center'); a.out('<span>Links: 1 frame · 2 crank · 3 coupler or connecting rod · 4 rocker or slider. The faded link is fixed.</span>'); }
  };
} });

/* ================= DOUBLE SLIDER ================= */
def('doubleslider', { t: 'Double slider-crank chain', s: 'Elliptical trammel and Scotch yoke', tags: ['me'], ar: .6, init(a) {
  a.seg('m', [['t', 'Elliptical trammel'], ['y', 'Scotch yoke']], 't'); a.slider('k', 'Tracing point position', 0, 1.3, .05, .35); a.slider('sp', 'Speed', 0, 2, .1, .6);
  const tr = [];
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), t = a.time * S.sp * 1.5, L = 100;
    const T = D.view(a.W, a.H, [-150, -120, 150, 120], a.mini ? 4 : 16);
    if (S.m === 't') {
      const A = [L * Math.cos(t), 0], B = [0, L * Math.sin(t)], Pp = G.lerp(A, B, S.k);
      D.link(c, T, [-140, 0], [140, 0], P.line, 12); D.link(c, T, [0, -112], [0, 112], P.line, 12);
      const el = []; for (let i = 0; i <= 120; i++) { const q = i / 120 * TAU; el.push(G.lerp([L * Math.cos(q), 0], [0, L * Math.sin(q)], S.k)); }
      D.path(c, T, el, P.vio, 1.4, [4, 3], true);
      D.link(c, T, A, Pp, P.fg, 6); D.link(c, T, A, B, P.fg, 6); D.block(c, T, A, 26, 16, 0, P.acc); D.block(c, T, B, 16, 26, 0, P.acc);
      D.pin(c, T, A); D.pin(c, T, B); D.dot(c, ...T(Pp), 5, P.vio);
      a.out(`<span>x²/a² + y²/b² = 1 with a = <b>${((1 - S.k) * L).toFixed(0)}</b>, b = <b>${(S.k * L).toFixed(0)}</b></span><span>Point at the rod's midpoint traces a circle</span>`);
    } else {
      const r = 60, A = G.pol(r, t), x = A[0];
      D.circle(c, T, [0, 0], r, P.line, 1, [3, 4]);
      D.link(c, T, [x, -80], [x, 80], P.vio, 10); D.link(c, T, [x, 0], [x + 80, 0], P.vio, 7);
      D.hatchLine(c, ...T([60, -12]), ...T([150, -12])); D.link(c, T, [0, 0], A, P.acc, 7); D.block(c, T, A, 14, 22, 0, P.fg);
      D.ground(c, T, [0, 0]); D.pin(c, T, [0, 0]); D.pin(c, T, A);
      a.out('<span>x = r cos θ: the yoke moves in exact simple harmonic motion</span>');
    }
  };
} });

/* ================= STRAIGHT LINE ================= */
def('straightline', { t: 'Straight-line mechanisms', s: "Peaucellier's exact straight line and Watt's approximate one", tags: ['me'], ar: .6, init(a) {
  a.seg('m', [['p', 'Peaucellier (exact)'], ['w', "Watt (approximate)"]], 'p'); a.slider('sp', 'Speed', 0, 2, .1, .7);
  let wTrace = null;
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), u = Math.sin(a.time * S.sp * 1.2);
    if (S.m === 'p') {
      const r = 40, Lg = 110, s = 45, t = u * 1.15, Q = [r, 0], C = G.add(Q, G.pol(r, t)), O = [0, 0];
      const A = G.cc(O, Lg, C, s, 1), B = G.cc(O, Lg, C, s, -1); if (!A || !B) return; const Pp = G.sub(G.add(A, B), C), xL = (Lg * Lg - s * s) / (2 * r);
      const T = D.view(a.W, a.H, [-14, -95, 150, 95], a.mini ? 4 : 16);
      D.path(c, T, [[xL, -90], [xL, 90]], P.good, 1.4, [5, 4]);
      D.link(c, T, Q, C, P.acc, 6); D.link(c, T, O, A, P.fg, 6); D.link(c, T, O, B, P.fg, 6);
      [[A, C], [C, B], [B, Pp], [Pp, A]].forEach(([p, q]) => D.link(c, T, p, q, P.vio, 5));
      D.ground(c, T, O); D.ground(c, T, Q); [O, Q, A, B, C].forEach(p => D.pin(c, T, p)); D.dot(c, ...T(Pp), 6, P.good);
      a.out(`<span>OC × OP = OA² − AC² = constant</span><span>C moves on a circle through O, so P moves on a straight line x = <b>${xL.toFixed(1)}</b></span>`);
    } else {
      const L = 60, cpl = 40, O1 = [-L, 0], O2 = [L, cpl];
      const solve = al => { const A = G.add(O1, G.pol(L, al)); const b1 = G.cc(A, cpl, O2, L, 1), b2 = G.cc(A, cpl, O2, L, -1); const B = [b1, b2].filter(Boolean).sort((p, q) => G.len(G.sub(p, [0, cpl])) - G.len(G.sub(q, [0, cpl])))[0]; return B ? { A, B, M: G.lerp(A, B, .5) } : null; };
      if (!wTrace) { wTrace = []; for (let i = -60; i <= 60; i++) { const r = solve(i / 60 * .62); if (r) wTrace.push(r.M); } }
      const r = solve(u * .5); if (!r) return; const T = D.view(a.W, a.H, [-70, -40, 70, 80], a.mini ? 4 : 16);
      D.path(c, T, wTrace, P.good, 1.4, [4, 3]);
      D.link(c, T, O1, r.A, P.acc, 6); D.link(c, T, O2, r.B, P.acc, 6); D.link(c, T, r.A, r.B, P.vio, 6);
      D.ground(c, T, O1); D.ground(c, T, O2); [O1, O2, r.A, r.B].forEach(p => D.pin(c, T, p)); D.dot(c, ...T(r.M), 6, P.good);
      a.out('<span>The coupler midpoint traces a figure eight whose middle section is very nearly straight</span>');
    }
  };
} });

/* ================= INSTANTANEOUS CENTRES ================= */
def('icentres', { t: "Instantaneous centres and Kennedy's theorem", s: 'Any three bodies have three ICs that lie on one straight line', tags: ['me'], ar: .6, init(a) {
  a.slider('sp', 'Speed', 0, 2, .1, .4);
  const S = { a: 32, b: 85, c: 62, d: 90 };
  return () => {
    const c = a.ctx, P = a.pal(), th = .6 + .5 * Math.sin(a.time * a.st.sp), O2 = [0, 0], O4 = [S.d, 0], A = G.pol(S.a, th), B = G.cc(A, S.b, O4, S.c, 1); if (!B) return;
    const I13 = G.lineX(O2, A, O4, B), I24 = G.lineX(O2, O4, A, B);
    const T = D.view(a.W, a.H, [-60, -50, 240, 170], a.mini ? 4 : 16, a.mini ? null : { x: 0, y: 0, w: a.W * .7, h: a.H });
    const far = (p, q, k = 3) => G.add(p, G.mul(G.sub(q, p), k));
    if (I13) { D.path(c, T, [O2, far(O2, I13, 1.15)], P.sub, 1, [4, 4]); D.path(c, T, [O4, far(O4, I13, 1.15)], P.sub, 1, [4, 4]); }
    if (I24) { D.path(c, T, [O4, I24], P.sub, 1, [4, 4]); D.path(c, T, [B, I24], P.sub, 1, [4, 4]); }
    D.link(c, T, O2, A, P.acc, 7); D.link(c, T, A, B, P.fg, 7); D.link(c, T, O4, B, P.vio, 7); D.ground(c, T, O2); D.ground(c, T, O4); [O2, O4, A, B].forEach(p => D.pin(c, T, p));
    const lab = (p, s, col) => { const q = T(p); if (q[0] < -20 || q[0] > a.W + 20 || q[1] < -20 || q[1] > a.H + 20) return; D.dot(c, q[0], q[1], 5, col); if (!a.mini) D.text(c, s, q[0] + 8, q[1] - 10, col, 12); };
    lab(O2, 'I₁₂', P.fg); lab(A, 'I₂₃', P.fg); lab(B, 'I₃₄', P.fg); lab(O4, 'I₁₄', P.fg); if (I13) lab(I13, 'I₁₃', P.bad); if (I24) lab(I24, 'I₂₄', P.good);
    if (I13) { const w3 = S.a / G.len(G.sub(I13, A)), vB = w3 * G.len(G.sub(I13, B)), uA = G.mul(G.perp(A), 1 / G.len(A)), uB = G.mul(G.perp(G.sub(B, I13)), 1 / G.len(G.sub(B, I13)));
      const q = T(A), q2 = T(B), k = 1.4; D.arrow(c, q[0], q[1], q[0] + uA[0] * S.a * k, q[1] - uA[1] * S.a * k, P.good, 2.5); D.arrow(c, q2[0], q2[1], q2[0] + uB[0] * vB * k, q2[1] - uB[1] * vB * k, P.good, 2.5);
      if (!a.mini) a.out(`<span>N = n(n − 1)/2 = <b>6</b> for a four-bar</span><span>ω₂ = 1 rad/s</span><span>ω₃ = v<sub>A</sub> / I₁₃A = <b>${w3.toFixed(3)}</b></span><span>v<sub>B</sub> = ω₃ × I₁₃B = <b>${vB.toFixed(1)}</b></span><span>ω₄ = <b>${(vB / S.c).toFixed(3)}</b></span>`); }
    if (!a.mini) { const cx = a.W * .85, cy = a.H * .42, R = Math.min(a.W * .1, a.H * .25); c.strokeStyle = P.line; c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.stroke();
      const pt = i => [cx + R * Math.cos(-Math.PI / 2 + i * Math.PI / 2 - Math.PI / 4), cy + R * Math.sin(-Math.PI / 2 + i * Math.PI / 2 - Math.PI / 4)];
      [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([i, j]) => { c.strokeStyle = P.fg; c.lineWidth = 2; c.beginPath(); c.moveTo(...pt(i)); c.lineTo(...pt(j)); c.stroke(); });
      [[0, 2, P.bad], [1, 3, P.good]].forEach(([i, j, col]) => { c.strokeStyle = col; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(...pt(i)); c.lineTo(...pt(j)); c.stroke(); c.setLineDash([]); });
      for (let i = 0; i < 4; i++) { const p = pt(i); D.dot(c, p[0], p[1], 11, P.bg); D.text(c, String(i + 1), p[0], p[1], P.fg, 12, 'center'); }
      D.text(c, 'Circle diagram', cx, cy + R + 26, P.mu, 12, 'center'); }
  };
} });

/* ================= VELOCITY / ACCELERATION POLYGONS ================= */
def('velpoly', { t: 'Velocity and acceleration diagrams', s: 'Relative velocity method: v_B = v_A + v_BA', tags: ['ie', 'me'], ar: .58, init(a) {
  a.seg('mech', [['sc', 'Slider-crank'], ['fb', 'Four-bar']], 'sc', 'Mechanism'); a.seg('dg', [['v', 'Velocity'], ['a', 'Acceleration']], 'v', 'Diagram'); a.slider('sp', 'Speed', 0, 2, .1, .5);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), th = a.time * S.sp + .7, w2 = 1;
    let O = [0, 0], A, B, O4, vA, vB, vBA, aA, aB, aBA, rad;
    if (S.mech === 'sc') { const r = 30, l = 90; A = G.pol(r, th); B = [A[0] + Math.sqrt(l * l - A[1] ** 2), 0]; const AB = G.sub(B, A);
      vA = G.mul(G.perp(A), w2); const w3 = -vA[1] / AB[0]; vBA = G.mul(G.perp(AB), w3); vB = G.add(vA, vBA);
      aA = G.mul(A, -w2 * w2); const al3 = (-aA[1] + w3 * w3 * AB[1]) / AB[0]; rad = G.mul(AB, -w3 * w3); aBA = G.add(G.mul(G.perp(AB), al3), rad); aB = G.add(aA, aBA);
    } else { const L = { a: 30, b: 80, c: 60, d: 80 }; O4 = [L.d, 0]; A = G.pol(L.a, th); B = G.cc(A, L.b, O4, L.c, 1); if (!B) return; const AB = G.sub(B, A), R4 = G.sub(B, O4);
      vA = G.mul(G.perp(A), w2); const s = G.solve2(-AB[1], R4[1], AB[0], -R4[0], -vA[0], -vA[1]); if (!s) return; const [w3, w4] = s; vBA = G.mul(G.perp(AB), w3); vB = G.add(vA, vBA);
      aA = G.mul(A, -w2 * w2); const K = G.add(G.sub(G.mul(AB, w3 * w3), aA), G.mul(R4, -w4 * w4)); const s2 = G.solve2(-AB[1], R4[1], AB[0], -R4[0], K[0], K[1]); if (!s2) return; rad = G.mul(AB, -w3 * w3); aBA = G.add(G.mul(G.perp(AB), s2[0]), rad); aB = G.add(aA, aBA); }
    const Tm = D.view(a.W, a.H, [-35, -50, 125, 50], a.mini ? 4 : 14, { x: 0, y: 0, w: a.mini ? a.W : a.W * .52, h: a.H });
    if (S.mech === 'sc') { D.hatchLine(c, ...Tm([50, -12]), ...Tm([125, -12])); D.link(c, Tm, O, A, P.acc, 7); D.link(c, Tm, A, B, P.fg, 6); D.block(c, Tm, B, 28, 18, 0, P.fg); }
    else { D.link(c, Tm, O, A, P.acc, 7); D.link(c, Tm, A, B, P.fg, 6); D.link(c, Tm, O4, B, P.vio, 6); D.ground(c, Tm, O4); D.pin(c, Tm, O4); }
    D.ground(c, Tm, O); [O, A, B].forEach(p => D.pin(c, Tm, p));
    if (a.mini) return;
    const isV = S.dg === 'v', va = isV ? vA : aA, vb = isV ? vB : aB, X0 = a.W * .56, W0 = a.W * .42;
    const all = [[0, 0], va, vb]; const mx = Math.max(...all.map(p => Math.abs(p[0])), ...all.map(p => Math.abs(p[1])), 1);
    const sc = Math.min(W0, a.H - 40) / 1.7 / mx, o = [X0 + W0 / 2, a.H / 2], Pt = p => [o[0] + p[0] * sc, o[1] - p[1] * sc];
    D.arrow(c, ...o, ...Pt(va), P.acc, 2.5); D.arrow(c, ...Pt(va), ...Pt(vb), P.fg, 2.5); D.arrow(c, ...o, ...Pt(vb), P.good, 2.5);
    if (!isV) { const mid = G.add(va, rad); c.setLineDash([3, 3]); D.arrow(c, ...Pt(va), ...Pt(mid), P.warn, 1.5, 7); c.setLineDash([]); }
    D.dot(c, ...o, 3.5, P.fg); D.text(c, isV ? 'o' : "o'", o[0] - 12, o[1], P.fg, 13); D.text(c, isV ? 'a' : "a'", Pt(va)[0] + 8, Pt(va)[1], P.acc, 13); D.text(c, isV ? 'b' : "b'", Pt(vb)[0] + 8, Pt(vb)[1], P.good, 13);
    D.text(c, isV ? 'Velocity polygon' : 'Acceleration polygon (amber dashed = centripetal part of a_BA)', X0, 16, P.mu, 12);
    a.out(isV ? `<span>v<sub>A</sub> = ωr = <b>${G.len(vA).toFixed(1)}</b> ⊥ OA</span><span>v<sub>BA</sub> = <b>${G.len(vBA).toFixed(1)}</b> ⊥ AB</span><span>v<sub>B</sub> = <b>${G.len(vB).toFixed(1)}</b></span>` : `<span>a<sub>A</sub> = ω²r = <b>${G.len(aA).toFixed(1)}</b> towards O</span><span>a<sub>BA</sub><sup>r</sup> = v<sub>BA</sub>²/AB = <b>${G.len(rad).toFixed(2)}</b></span><span>a<sub>B</sub> = <b>${G.len(aB).toFixed(1)}</b></span>`);
  };
} });

/* ================= CORIOLIS ================= */
def('coriolis', { t: 'Coriolis component of acceleration', s: 'A slider moving along a rotating link picks up 2vω', tags: ['me'], ar: .6, init(a) {
  a.slider('d', 'Centre distance OC', 40, 80, 1, 60); a.slider('r', 'Crank radius', 15, 35, 1, 28); a.slider('sp', 'Speed', 0, 2, .1, .5);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), w = 1, Cc = [0, S.d];
    const f = th => { const Pp = G.add(Cc, G.pol(S.r, th)), rho = G.len(Pp), u = G.mul(Pp, 1 / rho), vP = G.mul(G.pol(S.r, th + Math.PI / 2), w), rd = vP[0] * u[0] + vP[1] * u[1], pd = (vP[0] * -u[1] + vP[1] * u[0]) / rho; return { Pp, rho, u, vP, rd, pd, cor: 2 * rd * pd }; };
    const th = a.time * S.sp * 1.4, k = f(th), Lv = S.d + S.r + 25, [r1, r2] = split(a, .66);
    const T = D.view(a.W, a.H, [-Lv * .7, -10, Lv * .7, Lv + 5], a.mini ? 4 : 14, r1);
    D.link(c, T, [0, 0], G.mul(k.u, Lv), P.vio, 9); D.link(c, T, Cc, k.Pp, P.acc, 6); D.block(c, T, k.Pp, 18, 12, -G.ang(k.u), P.fg);
    D.ground(c, T, [0, 0]); D.ground(c, T, Cc, 10); [[0, 0], Cc, k.Pp].forEach(p => D.pin(c, T, p));
    if (a.mini) return;
    const q = T(k.Pp), s = 1.1, n = G.perp(k.u), arr = (v, col) => D.arrow(c, q[0], q[1], q[0] + v[0] * s, q[1] - v[1] * s, col, 2.3);
    arr(G.mul(k.u, k.rd), P.good); arr(G.mul(n, k.rho * k.pd), P.acc); arr(G.mul(n, k.cor * 1.4), P.bad);
    const ys = []; for (let i = 0; i <= 360; i++) ys.push(f(i * D2R).cor);
    D.plot(c, r2, [{ ys, col: P.bad }], { xr: [0, 360], mark: ((th / D2R) % 360 + 360) % 360, title: 'Coriolis acceleration 2vω vs crank angle' });
    a.out(`<span style="color:var(--good)">● sliding velocity v = <b>${k.rd.toFixed(1)}</b></span><span style="color:var(--accent)">● lever point velocity ρω = <b>${(k.rho * k.pd).toFixed(1)}</b></span><span style="color:var(--bad)">● Coriolis 2vω = <b>${k.cor.toFixed(2)}</b>, perpendicular to the slot</span>`);
  };
} });

/* ================= FREUDENSTEIN / CHEBYSHEV ================= */
const FUN = { sq: ['y = x²', x => x * x, 1, 2], log: ['y = log₁₀ x', x => Math.log10(x), 1, 10], sin: ['y = sin x', x => Math.sin(x * D2R), 0, 90], inv: ['y = 1/x', x => 1 / x, 1, 2] };
def('freudenstein', { t: "Function generation: Freudenstein's equation", s: 'Three precision points by Chebyshev spacing, then solve for the link lengths', tags: ['me'], ar: .62, init(a) {
  a.seg('f', Object.entries(FUN).map(([k, v]) => [k, v[0]]), 'sq', 'Function'); a.slider('ts', 'Input start θs', 0, 90, 1, 30, v => v + '°'); a.slider('dt', 'Input range Δθ', 30, 120, 1, 75, v => v + '°'); a.slider('ps', 'Output start φs', 30, 150, 1, 60, v => v + '°'); a.slider('dp', 'Output range Δφ', 30, 120, 1, 75, v => v + '°'); a.slider('sp', 'Speed', 0, 2, .1, .6);
  let key = '', sol = null;
  function prep(S) {
    const [, f, xs, xf] = FUN[S.f], ys = f(xs), yf = f(xf), n = 3, pts = [];
    for (let j = 1; j <= n; j++) { const x = (xs + xf) / 2 - (xf - xs) / 2 * Math.cos((2 * j - 1) * Math.PI / (2 * n)), y = f(x); pts.push({ x, y, th: (S.ts + (x - xs) / (xf - xs) * S.dt) * D2R, ph: (S.ps + (y - ys) / (yf - ys) * S.dp) * D2R }); }
    const K = G.solve3(pts.map(p => [Math.cos(p.ph), -Math.cos(p.th), 1]), pts.map(p => Math.cos(p.th - p.ph))); if (!K) return null;
    const d = 100, A = d / K[0], Cl = d / K[1], b2 = A * A + Cl * Cl + d * d - 2 * A * Cl * K[2]; if (b2 <= 0) return { K, bad: true, pts };
    const L = { a: A, b: Math.sqrt(b2), c: Cl, d };
    const gen = th => { const pA = G.pol(L.a, th); let best = null; for (const s of [1, -1]) { const B = G.cc(pA, L.b, [d, 0], L.c, s); if (B) { const ph = Math.atan2(B[1] / Math.sign(L.c || 1), (B[0] - d) / Math.sign(L.c || 1)); if (!best || Math.abs(ph - pts[1].ph) < Math.abs(best.ph - pts[1].ph)) best = { B, ph, s }; } } return best; };
    const N = 80, des = [], got = [], xsA = [];
    for (let i = 0; i <= N; i++) { const x = xs + (xf - xs) * i / N, th = (S.ts + i / N * S.dt) * D2R, g = gen(th); xsA.push(x); des.push(f(x)); got.push(g ? ys + ((((g.ph / D2R) - S.ps + 540) % 360 - 180) / S.dp) * (yf - ys) : NaN); }
    return { K, L, pts, gen, des, got, xsA, xs, xf, ys, yf };
  }
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), k = JSON.stringify(S); if (k !== key) { key = k; sol = prep(S); }
    if (!sol) return;
    if (sol.bad) { D.text(c, 'No real four-bar for these ranges. Try another input or output range.', a.W / 2, a.H / 2, P.bad, 14, 'center'); a.out(''); return; }
    const { L, gen } = sol, R0 = a.mini ? { x: 0, y: 0, w: a.W, h: a.H } : { x: 0, y: 0, w: a.W * .5, h: a.H };
    const ext = Math.max(Math.abs(L.a), Math.abs(L.c), 40) + 10, T = D.view(a.W, a.H, [-ext, -ext, L.d + ext, ext], a.mini ? 4 : 14, R0);
    const th = (S.ts + (.5 - .5 * Math.cos(a.time * S.sp)) * S.dt) * D2R, g = gen(th);
    D.hatchLine(c, ...T([-10, -6]), ...T([L.d + 10, -6]));
    if (g) { const A = G.pol(L.a, th); D.link(c, T, [0, 0], A, P.acc, 7); D.link(c, T, A, g.B, P.fg, 6); D.link(c, T, [L.d, 0], g.B, P.vio, 7); [[0, 0], [L.d, 0], A, g.B].forEach(p => D.pin(c, T, p)); }
    D.ground(c, T, [0, 0]); D.ground(c, T, [L.d, 0]);
    if (a.mini) return;
    const R = { x: a.W * .55, y: 14, w: a.W * .42, h: a.H * .55 };
    const pl = D.plot(c, R, [{ ys: sol.des, xs: sol.xsA, col: P.mu, dash: [4, 3] }, { ys: sol.got, xs: sol.xsA, col: P.acc }], { xr: [sol.xs, sol.xf], title: 'Desired (dashed) and generated output', pts: sol.pts.map(p => [p.x, p.y, 4.5, P.bad]) });
    const cy = R.y + R.h + 22, rr = R.w / 2, cx = R.x + rr; c.strokeStyle = P.line; c.beginPath(); c.arc(cx, cy + rr * .45, rr * .45 * 2 / 2, Math.PI, 0, false); c.stroke();
    D.text(c, 'Chebyshev spacing: equal arcs projected onto the x-range', R.x, a.H - 10, P.sub, 11);
    sol.pts.forEach((p, j) => { const ang = Math.PI - (2 * j + 1) * Math.PI / 6, px = cx + rr * .45 * Math.cos(ang) / .45 * .45 * 2.2 / 2.2, x = pl.X(p.x); D.dot(c, cx + rr * .45 * Math.cos(ang), cy + rr * .45 - rr * .45 * Math.sin(ang), 3.5, P.bad); c.setLineDash([2, 3]); c.strokeStyle = P.bad; c.beginPath(); c.moveTo(cx + rr * .45 * Math.cos(ang), cy + rr * .45 - rr * .45 * Math.sin(ang)); c.lineTo(cx + rr * .45 * Math.cos(ang), cy + rr * .45); c.stroke(); c.setLineDash([]); });
    a.out(`<span>K₁ = <b>${sol.K[0].toFixed(4)}</b></span><span>K₂ = <b>${sol.K[1].toFixed(4)}</b></span><span>K₃ = <b>${sol.K[2].toFixed(4)}</b></span><span>For d = 100: a = <b>${L.a.toFixed(1)}</b>, b = <b>${L.b.toFixed(1)}</b>, c = <b>${L.c.toFixed(1)}</b></span>`);
  };
} });

/* ================= INTERFERENCE ================= */
def('interference', { t: 'Interference and the minimum number of teeth', s: 'Fewer teeth than this and the tips dig into the mating flank (undercutting)', tags: ['me'], ar: .55, init(a) {
  a.slider('G', 'Gear ratio G = T/t', 1, 8, .1, 3); a.seg('phi', [[14.5, '14.5°'], [20, '20°'], [25, '25°']], 20, 'Pressure angle'); a.slider('Aw', 'Addendum coefficient', .8, 1.2, .05, 1);
  const tmin = (G0, phi, Aw) => { const s2 = Math.sin(phi * D2R) ** 2, T = 2 * Aw / (Math.sqrt(1 + (1 / G0) * (1 / G0 + 2) * s2) - 1); return T / G0; };
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), cols = { 14.5: P.vio, 20: P.acc, 25: P.good }, R = a.mini ? { x: 8, y: 8, w: a.W - 16, h: a.H - 16 } : { x: 46, y: 18, w: a.W - 70, h: a.H - 50 };
    const series = [14.5, 20, 25].map(p => ({ ys: Array.from({ length: 141 }, (_, i) => tmin(1 + i * .05, p, S.Aw)), col: cols[p], w: p === S.phi ? 3 : 1.4 }));
    const pl = D.plot(c, R, series, { xr: [1, 8], yr: [0, 36], title: a.mini ? '' : 'Minimum pinion teeth vs gear ratio (14.5° violet, 20° accent, 25° green)', xl: 'G = 1 … 8' });
    const v = tmin(S.G, S.phi, S.Aw); D.dot(c, pl.X(S.G), pl.Y(v), 6, P.fg);
    if (!a.mini) { for (let y = 0; y <= 35; y += 5) D.text(c, String(y), R.x - 8, pl.Y(y), P.sub, 10, 'right');
      a.out(`<span>t<sub>min</sub> = (2A<sub>w</sub>/G) / [√(1 + (1/G)(1/G + 2) sin²φ) − 1]</span><span>For G = ${S.G.toFixed(1)}, φ = ${S.phi}°: <b>${v.toFixed(2)} ⇒ ${Math.ceil(v)} teeth</b></span><span>Pinion on a rack: 2A<sub>w</sub>/sin²φ = <b>${(2 * S.Aw / Math.sin(S.phi * D2R) ** 2).toFixed(1)}</b></span>`); }
  };
} });
})();
