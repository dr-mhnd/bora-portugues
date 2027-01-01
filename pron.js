// محرك القراءة: يقسّم الكلمة إلى مقاطع، يحدد المنبور، ويكتب تقريب النطق البرازيلي بالعربية.
// الناتج تقريبي (لا يميّز e/o المفتوحة من المغلقة)، والصوت هو المرجع.
window.Pron = (() => {
  const V = 'aeiouáéíóúâêôãõàü', AC = /[áéíóúâêô]/, isV = c => !!c && V.includes(c);
  const base = c => ({ á: 'a', â: 'a', ã: 'a', à: 'a', é: 'e', ê: 'e', í: 'i', ó: 'o', ô: 'o', õ: 'o', ú: 'u', ü: 'u' }[c] || c);
  const WEAK = new Set('o a os as um de do da dos das em no na nos nas e ou que se me te lhe por para pra pro ao aos com lo la los las'.split(' '));
  const FIX = { yakisoba: 'ياكي*سو*با', pizza: '*پيتْ*سا', waffle: '*وا*فو', short: '*شور*تْشي', videogame: 'ڤيديو*گي*مي', muito: '*موي(ن)*تو', muita: '*موي(ن)*تا', muitos: '*موي(ن)*توس', muitas: '*موي(ن)*تاس', é: '*إ*', e: 'إي', um: 'أو(ن)', que: 'كي', por: 'پور', às: 'آس', à: 'آ', mas: '*مايس*', luz: '*لويس*', internet: 'إي(ن)تير*ني*تْشي', advogado: 'آدْجيڤو*گا*دو', advogada: 'آدْجيڤو*گا*دا', futebol: 'فوتْشي*بو*و', ela: '*إ*لا', elas: '*إ*لاس', porque: 'پور*كي*', demais: 'دْجي*مايس*', desculpa: 'دْجيس*كو*پا', desculpe: 'دْجيس*كو*پي', descanso: 'دْجيس*كا(ن)*سو', devagar: 'دْجيڤا*گاهـ*', feio: '*في*يو', feia: '*في*يا', meio: '*مي*يو', meia: '*مي*يا', cheio: '*شي*يو', cheia: '*شي*يا' };
  const KS = /^(táxi|táxis|fixo|fixa|anexo|sexo|oxig|nexo|complex|reflex|tóxic|intoxic)/, SS = /^(próxim|máxim|trouxe|aproxim|auxíl)/;
  const QW = /^(cinquent|tranquil|frequent|frequên|consequên|linguiç|pingui|bilíngu|sequestr|aguent)/;
  const GROUP = new Set('pr br tr dr cr gr fr vr pl bl cl gl fl tl'.split(' '));

  function graph(w) { // الحروف ← وحدات صوتية مكتوبة
    const r = []; let i = 0;
    while (i < w.length) {
      const two = w.slice(i, i + 2), nx = w[i + 2];
      if (/^(ch|lh|nh|rr|ss)$/.test(two) || (/^[qg]u$/.test(two) && isV(nx))) { r.push({ g: two }); i += 2; }
      else { r.push({ g: w[i], v: isV(w[i]) }); i++; }
    }
    return r;
  }
  function nuclei(G) { // تجميع الحركات المركبة
    const N = [];
    for (let i = 0; i < G.length; i++) {
      if (!G[i].v) continue;
      const a = G[i].g, b = G[i + 1], c = G[i + 2], d = G[i + 3];
      let len = 1;
      if (b?.v) {
        if ((a === 'ã' && /[oe]/.test(b.g)) || (a === 'õ' && b.g === 'e')) len = 2;
        else if (/[iu]/.test(b.g) && base(a) !== b.g) {
          const closed = c && /^[mnlrz]$/.test(c.g) && (!d || !d.v), split = c?.g === 'nh' || closed || (c?.g === 'u' && c === G[G.length - 1]);
          if (!split) len = 2;
        }
      }
      N.push({ i, len }); i += len - 1;
    }
    return N;
  }
  function stress(w, G, N) {
    const has = re => N.findIndex(n => G.slice(n.i, n.i + n.len).some(x => re.test(x.g)));
    let k = has(AC); if (k >= 0) return k;
    k = has(/[ãõ]/); if (k >= 0) return k;
    if (N.length < 2) return 0;
    const last = N[N.length - 1], plain = last.len === 1 && /(?:[aeo]s?|[ae]m|ens)$/.test(w);
    return plain ? N.length - 2 : N.length - 1;
  }
  function split(w) {
    w = w.toLowerCase().normalize('NFC');
    const G = graph(w), N = nuclei(G);
    if (!N.length) return { G, N, st: 0, syl: [{ a: 0, b: G.length }] };
    const st = stress(w, G, N), cut = [0];
    for (let k = 1; k < N.length; k++) {
      const s = N[k - 1].i + N[k - 1].len, e = N[k].i, n = e - s;
      if (n <= 1) cut.push(s); else cut.push(GROUP.has(G[e - 2].g + G[e - 1].g) ? e - 2 : e - 1);
    }
    let syl = cut.map((a, k) => ({ a, b: cut[k + 1] ?? G.length, n: N[k] })), s2 = st;
    // نهايات مثل família وhistória مقطع واحد
    const L = syl.length;
    if (L > 2 && st < L - 2 && syl[L - 1].a === N[L - 1].i && /^[iu]$/.test(G[N[L - 2].i].g) && N[L - 2].len === 1) { syl[L - 2] = { ...syl[L - 2], b: syl[L - 1].b }; syl.pop(); }
    return { w, G, N, st: s2, syl };
  }
  function letters(P) {
    const { w, G, N, st } = P, nuc = new Map(N.map((n, k) => [n.i, { ...n, k }])), out = Array(G.length).fill('');
    const C = { b: 'ب', ç: 'س', d: 'د', f: 'ف', j: 'ج', k: 'ك', m: 'م', n: 'ن', p: 'پ', t: 'ت', v: 'ڤ', w: 'و', y: 'ي', ch: 'ش', lh: 'لْي', nh: 'نْي', rr: 'ه', ss: 'س', h: '' };
    const g = i => G[i]?.g, soft = i => !!G[i] && /[eiéêíy]/.test(g(i));
    const iLike = i => /^[ií]$/.test(g(i) || '') || (g(i) === 'e' && (i === G.length - 1 || (i === G.length - 2 && g(i + 1) === 's')) && !(N.length > 1 && nuc.get(i)?.k === st));
    const nasal = i => /^[mn]$/.test(g(i) || '') && (i === G.length - 1 || !G[i + 1].v) && G[i - 1]?.v;
    for (let i = 0; i < G.length; i++) {
      const x = g(i), nx = G[i + 1], pv = G[i - 1], end = i === G.length - 1;
      if (G[i].v) {
        const n = nuc.get(i); if (!n) continue;
        const after = pv?.v, pb = pv && base(pv.g), b = base(x); let s;
        if (b === 'a') s = !pv || pv.g === 'h' ? 'آ' : after && /[ao]/.test(pb) ? 'آ' : 'ا';
        else if (b === 'e' || b === 'i') s = !pv || pv.g === 'h' || after ? 'إي' : 'ي';
        else s = !pv || pv.g === 'h' ? 'أو' : after ? (/[ie]/.test(pb) ? 'و' : 'أو') : 'و';
        if (n.len === 2) { const z = base(g(i + 1)); s += x === 'ã' ? (z === 'o' ? 'و(ن)' : 'ي(ن)') : x === 'õ' ? 'ي(ن)' : z === 'i' ? 'ي' : 'و'; }
        else if (/[ãõ]/.test(x)) s += '(ن)';
        const q = i + n.len;
        if (nasal(q)) s += (q === G.length - 1 && g(q) === 'm' && x === 'a') ? 'و(ن)' : '(ن)';
        out[i] = s; continue;
      }
      if (nasal(i)) continue;
      if (x === 'd' || x === 't') out[i] = iLike(i + 1) ? (x === 'd' ? 'دْج' : 'تْش') : C[x];
      else if (x === 'c') out[i] = soft(i + 1) ? 'س' : 'ك';
      else if (x === 'g') out[i] = soft(i + 1) ? 'ج' : 'گ';
      else if (x === 'qu') out[i] = /[aoáãâóô]/.test(nx.g) || QW.test(w) ? 'كْو' : 'ك';
      else if (x === 'gu') out[i] = /[aoáãâóô]/.test(nx.g) || QW.test(w) ? 'گْو' : 'گ';
      else if (x === 'l') out[i] = end || !nx.v && nx.g !== 'h' ? 'و' : 'ل';
      else if (x === 'r') out[i] = !pv || /^[nls]$/.test(pv.g) ? 'ه' : end ? 'هـ' : 'ر';
      else if (x === 's') out[i] = nx && /^[cç]$/.test(nx.g) && (nx.g === 'ç' || soft(i + 2)) ? '' : (pv?.v && nx?.v) || (nx && /^([bdgmnvlr]|gu)$/.test(nx.g)) ? 'ز' : 'س';
      else if (x === 'z') out[i] = end ? 'س' : 'ز';
      else if (x === 'x') out[i] = KS.test(w) ? 'كس' : SS.test(w) ? 'س' : nx?.g === 'c' && soft(i + 2) ? '' : nx && !nx.v ? 'س' : i === 1 && pv.g === 'e' && nx ? 'ز' : 'ش';
      else if (x === 'h') out[i] = '';
      else out[i] = C[x] ?? x;
    }
    return out;
  }
  const squeeze = s0 => { const s = s0.replace(/^إيس$/, 'إس'); return s.replace(/يي+/g, 'ي').replace(/وو+/g, 'و').replace(/يْي/g, 'ي'); };
  function word(w) {
    const k = w.toLowerCase().normalize('NFC'), P = split(k), o = letters(P);
    const syl = P.syl.map(s => P.G.slice(s.a, s.b).map(x => x.g).join(''));
    const weak = WEAK.has(k), ar = FIX[k] || P.syl.map((s, i) => { const t = squeeze(o.slice(s.a, s.b).join('')); return i === P.st && !weak ? `*${t}*` : t; }).join('');
    return { syl, st: weak ? -1 : P.st, ar };
  }
  const RE = /[a-zà-öø-ÿ]+/gi;
  return { word, RE, text: t => t.normalize('NFC').replace(RE, w => word(w).ar).replace(/\?/g, '؟').replace(/,/g, '،').replace(/;/g, '؛') };
})();
