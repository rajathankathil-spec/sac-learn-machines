/* Animation engine: registry, mounting, drawing helpers */
(() => {
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const AN = {};
let PAL = null;
const cssv = n => getComputedStyle(document.body).getPropertyValue(n).trim();
function pal() {
  if (!PAL) PAL = { fg: cssv('--fg'), mu: cssv('--muted'), sub: cssv('--subtle'), acc: cssv('--accent'), line: cssv('--line'), bg: cssv('--elevated'), surf: cssv('--surface'), surf2: cssv('--surface-2'), accSoft: cssv('--accent-soft'), good: cssv('--good'), bad: cssv('--bad'), warn: cssv('--warn'), vio: cssv('--violet'), mono: '"JetBrains Mono",monospace', font: 'Geist,system-ui,sans-serif' };
  return PAL;
}
window.addEventListener('themechange', () => { PAL = null; });

/* ---------- geometry ---------- */
const G = {
  TAU, D2R,
  cc(p, r1, q, r2, s = 1) { // circle-circle intersection
    const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy);
    if (d === 0 || d > r1 + r2 + 1e-9 || d < Math.abs(r1 - r2) - 1e-9) return null;
    const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
    const mx = p[0] + a * dx / d, my = p[1] + a * dy / d;
    return [mx - s * h * dy / d, my + s * h * dx / d];
  },
  add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
  mul: (a, k) => [a[0] * k, a[1] * k], len: a => Math.hypot(a[0], a[1]),
  pol: (r, t) => [r * Math.cos(t), r * Math.sin(t)], perp: a => [-a[1], a[0]],
  rot: (p, t) => [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t)],
  lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
  ang: a => Math.atan2(a[1], a[0]),
  lineX(p1, p2, p3, p4) { // intersection of line p1p2 and p3p4
    const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
    if (Math.abs(d) < 1e-9) return null;
    const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0];
    return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d];
  },
  solve2(a, b, c, d, e, f) { const det = a * d - b * c; if (Math.abs(det) < 1e-12) return null; return [(e * d - b * f) / det, (a * f - e * c) / det]; },
  solve3(M, v) { // gaussian elimination 3x3
    const A = M.map((r, i) => [...r, v[i]]);
    for (let i = 0; i < 3; i++) { let p = i; for (let k = i + 1; k < 3; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; [A[i], A[p]] = [A[p], A[i]]; if (Math.abs(A[i][i]) < 1e-12) return null; for (let k = 0; k < 3; k++) if (k !== i) { const f = A[k][i] / A[i][i]; for (let j = i; j < 4; j++) A[k][j] -= f * A[i][j]; } }
    return [A[0][3] / A[0][0], A[1][3] / A[1][1], A[2][3] / A[2][2]];
  },
  ease: t => 1 - Math.pow(1 - t, 3), clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
  fmt: (v, n = 2) => (Math.abs(v) >= 1e4 || (Math.abs(v) < 1e-3 && v !== 0)) ? v.toExponential(2) : (+v.toFixed(n)).toString(),
};

/* ---------- drawing ---------- */
function view(W, H, b, pad = 16, region) {
  const R = region || { x: 0, y: 0, w: W, h: H };
  const s = Math.min((R.w - 2 * pad) / (b[2] - b[0]), (R.h - 2 * pad) / (b[3] - b[1]));
  const ox = R.x + R.w / 2 - s * (b[0] + b[2]) / 2, oy = R.y + R.h / 2 + s * (b[1] + b[3]) / 2;
  const T = p => [ox + s * p[0], oy - s * p[1]];
  T.s = s; T.inv = q => [(q[0] - ox) / s, (oy - q[1]) / s];
  return T;
}
const D = {
  view,
  link(c, T, p, q, col, w = 7, alpha = 1) { const a = T(p), b = T(q); c.save(); c.globalAlpha = alpha; c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.restore(); },
  pin(c, T, p, col, r = 4.5) { const a = T(p), P = pal(); c.beginPath(); c.arc(a[0], a[1], r, 0, TAU); c.fillStyle = P.bg; c.fill(); c.lineWidth = 2; c.strokeStyle = col || P.fg; c.stroke(); },
  dot(c, x, y, r, col) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); },
  ground(c, T, p, size = 14) {
    const a = T(p), P = pal(); c.save(); c.strokeStyle = P.mu; c.fillStyle = P.surf2; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] - size * .7, a[1] + size); c.lineTo(a[0] + size * .7, a[1] + size); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); for (let i = -1; i <= 1; i += .5) { c.moveTo(a[0] + i * size, a[1] + size); c.lineTo(a[0] + i * size - 5, a[1] + size + 6); } c.stroke(); c.restore();
  },
  hatchLine(c, x1, y1, x2, y2) { const P = pal(); c.save(); c.strokeStyle = P.mu; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); const n = Math.hypot(x2 - x1, y2 - y1) / 9; for (let i = 0; i <= n; i++) { const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n; c.moveTo(x, y); c.lineTo(x - 5, y + 6); } c.stroke(); c.restore(); },
  block(c, T, p, w, h, ang, col) { const a = T(p), P = pal(); c.save(); c.translate(a[0], a[1]); c.rotate(-ang); c.fillStyle = P.bg; c.strokeStyle = col; c.lineWidth = 2; D.rrect(c, -w / 2, -h / 2, w, h, 4); c.fill(); c.stroke(); c.restore(); },
  rrect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); },
  arrow(c, x1, y1, x2, y2, col, w = 2, hs = 8) {
    const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return;
    c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(a) * hs * .6, y2 - Math.sin(a) * hs * .6); c.stroke();
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - hs * Math.cos(a - .42), y2 - hs * Math.sin(a - .42)); c.lineTo(x2 - hs * Math.cos(a + .42), y2 - hs * Math.sin(a + .42)); c.closePath(); c.fill(); c.restore();
  },
  text(c, s, x, y, col, size = 12, align = 'left', base = 'middle', mono) { const P = pal(); c.fillStyle = col || P.mu; c.font = `${size}px ${mono ? P.mono : P.font}`; c.textAlign = align; c.textBaseline = base; c.fillText(s, x, y); },
  path(c, T, pts, col, w = 1.6, dash, close) { if (!pts.length) return; c.save(); c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => { const a = T(p); i ? c.lineTo(a[0], a[1]) : c.moveTo(a[0], a[1]); }); if (close) c.closePath(); c.stroke(); c.restore(); },
  circle(c, T, p, r, col, w = 1.2, dash, fill) { const a = T(p); c.save(); c.beginPath(); c.arc(a[0], a[1], r * T.s, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.stroke(); c.restore(); },
  /* plot: rect {x,y,w,h}; series [{ys, xs?, col, w, dash}] ; opt {xr:[a,b], yr:[a,b], mark:x, xl, yl, title, zero} */
  plot(c, R, series, o = {}) {
    const P = pal(); let xr = o.xr, yr = o.yr;
    if (!yr) { let lo = Infinity, hi = -Infinity; series.forEach(s => s.ys.forEach(v => { if (isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } })); if (lo === hi) { lo -= 1; hi += 1; } const pd = (hi - lo) * .12; yr = [lo - pd, hi + pd]; }
    const X = x => R.x + (x - xr[0]) / (xr[1] - xr[0]) * R.w, Y = y => R.y + R.h - (y - yr[0]) / (yr[1] - yr[0]) * R.h;
    c.save(); c.strokeStyle = P.line; c.lineWidth = 1; c.strokeRect(R.x + .5, R.y + .5, R.w, R.h);
    if (yr[0] < 0 && yr[1] > 0) { c.beginPath(); c.moveTo(R.x, Y(0)); c.lineTo(R.x + R.w, Y(0)); c.stroke(); }
    (o.vlines || []).forEach(v => { c.setLineDash([3, 4]); c.beginPath(); c.moveTo(X(v), R.y); c.lineTo(X(v), R.y + R.h); c.stroke(); c.setLineDash([]); });
    c.beginPath(); c.rect(R.x, R.y, R.w, R.h); c.clip();
    series.forEach(s => { const n = s.ys.length; c.strokeStyle = s.col || P.acc; c.lineWidth = s.w || 1.8; c.setLineDash(s.dash || []); c.beginPath(); let pen = false; for (let i = 0; i < n; i++) { const x = s.xs ? s.xs[i] : xr[0] + (xr[1] - xr[0]) * i / (n - 1), y = s.ys[i]; if (!isFinite(y)) { pen = false; continue; } pen ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y)); pen = true; } c.stroke(); });
    c.restore();
    if (o.mark != null) { c.save(); c.strokeStyle = P.fg; c.globalAlpha = .5; c.setLineDash([2, 3]); c.beginPath(); c.moveTo(X(o.mark), R.y); c.lineTo(X(o.mark), R.y + R.h); c.stroke(); c.restore(); series.forEach(s => { if (s.noDot) return; const n = s.ys.length; const i = Math.round((o.mark - xr[0]) / (xr[1] - xr[0]) * (n - 1)); if (!s.xs && isFinite(s.ys[i])) D.dot(c, X(o.mark), Y(s.ys[i]), 3.5, s.col || P.acc); }); }
    if (o.title) D.text(c, o.title, R.x + 6, R.y + 10, P.mu, 11);
    if (o.xl) D.text(c, o.xl, R.x + R.w - 4, R.y + R.h - 8, P.sub, 10, 'right');
    (o.pts || []).forEach(p => D.dot(c, X(p[0]), Y(p[1]), p[2] || 4, p[3] || P.fg));
    return { X, Y };
  },
};

/* ---------- gears ---------- */
const gearCache = {};
function gearPath(z, m, phi = 20 * D2R) {
  const key = z + '_' + m + '_' + phi; if (gearCache[key]) return gearCache[key];
  const r = z * m / 2, rb = r * Math.cos(phi), ra = r + m, rf = r - 1.25 * m;
  const inv = a => Math.tan(a) - a, half = Math.PI / (2 * z) + inv(phi), N = 7, pts = [];
  const rs = Math.max(rb, rf), side = [];
  for (let i = 0; i <= N; i++) { const rho = rs + (ra - rs) * i / N, a = Math.acos(Math.min(1, rb / rho)); side.push([rho, Math.max(.004, half - inv(a))]); }
  for (let k = 0; k < z; k++) {
    const c = k * TAU / z;
    pts.push(G.pol(rf, c - Math.PI / z), G.pol(rf, c - side[0][1]));
    side.forEach(([rho, psi]) => pts.push(G.pol(rho, c - psi)));
    for (let i = N; i >= 0; i--) pts.push(G.pol(side[i][0], c + side[i][1]));
    pts.push(G.pol(rf, c + side[0][1]));
  }
  return (gearCache[key] = pts);
}
function drawGear(c, T, ctr, z, m, ang, col, fill, opt = {}) {
  const P = pal(), pts = gearPath(z, m, opt.phi), a = T(ctr), s = T.s;
  c.save(); c.translate(a[0], a[1]); c.rotate(-ang); c.beginPath();
  pts.forEach((p, i) => i ? c.lineTo(p[0] * s, -p[1] * s) : c.moveTo(p[0] * s, -p[1] * s)); c.closePath();
  c.fillStyle = fill || P.bg; c.fill(); c.strokeStyle = col; c.lineWidth = opt.w || 1.6; c.stroke();
  const r = z * m / 2 * s;
  if (opt.pitch !== false) { c.setLineDash([4, 4]); c.globalAlpha = .45; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); c.globalAlpha = 1; c.setLineDash([]); }
  c.beginPath(); c.arc(0, 0, Math.max(4, r * .18), 0, TAU); c.fillStyle = P.surf; c.fill(); c.stroke();
  c.beginPath(); c.moveTo(0, 0); c.lineTo(r * .55, 0); c.stroke();
  c.restore();
}
/* orientation of a gear meshing with a previous gear: prev centre, angle, z ; new centre, z */
function meshAngle(c1, th1, z1, c2, z2) {
  const b = Math.atan2(c2[1] - c1[1], c2[0] - c1[0]), p1 = TAU / z1, p2 = TAU / z2;
  let f = ((b - th1) / p1) % 1; if (f < 0) f += 1;
  return b + Math.PI - p2 * (0.5 - f);
}

/* ---------- mount ---------- */
const live = new Set();
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function mount(host, id, opt = {}) {
  const d = AN[id]; if (!d) { host.innerHTML = '<p class="muted">Animation not found.</p>'; return; }
  const mini = !!opt.mini; host.innerHTML = '';
  let root = host, ctrlEl, outEl, ppBtn;
  if (!mini) {
    root = el('div', 'anim');
    root.innerHTML = `<div class="ah"><div><h3>${d.t}</h3><p>${d.s || ''}</p></div><div style="display:flex;gap:6px"><button class="btn sm" data-rs title="Restart">↺</button><button class="btn sm" data-pp>Pause</button></div></div><div class="cv"></div><div class="ctrls"></div><div class="out"></div>`;
    host.appendChild(root); ctrlEl = root.querySelector('.ctrls'); outEl = root.querySelector('.out'); ppBtn = root.querySelector('[data-pp]');
  }
  const cvh = mini ? host : root.querySelector('.cv');
  const cv = document.createElement('canvas'); cvh.appendChild(cv); const ctx = cv.getContext('2d');
  const st = {};
  const api = {
    ctx, mini, st, W: 0, H: 0, time: 0, playing: true, lab: !!opt.lab,
    slider(k, label, min, max, step, val, fmt = v => v) {
      st[k] = val; if (mini) return;
      const w = el('label', 'ctl', `<span class="r"><span>${label}</span><b>${fmt(val)}</b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${label}">`);
      const inp = w.querySelector('input'), b = w.querySelector('b');
      inp.addEventListener('input', () => { st[k] = +inp.value; b.textContent = fmt(st[k]); api.changed = true; });
      ctrlEl.appendChild(w);
    },
    seg(k, opts, val, label) {
      st[k] = val; if (mini) return;
      const w = el('div', '', label ? `<div style="font-size:13px;color:var(--muted);margin-bottom:4px">${label}</div>` : ''); const sg = el('div', 'seg');
      opts.forEach(([v, t]) => { const b = el('button', v === val ? 'on' : '', t); b.type = 'button'; b.onclick = () => { st[k] = v; sg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); api.changed = true; }; sg.appendChild(b); });
      w.appendChild(sg); ctrlEl.appendChild(w);
    },
    button(label, fn) { if (mini) return; const b = el('button', 'btn sm', label); b.type = 'button'; b.onclick = () => { fn(); api.changed = true; }; ctrlEl.appendChild(b); },
    out(html) { if (!mini && outEl && outEl._h !== html) { outEl.innerHTML = html; outEl._h = html; } },
    pal,
  };
  function size() {
    const r = cvh.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(200, r.width);
    const h = mini ? Math.max(120, r.height) : Math.round(G.clamp(w * (d.ar || .55) * (opt.lab ? 1.15 : 1), 280, opt.lab ? 640 : 560));
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.height = h + 'px'; cv.style.width = '100%';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); api.W = w; api.H = h; api.changed = true;
  }
  size();
  const draw = d.init(api);
  let vis = true, raf = 0, last = performance.now();
  const inst = { stop() { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); live.delete(inst); }, host, api };
  function frame(now) {
    if (!cv.isConnected) { inst.stop(); return; }
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (vis) {
      if (api.playing) api.time += dt;
      ctx.clearRect(0, 0, api.W, api.H);
      try { draw(dt); } catch (e) { console.error(id, e); }
      api.changed = false;
    }
    raf = requestAnimationFrame(frame);
  }
  const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; last = performance.now(); }, { rootMargin: '80px' }); io.observe(cv);
  const ro = new ResizeObserver(() => size()); ro.observe(cvh);
  if (ppBtn) ppBtn.onclick = () => { api.playing = !api.playing; ppBtn.textContent = api.playing ? 'Pause' : 'Play'; };
  if (!mini) root.querySelector('[data-rs]').onclick = () => { api.time = 0; api.changed = true; };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches && mini) api.playing = false;
  live.add(inst); raf = requestAnimationFrame(frame);
  return inst;
}
function stopAll() { live.forEach(i => i.stop()); }

window.ANIM = { AN, def: (id, o) => (AN[id] = o), mount, stopAll, G, D, gearPath, drawGear, meshAngle, pal };
})();
