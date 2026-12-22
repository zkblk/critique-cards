// Syna, critique cards. Plain JavaScript, no dependencies.
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var SPONSOR_URL = '';
  var card = $('card');
  var scaler = $('scaler');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- interface copy ----------
  var T = {
    en: {
      saved: 'Kept', lede: 'Draw a card. Ask the question. Let the author answer.',
      pass: 'Skip', keep: 'Keep',
      made: 'Made in Gothenburg with love by', more: 'also',
      aboutTitle: 'Nobody asked why.',
      s1: 'A design gets shown. Someone says “looks good”. Someone wants the logo bigger. Twenty minutes later nothing has been questioned, and it ships.',
      nameNote: 'Syna is Swedish for inspecting something closely. In poker it means calling: show me your cards.',
      qmark: '“', whyLabel: 'Why this exists', originLabel: 'Where the cards come from',
      me1: 'I am Alexander, a designer in Gothenburg. I know that meeting.',
      o1: 'The idea is old. Critique by questions comes from the art school studio: you show the work, others ask. Card decks for creative work have been around since the 1970s.',
      o2: 'My starting point is a Swedish one: Design Critique Cards by David de Léon in Malmö, 2016. I have his deck. This is my version for the browser: ' + CARDS.length + ' newly written questions, some of them about AI and vibe design.',
      s2: 'With AI it goes faster. A model hands you a finished-looking screen in a minute. It looks done, so nobody asks why it is the way it is.',
      s3: 'So this deck asks. One question at a time. The question comes from the card, not from you, so nobody takes it personally.',
      s4: 'Designers checking their own work. Developers and product people who have to judge a design. Anyone about to ship something a model made.',
      whoLabel: 'Who it is for', howLabel: 'How to play',
      how1: 'Tap the deck.', how2: 'Read the question aloud.', how3: 'Whoever made the design answers.', how4: 'Keep the questions that hit, skip the rest.',
      deckTitle: 'Where is the work?',
      credit: 'Free and open source.',
      keptTitle: 'Kept questions',
      keptEmpty: 'Nothing kept yet. Keep a question and it will wait for you here.',
      putBack: 'Put back', undo: 'Undo', removeCard: 'Remove',
      tagline: 'A deck of ' + CARDS.length + ' critique questions for designers and product teams.',
      filterWord: 'Filter',
      hint: 'About Syna', filterLabel: 'Filter the deck',
      authorLabel: 'From the maker', linksLabel: 'More from me',
      me2: 'I build small tools for design work when the ones I need do not exist. Syna is one of them.',
      linkPortfolio: 'Portfolio', linkSkisso: 'Point at UI, send it to your AI agent', linkLinkedin: 'Say hello', linkGithub: 'Source code, free to use',
      sponsor: 'Buy me a coffee',
      copyQ: 'Copy question', copyQAI: 'Copy for AI', info: 'What does this question mean?',
      promptOne: 'You are a design critic. I will share a design with you. Ask me the question below. After my answer, point out what I have not thought through. Do not suggest solutions yet.',
      copyList: 'Copy list', copyPrompt: 'Copy for AI', clear: 'Clear', close: 'Close', copied: 'Copied',
      questions: 'questions', backSub: 'QUESTIONS',
      turn: 'Turn over a card', cardOpen: 'Swipe right to keep, left to skip.',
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
      pass: 'Skippa', keep: 'Behåll',
      made: 'Gjord i Göteborg med kärlek av', more: 'även',
      aboutTitle: 'Ingen frågade varför.',
      s1: 'En design visas upp. Någon säger ”ser bra ut”. Någon vill ha större logga. Tjugo minuter senare har ingen ifrågasatt något, och den går live.',
      nameNote: 'Att syna är att granska noga. I poker betyder det att be motståndaren visa korten.',
      qmark: '”', whyLabel: 'Varför den finns', originLabel: 'Var korten kommer ifrån',
      me1: 'Jag heter Alexander och är designer i Göteborg. Jag känner igen det där mötet.',
      o1: 'Idén är gammal. Kritik genom frågor kommer från konstskolornas ateljéer: du visar arbetet, andra frågar. Kortlekar för kreativt arbete har funnits sedan 1970-talet.',
      o2: 'Min utgångspunkt är svensk: Design Critique Cards av David de Léon i Malmö, 2016. Jag har hans kortlek. Det här är min version för webben: ' + CARDS.length + ' nyskrivna frågor, några av dem om AI och vibe-design.',
      s2: 'Med AI går det fortare. En modell ger dig en skärm som ser färdig ut på en minut. Den ser klar ut, så ingen frågar varför den ser ut som den gör.',
      s3: 'Så den här kortleken frågar. En fråga i taget. Frågan kommer från kortet, inte från dig, så ingen tar det personligt.',
      s4: 'Designers som granskar sitt eget arbete. Utvecklare och produktfolk som ska bedöma en design. Alla som ska släppa något en modell har gjort.',
      whoLabel: 'För vem', howLabel: 'Så gör du',
      how1: 'Tryck på kortleken.', how2: 'Läs frågan högt.', how3: 'Den som gjort designen svarar.', how4: 'Behåll frågorna som träffar, skippa resten.',
      deckTitle: 'Var är arbetet?',
      credit: 'Gratis och öppen källkod.',
      keptTitle: 'Behållna frågor',
      keptEmpty: 'Inget behållet än. Behåll en fråga så väntar den här.',
      putBack: 'Lägg tillbaka', undo: 'Ångra', removeCard: 'Ta bort',
      tagline: 'En kortlek med ' + CARDS.length + ' kritikfrågor för designers och produktteam.',
      filterWord: 'Filter',
      hint: 'Om Syna', filterLabel: 'Filtrera kortleken',
      authorLabel: 'Från skaparen', linksLabel: 'Mer från mig',
      me2: 'Jag bygger små verktyg för designarbete när de jag behöver inte finns. Syna är ett av dem.',
      linkPortfolio: 'Portfolio', linkSkisso: 'Peka på UI, skicka det till din AI-agent', linkLinkedin: 'Säg hej', linkGithub: 'Källkod, fri att använda',
      sponsor: 'Bjud på en kaffe',
      copyQ: 'Kopiera frågan', copyQAI: 'Kopiera för AI', info: 'Vad menas med frågan?',
      promptOne: 'Du är designkritiker. Jag delar en design med dig. Ställ frågan nedan. Peka efter mitt svar ut det jag inte har tänkt igenom. Föreslå inga lösningar än.',
      copyList: 'Kopiera lista', copyPrompt: 'Kopiera för AI', clear: 'Rensa', close: 'Stäng', copied: 'Kopierat',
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

  // three blobs and a base colour
  var PALETTES = [
    ['#F08A5D', '#9DB9C9', '#B58FC9', '#DDBBD2'],
    ['#F6A6B8', '#F7C59F', '#C9A7E0', '#F3C6DA'],
    ['#7FB7D9', '#F2A765', '#8FD0C8', '#B9D8E8'],
    ['#E7B25A', '#C98BB0', '#8FA9D9', '#E9D3C4'],
    ['#9BC9A5', '#E9A07E', '#A99BD6', '#D9DCCB']
  ];
  function panel(p) {
    return 'linear-gradient(rgba(23,17,31,.4), rgba(23,17,31,.4)), ' +
      'radial-gradient(90% 65% at 90% 100%, ' + p[0] + ' 0%, transparent 72%), ' +
      'radial-gradient(85% 60% at 0% 0%, ' + p[1] + ' 0%, transparent 74%), ' + p[2];
  }

  // A new background and card back for every visit.
  (function () {
    var p = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    document.body.style.backgroundColor = p[3];
    document.body.style.backgroundImage =
      'linear-gradient(to top, rgba(40, 24, 58, .26) 0%, rgba(40, 24, 58, .1) 28%, rgba(40, 24, 58, 0) 52%), ' +
      'radial-gradient(75% 55% at 8% 96%, ' + p[0] + ' 0%, transparent 70%), ' +
      'radial-gradient(70% 50% at 96% 8%, ' + p[1] + ' 0%, transparent 72%), ' +
      'radial-gradient(60% 45% at 72% 62%, ' + p[2] + ' 0%, transparent 70%)';
    document.documentElement.style.setProperty('--panel', panel(p));
  })();

  // ---------- state ----------
  var state = { lang: 'en', stage: 'all', open: false, current: -1, pool: [], kept: [], passed: [], busy: false };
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
  function backHTML() {
    return '<span class="back"><span class="back-frame">' +
      '<span class="back-mark" aria-hidden="true"></span>' +
      '<span class="back-word">SYNA</span><span class="back-sub">' + CARDS.length + ' ' + t('backSub') + '</span></span></span>';
  }
  function renderBacks() {
    var back = backHTML();
    document.querySelectorAll('[data-back], .pcard-back').forEach(function (el) { el.innerHTML = back; });
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function faceHTML(i) {
    var s = SUITS[CARDS[i][0]];
    var text = q(i);
    var keys = s.keys[state.lang];
    var icon = function (w) { return '<svg aria-hidden="true" width="' + w + '" height="' + w + '" viewBox="0 0 24 24"><path d="' + s.icon + '"></path></svg>'; };
    return '<span class="q-card"><span class="q-frame">' +
      '<span class="q-head"><span class="q-roman">' + s.roman + '</span><span class="q-suit">' + esc(s.name[state.lang]) + '</span><span class="q-icon">' + icon(22) + '</span></span>' +
      '<span class="q-panel" style="background:' + panel(PALETTES[s.pal]) + '"><span class="q-text' + (text.length > 84 ? ' is-long' : '') + '">' + esc(text) + '</span></span>' +
      '<span class="q-foot"><span class="q-keys"><span>' + esc(keys[0]) + '</span><span>' + esc(keys[1]) + '</span></span>' +
      '<span class="q-mark">' + icon(32) + '</span>' +
      '<span class="q-keys q-keys-r"><span>' + esc(keys[2]) + '</span><span>' + esc(keys[3]) + '</span></span></span>' +
      '</span></span>';
  }

  // ---------- the two piles beside the deck (wide screens) ----------
  var PILE_MAX = 6;
  function jitter(seed) {
    var r = Math.sin(seed * 12.9898) * 43758.5453; r = r - Math.floor(r);
    var r2 = Math.sin(seed * 78.233) * 12543.123; r2 = r2 - Math.floor(r2);
    return { r: (r * 14 - 7).toFixed(1), ox: Math.round(r2 * 16 - 8), oy: Math.round(r * 12 - 6) };
  }
  function addPileCard(pile, html, cls, j) {
    var el = document.createElement('span');
    el.className = 'pcard ' + cls;
    el.style.setProperty('--r', j.r + 'deg');
    el.style.setProperty('--ox', j.ox + 'px');
    el.style.setProperty('--oy', j.oy + 'px');
    el.innerHTML = html;
    pile.appendChild(el);
    while (pile.children.length > PILE_MAX) pile.removeChild(pile.firstChild);
  }
  var passSeed = 1;
  function renderKeepPile() {
    var pile = $('pileKeep');
    pile.innerHTML = '';
    state.kept.slice(-PILE_MAX).forEach(function (i) { addPileCard(pile, faceHTML(i), 'pcard-face', jitter(i + 3)); });
    $('slotKeep').classList.toggle('has-cards', state.kept.length > 0);
  }
  function pilesShown() { return getComputedStyle($('slotPass')).display !== 'none'; }

  function renderCard() {
    if (state.current < 0) return;
    var c = CARDS[state.current];
    var s = SUITS[c[0]];
    var text = q(state.current);
    $('qRoman').textContent = s.roman;
    $('qSuit').textContent = s.name[state.lang];
    $('qIconA').setAttribute('d', s.icon);
    $('qText').textContent = text;
    $('qText').classList.toggle('is-long', text.length > 84);
    $('qHint').textContent = HINTS[state.current] ? HINTS[state.current][state.lang === 'sv' ? 1 : 0] : '';
    $('qPanel').style.background = panel(PALETTES[s.pal]);
    var keys = s.keys[state.lang];
    $('k1').textContent = keys[0]; $('k2').textContent = keys[1];
    $('k3').textContent = keys[2]; $('k4').textContent = keys[3];
  }

  function renderOpen() {
    card.classList.toggle('is-open', state.open);
    $('idle').hidden = state.open;
    $('choice').hidden = !state.open;
    document.body.classList.toggle('has-open', state.open);
    var hit = $('cardHit');
    var hadFocus = document.activeElement === hit;
    hit.setAttribute('aria-label', t('turn'));
    hit.hidden = state.open;
    if (state.open) table.classList.add('is-started');
    $('copyQ').disabled = !state.open;
    $('copyQAI').disabled = !state.open;
    $('qInfo').disabled = !state.open;
    if (state.open && hadFocus) $('keep').focus();
    $('live').textContent = state.open ? SUITS[CARDS[state.current][0]].name[state.lang] + '. ' + q(state.current) : '';
  }

  function countIn(id) {
    var n = 0;
    for (var i = 0; i < CARDS.length; i++) if (id === 'all' || SUITS[CARDS[i][0]].stages.indexOf(id) >= 0) n++;
    return n;
  }
  function renderStages() {
    var wrap = $('stages');
    wrap.innerHTML = '';
    STAGES.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'deck-row';
      b.setAttribute('aria-pressed', String(s.id === state.stage));
      var name = document.createElement('span'); name.className = 'deck-name'; name.textContent = s.label[state.lang];
      var note = document.createElement('span'); note.className = 'deck-note';
      note.textContent = s.note[state.lang] + '. ' + countIn(s.id) + ' ' + t('questions') + '.';
      b.appendChild(name); b.appendChild(note);
      b.addEventListener('click', function () { setStage(s.id); setFilterOpen(false); });
      wrap.appendChild(b);
    });
    var st = STAGES.filter(function (s) { return s.id === state.stage; })[0];
    var on = st.id !== 'all';
    $('filter').classList.toggle('is-on', on);
    $('filterName').hidden = !on;
    $('filterName').textContent = on ? '· ' + st.label[state.lang] + ' · ' + countIn(st.id) : '';
    $('openFilter').setAttribute('aria-label', t('filterLabel') + (on ? ': ' + st.label[state.lang] : ''));
  }

  var X_ICON = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 18 18"><path d="M3 3l12 12M15 3L3 15"></path></svg>';
  // The kept questions as a row of real cards. Each one can be taken out on its own.
  function renderKept() {
    $('keptCount').textContent = state.kept.length;
    var list = $('keptList');
    list.innerHTML = '';
    state.kept.forEach(function (i, n) {
      var li = document.createElement('li');
      li.className = 'spread-item';
      li.style.setProperty('--i', Math.min(n, 8));
      li.innerHTML = '<span class="spread-card">' + faceHTML(i) + '</span>' +
        '<button type="button" class="spread-x" data-remove="' + i + '" aria-label="' + esc(t('removeCard') + ': ' + q(i)) + '">' + X_ICON + '</button>';
      list.appendChild(li);
    });
    renderKeepPile();
    var has = state.kept.length > 0;
    $('keptMini').hidden = !has;
    $('keptEmpty').hidden = has;
    list.hidden = !has;
    $('keptActions').hidden = !has;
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

  // ---------- logo: one card, two eyes stacked; they blink on load, on hover and when a card is drawn ----------
  var CARD_D = 'M84 36h88a22 22 0 0 1 22 22v140a22 22 0 0 1-22 22H84a22 22 0 0 1-22-22V58a22 22 0 0 1 22-22Z';
  var eyeLens = document.querySelectorAll('.eye-lens');
  var eyePupil = document.querySelectorAll('.eye-pupil');
  var blinking = false;
  function setEyes(open) {
    // the lens is two arcs over a 92 wide chord; a flatter arc is a more closed eye
    var hgt = 21.5 * open;
    var r = ((2116 + hgt * hgt) / (2 * hgt)).toFixed(1);
    var arc = 'a' + r + ' ' + r + ' 0 0 1 92 0a' + r + ' ' + r + ' 0 0 1-92 0Z';
    var d = CARD_D + 'M82 88' + arc + 'M82 168' + arc;
    for (var i = 0; i < eyeLens.length; i++) eyeLens[i].setAttribute('d', d);
    for (var j = 0; j < eyePupil.length; j++) eyePupil[j].setAttribute('ry', (17 * open).toFixed(1));
  }
  function blink(times) {
    if (blinking || reduce.matches || !eyeLens.length) return;
    blinking = true;
    var start = null, each = 190, gap = 90, total = times * each + (times - 1) * gap;
    function step(now) {
      if (start === null) start = now;
      var t = now - start;
      if (t >= total) { setEyes(1); blinking = false; return; }
      var local = t % (each + gap);
      setEyes(local < each ? 1 - 0.9 * Math.sin(Math.PI * local / each) : 1);
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var brandH = document.querySelector('.top h1');
  if (brandH && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    brandH.addEventListener('pointerenter', function () { blink(1); });
  }
  setTimeout(function () { blink(2); }, 900);

  // ---------- drawing ----------
  function draw() {
    if (state.busy || state.open) return;
    pickNext(); renderCard();
    blink(1);
    state.open = true;
    renderOpen();
  }

  // keep: the card lands face up on the right pile.
  // skip: the card turns over and lands face down on the left pile.
  // On narrow screens there are no piles: kept flies right, skipped drops into the deck.
  function decide(kind) {
    if (state.busy || !state.open) return;
    var idx = state.current;
    var isNew = kind === 'keep' && state.kept.indexOf(idx) < 0;
    if (reduce.matches) {
      if (isNew) { state.kept.push(idx); save(); renderKept(); }
      else if (kind === 'pass' && pilesShown()) { state.passed.push(idx); addPileCard($('pilePass'), backHTML(), 'pcard-back', jitter(passSeed++)); $('slotPass').classList.add('has-cards'); }
      pickNext(); renderCard(); renderOpen(); return;
    }
    state.busy = true;
    var piles = pilesShown();
    var j = kind === 'keep' ? jitter(idx + 3) : jitter(passSeed);
    card.classList.remove('is-hover', 'is-drag');
    card.classList.add(piles ? 'is-deal' : 'is-fly');
    setStamp(kind === 'keep' ? 1 : -1);
    if (piles) {
      var slot = $(kind === 'keep' ? 'slotKeep' : 'slotPass').getBoundingClientRect();
      var home = scaler.getBoundingClientRect();
      var dx = slot.left + slot.width / 2 - (home.left + home.width / 2) + j.ox;
      var dy = slot.top + slot.height / 2 - (home.top + home.height / 2) + j.oy;
      setPose(dx, 0, 0, dy, (kind === 'keep' ? 12 : -12) + Number(j.r), 1);
      if (kind === 'pass') card.classList.remove('is-open');
    } else if (kind === 'keep') {
      setPose(560, 0, 0, -20);
    } else {
      setPose(-140, 0, 0, 640);
    }
    setTimeout(function () {
      if (isNew) { state.kept.push(idx); save(); renderKept(); }
      else if (kind === 'pass' && piles) { state.passed.push(idx); addPileCard($('pilePass'), backHTML(), 'pcard-back', j); passSeed++; $('slotPass').classList.add('has-cards'); }
      card.classList.remove('is-fly', 'is-deal');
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
    }, piles ? 380 : 270);
  }

  var table = $('table');
  function setStamp(v) {
    table.style.setProperty('--keep', Math.max(0, Math.min(1, v)));
    table.style.setProperty('--pass', Math.max(0, Math.min(1, -v)));
  }
  function setPose(x, rx, ry, y, rz, s) {
    card.style.setProperty('--x', x + 'px');
    card.style.setProperty('--y', (y || 0) + 'px');
    card.style.setProperty('--s', s || 1);
    card.style.setProperty('--rz', (rz == null ? x / 22 : rz) + 'deg');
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
    drag = { x: e.clientX, dx: 0, t: e.timeStamp };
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

  // A short fast flick counts as much as a long slow drag.
  function release(e) {
    if (!drag) return;
    var dx = drag.dx;
    var dt = Math.max(1, (e && e.timeStamp ? e.timeStamp : 0) - drag.t);
    var flick = Math.abs(dx) > 36 && Math.abs(dx) / dt > 0.5;
    drag = null;
    card.classList.remove('is-drag');
    if (dx > 90 || (flick && dx > 0)) decide('keep');
    else if (dx < -90 || (flick && dx < 0)) decide('pass');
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
  document.addEventListener('keydown', function (e) {
    if (!state.open || document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); decide('keep'); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); decide('pass'); }
  });

  // Copy the open question straight from the card, plain or wrapped in a prompt.
  function copyFromCard(btn, text) {
    var done = function (msg) { $('live').textContent = msg; };
    if (!(navigator.clipboard && navigator.clipboard.writeText)) { done(t('copyFail')); return; }
    navigator.clipboard.writeText(text).then(function () {
      done(t('copied'));
      btn.classList.add('is-done');
      clearTimeout(btn._t);
      btn._t = setTimeout(function () { btn.classList.remove('is-done'); }, 1600);
    }, function () { done(t('copyFail')); });
  }
  // the "i" under the question: a plain explanation for people new to critique.
  // It stays on for the following cards until it is turned off.
  function setHint(on) {
    $('qHint').hidden = !on;
    $('qInfo').setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  $('qInfo').addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  $('qInfo').addEventListener('click', function (e) {
    e.stopPropagation();
    if (state.open) setHint($('qHint').hidden);
  });

  ['copyQ', 'copyQAI'].forEach(function (id) {
    var btn = $(id);
    btn.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (!state.open) return;
      copyFromCard(btn, id === 'copyQ' ? q(state.current) : t('promptOne') + '\n\n' + q(state.current));
    });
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
    if (id === 'kept') {
      var sk = Math.max(0.6, Math.min(1.15, (window.innerHeight - 300) / 536, (window.innerWidth - 56) / 322));
      d.style.setProperty('--sk', sk.toFixed(3));
      $('keptList').scrollLeft = 0;
    }
  }
  document.querySelectorAll('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.classList.contains('spread-bg') || (e.target.closest && e.target.closest('[data-close]'))) d.close();
    });
  });
  $('keptMini').addEventListener('click', function () { renderKept(); openSheet('kept'); });
  // The stage filter is a small panel under its button, not a full sheet.
  function setFilterOpen(on) {
    $('filterPop').hidden = !on;
    $('openFilter').setAttribute('aria-expanded', String(on));
  }
  $('openFilter').addEventListener('click', function (e) { e.stopPropagation(); setFilterOpen($('filterPop').hidden); });
  document.addEventListener('click', function (e) { if (!$('filterPop').hidden && !$('filter').contains(e.target)) setFilterOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('filterPop').hidden) { setFilterOpen(false); $('openFilter').focus(); } });
  $('openKept').addEventListener('click', function () { if (state.kept.length) { renderKept(); openSheet('kept'); } });

  // Take one kept card out. The row closes itself when the last one goes.
  $('keptList').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-remove]');
    if (!b) return;
    var idx = Number(b.getAttribute('data-remove'));
    var item = b.closest('.spread-item');
    var finish = function () {
      var left = $('keptList').scrollLeft;
      state.kept = state.kept.filter(function (i) { return i !== idx; });
      save(); renderKept();
      $('keptList').querySelectorAll('.spread-item').forEach(function (el) { el.style.transitionDelay = '0s'; });
      $('keptList').scrollLeft = left;
      if (!state.kept.length) $('kept').close();
    };
    // The card is picked up and tossed away before the row closes the gap.
    if (reduce.matches || !item.animate) { finish(); return; }
    b.disabled = true;
    item.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-46px) rotate(5deg) scale(.96)', opacity: 0 }],
      { duration: 240, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' }).onfinish = finish;
  });
  // A mouse wheel moves the row sideways.
  $('keptList').addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { this.scrollLeft += e.deltaY; e.preventDefault(); }
  }, { passive: false });

  // Cards leave a pile the way a hand would move them: one by one, top card first, sliding under the deck.
  function flyToDeck(pile, slot, deg, done) {
    var cards = Array.prototype.slice.call(pile.children).reverse();
    if (reduce.matches || !cards.length || !pilesShown() || !cards[0].animate) { done(); return; }
    var s = slot.getBoundingClientRect(), h = scaler.getBoundingClientRect();
    var DX = h.left + h.width / 2 - (s.left + s.width / 2), DY = h.top + h.height / 2 - (s.top + s.height / 2);
    var th = deg * Math.PI / 180;
    var lx = DX * Math.cos(th) + DY * Math.sin(th), ly = -DX * Math.sin(th) + DY * Math.cos(th);
    var pk = parseFloat(getComputedStyle(slot).getPropertyValue('--pk')) || 1;
    var left = cards.length;
    cards.forEach(function (el, i) {
      var from = getComputedStyle(el).transform;
      var an = el.animate([
        { transform: from, offset: 0 },
        { transform: 'translate(' + (lx * 0.5) + 'px,' + (ly * 0.5 - 34) + 'px) scale(' + (pk * 1.04) + ') rotate(' + (-deg * 0.6) + 'deg)', offset: 0.5 },
        { transform: 'translate(' + lx + 'px,' + ly + 'px) scale(' + pk + ') rotate(' + (-deg) + 'deg)', offset: 1 }
      ], { duration: 460, delay: i * 85, easing: 'cubic-bezier(.6, 0, .2, 1)', fill: 'forwards' });
      an.onfinish = function () { el.style.visibility = 'hidden'; if (--left === 0) done(); };
    });
  }
  // The deck squares itself up after cards come back.
  function riffle() {
    if (reduce.matches) return;
    document.querySelectorAll('.scaler > .pile, #card').forEach(function (el, i) {
      if (!el.animate) return;
      var d = i % 2 ? 1 : -1;
      el.animate([{ translate: '0 0' }, { translate: (d * 20) + 'px -3px' }, { translate: (-d * 14) + 'px 2px' }, { translate: (d * 6) + 'px 0' }, { translate: '0 0' }],
        { duration: 520, easing: 'cubic-bezier(.45, 0, .25, 1)' });
    });
  }

  // Clearing the kept pile can be undone for a few seconds from the same button.
  var undoKept = null, undoTimer = 0;
  function clearAllKept(btn) {
    if (undoKept) { state.kept = undoKept; undoKept = null; clearTimeout(undoTimer); save(); renderKept(); btn.textContent = t('clear'); $('slotKeep').classList.remove('is-undo'); return; }
    if (!state.kept.length || btn._busy) return;
    btn._busy = true;
    flyToDeck($('pileKeep'), $('slotKeep'), 12, function () {
      btn._busy = false;
      undoKept = state.kept.slice(); state.kept = []; save(); renderKept(); riffle();
      btn.textContent = t('undo'); $('slotKeep').classList.add('is-undo');
      undoTimer = setTimeout(function () { undoKept = null; btn.textContent = t('clear'); $('slotKeep').classList.remove('is-undo'); }, 6000);
    });
  }
  $('clearPile').addEventListener('click', function () { clearAllKept(this); });
  // Skipped cards go back into the deck, shuffled in.
  $('putBack').addEventListener('click', function () {
    var btn = this;
    if (btn._busy) return;
    btn._busy = true;
    flyToDeck($('pilePass'), $('slotPass'), -12, function () {
      btn._busy = false;
      state.passed.forEach(function (i) { if (state.pool.indexOf(i) < 0 && i !== state.current) state.pool.splice(Math.floor(Math.random() * (state.pool.length + 1)), 0, i); });
      state.passed = [];
      $('pilePass').innerHTML = '';
      $('slotPass').classList.remove('has-cards');
      riffle();
    });
  });

  function keptLines() {
    return state.kept.map(function (i, n) { return (n + 1) + '. ' + q(i); }).join('\n');
  }
  // The button itself confirms the copy, so nothing below it jumps.
  function copy(btn, key, text, done) {
    var note = $('copyNote');
    var ok = function () {
      note.textContent = done;
      btn.textContent = t('copied');
      clearTimeout(btn._t);
      btn._t = setTimeout(function () { btn.textContent = t(key); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, function () { note.textContent = t('copyFail'); btn.textContent = t(key); });
    } else {
      note.textContent = t('copyFail');
    }
  }
  $('copyList').addEventListener('click', function () { copy(this, 'copyList', t('listHead') + '\n\n' + keptLines(), t('copiedList')); });
  $('copyPrompt').addEventListener('click', function () { copy(this, 'copyPrompt', t('prompt') + '\n\n' + keptLines(), t('copiedPrompt')); });
  $('clearKept').addEventListener('click', function () { state.kept = []; save(); renderKept(); $('kept').close(); });

  // ---------- fit the card to the screen ----------
  function fit() {
    var wide = window.innerWidth >= 1100;
    // on wide screens three equal cards share the table: skipped, deck, kept
    var w = wide ? (window.innerWidth * 0.8 - 2 * Math.min(150, Math.max(48, window.innerWidth * 0.07))) / 3 : Math.min(window.innerWidth, 520) - 56;
    var used = 0;
    ['.top', '.hint'].forEach(function (s) {
      var el = document.querySelector(s);
      if (el) used += el.getBoundingClientRect().height;
    });
    // room for the filter above the card and the buttons below it
    var h = window.innerHeight - used - 236;
    var k = Math.max(0.72, Math.min(1.1, w / 322, h / 536));
    table.style.setProperty('--k', k.toFixed(3));
    table.style.setProperty('--pk', k.toFixed(3));
  }
  if (SPONSOR_URL) { $('sponsor').href = SPONSOR_URL; $('sponsor').hidden = false; }
  window.addEventListener('resize', fit);

  renderLang();
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
