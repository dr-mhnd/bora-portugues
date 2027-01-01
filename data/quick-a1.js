// صيغة المحتوى: [[نص برتغالي]] = قابل للسماع · *مقطع* = المقطع المنبور · (ن) = غنّة أنفية
// الخيار الأول في كل سؤال هو الصحيح، والموقع يخلط الترتيب عند العرض.
window.D = [];
D.push({
  lv: 'A1', t: 'التعارف وفعل ser', s: 'Muito prazer!',
  ex: [
    ['فعل ser: من أنا؟', ['العربية تقول «أنا طبيب» بلا فعل، أما البرتغالية فتحتاج فعل الكينونة دائماً: [[Eu sou médico]].', 'نستعمل ser للصفات الثابتة: الاسم والمهنة والجنسية والأصل.', 'المهنة بلا أداة: [[Ela é professora]].']],
    ['السؤال والنفي', ['السؤال بالنغمة فقط دون تغيير الترتيب: [[Você é brasileiro?]]', 'للنفي ضع não قبل الفعل: [[Eu não sou brasileiro]].']]
  ],
  g: [['الضمير', 'ser', 'المعنى'], [['eu', '[[sou]]', 'أنا'], ['você / ele / ela', '[[é]]', 'أنت / هو / هي'], ['nós', '[[somos]]', 'نحن'], ['vocês / eles / elas', '[[são]]', 'أنتم / هم / هن']]],
  w: [
    ['nome', '*نو*مي', 'اسم'], ['prazer', 'پرا*زيـ*هـ', 'تشرفنا'], ['médico', '*مِـ*دْجيكو', 'طبيب'], ['professora', 'پروفي*سو*را', 'معلمة'],
    ['estudante', 'إستو*دا(ن)*تْشي', 'طالب'], ['amigo', 'آ*مي*گو', 'صديق'], ['de onde', 'دْجي *أو(ن)*دْجي', 'من أين'], ['não', '*ناو(ن)*', 'لا']
  ],
  x: ['في حفلة', [
    ['Lia', 'Oi! Qual é o seu nome?', 'مرحباً! ما اسمك؟'], ['Sami', 'Meu nome é Sami. E o seu?', 'اسمي سامي. وأنتِ؟'],
    ['Lia', 'Eu sou a Lia. Você é de onde?', 'أنا ليا. من أين أنت؟'], ['Sami', 'Sou da Jordânia. Sou estudante.', 'من الأردن. أنا طالب.'],
    ['Lia', 'Que legal! Prazer, Sami!', 'رائع! تشرفنا يا سامي!']]],
  note: 'قد تسمع [[tu]] في الجنوب وريو والشمال الشرقي. [[você]] مفهومة في كل مكان، فابدأ بها.',
  f: [['Qual é o seu nome?', 'Como cê chama?', '*كو*مو سي *شا*ما', 'ما اسمك؟'], ['De onde você é?', 'Cê é de onde?', 'سي *إ* دْجي *أو(ن)*دْجي', 'من أين أنت؟'], ['não é?', 'né?', '*نِـ*', 'أليس كذلك؟']],
  p: ['التعريف بالنفس', ['Eu sou Sami.', 'إيو *سو* سامي', 'أنا سامي.'], ['Prazer, pode me chamar de Sami.', 'پرا*زيـ*هـ، *پو*دْجي مي شا*ما*هـ دْجي سامي', 'تشرفنا، نادِني سامي.'], ['Muito prazer em conhecê-lo. Meu nome é Sami Haddad.', '*مُوي(ن)*تو پرا*زيـ*هـ إي(ن) كونيي*سي*لو...', 'سررت جداً بمعرفتك. اسمي سامي حداد.']],
  src: ['للنطق', 'قاموس Forvo الصوتي', 'https://forvo.com/languages/pt/', 'ابحث عن كلمات اليوم واختر متحدثاً من البرازيل.'],
  wr: ['اكتب 4 جمل: اسمك، بلدك، مهنتك، وشيء لست إيّاه (نفي).', 'Meu nome é Sami. Sou da Jordânia. Sou estudante. Eu não sou médico.'],
  q: [
    { q: 'Nós ___ amigos.', o: ['somos', 'são', 'sou'], e: 'nós مع somos.' },
    { q: 'كيف تقول «أنا لست طبيباً»؟', o: ['Eu não sou médico.', 'Eu sou não médico.', 'Não eu médico.'], e: 'não تسبق الفعل مباشرة.' },
    { q: 'né? اختصار لـ:', o: ['não é?', 'nada é?', 'nome é?'], e: 'تُستعمل في آخر الجملة مثل «صح؟».' },
    { q: 'Eles ___ do Brasil.', t: ['são'], e: 'eles مع são.' },
    { q: 'أي جملة صحيحة؟', o: ['Ela é professora.', 'Ela professora.', 'Ela são professora.'], e: 'لا بد من الفعل، وela مع é.' }]
});
D.push({
  lv: 'A1', t: 'كيف حالك؟ ser أم estar', s: 'Tô cansado!',
  ex: [
    ['فعلان لمعنى واحد', ['ser لما يعرّفك: [[Eu sou alto]] أنا طويل.', 'estar للحالة والمكان المؤقت: [[Eu estou cansado]] أنا متعب الآن.', 'الفرق يغيّر المعنى: [[Ele é chato]] هو شخص مزعج، و[[Ele está chato]] هو مزعج اليوم.']],
    ['الصفة تتبع صاحبها', ['الرجل [[cansado]] والمرأة [[cansada]].', 'الصفات المنتهية بـ e لا تتغير: [[triste]]، [[doente]].']]
  ],
  g: [['الضمير', 'الرسمي', 'المنطوق'], [['eu', '[[estou]]', '[[tô]]'], ['você / ele / ela', '[[está]]', '[[tá]]'], ['nós', '[[estamos]]', '[[tamo]]'], ['vocês / eles', '[[estão]]', '[[tão]]']]],
  w: [
    ['cansado', 'كا(ن)*سا*دو', 'متعب'], ['feliz', 'في*ليس*', 'سعيد'], ['triste', '*تريس*تْشي', 'حزين'], ['doente', 'دو*إي(ن)*تْشي', 'مريض'],
    ['com fome', 'كو(ن) *فو*مي', 'جائع'], ['com sede', 'كو(ن) *سي*دْجي', 'عطشان'], ['casa', '*كا*زا', 'بيت'], ['hoje', '*أو*جي', 'اليوم']
  ],
  x: ['رسائل بين صديقين', [
    ['Bia', 'Oi, cê tá em casa?', 'مرحباً، هل أنت في البيت؟'], ['Leo', 'Tô sim. Tô muito cansado hoje.', 'نعم. أنا متعب جداً اليوم.'],
    ['Bia', 'Tá doente?', 'هل أنت مريض؟'], ['Leo', 'Não, tô com fome!', 'لا، أنا جائع!'], ['Bia', 'Então vamos comer!', 'إذاً هيا نأكل!']]],
  note: 'الجوع والعطش والحرّ تأتي مع com: [[Estou com fome]]، حرفياً «أنا مع جوع».',
  f: [['Estou com fome.', 'Tô com fome.', '*تو* كو(ن) *فو*مي', 'أنا جائع.'], ['Está bem.', 'Tá bom.', 'تا *بو(ن)*', 'حسناً.'], ['Onde você está?', 'Cadê você?', 'كا*دي* ڤو*سي*', 'أين أنت؟']],
  p: ['الاعتذار لأنك متعب', ['Estou cansado.', 'إس*تو* كا(ن)*سا*دو', 'أنا متعب.'], ['Tô morto, vou ficar em casa.', '*تو* *مور*تو، *ڤو* في*كاهـ* إي(ن) *كا*زا', 'أنا ميت من التعب، سأبقى في البيت.'], ['Infelizmente não poderei comparecer, pois estou indisposto.', 'إي(ن)فيليز*مي(ن)*تْشي *ناو(ن)* پودي*ري*...', 'للأسف لن أتمكن من الحضور لأنني متوعّك.']],
  src: ['للنطق', 'ترجمة Google بالصوت البرازيلي', 'https://translate.google.com/?sl=pt&tl=ar', 'الصق حوار اليوم واسمعه بالسرعة البطيئة.'],
  wr: ['صف حالتك الآن في 3 جمل بـ estar، وصفة ثابتة فيك بـ ser.', 'Estou em casa. Estou feliz hoje. Estou com sede. Sou alto.'],
  q: [
    { q: 'أنا في البيت:', o: ['Estou em casa.', 'Sou em casa.', 'Sou casa.'], e: 'وجودك في مكان حالة، فنستعمل estar.' },
    { q: 'Ela ___ brasileira.', o: ['é', 'está', 'tá'], e: 'الجنسية صفة ثابتة: ser.' },
    { q: 'امرأة تقول إنها متعبة:', o: ['Estou cansada.', 'Estou cansado.', 'Sou cansada.'], e: 'الصفة تؤنَّث، والحالة مؤقتة.' },
    { q: 'اكتب الصيغة المنطوقة لـ estou', t: ['tô'], e: 'تقال وتُكتب في الرسائل، لا في النص الرسمي.' },
    { q: 'Cadê o café? تعني:', o: ['أين القهوة؟', 'كم سعر القهوة؟', 'هل تريد قهوة؟'], e: 'cadê هي «وين» بالعامية.' }]
});
D.push({
  lv: 'A1', t: 'المذكر والمؤنث والطلب في المقهى', s: 'Um cafezinho, por favor',
  ex: [
    ['الأدوات', ['المعرفة: [[o café]] مذكر، [[a água]] مؤنث. الجمع os وas.', 'النكرة: [[um café]]، [[uma água]].', 'غالباً ما ينتهي بـ o مذكر وبـ a مؤنث. من الاستثناءات: [[o problema]]، [[o dia]].']],
    ['الجمع', ['أضف s بعد الحركة: [[dois cafés]].', 'ão تصبح غالباً ões: [[limão]]، [[limões]]. لكن [[pão]] جمعها [[pães]].']],
    ['الطلب بلطف', ['[[Eu quero]] أريد: مفهومة ومباشرة.', '[[Eu queria]] كنت أريد: ألطف.', '[[Me vê um café?]] هي عبارة البرازيليين عند الكاونتر.']]
  ],
  w: [
    ['cafezinho', 'كافي*زي*نْيو', 'فنجان قهوة صغير'], ['suco', '*سو*كو', 'عصير'], ['conta', '*كو(ن)*تا', 'الحساب'], ['cardápio', 'كار*دا*پيو', 'قائمة الطعام'],
    ['açúcar', 'آ*سو*كاهـ', 'سكر'], ['sem', '*سي(ن)*', 'بدون'], ['com', '*كو(ن)*', 'مع'], ['por favor', 'پور فا*ڤور*', 'من فضلك'], ['pão de queijo', '*پاو(ن)* دْجي *كي*جو', 'خبز بالجبن']
  ],
  x: ['على كاونتر المقهى', [
    ['Atendente', 'Bom dia! Pois não?', 'صباح الخير! تفضل؟'], ['Sami', 'Me vê um café e um pão de queijo, por favor.', 'أعطني قهوة وخبزاً بالجبن من فضلك.'],
    ['Atendente', 'Com açúcar?', 'مع سكر؟'], ['Sami', 'Sem açúcar. Quanto é?', 'بدون سكر. كم الحساب؟'], ['Atendente', 'São doze reais.', 'اثنا عشر ريالاً.']]],
  note: '[[Pois não?]] تبدو نفياً، لكنها تعني «تفضل، كيف أخدمك؟».',
  f: [['Eu gostaria de um café.', 'Me vê um café.', 'مي *ڤي* أو(ن) كا*فِي*', 'أريد قهوة.'], ['Quanto custa?', 'Quanto é?', '*كْوا(ن)*تو *إ*', 'كم السعر؟'], ['A conta, por favor.', 'Fecha a conta pra mim?', '*فِـ*شا آ *كو(ن)*تا پرا مي(ن)', 'الحساب من فضلك.']],
  p: ['طلب الحساب', ['A conta, por favor.', 'آ *كو(ن)*تا، پور فا*ڤور*', 'الحساب من فضلك.'], ['Moço, fecha a conta pra gente?', '*مو*سو، *فِـ*شا آ *كو(ن)*تا پرا *جي(ن)*تْشي', 'لو سمحت، تحسب لنا؟'], ['Por gentileza, o senhor poderia trazer a conta?', 'پور جي(ن)تْشي*لي*زا، أو سي*نْيور* پودي*ري*ا ترا*زيهـ*...', 'لطفاً، هل يمكن لحضرتك إحضار الحساب؟']],
  src: ['أغنية', 'Águas de Março (Elis & Tom)', 'https://www.youtube.com/results?search_query=elis+tom+aguas+de+marco', 'أغنية مليئة بالأسماء مع é. التقط خمس كلمات تعرفها.'],
  wr: ['اطلب مشروباً وطعاماً بلطف، ثم اسأل عن السعر واطلب الحساب.', 'Bom dia! Eu queria um suco e um pão de queijo, por favor. Quanto é? A conta, por favor.'],
  q: [
    { q: '___ problema', o: ['o', 'a', 'uma'], e: 'problema مذكر رغم انتهائها بـ a.' },
    { q: 'جمع pão:', o: ['pães', 'pões', 'pãos'], e: 'pão من الاستثناءات: pães.' },
    { q: 'Pois não? من البائع تعني:', o: ['كيف أخدمك؟', 'لا يوجد', 'لست متأكداً'], e: 'عبارة ترحيب مهذبة.' },
    { q: 'ترجم: «بدون سكر»', t: ['sem açúcar'], e: 'sem بدون، com مع.' },
    { q: 'أيّها الألطف؟', o: ['Eu queria um café, por favor.', 'Eu quero um café.', 'Café!'], e: 'queria صيغة ماضٍ تُستعمل للتلطيف.' }]
});
D.push({
  lv: 'A1', t: 'يومي العادي: أفعال ar وer وir', s: 'A gente trabalha muito',
  ex: [
    ['ثلاث مجموعات', ['احذف النهاية وأضف نهاية الضمير. كل الأفعال المنتظمة تتبع الجدول.', 'الضمير eu نهايته o دائماً: [[eu falo]]، [[eu como]]، [[eu abro]].']],
    ['a gente بدل nós', ['في الكلام يقول البرازيليون [[a gente]] بمعنى «نحن».', 'انتبه: تأخذ فعل المفرد. [[A gente mora aqui]] وليس moramos.']],
    ['ما يحدث الآن', ['estar + فعل منتهٍ بـ ndo: [[Estou trabalhando]] أنا أعمل الآن.', 'لا تقل estou a trabalhar، فهذه برتغالية أوروبية.']]
  ],
  g: [['', 'falar', 'comer', 'abrir'], [['eu', '[[falo]]', '[[como]]', '[[abro]]'], ['você / a gente', '[[fala]]', '[[come]]', '[[abre]]'], ['nós', '[[falamos]]', '[[comemos]]', '[[abrimos]]'], ['vocês / eles', '[[falam]]', '[[comem]]', '[[abrem]]']]],
  w: [
    ['acordar', 'آكور*داهـ*', 'يستيقظ'], ['trabalhar', 'ترابا*لْياهـ*', 'يعمل'], ['morar', 'مو*راهـ*', 'يسكن'], ['estudar', 'إستو*داهـ*', 'يدرس'],
    ['cedo', '*سي*دو', 'باكراً'], ['tarde', '*تار*دْجي', 'متأخراً'], ['sempre', '*سي(ن)*پري', 'دائماً'], ['às vezes', 'آس *ڤي*زيس', 'أحياناً']
  ],
  x: ['يوم كارلا', [
    ['', 'Carla mora em São Paulo e trabalha num hospital.', 'تسكن كارلا في ساو باولو وتعمل في مستشفى.'], ['', 'Ela acorda cedo e toma café com o marido.', 'تستيقظ باكراً وتفطر مع زوجها.'],
    ['', 'À noite, ela estuda inglês.', 'في الليل تدرس الإنجليزية.'], ['', '"A gente trabalha muito, mas sempre janta junto", diz Carla.', '«نعمل كثيراً، لكننا نتعشى معاً دائماً»، تقول كارلا.']]],
  note: '[[tomar café]] تعني غالباً «يفطر»، حتى لو لم تشرب قهوة.',
  f: [['Nós moramos aqui.', 'A gente mora aqui.', 'آ *جي(ن)*تْشي *مو*را آ*كي*', 'نسكن هنا.'], ['Estou trabalhando.', 'Tô trabalhando.', '*تو* ترابا*لْيا(ن)*دو', 'أنا أعمل الآن.'], ['Vamos embora!', 'Bora!', '*بـ*ورا', 'يلا نروح!']],
  p: ['الحديث عن عملك', ['Eu trabalho muito.', 'إيو ترا*با*لْيو *موي(ن)*تو', 'أعمل كثيراً.'], ['A gente rala muito, viu?', 'آ *جي(ن)*تْشي *ها*لا *موي(ن)*تو، *ڤيو*؟', 'نتعب كثيراً في الشغل، ها.'], ['Atuo na área da saúde há cinco anos.', 'آ*تو*و نا *آ*ريا دا سا*أو*دْجي آ *سي(ن)*كو *آ*نوس', 'أعمل في القطاع الصحي منذ خمس سنوات.']],
  src: ['غير رسمي', 'بودكاست Carioca Connection', 'https://www.cariocaconnection.com', 'محادثات بلهجة ريو. اسمع 5 دقائق والتقط a gente وtá.'],
  wr: ['صف يومك في 5 جمل، واستعمل a gente مرة وsempre مرة.', 'Eu acordo cedo. Sempre tomo café em casa. Trabalho num hospital. À noite, eu estudo português. A gente janta tarde.'],
  q: [
    { q: 'A gente ___ português.', o: ['fala', 'falamos', 'falam'], e: 'a gente تأخذ صيغة المفرد.' },
    { q: 'Eu ___ pão. (comer)', t: ['como'], e: 'مع eu النهاية o.' },
    { q: '«أنا أدرس الآن» بالبرازيلية:', o: ['Estou estudando.', 'Estou a estudar.', 'Sou estudando.'], e: 'estar + ndo. الصيغة الثانية أوروبية.' },
    { q: 'tomar café da manhã:', o: ['يفطر', 'يشتري قهوة', 'يستيقظ'], e: 'الفطور هو café da manhã.' },
    { q: 'Eles ___ no Rio.', o: ['moram', 'mora', 'moramos'], e: 'eles مع نهاية am.' }]
});
D.push({
  lv: 'A1', t: 'الأرقام والوقت وفعل ter', s: 'Que horas são?',
  ex: [
    ['ter: عندي', ['[[Eu tenho]] عندي، [[você tem]] عندك، [[a gente tem]] عندنا، [[eles têm]] عندهم.', 'العمر يأتي مع ter: [[Tenho vinte e cinco anos]].', 'في الكلام [[tem]] تعني أيضاً «يوجد»: [[Tem pão?]] والرسمي [[há]].']],
    ['الأرقام', ['1 إلى 10: [[um, dois, três, quatro, cinco, seis, sete, oito, nove, dez]].', 'العشرات: [[vinte]] 20، [[trinta]] 30، [[quarenta]] 40، [[cinquenta]] 50، [[cem]] 100.', 'اربط بـ e: [[trinta e dois]] 32. وللمؤنث: uma وduas.', 'على الهاتف يقولون [[meia]] بدل seis.']],
    ['الوقت', ['[[São três horas]] الساعة الثالثة، لكن [[É uma hora]] للواحدة.', '[[São duas e meia]] الثانية والنصف.', '[[às oito]] عند الثامنة.']]
  ],
  w: [
    ['hora', '*أو*را', 'ساعة'], ['hoje', '*أو*جي', 'اليوم'], ['amanhã', 'آما*نْيا(ن)*', 'غداً'], ['ontem', '*أو(ن)*تي(ن)', 'أمس'],
    ['segunda-feira', 'سي*گو(ن)*دا *في*را', 'الاثنين'], ['sexta-feira', '*سيس*تا *في*را', 'الجمعة'], ['caro', '*كا*رو', 'غالٍ'], ['barato', 'با*را*تو', 'رخيص']
  ],
  x: ['حجز موعد', [
    ['Recepção', 'Clínica Sol, boa tarde!', 'عيادة الشمس، مساء الخير!'], ['Sami', 'Boa tarde! Tem horário na sexta?', 'مساء الخير! هل يوجد موعد الجمعة؟'],
    ['Recepção', 'Tem às dez e meia.', 'يوجد عند العاشرة والنصف.'], ['Sami', 'Perfeito. Quanto custa a consulta?', 'ممتاز. كم تكلفة الكشف؟'],
    ['Recepção', 'Duzentos reais.', 'مئتا ريال.']]],
  note: 'أيام الأسبوع من الاثنين مرقّمة من «الثاني»: [[segunda, terça, quarta, quinta, sexta]]، ثم [[sábado]] و[[domingo]].',
  f: [['Há um banco aqui?', 'Tem um banco aqui?', '*تي(ن)* أو(ن) *با(ن)*كو آ*كي*', 'هل يوجد بنك هنا؟'], ['cinquenta reais', 'cinquenta conto', 'سي(ن)*كْوي(ن)*تا *كو(ن)*تو', 'خمسون ريالاً'], ['Não tenho dinheiro.', 'Tô sem grana.', '*تو* سي(ن) *گرا*نا', 'ليس معي مال.']],
  p: ['السؤال عن الوقت', ['Que horas são?', 'كي *أو*راس *ساو(ن)*؟', 'كم الساعة؟'], ['Cê tem hora aí?', 'سي *تي(ن)* *أو*را آ*إي*؟', 'معك الساعة؟'], ['Com licença, o senhor poderia me informar as horas?', 'كو(ن) لي*سي(ن)*سا، أو سي*نْيور* پودي*ري*ا...', 'عفواً، هل يمكن لحضرتك إخباري بالوقت؟']],
  src: ['رسمي', 'أخبار G1', 'https://g1.globo.com', 'اقرأ العناوين فقط، واستخرج خمسة أرقام واقرأها بصوت عالٍ.'],
  wr: ['اكتب عمرك، وماذا عندك، ومتى تستيقظ، ومتى موعدك غداً.', 'Tenho vinte e cinco anos. Tenho um carro. Acordo às sete. Amanhã tenho consulta às dez e meia.'],
  q: [
    { q: 'عمري 30 سنة:', o: ['Tenho trinta anos.', 'Sou trinta anos.', 'Estou trinta anos.'], e: 'العمر مع ter.' },
    { q: '___ uma hora.', o: ['É', 'São', 'Está'], e: 'الواحدة مفرد.' },
    { q: 'اكتب 42 بالحروف', t: ['quarenta e dois', 'quarenta e duas'], e: 'العشرات ثم e ثم الآحاد.' },
    { q: 'meia في رقم هاتف تعني:', o: ['6', '30', '0.5'], e: 'من meia dúzia أي نصف دزينة.' },
    { q: 'terça-feira هو:', o: ['الثلاثاء', 'الأربعاء', 'الاثنين'], e: 'segunda الاثنين ثم terça.' }]
});
