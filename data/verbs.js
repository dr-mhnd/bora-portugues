// مصرّف الأفعال. الأشخاص: eu · você/ele/ela/a gente · nós · vocês/eles
// الاستثناءات فقط: pr مضارع · pf تام · im ناقص · sp منصوب المضارع · fs جذر المستقبل · pp المفعول
window.Verbs = (() => {
  const R = [
    ['ser', 'يكون (هوية)', { pr: 'sou é somos são', pf: 'fui foi fomos foram', im: 'era era éramos eram', sp: 'seja seja sejamos sejam' }],
    ['estar', 'يكون (حالة)', { pr: 'estou está estamos estão', pf: 'estive esteve estivemos estiveram', sp: 'esteja esteja estejamos estejam' }],
    ['ter', 'يملك / عنده', { pr: 'tenho tem temos têm', pf: 'tive teve tivemos tiveram', im: 'tinha tinha tínhamos tinham' }],
    ['ir', 'يذهب', { pr: 'vou vai vamos vão', pf: 'fui foi fomos foram', im: 'ia ia íamos iam', sp: 'vá vá vamos vão' }],
    ['vir', 'يأتي', { pr: 'venho vem vimos vêm', pf: 'vim veio viemos vieram', im: 'vinha vinha vínhamos vinham', pp: 'vindo' }],
    ['fazer', 'يفعل / يصنع', { pr: 'faço faz fazemos fazem', pf: 'fiz fez fizemos fizeram', fs: 'far', pp: 'feito' }],
    ['dizer', 'يقول', { pr: 'digo diz dizemos dizem', pf: 'disse disse dissemos disseram', fs: 'dir', pp: 'dito' }],
    ['trazer', 'يُحضر', { pr: 'trago traz trazemos trazem', pf: 'trouxe trouxe trouxemos trouxeram', fs: 'trar' }],
    ['poder', 'يستطيع', { pr: 'posso pode podemos podem', pf: 'pude pôde pudemos puderam' }],
    ['querer', 'يريد', { pr: 'quero quer queremos querem', pf: 'quis quis quisemos quiseram', sp: 'queira queira queiramos queiram' }],
    ['saber', 'يعرف (معلومة)', { pr: 'sei sabe sabemos sabem', pf: 'soube soube soubemos souberam', sp: 'saiba saiba saibamos saibam' }],
    ['ver', 'يرى', { pr: 'vejo vê vemos veem', pf: 'vi viu vimos viram', pp: 'visto' }],
    ['dar', 'يعطي', { pr: 'dou dá damos dão', pf: 'dei deu demos deram', sp: 'dê dê demos deem' }],
    ['pôr', 'يضع', { pr: 'ponho põe pomos põem', pf: 'pus pôs pusemos puseram', im: 'punha punha púnhamos punham', fs: 'por', pp: 'posto' }],
    ['ler', 'يقرأ', { pr: 'leio lê lemos leem' }],
    ['sair', 'يخرج', { pr: 'saio sai saímos saem', pf: 'saí saiu saímos saíram', im: 'saía saía saíamos saíam', pp: 'saído' }],
    ['cair', 'يسقط', { pr: 'caio cai caímos caem', pf: 'caí caiu caímos caíram', im: 'caía caía caíamos caíam', pp: 'caído' }],
    ['dormir', 'ينام', { pr: 'durmo dorme dormimos dormem' }],
    ['sentir', 'يشعر', { pr: 'sinto sente sentimos sentem' }],
    ['preferir', 'يفضّل', { pr: 'prefiro prefere preferimos preferem' }],
    ['seguir', 'يتبع', { pr: 'sigo segue seguimos seguem' }],
    ['conseguir', 'يتمكن', { pr: 'consigo consegue conseguimos conseguem' }],
    ['servir', 'يخدم / يصلح', { pr: 'sirvo serve servimos servem' }],
    ['pedir', 'يطلب', { pr: 'peço pede pedimos pedem' }],
    ['ouvir', 'يسمع', { pr: 'ouço ouve ouvimos ouvem' }],
    ['subir', 'يصعد', { pr: 'subo sobe subimos sobem' }],
    ['perder', 'يخسر / يضيّع', { pr: 'perco perde perdemos perdem' }],
    ['conhecer', 'يعرف (شخصاً/مكاناً)'], ['esquecer', 'ينسى'], ['odiar', 'يكره', { pr: 'odeio odeia odiamos odeiam', sp: 'odeie odeie odiemos odeiem' }],
    ['passear', 'يتنزّه', { pr: 'passeio passeia passeamos passeiam', sp: 'passeie passeie passeemos passeiem' }],
    ['abrir', 'يفتح', { pp: 'aberto' }], ['escrever', 'يكتب', { pp: 'escrito' }], ['pagar', 'يدفع', { pp: 'pago' }],
    ['falar', 'يتكلم'], ['morar', 'يسكن'], ['trabalhar', 'يعمل'], ['estudar', 'يدرس'], ['gostar', 'يحب (de)'], ['precisar', 'يحتاج (de)'], ['achar', 'يظن / يجد'], ['ficar', 'يبقى / يصير'], ['chegar', 'يصل'], ['começar', 'يبدأ'], ['comprar', 'يشتري'], ['ajudar', 'يساعد'], ['esperar', 'ينتظر / يأمل'], ['tomar', 'يتناول / يأخذ'], ['olhar', 'ينظر'], ['andar', 'يمشي'], ['brincar', 'يلعب'], ['jogar', 'يلعب (لعبة)'], ['ligar', 'يتصل / يشغّل'], ['viajar', 'يسافر'], ['acordar', 'يستيقظ'], ['descansar', 'يستريح'],
    ['comer', 'يأكل'], ['beber', 'يشرب'], ['vender', 'يبيع'], ['correr', 'يركض'], ['aprender', 'يتعلم'], ['entender', 'يفهم'], ['responder', 'يجيب'], ['viver', 'يعيش'], ['dever', 'يجب / يدين'], ['partir', 'يغادر'], ['decidir', 'يقرر'], ['assistir', 'يشاهد (a)'], ['dirigir', 'يقود']
  ];
  const T = [['pr', 'المضارع', 'Presente'], ['pf', 'الماضي التام', 'Pretérito perfeito'], ['im', 'الماضي الناقص', 'Pretérito imperfeito'], ['fu', 'المستقبل', 'Futuro do presente'], ['co', 'الشرطي', 'Futuro do pretérito'], ['sp', 'المضارع المنصوب', 'Presente do subjuntivo'], ['si', 'الماضي المنصوب', 'Imperfeito do subjuntivo'], ['sf', 'مستقبل المنصوب', 'Futuro do subjuntivo'], ['ip', 'المصدر المصرّف', 'Infinitivo pessoal']];
  const P = ['eu', 'você / ele / a gente', 'nós', 'vocês / eles'];
  const strong = new Set(['ser', 'ir', 'estar', 'ter', 'vir', 'fazer', 'dizer', 'trazer', 'poder', 'querer', 'saber', 'dar', 'pôr']);
  function conj([inf, ar, o = {}]) {
    const cl = inf === 'pôr' ? 'e' : inf.slice(-2, -1), s = inf.slice(0, -2), j = (b, e) => e.split(' ').map(x => b + x), sp = x => x && x.split(' '), c = {};
    const e = cl === 'a' ? (/c$/.test(s) ? s.slice(0, -1) + 'qu' : /g$/.test(s) ? s + 'u' : /ç$/.test(s) ? s.slice(0, -1) + 'c' : s) : s;
    const soft = cl === 'a' ? s : /c$/.test(s) ? s.slice(0, -1) + 'ç' : /g$/.test(s) ? s.slice(0, -1) + 'j' : s;
    c.pr = sp(o.pr) || (cl === 'a' ? j(s, 'o a amos am') : cl === 'e' ? [soft + 'o', ...j(s, 'e emos em')] : [soft + 'o', ...j(s, 'e imos em')]);
    c.pf = sp(o.pf) || (cl === 'a' ? [e + 'ei', ...j(s, 'ou amos aram')] : cl === 'e' ? j(s, 'i eu emos eram') : j(s, 'i iu imos iram'));
    c.im = sp(o.im) || (cl === 'a' ? j(s, 'ava ava ávamos avam') : j(s, 'ia ia íamos iam'));
    const f = o.fs || inf; c.fu = j(f, 'ei á emos ão'); c.co = j(f, 'ia ia íamos iam');
    const b = c.pr[0].slice(0, -1);
    c.sp = sp(o.sp) || (cl === 'a' ? j(e, 'e e emos em') : j(b, 'a a amos am'));
    const r = c.pf[3].slice(0, -3), last = r.slice(-1), stem = r.slice(0, -1);
    const acc = /[íé]/.test(last) ? last : last === 'a' ? 'á' : last === 'i' ? 'í' : last === 'o' ? 'ô' : strong.has(inf) ? 'é' : 'ê';
    c.si = [r + 'sse', r + 'sse', stem + acc + 'ssemos', r + 'ssem'];
    const plain = /(.*)í$/.test(r) ? r.slice(0, -1) + 'i' : r;
    c.sf = [plain + 'r', plain + 'r', plain + 'rmos', r + 'rem'];
    c.ip = inf === 'pôr' ? ['pôr', 'pôr', 'pormos', 'porem'] : [inf, inf, inf + 'mos', /[ac]air$|^sair$|^cair$/.test(inf) ? s + 'írem' : inf + 'em'];
    return { inf, ar, c, ger: inf === 'pôr' ? 'pondo' : inf.slice(0, -1) + 'ndo', pp: o.pp || s + (cl === 'a' ? 'ado' : 'ido'), imp: { f: c.sp[1], s: inf === 'ser' ? 'seja' : inf === 'estar' ? 'esteja' : c.pr[1], p: c.sp[3] }, irr: !!(o.pr || o.pf) };
  }
  const all = R.map(conj);
  return { all, T, P, get: i => all.find(v => v.inf === i) };
})();
