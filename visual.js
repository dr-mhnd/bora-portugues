// أقسام: الصور (p) · الحروف (b)
(() => {
const { $, $$, S, save, esc, fm, fx, pt, pron, main, speak, speakAll, stop, syl, pic, spell, mixBtn, letterSay, route } = window.Core;
const P = window.Pictures, L = window.Letters, ALL = P.flatMap(c => c.w), byN = new Map();
ALL.forEach(w => { if (!byN.has(w.n)) byN.set(w.n, w); });
S.pic ||= {};
const mixUp = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const syls = w => (w.match(Pron.RE) || []).map(syl).join(' ');
const card = w => `<div class="pc"><button type="button" class="im" data-say="${esc(w.p)}" aria-label="استمع إلى: ${esc(w.a)}">${pic(w.e)}</button>${pt(w.p)}<div>${syls(w.n)}</div>${pron(w.p)}<b class="ar">${esc(w.a)}</b><button type="button" class="btn line sm" data-sp="${esc(w.n)}">هجّئ الكلمة</button><a class="sm2" href="#/c/${encodeURIComponent(w.n)}">في مقطع حقيقي</a><div class="tiles" dir="ltr"></div></div>`;
// التهجئة: كل حرف باسمه ثم الكلمة كاملة
main.addEventListener('click', e => {
  const b = e.target.closest('[data-sp]'); if (!b) return;
  const t = $('.tiles', b.parentElement), w = b.dataset.sp;
  t.innerHTML = [...w].filter(c => c !== ' ').map(c => `<button type="button" data-say="${esc(spell(c))}">${esc(c)}</button>`).join('');
  speakAll([...$$('button', t), $('.im', b.parentElement) || b.parentElement.querySelector('.pt')]);
});

/* ---------- الصور ---------- */
const MODES = [['ver', 'شوف واسمع'], ['grande', 'صورة كبيرة'], ['ouvir', 'اسمع واختر'], ['ler', 'اقرأ واختر'], ['montar', 'ركّب الكلمة']];
const stars = r => r >= .9 ? 3 : r >= .7 ? 2 : r > 0 ? 1 : 0;
const tile = (href, e, ar, pt, n) => `<a class="ct" href="${href}">${pic(e)}<b>${ar}</b><small lang="pt-BR" dir="ltr">${pt}</small>${n ? `<small>${n}</small>` : ''}</a>`;
function pics(arg) {
  const [cid, m = 'ver'] = (arg || '').split('~'), c = cid === 'tudo' ? { id: 'tudo', ar: 'كل الصور معاً', pt: 'Tudo junto', w: ALL } : P.find(x => x.id === cid);
  if (!c) {
    main.innerHTML = `<div class="in"><h1>تعلّم بالصور</h1><p class="lead">اضغط أي صورة لتسمع اسمها بالبرتغالية. تنفع لكل الأعمار، ولا تحتاج أن تعرف القراءة.</p><label class="lbl" for="pf">ابحث عن شيء</label><input id="pf" type="search" placeholder="مثال: قط، casa، تفاحة" autocomplete="off"><div id="pr"></div><div id="pg" class="cts">${P.map(x => tile('#/p/' + x.id, x.w[0].e, x.ar, x.pt, x.w.length + ' صورة')).join('')}${tile('#/p/tudo~ouvir', '🎲', 'العب بكل الصور', 'Tudo junto', ALL.length + ' صورة')}</div></div>`;
    $('#pf').oninput = e => { const f = Core.fold(e.target.value), r = f ? ALL.filter(w => Core.fold(w.p + ' ' + w.a).includes(f)).slice(0, 24) : []; $('#pg').hidden = !!f; $('#pr').innerHTML = f ? `<div class="pcs">${r.map(card).join('') || '<p>لا توجد صورة بهذا الاسم. جرّب المترجم.</p>'}</div>` : ''; };
    return;
  }
  const i = P.indexOf(c), nx = P[i + 1];
  main.innerHTML = `<div class="in"><p class="crumb"><a href="#/p">الصور</a></p><h1>${c.ar}<span class="sub" lang="pt-BR" dir="ltr" style="text-align:right">${c.pt}</span></h1><nav class="tabs wrap" aria-label="طريقة التعلم">${MODES.filter(x => c.id !== 'tudo' || x[0] !== 'ver').map(x => `<a href="#/p/${c.id}~${x[0]}"${x[0] === m ? ' aria-current="page"' : ''}>${x[1]}${S.pic[c.id + '~' + x[0]] ? ' ' + '★'.repeat(stars(S.pic[c.id + '~' + x[0]])) : ''}</a>`).join('')}</nav><div id="pb"></div>${nx ? `<nav class="pn"><span></span><a class="btn line" href="#/p/${nx.id}">التالي: ${nx.ar}</a></nav>` : ''}</div>`;
  const box = $('#pb');
  if (m === 'grande') return big(box, c);
  if (m === 'ouvir' || m === 'ler' || m === 'montar') return game(box, c, m);
  box.innerHTML = `<div class="row"><button class="btn" id="pall">شغّل كل الأسماء</button></div><div class="pcs">${c.w.map(card).join('')}</div>`;
  $('#pall').onclick = () => speakAll($$('.pcs .im'));
}
function big(box, c) {
  let i = 0, auto = false;
  const show = async () => {
    const w = c.w[i];
    box.innerHTML = `<div class="bigc"><button type="button" class="im" data-say="${esc(w.p)}" aria-label="استمع إلى: ${esc(w.a)}">${pic(w.e, 220)}</button>${pt(w.p)}<div>${syls(w.n)}</div>${pron(w.p)}<b class="ar">${esc(w.a)}</b><div class="row"><button class="btn line" id="bp">السابق</button><button class="btn" id="bn">التالي</button><button class="btn gold" id="ba">${auto ? 'أوقف العرض' : 'عرض تلقائي'}</button></div><p>${i + 1} من ${c.w.length}</p></div>`;
    const go = d => { stop(); i = (i + d + c.w.length) % c.w.length; show(); }, im = $('.im', box);
    $('#bp').onclick = () => { auto = false; go(-1); }; $('#bn').onclick = () => { auto = false; go(1); };
    $('#ba').onclick = () => { auto = !auto; stop(); show(); };
    const ok = await speak(w.p, im);
    if (!auto || !im.isConnected) return;
    if (!ok) { auto = false; $('#ba').textContent = 'عرض تلقائي'; return; }
    setTimeout(() => { if (auto && im.isConnected) go(1); }, 1300);
  };
  show();
}
function game(box, c, m) {
  const one = w => /^[a-zà-ÿ]{2,10}$/i.test(w.n), pool = m === 'montar' ? c.w.filter(one) : c.w, N = Math.min(10, pool.length), qs = mixUp(pool).slice(0, N), key = c.id + '~' + m;
  let k = 0, ok = 0;
  const end = () => {
    const r = ok / N; S.pic[key] = Math.max(r, S.pic[key] || 0); save();
    box.innerHTML = `<div class="bigc">${pic(r >= .7 ? '🏆' : '💪', 150)}<p class="stars" aria-label="${stars(r)} من 3 نجوم">${'★'.repeat(stars(r))}<i>${'★'.repeat(3 - stars(r))}</i></p><h2>${ok} من ${N}</h2><p>${r === 1 ? 'ممتاز! كلها صحيحة.' : r >= .7 ? 'أحسنت! جرّب مرة ثانية لتكمل النجوم.' : 'بداية جيدة. ارجع إلى الصور ثم العب من جديد.'}</p><div class="row"><button class="btn" id="ag">العب من جديد</button>${c.id === 'tudo' ? '' : `<a class="btn line" href="#/p/${c.id}">ارجع إلى الصور</a>`}</div></div>`;
    $('#ag').onclick = () => game(box, c, m);
  };
  const done = (w, good) => {
    if (good) ok++;
    $('#gf').innerHTML = `<p class="fb ${good ? '' : 'bad'}"><b>${good ? 'صحيح!' : 'الجواب:'}</b> ${pt(w.p)} ${esc(w.a)}</p><button class="btn" id="gn">${k + 1 < N ? 'التالي' : 'النتيجة'}</button>`;
    speak(w.p, $('#gf .pt')); $('#gn').onclick = () => { stop(); ++k < N ? ask() : end(); }; $('#gn').focus({ preventScroll: true });
  };
  const ask = () => {
    const w = qs[k], head = `<p>${k + 1} من ${N}</p>`;
    if (m === 'montar') {
      box.innerHTML = `<div class="bigc">${head}<button type="button" class="im" data-say="${esc(w.p)}" aria-label="استمع إلى: ${esc(w.a)}">${pic(w.e, 150)}</button><b class="ar">${esc(w.a)}</b><p>اضغط الحروف بالترتيب. اضغط الصورة لتسمع الكلمة.</p><div class="bld" dir="ltr" aria-label="كلمتك"></div><div class="bank" dir="ltr">${mixUp([...w.n]).map(x => `<button type="button" lang="pt-BR">${esc(x)}</button>`).join('')}</div><div id="gf" role="status"></div></div>`;
      const bld = $('.bld', box), bank = $('.bank', box); let over = false;
      box.firstElementChild.onclick = e => {
        const b = e.target.closest('.bld button, .bank button'); if (!b || over) return;
        (b.parentNode === bank ? bld : bank).append(b);
        if (bank.children.length) return;
        over = true; const good = $$('button', bld).map(x => x.textContent).join('') === w.n; bld.classList.add(good ? 'y' : 'n'); done(w, good);
      };
      return;
    }
    const near = mixUp(c.w.filter(x => x.e !== w.e && x.n !== w.n && x.a !== w.a)).slice(0, 3);
    box.innerHTML = `<div class="bigc">${head}${m === 'ouvir' ? `<button type="button" class="btn big" data-say="${esc(w.p)}">اسمع الكلمة</button>` : `<p class="word" lang="pt-BR" dir="ltr">${esc(w.p)}</p>`}<div class="g4">${mixUp([w, ...near]).map(x => `<button type="button" data-n="${esc(x.n)}" aria-label="${esc(x.a)}">${pic(x.e)}</button>`).join('')}</div><div id="gf" role="status"></div></div>`;
    $$('.g4 button', box).forEach(b => b.onclick = () => {
      $$('.g4 button', box).forEach(x => { x.disabled = true; if (x.dataset.n === w.n) x.classList.add('y'); });
      const good = b.dataset.n === w.n; if (!good) b.classList.add('n'); done(w, good);
    });
    if (m === 'ouvir') speak(w.p, $('.big', box));
  };
  ask();
}

/* ---------- الحروف ---------- */
const first = x => byN.get(x.s.find(s => s.w.length).w[0]);
const both = l => l.length > 1 ? `${l[0]}${l.slice(1).toLowerCase()} ${l.toLowerCase()}` : `${l} ${l.toLowerCase()}`;
function letters(id) {
  const x = L.find(y => y.l === id);
  if (!x) {
    const grid = a => `<div class="lts">${a.map(y => { const w = first(y); return `<div><button type="button" class="im" data-say="${esc(letterSay(y.l))}" aria-label="استمع إلى الحرف ${y.l} ومثاله"><b dir="ltr">${both(y.l)}</b>${pic(w.e)}<span lang="pt-BR" dir="ltr">${esc(w.n)}</span><small>${esc(w.a)}</small></button><a href="#/b/${encodeURIComponent(y.l)}">كيف يُلفظ؟</a></div>`; }).join('')}</div>`;
    main.innerHTML = `<div class="in"><h1>الحروف</h1><p class="lead">اضغط الحرف لتسمع اسمه ثم كلمة تبدأ به أو تحتويه. وافتح «كيف يُلفظ؟» لتتعلم كل أصواته بأمثلة مصورة. ولقواعد الحروف الصامتة والمركبة افتح <a href="#/s">أسرار النطق</a>.</p><div class="row"><button class="btn" id="lall">شغّل كل الحروف</button></div><h2 style="margin-top:24px">الأبجدية</h2>${grid(L.slice(0, 26))}<h2>حروف مركبة وأصوات من الأنف</h2>${grid(L.slice(26))}</div>`;
    $('#lall').onclick = () => speakAll($$('.lts .im'));
    return;
  }
  const i = L.indexOf(x), pv = L[i - 1], nx = L[i + 1], link = (y, t, c) => y ? `<a class="btn ${c}" href="#/b/${encodeURIComponent(y.l)}">${t}: ${y.l}</a>` : '<span></span>';
  main.innerHTML = `<article class="in"><p class="crumb"><a href="#/b">الحروف</a></p><div class="ltop"><h1 lang="pt-BR" dir="ltr">${both(x.l)}</h1><div><p>${i < 26 ? 'اسم الحرف' : 'الصوت'}: ${pt(x.say)}</p><button type="button" class="btn" data-say="${esc(letterSay(x.l))}">اسمعه مع مثال</button></div></div>${x.s.map(s => `<section class="blk"><h2>${esc(s.h)}</h2><div class="bd"><p>${fx(s.d)}</p>${mixBtn}</div><div class="pcs">${s.w.map(n => card(byN.get(n))).join('')}</div></section>`).join('')}<nav class="pn" aria-label="التنقل بين الحروف">${link(pv, 'السابق', 'line')}${link(nx, 'التالي', '')}</nav></article>`;
}
Object.assign(window.Sections, { p: pics, b: letters });
if (/^#\/[pb](\/|$)/.test(location.hash)) route();
})();
