/* A1 practice app, prototype. Hash routes, state in localStorage 'a1-proto'.
   Screens: today, words, numbers, hoeren, lesen, schreiben, sprechen, mock, settings. */
(function () {
  'use strict';
  const D = window.A1DATA;
  const KEY = 'a1-proto';
  const view = document.getElementById('view');
  const live = document.getElementById('live');

  /* ---------- exam facts (RESEARCH.md section 2) ---------- */
  const PARTS = [
    { k: 'H', id: 'hoeren', de: 'Hören', en: 'Listening', target: 8 },
    { k: 'L', id: 'lesen', de: 'Lesen', en: 'Reading', target: 9 },
    { k: 'S', id: 'schreiben', de: 'Schreiben', en: 'Writing', target: 12 },
    { k: 'Sp', id: 'sprechen', de: 'Sprechen', en: 'Speaking', target: 12 }
  ];
  const PART = Object.fromEntries(PARTS.map(p => [p.k, p]));
  const PASS = 36;
  const TEILS = {
    hoeren: { 1: 'Dialogue. Pick a, b or c. You hear it 2 times. 6 items, 1 point each.',
              2: 'Announcement. Richtig or falsch. You hear it 1 time. 4 items, 1 point each.',
              3: 'Phone message. Pick a, b or c. You hear it 2 times. 5 items, 1 point each.' },
    lesen: { 1: 'Email or note. Richtig or falsch. 5 items, 1 point each.',
             2: 'Two ads. Which one fits, a or b? 5 items, 1 point each.',
             3: 'Signs. Richtig or falsch. 5 items, 1 point each.' },
    schreiben: { 1: 'Form. Fill 5 fields from the text. 1 point each, 5 points.',
                 2: 'Message, about 30 words, 3 points to cover. 10 points.' },
    sprechen: { 1: 'Introduce yourself, spell a word, say a number. 3 points.',
                2: 'Topic card. Ask a question (2 points), answer one (1 point).',
                3: 'Request card. Make a request (2 points), react (1 point).' }
  };
  const PLAYS = { 1: 2, 2: 1, 3: 2 };

  /* ---------- state ---------- */
  const fresh = () => ({ details: {}, examDate: '', start: today(), voice: '', rate: 0.9, cards: {}, pos: {}, newDay: { date: '', n: {} }, results: [], day: { date: '', done: [] }, mocks: [] });
  let S;
  try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: keep in memory */ } };
  function today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  if (S.day.date !== today()) S.day = { date: today(), done: [] };
  save();

  function addResult(part, id, pts, max) {
    S.results.push({ t: Date.now(), part, id, pts, max });
    if (S.results.length > 400) S.results = S.results.slice(-400);
    save();
  }
  /* Predicted points for one part: points won / points possible in the last 20 results, times 15. Needs 3 possible points. */
  function predict(k) {
    const r = S.results.filter(x => x.part === k).slice(-20);
    const max = r.reduce((a, x) => a + x.max, 0);
    if (max < 3) return null;
    const won = r.reduce((a, x) => a + x.pts, 0);
    return Math.round(won / max * 15 * 2) / 2;
  }

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = s => view.querySelector(s);
  const $$ = s => [...view.querySelectorAll(s)];
  const LET = ['a', 'b', 'c'];
  const fmt = n => (n == null ? '?' : String(n));
  const ICON_PLAY = '<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="currentColor" opacity=".16"/><path d="M14 11.5v13l11-6.5z" fill="currentColor"/></svg>';
  const ICON_SPK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" fill="currentColor"/><path d="M13 6.5a5 5 0 0 1 0 7M15.5 4a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
  const say = (text, label) => `<button type="button" class="say" data-say="${esc(text)}" aria-label="Play: ${esc(label || text)}">${ICON_SPK}</button>`;
  let lastInput = 'pointer';
  addEventListener('pointerdown', () => { lastInput = 'pointer'; }, true);
  addEventListener('keydown', () => { lastInput = 'key'; }, true);
  const enter = () => (lastInput === 'pointer' ? ' in' : '');
  const announce = t => { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 30); };

  /* ---------- speech (Web Speech API, de-DE, local voice first) ---------- */
  const TTS = 'speechSynthesis' in window;
  let voices = [];
  function loadVoices() {
    if (!TTS) return;
    voices = speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang));
    voices.sort((a, b) => (b.localService - a.localService) || (b.lang === 'de-DE') - (a.lang === 'de-DE'));
  }
  if (TTS) { loadVoices(); speechSynthesis.addEventListener('voiceschanged', () => { loadVoices(); if (route().name === 'settings') render(); }); }
  const voice = () => voices.find(v => v.voiceURI === S.voice) || voices[0] || null;
  /* Speak a list of [speaker, text] lines. Returns false when no German voice exists, so the caller shows the text. */
  function speak(lines, rate) {
    const v = voice();
    if (!TTS || !v) return false;
    speechSynthesis.cancel();
    const who = [];
    lines.forEach(([sp, text]) => {
      if (!who.includes(sp)) who.push(sp);
      const u = new SpeechSynthesisUtterance(text);
      u.voice = v; u.lang = v.lang; u.rate = rate || S.rate; u.pitch = who.indexOf(sp) % 2 ? 0.8 : 1.05;
      speechSynthesis.speak(u);
    });
    return true;
  }
  const NOVOICE = 'No German voice on this device. Read the text instead. Settings shows how to add one.';

  /* ---------- German number words ---------- */
  const ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function deNum(n) {
    if (n < 20) return ONES[n];
    if (n < 100) { const u = n % 10, t = TENS[(n / 10) | 0]; return u ? (u === 1 ? 'ein' : ONES[u]) + 'und' + t : t; }
    if (n < 1000) { const h = (n / 100) | 0, r = n % 100; return (h === 1 ? 'ein' : ONES[h]) + 'hundert' + (r ? deNum(r) : ''); }
    const th = (n / 1000) | 0, r = n % 1000; return (th === 1 ? 'ein' : deNum(th)) + 'tausend' + (r ? deNum(r) : '');
  }
  const deOne = n => (n === 1 ? 'ein' : deNum(n));
  const LETTERS = { ä: 'A-Umlaut', ö: 'O-Umlaut', ü: 'U-Umlaut', ß: 'Eszett' };
  const spellOut = w => [...w].filter(c => c.trim()).map(c => LETTERS[c.toLowerCase()] || c.toUpperCase()).join(', ');

  /* ---------- plan (BRIEF.md four-week plan) ---------- */
  function week() {
    const day = 864e5, now = new Date(today()).getTime();
    if (S.examDate) {
      const left = Math.ceil((new Date(S.examDate).getTime() - now) / day);
      return { w: Math.min(4, Math.max(1, 5 - Math.ceil(Math.max(left, 1) / 7))), left };
    }
    const since = Math.floor((now - new Date(S.start).getTime()) / day);
    return { w: Math.min(4, Math.floor(since / 7) + 1), left: null, day: since };
  }
  function weakest() {
    return PARTS.map(p => ({ p, r: (predict(p.k) ?? 0) / p.target })).sort((a, b) => a.r - b.r)[0].p;
  }
  function mocksThisWeek() { const since = Date.now() - 7 * 864e5; return S.mocks.filter(m => m.t > since).length; }
  function plan() {
    const { w } = week();
    const wk = weakest();
    const wkRoute = '#' + wk.id + '/1';
    let steps;
    if (w === 1) steps = [
      { id: 'phr', part: 'Sp', what: 'Phrases', why: 'Say them aloud, English to German', min: 15, href: '#words' },
      { id: 'num', part: 'H', what: 'Numbers dictation', why: 'Prices, times and phone numbers', min: 10, href: '#numbers' },
      { id: 'scr', part: 'Sp', what: 'Sprechen Teil 1 script', why: 'Say it until it is easy', min: 15, href: '#sprechen/1' },
      { id: 'hoe', part: 'H', what: 'Hören Teil 1', why: 'Short dialogues, 2 plays', min: 20, href: '#hoeren/1' }];
    else if (w === 2) steps = [
      { id: 'phr', part: 'Sp', what: 'Phrases', why: 'Say them aloud, English to German', min: 20, href: '#words' },
      { id: 'spc', part: 'Sp', what: 'Sprechen cards', why: 'Teil 2 topic cards, then Teil 3', min: 20, href: '#sprechen/2' },
      { id: 'les', part: 'L', what: 'Lesen', why: 'Emails, ads and signs', min: 10, href: '#lesen' },
      { id: 'sch', part: 'S', what: 'Schreiben Teil 2', why: 'A 30-word message', min: 10, href: '#schreiben/2' }];
    else if (w === 3) steps = [
      { id: 'wk', part: wk.k, what: wk.de, why: 'Your weakest part', min: 20, href: wkRoute },
      mocksThisWeek() < 2
        ? { id: 'mock', part: null, what: 'Timed mock', why: '2 mocks this week', min: 30, href: '#mock' }
        : { id: 'phr', part: 'Sp', what: 'Phrases', why: 'Keep them fresh', min: 20, href: '#words' },
      { id: 'rec', part: 'Sp', what: 'Record Sprechen Teil 3', why: 'Record, then compare with the model', min: 20, href: '#sprechen/3' }];
    else steps = [
      { id: 'rec', part: 'Sp', what: 'Record and compare', why: 'Sprechen, every day this week', min: 20, href: '#sprechen/1' },
      (week().day || new Date().getDate()) % 2 === 0
        ? { id: 'mock', part: null, what: 'Timed mock', why: 'Every other day this week', min: 30, href: '#mock' }
        : { id: 'wk', part: wk.k, what: wk.de, why: 'Your weakest part', min: 20, href: wkRoute },
      { id: 'phr', part: 'Sp', what: 'Phrases', why: 'Keep them fresh', min: 10, href: '#words' }];
    /* Weeks 1 and 2: the weakest part goes first. Weeks 3 and 4 already start with it. */
    if (w <= 2) {
      const rank = k => (k === wk.k ? 0 : 1);
      steps = steps.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s.part) - rank(b.s.part) || a.i - b.i).map(x => x.s);
    }
    return { w, steps };
  }

  /* ---------- router ---------- */
  function route() {
    const [name, a] = (location.hash.slice(1) || 'today').split('/');
    return { name, teil: Number(a) || 1 };
  }
  let keys = {};
  let cleanup = [];
  function render() {
    cleanup.forEach(f => f()); cleanup = [];
    if (TTS) speechSynthesis.cancel();
    keys = {};
    const r = route();
    document.querySelectorAll('[data-nav]').forEach(a => { if (a.dataset.nav === r.name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const fn = SCREENS[r.name] || SCREENS.today;
    fn(r);
    if (r.name !== 'settings') scrollTo(0, 0);
    const cur = document.querySelector('[data-nav][aria-current]');
    if (cur) { const bar = cur.parentElement; if (cur.offsetLeft < bar.scrollLeft || cur.offsetLeft + cur.offsetWidth > bar.scrollLeft + bar.clientWidth) bar.scrollLeft = cur.offsetLeft - 16; }
    document.title = (TITLES[r.name] || 'Today') + ' | A1 Deutsch';
  }
  const TITLES = { today: 'Today', words: 'Words', numbers: 'Numbers', hoeren: 'Hören', lesen: 'Lesen', schreiben: 'Schreiben', sprechen: 'Sprechen', mock: 'Mock exam', settings: 'Settings' };
  addEventListener('hashchange', () => { render(); scrollTo(0, 0); view.focus({ preventScroll: true }); });

  /* ---------- keyboard ---------- */
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    const typing = t.matches && t.matches('input[type=text],input[type=date],input:not([type]),textarea,select');
    if (typing && !(t.dataset.space && e.key === ' ')) return;
    if (!typing && t.matches && t.matches('button,a,summary') && (e.key === 'Enter' || e.key === ' ')) return;
    const k = e.key === ' ' ? 'Space' : e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const f = keys[k];
    if (f) { e.preventDefault(); f(); }
  });
  /* Clicks on any play button inside a view */
  view.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (!b) return;
    if (!speak([['a', b.dataset.say]])) showFallback(b, b.dataset.say);
  });
  function showFallback(near, text) {
    let n = near.parentElement.querySelector('.fallback');
    if (!n) { n = document.createElement('p'); n.className = 'fallback'; near.parentElement.appendChild(n); }
    n.textContent = NOVOICE + (text ? ' "' + text + '"' : '');
  }

  /* ---------- shared pieces ---------- */
  function stepBar(href) {
    const p = plan();
    const here = location.hash || '#today';
    const fits = s => (s.href.includes('/') ? (here.includes('/') ? here : here + '/1') === s.href : s.href === href.split('/')[0]);
    const i = p.steps.findIndex(s => fits(s) && !S.day.done.includes(s.id));
    if (i < 0) return '';
    const s = p.steps[i];
    const nx = p.steps.find((x, j) => j > i && !S.day.done.includes(x.id));
    return `<div class="stepbar"><span><b>Today, step ${i + 1} of ${p.steps.length}:</b> ${esc(s.what)}, ${s.min} min</span><span class="sp"></span>
      <button type="button" class="btn ghost" data-stepdone="${s.id}">${nx ? 'Step done, next: ' + esc(nx.what) : 'Step done'}</button></div>`;
  }
  function wireStep() {
    const b = $('[data-stepdone]');
    if (!b) return;
    b.onclick = () => {
      S.day.done.push(b.dataset.stepdone); save();
      const nx = plan().steps.find(x => !S.day.done.includes(x.id));
      location.hash = nx ? nx.href : '#today';
    };
  }
  function partHead(part, teil, n) {
    const p = PARTS.find(x => x.id === part);
    const tabs = Array.from({ length: n }, (_, i) => `<a class="teil" href="#${part}/${i + 1}"${teil === i + 1 ? ' aria-current="page"' : ''}>Teil ${i + 1}</a>`).join('');
    return `<div class="phead"><span class="mk big">${p.k}</span><h1>${p.de}</h1>
      <p class="sub">${esc(TEILS[part][teil])}</p></div><nav class="teils" aria-label="${p.de} Teil">${tabs}</nav>`;
  }
  function hintLadder(steps, onUse) {
    /* steps: [{label, html}] */
    let used = 0;
    const wrap = document.createElement('div');
    const draw = () => {
      wrap.innerHTML = `<div class="hints"><span class="ladder" aria-hidden="true">${steps.map((_, i) => `<i class="${i < used ? 'on' : ''}"></i>`).join('')}</span>
        ${used < steps.length ? `<button type="button" class="link" data-hint>Hint ${used + 1} of ${steps.length}: ${esc(steps[used].label)} <kbd class="kb">H</kbd></button>` : '<span class="small">No more hints</span>'}</div>
        ${steps.slice(0, used).map(s => `<div class="hintbox"><span class="lab">${esc(s.label)}</span>${s.html}</div>`).join('')}`;
      const b = wrap.querySelector('[data-hint]');
      if (b) b.onclick = next;
    };
    const next = () => { if (used < steps.length) { used++; draw(); onUse && onUse(used); } };
    draw();
    return { el: wrap, next, used: () => used, all: () => { used = steps.length; draw(); } };
  }
  const mark = (text, key) => key ? esc(text).replace(esc(key), '<mark>' + esc(key) + '</mark>') : esc(text);
  const linesHtml = (lines, key) => `<ul class="lines">${lines.map(([sp, t]) => `<li><b>${esc(sp)}:</b>${mark(t, key)}</li>`).join('')}</ul>`;

  /* ---------- player with a play limit ---------- */
  function player(lines, max, transcriptKey) {
    let left = max;
    const el = document.createElement('div');
    const draw = () => {
      el.className = 'player';
      el.innerHTML = `<button type="button" class="play" data-play ${left ? '' : 'disabled'}>${ICON_PLAY}<span>${left ? (left === max ? 'Play' : 'Play again') : 'No plays left'}</span><kbd class="kb">Space</kbd></button>
        <span class="plays" aria-label="${left} of ${max} plays left">${Array.from({ length: max }, (_, i) => `<i class="${i < max - left ? 'used' : ''}"></i>`).join('')}<span>${left} of ${max} plays left</span></span>`;
      el.querySelector('[data-play]').onclick = play;
    };
    const play = () => {
      if (!left) return;
      left--; draw();
      if (!speak(lines)) {
        let f = el.nextElementSibling;
        if (!f || !f.classList.contains('fallback')) { f = document.createElement('div'); f.className = 'fallback'; el.after(f); }
        f.innerHTML = esc(NOVOICE) + linesHtml(lines);
      }
    };
    draw();
    return { el, play };
  }

  /* ---------- choice item: Hören and Lesen, practice and mock ---------- */
  /* item: {kind:'abc'|'rf'|'ab', opts, c}; mode 'practice' shows feedback, 'exam' only records the pick. */
  function optsHtml(kind, opts) {
    if (kind === 'rf') return `<div class="rf" role="group" aria-label="Richtig or falsch">
      <button type="button" class="opt" data-pick="true"><span class="box">R</span><span>richtig</span></button>
      <button type="button" class="opt" data-pick="false"><span class="box">F</span><span>falsch</span></button></div>`;
    return `<div class="opts" role="group" aria-label="Options">${opts.map((o, i) => `<button type="button" class="opt" data-pick="${i}"><span class="box">${LET[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  }
  function wirePick(root, kind, c, mode, done) {
    const btns = [...root.querySelectorAll('[data-pick]')];
    let chosen = null;
    const pick = v => {
      if (chosen !== null && mode === 'practice') return;
      chosen = v;
      btns.forEach(b => {
        const bv = kind === 'rf' ? b.dataset.pick === 'true' : Number(b.dataset.pick);
        b.classList.toggle('pick', bv === v);
        if (mode === 'practice') { b.disabled = true; if (bv === c) b.classList.add('ok'); else if (bv === v) b.classList.add('bad'); }
      });
      done(v === c, v);
    };
    btns.forEach(b => { b.onclick = () => pick(kind === 'rf' ? b.dataset.pick === 'true' : Number(b.dataset.pick)); });
    return pick;
  }

  /* ---------- Today ---------- */
  function sheetHtml() {
    const vals = PARTS.map(p => predict(p.k));
    const known = vals.filter(v => v != null).length;
    const total = vals.reduce((a, v) => a + (v || 0), 0);
    const cells60 = Array.from({ length: 60 }, (_, i) => `<i class="${i + 1 <= Math.floor(total) ? 'on' : i < total ? 'half' : ''}"></i>`).join('');
    const verdict = !known ? 'No score yet. Do one session in each part.'
      : total >= PASS ? `${fmt(total - PASS)} points above the pass line` : `${fmt(PASS - total)} points to pass`;
    return `<section class="sheet" aria-labelledby="sh">
      <div class="sheet-head"><div><h2 id="sh" class="label">Predicted score</h2>
        <div class="score">${known ? fmt(total) : '?'}<small> / 60</small></div></div>
        <p class="verdict ${known && total >= PASS ? 'pass' : ''}">${verdict}</p></div>
      <div class="cells c60 pre" aria-hidden="true">${cells60}<span class="passline" style="left:calc(${PASS / 60 * 100}% + 3px)"><span class="passlabel">36 to pass</span></span></div>
      <ul class="parts">${PARTS.map((p, i) => {
        const v = vals[i];
        const c = Array.from({ length: 15 }, (_, j) => `<i class="${v != null && j + 1 <= Math.floor(v) ? 'on' : v != null && j < v ? 'half' : ''}"></i>`).join('');
        return `<li><a href="#${p.id}/1"><span class="mk">${p.k}</span><span class="lbl"><span><b style="color:var(--ink)">${p.de}</b> ${v == null ? 'not enough practice yet' : ''}</span><b>${v == null ? '' : fmt(v) + ' / 15'}</b></span>
          <span class="cells c15 pre" style="position:relative">${c}<span class="tgt" style="left:${p.target / 15 * 100}%" title="Target ${p.target}"></span></span></a></li>`;
      }).join('')}</ul>
      <p class="note">Score rule: points won in your last 20 answers for each part, scaled to 15. The thin line in each row is the target from the plan (41 in total).${known && known < 4 ? ` ${4 - known} part${4 - known > 1 ? 's have' : ' has'} no score yet.` : ''}</p>
    </section>`;
  }
  const SCREENS = {};
  SCREENS.today = () => {
    const { w, steps } = plan();
    const wk = week();
    const open = steps.filter(s => !S.day.done.includes(s.id));
    const first = open[0];
    const mins = steps.reduce((a, s) => a + s.min, 0);
    const when = wk.left != null ? `Week ${w} of 4. Exam in ${Math.max(wk.left, 0)} day${wk.left === 1 ? '' : 's'}.` : `Week ${w} of 4. <a href="#settings">Set your exam date</a> to plan by it.`;
    const lead = first ? (first.id === 'wk' ? `${first.min} minutes on ${first.what}. It is furthest from its target.` : `${first.min} minutes. ${first.why}.`) : 'All steps for today are done. Come back tomorrow, or practise any part from the menu.';
    view.innerHTML = `<div class="today${enter()}">
      <div>
        <p class="when">${when}</p>
        <h1>${first ? 'Today: ' + esc(first.what) : 'Done for today'}</h1>
        <p class="lead">${lead}</p>
        ${first ? `<a class="btn" id="go" href="${first.href}">Start ${esc(first.what)} <kbd>Enter</kbd></a>` : ''}
        <ol class="plan" aria-label="Today's plan, ${mins} minutes">${steps.map((s, i) => {
          const done = S.day.done.includes(s.id);
          return `<li class="${done ? 'done' : s === first ? 'next' : ''}"><span class="n">${i + 1}</span>${s.part ? `<span class="mk">${PART[s.part].k}</span>` : '<span class="gap"></span>'}
            <span class="what"><a href="${s.href}">${esc(s.what)}</a><small>${esc(s.why)}</small></span><span class="min">${done ? 'done' : s.min + ' min'}</span></li>`;
        }).join('')}</ol>
        ${w === 4 ? '<p class="note">Once this week: the official telc practice test (Übungstest). <a href="https://shop.telc.net/media/catalog/product/file/5070B00010106BiB.pdf" target="_blank" rel="noopener">Open the telc PDF</a></p>' : ''}
      </div>
      ${sheetHtml()}
    </div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => $$('.cells.pre').forEach(c => c.classList.remove('pre'))));
    if (first) keys.Enter = () => { location.hash = first.href; };
  };

  /* ---------- Words: produce, reveal, grade ---------- */
  let deck = 'phrases';
  const NEW_PER_DAY = 20;
  SCREENS.words = () => {
    const INTERVAL = [0, 0, 864e5, 3 * 864e5, 7 * 864e5, 14 * 864e5];
    const cards = D.cards.filter(c => c.deck === deck);
    const st = id => S.cards[id] || { box: 0, due: 0 };
    /* New cards: at most NEW_PER_DAY per deck each day. Each data file lists its most useful cards first,
       so order by the number in the id: w1-001, w2-001, w1-002, ... interleaves the two word files. */
    if (!S.newDay || S.newDay.date !== today()) S.newDay = { date: today(), n: 0 };
    if (typeof S.newDay.n !== 'object') S.newDay.n = {};
    const newLeft = Math.max(0, NEW_PER_DAY - (S.newDay.n[deck] || 0));
    const seen = cards.filter(c => S.cards[c.id]);
    const idNum = id => +((id.match(/-(\d+)$/) || [0, 0])[1]);
    const newCards = cards.filter(c => !S.cards[c.id]).map((c, i) => [c, i])
      .sort((a, b) => idNum(a[0].id) - idNum(b[0].id) || a[1] - b[1]).map(x => x[0]).slice(0, newLeft);
    const due = seen.filter(c => st(c.id).due <= Date.now()).sort((a, b) => st(a.id).box - st(b.id).box || st(a.id).due - st(b.id).due).concat(newCards);
    const c = due[0];
    view.innerHTML = `${stepBar('#words')}<div class="col">
      <div class="phead" style="grid-template-columns:minmax(0,1fr)"><h1>Phrases and words</h1><p class="sub" style="grid-column:1">Read the English. Say the German out loud. Then check.</p></div>
      <div class="teils" role="group" aria-label="Deck">
        <button type="button" class="teil" data-deck="phrases" aria-pressed="${deck === 'phrases'}">Phrases</button>
        <button type="button" class="teil" data-deck="words" aria-pressed="${deck === 'words'}">Words</button>
        <span class="count" style="align-self:center;margin-left:6px">${due.length} due today. ${seen.length} of ${cards.length} started</span></div>
      <div id="card"></div></div>`;
    wireStep();
    $$('[data-deck]').forEach(b => { b.onclick = () => { deck = b.dataset.deck; render(); }; });
    const host = $('#card');
    if (!c) {
      host.innerHTML = `<div class="task"><p class="q">All ${deck} done for now.</p><p class="soft">Cards come back when they are due. New cards: ${NEW_PER_DAY} a day for each deck. The other deck may have cards left.</p></div>`;
      return;
    }
    const s = st(c.id);
    host.innerHTML = `<div class="task${enter()}">
      <div class="tmeta"><span class="dot b${s.box}"></span><span>${s.box ? 'Box ' + s.box : 'New'}</span><span>Used in ${esc(c.teil)}</span></div>
      <p class="small" style="margin:0">Say it in German</p>
      <p class="fc-en">${esc(c.en)}</p>
      <div class="row" style="margin-top:14px" id="rv"><button type="button" class="btn" id="show">Show German <kbd>Space</kbd></button></div>
      <div id="back"></div></div>`;
    const reveal = () => {
      $('#rv').hidden = true;
      $('#back').innerHTML = `<div class="reveal">
        <p class="fc-de"><span>${esc(c.de)}</span>${say(c.de)}</p>
        ${c.pl ? `<p class="soft" style="margin:4px 0 0">Plural: <b class="de">${esc(c.pl)}</b></p>` : ''}
        ${c.ex ? `<div class="fc-ex"><span><b class="de">${esc(c.ex)}</b><br><span class="en">${esc(c.exEn)}</span></span>${say(c.ex)}</div>` : ''}
        <p class="small" style="margin:16px 0 0">Was your German right?</p>
        <div class="grade" role="group" aria-label="Grade">
          <button type="button" class="btn ghost" data-g="1">Not yet <kbd>1</kbd></button>
          <button type="button" class="btn ghost" data-g="2">Right, I guessed <kbd>2</kbd></button>
          <button type="button" class="btn ghost" data-g="3">Right, I was sure <kbd>3</kbd></button></div></div>`;
      if (!speak([['a', c.de]])) showFallback($('#back .say'), '');
      $$('[data-g]').forEach(b => { b.onclick = () => grade(Number(b.dataset.g)); });
      keys = { 1: () => grade(1), 2: () => grade(2), 3: () => grade(3) };
      $('[data-g="3"]').focus({ preventScroll: true });
    };
    /* Leitner: wrong to box 1, guessed keeps the box, sure moves up one box. */
    const grade = g => {
      const r = st(c.id);
      if (!S.cards[c.id]) S.newDay.n[deck] = (S.newDay.n[deck] || 0) + 1;
      const from = r.box || 1;
      const box = g === 1 ? 1 : g === 2 ? from : Math.min(5, from + 1);
      S.cards[c.id] = { box, due: Date.now() + (g === 1 ? 0 : INTERVAL[box] || 6e5) };
      if (g === 1) S.cards[c.id].due = Date.now() + 6e4;
      save(); announce(g === 1 ? 'Back to box 1' : 'Box ' + box); render();
    };
    $('#show').onclick = reveal;
    keys.Space = reveal;
  };

  /* ---------- Numbers dictation ---------- */
  let numKind = 'zahl';
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  function makeNum(kind) {
    if (kind === 'zahl') { const n = rnd(13, 999); return { say: deNum(n), ans: [String(n)], show: String(n) }; }
    if (kind === 'zeit') {
      const h = rnd(6, 22), m = [0, 5, 10, 15, 20, 30, 40, 45, 50][rnd(0, 8)];
      const mm = String(m).padStart(2, '0');
      return { say: deOne(h) + ' Uhr' + (m ? ' ' + deNum(m) : ''), ans: [h + ':' + mm, h + '.' + mm, String(h).padStart(2, '0') + ':' + mm, h + mm], show: h + '.' + mm + ' Uhr' };
    }
    if (kind === 'preis') {
      const e = rnd(1, 49), c = [0, 10, 20, 50, 80, 90, 95, 99][rnd(0, 7)];
      const cc = String(c).padStart(2, '0');
      return { say: deOne(e) + ' Euro' + (c ? ' ' + deNum(c) : ''), ans: [e + ',' + cc, e + '.' + cc].concat(c ? [] : [String(e)]), show: e + ',' + cc + ' Euro' };
    }
    const d = '0' + rnd(1, 9) + Array.from({ length: 6 }, () => rnd(0, 9)).join('');
    return { say: [...d].map(x => ONES[x]).join(', '), ans: [d], show: d.slice(0, 4) + ' ' + d.slice(4) };
  }
  SCREENS.numbers = () => {
    const KINDS = { zahl: 'Numbers', zeit: 'Times', preis: 'Prices', tel: 'Phone numbers' };
    const it = makeNum(numKind);
    view.innerHTML = `${stepBar('#numbers')}<div class="col">
      <div class="phead"><span class="mk big">H</span><h1>Numbers</h1><p class="sub">Hear it, then type the digits. Numbers, times and prices come up in every Hören Teil.</p></div>
      <div class="teils" role="group" aria-label="Kind">${Object.entries(KINDS).map(([k, l]) => `<button type="button" class="teil" data-kind="${k}" aria-pressed="${numKind === k}">${l}</button>`).join('')}</div>
      <div class="task${enter()}"><div class="tmeta"><span>Dictation</span><span>2 plays, like the exam</span></div><div id="pl"></div>
        <form class="ans" id="f" autocomplete="off"><label class="sr" for="in">What you heard, in digits</label>
          <input id="in" type="text" inputmode="decimal" data-space="1" placeholder="${numKind === 'zeit' ? '14:30' : numKind === 'preis' ? '3,50' : numKind === 'tel' ? '0301234' : '47'}">
          <button class="btn" type="submit">Check <kbd>Enter</kbd></button></form>
        <p class="small" style="margin:8px 0 0">Space plays, also while you type.</p>
        <div id="out"></div></div></div>`;
    wireStep();
    $$('[data-kind]').forEach(b => { b.onclick = () => { numKind = b.dataset.kind; render(); }; });
    const p = player([['a', it.say]], 2);
    $('#pl').appendChild(p.el);
    keys.Space = p.play;
    const inp = $('#in');
    let checked = false;
    $('#f').onsubmit = e => {
      e.preventDefault();
      if (checked) { render(); setTimeout(() => $('#in') && $('#in').focus(), 0); return; }
      const v = inp.value.trim().toLowerCase().replace(/\s|euro|€|uhr/g, '');
      if (!v) { inp.focus(); return; }
      checked = true;
      const ok = it.ans.some(a => a.replace(/\s/g, '') === v);
      addResult('H', 'num-' + numKind, ok ? 1 : 0, 1);
      $('#out').innerHTML = `<p class="result ${ok ? 'good' : 'wrong'}">${ok ? 'Right.' : 'Not quite.'} <span style="font-family:var(--serif);font-size:20px;color:var(--ink)">${esc(it.show)}</span></p>
        <p class="soft" style="margin:0">You heard: <b class="de">${esc(it.say)}</b></p>`;
      $('#f button').innerHTML = 'Next <kbd>Enter</kbd>';
      inp.readOnly = true;
    };
    setTimeout(() => inp.focus({ preventScroll: true }), 0);
  };

  /* ---------- Hören ---------- */
  /* Item position per Teil. Saved, so a reload goes on where the learner stopped. */
  /* Reads S.pos on each access: import and reset replace S. */
  const pos = new Proxy({}, { get: (_, k) => (S.pos || {})[k], set: (_, k, v) => { (S.pos = S.pos || {})[k] = v; return true; } });
  function cycle(key, n) { pos[key] = ((pos[key] || 0) + 1) % n; save(); }
  SCREENS.hoeren = r => {
    const t = Math.min(3, r.teil);
    const items = D.hoeren[t];
    const i = (pos['h' + t] || 0) % items.length;
    const it = items[i];
    const kind = t === 2 ? 'rf' : 'abc';
    view.innerHTML = `${stepBar('#hoeren')}<div class="col">${partHead('hoeren', t, 3)}
      <div class="task${enter()}" id="tk">
        <div class="tmeta"><span class="mk">H</span><span>Hören Teil ${t}, item ${i + 1} of ${items.length}</span><span class="pts">1 point</span></div>
        <div id="pl"></div>
        <p class="q">${esc(kind === 'rf' ? it.s : it.q)}</p>
        ${optsHtml(kind, it.o)}
        <div id="hl"></div><div id="res"></div></div></div>`;
    wireStep();
    const p = player(it.lines, PLAYS[t]);
    $('#pl').appendChild(p.el);
    const hl = hintLadder([
      { label: 'English', html: `<p style="margin:0">${esc(kind === 'rf' ? it.sEn : it.qEn)}</p>` },
      { label: 'Listen for', html: `<p class="de" style="margin:0">${esc(it.key)}</p>` },
      { label: 'Transcript', html: linesHtml(it.lines, it.key) + `<p class="en" style="margin:6px 0 0">${esc(it.en)}</p>` }
    ]);
    $('#hl').appendChild(hl.el);
    const pick = wirePick($('#tk'), kind, it.c, 'practice', ok => {
      const hints = hl.used();
      addResult('H', it.id, ok ? (hints ? 0.5 : 1) : 0, 1);
      if (hl.used() < 3) hl.all();
      $('#res').innerHTML = `<p class="result ${ok ? 'good' : 'wrong'}">${ok ? (hints ? 'Right, with a hint. Counts half on Today.' : 'Right. 1 point.') : 'Not this time. The transcript is open above.'}</p>
        <div class="next"><span class="sp"></span><button type="button" class="btn" id="nx">Next item <kbd>Enter</kbd></button></div>`;
      $('#nx').onclick = nextItem;
      keys.Enter = nextItem;
      $('#nx').focus({ preventScroll: true });
    });
    const nextItem = () => { cycle('h' + t, items.length); render(); };
    keys.Space = p.play; keys.h = hl.next;
    if (kind === 'rf') { keys.r = () => pick(true); keys.f = () => pick(false); }
    else { [1, 2, 3].forEach(n => { keys[n] = () => pick(n - 1); keys[LET[n - 1]] = () => pick(n - 1); }); }
  };

  /* ---------- Lesen ---------- */
  SCREENS.lesen = r => {
    const t = Math.min(3, r.teil);
    view.innerHTML = `${stepBar('#lesen')}<div class="col">${partHead('lesen', t, 3)}<div id="tk"></div></div>`;
    wireStep();
    const host = $('#tk');
    if (t === 1) {
      const ti = (pos.l1 || 0) % D.lesen[1].length;
      const m = D.lesen[1][ti];
      host.innerHTML = `<div class="task${enter()}">
        <div class="tmeta"><span class="mk">L</span><span>Lesen Teil 1, text ${ti + 1} of ${D.lesen[1].length}</span><span class="pts">${m.items.length} points</span></div>
        <div class="mail"><div class="mail-h"><span>Von</span><b>${esc(m.from)}</b><span>Betreff</span><b>${esc(m.subject)}</b></div><div class="txt" id="mt">${esc(m.text)}</div></div>
        <ol class="stmts">${m.items.map((s, j) => `<li class="stmt${j ? '' : ' cur'}" data-i="${j}"><div><span class="de">${j + 1}. ${esc(s.s)}</span><div class="en" hidden>${esc(s.sEn)}</div></div>${optsHtml('rf')}</li>`).join('')}</ol>
        <div id="hl"></div><div id="res"></div></div>`;
      let cur = 0, score = 0;
      const lis = $$('.stmt');
      const picks = lis.map((li, j) => wirePick(li, 'rf', m.items[j].c, 'practice', ok => {
        const hinted = hl.used() > 0;
        score += ok ? (hinted ? 0.5 : 1) : 0;
        addResult('L', m.items[j].id, ok ? (hinted ? 0.5 : 1) : 0, 1);
        li.classList.remove('cur');
        const nx = lis.findIndex((x, k) => k > j && !x.querySelector('.opt:disabled'));
        cur = nx;
        if (nx >= 0) lis[nx].classList.add('cur');
        else {
          $('#mt').innerHTML = m.items.reduce((h, s) => h.replace(esc(s.key), '<mark>' + esc(s.key) + '</mark>'), esc(m.text));
          $('#res').innerHTML = `<p class="result ${score >= m.items.length - 1 ? 'good' : 'wrong'}">${fmt(score)} of ${m.items.length} points. The key words are marked in the text.</p>
            <div class="next"><a class="link" href="#lesen/2">Lesen Teil 2</a><span class="sp"></span><button type="button" class="btn" id="nx">Next text <kbd>Enter</kbd></button></div>`;
          const nextText = () => { cycle('l1', D.lesen[1].length); render(); };
          $('#nx').onclick = nextText; keys.Enter = nextText;
          $('#nx').focus({ preventScroll: true });
        }
      }));
      const hl = hintLadder([
        { label: 'English', html: `<p style="margin:0">${esc(m.en)}</p>` },
        { label: 'Key words', html: `<p style="margin:0">${m.items.map(s => `<span class="de">${esc(s.key)}</span>`).join(', ')}</p>` }
      ], n => { if (n === 1) $$('.stmt .en').forEach(e => { e.hidden = false; }); });
      $('#hl').appendChild(hl.el);
      keys.r = () => cur >= 0 && picks[cur](true);
      keys.f = () => cur >= 0 && picks[cur](false);
      keys.h = hl.next;
      return;
    }
    const items = D.lesen[t];
    const i = (pos['l' + t] || 0) % items.length;
    const it = items[i];
    if (t === 2) {
      host.innerHTML = `<div class="task${enter()}">
        <div class="tmeta"><span class="mk">L</span><span>Lesen Teil 2, item ${i + 1} of ${items.length}</span><span class="pts">1 point</span></div>
        <p class="q">${esc(it.s)}</p>
        <div class="ads" role="group" aria-label="Ads">${it.ads.map((a, j) => `<button type="button" class="ad" data-pick="${j}"><span class="box">${LET[j]}</span><span><strong>${esc(a.t)}</strong>${mark(a.b, '')}</span></button>`).join('')}</div>
        <div id="hl"></div><div id="res"></div></div>`;
    } else {
      host.innerHTML = `<div class="task${enter()}">
        <div class="tmeta"><span class="mk">L</span><span>Lesen Teil 3, item ${i + 1} of ${items.length}</span><span class="pts">1 point</span></div>
        <p class="where">${esc(it.where)}</p>
        <div class="sign" id="sg">${esc(it.sign)}</div>
        <p class="q">${esc(it.s)}</p>
        ${optsHtml('rf')}
        <div id="hl"></div><div id="res"></div></div>`;
    }
    const hl = hintLadder(t === 2 ? [
      { label: 'English', html: `<p style="margin:0">${esc(it.sEn)}</p><p class="en" style="margin:6px 0 0">a: ${esc(it.ads[0].en)}<br>b: ${esc(it.ads[1].en)}</p>` },
      { label: 'Key word', html: `<p class="de" style="margin:0">${esc(it.key)}</p>` }
    ] : [
      { label: 'English', html: `<p style="margin:0">${esc(it.sEn)}</p><p class="en" style="margin:6px 0 0">Sign: ${esc(it.signEn)}</p>` },
      { label: 'Key word', html: `<p class="de" style="margin:0">${esc(it.key)}</p>` }
    ]);
    $('#hl').appendChild(hl.el);
    const kind = t === 2 ? 'ab' : 'rf';
    const pick = wirePick(host, kind, it.c, 'practice', ok => {
      const hints = hl.used();
      addResult('L', it.id, ok ? (hints ? 0.5 : 1) : 0, 1);
      if (t === 3) $('#sg').innerHTML = mark(it.sign, it.key);
      $('#res').innerHTML = `<p class="result ${ok ? 'good' : 'wrong'}">${ok ? (hints ? 'Right, with a hint. Counts half on Today.' : 'Right. 1 point.') : 'Not this time.'} Key word: <span class="de">${esc(it.key)}</span></p>
        <div class="next"><span class="sp"></span><button type="button" class="btn" id="nx">Next item <kbd>Enter</kbd></button></div>`;
      $('#nx').onclick = nextItem; keys.Enter = nextItem;
      $('#nx').focus({ preventScroll: true });
    });
    const nextItem = () => { cycle('l' + t, items.length); render(); };
    keys.h = hl.next;
    if (kind === 'rf') { keys.r = () => pick(true); keys.f = () => pick(false); }
    else { [1, 2].forEach(n => { keys[n] = () => pick(n - 1); keys[LET[n - 1]] = () => pick(n - 1); }); }
  };

  /* ---------- Schreiben ---------- */
  const norm = s => s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/,/g, '');
  function formHtml(f, mode) {
    let n = 0;
    return `<form class="form" id="form" autocomplete="off"><h2 class="h3">${esc(f.title)}</h2>
      ${f.fields.map((x, j) => {
        if (x.given) return `<div class="frow"><span class="fl">${esc(x.label)}</span><input type="text" readonly value="${esc(x.given)}" aria-label="${esc(x.label)}"></div>`;
        n++;
        const ctl = x.choice
          ? `<div class="checks" role="radiogroup" aria-label="${esc(x.label)}">${x.choice.map(c => `<label><input type="radio" name="f${j}" value="${esc(c)}">${esc(c)}</label>`).join('')}</div>`
          : `<input type="text" id="f${j}" name="f${j}">`;
        return `<div class="frow" data-j="${j}"><label ${x.choice ? '' : `for="f${j}"`} class="fl"><span class="num">${n}</span>${esc(x.label)}${mode === 'practice' ? ` <span class="en" data-en hidden>(${esc(x.en)})</span>` : ''}</label>${ctl}</div>`;
      }).join('')}
      ${mode === 'practice' ? '<div class="next"><button class="btn" type="submit">Check the form</button><span class="small">Enter in the last field checks too.</span></div>' : ''}</form>`;
  }
  function gradeForm(f, root, show) {
    let pts = 0;
    f.fields.forEach((x, j) => {
      if (x.given) return;
      const row = root.querySelector(`.frow[data-j="${j}"]`);
      const v = x.choice ? (root.querySelector(`input[name=f${j}]:checked`) || {}).value || '' : root.querySelector('#f' + j).value;
      const ok = x.ok.some(a => norm(a) === norm(v));
      if (ok) pts++;
      if (show) {
        row.classList.add(ok ? 'ok' : 'bad');
        if (!ok) row.insertAdjacentHTML('beforeend', `<span class="fix">Answer: ${esc(x.ok[0])}</span>`);
        row.querySelectorAll('input').forEach(i => { i.disabled = true; });
      }
    });
    return pts;
  }
  function msgChecks(m, text) {
    const low = text.toLowerCase();
    const met = m.points.map(p => p.kw.filter(k => new RegExp('(^|[^a-zäöüß])' + k).test(low)));
    const words = (text.match(/[A-Za-zÄÖÜäöüß0-9-]+/g) || []).length;
    const greet = /^(\s)*(liebe|lieber|hallo|hi|sehr geehrte|guten tag)/i.test(text);
    const close = /(grüße|grüßen|bis bald|bis morgen|bis samstag|tschüss|dein|deine|ihr|ihre)\s*[\s\S]{0,40}$/i.test(text.trim());
    return { met, words, greet, close };
  }
  SCREENS.schreiben = r => {
    const t = Math.min(2, r.teil);
    view.innerHTML = `${stepBar('#schreiben')}<div class="${t === 1 ? 'col' : ''}">${partHead('schreiben', t, 2)}<div id="tk"></div></div>`;
    wireStep();
    const host = $('#tk');
    if (t === 1) {
      const fi = (pos.s1 || 0) % D.schreiben.forms.length;
      const f = D.schreiben.forms[fi];
      host.innerHTML = `<div class="task${enter()}"><div class="tmeta"><span class="mk">S</span><span>Schreiben Teil 1, form ${fi + 1} of ${D.schreiben.forms.length}</span><span class="pts">5 points</span></div>
        <div class="sit"><p class="de" style="margin:0;font-weight:500">${esc(f.situation)}</p></div>
        ${formHtml(f, 'practice')}<div id="hl"></div><div id="res"></div></div>`;
      const hl = hintLadder([{ label: 'English', html: `<p style="margin:0">${esc(f.situationEn)}</p>` }], () => $$('[data-en]').forEach(e => { e.hidden = false; }));
      $('#hl').appendChild(hl.el);
      keys.h = hl.next;
      let done = false;
      $('#form').onsubmit = e => {
        e.preventDefault();
        if (done) return;
        done = true;
        const pts = gradeForm(f, $('#form'), true);
        addResult('S', f.id, pts, 5);
        $('#res').innerHTML = `<p class="result ${pts >= 4 ? 'good' : 'wrong'}">${pts} of 5 points.</p><p class="small">Spelling usually does not count in Teil 1. Numbers must be clear.</p>
          <div class="next"><a class="link" href="#schreiben/2">Schreiben Teil 2</a><span class="sp"></span><button type="button" class="btn" id="nx">Next form <kbd>Enter</kbd></button></div>`;
        const nextForm = () => { cycle('s1', D.schreiben.forms.length); render(); };
        $('#nx').onclick = nextForm; keys.Enter = nextForm;
        $('#nx').focus({ preventScroll: true });
      };
      return;
    }
    const ms = D.schreiben.messages;
    const i = (pos.s2 || 0) % ms.length;
    const m = ms[i];
    const name = [S.details.vorname, S.details.name].filter(Boolean).join(' ');
    const model = m.model.replace('[Ihr Name]', name || '[Ihr Name]');
    host.innerHTML = `<div class="write${enter()}" id="wr">
      <div class="task"><div class="tmeta"><span class="mk">S</span><span>Schreiben Teil 2, prompt ${i + 1} of ${ms.length}</span><span class="pts">10 points</span></div>
        <div class="taskcard"><p class="de" style="margin:0;font-weight:500">${esc(m.task)}</p><p class="en" data-en hidden style="margin:6px 0 0">${esc(m.taskEn)}</p>
          <ul class="lp" id="lp">${m.points.map(p => `<li><span class="t"></span><span><b class="de">${esc(p.de)}</b><small>${esc(p.en)}</small></span></li>`).join('')}
            <li data-tt><span class="t"></span><span>Greeting and closing<small>Liebe ... / Viele Grüße</small></span></li></ul></div>
        <label class="sr" for="ta">Your message</label>
        <textarea id="ta" spellcheck="false" placeholder="${esc(m.model.split(',')[0])}, ..."></textarea>
        <div class="wc" id="wc"></div>
        <div class="next"><button type="button" class="btn" id="cmp">Compare with the model</button><span class="sp"></span><button type="button" class="link" id="nxp">Other prompt</button></div>
        <div id="hl"></div></div>
      <div id="side" hidden></div></div>`;
    const hl = hintLadder([{ label: 'English', html: `<p style="margin:0">${esc(m.taskEn)}</p>` },
      { label: 'Useful chunks', html: '<p class="de" style="margin:0">Ich kann leider nicht ... / Können Sie mir bitte ...? / Ich komme am ... / Viele Grüße</p>' }]);
    $('#hl').appendChild(hl.el);
    keys.h = hl.next;
    const ta = $('#ta');
    const upd = () => {
      const c = msgChecks(m, ta.value);
      $$('#lp li').forEach((li, j) => {
        if (li.hasAttribute('data-tt')) li.classList.toggle('met', c.greet && c.close);
        else li.classList.toggle('met', c.met[j].length > 0);
      });
      $('#wc').innerHTML = `<span><b>${c.words}</b> words, aim for about 30</span><span>${c.met.filter(x => x.length).length} of 3 points found</span>`;
    };
    ta.addEventListener('input', upd); upd();
    $('#nxp').onclick = () => { cycle('s2', ms.length); render(); };
    $('#cmp').onclick = () => {
      const side = $('#side');
      side.hidden = false;
      $('#wr').classList.add('cmp');
      const sc = [null, null, null, null];
      side.innerHTML = `<div class="task"><div class="tmeta"><span>Model answer</span>${say(model.replace(/\n/g, ' '), 'model answer')}</div>
        <div class="model de" style="font-weight:500">${esc(model)}</div><p class="en" style="margin:8px 0 0">${esc(m.modelEn)}</p>
        <h2 class="h3" style="margin-top:18px">Score yourself</h2><p class="small" style="margin:4px 0 0">The exam gives 3 for each point done clearly, 1.5 for partly, 0 for missing. Greeting and closing give 1.</p>
        <div class="selfs">${m.points.map((p, j) => `<div class="selfrow"><span>${esc(p.en)}</span><span class="seg" data-row="${j}">${[3, 1.5, 0].map(v => `<button type="button" data-v="${v}" aria-pressed="false">${fmt(v)}</button>`).join('')}</span></div>`).join('')}
          <div class="selfrow"><span>Greeting and closing</span><span class="seg" data-row="3">${[1, 0.5, 0].map(v => `<button type="button" data-v="${v}" aria-pressed="false">${fmt(v)}</button>`).join('')}</span></div></div>
        <div class="next"><span class="count" id="tot">0 of 10</span><span class="sp"></span><button type="button" class="btn" id="sv" disabled>Save score</button></div><div id="svd"></div></div>`;
      side.querySelectorAll('.seg').forEach(g => g.querySelectorAll('button').forEach(b => {
        b.onclick = () => {
          g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
          sc[Number(g.dataset.row)] = Number(b.dataset.v);
          $('#tot').textContent = fmt(sc.reduce((a, v) => a + (v || 0), 0)) + ' of 10';
          $('#sv').disabled = sc.some(v => v === null);
        };
      }));
      $('#sv').onclick = () => {
        const tot = sc.reduce((a, v) => a + v, 0);
        addResult('S', m.id, tot, 10);
        $('#sv').disabled = true;
        $('#svd').innerHTML = `<p class="result good">Saved: ${fmt(tot)} of 10. It counts on Today.</p>`;
      };
    };
  };

  /* ---------- recorder (MediaRecorder, memory only) ---------- */
  function recorder(modelText) {
    const el = document.createElement('div');
    el.className = 'rec';
    let mr = null, chunks = [], url = null, stream = null, t0 = 0, tick = null;
    const stop = () => { if (mr && mr.state === 'recording') mr.stop(); };
    const free = () => { stop(); if (stream) stream.getTracks().forEach(x => x.stop()); if (url) URL.revokeObjectURL(url); clearInterval(tick); };
    cleanup.push(free);
    const draw = (state, msg) => {
      el.innerHTML = state === 'rec'
        ? `<button type="button" class="btn" data-r="stop">Stop <kbd>Enter</kbd></button><span class="recdot" aria-hidden="true"></span><span class="count" id="rt">0 s</span>`
        : `<button type="button" class="btn" data-r="rec">${url ? 'Record again' : 'Record'} <kbd>Enter</kbd></button>
           ${url ? `<audio controls src="${url}"></audio>` : ''}
           <button type="button" class="btn ghost" data-r="model">Play the model <kbd>M</kbd></button>
           ${msg ? `<p class="msg" style="flex-basis:100%">${esc(msg)}</p>` : ''}`;
      const b = el.querySelector('[data-r=rec],[data-r=stop]');
      b.onclick = state === 'rec' ? stop : start;
      const mb = el.querySelector('[data-r=model]');
      if (mb) mb.onclick = model;
    };
    const model = () => { if (!speak(modelText.map(x => ['a', x]))) draw('idle', NOVOICE + ' Model: ' + modelText.join(' ')); };
    const start = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
        draw('idle', 'This browser cannot record. Say it aloud, play the model, and score yourself.'); return;
      }
      try {
        stream = stream || await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (e) {
        draw('idle', e && e.name === 'NotAllowedError'
          ? 'The microphone is blocked. Allow it in the browser site settings, then press Record again. You can still say it aloud and score yourself.'
          : 'No microphone found. Say it aloud, play the model, and score yourself.');
        return;
      }
      chunks = [];
      mr = new MediaRecorder(stream);
      mr.ondataavailable = e => chunks.push(e.data);
      mr.onstop = () => { clearInterval(tick); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })); draw('idle'); };
      mr.start();
      t0 = Date.now();
      draw('rec');
      tick = setInterval(() => { const n = el.querySelector('#rt'); if (n) n.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; }, 500);
    };
    draw('idle');
    return { el, toggle: () => (mr && mr.state === 'recording' ? stop() : start()), model };
  }
  function selfScore(rows, part, id) {
    /* rows: [{label, pts}] tick boxes with official points */
    const el = document.createElement('div');
    el.innerHTML = `<h2 class="h3" style="margin-top:18px">Score yourself</h2><p class="small" style="margin:4px 0 8px">Being understood counts. Small mistakes do not.</p>
      <div class="selfs">${rows.map((r, j) => `<label class="selfrow" style="cursor:pointer"><span>${esc(r.label)}</span><span class="row" style="gap:8px"><span class="count">${r.pts} point${r.pts > 1 ? 's' : ''}</span><input type="checkbox" data-j="${j}" style="width:24px;height:24px;accent-color:var(--ink)"></span></label>`).join('')}</div>
      <div class="next"><span class="count" data-tot>0 of ${rows.reduce((a, r) => a + r.pts, 0)}</span><span class="sp"></span><button type="button" class="btn ghost" data-save>Save score</button></div><div data-out></div>`;
    const max = rows.reduce((a, r) => a + r.pts, 0);
    const tot = () => [...el.querySelectorAll('input:checked')].reduce((a, i) => a + rows[i.dataset.j].pts, 0);
    el.addEventListener('change', () => { el.querySelector('[data-tot]').textContent = tot() + ' of ' + max; });
    el.querySelector('[data-save]').onclick = e => {
      addResult(part, id, tot(), max);
      e.target.disabled = true;
      el.querySelector('[data-out]').innerHTML = `<p class="result good">Saved: ${tot()} of ${max}. It counts on Today.</p>`;
    };
    return el;
  }

  /* ---------- Sprechen ---------- */
  SCREENS.sprechen = r => {
    const t = Math.min(3, r.teil);
    view.innerHTML = `${stepBar('#sprechen')}<div class="col" style="max-width:900px">${partHead('sprechen', t, 3)}<div id="tk"></div></div>`;
    wireStep();
    const host = $('#tk');
    if (t === 1) {
      const d = S.details;
      const KW = [['Name?', d.vorname && d.name ? `Mein Name ist ${d.vorname} ${d.name}.` : ''], ['Alter?', d.alter ? `Ich bin ${d.alter} Jahre alt.` : ''],
        ['Land?', d.land ? `Ich komme aus ${d.land}.` : ''], ['Wohnort?', d.ort ? `Ich wohne in ${d.ort}.` : ''],
        ['Sprachen?', d.sprachen ? `Ich spreche ${d.sprachen}.` : ''], ['Beruf?', d.beruf ? `Ich bin ${d.beruf} von Beruf.` : ''],
        ['Hobby?', d.hobby ? `Mein Hobby ist ${d.hobby}.` : '']];
      const have = KW.filter(k => k[1]);
      const lines = have.map(k => k[1]);
      host.innerHTML = `<div class="task${enter()}"><div class="tmeta"><span class="mk">Sp</span><span>Sprechen Teil 1</span><span class="pts">3 points</span></div>
        ${have.length < KW.length ? `<p class="msg" style="border-left-color:var(--gold);margin:0 0 12px">${have.length ? 'Some details are missing.' : 'Your script is built from your details.'} <a href="#settings">Add them in Settings</a>. The examiner shows these keywords.</p>` : ''}
        <ul class="script">${KW.map(([k, de]) => `<li><span class="kw">${esc(k)}</span>${de ? `<span class="de">${esc(de)}</span>${say(de)}` : '<span class="soft">Add in Settings</span><span></span>'}</li>`).join('')}</ul>
        <h2 class="h3" style="margin-top:20px">The examiner then asks</h2>
        <ul class="script">
          <li><span class="kw">Spell</span><span><span class="de">Können Sie Ihren Namen bitte buchstabieren?</span>${d.name ? `<br><span class="spell">${esc(spellOut(d.name))}</span>` : ''}</span>${say('Können Sie Ihren Namen bitte buchstabieren?')}</li>
          <li><span class="kw">Number</span><span><span class="de">Wie ist Ihre Telefonnummer?</span>${d.tel ? `<br><span class="spell">${esc([...d.tel.replace(/\D/g, '')].map(x => ONES[x]).join(' '))}</span>` : ''}</span>${say('Wie ist Ihre Telefonnummer?')}</li></ul>
        <div id="rc"></div><div id="ss"></div></div><div id="pp"></div>`;
      const rc = recorder(lines.length ? lines : ['Mein Name ist ...']);
      $('#rc').appendChild(rc.el);
      $('#ss').appendChild(selfScore([{ label: 'I introduced myself', pts: 1 }, { label: 'I spelled my name', pts: 1 }, { label: 'I said my number', pts: 1 }], 'Sp', 'sp1'));
      keys.Enter = rc.toggle; keys.m = rc.model;
      /* Practice prompts: the examiner asks you to spell a word or say a number. */
      const P1 = D.sprechen[1] || [];
      const drawPrompt = () => {
        if (!P1.length) return;
        const pi = (pos.sp1 || 0) % P1.length, x = P1[pi];
        const model = x.kind === 'spell' ? spellOut(x.w) : x.say;
        $('#pp').innerHTML = `<div class="task" style="margin-top:16px"><div class="tmeta"><span class="mk">Sp</span><span>Practice prompt ${pi + 1} of ${P1.length}</span><span>${x.kind === 'spell' ? 'Spell it' : 'Say the number'}</span></div>
          <p class="row" style="margin:0"><span class="de">${esc(x.q)}</span>${say(x.q)}</p><p class="en" id="pen" hidden style="margin:4px 0 0">${esc(x.qEn)}</p>
          <div class="card" style="margin-top:12px"><div class="th">${esc(x.label)}</div><div class="wd" style="font-size:26px">${esc(x.w)}</div></div>
          <div id="pm"></div>
          <div class="next"><button type="button" class="link" id="pe">English</button><span class="sp"></span><button type="button" class="btn ghost" id="ps">Show the model <kbd class="kb">S</kbd></button><button type="button" class="link" id="pn">Next prompt <kbd class="kb">N</kbd></button></div></div>`;
        const show = () => { $('#pm').innerHTML = `<p class="row" style="margin:12px 0 0"><span class="spell">${esc(model)}</span>${say(model, 'model')}</p>`; if (!speak([['a', model]])) showFallback($('#pm .say'), ''); };
        $('#pe').onclick = () => { $('#pen').hidden = false; };
        $('#ps').onclick = show; keys.s = show;
        const nx = () => { cycle('sp1', P1.length); drawPrompt(); };
        $('#pn').onclick = nx; keys.n = nx;
      };
      drawPrompt();
      return;
    }
    const items = D.sprechen[t];
    const i = (pos['sp' + t] || 0) % items.length;
    const it = items[i];
    const card = t === 2
      ? `<div class="card"><div class="th">Thema: ${esc(it.thema)}</div><div class="wd">${esc(it.wort)}</div></div>`
      : `<div class="card"><div class="ic" role="img" aria-label="${esc(it.wort)}">${it.icon}</div><div class="wd" style="font-size:26px">${esc(it.wort)}</div></div>`;
    const steps = t === 2
      ? ['Ask a question with this word.', 'Answer your partner\'s question.']
      : ['Ask for this thing, or ask someone to do it.', 'React to a request: yes or no.'];
    const model = t === 2 ? [it.q, it.a] : [it.req, it.re];
    const modelEn = t === 2 ? [it.qEn, it.aEn] : [it.reqEn, it.reEn];
    host.innerHTML = `<div class="task${enter()}"><div class="tmeta"><span class="mk">Sp</span><span>Sprechen Teil ${t}, card ${i + 1} of ${items.length}</span><span class="pts">3 points</span></div>
      <div class="sp-grid">${card}<div><ol class="steps">${steps.map((s, j) => `<li><b>${j + 1}</b><span>${esc(s)}</span></li>`).join('')}</ol>
        ${t === 3 ? '<p class="small" style="margin:10px 0 0">Make a request, not a question about the thing. "Haben Sie ...?" alone is not a request.</p>' : ''}
        <div id="hl"></div></div></div>
      <div id="rc"></div><div id="ss"></div>
      <div class="next"><span class="sp"></span><button type="button" class="link" id="nx">Next card <kbd class="kb">N</kbd></button></div></div>`;
    const hl = hintLadder([
      { label: 'Model ' + (t === 2 ? 'question' : 'request'), html: `<p class="row" style="margin:0"><span class="de">${esc(model[0])}</span>${say(model[0])}</p><p class="en" style="margin:2px 0 0">${esc(modelEn[0])}</p>` },
      { label: 'Model ' + (t === 2 ? 'answer' : 'reaction'), html: `<p class="row" style="margin:0"><span class="de">${esc(model[1])}</span>${say(model[1])}</p><p class="en" style="margin:2px 0 0">${esc(modelEn[1])}</p>` }
    ]);
    $('#hl').appendChild(hl.el);
    const rc = recorder(model);
    $('#rc').appendChild(rc.el);
    $('#ss').appendChild(selfScore(t === 2
      ? [{ label: 'My question was clear', pts: 2 }, { label: 'I answered a question', pts: 1 }]
      : [{ label: 'My request was clear', pts: 2 }, { label: 'I reacted to a request', pts: 1 }], 'Sp', it.id));
    const nx = () => { cycle('sp' + t, items.length); render(); };
    $('#nx').onclick = nx;
    keys.Enter = rc.toggle; keys.m = rc.model; keys.h = hl.next; keys.n = nx;
  };

  /* ---------- Mock ---------- */
  let M = null;
  const MOCK_PARTS = [
    { k: 'H', min: 20, label: 'Hören', note: 'about 20 min' },
    { k: 'L', min: 45, label: 'Lesen', note: '45 min for Lesen and Schreiben together' },
    { k: 'S', min: 0, shared: true, label: 'Schreiben', note: 'same 45 min clock as Lesen' },
    { k: 'Sp', min: 15, label: 'Sprechen', note: 'about 15 min' }
  ];
  /* Mock number m uses set k = m % 8: the items at index k, k + 8, k + 16, ... of each pool, so the 8 sets
     share no item. Round m / 8 moves on inside the set. A one-item pick steps through the whole pool by a
     prime stride, so it does not stay in the first 8 items. Item counts follow the exam. */
  const MOCK_SETS = 8, STRIDE = 37;
  function pickSet(arr, m, n) {
    const k = m % MOCK_SETS, r = Math.floor(m / MOCK_SETS);
    const mine = arr.filter((_, i) => i % MOCK_SETS === k), rest = arr.filter((_, i) => i % MOCK_SETS !== k);
    const s = mine.length ? (r * n) % mine.length : 0;
    return mine.slice(s).concat(mine.slice(0, s), rest).slice(0, n);
  }
  const pickOne = (arr, m) => arr[(m * STRIDE) % arr.length];
  function mockItems(m) {
    const H = [[1, 6], [2, 4], [3, 5]].flatMap(([t, n]) => pickSet(D.hoeren[t], m, n).map(x => ({ part: 'H', teil: t, x })));
    const mail = pickOne(D.lesen[1].filter(x => x.items.length >= 5), m) || D.lesen[1][0];
    const L = mail.items.slice(0, 5).map(x => ({ part: 'L', teil: 1, x, mail }))
      .concat([2, 3].flatMap(t => pickSet(D.lesen[t], m, 5).map(x => ({ part: 'L', teil: t, x }))));
    return { H, L, f: pickOne(D.schreiben.forms, m), m: pickOne(D.schreiben.messages, m),
      c2: pickOne(D.sprechen[2], m), c3: pickOne(D.sprechen[3], m) };
  }
  SCREENS.mock = () => {
    if (!M) return mockIntro();
    if (M.done) return mockResult();
    mockRun();
  };
  function mockIntro() {
    const last = S.mocks.slice(-3).reverse();
    view.innerHTML = `${stepBar('#mock')}<div class="col${enter()}">
      <div class="phead" style="grid-template-columns:minmax(0,1fr)"><h1>Mock exam</h1><p class="sub" style="grid-column:1">All 4 parts on the exam clock. No hints, no answers until the end.</p></div>
      <ol class="mparts">${MOCK_PARTS.map(p => `<li><span class="mk">${p.k}</span><span>${p.label}</span><span class="min">${p.note}</span></li>`).join('')}</ol>
      <p class="small">Mock ${S.mocks.length + 1}. Each mock has the exam number of items. The first ${MOCK_SETS} mocks share no item. Schreiben Teil 2 and Sprechen are scored by you, with the official points.</p>
      <div class="row" style="margin-top:16px"><button type="button" class="btn" id="st">Start the mock <kbd>Enter</kbd></button></div>
      ${last.length ? `<h2 class="h3" style="margin-top:28px">Last mocks</h2><ul class="wrong">${last.map(m => `<li><b>${fmt(m.total)} / 60</b> <span class="soft">${new Date(m.t).toLocaleDateString('en-GB')}. ${PARTS.map(p => p.k + ' ' + fmt(m.parts[p.k])).join(', ')}</span></li>`).join('')}</ul>` : ''}
    </div>`;
    wireStep();
    const go = () => { const it = mockItems(S.mocks.length); M = { step: 0, i: 0, ans: {}, items: it, self: {}, end: Date.now() + MOCK_PARTS[0].min * 6e4, form: null, msg: '' }; render(); };
    $('#st').onclick = go; keys.Enter = go;
  }
  let mockTick = null;
  function mockRun() {
    const P = MOCK_PARTS[M.step];
    view.innerHTML = `<div class="col">
      <div class="row" style="margin-bottom:12px"><span class="mk big">${P.k}</span><h1 style="font-size:28px">${P.label}</h1><span class="sp"></span>
        <div class="clock" aria-live="off"><span>Part ${M.step + 1} of 4</span><b id="clk"></b></div></div>
      <div id="mk"></div></div>`;
    const clk = () => {
      const s = Math.max(0, Math.round((M.end - Date.now()) / 1000));
      const c = $('#clk'); if (!c) return;
      c.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
      c.classList.toggle('hot', s < 120);
      if (!s) { if (MOCK_PARTS[M.step + 1] && MOCK_PARTS[M.step + 1].shared) M.step++; nextPart(); }
    };
    clearInterval(mockTick); mockTick = setInterval(clk, 1000); clk();
    cleanup.push(() => clearInterval(mockTick));
    const host = $('#mk');
    if (P.k === 'H' || P.k === 'L') {
      const list = M.items[P.k];
      const e = list[M.i];
      const x = e.x;
      let html = `<div class="task${enter()}"><div class="tmeta"><span>${P.label} Teil ${e.teil}</span><span>Item ${M.i + 1} of ${list.length}</span></div>`;
      let kind;
      if (P.k === 'H') { kind = e.teil === 2 ? 'rf' : 'abc'; html += `<div id="pl"></div><p class="q">${esc(kind === 'rf' ? x.s : x.q)}</p>${optsHtml(kind, x.o)}`; }
      else if (e.teil === 1) { kind = 'rf'; html += `<div class="mail"><div class="mail-h"><span>Von</span><b>${esc(e.mail.from)}</b><span>Betreff</span><b>${esc(e.mail.subject)}</b></div><div class="txt">${esc(e.mail.text)}</div></div><p class="q" style="margin-top:14px">${esc(x.s)}</p>${optsHtml('rf')}`; }
      else if (e.teil === 2) { kind = 'ab'; html += `<p class="q">${esc(x.s)}</p><div class="ads">${x.ads.map((a, j) => `<button type="button" class="ad" data-pick="${j}"><span class="box">${LET[j]}</span><span><strong>${esc(a.t)}</strong>${esc(a.b)}</span></button>`).join('')}</div>`; }
      else { kind = 'rf'; html += `<p class="where">${esc(x.where)}</p><div class="sign">${esc(x.sign)}</div><p class="q">${esc(x.s)}</p>${optsHtml('rf')}`; }
      html += `<div class="next"><button type="button" class="link" id="bk" ${M.i ? '' : 'hidden'}>Back</button><span class="sp"></span><button type="button" class="btn" id="nx">${M.i + 1 < list.length ? 'Next item' : 'Finish ' + P.label} <kbd>Enter</kbd></button></div></div>`;
      host.innerHTML = html;
      if (P.k === 'H') { const p = player(x.lines, PLAYS[e.teil]); $('#pl').appendChild(p.el); keys.Space = p.play; }
      const pick = wirePick(host, kind, x.c, 'exam', (ok, v) => { M.ans[x.id] = { ok, v }; });
      if (M.ans[x.id]) pick(M.ans[x.id].v);
      if (kind === 'rf') { keys.r = () => pick(true); keys.f = () => pick(false); }
      else { [1, 2, 3].slice(0, kind === 'ab' ? 2 : 3).forEach(n => { keys[n] = () => pick(n - 1); keys[LET[n - 1]] = () => pick(n - 1); }); }
      const nx = () => { if (M.i + 1 < list.length) { M.i++; render(); } else nextPart(); };
      $('#nx').onclick = nx; keys.Enter = nx;
      $('#bk').onclick = () => { M.i--; render(); };
      return;
    }
    if (P.k === 'S') {
      const f = M.items.f, m = M.items.m;
      host.innerHTML = `<div class="task${enter()}"><div class="tmeta"><span>Schreiben Teil 1</span><span class="pts">5 points</span></div>
        <div class="sit"><p class="de" style="margin:0;font-weight:500">${esc(f.situation)}</p></div>${formHtml(f, 'exam')}</div>
        <div class="task" style="margin-top:16px"><div class="tmeta"><span>Schreiben Teil 2</span><span class="pts">10 points</span></div>
          <div class="taskcard"><p class="de" style="margin:0;font-weight:500">${esc(m.task)}</p><ul class="lp">${m.points.map(p => `<li><span class="t"></span><span class="de">${esc(p.de)}</span></li>`).join('')}</ul></div>
          <label class="sr" for="ta">Your message</label><textarea id="ta">${esc(M.msg)}</textarea><div class="wc" id="wc"></div>
          <div class="next"><span class="sp"></span><button type="button" class="btn" id="nx">Finish Schreiben</button></div></div>`;
      const ta = $('#ta');
      const wc = () => { $('#wc').innerHTML = `<span><b>${msgChecks(m, ta.value).words}</b> words</span>`; M.msg = ta.value; };
      ta.oninput = wc; wc();
      $('#nx').onclick = () => { M.form = gradeForm(f, $('#form'), false); nextPart(); };
      return;
    }
    /* Sprechen: one card of each Teil, scored by the learner */
    const { c2, c3 } = M.items;
    host.innerHTML = `<div class="task${enter()}"><p class="small" style="margin-top:0">Say each task aloud as in the exam, then tick what you did. Teil 2 and 3 count double: in the exam you do each task twice.</p>
      <div class="sp-grid" style="margin-top:12px"><div class="card"><div class="th">Teil 1</div><div class="wd" style="font-size:22px">Name? Alter? Land? Wohnort? Sprachen? Beruf? Hobby?</div></div><div id="s1"></div></div>
      <div class="sp-grid" style="margin-top:16px"><div class="card"><div class="th">Teil 2. Thema: ${esc(c2.thema)}</div><div class="wd">${esc(c2.wort)}</div></div><div id="s2"></div></div>
      <div class="sp-grid" style="margin-top:16px"><div class="card"><div class="ic" role="img" aria-label="${esc(c3.wort)}">${c3.icon}</div><div class="wd" style="font-size:24px">${esc(c3.wort)}</div></div><div id="s3"></div></div>
      <div class="next"><span class="sp"></span><button type="button" class="btn" id="nx">Finish the mock</button></div></div>`;
    const box = (id, rows) => { $('#' + id).innerHTML = `<div class="selfs">${rows.map((r, j) => `<label class="selfrow" style="cursor:pointer"><span>${esc(r[0])}</span><span class="row" style="gap:8px"><span class="count">${r[1]}</span><input type="checkbox" data-p="${r[1]}" style="width:24px;height:24px;accent-color:var(--ink)"></span></label>`).join('')}</div>`; };
    box('s1', [['Introduced myself', 1], ['Spelled my name', 1], ['Said my number', 1]]);
    box('s2', [['Clear question', 2], ['Answered', 1]]);
    box('s3', [['Clear request', 2], ['Reacted', 1]]);
    $('#nx').onclick = () => {
      const g = id => [...$('#' + id).querySelectorAll('input:checked')].reduce((a, i) => a + Number(i.dataset.p), 0);
      M.self.Sp = g('s1') + 2 * g('s2') + 2 * g('s3');
      nextPart();
    };
  }
  function nextPart() {
    M.step++; M.i = 0;
    if (M.step >= MOCK_PARTS.length) { M.done = true; M.selfMsg = null; }
    else if (!MOCK_PARTS[M.step].shared) M.end = Date.now() + MOCK_PARTS[M.step].min * 6e4;
    render();
  }
  function mockResult() {
    const it = M.items;
    const scale = (won, max) => Math.round(won / max * 15 * 2) / 2;
    const hWon = it.H.filter(e => (M.ans[e.x.id] || {}).ok).length;
    const lWon = it.L.filter(e => (M.ans[e.x.id] || {}).ok).length;
    if (M.msgPts == null) {
      const m = it.m;
      view.innerHTML = `<div class="col${enter()}"><div class="phead" style="grid-template-columns:minmax(0,1fr)"><h1>Score your message</h1><p class="sub" style="grid-column:1">Last step. Compare your Schreiben Teil 2 with the model.</p></div>
        <div class="write cmp"><div class="task"><div class="tmeta">Your message</div><div class="model" style="border-left-color:var(--line)">${esc(M.msg || '(empty)')}</div></div>
        <div class="task"><div class="tmeta">Model</div><div class="model de" style="font-weight:500">${esc(m.model)}</div></div></div>
        <div class="task" style="margin-top:16px"><div class="selfs">${m.points.map((p, j) => `<div class="selfrow"><span>${esc(p.en)}</span><span class="seg" data-row="${j}">${[3, 1.5, 0].map(v => `<button type="button" data-v="${v}" aria-pressed="false">${fmt(v)}</button>`).join('')}</span></div>`).join('')}
          <div class="selfrow"><span>Greeting and closing</span><span class="seg" data-row="3">${[1, 0.5, 0].map(v => `<button type="button" data-v="${v}" aria-pressed="false">${fmt(v)}</button>`).join('')}</span></div></div>
          <div class="next"><span class="sp"></span><button type="button" class="btn" id="sv" disabled>Show my result</button></div></div></div>`;
      const sc = [null, null, null, null];
      $$('.seg').forEach(g => g.querySelectorAll('button').forEach(b => { b.onclick = () => { g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); sc[g.dataset.row] = Number(b.dataset.v); $('#sv').disabled = sc.some(v => v === null); }; }));
      $('#sv').onclick = () => {
        M.msgPts = sc.reduce((a, v) => a + v, 0);
        const parts = { H: scale(hWon, it.H.length), L: scale(lWon, it.L.length), S: M.form + M.msgPts, Sp: M.self.Sp || 0 };
        const total = PARTS.reduce((a, p) => a + parts[p.k], 0);
        M.res = { t: Date.now(), parts, total };
        S.mocks.push(M.res);
        PARTS.forEach(p => addResult(p.k, 'mock', parts[p.k], 15));
        save(); render();
      };
      return;
    }
    const { parts, total } = M.res;
    const grade = total >= 54 ? 'sehr gut' : total >= 48 ? 'gut' : total >= 42 ? 'befriedigend' : total >= 36 ? 'ausreichend' : 'not passed yet';
    const wrong = it.H.concat(it.L).filter(e => !(M.ans[e.x.id] || {}).ok);
    view.innerHTML = `<div class="today${enter()}"><div>
      <p class="when">Mock result</p>
      <div class="big">${fmt(total)}<small> / 60</small></div>
      <p class="verdict ${total >= PASS ? 'pass' : ''}" style="display:inline-block;margin-top:10px">${total >= PASS ? 'Pass: ' + grade : fmt(PASS - total) + ' points to pass'}</p>
      <ul class="parts" style="margin-top:22px">${PARTS.map(p => `<li><a href="#${p.id}/1"><span class="mk">${p.k}</span><span class="lbl"><b style="color:var(--ink)">${p.de}</b><b>${fmt(parts[p.k])} / 15</b></span>
        <span class="cells c15" style="position:relative">${Array.from({ length: 15 }, (_, j) => `<i class="${j + 1 <= Math.floor(parts[p.k]) ? 'on' : j < parts[p.k] ? 'half' : ''}"></i>`).join('')}<span class="tgt" style="left:${p.target / 15 * 100}%"></span></span></a></li>`).join('')}</ul>
      <div class="row" style="margin-top:22px"><a class="btn" href="#today" id="bt">Back to Today <kbd>Enter</kbd></a><button type="button" class="link" id="again">New mock</button></div></div>
      <section><h2 style="font-size:20px">${wrong.length ? 'Check these ' + wrong.length + ' answers' : 'No wrong answers in Hören and Lesen'}</h2>
      <ul class="wrong">${wrong.map(e => { const x = e.x; const right = typeof x.c === 'boolean' ? (x.c ? 'richtig' : 'falsch') : e.part === 'L' && e.teil === 2 ? LET[x.c] + ': ' + x.ads[x.c].t : LET[x.c] + ': ' + x.o[x.c];
        return `<li><span class="mk">${e.part}</span> Teil ${e.teil}. <span class="de">${esc(x.q || x.s)}</span><br><span class="ok">${esc(right)}</span></li>`; }).join('')}</ul></section></div>`;
    keys.Enter = () => { M = null; location.hash = '#today'; };
    $('#again').onclick = () => { M = null; render(); };
    $('#bt').onclick = () => { M = null; };
  }

  /* ---------- Settings ---------- */
  SCREENS.settings = () => {
    const d = S.details;
    const F = [['vorname', 'First name', 'Vorname'], ['name', 'Family name', 'Familienname'], ['alter', 'Age', 'Alter'], ['land', 'Country, in German', 'for example Indien, or: der Türkei'],
      ['ort', 'City you live in', 'Wohnort'], ['sprachen', 'Languages, in German', 'for example Englisch und Hindi'], ['beruf', 'Job, in German', 'for example Ingenieur'], ['hobby', 'Hobby, in German', 'for example Kochen'], ['tel', 'Phone number', 'for Sprechen Teil 1']];
    view.innerHTML = `<div class="set${enter()}">
      <div><h1>Settings</h1></div>
      <section aria-labelledby="h-me"><h2 id="h-me">About you</h2><p class="soft">Your Sprechen Teil 1 script and your Schreiben name use these.</p>
        <form id="me" class="fields">${F.map(([k, l, ph]) => `<label>${esc(l)}<input name="${k}" value="${esc(d[k] || '')}" placeholder="${esc(ph)}" autocomplete="off"></label>`).join('')}
          <label>Exam date<input type="date" name="examDate" value="${esc(S.examDate)}"><small>Today uses it to pick the week.</small></label>
          <div class="row" style="grid-column:1 / -1"><button class="btn" type="submit">Save details</button><span class="status" id="mes"></span></div></form></section>
      <section aria-labelledby="h-v"><h2 id="h-v">German voice</h2>
        ${!TTS ? '<p>This browser has no speech. The app shows the German text instead.</p>' : voices.length ? '' : '<p>No German voice found. On a Mac: System Settings, Accessibility, Spoken Content, System voice, Manage voices, German. On Windows: Settings, Time and language, Speech, Add voices, Deutsch. Then reload this page. Until then the app shows the German text.</p>'}
        ${voices.length ? `<div class="row"><label class="sr" for="vc">Voice</label><select id="vc">${voices.map(v => `<option value="${esc(v.voiceURI)}"${voice() === v ? ' selected' : ''}>${esc(v.name)} (${esc(v.lang)})${v.localService ? ', offline' : ', needs internet'}</option>`).join('')}</select>
          <button type="button" class="btn ghost" id="vt">Test the voice</button></div>` : ''}
        <div class="row"><span class="soft">Speed</span><span class="seg">${[[0.75, 'Slow'], [0.9, 'Normal']].map(([v, l]) => `<button type="button" data-rate="${v}" aria-pressed="${S.rate === v}">${l}</button>`).join('')}</span></div></section>
      <section aria-labelledby="h-d"><h2 id="h-d">Your data</h2><p class="soft">Progress is saved in this browser only. Export it to move it to another device.</p>
        <div class="row"><button type="button" class="btn ghost" id="ex">Export progress</button>
          <input type="file" id="im" class="file" accept="application/json,.json"><label for="im" class="btn ghost">Import progress</label>
          <button type="button" class="link" id="demo">Fill with sample progress</button><button type="button" class="link" id="rs">Reset everything</button></div>
        <p class="status" id="ds" role="status"></p></section>
      <p class="soft">Unofficial study aid. Not affiliated with telc gGmbH. All practice items are original.</p></div>`;
    $('#me').onsubmit = e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      F.forEach(([k]) => { S.details[k] = String(fd.get(k) || '').trim(); });
      S.examDate = String(fd.get('examDate') || '');
      save(); $('#mes').textContent = 'Saved.';
    };
    if ($('#vc')) { $('#vc').onchange = e => { S.voice = e.target.value; save(); }; $('#vt').onclick = () => speak([['a', 'Guten Tag! Ich spreche Deutsch.']]); }
    $$('[data-rate]').forEach(b => { b.onclick = () => { S.rate = Number(b.dataset.rate); save(); render(); }; });
    $('#ex').onclick = () => {
      const blob = new Blob([JSON.stringify({ app: 'a1-proto', v: 1, at: new Date().toISOString(), state: S }, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'a1-progress-' + today() + '.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      $('#ds').textContent = 'Exported a1-progress-' + today() + '.json.';
    };
    $('#im').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const j = JSON.parse(await f.text());
        if (!j || j.app !== 'a1-proto' || !j.state) throw new Error('shape');
        S = Object.assign(fresh(), j.state); save(); render(); $('#ds').textContent = 'Imported ' + f.name + '.';
      } catch (err) { $('#ds').textContent = 'This file is not an A1 progress export. Nothing changed.'; }
    };
    $('#demo').onclick = () => {
      const add = (k, pts, max, n) => { for (let i = 0; i < n; i++) S.results.push({ t: Date.now() - (n - i) * 6e4, part: k, id: 'sample', pts, max }); };
      S.results = []; add('H', 0.6, 1, 10); add('L', 0.7, 1, 10); add('S', 7, 10, 2); add('Sp', 2, 3, 4);
      save(); $('#ds').textContent = 'Sample progress added. Today shows a score now.';
    };
    $('#rs').onclick = () => {
      if (!confirm('Delete all progress and details in this browser?')) return;
      S = fresh(); save(); render(); $('#ds').textContent = 'Everything is reset.';
    };
  };

  render();
})();
