// مسار الأستاذ: يجمع دروس المنهج وكل النشاطات في خطوات متسلسلة (الترتيب في data/path.js)
(() => {
const { $, $$, S, save, esc, fm, fx, pt, pron, pic, picOf, plain, main, units, byId, tree, quiz, speak, speakAll, recorder, recHTML, toast, ruleHTML, ruleDrill, legend, video } = window.Core;
const C = window.Classes, R = window.Rules, G = window.G, P = window.Path, RT = window.Reading.texts, A = window.Academy;
S.tp ||= {}; S.ux ||= {};
// النوع: [الاسم, صورة, دقائق, ماذا يقول الأستاذ]
const KIND = {
  l: ['درس', '📖', 25, 'درس جديد. اقرأ الشرح واسمع كل كلمة، ثم النص، ثم الكتابة والاختبار في آخر الصفحة.'],
  k: ['حصة كلام', '🗣️', 20, 'حصة خفيفة تجعلك تتكلم اليوم: صوت واحد، وصفة جملة، ومحادثة قصيرة.'],
  s: ['أسرار النطق', '👂', 12, 'أصوات تحتاجها الآن. اسمع كل كلمة وكررها مرتين، ثم جرّب التدريب في آخر الصفحة.'],
  b: ['الحروف', '🔤', 15, 'اسمع اسم كل حرف ومثاله. افتح أي حرف لتعرف كل أصواته.'],
  p: ['كلمات بالصور', '🖼️', 10, 'اسمع الكلمات مع صورها أولاً، ثم العب «اسمع واختر» مرة واحدة على الأقل.'],
  r: ['قراءة', '📚', 10, 'اقرأ أنت أولاً بصوت عالٍ، ثم اسمع وقارن.'],
  g: ['قاعدة بالتفصيل', '🧩', 20, 'هذا الفصل يجمع كل ما يخص القاعدة في مكان واحد، وفي آخره تدريب.'],
  v: ['أفعال', '⚙️', 10, 'اسمع التصريف كاملاً، كرره، ثم أجب في التدريب عشر مرات.'],
  m: ['تركيب جمل', '🧱', 10, 'ركّب عشر جمل مختلفة، وقل كل جملة بصوتك قبل أن تسمعها.'],
  f: ['جمل للحفظ', '💬', 10, 'احفظ خمس جمل اليوم بالبطاقات. الباقي يأتي مع المراجعة.'],
  t: ['محادثة', '🎭', 10, 'اسمعها مرتين، ثم اضغط «مثّل الدور معي» وقل دورك.'],
  d: ['مثّل نص الدرس', '🎬', 10, 'النص الذي قرأته صار مشهداً. خذ دوراً وقله دون أن تنظر.'],
  c: ['من الواقع', '🎧', 8, 'اسمع العبارة من خمسة أشخاص مختلفين، وكرر بعد كل واحد منهم.'],
  w: ['حلقة كرتون', '🎬', 12, 'شاهد المشهد مرة كاملة، واقرأ شرحي حين يتوقف. ثم خذ دوراً، وأجب عن الأسئلة الثلاثة.'],
  y: ['فيديو', '📺', 12, 'لا تحاول أن تفهم كل شيء. اصطد الكلمات المكتوبة، ثم نفّذ المهمة.'],
  x: ['مراجعة الوحدة', '🔁', 10, 'قبل الاختبار نراجع كلمات الوحدة. التي تنساها تعود إليك.'],
  q: ['مهمة كلام', '🎤', 15, 'الآن تستعمل كل ما تعلمته. تكلّم، ولا تخف من الخطأ.'],
  a: ['أكاديمي', '🎓', 12, 'مصطلحات من المدرسة والعلم والحياة. اسمع كل كلمة مع جملتها، ثم حلّ الاختبار السريع في آخر الصفحة.'],
  e: ['اختبار الوحدة', '🏆', 10, 'أسئلة من كل دروس الوحدة. النجاح من 60%.']
};
const nice = s => s.replace(/_/g, ' ');
const TAB = { silabas: 'المقاطع', metodo: 'كيف تقرأ أي كلمة', palavras: 'كلمات', frases: 'جمل وتنفّس', leitor: 'قارئ النصوص' };
const find = { w: v => window.Videos.get(v).t, a: v => window.Academic.groups.find(g => g.id === v).ar, k: v => C[v - 1].t, s: v => R.find(r => r.id === v).t, p: v => window.Pictures.find(x => x.id === v).ar, g: v => G.find(x => x.id === v).t, v: v => v, f: v => v.startsWith('tudo') ? 'كل الجمل' : window.Phrases.find(x => x.id === v).ar, t: v => window.Talks.find(x => x.id === v).t, y: v => window.Clips.find(x => x.id === v).t, c: nice, m: () => '30 وصفة جملة', r: v => v.startsWith('textos') ? RT[v.split('~')[1]][1] : TAB[v] };
const steps = [];
for (const u of units) P[u.id][2].split(' ').forEach((tok, i, a) => {
  const num = /^\d/.test(tok), [k, v = ''] = num ? ['l', `${u.id}-${tok}`] : tok.split(':'), ids = v ? v.split(',') : [];
  const les = k === 'l' ? byId(v) : k === 'd' ? byId(`${u.id}-${v}`) : null;
  const t = les ? (k === 'd' ? les.x[0] : les.t) : { b: 'كل الحروف بأمثلتها', m: v ? find.m() : 'بدّل الفاعل والفعل والزمن', x: 'كلمات ' + u.t, q: P[u.id][1], e: u.t, v: v ? ids.join('، ') : 'تدريب على كل الأفعال' }[k] || ids.map(find[k]).join('، ');
  const nat = x => ({ w: '#/w/' + x, a: '#/a/' + x, l: '#/l/' + v, k: '#/t/' + x, b: '#/b', p: '#/p/' + x, r: '#/r/' + x, g: '#/g/' + x, v: '#/v' + (x ? '/' + encodeURIComponent(x) : ''), m: '#/m' + (x ? '/' + x : ''), f: '#/f/' + x, t: '#/f/t-' + x, d: `#/f/l-${u.id}-${x}`, c: '#/c/' + encodeURIComponent(nice(x || '')) }[k]);
  steps.push({ id: u.id + '~' + tok, u, k, v, ids, t: plain(t), les, nat, i, n: a.length, min: k === 'l' ? les.min || 25 : KIND[k][2], at: steps.length });
});
const BY = new Map(steps.map(s => [s.id, s])), OWN = 'sxqey', of = u => steps.filter(s => s.u === u), url = s => '#/t/' + encodeURIComponent(s.id);
const graded = { w: s => S.vd?.[s.v]?.q >= .6, a: s => s.ids.every(x => S.ac?.[x] >= .6), l: s => window.Core.isDone(s.v), k: s => S.cl?.[s.v] >= .6, g: s => S.gram?.[s.v] >= .6, e: s => S.ux[s.u.id] >= .6 };
const done = s => graded[s.k] ? graded[s.k](s) : !!S.tp[s.id];
// التالي = أول خطوة لم تُنجز ولم تُؤجَّل، فلا يتغير مكانك إن فتحت درساً متقدماً
const next = () => steps.find(s => !done(s) && S.tp[s.id] !== 0) || steps.find(s => !done(s)) || steps.at(-1);
const today = () => window.Daily.steps();
const pct = l => Math.round(l.filter(done).length / l.length * 100);
const words = u => { const m = new Map(); window.Core.lessons.filter(l => l.u === u && !l.quick).forEach(l => l.sec.forEach(s => (s.w || []).forEach(w => m.set(w[0], w)))); return [...m.values()]; };
const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

/* ---------- صفحات المسار ---------- */
const row = s => `<li class="${done(s) ? 'ok' : S.tp[s.id] === 0 ? 'half' : ''}"><a href="${url(s)}"${s === next() ? ' class="now"' : ''}>${pic(KIND[s.k][1], 40)}<span><small>${KIND[s.k][0]} · ${s.min} دقيقة${exId(s) && S.ex?.[exId(s)] ? ` · الامتحان ${Math.round(S.ex[exId(s)].r * 100)}%` : ''}</small><b>${esc(s.t)}</b></span><i>${done(s) ? '✓' : s === next() ? 'هنا' : S.tp[s.id] === 0 ? 'ناقص' : s.i + 1}</i></a></li>`;
function start() {
  const all = steps.filter(done).length;
  main.innerHTML = `<div class="in">${window.Daily.home()}<h2 style="margin-top:44px">المنهج كله، من A1 إلى B2</h2><p>الحصص اليومية تمشي على هذا الترتيب. افتح أي وحدة إن أردت أن ترى ما فيها.</p>
  <p>أنهيت ${all} من ${steps.length} خطوة.</p><div class="bar"><i style="width:${all / steps.length * 100}%"></i></div>
  ${A.levels.map(l => { const us = units.filter(u => u.lv === l), ss = steps.filter(s => s.u.lv === l); return `<section class="lev" id="lv-${l.id}"><header><span class="tag">${l.name}</span><div><h2>${l.t}</h2><p>${l.d} ${ss.length} خطوة، أنهيت ${pct(ss)}%.</p></div></header><div class="units">${us.map(u => `<a href="#/t/${u.id}" class="full"><b>${u.n}. ${esc(u.t)}</b><small>${esc(P[u.id][0])}</small><div class="bar"><i style="width:${pct(of(u))}%"></i></div><small>${of(u).length} خطوة</small></a>`).join('')}</div></section>`; }).join('')}</div>`;
  window.Daily.bindHome();
}
function unitPage(u) {
  const ss = of(u), k = units.indexOf(u), n = ss.find(s => !done(s)), pv = units[k - 1], nx = units[k + 1], min = ss.reduce((a, s) => a + s.min, 0);
  main.innerHTML = `<div class="in"><p class="crumb"><a href="#/t">مع الأستاذ</a> / ${u.lv.name}</p><h1>${u.n}. ${esc(u.t)}</h1><p class="lead">بعد هذه الوحدة: ${esc(P[u.id][0])}</p><div class="bar"><i style="width:${pct(ss)}%"></i></div><p>${ss.length} خطوة، نحو ${Math.round(min / 60)} ساعات. وزّعها على ${Math.max(3, Math.ceil(min / window.Daily.core()))} أيام تقريباً.</p>${n ? `<a class="btn" href="${url(n)}">${ss.some(done) ? 'أكمل' : 'ابدأ'}: ${esc(n.t)}</a>` : '<p class="note">أنهيت هذه الوحدة. أحسنت!</p>'}<ol class="path one">${ss.map(row).join('')}</ol>
  <nav class="pn" aria-label="التنقل بين الوحدات">${pv ? `<a class="btn line" href="#/t/${pv.id}">السابقة: ${esc(pv.t)}</a>` : '<span></span>'}${nx ? `<a class="btn line" href="#/t/${nx.id}">التالية: ${nx.lv === u.lv ? '' : nx.lv.name + '، '}${esc(nx.t)}</a>` : ''}</nav></div>`;
}

/* ---------- خطوات لها صفحة خاصة ---------- */
const own = {
  s(s) {
    main.innerHTML = `<div class="in"><h1>أسرار النطق</h1>${legend}${s.ids.map((id, i) => { const r = R.find(x => x.id === id); return `<details class="acc"${i < 2 ? ' open' : ''}><summary>${fm(r.t)}</summary>${ruleHTML(r)}</details>`; }).join('')}<section class="blk"><h2>تدريب</h2><div class="drill" id="rq"></div></section><p><a href="#/s">مختبر الكلمة</a> يحلل لك أي كلمة أخرى.</p></div>`;
    ruleDrill($('#rq'), s.ids);
  },
  y(s) { const v = window.Clips.find(x => x.id === s.v); main.innerHTML = `<div class="in"><h1>${window.ClipKinds.find(k => k[0] === v.k)[1]}</h1><div class="vcs solo">${video(v)}</div></div>`; },
  e(s) {
    const ls = window.Core.lessons.filter(l => l.u === s.u && !l.quick), pick = () => { const q = [], sets = ls.map(l => mix(l.q)); while (q.length < 12 && sets.some(x => x.length)) for (const x of sets) if (x.length && q.length < 12) q.push(x.pop()); return { q }; }, q = S.dr?.['e:' + s.u.id]?.q || pick().q;
    main.innerHTML = `<div class="in"><h1>اختبار: ${esc(s.u.t)}</h1><p class="lead">${q.length} سؤالاً من كل دروس الوحدة. كل محاولة بأسئلة مختلفة.</p><div id="quiz"></div><p class="note">إن تعثرت في موضوع، فارجع إلى درسه: ${ls.map(l => `<a href="#/l/${l.id}">${esc(l.t)}</a>`).join('، ')}.</p></div>`;
    quiz({ q, again: pick }, r => { S.ux[s.u.id] = Math.max(r, S.ux[s.u.id] || 0); save(); decorate(); }, 'e:' + s.u.id, true);
  },
  x(s) {
    const all = words(s.u), key = 'x:' + s.u.id, old = S.dr?.[key], todo = old ? old.w.map(p => all.find(w => w[0] === p)).filter(Boolean) : mix(all).slice(0, 20), total = old ? old.n : todo.length; let ok = old ? total - todo.length : 0;
    const keep = () => { S.dr ||= {}; todo.length ? S.dr[key] = { w: todo.map(w => w[0]), n: total } : delete S.dr[key]; save(); };
    main.innerHTML = `<div class="in"><h1>مراجعة: ${esc(s.u.t)}</h1><p class="lead">${total} كلمة وعبارة من ${all.length} في الوحدة. كل مرة تأتيك مجموعة أخرى.</p><div id="xb"></div></div>`;
    const card = () => {
      const w = todo[0], b = $('#xb');
      if (!w) { S.tp[s.id] = 1; save(); b.innerHTML = `<div class="bigc">${pic('🏆', 120)}<h2>راجعت كل البطاقات!</h2><button class="btn line" id="xr">مجموعة أخرى</button></div>`; $('#xr').onclick = () => own.x(s); return decorate(); }
      const g = picOf(w[0], w[2]);
      b.innerHTML = `<div class="bar"><i style="width:${ok / total * 100}%"></i></div><div class="bigc">${g ? pic(g.e, 110) : ''}<p>كيف تقولها بالبرتغالية؟</p><h2>${fm(plain(w[2]))}</h2><div id="xa"><button class="btn" id="xs">اكشف الجواب</button></div></div>`;
      $('#xs').onclick = () => { $('#xa').innerHTML = `${pt(w[0])}<br>${pron(w[0].split('|').pop())}<div class="row" style="margin-top:12px"><button class="btn" id="xy">عرفتها</button><button class="btn line" id="xn">نسيتها</button></div>`; speak($('#xa .pt').dataset.say, $('#xa .pt')); $('#xy').onclick = () => { ok++; todo.shift(); keep(); card(); }; $('#xn').onclick = () => { todo.push(todo.shift()); keep(); card(); }; };
    };
    card();
  },
  q(s) {
    const ls = window.Core.lessons.filter(l => l.u === s.u && !l.quick), help = mix(ls.flatMap(l => l.x[1].map(r => [r[1], r[2]])).filter(r => r[0].length < 60)).slice(0, 6);
    main.innerHTML = `<div class="in"><h1>مهمة كلام</h1><div class="teach">${pic('🎤', 88)}<div class="bd"><p>${esc(P[s.u.id][1])}</p></div></div>
    <section class="blk"><h2>1. جهّز كلامك</h2><p>جمل من هذه الوحدة قد تفيدك:</p><div class="exs">${help.map(([p, a]) => `<div>${pt(p)}${pron(p)}<span class="ar">${esc(a)}</span></div>`).join('')}</div></section>
    <section class="blk"><h2>2. تكلّم مع Claude</h2><p>الزر ينسخ المهمة ويفتح صفحة المحادثة. الصق المهمة هناك وابدأ الكلام أو الكتابة.</p><button class="btn" id="qc">انسخ المهمة وافتح Claude</button></section>
    <section class="blk"><h2>3. أو سجّل نفسك</h2><p>تكلّم دقيقة كاملة، ثم اسمع نفسك: هل يفهمك شخص لا يعرفك؟ التسجيل يبقى على جهازك.</p>${recHTML}</section></div>`;
    recorder();
    $('#qc').onclick = async () => {
      window.open(window.Core.CLAUDE + '#l-' + ls.at(-1).id, '_blank', 'noopener');
      try { await navigator.clipboard.writeText(`هذه مهمة الكلام في وحدة «${s.u.t}» (${s.u.lv.name}): ${P[s.u.id][1]} ابدأ أنت بالبرتغالية، سطراً واحداً كل مرة، وصحّح لي خطأً واحداً بعد كل رد.`); toast('نُسخت المهمة. الصقها في صفحة الأستاذ.'); } catch { toast('اكتب المهمة في صفحة الأستاذ.'); }
    };
  }
};

/* ---------- شريط الأستاذ حول كل نشاط ---------- */
const letter = h => h.split('/')[1] || '', same = (a, b) => decodeURIComponent(a) === decodeURIComponent(b);
const exId = s => s.k === 'l' ? s.v : s.k === 'k' ? 'k' + s.v : '';
function current() {
  const h = location.hash, a = BY.get(S.at);
  const fits = s => s && (same(h, url(s)) || (OWN.includes(s.k) ? false : s.ids.some(x => same(h, s.nat(x))) || ('bprvmfc'.includes(s.k) && letter(h) === letter(s.nat(s.ids[0]))) || (s.k === 'l' && (h === '#/f/l-' + s.v || h === '#/w/l-' + s.v)) || exId(s) && h === '#/e/' + exId(s)));
  if (fits(a)) return a;
  const s = /^#\/([lgew]\/.|t\/\d)/.test(h) && steps.find(x => 'lkgw'.includes(x.k) && (x.ids.some(y => same(h, x.nat(y))) || exId(x) && h === '#/e/' + exId(x)));
  if (s) { S.at = s.id; save(); } return s || null;
}
function decorate() {
  const top = $('#tt'), bot = $('#tn'); if (window.Daily.bar(location.hash)) return document.body.classList.add('inpath');
  const s = current(); document.body.classList.toggle('inpath', !!s);
  if (!s) { top.innerHTML = bot.innerHTML = ''; if (location.hash.startsWith('#/d/')) $$('.top nav a[href="#/t"], .snav a[href="#/t"]').forEach(a => a.setAttribute('aria-current', 'page')); return; }
  const pv = steps[s.at - 1], nx = steps[s.at + 1], h = location.hash, K = h.startsWith('#/e/') ? ['امتحان الحصة', '📝', 0, 'جاوب وحدك أولاً، ثم استعمل زر المساعدة إن احتجت. ستة أقسام لها وزن متساوٍ.'] : KIND[s.k], ok = done(s), dl = window.Daily.step(s), chips = s.nat(s.ids[0]) && s.ids.length > 1 && !OWN.includes(s.k);
  top.innerHTML = `<div class="in tt"><p class="crumb"><a href="#/t">${dl ? 'حصة اليوم' : 'مع الأستاذ'}</a> / <a href="#/t/${s.u.id}">${s.u.lv.name} · ${esc(s.u.t)}</a> / خطوة ${s.i + 1} من ${s.n}</p><div class="bar"><i style="width:${(s.i + 1) / s.n * 100}%"></i></div><div class="tsay">${pic(K[1], 48)}<div><p><b>${K[0]}.</b> ${K[3]}</p>${window.Core.hyLine(window.ClassTalk.kind[h.startsWith('#/e/') ? 'e' : s.k], s.u.lv.id === 'a1')}${dl?.say ? `<p class="note">هذا درس طويل، فقسّمته لك. المطلوب اليوم (الجزء ${dl.x.k} من ${dl.x.n}): <b>${esc(dl.say.join('، '))}</b>. ${dl.part ? 'توقف هناك، والباقي في الحصة القادمة.' : 'وبه ينتهي الدرس.'}</p>` : ''}</div></div>${chips ? `<nav class="tabs wrap" aria-label="أجزاء الخطوة">${s.ids.map(x => `<a href="${s.nat(x)}"${same(h, s.nat(x)) ? ' aria-current="page"' : ''}>${esc(find[s.k](x))}</a>`).join('')}</nav>` : ''}${s.k === 'l' && h.startsWith('#/l/') ? `<p class="tlinks"><a href="#/e/${s.v}">امتحان الدرس</a> <a href="#/f/l-${s.v}">مثّل نص هذا الدرس</a> ${window.Videos.get('l-' + s.v) ? `<a href="#/w/l-${s.v}">شاهده كرتوناً</a> ` : ''}<a href="#" data-ask>اسأل الأستاذ</a></p>` : s.k === 'l' ? `<p class="tlinks"><a href="#/l/${s.v}">رجوع إلى الدرس</a></p>` : ''}</div>`;
  const ex = exId(s), best = ex && window.Exam.best(ex), dr = ex && window.Exam.draft(ex);
  const auto = !!graded[s.k], miss = { w: 'لم تجب عن أسئلة الحلقة بعد.', a: 'لم تنجح في الاختبار السريع بعد.', l: 'لم تكتمل مهام الدرس الأربع بعد.', k: 'لم تنجح في اختبار الحصة بعد.', g: 'لم تنجح في تدريب الفصل بعد.', e: 'لم تنجح في الاختبار بعد.' }[s.k];
  bot.innerHTML = `<div class="in tn"><div class="tbox"><p role="status">${ok ? 'هذه الخطوة مكتملة ✓' : dl?.part ? 'أنهيت الجزء المطلوب اليوم؟ اضغط التالي، ونكمل الدرس في الحصة القادمة.' : auto ? miss + ' تستطيع أن تكمل الآن، وستبقى مسجّلة «ناقصة» في المسار.' : 'انتهيت؟ اضغط التالي وسأسجلها لك.'}</p>${dl ? `<p>بعدها في حصة اليوم: <b>${dl.n ? dl.n.k : 'انتهت الحصة'}</b>${dl.n ? '، ' + esc(dl.n.t) : ''}</p>` : nx ? `<p>بعدها: <b>${KIND[nx.k][0]}</b>، ${esc(nx.t)}${nx.u !== s.u ? ` (وحدة جديدة: ${esc(nx.u.t)}${nx.u.lv !== s.u.lv ? '، مستوى ' + nx.u.lv.name : ''})` : ''}</p>` : '<p>هذه آخر خطوة في المنهج كله. مبروك!</p>'}${ex ? `<p>امتحان الحصة: ${best != null ? `أفضل نتيجة ${Math.round(best * 100)}%.` : dr ? `بدأته وأجبت عن ${dr.replace('/', ' من ')}.` : 'لم تقدّمه بعد.'}</p>` : ''}<div class="row">${ex && !h.startsWith('#/e/') ? `<a class="btn${best != null ? ' line' : ''}" href="#/e/${ex}">${best == null && dr ? 'أكمل الامتحان' : best != null ? 'أعد فتح الامتحان' : 'امتحان الحصة'}</a>` : ''}<button class="btn${ex && best == null ? ' line' : ''}" id="tgo">${nx ? 'التالي' : 'إنهاء المنهج'}</button>${pv ? `<a class="btn line" href="${url(pv)}">السابق</a>` : ''}<a class="btn line" href="#/t/${s.u.id}">خطوات الوحدة</a></div></div></div>`;
  $('#tgo').onclick = () => { if (dl) { if (!dl.part) S.tp[s.id] = auto && !done(s) ? 0 : 1; return window.Daily.leave(s); } S.tp[s.id] = auto && !done(s) ? 0 : 1; S.at = nx ? nx.id : ''; save(); location.hash = nx ? url(nx) : '#/t'; };
  const ask = $('[data-ask]', top); if (ask) ask.onclick = e => { e.preventDefault(); $('#ask0').click(); };
  $$('.top nav a, .snav a').forEach(a => a.getAttribute('href') === '#/t' ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}
// النتائج تتغير داخل الصفحة (اختبار، مهام): نحدّث الشريط السفلي معها
let was = ''; const watch = () => { const s = current(), k = s && s.id + done(s); if (s && k !== was) { const moved = was.startsWith(s.id); was = k; if (moved) { decorate(); paintTree(); } } };
main.addEventListener('click', () => setTimeout(watch, 0)); main.addEventListener('change', () => setTimeout(watch, 0));

const klass = window.Sections.t;
window.Sections.t = id => {
  const s = id && BY.get(id), u = units.find(x => x.id === id);
  if (s) { S.at = id; save(); const n = s.nat(s.ids[0]); if (!OWN.includes(s.k)) { main.innerHTML = '<div class="in"></div>'; return location.replace(n); } return own[s.k](s); }
  u ? unitPage(u) : C[id - 1] ? klass(id) : start();
};
const treeUnit = u => of(u).map(s => `<a href="${url(s)}" data-s="${s.id}" class="${done(s) ? 'ok' : ''}">${s.k === 'l' ? '' : `<small>${KIND[s.k][0]}</small> `}${esc(s.k === 'q' || s.k === 'e' || s.k === 'x' ? KIND[s.k][0] : s.t)}</a>`).join('').replaceAll('<small>مهمة كلام</small> ', '').replaceAll('<small>اختبار الوحدة</small> ', '').replaceAll('<small>مراجعة الوحدة</small> ', '');
const paintTree = () => { const s = current(); tree(s ? s.u.id : ''); if (s) $(`#tree [data-s="${CSS.escape(s.id)}"]`)?.setAttribute('aria-current', 'page'); };
window.Tutor = { steps, today, next, done, url, pct, of, KIND, treeUnit, refresh() { decorate(); paintTree(); }, after() { decorate(); const s = current(); was = s ? s.id + done(s) : ''; paintTree(); }, now: current };
})();
