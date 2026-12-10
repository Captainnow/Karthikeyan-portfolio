/* V Karthikeyan · portfolio
   Floor lines, the projects walk, the toolkit shelf, wayfinding nav, contact form. */
(() => {
  'use strict';

  const root = document.documentElement;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const COLORS = { gold: '#E1C68E', amber: '#C8661F', mocha: '#B8957A' };
  const ORDER = ['gold', 'amber', 'mocha'];

  const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mqPin = matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const docY = (el) => el.getBoundingClientRect().top + window.scrollY;
  const docX = (el) => el.getBoundingClientRect().left + window.scrollX;

  const svg = $('#routes');
  const signbar = $('#signbar');
  const walk = $('#walk');
  const walkViewport = $('#walkViewport');
  const track = $('#walkTrack');
  const rooms = $$('.room', track);
  const railFill = $('#railFill');
  const railButtons = $$('#railStops button');
  const shelf = $('#shelf');
  const shelfTrack = $('#shelfTrack');
  const badge = $('#badge');

  let mode = 'swipe';
  let walkOverflow = 0;
  let shelfOverflow = 0;
  let lines = [];      // { el, casing, startY, turnY, endY, horiz, total }
  let branches = [];   // { g, y }
  let intro = 1;       // 0 → 1 during the entrance
  let reduce = mqReduce.matches;

  const barH = () => signbar.offsetHeight;

  /* ---------------- mode ---------------- */
  function setMode() {
    reduce = mqReduce.matches;
    mode = (mqPin.matches && !reduce) ? 'pin' : 'swipe';
    root.dataset.walk = mode;
  }

  /* ---------------- geometry helpers ---------------- */
  function lineGeometry() {
    const small = innerWidth <= 720;
    const wrapEl = $('.hero .wrap');
    const left = wrapEl.getBoundingClientRect().left + window.scrollX;
    const xs = small ? [12, 21, 30] : [24, 42, 60];
    return {
      xs: xs.map(x => left + x),
      w: small ? 5 : 10,
      casing: small ? 3 : 5,
      r: small ? 12 : 26,
      station: small ? 8 : 13,
    };
  }

  function el(tag, attrs) {
    const n = document.createElementNS(SVGNS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  /* ---------------- draw the floor lines ---------------- */
  const INK = '#17100C';     // espresso: the casing on any field
  const FLOOR = '#17100C';
  const FIELD_OF = { gold: '.field--gold', amber: '.field--amber', mocha: '.field--mocha' };

  // vertical spans of the chapters painted in a line's own colour
  function ownFields(key) {
    return $$(FIELD_OF[key]).map(f => ({ top: docY(f), bottom: docY(f) + f.offsetHeight }));
  }
  const inFields = (y, spans) => spans.some(f => y >= f.top && y <= f.bottom);

  // sample a path so a document y maps to a drawn length (paths never go back up)
  function sampleLength(path) {
    const total = path.getTotalLength();
    const pts = [];
    const step = 16;
    for (let l = 0; l <= total; l += step) pts.push([l, path.getPointAtLength(l).y]);
    pts.push([total, path.getPointAtLength(total).y]);
    return { total, pts };
  }
  function lengthAtY(L, y) {
    const pts = L.pts;
    if (y <= pts[0][1]) return pts[0][0];
    let lo = 0, hi = pts.length - 1;
    while (lo < hi) {               // last sample whose y <= target
      const mid = (lo + hi + 1) >> 1;
      if (pts[mid][1] <= y) lo = mid; else hi = mid - 1;
    }
    return pts[lo][0];
  }

  function buildRoutes() {
    svg.style.height = '0px';
    const docH = document.documentElement.scrollHeight;
    const docW = document.documentElement.clientWidth;
    svg.setAttribute('width', docW);
    svg.setAttribute('height', docH);
    svg.style.height = docH + 'px';
    svg.replaceChildren();

    const g = lineGeometry();
    const endSign = $('.sign--end .sign__dot');
    const endY = docY(endSign) + endSign.offsetHeight / 2;

    const defs = el('defs', {});
    const mainLayer = el('g', {});
    const branchLayer = el('g', {});
    svg.append(defs, mainLayer, branchLayer);

    lines = ORDER.map((key, i) => {
      const term = $(`.directory__row[data-line-start="${key}"] .directory__terminus`);
      const tr = term.getBoundingClientRect();
      const sx = tr.left + window.scrollX + tr.width / 2;
      const sy = tr.top + window.scrollY + tr.height / 2;
      const x = g.xs[i];
      const r = g.r;
      let d = `M ${sx} ${sy} H ${x + r} Q ${x} ${sy} ${x} ${sy + r}`;
      const stations = [];

      // the mocha line leaves the lane and becomes the experience timeline
      if (key === 'mocha') {
        const marks = $$('.stop__station');
        if (marks.length > 1) {
          // jog in above the first stop and back out below the last, so no date is crossed
          const tl = $('.timeline');
          const xt = docX(marks[0]) + 3;
          const ya = docY(tl) - 22;
          const yb = docY(tl) + tl.offsetHeight + 36;
          d += ` V ${ya - r} Q ${x} ${ya} ${x + r} ${ya} H ${xt - r} Q ${xt} ${ya} ${xt} ${ya + r}`;
          d += ` V ${yb - r} Q ${xt} ${yb} ${xt - r} ${yb} H ${x + r} Q ${x} ${yb} ${x} ${yb + r}`;
          marks.forEach(m => stations.push([xt, docY(m)]));
        }
      }
      d += ` V ${endY}`;

      const grp = el('g', {});
      const casing = el('path', { d, class: 'casing', 'stroke-width': g.w + g.casing * 2 });
      // over a chapter painted in this line's colour, the casing turns ink so the line still reads
      const spans = ownFields(key);
      let inkCasing = null;
      if (spans.length) {
        const clip = el('clipPath', { id: `clip-${key}` });
        spans.forEach(f => clip.append(el('rect', { x: 0, y: f.top, width: docW, height: f.bottom - f.top })));
        defs.append(clip);
        inkCasing = el('path', { d, fill: 'none', stroke: INK, 'stroke-width': g.w + g.casing * 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'clip-path': `url(#clip-${key})` });
      }
      const paint = el('path', { d, class: 'paint', stroke: COLORS[key], 'stroke-width': g.w });
      const t0 = el('circle', { cx: sx, cy: sy, r: g.station, fill: COLORS[key], stroke: '#F3E9DB', 'stroke-width': g.casing, class: 'terminus' });
      const t1 = el('circle', { cx: x, cy: endY, r: g.station, fill: COLORS[key], stroke: FLOOR, 'stroke-width': g.casing, class: 'station end' });
      grp.append(casing);
      if (inkCasing) grp.append(inkCasing);
      grp.append(paint, t0, t1);
      const stationEls = stations.map(([cx, cy], k) => {
        const c = el('circle', { cx, cy, r: g.station + 2, fill: k === 0 ? '#E1C68E' : COLORS[key], stroke: INK, 'stroke-width': g.casing + 1, class: 'station' });
        c.dataset.y = cy;
        grp.append(c);
        return c;
      });
      mainLayer.append(grp);

      const sampled = sampleLength(paint);
      const strokes = [casing, paint].concat(inkCasing ? [inkCasing] : []);
      for (const p of strokes) { p.style.strokeDasharray = `${sampled.total} ${sampled.total}`; p.style.strokeDashoffset = sampled.total; }
      return { key, strokes, t1, stationEls, endY, total: sampled.total, pts: sampled.pts };
    });

    // branches: section signs and capability bands
    branches = [];
    const lineX = Object.fromEntries(ORDER.map((k, i) => [k, g.xs[i]]));

    $$('.sign[data-route]').forEach(sign => {
      const key = sign.dataset.route;
      if (!COLORS[key]) return;
      const dot = $('.sign__dot', sign);
      const y = docY(dot) + dot.offsetHeight / 2;
      const ex = docX(dot) + dot.offsetWidth / 2;
      branches.push(addBranch(branchLayer, key, lineX[key], ex, y, g, true, inFields(y, ownFields(key))));
    });

    $$('.band[data-band]').forEach(band => {
      const key = band.dataset.band;
      const paintEl = $('.band__paint', band);
      const y = docY(paintEl) + paintEl.offsetHeight / 2;
      const ex = docX(paintEl) + paintEl.offsetWidth;
      branches.push(addBranch(branchLayer, key, lineX[key], ex, y, g, false, false));
    });

    update();
  }

  function addBranch(layer, key, x0, x1, y, g, station, onOwnField) {
    const edge = onOwnField ? INK : FLOOR;
    const grp = el('g', { class: 'br' });
    const d = `M ${x0} ${y} H ${x1}`;
    const casing = el('path', { d, class: 'casing branch', 'stroke-width': g.w + g.casing * 2 });
    if (onOwnField) casing.style.stroke = INK;
    const paint = el('path', { d, class: 'paint branch', stroke: COLORS[key], 'stroke-width': g.w });
    const len = Math.max(1, x1 - x0);
    for (const p of [casing, paint]) { p.style.strokeDasharray = `${len} ${len}`; p.style.strokeDashoffset = reduce ? 0 : len; }
    grp.append(casing, paint);
    if (station) {
      grp.append(el('circle', { cx: x1, cy: y, r: g.station, fill: COLORS[key], stroke: edge, 'stroke-width': g.casing + (onOwnField ? 1 : 0), class: 'station' }));
    }
    layer.append(grp);
    return { grp, casing, paint, len, y, on: false };
  }

  function updateRoutes() {
    const target = window.scrollY + innerHeight * 1.15;   // main lines run ahead, off the bottom of the screen
    const reach = window.scrollY + innerHeight * 0.8;     // branches and stations appear where the reader is looking
    for (const L of lines) {
      const drawn = reduce ? L.total : lengthAtY(L, target) * intro;
      const off = Math.max(0, L.total - drawn);
      for (const p of L.strokes) p.style.strokeDashoffset = off;
      L.t1.classList.toggle('on', reduce || reach >= L.endY);
      for (const c of L.stationEls) c.classList.toggle('on', reduce || (intro >= 1 && reach >= Number(c.dataset.y)));
    }
    for (const B of branches) {
      const on = reduce || (intro >= 1 && reach >= B.y);
      if (on !== B.on) {
        B.on = on;
        B.grp.classList.toggle('on', on);
        B.casing.style.strokeDashoffset = on ? 0 : B.len;
        B.paint.style.strokeDashoffset = on ? 0 : B.len;
      }
    }
  }

  function runIntro() {
    if (reduce) { intro = 1; updateRoutes(); return; }
    const t0 = performance.now();
    const dur = 1500;
    intro = 0;
    const step = (now) => {
      const t = clamp((now - t0) / dur, 0, 1);
      intro = 1 - Math.pow(2, -10 * t); // exponential ease-out
      if (t >= 1) intro = 1;
      updateRoutes();
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------- projects walk ---------------- */
  function layoutWalk() {
    const contentLeft = $('.hero .wrap').getBoundingClientRect().left + parseFloat(getComputedStyle($('.hero .wrap')).paddingLeft);
    root.style.setProperty('--content-left', `${Math.round(contentLeft)}px`);

    if (mode === 'pin') {
      track.style.transform = '';
      walkOverflow = roomOffset(rooms.length - 1);
      const stageH = innerHeight - barH();
      walk.style.height = `${stageH + walkOverflow}px`;
    } else {
      walk.style.height = '';
      track.style.transform = '';
      rooms.forEach(r => { r.style.opacity = ''; r.style.visibility = ''; });
      shelf.style.setProperty('--fade', '0px');
      walkOverflow = Math.max(0, walkViewport.scrollWidth - walkViewport.clientWidth);
    }

    if (mode === 'pin') {
      shelfTrack.style.transform = '';
      shelfOverflow = Math.max(0, shelfTrack.scrollWidth - shelf.clientWidth);
    } else {
      shelfTrack.style.transform = '';
      shelfOverflow = 0;
    }
  }

  function walkProgress() {
    if (mode === 'pin') {
      if (!walkOverflow) return 0;
      const start = docY(walk) - barH();
      return clamp((window.scrollY - start) / walkOverflow, 0, 1);
    }
    const max = walkViewport.scrollWidth - walkViewport.clientWidth;
    return max > 0 ? clamp(walkViewport.scrollLeft / max, 0, 1) : 0;
  }

  function roomOffset(i) {
    const first = rooms[0].offsetLeft;
    return rooms[i].offsetLeft - first;
  }

  function fadeLeaving(items, offsets, shift) {
    items.forEach((it, i) => {
      const x = offsets[i] - shift;                  // position against the clip edge
      const w = it.offsetWidth || 1;
      const o = x >= 0 ? 1 : clamp(1 + x / (w * 0.18), 0, 1);
      it.style.opacity = o.toFixed(3);
      it.style.visibility = o === 0 ? 'hidden' : '';
    });
  }

  function updateWalk() {
    const p = walkProgress();
    if (mode === 'pin') {
      track.style.transform = `translate3d(${-p * walkOverflow}px,0,0)`;
      fadeLeaving(rooms, rooms.map((_, i) => roomOffset(i)), p * walkOverflow);
    }
    railFill.style.width = `${p * 100}%`;
    // which room is in front: closest offset to the current shift
    const shift = p * walkOverflow;
    let here = 0, best = Infinity;
    rooms.forEach((r, i) => {
      const dist = Math.abs(Math.min(roomOffset(i), walkOverflow) - shift);
      if (dist < best) { best = dist; here = i; }
    });
    railButtons.forEach((b, i) => {
      b.classList.toggle('here', i === here);
      b.classList.toggle('passed', i < here);
      if (i === here) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
  }

  function goToRoom(i) {
    const behavior = reduce ? 'auto' : 'smooth';
    if (mode === 'pin') {
      const shift = Math.min(roomOffset(i), walkOverflow);
      const y = docY(walk) - barH() + shift + (shift ? 2 : 0);
      window.scrollTo({ top: y, behavior });
    } else {
      walk.scrollIntoView({ behavior, block: 'start' });
      walkViewport.scrollTo({ left: roomOffset(i), behavior });
    }
  }

  /* ---------------- toolkit shelf ---------------- */
  function updateShelf() {
    if (mode !== 'pin' || !shelfOverflow) return;
    const r = shelf.getBoundingClientRect();
    const p = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1);
    const t = clamp((p - 0.2) / 0.55, 0, 1);
    const eased = t * t * (3 - 2 * t);
    shelfTrack.style.transform = `translate3d(${-eased * shelfOverflow}px,0,0)`;
    // the leaving cabinet's sliver is masked almost to nothing; the next cabinet starts at full strength
    const shift = eased * shelfOverflow;
    const cabs = $$('.cabinet', shelfTrack);
    const offs = cabs.map(c => c.offsetLeft - cabs[0].offsetLeft);
    let fade = 0;
    for (let k = 0; k < cabs.length - 1; k++) {
      if (offs[k] < shift && offs[k + 1] > shift) { fade = offs[k + 1] - shift; break; }
    }
    shelf.style.setProperty('--fade', `${fade.toFixed(1)}px`);
  }

  /* ---------------- badge sway ---------------- */
  let lastY = window.scrollY, sway = 0, swayRAF = 0;
  function nudgeBadge(dy) {
    if (reduce || !badge) return;
    sway = clamp(sway + dy * 0.05, -7, 7);
    if (!swayRAF) swayRAF = requestAnimationFrame(settleBadge);
  }
  function settleBadge() {
    sway *= 0.9;
    badge.style.setProperty('--sway', `${sway.toFixed(2)}deg`);
    if (Math.abs(sway) > 0.05) swayRAF = requestAnimationFrame(settleBadge);
    else { sway = 0; badge.style.setProperty('--sway', '0deg'); swayRAF = 0; }
  }

  /* ---------------- scroll loop ---------------- */
  let ticking = false;
  function update() {
    ticking = false;
    updateRoutes();
    updateWalk();
    updateShelf();
    const y = window.scrollY;
    nudgeBadge(y - lastY);
    lastY = y;
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  walkViewport.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- badge placement: hangs from the sign bar on wide screens ---------------- */
  const mqWide = matchMedia('(min-width: 1100px)');
  function placeBadge() {
    if (!badge) return;
    const slot = mqWide.matches ? $('#heroBadgeSlot') : $('#aboutBadgeSlot');
    if (badge.parentElement !== slot) slot.append(badge);
  }

  /* ---------------- layout pass ---------------- */
  let layoutTimer = 0;
  function layout() {
    setMode();
    placeBadge();
    layoutWalk();
    buildRoutes();
  }
  function scheduleLayout() {
    clearTimeout(layoutTimer);
    layoutTimer = setTimeout(layout, 120);
  }
  window.addEventListener('resize', scheduleLayout);
  mqReduce.addEventListener('change', layout);
  mqPin.addEventListener('change', layout);
  if ('ResizeObserver' in window) {
    let lastH = 0;
    new ResizeObserver(() => {
      const h = document.body.offsetHeight;
      if (Math.abs(h - lastH) > 2) { lastH = h; scheduleLayout(); }
    }).observe(document.body);
  }

  /* ---------------- links into the walk ---------------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-panel]');
    if (!a) return;
    e.preventDefault();
    const i = Number(a.dataset.panel);
    goToRoom(i);
    if (a.tagName === 'A') history.replaceState(null, '', a.getAttribute('href'));
  });

  track.addEventListener('focusin', (e) => {
    const room = e.target.closest('.room');
    if (!room || mode !== 'pin') return;
    walkViewport.scrollLeft = 0;
    goToRoom(rooms.indexOf(room));
  });

  /* ---------------- menu ---------------- */
  const menuBtn = $('#menuBtn');
  const nav = $('#siteNav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  }
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------------- you are here (nav) ---------------- */
  const navLinks = $$('.signbar__nav a[href^="#"]');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        navLinks.forEach(a => a.removeAttribute('aria-current'));
        const link = navLinks.find(a => a.getAttribute('href') === `#${en.target.id}`);
        if (link) link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
  }

  /* ---------------- contact form ---------------- */
  const form = $('#contactForm');
  const note = $('#formNote');
  const checks = [
    { el: $('#fName'), ok: v => v.trim().length > 0 },
    { el: $('#fEmail'), ok: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) },
    { el: $('#fMsg'), ok: v => v.trim().length > 0 },
  ];
  function showError(c, bad) {
    const err = document.getElementById(`${c.el.id}-err`);
    c.el.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (bad) c.el.setAttribute('aria-describedby', err.id); else c.el.removeAttribute('aria-describedby');
    err.hidden = !bad;
  }
  checks.forEach(c => c.el.addEventListener('input', () => {
    if (c.el.getAttribute('aria-invalid') === 'true') showError(c, !c.ok(c.el.value));
  }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let first = null;
    checks.forEach(c => {
      const bad = !c.ok(c.el.value);
      showError(c, bad);
      if (bad && !first) first = c.el;
    });
    if (first) { first.focus(); note.textContent = 'A couple of fields need a look before this can be sent.'; return; }
    const name = $('#fName').value.trim();
    const email = $('#fEmail').value.trim();
    const topic = $('#fTopic').value.trim();
    const msg = $('#fMsg').value.trim();
    const subject = topic ? `${topic} (from ${name})` : `Hello from ${name}`;
    const body = `${msg}\n\n${name}\n${email}`;
    window.location.href = `mailto:karthikeyan6912@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Your email app should open with the message ready. If nothing happens, write to karthikeyan6912@gmail.com directly.";
  });

  /* ---------------- start ---------------- */
  function start() {
    layout();
    if (location.hash) {
      const a = $(`[data-panel][href="${location.hash}"]`);
      if (a) goToRoom(Number(a.dataset.panel));
    }
    runIntro();
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(start);
  } else {
    window.addEventListener('load', start);
  }
  window.addEventListener('load', scheduleLayout);
})();
