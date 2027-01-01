// حلقات المحادثات اليومية. الصيغة المختصرة:
//   ep('المعرّف', 'المستوى', 'الموضوع', 'الرمز', 'العنوان', 'Título', 'تمهيد', 'المشهد', 'الشخصية A', 'الشخصية B', `الأسطر`, [الأسئلة])
//   السطر:  A|البرتغالية|الترجمة|رمز
//   تحته شرح الأستاذ (اختياري، ويتوقف عنده الأستاذ وحده):  >كلامه بالبرتغالية|ترجمته|لماذا نقولها|كلام الشارع|ترجمته|القاعدة|الثقافة
//   السطر الذي بلا شرح مكتوب يأخذ شرحاً آلياً لأفعاله وكلماته. الشخصيات بأشكالها في data/cast.js
{
const ep = window.videoEp = (id, lv, tag, e, t, pt, intro, scene, A, B, text, q) => {
  const l = [];
  text.trim().split('\n').forEach(s => {
    if (s[0] !== '>') { const [w, p, a, e] = s.split('|'); return l.push({ w, p, a, e }); }
    const [h, ha, why, st, sta, g, c] = s.slice(1).split('|'); Object.assign(l.at(-1), { key: 1, t: { h: [h, ha], why, s: [st, sta], g, c } });
  });
  window.videosData.push({ id, lv, tag, e, t, pt, in: intro, scene, cast: { A: { n: A }, B: { n: B } }, l, q: q.map(([q, e, ...o]) => ({ q, e, o })) });
};

/* ---------- A1 ---------- */
ep('festa', 'A1', 'تعارف', '🎈', 'تعارف في حفلة', 'Prazer em conhecer', 'سلمى لا تعرف أحداً في الحفلة. ستسمع كيف يبدأ التعارف من كلمة واحدة: Oi.', 'sala', 'Lucas', 'Salma', `
A|Oi! Tudo bem? Eu sou o Lucas.|مرحباً! كيف الحال؟ أنا لوكاس.|👋
>Antes do nome, o brasileiro põe "o" ou "a".|قبل الاسم يضع البرازيلي o أو a.|يبدأ بالتحية ثم اسمه مباشرة، فلا يضطر أحد إلى السؤال.|E aí! Eu sou o Lucas.|هلا! أنا لوكاس.|[[eu sou]] من ser لأن الاسم لا يتغير. والأداة قبل الاسم شائعة في ساو باولو، وتُحذف في مناطق أخرى.|يسلّم البرازيليون بقبلة على الخد أو بمصافحة، بحسب المدينة والألفة.
B|Oi, Lucas! Prazer, eu sou a Salma.|أهلاً لوكاس! تشرفنا، أنا سلمى.|😊
>"Prazer" é curto e educado.|كلمة prazer قصيرة ومهذبة.|[[Prazer]] وحدها تكفي، وهي اختصار [[Muito prazer em conhecer você]].|Prazer!|تشرفنا!|يرد الآخر بـ [[O prazer é meu]] أو [[Prazer]] مرة أخرى.
A|Você é de onde, Salma?|من أين أنتِ يا سلمى؟|🌍
>Na rua, a pergunta vai para o fim: você é de onde?|في الشارع يذهب السؤال إلى الآخر.|ترتيب الكلام اليومي: الفاعل ثم الفعل ثم أداة السؤال.|Cê é de onde?|من وين أنتِ؟|في الكتابة نقول [[De onde você é?]]. الحرف [[de]] لا يُحذف أبداً.
B|Eu sou da Palestina, mas moro aqui em São Paulo.|أنا من فلسطين، لكني أسكن هنا في ساو باولو.|🏙️
>Sou de um país, moro em uma cidade.|أنا من بلد، وأسكن في مدينة.|جملتان تقولهما في كل تعارف: من أين أنت، وأين تسكن.|Sou da Palestina, mas moro aqui em Sampa.|أنا من فلسطين بس ساكنة هون بساو باولو.|[[da]] = de + a لأن Palestina مؤنثة. والمدن بلا أداة غالباً: [[em São Paulo]].
A|Que legal! E o que você faz?|رائع! وماذا تعملين؟|💼
B|Eu sou professora de árabe. E você?|أنا معلمة لغة عربية. وأنت؟|📚
>A profissão vem sem "uma": sou professora.|المهنة تأتي بلا uma.|مع المهن لا نضع أداة، مثل العربية تماماً.|Dou aula de árabe. E você?|بدرّس عربي. وأنت؟|[[sou professora]] وليس sou uma professora. للرجل [[professor]].
A|Eu sou cozinheiro. Trabalho num restaurante.|أنا طباخ. أعمل في مطعم.|👨‍🍳
B|Nossa, que bom! Eu adoro comer!|واو، ما أجمل ذلك! أنا أعشق الأكل!|😋
A|Então vem, a comida está na mesa!|تعالي إذن، الطعام على الطاولة!|🍽️
>"Vem" convida, "venha" é mais formal.|كلمة vem تدعو، وvenha أكثر رسمية.|دعوة ودودة تنهي التعارف وتبدأ الصداقة.|Bora, a comida tá na mesa!|يلا، الأكل عالطاولة!|[[está]] لأن مكان الطعام مؤقت. و[[na]] = em + a.
`, [['ما مهنة سلمى؟', 'قالت: [[Eu sou professora de árabe.]]', 'معلمة عربية', 'طباخة', 'طالبة'], ['كيف تقول: «أنا معلم»؟', 'لا أداة قبل المهنة.', 'Eu sou professor.', 'Eu sou um o professor.', 'Eu estou professor.'], ['قال لك أحدهم اسمه. ماذا ترد؟', '[[Prazer]] تعني تشرفنا.', 'Prazer!', 'De nada!', 'Até logo!']]);

ep('caixa', 'A1', 'تسوّق', '🛒', 'عند صندوق السوبرماركت', 'No caixa do supermercado', 'أسئلة الموظفة عند الصندوق هي نفسها كل مرة. احفظها مع رنا.', 'loja', 'Moça do caixa', 'Rana', `
A|Boa tarde! Você tem cartão da loja?|مساء الخير! هل معك بطاقة المتجر؟|💳
>Ouça só a palavra "cartão" e responda.|التقط كلمة cartão فقط وأجب.|أول سؤال عند الصندوق دائماً. إن لم يكن معك فقل [[Não tenho]].|Tem o cartão da loja?|معك بطاقة المحل؟|[[da loja]] = de + a loja، أي بطاقة «المتجر».|بطاقة المتجر مجانية غالباً وتعطيك خصماً، لكنهم يطلبون رقم CPF.
B|Não, não tenho.|لا، ليس معي.|🙅
>O primeiro "não" responde, o segundo nega.|não الأولى تجيب والثانية تنفي الفعل.|الجواب المنفي الكامل يكرر não مرتين.|Tenho não.|ما معي.|[[não]] قبل الفعل مباشرة: não tenho. تكرار الفعل بدل «نعم» و«لا» عادة برازيلية.
A|Quer CPF na nota?|هل تريدين رقم CPF على الفاتورة؟|🧾
>CPF é um número que todo brasileiro tem.|CPF رقم يملكه كل برازيلي.|يسألونك إن كنت تريد رقمك الضريبي على الفاتورة. إن لم يكن عندك فقل [[Não, obrigada]].|CPF na nota?|CPF عالفاتورة؟|[[na]] = em + a. وnota هنا الفاتورة، لا العلامة.|في بعض الولايات يعيد البرنامج جزءاً من الضريبة لمن يضع رقمه.
B|Não, obrigada. Você tem sacola?|لا، شكراً. هل عندك كيس؟|🛍️
A|Tenho. Quantas sacolas você quer?|نعم عندي. كم كيساً تريدين؟|🔢
>Sacola é feminino: quantas, duas, pequenas.|كلمة sacola مؤنثة: quantas وduas وpequenas.|«Tenho» وحدها تعني نعم. البرازيلي يجيب بالفعل.|Quantas?|كم وحدة؟|[[quantas]] مع المؤنث و[[quantos]] مع المذكر.
B|Duas, por favor.|اثنان من فضلك.|✌️
A|São quarenta e cinco reais e vinte centavos.|الحساب خمسة وأربعون ريالاً وعشرون سنتاً.|💰
>Entre os números, sempre o "e": quarenta e cinco.|بين الأعداد دائماً e.|اسمع العدد الأكبر أولاً، وهو المهم: quarenta.|Deu quarenta e cinco e vinte.|طلعوا خمسة وأربعين وعشرين.|[[quarenta e cinco]] = أربعون وخمسة، بالترتيب المعاكس للعربية.
B|Vou pagar no débito.|سأدفع ببطاقة الخصم المباشر.|💳
>"Débito" sai hoje, "crédito" você paga depois.|débito يُخصم اليوم، وcrédito تدفعه لاحقاً.|سيسألونك [[Débito ou crédito?]] قبل أن تمرر البطاقة.|No débito.|مباشر.|[[vou pagar]] مستقبل قريب: vou + المصدر.
A|Pode aproximar. Prontinho! Bom dia!|قرّبي البطاقة. تمّ! نهارك سعيد!|✅
`, [['ماذا تعني: [[Quer CPF na nota?]]', 'CPF هو الرقم الضريبي، وnota هي الفاتورة.', 'هل تريد رقمك الضريبي على الفاتورة؟', 'هل تريد كيساً؟', 'هل تدفع نقداً؟'], ['كم دفعت رنا؟', '[[quarenta e cinco]] ثم [[vinte centavos]].', '45,20', '54,20', '45,12'], ['أي سؤال صحيح؟', 'كلمة [[sacola]] مؤنثة، فنقول [[quantas]].', 'Quantas sacolas?', 'Quantos sacolas?', 'Quanto sacola?']]);

ep('onibus', 'A1', 'في الشارع', '🚌', 'في موقف الباص', 'No ponto de ônibus', 'كريم يريد الوصول إلى وسط المدينة، ولا يعرف أي باص يأخذ.', 'rua', 'Dona Lourdes', 'Karim', `
B|Com licença, senhora. Este ônibus vai para o centro?|عفواً سيدتي. هل يذهب هذا الباص إلى وسط المدينة؟|🚌
>Comece sempre com "com licença".|ابدأ دائماً بـ com licença.|[[Com licença]] تفتح الكلام مع الغرباء وتطلب بها المرور أيضاً.|Oi, esse ônibus vai pro centro?|مرحبا، هاد الباص بروح عالمركز؟|[[vai para]] = يذهب إلى. وpara + o تصير pro في الكلام.
A|Não, meu filho. Este vai para a praia.|لا يا بني. هذا يذهب إلى الشاطئ.|🏖️
>"Meu filho" é carinho, não é família.|meu filho تعبير ودّ، لا قرابة.|كبار السن ينادون الشباب هكذا، فلا تستغرب.|Não, filho. Esse é o da praia.|لا يا ابني. هاد تبع الشاطئ.|[[meu]] مع المذكر و[[minha]] مع المؤنث: minha filha.
B|E qual ônibus vai para o centro?|وأي باص يذهب إلى وسط المدينة؟|❓
A|O número vinte e três. Ele passa às dez.|رقم ثلاثة وعشرين. يمر الساعة العاشرة.|🕙
>Às dez, às duas, mas à uma.|الساعة العاشرة والثانية بـ às، والواحدة بـ à.|الباص «يمر» [[passa]]، لا «يأتي».|O vinte e três. Passa às dez.|الثلاثة وعشرين. بمر عالعشرة.|[[às]] + الساعة = في الساعة. العلامة على à مهمة في الكتابة.
B|Quanto tempo demora até lá?|كم يستغرق إلى هناك؟|⏱️
>Quanto tempo? Uns vinte minutos.|كم من الوقت؟ حوالي عشرين دقيقة.|[[demorar]] = يستغرق وقتاً. سؤال تحتاجه في كل مواصلات.|Demora muito?|بطوّل؟|[[até lá]] = إلى هناك، و[[quanto tempo]] = كم من الوقت.
A|Uns vinte minutos. É rápido!|حوالي عشرين دقيقة. إنه سريع!|⚡
B|E onde eu desço?|وأين أنزل؟|📍
A|Na praça, depois da igreja.|في الساحة، بعد الكنيسة.|⛪
>Depois de mais "a" vira "depois da".|depois de مع a تصير depois da.|يصف البرازيليون الطريق بالمعالم أكثر من أسماء الشوارع.|Na praça, passando a igreja.|بالساحة، بس تمرق الكنيسة.|[[depois da]] بعد الـ، و[[antes da]] قبل الـ. وna = em + a.
B|Muito obrigado! A senhora é muito gentil.|شكراً جزيلاً! أنتِ لطيفة جداً.|🙏
A|Imagina! Olha, ele está chegando!|العفو! انظر، إنه قادم!|👀
`, [['متى يمر الباص 23؟', 'قالت: [[Ele passa às dez.]]', 'الساعة العاشرة', 'الساعة الثانية', 'بعد عشرين دقيقة'], ['أين ينزل كريم؟', '[[Na praça, depois da igreja.]]', 'في الساحة بعد الكنيسة', 'عند الشاطئ', 'قبل الكنيسة'], ['كيف توقف شخصاً في الشارع لتسأله؟', '[[Com licença]] هي مفتاح الكلام مع الغرباء.', 'Com licença...', 'Bom apetite...', 'Saúde...']]);

ep('manha', 'A1', 'في البيت', '⏰', 'صباح متأخر', 'Acorda, Pedro!', 'آنا توقظ ابنها بيدرو للمدرسة. كل بيت يعرف هذا المشهد.', 'sala', 'Ana', 'Pedro', `
A|Pedro, acorda! Já são sete horas!|بيدرو، استيقظ! صارت الساعة السابعة!|⏰
>"Já" mostra pressa: já são sete!|já تُظهر العجلة.|[[acorda]] أمر مباشر بين أفراد العائلة.|Acorda, menino! Já são sete!|قوم يا ولد! صارت سبعة!|[[são sete horas]] بالجمع، لكن [[é uma hora]] بالمفرد.
B|Ah, mãe... só mais cinco minutos!|آه يا أمي... خمس دقائق فقط!|😴
>"Só mais" pede um pouquinho a mais.|só mais تطلب زيادة صغيرة.|قالب مفيد: [[Só mais um!]] واحد بعد فقط.|Só mais cinco, mãe!|بس خمسة كمان يا ماما!|[[só]] = فقط، و[[mais]] = أكثر.
A|Não! Levanta e toma banho.|لا! انهض واستحم.|🚿
>Tomar banho é "pegar" um banho todo dia.|tomar banho تعني أن تستحم.|أمران متتاليان كما في كل بيت.|Levanta e vai pro banho!|قوم عالحمّام!|[[tomar]] تأتي مع أشياء كثيرة: tomar banho وtomar café وtomar remédio.|كثير من البرازيليين يستحمون مرتين في اليوم أو أكثر بسبب الحر.
B|Mãe, cadê a minha camisa?|أمي، أين قميصي؟|👕
>"Cadê" é "onde está" em uma palavra.|cadê هي onde está في كلمة واحدة.|أكثر كلمة تسمعها في البيت صباحاً.|Cadê minha camisa?|وين قميصي؟|[[cadê]] للكلام فقط، بلا فعل بعدها. في الكتابة [[onde está]].
A|Está na cadeira, filho. Escova os dentes!|إنه على الكرسي يا بني. نظّف أسنانك!|🪥
B|O que tem para o café?|ماذا يوجد للفطور؟|🍞
>"Tem" quer dizer "existe".|tem تعني «يوجد».|[[café]] هنا الفطور كله، لا القهوة وحدها.|Tem o que pra comer?|شو في أكل؟|[[tem]] بمعنى يوجد، للمفرد والجمع. والفطور كاملاً [[café da manhã]].
A|Tem pão, queijo e suco. Come rápido!|يوجد خبز وجبن وعصير. كل بسرعة!|🧀
B|Pronto! Tchau, mãe! Te amo!|جاهز! مع السلامة يا أمي! أحبك!|❤️
>Pronto! Uma palavra para dizer: acabei.|pronto كلمة واحدة تعني: انتهيت.|[[Pronto]] = جاهز أو انتهيت. والبنت تقول [[pronta]].|Tô pronto! Fui!|أنا جاهز! رحت!|[[te amo]]: الضمير قبل الفعل في كلام البرازيل.
A|Pedro! Hoje é sábado!|بيدرو! اليوم السبت!|😂
`, [['أين قميص بيدرو؟', '[[Está na cadeira.]]', 'على الكرسي', 'في الحمّام', 'على السرير'], ['ما المضحك في آخر المشهد؟', 'قالت: [[Hoje é sábado!]] فلا مدرسة.', 'اليوم السبت ولا مدرسة', 'نسي حقيبته', 'الساعة ما زالت الخامسة'], ['كيف تسأل في البيت: أين المفتاح؟', '[[Cadê]] تعني أين هو.', 'Cadê a chave?', 'Quanto é a chave?', 'Quem é a chave?']]);

ep('tenis', 'A1', 'تسوّق', '👟', 'حذاء جديد', 'Um tênis azul', 'عمر يشتري حذاء رياضياً: اللون والمقاس والسعر.', 'loja', 'Vendedora', 'Omar', `
A|Oi! Posso ajudar?|مرحباً! هل أساعدك؟|🙋
>Para só olhar, diga: "Só estou olhando, obrigado".|إن كنت تتفرج فقط فقل: Só estou olhando, obrigado.|سؤال البائعة في كل محل.|Oi! Precisa de ajuda?|أهلين! بدك مساعدة؟|[[posso]] من poder مع أنا، ثم المصدر.
B|Oi! Eu quero um tênis azul.|مرحباً! أريد حذاء رياضياً أزرق.|👟
>A cor vem depois: tênis azul, camisa azul.|اللون يأتي بعد الاسم.|الشيء أولاً ثم لونه، مثل العربية.|Tô procurando um tênis azul.|عم دوّر على حذاء أزرق.|[[tênis]] لا تتغير في الجمع. و[[azul]] جمعها azuis.
A|Que número você calça?|ما مقاس حذائك؟|📏
>Calçar é só para os pés.|calçar للقدم فقط.|للأحذية [[número]]، وللملابس [[tamanho]].|Calça quanto?|أي نمرة بتلبس؟|[[calçar]] للحذاء و[[vestir]] للملابس.|المقاس البرازيلي أصغر من الأوروبي برقمين تقريباً، فجرّب دائماً.
B|Quarenta e um.|واحد وأربعون.|🔢
A|Temos este azul e aquele preto.|عندنا هذا الأزرق وذلك الأسود.|👉
B|Eu gosto deste. Posso experimentar?|يعجبني هذا. هل يمكنني أن أجرّبه؟|🪞
>Gostar sempre pede "de": gosto deste.|gostar تطلب de دائماً.|قبل أن تشتري اسأل [[Posso experimentar?]].|Curti esse. Posso provar?|عجبني هاد. فيني جرّبه؟|[[deste]] = de + este. لا نقول gosto este أبداً.
A|Claro! Ficou bom?|طبعاً! هل جاء مناسباً؟|👌
>Ficou bom? Ficou ótimo!|هل صار مناسباً؟ صار ممتازاً!|[[ficou]] تصف النتيجة بعد التجربة.|E aí, serviu?|شو، طلع قدك؟|[[ficar]] بمعنى صار. و[[serviu]] = كان على المقاس.
B|Está um pouco apertado. Tem maior?|ضيق قليلاً. هل يوجد أكبر؟|😬
>Apertado ou largo: diga o problema.|ضيق أو واسع: قل المشكلة.|تلطّف الشكوى بـ [[um pouco]].|Tá apertado. Tem um maior?|ضيق. في أكبر؟|[[maior]] = أكبر، ولا نقول mais grande.
A|Tenho o quarenta e dois. Custa cento e vinte.|عندي اثنان وأربعون. سعره مئة وعشرون.|🏷️
B|Perfeito! Vou levar!|ممتاز! سآخذه!|🛍️
>"Vou levar" quer dizer: eu compro.|vou levar تعني: سأشتريه.|الجملة التي تنهي أي عملية شراء.|Fechou, vou levar!|تمام، باخده!|[[vou levar]] مستقبل قريب.
`, [['ما مشكلة الحذاء الأول؟', '[[apertado]] = ضيق.', 'ضيق', 'غالٍ', 'لونه أسود'], ['كيف تقول: يعجبني هذا؟', '[[gostar]] + [[de]]، وde + este = deste.', 'Eu gosto deste.', 'Eu gosto este.', 'Eu sou gosto deste.'], ['كم سعر الحذاء؟', '[[cento e vinte]] = 120.', '120', '102', '112']]);

/* ---------- A2 ---------- */
ep('hospital', 'A2', 'صحة', '🏥', 'في الطوارئ', 'No pronto-socorro', 'عمر وقع وآلمه كاحله. الممرضة تسأل، وهو يصف ما حدث بالماضي.', 'clinica', 'Enfermeira', 'Omar', `
A|Boa noite. O que aconteceu?|مساء الخير. ماذا حدث؟|🩺
>Com esta pergunta, responda no passado.|هذا السؤال جوابه بالماضي.|السؤال المعتاد عند وصولك إلى الطوارئ.|Oi, o que houve?|خير، شو صار؟|[[aconteceu]] ماضٍ تام من acontecer. ومرادفه الأقصر [[houve]].|كل شخص في البرازيل، حتى الزائر، يستطيع دخول الطوارئ الحكومية مجاناً ضمن نظام SUS.
B|Eu caí da escada e machuquei o tornozelo.|وقعت عن الدرج وآذيت كاحلي.|🤕
>Não diga "meu tornozelo": diga "o tornozelo".|لا تقل meu tornozelo بل o tornozelo.|حدثان متتاليان بالماضي التام: وقعت ثم تأذيت.|Levei um tombo e machuquei o pé.|وقعت وتأذت رجلي.|أعضاء الجسم تأخذ [[o]] أو [[a]] بدل ضمير الملكية.
A|Quando foi isso?|متى كان ذلك؟|📅
B|Faz duas horas. Está inchando muito.|منذ ساعتين. إنه يتورم كثيراً.|🦶
>Faz duas horas, faz três dias: sempre "faz".|منذ ساعتين، منذ ثلاثة أيام: دائماً faz.|تحدد الوقت ثم تصف ما يحدث الآن.|Tem umas duas horas. Tá inchando.|من ساعتين. وعم يورم.|[[faz]] + مدة = منذ، بالمفرد دائماً. و[[está inchando]] حدث مستمر.
A|De zero a dez, qual é a sua dor?|من صفر إلى عشرة، كم ألمك؟|🔟
>Zero é nada, dez é o pior possível.|صفر لا شيء، وعشرة الأسوأ.|سؤال قياسي في كل مستشفى. يكفي أن تقول الرقم.|De zero a dez, quanto dói?|من صفر لعشرة قديش بوجعك؟|[[de... a...]] = من... إلى...
B|Sete. Quando eu ando, dói mais.|سبعة. حين أمشي يؤلمني أكثر.|😣
>Doer é como em árabe: dói, doem.|الفعل doer مثل «يؤلم» في العربية.|تصف ما يزيد الألم، وهذا يساعد الطبيب.|Sete. Pra andar, dói pra caramba.|سبعة. لما امشي بوجع كتير.|الفاعل هو العضو: [[dói o pé]]، [[doem os pés]].
A|O senhor tem alergia a algum remédio?|هل عندك حساسية من أي دواء؟|💊
>Esta pergunta é séria: responda com calma.|هذا سؤال مهم: أجب بهدوء.|احفظ اسم الدواء بالبرتغالية إن كانت عندك حساسية.|Tem alergia a remédio?|عندك حساسية من دوا؟|[[alergia a]] + الشيء. و[[algum]] = أي، بعضهم.
B|Tenho. Sou alérgico a dipirona.|نعم. لدي حساسية من الديبيرون.|⚠️
A|Está bem. Vamos fazer um raio-X agora.|حسناً. سنعمل صورة أشعة الآن.|🩻
B|Obrigado. Espero que não esteja quebrado!|شكراً. آمل ألا يكون مكسوراً!|🤞
`, [['لماذا ذهب عمر إلى الطوارئ؟', '[[Eu caí da escada.]]', 'وقع عن الدرج', 'عنده صداع', 'أكل شيئاً فاسداً'], ['كيف تقول: منذ ثلاثة أيام؟', '[[faz]] بالمفرد دائماً.', 'Faz três dias.', 'Fazem três dias.', 'É três dias.'], ['من أي دواء يتحسس عمر؟', '[[alérgico a dipirona]].', 'الديبيرون', 'البنسلين', 'الأسبرين']]);

ep('cabelo', 'A2', 'خدمات', '💇', 'عند مصففة الشعر', 'No cabeleireiro', 'هالة تريد تغيير شعرها، لكن ليس كثيراً. كل كلمة هنا مهمة!', 'loja', 'Cabeleireira', 'Hala', `
A|E aí, querida, o que vamos fazer hoje?|أهلاً عزيزتي، ماذا سنفعل اليوم؟|💇
B|Quero cortar só as pontas. Da última vez, cortaram demais!|أريد قص الأطراف فقط. المرة الماضية قصّوا أكثر من اللازم!|✂️
>"Demais" é mais do que eu queria.|demais تعني أكثر مما أردت.|تحدد المطلوب وتحذّر بلطف بتجربة سابقة.|Só as pontinhas, hein! Da outra vez, exageraram.|بس الأطراف! المرة الماضية زودوها.|[[cortaram]] بلا فاعل ظاهر = قصّوا، ولا يهم من. و[[demais]] بعد الفعل.
A|Pode deixar. Dois dedos está bom?|لا تقلقي. هل إصبعان مناسب؟|✌️
>No salão, o dedo é a medida.|في الصالون، الإصبع هو المقياس.|المقياس في الصالون بالأصابع لا بالسنتيمتر.|Dois dedinhos?|إصبعين؟|[[está bom]] = مناسب. حال النتيجة، لذلك está.
B|Está ótimo. E eu queria clarear um pouco.|ممتاز. وكنت أريد أن أفتّح لونه قليلاً.|🎨
>"Queria" pede com delicadeza.|queria تطلب بلطف.|الماضي هنا للتأدب، لا للحديث عن الأمس.|E dá pra clarear um pouquinho?|وفينا نفتّحه شوي؟|[[queria]] + مصدر. و[[clarear]] من claro فاتح، وعكسها [[escurecer]].
A|Com esse tom de pele, mel fica lindo em você!|مع لون بشرتك، العسلي رائع عليك!|🍯
>"Fica lindo em você" é um elogio clássico.|fica lindo em você مديح معروف.|[[ficar bem em]] = يليق بـ.|Mel vai ficar um arraso!|العسلي رح يطلع بجنن!|[[fica lindo em você]]: الفاعل هو اللون، لذلك الفعل مفرد.
B|Será? Nunca pintei o cabelo antes.|حقاً؟ لم أصبغ شعري من قبل.|🤔
>"Será?" é uma dúvida em uma palavra.|será شك في كلمة واحدة.|[[Será?]] = يا ترى؟ تستعملها كل يوم.|Sei não... nunca pintei.|مو عارفة... ما صبغته بعمري.|[[nunca pintei]]: nunca تكفي للنفي. والماضي التام يكفي بلا tenho.
A|Fica tranquila. Se você não gostar, a gente muda.|اطمئني. إن لم يعجبك نغيّره.|😌
B|Está bem, confio em você!|حسناً، أثق بك!|🤝
>Confiar em alguém: confio em você.|الثقة بأحد تأخذ em.|جملة لطيفة تعطي الطرف الآخر المسؤولية.|Tá, tô na sua mão!|ماشي، أنا بين إيديكِ!|[[confiar em]] دائماً، وليس confiar com.
A|Prontinho! Olha no espelho!|انتهينا! انظري في المرآة!|🪞
B|Nossa, ficou maravilhoso! Adorei!|واو، صار رائعاً! أحببته!|😍
`, [['كم تريد هالة أن تقص؟', '[[só as pontas]] و[[dois dedos]].', 'الأطراف فقط، إصبعين', 'نصف الشعر', 'لا شيء'], ['كيف تقول: هذا اللون يليق بك؟', '[[ficar]] + صفة + [[em você]].', 'Essa cor fica linda em você.', 'Essa cor é linda com você.', 'Essa cor está você linda.'], ['ماذا تعني [[Será?]] وحدها؟', 'تعبّر عن الشك.', 'يا ترى؟', 'كان؟', 'حسناً']]);

ep('segunda', 'A2', 'في العمل', '☕', 'كيف كانت عطلتك؟', 'Como foi o fim de semana?', 'صباح الاثنين في المكتب. الماضي التام في أطبع صوره.', 'escritorio', 'Sérgio', 'Rana', `
A|Bom dia, Rana! Como foi o seu fim de semana?|صباح الخير يا رنا! كيف كانت عطلتك؟|☀️
>Na segunda, todo mundo pergunta isso.|يوم الاثنين يسأل الجميع هذا السؤال.|افتتاحية كل يوم اثنين. حضّر لها جملتين.|E aí, como foi o fds?|شو، كيف كانت العطلة؟|[[foi]] هنا ماضي ser: «كان». ونفس الشكل لماضي ir: ذهب.
B|Foi ótimo! Eu fui à praia com a minha irmã.|كانت ممتازة! ذهبت إلى الشاطئ مع أختي.|🏖️
>Foi e fui: dois verbos com a mesma roupa.|foi وfui: فعلان بلباس واحد.|تجيب بالحكم العام ثم بالتفصيل.|Foi demais! Fui pra praia com minha irmã.|كانت خرافية! رحت عالشط مع أختي.|[[fui]] من ir هنا. و[[à]] = a + a لأن praia مؤنثة.
A|Que inveja! E o tempo, estava bom?|يا بختك! والطقس، كان جيداً؟|🌤️
>"Que inveja!" aqui é simpático.|que inveja هنا لطيفة.|يسأل عن الخلفية، لذلك يستعمل الماضي الناقص.|Que inveja! E tava sol?|نيالك! وكان في شمس؟|[[foi]] للحدث كله، و[[estava]] للوصف والخلفية.
B|No sábado fez sol, mas no domingo choveu o dia todo.|السبت كان مشمساً، لكن الأحد أمطرت طوال اليوم.|🌧️
>O tempo não tem sujeito: fez sol, choveu.|الطقس بلا فاعل: fez sol وchoveu.|تقارن بين يومين بـ mas.|Sábado deu sol, domingo só chuva.|السبت شمس والأحد بس مطر.|[[fazer]] مع الطقس: fez sol وfez frio. و[[o dia todo]] = اليوم كله.
A|E o que vocês fizeram no domingo?|وماذا فعلتما يوم الأحد؟|❓
B|Ficamos em casa, vimos um filme e comemos pipoca.|بقينا في البيت، وشاهدنا فيلماً، وأكلنا فشاراً.|🍿
>Três verbos em fila contam uma tarde inteira.|ثلاثة أفعال متتالية تحكي عصراً كاملاً.|ثلاثة أفعال بـ nós متتالية، هكذا تُحكى القصص.|A gente ficou em casa, viu um filme e comeu pipoca.|ضلينا بالبيت وحضرنا فيلم وأكلنا بوشار.|نهايات nós: [[ficamos]]، [[vimos]] من ver، [[comemos]].
A|Eu trabalhei... e ainda queimei o almoço!|أنا عملت... وفوق ذلك أحرقت الغداء!|🔥
>"E ainda" soma mais um desastre.|e ainda تضيف كارثة أخرى.|[[e ainda]] = وفوق ذلك. تستعملها لتضحك على نفسك.|Trabalhei e ainda queimei o rango!|اشتغلت وفوقها حرقت الأكل!|[[queimei]] من queimar: أنا ينتهي بـ ei.
B|Coitado! Trouxe bolo de casa, quer?|مسكين! أحضرت كعكاً من البيت، أتريد؟|🍰
>Trazer é irregular: eu trouxe, ele trouxe.|trazer شاذ: eu trouxe وele trouxe.|[[Coitado!]] للتعاطف، وللمؤنث coitada.|Tadinho! Trouxe bolo, quer?|يا حرام! جبت كيك، بدك؟|[[trouxe]] تُلفظ tróssi: حرف x هنا مثل س.
A|Você salvou a minha segunda-feira!|لقد أنقذتِ يوم الاثنين!|🦸
`, [['ماذا فعلت رنا يوم الأحد؟', '[[Ficamos em casa, vimos um filme.]]', 'بقيت في البيت وشاهدت فيلماً', 'ذهبت إلى الشاطئ', 'عملت'], ['أكمل: [[Ontem eu ___ ao cinema.|Ontem eu fui ao cinema.]]', 'ماضي [[ir]] مع أنا: fui.', 'fui', 'foi', 'ia ser'], ['ماذا تعني [[Coitado!]]', 'كلمة تعاطف.', 'مسكين!', 'مبروك!', 'كفى!']]);

ep('churrasco', 'A2', 'مع الأصدقاء', '🍖', 'دعوة إلى شواء', 'Vai ter churrasco!', 'غوتو يدعو سلمى إلى شواء الأحد. كيف تقبل؟ وماذا تحضر معك؟', 'parque', 'Guto', 'Salma', `
A|Salma, vai ter churrasco lá em casa no domingo. Você vem?|سلمى، سيكون عندنا شواء يوم الأحد. هل تأتين؟|🍖
>"Vai ter" é "vai haver" do povo.|vai ter هي vai haver بكلام الناس.|دعوة حقيقية: فيها يوم ومكان.|Domingo tem churras lá em casa. Cola lá!|الأحد في شوي عنا. تعي!|[[vai ter]] = سيكون هناك. و[[lá em casa]] = عندنا في البيت.|الشواء يبدأ ظهراً وقد يمتد إلى الليل. لا أحد ينظر إلى الساعة.
B|Adoraria! Que horas?|يسعدني جداً! أي ساعة؟|🕐
>Adoraria é um "sim" com alegria.|adoraria نعم بفرح.|قبول دافئ أقوى من sim.|Opa, tô dentro! Que horas?|أكيد معكم! أي ساعة؟|[[adoraria]] صيغة شرطية: كنت سأحب.
A|A partir do meio-dia. Mas pode chegar quando quiser.|ابتداءً من الظهر. لكن تعالي متى شئتِ.|🌞
>A partir de: o começo, sem o fim.|a partir de: البداية بلا نهاية محددة.|الوقت مرن، فلا تصل قبل الموعد!|Meio-dia em diante. Chega quando der.|من الظهر وطالع. تعي وقت ما بدك.|[[a partir de]] + o = a partir do. و[[quando quiser]] = متى شئت.|الوصول متأخراً نصف ساعة إلى بيت صديق أمر طبيعي.
B|Posso levar alguma coisa?|هل أحضر معي شيئاً؟|🎁
>Pergunte sempre: é muito educado.|اسأل دائماً: هذا أدب كبير.|سؤال لا بد منه عند أي دعوة.|O que eu levo?|شو بجيب معي؟|[[levar]] = تأخذ من هنا إلى هناك. و[[trazer]] = تحضر إلى هنا.
A|Traz uma sobremesa, se puder. A carne é por minha conta.|أحضري حلوى إن استطعتِ. اللحم عليّ.|🍮
>Por minha conta: eu pago, eu cuido.|por minha conta: أنا أدفع وأهتم.|تقسيم المهام بين الأصدقاء. الضيف يحضر حلوى أو مشروباً.|Traz um docinho. A carne é comigo.|جيبي حلو. اللحمة عليّ.|[[traz]] أمر من trazer. و[[se puder]] إن استطعتِ.
B|Combinado! Mas eu não como porco, tudo bem?|اتفقنا! لكني لا آكل لحم الخنزير، هل هذا مناسب؟|🙏
>Diga antes, com naturalidade: ninguém se ofende.|قلها مسبقاً وبشكل طبيعي: لا أحد ينزعج.|أخبر المضيف قبل الموعد، وستجد ما يناسبك.|Fechado! Só não como porco, tá?|تمام! بس ما باكل خنزير، ماشي؟|[[tudo bem?]] في الآخر = هل هذا مناسب؟|اسأل أيضاً عن linguiça: النقانق هناك من لحم الخنزير غالباً.
A|Claro! Vai ter frango, carne e pão de alho.|طبعاً! سيكون هناك دجاج ولحم وخبز بالثوم.|🍗
B|Que maravilha! Vou fazer um doce árabe.|رائع! سأعمل حلوى عربية.|🍯
>"Que" mais um nome: que maravilha!|que مع اسم: يا للروعة!|تعلن خطة قررتها الآن.|Massa! Vou levar um doce árabe.|حلو! رح جيب حلو عربي.|[[vou fazer]] = قرار الآن عن المستقبل.
A|Aí sim! Até domingo, então!|هذا هو الكلام! إلى الأحد إذن!|🎉
`, [['ماذا ستحضر سلمى؟', '[[Vou fazer um doce árabe.]]', 'حلوى عربية', 'لحماً', 'خبزاً بالثوم'], ['أنت ذاهب إلى بيت صديق. كيف تسأله عما تحضره؟', 'من هنا إلى هناك: [[levar]].', 'Posso levar alguma coisa?', 'Posso trazer você?', 'Posso comer alguma coisa?'], ['ماذا تعني [[é por minha conta]]؟', 'أي أنا أدفع وأهتم.', 'عليّ أنا', 'الحساب من فضلك', 'على حسابك']]);

ep('correio', 'A2', 'خدمات', '📦', 'طرد إلى العائلة', 'Nos Correios', 'كريم يرسل هدية إلى أمه. الضمائر me وlhe وla في موقف حقيقي.', 'escritorio', 'Atendente', 'Karim', `
A|Próximo! Pois não?|التالي! تفضل؟|🔔
>"Pois não?" quer dizer "sim, pode falar".|pois não تعني: نعم، تفضل.|فيها não لكنها تعني «تفضل، كيف أخدمك؟».|Próximo! Fala!|اللي بعده! تفضل!|تعبير ثابت لا تترجمه كلمة كلمة.
B|Quero mandar este pacote para a minha mãe, na Jordânia.|أريد أن أرسل هذا الطرد إلى أمي في الأردن.|📦
>Mandar alguma coisa para alguém.|إرسال شيء إلى شخص.|الترتيب: الفعل ثم الشيء ثم para والشخص ثم المكان.|Queria mandar isso pra minha mãe.|بدي ابعت هاد لأمي.|[[mandar]] و[[enviar]] بمعنى واحد، والثانية أكثر رسمية. والأردن مؤنثة: na Jordânia.
A|O que tem dentro?|ماذا يوجد بداخله؟|❔
B|Um lenço, café e uma carta. Nada frágil.|وشاح وقهوة ورسالة. لا شيء قابلاً للكسر.|🧣
>Nada frágil: nada mais adjetivo, sem "de".|nada مع الصفة مباشرة.|سيسألونك دائماً عن المحتوى لأجل الجمارك.|Um lenço, café e uma carta. Nada que quebre.|شال وقهوة ورسالة. ما في شي بينكسر.|[[nada]] + صفة بالمذكر: nada frágil وnada novo.
A|Vamos pesar. Dois quilos e cem gramas.|لنزنه. كيلوان ومئة غرام.|⚖️
B|Em quanto tempo ela recebe?|خلال كم من الوقت تستلمه؟|⏳
>Em quanto tempo? Em quinze dias.|خلال كم؟ خلال خمسة عشر يوماً.|سؤال عن المدة حتى النتيجة.|Chega em quanto tempo?|بعد قديش بوصل؟|[[em]] + مدة = خلال. والحاضر [[recebe]] يصلح للمستقبل القريب.
A|O normal chega em vinte dias. O expresso, em sete.|العادي يصل خلال عشرين يوماً، والسريع خلال سبعة.|🚀
>O normal, o expresso: o nome já se sabe.|العادي والسريع: الاسم مفهوم.|خياران دائماً: سعر أقل أو وقت أقل.|O comum é vinte dias, o rápido é sete.|العادي عشرين يوم والسريع سبعة.|نحذف كلمة pacote ونبقي الأداة والصفة.
B|Mande pelo expresso. O aniversário dela é na semana que vem.|أرسله بالسريع. عيد ميلادها الأسبوع القادم.|🎂
>Dela vem depois e não deixa dúvida.|dela تأتي بعد الاسم وتمنع اللبس.|يعلّل اختياره بجملة واحدة.|Manda no rápido. É aniversário dela semana que vem.|ابعته بالسريع. عيدها الأسبوع الجاي.|[[pelo]] = por + o للوسيلة. و[[dela]] = de + ela.
A|Preencha este formulário, por favor. Aqui está o código.|املأ هذه الاستمارة من فضلك. وهذا رقم التتبع.|📝
B|Obrigado! Vou avisá-la agora mesmo.|شكراً! سأخبرها حالاً.|📱
>Avisar mais ela: avisá-la.|avisar مع ela تصير avisá-la.|الصيغة المكتوبة أو المهذبة. في الشارع أبسط بكثير.|Valeu! Vou avisar ela agora.|يسلمو! رح خبرها هلأ.|المصدر يفقد r ويأخذ [[la]]: avisar ثم avisá-la.
`, [['متى يصل الطرد السريع؟', '[[O expresso, em sete.]]', 'خلال سبعة أيام', 'خلال عشرين يوماً', 'غداً'], ['ماذا يقصد الموظف بـ [[Pois não?]]', 'تعبير ثابت للترحيب بالزبون.', 'تفضل، كيف أخدمك؟', 'لا، مستحيل', 'لماذا لا؟'], ['الصيغة الرسمية لـ vou avisar ela هي:', 'يسقط r وتدخل [[la]].', 'Vou avisá-la.', 'Vou avisar-ela.', 'Vou a avisar.']]);

/* ---------- B1 ---------- */
ep('banco', 'B1', 'خدمات', '🏦', 'فتح حساب في البنك', 'Abrindo uma conta', 'سلمى تفتح حسابها الأول. أوراق وشروط وجمل بـ caso وpara que.', 'escritorio', 'Gerente', 'Salma', `
A|Boa tarde! Em que posso ajudá-la?|مساء الخير! بماذا يمكنني أن أساعدك؟|🏦
B|Gostaria de abrir uma conta, mas ainda não sei qual é a melhor.|أود فتح حساب، لكني لا أعرف بعد أيها الأفضل.|🤔
>Diga o que quer e o que não sabe.|قل ماذا تريد وما الذي لا تعرفه.|طلب مهذب واعتراف بأنك تحتاج إلى شرح، فيشرح لك الموظف بهدوء.|Queria abrir uma conta, mas tô meio perdida.|بدي أفتح حساب بس ضايعة شوي.|[[gostaria de]] + مصدر. والسؤال غير المباشر بلا قلب: não sei qual é.
A|Depende. A senhora vai receber salário por aqui?|هذا يعتمد. هل ستستلمين راتبك عن طريقنا؟|💼
>"Depende" ganha tempo e pede detalhes.|depende تكسب وقتاً وتطلب تفاصيل.|جواب يفتح باب الأسئلة.|Depende. Vai cair salário aqui?|حسب. رح ينزل الراتب عنا؟|[[por aqui]] = عن طريقنا. و[[cair]] بالعامية: ينزل المال في الحساب.
B|Sim, a partir do mês que vem.|نعم، ابتداءً من الشهر القادم.|📆
A|Então recomendo a conta-salário, desde que a empresa autorize.|إذن أنصح بحساب الراتب، بشرط أن توافق الشركة.|📋
>Desde que dá uma condição.|desde que تضع شرطاً.|نصيحة مشروطة. انتبه إلى الفعل بعدها.|Então vai de conta-salário, se a empresa deixar.|خدي حساب الراتب إذا الشركة بتوافق.|[[desde que]] + منصوب = بشرط أن: autorize. ومع الماضي تعني «منذ».
B|Tem alguma taxa que eu precise pagar?|هل هناك أي رسوم عليّ دفعها؟|💸
>Não sei se existe: por isso, "precise".|لا أعرف إن كانت موجودة، لذلك precise.|اسأل عن الرسوم قبل التوقيع دائماً.|Tem que pagar alguma taxa?|في رسوم لازم ادفعها؟|شيء غير مؤكد الوجود + que + منصوب: [[alguma taxa que eu precise]].
A|Nenhuma, a não ser que a senhora peça um cartão internacional.|لا شيء، إلا إذا طلبتِ بطاقة دولية.|🌐
>A não ser que é a exceção da regra.|a não ser que هي الاستثناء.|اسمع ما بعدها جيداً: هناك تختبئ التكلفة.|Nenhuma, só se pedir cartão internacional.|ولا شي، إلا إذا طلبتي بطاقة دولية.|[[a não ser que]] + منصوب: peça من pedir.
B|Por enquanto, não preciso. Quais documentos devo trazer?|لا أحتاجها حالياً. ما الوثائق التي يجب أن أحضرها؟|📄
>Por enquanto: agora não, depois talvez.|por enquanto: ليس الآن، ربما لاحقاً.|رفض لطيف يترك الباب مفتوحاً.|Por ora, não. O que eu trago?|هلأ لا. شو بجيب معي؟|[[dever]] + مصدر = يجب. أخف من ter que.
A|Passaporte, CPF e comprovante de residência.|جواز السفر ورقم CPF وإثبات السكن.|🏠
>Comprovante de residência: uma conta de luz serve.|إثبات السكن: تكفي فاتورة كهرباء.|ثلاث وثائق ستطلبها كل جهة في البرازيل.|Passaporte, CPF e uma conta de luz.|جواز وCPF وفاتورة كهربا.|[[comprovante de]] = إثبات: de pagamento إثبات الدفع.|إثبات السكن فاتورة حديثة باسمك، وإن لم تكن باسمك كتب لك المالك تصريحاً.
B|Perfeito. Assim que eu tiver tudo, eu volto.|ممتاز. حالما يكون كل شيء معي، أعود.|👍
>Assim que eu tiver: ainda não tenho.|حين يكون معي: ليس معي بعد.|وعد مرتبط بشرط زمني.|Beleza. Quando eu juntar tudo, eu volto.|تمام. بس اجمع كل شي برجع.|[[tiver]] منصوب المستقبل من ter، بعد assim que.
`, [['متى يمكن أن تدفع سلمى رسوماً؟', '[[a não ser que a senhora peça um cartão internacional]].', 'إذا طلبت بطاقة دولية', 'كل شهر', 'عند فتح الحساب'], ['أكمل: [[Eu vou, desde que você ___ comigo.|Eu vou, desde que você venha comigo.]]', '[[desde que]] الشرطية + منصوب.', 'venha', 'vem', 'virá'], ['ما هو [[comprovante de residência]]؟', 'مثل فاتورة كهرباء باسمك.', 'إثبات السكن', 'إذن العمل', 'رقم الحساب']]);

ep('aluguel', 'B1', 'في البيت', '🔑', 'زيارة شقة للإيجار', 'Visitando um apartamento', 'عمر يبحث عن شقة بمواصفات محددة. الموصولات والمنصوب معاً.', 'sala', 'Corretora', 'Omar', `
A|Este é o apartamento de que eu falei. Pode entrar!|هذه هي الشقة التي حدثتك عنها. تفضل!|🚪
>Falar de algo: o apartamento de que eu falei.|الحرف de ينتقل إلى ما قبل que.|السمسارة تتكلم بعناية، فتضع حرف الجر في مكانه.|Esse é o apê que eu te falei.|هاي الشقة اللي حكيتلك عنها.|[[falar de]] ثم [[de que eu falei]]. في الشارع يحذفون de.
B|É bem claro! Procuro um lugar que seja silencioso.|إنها مضيئة! أبحث عن مكان يكون هادئاً.|🤫
>Procuro um lugar que seja: ainda não achei.|أبحث عن مكان لم أجده بعد، لذلك seja.|يصف الشقة التي في خياله، لا شقة يعرفها.|Tô atrás de um canto sossegado.|بدي مكان رايق.|شيء غير محدد بعد + que + منصوب: [[que seja]]. أما المعروف: [[que é]].
A|Aqui é tranquilo. Os vizinhos quase não fazem barulho.|المكان هادئ هنا. الجيران بالكاد يُصدرون صوتاً.|🏘️
>Quase não: muito, muito pouco.|quase não: قليل جداً جداً.|اسأل الجيران أيضاً، لا السمسار وحده!|É sossegado, o pessoal é de boa.|رواق، والناس كويسين.|[[quase não]] + فعل = بالكاد.
B|O aluguel já inclui o condomínio?|هل يشمل الإيجار رسوم البناية؟|💰
>Aluguel é uma conta; condomínio é outra.|الإيجار حساب ورسوم البناية حساب آخر.|أهم سؤال عند الاستئجار في البرازيل.|O condomínio tá incluso?|رسوم العمارة محسوبة؟|[[incluir]]: inclui. وincluso صفة أو بعد estar.|condomínio رسوم شهرية للبواب والمصعد والنظافة، وقد تكون كبيرة.
A|Não, são mais quatrocentos reais, com água incluída.|لا، عليها أربعمئة ريال أخرى، والماء مشمول.|🚰
B|E se alguma coisa quebrar, quem paga o conserto?|وإن تعطل شيء، من يدفع التصليح؟|🔧
>Se quebrar: pode acontecer no futuro.|إن تعطل: قد يحدث مستقبلاً.|سؤال ذكي قبل التوقيع.|E se der problema, quem paga?|وإذا خرب شي مين بدفع؟|[[se]] + منصوب المستقبل [[quebrar]]، ثم الحاضر.
A|O proprietário, a menos que o dano seja culpa do inquilino.|المالك، إلا إذا كان الضرر بسبب المستأجر.|⚖️
>A menos que: a exceção que você precisa ouvir.|a menos que: الاستثناء الذي يجب أن تسمعه.|قاعدة عامة واستثناء. اطلب أن تُكتب في العقد.|O dono, só se for culpa sua que não.|المالك، إلا إذا منك.|[[a menos que]] + منصوب: seja.
B|Entendi. Precisa de fiador?|فهمت. هل يلزم كفيل؟|🤝
>Fiador é quem garante o pagamento.|fiador هو من يضمن الدفع.|كلمة لا تجدها في الكتب، لكنها أول عقبة للأجنبي.|Rola sem fiador?|بمشي الحال بلا كفيل؟|[[precisar de]] دائماً مع de.|بديل الكفيل: seguro-fiança تأمين، أو caução إيداع يعادل عادةً ثلاثة أشهر.
A|Aceitamos três meses de depósito.|نقبل إيداع ثلاثة أشهر.|💵
B|Ótimo. Vou pensar e ligo para a senhora amanhã.|ممتاز. سأفكر وأتصل بكِ غداً.|📞
`, [['هل يشمل الإيجار رسوم البناية؟', '[[Não, são mais quatrocentos reais.]]', 'لا، 400 ريال إضافية', 'نعم', 'نعم، بلا الماء'], ['أكمل: [[Procuro um apartamento que ___ varanda.|Procuro um apartamento que tenha varanda.]]', 'شيء لم تجده بعد + منصوب.', 'tenha', 'tem', 'teve'], ['ما معنى [[fiador]]؟', 'يضمن دفع الإيجار.', 'كفيل', 'جار', 'سمسار']]);

ep('oficina', 'B1', 'خدمات', '🔧', 'السيارة تصدر صوتاً غريباً', 'Na oficina', 'لوكاس عند الميكانيكي. tenho notado وtinha feito في حوار واحد.', 'rua', 'Mecânico', 'Lucas', `
A|E aí, chefe! Qual é o problema?|أهلاً يا معلم! ما المشكلة؟|🔧
>"Chefe" é só simpatia, ninguém é chefe aqui.|chefe هنا للتودد فقط.|العمال والباعة ينادون الزبون chefe أو amigo أو patrão.|Fala, meu chefe! O que pega?|أهلين معلم! شو القصة؟|[[qual é o problema]] وليس o que é o problema.
B|Ultimamente, tenho ouvido um barulho estranho no motor.|مؤخراً أسمع صوتاً غريباً في المحرك.|👂
>Tenho ouvido: começou antes e continua.|بدأ من قبل وما زال مستمراً.|شيء يتكرر منذ مدة، وهذا بالضبط عمل هذه الصيغة.|Tá fazendo um barulho esquisito esses dias.|عم يطلع صوت غريب هالأيام.|[[tenho]] + اسم مفعول = تكرار حتى الآن، مع [[ultimamente]].
A|Faz tempo que você trocou o óleo?|هل مضى وقت طويل منذ غيّرت الزيت؟|🛢️
B|Eu já tinha trocado antes de viajar, em maio.|كنت قد غيّرته قبل أن أسافر، في مايو.|📅
>Tinha trocado: aconteceu antes da viagem.|كنت قد غيّرت: حدث قبل السفر.|حدثان في الماضي، والتغيير هو الأسبق.|Troquei antes de viajar, em maio.|غيرته قبل السفر، بأيار.|[[tinha]] + اسم مفعول للأسبق. وفي الكلام قد يكفي الماضي البسيط.
A|Maio? Já passou da hora! Deixa eu dar uma olhada.|مايو؟ تأخر الوقت! دعني ألقي نظرة.|👀
>Dar uma olhada é olhar rapidinho.|dar uma olhada نظرة سريعة.|[[passou da hora]] = فات الموعد المناسب.|Ih, já era! Deixa eu ver isso.|أوف، راحت! خليني شوف.|[[dar uma]] + اسم يخفف الفعل: dar uma olhada وdar uma volta.
B|É grave? Eu preciso do carro até sexta.|هل الأمر خطير؟ أحتاج السيارة قبل الجمعة.|😟
A|A correia está gasta. Se ela arrebentar, estraga o motor.|السير مهترئ. إن انقطع، يتلف المحرك.|⚠️
>Ele explica o risco com "se".|يشرح الخطر بـ se.|اسأل دائماً: ماذا يحدث إن لم أصلحه؟|A correia já era. Se arrebentar, lascou.|السير خالص. إذا انقطع راحت عليك.|[[arrebentar]] منصوب المستقبل بعد se. و[[gasta]] اسم مفعول قصير من gastar.
B|Nossa! E quanto sai o conserto, com peça e tudo?|يا إلهي! وكم يكلف التصليح مع القطعة وكل شيء؟|💸
>Quanto sai? É o total que eu vou pagar.|quanto sai: المجموع الذي سأدفعه.|اطلب السعر الكامل قبل الموافقة.|E quanto fica, com tudo?|وقديش بطلع كله؟|[[sair]] للسعر: كم يخرج. و[[e tudo]] = وكل شيء.|اطلب orçamento مكتوباً قبل أي عمل، فهذا حقك كمستهلك.
A|Uns seiscentos reais. Fica pronto na quinta.|حوالي ستمئة ريال. تكون جاهزة يوم الخميس.|📆
B|Pode fazer. Mas me liga antes de mexer em outra coisa!|ابدأ العمل. لكن اتصل بي قبل أن تلمس شيئاً آخر!|📞
>Ponha o limite com um sorriso.|ضع الحد مع ابتسامة.|موافقة مع شرط واضح، فلا تفاجئك الفاتورة.|Manda ver, mas me liga antes de mexer em mais nada!|امشي، بس اتصل فيّ قبل ما تعمل شي تاني!|[[antes de]] + مصدر. و[[mexer em]] = يعبث بـ.
`, [['ما سبب الصوت؟', '[[A correia está gasta.]]', 'السير مهترئ', 'الزيت جديد', 'العجلة مثقوبة'], ['أي جملة تعني أن الأمر يتكرر مؤخراً؟', '[[tenho]] + اسم مفعول للتكرار.', 'Tenho ouvido um barulho.', 'Ouvi um barulho.', 'Tinha ouvido um barulho.'], ['ماذا تعني [[dar uma olhada]]؟', 'تخفيف للفعل olhar.', 'يلقي نظرة', 'يعطي ثمناً', 'يغلق الباب']]);

ep('barulho', 'B1', 'في البيت', '🔊', 'الجار والموسيقى العالية', 'O vizinho barulhento', 'الساعة الحادية عشرة ليلاً والموسيقى عالية. كيف تشتكي وتبقى جاراً محبوباً؟', 'sala', 'Hala', 'Vizinho', `
A|Boa noite. Desculpa incomodar a essa hora.|مساء الخير. أعتذر عن الإزعاج في هذه الساعة.|🌙
>Peça desculpa antes de reclamar.|اعتذر قبل أن تشتكي.|هي المنزعجة، لكنها تعتذر أولاً. هذا يفتح القلب.|Oi, desculpa aí o horário.|مرحبا، سامحني عالوقت.|[[desculpa]] + مصدر: desculpa incomodar. والرسمي [[desculpe]].
B|Imagina! Aconteceu alguma coisa?|لا عليكِ! هل حدث شيء؟|😯
A|É que a música está um pouco alta, e eu acordo às cinco.|الحقيقة أن الموسيقى عالية قليلاً، وأنا أستيقظ الخامسة.|🎵
>"É que" explica sem atacar.|é que تشرح بلا هجوم.|[[é que]] تقدّم السبب بلطف، و[[um pouco]] تخفف الشكوى.|Então, é que o som tá meio alto...|يعني، الصوت عالي شوي...|[[alta]] مؤنثة مع música. والصوت [[o som]] مذكر: alto.
B|Nossa, me desculpa! Eu não sabia que dava para ouvir.|يا إلهي، سامحيني! لم أكن أعرف أنه مسموع.|😳
>Dava para ouvir: era possível ouvir.|كان السماع ممكناً.|يعتذر ويعلّل دون أن يجادل.|Putz, foi mal! Não sabia que tava vazando.|أوف، بعتذر! ما كنت عارف إنه مسموع.|[[dar para]] + مصدر = يمكن، وهنا بالماضي الناقص dava.
A|Não tem problema. Será que você poderia baixar um pouquinho?|لا مشكلة. هل يمكنك أن تخفضها قليلاً؟|🔉
>Três suavizantes: será que, poderia, pouquinho.|ثلاث ملطفات في جملة واحدة.|ألطف طلب ممكن. احفظه كما هو لكل موقف محرج.|Cê pode baixar um pouquinho?|فيك توطيه شوي؟|[[Será que]] + شرطية [[poderia]] + تصغير.
B|Claro, vou desligar agora. É aniversário da minha filha.|طبعاً، سأطفئها الآن. إنه عيد ميلاد ابنتي.|🎂
A|Ah, parabéns para ela! Quantos anos ela está fazendo?|آه، مبروك لها! كم صار عمرها؟|🥳
>Fazer anos é completar mais um ano.|fazer anos أن تتم سنة جديدة.|حوّلت الشكوى إلى حديث ودّي.|Ah, que fofo! Tá fazendo quantos?|يا روحي! قديش صارت؟|[[fazer anos]]: está fazendo سبعاً. أما العمر فبـ ter: ela tem sete anos.
B|Sete. Espere, leve um pedaço de bolo!|سبع سنوات. انتظري، خذي قطعة كعك!|🍰
>Espere e leve: duas ordens muito gentis.|انتظري وخذي: أمران لطيفان جداً.|هكذا تنتهي الخلافات في البرازيل غالباً: بالطعام.|Sete! Pera aí, leva um bolinho!|سبعة! استني، خدي كيك!|أمر رسمي: [[espere]] و[[leve]]. وفي الشارع espera وleva.
A|Que gentileza! Se precisar de alguma coisa, é só bater.|ما ألطفك! إن احتجت أي شيء، فقط دق الباب.|🚪
>É só mais infinitivo: nada mais é necessário.|é só مع المصدر: لا يلزم غير ذلك.|عرض جيرة حقيقي يغلق المشهد بودّ.|Valeu! Precisando, é só chamar.|يسلمو! إذا احتجت بس ناديني.|[[se precisar]] منصوب المستقبل. و[[é só]] + مصدر = يكفي أن.|في بنايات كثيرة توجد ساعات صمت، عادةً من العاشرة ليلاً، مكتوبة في نظام البناية.
`, [['لماذا كانت الموسيقى عالية؟', '[[É aniversário da minha filha.]]', 'عيد ميلاد ابنته', 'يتدرب على الغيتار', 'نسيها وخرج'], ['ألطف طلب هو:', 'ملطفات: será que + poderia + um pouquinho.', 'Será que você poderia baixar um pouquinho?', 'Baixa isso agora!', 'Você tem que baixar.'], ['ماذا تعني [[é só bater]]؟', '[[é só]] + مصدر = يكفي أن.', 'يكفي أن تدق الباب', 'لا تدق الباب', 'دققت وحدي']]);

ep('escola', 'B1', 'في الدراسة', '🏫', 'اجتماع مع معلمة بيدرو', 'Reunião na escola', 'هيلينا قلقة على بيدرو، وآنا تسمع وتسأل. لغة النصيحة بالمنصوب.', 'escola', 'Helena', 'Ana', `
A|Obrigada por vir, Ana. Queria falar sobre o Pedro.|شكراً لمجيئك يا آنا. أردت أن أتحدث عن بيدرو.|🧑‍🏫
B|Ele aprontou alguma coisa? Espero que não seja grave!|هل عمل مشكلة؟ آمل ألا يكون الأمر خطيراً!|😰
>Aprontar é fazer travessura.|aprontar أن يعمل الطفل مقلباً.|خوف الأم في جملتين: سؤال ثم أمنية.|O que ele aprontou? Tomara que não seja nada!|شو عمل؟ يا رب خير!|[[espero que]] + منصوب: não seja.
A|Calma! Ele é ótimo, mas anda muito distraído.|اهدئي! إنه رائع، لكنه شارد كثيراً هذه الأيام.|💭
>Primeiro o elogio, depois a preocupação.|المديح أولاً ثم القلق.|طريقة المعلمين الجيدة: صفة حسنة ثم الملاحظة.|Relaxa! Ele é um amor, só tá no mundo da lua.|روقي! هو بجنن، بس سرحان.|[[andar]] + صفة = حاله هكذا مؤخراً، لا علاقة لها بالمشي.
B|Em casa também. Acho que ele dorme tarde por causa do celular.|في البيت أيضاً. أظن أنه ينام متأخراً بسبب الهاتف.|📱
A|É importante que ele durma pelo menos nove horas.|من المهم أن ينام تسع ساعات على الأقل.|😴
>É importante que ele durma: conselho com subjuntivo.|نصيحة بالمنصوب.|نصيحة عامة غير موجهة إلى الأم مباشرة، فلا تحرجها.|Ele precisa dormir umas nove horas.|لازم ينام شي تسع ساعات.|[[é importante que]] + منصوب: durma من dormir. حرف o يصير u.
B|Eu sei... Você sugere que eu tire o celular dele?|أعرف... هل تقترحين أن آخذ الهاتف منه؟|🤷
>Sugerir que: o verbo seguinte muda.|بعد sugerir que يتغير الفعل.|تطلب رأياً محدداً بدل نصيحة عامة.|Cê acha que eu devo tirar o celular?|برأيك باخد منه التلفون؟|[[sugerir que]] + منصوب: tire. و[[tirar de]] = يأخذ من.
A|Não precisa tirar. Combine com ele um horário.|لا داعي لأخذه. اتفقي معه على وقت محدد.|🕗
>Não precisa: não é necessário.|não precisa: لا داعي.|الاتفاق بدل المنع.|Não precisa, só combina um horário.|ما في داعي، بس اتفقي معه على وقت.|[[combinar com]] شخص + شيء = يتفق مع. والأمر combine.
B|Boa ideia. E se ele não cumprir?|فكرة جيدة. وماذا لو لم يلتزم؟|😬
A|Aí vocês conversam de novo. O que importa é que ele participe.|عندها تتحدثان من جديد. المهم أن يشارك هو.|🗣️
>O que importa é que ele participe.|المهم أن يشارك.|تربط النصيحة بهدفها.|Aí conversa de novo. O importante é ele participar.|بترجعوا بتحكوا. المهم يشارك.|[[o que importa é que]] + منصوب: participe.
B|Obrigada, Helena. Vou falar com ele assim que chegar em casa.|شكراً يا هيلينا. سأكلمه فور وصولي إلى البيت.|🏠
>Assim que chegar: ela ainda não chegou.|لم تصل بعد، لذلك chegar.|تنهي بخطوة عملية وبموعد.|Valeu! Chegando em casa, falo com ele.|يسلمو! بس اوصل بحكي معه.|[[assim que]] + منصوب المستقبل. و[[chegar em casa]] في الكلام، وفي الفصحى chegar a casa.
`, [['ما رأي هيلينا في الهاتف؟', '[[Não precisa tirar. Combine com ele um horário.]]', 'الاتفاق على وقت محدد', 'أخذه منه نهائياً', 'شراء هاتف آخر'], ['أكمل: [[É importante que você ___ bem.|É importante que você durma bem.]]', 'منصوب [[dormir]].', 'durma', 'dorme', 'dormir'], ['ماذا تعني [[ele anda distraído]]؟', '[[andar]] + صفة = حاله مؤخراً.', 'هو شارد هذه الأيام', 'يمشي بعيداً', 'يضيع في الطريق']]);

/* ---------- B2 ---------- */
ep('aumento', 'B2', 'في العمل', '📈', 'طلب زيادة راتب', 'Pedindo um aumento', 'رنا تفاوض على راتبها. انتبه كيف تستعمل الأرقام والشرط بدل الشكوى.', 'escritorio', 'Renata', 'Rana', `
B|Renata, você teria uns minutos? É sobre a minha remuneração.|ريناتا، هل لديك بضع دقائق؟ الأمر يخص أجري.|⏱️
>"Você teria" é mais leve do que "você tem".|você teria أخف من você tem.|تطلب الوقت وتعلن الموضوع، فلا تفاجئ أحداً.|Tem um minutinho? É sobre o meu salário.|عندك دقيقة؟ بخصوص راتبي.|الشرطية [[teria]] للتأدب. و[[remuneração]] أوسع وأرسم من salário.
A|Claro, sente-se. O que você tem em mente?|طبعاً، اجلسي. بماذا تفكرين؟|🪑
B|Desde que assumi a equipe, as vendas cresceram trinta por cento.|منذ توليت الفريق، نمت المبيعات ثلاثين بالمئة.|📊
>Comece pelos fatos, não pelos sentimentos.|ابدأ بالوقائع لا بالمشاعر.|رقم واحد يقول أكثر من «أنا أتعب كثيراً».|Desde que peguei a equipe, a gente vendeu trinta por cento mais.|من وقت ما استلمت الفريق بعنا أكتر بتلاتين بالمية.|[[desde que]] + ماضٍ = منذ أن. لا منصوب هنا، فهو حدث وقع.
A|É verdade, o resultado foi excelente. Só que o orçamento está apertado.|صحيح، كانت النتيجة ممتازة. غير أن الميزانية ضيقة.|💼
>Ouça o "só que": a recusa vem aí.|انتبه إلى só que: الرفض قادم.|اعتراف ثم عائق. لا تقل «لا» صراحة.|Foi show, mas a grana tá curta.|كان رائع بس المصاري قليلة.|[[só que]] = لكن، أقوى قليلاً من mas في الكلام.
B|Entendo. Ainda assim, meu salário está abaixo do que o mercado paga.|أتفهم ذلك. ومع هذا، راتبي أقل مما يدفعه السوق.|📉
>Ainda assim: reconheço, mas insisto.|ainda assim: أعترف لكني أصرّ.|لا تهاجم، بل تقارن بمعيار خارجي.|Beleza, mas o mercado paga mais.|ماشي، بس السوق بدفع أكتر.|[[ainda assim]] للتنازل. و[[do que]] = من الذي: abaixo do que o mercado paga.
A|E quanto você consideraria justo?|وما المبلغ الذي ترينه عادلاً؟|⚖️
B|Algo em torno de quinze por cento, ainda que fosse em duas etapas.|نحو خمسة عشر بالمئة، ولو كان ذلك على مرحلتين.|🪜
>Dê um número e facilite o "sim".|أعطِ رقماً وسهّل «نعم».|تحدد ثم تقدم مرونة في الطريقة لا في المبلغ.|Uns quinze por cento, nem que fosse em duas vezes.|شي خمسطعشر بالمية ولو على دفعتين.|[[ainda que]] + منصوب الماضي fosse = ولو كان. و[[em torno de]] = حوالي.
A|Se dependesse só de mim, eu já teria aprovado.|لو كان الأمر بيدي وحدي، لكنت وافقت.|🤲
>Se dependesse de mim: não depende.|لو كان بيدي: أي ليس بيدي.|تتعاطف وتنقل القرار إلى جهة أعلى. اسأل عندها عن الخطوة التالية.|Por mim, já tava aprovado.|لو عليّ كنت وافقت.|شرط مختلط: [[dependesse]] الآن، و[[teria aprovado]] في الماضي.
B|O que eu poderia fazer para que a diretoria aprove?|ما الذي يمكنني فعله كي توافق الإدارة؟|🎯
>Transforme o "não" em um plano.|حوّل «لا» إلى خطة.|السؤال الذي يميز المفاوض الجيد: يحوّل العائق إلى مهمة.|O que falta pra diretoria topar?|شو ناقص لتوافق الإدارة؟|[[para que]] + منصوب: aprove.
A|Monte um resumo dos resultados. Eu mesma levo na segunda.|حضّري ملخصاً بالنتائج. سأقدمه بنفسي يوم الاثنين.|📑
B|Combinado. Estará na sua mesa até sexta.|اتفقنا. سيكون على مكتبك قبل الجمعة.|🤝
`, [['ما أقوى حجة قدمتها رنا؟', 'الأرقام: [[as vendas cresceram trinta por cento]].', 'نمو المبيعات 30%', 'أنها متعبة', 'أن زميلها يكسب أكثر'], ['ماذا تعني: [[Se dependesse só de mim, eu já teria aprovado]]؟', 'شرط غير واقعي: القرار ليس بيدها وحدها.', 'القرار ليس بيدها وحدها', 'وافقت فعلاً', 'ترفض الفكرة'], ['أكمل: [[Ainda que ___ difícil, eu tentaria.|Ainda que fosse difícil, eu tentaria.]]', 'منصوب الماضي مع الشرطية.', 'fosse', 'é', 'será']]);

ep('reclamacao', 'B2', 'تسوّق', '🧊', 'الثلاجة المعطلة', 'Exijo uma solução!', 'الثلاجة تعطلت بعد أسبوع والمتجر يماطل. الحزم المهذب خطوة خطوة.', 'loja', 'Gerente', 'Hala', `
B|Boa tarde. A geladeira que comprei aqui parou de funcionar em uma semana.|مساء الخير. الثلاجة التي اشتريتها من هنا توقفت عن العمل خلال أسبوع.|🧊
>Produto, lugar, problema e prazo em uma frase.|المنتج والمكان والمشكلة والمدة في جملة.|افتتاح مثالي: كل المعلومات بلا انفعال.|A geladeira que eu comprei aqui pifou em uma semana.|البراد اللي شريته من هون خرب بأسبوع.|[[parar de]] + مصدر = توقف عن. و[[em uma semana]] = خلال أسبوع.
A|Sinto muito. A senhora já entrou em contato com o fabricante?|آسف جداً. هل تواصلتِ مع الشركة المصنّعة؟|🏭
>Cuidado: ele está passando o problema adiante.|انتبه: إنه يرمي المشكلة على غيره.|حيلة معروفة: تحويلك إلى جهة أخرى.|Já ligou pra fábrica?|اتصلتي بالشركة؟|[[entrar em contato com]] = يتواصل مع. لا تقل contatar com.
B|Já, e disseram que a responsabilidade também é da loja.|نعم، وقالوا إن المسؤولية على المتجر أيضاً.|📞
A|Entendo, mas o nosso prazo de troca é de apenas três dias.|أفهم، لكن مهلة الاستبدال عندنا ثلاثة أيام فقط.|📆
B|Com todo o respeito, a política da loja não está acima da lei.|مع كامل الاحترام، سياسة المتجر ليست فوق القانون.|⚖️
>Firme na ideia, calmo na voz.|حازم في الفكرة، هادئ في الصوت.|ترد بمبدأ قانوني لا بصراخ.|Olha, regra da loja não passa por cima da lei.|قانون المحل مو فوق القانون.|[[acima de]] + a = acima da.|قانون المستهلك البرازيلي يعطي 90 يوماً للشكوى من عيب في السلع المعمّرة.
A|A senhora tem razão. Podemos mandar um técnico na semana que vem.|معكِ حق. يمكننا إرسال فني الأسبوع القادم.|👨‍🔧
B|Não posso esperar. Perdi toda a comida, sem falar nos remédios.|لا أستطيع الانتظار. خسرت كل الطعام، ناهيك عن الأدوية.|💊
>Sem falar em: o pior vem no fim.|sem falar em: الأسوأ يأتي في الآخر.|تذكر الضرر الفعلي لتبرر الاستعجال.|Não dá pra esperar. Perdi tudo, fora os remédios.|ما فيني استنى. خسرت كل شي غير الأدوية.|[[sem falar em]] + os = nos = ناهيك عن.
A|Nesse caso, o que a senhora sugere?|في هذه الحالة، ماذا تقترحين؟|🤝
B|Que troquem o produto até amanhã ou devolvam o valor pago.|أن تستبدلوا المنتج قبل الغد أو تعيدوا المبلغ المدفوع.|💰
>Duas opções claras, um prazo só.|خياران واضحان ومهلة واحدة.|لا تطلب «حلاً» مبهماً. حدد خيارين وموعداً.|Ou trocam até amanhã, ou me devolvem a grana.|يا بتبدلوه لبكرا يا بترجعوا المصاري.|[[que]] + منصوب: troquem وdevolvam، لأن الفعل sugiro محذوف.
A|Consigo a troca para amanhã de manhã, sem custo algum.|أستطيع تأمين الاستبدال صباح الغد، بلا أي تكلفة.|🚚
>Algum depois do nome nega com força.|algum بعد الاسم تنفي بقوة.|انتصرتِ! والآن اطلبي ذلك مكتوباً.|Amanhã cedo eu troco, na faixa.|بكرا الصبح ببدله ببلاش.|[[custo algum]] = أي تكلفة إطلاقاً. قبل الاسم معناها «بعض».
B|Agradeço. Poderia me dar isso por escrito, com o número do protocolo?|أشكرك. هل يمكن أن تعطيني ذلك مكتوباً مع رقم المعاملة؟|📝
>Sem protocolo, a promessa voa.|بلا رقم معاملة يطير الوعد.|رقم المعاملة سلاحك إن تأخروا.|Me passa isso por escrito, com o protocolo?|بتعطيني ياه مكتوب مع رقم المعاملة؟|[[por escrito]] = كتابةً.|احتفظ بـ protocolo كل مكالمة أو شكوى. إن لم تُحل، فهناك Procon وموقع consumidor.gov.br.
`, [['ماذا طلبت هالة تحديداً؟', '[[Que troquem o produto até amanhã ou devolvam o valor pago.]]', 'الاستبدال قبل الغد أو إعادة المال', 'إرسال فني', 'خصماً على ثلاجة أخرى'], ['ما معنى [[sem custo algum]]؟', '[[algum]] بعد الاسم نفي قوي.', 'بلا أي تكلفة', 'بتكلفة ما', 'بتكلفة قليلة'], ['الجملة المنصوبة الصحيحة:', 'بعد que في الطلب نستعمل المنصوب.', 'Quero que devolvam o dinheiro.', 'Quero que devolvem o dinheiro.', 'Quero que devolver o dinheiro.']]);

ep('fakenews', 'B2', 'مع الأصدقاء', '📰', 'خبر في مجموعة العائلة', 'Será que é verdade?', 'غوتو يصدق كل ما يصله على الهاتف، وبيا تشك في كل شيء.', 'cafe', 'Guto', 'Bia', `
A|Bia, você viu? Dizem que vão proibir o café!|بيا، هل رأيتِ؟ يقولون إنهم سيمنعون القهوة!|😱
>Dizem que: ninguém sabe quem disse.|يقولون: لا أحد يعرف من قال.|[[dizem que]] علامة إشاعة. الفاعل مجهول عمداً.|Viu essa? Tão falando que vão proibir o café!|شفتي؟ عم يحكوا رح يمنعوا القهوة!|الجمع الغائب بلا فاعل [[dizem]] = يُقال.
B|Dizem quem? De onde saiu essa notícia?|من الذي يقول؟ من أين خرج هذا الخبر؟|🧐
A|Do grupo da família. Minha tia recebeu de uma médica.|من مجموعة العائلة. خالتي استلمته من طبيبة.|📱
B|Guto, se fosse verdade, estaria em todos os jornais.|غوتو، لو كان صحيحاً لكان في كل الصحف.|📰
>Se fosse... estaria: mas não está.|لو كان... لكان: لكنه ليس كذلك.|تنقض الخبر بالمنطق لا بالسخرية.|Se fosse verdade, tava em tudo que é jornal.|لو صحيح كان بكل الجرايد.|[[se]] + منصوب الماضي [[fosse]] + شرطية [[estaria]].
A|Vai ver os jornais estão escondendo!|لعل الصحف تخفيه!|🕵️
>Vai ver é um "talvez" de conversa.|vai ver هي «ربما» في الدردشة.|[[vai ver]] لا علاقة لها بالرؤية: تعني لعلّ.|Vai ver tão escondendo!|بلكي مخبيين!|بعدها فعل عادي لا منصوب، بعكس [[talvez]].
B|Ou vai ver é mentira mesmo. Olha a data: 2014!|أو لعله كذب فعلاً. انظر إلى التاريخ: 2014!|📅
>Mesmo no fim reforça: mentira mesmo.|mesmo في الآخر للتأكيد.|ترد عليه بعبارته نفسها. ذكاء الحوار.|Ou é caô mesmo. Olha a data!|أو كذبة عن جد. شوف التاريخ!|[[mesmo]] بعد الكلمة = فعلاً، حقاً.
A|Ih... e eu já mandei para umas cinquenta pessoas.|أوه... وقد أرسلته إلى نحو خمسين شخصاً.|😬
B|Antes de compartilhar, convém verificar a fonte.|قبل المشاركة، يحسن التحقق من المصدر.|🔎
>Convém: um conselho com gravata.|convém: نصيحة بربطة عنق.|نصيحة عامة مهذبة بلا توبيخ مباشر.|Antes de mandar, dá uma checada.|قبل ما تبعت، تأكد.|[[convém]] + مصدر = يحسن أن. من convir.
A|Tem razão. Por mais absurdo que pareça, eu acreditei!|معك حق. مهما بدا الأمر سخيفاً، فقد صدقته!|🤦
>Por mais que pareça absurdo, aconteceu.|مهما بدا سخيفاً، فقد حدث.|يعترف بخطئه بروح مرحة.|Por mais doido que pareça, eu caí!|قد ما يبين سخيف، صدقته!|[[por mais]] + صفة + [[que]] + منصوب: pareça.
B|Acontece. Agora escreva lá no grupo que era falso.|يحدث. والآن اكتب في المجموعة أنه كان كاذباً.|✍️
>Discurso indireto: que era falso.|كلام منقول: que era falso.|تصحيح الخطأ جزء من المسؤولية.|Relaxa. Agora avisa lá que era fake.|عادي. هلأ خبرهم إنه كان كذب.|[[era]] بعد فعل قول: نرجع الزمن خطوة.
A|Já vou. E aí, mais um café, enquanto ainda é permitido?|حالاً. ما رأيك بقهوة أخرى، ما دامت مسموحة؟|☕
`, [['كيف عرفت بيا أن الخبر كاذب؟', '[[Olha a data: 2014!]]', 'من تاريخه القديم', 'من طبيبة', 'من التلفزيون'], ['ماذا تعني [[vai ver]] هنا؟', 'تعني لعلّ.', 'لعلّ', 'سيرى', 'انظر'], ['أكمل: [[Por mais difícil que ___, tente.|Por mais difícil que pareça, tente.]]', '[[por mais... que]] + منصوب.', 'pareça', 'parece', 'parecerá']]);

ep('cirurgia', 'B2', 'صحة', '🩺', 'رأي طبي ثانٍ', 'Uma segunda opinião', 'السيد جواو لا يريد العملية. الطبيبة تشرح المخاطر بلغة حذرة ومحترمة.', 'clinica', 'Médica', 'Seu João', `
A|Seu João, analisei os exames que o senhor trouxe.|سيد جواو، حللت الفحوص التي أحضرتها.|🩻
B|E então, doutora? Disseram que eu teria de operar o joelho.|وما النتيجة يا دكتورة؟ قالوا إن عليّ إجراء عملية للركبة.|🦵
>Ele conta o que outro médico disse.|ينقل كلام طبيب آخر.|الشرطية هنا كلام منقول وفيه شك: لم يقتنع بعد.|E aí, doutora? Falaram que eu ia ter que operar.|شو دكتورة؟ قالوا لازم أعمل عملية.|[[terei]] في الكلام المباشر تصير [[teria]] في المنقول. و[[ter de]] مثل ter que وأرسم.
A|É uma possibilidade, mas não necessariamente a primeira.|هذا احتمال، لكنه ليس بالضرورة الأول.|🩺
>Necessariamente: nem sempre, nem nunca.|ليس دائماً ولا أبداً.|لغة طبية حذرة: لا تنفي ولا تؤكد.|Pode ser, mas não é a primeira opção.|ممكن، بس مو أول خيار.|الظرف ينتهي بـ [[mente]] ويُبنى على المؤنث: necessária ثم necessariamente.
B|Confesso que tenho medo. E se eu não fizer nada?|أعترف أنني خائف. وماذا لو لم أفعل شيئاً؟|😟
>Confessar o medo ajuda o médico a ajudar.|الاعتراف بالخوف يساعد الطبيب.|سؤال من حق كل مريض.|Tô com medo, viu? E se eu deixar quieto?|خايف بصراحة. وإذا تركته؟|[[se]] + منصوب المستقبل: fizer من fazer.
A|A tendência é que a dor piore, embora isso varie muito.|الاتجاه أن يزداد الألم، وإن كان هذا يختلف كثيراً.|📈
>Tendência, embora, varie: cuidado em cada palavra.|حذر في كل كلمة.|تقول الحقيقة بلا تخويف.|O normal é piorar, mas varia muito.|الطبيعي يزيد، بس بيختلف.|[[a tendência é que]] + منصوب piore، و[[embora]] + منصوب varie.
B|E a fisioterapia, resolveria?|والعلاج الطبيعي، هل يحلّ المشكلة؟|🏃
A|Poderia aliviar bastante, contanto que o senhor fizesse todos os dias.|قد يخفف كثيراً، بشرط أن تواظب عليه كل يوم.|🗓️
>Contanto que: a condição do sucesso.|contanto que: شرط النجاح.|أمل مشروط بالالتزام.|Ajudaria muito, se o senhor fizesse todo dia.|بيساعد كتير إذا بتعمله كل يوم.|[[contanto que]] + منصوب الماضي fizesse لأن الجملة شرطية: poderia.
B|Todos os dias? Nem quando eu jogava bola treinava tanto!|كل يوم؟ حتى حين كنت ألعب الكرة لم أتدرب هكذا!|⚽
>"Nem quando" exagera para fazer rir.|nem quando مبالغة للإضحاك.|الدعابة تخفف التوتر في العيادة.|Todo dia? Nem na época da bola eu treinava assim!|كل يوم؟ ولا أيام الكرة!|[[jogava]] و[[treinava]]: ماضٍ ناقص لعادة قديمة.
A|Vamos tentar por três meses. Caso não melhore, reavaliamos a cirurgia.|لنجرب ثلاثة أشهر. وإن لم يتحسن، نعيد تقييم العملية.|🔁
>Um plano, um prazo, uma porta aberta.|خطة ومدة وباب مفتوح.|قرار مشترك: هي تقترح وتترك الخيار قائماً.|Bora tentar três meses. Se não melhorar, a gente vê a cirurgia.|منجرب تلت شهور. إذا ما تحسن منشوف العملية.|[[caso]] + مضارع منصوب melhore، أما [[se]] فمع melhorar.
B|Combinado, doutora. Saio daqui bem mais aliviado.|اتفقنا يا دكتورة. أخرج من هنا وأنا أكثر ارتياحاً بكثير.|😌
>Bem mais aliviado: bem aumenta o mais.|bem هنا تقوّي mais.|شكر صادق يقول أكثر من obrigado.|Fechado! Saí até mais leve.|تم! طلعت مرتاح.|[[bem mais]] = أكثر بكثير، مثل muito mais.
`, [['ما الخطة المتفق عليها؟', '[[Vamos tentar por três meses.]]', 'علاج طبيعي ثلاثة أشهر ثم إعادة تقييم', 'العملية غداً', 'لا علاج'], ['أكمل: [[Caso a dor ___, volte aqui.|Caso a dor piore, volte aqui.]]', '[[caso]] + مضارع منصوب.', 'piore', 'piorar', 'piora'], ['أي عبارة تحمل الحذر العلمي؟', 'لا تؤكد ولا تنفي.', 'A tendência é que piore.', 'Com certeza vai piorar.', 'Nunca piora.']]);

ep('mudanca', 'B2', 'في البيت', '🌍', 'هل نهاجر؟', 'Ir ou ficar?', 'عرض عمل في الخارج يقسم البيت. المصدر المصرّف في نقاش زوجين.', 'sala', 'Lucas', 'Salma', `
A|Recebi a proposta. Querem que eu comece em Lisboa em março.|وصلني العرض. يريدون أن أبدأ في لشبونة في مارس.|✉️
B|Lisboa? E quando é que a gente ia conversar sobre isso?|لشبونة؟ ومتى كنا سنتحدث عن هذا؟|😮
>"Ia conversar" aqui é uma cobrança.|ia conversar هنا عتاب.|سؤال في الشكل وعتاب في المعنى. النبرة تقول كل شيء.|Lisboa? E você ia me contar quando?|لشبونة؟ وإيمت كنت ناوي تخبرني؟|[[é que]] للتشديد. و[[ia]] + مصدر = كان سيفعل.
A|Agora! É melhor decidirmos juntos do que eu aceitar sozinho.|الآن! من الأفضل أن نقرر معاً من أن أقبل وحدي.|🤝
>Decidirmos: nós juntos no infinitivo.|decidirmos: «نحن» داخل المصدر.|يصلح الموقف بكلمة juntos.|Agora, ué! Melhor a gente decidir junto.|هلأ! أحسن نقرر سوا.|المصدر المصرّف [[decidirmos]] = أن نقرر نحن. ومع eu لا نهاية: eu aceitar.
B|Para ser sincera, tenho medo de deixarmos tudo para trás.|بصراحة، أخاف أن نترك كل شيء خلفنا.|😔
>Deixar para trás é abandonar o passado.|أن تترك الماضي خلفك.|تفتح قلبها بعبارة [[para ser sincera]].|Sendo sincera, me dá medo largar tudo.|بصراحة بخاف نترك كل شي.|[[medo de]] + مصدر مصرّف: deixarmos.
A|Eu também. Mas, se não formos agora, talvez nunca tenhamos outra chance.|وأنا أيضاً. لكن إن لم نذهب الآن، فربما لا تأتينا فرصة أخرى أبداً.|🚪
>Formos e tenhamos: dois subjuntivos para "nós".|منصوبان مع nós.|يعترف بالخوف ثم يقدّم حجته.|Eu também. Mas, se a gente não for agora, já era.|وأنا كمان. بس إذا ما رحنا هلأ راحت علينا.|[[se]] + formos مستقبل منصوب، و[[talvez]] + tenhamos مضارع منصوب.
B|E os meus alunos? E a sua avó? Ela vai ficar arrasada.|وطلابي؟ وجدتك؟ ستنهار.|👵
A|A vó foi a primeira a me apoiar. Disse para irmos sem culpa.|جدتي كانت أول من دعمني. قالت أن نذهب بلا ذنب.|❤️
>Disse para irmos: o recado da avó.|وصية الجدة منقولة.|ينقل كلامها ليطمئن سلمى.|A vó deu a maior força. Falou pra gente ir sem culpa.|تيتا شجعتني كتير. قالت روحوا بلا ذنب.|[[dizer para]] + مصدر مصرّف: irmos = أن نذهب نحن.
B|Ela sempre me surpreende... E se fôssemos por um ano, para testar?|دائماً تفاجئني... وماذا لو ذهبنا سنة واحدة للتجربة؟|🗓️
>E se fôssemos? Uma ideia sem compromisso.|وماذا لو ذهبنا؟ فكرة بلا التزام.|حل وسط يحوّل القرار الكبير إلى تجربة.|E se a gente fosse por um ano, só pra ver?|وإذا رحنا سنة بس نجرب؟|[[e se]] + منصوب الماضي fôssemos للاقتراح.
A|Um ano! E, caso não dê certo, voltamos sem drama.|سنة واحدة! وإن لم تنجح، نعود بلا دراما.|🔙
>Dar certo é funcionar como a gente quer.|dar certo أن تنجح الأمور.|يلتقط الاقتراح بسرعة ويضع ضمانة.|Um ano! Se não rolar, a gente volta e pronto.|سنة! إذا ما مشي الحال منرجع وخلص.|[[caso]] + منصوب dê من dar. وعكسها [[dar errado]].
B|Então está decidido. Mas quem conta para o Guto é você!|إذن تقرر الأمر. لكن أنت من سيخبر غوتو!|😅
>Quem conta é você: a tarefa difícil vai para ele.|المهمة الصعبة له.|تختم بالمزاح بعد نقاش ثقيل.|Fechou. Mas quem fala com o Guto é você!|تم. بس أنت اللي بتخبر غوتو!|[[quem... é você]] للتشديد على الفاعل.
`, [['ما الحل الوسط؟', '[[E se fôssemos por um ano, para testar?]]', 'الذهاب سنة للتجربة', 'أن يسافر لوكاس وحده', 'رفض العرض'], ['أكمل: [[É melhor nós ___ cedo.|É melhor nós sairmos cedo.]]', 'المصدر المصرّف مع nós: + mos.', 'sairmos', 'sair-nos', 'saímos'], ['ماذا تعني [[dar certo]]؟', 'وعكسها dar errado.', 'ينجح', 'يعطي حقاً', 'يتأخر']]);
}
