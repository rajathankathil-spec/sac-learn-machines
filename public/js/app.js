/* SAC LEARN · Machines — router, shell and pages */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const SUBJ = window.SUBJECTS, { G, D } = window.ANIM;
const app = $('#app');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k, d) { try { const v = localStorage.getItem('sacm:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem('sacm:' + k, JSON.stringify(v)); } catch { } } };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- icons (lucide) ---------- */
const IC = {
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  flag: '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  wa: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.5-2-1.5-2.5-2.5l.8-1-1-2z"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  slides: '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
  net: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  checks: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  cap: '<path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  clap: '<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  flask: '<path d="M10 2v7.53a2 2 0 0 1-.21.9L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.07-10.13A2 2 0 0 1 14 9.53V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
  sigma: '<path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
  right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', left: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  swap: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  shuffle: '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/>',
  check: '<path d="M20 6 9 17l-5-5"/>', play: '<path d="M6 3l14 9-14 9V3z"/>',
  insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
  yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>', globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  cog: '<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M12 2v2M12 22v-2M17 3.34l-1 1.73M8 19.93l-1 1.73M20.66 7l-1.73 1M3.34 17l1.73-1M22 12h-2M2 12h2M20.66 17l-1.73-1M3.34 7l1.73 1M17 20.66l-1-1.73M8 4.07 7 2.34"/>',
};
const ic = (n, w = 18) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ''}</svg>`;

/* ---------- theme ---------- */
const root = document.documentElement;
function setTheme(t) { root.dataset.theme = t; store.set('theme', t); window.dispatchEvent(new Event('themechange')); $$('[data-theme-btn]').forEach(b => { b.innerHTML = ic(t === 'dark' ? 'sun' : 'moon'); b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); }); }
setTheme(store.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
function setSubject(id) { if (root.dataset.subject !== id) { if (id) root.dataset.subject = id; else delete root.dataset.subject; window.dispatchEvent(new Event('themechange')); } if (id) store.set('last', id); }

/* ---------- helpers ---------- */
function tex(el) { if (window.renderMathInElement) try { renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); } catch (e) { } }
window.addEventListener('load', () => tex(app));
function reveal(el) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('[data-reveal]', el).forEach((n, i) => { n.style.transitionDelay = (n.dataset.reveal || 0) + 'ms'; io.observe(n); }); }
function toast(msg) { let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1800); }
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const topicsOf = s => s.modules.flatMap(m => m.topics.map(t => ({ ...t, m: m.n, mt: m.title })));
const animsOf = s => Object.entries(window.ANIM.AN).filter(([, d]) => d.tags.includes(s.id)).map(([id, d]) => ({ id, ...d }));
const counts = s => ({ topics: topicsOf(s).length, anims: animsOf(s).length, flash: s.flash.length, quiz: s.quiz.length, ex: topicsOf(s).reduce((n, t) => n + (t.ex || []).length, 0) + s.exam.b.length });
const doneSet = s => new Set(store.get(s.id + ':done', []));
const modPct = (s, m) => { const d = doneSet(s); return Math.round(100 * m.topics.filter(t => d.has(t.id)).length / m.topics.length); };

/* ---------- shell ---------- */
const NAV = [['', 'Modules', 'book'], ['slides', 'Slides', 'slides'], ['mindmap', 'Mind map', 'net'], ['flashcards', 'Flashcards', 'layers'], ['quiz', 'Quiz', 'checks'], ['exam', 'Exam prep', 'cap'], ['animations', 'Animations', 'clap'], ['lab', 'Mechanism Lab', 'flask'], ['formulas', 'Formulas', 'sigma'], ['about', 'About', 'info']];
function brand(s) { return `<a href="#/${s ? s.id : ''}" class="brand" aria-label="SAC LEARN home"><img class="ksu" src="assets/ksucet.webp" alt="KSU CET" width="50" height="36"><span class="div" aria-hidden="true"></span><img class="sac" src="assets/sac-logo.webp" alt="SAC LEARN logo" width="36" height="36"><span><span class="t1">SAC LEARN</span><span class="t2">${s ? s.name : 'An interactive learning platform'}</span></span></a>`; }
const SAC_URL = 'https://saclearn.ksucet.in/';
const backBtn = () => `<a class="btn sm back-sac" href="${SAC_URL}" title="Back to SAC Learn">${ic('back', 15)}<span class="back-txt">Back to SAC</span></a>`;
function header(s, active) {
  const links = NAV.map(([k, l, i], n) => `<a href="#/${s.id}${k ? '/' + k : ''}" class="navicon ${active === k ? 'on' : ''}" aria-label="${l}" data-label="${l}" style="--i:${n}">${ic(i)}<span class="navicon-label">${l}</span></a>`).join('');
  return `<header class="site-header"><div class="bar">${brand(s)}<nav class="nav" aria-label="Main">${links}</nav><div class="hdr-right">${backBtn()}<a class="btn sm" href="#/" data-switch>${ic('swap', 16)}<span class="switch-txt">Switch subject</span></a><button class="icon-btn" data-theme-btn></button><button class="icon-btn menu-btn" data-menu aria-label="Open menu">${ic('menu')}</button></div></div></header>
  <div class="drawer" id="drawer"><div class="scrim" data-close></div><div class="sheet" data-lenis-prevent><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><b style="font-weight:500">${s.name}</b><button class="icon-btn" data-close aria-label="Close menu">${ic('x')}</button></div>${NAV.map(([k, l, i]) => `<a href="#/${s.id}${k ? '/' + k : ''}" class="${active === k ? 'on' : ''}">${ic(i)}${l}</a>`).join('')}<a href="#/">${ic('swap')}Switch subject</a><a href="${SAC_URL}">${ic('back')}Back to SAC</a></div></div>`;
}
function footer() {
  return `<footer class="site"><div class="in"><div><b><span style="color:var(--accent)">©</span> 2026 SAC LEARN</b><span style="margin:0 8px;color:var(--subtle)">·</span>KSU CET Student Assist Cell</div><div class="foot-ics"><a class="foot-ic" href="https://www.instagram.com/ksu.cet/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">${ic('insta', 20)}</a><span class="foot-ic off" title="YouTube (link coming soon)" aria-label="YouTube (link coming soon)">${ic('yt', 20)}</span><span class="foot-ic off" title="Email (link coming soon)" aria-label="Email (link coming soon)">${ic('mail', 20)}</span></div><div>Developed by <b>Rajath A</b></div></div></footer>`;
}
function wire() {
  $$('[data-theme-btn]').forEach(b => { b.innerHTML = ic(root.dataset.theme === 'dark' ? 'sun' : 'moon'); b.onclick = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'); });
  const dr = $('#drawer'); if (dr) { $('[data-menu]').onclick = () => dr.classList.add('open'); $$('[data-close]', dr).forEach(x => x.onclick = () => dr.classList.remove('open')); $$('a', dr).forEach(a => a.addEventListener('click', () => dr.classList.remove('open'))); }
  let lastY = scrollY; const h = $('.site-header');
  window.onscroll = () => { if (!h) return; const y = scrollY; h.style.transform = y > lastY && y > 300 ? 'translateY(-100%)' : ''; lastY = y; };
}
function page(s, active, html) {
  ANIM.stopAll();
  app.innerHTML = header(s, active) + `<main id="main"><div class="page-in">${html}</div></main>` + footer();
  wire(); const m = $('#main'); tex(m); reveal(m);
  document.title = (active ? NAV.find(n => n[0] === active)?.[1] + ' · ' : '') + s.name + ' · SAC LEARN';
  return m;
}

/* ---------- router ---------- */
let prevKey = null, firstLoad = true, skipCurtain = false, navTok = 0;
const toTop = () => { if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true }); else scrollTo(0, 0); };
const INK = '#0b0b0d';
function curtain(color, cb) {
  const tok = ++navTok; $$('.curtain').forEach(n => n.remove());
  const c = document.createElement('div'); c.className = 'curtain';
  c.innerHTML = `<i class="p1" style="background:${INK}"></i><i class="p2" style="background:${color}"></i><img src="assets/sac-logo.webp" alt="" width="64" height="64">`;
  document.body.appendChild(c);
  const E = 'cubic-bezier(.77,0,.175,1)', p1 = c.querySelector('.p1'), p2 = c.querySelector('.p2'), lg = c.querySelector('img');
  const inn = [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }];
  p1.animate(inn, { duration: 420, easing: E, fill: 'forwards' });
  p2.animate(inn, { duration: 420, delay: 90, easing: E, fill: 'forwards' });
  lg.animate([{ opacity: 0, transform: 'scale(.6) rotate(-120deg)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 240, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
  setTimeout(() => {
    if (tok !== navTok) return; cb();
    requestAnimationFrame(() => {
      const out = [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }];
      p2.animate(out, { duration: 540, easing: E, fill: 'forwards' });
      const a = p1.animate(out, { duration: 540, delay: 90, easing: E, fill: 'forwards' });
      lg.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(1.4)' }], { duration: 260, fill: 'forwards' });
      a.onfinish = () => c.remove();
    });
  }, 660);
}
function intro() {
  const c = document.createElement('div'); c.className = 'curtain intro';
  c.innerHTML = `<i class="p1" style="background:${INK}"></i><img src="assets/sac-logo.webp" alt="" width="64" height="64">`;
  document.body.appendChild(c);
  const E = 'cubic-bezier(.77,0,.175,1)', lg = c.querySelector('img');
  lg.animate([{ opacity: 0, transform: 'scale(.6) rotate(-120deg)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
  lg.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(1.4)' }], { duration: 260, delay: 800, fill: 'forwards' });
  const a = c.querySelector('.p1').animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 700, delay: 850, easing: E, fill: 'forwards' });
  a.onfinish = () => c.remove();
}
function route() {
  const parts = (location.hash.slice(1) || '/').split('/').filter(Boolean);
  const key = parts.join('/'); if (key === prevKey) return; prevKey = key;
  const s = parts.length ? SUBJ[parts[0]] : null;
  if (parts.length && !s) { location.hash = '#/'; return; }
  const go = () => {
    toTop();
    if (!s) { setSubject(null); return landing(); }
    setSubject(s.id); const v = parts[1] || '';
    ({ '': home, topic: topicPage, animations: animsPage, lab: labPage, slides: slidesPage, mindmap: mindPage, flashcards: flashPage, quiz: quizPage, exam: examPage, formulas: formulaPage, about: aboutPage }[v] || home)(s, parts.slice(2));
  };
  if (firstLoad) { firstLoad = false; go(); if (!RM) intro(); return; }
  if (RM || skipCurtain) { skipCurtain = false; go(); return; }
  curtain(s ? s.color : INK, go);
}
window.addEventListener('hashchange', route);

/* =============== LANDING / PICKER =============== */
function landing() {
  ANIM.stopAll(); document.title = 'SAC LEARN · Machines · S4';
  const word = (w, d0) => [...w].map((ch, i) => `<span class="ch" style="animation-delay:${d0 + i * 40}ms">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
  app.innerHTML = `<section class="landing"><canvas class="bp" aria-hidden="true"></canvas>
  <div class="top">${brand(null)}<div class="hdr-right">${backBtn()}<button class="icon-btn" data-theme-btn></button></div></div>
  <div class="center"><span class="chip">B.Tech 2024 · S4 · KTU</span>
  <h1 aria-label="Machines in motion">${word('Machines', 150)}<br><em>${word('in motion', 520)}</em></h1>
  <p class="lede fade-up" style="animation-delay:.9s">Notes, live mechanisms, a design lab, flashcards, quizzes and exam practice. Pick your branch to begin.</p>
  <div class="pick">${['ie', 'me'].map((k, i) => { const s = SUBJ[k]; return `<a href="#/${k}" class="pick-card" data-pick="${k}" style="--pc:${s.color};animation-delay:${1.05 + i * .12}s"><span class="ico" data-ico="${k}"></span><span><span class="br">${s.branch}</span><span class="nm" style="display:block">${s.name}</span><span class="cd"><span class="mono">${s.code}</span>·<span>4 modules</span>·<span>${counts(s).anims} animations</span></span></span><span class="go">${ic('right', 16)}</span></a>`; }).join('')}</div></div>
  <p class="foot-note">KSU CET Student Assist Cell</p></section>` + footer();
  wire(); blueprint($('.landing canvas'));
  ANIM.mount($('[data-ico=ie]'), 'gearmesh', { mini: true }); ANIM.mount($('[data-ico=me]'), 'fourbar', { mini: true });
  $$('[data-pick]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); zoomInto(a.dataset.pick, a.querySelector('.ico')); }));
}
function blueprint(cv) {
  const ctx = cv.getContext('2d'); let W, H, t0 = performance.now(), mx = 0, my = 0;
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size); cv.parentElement.addEventListener('pointermove', e => { mx = e.clientX / W - .5; my = e.clientY / H - .5; });
  const step = now => {
    if (!cv.isConnected) return; const t = (now - t0) / 1000, P = ANIM.pal(); ctx.clearRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = .5; ctx.strokeStyle = P.line; ctx.lineWidth = 1; const gs = 40; ctx.beginPath(); for (let x = (mx * 8) % gs; x < W; x += gs) { ctx.moveTo(x, 0); ctx.lineTo(x, H); } for (let y = (my * 8) % gs; y < H; y += gs) { ctx.moveTo(0, y); ctx.lineTo(W, y); } ctx.stroke(); ctx.restore();
    const sc = Math.min(W, H) / 900, sp = RM ? 0 : .25;
    const T = p => [W * .86 + mx * -18 + p[0] * sc * 4, H * .78 + my * -18 - p[1] * sc * 4]; T.s = sc * 4;
    ctx.globalAlpha = .55; const a1 = t * sp, c2 = [(30 + 18) * 3 / 2, 0], a2 = ANIM.meshAngle([0, 0], a1, 30, c2, 18), c3 = G.add(c2, G.pol((18 + 24) * 3 / 2, 1.1)), a3 = ANIM.meshAngle(c2, a2, 18, c3, 24);
    ANIM.drawGear(ctx, T, [0, 0], 30, 3, a1, P.sub, 'transparent', { w: 1 }); ANIM.drawGear(ctx, T, c2, 18, 3, a2, P.sub, 'transparent', { w: 1 }); ANIM.drawGear(ctx, T, c3, 24, 3, a3, P.acc, 'transparent', { w: 1.2 });
    const T2 = p => [W * .1 + mx * 14 + p[0] * sc * 2.6, H * .3 + my * 14 - p[1] * sc * 2.6]; T2.s = sc * 2.6;
    const th = t * sp * 2.2, A = G.pol(30, th), B = G.cc(A, 90, [100, 0], 70, 1);
    if (B) { [[[0, 0], A], [A, B], [[100, 0], B], [[-14, 0], [114, 0]]].forEach(([p, q]) => { const a = T2(p), b = T2(q); ctx.strokeStyle = P.sub; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); }); [[0, 0], [100, 0], A, B].forEach(p => { const a = T2(p); ctx.beginPath(); ctx.arc(a[0], a[1], 4, 0, G.TAU); ctx.strokeStyle = P.acc; ctx.stroke(); }); ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.arc(...T2([0, 0]), 30 * T2.s, 0, G.TAU); ctx.stroke(); ctx.setLineDash([]); }
    ctx.globalAlpha = 1; requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function zoomInto(id, from) {
  const s = SUBJ[id];
  if (RM) { location.hash = '#/' + id; return; }
  const r = from.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, R = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
  const pts = ANIM.gearPath(14, 1), k = 30 / 8; const d = 'M' + pts.map(p => (p[0] * k).toFixed(2) + ' ' + (-p[1] * k).toFixed(2)).join('L') + 'Z';
  const ov = document.createElement('div'); ov.className = 'zoom-ov';
  ov.innerHTML = `<div class="zf" style="position:absolute;inset:0;background:${s.color}"></div><svg width="1" height="1" style="left:${cx}px;top:${cy}px"><g class="zg"><path d="${d}" fill="none" stroke="#fff" stroke-width="1.2" vector-effect="non-scaling-stroke"/><circle r="6" fill="none" stroke="#fff" stroke-width="1.2" vector-effect="non-scaling-stroke"/></g></svg>`;
  document.body.appendChild(ov);
  const fill = ov.querySelector('.zf'), g = ov.querySelector('.zg');
  fill.animate([{ clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(${R}px at ${cx}px ${cy}px)` }], { duration: 720, easing: 'cubic-bezier(.77,0,.175,1)', fill: 'forwards' });
  g.animate([{ transform: 'scale(1) rotate(0deg)', opacity: 1 }, { transform: `scale(${R / 14}) rotate(200deg)`, opacity: .9, offset: .75 }, { transform: `scale(${R / 6}) rotate(260deg)`, opacity: 0 }], { duration: 1250, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' });
  setTimeout(() => { skipCurtain = true; location.hash = '#/' + id; requestAnimationFrame(() => { const a = ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, delay: 120, easing: 'ease-out', fill: 'forwards' }); a.onfinish = () => ov.remove(); }); }, 760);
}

/* =============== SUBJECT HOME =============== */
function home(s) {
  const n = counts(s);
  const html = `<div class="wrap">
  <section class="hero"><div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip">${s.code}</span><span class="chip">B.Tech 2024 · S4</span><span class="chip">4 credits</span><span class="chip ghost">${s.branch}</span></div>
    <h1>${s.title}</h1>
    <p class="lede">${s.lede}</p>
    <div class="ctas"><a class="btn primary" href="#/${s.id}/topic/${s.modules[0].topics[0].id}">Start Module 1 ${ic('right', 16)}</a><a class="btn" href="#/${s.id}/lab">${ic('flask', 16)} Open Mechanism Lab</a></div>
  </div>
  <div class="live" data-reveal><div class="hd"><span><span class="dot"></span><span class="subtle" style="font-size:13px">Live</span>&nbsp; ${s.hero.title}</span><a class="btn sm" href="#/${s.id}/animations/${s.hero.anim}">Full view ${ic('right', 14)}</a></div><div class="hero-cv" style="height:300px"></div>
  <label class="ctl" style="max-width:none;margin-top:8px"><span class="r"><span>${s.hero.label}</span><b data-hv></b></span><input type="range" data-hr min="${s.hero.min}" max="${s.hero.max}" step="1" value="${s.hero.val}" aria-label="${s.hero.label}"></label><div class="mono subtle" style="font-size:13px;margin-top:6px" data-hn></div></div>
  </section>
  <div class="stats">${[[4, 'Modules'], [n.topics, 'Topics'], [n.anims, 'Animations'], [n.flash, 'Flashcards'], [n.quiz, 'Quiz questions'], [n.ex, 'Worked examples']].map(([v, l], i) => `<div data-reveal="${i * 60}"><b data-count="${v}">0</b><span>${l}</span></div>`).join('')}</div>
  <section class="story" id="story"><div class="stage"><div><span class="label">Scroll to build it</span><h2>${s.storyHead}</h2><p class="step-txt"></p><div class="bar"><i></i></div></div><canvas aria-label="A mechanism assembling as you scroll" role="img"></canvas></div></section>
  <div class="sec-head"><div><span class="label">Syllabus</span><h2>Four modules, one idea each</h2></div><a class="btn sm" href="#/${s.id}/mindmap">${ic('net', 16)} See the mind map</a></div>
  <div class="mods">${s.modules.map((m, i) => `<article class="mod" data-reveal="${i * 70}"><div style="display:flex;justify-content:space-between;align-items:start"><span class="n">0${m.n}</span><span class="chip ghost">${m.hours} contact hours</span></div><h3>${m.title}</h3><p class="muted" style="margin:0;font-size:14.5px">${m.sum}</p><ul class="tp">${m.topics.map(t => `<li><a href="#/${s.id}/topic/${t.id}"><span>${t.title}</span><small>${(t.anims || []).map(a => window.ANIM.AN[a]?.t).filter(Boolean).slice(0, 2).join(', ')}</small></a></li>`).join('')}</ul><div class="foot"><div style="display:flex;align-items:center;gap:10px;flex:1"><div class="prog"><i style="width:${modPct(s, m)}%"></i></div><span class="subtle" style="font-size:13px">${modPct(s, m)}% done</span></div><a class="btn sm" href="#/${s.id}/slides/${m.n}">${ic('slides', 15)} Slides</a></div></article>`).join('')}</div>
  <div class="sec-head"><div><span class="label">Study modes</span><h2>Learn it eight different ways</h2></div></div>
  <div class="modes">
    <a class="mode big" href="#/${s.id}/animations" data-reveal><div class="mi">${ic('clap')}</div><h3>${n.anims} interactive animations</h3><p>${s.animBlurb}</p><div class="anlist">${animsOf(s).slice(0, 9).map(a => `<span class="chip ghost">${a.t}</span>`).join('')}<span class="chip">and ${Math.max(0, n.anims - 9)} more</span></div></a>
    ${[['lab', 'flask', 'Mechanism Lab', s.labBlurb], ['slides', 'slides', 'Slides', 'Revision decks for every module. Use the arrow keys to move.'], ['mindmap', 'net', 'Mind map', 'See how each module branches into topics and subtopics.'], ['flashcards', 'layers', 'Flashcards', `${n.flash} flip cards that track which ones you have mastered.`], ['quiz', 'checks', 'Quiz', `${n.quiz} questions with instant explanations and streaks.`], ['exam', 'cap', 'Exam prep', 'Part A and Part B practice with step-by-step solutions.'], ['formulas', 'sigma', 'Formula sheet', 'Every formula in the syllabus, grouped by module.']].map(([k, i, h, p], j) => `<a class="mode" href="#/${s.id}/${k}" data-reveal="${j * 50}"><div class="mi">${ic(i)}</div><h3>${h}</h3><p>${p}</p></a>`).join('')}
  </div>
  <div class="sec-head"><div><span class="label">Assessment</span><h2>How the course is marked</h2></div></div>
  <div class="exam-grid">
    <div class="card" data-reveal><span class="label">End semester exam</span><h4 style="margin-top:6px">40 marks · 2 hrs 30 min</h4><div class="kv"><span>Part A</span><b>8 × 2 = 16</b></div><p class="muted" style="font-size:14px;margin:6px 0">Two questions from each module. Answer all of them.</p><div class="kv"><span>Part B</span><b>4 × 6 = 24</b></div><p class="muted" style="font-size:14px;margin:6px 0 0">Two questions per module; answer one. Each can have up to three sub-divisions.</p></div>
    <div class="card" data-reveal="60"><span class="label">Continuous internal evaluation</span><h4 style="margin-top:6px">60 marks</h4>${[['Attendance', 5], ['Project', 30], ['Internal examination 1', 12.5], ['Internal examination 2', 12.5]].map(([a, b]) => `<div class="kv"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
    <div class="card" data-reveal="120"><span class="label">Course objectives</span><ol style="padding-left:18px;margin:10px 0 0;font-size:14.5px;color:var(--muted)">${s.objectives.map(o => `<li style="margin-bottom:6px">${o}</li>`).join('')}</ol><p class="subtle" style="font-size:13px;margin:10px 0 0">L:T:P:R ${s.ltpr} · Prerequisites: ${s.prereq} · ${s.books}</p></div>
  </div>
  <div class="sec-head"><div><span class="label">Project ideas</span><h2>Build something real</h2></div></div>
  <div class="modes">${s.projects.map((p, i) => `<div class="mode" data-reveal="${i * 50}"><div class="mi">${ic('cog')}</div><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join('')}</div>
  </div>`;
  const m = page(s, '', html);
  const inst = ANIM.mount($('.hero-cv', m), s.hero.anim, { mini: true }), hr = $('[data-hr]', m), hv = $('[data-hv]', m), hn = $('[data-hn]', m);
  const upd = () => { inst.api.st[s.hero.key] = +hr.value; hv.textContent = hr.value; hn.innerHTML = s.hero.note(+hr.value); };
  if (inst) { inst.api.st.sp = s.hero.sp || 1; hr.oninput = upd; upd(); }
  $$('[data-count]', m).forEach(b => { const v = +b.dataset.count; const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; io.disconnect(); const t0 = performance.now(); const f = t => { const u = Math.min(1, (t - t0) / 900); b.textContent = Math.round(v * G.ease(u)); if (u < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }); io.observe(b); });
  story($('#story', m), s);
}
function story(sec, s) {
  const cv = $('canvas', sec), ctx = cv.getContext('2d'), txt = $('.step-txt', sec), bar = $('.bar i', sec); let W, H, cur = -1, t0 = performance.now();
  const size = () => { const d = Math.min(2, devicePixelRatio || 1), r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  const ro = new ResizeObserver(size); ro.observe(cv); size();
  const L = { a: 30, b: 88, c: 62, d: 92 }, seg = (p, a, b) => G.clamp((p - a) / (b - a), 0, 1);
  const frame = now => {
    if (!cv.isConnected) { ro.disconnect(); return; }
    const r = sec.getBoundingClientRect(), p = RM ? 1 : G.clamp(-r.top / (r.height - innerHeight), 0, 1), P = ANIM.pal(), t = (now - t0) / 1000;
    bar.style.width = (p * 100) + '%'; const k = Math.min(5, Math.floor(p * 6)); if (k !== cur) { cur = k; txt.style.opacity = 0; setTimeout(() => { txt.textContent = s.story[k]; txt.style.opacity = 1; }, 150); }
    ctx.clearRect(0, 0, W, H); if (W < 10) return requestAnimationFrame(frame);
    const T = D.view(W, H, [-70, -70, 170, 130], 16);
    const rotP = seg(p, .56, .82), th = 1.1 + rotP * G.TAU * 1.5 + (p > .82 ? (t * .9) % G.TAU : 0), A = G.pol(L.a, th), B = G.cc(A, L.b, [L.d, 0], L.c, 1) || [L.d, L.c];
    const e0 = G.ease(seg(p, 0, .12)), e1 = G.ease(seg(p, .14, .26)), e2 = G.ease(seg(p, .28, .4)), e3 = G.ease(seg(p, .42, .54)), e5 = G.ease(seg(p, .84, .96));
    ctx.globalAlpha = e0; D.hatchLine(ctx, ...T([-30 * e0, -8]), ...T([L.d + 30 * e0, -8])); D.ground(ctx, T, [0, 0]); D.ground(ctx, T, [L.d, 0]); ctx.globalAlpha = 1;
    if (rotP > 0) { const pts = []; const n = Math.floor(rotP * 360); for (let i = 0; i <= n; i++) { const tt = 1.1 + i / 360 * G.TAU * 1.5, Aa = G.pol(L.a, tt), Bb = G.cc(Aa, L.b, [L.d, 0], L.c, 1); if (Bb) { const u = G.sub(Bb, Aa); pts.push(G.add(G.add(Aa, G.mul(u, .5)), G.mul(G.perp(u), .45))); } } D.path(ctx, T, pts, P.vio, 1.6, [4, 3]); }
    if (e1) D.link(ctx, T, [0, 0], G.lerp([0, 0], A, e1), P.acc, 8);
    if (e2) D.link(ctx, T, A, G.lerp(A, B, e2), P.fg, 7);
    if (e3) D.link(ctx, T, [L.d, 0], G.lerp([L.d, 0], B, e3), P.vio, 7);
    if (e2 >= 1) { const u = G.sub(B, A), Pc = G.add(G.add(A, G.mul(u, .5)), G.mul(G.perp(u), .45)); ctx.globalAlpha = .4; D.link(ctx, T, A, Pc, P.fg, 3); D.link(ctx, T, B, Pc, P.fg, 3); ctx.globalAlpha = 1; D.dot(ctx, ...T(Pc), 4, P.vio); }
    if (e5) { ctx.globalAlpha = e5; const cg = [-(16 + 10) * 2.6 / 2 * 1.0, -48], ag = th * 16 / 10 * -1; ANIM.drawGear(ctx, T, [0, 0], 20, 2.6, th, P.acc, 'transparent', { pitch: false }); const c2 = G.add([0, 0], G.pol((20 + 12) * 2.6 / 2, -2.3)); ANIM.drawGear(ctx, T, c2, 12, 2.6, ANIM.meshAngle([0, 0], th, 20, c2, 12), P.fg, P.bg, { pitch: false }); ctx.globalAlpha = 1; }
    [[0, 0], [L.d, 0]].forEach(q => { ctx.globalAlpha = e0; D.pin(ctx, T, q); }); ctx.globalAlpha = 1; if (e1 >= 1) D.pin(ctx, T, A); if (e3 >= 1 || e2 >= 1) D.pin(ctx, T, B);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/* =============== TOPIC PAGE =============== */
function sidebar(s, tid) {
  return `<aside class="side">${s.modules.map(m => { const d = doneSet(s); const open = m.topics.some(t => t.id === tid); return `<div class="m ${open ? 'open' : ''}"><button class="mh" type="button"><span class="num">${m.n}</span><span><span style="display:block;font-weight:500;line-height:1.35">${m.title}</span><small>${m.topics.length} topics · ${m.topics.filter(t => d.has(t.id)).length} done</small></span></button><div class="tl">${m.topics.map(t => `<a href="#/${s.id}/topic/${t.id}" class="${t.id === tid ? 'on' : ''} ${d.has(t.id) ? 'done' : ''}">${t.title}</a>`).join('')}</div></div>`; }).join('')}</aside>`;
}
function exampleHTML(e, i) { return `<div class="ex" data-ex><div class="q"><b>Example ${i + 1}.</b> ${e.q}</div><div class="steps">${e.steps.map((st, j) => `<div class="st">${st}</div>`).join('')}${e.ans ? `<div class="st ans">Answer: ${e.ans}</div>` : ''}</div><div class="ctl"><button class="btn sm" data-next>Show next step</button><button class="btn sm" data-all>Show all</button></div></div>`; }
function wireExamples(el) { $$('[data-ex]', el).forEach(ex => { const sts = $$('.st', ex); let k = 0; const nb = $('[data-next]', ex); const show = () => { sts[k++]?.classList.add('show'); tex(ex); if (k >= sts.length) nb.disabled = true; }; nb.onclick = show; $('[data-all]', ex).onclick = () => { while (k < sts.length) show(); }; }); }
function quizBlock(items, host, onDone) {
  let i = 0, score = 0, streak = 0, best = 0; const qs = items;
  const draw = () => {
    if (i >= qs.length) { host.innerHTML = `<div class="card" style="padding:28px;text-align:center"><div class="serif" style="font-size:54px;line-height:1">${score}/${qs.length}</div><p class="muted">Best streak: ${best}</p><button class="btn primary" data-again>Try again</button></div>`; $('[data-again]', host).onclick = () => { i = score = streak = 0; draw(); }; onDone && onDone(score); return; }
    const q = qs[i];
    host.innerHTML = `<div class="qbar"><span>Question ${i + 1} of ${qs.length}${q.m ? ` · Module ${q.m}` : ''}</span><span class="streak">${streak ? '🔥 ' + streak + ' in a row' : ''}</span></div><div class="qq">${q.q}</div><div>${q.o.map((o, j) => `<button class="opt" data-o="${j}"><span class="l">${'ABCD'[j]}</span><span>${o}</span></button>`).join('')}</div><div data-x></div>`;
    tex(host);
    $$('.opt', host).forEach(b => b.onclick = () => {
      const j = +b.dataset.o, ok = j === q.a; $$('.opt', host).forEach(x => x.disabled = true); b.classList.add(ok ? 'ok' : 'no'); $$('.opt', host)[q.a].classList.add('ok');
      if (ok) { score++; streak++; best = Math.max(best, streak); } else streak = 0;
      $('[data-x]', host).innerHTML = `<div class="expl"><b style="color:var(${ok ? '--good' : '--bad'})">${ok ? 'Correct.' : 'Not quite.'}</b> ${q.e || ''}</div><div style="margin-top:12px;text-align:right"><button class="btn primary" data-n>${i + 1 < qs.length ? 'Next question' : 'See score'} ${ic('right', 16)}</button></div>`; tex(host);
      $('[data-n]', host).onclick = () => { i++; draw(); };
    });
  };
  draw();
}
function topicPage(s, [tid]) {
  const all = topicsOf(s), idx = all.findIndex(t => t.id === tid); if (idx < 0) return home(s);
  const t = all[idx], prev = all[idx - 1], next = all[idx + 1], tq = s.quiz.filter(q => q.t === t.id);
  const html = `<div class="wrap"><div class="with-side">${sidebar(s, t.id)}<div style="min-width:0">
  <div class="topic-hero"><span class="label">Module ${t.m} · ${t.mt}</span><h1>${t.title}</h1><p>${t.sum}</p><div class="chips">${(t.chips || []).map(c => `<span class="chip">${c}</span>`).join('')}</div></div>
  <div class="tabs" role="tablist"><button class="tab on" data-tab="n">${ic('book', 16)} Study notes</button><button class="tab" data-tab="a">${ic('clap', 16)} Animate <span class="ct">${(t.anims || []).length}</span></button><button class="tab" data-tab="p">${ic('checks', 16)} Practice <span class="ct">${(t.ex || []).length + tq.length}</span></button><span style="margin-left:auto"></span><button class="btn sm" data-done>${doneSet(s).has(t.id) ? ic('check', 15) + ' Done' : 'Mark as done'}</button></div>
  <div data-pane="n"><div class="takeaways"><h3>${ic('bulb', 18)} Key takeaways</h3><ul>${t.take.map(x => `<li>${x}</li>`).join('')}</ul></div><div class="notes">${t.body}</div></div>
  <div data-pane="a" hidden>${(t.anims || []).length ? '' : '<p class="muted">Use the animations page for this topic.</p>'}</div>
  <div data-pane="p" hidden><div class="notes" style="max-width:none">${(t.ex || []).map(exampleHTML).join('') || ''}</div>${tq.length ? `<h3 style="font-weight:500;margin:28px 0 8px">Quick check</h3><div class="quiz" style="margin:0" data-tq></div>` : ''}</div>
  <div style="display:flex;justify-content:space-between;gap:12px;margin-top:40px;flex-wrap:wrap">${prev ? `<a class="btn" href="#/${s.id}/topic/${prev.id}">${ic('left', 16)} ${prev.title}</a>` : '<span></span>'}${next ? `<a class="btn primary" href="#/${s.id}/topic/${next.id}">${next.title} ${ic('right', 16)}</a>` : ''}</div>
  </div></div></div>`;
  const m = page(s, '', html);
  $$('.side .mh', m).forEach(b => b.onclick = () => b.parentElement.classList.toggle('open'));
  let mounted = false;
  $$('[data-tab]', m).forEach(b => b.onclick = () => { $$('[data-tab]', m).forEach(x => x.classList.toggle('on', x === b)); $$('[data-pane]', m).forEach(p => p.hidden = p.dataset.pane !== b.dataset.tab);
    if (b.dataset.tab === 'a' && !mounted) { mounted = true; const host = $('[data-pane=a]', m); (t.anims || []).forEach(id => { const d = document.createElement('div'); host.appendChild(d); ANIM.mount(d, id); }); } });
  wireExamples(m); if (tq.length) quizBlock(tq, $('[data-tq]', m));
  $('[data-done]', m).onclick = e => { const d = doneSet(s); d.has(t.id) ? d.delete(t.id) : d.add(t.id); store.set(s.id + ':done', [...d]); e.currentTarget.innerHTML = d.has(t.id) ? ic('check', 15) + ' Done' : 'Mark as done'; toast(d.has(t.id) ? 'Topic marked as done' : 'Marked as not done'); $$('.side .tl a.on', m).forEach(a => a.classList.toggle('done', d.has(t.id))); };
}

/* =============== ANIMATIONS =============== */
function animModule(s, id) { for (const m of s.modules) for (const t of m.topics) if ((t.anims || []).includes(id)) return { m: m.n, t }; return { m: 0 }; }
function animsPage(s, [id]) {
  const list = animsOf(s);
  if (id && window.ANIM.AN[id]) {
    const where = animModule(s, id), uses = topicsOf(s).filter(t => (t.anims || []).includes(id));
    const m = page(s, 'animations', `<div class="wrap"><div class="page-head"><a class="btn sm" href="#/${s.id}/animations">${ic('left', 15)} All animations</a></div><div data-a style="margin-top:16px"></div>${uses.length ? `<p class="muted">Used in: ${uses.map(t => `<a href="#/${s.id}/topic/${t.id}" style="color:var(--accent)">${t.title}</a>`).join(', ')}</p>` : ''}</div>`);
    ANIM.mount($('[data-a]', m), id); return;
  }
  const m = page(s, 'animations', `<div class="wrap"><div class="page-head"><span class="label">Animations</span><h1>${list.length} interactive animations</h1><p>${s.animBlurb}</p></div><div class="filters">${[0, 1, 2, 3, 4].map(k => `<button class="tab ${k ? '' : 'on'}" data-f="${k}">${k ? 'Module ' + k : 'All'}</button>`).join('')}</div><div class="anim-grid">${list.map(a => `<a class="anim-card" href="#/${s.id}/animations/${a.id}" data-m="${animModule(s, a.id).m}"><div class="pv" data-pv="${a.id}"></div><div class="bd"><h3>${a.t}</h3><p>${a.s}</p></div></a>`).join('')}</div></div>`);
  $$('[data-pv]', m).forEach(el => ANIM.mount(el, el.dataset.pv, { mini: true }));
  $$('[data-f]', m).forEach(b => b.onclick = () => { $$('[data-f]', m).forEach(x => x.classList.toggle('on', x === b)); const k = +b.dataset.f; $$('.anim-card', m).forEach(c => c.hidden = k && +c.dataset.m !== k); });
}
function labPage(s, [id]) {
  const tools = s.lab, AN = window.ANIM.AN; let cur = tools.includes(id) ? id : tools[0], hubInst = null, labInst = null;
  const N = tools.length, cx = 380, cy = 222, rb = 124, r1 = 160, rl = 178, pitch = 2 * Math.PI / N, ang = i => -Math.PI / 2 + i * pitch;
  const Pt = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)], f = n => n.toFixed(1);
  const teeth = tools.map((t, i) => { const a = ang(i), hb = pitch * .37, ht = pitch * .2, pts = [Pt(rb - 6, a - hb), Pt(r1, a - ht), Pt(r1, a + ht), Pt(rb - 6, a + hb)]; const [nx, ny] = Pt((rb + r1) / 2 + 2, a); const [lx, ly] = Pt(rl, a), c = Math.cos(a), anc = c > .3 ? 'start' : c < -.3 ? 'end' : 'middle', dy = Math.sin(a) < -.9 ? -4 : Math.sin(a) > .9 ? 16 : 5;
    return `<g class="tooth" data-i="${i}" role="button" tabindex="0" aria-label="${esc(AN[t].t)}"><path d="M${pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L')}Z"/><text class="num" x="${f(nx)}" y="${f(ny + 4)}" text-anchor="middle">${i + 1}</text><text class="lbl" x="${f(lx)}" y="${f(ly + dy)}" text-anchor="${anc}">${esc(AN[t].t)}</text></g>`; }).join('');
  const spokes = Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, [x1, y1] = Pt(96, a), [x2, y2] = Pt(rb - 14, a); return `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`; }).join('');
  const m = page(s, 'lab', `<div class="wrap"><div class="page-head"><span class="label">Mechanism Lab</span><h1>${s.labTitle}</h1><p>${s.labBlurb} Pick a tooth on the gear to load that mechanism.</p></div>
  <div class="gear-sel"><svg viewBox="0 0 760 ${cy * 2 - 4}" role="group" aria-label="Choose a mechanism"><g class="rotor" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="${rb - 10}" class="ring"/><path d="${spokes}" class="spk"/></g><circle cx="${cx}" cy="${cy}" r="${rb}" class="body"/><circle cx="${cx}" cy="${cy}" r="92" class="hub"/>${teeth}<foreignObject x="${cx - 80}" y="${cy - 80}" width="160" height="160"><div class="hubmini" xmlns="http://www.w3.org/1999/xhtml"></div></foreignObject></svg>
  <div class="gear-now"><span class="subtle">Selected</span><b data-now></b></div>
  <div class="gear-chips filters">${tools.map((t, i) => `<button class="tab" data-i="${i}">${i + 1}. ${esc(AN[t].t)}</button>`).join('')}</div></div>
  <div class="lab-host" data-lab></div></div>`);
  const host = $('[data-lab]', m), hub = $('.hubmini', m), rotor = $('.rotor', m);
  const pick = (i, user) => {
    cur = tools[i]; $$('.tooth', m).forEach(g => g.classList.toggle('on', +g.dataset.i === i)); $$('.gear-chips .tab', m).forEach(b => b.classList.toggle('on', +b.dataset.i === i));
    $('[data-now]', m).textContent = AN[cur].t;
    if (hubInst) hubInst.stop(); hub.innerHTML = ''; hubInst = ANIM.mount(hub, cur, { mini: true });
    if (labInst) labInst.stop(); host.innerHTML = ''; labInst = ANIM.mount(host, cur, { lab: true });
    if (user && !RM) { rotor.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(150deg)' }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' }); }
    history.replaceState(null, '', `#/${s.id}/lab/${cur}`); prevKey = `${s.id}/lab/${cur}`;
    if (user) host.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
  };
  $$('.tooth', m).forEach(g => { g.onclick = () => pick(+g.dataset.i, true); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(+g.dataset.i, true); } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = (+g.dataset.i + (e.key === 'ArrowRight' ? 1 : N - 1)) % N; $$('.tooth', m)[n].focus(); pick(n, false); } }; });
  $$('.gear-chips .tab', m).forEach(b => b.onclick = () => pick(+b.dataset.i, true));
  pick(tools.indexOf(cur), false);
}

/* =============== SLIDES =============== */
function slidesPage(s, [mn]) {
  const mods = s.modules, mod = mods.find(m => String(m.n) === mn) || mods[0], all = topicsOf(s).filter(t => t.m === mod.n);
  const sl = [`<div class="slide cover"><span class="label">${s.code} · Module ${mod.n}</span><h2>${mod.title}</h2><p class="big muted" style="margin:0 0 20px">${mod.sum}</p><ul>${all.map(t => `<li>${t.title}</li>`).join('')}</ul></div>`];
  all.forEach(t => { sl.push(`<div class="slide"><span class="label">Module ${mod.n} · ${t.title}</span><h2>${t.title}</h2><ul>${t.take.slice(0, 6).map(x => `<li>${x}</li>`).join('')}</ul></div>`); (t.slides || []).forEach(x => sl.push(`<div class="slide"><span class="label">${t.title}</span><h2>${x[0]}</h2>${x[1]}</div>`)); });
  sl.push(`<div class="slide cover"><span class="label">Module ${mod.n} recap</span><h2>Formulas to remember</h2><div class="big">${s.formulas.filter(f => f.m === mod.n).flatMap(f => f.rows).slice(0, 7).map(r => `<div style="margin:6px 0">${r[0]}: $${r[1]}$</div>`).join('')}</div></div>`);
  const m = page(s, 'slides', `<div class="wrap"><div class="page-head"><span class="label">Slides</span><h1>Revision decks</h1><p>Arrow keys or swipe to move. Press F for full screen.</p></div><div class="filters">${mods.map(x => `<a class="tab ${x === mod ? 'on' : ''}" href="#/${s.id}/slides/${x.n}">Module ${x.n}</a>`).join('')}</div><div class="slides" tabindex="0">${sl.join('')}</div><div class="sl-ctl"><button class="btn sm" data-p>${ic('left', 15)} Prev</button><div class="sl-dots">${sl.map(() => '<i></i>').join('')}</div><span class="subtle mono" data-c style="font-size:13px"></span><button class="btn sm" data-n>Next ${ic('right', 15)}</button></div></div>`);
  const box = $('.slides', m), S = $$('.slide', m), dots = $$('.sl-dots i', m); let k = 0;
  const go = j => { k = G.clamp(j, 0, S.length - 1); S.forEach((x, i) => { x.classList.toggle('on', i === k); x.classList.toggle('prev', i < k); }); dots.forEach((d, i) => d.classList.toggle('on', i === k)); $('[data-c]', m).textContent = `${k + 1} / ${S.length}`; };
  go(0); $('[data-p]', m).onclick = () => go(k - 1); $('[data-n]', m).onclick = () => go(k + 1);
  const kh = e => { if (!box.isConnected) return removeEventListener('keydown', kh); if (e.key === 'ArrowRight' || e.key === 'PageDown') go(k + 1); if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(k - 1); if (e.key === 'f' || e.key === 'F') box.requestFullscreen?.(); };
  addEventListener('keydown', kh); let x0 = null; box.addEventListener('pointerdown', e => x0 = e.clientX); box.addEventListener('pointerup', e => { if (x0 != null && Math.abs(e.clientX - x0) > 40) go(k + (e.clientX < x0 ? 1 : -1)); x0 = null; });
}

/* =============== MIND MAP =============== */
function mindPage(s) {
  const AN = window.ANIM.AN, done = doneSet(s), CH = 7.1;
  const ln = (t, max) => { if (t.length <= max) return [t]; const mid = t.length / 2; let best = -1; for (let k = 0; k < t.length; k++) if (t[k] === ' ' && (best < 0 || Math.abs(k - mid) < Math.abs(best - mid))) best = k; return best < 0 ? [t] : [t.slice(0, best), t.slice(best + 1)]; };
  const dim = (t, max) => { const L = ln(t, max); return { L, w: Math.min(300, 28 + Math.max(...L.map(x => x.length)) * CH), h: L.length > 1 ? 42 : 32 }; };
  const rootD = dim(s.short, 18), mLabel = m => `Module ${m.n} · ${m.short}`, mD = s.modules.map(m => dim(mLabel(m), 26)), mW = Math.max(...mD.map(d => d.w)), tW = Math.max(...s.modules.flatMap(m => m.topics.map(t => dim(t.title, 36).w)));
  const X = [16, 16 + rootD.w + 40]; X[2] = X[1] + mW + 40; const W = X[2] + tW + 16, RH = 52; let y = 28;
  const mods = s.modules.map(m => { const tps = m.topics.map(t => { const n = { t, y: y + RH / 2 }; y += RH; return n; }); y += 22; return { m, tps, y: (tps[0].y + tps.at(-1).y) / 2 }; });
  const H = y - 8, rootY = H / 2;
  const curve = (x1, y1, x2, y2, col, k) => `<path ${k} d="M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}" stroke="${col}"/>`;
  const box = (x, yy, d, cls, k, full) => `<g class="nd ${cls}" data-k="${k}" role="button" tabindex="0" aria-label="${esc(full)}" transform="translate(${x},${yy - d.h / 2})"><rect width="${d.w}" height="${d.h}" rx="9"/><text font-size="13">${d.L.map((l, n) => `<tspan x="13" y="${d.L.length > 1 ? 17 + n * 15 : 20.5}">${esc(l)}</tspan>`).join('')}</text></g>`;
  let paths = '', nodes = box(X[0], rootY, rootD, 'n0', 'root', s.short);
  mods.forEach((M, mi) => { paths += curve(X[0] + rootD.w, rootY, X[1], M.y, 'var(--accent)', `data-m="${M.m.n}"`); nodes += box(X[1], M.y, { ...mD[mi], w: mW }, 'n1', 'm' + M.m.n, mLabel(M.m));
    M.tps.forEach(T => { const d = dim(T.t.title, 36); paths += curve(X[1] + mW, M.y, X[2], T.y, 'var(--subtle)', `data-m="${M.m.n}" data-t="${T.t.id}"`); nodes += box(X[2], T.y, { ...d, w: tW }, 'n2' + (done.has(T.t.id) ? ' done' : ''), 't:' + T.t.id, T.t.title); }); });
  const allT = s.modules.flatMap(m => m.topics.map(t => ({ t, m })));
  const panel = k => {
    if (k === 'root') return `<span class="label">Course</span><h3>${s.name}</h3><p class="muted">${s.lede}</p><div class="pl-h">Modules</div><div class="pl-list">${s.modules.map(m => `<button data-go="m${m.n}"><b>Module ${m.n}</b><span>${m.title}</span></button>`).join('')}</div><a class="btn primary" href="#/${s.id}">${ic('book', 16)} Open course home</a>`;
    if (k[0] === 'm') { const m = s.modules.find(x => 'm' + x.n === k); return `<span class="label">Module ${m.n} · ${m.hours} contact hours</span><h3>${m.title}</h3><p class="muted">${m.sum}</p><div class="pl-h">Topics</div><div class="pl-list">${m.topics.map(t => `<button data-go="t:${t.id}"><b>${t.title}</b><span>${t.chips && t.chips.length ? t.chips.slice(0, 3).join(' · ') : ''}</span></button>`).join('')}</div><a class="btn primary" href="#/${s.id}/slides/${m.n}">${ic('slides', 16)} Module slides</a>`; }
    const { t, m } = allT.find(x => 't:' + x.t.id === k), an = (t.anims || []).filter(a => AN[a]);
    return `<span class="label">Module ${m.n}${done.has(t.id) ? ' · done' : ''}</span><h3>${t.title}</h3><p class="muted">${t.sum}</p>${t.chips && t.chips.length ? `<div class="pl-h">Subtopics</div><ul class="pl-sub">${t.chips.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}${an.length ? `<div class="pl-h">Animations</div><div class="pl-chips">${an.map(a => `<a class="chip" href="#/${s.id}/animations/${a}">${AN[a].t}</a>`).join('')}</div>` : ''}<a class="btn primary" href="#/${s.id}/topic/${t.id}">${ic('book', 16)} Open notes</a>`;
  };
  const m = page(s, 'mindmap', `<div class="wrap"><div class="page-head"><span class="label">Big picture</span><h1>Mind map</h1><p>How the course branches: modules, topics and subtopics. Select any node to see its parts.</p></div>
  <div class="mm-wrap"><div class="mm"><svg viewBox="0 0 ${W} ${H}" style="min-width:${Math.min(W, 720)}px;width:100%;display:block">${paths}${nodes}</svg></div><aside class="mm-panel" data-panel aria-live="polite"></aside></div></div>`);
  const sel = k => {
    $$('.nd', m).forEach(g => g.classList.toggle('sel', g.dataset.k === k));
    const tm = k === 'root' ? null : k[0] === 'm' ? +k.slice(1) : allT.find(x => 't:' + x.t.id === k).m.n, tid = k.startsWith('t:') ? k.slice(2) : null;
    $$('.mm path', m).forEach(p => p.classList.toggle('hl', k !== 'root' && +p.dataset.m === tm && (!tid || !p.dataset.t || p.dataset.t === tid)));
    const pn = $('[data-panel]', m); pn.innerHTML = panel(k); tex(pn); $$('[data-go]', pn).forEach(b => b.onclick = () => sel(b.dataset.go));
    if (!RM) pn.animate([{ opacity: .3, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' });
  };
  $$('.nd', m).forEach(g => { g.onclick = () => sel(g.dataset.k); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sel(g.dataset.k); } }; });
  sel('t:' + s.modules[0].topics[0].id);
}

/* =============== FLASHCARDS =============== */
function flashPage(s) {
  let mod = 0, list = s.flash, i = 0; const mastered = new Set(store.get(s.id + ':fc', []));
  const m = page(s, 'flashcards', `<div class="wrap"><div class="page-head"><span class="label">Flashcards</span><h1>${s.flash.length} flip cards</h1><p>Click or press Space to flip. Use the arrow keys to move. M marks a card as mastered.</p></div><div class="filters">${[0, 1, 2, 3, 4].map(k => `<button class="tab ${k ? '' : 'on'}" data-f="${k}">${k ? 'Module ' + k : 'All'}</button>`).join('')}<button class="tab" data-sh>${ic('shuffle', 15)} Shuffle</button><button class="tab" data-hide>Hide mastered</button></div><div class="fc-wrap"><div class="flash" tabindex="0" role="button" aria-label="Flip card"><div class="in"><div class="face front"><span class="k"></span><div class="qq"></div></div><div class="face back"><span class="k">Answer</span><div class="aa"></div></div></div></div><div class="fc-ctl"><button class="btn" data-p>${ic('left', 16)}</button><span class="mono subtle" data-c></span><button class="btn" data-m></button><button class="btn" data-n>${ic('right', 16)}</button></div><div class="prog" style="max-width:320px;width:100%;margin-top:16px"><i data-pg></i></div><p class="subtle" data-ms style="font-size:13px"></p></div></div>`);
  const card = $('.flash', m); let hide = false;
  const filt = () => { list = s.flash.filter((f, k) => (!mod || f.m === mod) && !(hide && mastered.has(s.flash.indexOf(f)))); i = Math.min(i, Math.max(0, list.length - 1)); };
  const draw = () => { card.classList.remove('flip'); const f = list[i]; if (!f) { $('.qq', m).textContent = 'All mastered here. Nice work.'; $('.aa', m).textContent = ''; return; } const gi = s.flash.indexOf(f); $('.front .k', m).textContent = `Module ${f.m}`; $('.qq', m).innerHTML = f.q; $('.aa', m).innerHTML = f.a; $('[data-c]', m).textContent = `${i + 1} / ${list.length}`; $('[data-m]', m).innerHTML = mastered.has(gi) ? ic('check', 16) + ' Mastered' : 'Mark mastered'; $('[data-pg]', m).style.width = (100 * mastered.size / s.flash.length) + '%'; $('[data-ms]', m).textContent = `${mastered.size} of ${s.flash.length} mastered`; tex(card); };
  const flip = () => card.classList.toggle('flip'), go = d => { if (!list.length) return; i = (i + d + list.length) % list.length; draw(); };
  const mark = () => { const gi = s.flash.indexOf(list[i]); if (gi < 0) return; mastered.has(gi) ? mastered.delete(gi) : mastered.add(gi); store.set(s.id + ':fc', [...mastered]); if (hide) { filt(); } draw(); };
  card.onclick = flip; $('[data-p]', m).onclick = () => go(-1); $('[data-n]', m).onclick = () => go(1); $('[data-m]', m).onclick = mark;
  $$('[data-f]', m).forEach(b => b.onclick = () => { $$('[data-f]', m).forEach(x => x.classList.toggle('on', x === b)); mod = +b.dataset.f; i = 0; filt(); draw(); });
  $('[data-sh]', m).onclick = () => { list = shuffle(list); i = 0; draw(); }; $('[data-hide]', m).onclick = e => { hide = !hide; e.currentTarget.classList.toggle('on', hide); filt(); draw(); };
  const kh = e => { if (!card.isConnected) return removeEventListener('keydown', kh); if (e.target.matches('input,select')) return; if (e.key === ' ') { e.preventDefault(); flip(); } if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'm' || e.key === 'M') mark(); };
  addEventListener('keydown', kh); filt(); draw();
}

/* =============== QUIZ =============== */
function quizPage(s) {
  const m = page(s, 'quiz', `<div class="wrap"><div class="page-head"><span class="label">Quiz</span><h1>${s.quiz.length} questions</h1><p>Pick a module, or mix them all. Each answer comes with an explanation.</p></div><div class="filters">${[0, 1, 2, 3, 4].map(k => `<button class="tab ${k ? '' : 'on'}" data-f="${k}">${k ? 'Module ' + k : 'All modules'}</button>`).join('')}</div><div class="quiz" data-q></div></div>`);
  const run = k => quizBlock(shuffle(s.quiz.filter(q => !k || q.m === k)).slice(0, k ? 50 : 20), $('[data-q]', m), sc => store.set(s.id + ':qbest', Math.max(sc, store.get(s.id + ':qbest', 0))));
  $$('[data-f]', m).forEach(b => b.onclick = () => { $$('[data-f]', m).forEach(x => x.classList.toggle('on', x === b)); run(+b.dataset.f); }); run(0);
}

/* =============== EXAM PREP =============== */
function examPage(s) {
  const A = s.exam.a, B = s.exam.b, ek = s.id + ':examDone', fk = s.id + ':examFlag', total = A.length + B.length;
  let done = new Set(store.get(ek, [])), flag = new Set(store.get(fk, [])), mod = 0, onlyFlag = false;
  const card = (q, i, p) => { const k = p + i, steps = p === 'a' ? [{ l: 'Answer', h: q.ans }] : [...q.steps.map((h, j) => ({ l: String(j + 1), h })), ...(q.ans ? [{ l: '✓', h: '<b>Answer:</b> ' + q.ans, a: 1 }] : [])];
    return `<article class="xq" data-k="${k}" data-m="${q.m}"><div class="xq-top"><button class="chk" data-done aria-label="Mark as done" aria-pressed="false">${ic('check', 15)}</button><div class="xq-q">${q.q}</div><div class="xq-side"><span class="chip">${p === 'a' ? 2 : 6} marks</span><button class="flag" data-flag aria-label="Flag for review" aria-pressed="false">${ic('flag', 16)}</button></div></div>
    <div class="sol">${steps.map(st => `<div class="st${st.a ? ' fin' : ''}"><i>${st.l}</i><div>${st.h}</div></div>`).join('')}</div>
    <div class="xq-ctl"><button class="btn sm" data-next>${ic('eye', 15)}<span>Show solution</span></button><button class="btn sm ghost" data-all>Show all</button><button class="btn sm ghost" data-hide hidden>Hide</button><span class="chip ghost" style="margin-left:auto">Module ${q.m}</span></div></article>`; };
  const m = page(s, 'exam', `<div class="wrap"><div class="page-head"><span class="label">Exam practice</span><h1>Exam prep</h1><p>Practice questions written in the KTU end-semester pattern, with step-by-step solutions. These are practice questions, not past papers.</p></div>
  <div class="xstats"><div><span>Part A</span>${A.length} short answers, 2 marks each</div><div><span>Part B</span>${B.length} problems, 6 marks each, with steps</div><div><span>Your progress</span><b data-prog></b><i class="pbar"><u data-bar></u></i></div></div>
  <div class="filters" style="align-items:center">${[0, 1, 2, 3, 4].map(k => `<button class="tab ${k ? '' : 'on'}" data-f="${k}">${k ? 'Module ' + k : 'All'}</button>`).join('')}<button class="tab" data-flagonly>${ic('flag', 15)} Flagged <b data-fc>0</b></button><button class="tab" data-reset style="margin-left:auto">${ic('reset', 15)} Reset progress</button></div>
  <h2 class="serif xh">Part A · short answers</h2><div data-pa>${A.map((q, i) => card(q, i, 'a')).join('')}</div>
  <h2 class="serif xh">Part B · problems</h2><div data-pb>${B.map((q, i) => card(q, i, 'b')).join('')}</div><p class="muted" data-empty hidden>Nothing here yet. Flag a question with the flag icon to collect it.</p></div>`);
  tex(m);
  const cards = $$('.xq', m), sync = () => {
    cards.forEach(c => { const k = c.dataset.k, d = done.has(k), fl = flag.has(k); c.classList.toggle('isdone', d); $('[data-done]', c).setAttribute('aria-pressed', d); $('[data-flag]', c).setAttribute('aria-pressed', fl); $('[data-flag]', c).classList.toggle('on', fl); c.hidden = (mod && +c.dataset.m !== mod) || (onlyFlag && !fl); });
    $('[data-prog]', m).textContent = `${done.size} / ${total} questions done`; $('[data-bar]', m).style.width = (100 * done.size / total) + '%'; $('[data-fc]', m).textContent = flag.size;
    $('[data-flagonly]', m).classList.toggle('on', onlyFlag); $('[data-empty]', m).hidden = cards.some(c => !c.hidden);
    store.set(ek, [...done]); store.set(fk, [...flag]);
  };
  cards.forEach(c => {
    const sts = $$('.st', c), nb = $('[data-next]', c), hb = $('[data-hide]', c), ab = $('[data-all]', c); let n = 0;
    const draw = () => { sts.forEach((x, i) => x.classList.toggle('show', i < n)); const all = n >= sts.length; nb.disabled = all; $('span', nb).textContent = n === 0 ? 'Show solution' : all ? 'Solution complete' : 'Next step'; ab.hidden = all; hb.hidden = n === 0; c.classList.toggle('open', n > 0); };
    nb.onclick = () => { n = Math.min(sts.length, n + 1); draw(); }; ab.onclick = () => { n = sts.length; draw(); }; hb.onclick = () => { n = 0; draw(); };
    $('[data-done]', c).onclick = () => { const k = c.dataset.k; done.has(k) ? done.delete(k) : done.add(k); sync(); };
    $('[data-flag]', c).onclick = () => { const k = c.dataset.k; flag.has(k) ? flag.delete(k) : flag.add(k); sync(); };
  });
  $$('[data-f]', m).forEach(b => b.onclick = () => { $$('[data-f]', m).forEach(x => x.classList.toggle('on', x === b)); mod = +b.dataset.f; sync(); });
  $('[data-flagonly]', m).onclick = () => { onlyFlag = !onlyFlag; sync(); };
  $('[data-reset]', m).onclick = () => { if (!done.size && !flag.size) return; done = new Set(); flag = new Set(); sync(); toast('Progress cleared'); };
  sync();
}

/* =============== FORMULAS =============== */
function formulaPage(s) {
  const total = s.formulas.reduce((n, f) => n + f.rows.length, 0); let mod = 0, qry = '';
  const m = page(s, 'formulas', `<div class="wrap"><div class="page-head"><span class="label">Reference</span><h1>Formula sheet</h1><p>${total} key formulas, grouped by module. Copy any formula as LaTeX with one click.</p></div>
  <div class="fbar"><label class="fsearch">${ic('search', 16)}<input type="search" placeholder="Search formulas" aria-label="Search formulas" data-q></label><div class="filters" style="margin:0">${[0, 1, 2, 3, 4].map(k => `<button class="tab ${k ? '' : 'on'}" data-f="${k}">${k ? 'Module ' + k : 'All'}</button>`).join('')}</div></div>
  <div class="fsheet">${s.formulas.map(g => `<section class="fgrp" data-m="${g.m}"><h3><span class="chip">M${g.m}</span>${g.h}</h3>${g.rows.map(r => `<div class="frow" data-s="${esc((r[0] + ' ' + r[1]).toLowerCase())}"><div class="fl"><div class="fn">${r[0]}</div><div class="fx">$$${r[1]}$$</div></div><button class="cpy" data-tex="${esc(r[1])}" aria-label="Copy ${esc(r[0])} as LaTeX">${ic('copy', 16)}<span>Copy</span></button></div>`).join('')}</section>`).join('')}</div><p class="muted" data-none hidden>No formulas match that search.</p></div>`);
  tex(m);
  const apply = () => { let any = false; $$('.fgrp', m).forEach(g => { const gm = !mod || +g.dataset.m === mod; let vis = 0; $$('.frow', g).forEach(r => { const ok = gm && (!qry || r.dataset.s.includes(qry)); r.hidden = !ok; if (ok) vis++; }); g.hidden = !vis; if (vis) any = true; }); $('[data-none]', m).hidden = any; };
  $$('[data-f]', m).forEach(b => b.onclick = () => { $$('[data-f]', m).forEach(x => x.classList.toggle('on', x === b)); mod = +b.dataset.f; apply(); });
  $('[data-q]', m).oninput = e => { qry = e.target.value.trim().toLowerCase(); apply(); };
  const copy = async txt => { try { await navigator.clipboard.writeText(txt); } catch { const t = document.createElement('textarea'); t.value = txt; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch { } t.remove(); } };
  $$('.cpy', m).forEach(b => b.onclick = async () => { await copy(b.dataset.tex); b.classList.add('ok'); b.innerHTML = `${ic('check', 16)}<span>Copied</span>`; toast('Formula copied as LaTeX'); setTimeout(() => { b.classList.remove('ok'); b.innerHTML = `${ic('copy', 16)}<span>Copy</span>`; }, 1500); });
}

/* =============== ABOUT =============== */
function aboutPage(s) {
  const lk = (href, i, b, sm, off) => off ? `<span class="lk off">${`<span class="i">${ic(i, 20)}</span><span style="min-width:0"><b>${b}</b><small>${sm}</small></span>`}</span>` : `<a class="lk" href="${href}" target="_blank" rel="noopener noreferrer"><span class="i">${ic(i, 20)}</span><span style="min-width:0"><b>${b}</b><small>${sm}</small></span></a>`;
  const waCard = (num, name, role, shown, icon = 'user') => `<div class="lk wa-card"><div class="top"><span class="i">${ic(icon, 20)}</span><span style="min-width:0"><b>${name}</b><small>${role}</small></span></div><a class="wa-btn" href="https://wa.me/${num}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ${name}"><span class="wa-ic">${ic('wa', 18)}</span><span>WhatsApp${shown ? ' · ' + shown : ''}</span></a></div>`;
  page(s, 'about', `<div class="wrap"><div class="page-head"><span class="label">About us</span><h1>About SAC LEARN</h1></div><div class="about-grid" style="margin-top:24px">
  <section data-reveal><h2>Our mission</h2><p class="muted" style="line-height:1.7;margin:0 0 22px">KSU CET SAC Learn was created by students, for students. We make it effortless to find study materials, past question papers, and the academic support you need to succeed through interactive and fun methods.</p><h3 style="font-weight:500;margin:0 0 12px">What we do on this website</h3><ul>
  <li><span><b style="font-weight:500">Interactive notes:</b> <span class="muted">Syllabus-based study notes for every topic, with key takeaways up front and properly typeset formulas.</span></span></li>
  <li><span><b style="font-weight:500">Interactive animations:</b> <span class="muted">Drag the link lengths and watch four-bar chains, cams, gear trains, clutches and Mohr's circle respond.</span></span></li>
  <li><span><b style="font-weight:500">Mechanism Lab:</b> <span class="muted">Change the dimensions of a mechanism or machine element and see its motion, plots and design numbers instantly.</span></span></li>
  <li><span><b style="font-weight:500">Flashcards and quizzes:</b> <span class="muted">Practise recall with flip cards and MCQs, with streaks and mastered tracking.</span></span></li>
  <li><span><b style="font-weight:500">Exam prep:</b> <span class="muted">Worked problems revealed step by step and practice questions in the KTU exam pattern.</span></span></li></ul></section>
  <section data-reveal><h2>Connect with us</h2><div class="links">${lk('https://www.instagram.com/ksu.cet/', 'insta', 'KSU CET Unit', 'instagram.com/ksu.cet')}${lk('https://www.instagram.com/studentassistcell_cet/', 'insta', 'SAC CET', 'instagram.com/studentassistcell_cet')}${lk('https://sac.ksucet.in/', 'globe', 'SAC website', 'sac.ksucet.in')}${lk('', 'yt', 'YouTube', 'Link coming soon', true)}${waCard('919207920722', 'WhatsApp', 'Chat with SAC', '+91 92079 20722', 'wa')}${lk('', 'mail', 'Email', 'Link coming soon', true)}</div></section>
  <section data-reveal><h2>Contact our team</h2><div class="links">${waCard('919207920722', 'Rajath A', 'Website Manager', '+91 92079 20722')}${waCard('918891700667', 'Subin', 'Web Team', '+91 88917 00667')}${waCard('917306641617', 'Mareo', 'Web Team', '+91 73066 41617')}</div></section>
  </div></div>`);
}

/* ---------- scroll progress + hover spotlight ---------- */
const sp = document.createElement('div'); sp.className = 'scroll-progress'; document.body.appendChild(sp);
addEventListener('scroll', () => { const m = document.documentElement.scrollHeight - innerHeight; sp.style.transform = `scaleX(${m > 0 ? Math.min(1, scrollY / m) : 0})`; }, { passive: true });
addEventListener('pointermove', e => { const t = e.target.closest && e.target.closest('.mod,.anim-card,.lk,.fg,.mode,.pick-card'); if (!t) return; const r = t.getBoundingClientRect(); t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px'); }, { passive: true });

route();
})();
