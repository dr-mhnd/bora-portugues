// حكاية يارا: رواية متسلسلة للقراءة والفهم، فصلان لكل وحدة، وكل فصل يستعمل قواعد وحدته.
// ch('الوحدة', 'Título', 'العنوان', `جملة|ترجمة` لكل سطر, [[السؤال, الشرح, الصحيح, خطأ, خطأ] ×3], 'مهمة الكلام المرتبطة بالفصل')
window.Story = [];
{
const ch = (u, pt, t, text, q, say) => window.Story.push({ u, pt, t, l: text.trim().split('\n').map(s => s.split('|')), q: q.map(([q, e, ...o]) => ({ q, e, o })), say });

/* ========== A1 ========== */
ch('a1-1', 'Oi, Brasil!', 'مرحباً يا برازيل', `
Oi! Eu sou a Yara.|مرحباً! أنا يارا.
Bom dia, São Paulo!|صباح الخير يا ساو باولو!
A rua é bonita.|الشارع جميل.
A casa é azul.|البيت أزرق.
Tchau, avião! Oi, Brasil!|وداعاً أيتها الطائرة! مرحباً يا برازيل!`,
[['من تتكلم؟', '[[Eu sou a Yara.]]', 'يارا', 'سلمى', 'آنا'], ['ما لون البيت؟', '[[azul]] = أزرق.', 'أزرق', 'أحمر', 'أخضر'], ['أين هي الآن؟', '[[Bom dia, São Paulo!]]', 'في ساو باولو', 'في ريو', 'في الطائرة']], 'سلّم وقل اسمك، ثم صف شيئاً واحداً تراه: A casa é...');
ch('a1-1', 'Yara com ípsilon', 'يارا بحرف Y', `
— Bom dia! Qual é o seu nome?|ـ صباح الخير! ما اسمك؟
— Yara.|ـ يارا.
— Como se escreve?|ـ كيف يُكتب؟
— Ípsilon, a, erre, a.|ـ Y, A, R, A.
— Aqui está a chave. Bem-vinda!|ـ هذا هو المفتاح. أهلاً بك!`,
[['ماذا تفعل يارا؟', '[[Como se escreve?]] سؤال عن الكتابة.', 'تهجّئ اسمها', 'تطلب قهوة', 'تسأل عن الساعة'], ['ماذا أخذت؟', '[[a chave]] = المفتاح.', 'المفتاح', 'الكتاب', 'الهاتف'], ['ما أول حرف في اسمها؟', '[[ípsilon]] اسم الحرف Y.', 'Y', 'I', 'J']], 'هجّئ اسمك حرفاً حرفاً، ثم هجّئ اسم شخص تحبه.');

ch('a1-2', 'A vizinha', 'الجارة', `
Yara é jordaniana. Ela é padeira.|يارا أردنية. هي خبّازة.
Dona Célia é a vizinha. Ela é brasileira.|السيدة سيليا هي الجارة. هي برازيلية.
— Você é de onde, minha filha?|ـ من أين أنتِ يا ابنتي؟
— Eu sou de Amã, na Jordânia.|ـ أنا من عمّان، في الأردن.
— Você é professora?|ـ هل أنتِ معلمة؟
— Não, eu não sou professora. Eu sou padeira.|ـ لا، لست معلمة. أنا خبّازة.`,
[['ما مهنة يارا؟', '[[Eu sou padeira.]]', 'خبّازة', 'معلمة', 'طبيبة'], ['من السيدة سيليا؟', '[[a vizinha]] = الجارة.', 'الجارة', 'الأم', 'المديرة'], ['من أين يارا؟', '[[de Amã]]', 'من عمّان', 'من بيروت', 'من القدس']], 'عرّف بنفسك بأربع جمل: الاسم، البلد، المدينة، العمل. ثم قل شيئاً واحداً لستَ إياه: Eu não sou...');
ch('a1-2', 'Uma carta velha', 'رسالة قديمة', `
Yara tem uma carta velha na mala.|عند يارا رسالة قديمة في الحقيبة.
A carta é do Elias.|الرسالة من إلياس.
Elias é o irmão do avô da Yara.|إلياس هو أخو جدّ يارا.
— Ele é brasileiro? — pergunta Dona Célia.|ـ هل هو برازيلي؟ ـ تسأل السيدة سيليا.
— Não, ele é jordaniano, mas a carta é do Brasil.|ـ لا، هو أردني، لكن الرسالة من البرازيل.
— Que mistério! — diz Dona Célia.|ـ يا له من لغز! ـ تقول السيدة سيليا.`,
[['من إلياس؟', '[[o irmão do avô]] = أخو الجد.', 'أخو جدّ يارا', 'أخو يارا', 'أبو يارا'], ['من أين جاءت الرسالة؟', '[[a carta é do Brasil]]', 'من البرازيل', 'من الأردن', 'من لبنان'], ['أين الرسالة؟', '[[na mala]]', 'في الحقيبة', 'على الطاولة', 'في السيارة']], 'تكلّم عن شخصين من عائلتك: من هما، وما مهنتهما، ومن أين هما.');

ch('a1-3', 'Onde está a chave?', 'أين المفتاح؟', `
Yara está no quarto. Ela está cansada.|يارا في الغرفة. هي متعبة.
A carta está na mesa.|الرسالة على الطاولة.
Mas o que é isto? Uma chave pequena!|لكن ما هذا؟ مفتاح صغير!
A chave está dentro da carta.|المفتاح داخل الرسالة.
Yara está com fome, mas está muito curiosa.|يارا جائعة، لكنها فضولية جداً.
Onde está a porta desta chave?|أين باب هذا المفتاح؟`,
[['ماذا وجدت يارا؟', '[[Uma chave pequena!]]', 'مفتاحاً صغيراً', 'نقوداً', 'صورة'], ['أين كان؟', '[[dentro da carta]]', 'داخل الرسالة', 'تحت السرير', 'في المطبخ'], ['كيف تشعر يارا؟', '[[cansada]] و[[com fome]] و[[curiosa]]', 'متعبة وفضولية', 'حزينة', 'خائفة']], 'صف أين أنت الآن وكيف تشعر، وأين ثلاثة أشياء حولك.');
ch('a1-3', 'A cidade é grande', 'المدينة كبيرة', `
São Paulo é uma cidade muito grande.|ساو باولو مدينة كبيرة جداً.
Hoje está frio e a rua está molhada.|اليوم الجو بارد والشارع مبلل.
Yara está na janela com um café.|يارا عند النافذة مع قهوة.
Ela está com saudade da mãe.|هي مشتاقة إلى أمها.
— Mãe, eu estou bem. O Brasil é lindo, mas está frio!|ـ ماما، أنا بخير. البرازيل جميلة، لكن الجو بارد!
— Você está sozinha? — Não, a Dona Célia está aqui.|ـ هل أنت وحدك؟ ـ لا، السيدة سيليا هنا.`,
[['كيف الطقس؟', '[[está frio]]', 'بارد', 'حار', 'مشمس'], ['إلى من تشتاق يارا؟', '[[com saudade da mãe]]', 'إلى أمها', 'إلى أختها', 'إلى إلياس'], ['لماذا نقول [[é grande]] لكن [[está frio]]؟', 'ser لما هو الشيء، وestar لحاله الآن.', 'الأولى صفة ثابتة والثانية حال الآن', 'لا فرق بينهما', 'الأولى للماضي']], 'صف مدينتك بـ é، ثم صف طقسها اليوم بـ está.');

ch('a1-4', 'Rua das Flores, 27', 'شارع الزهور 27', `
A carta tem uma data: 12 de maio de 1958.|في الرسالة تاريخ: 12 أيار 1958.
Tem também um endereço: Rua das Flores, 27.|فيها أيضاً عنوان: شارع الزهور، 27.
Elias tem vinte anos na carta.|عمر إلياس عشرون عاماً في الرسالة.
— Dona Célia, que horas são?|ـ سيدة سيليا، كم الساعة؟
— São três e meia. Por quê?|ـ الثالثة والنصف. لماذا؟
— O correio fecha às cinco!|ـ البريد يغلق في الخامسة!`,
[['ما تاريخ الرسالة؟', '[[12 de maio de 1958]]', '12 أيار 1958', '2 آذار 1985', '20 أيار 1968'], ['كم كان عمر إلياس؟', '[[Elias tem vinte anos.]]', 'عشرين سنة', 'اثنتي عشرة سنة', 'ثلاثين سنة'], ['متى يغلق البريد؟', '[[às cinco]]', 'في الخامسة', 'في الثالثة والنصف', 'في السادسة']], 'قل تاريخ ميلادك وعمرك، والساعة الآن، ورقمين مهمين في حياتك.');
ch('a1-4', 'No correio', 'في البريد', `
São quatro e quinze. Yara está no correio.|الرابعة والربع. يارا في البريد.
Tem dez pessoas na fila.|يوجد عشرة أشخاص في الطابور.
— Bom dia. Esta rua existe?|ـ صباح الخير. هل هذا الشارع موجود؟
— Existe, mas agora tem outro nome.|ـ نعم موجود، لكن له الآن اسم آخر.
— Quanto custa o mapa?|ـ كم ثمن الخريطة؟
— Oito reais e cinquenta centavos.|ـ ثمانية ريالات وخمسون سنتاً.`,
[['هل الشارع موجود؟', '[[agora tem outro nome]]', 'نعم، لكن باسم آخر', 'لا', 'نعم، بالاسم نفسه'], ['كم ثمن الخريطة؟', '[[oito reais e cinquenta centavos]]', '8,50', '18,50', '8,15'], ['كم شخصاً في الطابور؟', '[[Tem dez pessoas.]]', 'عشرة', 'اثنان', 'ستة']], 'احكِ عن موعد: اليوم والساعة والمكان والسعر.');

ch('a1-5', 'A Padaria Cedro', 'مخبز الأرز', `
Perto de casa tem uma padaria: a Padaria Cedro.|قرب البيت يوجد مخبز: مخبز الأرز.
O pão é quente, os bolos são lindos.|الخبز ساخن، والكعكات جميلة.
— Eu queria um café e dois pães de queijo, por favor.|ـ أريد قهوة وخبزتي جبن من فضلك.
— Mais alguma coisa?|ـ شيء آخر؟
— Queria também um trabalho!|ـ أريد عملاً أيضاً!
O dono, o Davi, olha para a Yara e ri.|صاحب المخبز، دافي، ينظر إلى يارا ويضحك.`,
[['ماذا طلبت يارا مع القهوة؟', '[[dois pães de queijo]]', 'خبزتي جبن', 'كعكة', 'عصيراً'], ['ماذا طلبت أيضاً؟', '[[Queria também um trabalho!]]', 'عملاً', 'الحساب', 'كيساً'], ['من دافي؟', '[[o dono]] = المالك.', 'صاحب المخبز', 'الجار', 'زبون']], 'اطلب فطوراً كاملاً بأدب: شراباً وطعاماً، ثم اطلب شيئاً غير متوقع!');
ch('a1-5', 'O teste', 'الاختبار', `
— Você é padeira? Então faça um pão da sua terra.|ـ أنت خبازة؟ إذن اصنعي خبزاً من بلدك.
Yara quer farinha, água, sal e zaatar.|يارا تريد طحيناً وماءً وملحاً وزعتراً.
— Zaatar? Temos! É a receita da casa.|ـ زعتر؟ عندنا! إنها وصفة البيت.
Yara come um pedaço do pão da casa.|تأكل يارا قطعة من خبز البيت.
O gosto é igual ao pão da avó!|الطعم مثل خبز الجدة تماماً!
— De quem é esta receita, Davi?|ـ لمن هذه الوصفة يا دافي؟`,
[['ماذا يشبه طعم الخبز؟', '[[igual ao pão da avó]]', 'خبز جدتها', 'خبز دافي', 'البيتزا'], ['ما الغريب في المخبز؟', '[[Zaatar? Temos!]]', 'عندهم زعتر', 'لا يوجد طحين', 'الخبز بارد'], ['ماذا تريد يارا أن تعرف؟', '[[De quem é esta receita?]]', 'صاحب الوصفة', 'ثمن الخبز', 'ساعات العمل']], 'صف طبقك المفضل: مكوناته وطعمه ومن يطبخه.');

ch('a1-6', 'A rotina nova', 'الروتين الجديد', `
Yara acorda às quatro da manhã.|تستيقظ يارا في الرابعة صباحاً.
Ela toma café, pega o ônibus e chega às cinco.|تشرب القهوة وتركب الباص وتصل في الخامسة.
Ela faz pão e o Davi abre a loja.|هي تصنع الخبز ودافي يفتح المحل.
Os clientes sempre pedem o pão de zaatar.|الزبائن يطلبون خبز الزعتر دائماً.
À noite, ela estuda português.|في الليل تدرس البرتغالية.
Ela nunca dorme depois das nove!|لا تنام بعد التاسعة أبداً!`,
[['متى تستيقظ يارا؟', '[[às quatro da manhã]]', 'في الرابعة', 'في الخامسة', 'في التاسعة'], ['من يفتح المحل؟', '[[o Davi abre a loja]]', 'دافي', 'يارا', 'سيليا'], ['ماذا تفعل ليلاً؟', '[[ela estuda português]]', 'تدرس', 'تعمل', 'تخرج']], 'احكِ روتينك من الصباح إلى الليل بست جمل، مع sempre وnunca.');
ch('a1-6', 'A letra na parede', 'الخط على الجدار', `
Hoje a Yara está limpando a cozinha.|اليوم تنظف يارا المطبخ.
Ela vê um papel velho na parede.|ترى ورقة قديمة على الجدار.
É a receita do pão. A letra é bonita.|إنها وصفة الخبز. الخط جميل.
Yara conhece essa letra!|يارا تعرف هذا الخط!
Ela pega a carta e compara.|تأخذ الرسالة وتقارن.
É a mesma letra: Elias!|إنه الخط نفسه: إلياس!`,
[['ماذا رأت على الجدار؟', '[[um papel velho... a receita do pão]]', 'وصفة الخبز', 'صورة', 'خريطة'], ['كيف عرفت صاحبها؟', '[[É a mesma letra.]]', 'من الخط', 'من الاسم', 'من دافي'], ['ماذا كانت تفعل؟', '[[está limpando]]', 'تنظف المطبخ', 'تخبز', 'تنام']], 'قل ماذا تفعل الآن، وماذا يفعل شخصان آخران في هذه اللحظة: está + -ndo.');

ch('a1-7', 'A família do Davi', 'عائلة دافي', `
— Davi, quem é o dono antigo da padaria?|ـ دافي، من هو صاحب المخبز القديم؟
— É o meu avô. O nome dele é Elias.|ـ إنه جدي. اسمه إلياس.
Yara fica branca como a farinha.|يارا تصير بيضاء كالطحين.
— O irmão do meu avô também é Elias!|ـ أخو جدي اسمه إلياس أيضاً!
— Então o seu avô e o meu avô são irmãos?|ـ إذن جدك وجدي أخوان؟
— Davi... nós somos primos!|ـ دافي... نحن أقارب!`,
[['من إلياس بالنسبة إلى دافي؟', '[[É o meu avô.]]', 'جده', 'أبوه', 'عمه'], ['ماذا اكتشفا؟', '[[nós somos primos]]', 'أنهما قريبان', 'أنهما جاران', 'أن الوصفة خطأ'], ['ما معنى [[branca como a farinha]]؟', 'تشبيه: شحب وجهها من المفاجأة.', 'شحبت من المفاجأة', 'لبست الأبيض', 'وقع عليها الطحين']], 'ارسم عائلتك بالكلام: خمسة أشخاص مع meu وminha، ثم قل اسم كل واحد: O nome dele é...');
ch('a1-7', 'A foto do avô', 'صورة الجد', `
Davi tem uma foto do avô no celular.|عند دافي صورة لجده في الهاتف.
Elias é alto, magro e tem olhos verdes.|إلياس طويل ونحيف وعيناه خضراوان.
— Seus olhos são iguais aos dele, Yara!|ـ عيناك مثل عينيه يا يارا!
Ao lado dele tem uma menina pequena.|بجانبه طفلة صغيرة.
— Esta é a minha mãe, a Teresa.|ـ هذه أمي، تيريزا.
— E aquela casa atrás?|ـ وذلك البيت في الخلف؟
— Aquela é a casa de Santos.|ـ ذاك بيت سانتوس.`,
[['كيف يبدو إلياس؟', '[[alto, magro... olhos verdes]]', 'طويل وعيناه خضراوان', 'قصير وشعره أسود', 'سمين ومضحك'], ['من الطفلة؟', '[[a minha mãe, a Teresa]]', 'أم دافي', 'أخت دافي', 'يارا'], ['أين البيت؟', '[[a casa de Santos]]', 'في سانتوس', 'في ريو', 'في عمّان']], 'صف شخصاً تعرفه: شكله وطبعه وعلاقتك به، ودع السامع يحزر من هو.');

ch('a1-8', 'Como eu chego lá?', 'كيف أصل إلى هناك؟', `
Domingo. Yara vai à antiga Rua das Flores.|الأحد. تذهب يارا إلى شارع الزهور القديم.
— Com licença, como eu chego à Rua Cedro?|ـ عفواً، كيف أصل إلى شارع الأرز؟
— Siga em frente e vire à direita no banco.|ـ اذهبي إلى الأمام وانعطفي يميناً عند البنك.
Ela vai a pé. Não é longe.|تذهب مشياً. ليس بعيداً.
O número 27 fica ao lado da igreja.|الرقم 27 يقع بجانب الكنيسة.
A porta é verde e está fechada.|الباب أخضر ومغلق.`,
[['كيف ذهبت؟', '[[a pé]] = مشياً.', 'مشياً', 'بالباص', 'بالمترو'], ['أين تنعطف؟', '[[vire à direita no banco]]', 'يميناً عند البنك', 'يساراً عند البنك', 'يميناً عند الكنيسة'], ['كيف كان الباب؟', '[[verde... fechada]]', 'أخضر ومغلقاً', 'أزرق ومفتوحاً', 'أخضر ومفتوحاً']], 'اشرح لشخص كيف يصل من بيتك إلى أقرب محل: استعمل siga وvire وfica.');
ch('a1-8', 'A chave não entra', 'المفتاح لا يدخل', `
Yara tenta abrir a porta com a chave.|تحاول يارا فتح الباب بالمفتاح.
Não entra. A chave é muito pequena!|لا يدخل. المفتاح صغير جداً!
Um homem velho sai da casa ao lado.|يخرج رجل عجوز من البيت المجاور.
— Essa chave não é de porta, moça.|ـ هذا المفتاح ليس لباب يا آنسة.
— É de quê, então?|ـ لأي شيء هو إذن؟
— É de uma caixa. Venha, entre, tome um café.|ـ لصندوق. تعالي، ادخلي، اشربي قهوة.`,
[['لماذا لم يُفتح الباب؟', '[[A chave é muito pequena!]]', 'المفتاح صغير جداً', 'الباب مكسور', 'لم تجد البيت'], ['المفتاح لـ...', '[[É de uma caixa.]]', 'صندوق', 'باب', 'سيارة'], ['ماذا عرض عليها الرجل؟', '[[tome um café]]', 'قهوة', 'المال', 'خريطة']], 'استقبل ضيفاً في بيتك بأربعة أوامر لطيفة: entre, venha, tome, fique...');

ch('a1-9', 'O casaco vermelho', 'المعطف الأحمر', `
Está frio e a Yara não tem casaco.|الجو بارد وليس عند يارا معطف.
Ela vai à feira com a Dona Célia.|تذهب إلى السوق مع السيدة سيليا.
— Este vermelho é mais bonito que o azul.|ـ هذا الأحمر أجمل من الأزرق.
— Quanto é? — Cem reais. — Está caro! Faz por setenta?|ـ كم؟ ـ مئة ريال. ـ غالٍ! بسبعين؟
— Oitenta, no Pix. — Fechado!|ـ ثمانون بـ Pix. ـ اتفقنا!
O casaco é velho, mas é quente e barato.|المعطف قديم، لكنه دافئ ورخيص.`,
[['كم دفعت؟', '[[Oitenta, no Pix.]]', '80', '100', '70'], ['لماذا اختارت الأحمر؟', '[[mais bonito que o azul]]', 'أجمل من الأزرق', 'أرخص من الأزرق', 'أكبر من الأزرق'], ['كيف المعطف؟', '[[velho, mas... quente e barato]]', 'قديم ودافئ', 'جديد وغالٍ', 'خفيف']], 'مثّل مساومة كاملة: اسأل عن السعر، واعترض، واقترح، واتفق.');
ch('a1-9', 'O presente', 'الهدية', `
Yara compra também uma camisa branca para o Davi.|تشتري يارا أيضاً قميصاً أبيض لدافي.
— Qual é o tamanho dele? — pergunta a vendedora.|ـ ما مقاسه؟ ـ تسأل البائعة.
— Ele é grande e gosta de pão. Tamanho G!|ـ هو كبير ويحب الخبز. مقاس كبير!
Davi abre o presente e fica feliz.|يفتح دافي الهدية ويفرح.
— Obrigado, prima! É perfeita!|ـ شكراً يا قريبتي! إنها رائعة!
— Agora me leva para Santos?|ـ والآن هل تأخذني إلى سانتوس؟`,
[['لمن القميص؟', '[[para o Davi]]', 'لدافي', 'لإلياس', 'للسيدة سيليا'], ['ما المقاس؟', '[[G]] = grande.', 'كبير', 'صغير', 'وسط'], ['ماذا تريد يارا؟', '[[me leva para Santos]]', 'الذهاب إلى سانتوس', 'استرداد المال', 'معطفاً آخر']], 'صف ما تلبسه اليوم: القطعة واللون والمقاس، وماذا ستشتري لصديقك.');

ch('a1-10', 'O caderno da Yara', 'دفتر يارا', `
Yara escreve no caderno tudo o que sabe.|تكتب يارا في الدفتر كل ما تعرفه.
1. Elias é o avô do Davi.|1. إلياس هو جد دافي.
2. A Padaria Cedro é dele.|2. مخبز الأرز له.
3. A chave é de uma caixa.|3. المفتاح لصندوق.
4. Tem uma casa em Santos.|4. يوجد بيت في سانتوس.
Mas por que ele nunca volta para Amã?|لكن لماذا لا يعود إلى عمّان أبداً؟`,
[['لمن المخبز؟', '[[é dele]] = له، أي لإلياس.', 'لإلياس', 'ليارا', 'لسيليا'], ['ماذا لا تعرف يارا؟', '[[por que ele nunca volta]]', 'لماذا لم يعد', 'أين البيت', 'لمن المفتاح'], ['ماذا تفعل في هذا الفصل؟', '[[escreve no caderno]]', 'ترتب ما تعرفه', 'تسافر', 'تخبز']], 'لخّص الحكاية حتى الآن بخمس جمل من عندك.');
ch('a1-10', 'A resposta da mãe', 'جواب الأم', `
Yara liga para a mãe em Amã.|تتصل يارا بأمها في عمّان.
— Mãe, o tio Elias tem uma família aqui!|ـ ماما، العم إلياس عنده عائلة هنا!
A mãe não fala nada. Ela está chorando.|الأم لا تقول شيئاً. إنها تبكي.
— Seu avô espera uma carta há muitos anos.|ـ جدك ينتظر رسالة منذ سنوات كثيرة.
— Eu tenho a carta, mãe. Mas quero a história toda.|ـ الرسالة معي يا ماما. لكنني أريد القصة كاملة.
— Então vá a Santos, minha filha.|ـ إذن اذهبي إلى سانتوس يا ابنتي.`,
[['لماذا تبكي الأم؟', 'الجد ينتظر خبراً منذ سنوات.', 'تأثرت بالخبر', 'هي مريضة', 'أضاعت الرسالة'], ['ماذا تريد يارا؟', '[[a história toda]]', 'القصة كاملة', 'العودة إلى عمّان', 'مالاً'], ['بماذا تنصحها أمها؟', '[[vá a Santos]]', 'أن تذهب إلى سانتوس', 'أن تعود', 'أن تكتب رسالة']], 'كلّم أمك أو صديقك بالبرتغالية دقيقة كاملة: أين أنت، ماذا تفعل، ماذا تريد.');

/* ========== A2 ========== */
ch('a2-1', 'O que aconteceu ontem', 'ماذا حدث أمس', `
Ontem a Yara voltou à casa do vizinho velho.|أمس عادت يارا إلى بيت الجار العجوز.
O nome dele é Seu Antônio. Ele fez café e contou uma história.|اسمه السيد أنطونيو. أعدّ قهوة وحكى قصة.
— Eu conheci o Elias em 1958. Ele chegou de navio, sozinho.|ـ تعرفت على إلياس عام 1958. وصل بالسفينة وحده.
— Ele trouxe só uma mala e um saco de zaatar.|ـ أحضر حقيبة واحدة فقط وكيس زعتر.
— E por que ele não voltou?|ـ ولماذا لم يعد؟
— Porque ele se apaixonou, moça.|ـ لأنه وقع في الحب يا آنسة.`,
[['كيف وصل إلياس؟', '[[chegou de navio]]', 'بالسفينة', 'بالطائرة', 'بالقطار'], ['ماذا أحضر معه؟', '[[só uma mala e um saco de zaatar]]', 'حقيبة وزعتراً', 'عائلته', 'مالاً كثيراً'], ['لماذا لم يعد؟', '[[ele se apaixonou]]', 'وقع في الحب', 'مرض', 'لم يجد سفينة']], 'احكِ ماذا فعلت أمس بستة أفعال في الماضي التام.');
ch('a2-1', 'A moça do porto', 'فتاة الميناء', `
Elias trabalhou no porto de Santos por dois anos.|عمل إلياس في ميناء سانتوس سنتين.
Um dia, ele viu uma moça que vendia flores. Ela se chamava Rosa.|ذات يوم رأى فتاة تبيع الزهور. كان اسمها روزا.
Ele comprou uma flor e deu a flor para ela.|اشترى زهرة وأعطاها إياها.
Rosa riu e disse: “Você já pagou, a flor é sua!”|ضحكت روزا وقالت: «لقد دفعت، الزهرة لك!»
Eles se casaram em 1960 e abriram a padaria.|تزوجا عام 1960 وفتحا المخبز.
Seu Antônio foi ao casamento e comeu pão de zaatar.|ذهب السيد أنطونيو إلى العرس وأكل خبز الزعتر.`,
[['ماذا كانت روزا تبيع؟', '[[vendia flores]]', 'زهوراً', 'خبزاً', 'سمكاً'], ['متى تزوجا؟', '[[em 1960]]', '1960', '1958', '1962'], ['لماذا ضحكت روزا؟', 'اشترى الزهرة ثم أهداها لبائعتها.', 'لأنه أهداها زهرة اشتراها منها', 'لأنه لم يدفع', 'لأنه وقع']], 'احكِ كيف تعارف شخصان تعرفهما: أين ومتى وماذا حدث بعدها.');

ch('a2-2', 'Quando Teresa era criança', 'حين كانت تيريزا طفلة', `
Davi levou a Yara para conhecer a mãe dele.|أخذ دافي يارا لتتعرف على أمه.
— Quando eu era criança, a padaria ficava cheia — contou Teresa.|ـ حين كنت طفلة كان المخبز يمتلئ ـ حكت تيريزا.
— Meu pai acordava às três e cantava em árabe.|ـ كان أبي يستيقظ في الثالثة ويغني بالعربية.
— Eu não entendia nada, mas achava lindo.|ـ لم أكن أفهم شيئاً، لكنني كنت أراه جميلاً.
— Todo ano, em maio, ele ficava triste e escrevia uma carta.|ـ كل سنة في أيار كان يحزن ويكتب رسالة.
— E mandava? — Não. Ele guardava na caixa.|ـ وهل كان يرسلها؟ ـ لا. كان يحفظها في الصندوق.`,
[['ماذا كان الأب يفعل في الثالثة؟', '[[acordava às três e cantava]]', 'يستيقظ ويغني', 'ينام', 'يكتب'], ['متى كان يحزن؟', '[[todo ano, em maio]]', 'كل أيار', 'كل يوم', 'في الشتاء'], ['ماذا كان يفعل بالرسائل؟', '[[guardava na caixa]]', 'يحفظها في الصندوق', 'يرسلها', 'يحرقها']], 'احكِ عن عادة كانت عند أحد كبار عائلتك: كان يفعل ماذا، ومتى، وكيف كنت تشعر.');
ch('a2-2', 'A briga', 'الخلاف', `
— O que aconteceu entre ele e o irmão? — perguntou Yara.|ـ ماذا حدث بينه وبين أخيه؟ ـ سألت يارا.
Teresa pensou um pouco. Chovia lá fora.|فكرت تيريزا قليلاً. كانت تمطر في الخارج.
— O irmão dele não queria a viagem. Os dois brigaram no porto.|ـ أخوه لم يكن يريد السفر. تشاجر الاثنان في الميناء.
— Meu pai estava zangado e disse: “Nunca mais volto!”|ـ كان أبي غاضباً وقال: «لن أعود أبداً!»
— Ele tinha vinte anos. Era jovem e teimoso.|ـ كان عمره عشرين عاماً. كان شاباً وعنيداً.
Yara sorriu: o avô dela também era teimoso.|ابتسمت يارا: جدها أيضاً كان عنيداً.`,
[['سبب الخلاف:', '[[não queria a viagem]]', 'السفر', 'المال', 'روزا'], ['كيف كان الطقس حين كانتا تتكلمان؟', '[[Chovia lá fora.]] خلفية بالماضي الناقص.', 'ماطراً', 'مشمساً', 'مثلجاً'], ['لماذا ابتسمت يارا؟', '[[também era teimoso]]', 'الأخوان متشابهان في العناد', 'لم تصدق القصة', 'تذكرت أمها']], 'احكِ عن خلاف قديم انتهى أو لم ينته: كيف كان الجو، وماذا قيل، وماذا حدث.');

ch('a2-3', 'O plano', 'الخطة', `
— No sábado vou a Santos. Você vai comigo? — perguntou Yara.|ـ السبت سأذهب إلى سانتوس. هل تأتي معي؟ ـ سألت يارا.
— Sábado não posso, vou trabalhar — respondeu Davi.|ـ السبت لا أستطيع، سأعمل ـ أجاب دافي.
— E no domingo? — Domingo dá! A padaria fecha ao meio-dia.|ـ والأحد؟ ـ الأحد ممكن! المخبز يغلق ظهراً.
— Então a gente se encontra na rodoviária à uma.|ـ إذن نلتقي في محطة الحافلات في الواحدة.
— Combinado! Vou levar pão para a viagem.|ـ اتفقنا! سآخذ خبزاً للرحلة.
— Com zaatar, por favor!|ـ بالزعتر من فضلك!`,
[['متى سيسافران؟', '[[Domingo dá!]]', 'الأحد', 'السبت', 'الاثنين'], ['أين سيلتقيان؟', '[[na rodoviária à uma]]', 'في محطة الحافلات', 'في المخبز', 'في بيت سيليا'], ['لماذا لا يستطيع يوم السبت؟', '[[vou trabalhar]]', 'سيعمل', 'سيسافر', 'هو مريض']], 'رتّب رحلة مع صديق: اقترح يوماً، وسيعتذر، فاقترح غيره، واتفقا على المكان والساعة.');
ch('a2-3', 'Por ele, para ele', 'من أجله وإليه', `
Na véspera, Yara não consegue dormir.|في الليلة السابقة لا تستطيع يارا النوم.
Ela faz uma lista: água, chave, carta, carregador.|تعدّ قائمة: ماء، مفتاح، رسالة، شاحن.
“Vou fazer isso pelo meu avô”, ela pensa.|«سأفعل هذا من أجل جدي»، تفكر.
Amanhã ela vai passar pela serra e vai ver o mar.|غداً ستعبر الجبال وسترى البحر.
Dona Célia liga: — Leve um casaco para a noite!|السيدة سيليا تتصل: ـ خذي معطفاً للمساء!
— Vou levar, Dona Célia. Obrigada por tudo.|ـ سآخذه يا سيدة سيليا. شكراً على كل شيء.`,
[['لماذا تفعل يارا ذلك؟', '[[pelo meu avô]] = من أجل جدي.', 'من أجل جدها', 'من أجل المال', 'من أجل دافي'], ['ماذا سترى غداً؟', '[[vai ver o mar]]', 'البحر', 'الثلج', 'عمّان'], ['بماذا نصحتها سيليا؟', '[[Leve um casaco.]]', 'أن تأخذ معطفاً', 'أن تنام', 'ألا تسافر']], 'ماذا ستفعل غداً، ولماذا، ولمن؟ استعمل vou وpor وpara.');

ch('a2-4', 'A caixa', 'الصندوق', `
A casa de Santos é pequena. Teresa deu a chave da porta ao Davi.|بيت سانتوس صغير. أعطت تيريزا مفتاح الباب لدافي.
Ele a abriu devagar.|فتحه ببطء.
A caixa estava debaixo da cama. Yara a pegou com cuidado.|كان الصندوق تحت السرير. أخذته يارا بحذر.
— Me dá a chave pequena? — pediu Davi.|ـ أتعطينني المفتاح الصغير؟ ـ طلب دافي.
— Não, eu abro. Ele a mandou para a minha família.|ـ لا، أنا أفتحه. لقد أرسله إلى عائلتي.
A chave entrou. Os dois se olharam.|دخل المفتاح. نظر كل منهما إلى الآخر.`,
[['أين كان الصندوق؟', '[[debaixo da cama]]', 'تحت السرير', 'في المطبخ', 'فوق الخزانة'], ['في [[Yara a pegou]]، على من تعود [[a]]؟', '[[a caixa]] مؤنثة.', 'على الصندوق', 'على يارا', 'على المفتاح'], ['من فتح الصندوق؟', '[[Não, eu abro.]]', 'يارا', 'دافي', 'تيريزا']], 'احكِ عن هدية: من أعطاك إياها، وماذا فعلت بها. لا تكرر اسمها، بل استعمل الضمائر.');
ch('a2-4', 'Trinta cartas', 'ثلاثون رسالة', `
Dentro da caixa havia trinta cartas e um caderno.|كان داخل الصندوق ثلاثون رسالة ودفتر.
As cartas eram para o avô da Yara. Elias nunca as mandou.|كانت الرسائل إلى جد يارا. لم يرسلها إلياس أبداً.
Yara leu uma e a traduziu para o Davi.|قرأت يارا واحدة وترجمتها لدافي.
“Irmão, hoje nasceu minha filha. Eu lhe dei o nome da nossa mãe.”|«أخي، اليوم وُلدت ابنتي. أعطيتها اسم أمنا.»
Davi ficou em silêncio. Depois abraçou a prima.|صمت دافي. ثم عانق قريبته.
— Ele sentia falta de vocês — disse. — Muita.|ـ كان يشتاق إليكم ـ قال. ـ كثيراً.`,
[['كم رسالة في الصندوق؟', '[[trinta cartas]]', 'ثلاثون', 'ثلاث عشرة', 'ثلاث'], ['ما الخبر في الرسالة؟', '[[hoje nasceu minha filha]]', 'ولادة ابنته', 'زواجه', 'مرضه'], ['ما معنى [[sentir falta de]]؟', 'مثل sentir saudade.', 'يشتاق إلى', 'يغضب من', 'ينسى']], 'لمن كتبت آخر رسالة طويلة؟ احكِ ماذا قلت له: me, te, lhe.');

ch('a2-5', 'Santos ou São Paulo?', 'سانتوس أم ساو باولو؟', `
Davi e Yara caminham na praia.|يمشي دافي ويارا على الشاطئ.
— Santos é mais calma do que São Paulo — diz ela.|ـ سانتوس أهدأ من ساو باولو ـ تقول.
— É, mas São Paulo tem mais trabalho e comida melhor.|ـ نعم، لكن ساو باولو فيها عمل أكثر وطعام أفضل.
— Melhor? O peixe daqui é o melhor que eu já comi!|ـ أفضل؟ السمك هنا أفضل ما أكلت!
— Você é tão teimosa quanto o meu avô.|ـ أنت عنيدة مثل جدي.
— E você fala tanto quanto a minha mãe!|ـ وأنت تتكلم بقدر أمي!`,
[['ما ميزة سانتوس عند يارا؟', '[[mais calma]]', 'أهدأ', 'أكبر', 'أرخص'], ['بمن شبّه دافي يارا؟', '[[tão teimosa quanto o meu avô]]', 'بجده', 'بأمه', 'بسيليا'], ['ما الأفضل عند يارا؟', '[[O peixe daqui é o melhor.]]', 'السمك', 'الخبز', 'القهوة']], 'قارن بين مدينتين أو شخصين بخمس جمل: mais do que, tão quanto, o melhor.');
ch('a2-5', 'O caderninho', 'الدفتر الصغير', `
O caderno tinha receitas, desenhos e contas.|كان في الدفتر وصفات ورسوم وحسابات.
A primeira receita era a mais simples; a última, a mais difícil.|كانت الوصفة الأولى أبسطها، والأخيرة أصعبها.
Na última página havia um desenho: dois meninos e um cedro enorme.|في الصفحة الأخيرة رسم: ولدان وشجرة أرز ضخمة.
Um menino era maior; o outro, bem pequenininho.|كان أحدهما أكبر والآخر صغيراً جداً.
— O menor é o meu avô — disse Yara.|ـ الأصغر هو جدي ـ قالت يارا.
Embaixo, em árabe: “A nossa árvore é mais forte do que o mar.”|تحته بالعربية: «شجرتنا أقوى من البحر.»`,
[['ماذا في الصفحة الأخيرة؟', '[[dois meninos e um cedro]]', 'رسم لولدين وشجرة', 'وصفة سهلة', 'خريطة'], ['من الأصغر في الرسم؟', '[[O menor é o meu avô.]]', 'جد يارا', 'إلياس', 'دافي'], ['الجملة العربية تعني أن...', '[[mais forte do que o mar]]', 'العائلة أقوى من المسافة', 'الشجرة قطعت', 'البحر خطير']], 'صف رسماً أو صورة تحبها: الأكبر والأصغر والأجمل، ولماذا تحبها.');

ch('a2-6', 'Febre em Santos', 'حرارة في سانتوس', `
Na volta, a Yara não se sentia bem.|في طريق العودة لم تكن يارا بخير.
— Estou com dor de garganta e meu corpo inteiro dói.|ـ حلقي يؤلمني وكل جسمي يوجعني.
— Você ficou horas na chuva! Tome este chá e descanse.|ـ بقيت ساعات تحت المطر! اشربي هذا الشاي واستريحي.
Na farmácia, mediram a febre: trinta e oito e meio.|في الصيدلية قاسوا الحرارة: ثمان وثلاثون ونصف.
— Se não melhorar em dois dias, procure um médico.|ـ إن لم تتحسني خلال يومين فراجعي طبيباً.
Dona Célia trouxe sopa. A sopa curou metade da gripe.|أحضرت السيدة سيليا حساء. الحساء شفى نصف الإنفلونزا.`,
[['لماذا مرضت يارا؟', '[[ficou horas na chuva]]', 'بقيت تحت المطر', 'أكلت سمكاً', 'لم تنم'], ['متى تراجع الطبيب؟', '[[Se não melhorar em dois dias]]', 'إن لم تتحسن خلال يومين', 'فوراً', 'بعد أسبوع'], ['من أحضر الحساء؟', '[[Dona Célia trouxe sopa.]]', 'سيليا', 'دافي', 'تيريزا']], 'صف آخر مرة مرضت فيها: أين كان الألم، ومنذ متى، وماذا نصحوك.');
ch('a2-6', 'Três dias na cama', 'ثلاثة أيام في السرير', `
Yara ficou três dias na cama e leu todas as cartas.|بقيت يارا ثلاثة أيام في السرير وقرأت كل الرسائل.
Em uma delas, Elias estava doente: “O peito dói, irmão, mas não é o coração.”|في إحداها كان إلياس مريضاً: «صدري يؤلمني يا أخي، لكنه ليس القلب.»
“O médico mandou parar de trabalhar. Eu não parei.”|«أمرني الطبيب بالتوقف عن العمل. لم أتوقف.»
“A dor passa quando eu faço o nosso pão.”|«يزول الألم حين أصنع خبزنا.»
Yara se levantou e lavou o rosto.|نهضت يارا وغسلت وجهها.
Ela estava fraca, mas precisava fazer pão.|كانت ضعيفة، لكنها احتاجت إلى أن تصنع الخبز.`,
[['ماذا أمر الطبيب إلياس؟', '[[mandou parar de trabalhar]]', 'التوقف عن العمل', 'شرب الشاي', 'السفر'], ['أي «ألم» يقصد إلياس؟', '[[não é o coração... passa quando eu faço o nosso pão]]', 'الشوق', 'المعدة', 'الكسر'], ['ماذا فعلت يارا في النهاية؟', '[[precisava fazer pão]]', 'قامت لتخبز', 'نامت', 'ذهبت إلى الطبيب']], 'ما الذي يريحك حين تكون متعباً أو حزيناً؟ انصح صديقاً بأربعة أوامر.');

ch('a2-7', 'O hotel errado', 'الفندق الخطأ', `
Um mês depois, Yara voltou a Santos para procurar mais pistas.|بعد شهر عادت يارا إلى سانتوس لتبحث عن خيوط أخرى.
Ela reservou um hotel, mas a reserva sumiu.|حجزت فندقاً، لكن الحجز اختفى.
— Sinto muito, não há nada no seu nome — disse o recepcionista.|ـ آسف جداً، لا شيء باسمك ـ قال موظف الاستقبال.
— Procure “Iara”, com I, por favor.|ـ ابحث عن Iara بحرف I من فضلك.
— Achei! Quarto 12, com vista para o porto.|ـ وجدتها! الغرفة 12، مطلة على الميناء.
Era o mesmo porto onde o Elias chegou em 1958.|كان الميناء نفسه الذي وصل إليه إلياس عام 1958.`,
[['ما مشكلة الحجز؟', 'كُتب الاسم بحرف I بدل Y.', 'الاسم مكتوب خطأ', 'الفندق ممتلئ', 'لم تدفع'], ['ما المميز في إطلالة الغرفة؟', '[[o mesmo porto]]', 'الميناء الذي وصل إليه إلياس', 'البحر فقط', 'بيت تيريزا'], ['لماذا عادت إلى سانتوس؟', '[[procurar mais pistas]]', 'لتبحث عن خيوط أخرى', 'للعطلة', 'للعمل']], 'احكِ عن مشكلة حدثت لك في سفر وكيف حللتها.');
ch('a2-7', 'O museu do porto', 'متحف الميناء', `
Estava nublado, e Yara foi ao museu do porto.|كان الجو غائماً، فذهبت يارا إلى متحف الميناء.
Lá guardam os livros de chegada dos navios.|هناك يحفظون سجلات وصول السفن.
A funcionária achou a página: “Elias Haddad, 20 anos, padeiro.”|وجدت الموظفة الصفحة: «إلياس حداد، 20 سنة، خباز.»
Ao lado, havia uma nota: “Viaja com o irmão.”|بجانبه كانت ملاحظة: «يسافر مع أخيه.»
Yara leu três vezes. O avô dela esteve no Brasil?|قرأتها يارا ثلاث مرات. هل كان جدها في البرازيل؟
Ele nunca contou isso a ninguém.|لم يخبر أحداً بذلك قط.`,
[['ماذا وجدت في السجل؟', '[[Viaja com o irmão.]]', 'أن إلياس سافر مع أخيه', 'أن إلياس عاد', 'صورة روزا'], ['ما مهنة إلياس في السجل؟', '[[padeiro]]', 'خباز', 'بحّار', 'تاجر'], ['لماذا صُدمت يارا؟', '[[Ele nunca contou isso a ninguém.]]', 'جدها أخفى سراً', 'السجل ضائع', 'الاسم خطأ']], 'صف مكاناً زرته: الطقس، وماذا رأيت، وما الذي فاجأك.');

ch('a2-8', 'O apartamento novo', 'الشقة الجديدة', `
Yara alugou um apartamento em cima da padaria.|استأجرت يارا شقة فوق المخبز.
Tem um quarto, uma sala clara e uma cozinha antiga.|فيها غرفة نوم وصالة مضيئة ومطبخ قديم.
O fogão não funciona e a torneira pinga a noite inteira.|الموقد لا يعمل والحنفية تنقّط طوال الليل.
— Aqui moravam os meus avós — explicou Davi.|ـ هنا كان يسكن جدّاي ـ شرح دافي.
Entre o armário e a parede, Yara viu uma coisa brilhar.|بين الخزانة والجدار رأت يارا شيئاً يلمع.
Era uma aliança.|كان خاتم زواج.`,
[['أين الشقة؟', '[[em cima da padaria]]', 'فوق المخبز', 'بجانب الميناء', 'تحت المخبز'], ['ما الأعطال؟', '[[O fogão não funciona e a torneira pinga.]]', 'الموقد والحنفية', 'الكهرباء والباب', 'النافذة'], ['أين كان الخاتم؟', '[[entre o armário e a parede]]', 'بين الخزانة والجدار', 'تحت السرير', 'في الصندوق']], 'صف بيتك لشخص يريد استئجاره، ثم اعترف بعطل واحد فيه.');
ch('a2-8', 'A aliança', 'الخاتم', `
Dentro da aliança estava escrito: “Rosa e Yusuf”.|كان مكتوباً داخل الخاتم: «روزا ويوسف».
Yusuf era o nome do avô da Yara!|يوسف كان اسم جد يارا!
Ela desceu a escada correndo e quase caiu.|نزلت الدرج راكضة وكادت تقع.
— Davi, com quem a sua avó ia se casar?|ـ دافي، ممن كانت جدتك ستتزوج؟
— Com o meu avô, ué... por quê?|ـ من جدي طبعاً... لماذا؟
Yara pôs a aliança na mesa, ao lado do pão. Ninguém falou.|وضعت يارا الخاتم على الطاولة بجانب الخبز. لم يتكلم أحد.`,
[['ما الاسمان داخل الخاتم؟', '[[Rosa e Yusuf]]', 'روزا ويوسف', 'روزا وإلياس', 'تيريزا ويوسف'], ['من يوسف؟', '[[o avô da Yara]]', 'جد يارا', 'جد دافي', 'الجار'], ['ماذا يعني هذا الاكتشاف؟', 'كان يوسف مرتبطاً بروزا قبل إلياس.', 'الأخوان أحبّا المرأة نفسها', 'الخاتم مزيف', 'دافي سرقه']], 'تخيّل أنك وجدت شيئاً مخبأً في بيت قديم: أين، وما هو، ولمن كان.');

ch('a2-9', 'A mensagem', 'الرسالة الصوتية', `
Yara gravou uma mensagem para a mãe:|سجلت يارا رسالة لأمها:
“Mãe, o vovô já esteve aqui. Ele ia se casar com a Rosa.”|«ماما، جدي كان هنا. كان سيتزوج روزا.»
“Os dois irmãos gostavam dela. Por isso brigaram, não por causa da viagem.”|«الأخوان كانا يحبانها. لذلك تشاجرا، لا بسبب السفر.»
“Ele voltou para Amã sozinho e nunca contou a verdade.”|«عاد إلى عمّان وحده ولم يقل الحقيقة قط.»
“Agora eu entendo por que ele chorava quando comia pão quente.”|«الآن أفهم لماذا كان يبكي حين يأكل خبزاً ساخناً.»
Ela apertou “enviar” e respirou fundo.|ضغطت «إرسال» وتنفست بعمق.`,
[['السبب الحقيقي للخلاف:', '[[Os dois irmãos gostavam dela.]]', 'حب روزا', 'السفر', 'المخبز'], ['ماذا فعل الجد بعد الخلاف؟', '[[voltou para Amã sozinho]]', 'عاد وحده إلى عمّان', 'بقي في سانتوس', 'تزوج روزا'], ['متى كان الجد يبكي؟', '[[quando comia pão quente]]', 'حين يأكل خبزاً ساخناً', 'حين يسافر', 'حين تمطر']], 'سجّل رسالة صوتية لصديق تحكي فيها خبراً مهماً: ماذا كان، ماذا حدث، ماذا ستفعل.');
ch('a2-9', 'A ligação do avô', 'مكالمة الجد', `
No dia seguinte, o telefone tocou às cinco da manhã.|في اليوم التالي رنّ الهاتف في الخامسة صباحاً.
Era o avô. A voz dele estava fraca.|كان الجد. كان صوته ضعيفاً.
— Você achou a aliança? — Achei, vovô.|ـ هل وجدتِ الخاتم؟ ـ وجدته يا جدي.
— O Elias ainda está vivo? Yara não soube responder.|ـ هل ما زال إلياس حياً؟ لم تعرف يارا كيف تجيب.
— Vovô, eu vou descobrir. E você vai conhecer a sua família.|ـ جدي، سأكتشف ذلك. وستتعرف على عائلتك.
Ela nunca falou tão sério em português nem em árabe.|لم تتكلم بهذه الجدية قط، لا بالبرتغالية ولا بالعربية.`,
[['عمّ سأل الجد؟', '[[O Elias ainda está vivo?]]', 'هل إلياس حي', 'كم ثمن الخاتم', 'أين المخبز'], ['متى رنّ الهاتف؟', '[[às cinco da manhã]]', 'في الخامسة صباحاً', 'ليلاً', 'ظهراً'], ['بماذا وعدت يارا؟', '[[você vai conhecer a sua família]]', 'أن يتعرف على عائلته', 'أن تعود غداً', 'أن تبيع الخاتم']], 'لخّص حكاية يارا في A2 بدقيقتين: كيف كان الأخوان، ماذا حدث، ماذا ستفعل يارا.');

/* ========== B1 ========== */
ch('b1-1', 'Tomara que ele esteja vivo', 'ليته ما زال حياً', `
— Espero que a minha mãe nos conte tudo — disse Davi.|ـ آمل أن تخبرنا أمي بكل شيء ـ قال دافي.
Teresa suspirou: — Seu avô está num lar de idosos em Campinas. Ele não quer que ninguém saiba.|تنهدت تيريزا: ـ جدك في دار مسنين في كامبيناس. لا يريد أن يعرف أحد.
— Ele está vivo?! — gritaram os dois.|ـ هو حي؟! ـ صرخ الاثنان.
— Está, mas quase não fala. Duvido que ele aceite uma visita.|ـ نعم، لكنه يكاد لا يتكلم. أشك أن يقبل زيارة.
— Talvez ele fale árabe — disse Yara.|ـ ربما يتكلم العربية ـ قالت يارا.
Teresa olhou para ela como se visse o pai jovem. — Talvez.|نظرت إليها تيريزا كأنها ترى أباها شاباً. ـ ربما.`,
[['Onde está o Elias?', '[[num lar de idosos em Campinas]]', 'Num lar de idosos', 'Em Amã', 'No hospital de Santos'], ['O que a Teresa acha da visita?', '[[Duvido que ele aceite.]]', 'Duvida que ele aceite', 'Tem certeza de que ele quer', 'Proíbe a visita'], ['Qual é a ideia da Yara?', '[[Talvez ele fale árabe.]]', 'Falar árabe com ele', 'Mandar uma carta', 'Levar flores']], 'عبّر عن ثلاثة آمال وشكّين في حياتك الآن: Espero que..., Tomara que..., Duvido que...');
ch('b1-1', 'A visita', 'الزيارة', `
O quarto era claro. Um senhor de olhos verdes olhava pela janela.|كانت الغرفة مضيئة. رجل بعينين خضراوين ينظر من النافذة.
— Seu Elias, tem visita. É importante que o senhor se sente — disse a enfermeira.|ـ سيد إلياس، عندك زوار. من المهم أن تجلس ـ قالت الممرضة.
Ele não respondeu. Yara abriu a sacola para que o cheiro do pão saísse.|لم يجب. فتحت يارا الكيس كي تخرج رائحة الخبز.
O velho virou a cabeça devagar.|أدار العجوز رأسه ببطء.
— Zaatar — disse ele, e depois, em árabe: — Quem é você, minha filha?|ـ زعتر ـ قال، ثم بالعربية: ـ من أنتِ يا ابنتي؟
— Eu sou a neta do Yusuf.|ـ أنا حفيدة يوسف.`,
[['O que fez o Elias reagir?', '[[o cheiro do pão]]', 'O cheiro do pão', 'A foto', 'A voz da enfermeira'], ['Em que língua ele perguntou quem ela era?', '[[em árabe]]', 'Em árabe', 'Em português', 'Em espanhol'], ['Quem é a Yara, segundo ela?', '[[a neta do Yusuf]]', 'A neta do Yusuf', 'A filha da Teresa', 'A nova enfermeira']], 'صف لقاءً مؤثراً: المكان، الشخص، الرائحة أو الصوت الذي حرّك الذكرى.');

ch('b1-2', 'Se ele quiser', 'إن أراد', `
Elias chorou muito, mas não disse mais nada naquele dia.|بكى إلياس كثيراً، لكنه لم يقل شيئاً آخر ذلك اليوم.
— Se ele quiser falar, a gente volta — disse Davi no carro.|ـ إن أراد الكلام فسنعود ـ قال دافي في السيارة.
— Quando ele estiver pronto, vai ligar — completou Teresa.|ـ عندما يكون مستعداً سيتصل ـ أكملت تيريزا.
Yara fez planos: “Assim que ele melhorar, vou ligar para o vovô.”|وضعت يارا خططاً: «حالما يتحسن سأتصل بجدي.»
“Se os dois se falarem, tudo isso terá valido a pena.”|«إن تكلم الاثنان فسيكون كل هذا قد استحق العناء.»
Na sexta-feira, o telefone da padaria tocou.|يوم الجمعة رنّ هاتف المخبز.`,
[['Quando a família vai voltar?', '[[Se ele quiser falar]]', 'Se o Elias quiser falar', 'Todos os dias', 'Nunca mais'], ['O que a Yara fará assim que ele melhorar?', '[[vou ligar para o vovô]]', 'Ligar para o avô', 'Voltar para Amã', 'Vender a padaria'], ['O que aconteceu na sexta?', '[[o telefone da padaria tocou]]', 'O telefone tocou', 'O Elias sumiu', 'A padaria fechou']], 'اشرح خططك بشروط: Se eu puder..., Quando eu tiver..., Assim que...');
ch('b1-2', 'Quem vier, será bem-vindo', 'من يأتِ فأهلاً به', `
Era o Elias: — Venham no domingo. Quem vier, traga pão.|كان إلياس: ـ تعالوا الأحد. ومن يأتِ فليحضر خبزاً.
No domingo, ele já estava no jardim, de camisa passada.|يوم الأحد كان في الحديقة بقميص مكويّ.
— Vou contar o que eu souber. Perguntem o que quiserem.|ـ سأحكي ما أعرفه. اسألوا ما تريدون.
— Por que o senhor não mandou as cartas?|ـ لماذا لم ترسل الرسائل؟
— Porque eu dizia: “Quando ele me escrever, eu respondo.” Ele dizia o mesmo.|ـ لأنني كنت أقول: «حين يكتب لي سأجيب.» وكان هو يقول الشيء نفسه.
— Sessenta anos por causa de um “quando” — disse Yara.|ـ ستون سنة بسبب كلمة «حين» ـ قالت يارا.`,
[['O que o Elias pediu aos visitantes?', '[[Quem vier, traga pão.]]', 'Que trouxessem pão', 'Que trouxessem flores', 'Que viessem sozinhos'], ['Por que ele não mandou as cartas?', 'كان ينتظر أن يبدأ أخوه.', 'Esperava que o irmão escrevesse primeiro', 'Não tinha o endereço', 'Não sabia escrever'], ['O que a Yara critica?', '[[Sessenta anos por causa de um “quando”]]', 'O orgulho dos dois irmãos', 'O preço do correio', 'A demora do Davi']], 'هل أجّلت شيئاً مهماً وأنت تقول «حين...»؟ احكِ عنه، وقل ماذا ستفعل الآن.');

ch('b1-3', 'O que tinha acontecido', 'ما الذي كان قد حدث', `
Elias contou a história na ordem certa.|حكى إلياس القصة بالترتيب الصحيح.
Yusuf tinha conhecido a Rosa antes dele. Eles já tinham marcado o casamento.|كان يوسف قد تعرّف على روزا قبله. وكانا قد حددا موعد الزواج.
Quando a mãe deles adoeceu, Yusuf voltou para Amã.|حين مرضت أمهما عاد يوسف إلى عمّان.
Ele tinha prometido escrever, mas as cartas nunca chegaram.|كان قد وعد بالكتابة، لكن الرسائل لم تصل.
Um ano depois, Rosa já tinha perdido a esperança.|بعد سنة كانت روزا قد فقدت الأمل.
— E eu estava ali, todos os dias, comprando flores — disse Elias.|ـ وكنت أنا هناك كل يوم أشتري الزهور ـ قال إلياس.`,
[['Quem conheceu a Rosa primeiro?', '[[Yusuf tinha conhecido a Rosa antes dele.]]', 'O Yusuf', 'O Elias', 'O Seu Antônio'], ['Por que o Yusuf voltou?', '[[a mãe deles adoeceu]]', 'A mãe adoeceu', 'Brigou com a Rosa', 'Perdeu o emprego'], ['O que aconteceu com as cartas dele?', '[[nunca chegaram]]', 'Nunca chegaram', 'A Rosa as queimou', 'Ele não as escreveu']], 'احكِ قصة من منتصفها، ثم ارجع إلى ما كان قد حدث قبلها باستعمال tinha + اسم المفعول.');
ch('b1-3', 'Tenho pensado nisso', 'ما زلت أفكر في ذلك', `
Desde aquele domingo, Yara tem dormido pouco.|منذ ذلك الأحد تنام يارا قليلاً.
Ela tem visitado o tio-avô toda semana e tem anotado tudo.|تزوره كل أسبوع وتدوّن كل شيء.
— Quem recebia as cartas na pensão? — perguntou um dia.|ـ من كان يستلم الرسائل في النُّزُل؟ ـ سألت يوماً.
Elias ficou pálido. — A dona da pensão. Ela não gostava de estrangeiros.|شحب إلياس. ـ صاحبة النزل. لم تكن تحب الأجانب.
— Então as cartas chegaram... e ela tinha escondido tudo?|ـ إذن وصلت الرسائل... وكانت قد أخفت كل شيء؟
Ninguém tinha feito essa pergunta em sessenta anos.|لم يكن أحد قد طرح هذا السؤال طوال ستين سنة.`,
[['O que a Yara tem feito toda semana?', '[[tem visitado o tio-avô]]', 'Visitado o Elias', 'Viajado para Santos', 'Escrito para a Rosa'], ['Quem recebia as cartas?', '[[A dona da pensão.]]', 'A dona da pensão', 'O Seu Antônio', 'O carteiro'], ['Qual é a nova suspeita?', '[[ela tinha escondido tudo?]]', 'Alguém escondeu as cartas', 'O Yusuf mentiu', 'A Rosa fugiu']], 'ماذا كنت تفعل مؤخراً على نحو متكرر؟ استعمل tenho + اسم المفعول أربع مرات.');

ch('b1-4', 'A mulher que guardava tudo', 'المرأة التي كانت تحتفظ بكل شيء', `
A pensão, que hoje é um cinema, ficava perto do porto.|النزل، الذي صار اليوم سينما، كان قرب الميناء.
Yara falou com a pessoa que cuida do prédio.|تكلمت يارا مع الشخص الذي يعتني بالمبنى.
— A antiga dona, cujo filho ainda mora aqui, guardava tudo no porão.|ـ صاحبته القديمة، التي ما زال ابنها يسكن هنا، كانت تحتفظ بكل شيء في القبو.
O porão em que entraram cheirava a papel molhado.|القبو الذي دخلوه كانت تفوح منه رائحة ورق مبلل.
Havia uma mala na qual alguém tinha escrito “ESTRANGEIROS”.|كانت هناك حقيبة كتب عليها أحدهم «أجانب».
Era tudo o que eles procuravam.|كانت كل ما يبحثون عنه.`,
[['O que é a pensão hoje?', '[[que hoje é um cinema]]', 'Um cinema', 'Uma padaria', 'Um museu'], ['De quem é o filho que mora lá?', '[[A antiga dona, cujo filho...]]', 'Da antiga dona', 'Do Elias', 'Do Seu Antônio'], ['O que estava escrito na mala?', '[[“ESTRANGEIROS”]]', '“Estrangeiros”', '“Rosa”', '“Santos”']], 'صف شخصاً ومكاناً وشيئاً دون أن تسمّيها: a pessoa que..., o lugar onde..., a coisa com que...');
ch('b1-4', 'Doze envelopes', 'اثنا عشر ظرفاً', `
Dentro da mala havia doze envelopes que ninguém tinha aberto.|في الحقيبة اثنا عشر ظرفاً لم يفتحها أحد.
Eram as cartas que Yusuf tinha escrito para a Rosa.|كانت الرسائل التي كتبها يوسف لروزا.
A última, cuja data era junho de 1959, tinha só uma frase.|الأخيرة، المؤرخة في حزيران 1959، كانت جملة واحدة.
“Se você não responder, vou entender.”|«إن لم تجيبي فسأفهم.»
Davi, para quem tudo era brincadeira, não fez nenhuma piada.|دافي، الذي كان كل شيء عنده مزاحاً، لم يمزح.
O filho da dona pediu desculpas por uma mãe que já não existia.|اعتذر ابن صاحبة النزل عن أمٍّ لم تعد موجودة.`,
[['Quem escreveu as doze cartas?', '[[que Yusuf tinha escrito]]', 'O Yusuf', 'O Elias', 'A Rosa'], ['O que o Yusuf entendeu do silêncio?', '[[Se você não responder, vou entender.]]', 'Que a Rosa não o queria mais', 'Que ela tinha viajado', 'Que o correio fechou'], ['Como o Davi reagiu?', '[[não fez nenhuma piada]]', 'Ficou sério', 'Riu muito', 'Foi embora']], 'احكِ عن شيء ضاع أو لم يصل في وقته، وما الذي غيّره ذلك.');

ch('b1-5', 'Contar ou não contar?', 'نخبره أم لا؟', `
— Na minha opinião, o Elias não deve saber — disse Teresa.|ـ برأيي لا ينبغي أن يعرف إلياس ـ قالت تيريزا.
— Discordo. Ele tem o direito de saber a verdade — respondeu Yara.|ـ أخالفك. من حقه أن يعرف الحقيقة ـ أجابت يارا.
— Ele tem oitenta e sete anos! Além disso, está feliz agora.|ـ عمره سبعة وثمانون عاماً! فضلاً عن ذلك، هو سعيد الآن.
— Por outro lado, ele se sente culpado há sessenta anos — lembrou Davi.|ـ من ناحية أخرى، يشعر بالذنب منذ ستين سنة ـ ذكّر دافي.
Teresa ficou calada, porque não tinha resposta.|سكتت تيريزا لأنه لم يكن عندها جواب.
— Está bem. Mas eu conto, e com calma.|ـ حسناً. لكن أنا أخبره، وبهدوء.`,
[['Por que a Teresa não quer contar?', '[[está feliz agora]]', 'Teme pela felicidade do pai', 'Não acredita nas cartas', 'Não gosta da Yara'], ['Qual argumento convenceu a Teresa?', '[[ele se sente culpado há sessenta anos]]', 'A culpa que ele carrega', 'A idade dele', 'O dinheiro'], ['Quem vai contar?', '[[Mas eu conto.]]', 'A Teresa', 'A Yara', 'O Davi']], 'هل يجب قول الحقيقة دائماً؟ دافع عن رأيك بسببين، واعترف بحجة واحدة ضدك.');
ch('b1-5', 'O silêncio do Elias', 'صمت إلياس', `
Teresa contou tudo. Elias ouviu até o fim, sem interromper.|حكت تيريزا كل شيء. استمع إلياس حتى النهاية دون مقاطعة.
— Então ele escreveu — disse, por fim. — E ela nunca soube.|ـ إذن فقد كتب ـ قال أخيراً. ـ وهي لم تعلم قط.
— O senhor está bravo? — Não. Estou aliviado e triste ao mesmo tempo.|ـ هل أنت غاضب؟ ـ لا. أنا مرتاح وحزين في آن واحد.
— Na verdade, eu sempre achei que tinha roubado a vida do meu irmão.|ـ في الحقيقة، كنت أظن دائماً أنني سرقت حياة أخي.
— Quer dizer que a culpa não era sua — disse Davi.|ـ يعني أن الذنب لم يكن ذنبك ـ قال دافي.
— Nem dele. Agora me deem o telefone.|ـ ولا ذنبه. الآن أعطوني الهاتف.`,
[['Como o Elias se sente?', '[[aliviado e triste ao mesmo tempo]]', 'Aliviado e triste', 'Furioso', 'Indiferente'], ['O que ele sempre achou?', '[[tinha roubado a vida do meu irmão]]', 'Que tinha roubado a vida do irmão', 'Que a Rosa mentia', 'Que o irmão tinha morrido'], ['O que ele quer fazer agora?', '[[me deem o telefone]]', 'Telefonar', 'Dormir', 'Viajar']], 'احكِ عن خبر جعلك تشعر بشعورين متناقضين، واستعمل na verdade وquer dizer.');

ch('b1-6', 'O que eles disseram', 'ماذا قالا', `
Yara anotou a ligação para contar à mãe.|دوّنت يارا المكالمة لتحكيها لأمها.
“O vovô perguntou quem estava falando.”|«سأل جدي مَن المتكلم.»
“O Elias disse que era o irmão mais velho e mais burro do mundo.”|«قال إلياس إنه الأخ الأكبر والأغبى في العالم.»
“O vovô respondeu que esse título já era dele.”|«أجاب جدي أن هذا اللقب له هو.»
“Depois o Elias contou que as cartas tinham ficado num porão.”|«ثم أخبره إلياس أن الرسائل كانت قد بقيت في قبو.»
“Por fim, o vovô pediu que a gente levasse pão para ele.”|«وأخيراً طلب جدي أن نأخذ له خبزاً.»`,
[['O que o avô perguntou?', '[[quem estava falando]]', 'Quem estava falando', 'Se a Rosa estava viva', 'Quanto custava a ligação'], ['O que o Elias contou sobre as cartas?', '[[tinham ficado num porão]]', 'Que tinham ficado num porão', 'Que ele as tinha queimado', 'Que nunca existiram'], ['Transforme: “Eu sou o irmão.” → Ele disse que...', '[[sou]] ← [[era]].', 'era o irmão', 'é o irmão mesmo', 'foi o irmão']], 'انقل مكالمة حقيقية أجريتها: هو سأل إن...، أنا قلت إن...، وطلب مني أن...');
ch('b1-6', 'O boato da padaria', 'إشاعة المخبز', `
No dia seguinte, o bairro inteiro já sabia.|في اليوم التالي كان الحي كله يعرف.
Uma cliente disse que a Yara era princesa.|قالت زبونة إن يارا أميرة.
Outra jurou que tinham achado ouro no porão.|وأقسمت أخرى أنهم وجدوا ذهباً في القبو.
Seu Antônio perguntou se era verdade que o Elias ia se casar de novo.|وسأل السيد أنطونيو إن كان صحيحاً أن إلياس سيتزوج من جديد.
Davi pediu que parassem de inventar histórias.|طلب دافي أن يكفّوا عن اختلاق القصص.
— A verdadeira já é melhor — disse ele. E vendeu o dobro de pão.|ـ الحقيقية أجمل أصلاً ـ قال. وباع ضعف الخبز.`,
[['Qual boato NÃO aparece no texto?', 'الشائعات: أميرة، ذهب، زواج.', 'Que a padaria ia fechar', 'Que a Yara era princesa', 'Que acharam ouro'], ['O que o Davi pediu?', '[[que parassem de inventar histórias]]', 'Que parassem de inventar', 'Que comprassem mais', 'Que fossem embora'], ['Qual foi o resultado?', '[[vendeu o dobro de pão]]', 'A padaria vendeu mais', 'Os clientes sumiram', 'O Elias se casou']], 'انقل إشاعة سمعتها يوماً: من قال، وماذا قال، وماذا كانت الحقيقة.');

ch('b1-7', 'A vaga', 'الوظيفة الشاغرة', `
Uma revista de culinária leu sobre a padaria e procurou a Yara.|قرأت مجلة طبخ عن المخبز وتواصلت مع يارا.
— Procuramos alguém que conheça a cozinha árabe e escreva bem.|ـ نبحث عمن يعرف المطبخ العربي ويكتب جيداً.
— Eu conheço a cozinha, mas ainda erro as preposições.|ـ أعرف المطبخ، لكنني ما زلت أخطئ في حروف الجر.
A editora riu: — Nós também. Qual é a sua experiência?|ضحكت المحررة: ـ ونحن أيضاً. ما خبرتك؟
— Trabalho com pão desde os quinze anos e já dei aulas.|ـ أعمل في الخبز منذ الخامسة عشرة، وقد أعطيت دروساً.
— A senhora começaria na segunda? Yara respirou: — Começaria, sim.|ـ هل تبدئين الاثنين؟ تنفست يارا: ـ نعم، أبدأ.`,
[['Quem a revista procura?', '[[alguém que conheça a cozinha árabe]]', 'Alguém que conheça a cozinha árabe', 'Um padeiro com carro', 'Uma tradutora de francês'], ['Qual é o ponto fraco que ela admite?', '[[ainda erro as preposições]]', 'As preposições', 'O horário', 'A cozinha'], ['Quando ela começaria?', '[[na segunda]]', 'Na segunda', 'Em um mês', 'No domingo']], 'أنت في مقابلة عمل: قدّم خبرتك، واعترف بنقطة ضعف بذكاء، واسأل سؤالاً واحداً.');
ch('b1-7', 'O primeiro e-mail', 'البريد الأول', `
“Prezada Marta, tudo bem?|«عزيزتي مارتا، كيف حالك؟
Segue em anexo o primeiro texto: uma receita e a história dela.|مرفق النص الأول: وصفة وقصتها.
Fiquei em dúvida sobre o título e gostaria da sua opinião.|احترت في العنوان وأود معرفة رأيك.
Posso enviar as fotos até quinta-feira.|يمكنني إرسال الصور حتى يوم الخميس.
Fico à disposição para qualquer ajuste.|أنا جاهزة لأي تعديل.
Atenciosamente, Yara Haddad”|مع التقدير، يارا حداد»`,
[['O que vai em anexo?', '[[uma receita e a história dela]]', 'Uma receita com história', 'As fotos', 'O currículo'], ['O que ela pede?', '[[gostaria da sua opinião]] sobre o título', 'Uma opinião sobre o título', 'Um aumento', 'Mais tempo para o texto'], ['Até quando envia as fotos?', '[[até quinta-feira]]', 'Até quinta', 'Até segunda', 'Até domingo']], 'اكتب بريداً مهنياً قصيراً: تحية، مرفق، سؤال، موعد، خاتمة.');

ch('b1-8', 'Papo de grupo', 'حديث المجموعة', `
Davi criou um grupo no celular: “Haddad sem fronteiras”.|أنشأ دافي مجموعة على الهاتف: «حداد بلا حدود».
— Galera, bora fazer uma vaquinha pra trazer o tio Yusuf?|ـ يا جماعة، نجمع مبلغاً لنحضر العم يوسف؟
— Tô dentro! — escreveu Yara. — Mas a passagem tá os olhos da cara.|ـ أنا معكم! ـ كتبت يارا. ـ لكن التذكرة بسعر خيالي.
— Relaxa, a gente dá um jeito — respondeu ele.|ـ لا تقلقي، نجد طريقة ـ أجاب.
Teresa mandou um áudio de sete minutos. Ninguém ouviu até o fim.|أرسلت تيريزا رسالة صوتية مدتها سبع دقائق. لم يسمعها أحد حتى النهاية.
Elias mandou um joinha. Foi a primeira mensagem da vida dele.|أرسل إلياس إشارة إعجاب. كانت أول رسالة في حياته.`,
[['O que é “fazer uma vaquinha”?', 'تعبير عن جمع المال بين الأصدقاء.', 'Juntar dinheiro em grupo', 'Comprar um animal', 'Fazer uma festa'], ['“Os olhos da cara” quer dizer:', 'سعر مرتفع جداً.', 'Muito caro', 'Muito bonito', 'Muito longe'], ['O que o Elias mandou?', '[[um joinha]] = رمز الإبهام.', 'Um sinal de positivo', 'Um áudio', 'Uma foto']], 'احكِ خطة لأصدقائك بالعامية: bora, galera, dar um jeito, tô dentro.');
ch('b1-8', 'De grão em grão', 'حبة حبة', `
“De grão em grão, a galinha enche o papo”, dizia Dona Célia.|«حبة حبة تملأ الدجاجة حوصلتها»، كانت السيدة سيليا تقول.
E foi assim: cada cliente deixava uma moeda num pote.|وهكذا كان: كل زبون يترك قطعة نقدية في وعاء.
No pote estava escrito: “Para dois irmãos”.|كان مكتوباً على الوعاء: «من أجل أخوين».
Seu Antônio, que é pão-duro, colocou cinquenta reais e saiu de fininho.|السيد أنطونيو، وهو بخيل، وضع خمسين ريالاً وانسلّ خارجاً.
Em dois meses, o pote já tinha virado três potes.|خلال شهرين صار الوعاء ثلاثة أوعية.
— Água mole em pedra dura... — começou Yara. — ... tanto bate até que fura! — gritou a fila.|ـ الماء اللين على الحجر الصلب... ـ بدأت يارا. ـ ... يضرب حتى يثقبه! ـ صاح الطابور.`,
[['O que os clientes deixavam no pote?', '[[uma moeda]]', 'Dinheiro', 'Receitas', 'Cartas'], ['Como é o Seu Antônio, normalmente?', '[[pão-duro]] = بخيل.', 'Pão-duro', 'Generoso', 'Falador'], ['Qual é a ideia dos dois provérbios?', 'الصبر والمثابرة.', 'A paciência dá resultado', 'O dinheiro não importa', 'A família briga sempre']], 'اشرح مثلاً من بلدك بالبرتغالية، واحكِ موقفاً ينطبق عليه.');

ch('b1-9', 'O texto da Yara', 'مقال يارا', `
A revista publicou o primeiro texto dela:|نشرت المجلة مقالها الأول:
“Há quem pense que uma receita é só uma lista. Eu discordo.|«هناك من يظن أن الوصفة مجرد قائمة. أنا أخالفه.
Quando alguém cozinha o que a mãe cozinhava, continua uma conversa.|حين يطبخ المرء ما كانت أمه تطبخه فهو يكمل حديثاً.
Eu não sabia disso até que provei um pão em São Paulo.|لم أكن أعرف ذلك حتى ذقت خبزاً في ساو باولو.
Embora eu estivesse a dez mil quilômetros, senti que estava em casa.|ومع أنني كنت على بعد عشرة آلاف كيلومتر، شعرت أنني في البيت.
Por isso peço que você guarde as receitas da sua avó.”|لذلك أطلب منك أن تحفظ وصفات جدتك.»`,
[['Qual é a tese do texto?', 'الوصفة حديث مستمر بين الأجيال.', 'Uma receita é mais que uma lista', 'Cozinhar é difícil', 'O pão brasileiro é melhor'], ['O que ela sentiu, embora estivesse longe?', '[[senti que estava em casa]]', 'Que estava em casa', 'Que estava perdida', 'Que queria voltar'], ['O que ela pede ao leitor?', '[[que você guarde as receitas]]', 'Que guarde as receitas da avó', 'Que compre a revista', 'Que visite Amã']], 'اعرض رأياً تؤمن به في ثلاث دقائق: أطروحة، مثال من حياتك، طلب من السامع.');
ch('b1-9', 'O visto', 'التأشيرة', `
Faltava só o visto do vovô Yusuf.|لم يبق إلا تأشيرة الجد يوسف.
— É possível que demore, senhora — avisou o funcionário.|ـ من الممكن أن تتأخر يا سيدتي ـ نبّه الموظف.
— Ele tem oitenta e cinco anos. Não sei se pode esperar.|ـ عمره خمسة وثمانون عاماً. لا أدري إن كان يستطيع الانتظار.
O funcionário leu a revista que estava em cima da mesa e olhou para ela.|قرأ الموظف المجلة التي كانت على الطاولة ونظر إليها.
— Foi a senhora que escreveu isto? Minha avó também era padeira.|ـ أأنتِ من كتب هذا؟ جدتي أيضاً كانت خبازة.
Três semanas depois, chegou um envelope. Desta vez, chegou.|بعد ثلاثة أسابيع وصل ظرف. هذه المرة وصل.`,
[['O que faltava?', '[[só o visto]]', 'O visto', 'A passagem', 'O dinheiro'], ['O que aproximou o funcionário da Yara?', '[[Minha avó também era padeira.]]', 'A avó dele também era padeira', 'Ele falava árabe', 'Ele conhecia o Davi'], ['Por que o texto diz “Desta vez, chegou”?', 'إشارة إلى الرسائل التي لم تصل قديماً.', 'Porque antigamente as cartas não chegaram', 'Porque o correio estava fechado', 'Porque ela desistiu']], 'لخّص حكاية B1 كأنك تحكيها لصديق لم يقرأها، بثلاث دقائق وبأزمنة مختلفة.');

/* ========== B2 ========== */
ch('b2-1', 'Se as cartas tivessem chegado', 'لو وصلت الرسائل', `
No avião para Amã, aonde foi buscar o avô, Yara não parava de pensar.|في الطائرة إلى عمّان، حيث ذهبت لإحضار جدها، لم تتوقف يارا عن التفكير.
Se as cartas tivessem chegado, Rosa teria esperado.|لو وصلت الرسائل لانتظرت روزا.
Se Rosa tivesse esperado, Yusuf teria ficado no Brasil.|ولو انتظرت روزا لبقي يوسف في البرازيل.
E, se ele tivesse ficado, a mãe dela não existiria. Nem ela.|ولو بقي لما وُجدت أمها. ولا هي.
Era estranho agradecer a uma injustiça pela própria vida.|كان غريباً أن تشكر ظلماً على حياتها.
— A senhora aceita um pão? — perguntou a comissária. Yara riu sozinha.|ـ هل ترغبين في خبز؟ ـ سألت المضيفة. ضحكت يارا وحدها.`,
[['O que teria acontecido se as cartas tivessem chegado?', 'سلسلة شروط في الماضي.', 'O Yusuf teria ficado no Brasil', 'O Elias teria voltado', 'A padaria teria fechado'], ['Por que a Yara não existiria?', '[[a mãe dela não existiria]]', 'Porque a mãe dela não teria nascido', 'Porque a Rosa era sua avó', 'Porque o avião caiu'], ['Qual é o paradoxo do texto?', '[[agradecer a uma injustiça pela própria vida]]', 'Ela deve a vida a uma injustiça', 'Ela odeia viajar', 'Ela não gosta de pão']], 'ما الحدث الصغير الذي لو لم يحدث لتغيرت حياتك؟ ابنِ سلسلة من ثلاثة شروط.');
ch('b2-1', 'Como se fosse ontem', 'كأنه أمس', `
O avô a esperava na porta, de terno, como se fosse a um casamento.|كان الجد ينتظرها عند الباب ببدلة، كأنه ذاهب إلى عرس.
— Eu deveria ter ido há trinta anos — confessou.|ـ كان ينبغي أن أذهب قبل ثلاثين سنة ـ اعترف.
— Poderia ter ido, vovô. Mas aí eu não iria com o senhor.|ـ كان بإمكانك الذهاب يا جدي. لكنني عندها لم أكن لأذهب معك.
Ele falava da Rosa como se a tivesse visto na véspera.|كان يتكلم عن روزا كأنه رآها في اليوم السابق.
— Se ela estivesse viva, o que o senhor diria a ela?|ـ لو كانت حية، ماذا كنت ستقول لها؟
— Que o pão do meu irmão sempre foi melhor do que o meu.|ـ إن خبز أخي كان دائماً أفضل من خبزي.`,
[['Como o avô estava vestido?', '[[de terno, como se fosse a um casamento]]', 'De terno, muito elegante', 'De pijama', 'Com roupa de trabalho'], ['O que ele lamenta?', '[[Eu deveria ter ido há trinta anos.]]', 'Não ter ido antes', 'Ter casado cedo', 'Ter perdido o emprego'], ['O que revela a última fala?', 'تواضع ومصالحة مع الأخ.', 'Ele perdoou o irmão', 'Ele ainda está com raiva', 'Ele não se lembra da Rosa']], 'ماذا كان ينبغي أن تفعل ولم تفعل؟ وماذا ستقول لشخص لو كان أمامك؟');

ch('b2-2', 'A notícia', 'الخبر', `
REENCONTRO DE IRMÃOS EMOCIONA O BAIRRO|لقاء أخوين يؤثر في الحي
Dois irmãos separados há mais de seis décadas devem se reencontrar neste sábado, em São Paulo.|من المقرر أن يلتقي يوم السبت في ساو باولو أخوان افترقا منذ أكثر من ستة عقود.
Segundo a família, doze cartas teriam sido escondidas pela dona de uma pensão.|بحسب العائلة، يُقال إن اثنتي عشرة رسالة أخفتها صاحبة نزل.
Os documentos foram encontrados no porão de um cinema e serão doados ao museu do porto.|عُثر على الوثائق في قبو سينما، وستُهدى إلى متحف الميناء.
A viagem foi paga com doações de clientes da padaria.|دُفعت تكاليف الرحلة من تبرعات زبائن المخبز.
Procurado pela reportagem, Elias, de 88 anos, declarou apenas: “Tragam farinha.”|وحين تواصلت معه الصحيفة، صرّح إلياس، 88 عاماً، بعبارة واحدة: «أحضروا طحيناً.»`,
[['O que indica “teriam sido escondidas”?', 'الشرطي الصحفي: خبر غير مؤكد.', 'Uma informação ainda não confirmada', 'Um fato provado', 'Um desejo'], ['Quem pagou a viagem?', '[[doações de clientes]]', 'Os clientes da padaria', 'O museu', 'O jornal'], ['Para onde vão as cartas?', '[[serão doados ao museu do porto]]', 'Para o museu do porto', 'Para Amã', 'Para o cinema']], 'انقل خبراً من حيّك بأسلوب الصحافة: عنوان، خبر أول، مصدر، اقتباس.');
ch('b2-2', 'Quem conta o quê', 'من يروي ماذا', `
A notícia se espalhou, e com ela vieram as versões.|انتشر الخبر، ومعه جاءت الروايات.
Um site afirmou que os irmãos disputavam uma herança.|زعم موقع أن الأخوين يتنازعان ميراثاً.
Outro garantiu, sem citar fontes, que Rosa estaria viva em Portugal.|وأكد آخر، دون ذكر مصادر، أن روزا حية في البرتغال.
— Verificou-se alguma coisa? — perguntou Marta, da revista.|ـ هل تحقق أحد من شيء؟ ـ سألت مارتا من المجلة.
— Nada. Inventa-se primeiro e pergunta-se depois — respondeu Yara.|ـ لا شيء. يُختلق الخبر أولاً ثم يُسأل عنه ـ أجابت يارا.
Naquela noite, ela decidiu que a história seria contada por quem a viveu.|تلك الليلة قررت أن يروي القصة من عاشها.`,
[['O que faltava aos sites?', '[[sem citar fontes]]', 'Fontes confiáveis', 'Fotos bonitas', 'Leitores'], ['O que critica a frase da Yara?', '[[Inventa-se primeiro]]', 'A falta de verificação', 'O preço dos jornais', 'A demora das notícias'], ['O que ela decidiu?', '[[seria contada por quem a viveu]]', 'Deixar a família contar a história', 'Processar o site', 'Parar de escrever']], 'كيف تتأكد من خبر؟ اشرح خطواتك، وأعطِ مثالاً لخبر كاذب صدّقه الناس.');

ch('b2-3', 'O pão de dois irmãos', 'خبز الأخوين', `
O sábado chegou. Antes de falarem, os dois velhos se olharam longamente.|جاء السبت. قبل أن يتكلما نظر العجوزان أحدهما إلى الآخر طويلاً.
— Para fazermos isto direito, precisamos de farinha — disse Elias.|ـ لكي نفعل هذا كما يجب نحتاج إلى طحين ـ قال إلياس.
Misturando em silêncio, as quatro mãos acharam o mesmo ritmo.|وهما يعجنان بصمت وجدت الأيدي الأربع الإيقاع نفسه.
— É melhor tu deixares descansar a massa — corrigiu Yusuf, à moda antiga.|ـ الأفضل أن تترك العجين يرتاح ـ صحّح يوسف بالطريقة القديمة.
— Há sessenta anos espero ouvires-me dizer que tens razão — riu Elias.|ـ منذ ستين سنة أنتظر أن تسمعني أقول إنك على حق ـ ضحك إلياس.
Ao verem os dois rindo, os clientes começaram a bater palmas.|حين رأى الزبائن الاثنين يضحكان بدؤوا بالتصفيق.`,
[['O que os irmãos fazem antes de conversar?', '[[Misturando em silêncio]]', 'Pão, juntos', 'Uma viagem', 'Uma foto'], ['Em “Para fazermos isto”, quem é o sujeito?', 'النهاية [[-mos]] تدل على نحن.', 'Nós', 'Eles', 'Eu'], ['Por que os clientes aplaudem?', '[[Ao verem os dois rindo]]', 'Porque os viram rir juntos', 'Porque o pão ficou pronto', 'Porque era de graça']], 'اشرح لمجموعة كيف تُعدّ شيئاً تتقنه: para vocês conseguirem..., é melhor deixarmos..., ao + مصدر.');
ch('b2-3', 'Modo de preparo', 'طريقة التحضير', `
Yara escreveu a receita que nunca tinha sido escrita por inteiro:|كتبت يارا الوصفة التي لم تُكتب كاملة قط:
Dissolva o fermento em água morna e espere formarem-se bolhas.|أذب الخميرة في ماء فاتر وانتظر حتى تتكون الفقاعات.
Junte a farinha aos poucos, amassando até a massa não grudar mais.|أضف الطحين تدريجياً وأنت تعجن حتى لا يعود العجين يلتصق.
Coberta com um pano, a massa deve descansar por uma hora.|يجب أن يرتاح العجين ساعة مغطى بقطعة قماش.
Antes de assar, espalhe o azeite e o zaatar sem economizar.|قبل الخبز وزّع زيت الزيتون والزعتر بلا بخل.
Importante: convém serem duas pessoas. Uma só come demais.|مهم: يُستحسن أن تكونا شخصين. الواحد يأكل أكثر من اللازم.`,
[['Quando se junta a farinha?', 'بعد الخميرة، وبالتدريج.', 'Aos poucos, depois do fermento', 'Antes da água', 'No final'], ['Por quanto tempo a massa descansa?', '[[por uma hora]]', 'Uma hora', 'Dez minutos', 'A noite toda'], ['Qual é o tom da última linha?', 'مزحة بصيغة تعليمات.', 'Bem-humorado', 'Zangado', 'Científico']], 'اكتب وصفة بلدك خطوة خطوة، واختم بنصيحة مضحكة.');

ch('b2-4', 'A proposta', 'العرض', `
Uma grande rede quis comprar a marca “Padaria Cedro”.|أرادت شركة كبرى شراء علامة «مخبز الأرز».
— É inegável que o dinheiro resolveria muitos problemas — argumentou Teresa.|ـ لا يمكن إنكار أن المال سيحل مشكلات كثيرة ـ حاججت تيريزا.
— Ainda que resolva, perderíamos o controle sobre a receita — rebateu Davi.|ـ وإن حلّها، فسنفقد السيطرة على الوصفة ـ رد دافي.
— Não se trata apenas de dinheiro, e sim de memória — acrescentou Yara.|ـ لا يتعلق الأمر بالمال فقط، بل بالذاكرة ـ أضافت يارا.
— A memória, por si só, não paga o aluguel — insistiu Teresa.|ـ الذاكرة وحدها لا تدفع الإيجار ـ أصرت تيريزا.
Todos se voltaram para os dois irmãos, que dormiam no sofá, lado a lado.|التفت الجميع إلى الأخوين اللذين كانا نائمين على الأريكة جنباً إلى جنب.`,
[['Qual é o argumento da Teresa?', '[[não paga o aluguel]]', 'O problema financeiro é real', 'A receita é ruim', 'Os irmãos estão velhos'], ['O que o Davi concede antes de rebater?', '[[Ainda que resolva]]', 'Que o dinheiro poderia resolver problemas', 'Que a receita é simples', 'Que a rede é honesta'], ['“Não se trata de X, e sim de Y” serve para:', 'تصحيح محور النقاش.', 'Redefinir o centro da discussão', 'Concordar totalmente', 'Mudar de assunto']], 'تبيع أم لا تبيع؟ خذ موقفاً، واعترف بأقوى حجة ضدك، ثم ردّ عليها.');
ch('b2-4', 'A carta ao jornal', 'رسالة إلى الصحيفة', `
“Muito se fala em progresso, mas pouco se pergunta a quem ele serve.|«يكثر الكلام عن التقدم، ويقل السؤال عمّن يخدمه.
É verdade que as grandes redes geram empregos e baixam preços.|صحيح أن الشركات الكبرى توفر وظائف وتخفض الأسعار.
Contudo, quando todas as ruas têm as mesmas lojas, nenhuma rua tem história.|لكن حين تكون في كل الشوارع المتاجر نفسها، لا يبقى لأي شارع تاريخ.
Não defendo que o bairro pare no tempo.|لا أدعو إلى أن يتوقف الحي عند زمن.
Defendo que ele possa escolher o que levar para o futuro.|أدعو إلى أن يستطيع اختيار ما يحمله إلى المستقبل.
Nós já escolhemos: a padaria não está à venda.”|وقد اخترنا: المخبز ليس للبيع.»`,
[['Que ponto contrário o texto reconhece?', '[[geram empregos e baixam preços]]', 'As redes criam empregos', 'As redes têm história', 'O bairro é pequeno'], ['O que o texto NÃO defende?', '[[Não defendo que o bairro pare no tempo.]]', 'Que o bairro pare no tempo', 'Que o bairro possa escolher', 'Que a padaria continue'], ['Qual é a conclusão?', '[[a padaria não está à venda]]', 'A padaria não será vendida', 'A padaria vai mudar de rua', 'A rede comprou a receita']], 'اكتب مقالاً قصيراً: أطروحة، تنازل، رد، خاتمة بجملة تُحفظ.');

ch('b2-5', 'À senhora diretora', 'إلى السيدة المديرة', `
Para doar as cartas, era preciso escrever ao museu.|للتبرع بالرسائل كان لا بد من الكتابة إلى المتحف.
“Dirijo-me à senhora em nome da família Haddad.|«أتوجه إليك باسم عائلة حداد.
Refiro-me às doze cartas que foram encontradas em abril.|أشير إلى الرسائل الاثنتي عشرة التي عُثر عليها في نيسان.
Gostaríamos de entregá-las ao museu, desde que os originais sejam expostos ao público.|نود تسليمها إلى المتحف بشرط عرض الأصول على الجمهور.
Informamos que os dois destinatários assistirão à abertura.|ونعلمكم أن المعنيَّين سيحضران الافتتاح.
Aguardamos sua resposta com a paciência que aprendemos a ter.”|وننتظر ردكم بالصبر الذي تعلمنا أن نتحلى به.»`,
[['Qual é a condição da família?', '[[desde que os originais sejam expostos]]', 'Que os originais sejam expostos', 'Que o museu pague', 'Que o nome mude'], ['Por que “às doze cartas” tem crase?', '[[referir-se a]] + [[as]].', 'Porque “referir-se” pede “a” + “as”', 'Porque são doze', 'Porque é começo de frase'], ['“Assistirão à abertura” quer dizer:', '[[assistir a]] = يشاهد أو يحضر.', 'Estarão presentes na abertura', 'Ajudarão a abrir', 'Cancelarão a abertura']], 'قدّم طلباً رسمياً شفوياً لمؤسسة: من أنت، ماذا تريد، بأي شرط، ومتى تنتظر الرد.');
ch('b2-5', 'O detalhe', 'التفصيل الصغير', `
A diretora respondeu com uma pergunta inesperada.|ردت المديرة بسؤال غير متوقع.
“Falta uma carta. A numeração vai de um a treze.”|«تنقص رسالة. الترقيم من واحد إلى ثلاثة عشر.»
Yara conferiu os envelopes, aos quais ninguém tinha prestado muita atenção.|دققت يارا في الظروف التي لم ينتبه إليها أحد كثيراً.
Era verdade: faltava a número sete.|كان ذلك صحيحاً: الرقم سبعة ناقص.
Nenhum dos irmãos soube explicar. Um deles, porém, baixou os olhos.|لم يستطع أي من الأخوين التفسير. غير أن أحدهما خفض بصره.
— Vovô Elias, o senhor se lembra de alguma coisa? — Lembro-me de tudo, infelizmente.|ـ جدي إلياس، هل تتذكر شيئاً؟ ـ أتذكر كل شيء، للأسف.`,
[['O que a diretora percebeu?', '[[Falta uma carta.]]', 'Que faltava uma carta', 'Que eram falsas', 'Que estavam em árabe'], ['Quem parece saber a resposta?', '[[baixou os olhos]]', 'O Elias', 'O Davi', 'A diretora'], ['Em “aos quais ninguém tinha prestado atenção”, por que “aos”?', '[[prestar atenção a]] + [[os quais]].', 'Porque se presta atenção “a” algo', 'Porque são muitos', 'Porque é plural de “ao lado”']], 'احكِ عن تفصيل صغير غيّر فهمك لموضوع كامل.');

ch('b2-6', 'A sétima carta', 'الرسالة السابعة', `
Elias pediu que o deixassem falar sem ser interrompido.|طلب إلياس أن يتركوه يتكلم دون مقاطعة.
— Uma das cartas chegou às minhas mãos. Eu a li e a guardei.|ـ وصلت إحدى الرسائل إلى يديّ. قرأتها واحتفظت بها.
— Nela, você pedia que eu cuidasse da Rosa até você voltar.|ـ فيها كنت تطلب مني أن أعتني بروزا حتى تعود.
— Eu cuidei. Só não disse a ela que você ia voltar.|ـ اعتنيت بها. لكنني لم أخبرها أنك ستعود.
O relógio da padaria pareceu parar.|بدا أن ساعة المخبز توقفت.
Yusuf demorou a responder: — Eu sei. Eu sempre soube.|تأخر يوسف في الجواب: ـ أعرف. لقد عرفت دائماً.`,
[['O que o Elias escondeu?', '[[não disse a ela que você ia voltar]]', 'Que o irmão pretendia voltar', 'Que a Rosa estava doente', 'Que a padaria era dele'], ['O que o Yusuf tinha pedido na carta?', '[[que eu cuidasse da Rosa]]', 'Que cuidasse da Rosa', 'Que mandasse dinheiro', 'Que vendesse a casa'], ['O que surpreende na resposta do Yusuf?', '[[Eu sempre soube.]]', 'Ele já sabia de tudo', 'Ele ficou furioso', 'Ele não entendeu']], 'قدّم اعترافاً أو شكوى بلغة منظمة: ما حدث، أثره، وما تطلبه الآن.');
ch('b2-6', 'O relatório da família', 'تقرير العائلة', `
A pedido do museu, Yara redigiu um relatório.|بطلب من المتحف حررت يارا تقريراً.
“1. Foram localizadas treze cartas, e não doze, conforme se supunha.|«1. عُثر على ثلاث عشرة رسالة، لا اثنتي عشرة كما كان يُظن.
2. A sétima encontrava-se em posse do próprio destinatário da confidência.|2. كانت السابعة في حوزة من اؤتمن على السر نفسه.
3. Os irmãos autorizam a publicação integral, inclusive dos erros.|3. يأذن الأخوان بالنشر الكامل، بما في ذلك الأخطاء.
4. Recomenda-se que as cartas de Elias sejam expostas em frente às de Yusuf.|4. يوصى بعرض رسائل إلياس مقابل رسائل يوسف.
Assim, finalmente, elas poderão responder umas às outras.”|وهكذا تستطيع أخيراً أن يجيب بعضها بعضاً.»`,
[['Quantas cartas foram localizadas?', '[[treze cartas, e não doze]]', 'Treze', 'Doze', 'Sete'], ['O que os irmãos autorizam?', '[[a publicação integral, inclusive dos erros]]', 'A publicação de tudo', 'Só a publicação das cartas bonitas', 'A venda das cartas'], ['Por que colocar as cartas frente a frente?', '[[poderão responder umas às outras]]', 'Para que “conversem” entre si', 'Para economizar espaço', 'Para compará-las com outras']], 'حوّل قصة عائلية إلى تقرير رسمي من أربع نقاط وتوصية.');

ch('b2-7', 'A música da madrugada', 'أغنية الفجر', `
Às três da manhã, a cozinha é um navio parado.|في الثالثة فجراً يكون المطبخ سفينة راسية.
A farinha cai como neve sobre a madeira escura.|يتساقط الطحين كالثلج على الخشب الداكن.
Um velho canta baixinho; o outro, sem perceber, completa o verso.|عجوز يغني بصوت خافت، والآخر يكمل البيت دون أن ينتبه.
A canção tem a idade deles e continua jovem.|للأغنية عمرهما وما زالت شابة.
Lá fora, a cidade boceja e acende as primeiras janelas.|في الخارج تتثاءب المدينة وتضيء نوافذها الأولى.
Há saudades que não passam: crescem, como o pão.|هناك أشواق لا تزول: بل تنتفخ كالخبز.`,
[['“A cidade boceja” é um exemplo de:', 'إعطاء المدينة صفة إنسان.', 'Personificação', 'Comparação com “como”', 'Linguagem técnica'], ['Com que a saudade é comparada?', '[[crescem, como o pão]]', 'Com o pão que cresce', 'Com a neve', 'Com um navio'], ['O que revela “sem perceber, completa o verso”?', 'ذاكرة مشتركة بقيت رغم السنين.', 'Uma memória que os dois compartilham', 'Que ele canta mal', 'Que eles estão brigados']], 'صف مكاناً تحبه في ساعة مبكرة بثلاث صور مجازية.');
ch('b2-7', 'A piada do Yusuf', 'نكتة يوسف', `
— Sabem por que demorei sessenta anos? — perguntou Yusuf no jantar.|ـ أتعرفون لماذا تأخرت ستين سنة؟ ـ سأل يوسف على العشاء.
— Porque o meu irmão me disse: “Vai ali comprar fermento e já volta.”|ـ لأن أخي قال لي: «اذهب واشترِ خميرة وارجع حالاً.»
Elias ergueu a sobrancelha: — E cadê o fermento?|رفع إلياس حاجبه: ـ وأين الخميرة؟
A mesa inteira caiu na gargalhada, menos a Teresa, que chorava.|انفجرت الطاولة كلها بالضحك إلا تيريزا التي كانت تبكي.
— Não é tristeza — explicou. — É que eu nunca tinha visto o meu pai rir assim.|ـ ليس حزناً ـ شرحت. ـ لكنني لم أر أبي يضحك هكذا قط.
Yara guardou a cena como quem guarda uma receita.|حفظت يارا المشهد كمن يحفظ وصفة.`,
[['Onde está a ironia da piada?', 'ستون سنة مقابل «ارجع حالاً».', 'Na diferença entre “já volta” e sessenta anos', 'No preço do fermento', 'No nome da Teresa'], ['Por que a Teresa chora?', '[[nunca tinha visto o meu pai rir assim]]', 'De emoção, ao ver o pai rir', 'De raiva', 'De cansaço'], ['“Como quem guarda uma receita” sugere:', 'تشبيه بشيء ثمين يُحفظ ويُورَّث.', 'Algo precioso para passar adiante', 'Algo para esquecer', 'Algo para vender']], 'احكِ نكتة أو موقفاً مضحكاً من عائلتك، واشرح لماذا هو مضحك.');

ch('b2-8', 'A entrevista no rádio', 'المقابلة الإذاعية', `
— Yara, o que a sua história diz sobre quem muda de país?|ـ يارا، ماذا تقول قصتك عمّن يغيّر بلده؟
— Diz que ninguém muda sozinho: a gente leva vozes, cheiros, brigas mal resolvidas.|ـ تقول إن لا أحد يهاجر وحده: نحمل معنا أصواتاً وروائح وخلافات لم تُحل.
— E a língua? Atrapalhou ou ajudou?|ـ واللغة؟ هل أعاقت أم ساعدت؟
— No início, atrapalhava. Depois percebi que errar em voz alta é uma forma de confiar.|ـ في البداية كانت تعيق. ثم أدركت أن الخطأ بصوت عالٍ نوع من الثقة.
— Que conselho daria a quem está chegando?|ـ بماذا تنصحين من يصل الآن؟
— Que mande a carta. Mesmo com erros. Mesmo com medo.|ـ أن يرسل الرسالة. ولو بأخطاء. ولو بخوف.`,
[['O que o imigrante leva consigo, segundo a Yara?', '[[vozes, cheiros, brigas mal resolvidas]]', 'Memórias e conflitos', 'Apenas roupas', 'Só documentos'], ['Como ela passou a ver o erro?', '[[uma forma de confiar]]', 'Como um sinal de confiança', 'Como uma vergonha', 'Como falta de estudo'], ['“Que mande a carta” significa, no fundo:', 'دعوة إلى عدم التأجيل.', 'Não adie o que é importante', 'Use mais o correio', 'Escreva sem acentos']], 'أجب عن أسئلة المذيع عن تجربتك مع اللغة: ما الذي أعاقك، وما الذي تغيّر، وبماذا تنصح.');
ch('b2-8', 'Duas leituras', 'قراءتان', `
Na abertura da exposição, dois visitantes discutiam diante da sétima carta.|في افتتاح المعرض كان زائران يتناقشان أمام الرسالة السابعة.
— Foi uma traição imperdoável — dizia um.|ـ كانت خيانة لا تُغتفر ـ كان أحدهما يقول.
— Foi medo de ficar sozinho num país estranho — retrucava o outro.|ـ كان خوفاً من البقاء وحيداً في بلد غريب ـ كان الآخر يرد.
Yara ouvia sem se identificar.|كانت يارا تسمع دون أن تعرّف بنفسها.
Talvez ambos tivessem razão, pensou: compreender não é o mesmo que absolver.|ربما كان كلاهما على حق، فكرت: الفهم ليس كالتبرئة.
No livro de visitas, alguém escreveu em árabe: “Liguei para a minha irmã.”|في سجل الزوار كتب أحدهم بالعربية: «اتصلت بأختي.»`,
[['Qual é a diferença entre os dois visitantes?', 'أحدهما يدين والآخر يفسّر.', 'Um condena, o outro tenta explicar', 'Um ri, o outro chora', 'Um lê árabe, o outro não'], ['Qual é a posição da Yara?', '[[compreender não é o mesmo que absolver]]', 'Entender não significa inocentar', 'O Elias é inocente', 'O Elias é um criminoso'], ['O que mostra o livro de visitas?', '[[Liguei para a minha irmã.]]', 'Que a exposição mudou alguém', 'Que poucos vieram', 'Que alguém perdeu o telefone']], 'هل الفهم يعني المسامحة؟ ناقش الموقفين، ثم أعطِ رأيك الخاص.');

ch('b2-9', 'O último caderno', 'الدفتر الأخير', `
Dois anos depois, Yara releu o primeiro caderno.|بعد سنتين أعادت يارا قراءة دفترها الأول.
“Oi! Eu sou a Yara. A casa é azul.”|«مرحباً! أنا يارا. البيت أزرق.»
Riu da moça que não sabia pedir um copo d'água.|ضحكت من الفتاة التي لم تكن تعرف كيف تطلب كأس ماء.
Se pudesse falar com ela, diria apenas: continue.|لو استطاعت أن تكلمها لقالت لها فقط: أكملي.
Não porque fosse ficar fácil, mas porque valeria a pena.|لا لأن الأمر سيصير سهلاً، بل لأنه سيستحق العناء.
Fechou o caderno e abriu outro, em branco.|أغلقت الدفتر وفتحت آخر أبيض.`,
[['O que a Yara encontra no primeiro caderno?', 'جمل الفصل الأول من الحكاية.', 'As suas primeiras frases em português', 'As receitas do Elias', 'A sétima carta'], ['O que ela diria à moça do passado?', '[[continue]]', 'Que continuasse', 'Que voltasse para casa', 'Que aprendesse espanhol'], ['O que simboliza o caderno em branco?', 'بداية جديدة.', 'Um novo começo', 'O esquecimento', 'A falta de ideias']], 'ماذا كنت ستقول لنفسك في أول يوم تعلمت فيه البرتغالية؟ تكلّم ثلاث دقائق.');
ch('b2-9', 'Padaria Dois Irmãos', 'مخبز الأخوين', `
Hoje há uma placa nova na porta: “Padaria Dois Irmãos”.|اليوم توجد لافتة جديدة على الباب: «مخبز الأخوين».
Elias e Yusuf discutem todas as manhãs sobre a quantidade de sal.|يتجادل إلياس ويوسف كل صباح حول كمية الملح.
Davi aprendeu a escrever o próprio nome em árabe, embora ao contrário.|تعلم دافي أن يكتب اسمه بالعربية، وإن كان بالمقلوب.
Dona Célia garante que sabia de tudo desde o começo.|تؤكد السيدة سيليا أنها كانت تعرف كل شيء منذ البداية.
E, quando alguém entra com uma mala e pergunta, tímido, “Como se escreve?”,|وحين يدخل أحدهم بحقيبة ويسأل بخجل: «كيف يُكتب؟»،
Yara puxa uma cadeira, serve um pão quente e responde: “Devagar. Letra por letra.”|تسحب يارا كرسياً، وتقدم خبزاً ساخناً، وتجيب: «على مهل. حرفاً حرفاً.»`,
[['Qual é o novo nome da padaria?', '[[“Padaria Dois Irmãos”]]', 'Padaria Dois Irmãos', 'Padaria Rosa', 'Padaria Amã'], ['O que a pergunta “Como se escreve?” lembra?', 'الفصل الثاني من الحكاية.', 'O começo da história da Yara', 'A carta ao museu', 'A entrevista no rádio'], ['Qual é a mensagem final?', '[[Devagar. Letra por letra.]]', 'Aprender exige tempo e acolhimento', 'O pão é a melhor comida', 'É melhor não viajar']], 'احكِ حكاية يارا كلها من أولها إلى آخرها، ثم قل أي شخصية تشبهك ولماذا.');
}
// مهام كلام لأيام لا فصل جديد فيها: تدور بالترتيب حسب المستوى
window.DayTalk = {
  a1: ['صف ما حولك الآن: خمسة أشياء بألوانها وأماكنها.', 'اطلب طعاماً وشراباً من مطعم، ثم اطلب الحساب.', 'عرّف بشخص من عائلتك: اسمه وعمره وعمله وطبعه.', 'قل ماذا تحب وماذا لا تحب، وثلاث مرات «لماذا».', 'احكِ يومك من الاستيقاظ إلى النوم.', 'اسأل الأستاذ ستة أسئلة مختلفة، ثم أجب أنت عنها.', 'صف الطقس اليوم وما تلبسه، ولماذا اخترته.', 'اشرح كيف تصل من بيتك إلى عملك أو مدرستك.'],
  a2: ['ماذا فعلت في نهاية الأسبوع؟ ست جمل بالماضي.', 'كيف كان حيّك حين كنت صغيراً؟ وكيف هو اليوم؟', 'خطط لعطلة من ثلاثة أيام: أين، مع من، ماذا ستفعل.', 'احكِ موقفاً محرجاً حدث لك من أوله إلى آخره.', 'قارن بين هاتفين أو مطعمين أو مدينتين، واختر.', 'انصح صديقاً لا ينام جيداً بخمس نصائح.', 'اشتكِ من غرفة فندق، واطلب حلاً.', 'صف بيت أحلامك غرفة غرفة.'],
  b1: ['ما الذي تتمنى أن يتغير في بلدك؟ استعمل المنصوب.', 'احكِ قراراً صعباً: ما كان قد حدث قبله، وما تبعه.', 'هل الأفضل أن نعمل لنعيش أم نعيش لنعمل؟ ادعم رأيك.', 'انقل حواراً دار أمس بينك وبين شخص آخر.', 'صف شخصاً أثّر فيك بجمل موصولة: que, quem, cujo.', 'ماذا ستفعل إن خسرت هاتفك اليوم؟ خطة بالشروط.', 'عرّف بنفسك في مقابلة عمل بدقيقتين.', 'اشرح عادة غريبة في بلدك لبرازيلي.'],
  b2: ['لو عدت عشر سنوات إلى الوراء، ماذا كنت ستغيّر؟', 'علّق على خبر قرأته: الوقائع أولاً ثم رأيك.', 'هل تجعلنا التكنولوجيا أقرب أم أبعد؟ أطروحة وتنازل ورد.', 'قدّم شكوى رسمية لشركة طيران ألغت رحلتك.', 'حلّل مثلاً أو بيت شعر من لغتك لقارئ برازيلي.', 'أقنع مديرك بفكرة جديدة في دقيقتين.', 'لخّص كتاباً أو فيلماً وانقده.', 'ما معنى أن تنتمي إلى مكان؟ تكلّم بلا توقف ثلاث دقائق.']
};
