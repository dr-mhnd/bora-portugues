// خانة «أكاديمي»، الأقسام 8–10 (الصيغة مشروحة في academic-1.js)
window.academicData.push(
{ id: 'nat', ar: 'الطبيعة والجغرافيا والطقس', pt: 'Natureza, geografia e clima', e: '🌍', in: 'القارات والاتجاهات والتضاريس، وكيف تصف الطقس.', g: [
['mundo', 'العالم والاتجاهات', 'مع القارات أداة التعريف: [[a África]]، [[na Ásia]].', `
o mundo|العالم|Quero conhecer o mundo.|أريد أن أتعرف إلى العالم.|🌍
o continente|القارة|A África é um continente enorme.|أفريقيا قارة ضخمة.
a África|أفريقيا|O Egito fica na África.|مصر تقع في أفريقيا.|🌍
a Ásia|آسيا|A Ásia é o maior continente.|آسيا أكبر القارات.|🌏
a Europa|أوروبا|Portugal fica na Europa.|البرتغال تقع في أوروبا.|🌍
a América do Sul|أمريكا الجنوبية|O Brasil é o maior país da América do Sul.|البرازيل أكبر بلد في أمريكا الجنوبية.|🌎
a América do Norte|أمريكا الشمالية|O Canadá fica na América do Norte.|كندا تقع في أمريكا الشمالية.|🌎
a Oceania|أوقيانوسيا|A Austrália fica na Oceania.|أستراليا تقع في أوقيانوسيا.|🌏
a Antártida|القارة القطبية الجنوبية|Ninguém mora para sempre na Antártida.|لا أحد يسكن القطب الجنوبي بشكل دائم.|🐧
o norte|الشمال|A Amazônia fica no norte do Brasil.|الأمازون في شمال البرازيل.|svg:norte
o sul|الجنوب|No sul faz mais frio.|الجنوب أبرد.|svg:sul
o leste|الشرق|O sol nasce no leste.|الشمس تشرق من الشرق.|svg:leste
o oeste|الغرب|O sol se põe no oeste.|الشمس تغرب في الغرب.|svg:oeste
o nordeste|الشمال الشرقي|As praias do nordeste são quentes.|شواطئ الشمال الشرقي دافئة.
o sudeste|الجنوب الشرقي|São Paulo fica no sudeste.|ساو باولو في الجنوب الشرقي.
o país|البلد|De que país você é?|من أي بلد أنت؟
a capital|العاصمة|Brasília é a capital do Brasil.|برازيليا عاصمة البرازيل.
o estado|الولاية|O Brasil tem vinte e seis estados e o Distrito Federal.|في البرازيل ست وعشرون ولاية والمقاطعة الاتحادية.
a fronteira|الحدود|O Brasil faz fronteira com dez países e territórios.|للبرازيل حدود مع عشرة بلدان وأقاليم.
o mapa|الخريطة|Mostre a cidade no mapa.|أرني المدينة على الخريطة.|🗺️`],
['terra', 'التضاريس والمياه', 'انتبه: [[a ilha]] جزيرة، و[[a colina]] تل، و[[o morro]] تل داخل المدينة في ريو.', `
a montanha|الجبل|A montanha está coberta de neve.|الجبل مغطى بالثلج.|🏔️
o morro|التل|Subimos o morro para ver a cidade.|صعدنا التل لنرى المدينة.|⛰️
o vale|الوادي|O rio passa pelo vale.|النهر يمر في الوادي.
a planície|السهل|A planície é boa para plantar.|السهل جيد للزراعة.
o planalto|الهضبة|Brasília fica num planalto.|برازيليا تقع على هضبة.
o deserto|الصحراء|O deserto é frio à noite.|الصحراء باردة ليلاً.|🏜️
a floresta|الغابة|A floresta amazônica é a maior do mundo.|غابة الأمازون المطيرة أكبر غابة في العالم.|🌳
o rio|النهر|O rio Amazonas é muito largo.|نهر الأمازون واسع جداً.|🏞️
a cachoeira|الشلال|Tomamos banho na cachoeira.|سبحنا في الشلال.
o lago|البحيرة|O lago congela no inverno.|تتجمد البحيرة في الشتاء.
o mar|البحر|O mar está calmo hoje.|البحر هادئ اليوم.|🌊
o oceano|المحيط|O oceano Atlântico banha o Brasil.|المحيط الأطلسي يحاذي البرازيل.|🌊
a praia|الشاطئ|A praia fica a dez minutos.|الشاطئ على بعد عشر دقائق.|🏖️
a ilha|الجزيرة|A ilha só tem uma pousada.|في الجزيرة نُزل واحد فقط.|🏝️
o vulcão|البركان|O vulcão entrou em erupção.|ثار البركان.|🌋
a areia|الرمل|A areia está quente.|الرمل ساخن.
a pedra|الحجر|Sente naquela pedra.|اجلس على ذلك الحجر.|🪨
a árvore|الشجرة|Plantamos uma árvore na escola.|زرعنا شجرة في المدرسة.|🌳
a flor|الزهرة|Esta flor cheira bem.|رائحة هذه الزهرة جميلة.|🌺
a grama|العشب|Não pise na grama.|لا تدُس العشب.|🌿`],
['clima', 'الطقس', 'الطقس بـ [[estar]] للحال الآن: [[Está quente]]، وبـ [[fazer]]: [[Faz frio]]. والمطر فعل وحده: [[chove]].', `
o tempo|الطقس|Como está o tempo hoje?|كيف الطقس اليوم؟|🌦️
o clima|المناخ|O clima aqui é tropical.|المناخ هنا استوائي.
o sol|الشمس|Está fazendo sol.|الجو مشمس.|☀️
a chuva|المطر|A chuva parou agora.|توقف المطر الآن.|🌧️
chover|تمطر|Vai chover à tarde.|ستمطر بعد الظهر.|☔
a nuvem|الغيمة|Há muitas nuvens no céu.|في السماء غيوم كثيرة.|☁️
nublado|غائم|O dia está nublado.|النهار غائم.|🌥️
o vento|الريح|O vento levou o meu chapéu.|أخذت الريح قبعتي.|🌬️
a tempestade|العاصفة|A tempestade derrubou a árvore.|أسقطت العاصفة الشجرة.|⛈️
o raio|البرق / الصاعقة|O raio caiu perto da casa.|سقطت الصاعقة قرب البيت.|🌩️
o trovão|الرعد|O trovão assustou o cachorro.|أخاف الرعد الكلب.
a neve|الثلج|Quase não há neve no Brasil.|لا يكاد يوجد ثلج في البرازيل.|❄️
a neblina|الضباب|Dirija devagar na neblina.|قُد ببطء في الضباب.|🌫️
o arco-íris|قوس قزح|Depois da chuva apareceu um arco-íris.|ظهر قوس قزح بعد المطر.|🌈
Está quente.|الجو حار.|Está quente, abra a janela.|الجو حار، افتح النافذة.|🥵
Está frio.|الجو بارد.|Está frio, leve um casaco.|الجو بارد، خذ معطفاً.|🥶
úmido / úmida|رطب / رطبة|O ar está muito úmido.|الهواء رطب جداً.|💧
seco / seca|جاف / جافة|Em agosto o ar fica seco.|في أغسطس يصير الهواء جافاً.
a previsão do tempo|النشرة الجوية|A previsão do tempo diz que vai esfriar.|تقول النشرة الجوية إن الجو سيبرد.|📺
a temperatura|درجة الحرارة|A temperatura chegou a trinta e cinco graus.|بلغت الحرارة خمساً وثلاثين درجة.|🌡️`],
['ceu', 'السماء والبيئة والكوارث', 'كلمة [[a terra]] بحرف صغير تراب أو أرض، وبحرف كبير [[a Terra]] كوكبنا.', `
o céu|السماء|O céu está azul.|السماء زرقاء.
a Terra|كوكب الأرض|A Terra gira em torno do Sol.|الأرض تدور حول الشمس.|🌍
a Lua|القمر|Hoje é lua cheia.|الليلة القمر بدر.|🌕
a estrela|النجمة|Dá para ver muitas estrelas aqui.|يمكن رؤية نجوم كثيرة هنا.|⭐
o planeta|الكوكب|Júpiter é o maior planeta do sistema solar.|المشتري أكبر كواكب المجموعة الشمسية.|🪐
o universo|الكون|O universo está em expansão.|الكون يتمدد.|🌌
o meio ambiente|البيئة|Precisamos cuidar do meio ambiente.|علينا أن نعتني بالبيئة.|♻️
a poluição|التلوث|A poluição do ar faz mal.|تلوث الهواء مضر.|🏭
o lixo|النفايات|Jogue o lixo no lugar certo.|ارمِ النفايات في المكان الصحيح.|🗑️
reciclar|يعيد التدوير|Aqui todos reciclam o plástico.|هنا الجميع يعيدون تدوير البلاستيك.|♻️
o aquecimento global|الاحترار العالمي|O aquecimento global derrete o gelo.|الاحترار العالمي يذيب الجليد.
o terremoto|الزلزال|O terremoto durou dez segundos.|استمر الزلزال عشر ثوانٍ.
a enchente|الفيضان|A enchente fechou a estrada.|أغلق الفيضان الطريق.|🌊
a seca|الجفاف|A seca prejudicou a colheita.|أضرّ الجفاف بالمحصول.
o incêndio|الحريق|Os bombeiros apagaram o incêndio.|أطفأ رجال الإطفاء الحريق.|🔥`]
] },
{ id: 'med', ar: 'الألوان والمقاييس والوحدات', pt: 'Cores, medidas e unidades', e: '🎨', in: 'الألوان ودرجاتها، ووحدات القياس، وصفات الحجم والوزن.', g: [
['cor', 'الألوان ودرجاتها', 'اللون بعد الاسم ويتبعه: [[camisa branca]]. لكن الألوان المأخوذة من أشياء لا تتغير: [[duas camisas laranja]].', `
branco / branca|أبيض / بيضاء|Ela usa um vestido branco.|ترتدي فستاناً أبيض.|#ffffff
preto / preta|أسود / سوداء|O gato preto dormiu aqui.|نام القط الأسود هنا.|#111111
vermelho / vermelha|أحمر / حمراء|O sinal está vermelho.|الإشارة حمراء.|#d62828
azul|أزرق / زرقاء|O céu está azul.|السماء زرقاء.|#1d5fd1
amarelo / amarela|أصفر / صفراء|A camisa do Brasil é amarela.|قميص البرازيل أصفر.|#f9c80e
verde|أخضر / خضراء|O sinal ficou verde.|صارت الإشارة خضراء.|#2a9d4a
laranja|برتقالي|Comprei uma bolsa laranja.|اشتريت حقيبة برتقالية.|#f3722c
roxo / roxa|بنفسجي / بنفسجية|A uva é roxa.|العنب بنفسجي.|#6a2c91
rosa|وردي|O quarto dela é rosa.|غرفتها وردية.|#f48fb1
marrom|بني|O sapato marrom combina com a calça.|الحذاء البني يناسب البنطال.|#7b4a2b
cinza|رمادي|O céu cinza anuncia chuva.|السماء الرمادية تنذر بالمطر.|#8d99a6
bege|بيج|A parede é bege.|الجدار بيج.|#e3d0ac
dourado / dourada|ذهبي / ذهبية|O relógio dourado é caro.|الساعة الذهبية غالية.|#d4a017
prateado / prateada|فضي / فضية|O carro dele é prateado.|سيارته فضية.|#c0c5cc
azul-claro|أزرق فاتح|Prefiro a camisa azul-claro.|أفضّل القميص الأزرق الفاتح.|#8ecae6
azul-escuro|أزرق غامق|O uniforme é azul-escuro.|الزي أزرق غامق.|#14284b
verde-claro|أخضر فاتح|As folhas novas são verde-claro.|الأوراق الجديدة خضراء فاتحة.|#a5d6a7
colorido / colorida|ملوّن / ملوّنة|A arara é colorida.|المكاو ملوّن.|🌈
transparente|شفاف|O vidro é transparente.|الزجاج شفاف.
De que cor é?|ما لونه؟|De que cor é o seu carro?|ما لون سيارتك؟|🎨`],
['uni', 'وحدات القياس', 'انتبه: [[o grama]] للوزن مذكر ([[duzentos gramas]])، و[[a grama]] العشب. ولا تكتب الفاصلة نقطة: [[um metro e meio]].', `
o milímetro|المليمتر|Choveu dez milímetros.|هطل عشرة مليمترات من المطر.|mm
o centímetro|السنتيمتر|A caneta tem quinze centímetros.|طول القلم خمسة عشر سنتيمتراً.|cm
o metro|المتر|Tenho um metro e setenta.|طولي متر وسبعون.|m
o quilômetro|الكيلومتر|Corro cinco quilômetros por dia.|أركض خمسة كيلومترات يومياً.|km
o metro quadrado|المتر المربع|O apartamento tem setenta metros quadrados.|مساحة الشقة سبعون متراً مربعاً.|m²
o grama|الغرام|Quero duzentos gramas de queijo.|أريد مئتي غرام من الجبن.|g
o quilo|الكيلوغرام|Um quilo de tomate, por favor.|كيلو بندورة من فضلك.|kg
a tonelada|الطن|O caminhão leva dez toneladas.|الشاحنة تحمل عشرة أطنان.|t
o mililitro|المليلتر|Tome cinco mililitros do xarope.|خذ خمسة مليلترات من الشراب.|ml
o litro|اللتر|Beba dois litros de água por dia.|اشرب لترين من الماء يومياً.|L
o grau Celsius|الدرجة المئوية|Hoje faz trinta graus Celsius.|الحرارة اليوم ثلاثون درجة مئوية.|°C
o quilômetro por hora|كيلومتر في الساعة|O limite é de sessenta quilômetros por hora.|الحد ستون كيلومتراً في الساعة.|km/h
o hectare|الهكتار|A fazenda tem cem hectares.|مساحة المزرعة مئة هكتار.|ha
o watt|الواط|A lâmpada é de dez watts.|المصباح عشرة واط.|W
o volt|الفولت|Aqui a tomada é de cento e dez volts.|المقبس هنا 110 فولت.|V
a colher de sopa|ملعقة كبيرة|Coloque duas colheres de sopa de açúcar.|ضع ملعقتين كبيرتين من السكر.|🥄
a xícara|فنجان / كوب (قياس)|Use uma xícara de farinha.|استعمل كوباً من الطحين.|☕
a balança|الميزان|Suba na balança, por favor.|اصعد على الميزان من فضلك.|⚖️
Quanto pesa?|كم يزن؟|Quanto pesa esta mala?|كم تزن هذه الحقيبة؟|⚖️`],
['tam', 'صفات الحجم والوزن والشكل', 'الصفة المنتهية بـ e لا تتغير مع المؤنث: [[uma casa grande]].', `
grande|كبير / كبيرة|A casa é grande demais para nós.|البيت كبير جداً علينا.
pequeno / pequena|صغير / صغيرة|O quarto é pequeno, mas confortável.|الغرفة صغيرة لكنها مريحة.
médio / média|متوسط / متوسطة|Visto tamanho médio.|ألبس المقاس المتوسط.|M
enorme|ضخم / ضخمة|O estádio é enorme.|الملعب ضخم.
minúsculo / minúscula|صغير جداً / صغيرة جداً|O celular tem uma câmera minúscula.|في الهاتف كاميرا صغيرة جداً.
alto / alta|عالٍ / طويل القامة|O prédio mais alto fica no centro.|أعلى مبنى في الوسط.
baixo / baixa|منخفض / قصير القامة|Fale mais baixo, por favor.|تكلّم بصوت أخفض من فضلك.
comprido / comprida|طويل (للأشياء)|O corredor é comprido.|الممر طويل.
curto / curta|قصير (للأشياء)|A calça ficou curta.|صار البنطال قصيراً.
largo / larga|عريض / عريضة|A avenida é larga.|الشارع عريض.
estreito / estreita|ضيّق / ضيّقة|A rua é estreita para o ônibus.|الشارع ضيّق على الحافلة.
grosso / grossa|سميك / سميكة|O dicionário é grosso.|القاموس سميك.
fino / fina|رفيع / رقيقة|Corte o pão bem fino.|قطّع الخبز رقيقاً.
pesado / pesada|ثقيل / ثقيلة|A mala está pesada.|الحقيبة ثقيلة.|🏋️
leve|خفيف / خفيفة|Este computador é leve.|هذا الحاسوب خفيف.|🪶
fundo / funda|عميق / عميقة|A piscina é funda aqui.|المسبح عميق هنا.
raso / rasa|ضحل / ضحلة|As crianças ficam na parte rasa.|الأطفال يبقون في الجزء الضحل.
cheio / cheia|ممتلئ / ممتلئة|O copo está cheio.|الكأس ممتلئ.
vazio / vazia|فارغ / فارغة|A garrafa está vazia.|القنينة فارغة.
redondo / redonda|دائري / دائرية|A mesa redonda é melhor para conversar.|الطاولة الدائرية أفضل للحديث.|svg:circulo`]
] },
{ id: 'prof', ar: 'المهن والتخصصات الجامعية', pt: 'Profissões e cursos', e: '👩‍💼', in: 'المهنة بلا أداة بعد ser: [[Sou médico]]. والتخصص بـ [[fazer]]: [[Faço medicina]].', g: [
['curso', 'التخصصات الجامعية', 'للسؤال: [[Que curso você faz?]] والجواب: [[Faço direito.]]', `
a medicina|الطب|Ela estuda medicina há quatro anos.|تدرس الطب منذ أربع سنوات.|🩺
a enfermagem|التمريض|A enfermagem exige muita paciência.|التمريض يحتاج إلى صبر كثير.|💉
a odontologia|طب الأسنان|Meu primo faz odontologia.|ابن عمي يدرس طب الأسنان.|🦷
a farmácia|الصيدلة / الصيدلية|Ele se formou em farmácia.|تخرّج في الصيدلة.|💊
a engenharia|الهندسة|A engenharia tem muita matemática.|في الهندسة رياضيات كثيرة.|⚙️
a engenharia civil|الهندسة المدنية|A engenharia civil constrói pontes.|الهندسة المدنية تبني الجسور.|🏗️
a arquitetura|الهندسة المعمارية|Arquitetura une arte e técnica.|العمارة تجمع الفن والتقنية.|🏛️
a ciência da computação|علوم الحاسوب|Faço ciência da computação.|أدرس علوم الحاسوب.|💻
o direito|الحقوق / القانون|O curso de direito é concorrido.|الإقبال على الحقوق كبير.|⚖️
a administração|إدارة الأعمال|Administração abre muitas portas.|إدارة الأعمال تفتح أبواباً كثيرة.|📊
a economia|الاقتصاد|A economia estuda a produção e o consumo.|الاقتصاد يدرس الإنتاج والاستهلاك.|💹
a contabilidade|المحاسبة|Trabalho com contabilidade.|أعمل في المحاسبة.|🧾
a psicologia|علم النفس|A psicologia ajuda as pessoas.|علم النفس يساعد الناس.|🧠
a pedagogia|التربية|Ela fez pedagogia para ser professora.|درست التربية لتصبح معلمة.|🧑‍🏫
as letras|اللغات والآداب|Quem ama livros faz letras.|من يحب الكتب يدرس الآداب.|📚
a história|التاريخ|A história do Brasil é rica.|تاريخ البرازيل غني.|📜
a filosofia|الفلسفة|A filosofia ensina a pensar.|الفلسفة تعلّم التفكير.
o jornalismo|الصحافة|O jornalismo busca os fatos.|الصحافة تبحث عن الوقائع.|📰
as artes|الفنون|Ela estuda artes em Salvador.|تدرس الفنون في سلفادور.|🎨
a música|الموسيقى|Ele ensina música na universidade.|يدرّس الموسيقى في الجامعة.|🎵
a agronomia|الهندسة الزراعية|A agronomia é forte no interior.|الهندسة الزراعية قوية في المناطق الداخلية.|🌾
a veterinária|الطب البيطري|Quem gosta de animais faz veterinária.|من يحب الحيوانات يدرس البيطرة.|🐶`],
['saude', 'مهن الصحة والتعليم', 'المهن المنتهية بـ ista لا تتغير: [[o dentista]] و[[a dentista]].', `
o médico / a médica|طبيب / طبيبة|A médica atende de manhã.|الطبيبة تستقبل المرضى صباحاً.|👨‍⚕️
o enfermeiro / a enfermeira|ممرض / ممرضة|O enfermeiro mediu a pressão.|قاس الممرض الضغط.|🧑‍⚕️
o dentista / a dentista|طبيب / طبيبة أسنان|Tenho medo de ir ao dentista.|أخاف الذهاب إلى طبيب الأسنان.|🦷
o farmacêutico / a farmacêutica|صيدلي / صيدلانية|Pergunte ao farmacêutico.|اسأل الصيدلي.|💊
o psicólogo / a psicóloga|أخصائي / أخصائية نفسية|A psicóloga escuta com calma.|الأخصائية النفسية تصغي بهدوء.|🧠
o cirurgião / a cirurgiã|جرّاح / جرّاحة|O cirurgião operou o joelho dele.|أجرى الجرّاح عملية لركبته.
o fisioterapeuta / a fisioterapeuta|معالج / معالجة فيزيائية|O fisioterapeuta indicou exercícios.|وصف المعالج تمارين.
o veterinário / a veterinária|بيطري / بيطرية|Levei o gato ao veterinário.|أخذت القط إلى البيطري.|🐈
o professor / a professora|معلّم / معلّمة|O professor corrigiu as provas.|صحّح المعلّم الامتحانات.|👨‍🏫
o cientista / a cientista|عالِم / عالِمة|A cientista publicou a descoberta.|نشرت العالِمة الاكتشاف.|👩‍🔬
o pesquisador / a pesquisadora|باحث / باحثة|O pesquisador viajou para a Amazônia.|سافر الباحث إلى الأمازون.|🔍
o bibliotecário / a bibliotecária|أمين / أمينة مكتبة|A bibliotecária achou o livro.|وجدت أمينة المكتبة الكتاب.|📚`],
['tec', 'الهندسة والقانون والأعمال', 'للسؤال عن العمل: [[O que você faz?]] أو [[Com o que você trabalha?]]', `
o engenheiro / a engenheira|مهندس / مهندسة|A engenheira visitou a obra.|زارت المهندسة موقع البناء.|👷
o arquiteto / a arquiteta|معماري / معمارية|O arquiteto desenhou a casa.|صمّم المعماري البيت.|📐
o programador / a programadora|مبرمج / مبرمجة|O programador trabalha de casa.|المبرمج يعمل من البيت.|👨‍💻
o técnico / a técnica|فنّي / فنّية|O técnico consertou a internet.|أصلح الفنّي الإنترنت.|🔧
o advogado / a advogada|محامٍ / محامية|Preciso falar com meu advogado.|عليّ أن أكلم محاميّ.|⚖️
o juiz / a juíza|قاضٍ / قاضية|A juíza leu a sentença.|قرأت القاضية الحكم.|👩‍⚖️
o contador / a contadora|محاسب / محاسبة|O contador cuida dos impostos.|المحاسب يتولى الضرائب.|🧾
o economista / a economista|خبير / خبيرة اقتصاد|A economista falou sobre a inflação.|تحدثت الخبيرة عن التضخم.|💹
o administrador / a administradora|إداري / إدارية|O administrador contratou mais gente.|وظّف الإداري أشخاصاً أكثر.|📊
o gerente / a gerente|مدير / مديرة (قسم)|Quero falar com o gerente.|أريد التحدث مع المدير.|👔
o empresário / a empresária|رجل / سيدة أعمال|A empresária abriu outra loja.|افتتحت سيدة الأعمال متجراً آخر.|💼
o secretário / a secretária|سكرتير / سكرتيرة|A secretária marcou a reunião.|حددت السكرتيرة الاجتماع.
o jornalista / a jornalista|صحفي / صحفية|O jornalista fez uma boa pergunta.|سأل الصحفي سؤالاً جيداً.|🎤
o tradutor / a tradutora|مترجم / مترجمة|A tradutora fala quatro línguas.|المترجمة تتكلم أربع لغات.`],
['serv', 'الخدمات والحرف والفنون', 'النهاية [[eiro]] كثيرة في الحرف: [[padeiro]]، [[pedreiro]]، [[cabeleireiro]].', `
o motorista / a motorista|سائق / سائقة|O motorista conhece o caminho.|السائق يعرف الطريق.|🚕
o piloto / a piloto|طيّار / طيّارة|O piloto avisou sobre a chuva.|نبّه الطيّار إلى المطر.|👨‍✈️
o policial / a policial|شرطي / شرطية|A policial ajudou a turista.|ساعدت الشرطية السائحة.|👮
o bombeiro / a bombeira|إطفائي / إطفائية|O bombeiro salvou o gato.|أنقذ الإطفائي القط.|👨‍🚒
o cozinheiro / a cozinheira|طبّاخ / طبّاخة|A cozinheira faz um feijão ótimo.|الطبّاخة تعد فاصولياء رائعة.|👩‍🍳
o garçom / a garçonete|نادل / نادلة|Garçom, a conta, por favor.|يا نادل، الحساب من فضلك.|🍽️
o padeiro / a padeira|خبّاز / خبّازة|O padeiro acorda às três.|الخبّاز يستيقظ في الثالثة.|🥖
o vendedor / a vendedora|بائع / بائعة|O vendedor deu um desconto.|أعطى البائع خصماً.|🛍️
o pedreiro|عامل البناء|O pedreiro levantou o muro.|رفع عامل البناء الجدار.|🧱
o eletricista / a eletricista|كهربائي / كهربائية|Chame um eletricista.|اتصل بكهربائي.|💡
o encanador / a encanadora|سبّاك / سبّاكة|O encanador consertou a pia.|أصلح السبّاك المغسلة.|🔧
o mecânico / a mecânica|ميكانيكي / ميكانيكية|O mecânico trocou o pneu.|بدّل الميكانيكي الإطار.|🔩
o cabeleireiro / a cabeleireira|حلّاق / مصففة شعر|A cabeleireira cortou meu cabelo.|قصّت المصففة شعري.|💇
o agricultor / a agricultora|مزارع / مزارعة|O agricultor planta café.|المزارع يزرع القهوة.|👨‍🌾
o artista / a artista|فنان / فنانة|A artista pintou o muro.|رسمت الفنانة على الجدار.|👩‍🎨
o músico / a musicista|موسيقي / موسيقية|O músico toca violão.|الموسيقي يعزف الغيتار.|🎸
o ator / a atriz|ممثل / ممثلة|A atriz ganhou um prêmio.|فازت الممثلة بجائزة.|🎭
o cantor / a cantora|مغنٍّ / مغنية|A cantora vai fazer um show.|ستقيم المغنية حفلاً.|🎤
o atleta / a atleta|رياضي / رياضية|O atleta treina todo dia.|الرياضي يتدرب كل يوم.|🏃
aposentado / aposentada|متقاعد / متقاعدة|Meu avô é aposentado.|جدي متقاعد.|👴
desempregado / desempregada|عاطل / عاطلة عن العمل|Ele está desempregado desde maio.|هو بلا عمل منذ مايو.`]
] }
);
