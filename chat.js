// شات الأستاذ: ردود فورية من محتوى الموقع، وباب إلى محادثة حرة مع Claude.
(() => {
const { $, $$, S, esc, fm, fx, pt, pron, pic, picOf, fold, plain, windex, index, byId, units, translateChunk, labHTML, ruleHTML, ruleQ, exam, speak, toast } = window.Core;
// صفحة المحادثة مع Claude (خاصة بصاحب الموقع حتى يشاركها من claude.ai)
const CLAUDE = 'https://claude.ai/artifact/2z8uGPgSFPUFJpythRtcSa';
const VB = window.Verbs, C = window.Classes, R = window.Rules, P = window.Phrases;
document.body.insertAdjacentHTML('beforeend', `<button id="ask0" aria-controls="chat" aria-expanded="false">${pic('👨‍🏫', 44)}<span>الأستاذ</span></button>
<section id="chat" aria-label="شات الأستاذ" hidden><header>${pic('👨‍🏫', 36)}<h2>الأستاذ</h2><button class="ic" id="chx" aria-label="إغلاق الشات"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
<div class="real"><span>هنا ردود سريعة من الموقع. للحوار المفتوح:</span><a class="btn" id="cla" target="_blank" rel="noopener" href="${CLAUDE}">احكِ مع Claude</a></div>
<div id="log" aria-live="polite"></div><div class="sug"></div><form><input id="chq" aria-label="سؤالك للأستاذ" placeholder="كيف أقول شكراً؟" autocomplete="off"><button class="btn">أرسل</button></form></section>`);
const box = $('#chat'), log = $('#log'), inp = $('#chq'); let last = '', begun = false;

/* أين الطالب الآن؟ */
function here() {
  const [, p, raw] = location.hash.split('/'), id = raw ? decodeURIComponent(raw) : '';
  if (p === 't' && C[id - 1]) { const c = C[id - 1]; return { t: `الحصة ${id}: ${c.t}`, h: 't' + id, c }; }
  const l = p === 'l' && byId(id); if (l) return { t: l.t, h: /^[ab]\d/.test(id) ? 'l-' + id : '', l };
  const s = window.Tutor.now(); if (s && !s.les) return { t: `${window.Tutor.KIND[s.k][0]}: ${s.t}`, h: s.k === 'k' ? 't' + s.v : 'l-' + window.Tutor.of(s.u).filter(x => x.k === 'l').at(-1).v, l: window.Tutor.of(s.u).filter(x => x.k === 'l' && x.at < s.at).at(-1)?.les || window.Tutor.of(s.u).find(x => x.k === 'l').les };
  if (s?.les) return { t: s.les.t, h: 'l-' + s.les.id, l: s.les };
  return null;
}
const sugs = () => { const h = here(); $('.sug', box).innerHTML = [h && 'اشرح لي هذا الدرس', 'اختبرني', 'حلّل كلمة cachorro', 'صرّف fazer', 'كيف أقول: أين الحمّام؟', 'علّمني جملة', 'ماذا أدرس الآن؟'].filter(Boolean).map(x => `<button type="button">${x}</button>`).join(''); $('#cla').href = CLAUDE + (h?.h ? '#' + h.h : ''); };
const put = (html, me) => { const d = document.createElement('div'); d.className = 'ms' + (me ? ' me' : ''); d.innerHTML = html; log.append(d); log.scrollTop = me ? 1e9 : d.offsetTop - log.offsetTop - 10; return d; };
const open = o => { box.hidden = !o; $('#ask0').hidden = o; $('#ask0').setAttribute('aria-expanded', o); if (!o) return $('#ask0').focus(); window.Core.drawer(false); sugs(); if (!begun) { begun = true; const h = here(); put(`<p>أهلاً! أنا معك وأنت تدرس.${h ? ` أراك في «${esc(h.t)}».` : ''}</p><p>اسألني عن معنى كلمة، أو كيف تقول شيئاً، أو لفظ كلمة، أو تصريف فعل، أو قاعدة. واكتب «اختبرني» متى شئت.</p>`); } inp.focus(); };
$('#ask0').onclick = () => open(true); $('#chx').onclick = () => open(false);
box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); open(false); } });
addEventListener('hashchange', () => { if (!box.hidden) sugs(); });
$('.sug', box).onclick = e => { const b = e.target.closest('button'); if (b) ask(b.textContent); };
$('form', box).onsubmit = e => { e.preventDefault(); const t = inp.value.trim(); inp.value = ''; if (t) ask(t); };

/* ---------- القاموس ---------- */
const DIC = [], seen = new Set();
const addD = (p, a) => { const say = p.split('|')[0], k = fold(say) + '/' + fold(plain(a)); if (!seen.has(k)) { seen.add(k); DIC.push({ p, a: plain(a), fp: fold(say).replace(/^(os?|as?|uma?) /, ''), fa: fold(plain(a)) }); } };
P.forEach(c => c.w.forEach(w => addD(...w))); window.Pictures.forEach(c => c.w.forEach(w => addD(w.p, w.a))); C.forEach(c => { c.w.forEach(x => addD(...x.split('|'))); c.f.forEach(w => addD(...w)); }); R.forEach(r => r.c.forEach(([, ws]) => ws.forEach(w => addD(...w)))); VB.all.forEach(v => addD(v.inf, v.ar)); windex.forEach(o => addD(o.w[0], o.w[2])); window.Academic.all.forEach(w => addD(w.p + '|' + w.say, w.a));
const uniq = l => l.filter((d, i) => l.findIndex(x => x.fp === d.fp && (noAl(x.fa) === noAl(d.fa) || fold(x.p) === fold(d.p))) === i);
const noAl = s => s.replace(/(^| )(ال|لل)(?=\S{2})/g, '$1');
function byAr(q) {
  const f = noAl(fold(q)); if (f.length < 2) return [];
  return uniq(DIC.map(d => { const a = noAl(d.fa), parts = a.split(/\s*[\/()،]\s*/).map(x => x.trim()); return [parts.includes(f) ? 3 : a.startsWith(f + ' ') ? 2 : f.length > 3 && (' ' + a + ' ').includes(' ' + f + ' ') ? 1 : 0, d]; }).filter(x => x[0]).sort((a, b) => b[0] - a[0] || a[1].fa.length - b[1].fa.length).slice(0, 12).map(x => x[1])).slice(0, 4);
}
const byPt = q => { const f = fold(q).replace(/^(os?|as?|uma?) /, ''); return uniq(DIC.filter(d => d.fp === f)).slice(0, 4); };
const verbOf = q => { const f = fold(q); return VB.all.find(v => fold(v.inf) === f) || VB.all.find(v => [...Object.values(v.c).flat(), v.ger, v.pp].some(x => fold(x) === f)); };
const line = d => { const g = picOf(d.p, d.a); return `<p>${g ? pic(g.e, 40) + ' ' : ''}${pt(d.p)} ${pron(d.p)}<br>${esc(d.a)}</p>`; };
const sayFirst = d => { const b = $('.pt', d); if (b) speak(b.dataset.say, b); };
const esCl = t => `<p>هذا سؤال يحتاج حواراً مفتوحاً، وأنا هنا أجيب من محتوى الموقع فقط. Claude يجيبك عن أي شيء.</p><p><button type="button" class="btn sm" data-cp="${esc(t)}">انسخ سؤالي وافتح Claude</button></p>`;
log.addEventListener('click', async e => {
  const b = e.target.closest('[data-cp]'); if (!b) return;
  window.open($('#cla').href, '_blank', 'noopener'); try { await navigator.clipboard.writeText(b.dataset.cp); toast('نُسخ سؤالك. الصقه في صفحة الأستاذ.'); } catch { toast('اكتب سؤالك في صفحة الأستاذ.'); }
});

/* ---------- الاختبار داخل الشات ---------- */
function quizMe() {
  const h = here(), pool = h?.l ? h.l.q.filter(q => q.o) : h?.c ? exam(h.c).q.filter(q => q.o) : [];
  let q = pool[Math.floor(Math.random() * pool.length)];
  if (!q) { const r = ruleQ(); q = { q: `كيف يُلفظ ${r.l.t} في كلمة ${r.w}؟`, o: [r.l.lab, ...r.o.filter(x => x !== r.l.lab)].map(x => x === 'صامت' ? 'لا يُلفظ' : x), e: `${r.l.d} [[${r.w}]] ${r.a}.` }; }
  const d = put(`<p><b>${fm(q.q)}</b></p>${q.s ? `<p><button type="button" class="btn line sm" data-say="${esc(q.s)}">استمع</button></p>` : ''}<div class="op">${q.o.map((o, i) => [Math.random(), i, o]).sort((a, b) => a[0] - b[0]).map(([, i, o]) => `<button type="button" data-i="${i}">${esc(plain(o))}</button>`).join('')}</div>`);
  $$('.op button', d).forEach(b => b.onclick = () => { const ok = b.dataset.i === '0'; $$('.op button', d).forEach(x => { x.disabled = true; if (x.dataset.i === '0') x.classList.add('y'); }); if (!ok) b.classList.add('n'); const r = put(`<p><b>${ok ? 'صحيح، أحسنت!' : 'ليس تماماً.'}</b> ${fx(q.e || '')}</p><p><button type="button" class="btn sm">سؤال آخر</button></p>`); $('.btn', r).onclick = quizMe; });
}
const verbCard = v => `<p><b>${pt(v.inf)}</b> ${esc(v.ar)}</p>${[['pr', 'الحاضر'], ['pf', 'الماضي']].map(([k, t]) => `<p>${t}: ${v.c[k].map((f, i) => `${pt(['eu', 'você', 'nós', 'eles'][i] + ' ' + f)}`).join(' ')}</p>`).join('')}<p><a href="#/v/${encodeURIComponent(v.inf)}">كل الأزمنة والتدريب</a></p>`;
// مواضيع يعرفها الأستاذ: [كلمات السؤال, قاعدة صوت أو فصل قواعد]
const TOP = [[/صامت|لا ?(يُ?لفظ|تُ?لفظ)|ما ب.{0,3}لفظ/, 's:h,que,gue,sc'], [/مركب|مع بعض|حرفين|حرفان/, 's:ch,lh,nh,rr,ss'], [/انف|غنه|نون/, 's:ao,mn,amem'], [/ser.*estar|estar.*ser/, 'g:ser-estar'], [/por.*para|para.*por/, 'g:por-para'], [/سوال|اسال|استفهام/, 'g:pergunta'], [/نفي|انفي/, 'g:negacao'], [/مذكر|مونث/, 'g:genero'], [/جمع/, 'g:plural'], [/ضمير|ضماير/, 'g:sujeito'], [/اضافه|ملكيه/, 'g:posse'], [/حرف.? ?(ال)?جر|حروف الجر/, 'g:contracoes'], [/ماضي/, 'g:passado'], [/مستقبل/, 'g:futuro'], [/مضارع|حاضر/, 'g:presente'], [/امر|نهي/, 'g:imperativo'], [/صفه|مقارنه|تصغير/, 'g:adjetivos'], [/اشاره/, 'g:demonstrativos'], [/تعريف|تنكير/, 'g:artigos'], [/ترتيب|(تكوين|تركيب|اركب|اكون).*جمل/, 'g:frase'], [/شرط/, 'g:condicionais'], [/مجهول/, 'g:passiva'], [/موصول/, 'g:relativos'], [/نبر|علامات/, 's:acento,hiato']];
function topic(v) {
  const [k, ids] = v.split(':');
  if (k === 's') return ids.split(',').map(i => { const r = R.find(x => x.id === i), w = r.c[0][1].slice(0, 3); return `<p><b>${esc(r.t)}</b><br>${fx(r.p[0])}<br>${w.map(x => pt(x[0]) + ' ' + esc(x[1])).join('، ')} <a href="#/s/${i}">المزيد</a></p>`; }).join('');
  const g = window.G.find(x => x.id === ids), s = g.sec[0]; return `<p><b>${esc(g.t)}</b><br>${fx(g.in)}</p><p>${fx(s.p[0])}</p>${(s.x || []).slice(0, 2).map(([p, a]) => `<p>${pt(p)}<br>${esc(a)}</p>`).join('')}<p><a href="#/g/${g.id}">الفصل الكامل مع تدريب</a></p>`;
}
function lessonTalk(h) {
  if (h.c) return `<p>${fx(h.c.say)}</p><p><b>${fm(h.c.pn)}</b><br>${fx(h.c.pd)}</p>${topic('s:' + h.c.r[0])}<p>جاهز؟ اكتب «اختبرني».</p>`;
  const s = h.l.sec.find(x => x.p?.length); return `<p>${fx(h.l.in || h.l.t)}</p><p><b>${fm(s.h)}</b><br>${fx(s.p[0])}</p>${(h.l.mis || []).slice(0, 1).map(m => `<p>انتبه: الصواب ${fx(m[1])}. ${fx(m[2])}</p>`).join('')}<p>اكتب «اختبرني» لأسألك من هذا الدرس.</p>`;
}
const QUOTE = /[«"“'](.+?)[»"”']/, LAT = /[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ' -]*/;
const arx = s => fold(s).replace(/[أإآٱ]/g, 'ا').replace(/ؤ/g, 'و').replace(/[ئى]/g, 'ي').replace(/ة/g, 'ه').replace(/[\u064b-\u0652\u0640]/g, '');
const bare = s => s.replace(/[؟?!.:،«»"]/g, ' ').replace(/\s+/g, ' ').trim();

async function ask(t) {
  last = t; put(`<p>${esc(t)}</p>`, true);
  const f = arx(t), lat = (t.match(LAT) || [''])[0].trim(), ar = /[\u0621-\u064a]/.test(t), h = here();
  // تحيات
  if (/^(oi|ola|bom dia|boa tarde|boa noite|tudo bem|e ai)\b/.test(f)) { const a = /boa noite/.test(f) ? 'Boa noite! Tudo bem?' : /boa tarde/.test(f) ? 'Boa tarde! Tudo bem?' : /bom dia/.test(f) ? 'Bom dia! Tudo bem?' : /tudo bem/.test(f) ? 'Tudo ótimo! E você?' : 'Oi! Tudo bem?'; return sayFirst(put(`<p>${pt(a)}<br>${pron(a)}</p><p>ممتاز أنك بدأت بالبرتغالية! الآن رد عليّ.</p>`)); }
  if (/^(مرحبا|اهلا|السلام|هاي|كيفك|كيف الحال|صباح|مساء)/.test(f) && f.split(' ').length < 4) return put(`<p>أهلاً بك! قلها لي بالبرتغالية: ${pt('Oi, tudo bem?')}</p><p>ماذا تحب أن نفعل؟ اكتب «اختبرني» أو اسألني عن أي كلمة.</p>`);
  if (/^(شكرا|يسلمو|obrigad)/.test(f)) return put(`<p>${pt('De nada!')} عفواً. وأنت قلها بالبرتغالية: ${pt('Obrigado!')} للرجل، و${pt('Obrigada!')} للمرأة.</p>`);
  if (/اختبر|امتحن|اسالني|كويز/.test(f)) return quizMe();
  if (/(ماذا|شو|وش|ايش).*(ادرس|ابدا|اعمل)|من وين ابدا|من اين ابدا|خطه/.test(f)) { const U = window.Tutor, n = U.next(), l = U.today(); return put(`<p>خطوتك التالية: <a href="${U.url(n)}">${U.KIND[n.k][0]}، ${esc(n.t)}</a> (${n.u.lv.name}، ${esc(n.u.t)}).</p><p>خطة اليوم:</p>${l.map(x => `<p>- <a href="${U.url(x)}">${U.KIND[x.k][0]}: ${esc(x.t)}</a>، ${x.min} دقيقة</p>`).join('')}`); }
  if (/علمني.*جمل|اعطيني.*جمل|اعطني.*جمل|جمله اليوم/.test(f)) { const w = P.flatMap(c => c.w), x = w[Math.floor(Math.random() * w.length)]; return sayFirst(put(`<p>احفظ هذه:</p>${line({ p: x[0], a: x[1] })}<p>كررها ثلاث مرات بصوت عالٍ.</p>`)); }
  if (/(اشرح|فسر|لخص|ما فهمت|مش فاهم|لم افهم)/.test(f) && !lat && !TOP.some(([re]) => re.test(f))) return h ? put(lessonTalk(h)) : put('<p>افتح درساً أو حصة أولاً وسأشرحها لك، أو اكتب اسم الموضوع: السؤال، الجمع، الحروف الصامتة...</p>');
  if (/صحح|صح هيك|هل.*صحيح/.test(f) && lat) return put(`<p>اسمعها أولاً: ${pt(lat)}</p>` + esCl(`صحّح لي هذه الجملة بالبرتغالية البرازيلية واشرح الأخطاء: ${lat}`));
  // تصريف
  if (/صرف|تصريف/.test(f) && lat) { const v = verbOf(lat); return put(v ? verbCard(v) : `<p>فعل «${esc(lat)}» ليس في مصرّف الموقع.</p>` + esCl(t)); }
  // لفظ وتحليل
  if (/لفظ|الفظ|نطق|انطق|حلل|يقرا|اقرا/.test(f) && lat) {
    const w = lat.split(/[ -]/)[0]; if (w.length === 1) { const r = { r: 'r', s: 's', x: 'x', l: 'l', h: 'h', c: 'c', g: 'g', z: 'z', t: 'td', d: 'td', m: 'mn', n: 'mn', e: 'eo', o: 'eo', q: 'que' }[w.toLowerCase()]; return put(r ? topic('s:' + r) : `<p>افتح <a href="#/b/${w.toUpperCase()}">صفحة حرف ${w.toUpperCase()}</a>.</p>`); }
    const r = R.find(x => x.id === w.toLowerCase() && w.length < 4); if (r) return put(topic('s:' + r.id));
    return sayFirst(put(lat.includes(' ') ? `<p>${pt(lat)}<br>${pron(lat)}</p>` : labHTML(w.toLowerCase())));
  }
  for (const [re, v] of TOP) if (re.test(f) && !/كيف (اقول|بقول|احكي|بحكي)|معني|يعني/.test(f)) return put(topic(v));
  // كيف أقول؟
  const say = /(?:كيف|شلون)\s+(?:أقول|اقول|بقول|نقول|احكي|أحكي|بحكي|يقال|يُقال|منقول)\s*:?\s*(.+)/.exec(t) || /(?:ترجم|ترجملي|ترجم لي)\s*:?\s*(.+)/.exec(t);
  if (say && !LAT.test(say[1].replace(/بالبرتغالي.*/, ''))) return look(bare((QUOTE.exec(say[1]) || [, say[1]])[1].replace(/بال?برتغالي[ةه]?/, '')));
  // معنى
  if (lat && (!ar || /معن|يعني|شو|ما هو|ما هي|ايش|ترجم/.test(f))) {
    const d = byPt(lat), v = !d.length && verbOf(lat); if (d.length) return sayFirst(put(d.map(line).join('') + (/ /.test(lat) ? '' : `<p><a href="#/s/lab~${encodeURIComponent(lat.toLowerCase())}">حلّل حروفها</a> · <a href="#/c/${encodeURIComponent(lat)}">اسمعها من ناس حقيقيين</a></p>`)));
    if (v) return put(`<p>«${esc(lat)}» صيغة من الفعل:</p>` + verbCard(v));
    return tr(lat, 'pt', 'ar');
  }
  if (!lat && f.split(' ').length <= 3) { const d = byAr(bare(t)); if (d.length) return sayFirst(put(d.map(line).join(''))); }
  const g = index.filter(o => f.split(' ').filter(x => x.length > 3).some(x => o.x.includes(noAl(x)))).slice(0, 3);
  put((g.length ? `<p>قد يفيدك:</p><p>${g.map(o => `<a href="#/l/${o.l.id}">${esc(o.l.t)}</a>`).join('<br>')}</p>` : '') + esCl(t));
}
function look(q) { const d = byAr(q); return d.length ? sayFirst(put(d.map(line).join(''))) : tr(q, 'ar', 'pt'); }
async function tr(q, a, b) {
  const d = put('<p>لحظة...</p>');
  try { const r = (await translateChunk(q.slice(0, 300), a, b, AbortSignal.timeout(15000))).trim(); d.innerHTML = b === 'pt' ? `<p>${pt(r)}<br>${pron(r)}</p>` : `<p>${pt(q)}<br>${esc(r)}</p>`; d.insertAdjacentHTML('beforeend', '<p class="fine" style="margin:0">ترجمة آلية من MyMemory، وقد تخطئ.</p>'); sayFirst(d); }
  catch { d.innerHTML = '<p>لم أجدها في قاموس الموقع، والترجمة الآلية لا ترد الآن.</p>' + esCl(last); }
}
Object.assign(window.Core, { ask, CLAUDE });
})();
