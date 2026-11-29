(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var cfg = window.PORTFOLIO_CONFIG || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- social links from config ---------- */
  function valid(u) { return typeof u === 'string' && /^https?:\/\//i.test(u.trim()); }
  $$('[data-social]').forEach(function (el) {
    var url = cfg[el.getAttribute('data-social')];
    if (valid(url)) {
      $$('a', el).forEach(function (a) { a.href = url.trim(); });
      el.hidden = false;
    }
  });

  /* ---------- project cards from config ---------- */
  var cards = $('#cards');
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }
  var projects = Array.isArray(cfg.projects) ? cfg.projects : [];
  projects.forEach(function (p) {
    if (!p || !p.title) return;
    var a = document.createElement('article');
    a.className = 'card reveal';
    var tags = (p.tags || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    a.innerHTML = '<div class="card-top"><span class="pill">Project</span></div><h3>' + esc(p.title) + '</h3><p>' + esc(p.description) + '</p>' +
      (tags ? '<ul class="tags">' + tags + '</ul>' : '') +
      (valid(p.link) ? '<a class="btn ghost small" target="_blank" rel="noopener noreferrer" href="' + esc(p.link.trim()) + '">' + esc(p.linkLabel || 'View project') + '</a>' : '');
    cards.appendChild(a);
  });
  if (!projects.length) {
    var e = document.createElement('article');
    e.className = 'card empty reveal';
    e.innerHTML = '<h3>More projects coming soon</h3><p>New work will be added here.</p>';
    cards.appendChild(e);
  }

  /* ---------- theme ---------- */
  $('#theme').addEventListener('click', function () {
    var next = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    doc.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ---------- mobile menu ---------- */
  var burger = $('#burger'), menu = $('#menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('open') && !menu.contains(e.target) && !burger.contains(e.target)) setMenu(false);
  });

  /* ---------- scroll: progress, nav shadow, back-to-top ---------- */
  var nav = $('#nav'), bar = $('#progress'), top = $('#top');
  function onScroll() {
    var y = window.scrollY, h = doc.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    nav.classList.toggle('scrolled', y > 10);
    top.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* ---------- active nav link ---------- */
  var links = $$('a', menu);
  var secs = links.map(function (a) { return $(a.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { if (s) spy.observe(s); });

    var rv = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(function (el) { rv.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- hero: rotating role text ---------- */
  var typed = $('#typed');
  var phrases = ['Data Entry Professional', 'US Mortgage Process', 'MS Excel and MS Word', '45+ WPM Typist'];
  if (!reduce) {
    var pi = 0, ci = phrases[0].length, del = true;
    setTimeout(function tick() {
      var word = phrases[pi];
      if (del) { ci--; } else { ci++; }
      typed.textContent = word.slice(0, ci);
      var delay = del ? 35 : 70;
      if (!del && ci === word.length) { del = true; delay = 1800; }
      else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; delay = 350; }
      setTimeout(tick, delay);
    }, 1800);
    // first phrase stays for a moment before the cycle begins
    typed.textContent = phrases[0];
  }

  /* ---------- hero: count-up numbers ---------- */
  if (!reduce) {
    $$('.count').forEach(function (el) {
      var to = +el.dataset.to, t0 = null;
      el.textContent = '0';
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / 1200, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- typing test ---------- */
  var texts = [
    'Careful data entry means reading every field twice and typing each value exactly as it appears on the document.',
    'Accurate records save time for everyone, because a small typing mistake can take much longer to find than to prevent.',
    'A steady rhythm beats a fast start, so keep your eyes on the text and let your fingers find the keys.'
  ];
  var sample = $('#sample'), input = $('#t-input'), tTime = $('#t-time'), tWpm = $('#t-wpm'), tAcc = $('#t-acc');
  var DURATION = 30, target = '', started = false, finished = false, timer = null, startTs = 0, last = -1;

  function render(val) {
    var html = '';
    for (var i = 0; i < target.length; i++) {
      var ch = esc(target[i]);
      if (i < val.length) html += '<span class="' + (val[i] === target[i] ? 'ok' : 'bad') + '">' + ch + '</span>';
      else if (i === val.length) html += '<span class="cur">' + ch + '</span>';
      else html += ch;
    }
    sample.innerHTML = html;
  }
  function stats(val) {
    var correct = 0;
    for (var i = 0; i < val.length; i++) if (val[i] === target[i]) correct++;
    var mins = Math.max((Date.now() - startTs) / 60000, 1 / 600);
    tWpm.textContent = started ? Math.round((correct / 5) / mins) : 0;
    tAcc.textContent = val.length ? Math.round((correct / val.length) * 100) : 100;
  }
  function finish() {
    finished = true; clearInterval(timer);
    input.disabled = true;
    stats(input.value);
    tTime.textContent = '0';
  }
  function reset() {
    clearInterval(timer);
    started = finished = false;
    last = (last + 1 + Math.floor(Math.random() * (texts.length - 1))) % texts.length;
    target = texts[last];
    input.value = ''; input.disabled = false;
    tTime.textContent = DURATION; tWpm.textContent = '0'; tAcc.textContent = '100';
    render('');
  }
  input.addEventListener('input', function () {
    if (finished) return;
    if (!started) {
      started = true; startTs = Date.now();
      timer = setInterval(function () {
        var left = DURATION - Math.floor((Date.now() - startTs) / 1000);
        tTime.textContent = Math.max(left, 0);
        stats(input.value);
        if (left <= 0) finish();
      }, 250);
    }
    var v = input.value;
    if (v.length >= target.length) { v = v.slice(0, target.length); input.value = v; render(v); finish(); return; }
    render(v); stats(v);
  });
  $('#t-reset').addEventListener('click', function () { reset(); input.focus(); });
  reset();

  /* ---------- contact form (opens the visitor's email app) ---------- */
  var form = $('#form'), note = $('#form-note');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = form.name, m = form.email, msg = form.message, ok = true;
    [n, m, msg].forEach(function (f) { f.classList.remove('err'); });
    if (!n.value.trim()) { n.classList.add('err'); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim())) { m.classList.add('err'); ok = false; }
    if (!msg.value.trim()) { msg.classList.add('err'); ok = false; }
    if (!ok) { note.className = 'form-note error'; note.textContent = 'Please fill in your name, a valid email and a message.'; return; }
    var subject = 'Portfolio enquiry from ' + n.value.trim();
    var body = msg.value.trim() + '\n\n' + n.value.trim() + '\n' + m.value.trim();
    window.location.href = 'mailto:yograjlodhi786@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    note.className = 'form-note ok';
    note.textContent = 'Opening your email app. If nothing opens, write to yograjlodhi786@gmail.com.';
  });

  $('#year').textContent = new Date().getFullYear();
})();
