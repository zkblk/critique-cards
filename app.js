// Critique Cards. Plain JavaScript, no dependencies.
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var card = $('card');
  var scaler = $('scaler');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  var PALETTES = [
    ['#F08A5D', '#9DB9C9', '#B58FC9'],
    ['#F6A6B8', '#F7C59F', '#C9A7E0'],
    ['#7FB7D9', '#F2A765', '#8FD0C8'],
    ['#E7B25A', '#C98BB0', '#8FA9D9'],
    ['#9BC9A5', '#E9A07E', '#A99BD6']
  ];
  function panel(p) {
    return 'linear-gradient(rgba(23,17,31,.4), rgba(23,17,31,.4)), ' +
      'radial-gradient(90% 65% at 90% 100%, ' + p[0] + ' 0%, transparent 72%), ' +
      'radial-gradient(85% 60% at 0% 0%, ' + p[1] + ' 0%, transparent 74%), ' + p[2];
  }

  var BACK = '<span class="back"><span class="back-frame">' +
    '<svg aria-hidden="true" width="84" height="84" viewBox="0 0 84 84" fill="none" stroke="#FFF8EE" stroke-width="1.5" stroke-linejoin="round">' +
    '<path d="M42 4l38 38-38 38L4 42z"/><path d="M42 16l26 26-26 26-26-26z"/><path d="M42 30l12 12-12 12-12-12z" fill="#FFF8EE"/></svg>' +
    '<span class="back-word">CRITIQUE</span><span class="back-sub">' + CARDS.length + ' QUESTIONS</span></span></span>';
  document.querySelectorAll('[data-back]').forEach(function (el) { el.innerHTML = BACK; });

  // ---------- state ----------
  var state = { stage: 'all', open: false, current: -1, pool: [], kept: [], busy: false };

  try {
    var saved = JSON.parse(localStorage.getItem('critique-cards') || '{}');
    if (Array.isArray(saved.kept)) state.kept = saved.kept.filter(function (i) { return CARDS[i]; });
    if (saved.stage && STAGES.some(function (s) { return s.id === saved.stage; })) state.stage = saved.stage;
  } catch (e) { /* storage is optional */ }

  function save() {
    try { localStorage.setItem('critique-cards', JSON.stringify({ kept: state.kept, stage: state.stage })); } catch (e) { /* ignore */ }
  }

  function inStage(i) {
    return state.stage === 'all' || SUITS[CARDS[i][0]].stages.indexOf(state.stage) >= 0;
  }

  function refill() {
    var pool = [];
    for (var i = 0; i < CARDS.length; i++) if (inStage(i) && i !== state.current) pool.push(i);
    for (var j = pool.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var t = pool[j]; pool[j] = pool[r]; pool[r] = t;
    }
    state.pool = pool;
  }

  function next() {
    if (!state.pool.length) refill();
    state.current = state.pool.pop();
    var c = CARDS[state.current];
    var s = SUITS[c[0]];
    $('qRoman').textContent = s.roman;
    $('qSuit').textContent = s.name;
    $('qIconA').setAttribute('d', s.icon);
    $('qIconB').setAttribute('d', s.icon);
    $('qText').textContent = c[1];
    $('qText').classList.toggle('is-long', c[1].length > 84);
    $('qPanel').style.background = panel(PALETTES[s.pal]);
    $('k1').textContent = s.keys[0]; $('k2').textContent = s.keys[1];
    $('k3').textContent = s.keys[2]; $('k4').textContent = s.keys[3];
  }

  // ---------- rendering ----------
  function renderStages() {
    var wrap = $('stages');
    wrap.innerHTML = '';
    STAGES.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'stage';
      b.textContent = s.label;
      b.setAttribute('aria-pressed', String(s.id === state.stage));
      b.addEventListener('click', function () { setStage(s.id); });
      wrap.appendChild(b);
    });
    var st = STAGES.filter(function (s) { return s.id === state.stage; })[0];
    var n = 0;
    for (var i = 0; i < CARDS.length; i++) if (inStage(i)) n++;
    $('stageNote').textContent = st.note + '. ' + n + ' questions.';
  }

  function renderOpen() {
    card.classList.toggle('is-open', state.open);
    $('hint').hidden = state.open;
    $('choice').hidden = !state.open;
    card.setAttribute('aria-label', state.open
      ? 'Question: ' + CARDS[state.current][1] + ' Swipe right to keep, left to pass.'
      : 'Turn over a card');
    $('live').textContent = state.open ? SUITS[CARDS[state.current][0]].name + '. ' + CARDS[state.current][1] : '';
  }

  function renderKept() {
    $('keptCount').textContent = state.kept.length;
    var list = $('keptList');
    list.innerHTML = '';
    state.kept.forEach(function (i) {
      var li = document.createElement('li');
      var a = document.createElement('span'); a.className = 'kept-suit'; a.textContent = SUITS[CARDS[i][0]].name;
      var b = document.createElement('span'); b.className = 'kept-q'; b.textContent = CARDS[i][1];
      li.appendChild(a); li.appendChild(b); list.appendChild(li);
    });
    var has = state.kept.length > 0;
    $('keptEmpty').hidden = has;
    $('keptActions').hidden = !has;
    $('clearKept').hidden = !has;
    $('copyNote').textContent = '';
  }

  function setStage(id) {
    if (state.busy) return;
    state.stage = id;
    state.pool = [];
    save();
    renderStages();
    if (state.open) {
      card.classList.add('is-snap');
      state.open = false; renderOpen();
      void card.offsetWidth;
      card.classList.remove('is-snap');
    }
  }

  // ---------- drawing, keeping, passing ----------
  function draw() {
    if (state.busy || state.open) return;
    next();
    state.open = true;
    renderOpen();
  }

  function decide(kind) {
    if (state.busy || !state.open) return;
    if (kind === 'keep' && state.kept.indexOf(state.current) < 0) {
      state.kept.push(state.current); save(); renderKept();
    }
    if (reduce.matches) { next(); renderOpen(); return; }
    state.busy = true;
    card.classList.remove('is-hover', 'is-drag');
    card.classList.add('is-fly');
    setPose(kind === 'keep' ? 520 : -520, 0, 0);
    setTimeout(function () {
      card.classList.remove('is-fly');
      card.classList.add('is-snap');
      state.open = false; renderOpen();
      setPose(0, 0, 0);
      next();
      void card.offsetWidth;
      setTimeout(function () {
        card.classList.remove('is-snap');
        state.open = true; renderOpen();
        state.busy = false;
      }, 60);
    }, 290);
  }

  function setPose(x, rx, ry) {
    card.style.setProperty('--x', x + 'px');
    card.style.setProperty('--rz', (x / 22) + 'deg');
    card.style.setProperty('--rx', rx + 'deg');
    card.style.setProperty('--ry', ry + 'deg');
  }

  function setGlare(px, py) {
    card.style.setProperty('--gx', Math.round(px * 100) + '%');
    card.style.setProperty('--gy', Math.round(py * 100) + '%');
    card.style.setProperty('--ga', ((px - 0.5) * 50) + 'deg');
  }

  // ---------- pointer: tilt, glare, swipe ----------
  var drag = null;
  var rect = null;
  var moved = false;

  card.addEventListener('pointerdown', function (e) {
    rect = card.getBoundingClientRect();
    moved = false;
    if (!state.open || state.busy) return;
    drag = { x: e.clientX, dx: 0 };
    try { card.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    card.classList.add('is-drag');
    setPose(0, 0, 0);
  });

  card.addEventListener('pointermove', function (e) {
    if (state.busy) return;
    var r = rect || (rect = card.getBoundingClientRect());
    var px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    var py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    setGlare(px, py);
    card.classList.add('is-hover');
    if (drag) {
      drag.dx = e.clientX - drag.x;
      if (Math.abs(drag.dx) > 6) moved = true;
      setPose(drag.dx, 0, 0);
    } else if (!reduce.matches && e.pointerType === 'mouse') {
      setPose(0, (0.5 - py) * 10, (px - 0.5) * 14);
    }
  });

  function release() {
    if (!drag) return;
    var dx = drag.dx;
    drag = null;
    card.classList.remove('is-drag');
    if (dx > 90) decide('keep');
    else if (dx < -90) decide('pass');
    else setPose(0, 0, 0);
  }
  card.addEventListener('pointerup', release);
  card.addEventListener('pointercancel', release);
  card.addEventListener('pointerleave', function () {
    rect = null;
    if (drag || state.busy) return;
    card.classList.remove('is-hover');
    setPose(0, 0, 0);
  });

  card.addEventListener('click', function () {
    if (moved) { moved = false; return; }
    draw();
  });
  card.addEventListener('keydown', function (e) {
    if (!state.open) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); decide('keep'); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); decide('pass'); }
  });

  $('keep').addEventListener('click', function () { decide('keep'); });
  $('pass').addEventListener('click', function () { decide('pass'); });

  // Tilt the shine with the phone where the browser allows it without a prompt.
  if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function') {
    window.addEventListener('deviceorientation', function (e) {
      if (drag || state.busy || reduce.matches || e.gamma == null || e.beta == null) return;
      var px = Math.min(1, Math.max(0, 0.5 + e.gamma / 60));
      var py = Math.min(1, Math.max(0, 0.5 + (e.beta - 45) / 60));
      setGlare(px, py);
      card.classList.add('is-hover');
    });
  }

  // ---------- sheets ----------
  function openSheet(id) {
    var d = $(id);
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
    d.scrollTop = 0;
  }
  document.querySelectorAll('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.hasAttribute('data-close')) d.close();
    });
  });
  $('openAbout').addEventListener('click', function () { openSheet('about'); });
  $('openKept').addEventListener('click', function () { renderKept(); openSheet('kept'); });

  function keptLines() {
    return state.kept.map(function (i, n) { return (n + 1) + '. ' + CARDS[i][1]; }).join('\n');
  }
  function copy(text, done) {
    var note = $('copyNote');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { note.textContent = done; },
        function () { note.textContent = 'Copying is blocked here. Select the questions and copy them by hand.'; });
    } else {
      note.textContent = 'Copying is not available in this browser. Select the questions and copy them by hand.';
    }
  }
  $('copyList').addEventListener('click', function () {
    copy('Questions from this critique\n\n' + keptLines(), 'Copied. Paste it into your notes.');
  });
  $('copyPrompt').addEventListener('click', function () {
    copy('You are a design critic. I will share a design with you. Ask me the questions below one at a time. ' +
      'After each of my answers, point out what I have not thought through, then move to the next question. ' +
      'Do not suggest solutions until every question has been asked.\n\n' + keptLines(),
      'Copied. Paste it into your AI assistant together with the design.');
  });
  $('clearKept').addEventListener('click', function () { state.kept = []; save(); renderKept(); });

  // ---------- fit the card to the screen ----------
  function fit() {
    var w = Math.min(window.innerWidth, 520) - 56;
    var used = 0;
    ['.top', '.lede', '.stages', '.stage-note', '.actions', '.foot'].forEach(function (s) {
      var el = document.querySelector(s);
      if (el) used += el.getBoundingClientRect().height;
    });
    var h = window.innerHeight - used - 150;
    var k = Math.min(1.1, w / 322, h / 536);
    k = Math.max(0.72, k);
    scaler.style.setProperty('--k', k.toFixed(3));
    card.style.setProperty('--k', k.toFixed(3));
  }
  window.addEventListener('resize', fit);

  renderStages();
  renderKept();
  renderOpen();
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
