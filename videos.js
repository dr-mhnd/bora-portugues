// مقاطع فيديو: مكتبة حلقات كرتون، مشغّل بترجمة مزدوجة، أستاذ يوقف المشهد ويشرح، وتمثيل دور.
// الحلقات المكتوبة في data/videos*.js. وكل محادثة موجودة في الموقع تصير حلقة وحدها (auto).
(() => {
const { $, $$, S, save, esc, fm, fx, pt, pron, main, quiz, toast, speak, stop, fold, strict, lessons, byId, windex, plain, hyLine, mixBtn, listen, voices, translateChunk, table } = window.Core;
const Art = window.VideoArt, Cast = window.Cast, Roles = window.CastRoles, LV = ['A1', 'A2', 'B1', 'B2'];
S.vd ||= {}; S.vo = Object.assign({ pt: 1, pr: 1, ar: 1, tch: 1 }, S.vo); S.vf ||= { lv: '', tag: '' };

/* ---------- الحلقات ---------- */
// مشهد نص كل درس بالترتيب: c مقهى f سوق a مطار o مكتب s بيت r شارع l محل m عيادة h فندق e صف p حديقة b أصدقاء في المقهى g حفلة t مكالمة v معاملات
const SCN = { 'a1-1': 'hgmcfrrscp', 'a1-2': 'rbovge', 'a1-3': 'ocrsst', 'a1-4': 'blbbprt', 'a1-5': 'svsscsc', 'a1-6': 'sbbsmss', 'a1-7': 'sbbasb', 'a1-8': 'rerett', 'a1-9': 'lrbff', 'a1-10': 'bebbe', 'a2-1': 'bpsst', 'a2-2': 'ssvbs', 'a2-3': 'gopbt', 'a2-4': 'shbob', 'a2-5': 'bgesb', 'a2-6': 'ptmmbo', 'a2-7': 'athph', 'a2-8': 'sssss', 'a2-9': 'ebbte', 'b1-1': 'sbsst', 'b1-2': 'bpmrb', 'b1-3': 'asmbb', 'b1-4': 'bresv', 'b1-5': 'scsvo', 'b1-6': 'brseb', 'b1-7': 'boooo', 'b1-8': 'bsssc', 'b1-9': 'sbtee', 'b2-1': 'bpssbp', 'b2-2': 'srbbo', 'b2-3': 'eets', 'b2-4': 'bessc', 'b2-5': 'cbgbe', 'b2-6': 'btooo', 'b2-7': 'sbbg', 'b2-8': 'beebeb', 'b2-9': 'boog' };
const KEY = { c: ['cafe', 'أكل وشرب'], f: ['feira', 'تسوّق'], a: ['aeroporto', 'سفر'], o: ['escritorio', 'في العمل'], s: ['sala', 'في البيت'], r: ['rua', 'في الشارع'], l: ['loja', 'تسوّق'], m: ['clinica', 'صحة'], h: ['hotel', 'سفر'], e: ['escola', 'في الدراسة'], p: ['parque', 'مع الأصدقاء'], b: ['cafe', 'مع الأصدقاء'], g: ['sala', 'مع الأصدقاء'], t: ['fone', 'مكالمات'], v: ['escritorio', 'خدمات'] };
const TK = { padaria: 'c', uber: 'r', restaurante: 'c', medico: 'm', vizinho: 'r', loja: 'l', telefone: 't', hotel: 'h', convite: 'b', tempo: 'p', entrevista: 'o', perdido: 'r' }, CK = { Porteiro: 'r', Garçom: 'c', Vendedora: 'l', Moça: 'r', Recepção: 'h', Senhor: 'r', Senhora: 'r', Médica: 'm' };
const unitOf = tok => Object.keys(window.Path).find(u => window.Path[u][2].split(' ').includes(tok)) || 'a1-1', level = u => u.slice(0, 2).toUpperCase();
const auto = (id, lv, k, t, pt, x, les) => ({ id, lv, scene: KEY[k][0], tag: KEY[k][1], t, pt, auto: 1, les, l: x.map(([w, p, a]) => ({ w, p, a })) });
const ALL = [...window.videosData,
  ...window.Talks.map(t => auto('t-' + t.id, level(unitOf('t:' + t.id)), TK[t.id], t.t, t.pt || t.x[0][1], t.x)),
  ...window.Classes.map((c, i) => { const w = c.x.map(r => r[0]).find(n => CK[n]); return auto('k-' + (i + 1), level(unitOf('k:' + (i + 1))), w ? CK[w] : i % 2 ? 'p' : 'b', c.t, c.x[0][1], c.x); }),
  ...lessons.filter(l => !l.quick && new Set(l.x[1].map(r => r[0])).size > 1).map(l => { const n = +l.id.split('-')[2]; return auto('l-' + l.id, l.u.lv.name, SCN[l.u.id]?.[n - 1] || 'b', l.x[0], l.s, l.x[1], l); })];
const get = id => ALL.find(v => v.id === id), secs = v => Math.round(v.l.reduce((a, x) => a + x.p.split(' ').length * .45 + 1.300, 0)), dur = v => { const s = secs(v); return `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; };
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const SKIN = ['#edc09c', '#c98d62', '#8a5a3c', '#f0c4a4', '#a86f48'], HAIR = ['#2a1d18', '#6b3a1e', '#1c1411', '#9a5a2a'], SH = ['#3d7ec2', '#8d4f9f', '#1f8a8a', '#c2476b', '#5a8f3c', '#b86a2a'];
// أي متكلم في الحلقة: اسمه وشكله وصوته. الأدوار بلا شخصية ثابتة تأخذ شكلاً ثابتاً من اسمها
function who(v, w) {
  const n = v.cast?.[w]?.n || w, c = Cast[n]; if (c) return { n, ...c };
  const [sex, ar] = Roles[n] || ['f', n], h = hash(n), old = /^Vó|^Dona|^Madame|^Senhora?$|^Todos/.test(n);
  return { n, ar, sex, pitch: sex === 'm' ? .88 : 1.080, look: { skin: SKIN[h % 5], hair: old ? '#cfcac4' : HAIR[h % 4], style: (sex === 'm' ? ['short', 'curly', 'spiky'] : ['bun', 'long', 'bob', 'curly'])[h % (sex === 'm' ? 3 : 4)], shirt: SH[h % 6], glasses: h % 3 === 0 ? 1 : 0 } };
}
const names = v => [...new Set(v.l.map(x => x.w))];
// على المسرح مكانان: من يدخل يأخذ مكان من لم يتكلم قبله مباشرة
function seats(v) { const on = names(v).filter(n => n !== 'Todos').slice(0, 2); let last = ''; return v.l.map(x => { if (x.w !== 'Todos' && !on.includes(x.w)) on[on[0] === last ? 1 : 0] = x.w; if (x.w !== 'Todos') last = x.w; return [...on]; }); }

/* ---------- شرح آلي: كلمات السطر وأفعاله ودمجه ---------- */
const DIC = new Map(), key = s => strict(s).replace(/^(o|a|os|as|um|uma) (?=.)/, '');
for (const c of window.Pictures) for (const w of c.w) if (!DIC.has(key(w.p))) DIC.set(key(w.p), w.a);
for (const o of windex.values()) { const k = key(o.w[0].split('|')[0]), a = plain(o.w[2]).split(/[.؛:]/)[0].trim(); if (!DIC.has(k) && a.length < 50 && k.split(' ').length < 5) DIC.set(k, a); }
Object.entries({ o: 'الـ (مذكر)', a: 'الـ (مؤنث)', os: 'الـ (جمع مذكر)', as: 'الـ (جمع مؤنث)', um: 'واحد / أداة نكرة', uma: 'واحدة / أداة نكرة', e: 'و', de: 'من / حرف الإضافة', em: 'في', que: 'الذي / أن / ما', não: 'لا', com: 'مع', para: 'إلى / لأجل', por: 'عبر / بسبب', se: 'إذا / نفسه', mas: 'لكن', você: 'أنت', eu: 'أنا', ele: 'هو', ela: 'هي', é: 'يكون (ser)', ou: 'أو', já: 'قد / الآن', só: 'فقط', muito: 'جداً / كثير', mais: 'أكثر', como: 'كيف / مثل', isso: 'هذا / ذلك', aqui: 'هنا', bem: 'جيداً', me: 'ـني / لي', te: 'ـك / لك', lhe: 'له / لك', quando: 'متى / عندما', também: 'أيضاً', então: 'إذن', ainda: 'ما زال / بعد', tudo: 'كل شيء', nada: 'لا شيء', meu: 'ـي (لي، مذكر)', minha: 'ـي (لي، مؤنث)', seu: 'ـك / ـه (مذكر)', sua: 'ـك / ـه (مؤنث)' }).forEach(([k, a]) => DIC.set(k, a));
const CT = { no: 'em + o', na: 'em + a', nos: 'em + os', nas: 'em + as', do: 'de + o', da: 'de + a', dos: 'de + os', das: 'de + as', ao: 'a + o', aos: 'a + os', à: 'a + a', às: 'a + as', pelo: 'por + o', pela: 'por + a', dele: 'de + ele', dela: 'de + ela', deles: 'de + eles', delas: 'de + elas', num: 'em + um', numa: 'em + uma', neste: 'em + este', nesta: 'em + esta', nesse: 'em + esse', nessa: 'em + essa', deste: 'de + este', desta: 'de + esta', desse: 'de + esse', dessa: 'de + essa', nisso: 'em + isso', disso: 'de + isso', daqui: 'de + aqui', dali: 'de + ali', naquele: 'em + aquele', naquela: 'em + aquela' };
const VF = new Map();
for (const v of window.Verbs.all) {
  const put = (f, t) => { const a = VF.get(f) || VF.set(f, []).get(f); if (!a.some(x => x.v === v && x.t === t)) a.push({ v, t }); };
  put(v.inf, 'المصدر'); window.Verbs.T.forEach(([k, n]) => k !== 'ip' && v.c[k].forEach(f => f !== v.inf && put(f, n))); put(v.ger, 'الحدث المستمر (ndo)'); put(v.pp, 'اسم المفعول');
}
const SKIPV = new Set('como para partir ser ver era cor conta visto posto trabalho jogo gosto espera ajuda liga vendo ida fora sido'.split(' '));
const toks = s => s.match(window.Pron.RE) || [];
function verbs(p) {
  const w = toks(p).map(x => x.toLowerCase()), out = [];
  w.forEach((x, i) => { const a = VF.get(x); if (!a || (SKIPV.has(x) && w[i - 1] !== 'eu' && !/^(ser|ver|era|sido|posto)$/.test(x)) || /^(o|a|um|uma|meu|minha|do|da|no|na|de)$/.test(w[i - 1] || '') && SKIPV.has(x)) return; const vs = [...new Set(a.map(y => y.v))].slice(0, 2); if (!out.some(o => o[0] === x)) out.push([x, vs.map(v => `[[${v.inf}]] ${v.ar}: ${[...new Set(a.filter(y => y.v === v).map(y => y.t))].slice(0, 2).join(' أو ')}`).join('. وقد تكون من ')]); });
  return out;
}
function mean(w) {
  const k = strict(w), v = VF.get(k), d = DIC.get(k) || DIC.get(key(w)); if (d) return d;
  if (CT[k]) return CT[k]; if (v) return `${v[0].v.ar} (${v[0].v.inf}، ${v[0].t})`;
  for (const s of [k.replace(/s$/, ''), k.replace(/a(s?)$/, 'o'), k.replace(/ões$/, 'ão'), k.replace(/(z|r)es$/, '$1')]) if (s !== k && DIC.has(s)) return DIC.get(s);
  return '';
}
function vocab(p) { // أطول عبارة أولاً
  const w = toks(p), out = []; for (let i = 0; i < w.length;) { let n = Math.min(4, w.length - i), f = ''; for (; n > 0; n--) { const s = w.slice(i, i + n).join(' '), k = strict(s), d = DIC.get(k); if (d && (n > 1 || k.length > 3 && !VF.has(k) && !CT[k])) { f = [s, d]; break; } } if (f) { if (!out.some(o => strict(o[0]) === strict(f[0]))) out.push(f); i += n; } else i++; } return out.slice(0, 6);
}
function teach(v, i) {
  const x = v.l[i], t = x.t, sp = who(v, x.w), head = `<h3>الأستاذ يشرح: <span class="tq">${pt(x.p)}</span></h3><p class="tar">${esc(x.a)}</p>`;
  if (t) return `${head}${hyLine(t.h, v.lv === 'A1')}<div class="bd"><p><b>لماذا؟</b> ${fx(t.why)}</p>${t.f ? `<p><b>بالرسمي:</b> ${pt(t.f[0])} ${esc(t.f[1])}</p>` : ''}<p><b>${t.f ? 'في الشارع' : 'بكلام الشارع'}:</b> ${pt(t.s[0])} ${esc(t.s[1])}</p><p><b>القاعدة:</b> ${fx(t.g)}</p>${t.c ? `<p><b>من ثقافتهم:</b> ${fx(t.c)}</p>` : ''}${mixBtn}</div>`;
  const vs = verbs(x.p), ws0 = vocab(x.p), ws = ws0.length || vs.length ? ws0 : [...new Set(toks(x.p))].map(y => [y, mean(y)]).filter(y => y[1]).slice(0, 6), cs = [...new Set(toks(x.p).map(y => y.toLowerCase()))].filter(y => CT[y]), nm = fold(x.p), fs = (v.les?.f || []).filter(r => [r[0], r[1]].some(z => { const k = fold(z); return k.length > 4 && (nm.includes(k) || k.includes(nm)); })).slice(0, 2), R = s => `<ul>${s.join('')}</ul>`;
  return `${head}<div class="bd">${ws.length ? `<p><b>كلمات السطر</b></p>${R(ws.map(([a, b]) => `<li>${pt(a)} ${esc(b)}</li>`))}` : ''}${vs.length ? `<p><b>الأفعال</b></p>${R(vs.map(([a, b]) => `<li>${pt(a)} من ${fx(b)}</li>`))}` : ''}${cs.length ? `<p><b>كلمتان في كلمة:</b> ${cs.map(y => fx(`[[${y}]] = ${CT[y]}`)).join('، ')}</p>` : ''}${fs.map(r => `<p><b>رسمي وشارع:</b> ${pt(r[0])} ${pt(r[1])} ${esc(plain(r[3]))}</p>`).join('')}${/\?$/.test(x.p) ? '<p><b>النغمة:</b> هذا سؤال. إن لم تبدأ الجملة بكلمة سؤال فارفع صوتك في آخرها.</p>' : ''}${v.les?.note && i === v.l.length - 1 ? `<p class="note">${fx(v.les.note)}</p>` : ''}<p class="fine">المتكلم: ${esc(sp.ar)}. هذا تحليل آلي للسطر${v.les ? `، والشرح الكامل في درس <a href="#/l/${v.les.id}">${esc(v.les.t)}</a>` : ''}.</p></div>`;
}
// أسئلة الفهم للحلقات الآلية: ثابتة لكل حلقة حتى تُحفظ إجاباتك
function questions(v) {
  if (v.q) return v.q;
  let s = hash(v.id); const rnd = n => (s = (s * 1103515245 + 12345) >>> 0) % n, L = v.l.filter((x, i, a) => a.findIndex(y => y.p === x.p) === i), shuf = a => a.map(x => [rnd(9973), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const good = L.filter(x => x.p.length > 9 && x.p.length < 90), a = good[rnd(good.length)] || L[0], sib = (x, f) => shuf([...new Set([...L, ...get('t-padaria').l, ...get('t-tempo').l].filter(y => f(y) !== f(x)).map(f))].slice(0, Math.max(4, L.length - 1))).slice(0, 2);
  const i = rnd(v.l.length - 1), ns = names(v).filter(n => n !== 'Todos'), b = shuf(good.filter(x => x !== a && x.w !== 'Todos'))[0] || L[L.length - 1], q = [{ q: `ماذا تعني: [[${a.p}]]`, o: [a.a, ...sib(a, y => y.a)], e: `المتكلم: ${who(v, a.w).ar}.` }];
  q.push({ q: `بعد الجملة [[${v.l[i].p}]] ماذا كان الرد؟`, o: [v.l[i + 1].p, ...sib(v.l[i + 1], y => y.p).filter(z => z !== v.l[i].p)], e: `المعنى: ${v.l[i + 1].a}` });
  q.push(ns.length > 1 && b.w !== 'Todos' ? { q: `من قال: [[${b.p}]]`, o: [who(v, b.w).ar, ...shuf(ns.filter(n => who(v, n).ar !== who(v, b.w).ar)).slice(0, 2).map(n => who(v, n).ar)], e: `المعنى: ${b.a}` } : { q: `كيف تقول: «${b.a}»؟`, o: [b.p, ...sib(b, y => y.p)], e: '' });
  return q;
}

/* ---------- المكتبة ---------- */
const stat = v => { const d = S.vd[v.id]; return !d ? '' : d.q >= .6 && d.w ? 'مكتملة ✓' : d.w ? 'شاهدتها' : 'بدأتها'; };
const card = v => { const [a, b] = names(v).filter(n => n !== 'Todos'), st = stat(v); return `<a class="vcard" href="#/w/${v.id}"><span class="thumb">${Art.svg(v.scene, who(v, a).look, b && who(v, b).look)}<i class="lvb">${v.lv}</i><i class="du">${dur(v)}</i>${st ? `<i class="sts">${st}</i>` : ''}</span><b>${esc(v.t)}</b><span lang="pt-BR" dir="ltr">${esc(v.pt)}</span><small>${v.tag}${v.auto ? '' : ' · شرح الأستاذ مكتوب'}</small></a>`; };
let more = 1;
function library() {
  const F = S.vf, tags = [...new Set(ALL.map(v => v.tag))], f = fold(F.q || ''), list = ALL.filter(v => (!F.lv || v.lv === F.lv) && (!F.tag || v.tag === F.tag) && (!f || fold(v.t + ' ' + v.pt).includes(f))).map((v, i) => [LV.indexOf(v.lv) * 1e4 + (v.auto ? 1e3 : 0) + i, v]).sort((a, b) => a[0] - b[0]).map(x => x[1]), ok = ALL.filter(v => S.vd[v.id]?.w).length, n = 24 * more;
  const ch = (k, x, t) => `<button type="button" data-f="${k}" data-x="${esc(x)}" aria-pressed="${(F[k] || '') === x}">${t}</button>`;
  main.innerHTML = `<div class="in vin"><h1>مقاطع فيديو</h1><p class="lead">شاهد المشهد، اسأل الأستاذ عن أي جملة، ثم خذ دوراً وتكلّم.</p><p>${ALL.length} حلقة من A1 إلى B2. شاهدت منها ${ok}. وعندنا أيضاً <a href="#/w/real">${window.RealTalks.length} فيديو من يوتيوب</a>: مقابلات في الشارع وحوارات.</p>
  <div class="tabs wrap" role="group" aria-label="المستوى">${ch('lv', '', 'كل المستويات')}${LV.map(l => ch('lv', l, `<bdi>${l}</bdi> (${ALL.filter(v => v.lv === l).length})`)).join('')}</div>
  <div class="tabs wrap tgs" role="group" aria-label="الموضوع">${ch('tag', '', 'كل المواضيع')}${tags.map(t => ch('tag', t, t)).join('')}</div>
  <label class="lbl" for="vq">ابحث في الحلقات</label><input id="vq" type="search" value="${esc(F.q || '')}" placeholder="مثال: مطعم، aeroporto" autocomplete="off">
  <p role="status" class="vn">${list.length ? `${list.length} حلقة` : 'لا توجد حلقة بهذا الاختيار. غيّر الموضوع أو المستوى.'}</p><div class="vgrid">${list.slice(0, n).map(card).join('')}</div>${list.length > n ? `<div class="row vmore"><button class="btn line" id="vm">أظهر المزيد (${list.length - n})</button></div>` : ''}</div>`;
  $$('[data-f]').forEach(b => b.onclick = () => { F[b.dataset.f] = b.dataset.x; more = 1; save(); library(); $(`[data-f="${b.dataset.f}"][data-x="${CSS.escape(b.dataset.x)}"]`).focus({ preventScroll: true }); });
  $('#vq').oninput = e => { F.q = e.target.value; more = 1; library(); const q = $('#vq'); q.focus({ preventScroll: true }); q.setSelectionRange(q.value.length, q.value.length); };
  if ($('#vm')) $('#vm').onclick = () => { more++; library(); };
}
function real() {
  main.innerHTML = `<div class="in"><p class="crumb"><a href="#/w">مقاطع فيديو</a></p><h1>فيديوهات من يوتيوب</h1><p class="lead">بعد الكرتون، شاهد مقابلات في الشارع وحوارات ودروساً في المواضيع نفسها.</p><p>شغّل الترجمة البرتغالية من زر CC داخل المشغّل. المستوى تقديري، فلا تقلق إن فاتك نصف الكلام.</p>${LV.map(l => `<section class="blk"><h2><bdi>${l}</bdi></h2><div class="vcs">${window.RealTalks.filter(v => v.lv === l).map(v => window.Core.video(v).replace('قبل أن تشغّل، اسمع هذه الكلمات ثم اصطدها:', 'كلمات تجهّزك للموضوع:')).join('')}</div></section>`).join('')}<p class="fine">الفيديوهات ملك لأصحابها وتبقى على يوتيوب، ولا تُحمّل إلا عندما تضغط التشغيل.</p></div>`;
}

/* ---------- الصوت ---------- */
const FEM = /female|feminin|francisca|maria|luciana|thalita|let[ií]cia|leila|manuela|yara|brenda|elza|giovanna|camila|vit[oó]ria|fernanda|raquel|google/i, MAL = /\bmale|masculin|antonio|ant[ôo]nio|daniel|felipe|donato|f[áa]bio|humberto|j[úu]lio|nicolau|val[ée]rio|ricardo/i;
function voiceOf(c) {
  const vs = voices('pt-BR'), want = c.sex === 'm' ? v => MAL.test(v.name) && !FEM.test(v.name) : v => FEM.test(v.name), ok = vs.filter(want), best = ok.filter(v => /natural|online|google/i.test(v.name)), pool = best.length ? best : ok;
  return pool.length ? { voice: pool[hash(c.n) % pool.length], pitch: c.pitch } : { pitch: c.sex === 'm' ? c.pitch * .72 : c.sex === 'k' ? 1.600 : vs.length && vs.every(v => MAL.test(v.name) && !FEM.test(v.name)) ? 1.450 : c.pitch };
}

/* ---------- المشغّل ---------- */
let kill = () => {}, warned = false;
addEventListener('hashchange', () => kill());
const IC = { play: 'M8 5l11 7-11 7z', pause: 'M8 5v14M16 5v14', back: 'M6 5v14M19 5l-9 7 9 7z', fwd: 'M18 5v14M5 5l9 7-9 7z', rep: 'M4 12a8 8 0 1 0 3-6.200M4 4v5h5' }, ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
const CAPW = s => s.split(/(\s+)/).map(w => /\S/.test(w) ? `<button type="button" class="vw" data-say="${esc(w.replace(/[.,!?;:"“”…]/g, ''))}"><span>${esc(w)}</span></button>` : w).join('');
function player(v) {
  const n = v.l.length, D = S.vd[v.id] ||= { i: 0 }, seat = seats(v), YT = v.video?.yt, MP = v.video?.src, O = S.vo, near = ALL.filter(x => x.lv === v.lv && !!x.auto === !!v.auto), nx = near[(near.indexOf(v) + 1) % near.length], ns = names(v).filter(x => x !== 'Todos');
  let i = Math.min(D.i || 0, n - 1), run = 0, on = false, heard = false, asked = -1, role = '', hide = 0, shown = '', media = null;
  if (D.i >= n) i = 0;
  main.innerHTML = `<div class="in vin"><p class="crumb"><a href="#/w">مقاطع فيديو</a> / <bdi>${v.lv}</bdi> · ${v.tag}</p><h1>${esc(v.t)}<span class="sub" lang="pt-BR" dir="ltr" style="text-align:right">${esc(v.pt)}</span></h1>${v.in ? `<p class="lead">${esc(v.in)}</p>` : ''}
  <div class="vp"><div class="vmain"><div class="stage${YT ? ' below' : ''}" id="st"><div class="scr" dir="ltr">${YT ? '<div id="ytb"></div>' : MP ? `<video id="mp" playsinline preload="metadata" src="${esc(MP)}"></video>` : '<div id="art"></div><span class="bub" id="bub" hidden></span><span class="nm" id="nm" hidden></span>'}${YT ? '' : `<button type="button" class="bigp" id="bp" aria-label="شغّل الحلقة">${ic('play')}</button>`}</div><div class="cap" id="cap"></div></div>
  <div class="seg" dir="ltr" id="seg">${v.l.map((x, k) => `<button type="button" data-k="${k}" aria-label="السطر ${k + 1}"><i></i></button>`).join('')}</div>
  <div class="ctl"><div class="cg" dir="ltr"><button type="button" class="ic" id="pv" aria-label="السطر السابق">${ic('back')}</button><button type="button" class="ic pp" id="pl" aria-label="تشغيل">${ic('play')}</button><button type="button" class="ic" id="nxl" aria-label="السطر التالي">${ic('fwd')}</button><button type="button" class="ic" id="rp" aria-label="أعد السطر">${ic('rep')}</button><button type="button" class="chip" id="vr" aria-label="سرعة الصوت"></button></div>
  <div class="cg" role="group" aria-label="الترجمة على الشاشة">${[['pt', 'البرتغالية'], ['pr', 'النطق'], ['ar', 'العربية']].map(([k, t]) => `<button type="button" class="chip" data-o="${k}" aria-pressed="${!!O[k]}">${t}</button>`).join('')}</div><button type="button" class="chip tch" data-o="tch" aria-pressed="${!!O.tch}">شرح الأستاذ</button></div>
  <div class="row vask"><button class="btn gold" id="ask1">اسأل الأستاذ عن هذه الجملة</button><button class="btn line" id="rl">احفظ وكرّر مع الأستاذ</button></div><div id="tc" aria-live="polite"></div></div>
  <section class="trs" aria-label="نص الحلقة"><h2>النص</h2><p>اضغط أي سطر ليقفز الفيديو إليه.</p><div id="tl">${v.l.map((x, k) => `<button type="button" class="tl" data-k="${k}"><b>${esc(who(v, x.w).ar)}${x.key ? ' <i title="يتوقف عندها الأستاذ">✦</i>' : ''}</b><span class="tp" lang="pt-BR" dir="ltr">${esc(x.p)}</span>${pron(x.p)}<span class="ta">${esc(x.a)}</span></button>`).join('')}</div></section></div>
  <section class="blk" id="vqz"><h2>هل فهمت الحلقة؟</h2><p>ثلاثة أسئلة قصيرة عما حدث.</p><div id="quiz"></div></section>
  <nav class="pn" aria-label="الحلقات"><a class="btn line" href="#/w">كل الحلقات</a>${v.les ? `<a class="btn line" href="#/l/${v.les.id}">درس هذه المحادثة</a>` : ''}<a class="btn" href="#/w/${nx.id}">الحلقة التالية: ${esc(nx.t)}</a></nav></div>`;
  const st = $('#st'), cap = $('#cap'), tc = $('#tc'), alive = () => st.isConnected;
  quiz({ q: questions(v) }, r => { D.q = Math.max(D.q || 0, r); save(); }, 'w:' + v.id);

  /* رسم اللحظة الحالية */
  function paint() {
    const x = v.l[i], s = seat[i];
    if (!YT && !MP) {
      const k = s.join(); if (k !== shown) { shown = k; $('#art').innerHTML = Art.svg(v.scene, who(v, s[0]).look, s[1] && who(v, s[1]).look); }
      const me = s.indexOf(x.w); st.dataset.at = me < 0 ? '' : me; $('#nm').hidden = false; $('#nm').textContent = who(v, x.w).ar; $('#nm').dataset.s = me;
      const e = x.e || (/\?$/.test(x.p) ? '❓' : /!$/.test(x.p) ? '❗' : '💬'); $('#bub').textContent = e; $('#bub').dataset.s = me; $('#bub').hidden = false;
    }
    const mine = role === x.w, txt = !mine || hide === 0 ? CAPW(x.p) : hide === 1 ? esc(x.p.replace(new RegExp(window.Pron.RE.source, 'g'), w => w[0] + '·'.repeat(Math.max(0, w.length - 1)))) : '· · ·';
    cap.innerHTML = `<p class="cp" lang="pt-BR" dir="ltr"${O.pt || mine ? '' : ' hidden'}>${txt}</p>${O.pr && (!mine || !hide) ? `<p class="cr">${fm(window.Pron.text(x.p))}</p>` : ''}${O.ar || mine ? `<p class="ca">${esc(x.a)}</p>` : ''}<p class="cw" role="status"></p>`;
    $$('#seg button').forEach((b, k) => { b.classList.toggle('ok', k < i); b.classList.toggle('now', k === i); });
    $$('.tl').forEach((b, k) => b.setAttribute('aria-current', k === i)); const cur = $$('.tl')[i], box = $('#tl'); if (box.scrollHeight > box.clientHeight + 4) box.scrollTop = cur.offsetTop - box.offsetTop - box.clientHeight / 3;
    st.classList.toggle('mine', mine);
  }
  const btn = () => { $('#pl').innerHTML = ic(on ? 'pause' : 'play'); $('#pl').setAttribute('aria-label', on ? 'إيقاف مؤقت' : 'تشغيل'); if ($('#bp')) $('#bp').hidden = on || !!role || heard || i > 0; $('#vr').textContent = S.rate === 1 ? '1.0x' : '0.75x'; $('#rl').textContent = role ? 'خروج من التمثيل' : 'احفظ وكرّر مع الأستاذ'; };
  const wait = ms => new Promise(r => setTimeout(r, ms)), talk = o => st.classList.toggle('talk', o);
  const light = at => { let k = 0; $$('.vw', cap).forEach(b => { const w = b.textContent.length, a = v.l[i].p.indexOf(b.textContent, k); k = a + w; b.classList.toggle('hl', at >= a && at < a + w + 1); }); };
  function pause() { run++; if (on || st.classList.contains('talk')) stop(); on = false; talk(false); media?.pause(); btn(); }
  // ينطق السطر ويرجع: ok انتهى، cut قوطع
  async function say(id) {
    const x = v.l[i], c = who(v, x.w); if (media) return media.line(x, id);
    talk(true); let err = '', timer, mute = false; const words = x.p.split(/\s+/), max = words.length * 1100 / S.rate + 5000;
    const r = await Promise.race([speak(x.p, null, 'pt-BR', S.rate, { ...voiceOf(c), quiet: warned, word: at => { if (id === run) light(at); }, err: e => { err = e; } }), new Promise(z => { timer = setTimeout(() => z('late'), max); })]); clearTimeout(timer);
    if (id !== run) return 'cut'; if (r === 'late') { stop(); mute = true; } else if (!r) { if (/interrupt|cancel/.test(err)) { pause(); return 'cut'; } mute = true; }
    if (mute && r !== 'late') { warned = true; let at = 0; for (const w of words) { if (id !== run || !alive()) return 'cut'; light(at); at += w.length + 1; await wait((170 + w.length * 45) / S.rate); } } // بلا صوت: المشهد يكمل والترجمة تمشي
    if (id !== run) return 'cut'; talk(false); light(-9); return 'ok';
  }
  async function go() {
    if (media && !await media.ready()) return; const id = ++run; on = true; tc.innerHTML = ''; btn(); st.scrollIntoView({ block: innerWidth <= 760 ? 'start' : 'nearest', behavior: 'instant' });
    if (heard) { heard = false; if (i < n - 1) i++; else i = 0; }
    while (alive() && id === run) {
      paint(); D.i = i; save(); btn();
      if (role && v.l[i].w === role) { on = false; btn(); return turn(); }
      if (await say(id) !== 'ok') return; heard = true;
      if (O.tch && !role && v.l[i].key && asked !== i) { asked = i; on = false; media?.pause(); btn(); return ask(true); }
      await wait(role ? 350 : 420); if (id !== run || !alive()) return;
      if (i === n - 1) return end(); i++; heard = false;
    }
  }
  const jump = (k, play) => { const was = on; pause(); i = Math.max(0, Math.min(n - 1, k)); heard = false; asked = -1; D.i = i; save(); tc.innerHTML = ''; if (play || was) go(); else { paint(); btn(); } };
  async function one() { pause(); tc.innerHTML = ''; if (media && !await media.ready()) return; const id = ++run; on = true; btn(); paint(); if (await say(id) === 'ok') { heard = true; on = false; media?.pause(); btn(); } }

  /* الأستاذ */
  const show = h => { // على الهاتف يبقى المشهد ثابتاً في الأعلى، فتنزل البطاقة تحته
    tc.innerHTML = h; const fix = getComputedStyle(st).position === 'sticky', top = 74 + (fix ? st.offsetHeight : 0), b = tc.getBoundingClientRect(); tc.style.scrollMarginTop = top + 'px';
    if (b.top > innerHeight - 160 || b.top < top - 4) tc.scrollIntoView({ block: fix ? 'start' : 'nearest', behavior: 'instant' });
  };
  function ask(self) {
    pause(); show(`<div class="tcard">${window.Core.pic('👨‍🏫', 64)}<div>${teach(v, i)}<div class="row"><button class="btn" id="tcgo">${self || on ? 'كمّل الحلقة' : 'شغّل الحلقة'}</button><button class="btn line" id="tcre">أعد السطر</button><button class="btn line" id="tcx">أغلق الشرح</button></div></div></div>`);
    $('#tcgo').onclick = go; $('#tcre').onclick = () => one(); $('#tcx').onclick = () => { tc.innerHTML = ''; };
  }
  function end() {
    media?.pause(); on = false; heard = true; D.w = 1; D.i = n; save(); btn();
    if (role) { D.r = 1; save(); const lv = hide; show(`<div class="tcard">${window.Core.pic('🏆', 64)}<div><h3>مثّلت الدور كاملاً!</h3><p>${lv < 2 ? 'أعده الآن بمساعدة أقل، ثم أجب عن الأسئلة الثلاثة.' : 'قلته من ذاكرتك. جرّب الدور الآخر، أو أجب عن الأسئلة.'}</p><div class="row">${lv < 2 ? `<button class="btn" id="hd1">${lv ? 'الآن من الذاكرة' : 'الآن بالأحرف الأولى فقط'}</button>` : ''}<button class="btn line" id="toq">أسئلة الحلقة</button></div></div></div>`); if ($('#hd1')) $('#hd1').onclick = () => begin(role, lv + 1); }
    else { show(`<div class="tcard">${window.Core.pic('🎬', 64)}<div><h3>انتهت الحلقة</h3><p>الآن خذ دوراً وتكلّم، ثم أجب عن ثلاثة أسئلة.</p><div class="row"><button class="btn" id="tor">احفظ وكرّر مع الأستاذ</button><button class="btn line" id="toq">أسئلة الحلقة</button><button class="btn line" id="ag">شاهدها من جديد</button></div></div></div>`); $('#tor').onclick = pick; $('#ag').onclick = () => jump(0, true); }
    $('#toq').onclick = () => $('#vqz').scrollIntoView({ behavior: 'instant' });
  }

  /* احفظ وكرّر: الموقع يقول دوراً وأنت تقول الآخر */
  function pick() {
    pause(); show(`<div class="tcard">${window.Core.pic('🎭', 64)}<div><h3>أي دور تأخذ؟</h3><p>أسكت صوت شخصيتك، وعندما يأتي دورك تقوله أنت. نعيد المشهد ثلاث مرات: مع النص، ثم بالأحرف الأولى، ثم من الذاكرة.</p><div class="row">${ns.map((w, k) => `<button class="btn${k === 1 || ns.length === 1 ? '' : ' line'}" data-w="${esc(w)}">${esc(who(v, w).ar)}</button>`).join('')}</div></div></div>`);
    $$('[data-w]', tc).forEach(b => b.onclick = () => begin(b.dataset.w, 0));
  }
  function begin(w, h) { role = w; hide = h; i = 0; heard = false; tc.innerHTML = ''; go(); }
  function turn() {
    const x = v.l[i], k = i; paint();
    show(`<div class="tcard rd"><div><h3>دورك: قلها بالبرتغالية</h3><p class="tar">${esc(x.a)}</p><div data-h></div><div class="row"><button class="btn" id="tn1">قلتها، التالي</button><button class="btn line" data-want="${esc(x.p)}">افحص نطقي</button><button class="btn line" id="tn2">اسمعها</button></div><div class="res" role="status"></div></div></div>`);
    $('#tn1').onclick = () => { if (i !== k) return; if (i === n - 1) return end(); i++; heard = false; go(); };
    $('#tn2').onclick = () => { $('[data-h]', tc).innerHTML = pt(x.p) + pron(x.p); speak(x.p, $('[data-h] .pt', tc), 'pt-BR', S.rate); };
    $('[data-want]', tc).onclick = e => listen(e.target);
  }

  /* فيديو حقيقي بالترجمة نفسها: at = [بداية, نهاية] بالثواني لكل سطر */
  if (MP) { const m = $('#mp'); media = eng({ ready: async () => true, at: () => m.currentTime, seek: s => { m.currentTime = s; }, play: () => m.play().catch(() => { toast('تعذّر تشغيل الفيديو. تأكد من الرابط.'); pause(); }), pause: () => m.pause(), rate: r => { m.playbackRate = r; } }); m.onerror = () => toast('تعذّر فتح ملف الفيديو.'); }
  if (YT) {
    let y, p; const load = () => p ||= new Promise(ok => {
      const make = () => { if (!alive()) return ok(false); y = new window.YT.Player('ytb', { host: 'https://www.youtube-nocookie.com', videoId: YT, playerVars: { rel: 0, playsinline: 1, origin: location.origin }, events: { onReady: () => ok(true), onError: () => { toast('هذا الفيديو لا يعمل خارج يوتيوب.'); ok(false); } } }); };
      if (window.YT?.Player) return make();
      const old = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { old?.(); make(); }; const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { toast('تعذّر الوصول إلى يوتيوب.'); p = null; ok(false); }; document.head.append(s);
    });
    $('#ytb').innerHTML = `<button type="button" class="vt" aria-label="شغّل الحلقة"><img src="https://i.ytimg.com/vi/${esc(YT)}/hqdefault.jpg" alt=""><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></button>`; $('#ytb .vt').onclick = () => go();
    media = eng({ ready: load, at: () => y.getCurrentTime(), seek: s => y.seekTo(s, true), play: () => y.playVideo(), pause: () => y?.pauseVideo?.(), rate: r => y.setPlaybackRate(r) });
  }
  function eng(m) { return { ...m, line: (x, id) => new Promise(ok => { const [a, b] = x.at; m.rate(S.rate); if (Math.abs(m.at() - a) > .6) m.seek(a); m.play(); let late = 0; const z = setInterval(() => { if (id !== run || !alive()) { clearInterval(z); return ok('cut'); } const c = m.at(); if (c >= a) light(Math.max(0, (c - a) / (b - a)) * x.p.length); if (c >= b) { clearInterval(z); ok('ok'); } else if (++late > (b - a) * 40 + 400) { clearInterval(z); pause(); ok('cut'); } }, 80); }) }; }

  /* الأزرار */
  $('#pl').onclick = () => on ? pause() : role && v.l[i].w === role && !heard ? turn() : go(); if ($('#bp')) $('#bp').onclick = go;
  $('.scr').onclick = e => { if (!YT && !e.target.closest('button')) $('#pl').click(); };
  $('#pv').onclick = () => jump(i - 1); $('#nxl').onclick = () => jump(i + 1); $('#rp').onclick = one;
  $('#vr').onclick = () => { $('#speed').click(); btn(); if (on) { pause(); heard = false; go(); } };
  $$('#seg button, .tl').forEach(b => b.onclick = () => { role = ''; jump(+b.dataset.k); b.closest('.trs') ? one() : on || one(); });
  $$('[data-o]').forEach(b => b.onclick = () => { const k = b.dataset.o; O[k] = O[k] ? 0 : 1; b.setAttribute('aria-pressed', !!O[k]); save(); if (k !== 'tch') paint(); st.closest('.vp').classList.toggle('nopr', !O.pr); });
  $('#ask1').onclick = () => ask(); $('#rl').onclick = () => { if (role) { role = ''; hide = 0; jump(0); } else pick(); };
  // كلمة من الترجمة: تتوقف الحلقة، تسمعها وترى معناها. وأي صوت آخر في الصفحة يوقف الحلقة أيضاً
  const cap1 = e => { const b = e.target.closest?.('[data-say],[data-mix],[data-want],#openTr,#mic'); if (!b) return; if (on) { const h = heard; pause(); heard = h; } if (b.classList.contains('vw')) { const w = b.dataset.say, m = mean(w), o = $('.cw', cap); o.innerHTML = `<b lang="pt-BR">${esc(w)}</b> ${m ? esc(m) : '<button type="button" class="vtr">ترجمها</button>'}`; const t = $('.vtr', o); if (t) t.onclick = async () => { o.textContent = 'جارٍ الترجمة...'; try { o.innerHTML = `<b lang="pt-BR">${esc(w)}</b> ${esc(await translateChunk(w, 'pt', 'ar'))}`; } catch { o.textContent = 'تعذّرت الترجمة. جرّب المترجم.'; } }; } };
  document.addEventListener('click', cap1, true);
  const keys = e => { if (!alive() || e.target.closest('input,textarea,select,button,a') || e.ctrlKey || e.metaKey || e.altKey) return; const f = { ' ': '#pl', ArrowLeft: '#pv', ArrowRight: '#nxl', r: '#rp' }[e.key]; if (f) { e.preventDefault(); $(f).click(); } };
  document.addEventListener('keydown', keys);
  kill = () => { run++; on = false; document.removeEventListener('click', cap1, true); document.removeEventListener('keydown', keys); kill = () => {}; };
  st.closest('.vp').classList.toggle('nopr', !O.pr); paint(); btn();
}
window.Sections.w = id => { kill(); const v = id && get(id); v ? player(v) : id === 'real' ? real() : library(); };
window.Videos = { all: ALL, get, mean, who, teach, questions, find: f => ALL.filter(v => fold(v.t + ' ' + v.pt + ' ' + v.tag).includes(f)), list: l => `<ul class="list">${l.map(v => `<li><a href="#/w/${v.id}">${esc(v.t)}<small>${v.lv} · ${v.tag}</small></a></li>`).join('')}</ul>` };
})();
