// حصة اليوم: تجمع كل يوم مراجعة ودرساً وقراءة وسماعاً وكلاماً وختاماً، بترتيب مسار الأستاذ (tutor.js) وحكاية data/story.js
(() => {
const { $, $$, S, save, esc, fx, pt, pron, pic, picOf, plain, main, units, lessons, byId, quiz, speak, speakAll, stop, listen, recorder, recHTML, toast, hyLine, day } = window.Core;
const T = window.Tutor, V = window.Videos, C = window.Classes, ST = window.Story, A = window.Academy, Pron = window.Pron;
// n حصص منتهية، cur حصة مفتوحة، rd نصوص قُرئت، hr مشاهد سمعتها، wd كلمات ضغطتها في القراءة، wr كتاباتك، pt أجزاء الدروس الطويلة، log الأيام
const D = S.dy ||= { n: 0 }; D.min ||= 60; for (const k of ['rd', 'hr', 'wd', 'wr', 'pt', 'log']) D[k] ||= {};
// دقائق خطوات المنهج، ثم دقائق بقية الأجزاء، ومجموعهما مدة الحصة
const CORE = { 30: 15, 60: 36, 90: 60, 120: 80 }, PM = { 30: [3, 5, 0, 4, 3], 60: [5, 7, 5, 5, 3], 90: [6, 8, 6, 7, 4], 120: [8, 10, 8, 10, 5] }, core = () => CORE[D.min], CARDS = { 30: 8, 60: 15, 90: 20, 120: 25 };
const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const seen = s => T.done(s) || S.tp[s.id] === 0, stepOf = id => T.steps.find(s => s.id === id);
// أين وصلت: بعد آخر خطوة نبقى في آخر وحدة حتى لو بقيت خطوات ناقصة
const over = () => T.steps.every(seen), here = () => over() ? units.at(-1) : T.next().u;

/* ---------- كلماتك: من كل خطوة درستها ومن القراءة ---------- */
const W = (p, a) => [p, Pron.text(p.split('|').pop()), a];
function wordsOf(s) {
  const pa = x => { const i = x.indexOf('|'); return W(x.slice(0, i), x.slice(i + 1)); };
  if (s.k === 'l') return s.les.sec.flatMap(x => x.w || []);
  if (s.k === 'k') return C[s.v - 1].w.map(pa);
  if (s.k === 'p') return s.ids.flatMap(i => window.Pictures.find(x => x.id === i).w.map(w => W(w.p, w.a)));
  if (s.k === 'f' && !s.v.startsWith('tudo')) return s.ids.flatMap(i => window.Phrases.find(x => x.id === i).w.map(w => W(w[0], w[1])));
  if (s.k === 'a') return s.ids.flatMap(i => window.Academic.all.filter(w => w.g === i || w.g?.id === i).map(w => W(w.p, w.a)));
  return [];
}
function pool() {
  const m = new Map(), put = w => { if (!m.has(w[0])) m.set(w[0], w); };
  T.steps.forEach(s => { if (seen(s) || D.pt[s.id]?.k) wordsOf(s).forEach(put); });
  lessons.forEach(l => { if (window.Core.isDone(l.id)) l.sec.forEach(x => (x.w || []).forEach(put)); });
  Object.entries(D.wd).forEach(([p, a]) => put(W(p, a)));
  return m;
}
// المستحقة أولاً: ما رأيته من قبل بالأقدم، ثم الجديدة من آخر ما درست
function dueCards(n) {
  const all = [...pool().values()], old = all.filter(w => S.cards[w[0]] && S.cards[w[0]].d <= day()).sort((a, b) => S.cards[a[0]].d - S.cards[b[0]].d), fresh = all.filter(w => !S.cards[w[0]]).reverse();
  const k = Math.max(Math.ceil(n / 2), n - old.length); return [...old.slice(0, n - Math.min(k, fresh.length)), ...fresh.slice(0, k)];
}

/* ---------- تركيب الحصة ---------- */
const sub = (s, p) => { // ماذا ندرس من الدرس الطويل في هذا الجزء
  const h = [...s.les.sec.map(x => plain(x.h)), 'النص', 'الكتابة والاختبار'], a = Math.round(h.length * (p.k - 1) / p.n), b = Math.round(h.length * p.k / p.n); return h.slice(a, Math.max(b, a + 1));
};
const share = it => Math.round(stepOf(it.id).min / (it.n || 1));
function fill(room, skip = []) {
  const out = []; let m = 0;
  for (const s of T.steps.slice(T.next().at)) {
    if (T.done(s) || S.tp[s.id] === 0 || skip.includes(s.id)) continue; if (out.length > 5) break;
    const rem = room - m, p = D.pt[s.id];
    if (p) { const c = s.min / p.n; if (out.length && c > rem * 1.3) break; out.push({ id: s.id, k: p.k + 1, n: p.n }); m += c; if (p.k + 1 < p.n) break; continue; }
    if (s.min <= rem * (out.length ? 1.2 : 1.35)) { out.push({ id: s.id }); m += s.min; continue; }
    const n = Math.max(2, Math.round(s.min / core()));
    if (s.k === 'l' && (!out.length || rem >= s.min / n * .6)) out.push({ id: s.id, k: 1, n });
    else if (!out.length) out.push({ id: s.id });
    break;
  }
  return out;
}
const chKey = i => 's' + i;
function pickRead(st) {
  const u = here(), ss = T.of(u), r = ss.filter(seen).length / ss.length, at = units.indexOf(u), i = ST.findIndex((c, i) => !D.rd[chKey(i)]);
  if (i >= 0) { const c = units.findIndex(x => x.id === ST[i].u), second = ST[i - 1]?.u === ST[i].u; if (!i || c < at || (c === at && r >= (second ? (c ? .8 : .2) : .35)) || over()) return chKey(i); }
  // لا فصل جديد اليوم: نص درس درسته ولم تقرأه بعد، بدءاً بالأحدث
  const l = T.steps.filter(s => s.k === 'l' && !D.rd['l' + s.v] && V.get('l-' + s.v) && (seen(s) || st.some(x => x.id === s.id))).pop(); if (l) return 'l' + l.v;
  // ثم مشاهد الفيديو كنصوص للقراءة، من مستواك
  const v = at > 0 && V.all.find(v => v.lv === u.lv.name && !v.id.startsWith('l-') && !D.rd['v' + v.id]); if (v) return 'v' + v.id;
  const back = ST.map((c, i) => [D.rd[chKey(i)] || 0, i]).filter(x => x[0]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0]; return chKey(back ? back[1] : 0);
}
function pickListen(st, rd) {
  if (D.min < 60 || st.some(x => 'wycktd'.includes(stepOf(x.id).k))) return '';
  const l = T.steps.filter(s => s.k === 'l' && V.get('l-' + s.v) && !D.hr['l-' + s.v] && !(S.vd?.['l-' + s.v]?.q >= .6) && (seen(s) || D.pt[s.id] || st.some(x => x.id === s.id))).pop();
  return l ? 'l-' + l.v : rd[0] === 'v' ? rd.slice(1) : V.all.find(v => v.lv === here().lv.name && !v.id.startsWith('l-') && !D.hr[v.id])?.id || '';
}
function build() {
  const n = D.n + 1, rev = n % 7 === 0, all = over(); let st;
  if (rev || all) { st = []; let m = 0; for (const s of T.steps) if (S.tp[s.id] === 0 && !T.done(s) && m + s.min <= core() * 1.2) { st.push({ id: s.id }); m += s.min; if (st.length > 3) break; } } else st = fill(core());
  const rd = pickRead(st); delete S.dr?.['d:' + rd]; delete S.dr?.['d:fim'];
  D.cur = { n, d: day(), rev: rev || all, st, rd, ou: pickListen(st, rd), dn: {}, was: D.rd[rd] || 0 }; save(); return D.cur;
}
function cur() { // الحصة غير المنتهية تنتظرك كما هي، ولا تتراكم عليك الأيام
  const c = D.cur; if (!c || (c.fin && c.fin !== day()) || c.st.some(x => !stepOf(x.id))) return build();
  if (!c.fin && c.d !== day()) { c.d = day(); delete c.dn.rever; delete c.cards; save(); }
  return c;
}
const stOk = x => { const c = D.cur, s = stepOf(x.id); return !!(c.dn[x.id] || T.done(s) || (!c.rev && S.tp[x.id] === 0)); };
const P = { rever: ['تسخين ومراجعة', '🔥'], ler: ['قراءة وفهم', '📚'], ouvir: ['سماع ومشاهدة', '🎧'], falar: ['كلام وكتابة', '🎤'], fim: ['ختام الحصة', '🏁'] };
function parts() {
  const c = cur(), rd = text(c.rd), o = [{ id: 'rever', t: D.n || pool().size ? 'كلماتك المستحقة اليوم' : 'أول خمس كلمات في حياتك البرازيلية', h: '#/d/rever', ok: !!c.dn.rever }];
  c.st.forEach(x => { const s = stepOf(x.id); o.push({ id: x.id, s, x, t: s.t + (x.n ? ` (الجزء ${x.k} من ${x.n})` : ''), h: T.url(s), ok: stOk(x), min: share(x), e: T.KIND[s.k][1], k: T.KIND[s.k][0] }); });
  o.push({ id: 'ler', t: rd.t, h: '#/d/ler', ok: !!c.dn.ler }); if (c.ou) o.push({ id: 'ouvir', t: V.get(c.ou).t, h: '#/w/' + c.ou, ok: !!c.dn.ouvir });
  o.push({ id: 'falar', t: 'تحكي دقيقة وتكتب ثلاث جمل', h: '#/d/falar', ok: !!c.dn.falar }, { id: 'fim', t: 'أسئلة قصيرة، ثم ماذا تعلمت اليوم', h: '#/d/fim', ok: !!c.fin });
  return o.map(p => P[p.id] ? { ...p, k: P[p.id][0], e: P[p.id][1], min: PM[D.min][Object.keys(P).indexOf(p.id)] } : p);
}
const nextPart = id => { const l = parts(), i = l.findIndex(p => p.id === id); return l.slice(i + 1).find(p => !p.ok) || l.find(p => !p.ok && p.id !== id) || null; };
const mark = id => { D.cur.dn[id] = 1; save(); };
const go = id => { const n = nextPart(id); location.hash = n ? n.h : '#/t'; };

/* ---------- الصفحة الرئيسية للأستاذ ---------- */
const num = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : n < 11 ? n + ' ' + few : n + ' ' + many, mins = n => num(n, 'دقيقة', 'دقيقتين', 'دقائق', 'دقيقة'), days = n => num(n, 'يوم واحد', 'يومان', 'أيام', 'يوماً');
// يوم راحة واحد لا يقطع السلسلة
function streak() { let n = 0, d = day(), miss = 0; if (!D.log[d]) d--; for (; miss < 2; d--) D.log[d] ? (n++, miss = 0) : miss++; return n; }
const week = () => { const t = day(), N = ['خميس', 'جمعة', 'سبت', 'أحد', 'اثنين', 'ثلاثاء', 'أربعاء']; return `<ol class="wk" aria-label="آخر سبعة أيام">${[6, 5, 4, 3, 2, 1, 0].map(k => `<li class="${D.log[t - k] ? 'ok' : ''}${k ? '' : ' now'}"><small>${k ? N[(t - k) % 7] : 'اليوم'}</small><i>${D.log[t - k] ? '✓<span class="sr"> أنهيت حصة</span>' : '·'}</i></li>`).join('')}</ol>`; };
function pace() {
  const u = T.next().u, m = T.steps.filter(s => s.u.lv === u.lv && !T.done(s)).reduce((a, s) => a + s.min, 0), d = Math.ceil(m / core() * 7 / 6); return d < 1 ? '' : `بهذا الوقت كل يوم تنهي ${u.lv.name} بعد ${d < 45 ? days(d) : 'نحو ' + num(Math.round(d / 30), 'شهر', 'شهرين', 'أشهر', 'شهراً')}.`;
}
function home(host) {
  const c = cur(), l = parts(), n = l.find(p => !p.ok), h = new Date().getHours(), left = l.filter(p => !p.ok).reduce((a, p) => a + p.min, 0), any = l.some(p => p.ok), u = here(), sk = streak(), w = D.wr[c.n];
  const main1 = l.find(p => p.s), say = c.fin ? 'انتهت حصتك. ارتح، فالدماغ يثبّت الكلمات وأنت نائم.' : any ? 'نكمل من المكان الذي وقفنا فيه.' : c.rev ? 'اليوم يوم مراجعة: لا درس جديد. نثبّت ما تعلمناه ونرجع إلى ما بقي ناقصاً.' : main1 ? `موضوعنا اليوم: ${main1.s.t}. نسخّن، ندرس، نقرأ، نسمع، ثم تتكلم أنت.` : 'نراجع ونقرأ ونتكلم.';
  const hy = h < 12 ? ['Bom dia! Vamos estudar?', 'صباح الخير! ندرس؟'] : h < 18 ? ['Boa tarde! Vamos estudar?', 'مساء الخير! ندرس؟'] : ['Boa noite! Vamos estudar?', 'مساء الخير! ندرس؟'], bye = ['Muito bem! Até amanhã!', 'أحسنت! إلى الغد!'];
  return `<h1>مع الأستاذ</h1><section class="nextc day">${pic('👨‍🏫', 110)}<div><p>الحصة ${c.n} · ${u.lv.name} · ${esc(u.t)}</p>${hyLine(c.fin ? bye : hy, u.lv.id === 'a1')}<h2>${esc(say)}</h2>${n ? `<p>${any ? 'بقي' : 'المدة'} نحو ${mins(left)}.</p><a class="btn" href="${n.h}">${any ? 'كمّل: ' + n.k : 'ابدأ حصة اليوم'}</a>` : `<div class="row"><button class="btn line" id="more">أريد حصة إضافية الآن</button></div>`}</div></section>
  <h2>${c.fin ? 'ما أنجزته اليوم' : 'حصة اليوم بالترتيب'}</h2><ol class="path one dayl">${l.map((p, i) => `<li class="${p.ok ? 'ok' : ''}"><a href="${p.h}"${p === n ? ' class="now"' : ''}>${pic(p.e, 40)}<span><small>${p.k} · ${mins(p.min)}</small><b>${esc(p.t)}</b>${p.x?.n ? `<small>${esc(sub(p.s, p.x).join('، '))}</small>` : ''}</span><i>${p.ok ? '✓' : p === n ? 'هنا' : i + 1}</i></a></li>`).join('')}</ol>
  <div class="dayi"><section><h3>أيامك</h3>${week()}<p>${sk > 1 ? `${days(sk)} متتابعة. ` : ''}${D.n ? `أنهيت ${num(D.n, 'حصة واحدة', 'حصتين', 'حصص', 'حصة')}.` : 'أول علامة تنتظرك اليوم.'} يوم راحة واحد لا يقطع السلسلة، والحصة التي لم تكملها تنتظرك كما هي.</p></section>
  <section><h3>كم دقيقة عندك كل يوم؟</h3><div class="row tmin" role="group" aria-label="مدة الحصة">${Object.keys(CORE).map(m => `<button type="button" class="btn sm${+m === D.min ? '' : ' line'}" data-m="${m}" aria-pressed="${+m === D.min}">${m} دقيقة</button>`).join('')}</div><p>${pace()} الدرس الطويل أقسّمه لك على أكثر من يوم.</p></section></div>
  <p class="tlinks"><a href="#/d/historia">حكاية يارا: ${ST.filter((x, i) => D.rd[chKey(i)]).length} من ${ST.length} فصلاً</a> <a href="#/d/caderno">دفتر كتاباتك</a> <a href="#/review">كل بطاقات المراجعة</a></p>`;
}
function bindHome() {
  $$('[data-m]').forEach(b => b.onclick = () => {
    D.min = +b.dataset.m; const c = D.cur;
    if (!c.fin && !c.rev) { const ok = c.st.filter(stOk), m = ok.reduce((a, x) => a + share(x), 0); c.st = [...ok, ...(core() - m >= 8 || !ok.length ? fill(core() - m, ok.map(x => x.id)) : [])]; if (!c.dn.ouvir) c.ou = pickListen(c.st, c.rd); delete c.cards; }
    save(); window.Core.route(); $(`[data-m="${D.min}"]`)?.focus();
  });
  if ($('#more')) $('#more').onclick = () => { build(); window.Core.route(); scrollTo(0, 0); };
}

/* ---------- أجزاء الحصة ---------- */
const frame = (id, h1, lead, body) => {
  const l = parts(), i = l.findIndex(p => p.id === id), c = D.cur;
  main.innerHTML = `<div class="in"><p class="crumb"><a href="#/t">حصة اليوم</a> / ${i + 1} من ${l.length}</p>${dots(l, id)}<h1>${h1}</h1><p class="lead">${lead}</p>${body}<div class="tbox" id="dn"></div></div>`; foot(id, c);
};
const dots = (l, id) => `<nav class="dts" aria-label="أجزاء حصة اليوم">${l.map(p => `<a href="${p.h}" class="${p.ok ? 'ok' : ''}"${p.id === id ? ' aria-current="step"' : ''} title="${esc(p.k)}">${pic(p.e, 26)}<span class="sr">${esc(p.k)}${p.ok ? '، تم' : ''}</span></a>`).join('')}</nav>`;
const WAIT = { rever: 'راجع البطاقات، أو انتقل إن كان وقتك ضيقاً.', ler: 'أجب عن الأسئلة الثلاثة، ثم انتقل.', falar: 'تكلّم واكتب، ثم انتقل.' };
function foot(id) {
  const b = $('#dn'); if (!b) return; const n = nextPart(id), ok = D.cur.dn[id];
  b.innerHTML = `<p role="status">${ok ? 'أنهيت هذا الجزء ✓' : WAIT[id]}</p>${n ? `<p>بعده: <b>${n.k}</b>، ${esc(n.t)}</p>` : ''}<div class="row"><button class="btn" id="dgo">${n ? 'التالي' : 'رجوع إلى حصة اليوم'}</button><a class="btn line" href="#/t">حصة اليوم</a></div>`;
  $('#dgo').onclick = () => { mark(id); go(id); };
}
const FIRST = [['Oi!', 'مرحباً!'], ['Tudo bem?', 'كيف الحال؟'], ['Por favor', 'من فضلك'], ['Obrigado / Obrigada', 'شكراً (يقولها الرجل / تقولها المرأة)'], ['Tchau!', 'مع السلامة!']];
function rever() {
  const c = cur(), m = pool(), N = CARDS[D.min] * (c.rev ? 2 : 1);
  if (!m.size) { frame('rever', 'تسخين ومراجعة', 'لم ندرس كلمات بعد، فخذ هذه الخمس هدية. اسمع كل واحدة وكررها ثلاث مرات.', `<div class="exs">${FIRST.map(([p, a]) => `<div>${pt(p.replace(' / ', ', '))}${pron(p.replace(' / ', ', '))}<span class="ar">${a}</span></div>`).join('')}</div>`); return; }
  c.cards ||= dueCards(N).map(w => w[0]); c.cn ||= c.cards.length; save();
  frame('rever', 'تسخين ومراجعة', 'قل الجواب بصوت عالٍ قبل أن تكشفه. التي تتذكرها تغيب مدة أطول، والتي تنساها ترجع إليك.', '<div id="cb"></div>');
  const q = c.cards.map(p => m.get(p)).filter(Boolean), total = Math.max(c.cn, q.length), b = $('#cb');
  const show = () => {
    if (!q.length) { c.cards = []; c.dn.rever = 1; save(); b.innerHTML = `<div class="bigc">${pic('🔥', 100)}<h2>${total ? 'سخّنّا! راجعت كل البطاقات.' : 'لا كلمات مستحقة اليوم. ذاكرتك ممتازة.'}</h2></div>`; return foot('rever'); }
    const w = q[0], k = S.cards[w[0]], isNew = !k, rec = k && k.b >= 2, g = picOf(w[0], w[2]); // بعد نجاحين تنقلب البطاقة: من العربي إلى البرتغالي
    b.innerHTML = `<div class="bar"><i style="width:${(total - q.length) / total * 100}%"></i></div><div class="bigc">${g ? pic(g.e, 110) : ''}<p>${isNew ? 'كلمة جديدة في المراجعة' : rec ? 'كيف تقولها بالبرتغالية؟' : 'ماذا تعني؟'}</p>${rec ? `<h2>${esc(plain(w[2]))}</h2>` : pt(w[0])}<div id="ca"><button class="btn" id="cs">اكشف الجواب</button></div></div>`;
    $('#cs').onclick = () => {
      $('#ca').innerHTML = `${rec ? pt(w[0]) + '<br>' : ''}${pron(w[0].split('|').pop())}${rec ? '' : `<h2>${esc(plain(w[2]))}</h2>`}<div class="row"><button class="btn" id="cy">عرفتها</button><button class="btn line" id="cx">نسيتها</button></div>`;
      if (rec) speak($('#ca .pt').dataset.say, $('#ca .pt'));
      const end = ok => { const o = S.cards[w[0]]?.b ?? 0; S.cards[w[0]] = ok ? { b: Math.min(o + 1, 5), d: day() + [1, 2, 4, 8, 16, 30][o] } : { b: 0, d: day() }; q.shift(); if (!ok) q.push(w); c.cards = q.map(x => x[0]); save(); show(); };
      $('#cy').onclick = () => end(true); $('#cx').onclick = () => end(false); $('#cy').focus({ preventScroll: true });
    };
  };
  show();
}

// نص القراءة: فصل من الحكاية أو نص درس
function text(k) {
  if (k[0] === 's') { const i = +k.slice(1), c = ST[i]; return { k, i, ch: c, t: `حكاية يارا، الفصل ${i + 1}: ${c.t}`, pt: c.pt, l: c.l, q: c.q }; }
  if (k[0] === 'v') { const v = V.get(k.slice(1)); return { k, t: v.t, pt: v.pt, l: v.l.map(r => [r.p, r.a, V.who(v, r.w).ar]), q: V.questions(v) }; }
  const l = byId(k.slice(1)), v = V.get('l-' + l.id); return { k, t: l.x[0], l: l.x[1].map(r => [r[1], r[2], r[0]]), q: V.questions(v) };
}
const tap = p => p.split(' ').map(t => `<span class="nw">${esc(t).replace(Pron.RE, w => `<button type="button" class="rw" data-say="${w}">${w}</button>`)}</span>`).join(' ');
// أسئلة B1 وB2 بالبرتغالية: نجعل السؤال نفسه مسموعاً
const ask = q => q.map(x => /[\u0621-\u064a]/.test(x.q) ? x : { ...x, q: `[[${x.q}]]` });
function readHTML(x) {
  return `<section class="blk"><h2>1. اسمع أولاً</h2><p>اسمع النص كله مرة ولا تقرأ. ما الكلمات التي عرفتها؟</p><div class="row"><button class="btn" id="ra">شغّل النص كله</button><button class="btn line" id="rx">إيقاف</button></div></section>
  <section class="blk"><h2>2. اقرأ وافهم</h2><p>اقرأ سطراً سطراً. اضغط أي كلمة لتسمعها وترى معناها، وسأعيدها إليك في المراجعة. افتح الترجمة بعد أن تحاول.</p><div class="row"><button class="btn line sm" id="rt" aria-pressed="false">أظهر كل الترجمة</button></div>
  <div class="rtx">${x.pt ? `<h3 lang="pt-BR" dir="ltr">${esc(x.pt)}</h3>` : ''}${x.l.map(([p, a, who], i) => `<div class="rd rl" data-i="${i}">${who ? `<small>${esc(who)}</small>` : ''}<p lang="pt-BR" dir="ltr">${tap(p)}</p><p class="rm" role="status" hidden></p><p class="ar" hidden>${esc(a)}</p><div class="row"><button type="button" class="btn line sm rp" data-say="${esc(p.replace(/^— | — /g, ' ').trim())}">اسمع السطر</button><button type="button" class="btn line sm" data-tr1>الترجمة</button><button type="button" class="btn line sm" data-want="${esc(p)}">اقرأ وافحص نطقي</button></div><div class="res" role="status"></div></div>`).join('')}</div></section>
  <section class="blk"><h2>3. هل فهمت؟</h2><p>ارجع إلى النص إن احتجت. القارئ الجيد يعود ليتأكد.</p><div id="quiz"></div></section>`;
}
function bindRead(x, done) {
  $('#ra').onclick = () => speakAll($$('.rp')); $('#rx').onclick = stop;
  const tr = (d, on) => { $('.ar', d).hidden = !on; $('[data-tr1]', d).textContent = on ? 'أخفِ الترجمة' : 'الترجمة'; };
  $('#rt').onclick = e => { const on = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', on); e.target.textContent = on ? 'أخفِ كل الترجمة' : 'أظهر كل الترجمة'; $$('.rl').forEach(d => tr(d, on)); };
  $('.rtx').addEventListener('click', e => {
    const d = e.target.closest('.rl'), w = e.target.closest('.rw'); if (!d) return;
    if (e.target.closest('[data-tr1]')) return tr(d, $('.ar', d).hidden);
    const f = e.target.closest('[data-want]'); if (f) return listen(f);
    if (w) { const p = w.dataset.say, a = V.mean(p), o = $('.rm', d), k = p.toLowerCase(); o.hidden = false; o.innerHTML = `<b lang="pt-BR">${esc(p)}</b> ${pron(p)} ${a ? esc(plain(a)) : 'معناها في ترجمة السطر.'}`; if (!a) tr(d, true); else if (k.length > 2 && !D.wd[k] && Object.keys(D.wd).length < 400) { D.wd[k] = plain(a); save(); } }
  });
  quiz({ q: ask(x.q) }, r => done(r), 'd:' + x.k);
}
function ler() {
  const c = cur(), x = text(c.rd), again = c.was, pv = x.i && ST[x.i - 1];
  frame('ler', esc(x.t), x.ch ? (again ? 'قرأت هذا الفصل من قبل. اقرأه اليوم دون أن تفتح الترجمة.' : pv ? `وقفنا عند: «${esc(pv.l.at(-1)[1])}»` : 'يارا خبّازة من عمّان وصلت إلى ساو باولو ومعها رسالة قديمة. تكبر لغتها مع لغتك، فصلاً بعد فصل.') : c.rd[0] === 'v' ? 'مشهد من مستواك. اقرأه كقصة قصيرة، وتخيّل المكان والأصوات.' : 'نص من درس درسته. اليوم تقرؤه وحدك.', readHTML(x));
  bindRead(x, () => { if (!c.dn.ler) { D.rd[c.rd] = (D.rd[c.rd] || 0) + 1; c.dn.ler = 1; save(); } foot('ler'); });
}
function falar() {
  const c = cur(), x = text(c.rd), L = window.DayTalk[here().lv.id], task = x.ch && !c.was ? x.ch.say : L[c.n % L.length], old = D.wr[c.n - 1];
  const help = mix(x.l.filter(r => r[0].length < 75)).slice(0, 4);
  frame('falar', 'كلام وكتابة', 'الآن دورك. الخطأ مسموح، والسكوت هو الممنوع.', `<div class="teach">${pic('🎤', 88)}<div class="bd"><p>${fx(task.replace(/(?<![-A-Za-zÀ-ÿ])[A-Za-zÀ-ÿ]{2,}(?:\.{3})?(?: [A-Za-zÀ-ÿ]+(?:\.{3})?)*|(?<![-A-Za-zÀ-ÿ])[A-Z](?: [A-Za-zÀ-ÿ]+(?:\.{3})?)+/g, '[[$&]]'))}</p></div></div>
  <section class="blk"><h2>1. تكلّم دقيقة</h2><p>سجّل نفسك ثم اسمع. أعد التسجيل مرة ثانية، وستلاحظ الفرق. التسجيل يبقى على جهازك.</p>${recHTML}<details class="acc"><summary>جمل تساعدك</summary><div class="exs">${help.map(([p, a]) => `<div>${pt(p)}${pron(p)}<span class="ar">${esc(a)}</span></div>`).join('')}</div></details></section>
  <section class="blk"><h2>2. اكتب ثلاث جمل</h2><p>اكتب ما قلته. يُحفظ في دفترك وحده.</p><label class="lbl" for="dw">كتابة اليوم بالبرتغالية</label><textarea id="dw" rows="4" dir="ltr" lang="pt-BR" spellcheck="true">${esc(D.wr[c.n]?.t || '')}</textarea><p class="cnt" id="dc" role="status"></p><div class="row"><button class="btn line sm" id="dh">اسمع ما كتبت</button><button class="btn line sm" id="dk">انسخه ليصححه Claude</button></div>${old ? `<details class="acc"><summary>ما كتبته في الحصة السابقة</summary><p dir="ltr" lang="pt-BR">${esc(old.t)}</p></details>` : ''}</section>`);
  recorder(); const t = $('#dw'), cnt = () => { const n = (t.value.match(Pron.RE) || []).length; $('#dc').textContent = n ? `${num(n, 'كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة')}، محفوظة.` : 'لم تكتب بعد.'; }; cnt();
  t.oninput = () => { if (t.value.trim()) D.wr[c.n] = { d: day(), q: task, t: t.value.slice(0, 2000) }; else delete D.wr[c.n]; save(); cnt(); };
  $('#dh').onclick = () => t.value.trim() ? speak(t.value, null) : toast('اكتب جملة أولاً.');
  $('#dk').onclick = async () => { if (!t.value.trim()) return toast('اكتب جملة أولاً.'); window.open(window.Core.CLAUDE, '_blank', 'noopener'); try { await navigator.clipboard.writeText(`صحّح كتابتي بالبرتغالية البرازيلية. مستواي ${here().lv.name}. اشرح كل خطأ بالعربية بجملة واحدة، ثم اكتبها كما يقولها برازيلي.\nالموضوع: ${task}\n\n${t.value}`); toast('نُسخت كتابتك. الصقها في صفحة المحادثة.'); } catch { toast('انسخ النص والصقه في صفحة المحادثة.'); } };
}
// أسئلة الختام: أخطاؤك السابقة أولاً، ثم كلمات اليوم، ثم كلمات أقدم
function endQs() {
  const c = D.cur, N = c.rev ? 12 : 6, q = (S.er || []).slice(0, N / 2).map(x => x.q), m = [...pool().values()].filter(w => plain(w[2]).length < 60 && w[0].length < 50 && w[0].split('|')[0].length > 1 && !/صوته|أصوات|مثال:/.test(w[2])), now = c.st.flatMap(x => stOk(x) ? wordsOf(stepOf(x.id)) : []).map(w => w[0]);
  const src = m.length > 5 ? m : FIRST.map(([p, a]) => W(p.replace(' / ', ', '), a)), ws = [...mix(src.filter(w => now.includes(w[0]))), ...mix(src.filter(w => !now.includes(w[0])))];
  for (const w of ws) {
    if (q.length >= N) break; const a = plain(w[2]), p = w[0].split('|')[0], say = w[0].split('|').pop(), oth = mix(src.filter(o => plain(o[2]) !== a && o[0].split('|')[0] !== p)), k = q.length % 3, e = `[[${w[0]}]] = ${a}`;
    if (k === 1) q.push({ q: `كيف تقول: «${a}»؟`, o: [p, ...new Set(oth.map(o => o[0].split('|')[0]))].slice(0, 3), e });
    else q.push({ q: k ? 'اسمع واختر المعنى' : `ماذا تعني [[${w[0]}]]؟`, ...(k ? { s: say } : {}), o: [a, ...new Set(oth.map(o => plain(o[2])))].slice(0, 3), e });
  }
  return q;
}
function fim() {
  const c = cur(), l = parts(), miss = l.filter(p => !p.ok && p.id !== 'fim');
  if (!c.q) { c.q = endQs(); save(); }
  main.innerHTML = `<div class="in"><p class="crumb"><a href="#/t">حصة اليوم</a> / ختام</p>${dots(l, 'fim')}<h1>ختام الحصة ${c.n}</h1><p class="lead">${c.q.length} أسئلة سريعة: من أخطائك السابقة ومن كلمات اليوم.</p><div id="quiz"></div><div id="sm"></div></div>`;
  const sum = () => {
    const st = c.st.filter(stOk), nw = new Set(st.flatMap(x => wordsOf(stepOf(x.id)).map(w => w[0]))).size;
    $('#sm').innerHTML = `<div class="tbox"><h2>ماذا فعلت اليوم</h2><ul>${st.map(x => `<li>${T.KIND[stepOf(x.id).k][0]}: ${esc(stepOf(x.id).t)}${x.n ? `، الجزء ${x.k} من ${x.n}` : ''}</li>`).join('')}${c.dn.ler ? `<li>قرأت: ${esc(text(c.rd).t)}</li>` : ''}${nw ? `<li>مررت على ${num(nw, 'كلمة أو عبارة واحدة', 'كلمتين', 'كلمات وعبارات', 'كلمة وعبارة')}، وستعود إليك في المراجعة</li>` : ''}${D.wr[c.n] ? '<li>كتبت بالبرتغالية في دفترك</li>' : ''}<li>نتيجة الختام: ${Math.round(c.end * 100)}%</li></ul>${miss.length && !c.fin ? `<p>بقي من الحصة: ${miss.map(p => `<a href="${p.h}">${p.k}</a>`).join('، ')}. ما تتركه من الدروس يأتيك في الحصة القادمة.</p>` : ''}<div class="row">${c.fin ? '<a class="btn" href="#/t">رجوع إلى الأستاذ</a>' : `<button class="btn" id="fin">أغلق حصة اليوم</button>${miss.length ? `<a class="btn line" href="${miss[0].h}">كمّل الباقي أولاً</a>` : ''}`}</div></div>`;
    if ($('#fin')) $('#fin').onclick = () => { c.fin = day(); D.n = c.n; D.log[day()] = (D.log[day()] || 0) + parts().filter(p => p.ok).reduce((a, p) => a + p.min, 0); save(); location.hash = '#/t'; toast(`أنهيت الحصة ${c.n}. إلى الغد!`); };
  };
  quiz({ q: c.q }, r => { if (c.end == null) { c.end = r; save(); } sum(); $('#sm').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 'd:fim');
  if (c.end != null) sum();
}

/* ---------- الحكاية كلها والدفتر ---------- */
function historia() {
  const open = ST.findIndex((c, i) => !D.rd[chKey(i)]);
  main.innerHTML = `<div class="in"><p class="crumb"><a href="#/t">مع الأستاذ</a> / الحكاية</p><h1>حكاية يارا</h1><p class="lead">خبّازة من عمّان، ورسالة عمرها ستون سنة، ومدينة لا تعرفها. فصلان في كل وحدة، وكل فصل بقواعد وحدته. يفتح لك الأستاذ الفصول في حصصك اليومية، وتستطيع أن تعيد أي فصل هنا.</p>${A.levels.map(l => `<section class="blk"><h2>${l.name}</h2><ul class="list">${ST.map((c, i) => [c, i]).filter(([c]) => c.u.startsWith(l.id)).map(([c, i]) => `<li>${D.rd[chKey(i)] || i === open ? `<a href="#/d/c${i + 1}">${i + 1}. ${esc(c.t)}<small>${D.rd[chKey(i)] ? '✓ قرأته' : 'التالي'}</small></a>` : `<span class="lk">${i + 1}. ${esc(c.t)}<small>لم يحن وقته</small></span>`}</li>`).join('')}</ul></section>`).join('')}</div>`;
}
function chapter(i) {
  const x = text(chKey(i)); delete S.dr?.['d:' + x.k];
  main.innerHTML = `<div class="in"><p class="crumb"><a href="#/t">مع الأستاذ</a> / <a href="#/d/historia">حكاية يارا</a></p><h1>${i + 1}. ${esc(x.ch.t)}</h1>${readHTML(x)}<nav class="pn" aria-label="فصول الحكاية">${i ? `<a class="btn line" href="#/d/c${i}">الفصل السابق</a>` : '<span></span>'}<a class="btn line" href="#/d/historia">كل الفصول</a></nav></div>`;
  bindRead(x, () => { D.rd[x.k] = (D.rd[x.k] || 0) + 1; const c = D.cur; if (c && c.rd === x.k && !c.fin) c.dn.ler = 1; save(); });
}
function caderno() {
  const l = Object.entries(D.wr).sort((a, b) => b[0] - a[0]);
  main.innerHTML = `<div class="in"><p class="crumb"><a href="#/t">مع الأستاذ</a> / الدفتر</p><h1>دفتر كتاباتك</h1><p class="lead">${l.length ? 'اقرأ أول صفحة كتبتها، ثم آخر صفحة. هذا هو تقدّمك.' : 'ما زال فارغاً. ستكتب أول ثلاث جمل في حصة اليوم.'}</p>${l.map(([n, w]) => `<section class="blk"><h3>الحصة ${n}</h3><p>${esc(w.q)}</p><div class="exs"><div>${w.t.split('\n').filter(x => x.trim()).map(x => pt(x.trim())).join('<br>')}</div></div></section>`).join('')}</div>`;
}
const PAGES = { rever, ler, falar, fim, historia, caderno };
window.Sections.d = id => { const ch = /^c(\d+)$/.exec(id || ''); PAGES[id] ? PAGES[id]() : ch && ST[ch[1] - 1] ? chapter(ch[1] - 1) : location.replace('#/t'); };

window.Daily = {
  home, bindHome, pool, core, cur, parts, build,
  steps: () => cur().st.map(x => stepOf(x.id)),
  // خطوة من المسار داخل حصة اليوم: ما الجزء المطلوب وما الذي بعدها
  step(s) { const c = D.cur, x = c && !c.fin && c.st.find(x => x.id === s.id); if (!x) return null; const n = nextPart(s.id); return { x, n, part: x.n && x.k < x.n, say: x.n ? sub(s, x) : null }; },
  leave(s) { const x = D.cur.st.find(x => x.id === s.id), first = !D.cur.dn[s.id]; if (x.n && x.k < x.n) { if (first) D.pt[s.id] = { k: x.k, n: x.n }; } else delete D.pt[s.id]; mark(s.id); go(s.id); },
  // الحلقة التي يختارها الأستاذ للسماع
  bar(h) {
    const c = D.cur; if (!c?.ou || c.fin || c.dn.ouvir || h !== '#/w/' + c.ou) return false; const n = nextPart('ouvir');
    $('#tt').innerHTML = `<div class="in tt"><p class="crumb"><a href="#/t">حصة اليوم</a> / سماع</p><div class="tsay">${pic('🎧', 48)}<div><p><b>سماع ومشاهدة.</b> شاهد المشهد مرة بلا توقف، ثم مرة وأنت تكرر بعد كل جملة.</p></div></div></div>`;
    $('#tn').innerHTML = `<div class="in tn"><div class="tbox"><p>انتهيت من المشاهدة؟</p>${n ? `<p>بعدها: <b>${n.k}</b>، ${esc(n.t)}</p>` : ''}<div class="row"><button class="btn" id="ogo">التالي</button><a class="btn line" href="#/t">حصة اليوم</a></div></div></div>`;
    $('#ogo').onclick = () => { D.hr[c.ou] = 1; mark('ouvir'); go('ouvir'); }; return true;
  }
};
window.Core.route();
})();
