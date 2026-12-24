{
/* ---------- content ---------- */
const parse = t => t.trim().split('\n').map(l => l.split(';').map(s => s.trim()));
const ITEMS = [], byId = {};
const add = it => { ITEMS.push(it); byId[it.id] = it; return it; };
for (const L of LESSONS) {
  L.p = parse(L.phrases).map(([j, k, r, en, note]) => {
    const heard = j[0] === '<', chunks = j.replace('<', '').split(' '), jp = chunks.join('');
    return add({ id: 'p:' + jp, type: 'phrase', lesson: L.id, jp, chunks, kana: k, ro: r.replace(/_/g, ' '), roChunks: r.split(' '), en, note, heard });
  });
  L.s = parse(L.signs).map(([jp, kana, ro, en, note, col]) =>
    add({ id: 's:' + L.id + ':' + jp, type: 'sign', lesson: L.id, jp, kana, ro, en, note, col }));
  L.items = [...L.p, ...L.s];
}
const toKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
const ROWS = parse(KANA_ROWS).map(([name, h, r, group]) => ({ name, h: h.split(' '), r: r.split(' ').map(x => x.replace('_', ' ')), group }));
const KANA = { hira: [], kata: [] };
for (const sc of ['hira', 'kata']) ROWS.forEach((R, ri) => R.h.forEach((h, i) => {
  const jp = sc === 'hira' ? h : toKata(h);
  KANA[sc].push(add({ id: 'k:' + jp, type: 'kana', jp, en: R.r[i], ro: R.r[i], row: ri, script: sc }));
}));
const WRITE = {};
for (const [sc, label] of [['hira', 'Hiragana'], ['kata', 'Katakana']])
  WRITE[label] = KANA[sc].slice(0, 46).map((k, i) => ({ c: k.jp, n: +STROKES[sc][i], ro: k.ro, en: '' }));
for (const [g, t] of Object.entries(WRITE_KANJI))
  WRITE['Kanji: ' + g.toLowerCase()] = parse(t).map(([c, n, ro, en]) => ({ c, n: +n, ro, en }));

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s), main = $('#main');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const say = t => { $('#live').textContent = t; };
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9zM16 8a5 5 0 010 8v-2a3 3 0 000-4zM16 4a9 9 0 010 16v-2a7 7 0 000-12z"/></svg>';
const spkBtn = (t, label = 'Listen') => `<button class="say" data-say="${esc(t)}" aria-label="${esc(label)}" title="Listen">${SPK}</button>`;

/* ---------- audio: the browser's own Japanese voice ---------- */
let voice = null;
const synth = window.speechSynthesis;
const findVoice = () => { try { voice = synth.getVoices().find(v => /^ja/i.test(v.lang)) || null; } catch { voice = null; } };
if (synth) { findVoice(); synth.addEventListener?.('voiceschanged', findVoice); }
const speak = t => {
  findVoice();
  if (!voice) return say('No Japanese voice is installed on this device.');
  const u = new SpeechSynthesisUtterance(t); u.lang = 'ja-JP'; u.voice = voice; u.rate = .85;
  synth.cancel(); synth.speak(u);
};
const sound = it => it.type === 'phrase' ? it.jp : it.kana || it.jp;

/* ---------- progress: level 0-5 per item, with spaced review ---------- */
const KEY = 'jp-travel-v1', DAY = 864e5, GAP = [0, 0, 1, 3, 7, 14];
let P = { items: {}, reset: 0, romaji: true, last: 'greetings' };
const read = s => { try { const o = JSON.parse(s); return o && typeof o.items === 'object' ? o : null; } catch { return null; } };
try { const o = read(localStorage.getItem(KEY)); if (o) P = { ...P, ...o }; } catch {}
const merge = o => {
  P.reset = Math.max(P.reset, o.reset || 0);
  for (const [id, v] of Object.entries(o.items)) if (!P.items[id] || P.items[id][1] < v[1]) P.items[id] = v;
  for (const id in P.items) if (P.items[id][1] < P.reset) delete P.items[id];
};
let doc = null, timer = 0, busy = false, again = false;
const push = async () => {
  if (!doc) return;
  if (busy) { again = true; return; }
  busy = true;
  try {
    const s = await doc.get(), o = s.exists && read(s.data().json);
    if (o) merge(o);
    await doc.set({ json: JSON.stringify(P) });
  } catch {}
  busy = false;
  if (again) { again = false; push(); }
};
const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(P)); } catch {}
  clearTimeout(timer); timer = setTimeout(push, 2500);
};
const lvl = it => P.items[it.id]?.[0] || 0;
const mark = (it, ok) => { P.items[it.id] = [ok ? Math.min(5, lvl(it) + 1) : Math.max(1, lvl(it) - 1), Date.now()]; save(); };
const due = it => { const v = P.items[it.id]; return v && Date.now() - v[1] >= GAP[v[0]] * DAY; };
const known = it => lvl(it) >= 2;
const pct = list => Math.round(100 * list.filter(known).length / list.length);

/* ---------- views ---------- */
let S = null;               // running quiz or conversation; plain data only
let W = { g: 'Hiragana', i: 0, trace: true };
let K = { script: 'hira', rows: [0] };
const sub = it => (it.kana ? `<small lang="ja">${it.kana}</small>` : '') + (P.romaji ? `<small>${it.ro}</small>` : '');

const phraseLi = it => `<li>${spkBtn(sound(it), 'Listen: ' + it.ro)}<div><div class="jp" lang="ja">${it.jp}</div>${sub(it)}</div>
  <div class="mean">${it.en}${it.note ? `<small>${it.note}</small>` : ''}</div></li>`;
const signLi = it => `<li><button class="sign ${it.col || ''}" lang="ja" data-say="${sound(it)}" title="Listen">${it.jp}</button>
  <p><b>${it.en}</b>${it.kana ? `<small lang="ja">${it.kana}</small>` : ''}<small>${it.ro}</small>${it.note ? `<small>${it.note}</small>` : ''}</p></li>`;

const board = i => {
  const L = LESSONS[i], a = LESSONS[i - 1], b = LESSONS[i + 1];
  const end = X => X ? `<a href="#lesson-${X.id}"><b lang="ja">${X.jp}</b>${X.en}</a>` : '<span></span>';
  return `<div class="board"><div class="top"><h1 lang="ja">${L.jp}</h1>${L.kana ? `<p class="kana" lang="ja">${L.kana}</p>` : ''}<p class="en">${L.ro}: ${L.en}</p></div>
    <div class="band"><i></i></div><div class="ends">${end(a)}${end(b)}</div></div>`;
};

const home = () => {
  const i = Math.max(0, LESSONS.findIndex(L => L.id === P.last)), L = LESSONS[i];
  const all = LESSONS.flatMap(L => L.items), rev = ITEMS.filter(due).length;
  main.innerHTML = `<div class="stage"><section>${board(i)}
    <div class="acts"><a class="btn go" href="#lesson-${L.id}">Open this stop</a><button data-quiz="${L.id}">Quick quiz</button>${rev ? `<button data-quiz="review">Review ${rev} due</button>` : ''}</div>
    <p class="note">${L.about}</p></section></div>
    <section><h2>Japanese for travellers, stop by stop</h2>
    <p class="soft">You know ${all.filter(known).length} of ${all.length} phrases and signs. An item counts once you have answered it correctly twice. New to the script? Start with <a href="#kana" style="color:var(--line)">kana</a>, though every phrase also shows romaji.</p>
    <ol class="route">${LESSONS.map(L => { const p = pct(L.items); return `<li class="${p === 100 ? 'done' : ''}"><a href="#lesson-${L.id}"><b>${L.en}</b><span class="jp" lang="ja">${L.jp}</span><span>${L.about}</span><span class="pc">${p}%</span></a></li>`; }).join('')}</ol>
    <div class="foot"><p class="soft" id="where">${doc ? 'Progress is saved to your account.' : 'Progress is saved in this browser.'} ${voice ? '' : 'Audio needs a Japanese voice installed on your device.'}</p>
    <button data-act="reset">Reset progress</button></div></section>`;
};

const lesson = id => {
  const i = LESSONS.findIndex(L => L.id === id); if (i < 0) return home();
  const L = LESSONS[i]; if (P.last !== id) { P.last = id; save(); }
  const you = L.p.filter(p => !p.heard), they = L.p.filter(p => p.heard);
  main.innerHTML = `<div class="stage"><section>${board(i)}
    <div class="acts"><button class="go" data-quiz="${id}">Start quiz</button>${L.talks.map((t, n) => `<button data-talk="${id}:${n}">Rehearse a conversation</button>`).join('')}</div></section></div>
    <section><p class="tip">${L.tip}</p>
    <h2 style="margin-top:28px">Say it</h2><ul class="list">${you.map(phraseLi).join('')}</ul>
    ${they.length ? `<h2>What you will hear</h2><ul class="list">${they.map(phraseLi).join('')}</ul>` : ''}
    <h2>Read it</h2><p class="soft">Tap a sign to hear it.</p><ul class="signs">${L.s.map(signLi).join('')}</ul>
    <div class="acts"><button class="go" data-quiz="${id}">Start quiz</button><button data-quiz="${id}:sign">Signs only</button></div></section>`;
};

const kana = () => {
  const groups = { basic: 'Basic sounds', voiced: 'Voiced sounds', combined: 'Combined sounds' };
  const notes = { basic: '', voiced: 'Two small marks (or a circle for P) change the consonant.', combined: 'A small ya, yu or yo blends into the sound before it.' };
  main.innerHTML = `<section><h1>Kana</h1><p>Hiragana writes Japanese words and grammar. Katakana covers the same sounds and writes borrowed words such as ${'トイレ'} (toire) and ${'メニュー'} (menyū). Learn a row or two at a time.</p>
    <div class="seg"><button data-script="hira" aria-pressed="${K.script === 'hira'}">Hiragana</button><button data-script="kata" aria-pressed="${K.script === 'kata'}">Katakana</button></div>
    <p class="tip">Tick the rows you want to be quizzed on. In katakana, ー makes the vowel before it longer. A small っ or ッ is a short pause that doubles the next consonant, as in きっぷ (kippu).</p>
    <div class="acts" style="margin-bottom:26px"><button class="go" data-act="kquiz" ${K.rows.length ? '' : 'disabled'}>Quiz ${K.rows.length} ${K.rows.length === 1 ? 'row' : 'rows'}</button><button data-act="kbasic">Tick all basic</button><button data-act="knone">Clear</button></div>
    ${Object.entries(groups).map(([g, t]) => `<h2>${t}</h2>${notes[g] ? `<p class="soft">${notes[g]}</p>` : ''}${ROWS.map((R, i) => R.group !== g ? '' :
      `<div class="krow"><label><input type="checkbox" id="row${i}" data-row="${i}" ${K.rows.includes(i) ? 'checked' : ''}> ${R.name}</label><div class="cells">${KANA[K.script].filter(k => k.row === i).map(k =>
        `<button data-say="${k.jp}"><span lang="ja">${k.jp}</span><small>${k.ro}</small></button>`).join('')}</div></div>`).join('')}<div style="height:30px"></div>`).join('')}</section>`;
};

const phrasebook = () => {
  main.innerHTML = `<section><h1>Phrasebook</h1><p>Every phrase and sign in one place. Search in English, romaji or Japanese.</p>
    <label class="sr" for="find">Search</label><input type="search" id="find" placeholder="Try ticket, toilet or eki" autocomplete="off"><div id="hits"></div></section>`;
  hits('');
};
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’-]/g, '').normalize('NFC');
const hits = q => {
  q = plain(q.trim());
  const ok = it => !q || plain([it.jp, it.kana, it.en, it.note].join(' ')).includes(q) || plain(it.ro).includes(q);
  const out = LESSONS.map(L => { const l = L.items.filter(ok); return l.length ? `<h2 style="margin-top:28px">${L.en}</h2><ul class="list">${l.map(phraseLi).join('')}</ul>` : ''; }).join('');
  $('#hits').innerHTML = out || '<p style="margin-top:24px">Nothing matches. Try a shorter word.</p>';
};

/* ---------- quiz ---------- */
const QUIZ_LEN = 12;
const others = (it, key) => {
  const near = it.type === 'kana' ? KANA[it.script] : ITEMS.filter(x => x.type === it.type && x.lesson === it.lesson);
  const far = it.type === 'kana' ? [] : ITEMS.filter(x => x.type === it.type);
  const seen = new Set([it.en, it.jp]), out = [];
  const same = it.type === 'kana' && KANA[it.script].filter(x => K.rows.includes(x.row));
  for (const x of [...shuffle(same || []), ...shuffle(near), ...shuffle(far)]) {
    if (out.length === 3) break;
    if (seen.has(x.en) || seen.has(x.jp)) continue;
    seen.add(x.en); seen.add(x.jp); out.push(x.id);
  }
  return shuffle([it.id, ...out]);
};
const question = it => {
  const kinds = it.type === 'phrase' ? ['mean', 'say'] : it.type === 'sign' ? ['mean', 'mean', 'say', 'read'] : ['mean', 'say'];
  if (it.type === 'phrase' && it.heard) kinds.splice(1, 1);
  if (voice && it.type !== 'sign') kinds.push('hear');
  if (it.type === 'phrase' && it.chunks.length > 2 && !it.heard) kinds.push('build', 'build');
  if (it.type === 'sign' && !it.kana) kinds.splice(kinds.indexOf('read'), 1);
  const kind = kinds[Math.random() * kinds.length | 0];
  return { id: it.id, kind, opts: kind === 'build' ? shuffle(it.chunks.map((_, i) => i)) : others(it) };
};
const startQuiz = spec => {
  let pool, back = '#home', title;
  if (spec === 'review') { pool = ITEMS.filter(due); title = 'Review'; }
  else if (spec === 'kana') { pool = KANA[K.script].filter(k => K.rows.includes(k.row)); back = '#kana'; title = K.script === 'hira' ? 'Hiragana' : 'Katakana'; }
  else { const [id, only] = spec.split(':'), L = LESSONS.find(L => L.id === id); pool = only ? L.s : L.items; back = '#lesson-' + id; title = L.en; P.last = id; }
  // weakest and longest-unseen first, with shuffling inside each level
  const pick = shuffle(pool).sort((a, b) => (due(b) || !lvl(b)) - (due(a) || !lvl(a)) || lvl(a) - lvl(b)).slice(0, QUIZ_LEN);
  if (!pick.length) return;
  S = { mode: 'quiz', spec, back, title, q: shuffle(pick).map(question), n: 0, right: 0, total: pick.length, missed: [], ans: null, built: [] };
  draw();
};
const optText = (q, x) => {
  if (q.kind === 'mean' || q.kind === 'hear') return x.en;
  if (q.kind === 'read') return `<span lang="ja">${x.kana || x.jp}</span><small>${x.ro}</small>`;
  return `<span lang="ja">${x.jp}</span>${P.romaji && x.type === 'phrase' ? `<small>${x.ro}</small>` : ''}`;
};
const quiz = () => {
  if (S.n >= S.q.length) return results();
  const q = S.q[S.n], it = byId[q.id], done = S.ans !== null;
  const ASK = { mean: it.type === 'kana' ? 'Which sound is this?' : it.type === 'sign' ? 'What does this sign mean?' : it.heard ? 'Staff say this. What does it mean?' : 'What does this mean?',
    say: it.type === 'sign' ? 'Which sign means this?' : it.type === 'kana' ? 'Which character makes this sound?' : 'How do you say this?', read: 'How is this read?', hear: it.type === 'kana' ? 'Which sound do you hear?' : 'Listen. What does it mean?', build: 'Put the pieces in order.' };
  const prompt = q.kind === 'hear' ? `<button data-say="${sound(it)}">${SPK} Play again</button>`
    : q.kind === 'say' || q.kind === 'build' ? `<p class="big">${it.en}</p>`
    : it.type === 'sign' ? `<div class="sign ${it.col || ''}" lang="ja">${it.jp}</div>`
    : `<p class="big" lang="ja">${it.jp}</p>${it.type === 'phrase' && P.romaji ? `<p class="ro">${it.ro}</p>` : ''}`;
  const tile = (i, act) => `<button data-${act}="${i}" lang="ja" ${done ? 'disabled' : ''}>${it.chunks[i]}${P.romaji ? `<small class="soft" style="font-size:13px">${it.roChunks[i].replace(/_/g, ' ')}</small>` : ''}</button>`;
  const body = q.kind === 'build'
    ? `<div class="tiles slot">${S.built.map(i => tile(i, 'unplace')).join('')}</div><div class="tiles">${q.opts.filter(i => !S.built.includes(i)).map(i => tile(i, 'place')).join('')}</div>
       ${done ? '' : `<div class="acts"><button class="go" data-act="checkbuild" ${S.built.length === it.chunks.length ? '' : 'disabled'}>Check</button></div>`}`
    : `<div class="pick">${q.opts.map((id, i) => `<button data-opt="${id}" ${done ? 'disabled' : ''} class="${done ? id === it.id ? 'right' : id === S.ans.pick ? 'wrong' : '' : ''}">${optText(q, byId[id])}</button>`).join('')}</div>`;
  main.innerHTML = `<section class="quiz"><div class="qh"><b>${S.title}</b><button data-act="quit">Leave</button></div>
    <div class="bar" role="progressbar" aria-label="Quiz progress" aria-valuenow="${S.n}" aria-valuemax="${S.q.length}"><i style="width:${100 * S.n / S.q.length}%"></i></div>
    <p class="ask">${ASK[q.kind]}</p>${prompt}${body}
    ${done ? `<div class="fb"><b class="${S.ans.ok ? 'ok' : 'no'}">${S.ans.ok ? 'Correct' : 'Not quite. You will see it again.'}</b>
      <p style="font-size:20px" lang="ja">${it.jp}${it.kana ? `<span class="soft" style="font-size:16px"> ${it.kana}</span>` : ''}</p><p>${it.type === 'kana' ? it.ro : `${it.ro}: ${it.en}`}</p>${it.note ? `<p class="soft">${it.note}</p>` : ''}
      <div class="acts"><button class="go" data-act="next">Continue</button>${spkBtn(sound(it))}</div></div>` : ''}</section>`;
  if (done) $('[data-act=next]').focus({ preventScroll: false });
};
const answer = (ok, pick) => {
  const q = S.q[S.n], it = byId[q.id];
  S.ans = { ok, pick };
  if (!q.retry) { mark(it, ok); if (ok) S.right++; else S.missed.push(it.id); }
  if (!ok) S.q.push({ ...question(it), retry: true });
  say(ok ? 'Correct' : 'Not quite'); draw(); if (voice) speak(sound(it));
};
const next = () => {
  S.n++; S.ans = null; S.built = []; draw(); main.focus({ preventScroll: true }); scrollTo(0, 0);
  const q = S.q[S.n]; if (q?.kind === 'hear') speak(sound(byId[q.id]));
};
const results = () => {
  push();
  main.innerHTML = `<section class="quiz"><h1>${S.right} of ${S.total} right first time</h1>
    <p>${S.missed.length ? 'These need another look. They will come up first next time.' : 'All correct. Come back to them later to make them stick.'}</p>
    <ul class="list">${S.missed.map(id => phraseLi({ note: '', kana: '', ...byId[id] })).join('')}</ul>
    <div class="acts"><button class="go" data-quiz="${S.spec}">Another round</button><button data-act="quit">Done</button></div></section>`;
};

/* ---------- conversation ---------- */
const startTalk = spec => {
  const [id, n] = spec.split(':'), T = LESSONS.find(L => L.id === id).talks[n];
  S = { mode: 'talk', spec, back: '#lesson-' + id, n: 0, order: T.s.map(s => shuffle(s[1].map((_, i) => i))), wrong: [], ok: false, slips: 0 };
  draw(); speak(T.s[0][0][0]);
};
const line = ([jp, ro, en], me, showEn) => `<div class="turn ${me ? 'me' : ''}"><span lang="ja">${jp}</span>${P.romaji ? `<small>${ro}</small>` : ''}${showEn ? `<small>${en}</small>` : ''}</div>`;
const talk = () => {
  const [id, n] = S.spec.split(':'), T = LESSONS.find(L => L.id === id).talks[n], end = S.n >= T.s.length;
  const past = T.s.slice(0, S.n).map(s => line(s[0], 0, 1) + line(s[1][0], 1, 1)).join('');
  let now = '';
  if (!end) {
    const s = T.s[S.n], bad = S.wrong.at(-1);
    now = line(s[0], 0, S.ok || S.wrong.length || S.hint) + (S.ok ? line(s[1][0], 1, 1) : '') +
      `<div class="acts" style="margin:0 0 6px">${spkBtn(s[0][0])}${S.ok || S.wrong.length || S.hint ? '' : '<button data-act="hint">Translate</button>'}</div>` +
      (S.ok ? '' : `<p class="ask" style="margin-top:18px">Choose your reply.</p><div class="pick">${S.order[S.n].map(i => `<button data-reply="${i}" ${S.wrong.includes(i) ? 'disabled class="wrong"' : ''}><span lang="ja">${s[1][i][0]}</span>${P.romaji ? `<small>${s[1][i][1]}</small>` : ''}</button>`).join('')}</div>`) +
      (S.ok ? `<div class="fb"><b class="ok">That works</b><p>${s[1][0][3]}</p><div class="acts"><button class="go" data-act="tnext">Continue</button></div></div>`
        : bad !== undefined ? `<div class="fb"><b class="no">Try another</b><p>That means: ${s[1][bad][2]} ${s[1][bad][3]}</p></div>` : '');
  }
  main.innerHTML = `<section class="quiz"><div class="qh"><h2>${T.t}</h2><button data-act="quit">Leave</button></div><div style="height:16px"></div>${past}${now}
    ${end ? `<div class="fb"><b class="ok">Conversation finished</b><p>${S.slips ? `${S.slips} wrong ${S.slips === 1 ? 'turn' : 'turns'} along the way.` : 'No wrong turns.'} Try reading your lines aloud without looking.</p><div class="acts"><button class="go" data-talk="${S.spec}">Run it again</button><button data-act="quit">Done</button></div></div>` : ''}</section>`;
  ($('[data-act=tnext]') || (end && $('.fb .go')) || null)?.focus();
};

/* ---------- writing ---------- */
const SIZE = 400, FONT = '600 320px "Klee One","Hiragino Mincho ProN","Yu Mincho",serif';
let ink = [], cur = null;
const glyph = (x, c, col) => {
  x.font = FONT; x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const m = x.measureText(c), h = m.actualBoundingBoxAscent - m.actualBoundingBoxDescent;
  x.fillText(c, SIZE / 2, SIZE / 2 + h / 2);
};
const paint = (reveal) => {
  const cv = $('#pad'); if (!cv) return;
  const x = cv.getContext('2d');
  x.clearRect(0, 0, SIZE, SIZE);
  x.strokeStyle = '#cfd8dc'; x.lineWidth = 1.5; x.setLineDash([8, 8]); x.beginPath(); x.moveTo(200, 0); x.lineTo(200, 400); x.moveTo(0, 200); x.lineTo(400, 200); x.stroke(); x.setLineDash([]);
  if (W.trace || reveal) glyph(x, WRITE[W.g][W.i].c, '#c3dbe8');
  x.strokeStyle = '#171c1f'; x.lineWidth = 15; x.lineCap = x.lineJoin = 'round';
  for (const s of ink) { x.beginPath(); x.moveTo(...s[0]); for (const p of s) x.lineTo(...p); x.stroke(); }
};
const writing = () => {
  const list = WRITE[W.g], w = list[W.i]; ink = []; cur = null;
  main.innerHTML = `<section><h1>Writing</h1><p>Trace the pale character with a finger, pen or mouse, then switch the guide off and write it from memory.</p>
    <label class="sr" for="set">Character set</label><select id="set">${Object.keys(WRITE).map(g => `<option ${g === W.g ? 'selected' : ''}>${g}</option>`).join('')}</select>
    <div class="pad"><div><canvas id="pad" width="400" height="400" aria-label="Drawing area for ${w.c}"></canvas>
      <div class="acts"><button class="go" data-act="wcheck">Check</button><button data-act="wundo">Undo</button><button data-act="wclear">Clear</button><button data-act="wnext">Next</button></div></div>
    <div><p class="big">${w.en || w.ro}</p><p class="ro">${w.en ? w.ro + ', ' : ''}${w.n} ${w.n === 1 ? 'stroke' : 'strokes'}</p><div class="acts" style="margin-top:4px">${spkBtn(w.c)}<label class="tog"><input type="checkbox" id="trace" ${W.trace ? 'checked' : ''} style="accent-color:var(--field)"> Show guide</label></div>
      <div id="wfb" class="fb" aria-live="polite"><b>Stroke order</b><p>Work from top to bottom and left to right. Draw a horizontal line before the vertical that crosses it. A box is three strokes: left side, top and right side together, then the bottom.</p></div></div></div>
    <div class="chars">${list.map((c, i) => `<button lang="ja" data-char="${i}" aria-pressed="${i === W.i}" class="${P.items['w:' + c.c] ? 'got' : ''}">${W.trace || i !== W.i ? c.c : '？'}</button>`).join('')}</div></section>`;
  const cv = $('#pad'), at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * SIZE / r.width, (e.clientY - r.top) * SIZE / r.height]; };
  cv.onpointerdown = e => { if (cur) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch {} cur = e.pointerId; ink.push([at(e)]); paint(); };
  cv.onpointermove = e => { if (e.pointerId === cur) { for (const v of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) ink.at(-1).push(at(v)); paint(); } };
  cv.onpointerup = cv.onpointercancel = e => { if (e.pointerId === cur) cur = null; };
  paint(); document.fonts?.load(FONT, w.c).then(() => paint(), () => {});
};
/* Compare the drawing with the printed glyph: how much of it is covered, and how much ink strays. */
const box = a => { let l = 1e9, t = 1e9, r = -1e9, b = -1e9; for (const [x, y] of a) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y); } return [l, t, r, b]; };
const score = (strokes, c, fit) => {
  const cv = document.createElement('canvas'); cv.width = cv.height = SIZE;
  const x = cv.getContext('2d', { willReadFrequently: true }); glyph(x, c, '#000');
  const d = x.getImageData(0, 0, SIZE, SIZE).data, want = [];
  for (let j = 0; j < SIZE; j += 6) for (let i = 0; i < SIZE; i += 6) if (d[(j * SIZE + i) * 4 + 3] > 120) want.push([i, j]);
  let got = [];
  for (const s of strokes) s.forEach((p, i) => {
    const q = s[i - 1] || p, n = Math.max(1, Math.ceil(Math.hypot(p[0] - q[0], p[1] - q[1]) / 6));
    for (let k = 1; k <= n; k++) got.push([q[0] + (p[0] - q[0]) * k / n, q[1] + (p[1] - q[1]) * k / n]);
  });
  if (fit) { // from memory: ignore where on the page, and how large, it was written
    const A = box(got), B = box(want), k = Math.max(B[2] - B[0], B[3] - B[1]) / Math.max(40, A[2] - A[0], A[3] - A[1]);
    got = got.map(([a, b]) => [(a - (A[0] + A[2]) / 2) * k + (B[0] + B[2]) / 2, (b - (A[1] + A[3]) / 2) * k + (B[1] + B[3]) / 2]);
  }
  const R = (fit ? 34 : 24) ** 2, near = (p, set) => set.some(q => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 < R);
  return { cover: want.filter(p => near(p, got)).length / want.length, stay: got.filter(p => near(p, want)).length / got.length };
};
const checkWriting = () => {
  const w = WRITE[W.g][W.i], fb = $('#wfb');
  if (!ink.length) { fb.innerHTML = '<b>Nothing to check yet</b><p>Draw the character first.</p>'; return; }
  const { cover, stay } = score(ink, w.c, !W.trace), shape = cover > .85 && stay > .8, count = ink.length === w.n;
  paint(true);
  const why = !shape ? (cover <= .85 ? 'Part of the character is missing or in a different place.' : 'Some of your lines stray from the shape.') : '';
  fb.innerHTML = `<b class="${shape && count ? 'ok' : 'no'}">${shape && count ? 'Well written' : shape ? 'Good shape, check the strokes' : 'Not quite there'}</b>
    <p>${why} ${count ? `${w.n} ${w.n === 1 ? 'stroke' : 'strokes'}, as it should be.` : `You used ${ink.length}; it takes ${w.n}. Lift only between strokes.`}</p><p class="soft">This checks shape and stroke count, not stroke order or direction.</p>`;
  if (shape && count) { P.items['w:' + w.c] = [1, Date.now()]; save(); $(`[data-char="${W.i}"]`).classList.add('got'); }
};

/* ---------- routing and events ---------- */
const route = () => {
  const h = location.hash.slice(1) || 'home';
  if (h.startsWith('lesson-')) lesson(h.slice(7)); else ({ kana, write: writing, phrasebook }[h] || home)();
  for (const a of document.querySelectorAll('nav a')) { const on = a.hash === '#' + h || (a.hash === '#home' && (h.startsWith('lesson-') || h === 'home')); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); }
};
const draw = () => S ? S.mode === 'quiz' ? quiz() : talk() : route();
const quit = () => { const b = S.back; S = null; if (location.hash === b || (b === '#home' && !location.hash)) draw(); else location.hash = b; scrollTo(0, 0); };
addEventListener('hashchange', () => { S = null; draw(); scrollTo(0, 0); });

const ACT = {
  quit, next, checkbuild: () => { const it = byId[S.q[S.n].id]; answer(S.built.map(i => it.chunks[i]).join() === it.chunks.join()); },
  hint: () => { S.hint = true; draw(); },
  tnext: () => { S.n++; S.ok = false; S.wrong = []; S.hint = false; draw(); const [id, n] = S.spec.split(':'), s = LESSONS.find(L => L.id === id).talks[n].s[S.n]; if (s) speak(s[0][0]); },
  kquiz: () => startQuiz('kana'), knone: () => { K.rows = []; draw(); },
  kbasic: () => { K.rows = ROWS.flatMap((R, i) => R.group === 'basic' ? [i] : []); draw(); },
  wcheck: checkWriting, wundo: () => { ink.pop(); paint(); }, wclear: () => { ink = []; paint(); },
  wnext: () => { W.i = (W.i + 1) % WRITE[W.g].length; draw(); },
  reset: b => { if (b.dataset.sure) { P.items = {}; P.reset = Date.now(); save(); draw(); say('Progress reset'); } else { b.dataset.sure = 1; b.textContent = 'Tap again to erase all progress'; } }
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.say) speak(d.say);
  else if (d.quiz) { startQuiz(d.quiz); scrollTo(0, 0); if (S?.q?.[0].kind === 'hear') speak(sound(byId[S.q[0].id])); }
  else if (d.talk) { startTalk(d.talk); scrollTo(0, 0); }
  else if (d.opt) answer(d.opt === S.q[S.n].id, d.opt);
  else if (d.place) { S.built.push(+d.place); draw(); }
  else if (d.unplace) { S.built = S.built.filter(i => i !== +d.unplace); draw(); }
  else if (d.reply) { if (d.reply === '0') S.ok = true; else { S.wrong.push(+d.reply); S.slips++; } draw(); }
  else if (d.script) { K.script = d.script; draw(); }
  else if (d.char) { W.i = +d.char; draw(); }
  else if (d.act) ACT[d.act](b);
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'romaji') { P.romaji = t.checked; save(); if (S || location.hash !== '#write') draw(); }
  else if (t.id === 'trace') { W.trace = t.checked; draw(); }
  else if (t.id === 'set') { W.g = t.value; W.i = 0; draw(); }
  else if (t.dataset.row) { const i = +t.dataset.row; K.rows = t.checked ? [...K.rows, i] : K.rows.filter(r => r !== i); draw(); $('#row' + i).focus(); }
});
document.addEventListener('input', e => { if (e.target.id === 'find') hits(e.target.value); });
document.addEventListener('keydown', e => { // 1-4 choose an answer
  if (!S || e.metaKey || e.ctrlKey || e.altKey || !/^[1-6]$/.test(e.key)) return;
  document.querySelectorAll('.pick button')[e.key - 1]?.click();
});

/* ---------- start ---------- */
const start = d => { if (d && d.K) { S = d.S; W = d.W; K = d.K; } $('#romaji').checked = P.romaji; draw(); };
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S, W, K }));
if (hot?.ready) hot.ready(start); else start(hot?.data);
synth?.addEventListener?.('voiceschanged', () => { if (!S && (!location.hash || location.hash === '#home')) draw(); });

/* On claude.ai, progress also follows the signed-in viewer between devices. Elsewhere this is skipped. */
(async () => {
  if (!window.claude?.use) return;
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    const id = db && user && await user.id(); if (!id) return;
    const ref = db.doc(`data/users/${id}/progress`), s = await ref.get();
    if (s.metadata?.fromCache && !s.exists) return;
    const o = s.exists && read(s.data().json);
    if (o) { merge(o); if (!localStorage.getItem(KEY)) { P.last = o.last || P.last; P.romaji = o.romaji !== false; } }
    doc = ref; $('#romaji').checked = P.romaji;
    if (!S && (!location.hash || location.hash === '#home')) draw();
  } catch {}
})();
}
