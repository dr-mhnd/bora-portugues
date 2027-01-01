// قسم تعلّم القراءة: المراحل من المقطع إلى النص
window.Reading = {
  // صفوف جدول المقاطع: [اسم المجموعة, ملاحظة, مقاطع (مكتوب|منطوق)]
  grid: [
    ['مقاطع ثابتة', 'الصوت كما تتوقعه، حرف ثم حركة.', ['ba|bá', 'be|bê', 'bi', 'bo|bô', 'bu', 'ma|má', 'me|mê', 'mi', 'mo|mô', 'mu', 'pa|pá', 'pe|pê', 'pi', 'po|pô', 'pu', 'va|vá', 've|vê', 'vi', 'vo|vô', 'vu']],
    ['C و G', 'الصوت يتغير قبل e وi.', ['ca|cá', 'ce|cê', 'ci', 'co|cô', 'cu', 'ça|çá', 'ço|çô', 'ga|gá', 'ge|gê', 'gi', 'go|gô', 'gu']],
    ['QU و GU', 'u صامتة قبل e وi.', ['qua|quá', 'que|quê', 'qui', 'quo|quô', 'gua|guá', 'gue|guê', 'gui']],
    ['T و D', 'انتبه إلى ti وdi.', ['ta|tá', 'te|tê', 'ti', 'to|tô', 'tu', 'da|dá', 'de|dê', 'di', 'do|dô', 'du']],
    ['R و RR', 'في أول الكلمة هاء، وبين حركتين ضربة لسان.', ['ra|rá', 're|rê', 'ri', 'ro|rô', 'ru', 'ara|ará', 'arra|arrá', 'ari|ari', 'arri|arri']],
    ['CH و LH و NH', 'حرفان بصوت واحد.', ['cha|chá', 'che|chê', 'chi', 'cho|chô', 'chu', 'lha|lhá', 'lhe|lhê', 'lho|lhô', 'nha|nhá', 'nhe|nhê', 'nho|nhô']],
    ['أنفية', 'لا تغلق شفتيك.', ['ã', 'ão', 'ãe', 'õe', 'am|ã', 'em', 'im', 'om', 'um']],
    ['ساكنان معاً', 'لا تضف حركة بينهما.', ['bra|brá', 'cra|crá', 'dra|drá', 'fra|frá', 'gra|grá', 'pra|prá', 'tra|trá', 'bla|blá', 'cla|clá', 'fla|flá', 'pla|plá']]
  ],
  steps: [
    ['ابحث عن علامة', 'إن وجدت ´ أو ^ فالمقطع الذي تحتها هو المنبور. انتهى السؤال الأصعب.', 'médico'],
    ['بلا علامة؟ انظر إلى آخر الكلمة', 'تنتهي بـ a أو e أو o أو am أو em: النبر على ما قبل الأخير. غير ذلك: على الأخير.', 'trabalho'],
    ['قسّم الكلمة', 'كل حركة تصنع مقطعاً. الساكن الوحيد يذهب مع الحركة التالية: ca-sa. والساكنان ينفصلان: por-ta، إلا br وtr وpl وأمثالها وch وlh وnh.', 'importante'],
    ['اقرأ كل مقطع بقاعدته', 'هل c قبل e؟ هل s بين حركتين؟ هل r في الأول؟ هل بعد الحركة m أو n وساكن؟', 'restaurante'],
    ['أضعف الحركة الأخيرة', 'e تصير i، وo تصير u. وبعدها t وd تتحولان إلى تْش ودْج.', 'noite'],
    ['صِل المقاطع بنفَس واحد', 'مدّ المنبور، وأسرع بالبقية. لا تتوقف بين المقاطع.', 'universidade']
  ],
  words: [
    ['مقطعان', ['casa|بيت', 'livro|كتاب', 'porta|باب', 'noite|ليل', 'carro|سيارة', 'filho|ابن', 'chuva|مطر', 'hoje|اليوم', 'verde|أخضر', 'homem|رجل', 'feliz|سعيد', 'papel|ورق']],
    ['ثلاثة مقاطع', ['cidade|مدينة', 'janela|نافذة', 'cozinha|مطبخ', 'médico|طبيب', 'dinheiro|مال', 'trabalho|عمل', 'cachorro|كلب', 'coração|قلب', 'hospital|مستشفى', 'semana|أسبوع', 'família|عائلة', 'exame|فحص']],
    ['أربعة فأكثر', ['restaurante|مطعم', 'professora|معلمة', 'importante|مهم', 'universidade|جامعة', 'computador|حاسوب', 'informação|معلومة', 'necessário|ضروري', 'aniversário|عيد ميلاد', 'temperatura|حرارة', 'oportunidade|فرصة', 'desenvolvimento|تطوير', 'responsabilidade|مسؤولية']],
    ['كلمات تخدع العين', ['exceção|استثناء', 'próximo|القادم', 'táxi|تاكسي', 'queijo|جبن', 'guerra|حرب', 'tranquilo|هادئ', 'piscina|مسبح', 'ruim|سيئ', 'saúde|صحة', 'muito|كثيراً', 'enxaqueca|شقيقة', 'cirurgião|جرّاح']]
  ],
  // الجملة مقسّمة بـ / إلى مجموعات نفَس
  sentences: [
    ['Bom dia, / tudo bem?', 'صباح الخير، كيف الحال؟'], ['Eu moro / no centro da cidade.', 'أسكن في وسط المدينة.'], ['Os amigos dela / chegaram ontem.', 'أصدقاؤها وصلوا أمس.'], ['Você pode / abrir a janela?', 'هل يمكنك فتح النافذة؟'], ['A minha irmã / trabalha num hospital.', 'أختي تعمل في مستشفى.'], ['Quero um copo de água, / por favor.', 'أريد كأس ماء من فضلك.'], ['Quando eu era criança, / eu morava com meus avós.', 'عندما كنت طفلاً كنت أسكن مع جدّيّ.'], ['Se você tiver tempo, / vamos tomar um café.', 'إذا كان عندك وقت هيا نشرب قهوة.'], ['O médico disse / que eu preciso descansar.', 'قال الطبيب إنني أحتاج إلى الراحة.'], ['Apesar da chuva, / a festa foi maravilhosa.', 'رغم المطر كانت الحفلة رائعة.']
  ],
  texts: [
    ['A1', 'A minha casa', [['Eu moro em uma casa pequena.', 'أسكن في بيت صغير.'], ['A casa tem dois quartos e uma cozinha.', 'في البيت غرفتان ومطبخ.'], ['A cozinha é azul e a porta é verde.', 'المطبخ أزرق والباب أخضر.'], ['Meu gato dorme na janela.', 'قطي ينام على النافذة.'], ['Eu gosto muito da minha casa.', 'أحب بيتي كثيراً.']]],
    ['A1', 'Um dia de trabalho', [['Paulo acorda às seis da manhã.', 'يستيقظ باولو في السادسة صباحاً.'], ['Ele toma café e come pão com queijo.', 'يشرب القهوة ويأكل خبزاً بالجبن.'], ['Depois, ele vai ao trabalho de ônibus.', 'ثم يذهب إلى العمل بالحافلة.'], ['À noite, ele janta com a família.', 'في الليل يتعشى مع العائلة.'], ['Paulo dorme cedo porque está cansado.', 'ينام باولو باكراً لأنه متعب.']]],
    ['A2', 'A viagem para a praia', [['No sábado passado, a gente foi à praia.', 'السبت الماضي ذهبنا إلى الشاطئ.'], ['O dia estava lindo e fazia muito calor.', 'كان اليوم جميلاً والجو حاراً جداً.'], ['As crianças brincavam na areia quando começou a chover.', 'كان الأطفال يلعبون على الرمل حين بدأ المطر.'], ['Todo mundo correu para o carro.', 'ركض الجميع إلى السيارة.'], ['Voltamos molhados, mas muito felizes.', 'عدنا مبلولين لكن سعداء جداً.']]],
    ['A2', 'No posto de saúde', [['Dona Lúcia chegou ao posto de saúde com dor nas costas.', 'وصلت السيدة لوسيا إلى المركز الصحي بألم في الظهر.'], ['A enfermeira perguntou quando a dor começou.', 'سألت الممرضة متى بدأ الألم.'], ['— Começou há uma semana, respondeu ela.', '«بدأ قبل أسبوع»، أجابت.'], ['O médico examinou a paciente e pediu um exame.', 'فحص الطبيب المريضة وطلب فحصاً.'], ['Ela saiu mais tranquila e agradeceu a todos.', 'خرجت أكثر اطمئناناً وشكرت الجميع.']]],
    ['B1', 'Aprender uma língua', [['Aprender uma língua é como fazer exercício.', 'تعلّم لغة مثل ممارسة الرياضة.'], ['No começo, é normal que a gente se sinta cansado.', 'في البداية من الطبيعي أن نشعر بالتعب.'], ['Porém, se você estudar um pouco todos os dias, vai perceber a diferença.', 'لكن إن درست قليلاً كل يوم فستلاحظ الفرق.'], ['Não tenha medo de errar, porque o erro faz parte do caminho.', 'لا تخف من الخطأ، فهو جزء من الطريق.'], ['O mais importante é que você continue.', 'الأهم أن تستمر.']]],
    ['B1', 'O vizinho do terceiro andar', [['Havia um vizinho que ninguém conhecia direito.', 'كان هناك جار لا يعرفه أحد جيداً.'], ['Ele saía cedo, voltava tarde e falava pouco.', 'كان يخرج باكراً ويعود متأخراً ويتكلم قليلاً.'], ['Um dia, faltou luz no prédio inteiro.', 'ذات يوم انقطعت الكهرباء عن المبنى كله.'], ['Foi ele quem bateu de porta em porta, levando velas.', 'كان هو من طرق باباً باباً يوزع الشموع.'], ['Desde então, todos sabem o nome dele.', 'منذ ذلك الحين يعرف الجميع اسمه.']]],
    ['B2', 'O silêncio nas cidades', [['O barulho tornou-se parte da vida urbana, a ponto de quase não o percebermos.', 'صار الضجيج جزءاً من حياة المدن حتى نكاد لا نلاحظه.'], ['No entanto, o excesso de ruído pode prejudicar o sono e a concentração.', 'لكن الضجيج الزائد قد يضر بالنوم والتركيز.'], ['Algumas prefeituras têm criado áreas verdes onde se possa descansar.', 'تنشئ بعض البلديات مساحات خضراء يمكن الراحة فيها.'], ['Se houvesse mais espaços assim, talvez vivêssemos com menos pressa.', 'لو وُجدت أماكن أكثر كهذه لربما عشنا بعجلة أقل.'], ['Afinal, o silêncio também é uma forma de saúde.', 'ففي النهاية الصمت أيضاً شكل من أشكال الصحة.']]],
    ['B2', 'Uma carta de agradecimento', [['Prezada doutora Helena,', 'الدكتورة هيلينا المحترمة،'], ['Gostaria de expressar minha sincera gratidão pelo atendimento que recebi.', 'أود التعبير عن خالص امتناني للرعاية التي تلقيتها.'], ['Embora a situação fosse delicada, a senhora me explicou tudo com clareza.', 'رغم أن الوضع كان حساساً، شرحتِ لي كل شيء بوضوح.'], ['Caso eu possa contribuir com o hospital, estarei à disposição.', 'إن أمكنني المساهمة في المستشفى فأنا تحت التصرف.'], ['Atenciosamente, Marcos Oliveira.', 'مع فائق الاحترام، ماركوس أوليفيرا.']]]
  ]
};
