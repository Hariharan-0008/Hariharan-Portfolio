/* Hariharan Tamilselvan: portfolio interactions (vanilla JS, no dependencies) */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var EMAIL = 'hariharantamilselvan08@gmail.com';

  /* ---------- Navigation ---------- */
  var nav = $('#nav'), toggle = $('#navToggle'), menu = $('#navMenu');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }
  toggle.addEventListener('click', function (e) { e.stopPropagation(); setMenu(!nav.classList.contains('open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('click', function (e) { if (nav.classList.contains('open') && !nav.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });
  /* keep hidden menu links out of the tab order */
  function syncInert() { var o = nav.classList.contains('open'); $$('a', menu).forEach(function (a) { a.tabIndex = o ? 0 : -1; }); }
  new MutationObserver(syncInert).observe(nav, { attributes: true, attributeFilter: ['class'] }); syncInert();

  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* active section indicator */
  var map = { home: 'home', about: 'about', projects: 'projects', focus: 'projects', experience: 'experience', skills: 'skills', profiles: 'skills', faq: 'contact', contact: 'contact' };
  var links = $$('a.link', menu);
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var k = map[en.target.id];
        links.forEach(function (l) { l.classList.toggle('active', l.dataset.s === k); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { so.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  /* Once an element has finished revealing, .rv is released so the element's own
     hover/tilt transforms and transitions take over (the reveal rule would otherwise override them). */
  function release(el) {
    var done = false;
    function fin() { if (done) return; done = true; el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); }
    el.addEventListener('transitionend', function h(e) {
      if (e.target !== el || e.propertyName !== 'opacity') return;
      el.removeEventListener('transitionend', h); fin();
    });
    setTimeout(fin, 1900 + (parseFloat(el.style.getPropertyValue('--d')) || 0) * 90);
  }
  var rv = $$('.rv');
  if (reduce || !('IntersectionObserver' in window)) { rv.forEach(function (el) { el.classList.add('in'); }); }
  else {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); release(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(function (el) { ro.observe(el); });
  }

  /* ---------- Rotating hero statements ---------- */
  var heroLines = $$('.hero-rotator .hero-line'), heroLineIndex = 0, heroLineTimer = 0;
  if (heroLines.length > 1 && !reduce) {
    heroLineTimer = window.setInterval(function () {
      heroLines[heroLineIndex].classList.remove('is-current');
      heroLineIndex = (heroLineIndex + 1) % heroLines.length;
      heroLines[heroLineIndex].classList.add('is-current');
    }, 3600);
  }

  /* ---------- Compact automatic hero project deck ---------- */
  var deck = $('#stack');
  if (deck) {
    var deckCards = $$('.deck-card', deck), deckDots = $$('.deck-dot', deck), deckIndex = 0, deckTimer = 0;
    function showDeck(next) {
      deckIndex = next % deckCards.length;
      deckCards.forEach(function (card, i) {
        card.classList.remove('is-front', 'is-middle', 'is-back');
        card.classList.add(i === deckIndex ? 'is-front' : i === (deckIndex + 1) % deckCards.length ? 'is-middle' : 'is-back');
        card.setAttribute('aria-hidden', String(i !== deckIndex));
      });
      deckDots.forEach(function (dot, i) { dot.classList.toggle('is-active', i === deckIndex); });
    }
    if (deckCards.length) {
      showDeck(0);
      if (!reduce && deckCards.length > 1) {
        deckTimer = window.setInterval(function () { showDeck(deckIndex + 1); }, 3600);
        deck.addEventListener('mouseenter', function () { window.clearInterval(deckTimer); });
        deck.addEventListener('mouseleave', function () { window.clearInterval(deckTimer); deckTimer = window.setInterval(function () { showDeck(deckIndex + 1); }, 3600); });
        deck.addEventListener('focusin', function () { window.clearInterval(deckTimer); });
        deck.addEventListener('focusout', function () { window.clearInterval(deckTimer); deckTimer = window.setInterval(function () { showDeck(deckIndex + 1); }, 3600); });
      }
    }
  }

  /* ---------- Scroll-linked project showcase ---------- */
  var projectEntries = $$('.project-entry'), projectPreviews = $$('.stage-preview');
  var stageCount = $('#stageCount'), stageProgress = $('#stageProgress'), projectStage = $('.project-stage');
  if (projectStage) {
    projectStage.classList.add('morph-ready');
    if ('IntersectionObserver' in window && !reduce) {
      var stageEntrance = new IntersectionObserver(function (items) {
        items.forEach(function (item) {
          if (item.isIntersecting) { projectStage.classList.remove('morph-ready'); projectStage.classList.add('morph-in'); stageEntrance.disconnect(); }
        });
      }, { threshold: 0.18 });
      stageEntrance.observe(projectStage);
    } else { projectStage.classList.remove('morph-ready'); projectStage.classList.add('morph-in'); }
  }
  function activateProject(key, index) {
    projectEntries.forEach(function (entry) { entry.classList.toggle('is-active', entry.dataset.project === key); });
    projectPreviews.forEach(function (preview) {
      var active = preview.dataset.preview === key;
      preview.classList.toggle('is-active', active);
      preview.setAttribute('aria-hidden', String(!active));
    });
    if (stageCount) stageCount.textContent = String(index + 1).padStart(2, '0') + ' — ' + String(projectEntries.length).padStart(2, '0');
    if (stageProgress) stageProgress.style.width = ((index + 1) / projectEntries.length * 100) + '%';
  }
  if (projectEntries.length && projectPreviews.length) {
    if ('IntersectionObserver' in window && !reduce) {
      var activeProjectObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var index = projectEntries.indexOf(entry.target);
          if (index >= 0) activateProject(entry.target.dataset.project, index);
        });
      }, { rootMargin: '-38% 0px -42% 0px', threshold: 0 });
      projectEntries.forEach(function (entry) { activeProjectObserver.observe(entry); });
    } else {
      activateProject(projectEntries[0].dataset.project, 0);
    }
  }

  /* ---------- FAQ (tabs + single-open accordion) ---------- */
  var FAQ = {
    general: [
      ['Who is Hariharan Tamilselvan?', 'I\'m a Computer Science and Engineering student and aspiring full stack developer from Coimbatore, India. I enjoy building practical applications and learning through hands-on projects.'],
      ['What are you currently studying?', 'I\'m pursuing a B.E. in Computer Science and Engineering at Karpagam Academy of Higher Education.'],
      ['What areas of development interest you?', 'Web development and software development. I like building practical applications and exploring new technologies.'],
      ['Where are you based?', 'I\'m based in Coimbatore, India.']
    ],
    projects: [
      ['What projects have you built?', 'I have built BankEase, a Java bank management system with a separate web demo; StudyFlow, a student planner for tasks and deadlines; and Spendly, an expense tracker with transaction and analytics features.'],
      ['What technologies were used?', 'BankEase uses Java, OOP, ArrayList and file handling in its console version, with a separate HTML, CSS and JavaScript web demo. StudyFlow uses HTML, CSS, JavaScript and Local Storage. Spendly uses HTML, CSS, JavaScript and Charts.'],
      ['Can I try your projects?', 'Yes. Try the <a href="https://hariharan-0008.github.io/BankEase-Web-Demo/" target="_blank" rel="noopener noreferrer">BankEase web demo</a>, <a href="https://hariharan-0008.github.io/StudyFlow-Student-Planner/" target="_blank" rel="noopener noreferrer">StudyFlow</a> and <a href="https://hariharan-0008.github.io/Spendly-Smart-Expense-Tracker/" target="_blank" rel="noopener noreferrer">Spendly</a>.'],
      ['Where can I find your source code?', 'On GitHub: <a href="https://github.com/Hariharan-0008/BankEase-Bank-Management-System" target="_blank" rel="noopener noreferrer">BankEase Java repository</a>, <a href="https://github.com/Hariharan-0008/BankEase-Web-Demo" target="_blank" rel="noopener noreferrer">BankEase web repository</a>, <a href="https://github.com/Hariharan-0008/StudyFlow-Student-Planner" target="_blank" rel="noopener noreferrer">StudyFlow repository</a> and <a href="https://github.com/hariharan-0008/Spendly-Smart-Expense-Tracker" target="_blank" rel="noopener noreferrer">Spendly repository</a>. My profile is <a href="https://github.com/Hariharan-0008" target="_blank" rel="noopener noreferrer">github.com/Hariharan-0008</a>.']
    ],
    skills: [
      ['Which programming languages do you know?', 'Java, C, C++ and Python.'],
      ['What web technologies do you work with?', 'HTML, CSS and JavaScript.'],
      ['Are you interested in learning new technologies?', 'Absolutely. I enjoy exploring new technologies and continuously improving my skills through hands-on projects and learning experiences.']
    ],
    contact: [
      ['How can I contact you?', 'Email me at <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>, use the contact form on this page, or reach out on <a href="https://www.linkedin.com/in/hariharan-tamilselvan-1b6708324/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.'],
      ['Are you open to internship opportunities?', 'I\'ve completed two internships, a Full Stack Development Internship at Stasis Artis (June 2026) and a Web Development Internship at Gateway Software Solutions (June 2025). If you have an opportunity, I\'d be happy to hear from you.'],
      ['Where can I find your professional profiles?', '<a href="https://www.linkedin.com/in/hariharan-tamilselvan-1b6708324/" target="_blank" rel="noopener noreferrer">LinkedIn</a>, <a href="https://github.com/Hariharan-0008" target="_blank" rel="noopener noreferrer">GitHub</a>, <a href="https://leetcode.com/u/Hariharan_Tamilselvan08/" target="_blank" rel="noopener noreferrer">LeetCode</a>, <a href="https://www.hackerrank.com/profile/hariharantamils1" target="_blank" rel="noopener noreferrer">HackerRank</a> and <a href="https://www.instagram.com/hariharan_tamilselvan08/" target="_blank" rel="noopener noreferrer">Instagram</a>.']
    ]
  };
  var list = $('#faqList'), tabs = $$('.tab');
  var PLUS = '<span class="pm" aria-hidden="true"><svg class="ico"><use href="#i-plus"/></svg></span>';
  function renderFaq(cat) {
    list.innerHTML = '';
    FAQ[cat].forEach(function (qa, i) {
      var id = cat + '-' + i, item = document.createElement('div');
      item.className = 'qa';
      item.innerHTML = '<h3 style="font:inherit"><button type="button" aria-expanded="false" aria-controls="a-' + id + '" id="q-' + id + '"><span>' + qa[0] + '</span>' + PLUS + '</button></h3>' +
        '<div class="ans" id="a-' + id + '" role="region" aria-labelledby="q-' + id + '"><div><p>' + qa[1] + '</p></div></div>';
      list.appendChild(item);
    });
    list.setAttribute('aria-labelledby', 'tab-' + cat);
  }
  function selectTab(t, focus) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; });
    renderFaq(t.dataset.cat); if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (n) { e.preventDefault(); selectTab(tabs[(i + n + tabs.length) % tabs.length], true); }
    });
  });
  list.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var item = b.closest('.qa'), willOpen = !item.classList.contains('open');
    $$('.qa.open', list).forEach(function (o) { o.classList.remove('open'); $('button', o).setAttribute('aria-expanded', 'false'); });
    if (willOpen) { item.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  });
  renderFaq('general');

  /* ---------- Contact form (validated, mailto-based) ---------- */
  var form = $('#cform'), status = $('#status');
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function check(input, ok) { input.closest('.field').classList.toggle('err', !ok); input.setAttribute('aria-invalid', String(!ok)); return ok; }
  var fName = $('#cName'), fEmail = $('#cEmail'), fMsg = $('#cMsg');
  [[fName, function () { return fName.value.trim().length > 0; }], [fEmail, function () { return emailRe.test(fEmail.value.trim()); }], [fMsg, function () { return fMsg.value.trim().length > 0; }]]
    .forEach(function (p) { p[0].addEventListener('input', function () { if (p[0].closest('.field').classList.contains('err')) check(p[0], p[1]()); }); p[0].addEventListener('blur', function () { if (p[0].value) check(p[0], p[1]()); }); });
  var lastBody = '';
  form.addEventListener('submit', function (e) {
    e.preventDefault(); status.className = 'status'; status.textContent = '';
    var a = check(fName, fName.value.trim().length > 0), b = check(fEmail, emailRe.test(fEmail.value.trim())), c = check(fMsg, fMsg.value.trim().length > 0);
    if (!(a && b && c)) { status.classList.add('bad'); status.textContent = 'Please fix the highlighted fields.'; (a ? (b ? fMsg : fEmail) : fName).focus(); return; }
    var subject = 'Portfolio enquiry from ' + fName.value.trim();
    lastBody = 'Name: ' + fName.value.trim() + '\nEmail: ' + fEmail.value.trim() + '\n\n' + fMsg.value.trim();
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lastBody);
    status.classList.add('ok');
    status.innerHTML = 'Your email app should open with the message ready. It is only sent when you press send there. Nothing opened? <button type="button" id="copyMsg">Copy message</button>';
  });
  status.addEventListener('click', function (e) {
    if (e.target.id !== 'copyMsg') return;
    var done = function () { status.textContent = 'Copied. Please email it to ' + EMAIL + '.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(lastBody).then(done, function () { status.textContent = 'Please email me directly at ' + EMAIL + '.'; });
    else status.textContent = 'Please email me directly at ' + EMAIL + '.';
  });

  /* ---------- Footer: fit name to container width ---------- */
  var big = $('#bigname');
  function fit() {
    big.style.fontSize = '100px'; big.style.display = 'inline-block';
    var w = big.scrollWidth, avail = big.parentElement.clientWidth - parseFloat(getComputedStyle(big.parentElement).paddingLeft) * 2;
    big.style.fontSize = Math.floor(100 * avail / w * 0.995) + 'px'; big.style.display = 'block';
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); fit();
  window.addEventListener('resize', fit);

  $('#year').textContent = new Date().getFullYear();
})();

/* =====================================================================
   Cursor interactions: spotlight, custom cursor, card tilt + lighting,
   magnetic buttons. Mouse/pen only; skipped on touch and for reduced motion.
   One pointermove listener + one rAF loop that sleeps when idle.
   ===================================================================== */
(function () {
  'use strict';
  if (!window.PointerEvent || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var root = document.documentElement, nav = document.getElementById('nav');
  var CARD = '.proj,.fcard,.pcard,.chip,.fact,.qa,.cvisual,.portrait';
  var LINK = 'a,button,[role="tab"],label,summary';
  var TEXT = 'input,textarea,select';
  var MAGNET = '.btn,.plus,.soc,.totop,.contact-cta';

  var dot, ring, glow, enabled = false, raf = 0, cardDirty = false;
  var m = { x: -200, y: -200 }, r = { x: -200, y: -200 }, g = { x: -200, y: -200 };
  var card = null, magnets = [];

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function flag(el, cls, on) { if (el.classList.contains(cls) !== on) el.classList.toggle(cls, on); }

  function build() {
    glow = document.createElement('div'); glow.className = 'cursor-glow'; glow.setAttribute('aria-hidden', 'true');
    dot = document.createElement('div'); dot.className = 'cur-dot'; dot.setAttribute('aria-hidden', 'true');
    ring = document.createElement('div'); ring.className = 'cur-ring'; ring.setAttribute('aria-hidden', 'true'); ring.appendChild(document.createElement('i'));
    document.body.appendChild(glow); document.body.appendChild(ring); document.body.appendChild(dot);
    Array.prototype.forEach.call(document.querySelectorAll(MAGNET), function (el) { magnets.push({ el: el, x: 0, y: 0, on: false }); });
  }

  function resetCard() {
    if (!card) return;
    ['--rx', '--ry', '--tx', '--ty'].forEach(function (p) { card.style.removeProperty(p); });
    card.classList.remove('tilting'); card = null;
  }
  function resetMagnets() { magnets.forEach(function (s) { s.x = s.y = 0; s.on = false; s.el.style.translate = ''; }); }

  function enable() {
    if (!dot) build();
    r.x = g.x = m.x; r.y = g.y = m.y;
    root.classList.add('has-cursor'); glow.style.opacity = '1'; enabled = true;
  }
  function disable() {
    if (!enabled) return;
    enabled = false; root.classList.remove('has-cursor', 'cursor-out'); glow.style.opacity = '0';
    resetCard(); resetMagnets();
  }

  function setState(t) {
    var link = t.closest(LINK), text = t.closest(TEXT);
    var isLink = !!link && !text, isText = !!text, isView = !link && !text && !!t.closest('.proj-visual');
    flag(ring, 'is-link', isLink); flag(dot, 'is-link', isLink);
    flag(ring, 'is-text', isText); flag(dot, 'is-text', isText);
    flag(ring, 'is-view', isView);
    var c = t.closest(CARD);
    if (c !== card) {
      resetCard(); card = c;
      /* tilt only once the reveal animation has released the card */
      if (c && c.classList.contains('proj') && !c.classList.contains('rv')) c.classList.add('tilting');
    }
  }

  function onMove(e) {
    if (e.pointerType === 'touch') { disable(); return; }
    m.x = e.clientX; m.y = e.clientY;
    if (!enabled) enable();
    else if (root.classList.contains('cursor-out')) { r.x = g.x = m.x; r.y = g.y = m.y; root.classList.remove('cursor-out'); }
    if (e.target && e.target.closest) setState(e.target);
    cardDirty = true; schedule();
  }

  function schedule() { if (!raf) raf = requestAnimationFrame(tick); }

  function tick() {
    raf = 0; var busy = false;
    r.x += (m.x - r.x) * 0.22; r.y += (m.y - r.y) * 0.22;
    g.x += (m.x - g.x) * 0.1;  g.y += (m.y - g.y) * 0.1;
    if (Math.abs(m.x - r.x) > 0.1 || Math.abs(m.y - r.y) > 0.1 || Math.abs(m.x - g.x) > 0.2 || Math.abs(m.y - g.y) > 0.2) busy = true;
    dot.style.transform = 'translate3d(' + m.x + 'px,' + m.y + 'px,0)';
    ring.style.transform = 'translate3d(' + r.x.toFixed(1) + 'px,' + r.y.toFixed(1) + 'px,0)';
    glow.style.transform = 'translate3d(' + g.x.toFixed(1) + 'px,' + g.y.toFixed(1) + 'px,0)';

    /* reads first (card + magnet rects) ... */
    var b = (card && cardDirty) ? card.getBoundingClientRect() : null;
    var navOpen = nav && nav.classList.contains('open'), vh = window.innerHeight, out = root.classList.contains('cursor-out');
    var plan = [];
    for (var i = 0; i < magnets.length; i++) {
      var s = magnets[i], el = s.el;
      if (el.closest('.menu') && !navOpen) { if (s.on) plan.push([s, 0, 0, false]); continue; }
      var rc = el.getBoundingClientRect();
      if (!rc.width || rc.bottom < -80 || rc.top > vh + 80) { if (s.on) plan.push([s, 0, 0, false]); continue; }
      var dx = m.x - (rc.left + rc.width / 2 - s.x), dy = m.y - (rc.top + rc.height / 2 - s.y);
      var inside = !out && Math.abs(dx) < rc.width / 2 + 48 && Math.abs(dy) < rc.height / 2 + 48;
      var max = rc.width > 240 ? 3 : 7;
      plan.push([s, inside ? clamp(dx * 0.2, -max, max) : 0, inside ? clamp(dy * 0.25, -max, max) : 0, inside]);
    }
    /* ... then writes */
    if (b) {
      var px = m.x - b.left, py = m.y - b.top, nx = px / b.width * 2 - 1, ny = py / b.height * 2 - 1;
      card.style.setProperty('--mx', px.toFixed(1) + 'px'); card.style.setProperty('--my', py.toFixed(1) + 'px');
      card.style.setProperty('--tx', nx.toFixed(3)); card.style.setProperty('--ty', ny.toFixed(3));
      if (card.classList.contains('tilting')) {
        card.style.setProperty('--ry', (nx * 3.2).toFixed(2) + 'deg'); card.style.setProperty('--rx', (-ny * 2.6).toFixed(2) + 'deg');
      }
      cardDirty = false;
    }
    plan.forEach(function (p) {
      var s = p[0]; s.x += (p[1] - s.x) * 0.2; s.y += (p[2] - s.y) * 0.2;
      var settled = Math.abs(p[1] - s.x) < 0.05 && Math.abs(p[2] - s.y) < 0.05;
      if (settled && !p[3]) { s.x = s.y = 0; s.on = false; s.el.style.translate = ''; }
      else { s.on = true; s.el.style.translate = s.x.toFixed(2) + 'px ' + s.y.toFixed(2) + 'px'; if (!settled) busy = true; }
    });
    if (busy) schedule();
  }

  document.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'touch') { disable(); return; }
    if (enabled) ring.classList.add('is-down');
  }, { passive: true });
  ['pointerup', 'pointercancel', 'dragend'].forEach(function (n) {
    document.addEventListener(n, function () { if (enabled) ring.classList.remove('is-down'); }, { passive: true });
  });
  document.addEventListener('mouseout', function (e) {
    if (e.relatedTarget || !enabled) return;
    root.classList.add('cursor-out'); resetCard(); m.x = m.y = -9999; schedule();
  });
  window.addEventListener('blur', function () { if (enabled) { root.classList.add('cursor-out'); resetCard(); } });
  window.addEventListener('scroll', function () { if (enabled) { cardDirty = !!card; schedule(); } }, { passive: true });
})();
