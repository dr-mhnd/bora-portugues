// أقسام: القواعد (g) · الأفعال (v) · القراءة (r)
(() => {
const { fx, pic, picOf, mixBtn, $, $$, S, save, esc, fm, pt, pron, exs, table, quiz, main, toast, speakAll, stop, fold, strict, recorder, Rec, route, recHTML } = window.Core;
const G = window.G, VB = window.Verbs, RD = window.Reading;
S.gram ||= {}; S.vs ||= { n: 0, ok: 0 }; S.read ||= {};
const order = ['A1', 'A2', 'B1', 'B2'];

/* ---------- القواعد ---------- */
function grammar(id) {
  const c = G.find(x => x.id === id);
  if (!c) {
    const groups = [...new Set(G.map(x => x.gr))], ok = G.filter(x => S.gram[x.id] >= .6).length;
    main.innerHTML = `<div class="in"><h1>مرجع القواعد</h1><p class="lead">كل قاعدة مع استعمالاتها وأمثلتها الناطقة وأخطاء العرب فيها وتدريب. اقرأها بالترتيب، أو افتح ما تحتاجه.</p><div class="bar"><i style="width:${ok / G.length * 100}%"></i></div><p>أتقنت ${ok} من ${G.length} فصلاً.</p>${groups.map(g => `<section class="blk"><h2>${g}</h2><ul class="list">${G.filter(x => x.gr === g).map(x => `<li><a href="#/g/${x.id}">${esc(x.t)}<small>${S.gram[x.id] !== undefined ? Math.round(S.gram[x.id] * 100) + '% · ' : ''}${x.lv}</small></a></li>`).join('')}</ul></section>`).join('')}</div>`;
    return;
  }
  const i = G.indexOf(c), pv = G[i - 1], nx = G[i + 1];
  main.innerHTML = `<article class="in"><p class="crumb"><a href="#/g">القواعد</a> / ${c.gr} · ${c.lv}</p><h1>${esc(c.t)}<span class="sub" lang="pt-BR" dir="ltr" style="text-align:right">${esc(c.s)}</span></h1><p class="lead">${fx(c.in)}</p>
  <section>${c.sec.map(s => `<details class="acc" open><summary>${fm(s.h)}</summary><div class="bd">${s.p.map(x => `<p>${fx(x)}</p>`).join('')}${s.p.length ? mixBtn : ''}${s.g ? table(s.g[0], s.g[1], true) : ''}${s.x ? exs(s.x) : ''}</div></details>`).join('')}</section>
  <section class="blk"><h2>أخطاء شائعة عند العرب</h2>${table(['الخطأ', 'الصواب', 'السبب'], c.mis.map(([w, ...r]) => [w.replace(/\[\[([^|\]]+).*?\]\]/g, '\u2068$1\u2069'), ...r]), false, 0)}</section>
  <section class="blk"><h2>تدريب</h2><div id="quiz"></div></section>
  <nav class="pn" aria-label="التنقل بين الفصول">${pv ? `<a class="btn line" href="#/g/${pv.id}">السابق: ${esc(pv.t)}</a>` : '<span></span>'}${nx ? `<a class="btn" href="#/g/${nx.id}">التالي: ${esc(nx.t)}</a>` : ''}</nav></article>`;
  quiz(c, r => { S.gram[c.id] = Math.max(r, S.gram[c.id] || 0); save(); });
}

/* ---------- الأفعال ---------- */
const pick = a => a[Math.floor(Math.random() * a.length)];
function drill(only) {
  const box = $('#drill'); let q, shown = false;
  const next = () => {
    const t = $('#dt').value, v = only || pick($('#di').checked ? VB.all.filter(x => x.irr) : VB.all), T = t === 'all' ? pick(VB.T) : VB.T.find(x => x[0] === t), p = Math.floor(Math.random() * 4);
    q = { v, a: v.c[T[0]][p] }; shown = false;
    $('#dq').innerHTML = `<p class="ask"><bdi>${v.inf}</bdi> (${esc(v.ar)})<br>${T[1]} مع <bdi>${VB.P[p]}</bdi></p>`; $('#df').innerHTML = ''; $('#da').value = ''; $('#dgo').textContent = 'تحقق';
  };
  const go = () => {
    if (shown) { next(); return $('#da').focus(); }
    const x = $('#da').value; if (!x.trim()) return;
    const near = fold(x) === fold(q.a), exact = strict(x) === strict(q.a); shown = true; S.vs.n++; if (near) S.vs.ok++; save();
    $('#df').innerHTML = `<p class="fb ${near ? '' : 'bad'}"><b>${exact ? 'صحيح.' : near ? 'صحيح، لكن انتبه للعلامة:' : 'الصواب:'}</b> ${pt(q.a)} <a href="#/v/${encodeURIComponent(q.v.inf)}">جدول الفعل</a></p><p>مجموعك: ${S.vs.ok} من ${S.vs.n}</p>`; $('#dgo').textContent = 'التالي';
  };
  box.innerHTML = `<div class="row"><label for="dt">الزمن</label><select id="dt"><option value="all">كل الأزمنة</option>${VB.T.map(t => `<option value="${t[0]}"${t[0] === 'pr' ? ' selected' : ''}>${t[1]}</option>`).join('')}</select>${only ? '' : '<label class="tog" style="margin:0"><input type="checkbox" id="di"> الشاذة فقط</label>'}</div><div id="dq"></div><div class="op"><input id="da" dir="ltr" lang="pt-BR" aria-label="تصريف الفعل" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn" id="dgo">تحقق</button></div><div id="df" role="status"></div>`;
  if (only) box.insertAdjacentHTML('beforeend', '<input type="checkbox" id="di" hidden>');
  $('#dt').onchange = $('#di').onchange = next; $('#dgo').onclick = go; $('#da').onkeydown = e => { if (e.key === 'Enter') go(); };
  next();
}
function verbs(inf) {
  const v = inf && VB.get(inf);
  if (v) {
    main.innerHTML = `<div class="in"><p class="crumb"><a href="#/v">الأفعال</a></p><h1>${pt(v.inf)}</h1><p class="lead">${esc(v.ar)}. ${v.irr ? 'فعل شاذ في بعض الأزمنة.' : 'فعل منتظم.'}</p><div class="exs"><div>${pt(v.ger)}<span class="ar">المستمر: estar + هذه الصيغة</span></div><div>${pt(v.pp)}<span class="ar">اسم المفعول: ter / ser + هذه الصيغة</span></div><div>${pt(v.imp.f)}<span class="ar">الأمر الرسمي (você)</span></div><div>${pt(v.imp.s)}<span class="ar">الأمر المنطوق</span></div><div>${pt(v.imp.p)}<span class="ar">الأمر للجمع</span></div></div>
    <div class="vb">${VB.T.map(([k, a, n]) => `<div><h3>${a}<small dir="ltr" style="text-align:right">${n}</small></h3>${v.c[k].map((f, i) => `<p><span dir="ltr">${VB.P[i]}</span>${pt(f)}</p>`).join('')}</div>`).join('')}</div><h2>تدرّب على هذا الفعل</h2><div class="drill" id="drill"></div></div>`;
    return drill(v);
  }
  main.innerHTML = `<div class="in"><h1>مصرّف الأفعال</h1><p class="lead">اختر فعلاً لترى كل تصريفاته وتسمعها، أو تدرّب على تصريف عشوائي.</p><h2>تدريب بلا نهاية</h2><div class="drill" id="drill"></div><h2>كل الأفعال</h2><label class="lbl" for="vf">صفِّ القائمة</label><input id="vf" type="search" placeholder="فعل أو معنى"><div class="vl"></div></div>`;
  const list = () => { const f = fold($('#vf').value); $('.vl').innerHTML = VB.all.filter(v => fold(v.inf + ' ' + v.ar).includes(f)).map(v => `<a href="#/v/${encodeURIComponent(v.inf)}"><b dir="ltr" style="text-align:right">${v.inf}</b><small>${esc(v.ar)}</small></a>`).join('') || '<p>لا يوجد فعل بهذا الاسم.</p>'; };
  $('#vf').oninput = list; list(); drill();
}

/* ---------- القراءة ---------- */
const syl = w => { const r = Pron.word(w); return `<span class="syl" lang="pt-BR">${r.syl.map((s, i) => i === r.st ? `<b>${esc(s)}</b>` : esc(s)).join('<i>·</i>')}</span>`; };
const TABS = [['silabas', '1. المقاطع'], ['metodo', '2. طريقة القراءة'], ['palavras', '3. الكلمات'], ['frases', '4. الجمل'], ['textos', '5. النصوص'], ['leitor', 'قارئ أي نص']];
// مقارنة ما سمعه المتصفح بالنص: أطول تسلسل مشترك بين الكلمات
function compare(want, got) {
  const a = want.match(Pron.RE) || [], x = a.map(w => fold(w)), y = (got.match(Pron.RE) || []).map(w => fold(w)), m = Array.from({ length: x.length + 1 }, () => Array(y.length + 1).fill(0));
  for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--) m[i][j] = x[i] === y[j] ? 1 + m[i + 1][j + 1] : Math.max(m[i + 1][j], m[i][j + 1]);
  const ok = new Set(); let i = 0, j = 0;
  while (i < x.length && j < y.length) if (x[i] === y[j]) { ok.add(i++); j++; } else m[i + 1][j] >= m[i][j + 1] ? i++ : j++;
  return { html: a.map((w, k) => `<span class="${ok.has(k) ? 'g' : 'm'}">${esc(w)}</span>`).join(' '), r: a.length ? ok.size / a.length : 0 };
}
let rec = null;
function listen(btn) {
  if (!Rec) return toast('فحص النطق يحتاج Chrome أو Edge. استعمل «سجّل صوتك» بدلاً منه.');
  if (rec) { const same = rec.btn === btn; rec.r.stop(); if (same) return; rec.r.abort(); }
  stop();
  const r = new Rec(), me = rec = { r, btn }, out = btn.closest('.rd').querySelector('.res'), want = btn.dataset.want, label = btn.textContent; let got = '', err = '';
  r.lang = 'pt-BR'; btn.textContent = 'أسمعك... اقرأ الآن'; out.innerHTML = '';
  r.onresult = e => { got = [...e.results].map(z => z[0].transcript).join(' '); };
  r.onerror = e => { err = e.error; };
  r.onend = () => {
    if (rec === me) rec = null; btn.textContent = label; if (err === 'aborted') return;
    if (!got) { out.innerHTML = `<p class="fb bad"><b>${err === 'not-allowed' ? 'الميكروفون محجوب. اسمح به من إعدادات المتصفح.' : err === 'network' ? 'فحص النطق يحتاج إنترنت.' : 'لم نسمع شيئاً. حاول مجدداً.'}</b></p>`; return; }
    const c = compare(want, got);
    out.innerHTML = `<p class="heard">${c.html}</p><p class="fb ${c.r >= .8 ? '' : 'bad'}"><b>${c.r === 1 ? 'كل الكلمات مفهومة.' : `فُهمت ${Math.round(c.r * 100)}% من الكلمات.`}</b> ${c.r === 1 ? '' : 'أعد الكلمات الحمراء.'} سُمعت هكذا: <bdi lang="pt-BR">${esc(got)}</bdi></p>`;
  };
  try { r.start(); } catch { rec = null; btn.textContent = label; toast('تعذّر تشغيل الميكروفون.'); }
}
const line = (p, a, showSyl) => { const clean = p.replace(/ \/ /g, ' '); return `<div class="rd">${pt(clean)}${showSyl ? `<div>${(clean.match(Pron.RE) || []).map(syl).join(' ')}</div>` : ''}${p.includes(' / ') ? `<span class="heard">${esc(p).replace(/ \/ /g, ' <b class="m" style="text-decoration:none">|</b> ')}</span>` : ''}${pron(clean)}${a ? `<span class="ar">${esc(a)}</span>` : ''}<div class="row"><button class="btn line" data-want="${esc(clean)}">اقرأ وافحص نطقي</button></div><div class="res" role="status"></div></div>`; };
function reading(tab) {
  const [t, n] = (tab || 'silabas').split('~'), T = TABS.find(x => x[0] === t) || TABS[0]; let b = '';
  if (T[0] === 'silabas') b = `<p>اضغط المقطع، اسمعه، ثم كرّره بصوت عالٍ. ابدأ بصف واحد في اليوم.</p>${RD.grid.map(([h, d, s]) => `<h3>${fx(h)}</h3><p>${fx(d)}</p><div class="syls">${s.map(pt).join('')}</div>`).join('')}`;
  if (T[0] === 'metodo') b = `<p>ست خطوات تقرأ بها أي كلمة لم ترها من قبل. البرتغالية تُقرأ كما تُكتب تقريباً، فالقواعد تكفيك في معظم الكلمات.</p><ol class="steps">${RD.steps.map(([h, d, w]) => `<li><h3>${h}</h3><p>${fx(d)}</p><div>${syl(w)} ${pt(w)} ${pron(w)}</div></li>`).join('')}</ol><p>قواعد كل حرف بالتفصيل في <a href="#/u/a1-1">وحدة الأصوات والحروف</a>.</p>`;
  if (T[0] === 'palavras') b = `<p>حاول أن تقرأ الكلمة قبل أن تسمعها. المقطع الملوّن هو المنبور.</p>${RD.words.map(([h, ws]) => `<h3>${h}</h3><div class="words">${ws.map(x => { const [w, a] = x.split('|'), g = picOf(w, a); return `<div${g ? ' class="hp"' : ''}>${g ? pic(g.e, 64) : ''}${syl(w)}${pt(w)}${pron(w)}<small>${esc(a)}</small></div>`; }).join('')}</div>`).join('')}`;
  if (T[0] === 'frases') b = `<p>الخط الأحمر مكان النفَس. اقرأ ما بينه دفعة واحدة وصِل الكلمات: s في آخر الكلمة قبل حركة تُنطق z. والنطق المكتوب هنا لكل كلمة وحدها.</p>${RD.sentences.map(([p, a]) => line(p, a)).join('')}`;
  if (T[0] === 'textos') {
    const x = RD.texts[n];
    b = x ? `<p><a href="#/r/textos">كل النصوص</a></p><h2 lang="pt-BR" dir="ltr" style="text-align:right">${esc(x[1])}</h2><p>1. اسمع النص كاملاً. 2. أعد القراءة مع الصوت. 3. أخفِ الترجمة واقرأ وحدك. 4. افحص نطق كل سطر.</p><div class="row"><button class="btn" id="all">شغّل النص</button><button class="btn line" id="hd">إخفاء الترجمة</button><button class="btn line" id="dn">${S.read[n] ? 'قرأته ✓' : 'أنهيت قراءته'}</button></div>${x[2].map(([p, a]) => line(p, a)).join('')}<h3 style="margin-top:26px">سجّل صوتك</h3>${recHTML}` : `<p>نصوص متدرجة كُتبت لهذا الموقع، من الجمل القصيرة إلى الرسالة الرسمية.</p><ul class="list">${RD.texts.map((z, k) => `<li><a href="#/r/textos~${k}"><bdi lang="pt-BR">${esc(z[1])}</bdi><small>${S.read[k] ? '✓ ' : ''}${z[0]}</small></a></li>`).join('')}</ul>`;
  }
  if (T[0] === 'leitor') b = `<p>الصق أي نص برتغالي من خبر أو أغنية أو رسالة. الموقع يقسّمه إلى مقاطع، ويبيّن النبر، ويقرؤه لك بصوت برازيلي. لا يُرسل النص إلى أي مكان من أجل التقسيم.</p><label class="lbl" for="rt">النص البرتغالي</label><textarea id="rt" rows="4" dir="ltr" lang="pt-BR">O hospital fica perto da universidade. Amanhã eu vou trabalhar cedo.</textarea><div class="row" style="margin:10px 0"><button class="btn" id="rg">حلّل النص</button></div><div id="ro"></div>`;
  main.innerHTML = `<div class="in"><h1>تعلّم القراءة</h1><p class="lead">من المقطع إلى النص. الصوت برازيلي دائماً، والكتابة العربية مساعدة مؤقتة.</p><label class="tog"><input type="checkbox" id="na2"${S.noar ? ' checked' : ''}> أخفِ النطق العربي واعتمد على السمع</label><nav class="tabs" aria-label="مراحل القراءة">${TABS.map(x => `<a href="#/r/${x[0]}"${x === T ? ' aria-current="page"' : ''}>${x[1]}</a>`).join('')}</nav>${b}</div>`;
  $('#na2').onchange = () => $('#noar').click();
  const bind = () => $$('[data-want]').forEach(x => x.onclick = () => listen(x)); bind();
  if ($('#all')) $('#all').onclick = () => speakAll($$('.rd .pt'));
  if ($('#rec')) recorder();
  if ($('#hd')) $('#hd').onclick = e => { const h = !e.target.dataset.h; e.target.dataset.h = h ? 1 : ''; e.target.textContent = h ? 'إظهار الترجمة' : 'إخفاء الترجمة'; $$('.rd .ar').forEach(x => x.style.display = h ? 'none' : ''); };
  if ($('#dn')) $('#dn').onclick = e => { S.read[n] = S.read[n] ? 0 : 1; save(); e.target.textContent = S.read[n] ? 'قرأته ✓' : 'أنهيت قراءته'; };
  if ($('#rg')) { const run = () => { $('#ro').innerHTML = ($('#rt').value.match(/[^.!?\n]+[.!?]*/g) || []).map(s => s.trim()).filter(Boolean).slice(0, 60).map(s => line(s, '', true)).join(''); bind(); }; $('#rg').onclick = run; run(); }
}
addEventListener('hashchange', () => rec?.r.abort());
window.Core.syl = syl; window.Core.listen = listen;
window.Sections = { g: grammar, v: verbs, r: reading };
if (/^#\/[grv](\/|$)/.test(location.hash)) route();
})();
