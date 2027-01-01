// أقسام الأستاذ: المسار (t) · أسرار النطق (s) · تركيب الجمل (m) · الجمل والمحادثات (f) · المقاطع (c)
(() => {
const { $, $$, S, save, esc, fm, fx, pt, pron, pic, picOf, exs, table, quiz, main, toast, speak, speakAll, stop, syl, mixBtn, recorder, recHTML, route, fold, lessons, listen } = window.Core;
const C = window.Classes, R = window.Rules, P = window.Phrases, T = window.Talks, K = window.Clips, VB = window.Verbs;
S.cl ||= {}; S.ph ||= {}; S.tk ||= {};
const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- محلّل الكلمة: أي حرف صامت وأيها تغيّر ---------- */
const V = /[aeiouáéíóúâêôãõàü]/, base = c => c.normalize('NFD')[0];
const EXQ = /cinquent|tranquil|frequent|frequên|consequên|sequestr|eloquen/, EXG = /linguiç|pingui|bilíngu|aguent|unguent/;
const XKS = /^(táxi|fixo|fixa|anexo|sexo|nexo|complex|reflex|tóxic|intoxic|oxig)/, XS = /^(próxim|máxim|trouxe|aproxim|auxíl)/;
function letters(word) {
  const w = word.toLowerCase().normalize('NFC'), n = w.length, out = []; let i = 0;
  const add = (len, k, lab, d, r) => { out.push({ t: word.normalize('NFC').slice(i, i + len), k, lab, d, r }); i += len; };
  const vowels = [...w].filter(c => V.test(c)).length;
  while (i < n) {
    const c = w[i], p = w[i - 1] || '', q = w[i + 1] || '', two = c + q, af = w[i + 2] || '', v = V.test(c), soft = x => /[eiéíê]/.test(x);
    const end = /^s?$/.test(w.slice(i + 1));
    if (w === 'muito' || w === 'muita' || w === 'muitos' || w === 'muitas') if (two === 'ui') { add(2, 'add', 'وي + غنّة', 'غنّة مخفية لا تُكتب: «موينتو».', 'i'); continue; }
    if (c === 't' && q === 'c' && af === 'h') add(3, 'pair', 'تْش', 'tch ثلاثة حروف بصوت واحد: تْش.', 'ch');
    else if (two === 'ch') add(2, 'pair', 'ش', 'حرفان بصوت واحد: شين.', 'ch');
    else if (two === 'lh') add(2, 'pair', 'لْيـ', 'حرفان بصوت واحد: لام ملتصقة بياء.', 'lh');
    else if (two === 'nh') add(2, 'pair', 'نْيـ', 'حرفان بصوت واحد: نون ملتصقة بياء.', 'nh');
    else if (two === 'rr') add(2, 'pair', 'هـ', 'راءان بين حركتين: هاء من الحلق.', 'rr');
    else if (two === 'ss') add(2, 'pair', 'س', 's مضاعفة بين حركتين: سين.', 'ss');
    else if ((two === 'sc' || two === 'xc') && soft(af)) { add(1, 'mute', 'صامت', 'تجتمع مع c في سين واحدة.', 'sc'); add(1, 'chg', 'س', 'c قبل e أو i: سين.', 'sc'); }
    else if (two === 'sç') { add(1, 'mute', 'صامت', 'تجتمع مع ç في سين واحدة.', 'sc'); }
    else if (two === 'qu' && V.test(af)) {
      if (soft(af) && !EXQ.test(w)) { add(1, '', 'ك', 'كاف.', 'que'); add(1, 'mute', 'صامت', 'u بعد q وقبل e أو i لا تُلفظ.', 'que'); } else add(2, 'chg', 'كْو', 'هنا u تُلفظ: كْو.', 'que');
    }
    else if (two === 'gu' && V.test(af) && (soft(af) || /[aá]/.test(af))) {
      if (soft(af) && !EXG.test(w)) { add(1, '', 'گ', 'گ كالجيم المصرية.', 'gue'); add(1, 'mute', 'صامت', 'u حارس: تحمي صوت گ ولا تُلفظ.', 'gue'); } else add(2, 'chg', 'گْو', 'هنا u تُلفظ: گْو.', 'gue');
    }
    else if (c === 'h') add(1, 'mute', 'صامت', 'h في أول الكلمة لا تُلفظ أبداً.', 'h');
    else if (/^(ão|ãe|õe)/.test(w.slice(i))) add(2, 'nas', { ão: 'أو من الأنف', ãe: 'أي من الأنف', õe: 'أوي من الأنف' }[two], 'حركتان أنفيتان دفعة واحدة.', 'ao');
    else if (/[ãõ]/.test(c)) add(1, 'nas', 'من الأنف', 'العلامة ~ تعني الأنف.', 'ao');
    else if (v && /[mn]/.test(q) && (!af || (af === 's' && i + 3 === n) || (!V.test(af) && !(q === 'n' && af === 'h')))) add(2, 'nas', w.endsWith('am') && i + 2 === n && vowels > 1 ? 'أو من الأنف' : 'غنّة', `الحركة تخرج من الأنف، و${q} نفسها لا تُلفظ حرفاً كاملاً.`, !af ? 'amem' : 'mn');
    else if (/[cg]/.test(c) && /[cmnt]/.test(q) && c !== q) add(1, 'add', '+ i', 'هنا i قصيرة تُلفظ ولا تُكتب.', 'i');
    else if (c === 'c') soft(q) ? add(1, 'chg', 'س', 'c قبل e أو i: سين.', 'c') : add(1, '', 'ك', 'كاف.', 'c');
    else if (c === 'ç') add(1, 'chg', 'س', 'ç سين دائماً.', 'c');
    else if (c === 'g') soft(q) ? add(1, 'chg', 'ج', 'g قبل e أو i: ج ناعمة.', 'g') : add(1, '', 'گ', 'گ كالجيم المصرية.', 'g');
    else if (c === 'j') add(1, '', 'ج', 'ج شامية ناعمة.', 'g');
    else if (c === 's' && V.test(p) && V.test(q)) add(1, 'chg', 'ز', 's وحيدة بين حركتين: زاي.', 's');
    else if (c === 's' && /[bdgmnlrv]/.test(q)) add(1, 'chg', 'ز', 's قبل حرف مهتز: زاي خفيفة.', 's');
    else if (c === 'z' && i === n - 1) add(1, 'chg', 'س', 'z في آخر الكلمة: سين.', 'z');
    else if (c === 'r' && (i === 0 || /[nls]/.test(p))) add(1, 'chg', 'هـ', 'r في أول الكلمة أو بعد n وl وs: هاء.', 'r');
    else if (c === 'r' && i === n - 1) add(1, 'chg', 'خفيفة', 'r في آخر الكلمة خفيفة، وكثيراً ما تختفي في الأفعال.', 'rfinal');
    else if (c === 'r' && !V.test(q)) add(1, 'chg', 'حسب المدينة', 'r في آخر المقطع: هاء خفيفة أو ضربة لسان.', 'r');
    else if (c === 'r') add(1, '', 'ر', 'ضربة واحدة من طرف اللسان.', 'r');
    else if (c === 'l' && !V.test(q)) add(1, 'chg', 'و', 'l في آخر المقطع: واو.', 'l');
    else if (/[td]/.test(c) && (/[ií]/.test(q) || (q === 'e' && /^s?$/.test(w.slice(i + 2))))) add(1, 'chg', c === 't' ? 'تْش' : 'دْج', `${c} قبل صوت i: ${c === 't' ? 'تْش' : 'دْج'}.`, 'td');
    else if (/[bcdfgpt]/.test(c) && /[bcdfgjmnpstvz]/.test(q) && c !== q) add(1, 'add', '+ i', 'هنا i قصيرة تُلفظ ولا تُكتب.', 'i');
    else if (c === 'x') {
      if (XKS.test(w)) add(1, 'chg', 'كس', 'x هنا كاف وسين. تُحفظ.', 'x');
      else if (XS.test(w)) add(1, 'chg', 'س', 'x هنا سين. تُحفظ.', 'x');
      else if (/^h?ex$/.test(w.slice(0, i + 1))) V.test(q) ? add(1, 'chg', 'ز', 'ex قبل حركة: زاي.', 'x') : add(1, 'chg', 'س', 'ex قبل ساكن: سين.', 'x');
      else V.test(q) ? add(1, 'chg', 'ش', 'x هنا شين.', 'x') : add(1, 'chg', 'س', 'x قبل ساكن: سين.', 'x');
    }
    else if (c === 'e' && end && (vowels > 1 || n <= 3) && !V.test(p.normalize('NFD').length > 1 ? p : '')) add(1, 'chg', 'i', 'e في آخر الكلمة بلا نبر: كسرة قصيرة.', 'eo');
    else if (c === 'o' && end && (vowels > 1 || n <= 3)) add(1, 'chg', 'u', 'o في آخر الكلمة بلا نبر: ضمة قصيرة.', 'eo');
    else if (/[éó]/.test(c)) add(1, '', 'مفتوحة', 'العلامة ´ تفتح الفم وتحدد النبر.', 'acento');
    else if (/[êô]/.test(c)) add(1, '', 'مغلقة', 'العلامة ^ تغلق الفم وتحدد النبر.', 'acento');
    else add(1, '', '', '', '');
  }
  return out;
}
const KN = { mute: 'لا يُلفظ', chg: 'تغيّر صوته', pair: 'حرفان بصوت واحد', nas: 'من الأنف', add: 'صوت مخفي' };
const paint = s => s.split(/([A-Za-zÀ-ÿ]+)/).map(x => /[A-Za-zÀ-ÿ]/.test(x) ? letters(x).map(l => l.k ? `<i class="h-${l.k}">${esc(l.t)}</i>` : esc(l.t)).join('') : esc(x)).join('');
const wcard = (w, a) => { const g = picOf(w, a), n = w.replace(/^(os?|as?) /, ''); return `<div class="wc">${g ? pic(g.e, 64) : ''}<button type="button" class="pt hw" lang="pt-BR" dir="ltr" data-say="${esc(w)}"><b>${paint(w)}</b></button>${pron(w)}<small>${esc(a)}</small>${/ /.test(n) ? '' : `<a href="#/s/lab~${encodeURIComponent(n)}">حلّل</a>`}</div>`; };
const legend = `<p class="lg">${Object.entries(KN).map(([k, t]) => `<span><i class="h-${k}">A</i> ${t}</span>`).join('')}</p>`;
const ruleHTML = r => `<div class="bd">${r.p.map(x => `<p>${fx(x)}</p>`).join('')}${mixBtn}${r.c.map(([h, ws]) => `<h4>${fx(h)}</h4><div class="wcs">${ws.map(x => wcard(...x)).join('')}</div>`).join('')}${r.tip ? `<p class="note">${fx(r.tip)}</p>` : ''}</div>`;

/* ---------- أسرار النطق ---------- */
function labHTML(w) {
  const ls = letters(w), info = ls.filter(l => l.d);
  return `<div class="lab"><div class="lw" dir="ltr">${ls.map(l => `<span class="h-${l.k || 'no'}"><b lang="pt-BR">${esc(l.t)}</b><small dir="rtl">${l.lab || '='}</small></span>`).join('')}</div><div class="row">${pt(w)} ${syl(w)} ${pron(w)}</div>${info.length ? `<ul>${info.map(l => `<li><b dir="ltr">${esc(l.t)}</b>: ${l.d}${l.r ? ` <a href="#/s/${l.r}">القاعدة</a>` : ''}</li>`).join('')}</ul>` : '<p>كل الحروف هنا تُلفظ كما تراها.</p>'}</div>`;
}
const POOL = R.filter(r => !/ligacao/.test(r.g)).flatMap(r => r.c.flatMap(([, ws]) => ws)).filter(([w]) => !/ /.test(w));
const SND = ['س', 'ز', 'ش', 'ج', 'ك', 'گ', 'هـ', 'ر', 'و', 'تْش', 'دْج', 'صامت', 'i', 'u', 'كس', 'لْيـ', 'نْيـ'];
function ruleQ() {
  for (;;) {
    const [w, a] = pick(POOL), ls = letters(w), c = ls.map((l, i) => [l, i]).filter(([l]) => SND.includes(l.lab) && l.k); if (!c.length) continue;
    const [l, i] = pick(c); return { w, a, l, h: ls.map((x, j) => j === i ? `<mark>${esc(x.t)}</mark>` : esc(x.t)).join(''), o: mix([l.lab, ...mix(SND.filter(x => x !== l.lab && !(/^(س|ز|ش|هـ|ج)$/.test(l.lab) && x === 'كس'))).slice(0, 3)]) };
  }
}
function ruleDrill(box) {
  let n = 0, ok = 0;
  const next = () => {
    const q = ruleQ();
    box.innerHTML = `<p>كيف يُلفظ الحرف الملوّن؟ ${n ? `(${ok} من ${n})` : ''}</p><p class="word" lang="pt-BR" dir="ltr">${q.h}</p><div class="op">${q.o.map(o => `<button type="button">${o === 'صامت' ? 'لا يُلفظ' : o}</button>`).join('')}</div><div role="status"></div>`;
    $$('.op button', box).forEach((b, i) => b.onclick = () => {
      const good = q.o[i] === q.l.lab; n++; if (good) ok++;
      $$('.op button', box).forEach((x, j) => { x.disabled = true; if (q.o[j] === q.l.lab) x.classList.add('y'); }); if (!good) b.classList.add('n');
      box.lastElementChild.innerHTML = `<p class="fb ${good ? '' : 'bad'}"><b>${good ? 'صحيح!' : 'لا.'}</b> ${q.l.d} ${pt(q.w)} ${esc(q.a)}</p><button class="btn">كلمة أخرى</button>`;
      const go = $('.btn', box.lastElementChild); go.onclick = next; go.focus({ preventScroll: true }); speak(q.w, $('.fb .pt', box));
    });
  };
  next();
}
function secrets(arg) {
  const [id, w] = (arg || '').split('~'), open = R.find(r => r.id === id), word = (w || 'cachorro').slice(0, 40);
  main.innerHTML = `<div class="in"><h1>أسرار النطق</h1><p class="lead">لماذا لا يُلفظ كل ما تراه؟ هنا الحروف الصامتة، والحروف التي تتحد، والحروف التي تغيّر صوتها حسب مكانها.</p>
  <section class="labx"><label class="lbl" for="lw">مختبر الكلمة: اكتب أي كلمة برتغالية</label><form class="op"><input id="lw" dir="ltr" lang="pt-BR" value="${esc(word)}" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn">حلّل</button></form><div id="lo"></div></section>${legend}
  ${window.RuleGroups.map(([g, t]) => `<section class="blk"><h2>${t}</h2>${R.filter(r => r.g === g).map(r => `<details class="acc" id="r-${r.id}"${r === open ? ' open' : ''}><summary>${fm(r.t)}</summary></details>`).join('')}</section>`).join('')}
  <section class="blk"><h2>تدريب بلا نهاية</h2><div class="drill" id="rq"></div></section><p class="fine">المحلّل يتبع القواعد العامة، وبعض الكلمات الأجنبية والنادرة تشذّ عنها. الصوت هو المرجع.</p></div>`;
  const fill = d => { if (d.open && !$('.bd', d)) d.insertAdjacentHTML('beforeend', ruleHTML(R.find(r => 'r-' + r.id === d.id))); };
  $$('.acc', main).forEach(d => { fill(d); d.ontoggle = () => fill(d); });
  const lab = () => { const x = ($('#lw').value.match(/[A-Za-zÀ-ÿ]+/) || [])[0]; $('#lo').innerHTML = x ? labHTML(x.toLowerCase()) : '<p>اكتب كلمة بحروف لاتينية.</p>'; };
  $('.labx form').onsubmit = e => { e.preventDefault(); lab(); }; lab(); ruleDrill($('#rq'));
  if (open) setTimeout(() => $('#r-' + open.id)?.scrollIntoView());
}

/* ---------- وصفة الجملة ---------- */
const join = ps => { const s = ps.join(' '); return s[0].toUpperCase() + s.slice(1) + (/[?!.]$/.test(s) ? '' : '.'); };
function mixer(box, slots) {
  const at = slots.map(() => 0);
  const draw = say => {
    const ps = slots.map((s, i) => s[at[i]].split('|')), s = join(ps.map(x => x[0]));
    box.innerHTML = `<div class="slots" dir="ltr">${slots.map((o, i) => `<div>${o.map((x, j) => `<button type="button" lang="pt-BR" data-i="${i}" data-j="${j}" aria-pressed="${at[i] === j}">${esc(x.split('|')[0])}<small dir="rtl">${esc(x.split('|')[1])}</small></button>`).join('')}</div>`).join('<b>+</b>')}</div><div class="mk">${pt(s)}${pron(s)}<span class="ar">${ps.map(x => esc(x[1])).join(' + ')}</span><button type="button" class="btn line sm" data-rnd>جملة عشوائية</button></div>`;
    if (say) speak(s, $('.mk .pt', box));
  };
  box.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { at[b.dataset.i] = +b.dataset.j; draw(true); } else if (e.target.closest('[data-rnd]')) { slots.forEach((s, i) => at[i] = Math.floor(Math.random() * s.length)); draw(true); } };
  draw();
}
const SUB = [['Eu', 'أنا', 0], ['Você', 'أنت', 1], ['Ele', 'هو', 1], ['Ela', 'هي', 1], ['A gente', 'نحن (عامية)', 1], ['Nós', 'نحن', 2], ['Vocês', 'أنتم', 3], ['Eles', 'هم', 3]];
const VC = [['falar', 'يتكلم', ['português|البرتغالية', 'com a professora|مع المعلمة', 'muito|كثيراً'], 1], ['comer', 'يأكل', ['arroz com frango|أرزاً مع دجاج', 'em casa|في البيت', 'um bolo|كعكة'], 1], ['beber', 'يشرب', ['água|ماءً', 'um café|قهوة'], 1], ['trabalhar', 'يعمل', ['no hospital|في المستشفى', 'em casa|من البيت', 'à noite|ليلاً'], 1], ['estudar', 'يدرس', ['português|البرتغالية', 'na biblioteca|في المكتبة', 'com um amigo|مع صديق'], 1], ['comprar', 'يشتري', ['pão|خبزاً', 'uma camisa|قميصاً', 'duas passagens|تذكرتين'], 1], ['ver', 'يرى / يشاهد', ['um filme|فيلماً', 'o mar|البحر', 'a família|العائلة'], 1], ['abrir', 'يفتح', ['a porta|الباب', 'a janela|النافذة'], 1], ['escrever', 'يكتب', ['uma carta|رسالة', 'em árabe|بالعربية'], 1], ['ir', 'يذهب', ['ao mercado|إلى السوق', 'à praia|إلى الشاطئ', 'para casa|إلى البيت'], 1], ['morar', 'يسكن', ['no Brasil|في البرازيل', 'em Amã|في عمّان', 'com a família|مع العائلة'], 0], ['querer', 'يريد', ['um café|قهوة', 'viajar|السفر', 'aprender português|تعلم البرتغالية'], 0], ['ter', 'يملك / عنده', ['uma casa|بيت', 'dois gatos|قطتان', 'tempo|وقت'], 0], ['gostar', 'يحب', ['de música|الموسيقى', 'do Brasil|البرازيل', 'de viajar|السفر'], 0], ['precisar', 'يحتاج', ['de ajuda|إلى مساعدة', 'de um médico|إلى طبيب', 'de mais tempo|إلى وقت أكثر'], 0]];
const TEN = [['pr', 'الآن وكل يوم'], ['ag', 'يحدث الآن'], ['pf', 'في الماضي'], ['fu', 'في المستقبل']], KIND = [['a', 'خبر'], ['n', 'نفي'], ['q', 'سؤال']];
const conj = (inf, t, p) => { const v = VB.get(inf); return t === 'ag' ? VB.get('estar').c.pr[p] + ' ' + v.ger : t === 'fu' ? VB.get('ir').c.pr[p] + (inf === 'ir' ? '' : ' ' + inf) : v.c[t][p]; };
function builder(arg) {
  const tab = arg === 'receitas' ? 'receitas' : 'montar', st = { s: 0, v: 0, c: 0, t: 'pr', k: 'a' };
  main.innerHTML = `<div class="in"><h1>كيف تركّب جملة</h1><p class="lead">الجملة البرتغالية قطار: مَن، ثم الفعل، ثم الباقي. بدّل العربات واسمع النتيجة.</p><nav class="tabs wrap" aria-label="طرق التدريب"><a href="#/m"${tab === 'montar' ? ' aria-current="page"' : ''}>ركّب بنفسك</a><a href="#/m/receitas"${tab === 'receitas' ? ' aria-current="page"' : ''}>30 وصفة جاهزة</a></nav><div id="mb"></div></div>`;
  const box = $('#mb');
  if (tab === 'receitas') {
    box.innerHTML = C.map((c, i) => `<section class="blk"><h2>${i + 1}. ${fm(c.pn)}</h2><p>${fx(c.pd)}</p><div class="mx"></div><p><a href="#/t/${i + 1}">الحصة ${i + 1}: ${c.t}</a></p></section>`).join('');
    $$('.mx', box).forEach((b, i) => mixer(b, C[i].ps)); return;
  }
  const draw = say => {
    const [sp, sa, p] = SUB[st.s], [inf, va, cs, act] = VC[st.v]; if (!act && st.t === 'ag') st.t = 'pr'; if (inf === 'ir' && st.t === 'ag') st.t = 'pr';
    const [cp, ca] = cs[st.c].split('|'), was = st.t === 'pf' && !act, vf = conj(inf, was ? 'im' : st.t, p), when = { pr: '', ag: '', pf: act ? 'Ontem' : 'Antes', fu: act ? 'Amanhã' : 'Um dia' }[st.t], wa = { Ontem: 'أمس', Antes: 'من قبل', Amanhã: 'غداً', 'Um dia': 'يوماً ما' }[when];
    const ps = [when && ['زمان', when, wa], ['الفاعل', when ? sp.toLowerCase() : sp, sa], st.k === 'n' && ['نفي', 'não', 'لا'], ['الفعل', vf, va], ['التكملة', cp, ca]].filter(Boolean), s = ps.map(x => x[1]).join(' ') + (st.k === 'q' ? '?' : '.');
    const why = { pr: `الفعل [[${inf}]] مع [[${sp}]] يصير [[${vf}]].`, ag: `[[estar]] مع [[${sp}]]، ثم الفعل بنهاية ndo.`, pf: was ? `هذا وضع كان مستمراً وليس حدثاً انتهى في لحظة، لذلك نستعمل الماضي المستمر: [[${vf}]].` : `ماضي [[${inf}]] مع [[${sp}]] هو [[${vf}]].`, fu: inf === 'ir' ? 'مع فعل الذهاب نفسه يكفي [[vou]] أو [[vai]] مع كلمة [[amanhã]].' : `[[ir]] مع [[${sp}]]، ثم المصدر كما هو.` }[st.t];
    const sel = (k, list) => `<select id="b-${k}" aria-label="${{ s: 'الفاعل', v: 'الفعل', c: 'التكملة' }[k]}">${list.map((x, i) => `<option value="${i}"${st[k] === i ? ' selected' : ''}>${x}</option>`).join('')}</select>`, chips = (k, list) => `<div class="tabs wrap">${list.map(([a, b]) => `<button type="button" data-${k}="${a}" aria-pressed="${st[k] === a}"${k === 't' && a === 'ag' && (!act || inf === 'ir') ? ' disabled' : ''}>${b}</button>`).join('')}</div>`;
    box.innerHTML = `<div class="bsel"><label>1. مَن؟${sel('s', SUB.map(x => x[0] + ' · ' + x[1]))}</label><label>2. ماذا يفعل؟${sel('v', VC.map(x => x[0] + ' · ' + x[1]))}</label><label>3. الباقي${sel('c', cs.map(x => x.replace('|', ' · ')))}</label></div><h3>متى؟</h3>${chips('t', TEN)}<h3>أي نوع؟</h3>${chips('k', KIND)}
    <div class="train" dir="ltr">${ps.map(([r, a, b]) => `<span><small dir="rtl">${r}</small><b lang="pt-BR">${esc(a)}</b><small dir="rtl">${esc(b)}</small></span>`).join('')}</div><div class="mk">${pt(s)}${pron(s)}</div><p>${fx(why)} ${{ a: '', n: 'للنفي ضع [[não]] قبل الفعل مباشرة.', q: 'للسؤال لا يتغير الترتيب، ارفع صوتك في الآخر فقط.' }[st.k] ? fx({ n: 'للنفي ضع [[não]] قبل الفعل مباشرة.', q: 'للسؤال لا يتغير الترتيب، ارفع صوتك في الآخر فقط.' }[st.k]) : ''} <a href="#/v/${inf}">كل تصريفات ${inf}</a></p>`;
    for (const k of ['s', 'v', 'c']) $('#b-' + k).onchange = e => { st[k] = +e.target.value; if (k === 'v') st.c = 0; draw(true); $('#b-' + k).focus({ preventScroll: true }); };
    $$('[data-t]', box).forEach(b => b.onclick = () => { st.t = b.dataset.t; draw(true); }); $$('[data-k]', box).forEach(b => b.onclick = () => { st.k = b.dataset.k; draw(true); });
    if (say) speak(s, $('.mk .pt', box));
  };
  draw();
}

/* ---------- محادثة بالأدوار ---------- */
function roleplay(box, x, done) {
  const names = [...new Set(x.map(l => l[0]))]; let me = names.includes('Você') ? 'Você' : names[1] || names[0], k = 0, run = 0;
  const say = `<div class="say">${x.map(([w, p, a]) => `<div class="${names.indexOf(w) % 2 ? 'b' : ''}"><b dir="ltr" style="text-align:right">${esc(w === 'Você' ? 'Você (أنت)' : w)}</b>${pt(p)}${pron(p)}<span class="ar">${esc(a)}</span></div>`).join('')}</div>`;
  const list = () => { run++; box.innerHTML = `<div class="row" style="margin-bottom:14px"><button class="btn" data-a>شغّل المحادثة</button>${names.length > 1 ? `<button class="btn gold" data-r>مثّل الدور معي</button><label class="row">دوري <select data-w>${names.map(n => `<option${n === me ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>` : ''}</div>${say}`; $('[data-a]', box).onclick = () => speakAll($$('.say .pt', box)); if (names.length > 1) { $('[data-w]', box).onchange = e => { me = e.target.value; }; $('[data-r]', box).onclick = () => { k = 0; step(); }; } };
  const step = async () => {
    const id = ++run, l = x[k]; stop();
    if (!l) { done?.(); box.innerHTML = '<div class="bigc">' + pic('🏆', 120) + '<h2>أكملت المحادثة بالبرتغالية!</h2><p>أعدها غداً بلا أن تكشف أي جملة.</p><div class="row"><button class="btn" data-l>رجوع إلى النص</button></div></div>'; $('[data-l]', box).onclick = list; return; }
    const mine = l[0] === me, prog = `<p>${k + 1} من ${x.length}</p>`;
    box.innerHTML = mine ? `<div class="bigc rd">${prog}<h3>دورك. قل بالبرتغالية:</h3><b class="ar">${esc(l[2])}</b><div data-h></div><div class="row"><button class="btn line" data-s>أرني الجملة</button><button class="btn line" data-want="${esc(l[1])}">افحص نطقي</button><button class="btn" data-n>قلتها، التالي</button></div><div class="res" role="status"></div><button class="btn line sm" data-l>خروج</button></div>` : `<div class="bigc">${prog}<h3 dir="ltr">${esc(l[0])}</h3>${pt(l[1])}${pron(l[1])}<span class="ar">${esc(l[2])}</span><div class="row"><button class="btn" data-n>التالي</button></div><button class="btn line sm" data-l>خروج</button></div>`;
    $('[data-l]', box).onclick = list; $('[data-n]', box).onclick = () => { k++; step(); };
    if (mine) { $('[data-s]', box).onclick = () => { $('[data-h]', box).innerHTML = pt(l[1]) + pron(l[1]); speak(l[1], $('[data-h] .pt', box)); }; $('[data-want]', box).onclick = e => listen(e.target); }
    else if (await speak(l[1], $('.pt', box)) && id === run && box.isConnected) setTimeout(() => { if (id === run && box.isConnected) { k++; step(); } }, 700);
  };
  list();
}

/* ---------- جمل يومية ومحادثات ---------- */
const PW = P.flatMap(c => c.w);
const talkTile = t => `<a class="ct" href="#/f/t-${t.id}">${pic(t.e)}<b>${t.t}</b><small>${S.tk[t.id] ? 'مثّلتها ✓' : t.x.length + ' جمل'}</small></a>`;
function daily(arg) {
  const [id, mode] = (arg || '').split('~'), c = P.find(x => x.id === id), t = id?.startsWith('t-') && T.find(x => 't-' + x.id === id), l = id?.startsWith('l-') && lessons.find(x => 'l-' + x.id === id);
  if (t) { main.innerHTML = `<div class="in"><p class="crumb"><a href="#/f">جمل ومحادثات</a></p><h1>${t.t}</h1><p class="lead">اسمعها كاملة مرتين، ثم مثّل دورك.</p><div id="rp"></div></div>`; return roleplay($('#rp'), t.x, () => { S.tk[t.id] = 1; save(); }); }
  if (l) { main.innerHTML = `<div class="in"><p class="crumb"><a href="#/f">جمل ومحادثات</a> / <a href="#/l/${l.id}">${esc(l.t)}</a></p><h1>${esc(l.x[0])}</h1><div id="rp"></div></div>`; return roleplay($('#rp'), l.x[1]); }
  if (c || id === 'tudo') {
    const w = c ? c.w : PW, title = c ? c.ar : 'كل الجمل';
    main.innerHTML = `<div class="in"><p class="crumb"><a href="#/f">جمل ومحادثات</a></p><h1>${title}</h1><nav class="tabs wrap" aria-label="طريقة الحفظ"><a href="#/f/${id}"${mode ? '' : ' aria-current="page"'}>اسمع وكرر</a><a href="#/f/${id}~cartas"${mode ? ' aria-current="page"' : ''}>احفظها بالبطاقات</a></nav><div id="pb"></div></div>`;
    if (!mode) { $('#pb').innerHTML = `<div class="row"><button class="btn" id="pa">شغّل الكل</button></div><div class="exs">${w.map(([p, a]) => `<div>${pt(p)}${pron(p)}<span class="ar">${esc(a)}${S.ph[p] ? ' ✓' : ''}</span></div>`).join('')}</div>`; $('#pa').onclick = () => speakAll($$('.exs .pt')); return; }
    const todo = mix(w.filter(x => !S.ph[x[0]])), card = () => {
      const x = todo[0], n = w.length - todo.length;
      if (!x) { $('#pb').innerHTML = `<div class="bigc">${pic('🏆', 120)}<h2>حفظت كل جمل هذه المجموعة!</h2><button class="btn" id="re">ابدأ من جديد</button></div>`; $('#re').onclick = () => { w.forEach(y => delete S.ph[y[0]]); save(); route(); }; return; }
      $('#pb').innerHTML = `<div class="bar"><i style="width:${n / w.length * 100}%"></i></div><p>حفظت ${n} من ${w.length}</p><div class="bigc"><p>كيف تقولها بالبرتغالية؟</p><h2>${esc(x[1])}</h2><div id="pz"><button class="btn" id="ps">اكشف الجواب</button></div></div>`;
      $('#ps').onclick = () => { $('#pz').innerHTML = `${pt(x[0])}<br>${pron(x[0])}<div class="row" style="margin-top:12px"><button class="btn" id="py">عرفتها</button><button class="btn line" id="pn">أعدها لي لاحقاً</button></div>`; speak(x[0], $('#pz .pt')); $('#py').onclick = () => { S.ph[x[0]] = 1; save(); todo.shift(); card(); }; $('#pn').onclick = () => { todo.push(todo.shift()); card(); }; };
    };
    return card();
  }
  const dl = lessons.filter(z => new Set(z.x[1].map(r => r[0]).filter(Boolean)).size > 1), lv = [...new Set(dl.map(z => z.u.lv.name))];
  main.innerHTML = `<div class="in"><h1>جمل تحفظها ومحادثات تمثّلها</h1><p class="lead">الجمل الثابتة تنقذك قبل أن تتقن القواعد. احفظ خمساً في اليوم، ثم استعملها في محادثة.</p><p>حفظت ${PW.filter(x => S.ph[x[0]]).length} من ${PW.length} جملة.</p><div class="cts">${P.map(c => `<a class="ct" href="#/f/${c.id}">${pic(c.e)}<b>${c.ar}</b><small>${c.w.filter(x => S.ph[x[0]]).length} / ${c.w.length}</small></a>`).join('')}<a class="ct" href="#/f/tudo~cartas">${pic('🎲')}<b>بطاقات من كل الجمل</b><small>${PW.length} جملة</small></a></div><h2 style="margin-top:36px">محادثات يومية</h2><p>الموقع يقول دور الشخص الآخر، وأنت تقول دورك.</p><div class="cts">${T.map(talkTile).join('')}</div><h2 style="margin-top:36px">محادثات الدروس</h2><p>${dl.length} محادثة من دروس المنهج، مرتبة حسب المستوى.</p>${lv.map(v => `<details class="acc"><summary><bdi>${v}</bdi></summary><ul class="list">${dl.filter(z => z.u.lv.name === v).map(z => `<li><a href="#/f/l-${z.id}">${esc(z.x[0])}<small>${esc(z.u.t)}</small></a></li>`).join('')}</ul></details>`).join('')}</div>`;
}

/* ---------- المقاطع ---------- */
let yg = null;
function widget(box, w) { // خدمة YouGlish: تُحمّل فقط عندما يضغط الزائر
  box.innerHTML = '<p role="status">جارٍ البحث عن مقطع...</p><div id="ygw"></div>';
  const q = w.replace(/[?!.,]/g, ''), make = () => { if (!box.isConnected) return; yg = new YG.Widget('ygw', { width: Math.min(640, box.clientWidth), components: 8 + 16 + 64, events: { onFetchDone: e => { const s = $('[role=status]', box); if (s) s.textContent = e.totalResult ? `${e.totalResult} مقطعاً فيه «${w}». زر التالي داخل المشغّل يأخذك إلى متكلم آخر.` : 'لم نجد مقطعاً لهذه العبارة. جرّب كلمة واحدة.'; }, onError: () => { const s = $('[role=status]', box); if (s) s.textContent = 'تعذّر تشغيل المقطع، أو انتهى الحد اليومي المجاني. استعمل الرابط أسفله.'; } } }); yg.fetch(q, 'portuguese', 'br'); };
  if (window.YG?.Widget) return make();
  window.onYouglishAPIReady = make; const s = document.createElement('script'); s.src = 'https://youglish.com/public/emb/widget.js'; s.onerror = () => { $('[role=status]', box).textContent = 'تعذّر الوصول إلى خدمة المقاطع. تحقق من الإنترنت.'; }; document.head.append(s);
}
const clipBtn = w => `<div class="clip"><p>اسمع <b lang="pt-BR" dir="ltr">${esc(w)}</b> من ناس حقيقيين في مقابلات وبرامج وبودكاست:</p><div class="row"><button type="button" class="btn" data-yg="${esc(w)}">شغّل مقاطع حقيقية</button><a class="btn line" target="_blank" rel="noopener" href="https://youglish.com/pronounce/${encodeURIComponent(w.replace(/[?!.,]/g, ''))}/portuguese/br">افتحها في YouGlish</a></div><div class="ygb"></div></div>`;
main.addEventListener('click', e => {
  const b = e.target.closest('[data-yg]'); if (b) { stop(); $$('.ygb').forEach(x => x.innerHTML = ''); return widget($('.ygb', b.closest('.clip')), b.dataset.yg); }
  const v = e.target.closest('[data-v]'); if (v) { stop(); v.outerHTML = `<iframe class="vid" src="https://www.youtube-nocookie.com/embed/${v.dataset.v}?autoplay=1&rel=0&cc_lang_pref=pt" title="${esc(v.dataset.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; }
});
const video = v => `<article class="vc"><button type="button" class="vt" data-v="${v.id}" data-t="${esc(v.t)}" aria-label="شغّل ${esc(v.t)}"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button><h3><span lang="pt-BR" dir="ltr">${esc(v.t)}</span><small>${esc(v.ch)} · ${v.lv}</small></h3><p>${esc(v.d)}</p><p><b>قبل أن تشغّل، اسمع هذه الكلمات ثم اصطدها:</b></p><div class="row">${v.w.map(([p, a]) => `<span class="tw">${pt(p)} ${esc(a)}</span>`).join('')}</div><p class="note">${fx(v.task)}</p><a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">افتحه في يوتيوب</a></article>`;
function clips(arg) {
  const kind = window.ClipKinds.find(k => k[0] === arg), w = arg && !kind ? arg.slice(0, 60) : 'saudade', list = kind ? K.filter(v => v.k === kind[0]) : K;
  main.innerHTML = `<div class="in"><h1>مقاطع حقيقية</h1><p class="lead">اكتب أي كلمة أو جملة، وشاهد برازيليين يقولونها في مقابلات وبرامج وبودكاست.</p><form class="op" id="cf"><input id="cw" dir="ltr" lang="pt-BR" value="${esc(w)}" aria-label="كلمة أو جملة برتغالية" autocomplete="off"><button class="btn">ابحث</button></form><p class="row" style="margin-top:10px">جرّب: ${['tudo bem', 'obrigado', 'cadê', 'com certeza', 'cachorro', 'futebol'].map(x => `<a href="#/c/${encodeURIComponent(x)}" lang="pt-BR" dir="ltr">${x}</a>`).join(' ')}</p><div id="co">${clipBtn(w)}</div>
  <h2 style="margin-top:36px">أغانٍ وبودكاست وأفلام مختارة</h2><p>كل مقطع معه كلمات تجهزك له ومهمة تثبّت ما سمعت.</p><nav class="tabs wrap" aria-label="نوع المقطع"><a href="#/c"${kind ? '' : ' aria-current="page"'}>الكل</a>${window.ClipKinds.map(k => `<a href="#/c/${k[0]}"${k === kind ? ' aria-current="page"' : ''}>${k[1]}</a>`).join('')}</nav><div class="vcs">${list.map(video).join('')}</div><p class="fine">الفيديوهات تبقى على يوتيوب وملك لأصحابها، ولا تُحمّل إلا عندما تضغط التشغيل. كلمات الأغاني لا تُنشر هنا حفاظاً على حقوقها. خدمة YouGlish مجانية بحد يومي.</p></div>`;
  $('#cf').onsubmit = e => { e.preventDefault(); const x = $('#cw').value.trim(); if (!x) return; $('#co').innerHTML = clipBtn(x); $('#co [data-yg]').click(); };
}

/* ---------- مسار الأستاذ ---------- */
function exam(c) {
  const ws = c.w.map(x => x.split('|')), all = C.flatMap(z => z.w.map(x => x.split('|'))), q = [];
  const wrong = (a, i) => mix([...new Set(all.map(x => x[i]))].filter(x => x !== a)).slice(0, 2);
  mix(ws).slice(0, 2).forEach(([p, a]) => q.push({ q: `ما معنى [[${p}]]؟`, o: [a, ...wrong(a, 1)], e: `[[${p}]] ${a}.` }));
  mix(ws).slice(0, 2).forEach(([p, a]) => q.push({ q: 'اسمع، ثم اختر ما سمعت.', s: p, o: [p, ...wrong(p, 0)], e: `[[${p}]] ${a}.` }));
  const rw = mix(c.r.flatMap(id => R.find(r => r.id === id).c.flatMap(([, w]) => w)).filter(([w]) => !/ /.test(w))).map(([w, a]) => ({ w, a, l: letters(w).find(l => c.r.includes(l.r) && l.k && SND.includes(l.lab)) })).find(x => x.l);
  if (rw) q.push({ q: `كيف يُلفظ ${rw.l.t} في كلمة ${rw.w}؟`, o: [rw.l.lab === 'صامت' ? 'لا يُلفظ' : rw.l.lab, ...mix(SND.filter(x => x !== rw.l.lab && x !== 'صامت' && x !== 'كس')).slice(0, 2)], e: `${rw.l.d} [[${rw.w}]] ${rw.a}.` });
  for (const _ of [0, 1]) { const ps = c.ps.map(s => pick(s).split('|')), s = join(ps.map(x => x[0])); q.push({ q: `ركّب الجملة: «${ps.map(x => x[1]).join(' ')}»`, b: s.replace(/[.]$/, '').replace('?', ' ?') }); }
  const [fp, fa] = pick(c.f); q.push({ q: `ماذا تقول؟ «${fa}»`, o: [fp, ...mix(C.flatMap(z => z.f).filter(x => x[0] !== fp && x[1] !== fa).map(x => x[0])).slice(0, 2)], e: `[[${fp}]] ${fa}.` });
  return { q };
}
const passed = i => S.cl[i + 1] >= .6, nextClass = () => { const i = C.findIndex((_, k) => !passed(k)); return i < 0 ? C.length - 1 : i; };
function teacher(id) {
  const n = +id, c = C[n - 1];
  if (!c) {
    const nx = nextClass(), ok = C.filter((_, i) => passed(i)).length;
    main.innerHTML = `<div class="in"><h1>مع الأستاذ، من الصفر</h1><p class="lead">30 حصة بالترتيب. في كل حصة: سر من أسرار النطق، كلمات بصورها، وصفة جملة تركّبها بيدك، جمل تحفظها، محادثة تمثّلها، مقطع حقيقي، ثم اختبار قصير.</p><div class="bar"><i style="width:${ok / C.length * 100}%"></i></div><p>أنهيت ${ok} من ${C.length} حصة. حصة في اليوم تكفي.</p><a class="btn" href="#/t/${nx + 1}">${ok ? 'أكمل' : 'ابدأ'}: الحصة ${nx + 1}، ${C[nx].t}</a><ol class="cls">${C.map((z, i) => `<li><a href="#/t/${i + 1}" class="${passed(i) ? 'ok' : ''}"><i>${passed(i) ? '✓' : i + 1}</i><span><b>${z.t}</b><small>${z.r.map(r => plainRule(r)).join('، ')}</small></span></a></li>`).join('')}</ol><div class="note"><b>وبعد الحصة 30؟</b> أنت جاهز <a href="#/u/a1-1">للمنهج الكامل</a>: 37 وحدة تتوسع في كل ما رأيته هنا حتى مستوى B2. كل حصة فيها رابط إلى درسها المفصّل.</div></div>`;
    return;
  }
  const les = lessons.find(l => l.id === c.go);
  main.innerHTML = `<article class="in cl"><p class="crumb"><a href="#/t">مع الأستاذ</a> / الحصة ${n} من ${C.length}</p><h1>${c.t}</h1><div class="teach">${pic('👨‍🏫', 88)}<div class="bd"><p>${fx(c.say)}</p>${mixBtn}</div></div>
  <section class="blk"><h2>1. سر النطق</h2>${legend}${c.r.map(r => R.find(x => x.id === r)).map((r, i) => `<details class="acc"${i < 2 ? ' open' : ''}><summary>${fm(r.t)}</summary>${ruleHTML(r)}</details>`).join('')}</section>
  <section class="blk"><h2>2. كلمات اليوم</h2><p>اسمع الكلمة، كررها ثلاث مرات، ثم غطِّ المعنى وحاول أن تتذكره.</p><div class="row"><button class="btn line" id="wa">شغّل الكلمات</button></div><div class="wcs" id="ws">${c.w.map(x => wcard(...x.split('|'))).join('')}</div></section>
  <section class="blk"><h2>3. ركّب جملتك: ${fm(c.pn)}</h2><div class="bd"><p>${fx(c.pd)}</p>${mixBtn}</div><div id="mx"></div></section>
  <section class="blk"><h2>4. احفظها كما هي</h2><p>لا تحلل هذه الجمل الآن. احفظها كقطعة واحدة.</p>${exs(c.f)}</section>
  <section class="blk"><h2>5. المحادثة</h2><div id="rp"></div></section>
  <section class="blk"><h2>6. من الواقع</h2>${clipBtn(c.c)}</section>
  <section class="blk"><h2>7. سجّل صوتك</h2><p>سجّل جمل الحفظ ثم قارنها بالصوت الأصلي. التسجيل يبقى على جهازك.</p>${recHTML}</section>
  <section class="blk"><h2>8. اختبار الحصة</h2><div id="quiz"></div></section>
  ${les ? `<p class="note">تريد تفصيلاً أكثر؟ <a href="#/l/${les.id}">${esc(les.t)}</a> يشرح موضوع اليوم كاملاً. وإن لم تفهم شيئاً، اضغط زر «الأستاذ» واسألني.</p>` : ''}
  <nav class="pn" aria-label="التنقل بين الحصص">${n > 1 ? `<a class="btn line" href="#/t/${n - 1}">الحصة السابقة</a>` : '<span></span>'}${n < C.length ? `<a class="btn" href="#/t/${n + 1}">الحصة التالية: ${C[n].t}</a>` : '<a class="btn" href="#/u/a1-2">إلى المنهج الكامل</a>'}</nav></article>`;
  $('#wa').onclick = () => speakAll($$('#ws .pt')); mixer($('#mx'), c.ps); roleplay($('#rp'), c.x); recorder();
  quiz(exam(c), r => { S.cl[n] = Math.max(r, S.cl[n] || 0); save(); });
}
const plainRule = id => R.find(r => r.id === id).t;
Object.assign(window.Core, { letters, labHTML, ruleHTML, ruleQ, exam, paint });
Object.assign(window.Sections, { t: teacher, s: secrets, m: builder, f: daily, c: clips });
if (/^#\/[tsmfc](\/|$)/.test(location.hash)) route();
})();
