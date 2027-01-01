// خانة «أكاديمي»: كل سطر = المصطلح|المعنى|جملة|ترجمتها|الصورة (اختيارية)
// الصورة: إيموجي، أو رمز مثل +، أو لون #hex، أو svg:اسم-شكل. «o gato / a gata» تُقرأ الصيغتان.
// لإضافة مصطلح: أضف سطراً في مجموعته. لإضافة مجموعة: [المعرّف, العنوان, الشرح, `أسطر`] ثم ضعها في data/path.js
window.academicData = [
{ id: 'mat', ar: 'الرياضيات والعمليات الحسابية', pt: 'Matemática e operações', e: '🧮', in: 'العمليات ورموزها، وكيف تقرأ أي معادلة بصوت عالٍ.', g: [
['ops', 'العمليات الأساسية', 'انتبه: اسم العملية مؤنث ([[a soma]])، أما عند القراءة فنقول [[mais]] و[[menos]] و[[vezes]] و[[dividido por]].', `
a adição|الجمع|A adição é a primeira operação que aprendemos.|الجمع هو أول عملية نتعلمها.|+
a subtração|الطرح|Na subtração, tiramos um número de outro.|في الطرح ننقص عدداً من آخر.|−
a multiplicação|الضرب|A multiplicação é uma soma repetida.|الضرب جمع متكرر.|×
a divisão|القسمة|A divisão por zero não existe.|القسمة على صفر غير موجودة.|÷
mais|زائد|Cinco mais cinco são dez.|خمسة زائد خمسة تساوي عشرة.|+
menos|ناقص|Dez menos três são sete.|عشرة ناقص ثلاثة تساوي سبعة.|−
vezes|ضرب (في)|Quatro vezes dois são oito.|أربعة في اثنين تساوي ثمانية.|×
dividido por|مقسوم على|Nove dividido por três é igual a três.|تسعة مقسومة على ثلاثة تساوي ثلاثة.|÷
é igual a|يساوي|O resultado é igual a vinte.|الناتج يساوي عشرين.|=
é diferente de|لا يساوي|Três é diferente de quatro.|ثلاثة لا تساوي أربعة.|≠
maior que|أكبر من|Dez é maior que oito.|عشرة أكبر من ثمانية.|>
menor que|أصغر من|Dois é menor que cinco.|اثنان أصغر من خمسة.|<
a soma|المجموع|A soma dos dois números é cem.|مجموع العددين مئة.|Σ
a diferença|الفرق|A diferença entre os preços é pequena.|الفرق بين السعرين صغير.
o produto|حاصل الضرب|O produto de três e quatro é doze.|حاصل ضرب ثلاثة في أربعة اثنا عشر.
o resto|الباقي|Sete dividido por dois dá três, e o resto é um.|سبعة على اثنين ثلاثة، والباقي واحد.
o resultado|الناتج|Confira o resultado com a calculadora.|تحقق من الناتج بالآلة الحاسبة.
a conta|الحساب / المسألة|Eu sempre erro essa conta.|أخطئ دائماً في هذا الحساب.|🧮
calcular|يحسب|Você pode calcular o total?|هل يمكنك حساب المجموع؟
a tabuada|جدول الضرب|As crianças estudam a tabuada na escola.|يدرس الأطفال جدول الضرب في المدرسة.|7×8`],
['ler', 'اقرأ المعادلة بصوت عالٍ', 'في البرازيل الفاصلة للعشرات والنقطة للآلاف: [[dois vírgula cinco]] هي 2,5. والجواب يُقال بـ [[é igual a]] أو [[são]].', `
dois mais três é igual a cinco|اثنان زائد ثلاثة يساوي خمسة|Leia comigo: dois mais três é igual a cinco.|اقرأ معي: اثنان زائد ثلاثة يساوي خمسة.|2 + 3 = 5
doze menos quatro é igual a oito|اثنا عشر ناقص أربعة يساوي ثمانية|Tenho doze, dou quatro e fico com oito.|عندي اثنا عشر، أعطي أربعة ويبقى لي ثمانية.|12 − 4 = 8
seis vezes sete são quarenta e dois|ستة في سبعة اثنان وأربعون|Decore: seis vezes sete são quarenta e dois.|احفظ: ستة في سبعة اثنان وأربعون.|6 × 7 = 42
vinte dividido por quatro é igual a cinco|عشرون على أربعة يساوي خمسة|Vinte balas para quatro crianças: cinco para cada uma.|عشرون حبة حلوى لأربعة أطفال: خمس لكل واحد.|20 ÷ 4 = 5
dois vírgula cinco|اثنان فاصلة خمسة|A garrafa tem dois vírgula cinco litros.|القنينة سعتها لتران ونصف.|2,5
três ao quadrado|ثلاثة تربيع|Três ao quadrado é igual a nove.|ثلاثة تربيع يساوي تسعة.|3²
dois ao cubo|اثنان تكعيب|Dois ao cubo é igual a oito.|اثنان تكعيب يساوي ثمانية.|2³
dez elevado à quarta potência|عشرة أس أربعة|Dez elevado à quarta potência é igual a dez mil.|عشرة أس أربعة يساوي عشرة آلاف.|10⁴
a raiz quadrada de dezesseis|الجذر التربيعي لستة عشر|A raiz quadrada de dezesseis é quatro.|الجذر التربيعي لستة عشر أربعة.|√16
a raiz cúbica de vinte e sete|الجذر التكعيبي لسبعة وعشرين|A raiz cúbica de vinte e sete é três.|الجذر التكعيبي لسبعة وعشرين ثلاثة.|∛27
três quartos|ثلاثة أرباع|Comi três quartos da pizza.|أكلت ثلاثة أرباع البيتزا.|3/4
vinte por cento|عشرون بالمئة|O desconto é de vinte por cento.|الخصم عشرون بالمئة.|20%
xis mais dois é igual a dez|س زائد اثنين يساوي عشرة|Se xis mais dois é igual a dez, xis é oito.|إذا كان س زائد اثنين يساوي عشرة، فإن س ثمانية.|x + 2 = 10
abre parênteses, a mais b, fecha parênteses|افتح قوساً، أ زائد ب، أغلق القوس|Primeiro resolva o que está entre parênteses.|حُلّ أولاً ما بين القوسين.|(a + b)
menos cinco|سالب خمسة|A temperatura é de menos cinco graus.|درجة الحرارة خمس تحت الصفر.|−5
pi é aproximadamente três vírgula quatorze|باي تساوي تقريباً 3,14|Use três vírgula quatorze no lugar de pi.|استعمل 3,14 بدلاً من باي.|π ≈ 3,14`],
['alg', 'الجبر والمعادلات', 'الحرف x يُقرأ [[xis]] وy يُقرأ [[ípsilon]].', `
a equação|المعادلة|Esta equação tem duas soluções.|لهذه المعادلة حلّان.|x² = 9
a incógnita|المجهول|A incógnita da equação é xis.|المجهول في المعادلة هو س.|x
a variável|المتغير|A variável muda de valor.|المتغير تتبدل قيمته.|y
a constante|الثابت|Nesta fórmula, pi é uma constante.|في هذه الصيغة باي ثابت.|π
a fórmula|الصيغة / القانون|Anote a fórmula no caderno.|سجّل القانون في الدفتر.
a função|الدالة|O gráfico mostra a função.|الرسم البياني يبيّن الدالة.|f(x)
o gráfico|الرسم البياني|O gráfico sobe até junho.|الرسم البياني يصعد حتى يونيو.|📈
o expoente|الأس|O expoente indica quantas vezes multiplicamos.|الأس يبيّن كم مرة نضرب.|xⁿ
a raiz|الجذر|Qual é a raiz desta equação?|ما جذر هذه المعادلة؟|√
o número par|العدد الزوجي|Oito é um número par.|ثمانية عدد زوجي.|2, 4, 6
o número ímpar|العدد الفردي|Sete é um número ímpar.|سبعة عدد فردي.|1, 3, 5
o número primo|العدد الأولي|Treze é um número primo.|ثلاثة عشر عدد أولي.|13
o número inteiro|العدد الصحيح|Menos dois é um número inteiro.|سالب اثنين عدد صحيح.|−2
o número decimal|العدد العشري|Use a vírgula no número decimal.|استعمل الفاصلة في العدد العشري.|0,7
resolver|يحلّ|Vamos resolver este problema juntos.|لنحلّ هذه المسألة معاً.
simplificar|يبسّط|É melhor simplificar a fração.|الأفضل تبسيط الكسر.|2/4 = 1/2`],
['est', 'النسب والإحصاء', 'النسبة المئوية تُقرأ [[por cento]]، أما الاسم فهو [[a porcentagem]].', `
por cento|بالمئة|Cem por cento dos alunos passaram.|نجح مئة بالمئة من الطلاب.|%
a porcentagem|النسبة المئوية|Qual é a porcentagem de acertos?|ما النسبة المئوية للإجابات الصحيحة؟|%
a média|المعدل / المتوسط|Minha média foi oito.|كان معدلي ثمانية.|x̄
a mediana|الوسيط|A mediana fica no meio da lista.|الوسيط يقع في منتصف القائمة.
a proporção|التناسب|A proporção é de um para três.|النسبة واحد إلى ثلاثة.|1 : 3
a razão|النسبة بين عددين|A razão entre os números é dois.|النسبة بين العددين اثنان.
a probabilidade|الاحتمال|A probabilidade de chuva é alta.|احتمال المطر مرتفع.|🎲
a estatística|الإحصاء|A estatística ajuda a entender os dados.|الإحصاء يساعد على فهم البيانات.|📊
os dados|البيانات|Os dados foram coletados este ano.|جُمعت البيانات هذا العام.|📋
a tabela|الجدول|Veja os valores na tabela.|انظر القيم في الجدول.
o aumento|الزيادة|Houve um aumento de dez por cento.|حدثت زيادة عشرة بالمئة.|📈
a redução|الانخفاض|A redução foi pequena.|كان الانخفاض صغيراً.|📉
o lucro|الربح|O lucro dobrou em um ano.|تضاعف الربح في سنة.|💰
os juros|الفائدة|Os juros do banco são altos.|فائدة البنك مرتفعة.|🏦`]
] },
{ id: 'num', ar: 'الأرقام والكسور والمسميات العددية', pt: 'Números, ordinais e frações', e: '🔢', in: 'من الصفر إلى المليارات، والترتيب، والكسور، والأضعاف. واكتب أي رقم ليقرأه لك الموقع.', tool: 'num', g: [
['zero', 'من 0 إلى 20', 'الرقمان 1 و2 لهما مؤنث: [[um]] / [[uma]] و[[dois]] / [[duas]]. والرقم 6 يقال في الهاتف [[meia]].', `
zero|صفر|O jogo terminou zero a zero.|انتهت المباراة صفر لصفر.|0
um / uma|واحد / واحدة|Tenho um irmão e uma irmã.|عندي أخ واحد وأخت واحدة.|1
dois / duas|اثنان / اثنتان|São dois homens e duas mulheres.|هم رجلان وامرأتان.|2
três|ثلاثة|Moro aqui há três anos.|أسكن هنا منذ ثلاث سنوات.|3
quatro|أربعة|A mesa tem quatro pés.|للطاولة أربع أرجل.|4
cinco|خمسة|A mão tem cinco dedos.|في اليد خمسة أصابع.|5
seis|ستة|Acordo às seis da manhã.|أستيقظ في السادسة صباحاً.|6
sete|سبعة|A semana tem sete dias.|في الأسبوع سبعة أيام.|7
oito|ثمانية|Trabalho oito horas por dia.|أعمل ثماني ساعات في اليوم.|8
nove|تسعة|A aula começa às nove.|يبدأ الدرس في التاسعة.|9
dez|عشرة|Espere dez minutos, por favor.|انتظر عشر دقائق من فضلك.|10
onze|أحد عشر|Um time de futebol tem onze jogadores.|في فريق كرة القدم أحد عشر لاعباً.|11
doze|اثنا عشر|O ano tem doze meses.|في السنة اثنا عشر شهراً.|12
treze|ثلاثة عشر|Minha filha tem treze anos.|عمر ابنتي ثلاث عشرة سنة.|13
quatorze|أربعة عشر|O voo sai às quatorze horas.|تقلع الرحلة في الساعة الثانية بعد الظهر.|14
quinze|خمسة عشر|Volto em quinze minutos.|أعود بعد خمس عشرة دقيقة.|15
dezesseis|ستة عشر|Com dezesseis anos, ele já trabalhava.|في السادسة عشرة كان يعمل.|16
dezessete|سبعة عشر|O ônibus dezessete passa aqui.|الحافلة سبعة عشر تمر من هنا.|17
dezoito|ثمانية عشر|Só pode dirigir com dezoito anos.|لا تُسمح القيادة إلا في الثامنة عشرة.|18
dezenove|تسعة عشر|Hoje é dia dezenove.|اليوم هو التاسع عشر.|19
vinte|عشرون|A passagem custa vinte reais.|ثمن التذكرة عشرون ريالاً.|20`],
['cem', 'العشرات والمئات', 'بين العشرات والآحاد ضع [[e]]: [[vinte e um]]. والمئة وحدها [[cem]]، ومع غيرها [[cento e um]]. والمئات لها مؤنث: [[duzentas pessoas]].', `
vinte e um|واحد وعشرون|O mês tem vinte e um dias de aula.|في الشهر واحد وعشرون يوم دراسة.|21
trinta|ثلاثون|Abril tem trinta dias.|في أبريل ثلاثون يوماً.|30
quarenta|أربعون|Meu pai tem quarenta e cinco anos.|عمر أبي خمس وأربعون سنة.|40
cinquenta|خمسون|O livro custa cinquenta reais.|ثمن الكتاب خمسون ريالاً.|50
sessenta|ستون|Uma hora tem sessenta minutos.|في الساعة ستون دقيقة.|60
setenta|سبعون|Minha avó tem setenta anos.|عمر جدتي سبعون سنة.|70
oitenta|ثمانون|A velocidade máxima é oitenta.|السرعة القصوى ثمانون.|80
noventa|تسعون|O jogo dura noventa minutos.|تستمر المباراة تسعين دقيقة.|90
cem|مئة|Um real tem cem centavos.|في الريال مئة سنتافو.|100
cento e um|مئة وواحد|Meu quarto é o cento e um.|غرفتي رقم مئة وواحد.|101
duzentos / duzentas|مئتان|Duzentas pessoas vieram à festa.|جاء مئتا شخص إلى الحفلة.|200
trezentos / trezentas|ثلاثمئة|O aluguel subiu trezentos reais.|ارتفع الإيجار ثلاثمئة ريال.|300
quatrocentos / quatrocentas|أربعمئة|São quatrocentos quilômetros até o Rio.|المسافة إلى ريو أربعمئة كيلومتر.|400
quinhentos / quinhentas|خمسمئة|Compre quinhentos gramas de queijo.|اشترِ خمسمئة غرام جبن.|500
seiscentos / seiscentas|ستمئة|A escola tem seiscentos alunos.|في المدرسة ستمئة طالب.|600
setecentos / setecentas|سبعمئة|O livro tem setecentas páginas.|في الكتاب سبعمئة صفحة.|700
oitocentos / oitocentas|ثمانمئة|Gastei oitocentos reais.|أنفقت ثمانمئة ريال.|800
novecentos / novecentas|تسعمئة|O hotel tem novecentos quartos.|في الفندق تسعمئة غرفة.|900`],
['mil', 'الآلاف والملايين والمليارات', 'بعد [[milhão]] و[[bilhão]] ضع [[de]]: [[um milhão de pessoas]]. لكن [[mil pessoas]] بلا de. ولا تقل «um mil».', `
mil|ألف|Mil pessoas assistiram ao show.|حضر ألف شخص الحفل.|1.000
dois mil e vinte e sete|ألفان وسبعة وعشرون|Estamos em dois mil e vinte e sete.|نحن في عام ألفين وسبعة وعشرين.|2.027
dez mil|عشرة آلاف|O carro rodou dez mil quilômetros.|سارت السيارة عشرة آلاف كيلومتر.|10.000
cem mil|مئة ألف|A cidade tem cem mil habitantes.|في المدينة مئة ألف ساكن.|100.000
um milhão|مليون|Ela ganhou um milhão de reais.|ربحت مليون ريال.|1.000.000
dois milhões|مليونان|Dois milhões de turistas visitaram a praia.|زار مليونا سائح الشاطئ.|2.000.000
um bilhão|مليار|A empresa vale um bilhão de dólares.|قيمة الشركة مليار دولار.|10⁹
um trilhão|تريليون|O país gastou um trilhão de reais.|أنفق البلد تريليون ريال.|10¹²
a dezena|عشرة / مجموعة من عشرة|Recebi dezenas de mensagens.|وصلتني عشرات الرسائل.
a centena|مئة / مجموعة من مئة|Centenas de pessoas esperavam.|كان مئات الناس ينتظرون.
o milhar|الألف / مجموعة من ألف|Milhares de alunos fizeram a prova.|أدى آلاف الطلاب الامتحان.
a dúzia|دزينة|Quero uma dúzia de ovos.|أريد دزينة بيض.|🥚`],
['ord', 'الأعداد الترتيبية', 'تتبع الاسم: [[primeiro andar]] و[[primeira vez]]. وتُكتب 1º و1ª. بعد العاشر يستعمل الناس الرقم العادي غالباً.', `
primeiro / primeira|الأول / الأولى|É a minha primeira vez no Brasil.|هذه أول مرة لي في البرازيل.|1º
segundo / segunda|الثاني / الثانية|O banheiro fica no segundo andar.|الحمّام في الطابق الثاني.|2º
terceiro / terceira|الثالث / الثالثة|Vire na terceira rua.|انعطف في الشارع الثالث.|3º
quarto / quarta|الرابع / الرابعة|Ele chegou em quarto lugar.|وصل في المركز الرابع.|4º
quinto / quinta|الخامس / الخامسة|Estou no quinto semestre.|أنا في الفصل الدراسي الخامس.|5º
sexto / sexta|السادس / السادسة|Meu filho está no sexto ano.|ابني في الصف السادس.|6º
sétimo / sétima|السابع / السابعة|Moro no sétimo andar.|أسكن في الطابق السابع.|7º
oitavo / oitava|الثامن / الثامنة|Ela está no oitavo mês de gravidez.|هي في الشهر الثامن من الحمل.|8º
nono / nona|التاسع / التاسعة|Leia o nono capítulo.|اقرأ الفصل التاسع.|9º
décimo / décima|العاشر / العاشرة|Este é o décimo dia da viagem.|هذا اليوم العاشر من الرحلة.|10º
décimo primeiro / décima primeira|الحادي عشر / الحادية عشرة|O escritório é no décimo primeiro andar.|المكتب في الطابق الحادي عشر.|11º
vigésimo / vigésima|العشرون (ترتيب)|Comemoramos o vigésimo aniversário da escola.|احتفلنا بالذكرى العشرين للمدرسة.|20º
trigésimo / trigésima|الثلاثون (ترتيب)|Ele terminou em trigésimo lugar.|أنهى في المركز الثلاثين.|30º
quadragésimo / quadragésima|الأربعون (ترتيب)|Foi a quadragésima edição do festival.|كانت الدورة الأربعين للمهرجان.|40º
quinquagésimo / quinquagésima|الخمسون (ترتيب)|É o quinquagésimo jogo dele.|هذه مباراته الخمسون.|50º
centésimo / centésima|المئة (ترتيب)|Ela foi a centésima cliente.|كانت الزبونة رقم مئة.|100º
milésimo / milésima|الألف (ترتيب)|Pelé marcou o milésimo gol em mil novecentos e sessenta e nove.|سجّل بيليه هدفه الألف عام 1969.|1000º
último / última|الأخير / الأخيرة|Esta é a última pergunta.|هذا السؤال الأخير.
penúltimo / penúltima|قبل الأخير / قبل الأخيرة|Sente na penúltima fila.|اجلس في الصف قبل الأخير.`],
['frac', 'الكسور', 'اقرأ البسط رقماً عادياً والمقام ترتيباً: [[dois quintos]]. وبعد العشرة أضف [[avos]]: [[um doze avos]].', `
a metade|النصف|Coma só a metade do bolo.|كُل نصف الكعكة فقط.|1/2
meio / meia|نصف (صفة)|Quero meio quilo de arroz e meia dúzia de ovos.|أريد نصف كيلو أرز ونصف دزينة بيض.|1/2
um terço|ثلث|Um terço da turma faltou.|غاب ثلث الصف.|1/3
dois terços|ثلثان|Dois terços do planeta são cobertos de água.|ثلثا الكوكب تقريباً مغطى بالماء.|2/3
um quarto|ربع|Gasto um quarto do salário com comida.|أنفق ربع راتبي على الطعام.|1/4
três quartos|ثلاثة أرباع|O copo está com três quartos de água.|الكأس فيه ثلاثة أرباعه ماء.|3/4
um quinto|خُمس|Um quinto dos alunos fala árabe.|خُمس الطلاب يتكلم العربية.|1/5
um sexto|سُدس|Ele recebeu um sexto da herança.|نال سُدس الميراث.|1/6
um sétimo|سُبع|Um dia é um sétimo da semana.|اليوم سُبع الأسبوع.|1/7
um oitavo|ثُمن|Cortei a pizza e comi um oitavo.|قطّعت البيتزا وأكلت ثُمنها.|1/8
um nono|تُسع|Três vezes um nono é um terço.|ثلاثة أتساع تساوي ثلثاً.|1/9
um décimo|عُشر|Ele chegou um décimo de segundo antes.|وصل قبل بعُشر ثانية.|1/10
um doze avos|جزء من اثني عشر|Um mês é um doze avos do ano.|الشهر جزء من اثني عشر من السنة.|1/12
um centésimo|جزء من مئة|Um centavo é um centésimo do real.|السنتافو جزء من مئة من الريال.|1/100
um milésimo|جزء من ألف|Um grama é um milésimo do quilo.|الغرام جزء من ألف من الكيلو.|1/1000
um inteiro e meio|واحد ونصف|Um inteiro e meio é o mesmo que três meios.|واحد ونصف يساوي ثلاثة أنصاف.|1½
o numerador|البسط|O numerador fica em cima.|البسط في الأعلى.
o denominador|المقام|O denominador fica embaixo.|المقام في الأسفل.`],
['vezes', 'الأضعاف والتكرار', 'لمرات الحدوث استعمل [[vez]] وجمعها [[vezes]]: [[uma vez]]، [[duas vezes]].', `
o dobro|الضعف|Ele ganha o dobro do meu salário.|يكسب ضعف راتبي.|×2
o triplo|ثلاثة أضعاف|O preço é o triplo.|السعر ثلاثة أضعاف.|×3
o quádruplo|أربعة أضعاف|Doze é o quádruplo de três.|اثنا عشر أربعة أضعاف ثلاثة.|×4
dez vezes mais|عشرة أضعاف|Aqui é dez vezes mais caro.|هنا أغلى بعشر مرات.|×10
duplo / dupla|مزدوج / مزدوجة|Quero um café duplo.|أريد قهوة مزدوجة.|☕
uma vez|مرة واحدة|Já fui lá uma vez.|ذهبت إلى هناك مرة.|1×
duas vezes|مرتان|Tome o remédio duas vezes por dia.|خذ الدواء مرتين في اليوم.|2×
o par|الزوج (شيئان معاً)|Comprei um par de sapatos.|اشتريت زوج أحذية.|👟
ambos / ambas|كلاهما / كلتاهما|Ambos estão certos.|كلاهما على حق.
a maioria|الأغلبية|A maioria dos alunos estuda à noite.|معظم الطلاب يدرسون ليلاً.
a minoria|الأقلية|Só uma minoria votou contra.|أقلية فقط صوّتت ضد.
a parte|الجزء|Divida em três partes iguais.|قسّمه إلى ثلاثة أجزاء متساوية.
o total|المجموع الكلي|O total é de noventa reais.|المجموع تسعون ريالاً.`]
] },
{ id: 'geo', ar: 'الأشكال الهندسية والأبعاد', pt: 'Formas geométricas e dimensões', e: '📐', in: 'الأشكال المسطحة والمجسمة، وأجزاؤها، وكيف تسأل عن القياس.', g: [
['d2', 'أشكال مسطحة', 'للسؤال عن الشكل: [[Que forma é essa?]] والجواب: [[É um círculo.]]', `
o círculo|الدائرة (المساحة الداخلية)|Desenhe um círculo no papel.|ارسم دائرة على الورقة.|svg:circulo
a circunferência|محيط الدائرة (الخط)|A circunferência é a linha do círculo.|محيط الدائرة هو خطّها.|svg:circunferencia
o triângulo|المثلث|O triângulo tem três lados.|للمثلث ثلاثة أضلاع.|svg:triangulo
o quadrado|المربع|O quadrado tem quatro lados iguais.|للمربع أربعة أضلاع متساوية.|svg:quadrado
o retângulo|المستطيل|A porta tem a forma de um retângulo.|الباب على شكل مستطيل.|svg:retangulo
o losango|المعيّن|Há um losango amarelo na bandeira do Brasil.|في علم البرازيل معيّن أصفر.|svg:losango
o trapézio|شبه المنحرف|O trapézio tem dois lados paralelos.|لشبه المنحرف ضلعان متوازيان.|svg:trapezio
o paralelogramo|متوازي الأضلاع|O retângulo é um tipo de paralelogramo.|المستطيل نوع من متوازي الأضلاع.|svg:paralelogramo
o pentágono|الخماسي|O pentágono tem cinco lados.|للخماسي خمسة أضلاع.|svg:pentagono
o hexágono|السداسي|A abelha faz hexágonos.|النحلة تصنع أشكالاً سداسية.|svg:hexagono
o octógono|الثماني|A placa de pare é um octógono.|لافتة «قف» شكل ثماني.|svg:octogono
a elipse|القطع الناقص / البيضوي|A órbita da Terra é uma elipse.|مدار الأرض قطع ناقص.|svg:elipse
o semicírculo|نصف الدائرة|As cadeiras formam um semicírculo.|الكراسي تشكّل نصف دائرة.|svg:semicirculo
a estrela|النجمة|A criança desenhou uma estrela.|رسم الطفل نجمة.|svg:estrela
o polígono|المضلّع|O triângulo é o polígono mais simples.|المثلث أبسط مضلّع.`],
['d3', 'أشكال مجسّمة', 'المجسّم له حجم: [[o volume]]. والمسطّح له مساحة: [[a área]].', `
o cubo|المكعب|O dado é um cubo.|النرد مكعب.|svg:cubo
a esfera|الكرة|A bola é uma esfera.|الكرة جسم كروي.|svg:esfera
o cilindro|الأسطوانة|A lata tem a forma de um cilindro.|العلبة على شكل أسطوانة.|svg:cilindro
o cone|المخروط|O sorvete vem em um cone.|المثلجات تأتي في مخروط.|svg:cone
a pirâmide|الهرم|As pirâmides do Egito são enormes.|أهرامات مصر ضخمة.|svg:piramide
o prisma|المنشور|A luz passa pelo prisma.|يمر الضوء عبر المنشور.|svg:prisma
o paralelepípedo|متوازي المستطيلات|Uma caixa de sapatos é um paralelepípedo.|علبة الأحذية متوازي مستطيلات.|svg:paralelepipedo
o sólido geométrico|المجسّم الهندسي|A esfera é um sólido geométrico.|الكرة مجسّم هندسي.
a face|الوجه|O cubo tem seis faces.|للمكعب ستة أوجه.
a aresta|الحرف (ضلع المجسّم)|O cubo tem doze arestas.|للمكعب اثنا عشر حرفاً.`],
['lin', 'الخطوط والزوايا', 'كلمة [[reta]] تعني خطاً مستقيماً، و[[Siga reto]] تعني «امشِ على طول».', `
o ponto|النقطة|Marque um ponto no mapa.|ضع نقطة على الخريطة.|svg:ponto
a linha|الخط|Desenhe uma linha azul.|ارسم خطاً أزرق.|svg:linha
a reta|المستقيم|A reta não tem fim.|المستقيم لا نهاية له.|svg:reta
a curva|المنحنى|Cuidado com a curva na estrada.|احذر المنعطف في الطريق.|svg:curva
paralelo / paralela|متوازٍ / متوازية|As duas ruas são paralelas.|الشارعان متوازيان.|svg:paralelas
perpendicular|عمودي|A parede é perpendicular ao chão.|الجدار عمودي على الأرض.|svg:perpendicular
o ângulo|الزاوية|O ângulo mede sessenta graus.|قياس الزاوية ستون درجة.|svg:angulo
o ângulo reto|الزاوية القائمة|O ângulo reto tem noventa graus.|الزاوية القائمة تسعون درجة.|90°
o ângulo agudo|الزاوية الحادة|O ângulo agudo é menor que noventa graus.|الزاوية الحادة أصغر من تسعين درجة.|45°
o ângulo obtuso|الزاوية المنفرجة|O ângulo obtuso é maior que noventa graus.|الزاوية المنفرجة أكبر من تسعين درجة.|120°
o lado|الضلع / الجانب|Todos os lados são iguais.|كل الأضلاع متساوية.
o vértice|الرأس|O triângulo tem três vértices.|للمثلث ثلاثة رؤوس.
a diagonal|القطر (في المضلّع)|A diagonal divide o quadrado em dois triângulos.|القطر يقسم المربع إلى مثلثين.|svg:diagonal
o raio|نصف القطر|O raio é a metade do diâmetro.|نصف القطر هو نصف القطر الكامل.|svg:raio
o diâmetro|القطر (في الدائرة)|O diâmetro da roda é de um metro.|قطر العجلة متر واحد.|svg:diametro
o centro|المركز|O raio sai do centro do círculo.|نصف القطر يخرج من مركز الدائرة.`],
['dim', 'الأبعاد والقياس', 'للسؤال عن القياس: [[Quanto mede?]] أو [[Qual é a altura?]] والجواب: [[Mede dois metros.]]', `
a área|المساحة|A área da sala é de vinte metros quadrados.|مساحة الغرفة عشرون متراً مربعاً.|m²
o perímetro|المحيط|O perímetro é a soma dos lados.|المحيط مجموع الأضلاع.|svg:perimetro
o volume|الحجم|Calcule o volume da caixa.|احسب حجم الصندوق.|m³
o comprimento|الطول|O comprimento da mesa é de dois metros.|طول الطاولة متران.|↔
a largura|العرض|Qual é a largura da porta?|ما عرض الباب؟|↔
a altura|الارتفاع|A altura do prédio impressiona.|ارتفاع المبنى مدهش.|↕
a profundidade|العمق|A piscina tem três metros de profundidade.|عمق المسبح ثلاثة أمتار.|↓
a espessura|السماكة|A espessura do vidro é de um centímetro.|سماكة الزجاج سنتيمتر واحد.
a superfície|السطح|A superfície da mesa é lisa.|سطح الطاولة أملس.
a base|القاعدة|A área do triângulo é base vezes altura dividido por dois.|مساحة المثلث القاعدة في الارتفاع على اثنين.
medir|يقيس|Preciso medir a parede.|عليّ أن أقيس الجدار.|📏
a régua|المسطرة|Use a régua para fazer a linha.|استعمل المسطرة لرسم الخط.|📏
o compasso|الفرجار|Faça o círculo com o compasso.|ارسم الدائرة بالفرجار.
o transferidor|المنقلة|O transferidor mede ângulos.|المنقلة تقيس الزوايا.|📐`]
] },
{ id: 'hora', ar: 'الوقت والساعة والتواريخ', pt: 'Horas e datas', e: '⏰', in: 'اسأل عن الوقت وقله بطريقتين: الرسمية (24 ساعة) وكلام الناس. واختر أي وقت أو تاريخ ليقرأه لك الموقع.', tool: 'hora', g: [
['perg', 'السؤال عن الوقت', 'السؤال دائماً بالجمع: [[Que horas são?]]. والجواب بالجمع [[São duas horas]] إلا مع 1 والظهر ومنتصف الليل: [[É uma hora]].', `
Que horas são?|كم الساعة؟|Com licença, que horas são?|عفواً، كم الساعة؟|🕒
Você tem horas?|هل معك الوقت؟ (عامية)|Oi, você tem horas, por favor?|مرحباً، هل معك الوقت من فضلك؟|⌚
A que horas?|في أي ساعة؟|A que horas começa a aula?|في أي ساعة يبدأ الدرس؟
Quanto tempo?|كم من الوقت؟|Quanto tempo demora a viagem?|كم تستغرق الرحلة؟|⏳
São três horas.|الساعة الثالثة.|São três horas da tarde.|الساعة الثالثة بعد الظهر.|03:00
É uma hora.|الساعة الواحدة.|É uma hora, vamos almoçar.|الساعة الواحدة، هيا نتغدى.|01:00
às oito horas|في الساعة الثامنة|A reunião é às oito horas.|الاجتماع في الساعة الثامنة.|08:00
à uma hora|في الساعة الواحدة|O almoço é à uma hora.|الغداء في الساعة الواحدة.|01:00
das nove às cinco|من التاسعة إلى الخامسة|Trabalho das nove às cinco.|أعمل من التاسعة إلى الخامسة.|9–17
em ponto|بالضبط|Chegue às dez em ponto.|احضر في العاشرة تماماً.|10:00
por volta das seis|حوالي السادسة|Eu chego por volta das seis.|أصل حوالي السادسة.|≈ 6`],
['ler', 'قراءة الساعة: رسمي وعامي', 'بعد النصف يعدّ الناس إلى الساعة التالية: [[quinze para as três]] هي 2:45. والرسمي: [[duas e quarenta e cinco]].', `
meio-dia|الثانية عشرة ظهراً|Almoço ao meio-dia.|أتغدى عند الظهر.|12:00
meia-noite|منتصف الليل|O metrô fecha à meia-noite.|يغلق المترو عند منتصف الليل.|00:00
meio-dia e meia|الثانية عشرة والنصف ظهراً|A loja fecha ao meio-dia e meia.|يغلق المحل في الثانية عشرة والنصف.|12:30
duas e dez|الثانية وعشر دقائق|São duas e dez agora.|الساعة الآن الثانية وعشر دقائق.|02:10
três e quinze|الثالثة والربع|O trem sai às três e quinze.|يغادر القطار في الثالثة والربع.|03:15
quatro e vinte|الرابعة والثلث|A aula termina às quatro e vinte.|ينتهي الدرس في الرابعة والثلث.|04:20
sete e meia|السابعة والنصف|Acordo às sete e meia.|أستيقظ في السابعة والنصف.|07:30
vinte para as seis|السادسة إلا ثلثاً|São vinte para as seis.|الساعة السادسة إلا ثلثاً.|05:40
quinze para as três|الثالثة إلا ربعاً|A consulta é às quinze para as três.|الموعد في الثالثة إلا ربعاً.|02:45
dez para a uma|الواحدة إلا عشراً|Cheguei às dez para a uma.|وصلت في الواحدة إلا عشراً.|12:50
cinco para o meio-dia|الثانية عشرة ظهراً إلا خمساً|São cinco para o meio-dia.|الساعة الثانية عشرة ظهراً إلا خمس دقائق.|11:55
quatorze horas|الثانية بعد الظهر (رسمي)|O voo parte às quatorze horas.|تغادر الرحلة في الساعة 14.|14:00
dezoito horas e trinta minutos|السادسة والنصف مساءً (رسمي)|A cerimônia começa às dezoito horas e trinta minutos.|يبدأ الحفل الرسمي في السادسة والنصف مساءً.|18:30
vinte e duas horas|العاشرة ليلاً (رسمي)|Silêncio após as vinte e duas horas.|الهدوء بعد العاشرة ليلاً.|22:00
o relógio|الساعة (الآلة)|O relógio está atrasado.|الساعة متأخرة.|🕰️
o ponteiro|عقرب الساعة|O ponteiro grande mostra os minutos.|العقرب الكبير يبيّن الدقائق.
adiantado / adiantada|متقدّم / متقدّمة (عن الوقت)|Meu relógio está cinco minutos adiantado.|ساعتي متقدمة خمس دقائق.
atrasado / atrasada|متأخر / متأخرة|Desculpe, estou atrasado.|آسف، أنا متأخر.`],
['dia', 'أجزاء اليوم', 'مع الساعة استعمل [[da]]: [[oito da manhã]]. وللفترة العامة: [[de manhã]] و[[à tarde]] و[[à noite]].', `
a madrugada|ما بعد منتصف الليل حتى الفجر|Ele chegou às três da madrugada.|وصل في الثالثة فجراً.|🌌
o amanhecer|الفجر / شروق النهار|O amanhecer na praia é lindo.|طلوع النهار على الشاطئ جميل.|🌅
a manhã|الصباح|Estudo às oito da manhã.|أدرس في الثامنة صباحاً.|☀️
a tarde|بعد الظهر|Trabalho até as cinco da tarde.|أعمل حتى الخامسة عصراً.|🌤️
o pôr do sol|غروب الشمس|Vimos o pôr do sol juntos.|شاهدنا الغروب معاً.|🌇
a noite|الليل / المساء|Ela estuda à noite.|تدرس في المساء.|🌙
hoje|اليوم|Hoje eu tenho aula.|عندي درس اليوم.
ontem|أمس|Ontem choveu muito.|أمطرت كثيراً أمس.
anteontem|أول أمس|Anteontem foi feriado.|أول أمس كان عطلة.
amanhã|غداً|Amanhã eu te ligo.|سأتصل بك غداً.
depois de amanhã|بعد غد|A prova é depois de amanhã.|الامتحان بعد غد.
o segundo|الثانية|Espere um segundo.|انتظر ثانية.|⏱️
o minuto|الدقيقة|Faltam dois minutos.|بقيت دقيقتان.|⏱️
a hora|الساعة (60 دقيقة)|A viagem dura uma hora.|تستغرق الرحلة ساعة.|⏰`],
['sem', 'أيام الأسبوع', 'الأيام بحرف صغير، وفي الكلام تسقط كلمة feira: [[Te vejo na sexta]]. للعادة استعمل [[às segundas]].', `
a segunda-feira|الإثنين|As aulas começam na segunda-feira.|تبدأ الدروس يوم الإثنين.
a terça-feira|الثلاثاء|Tenho natação na terça-feira.|عندي سباحة يوم الثلاثاء.
a quarta-feira|الأربعاء|Quarta-feira é dia de futebol.|الأربعاء يوم كرة القدم.
a quinta-feira|الخميس|A reunião ficou para quinta-feira.|تأجل الاجتماع إلى الخميس.
a sexta-feira|الجمعة|Na sexta-feira saímos mais cedo.|يوم الجمعة نخرج أبكر.
o sábado|السبت|No sábado eu durmo até tarde.|يوم السبت أنام حتى وقت متأخر.
o domingo|الأحد|Domingo é dia de família.|الأحد يوم العائلة.
o fim de semana|نهاية الأسبوع|O que você faz no fim de semana?|ماذا تفعل في نهاية الأسبوع؟
o dia útil|يوم العمل|A entrega leva três dias úteis.|يستغرق التوصيل ثلاثة أيام عمل.
o feriado|يوم العطلة الرسمية|Sete de setembro é feriado nacional.|السابع من سبتمبر عطلة وطنية.
a semana que vem|الأسبوع القادم|Viajo na semana que vem.|أسافر الأسبوع القادم.
a semana passada|الأسبوع الماضي|Na semana passada eu estava doente.|كنت مريضاً الأسبوع الماضي.`],
['mes', 'الأشهر', 'الأشهر كلها مذكرة وبحرف صغير، ومعها [[em]]: [[em janeiro]].', `
janeiro|يناير / كانون الثاني|Janeiro é verão no Brasil.|يناير صيف في البرازيل.|1
fevereiro|فبراير / شباط|O Carnaval costuma ser em fevereiro.|الكرنفال غالباً في فبراير.|2
março|مارس / آذار|As chuvas de março são famosas.|أمطار مارس مشهورة.|3
abril|أبريل / نيسان|Meu aniversário é em abril.|عيد ميلادي في أبريل.|4
maio|مايو / أيار|O Dia das Mães é em maio.|عيد الأم في مايو.|5
junho|يونيو / حزيران|As festas juninas são em junho.|احتفالات «جونينا» في يونيو.|6
julho|يوليو / تموز|As férias de julho são curtas.|عطلة يوليو قصيرة.|7
agosto|أغسطس / آب|O Dia dos Pais é em agosto.|عيد الأب في أغسطس.|8
setembro|سبتمبر / أيلول|A primavera começa em setembro.|يبدأ الربيع في سبتمبر.|9
outubro|أكتوبر / تشرين الأول|O Dia das Crianças é em outubro.|عيد الطفل في أكتوبر.|10
novembro|نوفمبر / تشرين الثاني|Em novembro começam as provas finais.|تبدأ الامتحانات النهائية في نوفمبر.|11
dezembro|ديسمبر / كانون الأول|Em dezembro as escolas param.|تتوقف المدارس في ديسمبر.|12`],
['per', 'الفصول والفترات الزمنية', 'فصول البرازيل عكس فصولنا: الصيف من ديسمبر إلى مارس.', `
a primavera|الربيع|Na primavera há muitas flores.|في الربيع أزهار كثيرة.|🌸
o verão|الصيف|No verão vamos à praia.|في الصيف نذهب إلى الشاطئ.|☀️
o outono|الخريف|As folhas caem no outono.|تسقط الأوراق في الخريف.|🍂
o inverno|الشتاء|O inverno no sul é frio.|الشتاء في الجنوب بارد.|❄️
a estação|الفصل (من السنة)|Qual é a sua estação favorita?|ما فصلك المفضل؟
a quinzena|أسبوعان (15 يوماً)|Pago o curso por quinzena.|أدفع ثمن الدورة كل أسبوعين.
o bimestre|فترة شهرين|As notas saem a cada bimestre.|تصدر العلامات كل شهرين.
o trimestre|فترة ثلاثة أشهر|As vendas subiram neste trimestre.|ارتفعت المبيعات في هذا الربع.
o semestre|فترة ستة أشهر / الفصل الدراسي|O semestre termina em julho.|ينتهي الفصل الدراسي في يوليو.
o ano|السنة|O ano tem quatro estações.|في السنة أربعة فصول.|📅
o ano bissexto|السنة الكبيسة|O ano bissexto tem trezentos e sessenta e seis dias.|في السنة الكبيسة 366 يوماً.|366
a década|العقد (10 سنوات)|Essa música é da década de oitenta.|هذه الأغنية من الثمانينيات.|10
o século|القرن|Vivemos no século vinte e um.|نعيش في القرن الحادي والعشرين.|100
o milênio|الألفية|O novo milênio começou em dois mil e um.|بدأت الألفية الجديدة عام 2001.|1000
antes de Cristo|قبل الميلاد|A cidade nasceu no século terceiro antes de Cristo.|نشأت المدينة في القرن الثالث قبل الميلاد.|a.C.
depois de Cristo|بعد الميلاد|Isso foi no ano cem depois de Cristo.|كان ذلك عام مئة بعد الميلاد.|d.C.`],
['data', 'قراءة التواريخ', 'الترتيب: اليوم ثم الشهر ثم السنة، وبينها [[de]]. اليوم الأول ترتيبي: [[primeiro de maio]]، والباقي أرقام عادية.', `
Que dia é hoje?|ما تاريخ اليوم؟|Que dia é hoje? É dia dez.|ما تاريخ اليوم؟ اليوم العاشر.|📅
Hoje é dia quinze.|اليوم الخامس عشر.|Hoje é dia quinze, sexta-feira.|اليوم الجمعة الخامس عشر.|15
primeiro de maio|الأول من مايو|Primeiro de maio é o Dia do Trabalho.|الأول من مايو عيد العمال.|01/05
sete de setembro de mil oitocentos e vinte e dois|السابع من سبتمبر 1822|O Brasil ficou independente em sete de setembro de mil oitocentos e vinte e dois.|استقلت البرازيل في السابع من سبتمبر 1822.|07/09/1822
vinte e cinco de dezembro|الخامس والعشرون من ديسمبر|O Natal é em vinte e cinco de dezembro.|عيد الميلاد في الخامس والعشرين من ديسمبر.|25/12
em dois mil e dez|في عام 2010|Eu nasci em dois mil e dez.|وُلدت في عام 2010.|2010
a data de nascimento|تاريخ الميلاد|Qual é a sua data de nascimento?|ما تاريخ ميلادك؟|🎂
Quando é o seu aniversário?|متى عيد ميلادك؟|Quando é o seu aniversário? É em três de março.|متى عيد ميلادك؟ في الثالث من مارس.|🎂
o prazo|الموعد النهائي|O prazo termina no dia trinta.|ينتهي الموعد يوم الثلاثين.
o calendário|التقويم|Marque a data no calendário.|سجّل التاريخ على التقويم.|🗓️
a véspera|اليوم الذي يسبق المناسبة|Na véspera da prova, durma cedo.|عشية الامتحان، نم مبكراً.
daqui a dois dias|بعد يومين|O resultado sai daqui a dois dias.|تظهر النتيجة بعد يومين.
há uma semana|منذ أسبوع|Cheguei há uma semana.|وصلت منذ أسبوع.`]
] }
];
