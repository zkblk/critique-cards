// Critique Cards. Plain JavaScript, no dependencies.
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var card = $('card');
  var scaler = $('scaler');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- interface copy ----------
  var T = {
    en: {
      saved: 'Kept', lede: 'Draw a card. Ask the question. Let the author answer.',
      hint: 'Tap the deck.', pass: 'Pass', keep: 'Keep',
      made: 'Made in Gothenburg with love by', more: 'More tools for designers:',
      aboutTitle: 'Questions for design critique',
      aboutLead: "A deck of 88 open questions. Use it on your own work, a teammate's, or something an AI made.",
      step1: 'Tap the deck. A random question turns over.',
      step2: 'Read it aloud. The person who made the design answers.',
      step3: 'Keep the questions worth asking again, pass on the rest. Copy the kept ones as notes or as an AI prompt.',
      narrow: 'Narrow the deck',
      credit: 'Free and open source. Inspired by Design Critique Cards by David de Léon.',
      keptTitle: 'Kept questions',
      keptEmpty: 'Nothing kept yet. Keep a question and it will wait for you here.',
      copyList: 'Copy list', copyPrompt: 'Copy as AI prompt', clear: 'Clear', close: 'Close',
      questions: 'questions', backSub: 'QUESTIONS',
      turn: 'Turn over a card', cardOpen: 'Swipe right to keep, left to pass.',
      aboutLabel: 'About', langLabel: 'Byt till svenska', langCode: 'SV',
      listHead: 'Questions from this critique',
      copiedList: 'Copied. Paste it into your notes.',
      copiedPrompt: 'Copied. Paste it into your AI assistant together with the design.',
      copyFail: 'Copying is blocked here. Select the questions and copy them by hand.',
      prompt: 'You are a design critic. I will share a design with you. Ask me the questions below one at a time. ' +
        'After each answer, point out what I have not thought through, then move to the next question. ' +
        'Do not suggest solutions until every question has been asked.'
    },
    sv: {
      saved: 'Behållna', lede: 'Dra ett kort. Ställ frågan. Låt den som gjort designen svara.',
      hint: 'Tryck på kortleken.', pass: 'Skippa', keep: 'Behåll',
      made: 'Gjord i Göteborg med kärlek av', more: 'Fler verktyg för designers:',
      aboutTitle: 'Frågor för designkritik',
      aboutLead: 'En kortlek med 88 öppna frågor. Använd den på ditt eget arbete, en kollegas eller något en AI har gjort.',
      step1: 'Tryck på kortleken. En slumpad fråga vänds upp.',
      step2: 'Läs den högt. Den som gjort designen svarar.',
      step3: 'Behåll frågorna som gav något, skippa resten. Kopiera de behållna som anteckningar eller som AI-prompt.',
      narrow: 'Välj skede',
      credit: 'Gratis och öppen källkod. Inspirerad av Design Critique Cards av David de Léon.',
      keptTitle: 'Behållna frågor',
      keptEmpty: 'Inget behållet än. Behåll en fråga så väntar den här.',
      copyList: 'Kopiera lista', copyPrompt: 'Kopiera som AI-prompt', clear: 'Rensa', close: 'Stäng',
      questions: 'frågor', backSub: 'FRÅGOR',
      turn: 'Vänd upp ett kort', cardOpen: 'Svep höger för att behålla, vänster för att skippa.',
      aboutLabel: 'Om', langLabel: 'Switch to English', langCode: 'EN',
      listHead: 'Frågor från kritiken',
      copiedList: 'Kopierat. Klistra in i dina anteckningar.',
      copiedPrompt: 'Kopierat. Klistra in hos din AI-assistent tillsammans med designen.',
      copyFail: 'Det går inte att kopiera här. Markera frågorna och kopiera dem för hand.',
      prompt: 'Du är designkritiker. Jag delar en design med dig. Ställ frågorna nedan en i taget. ' +
        'Efter varje svar pekar du på det jag inte har tänkt igenom och går sedan vidare till nästa fråga. ' +
        'Föreslå inga lösningar förrän alla frågor är ställda.'
    }
  };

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

  // ---------- state ----------
  var state = { lang: 'en', stage: 'all', open: false, current: -1, pool: [], kept: [], busy: false };
  var browserSv = (navigator.language || '').toLowerCase().indexOf('sv') === 0;

  try {
    var saved = JSON.parse(localStorage.getItem('critique-cards') || '{}');
    if (Array.isArray(saved.kept)) state.kept = saved.kept.filter(function (i) { return CARDS[i]; });
    if (saved.stage && STAGES.some(function (s) { return s.id === saved.stage; })) state.stage = saved.stage;
    if (saved.lang === 'en' || saved.lang === 'sv') state.lang = saved.lang;
    else if (browserSv) state.lang = 'sv';
  } catch (e) {
    if (browserSv) state.lang = 'sv';
  }

  function save() {
    try {
      localStorage.setItem('critique-cards', JSON.stringify({ kept: state.kept, stage: state.stage, lang: state.lang }));
    } catch (e) { /* storage is optional */ }
  }
  function t(key) { return T[state.lang][key]; }
  function q(i) { return CARDS[i][state.lang === 'sv' ? 2 : 1]; }

  function inStage(i) {
    return state.stage === 'all' || SUITS[CARDS[i][0]].stages.indexOf(state.stage) >= 0;
  }
  function refill() {
    var pool = [];
    for (var i = 0; i < CARDS.length; i++) if (inStage(i) && i !== state.current) pool.push(i);
    for (var j = pool.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var tmp = pool[j]; pool[j] = pool[r]; pool[r] = tmp;
    }
    state.pool = pool;
  }
  function pickNext() {
    if (!state.pool.length) refill();
    state.current = state.pool.pop();
  }

  // ---------- rendering ----------
  function renderBacks() {
    var back = '<span class="back"><span class="back-frame">' +
      '<svg aria-hidden="true" width="84" height="84" viewBox="0 0 84 84" fill="none" stroke="#FFF8EE" stroke-width="1.5" stroke-linejoin="round">' +
      '<path d="M42 4l38 38-38 38L4 42z"/><path d="M42 16l26 26-26 26-26-26z"/><path d="M42 30l12 12-12 12-12-12z" fill="#FFF8EE"/></svg>' +
      '<span class="back-word">CRITIQUE</span><span class="back-sub">' + CARDS.length + ' ' + t('backSub') + '</span></span></span>';
    document.querySelectorAll('[data-back]').forEach(function (el) { el.innerHTML = back; });
  }

  function renderCard() {
    if (state.current < 0) return;
    var c = CARDS[state.current];
    var s = SUITS[c[0]];
    var text = q(state.current);
    $('qRoman').textContent = s.roman;
    $('qSuit').textContent = s.name[state.lang];
    $('qIconA').setAttribute('d', s.icon);
    $('qIconB').setAttribute('d', s.icon);
    $('qText').textContent = text;
    $('qText').classList.toggle('is-long', text.length > 84);
    $('qPanel').style.background = panel(PALETTES[s.pal]);
    var keys = s.keys[state.lang];
    $('k1').textContent = keys[0]; $('k2').textContent = keys[1];
    $('k3').textContent = keys[2]; $('k4').textContent = keys[3];
  }

  function renderOpen() {
    card.classList.toggle('is-open', state.open);
    $('hint').hidden = state.open;
    $('choice').hidden = !state.open;
    document.body.classList.toggle('has-open', state.open);
    card.setAttribute('aria-label', state.open ? q(state.current) + ' ' + t('cardOpen') : t('turn'));
    $('live').textContent = state.open ? SUITS[CARDS[state.current][0]].name[state.lang] + '. ' + q(state.current) : '';
  }

  function renderStages() {
    var wrap = $('stages');
    wrap.innerHTML = '';
    STAGES.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'stage';
      b.textContent = s.label[state.lang];
      b.setAttribute('aria-pressed', String(s.id === state.stage));
      b.addEventListener('click', function () { setStage(s.id); });
      wrap.appendChild(b);
    });
    var st = STAGES.filter(function (s) { return s.id === state.stage; })[0];
    var n = 0;
    for (var i = 0; i < CARDS.length; i++) if (inStage(i)) n++;
    $('stageNote').textContent = st.note[state.lang] + '. ' + n + ' ' + t('questions') + '.';
  }

  function renderKept() {
    $('keptCount').textContent = state.kept.length;
    var list = $('keptList');
    list.innerHTML = '';
    state.kept.forEach(function (i) {
      var li = document.createElement('li');
      var a = document.createElement('span'); a.className = 'kept-suit'; a.textContent = SUITS[CARDS[i][0]].name[state.lang];
      var b = document.createElement('span'); b.className = 'kept-q'; b.textContent = q(i);
      li.appendChild(a); li.appendChild(b); list.appendChild(li);
    });
    var tray = $('trayList');
    tray.innerHTML = '';
    state.kept.slice().reverse().forEach(function (i) {
      var li = document.createElement('li');
      var a = document.createElement('span'); a.className = 'kept-suit'; a.textContent = SUITS[CARDS[i][0]].name[state.lang];
      var b = document.createElement('span'); b.className = 'kept-q'; b.textContent = q(i);
      li.appendChild(a); li.appendChild(b); tray.appendChild(li);
    });
    var has = state.kept.length > 0;
    $('tray').hidden = !has;
    $('keptEmpty').hidden = has;
    $('keptActions').hidden = !has;
    $('clearKept').hidden = !has;
    $('copyNote').textContent = '';
  }

  function renderLang() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
    document.querySelectorAll('[data-label]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-label'))); });
    $('lang').textContent = t('langCode');
    $('lang').setAttribute('aria-label', t('langLabel'));
    $('openAbout').setAttribute('aria-label', t('aboutLabel'));
    renderBacks(); renderCard(); renderOpen(); renderStages(); renderKept();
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

  // ---------- drawing ----------
  function draw() {
    if (state.busy || state.open) return;
    pickNext(); renderCard();
    state.open = true;
    renderOpen();
  }

  // keep: the card leaves to the right and joins the kept ones.
  // pass: the card drops back down into the deck.
  function decide(kind) {
    if (state.busy || !state.open) return;
    if (kind === 'keep' && state.kept.indexOf(state.current) < 0) {
      state.kept.push(state.current); save(); renderKept();
    }
    if (reduce.matches) { pickNext(); renderCard(); renderOpen(); return; }
    state.busy = true;
    card.classList.remove('is-hover', 'is-drag');
    card.classList.add('is-fly');
    setStamp(kind === 'keep' ? 1 : -1);
    if (kind === 'keep') setPose(560, 0, 0, -20); else setPose(-140, 0, 0, 640);
    setTimeout(function () {
      card.classList.remove('is-fly');
      card.classList.add('is-snap');
      state.open = false; renderOpen();
      setPose(0, 0, 0, 0); setStamp(0);
      pickNext(); renderCard();
      void card.offsetWidth;
      setTimeout(function () {
        card.classList.remove('is-snap');
        state.open = true; renderOpen();
        state.busy = false;
      }, 60);
    }, 320);
  }

  function setStamp(v) {
    card.style.setProperty('--keep', Math.max(0, Math.min(1, v)));
    card.style.setProperty('--pass', Math.max(0, Math.min(1, -v)));
  }
  function setPose(x, rx, ry, y) {
    card.style.setProperty('--x', x + 'px');
    card.style.setProperty('--y', (y || 0) + 'px');
    card.style.setProperty('--rz', (x / 22) + 'deg');
    card.style.setProperty('--rx', rx + 'deg');
    card.style.setProperty('--ry', ry + 'deg');
  }
  function setGlare(px, py) {
    card.style.setProperty('--gx', Math.round(px * 100) + '%');
    card.style.setProperty('--gy', Math.round(py * 100) + '%');
    card.style.setProperty('--ga', ((px - 0.5) * 50) + 'deg');
  }

  // ---------- pointer: tilt, shine, swipe ----------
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
      setStamp(drag.dx / 90);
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
    else { setPose(0, 0, 0); setStamp(0); }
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
    if (!state.open) draw();
  });
  card.addEventListener('keydown', function (e) {
    if (!state.open) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); decide('keep'); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); decide('pass'); }
  });

  $('keep').addEventListener('click', function () { decide('keep'); });
  $('pass').addEventListener('click', function () { decide('pass'); });
  $('lang').addEventListener('click', function () {
    state.lang = state.lang === 'en' ? 'sv' : 'en';
    save(); renderLang(); fit();
  });

  // Move the shine with the phone where the browser allows it without a prompt.
  if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function') {
    window.addEventListener('deviceorientation', function (e) {
      if (drag || state.busy || reduce.matches || e.gamma == null || e.beta == null) return;
      setGlare(Math.min(1, Math.max(0, 0.5 + e.gamma / 60)), Math.min(1, Math.max(0, 0.5 + (e.beta - 45) / 60)));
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
      if (e.target === d || (e.target.closest && e.target.closest('[data-close]'))) d.close();
    });
  });
  $('openAbout').addEventListener('click', function () { openSheet('about'); });
  $('openKept').addEventListener('click', function () { renderKept(); openSheet('kept'); });

  function keptLines() {
    return state.kept.map(function (i, n) { return (n + 1) + '. ' + q(i); }).join('\n');
  }
  function copy(text, done) {
    var note = $('copyNote');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { note.textContent = done; },
        function () { note.textContent = t('copyFail'); });
    } else {
      note.textContent = t('copyFail');
    }
  }
  $('copyList').addEventListener('click', function () { copy(t('listHead') + '\n\n' + keptLines(), t('copiedList')); });
  $('copyPrompt').addEventListener('click', function () { copy(t('prompt') + '\n\n' + keptLines(), t('copiedPrompt')); });
  $('clearKept').addEventListener('click', function () { state.kept = []; save(); renderKept(); });

  // ---------- fit the card to the screen ----------
  function fit() {
    var w = Math.min(window.innerWidth, 520) - 56;
    var used = 0;
    ['.top', '.lede', '.actions', '.foot'].forEach(function (s) {
      var el = document.querySelector(s);
      if (el) used += el.getBoundingClientRect().height;
    });
    var h = window.innerHeight - used - 130;
    var k = Math.max(0.72, Math.min(1.1, w / 322, h / 536));
    scaler.style.setProperty('--k', k.toFixed(3));
  }
  window.addEventListener('resize', fit);

  renderLang();
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
