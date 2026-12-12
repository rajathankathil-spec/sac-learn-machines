/* Machine-element and strength-of-materials animations (PBIET404 modules 2–4) */
(() => {
const { def, G, D, drawGear } = window.ANIM;
const { TAU, D2R } = G;
const f1 = v => (+v).toFixed(1), f0 = v => Math.round(v).toLocaleString('en-IN');

/* ================= BELT DRIVE ================= */
def('belt', { t: 'Belt drive: open and crossed', s: 'Belt length, angle of contact, and the tension ratio e^(μθ)', tags: ['ie'], ar: .58, init(a) {
  a.seg('m', [['o', 'Open belt'], ['x', 'Crossed belt']], 'o'); a.slider('d1', 'Driver diameter d₁ (mm)', 200, 800, 10, 500); a.slider('d2', 'Driven diameter d₂ (mm)', 150, 800, 10, 300); a.slider('x', 'Centre distance x (mm)', 600, 2500, 10, 1200); a.slider('mu', 'Coefficient of friction μ', .1, .6, .01, .3); a.slider('T1', 'Max tension T₁ (N)', 500, 5000, 50, 2000); a.slider('N', 'Driver speed (rpm)', 100, 1500, 10, 600); a.slider('sp', 'Animation speed', 0, 2, .1, .8);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), r1 = S.d1 / 2, r2 = S.d2 / 2, x = S.x, open = S.m === 'o';
    const T = D.view(a.W, a.H, [-r1 - 40, -Math.max(r1, r2) - 40, x + r2 + 40, Math.max(r1, r2) + 40], a.mini ? 6 : 18, a.mini ? null : { x: 0, y: 0, w: a.W, h: a.H * .8 });
    const arc = (C, r, a0, a1, n = 40) => Array.from({ length: n + 1 }, (_, i) => G.add(C, G.pol(r, a0 + (a1 - a0) * i / n)));
    let pts, th1, th2;
    if (open) { const al = Math.asin(G.clamp((r1 - r2) / x, -1, 1)), n = [Math.sin(al), Math.cos(al)], m = [Math.sin(al), -Math.cos(al)];
      pts = [...arc([x, 0], r2, -(Math.PI / 2 - al), Math.PI / 2 - al), ...arc([0, 0], r1, Math.PI / 2 - al, TAU - (Math.PI / 2 - al))]; pts.push(pts[0]); th1 = Math.PI + 2 * al; th2 = Math.PI - 2 * al; }
    else { const be = Math.asin(G.clamp((r1 + r2) / x, -1, 1));
      pts = [...arc([0, 0], r1, Math.PI / 2 - be, TAU - (Math.PI / 2 - be)), ...arc([x, 0], r2, 3 * Math.PI / 2 - be, Math.PI / 2 + be + TAU)]; pts.push(pts[0]); th1 = th2 = Math.PI + 2 * be; }
    c.save(); c.strokeStyle = P.fg; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => { const q = T(p); i ? c.lineTo(...q) : c.moveTo(...q); }); c.stroke();
    c.strokeStyle = P.acc; c.lineWidth = 2; c.setLineDash([10, 14]); c.lineDashOffset = -a.time * S.sp * 60; c.stroke(); c.restore();
    const spin = (C, r, w, col) => { D.circle(c, T, C, r, col, 2, null, P.surf2); const q = T(C); for (let i = 0; i < 4; i++) { const t = w + i * Math.PI / 2; c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(...q); c.lineTo(q[0] + Math.cos(t) * r * .8 * T.s, q[1] - Math.sin(t) * r * .8 * T.s); c.stroke(); } D.dot(c, ...q, 5, col); };
    const w1 = -a.time * S.sp * 1.2; spin([0, 0], r1, w1, P.acc); spin([x, 0], r2, (open ? 1 : -1) * w1 * r1 / r2, P.vio);
    if (a.mini) return;
    const L = Math.PI * (r1 + r2) + 2 * x + (open ? (r1 - r2) ** 2 : (r1 + r2) ** 2) / x, th = Math.min(th1, th2), ratio = Math.exp(S.mu * th), T2 = S.T1 / ratio, v = Math.PI * S.d1 / 1000 * S.N / 60, Pw = (S.T1 - T2) * v / 1000;
    D.text(c, open ? 'Both pulleys turn the same way' : 'The pulleys turn in opposite directions', a.W / 2, a.H * .86, P.mu, 13, 'center');
    a.out(`<span>L = <b>${f0(L)} mm</b></span><span>θ (smaller pulley) = <b>${(th / D2R).toFixed(1)}°</b></span><span>T₁/T₂ = e<sup>μθ</sup> = <b>${ratio.toFixed(3)}</b></span><span>T₂ = <b>${f0(T2)} N</b></span><span>v = <b>${v.toFixed(2)} m/s</b></span><span>P = (T₁ − T₂)v = <b>${Pw.toFixed(2)} kW</b></span><span>N₂ = <b>${f0(S.N * S.d1 / S.d2)} rpm</b></span>`);
  };
} });

/* ================= PLATE CLUTCH ================= */
def('clutch', { t: 'Single and multi-plate friction clutch', s: 'Uniform pressure versus uniform wear: the two design assumptions', tags: ['ie'], ar: .56, init(a) {
  a.seg('th', [['uw', 'Uniform wear'], ['up', 'Uniform pressure']], 'uw', 'Theory'); a.slider('r1', 'Outer radius r₁ (mm)', 80, 250, 5, 150); a.slider('r2', 'Inner radius r₂ (mm)', 30, 200, 5, 90); a.slider('W', 'Axial force W (N)', 1000, 20000, 100, 6000); a.slider('mu', 'μ', .1, .5, .01, .3); a.slider('n', 'Pairs of contact surfaces n', 1, 8, 1, 2); a.slider('N', 'Speed (rpm)', 200, 3000, 50, 1500);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(); if (S.r2 >= S.r1 - 10) S.r2 = S.r1 - 10;
    const uw = S.th === 'uw', R = a.mini ? { x: 0, y: 0, w: a.W, h: a.H } : { x: 0, y: 0, w: a.W * .48, h: a.H };
    const T = D.view(a.W, a.H, [-S.r1 - 10, -S.r1 - 10, S.r1 + 10, S.r1 + 10], a.mini ? 6 : 16, R), ctr = T([0, 0]), sc = T.s;
    const N = 18; for (let i = N; i > 0; i--) { const rr = S.r2 + (S.r1 - S.r2) * i / N, p = uw ? S.r2 / (rr - (S.r1 - S.r2) / N / 2) : 1; c.beginPath(); c.arc(...ctr, rr * sc, 0, TAU); c.arc(...ctr, (rr - (S.r1 - S.r2) / N) * sc, 0, TAU, true); c.fillStyle = P.acc; c.globalAlpha = .12 + .55 * p * (uw ? 1 : .6); c.fill(); }
    c.globalAlpha = 1; c.strokeStyle = P.fg; c.lineWidth = 1.5; [S.r1, S.r2].forEach(r => { c.beginPath(); c.arc(...ctr, r * sc, 0, TAU); c.stroke(); });
    const w = a.time * 1.4; for (let i = 0; i < 8; i++) { const t = w + i * TAU / 8; c.beginPath(); c.moveTo(ctr[0] + Math.cos(t) * S.r2 * sc, ctr[1] + Math.sin(t) * S.r2 * sc); c.lineTo(ctr[0] + Math.cos(t) * S.r1 * sc, ctr[1] + Math.sin(t) * S.r1 * sc); c.strokeStyle = P.bg; c.lineWidth = 2; c.stroke(); }
    const Rm = uw ? (S.r1 + S.r2) / 2 : 2 / 3 * (S.r1 ** 3 - S.r2 ** 3) / (S.r1 ** 2 - S.r2 ** 2);
    c.setLineDash([5, 4]); c.strokeStyle = P.vio; c.lineWidth = 2; c.beginPath(); c.arc(...ctr, Rm * sc, 0, TAU); c.stroke(); c.setLineDash([]);
    if (a.mini) return;
    const pr = { x: a.W * .54, y: 20, w: a.W * .42, h: a.H * .52 }, ys = [], xs = [];
    for (let i = 0; i <= 60; i++) { const r = S.r2 + (S.r1 - S.r2) * i / 60; xs.push(r); ys.push(uw ? S.W / (TAU * S.r2 * (S.r1 - S.r2)) * S.r2 / r : S.W / (Math.PI * (S.r1 ** 2 - S.r2 ** 2))); }
    D.plot(c, pr, [{ xs, ys, col: P.acc }], { xr: [S.r2, S.r1], yr: [0, Math.max(...ys) * 1.25], title: uw ? 'Pressure p ∝ 1/r (largest at the inner radius)' : 'Pressure p is constant', xl: 'r₂ → r₁' });
    const Tq = S.n * S.mu * S.W * Rm / 1000, Pw = Tq * TAU * S.N / 60 / 1000;
    D.text(c, `Mean radius R = ${Rm.toFixed(1)} mm`, a.W * .54, a.H * .52 + 46, P.vio, 13);
    D.text(c, uw ? 'R = (r₁ + r₂) / 2' : 'R = (2/3)(r₁³ − r₂³)/(r₁² − r₂²)', a.W * .54, a.H * .52 + 70, P.mu, 13, 'left', 'middle', true);
    a.out(`<span>T = nμWR = <b>${Tq.toFixed(1)} N·m</b></span><span>Power = <b>${Pw.toFixed(2)} kW</b></span><span>${uw ? `p<sub>max</sub> = W/(2πr₂(r₁ − r₂)) = <b>${(S.W / (TAU * S.r2 * (S.r1 - S.r2))).toFixed(3)} MPa</b>` : `p = W/π(r₁² − r₂²) = <b>${(S.W / (Math.PI * (S.r1 ** 2 - S.r2 ** 2))).toFixed(3)} MPa</b>`}</span><span>Uniform wear gives the lower, safer torque, so it is used for design</span>`);
  };
} });

/* ================= BAND BRAKE / DYNAMOMETER ================= */
def('bandbrake', { t: 'Simple band brake and rope brake dynamometer', s: 'Tension ratio e^(μθ), braking torque and lever effort', tags: ['ie'], ar: .6, init(a) {
  a.seg('m', [['b', 'Band brake'], ['d', 'Rope brake dynamometer']], 'b'); a.seg('dir', [['cw', 'Drum clockwise'], ['ccw', 'Drum anticlockwise']], 'cw', 'Band brake');
  a.slider('r', 'Drum radius (mm)', 100, 400, 5, 250); a.slider('th', 'Angle of wrap θ', 180, 300, 5, 240, v => v + '°'); a.slider('mu', 'μ', .1, .5, .01, .25); a.slider('TB', 'Braking torque (N·m)', 100, 3000, 10, 1000); a.slider('l', 'Lever length l (mm)', 300, 1200, 10, 800); a.slider('b', 'Band attachment b (mm)', 40, 200, 5, 100);
  a.slider('W', 'Dyno: dead load W (N)', 200, 2000, 10, 900); a.slider('Sb', 'Dyno: spring reading S (N)', 0, 500, 5, 150); a.slider('N', 'Dyno: speed (rpm)', 100, 1500, 10, 500);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), r = S.r, wrap = S.th * D2R, spin = (S.dir === 'cw' ? -1 : 1) * a.time * 1.2;
    if (S.m === 'b') {
      const T = D.view(a.W, a.H, [-r - 60, -r - 120, S.l + 20, r + 60], a.mini ? 6 : 16, a.mini ? null : { x: 0, y: 0, w: a.W, h: a.H * .9 }), ctr = T([0, 0]);
      D.circle(c, T, [0, 0], r, P.fg, 2, null, P.surf2); for (let i = 0; i < 6; i++) { const t = spin + i * TAU / 6; c.strokeStyle = P.line; c.lineWidth = 2; c.beginPath(); c.moveTo(...ctr); c.lineTo(ctr[0] + Math.cos(t) * r * T.s * .9, ctr[1] - Math.sin(t) * r * T.s * .9); c.stroke(); }
      const ys = -r - 70, fl = [0, ys], end = [S.b, ys];

      const s0 = -Math.PI / 2 + (TAU - wrap) / 2, pts = []; for (let i = 0; i <= 60; i++) pts.push(G.pol(r + 4, s0 + (i / 60) * wrap));
      D.path(c, T, pts, P.acc, 5); D.link(c, T, pts[0], end, P.acc, 4); D.link(c, T, pts[60], fl, P.acc, 4);
      D.link(c, T, [-40, ys], [S.l, ys], P.fg, 8); D.ground(c, T, fl); D.pin(c, T, fl); D.pin(c, T, end);
      const q = T([S.l, ys]); D.arrow(c, q[0], q[1] + 50, q[0], q[1] + 6, P.bad, 2.5); if (!a.mini) D.text(c, 'P', q[0] + 8, q[1] + 34, P.bad, 14);
      D.pin(c, T, [0, 0]);
      if (a.mini) return;
      const ratio = Math.exp(S.mu * wrap), dT = S.TB / (r / 1000), T1 = dT * ratio / (ratio - 1), T2 = T1 / ratio, Pf = (S.dir === 'cw' ? T2 : T1) * S.b / S.l;
      a.out(`<span>T₁/T₂ = e<sup>μθ</sup> = <b>${ratio.toFixed(3)}</b></span><span>T₁ − T₂ = T<sub>B</sub>/r = <b>${f0(dT)} N</b></span><span>T₁ = <b>${f0(T1)} N</b>, T₂ = <b>${f0(T2)} N</b></span><span>P·l = ${S.dir === 'cw' ? 'T₂' : 'T₁'}·b ⇒ P = <b>${f0(Pf)} N</b></span><span>${S.dir === 'cw' ? 'The slack side is on the lever, so a small effort is enough' : 'The tight side is on the lever, so a larger effort is needed'}</span>`);
    } else {
      const R = 300, T = D.view(a.W, a.H, [-R - 160, -R - 260, R + 160, R + 160], a.mini ? 6 : 16), ctr = T([0, 0]);
      D.circle(c, T, [0, 0], R, P.fg, 2, null, P.surf2); for (let i = 0; i < 6; i++) { const t = a.time * 1.5 + i * TAU / 6; c.strokeStyle = P.line; c.lineWidth = 2; c.beginPath(); c.moveTo(...ctr); c.lineTo(ctr[0] + Math.cos(t) * R * T.s * .9, ctr[1] - Math.sin(t) * R * T.s * .9); c.stroke(); }
      D.path(c, T, [[-R - 8, -10], ...[...Array(41)].map((_, i) => G.pol(R + 8, Math.PI - i / 40 * Math.PI)), [R + 8, -10]], P.acc, 5);
      D.link(c, T, [-R - 8, -10], [-R - 8, -R - 150], P.acc, 4); D.link(c, T, [R + 8, -10], [R + 8, -R - 60], P.acc, 4);
      const wq = T([-R - 8, -R - 150]); c.fillStyle = P.fg; D.rrect(c, wq[0] - 22, wq[1], 44, 36, 4); c.fill(); D.text(c, 'W', wq[0], wq[1] + 18, P.bg, 14, 'center');
      const sq = T([R + 8, -R - 60]); c.strokeStyle = P.vio; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 12; i++) c.lineTo(sq[0] + (i % 2 ? 8 : -8), sq[1] + i * 6); c.stroke(); D.text(c, 'S', sq[0] + 16, sq[1] + 36, P.vio, 14);
      D.pin(c, T, [0, 0]);
      if (a.mini) return;
      const D0 = 2 * R, d = 16, BP = (S.W - S.Sb) * Math.PI * (D0 + d) / 1000 * S.N / 60 / 1000;
      a.out(`<span>Brake power = (W − S) π (D + d) N / 60</span><span>Drum D = ${D0} mm, rope d = ${d} mm</span><span>BP = <b>${BP.toFixed(2)} kW</b></span><span>An absorption dynamometer: the engine's power turns into heat, so the drum is water cooled</span>`);
    }
  };
} });

/* ================= MOHR'S CIRCLE ================= */
def('mohr', { t: "Mohr's circle for plane stress", s: 'Rotate the element by θ and the point moves 2θ round the circle', tags: ['ie'], ar: .56, init(a) {
  a.slider('sx', 'σx (MPa)', -150, 150, 1, 80); a.slider('sy', 'σy (MPa)', -150, 150, 1, -20); a.slider('txy', 'τxy (MPa)', -100, 100, 1, 40); a.slider('th', 'Element angle θ', 0, 180, 1, 0, v => v + '°'); a.seg('auto', [[1, 'Sweep θ'], [0, 'Hold θ']], 1);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), th = (S.auto ? (a.time * 20) % 180 : S.th) * D2R;
    const C0 = (S.sx + S.sy) / 2, Dd = (S.sx - S.sy) / 2, R = Math.hypot(Dd, S.txy);
    const sxp = C0 + Dd * Math.cos(2 * th) + S.txy * Math.sin(2 * th), syp = C0 - Dd * Math.cos(2 * th) - S.txy * Math.sin(2 * th), tp = -Dd * Math.sin(2 * th) + S.txy * Math.cos(2 * th);
    const L = a.mini ? { x: 0, y: 0, w: a.W * .42, h: a.H } : { x: 0, y: 0, w: a.W * .4, h: a.H }, ex = L.x + L.w / 2, ey = L.h / 2, hs = Math.min(L.w, L.h) * .17, k = hs * 1.2 / 150;
    c.save(); c.translate(ex, ey); c.rotate(-th); c.fillStyle = P.surf2; c.strokeStyle = P.fg; c.lineWidth = 2; c.fillRect(-hs, -hs, 2 * hs, 2 * hs); c.strokeRect(-hs, -hs, 2 * hs, 2 * hs);
    const nA = (x, y, dx, dy, v, col) => { if (Math.abs(v) < .5) return; const L2 = Math.abs(v) * k + 10, s = Math.sign(v); s > 0 ? D.arrow(c, x + dx * 4, y + dy * 4, x + dx * (4 + L2), y + dy * (4 + L2), col, 2.2) : D.arrow(c, x + dx * (4 + L2), y + dy * (4 + L2), x + dx * 4, y + dy * 4, col, 2.2); };
    nA(hs, 0, 1, 0, sxp, P.acc); nA(-hs, 0, -1, 0, sxp, P.acc); nA(0, -hs, 0, -1, syp, P.vio); nA(0, hs, 0, 1, syp, P.vio);
    const tl = tp * k * .9; if (Math.abs(tp) > .5) { D.arrow(c, hs + 6, tl / 2, hs + 6, -tl / 2, P.good, 2); D.arrow(c, -hs - 6, -tl / 2, -hs - 6, tl / 2, P.good, 2); D.arrow(c, -tl / 2, -hs - 6, tl / 2, -hs - 6, P.good, 2); D.arrow(c, tl / 2, hs + 6, -tl / 2, hs + 6, P.good, 2); }
    c.restore();
    if (!a.mini) D.text(c, `θ = ${(th / D2R).toFixed(0)}°`, ex, L.h - 16, P.mu, 13, 'center');
    const M = { x: a.W * (a.mini ? .45 : .44), y: 10, w: a.W * (a.mini ? .53 : .54), h: a.H - 20 }, ext = Math.max(Math.abs(C0) + R, R, 20) * 1.15;
    const T = D.view(a.W, a.H, [Math.min(C0 - R, 0) - 10, -R - 10, Math.max(C0 + R, 0) + 10, R + 10], 14, M);
    D.path(c, T, [[Math.min(C0 - R, 0) - 10, 0], [Math.max(C0 + R, 0) + 10, 0]], P.line, 1); D.path(c, T, [[0, -R - 10], [0, R + 10]], P.line, 1);
    D.circle(c, T, [C0, 0], R, P.acc, 2, null, P.accSoft);
    D.path(c, T, [[S.sx, S.txy], [S.sy, -S.txy]], P.sub, 1, [3, 3]);
    D.path(c, T, [[sxp, tp], [syp, -tp]], P.fg, 1.8);
    D.dot(c, ...T([sxp, tp]), 6, P.acc); D.dot(c, ...T([syp, -tp]), 5, P.vio); D.dot(c, ...T([C0 + R, 0]), 4, P.bad); D.dot(c, ...T([C0 - R, 0]), 4, P.bad); D.dot(c, ...T([C0, 0]), 3, P.fg);
    if (a.mini) return;
    D.text(c, 'σ₁', T([C0 + R, 0])[0] + 6, T([C0 + R, 0])[1] + 14, P.bad, 12); D.text(c, 'σ₂', T([C0 - R, 0])[0] - 18, T([C0 - R, 0])[1] + 14, P.bad, 12); D.text(c, 'σ', M.x + M.w - 10, T([0, 0])[1] - 10, P.sub, 12); D.text(c, 'τ', T([0, 0])[0] + 6, M.y + 10, P.sub, 12);
    const thp = .5 * Math.atan2(2 * S.txy, S.sx - S.sy) / D2R;
    a.out(`<span>σ₁ = <b>${(C0 + R).toFixed(1)}</b></span><span>σ₂ = <b>${(C0 - R).toFixed(1)}</b></span><span>τ<sub>max</sub> = R = <b>${R.toFixed(1)}</b></span><span>θ<sub>p</sub> = <b>${thp.toFixed(1)}°</b></span><span>σ<sub>x′</sub> = <b>${sxp.toFixed(1)}</b>, τ<sub>x′y′</sub> = <b>${tp.toFixed(1)}</b></span>`);
  };
} });

/* ================= FAILURE THEORIES ================= */
def('failure', { t: 'Theories of failure', s: 'Max normal stress, max shear stress (Tresca) and von Mises in the σ₁–σ₂ plane', tags: ['ie'], ar: .62, init(a) {
  a.slider('s1', 'σ₁ (MPa)', -300, 300, 1, 160); a.slider('s2', 'σ₂ (MPa)', -300, 300, 1, -90); a.slider('Sy', 'Yield strength Syt (MPa)', 150, 400, 5, 250);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), Y = S.Sy, E = Y * 1.35, R = a.mini ? null : { x: 0, y: 0, w: a.W * .58, h: a.H };
    const T = D.view(a.W, a.H, [-E, -E, E, E], a.mini ? 6 : 18, R);
    D.path(c, T, [[-E, 0], [E, 0]], P.line, 1); D.path(c, T, [[0, -E], [0, E]], P.line, 1);
    D.path(c, T, [[Y, Y], [-Y, Y], [-Y, -Y], [Y, -Y]], P.bad, 2, null, true);
    D.path(c, T, [[Y, 0], [Y, Y], [0, Y], [-Y, 0], [-Y, -Y], [0, -Y]], P.good, 2, null, true);
    const vm = []; for (let i = 0; i <= 200; i++) { const t = i / 200 * TAU, u = [Math.cos(t), Math.sin(t)], r = Y / Math.sqrt(u[0] ** 2 - u[0] * u[1] + u[1] ** 2); vm.push(G.mul(u, r)); } D.path(c, T, vm, P.acc, 2.4, null, true);
    const pulse = 5 + Math.sin(a.time * 4) * 1.5; D.path(c, T, [[0, 0], [S.s1, S.s2]], P.fg, 1, [3, 3]); D.dot(c, ...T([S.s1, S.s2]), pulse, P.fg);
    if (a.mini) return;
    const n1 = Y / Math.max(Math.abs(S.s1), Math.abs(S.s2), 1e-9), n2 = Y / Math.max(Math.abs(S.s1), Math.abs(S.s2), Math.abs(S.s1 - S.s2), 1e-9), se = Math.sqrt(S.s1 ** 2 - S.s1 * S.s2 + S.s2 ** 2), n3 = Y / Math.max(se, 1e-9);
    const x = a.W * .62; let y = 36; const row = (col, name, n, note) => { D.dot(c, x + 6, y, 5, col); D.text(c, name, x + 18, y, P.fg, 14); D.text(c, `FOS = ${n.toFixed(2)}`, x + 18, y + 20, n < 1 ? P.bad : P.mu, 13, 'left', 'middle', true); D.text(c, note, x + 18, y + 38, P.sub, 11); y += 74; };
    row(P.bad, 'Max normal stress (Rankine)', n1, 'Brittle materials'); row(P.good, 'Max shear stress (Tresca/Guest)', n2, 'Ductile, conservative'); row(P.acc, 'Distortion energy (von Mises)', n3, 'Ductile, closest to tests');
    a.out(`<span>σ<sub>e</sub> (von Mises) = √(σ₁² − σ₁σ₂ + σ₂²) = <b>${se.toFixed(1)} MPa</b></span><span>τ<sub>max</sub> = <b>${(Math.max(Math.abs(S.s1 - S.s2), Math.abs(S.s1), Math.abs(S.s2)) / 2).toFixed(1)} MPa</b></span><span>A point outside a boundary means failure under that theory</span>`);
  };
} });

/* ================= STRESS–STRAIN ================= */
def('stressstrain', { t: 'Stress–strain curve and Hooke’s law', s: 'Ductile mild steel against a brittle material', tags: ['ie'], ar: .55, init(a) {
  a.seg('m', [['d', 'Ductile (mild steel)'], ['b', 'Brittle (cast iron)']], 'd'); a.slider('sp', 'Speed', 0, 2, .1, .7);
  const duct = [[0, 0], [.1, 200], [.115, 215], [.13, 250], [.15, 225], [.6, 232], [1.2, 330], [2.2, 420], [3.0, 400], [3.6, 340]], brit = [[0, 0], [.2, 140], [.35, 210], [.45, 240]];
  const lab = { d: [['A', 1, 'Proportional limit: σ = Eε (Hooke)'], ['B', 2, 'Elastic limit'], ['C', 3, 'Upper yield point'], ['D', 4, 'Lower yield point'], ['E', 7, 'Ultimate tensile strength'], ['F', 9, 'Fracture after necking']], b: [['A', 1, 'Nearly linear'], ['F', 3, 'Sudden fracture with no yielding']] };
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), pts = S.m === 'd' ? duct : brit, R = a.mini ? { x: 8, y: 8, w: a.W - 16, h: a.H - 16 } : { x: 50, y: 20, w: a.W * .62 - 50, h: a.H - 50 };
    const xs = [], ys = []; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 12; k++) { const u = k / 12; xs.push(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u); ys.push(pts[i][1] + (pts[i + 1][1] - pts[i][1]) * (pts[i + 1][1] < pts[i][1] && i > 5 ? Math.sin(u * Math.PI / 2) : u)); } xs.push(pts.at(-1)[0]); ys.push(pts.at(-1)[1]);
    const u = (a.time * S.sp * .18) % 1.15, n = Math.min(xs.length - 1, Math.floor(u * xs.length));
    const pl = D.plot(c, R, [{ xs: xs.slice(0, n + 1), ys: ys.slice(0, n + 1), col: P.acc, w: 2.6 }, { xs, ys, col: P.line, w: 1 }], { xr: [0, 3.8], yr: [0, 460], title: a.mini ? '' : 'Stress σ (MPa) vs strain ε (%)' });
    D.dot(c, pl.X(xs[n]), pl.Y(ys[n]), 5, P.fg);
    if (a.mini) return;
    const L = lab[S.m]; let cur = 'Elastic region';
    L.forEach(([t, i, d]) => { const p = pts[i]; D.dot(c, pl.X(p[0]), pl.Y(p[1]), 3.5, P.vio); D.text(c, t, pl.X(p[0]) + 6, pl.Y(p[1]) - 10, P.vio, 12); if (xs[n] >= p[0]) cur = d; });
    let y = 40; L.forEach(([t, , d]) => { D.text(c, `${t}  ${d}`, a.W * .66, y, cur === d ? P.fg : P.sub, 13); y += 26; });
    a.out(`<span>Now: <b>${cur}</b></span><span>Hooke's law: σ = Eε, E ≈ 200 GPa for steel</span><span>Poisson's ratio ν = −ε<sub>lateral</sub>/ε<sub>axial</sub></span>`);
  };
} });

/* ================= FATIGUE ================= */
def('fatigue', { t: 'Fatigue: S–N curve and the Soderberg and Goodman lines', s: 'Endurance limit and fluctuating-stress design', tags: ['ie'], ar: .56, init(a) {
  a.seg('m', [['sn', 'S–N curve'], ['gd', 'Goodman and Soderberg']], 'sn'); a.slider('Sut', 'Ultimate strength Sut (MPa)', 300, 900, 10, 600); a.slider('sm', 'Mean stress σm (MPa)', 0, 400, 5, 120); a.slider('sa', 'Amplitude σa (MPa)', 0, 300, 5, 90);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), Se = .5 * S.Sut, Syt = .75 * S.Sut, R = a.mini ? { x: 8, y: 8, w: a.W - 16, h: a.H - 16 } : { x: 54, y: 20, w: a.W - 80, h: a.H - 54 };
    if (S.m === 'sn') {
      const xs = [], ys = []; for (let i = 0; i <= 100; i++) { const lg = 3 + i / 20; xs.push(lg); ys.push(lg <= 6 ? Math.pow(10, Math.log10(.9 * S.Sut) + (Math.log10(Se) - Math.log10(.9 * S.Sut)) * (lg - 3) / 3) : Se); }
      const pl = D.plot(c, R, [{ xs, ys, col: P.acc, w: 2.4 }], { xr: [3, 8], yr: [0, S.Sut], title: a.mini ? '' : 'Stress amplitude S vs log₁₀ N', vlines: [6] });
      const t = 3 + (a.time * .6) % 5, v = t <= 6 ? Math.pow(10, Math.log10(.9 * S.Sut) + (Math.log10(Se) - Math.log10(.9 * S.Sut)) * (t - 3) / 3) : Se; D.dot(c, pl.X(t), pl.Y(v), 5, P.fg);
      if (!a.mini) { D.text(c, `Endurance limit Se′ ≈ 0.5 Sut = ${Se} MPa`, pl.X(6.1), pl.Y(Se) - 14, P.vio, 12); a.out(`<span>Below Se a steel part has infinite life (more than 10⁶ cycles)</span><span>Se = k<sub>a</sub>k<sub>b</sub>k<sub>c</sub>k<sub>d</sub>…·Se′ (surface, size, load, temperature)</span>`); }
    } else {
      const pl = D.plot(c, R, [{ xs: [0, S.Sut], ys: [Se, 0], col: P.acc, w: 2.2 }, { xs: [0, Syt], ys: [Se, 0], col: P.bad, w: 2.2 }, { xs: [0, Syt], ys: [Syt, 0], col: P.sub, dash: [4, 4], w: 1.2 }], { xr: [0, S.Sut * 1.05], yr: [0, Math.max(Se, Syt) * 1.1], title: a.mini ? '' : 'σa vs σm: Goodman (accent), Soderberg (red), yield (dashed)' });
      D.dot(c, pl.X(S.sm), pl.Y(S.sa), 6 + Math.sin(a.time * 4), P.fg);
      if (!a.mini) { const nG = 1 / (S.sa / Se + S.sm / S.Sut), nS = 1 / (S.sa / Se + S.sm / Syt); a.out(`<span>Se = ${Se}, Syt = ${Syt} (taken as 0.75 Sut)</span><span>Soderberg: 1/n = σa/Se + σm/Syt ⇒ n = <b>${nS.toFixed(2)}</b></span><span>Goodman: 1/n = σa/Se + σm/Sut ⇒ n = <b>${nG.toFixed(2)}</b></span>`); }
    }
  };
} });

/* ================= SHAFT DESIGN ================= */
def('shaft', { t: 'Shaft design for combined bending and torsion', s: 'A shaft with one pulley or gear between two bearings', tags: ['ie'], ar: .6, init(a) {
  a.slider('L', 'Span between bearings L (mm)', 300, 1200, 10, 800); a.slider('pa', 'Pulley distance a (mm)', 50, 1150, 10, 300); a.slider('W', 'Radial load W (N)', 500, 15000, 100, 4000); a.slider('Tq', 'Torque T (N·m)', 50, 3000, 10, 600); a.slider('tau', 'Allowable τ (MPa)', 30, 100, 1, 42); a.slider('sig', 'Allowable σ (MPa)', 50, 200, 1, 84);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), L = S.L, aa = Math.min(S.pa, L - 20), M = S.W * aa * (L - aa) / L / 1000, Te = Math.hypot(M, S.Tq), Me = (M + Te) / 2;
    const d1 = Math.cbrt(16 * Te * 1000 / (Math.PI * S.tau)), d2 = Math.cbrt(32 * Me * 1000 / (Math.PI * S.sig)), d = Math.max(d1, d2);
    const T = D.view(a.W, a.H, [-60, -L * .5, L + 60, L * .32], a.mini ? 6 : 16), sh = 14;
    const p0 = T([0, 0]), p1 = T([L, 0]); c.fillStyle = P.surf2; c.strokeStyle = P.fg; c.lineWidth = 1.5; c.fillRect(p0[0], p0[1] - sh / 2, p1[0] - p0[0], sh); c.strokeRect(p0[0], p0[1] - sh / 2, p1[0] - p0[0], sh);
    const off = (a.time * 40) % 24; c.save(); c.beginPath(); c.rect(p0[0], p0[1] - sh / 2, p1[0] - p0[0], sh); c.clip(); c.strokeStyle = P.line; for (let x = p0[0] - 24 + off; x < p1[0]; x += 24) { c.beginPath(); c.moveTo(x, p0[1] - sh / 2); c.lineTo(x + 10, p0[1] + sh / 2); c.stroke(); } c.restore();
    [[0, 0], [L, 0]].forEach(p => { const q = T(p); c.fillStyle = P.mu; c.beginPath(); c.moveTo(q[0], q[1] + sh / 2); c.lineTo(q[0] - 10, q[1] + sh / 2 + 16); c.lineTo(q[0] + 10, q[1] + sh / 2 + 16); c.fill(); });
    const pq = T([aa, 0]); c.fillStyle = P.acc; c.globalAlpha = .85; D.rrect(c, pq[0] - 9, pq[1] - 46, 18, 92, 4); c.fill(); c.globalAlpha = 1;
    D.arrow(c, pq[0], pq[1] - 100, pq[0], pq[1] - 50, P.bad, 2.5); if (!a.mini) D.text(c, `W = ${f0(S.W)} N`, pq[0] + 10, pq[1] - 88, P.bad, 12);
    const by = T([0, -L * .1])[1], bh = Math.min(a.H * .22, 90), bm = T([0, 0]);
    c.fillStyle = P.vio; c.globalAlpha = .18; c.beginPath(); c.moveTo(p0[0], by); c.lineTo(pq[0], by + bh); c.lineTo(p1[0], by); c.closePath(); c.fill(); c.globalAlpha = 1; c.strokeStyle = P.vio; c.lineWidth = 2; c.stroke();
    if (a.mini) return;
    D.text(c, 'Bending moment diagram', p0[0], by - 12, P.mu, 12); D.text(c, `M = Wa(L − a)/L = ${M.toFixed(1)} N·m`, pq[0] + 8, by + bh - 6, P.vio, 12);
    a.out(`<span>T<sub>e</sub> = √(M² + T²) = <b>${Te.toFixed(1)} N·m</b></span><span>M<sub>e</sub> = ½(M + T<sub>e</sub>) = <b>${Me.toFixed(1)} N·m</b></span><span>d from τ (Guest) = <b>${d1.toFixed(1)} mm</b></span><span>d from σ (Rankine) = <b>${d2.toFixed(1)} mm</b></span><span>Use d = <b>${Math.ceil(d / 5) * 5} mm</b> (next standard size)</span>`);
  };
} });

/* ================= LEWIS EQUATION ================= */
def('lewis', { t: 'Lewis equation: beam strength of a gear tooth', s: 'The tooth is a cantilever and the inscribed parabola marks its weakest section', tags: ['ie'], ar: .56, init(a) {
  a.slider('z', 'Number of teeth z', 12, 80, 1, 20); a.slider('m', 'Module m (mm)', 2, 12, .5, 5); a.slider('k', 'Face width b = k·m', 6, 14, 1, 10); a.slider('sig', 'Allowable σb (MPa)', 50, 250, 5, 140); a.slider('n', 'Speed (rpm)', 100, 3000, 50, 900);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), y = .154 - .912 / S.z, b = S.k * S.m, d = S.z * S.m, v = Math.PI * d * S.n / 60000, Cv = 3 / (3 + v), Fb = S.sig * b * Math.PI * S.m * y, Fd = Fb * Cv;
    const R = a.mini ? { x: 0, y: 0, w: a.W, h: a.H } : { x: 0, y: 0, w: a.W * .5, h: a.H }, rp = d / 2;
    const T = D.view(a.W, a.H, [-2.2 * S.m, rp - 2.2 * S.m, 2.2 * S.m, rp + 1.6 * S.m], a.mini ? 6 : 20, R);
    drawGear(c, T, [0, 0], S.z, S.m, Math.PI / 2, P.fg, P.surf2, { pitch: false });
    const tip = [0, rp + S.m], rt = rp - 1.25 * S.m, hw = S.m * .85;
    const par = []; for (let i = -12; i <= 12; i++) { const x = i / 12 * hw, yy = rt + 0 + (1 - (x / hw) ** 2) * (tip[1] - rt) * 1.05; par.push([x, yy]); } D.path(c, T, par, P.vio, 1.8, [4, 3]);
    D.path(c, T, [[-hw, rt + .1 * S.m], [hw, rt + .1 * S.m]], P.bad, 2.4);
    const tq = T(tip), sw = Math.sin(a.time * 3) * 4; D.arrow(c, tq[0] + 60 + sw, tq[1], tq[0] + 4, tq[1], P.bad, 2.5); if (!a.mini) D.text(c, 'W_T', tq[0] + 64 + sw, tq[1] - 10, P.bad, 13);
    if (a.mini) return;
    const ys = [], xs = []; for (let z = 12; z <= 80; z++) { xs.push(z); ys.push(.154 - .912 / z); }
    D.plot(c, { x: a.W * .56, y: 20, w: a.W * .4, h: a.H * .55 }, [{ xs, ys, col: P.acc }], { xr: [12, 80], yr: [.07, .16], title: 'Lewis form factor y = 0.154 − 0.912/z (20° full depth)', pts: [[S.z, y, 5, P.fg]] });
    a.out(`<span>y = <b>${y.toFixed(4)}</b></span><span>Beam strength W<sub>T</sub> = σ<sub>b</sub>·b·πm·y = <b>${f0(Fb)} N</b></span><span>v = <b>${v.toFixed(2)} m/s</b>, C<sub>v</sub> = 3/(3 + v) = <b>${Cv.toFixed(3)}</b></span><span>Permissible load = <b>${f0(Fd)} N</b>, power = <b>${(Fd * v / 1000).toFixed(2)} kW</b></span>`);
  };
} });

/* ================= JOINTS ================= */
def('joints', { t: 'Riveted, bolted and welded joints', s: 'Find the weakest failure mode and the joint efficiency', tags: ['ie'], ar: .56, init(a) {
  a.seg('m', [['r', 'Riveted lap joint'], ['w', 'Fillet weld'], ['b', 'Bolt in tension']], 'r');
  a.slider('t', 'Plate thickness t (mm)', 6, 25, 1, 12); a.slider('d', 'Rivet or bolt diameter d (mm)', 10, 30, 1, 20); a.slider('p', 'Pitch p (mm)', 30, 120, 1, 60); a.slider('n', 'Rivets per pitch (single/double)', 1, 2, 1, 1);
  a.slider('st', 'σt (MPa)', 60, 140, 1, 80); a.slider('tau', 'τ (MPa)', 40, 100, 1, 60); a.slider('sc', 'σc (MPa)', 80, 200, 1, 120); a.slider('s', 'Weld leg size s (mm)', 4, 20, 1, 10); a.slider('l', 'Weld length l (mm)', 50, 300, 5, 150);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), pulse = .5 + .5 * Math.sin(a.time * 3);
    if (S.m === 'r') {
      const Pt = (S.p - S.d) * S.t * S.st, Ps = S.n * Math.PI / 4 * S.d ** 2 * S.tau, Pc = S.n * S.d * S.t * S.sc, Psol = S.p * S.t * S.st, mn = Math.min(Pt, Ps, Pc), eta = mn / Psol;
      const R = a.mini ? { x: 0, y: 0, w: a.W, h: a.H } : { x: 0, y: 0, w: a.W * .55, h: a.H }, T = D.view(a.W, a.H, [-S.p * 1.6, -S.p * 1.1, S.p * 1.6, S.p * 1.1], a.mini ? 6 : 18, R);
      const sx = Math.sin(a.time * 2) * 2; c.fillStyle = P.surf2; c.strokeStyle = P.fg; c.lineWidth = 1.5;
      let q = T([-S.p * 1.5 - sx, S.p * .9]), q2 = T([S.p * .5 - sx, -S.p * .9]); c.fillRect(q[0], q[1], q2[0] - q[0], q2[1] - q[1]); c.strokeRect(q[0], q[1], q2[0] - q[0], q2[1] - q[1]);
      c.globalAlpha = .75; q = T([-S.p * .5 + sx, S.p * .9]); q2 = T([S.p * 1.5 + sx, -S.p * .9]); c.fillStyle = P.surf; c.fillRect(q[0], q[1], q2[0] - q[0], q2[1] - q[1]); c.strokeRect(q[0], q[1], q2[0] - q[0], q2[1] - q[1]); c.globalAlpha = 1;
      const rows = S.n === 2 ? [-S.p * .22, S.p * .22] : [0];
      for (const yy of [-S.p / 2, S.p / 2]) rows.forEach(xx => D.circle(c, T, [xx, yy], S.d / 2, mn === Ps ? P.bad : P.fg, mn === Ps ? 1.5 + 2 * pulse : 1.5, null, P.bg));
      if (mn === Pt) { c.strokeStyle = P.bad; c.lineWidth = 2 + 2 * pulse; c.setLineDash([6, 4]); const a1 = T([0, -S.p]), a2 = T([0, S.p]); c.beginPath(); c.moveTo(a1[0] + (S.n === 2 ? -S.p * .22 * T.s : 0), a1[1]); c.lineTo(a2[0] + (S.n === 2 ? -S.p * .22 * T.s : 0), a2[1]); c.stroke(); c.setLineDash([]); }
      const ar = T([-S.p * 1.5, 0]), ar2 = T([S.p * 1.5, 0]); D.arrow(c, ar[0] - 6, ar[1], ar[0] - 46, ar[1], P.acc, 2.5); D.arrow(c, ar2[0] + 6, ar2[1], ar2[0] + 46, ar2[1], P.acc, 2.5);
      if (a.mini) return;
      const X = a.W * .6, mx = Math.max(Pt, Ps, Pc, Psol), bw = a.W * .3;
      [['Tearing (p − d)tσt', Pt], ['Shearing n(π/4)d²τ', Ps], ['Crushing n·d·t·σc', Pc], ['Solid plate p·t·σt', Psol]].forEach(([lab, v], i) => { const y = 34 + i * 52; D.text(c, lab, X, y, v === mn ? P.bad : P.mu, 12); c.fillStyle = v === mn ? P.bad : i === 3 ? P.line : P.acc; c.globalAlpha = .8; c.fillRect(X, y + 10, bw * v / mx, 14); c.globalAlpha = 1; D.text(c, f0(v) + ' N', X + bw * v / mx + 6, y + 17, P.fg, 11, 'left', 'middle', true); });
      a.out(`<span>Weakest mode: <b>${mn === Pt ? 'tearing of the plate' : mn === Ps ? 'shearing of the rivet' : 'crushing of the rivet'}</b></span><span>Efficiency η = least strength / solid plate = <b>${(eta * 100).toFixed(1)}%</b></span><span>Unwin's formula: d = 6√t = <b>${(6 * Math.sqrt(S.t)).toFixed(1)} mm</b></span>`);
    } else if (S.m === 'w') {
      const T = D.view(a.W, a.H, [-80, -50, 80, 60], a.mini ? 6 : 18, a.mini ? null : { x: 0, y: 0, w: a.W * .55, h: a.H }), tt = S.t, s = S.s;
      c.fillStyle = P.surf2; c.strokeStyle = P.fg; c.lineWidth = 1.5;
      D.path(c, T, [[-75, 0], [20, 0], [20, tt], [-75, tt]], P.fg, 1.5, null, true); D.path(c, T, [[-20, tt], [75, tt], [75, 2 * tt], [-20, 2 * tt]], P.fg, 1.5, null, true);
      const w1 = [[20, 0], [20 + s, 0], [20, s]], w2 = [[-20, 2 * tt], [-20 - s, tt], [-20, tt]];
      [w1, [[-20, tt], [-20 - s, tt], [-20, tt + s]]].forEach(w => { c.beginPath(); w.forEach((p, i) => { const q = T(p); i ? c.lineTo(...q) : c.moveTo(...q); }); c.closePath(); c.fillStyle = P.acc; c.globalAlpha = .55 + .3 * pulse; c.fill(); c.globalAlpha = 1; c.stroke(); });
      const th0 = T([20, 0]), th1 = T([20 + s / 2, s / 2]); c.strokeStyle = P.bad; c.lineWidth = 2; c.beginPath(); c.moveTo(...th0); c.lineTo(...th1); c.stroke();
      if (a.mini) return; D.text(c, 'throat = 0.707 s', th1[0] + 8, th1[1] - 4, P.bad, 12);
      const Ptr = .707 * s * S.l * S.st, Ppar = .707 * s * S.l * S.tau;
      a.out(`<span>Throat thickness = 0.707s = <b>${(.707 * s).toFixed(2)} mm</b></span><span>Single transverse fillet: P = 0.707·s·l·σt = <b>${f0(Ptr)} N</b> (double: ${f0(2 * Ptr)} N)</span><span>Parallel fillet (double): P = 1.414·s·l·τ = <b>${f0(2 * Ppar)} N</b></span><span>Butt weld: P = t·l·σt = <b>${f0(S.t * S.l * S.st)} N</b></span>`);
    } else {
      const T = D.view(a.W, a.H, [-60, -80, 60, 80], a.mini ? 6 : 18, a.mini ? null : { x: 0, y: 0, w: a.W * .55, h: a.H }), dd = S.d, dc = .84 * dd, str = Math.sin(a.time * 2.5) * 1.5;
      c.fillStyle = P.surf2; [[-50, 10, 100, 25], [-50, -35, 100, 25]].forEach(([x, y, w, h]) => { const q = T([x, y + h]), q2 = T([x + w, y]); c.fillRect(q[0], q[1], q2[0] - q[0], q2[1] - q[1]); c.strokeStyle = P.fg; c.strokeRect(q[0], q[1], q2[0] - q[0], q2[1] - q[1]); });
      const sh = T([-dd / 2, 50 + str]), sh2 = T([dd / 2, -50 - str]); c.fillStyle = P.acc; c.globalAlpha = .8; c.fillRect(sh[0], sh[1], sh2[0] - sh[0], sh2[1] - sh[1]); c.globalAlpha = 1;
      const hd = T([-dd, 60 + str]), hd2 = T([dd, 48 + str]); c.fillStyle = P.fg; c.fillRect(hd[0], hd[1], hd2[0] - hd[0], hd2[1] - hd[1]); const nt = T([-dd, -48 - str]), nt2 = T([dd, -60 - str]); c.fillRect(nt[0], nt[1], nt2[0] - nt[0], nt2[1] - nt[1]);
      if (a.mini) return; const Pb = Math.PI / 4 * dc ** 2 * S.st;
      a.out(`<span>Core diameter d<sub>c</sub> ≈ 0.84d = <b>${dc.toFixed(2)} mm</b></span><span>Safe tensile load P = (π/4)d<sub>c</sub>²σt = <b>${f0(Pb)} N</b></span><span>Initial tension from tightening: P<sub>i</sub> = 2840d N (d in mm) = <b>${f0(2840 * dd)} N</b></span>`);
    }
  };
} });

/* ================= THIN PRESSURE VESSEL ================= */
def('vessel', { t: 'Stresses in thin pressure vessels', s: 'Hoop stress is twice the longitudinal stress', tags: ['ie'], ar: .5, init(a) {
  a.slider('p', 'Internal pressure p (MPa)', .5, 10, .1, 2); a.slider('d', 'Diameter d (mm)', 200, 2000, 10, 800); a.slider('t', 'Wall thickness t (mm)', 4, 40, 1, 10);
  return () => {
    const S = a.st, c = a.ctx, P = a.pal(), sh = S.p * S.d / (2 * S.t), sl = S.p * S.d / (4 * S.t), pulse = 1 + .03 * Math.sin(a.time * 3);
    const T = D.view(a.W, a.H, [-1.4, -1, 2.6, 1], a.mini ? 6 : 18, a.mini ? null : { x: 0, y: 0, w: a.W * .7, h: a.H });
    const q = T([0, 0]), R = .7 * T.s * pulse, Lw = 1.6 * T.s, th = Math.max(3, S.t / S.d * 40);
    c.fillStyle = P.surf2; c.strokeStyle = P.fg; c.lineWidth = th; c.beginPath(); c.ellipse(q[0], q[1], R * .32, R, 0, 0, TAU); c.stroke();
    c.lineWidth = th; c.beginPath(); c.moveTo(q[0], q[1] - R); c.lineTo(q[0] + Lw, q[1] - R); c.moveTo(q[0], q[1] + R); c.lineTo(q[0] + Lw, q[1] + R); c.stroke();
    c.lineWidth = th; c.beginPath(); c.ellipse(q[0] + Lw, q[1], R * .32, R, 0, -Math.PI / 2, Math.PI / 2); c.stroke();
    for (let i = 0; i < 8; i++) { const t = i * TAU / 8; D.arrow(c, q[0] + Math.cos(t) * R * .12, q[1] + Math.sin(t) * R * .4, q[0] + Math.cos(t) * R * .28, q[1] + Math.sin(t) * R * .85, P.bad, 1.5, 6); }
    const k = Math.min(60, sh / 3), hx = q[0] + Lw * .55; D.arrow(c, hx, q[1] - R - 6, hx, q[1] - R - 6 - k, P.acc, 2.5); D.arrow(c, hx, q[1] + R + 6, hx, q[1] + R + 6 + k, P.acc, 2.5);
    D.arrow(c, q[0] + Lw + R * .36, q[1], q[0] + Lw + R * .36 + k / 2, q[1], P.vio, 2.5);
    if (a.mini) return;
    D.text(c, 'σh (hoop)', hx + 8, q[1] - R - 6 - k, P.acc, 12); D.text(c, 'σl', q[0] + Lw + R * .36 + k / 2 + 6, q[1] - 10, P.vio, 12);
    a.out(`<span>Hoop σ<sub>h</sub> = pd/2t = <b>${sh.toFixed(1)} MPa</b></span><span>Longitudinal σ<sub>l</sub> = pd/4t = <b>${sl.toFixed(1)} MPa</b></span><span>Thin sphere: σ = pd/4t</span><span>${S.t <= S.d / 20 ? 'Thin-wall formulas are valid (t ≤ d/20)' : '<b style="color:var(--bad)">t > d/20: use thick-cylinder (Lamé) theory</b>'}</span>`);
  };
} });
})();
