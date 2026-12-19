/* Study app: dashboard with readiness, Leitner review (shuffled options, sure / guess step,
   think-first recall, why-wrong tags), key word drill, browse, hints, timed mock exam, backup.
   Data: window.ALLQ from questions-all.js, window.LIDWORDS from words.js.
   Progress: IndexedDB 'lid' (store 'progress', word records use the id prefix 'W:'),
   with a localStorage fallback. Works from file:// with no server. */
(function () {
  'use strict';
  const ALL = window.ALLQ || [];
  const BY_ID = new Map(ALL.map(q => [q.id, q]));
  const root = document.getElementById('study');
  if (!root || !ALL.length) return;

  const STATES = {
    BW: 'Baden-Württemberg', BY: 'Bayern', BE: 'Berlin', BB: 'Brandenburg', HB: 'Bremen', HH: 'Hamburg',
    HE: 'Hessen', MV: 'Mecklenburg-Vorpommern', NI: 'Niedersachsen', NW: 'Nordrhein-Westfalen',
    RP: 'Rheinland-Pfalz', SL: 'Saarland', SN: 'Sachsen', ST: 'Sachsen-Anhalt', SH: 'Schleswig-Holstein', TH: 'Thüringen'
  };
  const LANGS = [['en', 'English'], ['tr', 'Türkçe'], ['ru', 'Русский'], ['fr', 'Français'], ['ar', 'العربية'], ['uk', 'Українська'], ['hi', 'हिन्दी']];
  const MIN = 60e3, DAY = 864e5;
  const INTERVAL = { 1: 10 * MIN, 2: DAY, 3: 3 * DAY, 4: 7 * DAY, 5: 21 * DAY };
  const SESSION = 20;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- storage ---------- */
  const LS_KEY = 'lid-progress-v1', LS_META = 'lid-meta-v1';
  const Store = {
    mode: 'ls', db: null,
    async open() {
      try {
        if (!window.indexedDB) throw new Error('no indexedDB');
        this.db = await new Promise((res, rej) => {
          const r = indexedDB.open('lid', 1);
          r.onupgradeneeded = () => {
            const db = r.result;
            if (!db.objectStoreNames.contains('progress')) db.createObjectStore('progress', { keyPath: 'id' });
            if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'k' });
          };
          r.onsuccess = () => res(r.result);
          r.onerror = () => rej(r.error);
          r.onblocked = () => rej(new Error('blocked'));
        });
        this.mode = 'idb';
      } catch (e) { this.mode = 'ls'; }
    },
    tx(store, kind, fn) {
      return new Promise((res, rej) => {
        const t = this.db.transaction(store, kind); const s = t.objectStore(store);
        const out = fn(s); t.oncomplete = () => res(out && 'result' in out ? out.result : undefined); t.onerror = () => rej(t.error);
      });
    },
    async all() {
      if (this.mode === 'idb') return this.tx('progress', 'readonly', s => s.getAll());
      return Object.values(JSON.parse(localStorage.getItem(LS_KEY) || '{}'));
    },
    async put(recs) {
      if (this.mode === 'idb') return this.tx('progress', 'readwrite', s => { recs.forEach(r => s.put(r)); });
      const m = JSON.parse(localStorage.getItem(LS_KEY) || '{}'); recs.forEach(r => { m[r.id] = r; });
      localStorage.setItem(LS_KEY, JSON.stringify(m));
    },
    async clear() {
      if (this.mode === 'idb') return this.tx('progress', 'readwrite', s => { s.clear(); });
      localStorage.removeItem(LS_KEY);
    },
    async getMeta(k) {
      if (this.mode === 'idb') { const r = await this.tx('meta', 'readonly', s => s.get(k)); return r ? r.v : undefined; }
      return JSON.parse(localStorage.getItem(LS_META) || '{}')[k];
    },
    async setMeta(k, v) {
      if (this.mode === 'idb') return this.tx('meta', 'readwrite', s => { s.put({ k, v }); });
      const m = JSON.parse(localStorage.getItem(LS_META) || '{}'); m[k] = v; localStorage.setItem(LS_META, JSON.stringify(m));
    }
  };

  /* ---------- state ---------- */
  const P = new Map();              // question id -> progress record
  const W = new Map();              // 'W:' + word -> word record (same store as P, key prefix 'W:')
  let settings = { home: 'BE', lang: 'en', extra: '', recall: 'weak' };
  let days = [];                    // 'YYYY-MM-DD' study days
  let mocks = [];                   // [{date, score, total, mode: 'exam' | 'quick', secs}]
  const WORDS = window.LIDWORDS || [];
  const WBY = new Map(WORDS.map(w => [w.w, w]));

  /* log: last 30 attempts {t, ok, conf, hints, why}. conf: 'sure' | 'guess' | '' (no confidence step). */
  function fresh(id) {
    return { id, seen: 0, right: 0, wrong: 0, streak: 0, box: 0, due: 0, lastAnswer: null, lastHinted: 0, updated: 0, log: [], lastConf: '', lastWhy: '' };
  }
  const boxOf = id => (P.get(id) || {}).box || 0;
  const inScope = q => q.st === '' || q.st === settings.home || (settings.extra && q.st === settings.extra);
  const scopeQs = () => ALL.filter(inScope);

  async function addDay(now) {
    const d = today(now);
    if (!days.includes(d)) { days.push(d); await Store.setMeta('days', days); }
  }

  /* Leitner rule. New questions count box 1 before first answer.
     A right answer with a hint, or a right guess, keeps the box. A right guess comes back in 10 minutes. */
  async function record(id, picked, hints, conf) {
    const q = BY_ID.get(id); const now = Date.now();
    const r = Object.assign(fresh(id), P.get(id));
    const from = r.box || 1; const ok = picked === q.c;
    const guess = ok && conf === 'guess' && !hints;
    r.seen++;
    if (!ok) { r.wrong++; r.streak = 0; r.box = 1; r.due = now; }
    else {
      r.right++; r.streak++;
      r.box = hints > 0 || guess ? from : Math.min(5, from + 1);
      r.due = now + (guess ? INTERVAL[1] : INTERVAL[r.box]);
    }
    r.lastAnswer = picked; r.lastHinted = hints; r.updated = now;
    r.lastConf = conf || ''; r.lastWhy = '';
    r.log = (Array.isArray(r.log) ? r.log : []).concat({ t: now, ok, conf: conf || '', hints, why: '' }).slice(-30);
    P.set(id, r);
    await Store.put([r]);
    await addDay(now);
    return { ok, from, to: r.box, isNew: r.seen === 1, guess };
  }

  /* "Why was I wrong?" tag on the last wrong answer. */
  async function setWhy(id, why) {
    const r = P.get(id); if (!r) return;
    r.lastWhy = why; r.updated = Date.now();
    if (Array.isArray(r.log) && r.log.length) r.log[r.log.length - 1].why = why;
    await Store.put([r]);
  }

  async function migrate() {
    if (await Store.getMeta('migrated-miss-v1')) return;
    let ids = [];
    try { ids = JSON.parse(localStorage.getItem('lid-miss-v1') || '[]'); } catch (e) { ids = []; }
    const recs = [];
    ids.forEach(id => {
      if (!BY_ID.has(id) || P.has(id)) return;
      const r = fresh(id); r.seen = 1; r.wrong = 1; r.box = 1; r.due = Date.now(); r.updated = Date.now();
      P.set(id, r); recs.push(r);
    });
    if (recs.length) await Store.put(recs);
    await Store.setMeta('migrated-miss-v1', true); // the old key stays in localStorage
  }

  function studyStreak() {
    const set = new Set(days); let n = 0; let t = Date.now();
    if (!set.has(today(t))) t -= DAY;           // a streak is still alive until today ends
    while (set.has(today(t))) { n++; t -= DAY; }
    return n;
  }

  const weakness = r => (r.wrong + 1) / (r.right + 1);
  function reviewQueue() {
    const now = Date.now(); const qs = scopeQs();
    const due = qs.filter(q => { const r = P.get(q.id); return r && r.seen && r.due <= now; })
      .sort((a, b) => { const ra = P.get(a.id), rb = P.get(b.id); return ra.box - rb.box || weakness(rb) - weakness(ra) || ra.due - rb.due; });
    const fresh_ = shuffle(qs.filter(q => !P.get(q.id) || !P.get(q.id).seen));
    // home-state questions first among new ones, so the 10 state facts come early
    fresh_.sort((a, b) => (b.st ? 1 : 0) - (a.st ? 1 : 0));
    return due.concat(fresh_).slice(0, SESSION);
  }

  /* ---------- key words ---------- */
  const WSESSION = 15;
  const wid = w => 'W:' + w.w;
  function wordQueue() {
    const now = Date.now();
    const due = WORDS.filter(w => { const r = W.get(wid(w)); return r && r.seen && r.due <= now; })
      .sort((a, b) => W.get(wid(a)).box - W.get(wid(b)).box);
    const nw = WORDS.filter(w => { const r = W.get(wid(w)); return !r || !r.seen; });
    return due.concat(nw).slice(0, WSESSION);
  }
  async function recordWord(w, ok) {
    const id = wid(w); const now = Date.now();
    const r = Object.assign(fresh(id), W.get(id));
    const from = r.box || 1;
    r.seen++;
    if (ok) { r.right++; r.streak++; r.box = Math.min(5, from + 1); r.due = now + INTERVAL[r.box]; }
    else { r.wrong++; r.streak = 0; r.box = 1; r.due = now; }
    r.updated = now;
    W.set(id, r);
    await Store.put([r]);
    await addDay(now);
    return { ok, from, to: r.box, isNew: r.seen === 1 };
  }
  // Nouns match with a capital letter only. Lower-case words also match at the start of a sentence,
  // unless that capital form belongs to a noun in the list (leben / Leben, machen / Macht).
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const capF = f => f.charAt(0).toUpperCase() + f.slice(1);
  // A noun form that equals the headword keeps the headword case (DDR, not Ddr).
  const nounForms = w => w.f.map(f => f === w.w.toLowerCase() ? w.w : capF(f));
  const NOUNFORMS = new Set(WORDS.filter(w => /^\p{Lu}/u.test(w.w)).flatMap(nounForms));
  function wordForms(w) {
    if (/^\p{Lu}/u.test(w.w)) return nounForms(w);
    return w.f.concat(w.f.map(capF).filter(f => !NOUNFORMS.has(f)));
  }
  const wordRe = (w, g) => new RegExp(`(^|[^\\p{L}])(${wordForms(w).map(reEsc).join('|')})(?![\\p{L}])`, g ? 'gu' : 'u');
  // Sample sentence for a key word. Prefer a question text of 5 words or more.
  // If the word is in the right option, show the question and that option, so the word has context.
  // A wrong option is shown alone: next to its question it would teach a false fact.
  const nWords = s => s.split(/\s+/).filter(x => /\p{L}/u.test(x)).length;
  function wordSample(w) {
    const re = wordRe(w);
    let short = null, right = null, wrong = null;
    for (const id of w.ex) {
      const q = BY_ID.get(id); if (!q) continue;
      const en = q.tr.en || {}, eo = en.o || [];
      if (re.test(q.q)) {
        if (nWords(q.q) >= 5) return { de: q.q, en: en.q };
        short = short || { de: q.q, en: en.q };
      }
      if (!right && re.test(q.o[q.c])) right = { de: q.q + ' ' + q.o[q.c], en: en.q && eo[q.c] ? en.q + ' ' + eo[q.c] : eo[q.c] };
      const k = q.o.findIndex(o => re.test(o));
      if (!wrong && k >= 0) wrong = { de: q.o[k], en: eo[k] };
    }
    return right || short || wrong;
  }
  const markWord = (s, w) => esc(s).replace(wordRe(w, true), '$1<mark>$2</mark>');

  /* ---------- readiness ---------- */
  function readiness() {
    const base = ALL.filter(q => !q.st || q.st === settings.home);   // 300 general + 10 home state
    let seen = 0, high = 0;
    base.forEach(q => { const r = P.get(q.id); if (r && r.seen) { seen++; if (r.box >= 3) high++; } });
    const need = Math.ceil(0.8 * base.length);
    const last = mocks.slice(-3);
    const rules = [seen === base.length, high >= need, last.length === 3 && last.every(m => m.score >= 25)];
    return { total: base.length, seen, high, need, last, rules, ready: rules.every(Boolean), pct: Math.round(100 * high / base.length) };
  }
  const WHY = [['german', 'German was hard'], ['neg', 'nicht/kein trap'], ['mix', 'Mixed up facts'], ['unknown', 'Did not know']];
  const whyName = k => (WHY.find(x => x[0] === k) || [k, k])[1];
  function topWhy() {
    const c = {};
    P.forEach(r => { if (r.seen && r.lastWhy && r.box <= 2 && BY_ID.has(r.id)) c[r.lastWhy] = (c[r.lastWhy] || 0) + 1; });
    const k = Object.keys(c).sort((a, b) => c[b] - c[a])[0];
    return k ? { k, n: c[k] } : null;
  }

  /* ---------- shared bits ---------- */
  const tr = q => q.tr[settings.lang] || q.tr.en;
  const langAttr = () => settings.lang === 'ar' ? ' lang="ar" dir="rtl"' : ` lang="${settings.lang}"`;
  const markNeg = s => esc(s).replace(/(^|[^\p{L}])(nicht|kein|keine|keinen|keinem|keiner|keines|nie)(?![\p{L}])/giu, '$1<mark>$2</mark>');
  const hasNeg = s => /(^|[^\p{L}])(nicht|kein|keine|keinen|keinem|keiner|keines|nie)(?![\p{L}])/iu.test(s);
  const stateName = st => st ? STATES[st] || st : 'General';
  const dotB = b => `<span class="s-dot${b ? ' b' + b : ''}" aria-hidden="true"></span>`;
  const dot = id => dotB(boxOf(id));
  const boxLabel = id => { const b = boxOf(id); return b ? `Box ${b}` : 'New'; };
  const HINTS = ['Mark “nicht”', 'Translate', 'Show context', '50:50'];
  // Picture questions whose options are picture numbers ("Bild 1", "1", "1 = ...") keep their order.
  const fixedOrder = q => !!q.img && q.o.every(o => /^(Bild\s*)?\d/.test(o.trim()));
  const head = text => `<p class="s-small s-head">${text}</p>`;
  // A key press on a button in the card is a native click. The card does not take it a second time.
  const onButton = (el, e) => el.contains(e.target) && /^(BUTTON|A|LABEL)$/.test(e.target.tagName);

  /* A question card.
     opts: {exam, head, shuffle, confirm (sure / guess step), recall (options hidden first), why (tags after a wrong answer),
            record (false: do not save), onDone(result), onNext}.
     data-i is always the catalog index. Only the <kbd> labels and keys 1-4 use the screen order. */
  function Card(q, opts) {
    const el = document.createElement('div');
    el.className = 's-card';
    el.dataset.id = q.id;
    let hints = 0, answered = false, cut = [], pending = null;
    let hidden = !!opts.recall && !fixedOrder(q);
    const order = opts.shuffle && !fixedOrder(q) ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3];
    el.dataset.order = order.join('');
    const t = () => tr(q);

    function optHTML(i, pos) {
      const o = q.o[i]; const to = t().o[i];
      const showTr = hints >= 2 && to && to !== o;
      return `<button type="button" class="s-opt" data-i="${i}"><kbd>${pos + 1}</kbd><span><span class="s-ot">${esc(o)}</span>${showTr ? `<span class="s-to"${langAttr()}>${esc(to)}</span>` : ''}</span></button>`;
    }
    function draw() {
      el.innerHTML = `${opts.head || ''}
        <div class="s-meta">${dot(q.id)}<span>${esc(boxLabel(q.id))}</span><span>${esc(stateName(q.st))}</span><span>${esc(q.id)}</span>${q.verified ? '' : '<span class="s-tag">unverified</span>'}</div>
        <p class="s-q" lang="de">${hints >= 1 ? markNeg(q.q) : esc(q.q)}</p>
        ${hints >= 2 ? `<p class="s-tq"${langAttr()}>${esc(t().q)}</p>` : ''}
        ${q.img ? `<figure class="s-img"><img src="${esc(q.img)}" alt="Exam picture for this question. The options refer to the numbers in it."></figure>` : ''}
        ${hints >= 3 && !answered ? ctxHTML() : ''}
        ${hidden ? `<div class="s-recall"><p>Think of the answer first. Then look at the options.</p><button type="button" class="btn s-show">Show options <kbd>Space</kbd></button></div>`
          : `<div class="s-opts" lang="de">${order.map(optHTML).join('')}</div>`}
        ${opts.exam || hidden ? '' : `<div class="s-hints">
          <button type="button" class="btn ghost s-hintbtn"${hints >= 4 || answered ? ' disabled' : ''}>${hints >= 4 ? 'No more hints' : 'Hint: ' + HINTS[hints]}</button>
          <span class="s-hintsteps" aria-label="${hints} of 4 hints used">${[0, 1, 2, 3].map(i => `<i class="${i < hints ? 'on' : ''}"></i>`).join('')}</span>
          <span class="s-note">${hints === 1 && !hasNeg(q.q) ? 'No “nicht” or “kein” here. Pick the answer that is true.' : hints >= 3 && !ctxHTML() ? 'No extra context for this question.' : ''}</span>
        </div>`}
        <div class="s-conf" role="group" aria-label="How sure are you?" hidden></div>
        <div class="s-after" aria-live="polite"></div>`;
      el.querySelectorAll('.s-opt').forEach(b => { b.onclick = () => pick(+b.dataset.i); });
      cut.forEach(i => { const b = el.querySelector(`.s-opt[data-i="${i}"]`); b.classList.add('cut'); b.disabled = true; b.setAttribute('aria-label', 'Removed by 50:50'); });
      const hb = el.querySelector('.s-hintbtn'); if (hb) hb.onclick = hint;
      const sb = el.querySelector('.s-show'); if (sb) sb.onclick = reveal;
    }
    function ctxHTML() {
      if (FILLER.test(q.ctx || '')) return ''; // source has only a stock line here
      const c = t().ctx || q.ctx;
      return c ? `<div class="s-ctx"${t().ctx ? langAttr() : ' lang="de"'}>${esc(c)}</div>` : '';
    }
    function reveal() {
      if (!hidden) return;
      hidden = false; draw();
      const first = el.querySelector('.s-opt'); if (first) first.focus({ preventScroll: true });
    }
    function hint() {
      if (answered || hints >= 4) return;
      hints++; pending = null;
      if (hints === 4) cut = shuffle([0, 1, 2, 3].filter(i => i !== q.c)).slice(0, 2);
      draw();
      const hb = el.querySelector('.s-hintbtn');
      if (hb && !hb.disabled) hb.focus({ preventScroll: true });
    }
    // With the confidence step, a pick only selects. Sure or Just a guess then grades it.
    function pick(i) {
      if (answered || hidden || cut.includes(i)) return;
      if (!opts.confirm || hints > 0) return answer(i, '');
      pending = i;
      el.querySelectorAll('.s-opt').forEach(b => { const on = +b.dataset.i === i; b.classList.toggle('pick', on); b.setAttribute('aria-pressed', on); });
      const c = el.querySelector('.s-conf');
      if (c.hidden) {
        c.innerHTML = `<span class="s-small">How sure are you?</span><button type="button" class="btn s-sure">Sure <kbd>Enter</kbd></button><button type="button" class="btn ghost s-guess">Just a guess <kbd>G</kbd></button>`;
        c.hidden = false;
        c.querySelector('.s-sure').onclick = () => answer(pending, 'sure');
        c.querySelector('.s-guess').onclick = () => answer(pending, 'guess');
      }
      c.querySelector('.s-sure').focus({ preventScroll: true });
    }
    async function answer(i, conf) {
      if (answered || i == null || cut.includes(i)) return;
      answered = true; pending = null;
      const res = opts.record === false ? { ok: i === q.c } : await record(q.id, i, hints, conf);
      el.querySelectorAll('.s-opt').forEach(b => { b.disabled = true; b.removeAttribute('aria-pressed'); });
      const hr = el.querySelector('.s-hints'); if (hr) hr.hidden = true;
      const cf = el.querySelector('.s-conf'); cf.hidden = true; cf.innerHTML = '';
      const btn = n => el.querySelector(`.s-opt[data-i="${n}"]`);
      if (opts.exam) { btn(i).classList.add('pick'); opts.onDone && opts.onDone(Object.assign(res, { picked: i })); return; }
      btn(i).classList.remove('pick');
      btn(q.c).classList.add('ok'); if (!res.ok) btn(i).classList.add('bad');
      // After the answer, show the translated question too (before it, only hint 2 shows it).
      if (hints < 2 && t().q) el.querySelector('.s-q').insertAdjacentHTML('afterend', `<p class="s-tq"${langAttr()}>${esc(t().q)}</p>`);
      const right = t().o[q.c];
      const move = res.to !== res.from || res.isNew ? `Box ${res.isNew ? 'new' : res.from} → ${res.to}` : `Stays in box ${res.to}`;
      const said = res.ok ? (hints ? 'Right, with a hint.' : res.guess ? 'Right, but it was a guess. It comes back soon.' : 'Right.') : 'Not right.';
      el.querySelector('.s-after').innerHTML = `
        <div class="s-res ${res.ok ? 'good' : 'wrong'}"><span>${said}</span>${opts.record === false ? '' : `<span class="s-move">${esc(move)}</span>`}</div>
        <div class="s-right"><span class="s-small">Right answer</span><span class="de" lang="de">${esc(q.o[q.c])}</span>${right && right !== q.o[q.c] ? `<span class="tr"${langAttr()}>${esc(right)}</span>` : ''}</div>
        ${ctxHTML()}
        ${!res.ok && opts.why ? `<div class="s-why" role="group" aria-label="Why was it wrong?"><span class="s-small">Why was it wrong? You can skip this.</span>${WHY.map(([k, n]) => `<button type="button" class="s-chip s-whyc" data-why="${k}" aria-pressed="false">${esc(n)}</button>`).join('')}</div>` : ''}
        <div class="s-next"><span class="sp"></span>${opts.onNext ? '<button type="button" class="btn s-nextbtn">Next</button>' : ''}</div>`;
      el.querySelectorAll('.s-whyc').forEach(b => {
        b.onclick = async () => {
          el.querySelectorAll('.s-whyc').forEach(x => x.setAttribute('aria-pressed', x === b));
          await setWhy(q.id, b.dataset.why);
        };
      });
      const nb = el.querySelector('.s-nextbtn');
      if (nb) { nb.onclick = () => opts.onNext(); nb.focus({ preventScroll: true }); }
      opts.onDone && opts.onDone(res);
    }
    function next() { if (answered && opts.onNext) opts.onNext(); }
    // Returns true when the card used the key.
    function onKey(e) {
      const k = e.key; const onBtn = onButton(el, e);
      if (e.repeat && (k === 'Enter' || k === ' ')) return false;
      if (hidden) { if ((k === ' ' || k === 'Enter') && !onBtn) { reveal(); return true; } return false; }
      if (answered) { if (k === 'Enter' && !onBtn) { next(); return true; } return false; }
      if (/^[1-4]$/.test(k)) { pick(order[+k - 1]); return true; }
      if (pending != null) {
        if (k === 'g' || k === 'G') { answer(pending, 'guess'); return true; }
        if (k === 'Enter' && !onBtn) { answer(pending, 'sure'); return true; }
      }
      return false;
    }
    draw();
    return { el, onKey, answer: i => pick(i), isAnswered: () => answered, next };
  }

  /* A key word card: German word, then the meaning, then Knew it / Not yet. */
  function WordCard(w, opts) {
    const el = document.createElement('div');
    el.className = 's-card s-wcard';
    el.dataset.word = w.w;
    let shown = false, graded = false;
    const sample = wordSample(w);
    function draw() {
      const r = W.get(wid(w)); const b = r && r.seen ? r.box : 0;
      el.innerHTML = `${opts.head || ''}
        <div class="s-meta">${dotB(b)}<span>${b ? 'Box ' + b : 'New'}</span><span>Key word</span><span>in ${w.n} questions</span></div>
        <p class="s-word" lang="de">${esc(w.w)}</p>
        ${sample ? `<p class="s-snip" lang="de">${markWord(sample.de, w)}</p>` : ''}
        ${shown ? `<p class="s-mean" lang="en">${esc(w.en)}</p>${sample && sample.en ? `<p class="s-tq" lang="en">${esc(sample.en)}</p>` : ''}
          <div class="s-go s-grade"><button type="button" class="btn s-knew">Knew it <kbd>1</kbd></button><button type="button" class="btn ghost s-notyet">Not yet <kbd>2</kbd></button></div>`
        : `<div class="s-go"><button type="button" class="btn s-reveal">Show meaning <kbd>Space</kbd></button><span class="s-small">Say the meaning to yourself first.</span></div>`}
        <div class="s-after" aria-live="polite"></div>`;
      const rb = el.querySelector('.s-reveal'); if (rb) rb.onclick = reveal;
      const kb = el.querySelector('.s-knew'); if (kb) kb.onclick = () => grade(true);
      const nb = el.querySelector('.s-notyet'); if (nb) nb.onclick = () => grade(false);
    }
    function reveal() {
      if (shown) return;
      shown = true; draw();
      el.querySelector('.s-knew').focus({ preventScroll: true });
    }
    async function grade(ok) {
      if (!shown || graded) return;
      graded = true;
      el.querySelectorAll('.s-grade button').forEach(b => { b.disabled = true; });
      const res = await recordWord(w, ok);
      const move = res.to !== res.from || res.isNew ? `Box ${res.isNew ? 'new' : res.from} → ${res.to}` : `Stays in box ${res.to}`;
      el.querySelector('.s-after').innerHTML = `<div class="s-res ${ok ? 'good' : 'wrong'}"><span>${ok ? 'Good.' : 'It comes back soon.'}</span><span class="s-move">${esc(move)}</span></div>`;
      opts.onDone && opts.onDone(res);
    }
    function onKey(e) {
      const k = e.key; const onBtn = onButton(el, e);
      if (e.repeat) return false;
      if (!shown) { if ((k === ' ' || k === 'Enter') && !onBtn) { reveal(); return true; } return false; }
      if (graded) return false;
      if (k === '1') { grade(true); return true; }
      if (k === '2') { grade(false); return true; }
      return false;
    }
    draw();
    return { el, onKey, isAnswered: () => graded, next: () => {} };
  }

  /* Swap a card in a stage, with slide and fade. */
  function swapCard(stage, card) {
    const old = stage.firstElementChild;
    const put = () => { stage.innerHTML = ''; if (!reduce) card.el.classList.add('s-in'); stage.appendChild(card.el); };
    if (old && !reduce) { old.classList.add('s-out'); setTimeout(put, 170); } else put();
  }

  /* ---------- layout ---------- */
  const VIEWS = [['dash', 'Today'], ['review', 'Review'], ['browse', 'All questions'], ['mock', 'Mock exam'], ['backup', 'Settings']];
  root.innerHTML = `
    <div class="s-top">
      <div class="s-tabs" role="toolbar" aria-label="Study views">${VIEWS.map(([k, n]) => `<button type="button" class="s-tab" data-view="${k}">${n}</button>`).join('')}</div>
      <span class="sp"></span>
      <label class="s-field">Hint language <select id="s-lang">${LANGS.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label>
    </div>
    ${VIEWS.map(([k]) => `<div class="s-panel s-view" id="s-${k}" hidden></div>`).join('')}
    <dialog class="s-dlg" id="s-dlg" aria-label="Question"><div class="s-panel"><div class="s-dlgbar"><button type="button" class="btn" id="s-next" hidden>Next random</button><button type="button" class="btn ghost" id="s-close">Close</button></div><div id="s-dlgbody"></div></div></dialog>`;
  const $ = s => root.querySelector(s);
  let view = 'dash';
  const FILLER = /^Wichtige Frage für das Leben in Deutschland\.?$/;
  let active = null; // card that takes keys

  function show(v) {
    view = v;
    clearInterval(mTick); mTick = 0;  // resumeMock starts the clock again
    root.querySelectorAll('.s-tab').forEach(b => { if (b.dataset.view === v) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    root.querySelectorAll('.s-view').forEach(p => { p.hidden = p.id !== 's-' + v; });
    active = null;
    ({ dash: drawDash, review: resumeReview, browse: drawBrowse, mock: drawMock, backup: drawBackup })[v]();
  }
  root.querySelectorAll('.s-tab').forEach(b => { b.onclick = () => show(b.dataset.view); });

  /* ---------- dashboard ---------- */
  function drawDash() {
    const qs = scopeQs(); const now = Date.now();
    const counts = [0, 0, 0, 0, 0, 0]; let due = 0, right = 0, wrong = 0;
    qs.forEach(q => { const r = P.get(q.id); const b = r && r.seen ? r.box : 0; counts[b]++; if (r && r.seen) { right += r.right; wrong += r.wrong; if (r.due <= now) due++; } });
    const acc = right + wrong ? Math.round(100 * right / (right + wrong)) + ' %' : 'none yet';
    const names = ['New', 'Box 1', 'Box 2', 'Box 3', 'Box 4', 'Box 5'];
    const colors = ['var(--b0)', 'var(--b1)', 'var(--b2)', 'var(--b3)', 'var(--b4)', 'var(--b5)'];
    const order = [1, 2, 3, 4, 5, 0];
    const queue = reviewQueue();
    const wq = wordQueue();
    const rd = readiness();
    const tw = topWhy();
    const fix = !tw ? '' : tw.k === 'german' ? `<button type="button" class="btn ghost" id="s-fix">Practice key words</button>`
      : tw.k === 'neg' ? `<a class="btn ghost" id="s-fix" href="#nicht">Read: the “nicht” trap</a>`
      : `<button type="button" class="btn ghost" id="s-fix">Review these (${tw.n})</button>`;
    const mockChip = m => `<span class="s-mchip${m.score >= 25 ? ' good' : ''}" title="${esc(m.date.slice(0, 10))}">${m.score}<small> ${m.mode === 'exam' ? 'exam' : 'quick'}</small></span>`;
    const rule = (ok, text, val) => `<li class="${ok ? 'met' : ''}"><span class="s-tick" aria-hidden="true"></span><span>${text}</span><b>${val}</b></li>`;
    $('#s-dash').innerHTML = `
      <div class="s-ready">
        <div class="s-rhead">
          <div class="s-rnum"><strong>${rd.pct} %</strong><span>of your ${rd.total} questions are in box 3 or higher</span></div>
          <p class="s-rverdict${rd.ready ? ' ready' : ''}">${rd.ready ? 'Ready for the test.' : 'Not ready yet.'}</p>
        </div>
        <div class="s-rbar pre" role="img" aria-label="${rd.high} of ${rd.total} in box 3 or higher. Goal: 80 %."><i style="transform:scaleX(${rd.high / rd.total})"></i><b class="s-rmark" style="left:80%"></b></div>
        <ul class="s-rules">
          ${rule(rd.rules[0], 'You saw every question', `${rd.seen} / ${rd.total}`)}
          ${rule(rd.rules[1], '80 % in box 3 or higher', `${rd.high} / ${rd.need}`)}
          ${rule(rd.rules[2], 'Last 3 mock exams at 25 or more', rd.last.length ? rd.last.map(mockChip).join('') : 'none yet')}
        </ul>
      </div>
      <p class="s-small">${qs.length} questions in your test: 300 general + 10 ${esc(stateName(settings.home))}${settings.extra ? ' + 10 ' + esc(stateName(settings.extra)) : ''}.</p>
      <div class="s-strip pre" role="img" aria-label="${order.map(i => names[i] + ': ' + counts[i]).join(', ')}">${order.map(i => counts[i] ? `<i style="width:${100 * counts[i] / qs.length}%;background:${colors[i]}"></i>` : '').join('')}</div>
      <ul class="s-legend">${order.map(i => `<li><span class="s-key" style="background:${colors[i]}"></span>${names[i]} <b>${counts[i]}</b></li>`).join('')}</ul>
      <div class="s-nums">
        <div class="s-num${due ? ' hot' : ''}"><strong>${due}</strong><span>due now</span></div>
        <p class="s-sum">Seen ${qs.length - counts[0]} of ${qs.length}. Accuracy: ${acc}. Study streak: ${studyStreak()} day${studyStreak() === 1 ? '' : 's'} in a row.</p>
      </div>
      <div class="s-go"><button type="button" class="btn" id="s-start">Review now (${queue.length})</button>${WORDS.length ? `<button type="button" class="btn ghost" id="s-words">Key words (${wq.length} due)</button>` : ''}<span class="s-small">Due questions first, weakest first, then new ones.</span></div>
      ${tw ? `<div class="s-tip"><span>Most mistakes: <b>${esc(whyName(tw.k))}</b> (${tw.n})</span>${fix}</div>` : ''}`;
    $('#s-start').onclick = () => { if (rKind !== 'q') rq = []; show('review'); };
    const wb = $('#s-words'); if (wb) wb.onclick = startWords;
    const fb = $('#s-fix');
    if (fb && tw && tw.k === 'german') fb.onclick = startWords;
    else if (fb && tw && tw.k !== 'neg') fb.onclick = () => {
      const ids = [...P.values()].filter(r => r.seen && r.lastWhy === tw.k && r.box <= 2 && BY_ID.has(r.id)).map(r => BY_ID.get(r.id));
      setRound('t', ids.slice(0, SESSION)); show('review');
    };
    const bars = root.querySelectorAll('#s-dash .pre');
    requestAnimationFrame(() => requestAnimationFrame(() => bars.forEach(b => b.classList.remove('pre'))));
  }

  /* ---------- review ---------- */
  // rKind: 'q' due and new questions, 't' questions with one "why" tag, 'w' key words.
  let rq = [], ri = 0, rRight = 0, rDone = false, rKind = 'q';
  function setRound(kind, items) { rKind = kind; rq = items; ri = 0; rRight = 0; rDone = false; }
  // The tab goes back to an open round. An answered card that waits for Next counts as done.
  function resumeReview() {
    if (!rq.length || ri >= rq.length) return startReview();
    if (rDone) { ri++; rDone = false; }
    drawReviewStage();
  }
  function startReview() { setRound('q', reviewQueue()); drawReviewStage(); }
  function startWords() { setRound('w', wordQueue()); if (view === 'review') drawReviewStage(); else show('review'); }
  function drawReviewStage() {
    $('#s-review').innerHTML = `<div class="s-prog"><i id="s-rprog"></i></div><div class="s-stage" id="s-rstage"></div>`;
    nextReview(true);
  }
  const wantRecall = q => {
    const m = settings.recall || 'weak';
    if (m === 'off') return false;
    if (m === 'all') return true;
    const r = P.get(q.id); return !!(r && r.seen && r.box === 1);
  };
  function nextReview(first) {
    const prog = $('#s-rprog'); if (prog) prog.style.transform = `scaleX(${rq.length ? ri / rq.length : 0})`;
    const stage = $('#s-rstage'); if (!stage) return;
    if (ri >= rq.length) {
      active = null;
      const words = rKind === 'w';
      const text = !rq.length ? (words ? 'No key words are due. Come back later.' : 'Nothing is due. Come back later, or open All questions.')
        : words ? 'Round done. Words you knew move up a box, the others come back soon.' : 'Round done. Right answers move up a box, wrong ones come back soon.';
      stage.innerHTML = `<div class="s-card s-in"><p class="s-score">${rRight} / ${rq.length}</p><p>${text}</p><div class="s-go"><button type="button" class="btn" id="s-again">${words ? 'More key words' : 'Another round'}</button><button type="button" class="btn ghost" id="s-todash">Back to today</button></div></div>`;
      $('#s-again').onclick = words ? startWords : startReview; $('#s-todash').onclick = () => show('dash');
      return;
    }
    const item = rq[ri]; const at = ri;
    let card;
    if (rKind === 'w') {
      card = WordCard(item, {
        head: head(`Key word ${ri + 1} of ${rq.length}`),
        onDone: r => { if (r.ok) rRight++; rDone = true; setTimeout(() => { if (view === 'review' && ri === at && rDone) { ri++; rDone = false; nextReview(); } }, reduce ? 150 : 450); }
      });
    } else {
      card = Card(item, {
        head: head(`Question ${ri + 1} of ${rq.length}`),
        shuffle: true, confirm: true, why: true, recall: wantRecall(item),
        onDone: r => { if (r.ok) rRight++; rDone = true; },
        onNext: () => { ri++; rDone = false; nextReview(); }
      });
    }
    active = card;
    if (first) { stage.innerHTML = ''; stage.appendChild(card.el); } else swapCard(stage, card);
  }

  /* ---------- browse ---------- */
  let bFilter = 'all', bState = '', bQuery = '', bLimit = 30;
  function drawBrowse() {
    const others = Object.keys(STATES).filter(k => k !== settings.home);
    if (!bState || bState === settings.home) bState = others[0];
    const f = [['all', 'All'], ['gen', 'General'], ['home', stateName(settings.home)], ['other', 'Other states'], ['weak', 'Weak'], ['new', 'Never seen'], ['pic', 'Has picture']];
    $('#s-browse').innerHTML = `
      <label class="s-search"><span class="s-small">Search German or ${esc(LANGS.find(l => l[0] === settings.lang)[1])}</span><input type="search" id="s-q" value="${esc(bQuery)}" placeholder="for example Wappen, nicht, 1949" autocomplete="off"></label>
      <div class="s-filters" role="group" aria-label="Filter">${f.map(([k, n]) => `<button type="button" class="s-chip" data-f="${k}" aria-pressed="${bFilter === k}">${esc(n)}</button>`).join('')}
        <select id="s-other" aria-label="Other state"${bFilter === 'other' ? '' : ' hidden'}>${others.map(k => `<option value="${k}"${k === bState ? ' selected' : ''}>${esc(STATES[k])}</option>`).join('')}</select></div>
      <div class="s-filters s-boxes" role="group" aria-label="Filter by box"><span class="s-small">Box</span>${[1, 2, 3, 4, 5].map(n => `<button type="button" class="s-chip" data-f="b${n}" aria-pressed="${bFilter === 'b' + n}" aria-label="Box ${n}">${dotB(n)}${n}<span class="s-bn" data-bn="${n}"></span></button>`).join('')}</div>
      <div class="s-countrow"><p class="s-small" id="s-count" aria-live="polite"></p><button type="button" class="btn ghost" id="s-rand">Random question</button></div>
      <ul class="s-list" id="s-list"></ul>
      <div class="s-more"><button type="button" class="btn ghost" id="s-more">Show more</button></div>`;
    const input = $('#s-q');
    let timer; input.oninput = () => { clearTimeout(timer); timer = setTimeout(() => { bQuery = input.value; bLimit = 30; drawList(); }, 120); };
    const chips = root.querySelectorAll('#s-browse .s-chip[data-f]');
    chips.forEach(b => { b.onclick = () => { bFilter = b.dataset.f; bLimit = 30; chips.forEach(x => x.setAttribute('aria-pressed', x === b)); $('#s-other').hidden = bFilter !== 'other'; drawList(); }; });
    $('#s-other').onchange = e => { bState = e.target.value; bLimit = 30; drawList(); };
    $('#s-more').onclick = () => { bLimit += 30; drawList(); };
    $('#s-rand').onclick = () => openRandom();
    drawList();
  }
  function browseList() {
    const terms = bQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return ALL.filter(q => {
      const r = P.get(q.id);
      if (bFilter !== 'other' && !inScope(q)) return false; // only your states, unless you pick Other states
      switch (bFilter) {
        case 'gen': if (q.st) return false; break;
        case 'home': if (q.st !== settings.home) return false; break;
        case 'other': if (q.st !== bState) return false; break;
        case 'weak': if (!r || !r.wrong || (r.box > 2 && r.right > r.wrong)) return false; break;
        case 'new': if (r && r.seen) return false; break;
        case 'pic': if (!q.img) return false; break;
        default: if (bFilter[0] === 'b' && (!r || !r.seen || r.box !== +bFilter.slice(1))) return false;
      }
      if (!terms.length) return true;
      const t = tr(q);
      const hay = (q.id + ' ' + q.q + ' ' + q.o.join(' ') + ' ' + t.q + ' ' + t.o.join(' ')).toLowerCase();
      return terms.every(w => hay.includes(w));
    });
  }
  function drawList() {
    const list = browseList(); const ul = $('#s-list');
    const scope = bFilter === 'other' ? stateName(bState) : ['general', stateName(settings.home), settings.extra && stateName(settings.extra)].filter(Boolean).join(' + ');
    $('#s-count').textContent = `${list.length} question${list.length === 1 ? '' : 's'} · ${scope}`;
    ul.innerHTML = list.slice(0, bLimit).map(q => `<li><button type="button" class="s-row" data-id="${esc(q.id)}">${dot(q.id)}<span><span lang="de">${esc(q.q)}</span><small${langAttr()}>${esc(tr(q).q)}</small></span><span class="s-side">${q.img ? 'picture · ' : ''}${q.verified ? '' : '<span class="s-tag">unverified</span> '}${esc(q.st || 'G')} · ${esc(boxLabel(q.id))}</span></button></li>`).join('');
    ul.querySelectorAll('.s-row').forEach(b => { b.onclick = () => openCard(b.dataset.id); });
    $('#s-more').parentElement.hidden = list.length <= bLimit;
    $('#s-rand').disabled = !list.length;
    const bn = [0, 0, 0, 0, 0, 0];
    ALL.forEach(q => { const r = P.get(q.id); if (r && r.seen && inScope(q)) bn[r.box]++; });
    root.querySelectorAll('#s-browse .s-bn').forEach(s => { s.textContent = bn[+s.dataset.bn]; });
  }
  const dlg = $('#s-dlg');
  let dlgCard = null;
  // Random: draw from the list that the filters and search show now. No repeat until each one was drawn.
  let rBag = [], rKey = '';
  function openRandom() {
    const ids = browseList().map(q => q.id);
    if (!ids.length) return;
    const key = [bFilter, bState, bQuery].join('|'); // a new filter or search starts a new round
    if (key !== rKey) { rKey = key; rBag = []; }
    const now = new Set(ids);
    rBag = rBag.filter(id => now.has(id));
    if (!rBag.length) {
      rBag = ids.filter(id => !dlgCard || id !== dlgCard.id || ids.length === 1);
      for (let i = rBag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rBag[i], rBag[j]] = [rBag[j], rBag[i]]; }
    }
    openCard(rBag.pop(), true);
  }
  $('#s-next').onclick = () => openRandom();
  function openCard(id, random = false) {
    const q = BY_ID.get(id);
    dlgCard = Card(q, { shuffle: true, why: true, onDone: () => { if (view === 'browse') drawList(); } });
    dlgCard.id = id;
    $('#s-next').hidden = !random;
    const body = $('#s-dlgbody'); body.innerHTML = ''; body.appendChild(dlgCard.el);
    if (dlg.open) { dlg.scrollTop = 0; return; }
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  $('#s-close').onclick = () => dlg.close ? dlg.close() : dlg.removeAttribute('open');
  dlg.addEventListener('close', () => { dlgCard = null; });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  /* ---------- mock exam ---------- */
  // Exam mode: catalog order, 60-minute clock, no hints, no English, no feedback until the end.
  // Quick mode: the old mock, random order and no clock.
  const EXAM_MS = 60 * MIN;
  let mq = [], mi = 0, mAns = [], mMode = 'exam', mStart = 0, mEnd = 0, mTick = 0, mOver = true;
  const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  function drawMock() { if (!mOver && mq.length) resumeMock(); else drawMockStart(); }
  function drawMockStart() {
    const last = mocks.slice(-3).reverse();
    $('#s-mock').innerHTML = `<p>33 questions like the real test: 30 general and 3 from ${esc(stateName(settings.home))}. You have 60 minutes. You pass with 17 right.</p>
      <p class="s-small">Exam mode is like the real test day: questions in catalog order, a 60-minute clock, no hints, no English, and no answers until the end.</p>
      <div class="s-go"><button type="button" class="btn" id="s-mgo">Start exam (60 min)</button><button type="button" class="btn ghost" id="s-mquick">Quick mock (no clock)</button></div>
      ${last.length ? `<p class="s-small s-mlast">Last scores: ${last.map(m => `<span class="s-mchip${m.score >= 25 ? ' good' : ''}">${m.score} / ${m.total}<small> ${m.mode === 'exam' ? 'exam' : 'quick'}</small></span>`).join('')}</p>` : ''}`;
    $('#s-mgo').onclick = () => startMock('exam');
    $('#s-mquick').onclick = () => startMock('quick');
  }
  function startMock(mode) {
    const gen = ALL.filter(q => !q.st), st = ALL.filter(q => q.st === settings.home);
    const picked = shuffle(gen).slice(0, 30).concat(shuffle(st).slice(0, 3));
    const pos = new Map(ALL.map((q, i) => [q.id, i]));
    mq = mode === 'exam' ? picked.sort((a, b) => pos.get(a.id) - pos.get(b.id)) : picked;
    mi = 0; mAns = []; mMode = mode; mOver = false;
    mStart = Date.now(); mEnd = mode === 'exam' ? mStart + EXAM_MS : 0;
    resumeMock();
  }
  function resumeMock() {
    if (mEnd && Date.now() >= mEnd) return finishMock();
    $('#s-mock').innerHTML = `${mEnd ? `<div class="s-mbar"><span class="s-small">Time left</span><b id="s-mtime"></b></div>` : ''}<div class="s-prog"><i id="s-mprog"></i></div><div class="s-stage" id="s-mstage"></div>`;
    if (mEnd) { clearInterval(mTick); mTick = setInterval(tick, 1000); tick(); }
    nextMock(true);
  }
  function tick() {
    const left = mEnd - Date.now();
    if (left <= 0) { finishMock(); return; }
    const t = $('#s-mtime'); if (!t) return;
    const s = Math.ceil(left / 1000);
    t.textContent = clock(s); t.classList.toggle('hot', s <= 300);
  }
  function nextMock(first) {
    if (view !== 'mock' || mOver) return;
    while (mi < mq.length && mAns[mi]) mi++;
    $('#s-mprog').style.transform = `scaleX(${mi / mq.length})`;
    if (mi >= mq.length) return finishMock();
    const q = mq[mi]; const at = mi;
    const card = Card(q, {
      exam: true,
      head: head(`Question ${mi + 1} of ${mq.length}${q.st ? ' · ' + esc(stateName(q.st)) : ''}`),
      onDone: r => { mAns[at] = { q, picked: r.picked, ok: r.ok }; setTimeout(() => { if (mi === at) { mi++; nextMock(); } }, reduce ? 0 : 220); }
    });
    active = card;
    const stage = $('#s-mstage');
    if (first) { stage.innerHTML = ''; stage.appendChild(card.el); } else swapCard(stage, card);
  }
  // Runs once per exam: the last answer and the clock can both end it.
  async function finishMock() {
    if (mOver) return;
    mOver = true; clearInterval(mTick); mTick = 0; active = null;
    const end = mEnd ? Math.min(Date.now(), mEnd) : Date.now();
    const secs = Math.round((end - mStart) / 1000);
    const list = mq.map((q, k) => mAns[k] || { q, picked: null, ok: false });
    const n = list.filter(a => a.ok).length;
    mocks = mocks.concat({ date: new Date().toISOString(), score: n, total: list.length, mode: mMode, secs }).slice(-50);
    await Store.setMeta('mocks', mocks);
    if (view === 'mock') mockResult(list, n, secs);
  }
  function mockResult(list, n, secs) {
    const pass = n >= 17;
    const wrong = list.filter(a => !a.ok);
    const timeUp = mMode === 'exam' && secs * 1000 >= EXAM_MS;
    $('#s-mock').innerHTML = `<div class="s-card s-in" aria-live="polite">
      <p class="s-score ${pass ? 's-pass' : 's-fail'}">${n} / ${list.length}</p>
      <p><b>${pass ? 'Passed.' : 'Not passed yet.'}</b> You need 17.${mMode === 'exam' ? ` ${timeUp ? 'Time is up.' : ''} Time used: ${clock(secs)} of 60:00.` : ''}</p>
      <p>${wrong.length ? 'Your wrong answers, with the right answer in German and English:' : 'No mistakes.'}</p>
      <ul class="s-wronglist">${wrong.map(a => { const en = a.q.tr.en || { o: [] }; const rt = en.o[a.q.c]; return `<li>${a.q.img ? `<img class="s-thumb" src="${esc(a.q.img)}" alt="Picture for this question" loading="lazy">` : ''}<div class="q" lang="de">${esc(a.q.q)}</div>${en.q ? `<div class="tq" lang="en">${esc(en.q)}</div>` : ''}<div class="you" lang="de">${a.picked == null ? 'No answer' : 'Your answer: ' + esc(a.q.o[a.picked])}</div><div class="ans"><span lang="de">${esc(a.q.o[a.q.c])}</span>${rt && rt !== a.q.o[a.q.c] ? `<span class="tr" lang="en">${esc(rt)}</span>` : ''}</div></li>`; }).join('')}</ul>
      <div class="s-go" style="margin-top:16px"><button type="button" class="btn" id="s-magain">${mMode === 'exam' ? 'New exam' : 'New quick mock'}</button><button type="button" class="btn ghost" id="s-mtodash">Back to today</button></div></div>`;
    $('#s-magain').onclick = () => startMock(mMode);
    $('#s-mtodash').onclick = () => show('dash');
  }

  /* ---------- settings and backup ---------- */
  function drawBackup() {
    $('#s-backup').innerHTML = `<div class="s-set">
      <div><h3>Your state</h3><p class="s-small">Review and the mock exam use the general questions plus this state.</p>
        <div class="s-row2"><label class="s-field">Home state <select id="s-home">${Object.entries(STATES).map(([k, n]) => `<option value="${k}"${k === settings.home ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
        <label class="s-field">Also review <select id="s-extra"><option value="">no other state</option>${Object.entries(STATES).filter(([k]) => k !== settings.home).map(([k, n]) => `<option value="${k}"${k === settings.extra ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label></div></div>
      <div><h3>Think first</h3><p class="s-small">In Review, the options stay hidden until you think of the answer. This helps you remember.</p>
        <div class="s-row2"><label class="s-field">Hide options <select id="s-recall">${[['weak', 'for weak questions (box 1)'], ['all', 'for all questions'], ['off', 'never']].map(([k, n]) => `<option value="${k}"${k === (settings.recall || 'weak') ? ' selected' : ''}>${n}</option>`).join('')}</select></label></div></div>
      <div><h3>Backup</h3><p class="s-small">Progress lives in this browser only. Save a file now and then, and load it in another browser.</p>
        <div class="s-row2"><button type="button" class="btn" id="s-export">Export progress</button>
        <input type="file" id="s-import" class="s-file" accept="application/json,.json"><label for="s-import" class="btn ghost">Import progress</label></div>
        <p class="s-status" id="s-bstatus" aria-live="polite"></p></div>
      <p class="s-small">Storage: ${Store.mode === 'idb' ? 'IndexedDB' : 'localStorage'} · ${[...P.values()].filter(r => r.seen).length} questions answered · ${[...W.values()].filter(r => r.seen).length} key words · ${mocks.length} mock exams.</p></div>`;
    $('#s-home').onchange = async e => { settings.home = e.target.value; rq = []; if (settings.extra === settings.home) settings.extra = ''; await Store.setMeta('settings', settings); drawBackup(); };
    $('#s-extra').onchange = async e => { settings.extra = e.target.value; rq = []; await Store.setMeta('settings', settings); };
    $('#s-recall').onchange = async e => { settings.recall = e.target.value; await Store.setMeta('settings', settings); };
    $('#s-export').onclick = exportFile;
    $('#s-import').onchange = e => { const f = e.target.files[0]; if (f) importFile(f); e.target.value = ''; };
  }
  // Format version 1. words and mocks are optional, so old files still load.
  function exportFile() {
    const data = { app: 'leben-in-deutschland-study', version: 1, exported: new Date().toISOString(), settings, days, progress: [...P.values()], words: [...W.values()], mocks };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = `lid-progress-${today()}.json`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    $('#s-bstatus').textContent = `Saved ${data.progress.length} records, ${data.words.length} key words and ${mocks.length} mock exams.`;
  }
  async function importFile(file) {
    const st = $('#s-bstatus');
    try {
      const data = JSON.parse(await file.text());
      if (!data || data.version !== 1 || !Array.isArray(data.progress)) throw new Error('This is not a progress file.');
      const keep = [], keepW = [];
      const newer = (r, cur) => !cur || (r.updated || 0) >= (cur.updated || 0);
      data.progress.forEach(r => {
        if (!r || !BY_ID.has(r.id) || typeof r.box !== 'number') return;
        if (newer(r, P.get(r.id))) { const n = Object.assign(fresh(r.id), r); P.set(r.id, n); keep.push(n); }
      });
      (Array.isArray(data.words) ? data.words : []).forEach(r => {
        if (!r || typeof r.id !== 'string' || !r.id.startsWith('W:') || !WBY.has(r.id.slice(2)) || typeof r.box !== 'number') return;
        if (newer(r, W.get(r.id))) { const n = Object.assign(fresh(r.id), r); W.set(r.id, n); keepW.push(n); }
      });
      await Store.put(keep.concat(keepW));
      if (Array.isArray(data.mocks)) {
        const have = new Set(mocks.map(m => m.date));
        data.mocks.forEach(m => {
          if (!m || typeof m.date !== 'string' || typeof m.score !== 'number' || have.has(m.date)) return;
          mocks.push({ date: m.date, score: m.score, total: +m.total || 33, mode: m.mode === 'quick' ? 'quick' : 'exam', secs: +m.secs || 0 }); have.add(m.date);
        });
        mocks.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
        mocks = mocks.slice(-50);
        await Store.setMeta('mocks', mocks);
      }
      if (data.settings && STATES[data.settings.home]) { settings = Object.assign(settings, data.settings); await Store.setMeta('settings', settings); syncLang(); }
      if (Array.isArray(data.days)) { days = [...new Set(days.concat(data.days.filter(d => /^\d{4}-\d\d-\d\d$/.test(d))))]; await Store.setMeta('days', days); }
      rq = []; drawBackup(); $('#s-bstatus').textContent = `Loaded ${keep.length} records and ${keepW.length} key words.`;
    } catch (e) { st.textContent = 'Import failed: ' + e.message; }
  }

  /* ---------- language, keys ---------- */
  const langSel = $('#s-lang');
  function syncLang() { langSel.value = settings.lang; }
  langSel.onchange = async () => { settings.lang = langSel.value; await Store.setMeta('settings', settings); show(view); };

  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
    const card = dlg.open ? dlgCard : active;
    if (!card) return;
    if (!dlg.open) { const r = root.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return; }
    if (card.onKey(e)) e.preventDefault();
  });

  /* ---------- boot ---------- */
  (async function boot() {
    await Store.open();
    (await Store.all()).forEach(r => (String(r.id).startsWith('W:') ? W : P).set(r.id, r));
    settings = Object.assign(settings, (await Store.getMeta('settings')) || {});
    days = (await Store.getMeta('days')) || [];
    mocks = (await Store.getMeta('mocks')) || [];
    await migrate();
    syncLang();
    root.dataset.ready = Store.mode;
    show('dash');
  })();
})();
