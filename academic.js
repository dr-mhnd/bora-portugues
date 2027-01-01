// خانة «أكاديمي»: عرض data/academic-*.js والبحث والاختبار السريع وأدوات قراءة الأرقام والساعة والمعادلات
(() => {
const { $, $$, S, save, esc, fm, fx, pt, pron, pic, fold, main, quiz, speak, speakAll, stop } = window.Core;
S.ac ||= {};
const D = window.academicData, mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

/* ---------- الأشكال ---------- */
const poly = (n, r = 26, o = -90) => `<polygon points="${Array.from({ length: n }, (_, i) => { const a = (o + i * 360 / n) * Math.PI / 180; return (32 + r * Math.cos(a)).toFixed(1) + ',' + (32 + r * Math.sin(a)).toFixed(1); }).join(' ')}"/>`;
const ci = '<circle cx="32" cy="32" r="25"/>', sq = '<rect x="10" y="10" width="44" height="44"/>', thin = (d, c = 't') => `<path class="${c}" d="${d}"/>`;
const comp = (x, y, l) => `${ci}${thin(`M32 32L${x} ${y}`, 'h')}<circle class="d" cx="32" cy="32" r="3"/>`;
const SH = {
  circulo: '<circle class="f" cx="32" cy="32" r="25"/>', circunferencia: ci, triangulo: '<polygon class="f" points="32,8 58,54 6,54"/>', quadrado: '<rect class="f" x="10" y="10" width="44" height="44"/>', retangulo: '<rect class="f" x="4" y="17" width="56" height="30"/>',
  losango: '<polygon class="f" points="32,6 58,32 32,58 6,32"/>', trapezio: '<polygon class="f" points="18,16 46,16 60,50 4,50"/>', paralelogramo: '<polygon class="f" points="18,16 60,16 46,50 4,50"/>',
  pentagono: poly(5).replace('<polygon', '<polygon class="f"'), hexagono: poly(6, 26, 0).replace('<polygon', '<polygon class="f"'), octogono: poly(8, 27, 22.5).replace('<polygon', '<polygon class="f"'),
  elipse: '<ellipse class="f" cx="32" cy="32" rx="28" ry="17"/>', semicirculo: '<path class="f" d="M5 44a27 27 0 0 1 54 0z"/>', estrela: `<polygon class="f" points="${Array.from({ length: 10 }, (_, i) => { const a = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? 11.500 : 28; return (32 + r * Math.cos(a)).toFixed(1) + ',' + (34 + r * Math.sin(a)).toFixed(1); }).join(' ')}"/>`,
  cubo: '<path class="f" d="M8 22h34v34H8z"/><path d="M8 22L22 8h34v34L42 56V22zM42 22L56 8"/>', esfera: '<circle class="f" cx="32" cy="32" r="25"/><path class="t" d="M7 32a25 8 0 0 0 50 0"/>', cilindro: '<path class="f" d="M12 14v36a20 7 0 0 0 40 0V14"/><ellipse cx="32" cy="14" rx="20" ry="7"/>',
  cone: '<path class="f" d="M32 5L10 50a22 7 0 0 0 44 0z"/><path class="t" d="M10 50a22 7 0 0 1 44 0"/>', piramide: '<path class="f" d="M32 6L6 46l20 12 32-14z"/><path d="M32 6l-6 52"/>', prisma: '<path class="f" d="M18 14L4 52h28z"/><path d="M18 14L46 8l14 38-28 6M18 14l14 38"/>',
  paralelepipedo: '<path class="f" d="M4 26h42v26H4z"/><path d="M4 26l12-12h44v26L46 52V26zM46 26l14-12"/>', ponto: '<circle class="d" cx="32" cy="32" r="6"/>', linha: '<path d="M6 40q14-26 26-8t26-8"/>', reta: '<path d="M4 46L60 18"/>', curva: '<path d="M6 54C10 10 54 54 58 10"/>',
  paralelas: '<path d="M6 24h52M6 42h52"/>', perpendicular: '<path d="M6 54h52M32 54V8"/><path class="t" d="M32 46h8v8"/>', angulo: '<path d="M58 52H8L46 12"/><path class="h" d="M28 52a20 20 0 0 0-6-15"/>',
  diagonal: sq + thin('M10 54L54 10', 'h'), raio: comp(57, 32), diametro: `${ci}${thin('M7 32h50', 'h')}`, perimetro: '<rect class="h" x="8" y="14" width="48" height="36"/>'
};
for (const [k, a, l] of [['norte', 0, 'N'], ['leste', 90, 'L'], ['sul', 180, 'S'], ['oeste', 270, 'O']]) SH[k] = `${ci}<g transform="rotate(${a} 32 32)"><path class="f" d="M32 12l9 22h-18z"/></g><text x="32" y="${k === 'sul' ? 27 : 52}" text-anchor="middle">${l}</text>`;
const pictureOf = p => !p ? '' : p.startsWith('svg:') ? `<svg class="shp" viewBox="0 0 64 64" aria-hidden="true">${SH[p.slice(4)]}</svg>` : p[0] === '#' && p.length === 7 ? `<i class="sw" style="background:${p}"></i>` : /\p{Extended_Pictographic}/u.test(p) && !/[↔↕]/.test(p) ? pic(p, 56) : `<b class="sym${p.length > 5 ? ' s' : ''}" dir="ltr">${esc(p)}</b>`;

/* ---------- المصطلحات ---------- */
const LAB = { TCC: 'tê cê cê' }, spoken = t => t.replace(/TCC/, LAB.TCC).replace(/ \/ /g, ', ');
const groups = D.flatMap(c => c.g.map(([k, ar, tip, s]) => ({ id: c.id + '-' + k, c, ar, tip, w: s.trim().split('\n').map(l => { const [p, a, x, xa, e] = l.split('|'); return { p, a, x, xa, e }; }) })));
groups.forEach(g => g.w.forEach(w => { w.g = g; w.say = spoken(w.p); w.f = fold(w.p + ' ' + w.say + ' ' + w.a); w.fx = fold(w.x + ' ' + w.xa); }));
const all = groups.flatMap(g => g.w), ofCat = id => groups.filter(g => g.c.id === id);
const slow = s => `<button type="button" class="slow" data-say="${esc(s)}" data-rate=".75" title="ببطء" aria-label="استمع ببطء">0.75x</button>`;
const card = (w, tag) => `<div class="acd">${pictureOf(w.e)}<div><p class="tm">${pt(w.p + '|' + w.say)}${slow(w.say)}</p>${pron(w.say)}<b class="mn">${esc(w.a)}</b><p class="ex">${pt(w.x)}${slow(w.x)}</p>${pron(w.x)}<small>${esc(w.xa)}</small>${tag ? `<a class="in-g" href="#/a/${w.g.id}">${esc(w.g.ar)}</a>` : ''}</div></div>`;
const cards = (ws, tag) => `<div class="acds">${ws.map(w => card(w, tag)).join('')}</div>`;

/* ---------- اختبار من 5 أسئلة ---------- */
const base = a => fold(a).replace(/\(.*?\)/g, '').trim();
function five(pool) {
  const others = (w, k) => { const s = new Set([w[k]]), b = new Set([base(w.a)]), r = []; for (const o of [...mix(w.g.w), ...mix(pool)]) if (!s.has(o[k]) && !b.has(base(o.a)) && r.length < 3) { s.add(o[k]); b.add(base(o.a)); r.push(o[k]); } return r; };
  const ws = mix(pool), ex = w => `[[${w.p}|${w.say}]] ${w.a}. [[${w.x}]]`, short = ws.find(w => /^(os?|as?) [a-zà-ü-]{3,12}$/i.test(w.p)) || ws.find(w => w.p.length < 16) || ws[0], rest = ws.filter(w => w !== short);
  return [
    { q: `كيف تقول «${rest[0].a}»؟`, o: [rest[0].p, ...others(rest[0], 'p')], e: ex(rest[0]) },
    { q: 'اسمع واختر المعنى', s: rest[1].say, o: [rest[1].a, ...others(rest[1], 'a')], e: ex(rest[1]) },
    { q: `ما معنى [[${rest[2].p}|${rest[2].say}]]؟`, o: [rest[2].a, ...others(rest[2], 'a')], e: ex(rest[2]) },
    { q: `اكتب بالبرتغالية: ${short.a}`, t: [...new Set([short.p, ...short.p.split(' / ')].flatMap(x => [x, x.replace(/^(os?|as?) /i, '')]))], e: ex(short) },
    { q: `ما ترجمة [[${rest[3].x}]]`, o: [rest[3].xa, ...others(rest[3], 'xa')], e: ex(rest[3]) }
  ];
}
const quizBox = id => `<section class="blk"><h2>اختبار سريع من 5 أسئلة</h2><p>${S.ac[id] != null ? `أفضل نتيجة لك: ${Math.round(S.ac[id] * 100)}%. ` : ''}كل مرة بأسئلة مختلفة.</p>${S.dr?.['a:' + id] ? '' : `<button class="btn" id="aq">${S.ac[id] != null ? 'اختبار جديد' : 'ابدأ الاختبار'}</button>`}<div id="quiz"></div></section>`;
function bindQuiz(id, ws) {
  const go = () => { const old = S.dr?.['a:' + id]; quiz({ q: old?.q || five(ws), again: () => ({ q: five(ws) }) }, r => { S.ac[id] = Math.max(r, S.ac[id] || 0); save(); window.Tutor?.refresh?.(); }, 'a:' + id, true); };
  if ($('#aq')) $('#aq').onclick = e => { e.target.remove(); go(); $('#quiz').scrollIntoView({ block: 'nearest' }); }; else go();
}

/* ---------- قراءة الأرقام ---------- */
const U = 'zero um dois três quatro cinco seis sete oito nove dez onze doze treze quatorze quinze dezesseis dezessete dezoito dezenove'.split(' '), T = ' dez vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split(' '), H = ' cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos'.split(' ');
const three = n => n === 100 ? 'cem' : [H[n / 100 | 0], n % 100 < 20 ? n % 100 && U[n % 100] : [T[n % 100 / 10 | 0], n % 10 && U[n % 10]].filter(Boolean).join(' e ')].filter(Boolean).join(' e ');
function num(n) {
  if (!n) return 'zero'; const out = [], S3 = [[1e12, 'trilhão', 'trilhões'], [1e9, 'bilhão', 'bilhões'], [1e6, 'milhão', 'milhões'], [1e3, 'mil', 'mil'], [1, '', '']];
  for (const [v, a, b] of S3) { const k = Math.floor(n / v); n -= k * v; if (k) out.push([v === 1e3 && k === 1 ? 'mil' : (three(k) + ' ' + (k === 1 ? a : b)).trim(), k]); }
  return out.map(([t, k], i) => i && i === out.length - 1 && (k <= 100 || k % 100 === 0) ? 'e ' + t : t).join(' ');
}
const fem = s => s.replace(/\bum\b/g, 'uma').replace(/\bdois\b/g, 'duas').replace(/entos\b/g, 'entas');
// في البرازيل: النقطة للآلاف والفاصلة للكسر العشري
function numText(t) {
  let m = t.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s/g, '').replace('٫', ','); const pc = m.endsWith('%'); if (pc) m = m.slice(0, -1);
  const neg = /^[-−]/.test(m); m = m.replace(/^[-−]/, ''); if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(m)) m = m.replace(/\./g, ''); else if (/^\d+\.\d+$/.test(m)) m = m.replace('.', ',');
  if (!/^\d{1,15}(,\d{1,6})?$/.test(m)) return ''; const [a, b] = m.split(','), z = b && /^0+/.exec(b)?.[0].length || 0;
  return (neg ? 'menos ' : '') + num(+a) + (b ? ' vírgula ' + 'zero '.repeat(z === b.length ? z - 1 : z) + num(+b) : '') + (pc ? ' por cento' : '');
}
const ORD = ['', 'primeiro', 'segundo', 'terceiro', 'quarto', 'quinto', 'sexto', 'sétimo', 'oitavo', 'nono'], OT = ['', 'décimo', 'vigésimo', 'trigésimo', 'quadragésimo', 'quinquagésimo', 'sexagésimo', 'septuagésimo', 'octogésimo', 'nonagésimo'];
const ord = n => n > 0 && n < 100 ? [OT[n / 10 | 0], ORD[n % 10]].filter(Boolean).join(' ') : n === 100 ? 'centésimo' : n === 1000 ? 'milésimo' : '';
/* قراءة المعادلات */
const OPS = { '+': 'mais', '-': 'menos', '−': 'menos', '×': 'vezes', '*': 'vezes', '÷': 'dividido por', '/': 'dividido por', ':': 'dividido por', '=': 'é igual a', '≠': 'é diferente de', '>': 'é maior que', '<': 'é menor que', '≈': 'é aproximadamente', '(': 'abre parênteses', ')': 'fecha parênteses', '√': 'raiz quadrada de', '∛': 'raiz cúbica de', '²': 'ao quadrado', '³': 'ao cubo', '%': 'por cento', 'π': 'pi' };
const LET = { x: 'xis', y: 'ípsilon', z: 'zê', a: 'a', b: 'bê', c: 'cê', n: 'ene' }, POW = { 2: 'ao quadrado', 3: 'ao cubo' };
function formula(s) {
  const t = s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/س/g, 'x').replace(/ص/g, 'y').toLowerCase().match(/\d+(?:[.,]\d+)*|[a-z]|\^\s*\d+|\S/g) || [], out = [];
  for (const k of t) { const v = /^\d/.test(k) ? numText(k) : k[0] === '^' ? POW[+k.slice(1)] || (ord(+k.slice(1)) ? `elevado à ${ord(+k.slice(1)).replace(/o\b/g, 'a')} potência` : '') : OPS[k] || LET[k]; if (!v) return ''; out.push(v); }
  return out.join(' ');
}
/* الساعة والتاريخ */
const hh = n => fem(num(n)), nameH = h => h % 24 === 0 ? 'meia-noite' : h === 12 ? 'meio-dia' : hh(h % 12), part = h => h % 12 === 0 ? '' : h < 5 ? ' da madrugada' : h < 12 ? ' da manhã' : h < 18 ? ' da tarde' : ' da noite';
function clock(h, m) {
  const f = `${h === 1 || h === 0 ? 'É' : 'São'} ${hh(h)} hora${h > 1 ? 's' : ''}${m ? ` e ${num(m)} minuto${m > 1 ? 's' : ''}` : ''}.`, n = (h + 1) % 24;
  if (m > 30) { const to = n === 12 ? 'o meio-dia' : n === 0 ? 'a meia-noite' : (n % 12 === 1 ? 'a ' : 'as ') + nameH(n); return [f, m === 59 ? `Falta um minuto para ${to}${part(n)}.` : `São ${num(60 - m)} para ${to}${part(n)}.`]; }
  return [f, `${h % 12 === 0 || h % 12 === 1 ? 'É' : 'São'} ${nameH(h)}${m === 30 ? ' e meia' : m ? ' e ' + num(m) : ''}${part(h)}.`];
}
const MES = 'janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split(' '), DIA = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const dateText = v => { const [y, m, d] = v.split('-').map(Number); if (!y || y < 1) return ''; const w = new Date(Date.UTC(y, m - 1, d)); w.setUTCFullYear(y); return `${DIA[w.getUTCDay()]}, ${d === 1 ? 'primeiro' : num(d)} de ${MES[m - 1]} de ${num(y)}`; };
const said = (l, t) => `<div><small>${l}</small><p class="tm">${pt(t)}${slow(t)}</p>${pron(t)}</div>`;
const pad = n => String(n).padStart(2, '0');
const TOOL = {
  mat: ['قارئ المعادلات', () => `<label class="lbl" for="tf">اكتب معادلة</label><input id="tf" dir="ltr" value="3² + 4² = 25" autocomplete="off"><div class="keys" dir="ltr">${'+ − × ÷ = ² ³ √ π % ( )'.split(' ').map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div>`, () => { const r = formula($('#tf').value); return r ? said('تُقرأ', r) : '<p>اكتب أرقاماً ورموزاً، مثل 12 ÷ 4 = 3 أو x + 2 = 10.</p>'; }],
  num: ['قارئ الأرقام', () => '<label class="lbl" for="tf">اكتب أي رقم</label><input id="tf" dir="ltr" inputmode="decimal" value="1.250.300" autocomplete="off"><p>النقطة للآلاف والفاصلة للكسر، كما في البرازيل.</p>', () => { const v = $('#tf').value.trim(), r = numText(v), n = /^\d{1,4}$/.test(v) ? +v : 0, f = r && fem(r), o = ord(n); return r ? said('العدد', r) + (f !== r && !/vírgula|por cento/.test(r) && !/ilh/.test(r) ? said('مع اسم مؤنث', f) : '') + (o ? said('الترتيب', o + ', ' + o.replace(/o\b/g, 'a')) : '') : '<p>اكتب رقماً حتى 15 خانة، مثل 2027 أو 3,5 أو 20%.</p>'; }],
  hora: ['قارئ الساعة والتاريخ', () => { const d = new Date(); return `<div class="two"><p><label class="lbl" for="tf">الوقت</label><input id="tf" type="time" value="${pad(d.getHours())}:${pad(d.getMinutes())}"></p><p><label class="lbl" for="td">التاريخ</label><input id="td" type="date" value="${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}"></p></div>`; }, () => { const [h, m] = $('#tf').value.split(':').map(Number), d = $('#td').value && dateText($('#td').value), c = $('#tf').value ? clock(h, m) : null; return (c ? said('كلام الناس', c[1]) + said('رسمي (24 ساعة)', c[0]) : '') + (d ? said('التاريخ', d) : ''); }]
};
const toolBox = k => `<section class="tool"><h2>${TOOL[k][0]}</h2>${TOOL[k][1]()}<div class="said" id="ts" aria-live="polite"></div></section>`;
function bindTool(k) {
  const run = () => { $('#ts').innerHTML = TOOL[k][2](); }; $$('.tool input').forEach(i => i.oninput = run);
  $$('.tool .keys button').forEach(b => b.onclick = () => { const i = $('#tf'), a = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, a) + b.dataset.k + i.value.slice(i.selectionEnd ?? a); i.focus(); i.setSelectionRange(a + 1, a + 1); run(); }); run();
}

/* ---------- الصفحات ---------- */
let cat = '';
const find = q => { const f = fold(q).replace(/^ال(?=.{3})/, ''), h = all.filter(w => !cat || w.g.c.id === cat); return f.length < 2 ? [] : [...h.filter(w => w.f.includes(f)), ...h.filter(w => !w.f.includes(f) && w.fx.includes(f))]; };
function hub() {
  main.innerHTML = `<div class="in aca"><h1>أكاديمي</h1><p class="lead">${all.length} مصطلحاً من المدرسة والجامعة والحياة، كل واحد بصوته ومعناه وجملة تستعمله فيها.</p>
  <div class="afind"><label class="lbl" for="af">ابحث بالعربية أو بالبرتغالية</label><input id="af" type="search" placeholder="قسمة أو divisão" autocomplete="off"><label class="lbl" for="ac">القسم</label><select id="ac"><option value="">كل الأقسام</option>${D.map(c => `<option value="${c.id}"${cat === c.id ? ' selected' : ''}>${c.ar}</option>`).join('')}</select></div>
  <div id="ar" aria-live="polite"></div></div>`;
  const draw = () => {
    const q = $('#af').value.trim(), r = find(q), b = $('#ar');
    if (fold(q).length > 1) { b.innerHTML = `<p>${r.length ? `${r.length} نتيجة${r.length > 40 ? '، هذه أول 40' : ''}` : 'لا نتائج. جرّب كلمة أقصر أو اختر «كل الأقسام».'}</p>${cards(r.slice(0, 40), true)}`; return; }
    b.innerHTML = D.filter(c => !cat || c.id === cat).map(c => { const gs = ofCat(c.id), n = gs.reduce((a, g) => a + g.w.length, 0); return `<details class="acc ahub"${cat ? ' open' : ''}><summary>${pic(c.e, 44)}<span>${c.ar}<small lang="pt-BR" dir="ltr">${c.pt}</small></span><i>${S.ac[c.id] != null ? Math.round(S.ac[c.id] * 100) + '%' : n}</i></summary><div class="bd"><p>${fx(c.in)}</p><ul class="list">${gs.map(g => `<li><a href="#/a/${g.id}">${esc(g.ar)}<small>${S.ac[g.id] != null ? Math.round(S.ac[g.id] * 100) + '%' : g.w.length + ' مصطلح'}</small></a></li>`).join('')}</ul><a class="btn sm" href="#/a/${c.id}">افتح القسم كاملاً</a></div></details>`; }).join('');
  };
  $('#af').oninput = draw; $('#ac').onchange = e => { cat = e.target.value; draw(); }; draw();
}
function page(c, g) {
  const gs = g ? [g] : ofCat(c.id), ws = gs.flatMap(x => x.w), id = g ? g.id : c.id, k = D.indexOf(c), sib = ofCat(c.id), i = g ? sib.indexOf(g) : -1, pv = g ? sib[i - 1] && [sib[i - 1].id, sib[i - 1].ar] : D[k - 1] && [D[k - 1].id, D[k - 1].ar], nx = g ? sib[i + 1] && [sib[i + 1].id, sib[i + 1].ar] : D[k + 1] && [D[k + 1].id, D[k + 1].ar];
  const showTool = c.tool || (c.id === 'mat' ? 'mat' : ''), tool = showTool && (!g || !/^(mat-est|num-vezes|hora-dia|hora-per)$/.test(id)) ? showTool : '';
  main.innerHTML = `<div class="in aca"><p class="crumb"><a href="#/a">أكاديمي</a>${g ? ` / <a href="#/a/${c.id}">${c.ar}</a>` : ''}</p><h1>${g ? esc(g.ar) : c.ar}<span class="sub" lang="pt-BR" dir="ltr" style="text-align:right">${c.pt}</span></h1><p class="lead">${fx(g ? g.tip : c.in)}</p>${tool ? toolBox(tool) : ''}
  <div class="afind one"><label class="lbl" for="af">ابحث داخل ${g ? 'هذا الجزء' : 'القسم'}</label><input id="af" type="search" autocomplete="off"></div><div id="ar">${g ? '' : ''}</div><div id="gs">${gs.map((x, n) => `<details class="acc" data-g="${x.id}"${n ? '' : ' open'}><summary>${esc(x.ar)}<small> ${x.w.length}</small></summary><div class="bd">${g ? '' : `<p>${fx(x.tip)}</p>`}<div class="row"><button class="btn line sm" data-all>شغّل كل الكلمات</button></div>${cards(x.w)}</div></details>`).join('')}</div>
  ${quizBox(id)}<nav class="pn" aria-label="التنقل بين الأقسام">${pv ? `<a class="btn line" href="#/a/${pv[0]}">السابق: ${esc(pv[1])}</a>` : '<span></span>'}${nx ? `<a class="btn line" href="#/a/${nx[0]}">التالي: ${esc(nx[1])}</a>` : ''}</nav></div>`;
  $('#af').oninput = e => { const f = fold(e.target.value).replace(/^ال(?=.{3})/, ''), on = f.length > 1, r = on ? ws.filter(w => w.f.includes(f) || w.fx.includes(f)) : []; $('#gs').hidden = on; $('#ar').innerHTML = on ? r.length ? cards(r) : '<p>لا نتائج هنا. ابحث من صفحة <a href="#/a">أكاديمي</a>.</p>' : ''; };
  $$('[data-all]').forEach(b => b.onclick = () => { if (b.dataset.on) { stop(); return; } b.dataset.on = 1; b.textContent = 'أوقف'; speakAll($$('.tm .pt', b.closest('.bd'))).then(() => { b.dataset.on = ''; b.textContent = 'شغّل كل الكلمات'; }); });
  if (tool) bindTool(tool); bindQuiz(id, ws);
}
window.Sections.a = id => { const c = D.find(x => x.id === id), g = groups.find(x => x.id === id); c ? page(c) : g ? page(g.c, g) : hub(); };
window.Academic = { groups, all, find: q => { const k = cat; cat = ''; const r = find(q); cat = k; return r; }, cards, num, numText, formula, clock, dateText };
})();
