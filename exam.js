// امتحان كل حصة ودرس: نظري، اختيار من متعدد، قراءة، كتابة، نطق، تعبير. بالبرتغالية مع زر مساعدة.
// الأسئلة تُبنى من محتوى الدرس نفسه، وكل إجابة تُحفظ فوراً في S.ed حتى تكمل من مكانك.
(() => {
const { $, $$, S, save, esc, fm, fx, pt, pron, pic, picOf, fold, plain, byId, main, toast, listen, speakAll, translateChunk, Rec } = window.Core;
S.ex ||= {}; S.ed ||= {};
const C = window.Classes, AR = /[\u0600-\u06ff]/, mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const bare = s => String(s).replace(/\[\[([^|\]]+).*?\]\]/g, '$1').replace(/\*/g, ''), one = s => s.split('|')[0], toks = s => s.match(Pron.RE) || [];
const PARTS = [['teo', 'Teoria', 'نظري'], ['mcq', 'Múltipla escolha', 'اختيار من متعدد'], ['lei', 'Leitura', 'قراءة'], ['esc', 'Escrita', 'كتابة'], ['pro', 'Pronúncia', 'نطق'], ['exp', 'Expressão', 'تعبير']];
const INS = {
  certa: ['Qual frase está certa?', 'أي جملة صحيحة؟'], completa: ['Complete a frase.', 'أكمل الجملة.'], silaba: ['Qual é a sílaba mais forte desta palavra?', 'ما المقطع الأقوى (المنبور) في هذه الكلمة؟'], artigo: ['Qual é o artigo certo?', 'ما أداة التعريف الصحيحة؟'],
  traducao: ['Qual é a tradução certa?', 'ما الترجمة الصحيحة؟'], foto: ['O que é isto?', 'ما هذا؟'], dizer: ['Como se diz isto em português?', 'كيف يقال هذا بالبرتغالية؟'], ouvir: ['Ouça e escolha a frase que você ouviu.', 'اسمع واختر الجملة التي سمعتها.'], rua: ['Como as pessoas falam esta frase na rua?', 'كيف يقول الناس هذه الجملة في الشارع؟'],
  quem: ['Quem diz esta frase no texto?', 'من يقول هذه الجملة في النص؟'], depois: ['O que vem logo depois desta frase no texto?', 'ماذا يأتي بعد هذه الجملة مباشرة في النص؟'], texto: ['Complete como no texto.', 'أكمل كما في النص.'],
  ditado: ['Ouça e escreva a frase.', 'اسمع واكتب الجملة.'], ordem: ['Coloque as palavras em ordem.', 'رتّب الكلمات.'], palavra: ['Escreva em português.', 'اكتب بالبرتغالية.'], ler: ['Leia em voz alta.', 'اقرأ بصوت عالٍ.']
};

/* ---------- بناء الأسئلة ---------- */
function source(id) {
  const k = /^k(\d+)$/.exec(id);
  if (k) { const c = C[k[1] - 1]; return c && { id, t: c.t, s: '', lv: 1, back: '#/t/' + k[1], rows: c.x, words: c.w.map(x => x.split('|')), pairs: [], say: c.f, mis: [], q: [], model: c.x.filter(r => r[0] === 'Você').map(r => r[1]).join('\n'), idea: '' }; }
  const l = byId(id); if (!l || l.quick) return null;
  return { id, t: l.t, s: l.s, lv: { a1: 1, a2: 2, b1: 3, b2: 4 }[l.u.lv.id], back: '#/l/' + id, rows: l.x[1], words: l.sec.flatMap(s => s.w || []).map(w => [one(w[0]), plain(w[2])]), pairs: l.f.map(r => [r[0], r[1], r[3]]), say: [], mis: l.mis || [], q: l.q, model: l.wr[1], idea: plain(l.wr[0]) };
}
const item = (p, k, i, x) => ({ p, k, i, ...x });
const mc = (p, i, right, wrong, x) => { const o = mix([...new Set([right, ...wrong])]); return item(p, 'mc', i, { o, c: o.indexOf(right), ...x }); };
// سؤال القاعدة المكتوب في الدرس: نأخذ الجزء البرتغالي، ونترك الشرح العربي لزر المساعدة
function theory(q) {
  if (q.s || q.b || q.o?.some(o => AR.test(o)) || q.t?.some(o => AR.test(o))) return null;
  const Q = bare(q.q), hint = (Q.match(/\(([^)]*[\u0600-\u06ff][^)]*)\)/) || [])[1] || '';
  const g = Q.replace(/\([^)]*[\u0600-\u06ff][^)]*\)/g, '').replace(/^[^A-Za-zÀ-ÖØ-öø-ÿ_"]*[\u0600-\u06ff][^A-Za-zÀ-ÖØ-öø-ÿ_"]*[:：]\s*/, '').replace(/^\s*\d+\.\s*/, '').trim();
  const x = { hi: hint, e: q.e };
  if (!AR.test(g) && g.split('___').length === 2 && g.replace(/_+|\([^)]*\)/g, '').match(/[A-Za-zÀ-ÿ]/g)?.length > 2) return q.o ? mc('teo', 'completa', bare(q.o[0]), q.o.slice(1).map(bare), { q: g, ...x }) : item('teo', 'in', 'completa', { q: g, t: q.t, ...x });
  const a = /^([^A-Za-z«؟_]+):$/.exec(Q.trim()); if (q.o && a && toks(q.o[0]).length > 1 && !/(تكتب|تُكتب|تقول|نقول|الصحيح|الصيغة|الأصح|الأفضل|الأدب|الجواب|الرد|ترد|حسب|يعني|تعني|النص|معنى|أين|ماذا|كيف|الطبيعي|مثال|في المقال|الفصيح|البداية|الخاتمة|اسم الحرف|الأكثر|ألطف|الأطبع|الأوضح|المهمة|بداية|خطأ|رأي|أطروحة|الصورة|يتحدث|تسأله|تجيب|وسترى|عُرضت|تعزي|أمامك|بيت بيا|مشكلة الزومبي|المشكلة عند|الحل الوسط|قبل أي|مخاطبة|في بريد|في محادثة|مرض مزمن|منشور|(^| )(هو|كان|هنا|من|بـ)$)/.test(a[1])) return mc('teo', 'traducao', bare(q.o[0]), q.o.slice(1).map(bare), { ar: a[1].replace(/\(.*?\)|^\d+\. /g, '').trim(), ...x });
  return null;
}
function make(src) {
  const out = [], rows = src.rows.map(r => [r[0], one(r[1]), r[2]]), uniq = rows.filter((r, i) => rows.findIndex(z => z[1] === r[1]) === i), words = src.words.filter(([p, a]) => !AR.test(p) && p.length < 32 && a && a.length < 46), pool = [...words, ...C.flatMap(c => c.w.map(x => x.split('|')))];
  /* نظري */
  const th = [];
  mix(src.mis).forEach(([w, r, why]) => { const a = bare(w), b = bare(r); if (!AR.test(a + b) && !/ \/ /.test(a + b) && a !== b) th.push(mc('teo', 'certa', b, [a], { e: plain(why || '') })); });
  const fill = mix(src.q).map(theory).filter(Boolean);
  const art = mix(words).filter(([p]) => /^(o|a) \S+$/.test(p)).slice(0, 2).map(([p, a]) => mc('teo', 'artigo', p[0], [p[0] === 'o' ? 'a' : 'o'], { q: '___ ' + p.slice(2), qa: a, e: `[[${p}]] ${a}.` }));
  const syl = mix(words.length > 5 ? words : pool).map(([p, a]) => [p.replace(/^(os?|as?|uma?) /, ''), a]).filter(([p]) => /^[a-zà-ü]{3,}$/.test(p)).map(([p, a]) => [p, a, Pron.word(p)]).filter(([, , w]) => w?.syl.length > 1 && new Set(w.syl).size === w.syl.length).map(([p, a, w]) => mc('teo', 'silaba', w.syl[w.st], w.syl.filter((_, i) => i !== w.st), { q: p, qa: a, keep: w.syl, e: `المقطع المنبور في [[${p}]] هو ${w.syl[w.st]}.` }));
  syl.forEach(x => { const r = x.o[x.c]; x.o = x.keep; x.c = x.o.indexOf(r); delete x.keep; });
  const T = [...th.slice(0, 2), ...fill.slice(0, 3), ...art]; out.push(...T.slice(0, 5), ...syl.slice(0, Math.max(1, 5 - T.length)));
  /* اختيار من متعدد */
  const near = (a, k) => { const r = [], m = new Set([fold(a[1])]); for (const x of [...mix(words), ...mix(pool)]) if (x[0] !== a[0] && !m.has(fold(x[1])) && r.length < 3) { m.add(fold(x[1])); r.push(x[k]); } return r; };
  mix(words).sort((a, b) => !!picOf(...b) - !!picOf(...a)).slice(0, 2).forEach(w => { const g = picOf(...w); out.push(mc('mcq', g ? 'foto' : 'dizer', w[0], near(w, 0), { g: g?.e, ar: g ? '' : w[1], e: `[[${w[0]}]] ${w[1]}.` })); });
  const ls = mix(uniq.filter(r => r[1].length < 90)).slice(0, 3); out.push(mc('mcq', 'ouvir', ls[0][1], ls.slice(1).map(r => r[1]), { s: ls[0][1], e: ls[0][2] }));
  if (src.pairs.length > 2) { const ps = mix(src.pairs).map(p => [one(p[0]), one(p[1]), p[2]]).slice(0, 3); out.push(mc('mcq', 'rua', bare(ps[0][1]), ps.slice(1).map(p => bare(p[1])), { q: bare(ps[0][0]), qa: plain(ps[0][2]), e: `[[${bare(ps[0][1])}]] ${plain(ps[0][2])}` })); }
  else if (src.say.length) { const [p, a] = mix(src.say)[0]; out.push(mc('mcq', 'dizer', p, mix(C.flatMap(c => c.f)).filter(x => fold(x[1]) !== fold(a) && x[0] !== p).slice(0, 2).map(x => x[0]), { ar: a, e: `[[${p}]] ${a}` })); }
  /* قراءة */
  const who = [...new Set(rows.map(r => r[0]))].filter(Boolean), once = uniq.filter(r => rows.filter(z => z[1] === r[1]).length === 1);
  const cloze = r => { const w = mix(toks(r[1]).filter((t, i) => t.length > 3 && (i || !/^[A-ZÀ-Ú]/.test(t)) && toks(r[1]).filter(z => z === t).length === 1))[0]; if (!w) return null; const ws = mix([...new Set(rows.flatMap(z => toks(z[1])))].filter(t => t.length > 3 && /^[a-zà-ü]/.test(t) && !toks(r[1]).includes(t))).slice(0, 2); return ws.length > 1 && mc('lei', 'texto', w, ws, { q: r[1].replace(w, '___'), qa: r[2], e: `[[${r[1]}]]` }); };
  const rd = [], rs = mix(once);
  if (who.length > 1) rs.slice(0, 1).forEach(r => rd.push(mc('lei', 'quem', r[0], mix(who.filter(w => w !== r[0])).slice(0, 3), { q: r[1], qa: r[2], e: r[2] })));
  const nxt = mix(rows.map((r, i) => i).filter(i => i < rows.length - 1 && once.includes(rows[i]) || i < rows.length - 1 && once.some(o => o[1] === rows[i][1])))[0];
  if (nxt != null) rd.push(mc('lei', 'depois', rows[nxt + 1][1], mix(uniq.filter(r => r[1] !== rows[nxt + 1][1] && r[1] !== rows[nxt][1])).slice(0, 2).map(r => r[1]), { q: rows[nxt][1], qa: rows[nxt][2], e: rows[nxt + 1][2] }));
  for (const r of rs.slice(1)) { if (rd.length > 2) break; const c = cloze(r); if (c) rd.push(c); } out.push(...rd);
  /* كتابة */
  const len = (a, b) => uniq.filter(r => { const n = toks(r[1]).length; return n >= a && n <= b && !/\d/.test(r[1]); }), dit = mix(len(2, 4 + src.lv * 2))[0] || uniq[0];
  out.push(item('esc', 'in', 'ditado', { s: dit[1], t: [dit[1]], qa: dit[2], e: dit[2] }));
  const bq = mix(src.q.filter(q => q.b && !AR.test(q.b)))[0], br = mix(len(3, 7).filter(r => r !== dit && !/[.!?].+\S/.test(r[1].replace(/[.!?]+$/, ''))))[0], bs = bq ? bq.b.replace(' ?', '') : br && br[1].replace(/[.!?…]+$/, '').replace(/[,"]/g, '');
  if (bs) out.push(item('esc', 'bd', 'ordem', { b: mix(bs.split(' ')), t: [bs], qa: bq ? (/«(.+?)»/.exec(bq.q) || [])[1] || '' : br[2], e: bq ? bq.e : br[2] }));
  const wr = mix(words.filter(([p]) => /^((os?|as?) )?[a-zà-ü-]{3,14}$/.test(p)))[0] || mix(pool)[0]; out.push(item('esc', 'in', 'palavra', { ar: wr[1], t: [wr[0], wr[0].replace(/^(os?|as?) /, '')], e: `[[${wr[0]}]] ${wr[1]}.` }));
  /* نطق */
  mix(len(2, 5 + src.lv * 2)).concat(mix(uniq)).filter((r, i, a) => a.indexOf(r) === i).slice(0, 3).forEach(r => out.push(item('pro', 'sp', 'ler', { q: r[1], qa: r[2] })));
  /* تعبير */
  out.push(item('exp', 'tx', '', { w: mix(words.filter(([p]) => p.length < 18)).slice(0, 6), n: src.lv + 2 }));
  return out;
}
// اختبار ذاتي يستعمله فحص المحتوى
window.Exam = { theory, make: id => { const s = source(id); return s && make(s); }, url: id => '#/e/' + id, best: id => S.ex[id]?.r, draft: id => { const d = S.ed[id]; return d && Object.keys(d.a).length ? Object.keys(d.a).length + '/' + d.it.length : ''; } };

/* ---------- العرض ---------- */
function page(id) {
  const src = source(id); if (!src) return void (location.hash = '#/t');
  let d = S.ed[id] ||= { it: make(src), a: {} }; const it = d.it, best = S.ex[id];
  const left = () => it.filter((_, n) => !d.a[n]).length;
  const help = (x, n) => { const ins = x.k === 'tx' ? null : INS[x.i]; return `<div class="hlp" id="h${n}" hidden>${ins ? `<p><b>السؤال:</b> ${ins[1]}</p>` : `<p><b>المطلوب:</b> اكتب ${x.n} جمل على الأقل${src.s ? ` عن موضوع الدرس «${esc(src.t)}»` : ' من كلام هذه الحصة'}، واستعمل 3 كلمات على الأقل من القائمة.</p>${src.idea ? `<p><b>فكرة من الدرس:</b> ${esc(src.idea)}</p>` : ''}`}${x.qa ? `<p><b>الترجمة:</b> ${esc(x.qa)}</p>` : ''}${x.hi ? `<p><b>تلميح:</b> ${esc(x.hi)}</p>` : ''}<div class="row">${x.q && !x.qa && x.p === 'teo' ? '<button type="button" class="btn line sm" data-trq>ترجم الجملة</button>' : ''}${x.q ? `<button type="button" class="btn line sm" data-say="${esc(x.q.replace(/_+/g, '...'))}">اسمع الجملة</button>` : ''}${x.o ? '<button type="button" class="btn line sm" data-rd>اسمع الخيارات</button>' : ''}${x.o && !['quem', 'silaba', 'artigo'].includes(x.i) ? '<button type="button" class="btn line sm" data-trn>ترجم الخيارات</button>' : ''}</div><div class="tro"></div></div>`; };
  const body = (x, n) => x.k === 'mc' ? `<div class="op">${x.o.map((o, k) => `<button type="button" lang="pt-BR" dir="ltr" data-k="${k}">${esc(o)}</button>`).join('')}</div>`
    : x.k === 'in' ? `<div class="op"><input dir="ltr" lang="pt-BR" aria-label="الإجابة" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="chk">Verificar</button></div>`
    : x.k === 'bd' ? `<div class="op"><div class="bld" dir="ltr" aria-label="جملتك"></div><div class="bank" dir="ltr">${x.b.map(w => `<button type="button" lang="pt-BR">${esc(w)}</button>`).join('')}</div><button type="button" class="chk">Verificar</button></div>`
    : x.k === 'sp' ? `<div class="rd"><div class="row"><button type="button" class="btn sm" data-want="${esc(x.q)}">Ler e verificar</button><button type="button" class="btn line sm" data-nomic>لا أستطيع استعمال الميكروفون</button></div><div class="res" role="status"></div></div>`
    : `<div class="wds" dir="ltr">${x.w.map(([p, a]) => `<span>${pt(p)}<small class="tra" hidden>${esc(a)}</small></span>`).join('')}</div><textarea rows="6" dir="ltr" lang="pt-BR" aria-label="نص التعبير" spellcheck="false">${esc(d.tx || '')}</textarea><p class="cnt" dir="ltr"></p><button type="button" class="chk btn">Entregar</button>`;
  const draw = () => {
    main.innerHTML = `<div class="in exam"><p class="crumb"><a href="${src.back}">${esc(src.t)}</a></p><h1 lang="pt-BR" dir="ltr">Prova${src.s ? ': ' + esc(src.s) : ''}</h1><p class="lead">الامتحان بالبرتغالية. اضغط «مساعدة» عند أي سؤال لترى معناه وتسمعه. إجاباتك تُحفظ فوراً، فاخرج وارجع متى شئت.</p>
    <div class="epr"><div class="bar"><i></i></div><p role="status"></p></div>${best ? `<p>أفضل نتيجة لك: ${Math.round(best.r * 100)}%.</p>` : ''}
    ${PARTS.map(([p, t, a], k) => `<section class="blk"><h2 class="ptt" lang="pt-BR" dir="ltr">${k + 1}. ${t} <small lang="ar" dir="rtl">${a}</small></h2>${p === 'lei' ? `<div class="etx"><div class="row"><button type="button" class="btn line sm" id="el">اسمع النص</button><button type="button" class="btn line sm" id="et" aria-pressed="false">ترجمة النص</button></div>${src.rows.map(r => `<div>${r[0] ? `<b dir="ltr">${esc(r[0])}</b>` : ''}${pt(r[1])}<small class="tra" hidden>${esc(r[2])}</small></div>`).join('')}</div>` : ''}${it.map((x, n) => x.p !== p ? '' : `<div class="q ei" data-n="${n}"><div class="eh"><p lang="pt-BR" dir="ltr"><b>${n + 1}.</b> ${x.k === 'tx' ? `Escreva ${x.n} frases ou mais${src.s ? ` sobre «${esc(src.s)}»` : ''}. Use pelo menos 3 destas palavras.` : INS[x.i][0]}</p><button type="button" class="hb" aria-expanded="false" aria-controls="h${n}">مساعدة</button></div>${help(x, n)}${x.g ? pic(x.g, 110) : ''}${x.ar ? `<p class="stim">${esc(x.ar)}</p>` : ''}${x.q ? `<p class="stim" lang="pt-BR" dir="ltr">${esc(x.q)}</p>` : ''}${x.s ? `<button type="button" class="btn line sm" data-say="${esc(x.s)}">Ouvir</button> <button type="button" class="btn line sm" data-say="${esc(x.s)}" data-rate=".75">Ouvir devagar</button>` : ''}${body(x, n)}<div class="fbk" role="status"></div></div>`).join('')}</section>`).join('')}
    <section class="blk" id="eres"><div class="row"><button type="button" class="btn" id="egr">Ver minha nota</button><button type="button" class="btn line" id="enew">امتحان بأسئلة جديدة</button></div><div id="eo"></div></section></div>`;
    bind();
  };
  const prog = () => { const n = it.length - left(); $('.epr i').style.width = n / it.length * 100 + '%'; $('.epr p').textContent = `أجبت عن ${n} من ${it.length}.`; };
  const show = (n, el) => { // يعيد رسم إجابة محفوظة
    const x = it[n], a = d.a[n], f = $('.fbk', el); if (!a) return;
    if (x.k === 'mc') $$('.op button', el).forEach(b => { b.disabled = true; if (+b.dataset.k === x.c) b.classList.add('y'); else if (+b.dataset.k === a.v) b.classList.add('n'); });
    if (x.k === 'in') { $('input', el).value = a.v; $('input', el).disabled = $('.chk', el).disabled = true; }
    if (x.k === 'bd') { const bk = $('.bank', el); a.v.split(' ').forEach(w => { const b = $$('button', bk).find(z => z.textContent === w); if (b) $('.bld', el).append(b); }); $$('.bld button,.bank button,.chk', el).forEach(b => b.disabled = true); }
    if (x.k === 'sp') { f.innerHTML = `<p class="fb ${a.r == null || a.r >= .7 ? '' : 'bad'}"><b>${a.r == null ? 'تجاوزنا هذا السؤال، ولن يُحسب عليك.' : `فُهمت ${Math.round(a.r * 100)}% من كلماتك.`}</b> ${a.r != null && a.r < 1 ? 'تستطيع أن تعيد القراءة لترفع علامتك.' : ''}</p>${a.r == null || a.r < 1 ? pt(x.q) : ''}`; return; }
    if (x.k === 'tx') { f.innerHTML = `<p class="fb ${a.r >= .6 ? '' : 'bad'}"><b>${Math.round(a.r * 3)} من 3 شروط.</b> ${a.m.map((ok, i) => `${ok ? '✓' : '✗'} ${[`${x.n} جمل على الأقل`, '3 كلمات من القائمة', `${x.n * 4} كلمة على الأقل`][i]}`).join('، ')}. الموقع يفحص الشروط فقط، ولا يكتشف أخطاء اللغة.</p>${src.model ? `<details class="acc"><summary>إجابة نموذجية من الدرس</summary><div class="bd"><p class="model" lang="pt-BR" dir="ltr">${esc(src.model)}</p></div></details>` : ''}<button type="button" class="btn line sm" data-cla>انسخ نصّي ليصحّحه Claude</button>`; return; }
    f.innerHTML = `<p class="fb ${a.r ? '' : 'bad'}"><b>${a.r ? 'Certo!' : 'Ainda não.'}</b> ${a.near ? `انتبه للعلامات: ${pt(x.t[0])}. ` : ''}${!a.r ? `الجواب: ${pt((x.t ? x.t[0] : x.o[x.c]).replace(/_+/g, '...'))}. ` : ''}${x.e ? fx(x.e) : ''}</p>`;
  };
  const put = (n, a) => { d.a[n] = a; save(); show(n, $(`.ei[data-n="${n}"]`)); prog(); if (!left() && !$('#eo').innerHTML) grade(); };
  const score = () => { const p = {}; for (const [k] of PARTS) { const r = it.map((x, n) => x.p === k ? d.a[n]?.r : null).filter(v => v != null); if (r.length) p[k] = r.reduce((a, b) => a + +b, 0) / r.length; } const v = Object.values(p); return { r: v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0, p }; };
  const grade = () => {
    const s = score(), low = PARTS.filter(([k]) => s.p[k] != null).sort((a, b) => s.p[a[0]] - s.p[b[0]])[0];
    if (!S.ex[id] || s.r >= S.ex[id].r) S.ex[id] = s; save();
    $('#eo').innerHTML = `<div class="note enote"><h3><bdi lang="pt-BR">Sua nota: ${Math.round(s.r * 100)}%</bdi></h3><p>${s.r >= .8 ? 'ممتاز! هذه الحصة ثابتة عندك.' : s.r >= .6 ? 'نجحت.' : 'تحتاج إلى مراجعة الدرس ثم محاولة ثانية.'} ${s.r < 1 && low ? `أضعف قسم: ${low[2]}.` : ''}</p>${PARTS.map(([k, t, a]) => `<div class="epp"><span>${a}</span><div class="bar"><i style="width:${(s.p[k] || 0) * 100}%"></i></div><span>${s.p[k] == null ? 'لم يُحسب' : Math.round(s.p[k] * 100) + '%'}</span></div>`).join('')}<div class="row"><a class="btn line" href="${src.back}">${src.s ? 'راجع الدرس' : 'راجع الحصة'}</a></div></div>`;
    window.Tutor?.refresh?.();
  };
  function bind() {
    prog();
    $$('.ei').forEach(el => {
      const n = +el.dataset.n, x = it[n], hb = $('.hb', el), h = $('.hlp', el);
      hb.onclick = () => { h.hidden = !h.hidden; hb.setAttribute('aria-expanded', !h.hidden); $$('.wds .tra', el).forEach(t => t.hidden = h.hidden); };
      if ($('[data-rd]', el)) $('[data-rd]', el).onclick = () => speakAll($$('.op button', el).map(b => { b.dataset.say = b.textContent; return b; })).then(() => $$('.op button', el).forEach(b => delete b.dataset.say));
      if ($('[data-trn]', el)) $('[data-trn]', el).onclick = async e => {
        const box = $('.tro', el), known = [...src.rows.map(r => [one(r[1]), r[2]]), ...src.words, ...src.pairs.map(p => [bare(p[1]), plain(p[2])]), ...C.flatMap(c => [...c.w.map(w => w.split('|')), ...c.f])]; e.target.disabled = true; box.textContent = 'جارٍ الترجمة...';
        const r = []; for (const o of x.o) { let t = known.find(k => k[0] === o)?.[1]; if (!t) try { t = await translateChunk(o, 'pt', 'ar'); } catch { t = 'تعذّرت الترجمة الآن'; } r.push(`<p><bdi lang="pt-BR">${esc(o)}</bdi>: ${esc(t)}</p>`); }
        box.innerHTML = r.join('');
      };
      if ($('[data-trq]', el)) $('[data-trq]', el).onclick = async e => { const box = $('.tro', el); e.target.disabled = true; box.textContent = 'جارٍ الترجمة...'; try { box.textContent = await translateChunk(x.q.replace(/_+/, x.t ? x.t[0] : x.o[x.c]).replace(/\(.*?\)/g, ''), 'pt', 'ar'); } catch { box.textContent = 'تعذّرت الترجمة الآن. تحقق من الإنترنت.'; } };
      if (x.k === 'mc') $$('.op button', el).forEach(b => b.onclick = () => { if (!d.a[n]) put(n, { v: +b.dataset.k, r: +(+b.dataset.k === x.c) }); });
      if (x.k === 'in') { const i = $('input', el), go = () => { const v = i.value.trim(); if (!v || d.a[n]) return; const ok = x.t.some(t => fold(t) === fold(v)), ex = x.t.some(t => window.Core.strict(t) === window.Core.strict(v)); put(n, { v, r: +ok, near: ok && !ex }); }; $('.chk', el).onclick = go; i.onkeydown = e => { if (e.key === 'Enter') go(); }; }
      if (x.k === 'bd') { const bl = $('.bld', el), bk = $('.bank', el); el.addEventListener('click', e => { const b = e.target.closest('.bld button,.bank button'); if (b && !d.a[n]) (b.parentNode === bk ? bl : bk).append(b); }); $('.chk', el).onclick = () => { if (d.a[n]) return; if (bk.children.length) return toast('استعمل كل الكلمات أولاً.'); const v = $$('button', bl).map(b => b.textContent).join(' '); put(n, { v, r: +(v === x.t[0]) }); }; }
      if (x.k === 'sp') { const w = $('[data-want]', el); w.onclick = () => listen(w); w.onscore = r => put(n, { r: Math.max(r, d.a[n]?.r || 0) }); $('[data-nomic]', el).onclick = () => put(n, { r: null, v: 0 }); }
      if (x.k === 'tx') {
        const t = $('textarea', el), met = () => { const f = ' ' + fold(t.value) + ' ', ws = toks(t.value).length, ss = t.value.split(/[.!?\n]+/).filter(s => toks(s).length > 1).length, used = x.w.filter(([p]) => { const k = fold(p).replace(/^(os?|as?|uma?) /, ''); return f.includes(' ' + (k.length > 5 ? k.slice(0, -2) : k)); }).length; return { ss, used, ws }; };
        const cnt = () => { const m = met(); $('.cnt', el).textContent = `${m.ss}/${x.n} frases · ${m.used}/3 palavras da lista · ${m.ws}/${x.n * 4} palavras`; }; cnt();
        t.oninput = () => { d.tx = t.value; save(); cnt(); };
        $('.chk', el).onclick = () => { const m = met(); if (m.ws < 3) return toast('اكتب نصك أولاً.'); const c = [m.ss >= x.n, m.used >= Math.min(3, x.w.length), m.ws >= x.n * 4]; put(n, { m: c, r: c.filter(Boolean).length / 3 }); };
        el.addEventListener('click', async e => { if (!e.target.closest('[data-cla]')) return; window.open(window.Core.CLAUDE, '_blank', 'noopener'); try { await navigator.clipboard.writeText(`صحّح تعبيري بالبرتغالية البرازيلية. اشرح كل خطأ بالعربية، وأعطني علامة من 10، ثم اكتبه كما يقوله برازيلي.\nالموضوع: ${src.t}\nنصّي:\n${t.value}`); toast('نُسخ نصك. الصقه في صفحة الأستاذ.'); } catch { toast('انسخ نصك يدوياً والصقه في صفحة الأستاذ.'); } });
      }
      show(n, el);
    });
    $('#el').onclick = () => speakAll($$('.etx .pt'));
    $('#et').onclick = e => { const on = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', on); $$('.etx .tra').forEach(t => t.hidden = !on); };
    $('#egr').onclick = () => { const k = it.findIndex((_, n) => !d.a[n]); if (k >= 0) { toast(`بقي ${left()} من الأسئلة. هذا أولها.`); return $(`.ei[data-n="${k}"]`).scrollIntoView({ block: 'center' }); } grade(); $('#eo').scrollIntoView({ block: 'center' }); };
    $('#enew').onclick = () => { if (left() && left() < it.length && !$('#enew').dataset.ok) { $('#enew').dataset.ok = 1; $('#enew').textContent = 'اضغط مرة ثانية لمسح إجاباتك'; return; } delete S.ed[id]; save(); page(id); scrollTo(0, 0); };
    if (!left()) grade();
  }
  draw();
}
window.Sections.e = page;
})();
