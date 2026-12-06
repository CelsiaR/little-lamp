(() => {
/* ================= basics ================= */
const ICONS = window.ICONS || {};
/* a hand-drawn ark, since there is no ark emoji */
ICONS['@ark'] = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160"><defs><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9783c"/><stop offset="1" stop-color="#6e3f19"/></linearGradient><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4f22"/><stop offset="1" stop-color="#5a3013"/></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d89a5a"/><stop offset="1" stop-color="#a86a32"/></linearGradient></defs><ellipse cx="100" cy="146" rx="84" ry="8" fill="#000" opacity=".18"/><path d="M8 88h184l-20 44q-72 20-144 0z" fill="url(#h)"/><path d="M14 100h172M20 114h160M30 127h140" stroke="#4e2a10" stroke-width="3" opacity=".45"/><path d="M8 88h184" stroke="#e7b07a" stroke-width="5" stroke-linecap="round"/><rect x="46" y="54" width="108" height="36" rx="3" fill="url(#w)"/><path d="M58 54v36M76 54v36M124 54v36M142 54v36" stroke="#7a4518" stroke-width="2.5" opacity=".5"/><path d="M36 58l64-36 64 36z" fill="url(#r)"/><path d="M36 58l64-36 64 36" fill="none" stroke="#b77436" stroke-width="4" stroke-linejoin="round"/><rect x="88" y="62" width="24" height="28" rx="11" fill="#3b1f0b"/><rect x="58" y="62" width="14" height="10" rx="2" fill="#3b1f0b"/><rect x="128" y="62" width="14" height="10" rx="2" fill="#3b1f0b"/></svg>`);
ICONS['@logo'] = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><radialGradient id="g" cx=".5" cy=".46" r=".5"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#ffc94d" stop-opacity=".45"/><stop offset="1" stop-color="#ffb627" stop-opacity="0"/></radialGradient><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#efd9ad"/></linearGradient><linearGradient id="cv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f7ff0"/><stop offset="1" stop-color="#1f3d9c"/></linearGradient><linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6955a"/><stop offset="1" stop-color="#a9401a"/></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6b0"/><stop offset=".55" stop-color="#ffb21f"/><stop offset="1" stop-color="#ff6a13"/></linearGradient></defs><circle cx="100" cy="96" r="96" fill="url(#g)"/><ellipse cx="100" cy="170" rx="74" ry="8" fill="#000" opacity=".15"/><path d="M16 96Q60 80 100 98Q140 80 184 96L184 162Q140 148 100 168Q60 148 16 162Z" fill="url(#cv)"/><path d="M24 90Q64 76 98 96L98 160Q64 142 24 154Z" fill="url(#pg)"/><path d="M176 90Q136 76 102 96L102 160Q136 142 176 154Z" fill="url(#pg)"/><path d="M38 104Q64 96 88 108M38 117Q64 109 88 121M38 130Q64 122 88 134M162 104Q136 96 112 108M162 117Q136 109 112 121M162 130Q136 122 112 134" stroke="#d6bf91" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="102" cy="100" rx="44" ry="6" fill="#7a4a1c" opacity=".25"/><path d="M56 70Q58 100 100 102Q136 100 148 74L164 62Q142 68 128 66Q98 60 56 70Z" fill="url(#cl)"/><path d="M56 70Q98 60 128 66Q142 68 164 62" stroke="#ffc896" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="80" cy="84" r="3.5" fill="#ffd9a6"/><circle cx="96" cy="88" r="3.5" fill="#ffd9a6"/><circle cx="112" cy="86" r="3.5" fill="#ffd9a6"/><circle cx="160" cy="42" r="28" fill="#ffd36b" opacity=".35"/><path d="M160 14C176 34 178 52 161 62C144 52 145 34 160 14Z" fill="url(#fl)"/><path d="M161 34C168 45 168 54 161 59C154 54 154 45 161 34Z" fill="#fffbe2"/></svg>`);
ICONS['@statue'] = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 200"><defs><linearGradient id="a" x1="0" x2="1"><stop offset="0" stop-color="#b8860b"/><stop offset=".45" stop-color="#ffe27a"/><stop offset="1" stop-color="#a87406"/></linearGradient></defs><rect x="14" y="176" width="72" height="20" rx="4" fill="#8a6a2a"/><path d="M30 176L34 64Q50 54 66 64L70 176Z" fill="url(#a)"/><path d="M34 70L18 120L26 122L38 86M66 70L82 120L74 122L62 86" fill="url(#a)"/><circle cx="50" cy="40" r="18" fill="url(#a)"/><path d="M34 30Q50 8 66 30Z" fill="#c99a1a"/></svg>`);
const ORDER = ['creation','eden','noah','babel','abraham','rebekah','jacob','joseph','moses','bush','redsea','manna','tencommands','spies','donkey','jericho','gideon','ruth','samuel','david','jonathan','abigail','solomon','widow','carmel','oiljars','naaman','jonah','josiah','jeremiah','vegetables','furnace','daniel','esther','nehemiah','jesusborn','boyjesus','baptism','storm','jairus','feeding','walkwater','samaritan','marymartha','lostsheep','lostson','lazarus','lepers','children','zacchaeus','coins','feet','risen','pentecost','ethiopian','tabitha','rhoda','timothy','shipwreck','paradise'];
const STORIES = (window.STORIES || []).slice().sort((x, y) => (ORDER.indexOf(x.id) + 1 || 99) - (ORDER.indexOf(y.id) + 1 || 99));
const byId = {};
STORIES.forEach((s, i) => { s.n = i + 1; byId[s.id] = s; });
const PARTS = [
  { id: 'beginning', name: 'In the beginning', icon: '🌍', note: 'Genesis' },
  { id: 'people', name: '{G}’s people', icon: '⛺', note: 'Genesis to Ruth' },
  { id: 'kings', name: 'Kings and prophets', icon: '👑', note: 'Samuel to Nehemiah' },
  { id: 'jesus', name: 'Jesus, {G}’s Son', icon: '🕊️', note: 'Matthew to John' },
  { id: 'church', name: 'The good news spreads', icon: '🔥', note: 'Acts to Revelation' }
];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = e => String(e).replace(/️/g, '');
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickOne = a => a[Math.floor(Math.random() * a.length)];
function ic(e, cls = '') {
  const src = ICONS[norm(e)];
  return src ? `<img class="ic ${cls}" src="${src}" alt="" draggable="false">` : `<span class="ice ${cls}" aria-hidden="true">${esc(e)}</span>`;
}

/* ================= saved settings & progress ================= */
const KEY = 'littlelamp-v1';
let st = { mode: 'kids', name: 'God', read: false, rate: 'normal', sound: true, fs: 1, done: {}, quiz: {}, kid: null };
try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
try { const hd = window.claude?.hot?.data; if (hd && hd.done) Object.assign(st, hd); } catch (e) {}
try { window.claude?.hot?.snapshot?.(() => st); } catch (e) {}
st.name = 'God';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const tok = s => String(s ?? '').replace(/\{G\}/g, st.name);
const T = s => esc(tok(s));
const doneCount = () => STORIES.filter(s => st.done[s.id]).length;
const nextStory = () => STORIES.find(s => !st.done[s.id]) || STORIES[0];
function applyFs() { document.documentElement.style.setProperty('--fs', st.fs); }
applyFs();

/* ================= sound ================= */
let AC = null;
function snd(type) {
  if (!st.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    const seq = { tap: [[700, .05]], page: [[520, .05], [660, .05]], good: [[784, .08], [1047, .14]], bad: [[260, .1], [220, .14]], win: [[523, .1], [659, .1], [784, .1], [1047, .3]], pop: [[900, .04]] }[type] || [[600, .05]];
    let t = AC.currentTime;
    for (const [f, d] of seq) {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type === 'bad' ? 'triangle' : 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(.16, t + .012);
      g.gain.exponentialRampToValueAtTime(.0001, t + d + .1);
      o.connect(g); g.connect(AC.destination);
      o.start(t); o.stop(t + d + .12);
      t += d * .95;
    }
  } catch (e) {}
}

/* ================= read aloud ================= */
/* Recorded narration (warm female voice) lives in audio/<id>.mp3; AUDIO_INDEX gives each page's start/end.
   If a recording is missing, the device's own voice reads instead, choosing a female voice where possible. */
const AIDX = window.AUDIO_INDEX || {};
const TTS = 'speechSynthesis' in window;
let voice = null;
const FEMALE = /veena|heera|neerja|isha|kajal|samantha|karen|moira|tessa|fiona|victoria|serena|kate|libby|sonia|aria|jenny|zira|susan|female|woman/i;
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
    voice = vs.find(v => /en[-_]IN/i.test(v.lang) && FEMALE.test(v.name)) || vs.find(v => FEMALE.test(v.name) && /natural|enhanced|premium/i.test(v.name)) || vs.find(v => FEMALE.test(v.name)) || vs.find(v => /Google UK English Female|Google US English/i.test(v.name)) || vs[0] || null;
  } catch (e) {}
}
if (TTS) { pickVoice(); try { speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {} }
const player = new Audio(); player.preload = 'auto';
let segEnd = 0, segDone = null, segWords = [], segStart = 0, raf = 0;
function stopWords() { cancelAnimationFrame(raf); segWords.forEach(w => w.el.classList.remove('on')); segWords = []; }
function hush() {
  try { if (TTS) speechSynthesis.cancel(); } catch (e) {}
  try { player.pause(); } catch (e) {}
  segDone = null; stopWords();
}
function wordsHTML(text) {
  let pos = 0;
  return text.split(/(\s+)/).map(part => {
    const s = pos; pos += part.length;
    return /^\s+$/.test(part) || !part ? part : `<span class="w" data-s="${s}" data-e="${pos}">${esc(part)}</span>`;
  }).join('');
}
function tick() {
  const t = player.currentTime;
  if (t >= segEnd - .02) { const f = segDone; player.pause(); stopWords(); segDone = null; f && f(); return; }
  for (const w of segWords) w.el.classList.toggle('on', t >= w.a && t < w.b);
  raf = requestAnimationFrame(tick);
}
/* play recorded segment k of a story; falls back to the device voice */
function narrate(id, k, text, el, onend) {
  hush();
  const seg = AIDX[id] && AIDX[id][k];
  if (seg) {
    try {
      const src = 'audio/' + id + '.mp3';
      if (!player.src.endsWith(src)) player.src = src;
      const go = () => {
        player.currentTime = seg[0]; segEnd = seg[1]; segDone = onend || null;
        if (el) { /* spread words across the clip by length */
          const ws = $$('.w', el), total = ws.reduce((n, w) => n + w.textContent.length + 1, 0); let acc = 0; const dur = seg[1] - seg[0];
          segWords = ws.map(w => { const a = seg[0] + dur * acc / total; acc += w.textContent.length + 1; return { el: w, a, b: seg[0] + dur * acc / total }; });
        }
        const pr = player.play();
        if (pr && pr.catch) pr.catch(() => { stopWords(); speak(text, el, onend); });
        raf = requestAnimationFrame(tick);
      };
      if (player.readyState >= 1) go(); else { player.addEventListener('loadedmetadata', go, { once: true }); player.addEventListener('error', () => speak(text, el, onend), { once: true }); player.load(); }
      return true;
    } catch (e) {}
  }
  return speak(text, el, onend);
}
function speak(text, el, onend) {
  if (!TTS) { toast('Read-aloud is not available on this device'); return false; }
  try { speechSynthesis.cancel(); } catch (e) {}
  try {
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice ? voice.lang : 'en-IN';
    u.rate = st.rate === 'slow' ? .8 : .92;
    u.pitch = 1.12;
    const ws = el ? $$('.w', el) : [];
    u.onboundary = e => { if (e.name && e.name !== 'word') return; ws.forEach(w => w.classList.toggle('on', +w.dataset.s <= e.charIndex && e.charIndex < +w.dataset.e)); };
    u.onend = u.onerror = () => { ws.forEach(w => w.classList.remove('on')); onend && onend(); };
    speechSynthesis.speak(u);
    return true;
  } catch (e) { return false; }
}
player.playbackRate = 1;

/* ================= cheering for the little reader ================= */
const PRAISE = {
  boy: ['Good job, little champ!', 'Super, my brave boy!', 'Well done, little hero!', 'Wow, you are so clever, buddy!', 'Hooray! High five, champ!'],
  girl: ['Good job, cutie girl!', 'Well done, my pretty princess!', 'Wonderful, sweetheart!', 'You are so clever, little sunshine!', 'Hooray! Well done, darling!'],
  any: ['Good job, little star!', 'Wonderful, sweetheart!', 'Well done, superstar!', 'Yay! You did it!', 'Hooray! Well done!']
};
const GODLINE = ['God is so happy with you!', 'God says even young ones can be a fine example!', 'Like young David, you are brave and strong!', 'God loves a heart like yours!', 'Keep shining like a little lamp for God!'];
function praise(kind) {
  const g = st.kid && st.kid.g ? st.kid.g : 'any', list = PRAISE[g], i = Math.floor(Math.random() * list.length);
  const nm = st.kid && st.kid.name ? st.kid.name : '';
  const text = nm ? list[i].replace(/!$/, `, ${nm}!`) : list[i];
  const j = Math.floor(Math.random() * GODLINE.length);
  return { text, god: GODLINE[j], say: () => {
    const sk = 'praise-' + g, segA = AIDX[sk] && AIDX[sk][i], segB = AIDX.praise_god && AIDX.praise_god[j];
    if (!st.sound) return;
    if (kind === 'short' || !segB) narrate(sk, i, list[i], null);
    else narrate(sk, i, list[i], null, () => setTimeout(() => narrate('praise_god', j, GODLINE[j], null), 150));
  } };
}
function cheer(host) { /* small floating praise bubble */
  const p = praise('short'); p.say();
  const b = document.createElement('div'); b.className = 'cheer'; b.textContent = p.text;
  (host || document.body).appendChild(b); setTimeout(() => b.remove(), 1900);
}
function toast(msg) {
  $$('.toast').forEach(t => t.remove());
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2400);
}
function confetti() {
  const c = document.createElement('div'); c.className = 'confetti';
  const cols = ['#ffb627', '#ff6b5b', '#2bc48a', '#3a8bff', '#ff8fd8', '#ffe066'];
  c.innerHTML = Array.from({ length: 70 }, () => `<i style="left:${Math.random() * 100}%;background:${pickOne(cols)};--dx:${(Math.random() * 160 - 80).toFixed(0)}px;--r:${(Math.random() * 720).toFixed(0)}deg;animation-duration:${(1.8 + Math.random() * 1.6).toFixed(2)}s;animation-delay:${(Math.random() * .4).toFixed(2)}s"></i>`).join('');
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 4200);
}
const SVG = {
  prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  speak: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>'
};

/* ================= scene painter ================= */
const CL = dark => `<div class="ly ly-clouds ${dark ? 'dark' : ''}"><i style="top:8%;width:110px;animation-duration:60s;animation-delay:-12s"></i><i style="top:20%;width:70px;animation-duration:80s;animation-delay:-50s"></i><i style="top:13%;width:90px;animation-duration:95s;animation-delay:-75s;opacity:.8"></i></div>`;
const LY = {
  stars: '<i class="ly ly-stars"></i>', rays: '<i class="ly ly-rays"></i>', glow: '<i class="ly ly-glow"></i>',
  sun: '<i class="ly ly-sun"></i>', moon: '<i class="ly ly-moon"></i>', clouds: CL(false), dclouds: CL(true),
  hills: '<i class="ly ly-hills"></i>', dhills: '<i class="ly ly-hills" style="--h1:#1c3560;--h2:#142a4f"></i>',
  bhills: '<i class="ly ly-hills" style="--h1:#d7b277;--h2:#c09456"></i>',
  grass: '<i class="ly ly-grass"></i>', dgrass: '<i class="ly ly-grass" style="--g1:#1f4a3a;--g2:#163a2d"></i>',
  dunes: '<i class="ly ly-dunes"></i>', sand: '<i class="ly ly-sand"></i>', wheat: '<i class="ly ly-wheat"></i>',
  sea: '<i class="ly ly-sea"></i>', hsea: '<i class="ly ly-sea" style="--sea:58%"></i>', lsea: '<i class="ly ly-sea" style="--sea:24%"></i>',
  dsea: '<i class="ly ly-sea dark" style="--sea:46%"></i>', fsea: '<i class="ly ly-sea" style="--sea:64%;--s1:#4d86b5;--s2:#25507d"></i>',
  river: '<i class="ly ly-river"></i>', rain: '<i class="ly ly-rain"></i>', bubbles: '<i class="ly ly-bubbles"></i>',
  rainbow: '<i class="ly ly-rainbow"></i>', mist: '<i class="ly ly-mist"></i>',
  pillars: '<i class="ly ly-pillars"></i>', tpillars: '<i class="ly ly-pillars" style="--pc:rgba(150,110,60,.22)"></i>',
  pfloor: '<i class="ly ly-floor" style="--f1:#c98a3c;--f2:#8e5a22"></i>', tfloor: '<i class="ly ly-floor"></i>',
  city: '<i class="ly ly-city"></i>', mud: '<i class="ly ly-mud"></i>', ncity: '<i class="ly ly-city" style="--cc:#2a3a6a;--cc2:#223159"></i>'
};
const BG = {
  space: ['#05071f', '#1b1450', 'stars'],
  deep: ['#04081c', '#0f2c48', 'stars dsea'],
  light: ['#241a5e', '#ffd98a', 'glow rays'],
  sky: ['#4fb0ff', '#d6f0ff', 'sun clouds sea'],
  seaday: ['#62bfff', '#e2f5ff', 'sun clouds sea'],
  garden: ['#79c6ff', '#e9fbff', 'sun clouds hills grass'],
  eden: ['#8fd8ff', '#f1fff2', 'sun clouds hills grass mist'],
  dawn: ['#ff9f7f', '#ffe4a8', 'sun clouds hills grass'],
  dusk: ['#3c3f86', '#ff9e6e', 'dhills dgrass'],
  night: ['#0a1540', '#2b3f80', 'stars moon dhills'],
  nightfield: ['#0a1540', '#2b3f80', 'stars moon dhills dgrass'],
  rain: ['#4b6584', '#9fb3c8', 'dclouds hills grass rain'],
  flood: ['#516b86', '#a7bacb', 'dclouds fsea rain'],
  storm: ['#1d2838', '#4a5d70', 'dclouds dsea rain'],
  rainbow: ['#7cc8ff', '#eefbff', 'clouds rainbow hills grass'],
  desert: ['#ffc98a', '#fff0d2', 'sun dunes sand'],
  camp: ['#ffb98a', '#ffeccc', 'sun bhills sand'],
  river: ['#8fd3ff', '#eefaff', 'sun clouds hills grass river'],
  field: ['#8fd0ff', '#fff2d2', 'sun clouds wheat'],
  city: ['#ffc98f', '#fff1dc', 'sun city sand'],
  nightcity: ['#0a1540', '#33477f', 'stars moon ncity sand'],
  palace: ['#6b2c2c', '#e0a458', 'pillars pfloor'],
  temple: ['#d8c39b', '#f7efdc', 'tpillars tfloor'],
  under: ['#08305a', '#1b78b0', 'bubbles'],
  pit: ['#1e140d', '#7a5432', 'mud'],
  lake: ['#79c3ff', '#e6f6ff', 'sun clouds hills sea'],
  hills: ['#86ceff', '#f4fbff', 'sun clouds bhills sand']
};
function bgHTML(name) {
  const b = BG[name] || BG.garden;
  return `<div class="bgx" style="background:linear-gradient(180deg,${b[0]},${b[1]})">${b[2].split(' ').map(k => LY[k] || '').join('')}</div>`;
}
function itemHTML(it, extra = '') {
  const [e, x, y, size = 1, anim = 'float', delay = 0] = it;
  return `<div class="it ${extra}" style="left:${x}%;top:${y}%"><span class="in a-${anim}" style="font-size:calc(var(--u)*${size});animation-delay:${delay}s">${ic(e)}</span></div>`;
}
function sceneHTML(sc) { return bgHTML(sc.bg) + (sc.it || []).map(i => itemHTML(i)).join(''); }
const stageObs = new ResizeObserver(es => { for (const en of es) { const r = en.contentRect; const u = Math.max(44, Math.min(150, Math.min(r.width, r.height) * .21)); en.target.style.setProperty('--u', u + 'px'); } });
function tapItems(root) {
  root.addEventListener('click', e => {
    const it = e.target.closest('.it'); if (!it) return;
    it.classList.remove('tap'); void it.offsetWidth; it.classList.add('tap'); snd('pop');
    setTimeout(() => it.classList.remove('tap'), 520);
  });
}

/* ================= routing ================= */
const app = $('#app'), layer = $('#layer');
let pushed = 0;
function go(h) { if (location.hash.slice(1) === h) route(); else { pushed++; location.hash = h; } }
function closeAll() { hush(); if (pushed > 0) { pushed--; history.back(); } else { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} route(); } }
function route() {
  hush();
  const h = decodeURIComponent(location.hash.slice(1));
  const m = h.match(/^([a-z0-9]+?)(-study)?$/);
  layer.innerHTML = '';
  document.body.style.overflow = '';
  renderHome();
  if (m && byId[m[1]]) { document.body.style.overflow = 'hidden'; m[2] ? openStudy(byId[m[1]]) : openStory(byId[m[1]]); }
}
window.addEventListener('hashchange', route);

/* ================= home ================= */
function renderHome() {
  const nx = nextStory(), kids = st.mode === 'kids', dc = doneCount();
  let html = `<header class="top"><div class="brand">${ic('@logo')}<div><b>Little Lamp</b><small>Bible Adventures</small></div></div>
  <button class="iconbtn glass" id="bStk" aria-label="My sticker book">${ic('⭐')}${dc ? `<span class="badge">${dc}</span>` : ''}</button>
  <button class="iconbtn glass" id="bSet" aria-label="Settings">${ic('⚙️')}</button></header>
  <div class="modes glass" role="group" aria-label="Who is reading?">
   <button id="mK" aria-pressed="${kids}">${ic('🧒🏾')}Little Explorers</button>
   <button id="mS" aria-pressed="${!kids}">${ic('📖')}Deeper Study</button></div>
  <section class="hero glass"><div class="big">${ic(nx.icon)}</div><div>
   <div class="kicker">${st.kid && st.kid.name ? `Hello, ${esc(st.kid.name)}! ` : ''}${dc === 0 ? 'Start your journey' : dc === STORIES.length ? 'You finished every story! Read again' : `Next adventure · Story ${nx.n} of ${STORIES.length}`}</div>
   <h2>${T(nx.title)}</h2><p>${T(kids ? nx.blurb : nx.ref + ' · ' + nx.blurb)}</p>
   <button class="btn" data-open="${nx.id}">${ic(kids ? '▶️' : '📖')}${kids ? (st.done[nx.id] ? 'Read again' : 'Start story') : 'Open study'}</button></div></section>
  <div class="together glass">${ic('🤗')}<div>${kids
    ? '<b>Read it together.</b> Amma, Appa, Chitti, Chithappa, Athai, Mama, big brother or sister: anyone can read along, or tap the speaker to hear the story.'
    : '<b>For grown-ups.</b> Each story has the full account, Bible references, ways to live it today, and questions to talk over with a child.'}</div></div>`;
  for (const p of PARTS) {
    const list = STORIES.filter(s => s.part === p.id);
    if (!list.length) continue;
    html += `<div class="part">${ic(p.icon)}${T(p.name)}<span>${esc(p.note)}</span></div><div class="journey"><svg class="road" aria-hidden="true"></svg>` +
      list.map((s, i) => `<button class="stop ${i % 2 ? 'r' : ''} ${s === nx && dc < STORIES.length ? 'next' : ''}" data-open="${s.id}" aria-label="Story ${s.n}: ${T(s.title)}${st.done[s.id] ? ', finished' : ''}">
        <span class="orb">${s === nx && dc < STORIES.length ? `<span class="lampmark">${ic('@logo')}</span>` : ''}<span class="num">${s.n}</span>${ic(s.icon)}${st.done[s.id] ? `<span class="done">${ic('✅')}</span>` : ''}</span>
        <span class="lbl glass"><b>${T(s.title)}</b><small>${esc(s.ref)}</small></span></button>`).join('') + '</div>';
  }
  html += `<p class="foot">${ic('@logo')} “Your word is a lamp to my foot.” Psalm 119:105</p>`;
  app.innerHTML = html;
  drawRoads();
}
function drawRoads() {
  $$('.journey', app).forEach(j => {
    const svg = $('svg', j), jr = j.getBoundingClientRect();
    const pts = $$('.orb', j).map(o => { const r = o.getBoundingClientRect(); return [r.left - jr.left + r.width / 2, r.top - jr.top + r.height / 2]; });
    if (pts.length < 2) { svg.innerHTML = ''; return; }
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const my = (y0 + y1) / 2; d += ` C${x0},${my} ${x1},${my} ${x1},${y1}`; }
    svg.innerHTML = `<path d="${d}" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="16" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffb627" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>`;
  });
}
const homeObs = new ResizeObserver(() => drawRoads());
homeObs.observe(app);
app.addEventListener('click', e => {
  const o = e.target.closest('[data-open]');
  if (o) { snd('tap'); go(st.mode === 'kids' ? o.dataset.open : o.dataset.open + '-study'); return; }
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'mK' || b.id === 'mS') { st.mode = b.id === 'mK' ? 'kids' : 'study'; save(); snd('tap'); renderHome(); }
  if (b.id === 'bSet') openSettings();
  if (b.id === 'bStk') openStickers();
});

/* ================= kids story reader ================= */
function openStory(s) {
  let i = 0, auto = st.read;
  layer.innerHTML = `<section class="screen" role="dialog" aria-label="${T(s.title)}"><div class="stage" id="stg"></div>
   <div class="panel"><div class="inner"><p class="stext" id="stx" aria-live="polite"></p>
   <div class="ctrls"><button class="round" id="pv" aria-label="Previous page">${SVG.prev}</button>
   <button class="round speak" id="sp" aria-pressed="${auto}" aria-label="Read to me">${SVG.speak}</button>
   <div class="dots">${s.scenes.map(() => '<i></i>').join('')}</div>
   <button class="round go" id="nx" aria-label="Next page">${SVG.next}</button></div></div></div></section>`;
  const stg = $('#stg'), stx = $('#stx');
  stageObs.observe(stg); tapItems(stg);
  function show() {
    const sc = s.scenes[i], text = tok(sc.t);
    stg.innerHTML = `<div class="sbar"><button class="iconbtn" id="cx" aria-label="Close story">${SVG.close}</button><div class="ttl">${T(s.title)}</div><span class="pg">${i + 1} / ${s.scenes.length}</span></div>` + sceneHTML(sc);
    stx.innerHTML = wordsHTML(text);
    $$('.dots i', layer).forEach((d, k) => d.classList.toggle('on', k === i));
    $('#pv').disabled = i === 0;
    $('#cx').onclick = closeAll;
    if (auto) setTimeout(() => narrate(s.id, i, text, stx, () => { if (auto && i < s.scenes.length - 1 && document.body.contains(stx) && stx.dataset.i == i) { i++; show(); } }), 350);
    else hush();
    stx.dataset.i = i;
  }
  function next() { snd('page'); if (i < s.scenes.length - 1) { i++; show(); } else { hush(); activities(s); } }
  function prev() { if (i > 0) { snd('page'); i--; show(); } }
  $('#nx').onclick = next; $('#pv').onclick = prev;
  $('#sp').onclick = () => { auto = !auto; $('#sp').setAttribute('aria-pressed', auto); if (auto) { const t = tok(s.scenes[i].t); narrate(s.id, i, t, stx, () => { if (auto && i < s.scenes.length - 1 && stx.dataset.i == i) { i++; show(); } }); } else hush(); };
  let sx = null;
  stg.addEventListener('pointerdown', e => { sx = e.clientX; });
  stg.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 60) dx < 0 ? next() : prev(); });
  layer.onkeydown = null;
  keyHandler = e => { if (e.key === 'ArrowRight') next(); else if (e.key === 'ArrowLeft') prev(); };
  show();
}
let keyHandler = null;
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('.sheetwrap')) { $('.sheetwrap').remove(); return; } if (layer.innerHTML) closeAll(); return; }
  if (keyHandler && $('#stx')) keyHandler(e);
});

/* ================= activity flow: game → quiz → lesson ================= */
function actScreen(s, stepName, title) {
  hush(); keyHandler = null;
  const bg = s.game.bg || s.scenes[s.scenes.length - 1].bg;
  const steps = [['story', 'Story'], ['game', 'Game'], ['quiz', 'Quiz'], ['lesson', 'Lesson']];
  const idx = steps.findIndex(x => x[0] === stepName);
  layer.innerHTML = `<section class="screen" role="dialog" aria-label="${T(s.title)}"><div class="stage" id="stg">${bgHTML(bg)}
   <div class="sbar"><button class="iconbtn" id="cx" aria-label="Close">${SVG.close}</button><div class="ttl">${esc(title)}</div></div>
   <div class="act" id="act"><div class="steps">${steps.map((x, k) => `<span class="${k < idx ? 'ok' : k === idx ? 'on' : ''}">${k < idx ? '✓ ' : ''}${x[1]}</span>`).join('')}</div><div id="host"></div></div></div></section>`;
  $('#cx').onclick = closeAll;
  stageObs.observe($('#stg'));
  return $('#host');
}
function activities(s) {
  const host = actScreen(s, 'game', 'Well done!');
  host.innerHTML = `<div class="card glass win" style="text-align:center"><div class="bigic">${ic(s.icon)}</div><h2 style="color:var(--ink);text-shadow:none">The end of the story!</h2>
   <p class="sub" style="text-shadow:none;color:var(--soft)">Now play, answer, and win your sticker.</p></div>
   <div class="endopts"><button class="btn" id="g1">${ic('🎮')}Play: ${T(s.game.name)}</button>
   <button class="btn alt" id="g4">${ic('🧩')}Bonus: Picture Puzzle</button>
   <button class="btn alt" id="g2">${ic('❓')}Skip to the quiz</button>
   <button class="btn alt" id="g3">${ic('🔁')}Read the story again</button></div>`;
  $('#g1').onclick = () => playGame(s);
  $('#g2').onclick = () => quiz(s);
  $('#g3').onclick = () => openStory(s);
  $('#g4').onclick = () => playPuzzle(s);
}
function winCard(host, icon, title, msg, label, fn, stars, extra) {
  snd('win'); confetti();
  const pr = praise('long'); setTimeout(pr.say, 500);
  host.innerHTML = `<div class="card glass win"><div class="bigic">${ic(icon)}</div>${stars ? `<div class="stars" aria-label="${stars} of 3 stars">${[1, 2, 3].map(k => `<span class="${k <= stars ? 'on' : ''}" style="animation-delay:${.3 + k * .25}s">${ic('⭐')}</span>`).join('')}</div>` : ''}<h2 style="color:var(--ink);text-shadow:none">${esc(pr.text)}</h2><p class="godline">${ic('@logo')}${esc(pr.god)}</p><p style="color:var(--ink);text-shadow:none"><b>${esc(title)}</b> ${T(msg)}</p>
   <button class="btn bigbtn" id="wn">${esc(label)}</button>${extra ? `<button class="btn alt bigbtn" id="wx" style="margin-top:10px">${extra[0]}</button>` : ''}</div>`;
  $('#wn', host).onclick = fn;
  if (extra) $('#wx', host).onclick = extra[1];
}
/* every game counts slips, to give 1 to 3 stars */
let misses = 0;
const miss = () => { misses++; buzz(40); };
const starsNow = () => misses === 0 ? 3 : misses <= 2 ? 2 : 1;
function buzz(ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} }
function burst(el) { /* sparkles fly out of whatever the child got right */
  try {
    const r = el.getBoundingClientRect(), b = document.createElement('div'); b.className = 'burst';
    b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = (r.top + r.height / 2) + 'px';
    b.innerHTML = Array.from({ length: 8 }, (_, k) => `<i style="--a:${k * 45}deg">${k % 2 ? '✨' : '⭐'}</i>`).join('');
    document.body.appendChild(b); setTimeout(() => b.remove(), 800); buzz(12);
  } catch (e) {}
}
function playGame(s) {
  const host = actScreen(s, 'game', s.game.name);
  const g = s.game; misses = 0;
  const done = () => winCard(host, g.winIcon || s.icon, '', g.end || 'Great playing!', 'Next: Quiz', () => quiz(s), starsNow(), [ic('🧩') + 'Bonus: Picture Puzzle', () => playPuzzle(s)]);
  (GAMES[g.type] || GAMES.pick)(g, host, done);
}
function playPuzzle(s) {
  const host = actScreen(s, 'game', 'Picture Puzzle'); misses = 0;
  const busy = s.scenes.reduce((m, x) => ((x.it || []).length >= (m.it || []).length ? x : m), s.scenes[0]);
  const last = busy;
  GAMES.puzzle({ scene: last, prompt: 'Picture puzzle! Tap two pieces to swap them and fix the picture.' }, host,
    () => winCard(host, '🧩', 'Puzzle done!', tok(last.t.split(/(?<=[.!?])\s/)[0]), 'Next: Quiz', () => quiz(s), starsNow()));
}

/* ---------------- quiz ---------------- */
function quiz(s) {
  const host = actScreen(s, 'quiz', 'Quiz time');
  let q = 0, score = 0;
  function show() {
    const [qt, opts, ans] = s.quiz[q];
    host.innerHTML = `<div class="card glass"><div class="sub">Question ${q + 1} of ${s.quiz.length}</div><h3>${T(qt)}</h3></div>
     <div class="choice">${opts.map((o, k) => `<button class="btn alt" data-k="${k}">${T(o)}</button>`).join('')}</div>`;
    $$('.choice .btn', host).forEach(b => b.onclick = () => {
      if (host.dataset.lock) return; host.dataset.lock = 1;
      const k = +b.dataset.k;
      if (k === ans) { score++; b.classList.add('ok'); snd('good'); cheer(host); }
      else { b.classList.add('no'); snd('bad'); $$('.choice .btn', host)[ans].classList.add('ok'); }
      setTimeout(() => { delete host.dataset.lock; q++; q < s.quiz.length ? show() : end(); }, k === ans ? 1500 : 1700);
    });
  }
  function end() {
    st.quiz[s.id] = Math.max(st.quiz[s.id] || 0, score); save();
    const stars = '⭐'.repeat(score) + '☆'.repeat(s.quiz.length - score);
    winCard(host, score === s.quiz.length ? '🏆' : '🌟', `${score} of ${s.quiz.length} right!`, `${stars}  ${score === s.quiz.length ? 'You remembered everything!' : 'Good try! Every story helps us learn.'}`, 'Next: Lesson', () => lesson(s));
  }
  show();
}

/* ---------------- lesson & sticker ---------------- */
function lessonHTML(s) {
  return `<div class="lesson glass"><span class="lamp">${ic('@logo')}</span><h3>What I learned about {G}</h3><p class="big">${T(s.lesson)}</p>
   <div class="verse"><q>${T(s.verse[0])}</q><cite>${esc(s.verse[1])}</cite></div>
   <div class="tryit">${ic('🌱')}<div><small class="sub">Try this today</small><br>${T(s.try)}</div></div></div>`.replace('{G}', esc(st.name));
}
function lesson(s) {
  const host = actScreen(s, 'lesson', 'Lesson');
  host.innerHTML = clipHTML(s) + lessonHTML(s) + `<div class="endopts" style="margin-top:14px"><button class="btn bigbtn" id="lr">${ic('🔊')}Read it to me</button><button class="btn coral bigbtn" id="gs">${ic('🎁')}Get my sticker!</button></div>`;
  bindClip(host, s);
  $('#lr').onclick = () => narrate(s.id, s.scenes.length, `What I learned about God. ${tok(s.lesson)} ${tok(s.verse[0])} ${s.verse[1].replace(/:/g, ' verse ')}. Try this today: ${tok(s.try)}`, null);
  $('#gs').onclick = () => sticker(s);
}
function sticker(s) {
  hush();
  const first = !st.done[s.id];
  st.done[s.id] = 1; save();
  const host = $('#host');
  const nx = STORIES[s.n] || null;
  snd('win'); confetti();
  const pr = praise('long'); setTimeout(pr.say, 400);
  host.innerHTML = `<div class="card glass win"><div class="bigic">${ic(s.sticker || s.icon)}</div><h2 style="color:var(--ink);text-shadow:none">${first ? 'New sticker!' : 'Sticker collected!'}</h2><p class="godline">${ic('🌟')}${esc(pr.text)} ${esc(pr.god)}</p>
   <p style="color:var(--ink);text-shadow:none">“${T(s.title)}” is in your sticker book. You have ${doneCount()} of ${STORIES.length}.</p>
   <div class="endopts">${nx ? `<button class="btn bigbtn" id="nn">${ic('▶️')}Next story: ${T(nx.title)}</button>` : ''}<button class="btn alt bigbtn" id="hm">${ic('🏠')}Back to the journey</button></div></div>`;
  if (nx) $('#nn').onclick = () => { location.replace('#' + nx.id); };
  $('#hm').onclick = closeAll;
}

/* ================= grown-ups study ================= */
function openStudy(s) {
  const d = s.study;
  layer.innerHTML = `<section class="study" role="dialog" aria-label="${T(s.title)}"><div class="banner" id="stg">${sceneHTML(s.scenes[s.cover ?? s.scenes.length - 1])}
   <div class="sbar"><button class="iconbtn" id="cx" aria-label="Close">${SVG.close}</button><div class="ttl"></div><button class="iconbtn" id="sp2" aria-label="Read aloud">${SVG.speak}</button></div></div>
   <article><div class="head"><div class="ref">Story ${s.n} · ${esc(s.ref)}</div><h1>${T(s.title)}</h1>
   <div class="acts"><button class="btn" id="kid">${ic('🧒🏾')}Picture story</button><button class="btn alt" id="qz">${ic('❓')}Quiz</button><button class="btn alt" id="gm">${ic('🎮')}Game</button></div></div>
   ${clipHTML(s)}
   <h2>${ic('📖')}The account</h2><div class="prose" id="prose">${d.p.map(p => `<p>${T(p)}</p>`).join('')}</div>
   <div class="verse"><q>${T(s.verse[0])}</q><cite>${esc(s.verse[1])}</cite></div>
   <h2>${ic('🌱')}For daily life</h2><ul>${d.life.map(l => `<li><b>${T(l[0])}.</b> ${T(l[1])}</li>`).join('')}</ul>
   <h2>${ic('💭')}Reflect</h2><ol class="refl">${d.reflect.map(r => `<li>${T(r)}</li>`).join('')}</ol>
   <h2>${ic('🤝')}Read it together</h2><p class="sub" style="margin-top:-4px">For any grown-up reading with a child: Amma, Appa, Chitti, Chithappa, Athai, Mama, or an older brother or sister.</p>
   <ul>${d.together.map(r => `<li>${T(r)}</li>`).join('')}</ul>
   <div class="readwith">${ic('🧒🏾')}<div><b>Show the little one the picture story.</b><br><span class="sub">${s.scenes.length} animated pages, a game, a quiz and a sticker.</span></div></div>
   <h2>${ic('💡')}The lesson</h2><p style="font-size:calc(18px*var(--fs));font-weight:700">${T(s.lesson)}</p>
   <button class="btn coral" id="fin" style="margin-top:10px">${ic(st.done[s.id] ? '✅' : '🎁')}${st.done[s.id] ? 'Finished · read again anytime' : 'I finished this study'}</button>
   <p class="note">The Bible thought is a short, simple wording. Read the full account in your own Bible: ${esc(s.ref)}.</p></article></section>`;
  stageObs.observe($('#stg')); tapItems($('#stg'));
  $('#cx').onclick = closeAll; bindClip(layer, s);
  $('#kid').onclick = () => location.replace('#' + s.id);
  $('#qz').onclick = () => quiz(s);
  $('#gm').onclick = () => playGame(s);
  let on = false;
  $('#sp2').onclick = () => { on = !on; if (on) speak(d.p.map(tok).join(' '), null, () => { on = false; }); else hush(); };
  $('#fin').onclick = () => { st.done[s.id] = 1; save(); snd('win'); confetti(); toast(`Sticker added: ${tok(s.title)}`); $('#fin').innerHTML = ic('✅') + 'Finished · read again anytime'; };
}

/* ================= sheets ================= */
function sheet(html) {
  $$('.sheetwrap').forEach(x => x.remove());
  const w = document.createElement('div'); w.className = 'sheetwrap';
  w.innerHTML = `<div class="sheet" role="dialog"><div class="grab"></div>${html}<div style="margin-top:16px"><button class="btn alt" id="shx" style="width:100%">Done</button></div></div>`;
  document.body.appendChild(w);
  w.addEventListener('click', e => { if (e.target === w || e.target.id === 'shx') { w.remove(); renderHome(); } });
  return w;
}
function seg(id, opts, cur) { return `<div class="seg" id="${id}">${opts.map(o => `<button data-v="${o[0]}" aria-pressed="${String(o[0]) === String(cur)}" ${o[2] ? 'disabled' : ''}>${o[1]}</button>`).join('')}</div>`; }
function openSettings() {
  const w = sheet(`<h2>${ic('⚙️')}Settings</h2>
   <div class="row"><b>Little reader</b><small>${st.kid && st.kid.name ? `Reading now: ${esc(st.kid.name)}` : 'Tell us who is reading, for a special cheer!'}</small><button class="btn alt" id="kidEdit">${ic('🧒🏾')}${st.kid ? 'Change' : 'Add'} little reader</button></div>
   <div class="row"><b>Read aloud by itself</b><small>Each page is read out and turns by itself. You can also tap the speaker on any page.</small>${seg('sRead', [['false', 'Off'], ['true', 'On']], st.read)}</div>
   <div class="row"><b>Reading speed</b>${seg('sRate', [['slow', 'Gentle'], ['normal', 'Normal']], st.rate)}</div>
   <div class="row"><b>Sounds</b>${seg('sSnd', [['true', 'On'], ['false', 'Off']], st.sound)}</div>
   <div class="row"><b>Text size</b>${seg('sFs', [[1, 'A'], [1.12, 'A+'], [1.25, 'A++']], st.fs)}</div>
   <div class="row"><b>Language</b><small>Tamil is planned for a later version.</small>${seg('sLang', [['en', 'English'], ['ta', 'தமிழ் · soon', 1]], 'en')}</div>
   <div class="row"><b>Progress</b><small>${doneCount()} of ${STORIES.length} stories finished.</small><button class="btn alt" id="rs">Start over</button><div id="rsc"></div></div>
   <div class="row"><small>Stories are retold in simple words from the Bible. Story voice made with the Kokoro voice model. 3D pictures: Microsoft Fluent Emoji (MIT licence).</small></div>`);
  w.addEventListener('click', e => {
    const b = e.target.closest('.seg button'); if (b) {
      const k = b.parentElement.id, v = b.dataset.v;
      if (k === 'sRead') st.read = v === 'true'; if (k === 'sRate') st.rate = v;
      if (k === 'sSnd') st.sound = v === 'true'; if (k === 'sFs') { st.fs = +v; applyFs(); }
      save(); $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b)); snd('tap');
      if (k === 'sRate') speak('This is how I will read the long stories.');
    }
    if (e.target.closest('#kidEdit')) { w.remove(); welcome(); return; }
    if (e.target.closest('#rs')) $('#rsc', w).innerHTML = `<div class="confirm"><span>Remove all stickers and progress?</span><button class="btn coral" id="rsy">Yes, start over</button><button class="btn alt" id="rsn">Keep them</button></div>`;
    if (e.target.closest('#rsy')) { st.done = {}; st.quiz = {}; save(); $('#rsc', w).innerHTML = '<p class="sub">Progress cleared.</p>'; }
    if (e.target.closest('#rsn')) $('#rsc', w).innerHTML = '';
  });
}
function openStickers() {
  sheet(`<h2>${ic('⭐')}My sticker book</h2><p class="sub">${doneCount()} of ${STORIES.length} collected. Finish a story's lesson to win its sticker.</p>
   <div class="stickers">${STORIES.map(s => `<div class="stk ${st.done[s.id] ? '' : 'no'}">${ic(s.sticker || s.icon)}${T(s.short || s.title)}</div>`).join('')}</div>`);
}

/* ================= mini-games ================= */
const head = g => `<div class="card glass"><h3>${T(g.prompt)}</h3>${g.hint ? `<p class="sub" style="margin:4px 0 0">${T(g.hint)}</p>` : ''}</div>`;
const GAMES = {
  /* tap the pictures in the right order */
  order(g, host, done) {
    const items = g.items.map((x, i) => ({ e: x[0], l: x[1], x: x[2], y: x[3], s: x[4] || 1, a: x[5] || 'pop', i }));
    let k = 0;
    host.innerHTML = head(g) + (g.bg ? `<div class="mini" id="ms">${bgHTML(g.bg)}</div>` : '') +
      `<div class="slots">${items.map((_, i) => `<div class="slot">${i + 1}</div>`).join('')}</div>
       <div class="tiles">${shuffle(items.slice()).map(t => `<button class="tile glass" data-i="${t.i}">${ic(t.e)}<span>${T(t.l)}</span></button>`).join('')}</div>`;
    if (g.bg) stageObs.observe($('#ms', host));
    host.onclick = e => {
      const b = e.target.closest('.tile'); if (!b || b.disabled) return;
      if (+b.dataset.i === k) {
        snd('good'); b.disabled = true; b.classList.add('good'); burst(b);
        const it = items[k], sl = $$('.slot', host)[k]; sl.classList.add('f'); sl.innerHTML = ic(it.e);
        if (g.bg && it.x != null) $('#ms', host).insertAdjacentHTML('beforeend', itemHTML([it.e, it.x, it.y, it.s, it.a]));
        if (++k === items.length) { host.onclick = null; setTimeout(done, 900); }
      } else { snd('bad'); miss(); b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); toast(tok(g.miss || 'Not yet! What came next?')); }
    };
  },
  /* memory pairs */
  match(g, host, done) {
    const n = g.items.length, cols = n * 2 <= 12 ? 3 : 4;
    const deck = shuffle([...g.items, ...g.items]);
    let open = [], got = 0, moves = 0;
    host.innerHTML = head(g) + `<div class="card glass" style="padding:10px 14px;display:flex;justify-content:space-between"><b>Pairs: <span id="pr">0</span> / ${n}</b><span class="sub">Turns: <span id="mv">0</span></span></div>
      <div class="grid" style="grid-template-columns:repeat(${cols},minmax(0,1fr));max-width:${cols * 120}px;margin:0 auto">${deck.map(e => `<button class="mcard" data-e="${esc(e)}" aria-label="Hidden card"><div class="f"><div class="s back">${ic(g.back || '🪔')}</div><div class="s front">${ic(e)}</div></div></button>`).join('')}</div>`;
    host.onclick = e => {
      const c = e.target.closest('.mcard'); if (!c || c.classList.contains('open') || c.classList.contains('got') || open.length === 2) return;
      snd('tap'); c.classList.add('open'); open.push(c);
      if (open.length === 2) {
        moves++; $('#mv', host).textContent = moves;
        const [a, b] = open;
        if (a.dataset.e === b.dataset.e) {
          setTimeout(() => { a.classList.add('got'); b.classList.add('got'); a.classList.remove('open'); b.classList.remove('open'); open = []; snd('good'); burst(a); burst(b); got++; $('#pr', host).textContent = got; if (got === n) { host.onclick = null; misses = Math.max(0, moves - n - 2); setTimeout(done, 700); } }, 350);
        } else setTimeout(() => { a.classList.remove('open'); b.classList.remove('open'); open = []; }, 900);
      }
    };
  },
  /* tap the falling things */
  catch(g, host, done) {
    host.innerHTML = head(g) + `<div class="field" id="fd">${bgHTML(g.bg || 'field')}<div class="hud"><span>${ic(g.good)}<b id="cn">0</b> / ${g.n}</span></div></div>`;
    const fd = $('#fd', host); let got = 0, items = [], spawnT = 0, last = 0, run = true;
    function spawn() {
      const W = fd.clientWidth, good = !g.decoys || Math.random() > .28, e = good ? g.good : pickOne(g.decoys);
      const el = document.createElement('button'); el.className = 'fall'; el.innerHTML = ic(e); el.setAttribute('aria-label', good ? 'Catch' : 'Skip');
      const o = { el, x: 10 + Math.random() * Math.max(10, W - 84), y: -70, v: 55 + Math.random() * 50, good, w: Math.random() * 6.28 };
      el.style.transform = `translate(${o.x}px,${o.y}px)`;
      el.addEventListener('pointerdown', ev => { ev.preventDefault(); hit(o); });
      fd.appendChild(el); items.push(o);
    }
    function hit(o) {
      if (o.dead || !run) return; o.dead = true;
      if (o.good) {
        got++; snd('good'); burst(o.el); $('#cn', host).textContent = got;
        o.el.style.setProperty('--t', o.el.style.transform); o.el.classList.add('got');
        setTimeout(() => o.el.remove(), 360);
        if (got >= g.n) { run = false; setTimeout(() => { items.forEach(x => x.el.remove()); done(); }, 500); }
      } else { snd('bad'); miss(); toast(tok(g.decoyMsg || 'Oops, not that one!')); o.el.remove(); }
    }
    function loop(t) {
      if (!run || !document.body.contains(fd)) return;
      const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
      spawnT -= dt;
      if (spawnT <= 0 && items.filter(x => !x.dead).length < 6) { spawn(); spawnT = .7 + Math.random() * .4; }
      const H = fd.clientHeight;
      for (const o of items) {
        if (o.dead) continue;
        o.y += o.v * dt; o.w += dt * 2;
        o.el.style.transform = `translate(${o.x + Math.sin(o.w) * 12}px,${o.y}px)`;
        if (o.y > H) { o.dead = true; o.el.remove(); }
      }
      items = items.filter(x => !x.dead || x.el.isConnected);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  },
  /* tap every one to help, give or light up */
  serve(g, host, done) {
    const n = g.n, cols = n <= 6 ? 3 : n <= 12 ? 4 : n <= 20 ? 5 : 6, rows = Math.ceil(n / cols);
    const from = Array.isArray(g.from) ? g.from : [g.from];
    const sz = n > 16 ? 50 : n > 9 ? 62 : 76;
    let c = 0;
    host.innerHTML = head(g) + `<div class="meter"><i id="mt"></i></div><div class="field" id="fd">${bgHTML(g.bg || 'garden')}<div class="hud"><span>${ic(g.gift || g.to || from[0])}<b id="cn">0</b> / ${n}</span></div>` +
      Array.from({ length: n }, (_, k) => { const cx = (k % cols + .5) / cols * 100 + (Math.random() * 8 - 4), cy = 22 + (Math.floor(k / cols) + .5) / rows * 72 + (Math.random() * 6 - 3); return `<button class="tgt ${g.dim ? 'dim' : ''}" data-k="${k}" style="left:${cx}%;top:${cy}%;--sz:${sz}px" aria-label="Tap">${ic(from[k % from.length])}</button>`; }).join('') + '</div>';
    host.onclick = e => {
      const b = e.target.closest('.tgt'); if (!b || b.dataset.ok) return;
      b.dataset.ok = 1; c++; snd(g.dim ? 'pop' : 'good'); burst(b);
      if (g.to) b.innerHTML = ic(g.to);
      if (g.gift) b.insertAdjacentHTML('beforeend', `<span class="gift">${ic(g.gift)}</span>`);
      if (g.dim) { b.classList.remove('dim'); b.classList.add('lit'); } else { b.classList.add('happy'); }
      $('#cn', host).textContent = c; $('#mt', host).style.width = (c / n * 100) + '%';
      if (c === n) { host.onclick = null; setTimeout(done, 900); }
    };
  },
  /* choose the right thing to do */
  choose(g, host, done) {
    let r = 0;
    function show() {
      const q = g.rounds[r];
      host.innerHTML = head(g) + `<div class="card glass"><div class="sub">${r + 1} of ${g.rounds.length}</div><div class="scen">${ic(q[0])}<p>${T(q[1])}</p></div></div>
        <div class="choice">${q[2].map((o, k) => `<button class="btn alt" data-k="${k}">${T(o[0])}</button>`).join('')}</div><div id="fbk"></div>`;
      $$('.choice .btn', host).forEach(b => b.onclick = () => {
        const o = q[2][+b.dataset.k];
        if (o[1]) {
          snd('good'); burst(b); b.classList.add('ok'); $$('.choice .btn', host).forEach(x => x.disabled = true);
          $('#fbk', host).innerHTML = `<div class="fb">${ic('💡')} ${T(o[2] || 'Yes!')}</div><button class="btn bigbtn" id="nr" style="margin-top:12px">${r < g.rounds.length - 1 ? 'Next' : 'Finish'}</button>`;
          $('#nr', host).onclick = () => { r++; r < g.rounds.length ? show() : done(); };
        } else { snd('bad'); miss(); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); $('#fbk', host).innerHTML = `<div class="fb">${ic('🤔')} ${T(o[2] || 'Hmm, think again!')}</div>`; }
      });
    }
    show();
  },
  /* lift the covers to find what is hidden */
  find(g, host, done) {
    const cells = g.cells || 12, cols = 4, rows = Math.ceil(cells / cols), tg = g.targets;
    const spots = shuffle(Array.from({ length: cells }, (_, k) => k));
    const hide = {}; tg.forEach((t, k) => hide[spots[k]] = t);
    let got = 0;
    host.innerHTML = head(g) + `<div class="field" id="fd">${bgHTML(g.bg || 'garden')}<div class="hud"><span>${ic(tg[0][0])}Found <b id="cn">0</b> / ${tg.length}</span></div>` +
      Array.from({ length: cells }, (_, k) => {
        const x = (k % cols + .5) / cols * 100, y = 24 + (Math.floor(k / cols) + .5) / rows * 70;
        const under = hide[k] ? hide[k][0] : (g.extras && Math.random() < .5 ? pickOne(g.extras) : '');
        return `${under ? `<span class="tgt" style="left:${x}%;top:${y}%;--sz:54px">${ic(under)}</span>` : ''}<button class="tgt cover" data-k="${k}" style="left:${x}%;top:${y}%;--sz:74px" aria-label="Look here">${ic(pickOne(g.covers))}</button>`;
      }).join('') + '</div>';
    host.onclick = e => {
      const b = e.target.closest('.cover'); if (!b || b.classList.contains('gone')) return;
      b.classList.add('gone'); const k = +b.dataset.k;
      if (hide[k]) {
        got++; snd('good'); burst(b); $('#cn', host).textContent = got;
        $('#fd', host).insertAdjacentHTML('beforeend', `<span class="found" style="left:${b.style.left};top:calc(${b.style.top} - 46px)">${T(hide[k][1])}</span>`);
        if (got === tg.length) { host.onclick = null; setTimeout(done, 1300); }
      } else snd('tap');
    };
  },
  /* pick only the right ones */
  pick(g, host, done) {
    const need = g.items.filter(x => x[2]).length; let got = 0;
    host.innerHTML = head(g) + `<div class="meter"><i id="mt"></i></div><div class="tiles">${shuffle(g.items.map((x, k) => ({ x, k }))).map(({ x, k }) => `<button class="tile glass" data-k="${k}">${ic(x[0])}<span>${T(x[1])}</span></button>`).join('')}</div>`;
    host.onclick = e => {
      const b = e.target.closest('.tile'); if (!b || b.disabled) return;
      const it = g.items[+b.dataset.k];
      if (it[2]) { snd('good'); burst(b); b.disabled = true; b.classList.add('good'); got++; $('#mt', host).style.width = (got / need * 100) + '%'; if (got === need) { host.onclick = null; setTimeout(done, 800); } }
      else { snd('bad'); miss(); b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); toast(tok(it[3] || 'Not this one!')); }
    };
  },
  /* put each picture in the right basket */
  sort(g, host, done) {
    const items = shuffle(g.items.slice()); let k = 0; const counts = g.bins.map(() => 0);
    host.innerHTML = head(g) + `<div class="meter"><i id="mt"></i></div><div class="sortcur glass" id="cur"></div>
      <div class="bins">${g.bins.map((b, i) => `<button class="bin glass" data-b="${i}">${ic(b[0])}<b>${T(b[1])}</b><span class="cnt" id="bc${i}">0</span></button>`).join('')}</div>`;
    const cur = $('#cur', host);
    const show = () => { const it = items[k]; cur.innerHTML = `<span class="sic">${ic(it[0])}</span><b>${T(it[1])}</b><small>Which basket?</small>`; cur.classList.remove('drop', 'in'); void cur.offsetWidth; cur.classList.add('in'); };
    show();
    host.onclick = e => {
      const b = e.target.closest('.bin'); if (!b || host.dataset.lock) return;
      const it = items[k], bi = +b.dataset.b;
      if (bi === it[2]) {
        host.dataset.lock = 1; snd('good'); burst(b); counts[bi]++; $('#bc' + bi, host).textContent = counts[bi];
        b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); cur.classList.add('drop');
        k++; $('#mt', host).style.width = (k / items.length * 100) + '%';
        setTimeout(() => { delete host.dataset.lock; if (k === items.length) { host.onclick = null; done(); } else show(); }, 450);
      } else { snd('bad'); miss(); cur.classList.remove('bad'); void cur.offsetWidth; cur.classList.add('bad'); toast(tok(g.miss || 'Hmm, try the other basket!')); }
    };
  },
  /* pop the balloons with the right words */
  balloons(g, host, done) {
    const cols = ['#ff6b6b', '#ffb627', '#3fbf86', '#4aa3ff', '#b57cff', '#ff7fc8'];
    host.innerHTML = head(g) + `<div class="field" id="fd">${bgHTML(g.bg || 'sky')}<div class="hud"><span>${ic('🎈')}<b id="cn">0</b> / ${g.n}</span></div></div>`;
    const fd = $('#fd', host); let got = 0, items = [], spawnT = 0, last = 0, run = true, gi = 0;
    const goodPool = shuffle(g.good.slice());
    function spawn() {
      const W = fd.clientWidth, good = Math.random() > .3, word = good ? goodPool[gi++ % goodPool.length] : pickOne(g.bad);
      const el = document.createElement('button'); el.className = 'balloon'; el.style.setProperty('--c', pickOne(cols));
      el.innerHTML = `<span>${esc(tok(word))}</span>`; el.setAttribute('aria-label', 'Balloon: ' + tok(word));
      const o = { el, x: 6 + Math.random() * Math.max(10, W - 118), y: fd.clientHeight + 10, v: 36 + Math.random() * 24, good, w: Math.random() * 6.28 };
      el.style.transform = `translate(${o.x}px,${o.y}px)`;
      el.addEventListener('pointerdown', ev => { ev.preventDefault(); hit(o); });
      fd.appendChild(el); items.push(o);
    }
    function hit(o) {
      if (o.dead || !run) return;
      if (o.good) {
        o.dead = true; got++; snd('pop'); burst(o.el); $('#cn', host).textContent = got;
        o.el.classList.add('popped'); setTimeout(() => o.el.remove(), 320);
        if (got >= g.n) { run = false; setTimeout(() => { items.forEach(x => x.el.remove()); done(); }, 500); }
      } else { snd('bad'); miss(); o.el.classList.remove('nope'); void o.el.offsetWidth; o.el.classList.add('nope'); toast(tok(g.badMsg || 'Not that one! Look for the good ones.')); }
    }
    function loop(t) {
      if (!run || !document.body.contains(fd)) return;
      const dt = Math.min(.05, (t - (last || t)) / 1000); last = t; spawnT -= dt;
      if (spawnT <= 0 && items.filter(x => !x.dead).length < 5) { spawn(); spawnT = 1 + Math.random() * .5; }
      for (const o of items) {
        if (o.dead) continue;
        o.y -= o.v * dt; o.w += dt * 1.6;
        o.el.style.transform = `translate(${o.x + Math.sin(o.w) * 10}px,${o.y}px)`;
        if (o.y < -160) { o.dead = true; o.el.remove(); }
      }
      items = items.filter(x => !x.dead || x.el.isConnected);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  },
  /* swap the pieces to fix the picture */
  puzzle(g, host, done) {
    const N = 3, pos = shuffle(Array.from({ length: N * N }, (_, i) => i));
    if (pos.every((v, i) => v === i)) [pos[0], pos[1]] = [pos[1], pos[0]];
    let sel = null, moves = 0;
    const piece = t => `<div class="pzin" style="left:calc(${-(t % N)} * (100% + 4px));top:calc(${-Math.floor(t / N)} * (100% + 4px))">${sceneHTML(g.scene)}</div>`;
    host.innerHTML = head(g) + `<div class="card glass" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center"><span class="sub">Moves: <b id="mv">0</b></span><button class="btn alt" id="peek" style="min-height:42px;font-size:15px;padding:0 14px">${ic('👀')}Peek</button></div>
      <div class="pz" id="pz">${pos.map((t, i) => `<button class="pzs" data-i="${i}" aria-label="Puzzle piece">${piece(t)}</button>`).join('')}<div class="pzfull">${sceneHTML(g.scene)}</div></div>`;
    const pz = $('#pz', host); stageObs.observe(pz);
    $('#peek', host).onclick = () => { pz.classList.add('peek'); setTimeout(() => pz.classList.remove('peek'), 1500); };
    pz.onclick = e => {
      const b = e.target.closest('.pzs'); if (!b || pz.classList.contains('solved')) return;
      if (sel === null) { sel = b; b.classList.add('sel'); snd('tap'); return; }
      if (sel === b) { b.classList.remove('sel'); sel = null; return; }
      const i = +sel.dataset.i, j = +b.dataset.i; [pos[i], pos[j]] = [pos[j], pos[i]];
      sel.innerHTML = piece(pos[i]); b.innerHTML = piece(pos[j]); sel.classList.remove('sel');
      [sel, b].forEach(x => { x.classList.remove('swap'); void x.offsetWidth; x.classList.add('swap'); });
      moves++; $('#mv', host).textContent = moves;
      if (pos[i] === i) burst(sel); if (pos[j] === j) burst(b);
      snd(pos[i] === i || pos[j] === j ? 'good' : 'pop'); sel = null;
      if (pos.every((v, k) => v === k)) { pz.classList.add('solved'); misses = Math.max(0, Math.floor((moves - 8) / 3)); snd('win'); setTimeout(done, 1300); }
    };
  },
  /* tap to walk, march around, or dip */
  journey(g, host, done) {
    const mode = g.mode || 'walk', n = g.n;
    let c = 0, busy = false, opened = !g.sea;
    host.innerHTML = head(g) + `<div class="track" id="tr">${bgHTML(g.bg || 'desert')}${g.sea ? '<i class="seawall l"></i><i class="seawall r"></i>' : ''}
      ${(g.decor || []).map(d => itemHTML(d, d[6] || '')).join('')}<div class="walker" id="wk">${ic(g.walker)}</div>
      <div class="hud"><span>${esc(g.count || 'Steps')}: <b id="cn">0</b> / ${n}</span></div></div>
      <div class="meter"><i id="mt"></i></div><button class="btn bigbtn" id="go">${esc(g.sea ? g.sea : g.action)}</button>`;
    const tr = $('#tr', host), wk = $('#wk', host), btn = $('#go', host);
    stageObs.observe(tr);
    if (mode === 'walk') wk.style.left = '10%';
    if (mode === 'dip') { wk.style.left = '50%'; wk.style.bottom = '30%'; }
    if (mode === 'laps') { wk.style.left = '50%'; wk.style.bottom = '8%'; }
    if (mode === 'lift') { wk.style.left = '50%'; wk.style.bottom = '4%'; }
    function finish() {
      if (g.final) {
        btn.disabled = false; btn.textContent = g.final; btn.classList.add('coral');
        btn.onclick = () => { btn.onclick = null; snd('win'); $$('.wall .in', tr).forEach((w, k) => { w.className = 'in a-fall'; w.style.animationDelay = (k * .08) + 's'; }); setTimeout(done, 1500); };
      } else setTimeout(done, 700);
    }
    btn.onclick = () => {
      if (busy) return;
      if (!opened) { opened = true; tr.classList.add('open'); snd('win'); btn.textContent = g.action; return; }
      busy = true; c++; snd('good'); burst(wk);
      $('#cn', host).textContent = c; $('#mt', host).style.width = (c / n * 100) + '%';
      if (mode === 'walk') { wk.style.left = (10 + 80 * c / n) + '%'; wk.classList.remove('hop'); void wk.offsetWidth; wk.classList.add('hop'); setTimeout(() => { busy = false; if (c === n) { btn.disabled = true; finish(); } }, 650); }
      if (mode === 'dip') { wk.style.bottom = '8%'; setTimeout(() => { wk.style.bottom = '30%'; }, 420); setTimeout(() => { busy = false; if (c === n) { wk.insertAdjacentHTML('beforeend', `<span class="gift">${ic('✨')}</span>`); btn.disabled = true; finish(); } }, 900); }
      if (mode === 'lift') { wk.style.bottom = (4 + 66 * c / n) + '%'; setTimeout(() => { busy = false; if (c === n) { wk.insertAdjacentHTML('beforeend', `<span class="gift">${ic('✨')}</span>`); btn.disabled = true; finish(); } }, 500); }
      if (mode === 'laps') {
        const t0 = performance.now(), W = tr.clientWidth, H = tr.clientHeight;
        const step = t => { const p = Math.min(1, (t - t0) / 1100), a = Math.PI / 2 + p * Math.PI * 2; wk.style.left = (W / 2 + Math.cos(a) * W * .38) + 'px'; wk.style.bottom = (H * .46 - Math.sin(a) * H * .36 - 20) + 'px'; wk.style.transition = 'none'; if (p < 1) requestAnimationFrame(step); else { wk.style.transition = ''; busy = false; if (c === n) { btn.disabled = false; finish(); } } };
        requestAnimationFrame(step);
      }
    };
  }
};

/* ================= welcome: who is reading? ================= */
function welcome() {
  const k = st.kid || {};
  const w = sheet(`<div style="text-align:center"><div class="wlogo">${ic('@logo')}</div><h2 style="justify-content:center">Welcome to Little Lamp!</h2>
   <p class="sub">Who is reading today?</p></div>
   <div class="row"><b><label for="kidName">What is your name?</label></b><input id="kidName" class="inp" maxlength="20" autocomplete="off" placeholder="Type your name" value="${esc(k.name || '')}"></div>
   <div class="row"><b>Are you a boy or a girl?</b><div class="kidg"><button data-g="boy" aria-pressed="${k.g === 'boy'}">${ic('👦🏾')}Boy</button><button data-g="girl" aria-pressed="${k.g === 'girl'}">${ic('👧🏾')}Girl</button></div></div>
   <button class="btn bigbtn" id="kidGo">${ic('✨')}Let’s go!</button><p class="sub" style="text-align:center;margin:10px 0 0">A grown-up reading? Just tap “Let’s go!”</p>`);
  $('#shx', w)?.parentElement.remove();
  let g = k.g || '';
  w.addEventListener('click', e => {
    const b = e.target.closest('.kidg button');
    if (b) { g = b.dataset.g; $$('.kidg button', w).forEach(x => x.setAttribute('aria-pressed', x === b)); snd('pop'); }
    if (e.target.closest('#kidGo')) {
      const name = ($('#kidName', w).value || '').trim().slice(0, 20);
      st.kid = { name, g }; save(); w.remove(); renderHome();
      const p = praise('short'); p.say(); toast(name ? `Hello, ${name}! Let’s begin the adventure!` : 'Let’s begin the adventure!');
    }
  });
}

/* ================= lesson clip: a short animated film ================= */
function clipHTML(s) {
  const last = s.scenes.length - 1, picks = [...new Set([0, Math.floor(last / 2), last])];
  return `<div class="clip" data-id="${s.id}"><div class="clipin">
    ${picks.map((k, n) => `<div class="shot${n === picks.length - 1 ? ' poster' : ''}" data-n="${n}">${sceneHTML(s.scenes[k])}</div>`).join('')}
    <div class="shot card" data-n="${picks.length}"><div class="cardin">${ic(s.icon)}<b>What I learned about God</b><span>${T(s.lesson)}</span><em>${T(s.verse[0])} <small>${esc(s.verse[1])}</small></em></div></div>
    <div class="cap"></div><div class="bars"></div>
    <button class="clipplay" aria-label="Play the lesson clip">${ic('▶️')}<span>Watch the lesson clip</span></button></div></div>`;
}
function bindClip(root, s) {
  const c = $('.clip', root); if (!c) return;
  const shots = $$('.shot', c), cap = $('.cap', c), btn = $('.clipplay', c);
  stageObs.observe($('.clipin', c));
  const caps = [s.title, s.blurb, s.scenes[s.scenes.length - 1].t.split(/(?<=[.!?])\s/)[0]].map(tok);
  let timers = [], music = null;
  function stop() { timers.forEach(clearTimeout); timers = []; if (music) { music(); music = null; } c.classList.remove('playing'); }
  function show(n) {
    shots.forEach(x => x.classList.toggle('on', +x.dataset.n === n));
    cap.textContent = n < shots.length - 1 ? caps[n] || '' : ''; cap.classList.toggle('on', n < shots.length - 1);
  }
  btn.onclick = () => {
    stop(); hush(); c.classList.add('playing'); music = musicBox();
    const seg = AIDX[s.id] && AIDX[s.id][s.scenes.length], dur = seg ? (seg[1] - seg[0]) * 1000 : 16000;
    const per = 2600; show(0);
    for (let n = 1; n < shots.length - 1; n++) timers.push(setTimeout(() => show(n), per * n));
    timers.push(setTimeout(() => {
      show(shots.length - 1);
      narrate(s.id, s.scenes.length, `What I learned about God. ${tok(s.lesson)} ${tok(s.verse[0])}`, null);
    }, per * (shots.length - 1)));
    timers.push(setTimeout(() => { stop(); show(-1); }, per * (shots.length - 1) + dur + 600));
  };
  const mo = new MutationObserver(() => { if (!document.body.contains(c)) { stop(); mo.disconnect(); } });
  mo.observe(document.body, { childList: true, subtree: true });
}
function musicBox() { /* soft music-box tune under the clip */
  if (!st.sound) return () => {};
  let on = true;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1047, 988, 784, 659, 587];
    let i = 0;
    const play = () => {
      if (!on) return;
      const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
      o.type = 'sine'; o.frequency.value = notes[i++ % notes.length];
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.05, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + 1.1);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 1.2);
      setTimeout(play, 420);
    };
    play();
  } catch (e) {}
  return () => { on = false; };
}

/* ================= works offline once installed (on a real website only) ================= */
try { if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|claudeusercontent/.test(location.hostname)) navigator.serviceWorker.register('sw.js'); } catch (e) {}

/* ================= start ================= */
route();
if (!st.kid && !location.hash) setTimeout(welcome, 600);
})();
