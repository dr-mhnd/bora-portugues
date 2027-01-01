(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const A = window.Academy, main = $('#main');

/* ---------- الحفظ المحلي ---------- */
const KEY = 'bora-pt';
let S = { rate: 1, done: {}, wr: {}, cards: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const day = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };

/* ---------- تنسيق النص ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/></svg>';
const pt = raw => {
  const [show, say] = raw.split('|');
  return `<button type="button" class="pt" lang="pt-BR" dir="ltr" data-say="${esc(say || show)}" title="استمع"><span>${esc(show)}</span>${ICON}</button>`;
};
const fm = s => String(s).split(/(\[\[.+?\]\])/).map(x => x.startsWith('[[') ? pt(x.slice(2, -2))
  : esc(x).replace(/\*([^*]+)\*/g, '<i class="st">$1</i>').replace(/\(ن\)/g, '<sup class="nz">ن</sup>')).join('');
const plain = s => String(s).replace(/\[\[([^|\]]+).*?\]\]/g, '$1').replace(/\*/g, '');
/* ---------- صوت تلقائي لكل برتغالي داخل الشرح العربي ---------- */
const LET = new Map(window.Letters.map(x => [x.l.toLowerCase(), x]));
const letterSay = l => { const x = LET.get(l.toLowerCase()), w = x.s.find(s => s.w.length).w[0]; return x.say === w ? w : `${x.say}, ${w}`; };
const MARK = { '\u0301': ' com acento agudo', '\u0302': ' com circunflexo', '\u0303': ' com til', '\u0300': ' com crase' };
const spell = c => { if (c === '-') return 'hífen'; if (c === 'ç') return 'cê-cedilha'; const [b, m] = c.normalize('NFD'); return LET.get(b).say + (MARK[m] || ''); };
// كلمات غير برتغالية تظهر في الشرح: تبقى بلا صوت حتى لا تُلفظ خطأً
const FOREIGN = new Set('friday linkedin mawé sateré aw car cheese ciao cond done ever exquisite law pink seen you parents tion never jeans google chrome edge youtube spotify'.split(' '));
const W = 'A-Za-zÀ-ÖØ-öø-ÿ', TOK = new RegExp(`(?<![${W}0-9@./#*])[${W}]+(?:[ '’-][${W}]+)*(?![${W}0-9@*])`, 'g');
const auto = t => {
  if (t.split(/[ '’-]/).some(w => FOREIGN.has(w.toLowerCase()))) return esc(t);
  const k = t.toLowerCase(), say = LET.has(k) && !/^[aeiou]$/.test(t) && !/^[ãõ]/.test(k) ? letterSay(k) : t;
  return `<button type="button" class="pt az" lang="pt-BR" dir="ltr" data-say="${esc(say)}" title="استمع"><span>${esc(t)}</span></button>`;
};
const fx = s => String(s).split(/(\[\[.+?\]\])/).map(x => {
  if (x.startsWith('[[')) return fm(x);
  const k = []; x = x.replace(TOK, t => `\u0001${k.push(auto(t)) - 1}\u0002`);
  return fm(x).replace(/\u0001(\d+)\u0002/g, (_, i) => k[i]);
}).join('');
/* ---------- الصور ---------- */
const PICS = new Map(); window.Pictures.forEach(c => c.w.forEach(w => { if (!PICS.has(w.n)) PICS.set(w.n, w); }));
const pic = (e, z = 96) => `<img class="pic" src="https://cdn.jsdelivr.net/npm/@lobehub/fluent-emoji-3d@1.1.0/assets/${[...e].map(c => c.codePointAt(0).toString(16)).join('-')}.webp" data-e="${e}" width="${z}" height="${z}" alt="" loading="lazy" decoding="async">`;
// بلا إنترنت: رمز الجهاز نفسه بدل الصورة
document.addEventListener('error', e => { const i = e.target; if (i.classList?.contains('pic')) { const s = document.createElement('span'); s.className = 'pic em'; s.style.fontSize = i.width * .8 + 'px'; s.textContent = i.dataset.e; i.replaceWith(s); } }, true);
const picOf = (p, a) => { const n = p.split('|').pop().toLowerCase().replace(/^(os?|as?|uma?) /, '').replace(/[.!?]/g, ''), w = PICS.get(n); return w && fold(plain(a)).includes(fold(w.a.split(/[ (]/)[0])) ? w : null; };
const table = (h, rows, ltr, no = -1) => `<div class="scroll"${ltr ? ' dir="ltr"' : ''}><table${ltr ? ' dir="ltr"' : ''}><thead><tr>${h.map(x => `<th>${fm(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === no ? fm(c) : fx(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const pron = s => `<span class="pr">${fm(Pron.text(s.split('|').pop()))}</span>`;
const exs = x => `<div class="exs">${x.map(([p, a]) => `<div>${pt(p)}${pron(p.split('|').pop())}<span class="ar">${fm(a)}</span></div>`).join('')}</div>`;
const words = w => `<div class="words">${w.map(([p, r, a]) => { const g = picOf(p, a) || PICS.get((/مثال: \[\[(.+?)\]\]/.exec(a) || [])[1]); return `<div${g ? ' class="hp"' : ''}>${g ? pic(g.e, 64) : ''}${pt(p)}<span class="pr">${fm(r)}</span><small>${fx(a)}</small></div>`; }).join('')}</div>`;

/* ---------- المنهج ---------- */
const units = A.levels.flatMap(l => l.units.map(([t, subs], i) => ({ id: `${l.id}-${i + 1}`, n: i + 1, lv: l, t, subs })));
const lessons = [];
for (const u of units) {
  const full = A.content[u.id] || [];
  A.quickMap.forEach((id, i) => {
    if (id !== u.id) return;
    const q = window.D[i], sec = q.ex.map(([h, p]) => ({ h, p }));
    if (q.g) sec.push({ h: 'جدول الصيغ', p: [], g: q.g });
    sec.push({ h: 'مفردات الدرس', p: [], w: q.w });
    lessons.push({ ...q, sec, id: 'q' + (i + 1), u, quick: true });
  });
  full.forEach((l, i) => lessons.push({ ...l, id: `${u.id}-${i + 1}`, u }));
}
const byId = id => lessons.find(l => l.id === id);
const ofUnit = u => lessons.filter(l => l.u === u);
const vocab = l => l.sec.flatMap(s => s.w || []);
const TASKS = [['listen', 'استماع: شغّل كل كلمات الدرس والحوار، مرة عادية ومرة بطيئة'], ['speak', 'نطق: كرّر الحوار 3 مرات، وسجّل صوتك وقارنه'], ['write', 'كتابة: أنجز تمرين الكتابة واحفظه'], ['quiz', 'اختبار: أجب عن 60% على الأقل بشكل صحيح']];
const st = id => S.done[id] || {};
const isDone = id => TASKS.every(([k]) => st(id)[k]);
const pct = ls => ls.length ? Math.round(ls.reduce((a, l) => a + TASKS.filter(([k]) => st(l.id)[k]).length, 0) / ls.length / TASKS.length * 100) : 0;

/* ---------- الإشعارات ---------- */
let tt;
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('open'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('open'), 4200); };

/* ---------- محرك الصوت ---------- */
const synth = window.speechSynthesis;
let voices = [], cur = null, runId = 0;
const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', loadVoices); }
const voiceFor = lang => {
  const norm = v => v.lang.replace('_', '-').toLowerCase(), l = lang.toLowerCase();
  const exact = voices.filter(v => norm(v) === l);
  const pick = exact.length || l === 'pt-br' ? exact : voices.filter(v => norm(v).startsWith(l.slice(0, 2)));
  return pick.find(v => /google|natural|online/i.test(v.name)) || pick[0];
};
const unmark = () => { if (!cur) return; cur.el.classList.remove('on'); if (cur.span) cur.span.textContent = cur.text; cur = null; };
// opt: voice وpitch للشخصية، word(at) عند كل كلمة، err(سبب)، quiet بلا رسالة إن لم يوجد صوت
function speak(text, el, lang = 'pt-BR', rate = S.rate, opt = {}) {
  const toast = m => opt.quiet || window.Core.toast(m);
  return new Promise(res => {
    if (!synth) { toast('متصفحك لا يدعم نطق النص. جرّب Chrome أو Edge.'); return res(false); }
    const v = opt.voice || voiceFor(lang);
    // لا ننطق بصوت لغة أخرى: النطق الخاطئ أسوأ من الصمت
    if (!v && voices.length) { toast(lang === 'pt-BR' ? 'لا يوجد صوت برازيلي في هذا المتصفح. افتح الموقع في Chrome أو Edge، أو أضف Português (Brasil) من إعدادات اللغة في جهازك.' : 'لا يوجد صوت عربي في هذا المتصفح.'); return res(false); }
    synth.cancel(); unmark();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; if (v) u.voice = v; u.rate = rate; u.pitch = opt.pitch || 1;
    const span = el && $(':scope>span', el), me = { el: el || document.body, span, text: span?.textContent, u };
    cur = me; el?.classList.add('on');
    u.onboundary = e => {
      if (cur === me && e.name !== 'sentence') opt.word?.(e.charIndex);
      if (cur !== me || !span || me.text !== text || e.name === 'sentence') return;
      const n = e.charLength || (text.slice(e.charIndex).match(/^\S+/) || [''])[0].length;
      if (!/\s/.test(text.trim()) || !n) return;
      span.innerHTML = esc(text.slice(0, e.charIndex)) + '<mark>' + esc(text.slice(e.charIndex, e.charIndex + n)) + '</mark>' + esc(text.slice(e.charIndex + n));
    };
    const end = ok => () => { if (cur === me) unmark(); res(ok); };
    u.onend = end(true); u.onerror = e => { opt.err?.(e.error); end(false)(); };
    synth.speak(u);
  });
}
// قراءة الشرح: العربي بصوت عربي، والبرتغالي داخله بصوت برازيلي
const mixBtn = '<button type="button" class="btn line sm" data-mix>اسمع الشرح</button>';
async function mix(b) {
  let parts = [];
  $$(':scope>p', b.parentElement).forEach(p => {
    let t = ''; const flush = () => { if (/[\u0621-\u064a]/.test(t)) parts.push([t.replace(/[«»*]/g, ' '), p, 'ar-SA']); t = ''; };
    p.childNodes.forEach(n => { if (n.nodeType === 1 && n.classList.contains('pt')) { flush(); parts.push([n.dataset.say, n, 'pt-BR']); } else t += n.textContent; }); flush();
  });
  if (voices.length && !voiceFor('ar-SA')) { parts = parts.filter(x => x[2] === 'pt-BR'); toast('لا يوجد صوت عربي في هذا المتصفح، فستسمع الأمثلة البرتغالية فقط. الصوتان معاً متاحان في Edge.'); }
  const id = ++runId; b.dataset.mix = 'on'; b.textContent = 'أوقف الشرح';
  for (const x of parts) { if (id !== runId || !b.isConnected || !await speak(...x)) break; }
  b.dataset.mix = ''; b.textContent = 'اسمع الشرح';
}
async function speakAll(btns) {
  const id = ++runId;
  for (const b of btns) { if (id !== runId || !b.isConnected) return; if (!await speak(b.dataset.say, b)) return; }
}
const stop = () => { runId++; synth?.cancel(); unmark(); };
document.addEventListener('click', e => {
  const m = e.target.closest('[data-mix]');
  if (m) return m.dataset.mix ? stop() : mix(m);
  const b = e.target.closest('[data-say]');
  if (b) { e.preventDefault(); runId++; cur?.el === b ? stop() : speak(b.dataset.say, b, 'pt-BR', +b.dataset.rate || S.rate); }
});
const showRate = () => { $('#speed').textContent = S.rate === 1 ? '1.0x عادي' : '0.75x بطيء'; };
$('#speed').onclick = () => { S.rate = S.rate === 1 ? .75 : 1; save(); showRate(); };
showRate();

/* ---------- الشجرة ---------- */
function tree(active) {
  const a = byId(active), open = new Set($$('#tree details[open]').map(d => d.dataset.k));
  const au = units.find(u => u.id === active) || a?.u; if (au) { open.add(au.lv.id); open.add(au.id); } else if (!open.size) { open.add('a1'); open.add('a1-1'); }
  $('#tree').innerHTML = A.levels.map(l => {
    const us = units.filter(u => u.lv === l);
    return `<details class="lv" data-k="${l.id}"${open.has(l.id) ? ' open' : ''}><summary><bdi>${l.name}</bdi> ${l.t}<small>${us.length} وحدات</small></summary>${us.map(u => {
      return `<details class="un" data-k="${u.id}"${open.has(u.id) ? ' open' : ''}><summary>${u.n}. ${esc(u.t)}</summary>${window.Tutor ? Tutor.treeUnit(u) : ''}</details>`;
    }).join('')}</details>`;
  }).join('');
}

/* ---------- الصفحات ---------- */
const SCENE = `<svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a5a40"/><stop offset="1" stop-color="#1f9a6c"/></linearGradient><pattern id="wv" width="120" height="44" patternUnits="userSpaceOnUse"><rect width="120" height="44" fill="#fff"/><path d="M-60 22q30-34 60 0t60 0t60 0t60 0" fill="none" stroke="#12251d" stroke-width="17"/></pattern></defs>
<rect width="1200" height="600" fill="url(#sk)"/><circle cx="330" cy="330" r="92" fill="#f4b91a"/>
<path d="M0 455Q120 380 230 420T470 400T700 430T960 395T1200 425V600H0z" fill="#178359"/>
<path d="M90 480C130 440 150 270 205 262C262 256 290 400 345 480z" fill="#0b4a35"/><path d="M205 262C262 256 290 400 345 480H250C250 400 235 310 205 262z" fill="#073526"/>
<path d="M330 480C380 420 430 395 480 400C540 405 580 450 620 480z" fill="#0b4a35"/><path d="M480 400C540 405 580 450 620 480H530C525 450 505 420 480 400z" fill="#073526"/>
<path d="M212 264L478 402" stroke="#eaf5ef" stroke-width="2"/><g transform="translate(335 328)"><path d="M0 0v9" stroke="#eaf5ef" stroke-width="2"/><rect x="-15" y="9" width="30" height="17" rx="5" fill="#f4b91a"/><rect x="-10" y="13" width="20" height="6" fill="#073526"/></g>
<rect y="470" width="1200" height="60" fill="#2aa7a0"/><path d="M240 484h180M265 498h130M290 512h80" stroke="#ffd765" stroke-width="5"/><path d="M640 490h120M820 505h160M60 505h90" stroke="#8fe0d3" stroke-width="3"/>
<path d="M0 522Q300 506 600 522T1200 522V600H0z" fill="#f3dfa6"/><rect y="540" width="1200" height="60" fill="url(#wv)"/></svg>`;

function home() {
  const U = window.Tutor, dp = window.Daily.parts(), n = dp.find(p => !p.ok), all = U.steps.filter(U.done).length, wc = new Set(lessons.flatMap(l => vocab(l).map(w => w[0]))).size;
  main.innerHTML = `<section class="hero">${SCENE}<div class="tx"><h1>تكلّم البرتغالية كما يتكلمها البرازيليون</h1><p>أستاذ يمشي معك خطوة خطوة، من أول حرف حتى مستوى B2.</p><div class="row"><a class="btn gold" href="${n && dp.some(p => p.ok) ? n.h : '#/t'}">${!n ? 'أنهيت حصة اليوم ✓' : dp.some(p => p.ok) ? 'كمّل حصة اليوم' : 'ابدأ حصة اليوم'}</a></div></div></section>
  <div class="in"><div class="stats"><div><b>${all} / ${U.steps.length}</b><span>خطوات أنجزتها</span></div><div><b>${units.length}</b><span>وحدة في المنهج</span></div><div><b>${wc}</b><span>كلمة وعبارة بالصوت</span></div></div>
  ${S.last && S.last.h !== location.hash ? `<section class="lastc"><p>آخر مكان وقفت فيه<b>${esc(S.last.t)}</b></p><a class="btn" href="${esc(S.last.h)}">كمّل من هناك</a></section>` : ''}<h2>حصة اليوم</h2><p>${dp.filter(p => p.ok).length} من ${dp.length} أجزاء. ${n ? `التالي: <a href="${n.h}">${n.k}، ${esc(n.t)}</a>` : 'انتهت، وموعدنا غداً.'} <a href="#/t">كل الحصة</a></p>
  <h2 style="margin-top:36px">مستويات المنهج</h2><div class="units">${A.levels.map(l => { const ss = U.steps.filter(s => s.u.lv === l), u = units.find(x => x.lv === l && U.pct(U.of(x)) < 100) || units.find(x => x.lv === l); return `<a class="full" href="#/t/${u.id}"><b>${l.name} · ${l.t}</b><small>${l.d}</small><div class="bar"><i style="width:${U.pct(ss)}%"></i></div></a>`; }).join('')}</div>
  <h2 style="margin-top:36px">تدرّب بحرية</h2><p>كل هذه النشاطات موجودة داخل مسار الأستاذ بترتيبها. ادخلها من هنا إن أردت تدريباً إضافياً.</p><div class="units tools"><a href="#/d/historia"><b>حكاية يارا</b><small>رواية من ${window.Story.length} فصلاً تكبر لغتها مع لغتك، بالصوت وأسئلة فهم</small></a><a href="#/w"><b>مقاطع فيديو</b><small>${window.Videos.all.length} حلقة كرتون لكل المحادثات اليومية، مع شرح الأستاذ وتمثيل الأدوار</small></a><a href="#/a"><b>أكاديمي</b><small>${window.Academic.all.length} مصطلحاً: رياضيات، وقت، علوم، صحة، جامعة، مهن وغيرها</small></a><a href="#/s"><b>أسرار النطق</b><small>الحروف الصامتة والمركبة والمتغيرة، ومختبر يحلل أي كلمة</small></a><a href="#/m"><b>تركيب الجمل</b><small>بدّل الفاعل والفعل والزمن واسمع الجملة</small></a><a href="#/f"><b>جمل يومية ومحادثات</b><small>جمل ثابتة تحفظها، ومحادثات تمثّل فيها دورك</small></a><a href="#/c"><b>مقاطع حقيقية</b><small>أغانٍ وبودكاست وأفلام، ومقطع لأي كلمة تكتبها</small></a><a href="#/r"><b>تعلّم القراءة</b><small>من المقطع إلى النص، مع فحص نطقك</small></a><a href="#/g"><b>مرجع القواعد</b><small>${window.G.length} فصلاً: السؤال، الضمائر، الإضافة، حروف الجر، الأفعال...</small></a><a href="#/v"><b>مصرّف الأفعال</b><small>${window.Verbs.all.length} فعلاً في كل الأزمنة، مع تدريب بلا نهاية</small></a></div>
  <h2 style="margin-top:36px">الصور والحروف</h2><p>اضغط الصورة واسمع اسمها. للصغار والكبار.</p><div class="cts"><a class="ct" href="#/b">${pic('🔤')}<b>الحروف</b><small lang="pt-BR" dir="ltr">O alfabeto</small></a>${window.Pictures.filter(c => 'animais frutas comida casa pessoas cores numeros transporte roupas'.includes(c.id)).map(c => `<a class="ct" href="#/p/${c.id}">${pic(c.w[0].e)}<b>${c.ar}</b><small lang="pt-BR" dir="ltr">${c.pt}</small></a>`).join('')}<a class="ct" href="#/p">${pic('🖼️')}<b>كل الصور</b><small>${window.Pictures.length} مجموعة</small></a></div></div>
  <footer>تقدّمك محفوظ في هذا المتصفح فقط. تقريب النطق بالعربية للمساعدة، والصوت هو المرجع.</footer>`;
}


const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0655]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[.,!?؟،"']/g, '').replace(/\s+/g, ' ').trim();
const strict = s => s.toLowerCase().normalize('NFC').replace(/[.,!?"]/g, '').replace(/\s+/g, ' ').trim();

/* ---------- شرح هجين: الأستاذ يتكلم بالبرتغالية ومعها الترجمة ---------- */
// A1: النطق العربي ظاهر · من A2: البرتغالية والترجمة · B1 وB2: جمل أطول، من data/hybrid-b.js
const hyLine = ([p, a], pr) => `<p class="hy">${pt(p)}${pr ? pron(p) : ''}<span class="ar">${esc(a)}</span></p>`;
function hy(id, k, l, s) {
  const own = window.Hybrid[id]?.[k], a1 = l.u.lv.id === 'a1'; if (own) return hyLine(own, a1);
  if (!k || l.quick) return ''; const t = (/^b/.test(l.u.lv.id) ? window.ClassTalk.b : window.ClassTalk)[s.w ? 'w' : s.g ? 'g' : 'p']; return hyLine(t[k % t.length], a1);
}

function lesson(id) {
  const l = byId(id); if (!l) return home();
  const i = lessons.indexOf(l), prev = lessons[i - 1], next = lessons[i + 1], rev = prev && vocab(prev).sort(() => Math.random() - .5).slice(0, 3);
  const [pT, ...ps] = l.p, tiers = ['بدائي A1', 'يومي عامي B1', 'رسمي احترافي B2'], spk = [...new Set(l.x[1].map(r => r[0]))];
  main.innerHTML = `<article class="in"><p class="crumb"><a href="#/">الرئيسية</a> / <a href="#/t/${l.u.id}">${l.u.lv.name} · ${esc(l.u.t)}</a></p>
  <h1>${esc(l.t)}<span class="sub" lang="pt-BR" dir="ltr" style="text-align:right">${esc(l.s)}</span></h1>${l.in ? `<p class="lead">${fx(l.in)}</p>` : '<p class="lead">مدخل سريع يعطيك أساس الوحدة في جلسة واحدة.</p>'}${hy(id, 0, l)}
  <div class="key"><b>مفتاح النطق:</b> المقطع <i class="st">الملوّن</i> هو المنبور. النون الصغيرة ${fm('(ن)')} غنّة من الأنف. ${fm('پ = [[p|pê, pato]]، ڤ = [[v|vê, vaca]]، گ = الجيم المصرية [[gato]]، ج = الجيم الشامية [[janela]]، تْش = [[tigre]]، دْج = [[cidade]].')} اضغط أي كلمة برتغالية لتسمعها.</div>
  ${rev ? `<section class="blk" style="margin-top:0"><h2>مراجعة سريعة</h2><p>هل تتذكر معنى هذه الكلمات من الدرس السابق؟ اضغط لكشفه.</p><div class="row">${rev.map(w => `<span class="row">${pt(w[0])}<button class="btn line" data-rev="${esc(plain(w[2]))}">المعنى</button></span>`).join('')}</div></section>` : ''}
  <section class="blk"><h2>الشرح</h2>${l.sec.map((s, k) => `<details class="acc" open><summary>${fm(s.h)}</summary><div class="bd">${hy(id, k + 1, l, s)}${(s.p || []).map(x => `<p>${fx(x)}</p>`).join('')}${s.p?.length ? mixBtn : ''}${s.g ? table(s.g[0], s.g[1], true) : ''}${s.w ? words(s.w) : ''}</div></details>`).join('')}</section>
  ${l.mis ? `<section class="blk"><h2>أخطاء شائعة عند العرب</h2>${table(['الخطأ', 'الصواب', 'السبب'], l.mis, false, 0)}</section>` : ''}
  <section class="blk"><h2>نص اليوم: ${esc(l.x[0])}</h2><div class="row" style="margin-bottom:14px"><button class="btn" id="all">شغّل النص كاملاً</button><button class="btn line" id="hide" aria-pressed="false">إخفاء الترجمة</button>${window.Videos.get('l-' + id) ? `<a class="btn line" href="#/w/l-${id}">شاهده كرتوناً</a>` : ''}</div><div class="say">${l.x[1].map(([w, p, a]) => `<div class="${spk.indexOf(w) % 2 ? 'b' : ''}">${w ? `<b dir="ltr" style="text-align:right">${esc(w)}</b>` : ''}${pt(p)}${pron(p)}<span class="ar">${esc(a)}</span></div>`).join('')}</div>${l.note ? `<p class="note">${fx(l.note)}</p>` : ''}</section>
  ${l.cul ? `<section class="blk cul"><h2>${fm(l.cul[0])}</h2><p>${fx(l.cul[1])}</p></section>` : ''}
  <section class="blk"><h2>الرسمي مقابل كلام الشارع</h2>${table(['الرسمي', 'المنطوق', 'نطق المنطوق', 'المعنى'], l.f.map(r => [`[[${r[0]}]]`, `[[${r[1]}]]`, r[2], r[3]]))}</section>
  <section class="blk"><h2>موقف من الحياة: ${esc(pT)}</h2><div class="tier">${ps.map((r, k) => `<div><b>${tiers[k]}</b><br>${pt(r[0])}<small class="pr">${fm(r[1])}</small><small>${fm(r[2])}</small></div>`).join('')}</div></section>
  <section class="blk"><h2>مصدر اليوم</h2><p><a href="${esc(l.src[2])}" target="_blank" rel="noopener">${esc(l.src[1])}</a> (${esc(l.src[0])}). ${esc(l.src[3])}</p></section>
  <section class="blk"><h2>سجّل صوتك</h2><p>سجّل سطراً من النص ثم اسمعه بجانب الأصل. التسجيل يبقى على جهازك ولا يُحفظ.</p><div class="row"><button class="btn line" id="rec">ابدأ التسجيل</button><audio id="aud" controls hidden></audio></div></section>
  <section class="blk"><h2>تمرين الكتابة</h2><p>${fm(l.wr[0])}</p><label class="lbl" for="wr">إجابتك</label><textarea id="wr" rows="4" dir="ltr" lang="pt-BR" spellcheck="false">${esc(S.wr[id] || '')}</textarea><div class="row" style="margin-top:10px"><button class="btn" id="svw">احفظ الإجابة</button><button class="btn line" id="mdl">أرني إجابة نموذجية</button><button class="btn line" id="ask">انسخ طلب التصحيح</button></div><div id="mbox"></div></section>
  <section class="blk"><h2>اختبر نفسك</h2><div id="quiz"></div></section>${l.quick ? '' : `<section class="blk ecall"><h2>امتحان الدرس</h2><p>نظري واختيار من متعدد وقراءة وكتابة ونطق وتعبير، بالبرتغالية مع زر مساعدة.${S.ex?.[id] ? ` أفضل نتيجة لك: ${Math.round(S.ex[id].r * 100)}%.` : ''}</p><a class="btn" href="#/e/${id}">${window.Exam.draft(id) ? 'افتح امتحانك' : 'ابدأ الامتحان'}</a></section>`}
  <section class="blk tasks"><h2>مهام اليوم</h2>${TASKS.map(([k, t]) => `<label><input type="checkbox" id="t-${k}" data-t="${k}"${st(id)[k] ? ' checked' : ''}${k === 'write' || k === 'quiz' ? ' disabled' : ''}>${t}</label>`).join('')}<div class="bar"><i id="tb"></i></div><p id="tm" role="status"></p></section>
  <nav class="pn" aria-label="التنقل بين الدروس">${prev ? `<a class="btn line" href="#/l/${prev.id}">السابق: ${esc(prev.t)}</a>` : '<span></span>'}${next ? `<a class="btn" href="#/l/${next.id}">التالي: ${esc(next.t)}</a>` : ''}</nav></article>`;

  const upd = () => { $('#tb').style.width = pct([l]) + '%'; $('#tm').textContent = isDone(id) ? 'أحسنت! أنجزت الدرس، وأُضيفت كلماته إلى بطاقات المراجعة.' : 'أكمل المهام الأربع لإنهاء الدرس.'; };
  const mark = (k, v) => { S.done[id] = { ...st(id), [k]: v }; save(); $('#t-' + k).checked = v; upd(); window.Tutor.after(); };
  upd();
  $$('[data-t]').forEach(c => c.onchange = () => mark(c.dataset.t, c.checked));
  $$('[data-rev]').forEach(b => b.onclick = () => { b.textContent = b.dataset.rev; });
  $('#all').onclick = () => speakAll($$('.say .pt'));
  $('#hide').onclick = e => { const h = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', h); e.target.textContent = h ? 'إظهار الترجمة' : 'إخفاء الترجمة'; $$('.say .ar').forEach(x => x.hidden = h); $$('.say .ar').forEach(x => x.style.display = h ? 'none' : ''); };
  const keep = () => { S.wr[id] = $('#wr').value; save(); };
  $('#wr').oninput = keep;
  $('#svw').onclick = () => { keep(); const ok = $('#wr').value.trim().length >= 10; mark('write', ok); toast(ok ? 'حُفظت إجابتك.' : 'اكتب جملة كاملة على الأقل.'); };
  $('#mdl').onclick = () => { $('#mbox').innerHTML = `<div class="note"><b>مثال واحد من عدة إجابات صحيحة:</b><p class="model" lang="pt-BR">${esc(l.wr[1])}</p>${`<button type="button" class="pt" dir="ltr" data-say="${esc(l.wr[1])}">${ICON}استمع</button>`}</div>`; };
  $('#ask').onclick = () => { keep(); copy(`صحّح كتابتي بالبرتغالية البرازيلية (مستوى ${l.u.lv.name}). اشرح كل خطأ بالعربية، ثم اكتب كيف يقولها برازيلي بشكل طبيعي.\nالتمرين: ${plain(l.wr[0])}\nإجابتي:\n${$('#wr').value.trim() || '(اكتب إجابتك هنا)'}`, 'نُسخ الطلب. الصقه في محادثة Claude ليصحّح كتابتك.'); };
  recorder();
  quiz(l, r => mark('quiz', r >= .6), 'l:' + id);
}

// key: مفتاح الحفظ، فتبقى إجاباتك إن خرجت في منتصف الاختبار. rnd: الأسئلة عشوائية فتُحفظ معها. l.again: أسئلة جديدة عند الإعادة
function quiz(l, done, key, rnd) {
  const box = $('#quiz'), DR = S.dr ||= {}; let ans = 0, ok = 0, old = false;
  const keep = (n, v) => { if (!key || old) return; (DR[key] ||= rnd ? { q: l.q, a: {} } : { a: {} }).a[n] = v; save(); };
  box.innerHTML = l.q.map((q, n) => `<div class="q" data-n="${n}"><p>${n + 1}. ${fm(q.q)}</p>${q.s ? `<button type="button" class="btn line" data-say="${esc(q.s)}" style="margin-bottom:12px">${ICON}استمع</button>` : ''}<div class="op">${q.o ? q.o.map((o, k) => [Math.random(), k, o]).sort((a, b) => a[0] - b[0]).map(([, k, o]) => `<button type="button" data-k="${k}">${fm(o)}</button>`).join('') : q.b ? `<div class="bld" dir="ltr" aria-label="جملتك"></div><div class="bank" dir="ltr">${q.b.split(' ').filter(w => w !== '?').map(w => [Math.random(), w]).sort((a, b) => a[0] - b[0]).map(x => `<button type="button" lang="pt-BR">${esc(x[1])}</button>`).join('')}</div><button type="button" class="chk">تحقق</button>` : `<input id="a${n}" dir="ltr" lang="pt-BR" aria-label="إجابة السؤال ${n + 1}" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="chk">تحقق</button>`}</div><div role="status"></div></div>`).join('') + '<div id="res" role="status"></div>';
  const finish = (d, q, good, extra = '') => {
    ans++; if (good) ok++; if (!old) { const E = S.er = (S.er || []).filter(x => x.q.q !== q.q || x.q.s !== q.s); if (!good) E.push({ q, d: day() }); if (E.length > 40) E.shift(); save(); } // دفتر الأخطاء: يرجع في ختام الحصة
    d.lastElementChild.innerHTML = `<p class="fb ${good ? '' : 'bad'}"><b>${good ? 'صحيح.' : 'ليس تماماً.'}</b> ${extra}${!good && q.t ? `الإجابة: ${pt(q.t[0])}. ` : ''}${q.e ? fx(q.e) : `الترتيب المعتاد: ${pt(q.b.replace(' ?', '?'))}`}</p>`;
    if (ans === l.q.length) {
      const r = ok / ans; if (!old) done(r);
      $('#res', box).innerHTML = `<div class="note"><b>نتيجتك ${ok} من ${ans}.</b> ${r === 1 ? 'ممتاز!' : r >= .6 ? 'نجحت. راجع ما أخطأت فيه.' : 'راجع الشرح ثم أعد المحاولة.'} <button class="btn line" id="again">أعد الاختبار</button></div>`;
      $('#again', box).onclick = () => { delete DR[key]; save(); quiz(l.again ? { ...l, ...l.again() } : l, done, key, rnd); box.scrollIntoView(); };
    }
  };
  $$('.q', box).forEach(d => {
    const q = l.q[d.dataset.n];
    if (q.o) $$('.op button', d).forEach(b => b.onclick = () => {
      const good = b.dataset.k === '0'; keep(d.dataset.n, b.dataset.k);
      $$('.op button', d).forEach(x => { x.disabled = true; if (x.dataset.k === '0') x.classList.add('y'); });
      if (!good) b.classList.add('n'); finish(d, q, good);
    });
    else if (q.b) {
      const bld = $('.bld', d), bank = $('.bank', d), chk = $('.chk', d);
      d.onclick = e => { const b = e.target.closest('.bld button, .bank button'); if (b && !chk.disabled) (b.parentNode === bank ? bld : bank).append(b); };
      chk.onclick = () => {
        if (bank.children.length) return toast('استعمل كل الكلمات أولاً.');
        keep(d.dataset.n, $$('button', bld).map(b => b.textContent)); chk.disabled = true; $$('.bld button', d).forEach(b => b.disabled = true);
        finish(d, q, $$('button', bld).map(b => b.textContent).join(' ') === q.b.replace(' ?', ''));
      };
    }
    else {
      const inp = $('.op input', d), go = () => {
        if (!inp.value.trim() || inp.disabled) return;
        const exact = q.t.some(t => strict(t) === strict(inp.value)), near = q.t.some(t => fold(t) === fold(inp.value));
        keep(d.dataset.n, inp.value); inp.disabled = $('.chk', d).disabled = true;
        finish(d, q, near, near && !exact ? `انتبه للعلامات، الكتابة الدقيقة: ${pt(q.t[0])}. ` : '');
      };
      $('.chk', d).onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    }
    const v = key && DR[key]?.a[d.dataset.n]; if (v == null) return;
    old = true;
    if (q.o) $(`.op button[data-k="${v}"]`, d)?.click();
    else if (q.b && Array.isArray(v)) { v.forEach(w => { const b = $$('.bank button', d).find(x => x.textContent === w); if (b) $('.bld', d).append(b); }); $('.chk', d).click(); }
    else if (q.t) { $('.op input', d).value = v; $('.chk', d).click(); }
    old = false;
  });
}

/* ---------- التسجيل ---------- */
let media = null;
function recorder() {
  const b = $('#rec'), a = $('#aud');
  b.onclick = async () => {
    if (media) return media.stop();
    if (!navigator.mediaDevices || !window.MediaRecorder) return toast('التسجيل غير مدعوم في هذا المتصفح.');
    try {
      stop();
      const s = await navigator.mediaDevices.getUserMedia({ audio: true }), m = new MediaRecorder(s), c = [];
      if (!b.isConnected) return s.getTracks().forEach(t => t.stop());
      media = m;
      m.ondataavailable = e => c.push(e.data);
      m.onstop = () => { s.getTracks().forEach(t => t.stop()); media = null; b.textContent = 'سجّل من جديد'; if (a.src) URL.revokeObjectURL(a.src); a.src = URL.createObjectURL(new Blob(c, { type: m.mimeType })); a.hidden = false; };
      m.start(); b.textContent = 'أوقف التسجيل';
    } catch { media = null; toast('لم نتمكن من فتح الميكروفون. اسمح به من إعدادات المتصفح.'); }
  };
}

/* ---------- بطاقات المراجعة المتباعدة ---------- */
const GAP = [1, 2, 4, 8, 16, 30];
function review() {
  const pool = window.Daily.pool();
  const due = [...pool.values()].filter(w => (S.cards[w[0]]?.d ?? 0) <= day());
  const head = '<div class="in"><h1>بطاقات المراجعة</h1><p class="lead">كلمات كل ما درسته، وما ضغطته في القراءة. كلما تذكرت كلمة، غابت مدة أطول: يوم، ثم يومان، ثم 4 أيام حتى 30 يوماً.</p>';
  if (!pool.size) { main.innerHTML = head + '<p>أنهِ أول خطوة مع الأستاذ، وستظهر كلماتها هنا.</p><a class="btn" href="#/t">ابدأ حصة اليوم</a></div>'; return; }
  const show = () => {
    if (!due.length) { main.innerHTML = head + `<div class="card"><h2>أنهيت بطاقات اليوم</h2><p>عندك ${pool.size} كلمة في المراجعة. عُد غداً.</p></div></div>`; return; }
    const w = due[0];
    const g = picOf(w[0], w[2]);
    main.innerHTML = head + `<div class="card"><p>بقي ${due.length}</p>${g ? `<div>${pic(g.e, 120)}</div>` : ''}${pt(w[0])}<div id="ans"><button class="btn" id="rvl">اكشف المعنى</button></div></div></div>`;
    $('#rvl').onclick = () => {
      $('#ans').innerHTML = `<p>${fm(w[1])}</p><h2 style="margin-bottom:20px">${fx(w[2])}</h2><div class="row"><button class="btn" id="yes">تذكرتها</button><button class="btn line" id="no">نسيتها</button></div>`;
      $('#yes').onclick = () => { const b = S.cards[w[0]]?.b ?? 0; S.cards[w[0]] = { b: Math.min(b + 1, 5), d: day() + GAP[b] }; save(); due.shift(); show(); };
      $('#no').onclick = () => { S.cards[w[0]] = { b: 0, d: day() }; save(); due.push(due.shift()); show(); };
      $('#yes').focus();
    };
  };
  show();
}

/* ---------- البحث ---------- */
const index = lessons.map(l => ({ l, x: fold(plain([l.t, l.s, l.u.t, ...l.sec.flatMap(s => [s.h, ...(s.p || [])])].join(' '))) }));
const windex = new Map();
lessons.forEach(l => vocab(l).forEach(w => { if (!windex.has(w[0])) windex.set(w[0], { w, l, x: fold(w[0].split('|')[0] + ' ' + plain(w[2])) }); }));
function search(q) {
  const f = fold(q), ws = [...windex.values()].filter(o => o.x.includes(f)).slice(0, 24), ls = index.filter(o => o.x.includes(f)), us = units.filter(u => fold(u.t + ' ' + u.subs.join(' ')).includes(f)), gs = window.G.filter(c => fold(plain([c.gr, c.t, c.s, c.in, ...c.sec.flatMap(s => [s.h, ...s.p, ...(s.x || []).flat(), ...(s.g ? s.g[1].flat() : [])])].join(' '))).includes(f)), vs = window.Verbs.all.filter(v => fold(v.inf + ' ' + v.ar + ' ' + Object.values(v.c).flat().join(' ')).includes(f)).slice(0, 12);
  const acs = window.Academic.find(q).filter(w => !ws.some(o => o.w[0] === w.p)).slice(0, 12);
  const vds = window.Videos.find(f).slice(0, 12);
  const ims = window.Pictures.flatMap(c => c.w).filter(w => fold(w.p + ' ' + w.a).includes(f) && !ws.some(o => picOf(o.w[0], o.w[2]) === w)).slice(0, 12);
  $('#tt').innerHTML = $('#tn').innerHTML = '';
  main.innerHTML = `<div class="in"><h1>نتائج: ${esc(q)}</h1>${ims.length ? `<section class="blk"><h2>صور</h2>${words(ims.map(w => [w.p, Pron.text(w.p), w.a]))}</section>` : ''}${ws.length ? `<section class="blk"><h2>كلمات</h2>${words(ws.map(o => o.w))}</section>` : ''}${acs.length ? `<section class="blk"><h2>أكاديمي</h2>${window.Academic.cards(acs, true)}</section>` : ''}${vds.length ? `<section class="blk"><h2>مقاطع فيديو</h2>${window.Videos.list(vds)}</section>` : ''}${ls.length ? `<section class="blk"><h2>دروس</h2><ul class="list">${ls.map(({ l }) => `<li><a href="#/l/${l.id}">${esc(l.t)}<small>${l.u.lv.name}</small></a></li>`).join('')}</ul></section>` : ''}${us.length ? `<section class="blk"><h2>وحدات</h2><ul class="list">${us.map(u => `<li><a href="#/u/${u.id}">${esc(u.t)}<small>${u.lv.name}</small></a></li>`).join('')}</ul></section>` : ''}${gs.length ? `<section class="blk"><h2>قواعد</h2><ul class="list">${gs.map(c => `<li><a href="#/g/${c.id}">${esc(c.t)}<small>${c.lv}</small></a></li>`).join('')}</ul></section>` : ''}${vs.length ? `<section class="blk"><h2>أفعال</h2><ul class="list">${vs.map(v => `<li><a href="#/v/${encodeURIComponent(v.inf)}"><bdi>${v.inf}</bdi><small>${esc(v.ar)}</small></a></li>`).join('')}</ul></section>` : ''}${acs.length + vds.length + ims.length + ws.length + ls.length + us.length + gs.length + vs.length ? '' : '<p class="lead">لا نتائج. جرّب كلمة أقصر، أو استعمل المترجم.</p><button class="btn" data-tr>افتح المترجم</button>'}</div>`;
}
$('#find').oninput = e => { const q = e.target.value.trim(); stop(); fold(q).length > 1 ? search(q) : q || route(); };
$('#find').onkeydown = e => { if (e.key === 'Enter') menu(false); };

/* ---------- المترجم ---------- */
const TR = { from: 'ar', ctl: null, rec: null };
const src = $('#src'), out = $('#out'), info = (m, bad) => { $('#trs').textContent = m; $('#trs').classList.toggle('err', !!bad); };
const LN = { ar: 'العربية', pt: 'البرتغالية البرازيلية' };
const other = () => TR.from === 'ar' ? 'pt' : 'ar';
function dirs() {
  $('#from').textContent = LN[TR.from]; $('#to').textContent = LN[other()];
  src.dir = TR.from === 'ar' ? 'rtl' : 'ltr'; out.dir = TR.from === 'ar' ? 'ltr' : 'rtl'; src.lang = TR.from === 'ar' ? 'ar' : 'pt-BR'; out.lang = TR.from === 'ar' ? 'pt-BR' : 'ar';
  src.placeholder = TR.from === 'ar' ? 'اكتب بالعربية أو اضغط «تكلّم»' : 'Escreva em português'; $('#dia').hidden = TR.from !== 'ar';
}
const setOut = t => { out.textContent = t; $('#sayOut').disabled = $('#cp').disabled = !t; };
const bytes = s => new TextEncoder().encode(s).length;
// الخدمة تقبل 500 بايت في الطلب الواحد، فنقسّم النص عند نهايات الجمل ثم الكلمات
function chunks(t) {
  const r = []; let c = '';
  for (const p of t.match(/[^.!?؟\n]+[.!?؟\n]*|[.!?؟\n]+/g) || []) for (const w of bytes(p) > 480 ? p.match(/\S{1,100}\s*/g) || [] : [p]) { if (c && bytes(c + w) > 480) { r.push(c); c = ''; } c += w; }
  if (c.trim()) r.push(c); return r;
}
// لتبديل الخدمة: غيّر هذه الدالة فقط، وأعد النص المترجم
async function translateChunk(q, from, to, signal) {
  const code = { ar: 'ar', pt: 'pt-BR' };
  const r = await fetch('https://api.mymemory.translated.net/get?' + new URLSearchParams({ q, langpair: `${code[from]}|${code[to]}` }), { signal });
  if (r.status === 429) throw Error('quota');
  const j = await r.json();
  if (j.quotaFinished || +j.responseStatus === 429) throw Error('quota');
  if (+j.responseStatus !== 200 || !j.responseData?.translatedText) throw Error('api');
  return new DOMParser().parseFromString(j.responseData.translatedText, 'text/html').documentElement.textContent;
}
async function translate() {
  const t = src.value.trim(); TR.ctl?.abort();
  if (!t) { setOut(''); return info('اكتب نصاً أو اضغط «تكلّم».'); }
  if (!navigator.onLine) return info('أنت غير متصل بالإنترنت. الدروس تعمل، أما المترجم فيحتاج اتصالاً.', true);
  const ctl = TR.ctl = new AbortController(), timer = setTimeout(() => ctl.abort('timeout'), 20000);
  setOut(''); info('جارٍ الترجمة...');
  try {
    const parts = [];
    for (const c of chunks(t)) parts.push((await translateChunk(c, TR.from, other(), ctl.signal)).trim());
    if (TR.ctl !== ctl) return;
    setOut(parts.join(' ')); info('');
  } catch (e) {
    if (TR.ctl !== ctl || (ctl.signal.aborted && ctl.signal.reason !== 'timeout')) return;
    info(e.message === 'quota' ? 'انتهى الحد اليومي المجاني للترجمة. جرّب غداً أو استعمل Google Translate.' : 'تعذّر الوصول إلى خدمة الترجمة. تحقق من الاتصال وحاول مجدداً.', true);
  } finally { clearTimeout(timer); }
}
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
$('#mic').onclick = () => {
  if (!Rec) return info('متصفحك لا يدعم التعرّف على الصوت. استعمل Chrome أو Edge، أو اكتب النص.', true);
  if (TR.rec) return TR.rec.stop();
  stop();
  const r = TR.rec = new Rec(); let fail = false, got = '';
  r.lang = TR.from === 'ar' ? $('#dia').value : 'pt-BR'; r.interimResults = true;
  r.onresult = e => { got = [...e.results].map(x => x[0].transcript).join(''); src.value = got; };
  r.onerror = e => { if (e.error === 'aborted') { fail = true; return; } fail = true; info({ 'not-allowed': 'الميكروفون محجوب. اسمح به من إعدادات المتصفح.', 'service-not-allowed': 'التعرّف على الصوت غير متاح في هذا المتصفح.', 'no-speech': 'لم نسمع شيئاً. حاول مجدداً.', network: 'التعرّف على الصوت يحتاج إنترنت.', 'audio-capture': 'لم نجد ميكروفوناً.' }[e.error] || 'تعذّر التعرّف على الصوت. حاول مجدداً.', true); };
  r.onend = () => { TR.rec = null; $('#mic').classList.remove('rec'); $('#mic span').textContent = 'تكلّم'; if (!fail) got ? translate() : info('لم نسمع شيئاً. حاول مجدداً.', true); };
  try { r.start(); $('#mic').classList.add('rec'); $('#mic span').textContent = 'إيقاف'; info(TR.from === 'ar' ? 'أسمعك، تكلّم بالعربية...' : 'أسمعك، تكلّم بالبرتغالية...'); } catch { TR.rec = null; info('تعذّر تشغيل الميكروفون.', true); }
};
$('#go').onclick = translate;
src.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) translate(); };
$('#swap').onclick = () => { TR.rec?.abort(); TR.ctl?.abort(); const o = out.textContent; TR.from = other(); if (o) { const s = src.value; src.value = o; setOut(s); } info(''); dirs(); };
$('#clr').onclick = () => { TR.rec?.abort(); TR.ctl?.abort(); src.value = ''; setOut(''); info(''); src.focus(); };
$('#sayOut').onclick = () => speak(out.textContent, out, TR.from === 'ar' ? 'pt-BR' : 'ar-SA');
async function copy(t, m) { try { await navigator.clipboard.writeText(t); toast(m); } catch { toast('تعذّر النسخ. حدّد النص وانسخه يدوياً.'); } }
$('#cp').onclick = () => copy(out.textContent, 'نُسخت الترجمة.');
function drawer(o) { $('#tr').classList.toggle('open', o); $('#tr').inert = !o; $('#openTr').setAttribute('aria-expanded', o); if (o) { menu(false); src.focus(); } else { TR.rec?.abort(); } }
$('#openTr').onclick = () => drawer(!$('#tr').classList.contains('open'));
$('#closeTr').onclick = () => { drawer(false); $('#openTr').focus(); };
document.addEventListener('click', e => { if (e.target.closest('[data-tr]')) drawer(true); });
dirs();

/* ---------- القائمة والوضع والتوجيه ---------- */
function menu(o) { $('#side').classList.toggle('open', o); $('#menu').setAttribute('aria-expanded', o); }
$('#menu').onclick = () => { drawer(false); menu(!$('#side').classList.contains('open')); };
main.addEventListener('click', () => menu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { drawer(false); menu(false); stop(); } });
$('#theme').onclick = () => { const r = document.documentElement; S.theme = r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; save(); };
function route() {
  stop(); media?.stop();
  const [, p, id] = location.hash.split('/');
  const X = window.Sections?.[p];
  X ? X(id && decodeURIComponent(id)) : p === 'l' ? lesson(id) : p === 'u' ? location.replace('#/t/' + id) : p === 'review' ? review() : home();
  $$('.top nav a, .snav a').forEach(a => { const k = a.getAttribute('href').split('/')[1]; (k === (p || '') || (!k && /^[lu]$/.test(p || ''))) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  window.Tutor?.after();
}
addEventListener('hashchange', () => { if (!location.hash.startsWith('#/') && location.hash) return; $('#find').value = ''; menu(false); route(); scrollTo(0, 0); main.focus({ preventScroll: true }); });
const ar = () => { document.documentElement.classList.toggle('noar', !!S.noar); $('#noar').checked = !!S.noar; };
$('#noar').onchange = e => { S.noar = e.target.checked; save(); ar(); };
ar();
window.Core = { voices: lang => voices.filter(v => v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase()), hyLine, tree, isDone, lessons, units, byId, index, windex, plain, drawer, translateChunk, fx, pic, picOf, spell, mixBtn, letterSay, $, $$, S, save, esc, fm, pt, pron, exs, table, quiz, day, main, toast, speak, speakAll, stop, fold, strict, recorder, Rec, route, recHTML: '<div class="row"><button class="btn line" id="rec">ابدأ التسجيل</button><audio id="aud" controls hidden></audio></div>' };
})();
