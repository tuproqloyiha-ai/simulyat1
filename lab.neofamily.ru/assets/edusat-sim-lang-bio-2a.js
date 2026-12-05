(function () {
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  var DICT = {
    // enzyme
    'Добавляйте <b>субстрат</b>, <b>кофермент</b> и <b>ингибитор</b> и смотрите, как работает фермент.':
      '<b>Substrat</b>, <b>koferment</b> va <b>ingibitor</b> qoʻshing va ferment qanday ishlashini kuzating.',
    'продукта: <b id="prodNum">0</b> · ингибитора: <b id="inhNum">0</b>':
      'mahsulot: <b id="prodNum">0</b> · ingibitor: <b id="inhNum">0</b>',
    'молекул фермента: <b class="ok">1</b> — не расходуется':
      'ferment molekulalari: <b class="ok">1</b> — sarflanmaydi',
    'Логотип: фермент и субстрат': 'Belgi: ferment va substrat',
    'Учебная сцена: фермент в растворе': 'Oʻquv sahnasi: eritmadagi ferment',
    'Фермент с активным центром и молекулы в растворе': 'Faol markazli ferment va eritmadagi molekulalar',
    'Перед вами молекула фермента — белок с углублением, активным центром. Он свободен. Добавьте субстрат и наблюдайте, как молекулы находят активный центр и что происходит дальше.':
      'Oldingizda ferment molekulasi — chuqurcha shaklidagi faol markazga ega oqsil. U boʻsh. Substrat qoʻshing va molekulalar faol markazni qanday topishini hamda keyin nima sodir boʻlishini kuzating.',
    'Фермент без кофермента (апофермент)': 'Kofermentsiz ferment (apoferment)',
    'У этого фермента активный центр не достроен: без кофермента его форма не соответствует субстрату. Добавьте кофермент — или сначала субстрат, чтобы убедиться, что без кофермента реакция не идёт.':
      'Bu fermentning faol markazi toʻliq shakllanmagan: kofermentsiz uning shakli substratga mos kelmaydi. Koferment qoʻshing — yoki kofermentsiz reaksiya ketmasligiga ishonch hosil qilish uchun avval substrat qoʻshib koʻring.',
    'Субстрат движется хаотично': 'Substrat tartibsiz harakatlanmoqda',
    'Молекулы в растворе движутся беспорядочно и сталкиваются с ферментом с разных сторон. Связывание произойдёт только тогда, когда субстрат попадёт в активный центр — участок, подходящий ему по форме и заряду.':
      'Eritmadagi molekulalar betartib harakatlanadi va ferment bilan turli tomondan toʻqnashadi. Bogʻlanish faqat substrat oʻziga shakl va zaryad jihatidan mos keladigan qism — faol markazga tushgandagina sodir boʻladi.',
    'Комплекс': 'Kompleks',
    'Фермент-субстратный комплекс': 'Ferment-substrat kompleksi',
    'Субстрат вошёл в активный центр. Фермент слегка меняет конформацию и плотнее охватывает субстрат (индуцированное соответствие). Связи в молекуле субстрата напрягаются — так фермент снижает энергию активации реакции.':
      'Substrat faol markazga kirdi. Ferment konformatsiyasini biroz oʻzgartirib, substratni zichroq qamrab oladi (induksiyalangan moslik). Substrat molekulasidagi bogʻlar taranglashadi — ferment reaksiyaning faollashish energiyasini shu tariqa pasaytiradi.',
    'Субстрат превратился в продукты': 'Substrat mahsulotlarga aylandi',
    'Продукты уже не соответствуют активному центру по форме и покидают его. Фермент возвращает исходную конформацию: он не израсходовался и готов связать следующий субстрат. Одна молекула фермента проводит реакцию много раз подряд.':
      'Mahsulotlar endi shakl jihatidan faol markazga mos kelmaydi va uni tark etadi. Ferment dastlabki konformatsiyasiga qaytadi: u sarflanmadi va keyingi substratni bogʻlashga tayyor. Bitta ferment molekulasi reaksiyani ketma-ket koʻp marta amalga oshiradi.',
    'Ингибитор убран': 'Ingibitor olib tashlandi',
    'Ингибитор выведен из раствора. Активный центр снова свободен, и субстрат может его занять — реакция возобновляется.':
      'Ingibitor eritmadan chiqarildi. Faol markaz yana boʻsh, substrat uni egallashi mumkin — reaksiya qayta tiklanadi.',
    'Ингибитор похож на субстрат': 'Ingibitor substratga oʻxshaydi',
    'Молекула ингибитора по форме напоминает субстрат, поэтому тоже может войти в активный центр. Но превратить её в продукт фермент не может.':
      'Ingibitor molekulasi shakli jihatidan substratni eslatadi, shuning uchun u ham faol markazga kira oladi. Ammo ferment uni mahsulotga aylantira olmaydi.',
    'Блок': 'Blok',
    'Активный центр занят ингибитором': 'Faol markaz ingibitor bilan band',
    'Ингибитор занял активный центр и не превращается в продукт. Пока он связан, субстрат не может войти — реакция не идёт. Это конкурентное ингибирование: субстрат и ингибитор конкурируют за один и тот же активный центр.':
      'Ingibitor faol markazni egallab oldi va mahsulotga aylanmaydi. U bogʻlanib turar ekan, substrat kira olmaydi — reaksiya ketmaydi. Bu raqobatli ingibirlanish: substrat va ingibitor bitta faol markaz uchun raqobatlashadi.',
    'Субстрат отскакивает': 'Substrat qaytib ketmoqda',
    'Субстрат столкнулся с ферментом, но активный центр занят ингибитором, и связывание невозможно. Связь конкурентного ингибитора обратима: дождитесь, пока он отсоединится.':
      'Substrat ferment bilan toʻqnashdi, ammo faol markaz ingibitor bilan band boʻlgani uchun bogʻlanish mumkin emas. Raqobatli ingibitor bogʻlanishi qaytar: uning ajralishini kuting.',
    'Свободен': 'Boʻsh',
    'Ингибитор отсоединился': 'Ingibitor ajraldi',
    'Связь конкурентного ингибитора с ферментом обратима. Активный центр снова свободен — его займёт тот, кто доберётся первым: субстрат или другой ингибитор из раствора. Чем больше субстрата по сравнению с ингибитором, тем чаще активный центр достаётся субстрату.':
      'Raqobatli ingibitorning ferment bilan bogʻlanishi qaytar. Faol markaz yana boʻsh — uni birinchi yetib kelgan molekula egallaydi: substrat yoki eritmadagi boshqa ingibitor. Ingibitorga nisbatan substrat qancha koʻp boʻlsa, faol markaz shuncha koʻp substratga tegadi.',
    'Кофермент — небелковый помощник': 'Koferment — oqsil boʻlmagan yordamchi',
    'Кофермент — небольшая небелковая молекула (часто производное витамина). Он встраивается в активный центр и достраивает его форму.':
      'Koferment — kichik oqsil boʻlmagan molekula (koʻpincha vitamin hosilasi). U faol markazga joylashib, uning shaklini toʻldiradi.',
    'Активный центр достроен': 'Faol markaz toʻldirildi',
    'Кофермент занял своё место и сформировал «дно» активного центра. Теперь форма центра соответствует субстрату. Белковая часть (апофермент) + кофермент = активный фермент (холофермент). Добавьте субстрат.':
      'Koferment oʻz oʻrnini egalladi va faol markazning «tubini» shakllantirdi. Endi markaz shakli substratga mos keladi. Oqsil qism (apoferment) + koferment = faol ferment (xoloferment). Substrat qoʻshing.',
    'Место кофермента уже занято': 'Koferment oʻrni allaqachon band',
    'В активном центре есть только одно место для кофермента. Лишние молекулы кофермента плавают в растворе и в реакции не участвуют.':
      'Faol markazda koferment uchun faqat bitta joy bor. Ortiqcha koferment molekulalari eritmada suzib yuradi va reaksiyada qatnashmaydi.',
    'Нет реакции': 'Reaksiya yoʻq',
    'Субстрат не удержался': 'Substrat ushlanib qolmadi',
    'Без кофермента активный центр слишком широкий и не соответствует субстрату по форме — субстрат не закрепляется и выходит обратно в раствор. Добавьте кофермент.':
      'Kofermentsiz faol markaz juda keng boʻlib, shakl jihatidan substratga mos kelmaydi — substrat mahkamlanmaydi va eritmaga qaytib chiqadi. Koferment qoʻshing.',
    'Нет связывания': 'Bogʻlanish yoʻq',
    'Ингибитор не удержался': 'Ingibitor ushlanib qolmadi',
    'Конкурентный ингибитор похож на субстрат и тоже нуждается в правильно сформированном активном центре. Без кофермента он не закрепляется.':
      'Raqobatli ingibitor substratga oʻxshaydi va unga ham toʻgʻri shakllangan faol markaz kerak. Kofermentsiz u mahkamlanmaydi.',
    'Продукт не связывается': 'Mahsulot bogʻlanmaydi',
    'Молекулы продукта по форме уже не подходят к активному центру, поэтому они отскакивают, а фермент снова связывает только субстрат.':
      'Mahsulot molekulalari shakl jihatidan endi faol markazga mos kelmaydi, shuning uchun ular qaytib ketadi, ferment esa yana faqat substratni bogʻlaydi.',
    '<i class="dot inh"></i>Убрать ингибитор <span class="kbd">I</span>':
      '<i class="dot inh"></i>Ingibitorni olib tashlash <span class="kbd">I</span>',
    'Убрать ингибитор': 'Ingibitorni olib tashlash',
    'Ингибитор убран из раствора.': 'Ingibitor eritmadan olib tashlandi.',
    'Субстрата уже достаточно — дождитесь, пока фермент его переработает.':
      'Substrat allaqachon yetarli — ferment uni qayta ishlashini kuting.',
    'Ингибитора в растворе уже много. Дождитесь, пока он отсоединится.':
      'Eritmada ingibitor allaqachon koʻp. Uning ajralishini kuting.',
    'Кофермента в растворе достаточно: место в активном центре только одно.':
      'Eritmada koferment yetarli: faol markazda faqat bitta joy bor.',
    'Кофермент встроился в активный центр — форма центра теперь подходит субстрату.':
      'Koferment faol markazga joylashdi — markaz shakli endi substratga mos.',
    'фермент-субстратный комплекс': 'ferment-substrat kompleksi',
    'активный центр занят ингибитором': 'faol markaz ingibitor bilan band',
    'фермент вернул исходную форму': 'ferment dastlabki shaklini qaytardi',
    'фермент + кофермент (холофермент)': 'ferment + koferment (xoloferment)',
    'апофермент (без кофермента)': 'apoferment (kofermentsiz)',
    'активный центр занят': 'faol markaz band',
    'активный центр': 'faol markaz',
    'занят': 'band',
    'Этому ферменту кофермент не нужен. Переключите тип фермента на «нужен кофермент».':
      'Bu fermentga koferment kerak emas. Ferment turini «koferment kerak» rejimiga oʻtkazing.',
    'Теперь фермент без кофермента: его активный центр не достроен.':
      'Endi ferment kofermentsiz: uning faol markazi toʻliq shakllanmagan.',
    'Теперь фермент активен сам: активный центр готов к связыванию субстрата.':
      'Endi ferment oʻzi faol: faol markaz substratni bogʻlashga tayyor.',
    'Этому ферменту кофермент не нужен. Переключите тип фермента вверху на «нужен кофермент».':
      'Bu fermentga koferment kerak emas. Yuqorida ferment turini «koferment kerak» rejimiga oʻtkazing.',

    // enzyme-rate
    'Меняйте <b>субстрат</b>, <b>фермент</b>, <b>температуру</b> и <b>pH</b> — и смотрите, как меняется скорость реакции.':
      '<b>Substrat</b>, <b>ferment</b>, <b>harorat</b> va <b>pH</b> ni oʻzgartiring va reaksiya tezligi qanday oʻzgarishini kuzating.',
    'Каталаза': 'Katalaza',
    '· печень': '· jigar',
    'Трипсин': 'Tripsin',
    '· тонкая кишка': '· ingichka ichak',
    'Пепсин': 'Pepsin',
    '· желудок': '· oshqozon',
    'Логотип: фермент, в активном центре — субстрат': 'Belgi: ferment, faol markazda — substrat',
    'Учебная сцена: молекулы фермента превращают субстрат в продукты': 'Oʻquv sahnasi: ferment molekulalari substratni mahsulotlarga aylantirmoqda',
    'Пепсин — фермент желудочного сока, расщепляет белки': 'Pepsin — meʼda shirasi fermenti, oqsillarni parchalaydi',
    'Каталаза — фермент клеток (больше всего её в печени), разлагает пероксид водорода': 'Katalaza — hujayra fermenti (eng koʻpi jigarda), vodorod peroksidni parchalaydi',
    'Трипсин — фермент сока поджелудочной железы, расщепляет белки в тонкой кишке': 'Tripsin — meʼda osti bezi shirasi fermenti, ingichka ichakda oqsillarni parchalaydi',
    'Молекулы фермента: субстрат попадает в активный центр и превращается в продукты': 'Ferment molekulalari: substrat faol markazga tushadi va mahsulotlarga aylanadi',
    'Заменить денатурированные молекулы фермента новыми': 'Denaturatsiyalangan ferment molekulalarini yangilari bilan almashtirish',
    'Концентрация субстрата, условные единицы': 'Substrat konsentratsiyasi, shartli birliklar',
    'Концентрация фермента, условные единицы': 'Ferment konsentratsiyasi, shartli birliklar',
    'pH среды': 'Muhit pH koʻrsatkichi',
    'около 7': 'taxminan 7',
    'Нет фермента — реакция не идёт': 'Ferment yoʻq — reaksiya ketmaydi',
    'Нет фермента': 'Ferment yoʻq',
    'Фермент денатурирован — реакция остановилась': 'Ferment denaturatsiyalandi — reaksiya toʻxtadi',
    'Фермент денатурирован': 'Ferment denaturatsiyalandi',
    'Высокая температура — денатурация фермента': 'Yuqori harorat — ferment denaturatsiyasi',
    'Денатурация фермента': 'Ferment denaturatsiyasi',
    'Денатурация необратима: охлаждение не помогло': 'Denaturatsiya qaytmas: sovitish yordam bermadi',
    'Денатурация необратима': 'Denaturatsiya qaytmas',
    'Нет субстрата — реакция не идёт': 'Substrat yoʻq — reaksiya ketmaydi',
    'Нет субстрата': 'Substrat yoʻq',
    'pH не подходит — активный центр изменил форму': 'pH mos kelmaydi — faol markaz shaklini oʻzgartirdi',
    'pH не подходит ферменту': 'pH fermentga mos kelmaydi',
    'Холодно — молекулы движутся медленно': 'Sovuq — molekulalar sekin harakatlanmoqda',
    'Холодно — всё медленно': 'Sovuq — hamma narsa sekin',
    'pH далёк от оптимума — фермент работает хуже': 'pH optimumdan uzoq — ferment yomonroq ishlamoqda',
    'pH не оптимален': 'pH optimal emas',
    'Мало субстрата — ферменты простаивают': 'Substrat kam — fermentlar boʻsh turibdi',
    'Мало субстрата': 'Substrat kam',
    'Все активные центры заняты — насыщение': 'Barcha faol markazlar band — toʻyinish',
    'Насыщение субстратом': 'Substrat bilan toʻyinish',
    'Субстрат превращается в продукты': 'Substrat mahsulotlarga aylanmoqda',
    'Идёт реакция': 'Reaksiya ketmoqda',
    'денатурированный фермент': 'denaturatsiyalangan ferment',
    'плато': 'plato',
    'Пепсин работает в желудке, где среда кислая (pH 1,5–2). Здесь он расщепляет белки.':
      'Pepsin oshqozonda, kislotali muhitda (pH 1,5–2) ishlaydi. Bu yerda u oqsillarni parchalaydi.',
    'Пепсин — фермент кислой среды. В двенадцатиперстной кишке среда слабощелочная, и пепсин там не работает.':
      'Pepsin — kislotali muhit fermenti. Oʻn ikki barmoqli ichakda muhit kuchsiz ishqoriy boʻladi va pepsin u yerda ishlamaydi.',
    'Каталаза работает внутри клеток, где среда близка к нейтральной (pH около 7); особенно много её в печени. Она разлагает пероксид водорода — ядовитый продукт обмена — на воду и кислород.':
      'Katalaza hujayralar ichida, muhit neytralga yaqin (pH taxminan 7) joyda ishlaydi; ayniqsa jigarda koʻp. U moddalar almashinuvining zaharli mahsuloti — vodorod peroksidni suv va kislorodga parchalaydi.',
    'Каталаза — фермент нейтральной среды клетки. В кислой или щелочной среде её активный центр меняет форму, и она перестаёт работать.':
      'Katalaza — hujayraning neytral muhit fermenti. Kislotali yoki ishqoriy muhitda uning faol markazi shaklini oʻzgartiradi va u ishlashdan toʻxtaydi.',
    'Трипсин работает в тонкой кишке, где среда слабощелочная (pH около 8). Он расщепляет белки.':
      'Tripsin ingichka ichakda, muhit kuchsiz ishqoriy (pH taxminan 8) joyda ishlaydi. U oqsillarni parchalaydi.',
    'Трипсин — фермент слабощелочной среды тонкой кишки. В кислой среде желудка он не работает.':
      'Tripsin — ingichka ichakning kuchsiz ishqoriy muhit fermenti. Oshqozonning kislotali muhitida u ishlamaydi.',
    'Без фермента реакция идёт так медленно, что продукты почти не образуются. Скорость пропорциональна концентрации фермента.':
      'Fermentsiz reaksiya shu qadar sekin ketadiki, mahsulotlar deyarli hosil boʻlmaydi. Tezlik ferment konsentratsiyasiga proporsional.',
    'Денатурация': 'Denaturatsiya',
    'Выше оптимума разрушаются связи, которые держат пространственную структуру белка: молекула разворачивается, активный центр теряет форму, и субстрат больше не связывается. Скорость резко падает.':
      'Optimumdan yuqori haroratda oqsilning fazoviy strukturasini ushlab turuvchi bogʻlar buziladi: molekula yoyilib ketadi, faol markaz shaklini yoʻqotadi va substrat endi bogʻlanmaydi. Tezlik keskin pasayadi.',
    'После охлаждения структура фермента не восстановилась: развернувшиеся молекулы не работают. Низкая температура лишь замедляет фермент, а высокая разрушает его. Нажмите «Новый фермент».':
      'Sovitilgandan keyin ferment strukturasi tiklanmadi: yoyilgan molekulalar ishlamaydi. Past harorat fermentni faqat sekinlashtiradi, yuqorisi esa uni buzadi. «Yangi ferment» tugmasini bosing.',
    'Ферменту нечего превращать — реакция не идёт.': 'Fermentda aylantiradigan narsa yoʻq — reaksiya ketmaydi.',
    'Молекулы субстрата редко попадают в активные центры, и ферменты простаивают. Чем больше субстрата, тем выше скорость.':
      'Substrat molekulalari faol markazlarga kamdan-kam tushadi va fermentlar boʻsh turib qoladi. Substrat qancha koʻp boʻlsa, tezlik shuncha yuqori.',
    'Скорость растёт всё медленнее': 'Tezlik tobora sekinroq oʻsmoqda',
    'Больше субстрата — выше скорость, но прибавка всё меньше: всё больше активных центров уже заняты.':
      'Substrat koʻproq — tezlik yuqoriroq, ammo oʻsish tobora kamayadi: tobora koʻproq faol markazlar allaqachon band.',
    'Насыщение — плато': 'Toʻyinish — plato',
    'Почти все активные центры заняты: каждый фермент работает без перерыва. Субстрата больше, а скорость почти не растёт — график выходит на плато. Ускорить реакцию можно, добавив фермент.':
      'Deyarli barcha faol markazlar band: har bir ferment tanaffussiz ishlayapti. Substrat koʻpaymoqda, ammo tezlik deyarli oʻsmayapti — grafik platoga chiqmoqda. Reaksiyani ferment qoʻshish orqali tezlashtirish mumkin.',
    'Скорость пропорциональна количеству фермента': 'Tezlik ferment miqdoriga proporsional',
    'Каждая молекула фермента работает с одной и той же скоростью. Вдвое больше фермента — вдвое выше скорость, если субстрата хватает. График — прямая.':
      'Har bir ferment molekulasi bir xil tezlikda ishlaydi. Substrat yetarli boʻlsa, ferment ikki barobar koʻp — tezlik ham ikki barobar yuqori. Grafik — toʻgʻri chiziq.',
    'Низкая температура': 'Past harorat',
    'Молекулы движутся медленно и реже сталкиваются, превращение в активном центре идёт медленнее. Фермент не разрушен: при нагревании его активность восстановится.':
      'Molekulalar sekin harakatlanadi va kamroq toʻqnashadi, faol markazdagi oʻzgarish sekinroq boradi. Ferment buzilmagan: qizdirilganda uning faolligi tiklanadi.',
    'Оптимальная температура': 'Optimal harorat',
    'Ферменты человека быстрее всего работают при 37–40 °C. До оптимума нагрев на 10 °C ускоряет реакцию примерно вдвое, выше — фермент начинает денатурировать.':
      'Odam fermentlari eng tez 37–40 °C da ishlaydi. Optimumgacha 10 °C ga qizdirish reaksiyani taxminan ikki barobar tezlashtiradi, undan yuqorida esa ferment denaturatsiyalana boshlaydi.',
    'Оптимум pH': 'pH optimumi',
    'pH не подходит': 'pH mos kelmaydi',
    'При другом pH меняются заряды групп в активном центре и его форма: у части молекул (а вдали от оптимума — у всех) субстрат не помещается и выходит из активного центра неизменённым.':
      'Boshqa pH da faol markazdagi guruhlarning zaryadlari va uning shakli oʻzgaradi: molekulalarning bir qismida (optimumdan uzoqda esa — barchasida) substrat sigʻmaydi va faol markazdan oʻzgarmagan holda chiqib ketadi.',
    'Фермент — биологический катализатор': 'Ferment — biologik katalizator',
    'Субстрат попадает в активный центр, превращается в продукты, и фермент сразу готов к следующей молекуле. Меняйте условия и смотрите, как меняется скорость.':
      'Substrat faol markazga tushadi, mahsulotlarga aylanadi va ferment darhol keyingi molekulaga tayyor boʻladi. Sharoitlarni oʻzgartiring va tezlik qanday oʻzgarishini kuzating.',

    // fermentation
    'Меняйте <b>концентрацию глюкозы</b> и <b>интенсивность брожения</b> и смотрите, как меняется <b>скорость образования АТФ</b>.':
      '<b>Glyukoza konsentratsiyasi</b> va <b>bijgʻish intensivligini</b> oʻzgartiring hamda <b>ATF hosil boʻlish tezligi</b> qanday oʻzgarishini kuzating.',
    'Логотип: НАД⁺ и НАД·Н идут по кругу, в центре — АТФ': 'Belgi: NAD⁺ va NAD·H doira boʻylab aylanmoqda, markazda — ATF',
    'Учебная сцена: гликолиз, брожение и образование АТФ без кислорода': 'Oʻquv sahnasi: glikoliz, bijgʻish va kislorodsiz ATF hosil boʻlishi',
    'Вид брожения': 'Bijgʻish turi',
    'ПВК + НАД·Н → лактат + НАД⁺': 'PUK + NAD·H → laktat + NAD⁺',
    'ПВК → CO₂ + уксусный альдегид; альдегид + НАД·Н → этанол + НАД⁺': 'PUK → CO₂ + sirka aldegidi; aldegid + NAD·H → etanol + NAD⁺',
    'Плашки веществ: глюкоза идёт в гликолиз, НАД⁺ становится НАД·Н, брожение возвращает НАД⁺, АТФ летит в график скорости':
      'Moddalar belgisi: glyukoza glikolizga boradi, NAD⁺ esa NAD·H ga aylanadi, bijgʻish NAD⁺ ni qaytaradi, ATF tezlik grafigiga uchib boradi',
    'Концентрация глюкозы, проценты': 'Glyukoza konsentratsiyasi, foizlarda',
    'Интенсивность брожения, проценты': 'Bijgʻish intensivligi, foizlarda',
    'ПВК': 'PUK',
    'Лактат': 'Laktat',
    'Уксусный\nальдегид': 'Sirka\naldegidi',
    'Брожение: выключено': 'Bijgʻish: oʻchirilgan',
    'Без брожения': 'Bijgʻishsiz',
    'Кислорода нет, глюкозы нет — АТФ не образуется. Поднимите концентрацию глюкозы.':
      'Kislorod yoʻq, glyukoza yoʻq — ATF hosil boʻlmaydi. Glyukoza konsentratsiyasini oshiring.',
    'Что есть у клетки': 'Hujayrada nima bor',
    'Кислорода нет, поэтому дыхательная цепь не работает. АТФ может давать только гликолиз: он идёт в цитоплазме и на одну глюкозу даёт 2 АТФ. Ему нужен НАД⁺: он забирает водород от глюкозы.':
      'Kislorod yoʻq, shuning uchun nafas olish zanjiri ishlamaydi. ATF ni faqat glikoliz berishi mumkin: u sitoplazmada boradi va bitta glyukozadan 2 ta ATF beradi. Unga NAD⁺ kerak: u glyukozadan vodorodni oladi.',
    'Глюкоза → 2 ПВК + 2 АТФ. НАД⁺ забирает водород и становится НАД·Н.':
      'Glyukoza → 2 PUK + 2 ATF. NAD⁺ vodorodni oladi va NAD·H ga aylanadi.',
    'Глюкоза расщепляется': 'Glyukoza parchalanmoqda',
    'Глюкоза распадается на 2 молекулы ПВК (пировиноградной кислоты). Водород (H⁺ и 2e⁻) забирают 2 НАД⁺ и становятся НАД·Н. На активацию тратится 2 АТФ, образуется 4, чистый выход — 2 АТФ на глюкозу.':
      'Glyukoza 2 ta PUK (pirouzum kislota) molekulasiga parchalanadi. Vodorodni (H⁺ va 2e⁻) 2 ta NAD⁺ olib, NAD·H ga aylanadi. Faollashtirishga 2 ATF sarflanadi, 4 ta hosil boʻladi, sof chiqish — glyukozaga 2 ta ATF.',
    'НАД⁺ всё меньше, НАД·Н копится — гликолиз замедляется, АТФ всё реже.':
      'NAD⁺ tobora kamayib, NAD·H toʻplanmoqda — glikoliz sekinlashmoqda, ATF tobora kamroq hosil boʻlmoqda.',
    'НАД·Н копится': 'NAD·H toʻplanmoqda',
    'Каждая глюкоза превращает 2 НАД⁺ в НАД·Н, а без кислорода НАД·Н некуда отдать водород. Свободного НАД⁺ всё меньше, поэтому гликолиз идёт всё медленнее и АТФ образуется реже.':
      'Har bir glyukoza 2 ta NAD⁺ ni NAD·H ga aylantiradi, kislorodsiz esa NAD·H vodorodni beradigan joy yoʻq. Erkin NAD⁺ tobora kamayib borgani uchun glikoliz sekinlashadi va ATF kamroq hosil boʻladi.',
    'НАД⁺ кончился — гликолиз встал, АТФ не образуется. Усильте брожение.':
      'NAD⁺ tugadi — glikoliz toʻxtadi, ATF hosil boʻlmaydi. Bijgʻishni kuchaytiring.',
    'Гликолиз встал': 'Glikoliz toʻxtadi',
    'Весь НАД⁺ стал НАД·Н. Водород от глюкозы забирать некому, поэтому гликолиз стоит, хотя глюкоза есть. АТФ не образуется. Нужно вернуть НАД⁺ — это и делает брожение.':
      'Barcha NAD⁺ lar NAD·H ga aylandi. Glyukozadan vodorodni oladigan molekula qolmadi, shuning uchun glyukoza boʻlsa-da glikoliz toʻxtab turibdi. ATF hosil boʻlmaydi. NAD⁺ ni qaytarish kerak — bijgʻish aynan shuni bajaradi.',
    'ПВК + НАД·Н → лактат + НАД⁺. НАД⁺ вернулся — гликолиз снова даёт АТФ.':
      'PUK + NAD·H → laktat + NAD⁺. NAD⁺ qaytdi — glikoliz yana ATF bermoqda.',
    'Молочнокислое брожение': 'Sut kislotali bijgʻish',
    'ПВК + НАД·Н → лактат (молочная кислота) + НАД⁺. Идёт в цитоплазме: в мышцах при нехватке кислорода, у молочнокислых бактерий. НАД⁺ возвращается в гликолиз.':
      'PUK + NAD·H → laktat (sut kislota) + NAD⁺. Sitoplazmada boradi: kislorod yetishmaganda mushaklarda, sut kislota bakteriyalarida. NAD⁺ glikolizga qaytadi.',
    'ПВК → CO₂ + уксусный альдегид; он + НАД·Н → этанол + НАД⁺. Гликолиз снова даёт АТФ.':
      'PUK → CO₂ + sirka aldegidi; u + NAD·H → etanol + NAD⁺. Glikoliz yana ATF bermoqda.',
    'Спиртовое брожение': 'Spirtli bijgʻish',
    'ПВК отщепляет CO₂ и становится уксусным альдегидом; альдегид + НАД·Н → этанол + НАД⁺. Идёт в цитоплазме дрожжей. НАД⁺ возвращается в гликолиз.':
      'PUK dan CO₂ ajralib, sirka aldegidiga aylanadi; aldegid + NAD·H → etanol + NAD⁺. Achitqi zamburugʻlari sitoplazmasida boradi. NAD⁺ glikolizga qaytadi.',
    'Брожение отстаёт: НАД⁺ возвращается редко. Усильте брожение — АТФ станет больше.':
      'Bijgʻish orqada qolmoqda: NAD⁺ kamdan-kam qaytmoqda. Bijgʻishni kuchaytiring — ATF koʻpayadi.',
    'Брожение задаёт скорость': 'Tezlikni bijgʻish belgilaydi',
    'Гликолизу нужен НАД⁺, а возвращает его брожение. Чем медленнее брожение, тем реже расщепляется глюкоза и тем меньше АТФ образуется за то же время.':
      'Glikolizga NAD⁺ kerak, uni esa bijgʻish qaytaradi. Bijgʻish qancha sekin boʻlsa, glyukoza shuncha kam parchalanadi va shu vaqt ichida ATF ham shuncha kam hosil boʻladi.',
    'Само брожение АТФ не даёт: оно возвращает НАД⁺, а АТФ даёт гликолиз.':
      'Bijgʻishning oʻzi ATF bermaydi: u NAD⁺ ni qaytaradi, ATF ni esa glikoliz beradi.',
    'Откуда АТФ': 'ATF qayerdan',
    'В самой реакции брожения АТФ не образуется. Вся АТФ — из гликолиза, 2 на глюкозу. Брожение лишь возвращает НАД⁺, чтобы гликолиз не останавливался.':
      'Bijgʻish reaksiyasining oʻzida ATF hosil boʻlmaydi. Barcha ATF glikolizdan, har bir glyukozaga 2 tadan. Bijgʻish faqat glikoliz toʻxtab qolmasligi uchun NAD⁺ ni qaytaradi.',
    'Глюкоза поступает и идёт к гликолизу. АТФ пока нет.':
      'Glyukoza kirib kelmoqda va glikolizga bormoqda. Hozircha ATF yoʻq.',
    'Глюкоза поступает': 'Glyukoza kirib kelmoqda',
    'Плашек на лотке столько, сколько задаёт концентрация. АТФ образуется, когда глюкоза дойдёт до гликолиза и расщепится: график поднимется, когда первая АТФ долетит до него.':
      'Patnisdagi belgilar soni konsentratsiya belgilagan miqdorda. ATF glyukoza glikolizga yetib borib parchalanganda hosil boʻladi: birinchi ATF unga uchib yetganda grafik koʻtariladi.',
    'Брожение успевает, скорость задаёт глюкоза. Больше глюкозы — больше АТФ.':
      'Bijgʻish ulgurmoqda, tezlikni glyukoza belgilaydi. Glyukoza koʻproq — ATF koʻproq.',
    'Скорость задаёт глюкоза': 'Tezlikni glyukoza belgilaydi',
    'НАД⁺ возвращается быстрее, чем расщепляется глюкоза, поэтому скорость задаёт её концентрация. Сначала скорость растёт быстро, потом всё медленнее: наступает насыщение, как у любого субстрата. На молекулу глюкозы — 2 АТФ.':
      'NAD⁺ glyukoza parchalanishidan tezroq qaytadi, shuning uchun tezlikni uning konsentratsiyasi belgilaydi. Avval tezlik tez oʻsadi, keyin tobora sekinlashadi: har qanday substratdagidek toʻyinish yuz beradi. Bitta glyukoza molekulasiga — 2 ta ATF.',
    'Глюкоза не поступает — АТФ не образуется. Поднимите концентрацию.':
      'Glyukoza kirmayapti — ATF hosil boʻlmaydi. Konsentratsiyani oshiring.',
    'Нет глюкозы': 'Glyukoza yoʻq',
    'Гликолизу нечего расщеплять': 'Glikoliz parchalaydigan narsa yoʻq',
    'Без глюкозы гликолиз не идёт, даже если НАД⁺ много. Поднимите концентрацию глюкозы, чтобы АТФ образовывалась снова.':
      'Glyukozasiz, hatto NAD⁺ koʻp boʻlsa ham, glikoliz ketmaydi. ATF yana hosil boʻlishi uchun glyukoza konsentratsiyasini oshiring.',
    'без O₂': 'O₂ siz',
    'нет НАД⁺': 'NAD⁺ yoʻq',
    'ждёт НАД⁺': 'NAD⁺ ni kutmoqda',
    'высокая': 'yuqori',
    'средняя': 'oʻrtacha',
    'низкая': 'past',
    'ноль': 'nol',

    // protein-folding
    'Соедините <b>аминокислоты</b> пептидными связями и сверните цепь — от <b>первичной</b> до <b>четвертичной</b> структуры.':
      '<b>Aminokislotalarni</b> peptid bogʻlar bilan bogʻlang va zanjirni <b>birlamchi</b> strukturadan <b>toʻrtlamchi</b> strukturagacha oʻrang.',
    'Логотип: цепь аминокислот сворачивается в белок': 'Belgi: aminokislotalar zanjiri oqsilga oʻralmoqda',
    'Учебная сцена: сворачивание белка': 'Oʻquv sahnasi: oqsilning oʻralishi',
    'К началу вопроса или к предыдущему вопросу (←)': 'Savol boshiga yoki oldingi savolga (←)',
    'Шаги сворачивания белка по кнопке «Далее»': '«Keyingisi» tugmasi orqali oqsil oʻralishi qadamlari',
    'Уровни структуры белка': 'Oqsil strukturasi darajalari',
    'Цепь аминокислот: пептидные связи, β-складка, α-спираль, глобула и четвертичная структура':
      'Aminokislotalar zanjiri: peptid bogʻlar, β-burma, α-spiral, globula va toʻrtlamchi struktura',
    'Температура: потяните вверх, чтобы нагреть белок': 'Harorat: oqsilni qizdirish uchun yuqoriga torting',
    'Первичная структура. Как аминокислоты соединяются пептидной связью?':
      'Birlamchi struktura. Aminokislotalar peptid bogʻ bilan qanday bogʻlanadi?',
    'Аминогруппа одной и карбоксильная группа другой отщепляют воду':
      'Birining aminoguruhi va ikkinchisining karboksil guruhi suv ajratadi',
    'Аминогруппа одной и карбоксильная группа другой присоединяют воду':
      'Birining aminoguruhi va ikkinchisining karboksil guruhi suv biriktiradi',
    'Вода присоединяется при гидролизе, а он разрушает пептидную связь.':
      'Suv gidrolizda birikadi, u esa peptid bogʻni buzadi.',
    'Радикалы двух аминокислот отщепляют воду': 'Ikkita aminokislota radikali suv ajratadi',
    'Радикалы в образовании пептидной связи не участвуют.': 'Radikallar peptid bogʻ hosil boʻlishida qatnashmaydi.',
    'Радикалы двух аминокислот присоединяют воду': 'Ikkita aminokislota radikali suv biriktiradi',
    'Пептидная связь возникает не между радикалами.': 'Peptid bogʻ radikallar orasida hosil boʻlmaydi.',
    'первичная структура': 'birlamchi struktura',
    'Первичная структура. Что задаёт порядок аминокислот в цепи?':
      'Birlamchi struktura. Zanjirdagi aminokislotalar tartibini nima belgilaydi?',
    'Порядок аминокислот зашифрован в ДНК': 'Aminokislotalar tartibi DNK da shifrlangan',
    'Порядок аминокислот подбирается под будущую форму белка': 'Aminokislotalar tartibi oqsilning boʻlajak shakliga moslab tanlanadi',
    'Форма белка зависит от порядка аминокислот, а не наоборот.': 'Oqsil shakli aminokislotalar tartibiga bogʻliq, aksincha emas.',
    'Аминокислоты присоединяются в случайном порядке': 'Aminokislotalar tasodifiy tartibda birikadi',
    'У каждого белка порядок аминокислот строго определён.': 'Har bir oqsilda aminokislotalar tartibi qatʼiy belgilangan.',
    'Порядок аминокислот зашифрован в рибосомной РНК': 'Aminokislotalar tartibi ribosomal RNK da shifrlangan',
    'Рибосомная РНК входит в состав рибосомы и порядок аминокислот не хранит.':
      'Ribosomal RNK ribosoma tarkibiga kiradi va aminokislotalar tartibini saqlamaydi.',
    'вторичная структура': 'ikkilamchi struktura',
    'Формируется вторичная структура. Что удерживает β-складку и α-спираль?':
      'Ikkilamchi struktura shakllanmoqda. β-burma va α-spiralni nima ushlab turadi?',
    'Водородные связи соединяют группы C=O и N–H соседних участков и витков':
      'Vodorod bogʻlar qoʻshni qismlar va oʻramlarning C=O va N–H guruhlarini bogʻlaydi',
    '✓ Верно. C=O и N–H — остатки карбоксильных и аминогрупп в пептидных связях.':
      '✓ Toʻgʻri. C=O va N–H — peptid bogʻlardagi karboksil va aminoguruhlar qoldiqlari.',
    'Пептидные связи соединяют группы C=O и N–H соседних участков и витков':
      'Peptid bogʻlar qoʻshni qismlar va oʻramlarning C=O va N–H guruhlarini bogʻlaydi',
    'Пептидные связи соединяют аминокислоты в цепь, а не участки и витки.':
      'Peptid bogʻlar qism va oʻramlarni emas, aminokislotalarni zanjirga bogʻlaydi.',
    'Водородные связи соединяют между собой радикалы соседних участков и витков':
      'Vodorod bogʻlar qoʻshni qismlar va oʻramlarning radikallarini oʻzaro bogʻlaydi',
    'Во вторичной структуре радикалы друг с другом не связаны.':
      'Ikkilamchi strukturada radikallar bir-biri bilan bogʻlanmagan.',
    'Пептидные связи соединяют между собой радикалы соседних участков и витков':
      'Peptid bogʻlar qoʻshni qismlar va oʻramlarning radikallarini oʻzaro bogʻlaydi',
    'Пептидная связь между радикалами не возникает.': 'Radikallar orasida peptid bogʻ hosil boʻlmaydi.',
    'гидрофобные взаимодействия': 'gidrofob taʼsirlashuvlar',
    'Формируется третичная структура. Как цепь в воде свернётся в глобулу?':
      'Uchlamchi struktura shakllanmoqda. Suvda zanjir globulaga qanday oʻraladi?',
    'Гидрофобные радикалы уйдут внутрь, подальше от воды':
      'Gidrofob radikallar suvdan uzoqroqqa, ichkariga kiradi',
    'Гидрофильные радикалы уйдут внутрь, подальше от воды':
      'Gidrofil radikallar suvdan uzoqroqqa, ichkariga kiradi',
    'Гидрофильные радикалы притягивают воду и от неё не уходят.':
      'Gidrofil radikallar suvni tortadi va undan uzoqlashmaydi.',
    'Гидрофобные радикалы выйдут наружу и оттолкнут воду':
      'Gidrofob radikallar tashqariga chiqadi va suvni itaradi',
    'Снаружи гидрофобные радикалы оказались бы среди воды.':
      'Tashqarida gidrofob radikallar suv ichida qolgan boʻlar edi.',
    'Гидрофильные радикалы выйдут наружу и оттолкнут воду':
      'Gidrofil radikallar tashqariga chiqadi va suvni itaradi',
    'Гидрофильные радикалы воду притягивают, а не отталкивают.':
      'Gidrofil radikallar suvni itarmaydi, balki tortadi.',
    'ионные связи и дисульфидные мостики': 'ion bogʻlar va disulfid koʻpriklar',
    'Третичная структура. Какие связи между радикалами ещё скрепят глобулу?':
      'Uchlamchi struktura. Globulani radikallar orasidagi yana qaysi bogʻlar mustahkamlaydi?',
    'Глобулу скрепят ионные связи и дисульфидные мостики между радикалами':
      'Globulani radikallar orasidagi ion bogʻlar va disulfid koʻpriklar mustahkamlaydi',
    'Глобулу скрепят новые пептидные связи между радикалами аминокислот':
      'Globulani aminokislota radikallari orasidagi yangi peptid bogʻlar mustahkamlaydi',
    'Пептидные связи соединяют аминокислоты в цепь, а не радикалы.':
      'Peptid bogʻlar radikallarni emas, aminokislotalarni zanjirga bogʻlaydi.',
    'Глобулу скрепят ионные связи между гидрофобными радикалами аминокислот':
      'Globulani aminokislotalarning gidrofob radikallari orasidagi ion bogʻlar mustahkamlaydi',
    'У гидрофобных радикалов нет зарядов, ионная связь между ними не возникает.':
      'Gidrofob radikallarda zaryad yoʻq, ular orasida ion bogʻ hosil boʻlmaydi.',
    'Глобулу скрепят фосфодиэфирные связи между радикалами':
      'Globulani radikallar orasidagi fosfodiefir bogʻlar mustahkamlaydi',
    'Фосфодиэфирные связи соединяют нуклеотиды нуклеиновых кислот.':
      'Fosfodiefir bogʻlar nuklein kislotalarning nukleotidlarini bogʻlaydi.',
    'четвертичная структура': 'toʻrtlamchi struktura',
    'Формируется четвертичная структура. Как устроен гемоглобин?':
      'Toʻrtlamchi struktura shakllanmoqda. Gemoglobin qanday tuzilgan?',
    'Четыре полипептидные цепи удерживаются межмолекулярным притяжением':
      'Toʻrtta polipeptid zanjir molekulalararo tortishish bilan ushlab turiladi',
    '✓ Верно. Четвертичная структура есть не у всех белков: наш белок состоит из одной цепи.':
      '✓ Toʻgʻri. Toʻrtlamchi struktura hamma oqsillarda ham boʻlavermaydi: bizning oqsilimiz bitta zanjirdan iborat.',
    'Четыре полипептидные цепи соединены между собой пептидными связями':
      'Toʻrtta polipeptid zanjir oʻzaro peptid bogʻlar bilan birlashgan',
    'Пептидные связи соединяют аминокислоты внутри цепи, а не цепи между собой.':
      'Peptid bogʻlar zanjirlarni oʻzaro emas, balki zanjir ichidagi aminokislotalarni bogʻlaydi.',
    'Гемоглобин состоит из одной полипептидной цепи и одного гема':
      'Gemoglobin bitta polipeptid zanjir va bitta gemdan iborat',
    'Одна цепь и один гем — у миоглобина мышц.':
      'Bitta zanjir va bitta gem mushaklarning mioglobinida boʻladi.',
    'Четыре полипептидные цепи связаны друг с другом через один общий гем':
      'Toʻrtta polipeptid zanjir bitta umumiy gem orqali oʻzaro bogʻlangan',
    'Гем есть в каждой цепи гемоглобина, общего гема нет.':
      'Gem gemoglobinning har bir zanjirida bor, umumiy gem yoʻq.',
    'денатурация': 'denaturatsiya',
    'Денатурация. Белок нагревают до 80 °C. Что с ним происходит?':
      'Denaturatsiya. Oqsil 80 °C gacha qizdirilmoqda. U bilan nima sodir boʻladi?',
    'Разрушаются водородные и ионные связи, а первичная структура сохраняется':
      'Vodorod va ion bogʻlar buziladi, birlamchi struktura esa saqlanib qoladi',
    'Разрушаются водородные и ионные связи, и цепь распадается на аминокислоты':
      'Vodorod va ion bogʻlar buziladi va zanjir aminokislotalarga parchalanadi',
    'Цепь держат не водородные и не ионные связи.':
      'Zanjirni vodorod ham, ion bogʻlar ham ushlab turmaydi.',
    'Разрушаются пептидные связи, а первичная структура сохраняется':
      'Peptid bogʻlar buziladi, birlamchi struktura esa saqlanib qoladi',
    'Без пептидных связей первичная структура не сохранится.':
      'Peptid bogʻlarsiz birlamchi struktura saqlanib qolmaydi.',
    'Разрушаются пептидные связи, и цепь распадается на аминокислоты':
      'Peptid bogʻlar buziladi va zanjir aminokislotalarga parchalanadi',
    'При таком нагреве пептидные связи не разрушаются.':
      'Bunday qizdirishda peptid bogʻlar buzilmaydi.',
    'ренатурация': 'renaturatsiya',
    'Белок остужают. Что произойдёт при ренатурации белка?':
      'Oqsil sovitilmoqda. Oqsil renaturatsiyasida nima sodir boʻladi?',
    'Белок свернётся в прежнюю форму, и его функция восстановится':
      'Oqsil avvalgi shakliga oʻraladi va uning funksiyasi tiklanadi',
    '✓ Верно. А гемоглобин при 80 °C слипся, его денатурация необратима.':
      '✓ Toʻgʻri. Gemoglobin esa 80 °C da yopishib qoldi, uning denaturatsiyasi qaytmas.',
    'Белок свернётся в прежнюю форму, но его функция не восстановится':
      'Oqsil avvalgi shakliga oʻraladi, ammo uning funksiyasi tiklanmaydi',
    'Функцию белка определяет его форма.': 'Oqsil funksiyasini uning shakli belgilaydi.',
    'Белок свернётся в новую форму, и его функция восстановится':
      'Oqsil yangi shaklga oʻraladi va uning funksiyasi tiklanadi',
    'Форму белка задаёт порядок аминокислот, а он не изменился.':
      'Oqsil shaklini aminokislotalar tartibi belgilaydi, u esa oʻzgarmagan.',
    'Белок свернётся в новую форму и потеряет свою функцию':
      'Oqsil yangi shaklga oʻraladi va oʻz funksiyasini yoʻqotadi',
    'Так бывает при необратимой денатурации, как в жареной яичнице.':
      'Qaytmas denaturatsiyada, masalan qovurilgan tuxumda shunday boʻladi.',
    'Цис Тре Вал Лиз Глу Глн Асн Гли Тре Иле Глн Фен Глу Тре Асн Сер Глн Сер Цис Лей Асн Глн Иле Ала Глн Тре Лей Сер Асн Лиз':
      'Sis Tre Val Liz Glu Gln Asn Gli Tre Ile Gln Fen Glu Tre Asn Ser Gln Ser Sis Ley Asn Gln Ile Ala Gln Tre Ley Ser Asn Liz',
    'Ещё аминокислота': 'Yana aminokislota',
    'Дипептид': 'Dipeptid',
    'Вся цепь': 'Butun zanjir',
    'Трипептид': 'Tripeptid',
    'β-складка': 'β-burma',
    'Первичная структура': 'Birlamchi struktura',
    'α-спираль': 'α-spiral',
    'Гидрофобное ядро': 'Gidrofob yadro',
    'Ионные связи': 'Ion bogʻlar',
    'Глобула': 'Globula',
    'Дисульфидный мостик': 'Disulfid koʻprik',
    'Четвертичная структура': 'Toʻrtlamchi struktura',
    'Третичная структура': 'Uchlamchi struktura',
    'есть не у всех белков': 'hamma oqsillarda ham mavjud emas',
    'У каждой аминокислоты есть аминогруппа –NH₂, карбоксильная группа –COOH и радикал R. Радикалами аминокислоты отличаются друг от друга.':
      'Har bir aminokislotada –NH₂ aminoguruh, –COOH karboksil guruh va R radikal bor. Aminokislotalar bir-biridan radikallari bilan farqlanadi.',
    'Карбоксильная группа одной аминокислоты и аминогруппа другой отщепляют молекулу воды. Атомы углерода и азота соединяет пептидная связь –CO–NH–. Получился дипептид.':
      'Bir aminokislotaning karboksil guruhi va ikkinchisining aminoguruhi suv molekulasini ajratadi. Uglerod va azot atomlarini –CO–NH– peptid bogʻ birlashtiradi. Dipeptid hosil boʻldi.',
    'Следующая аминокислота присоединяется к свободной карбоксильной группе. Снова выделяется вода, и возникает ещё одна пептидная связь.':
      'Keyingi aminokislota erkin karboksil guruhga birikadi. Yana suv ajralib chiqadi va yana bitta peptid bogʻ yuzaga keladi.',
    'Аминокислоты одна за другой соединяются пептидными связями. Последовательность аминокислот в полипептидной цепи — первичная структура белка. На одном конце цепи — аминогруппа, на другом — карбоксильная группа.':
      'Aminokislotalar ketma-ket peptid bogʻlar bilan birikadi. Polipeptid zanjirdagi aminokislotalar ketma-ketligi — oqsilning birlamchi strukturasi. Zanjirning bir uchida — aminoguruh, ikkinchi uchida — karboksil guruh.',
    'Два участка цепи ложатся рядом. Атом кислорода группы C=O одной пептидной связи и атом водорода группы N–H другой образуют водородную связь. Радикалы в этом не участвуют. Так возникает β-складка (β-структура).':
      'Zanjirning ikki qismi yonma-yon tushadi. Bir peptid bogʻdagi C=O guruhining kislorod atomi va boshqasidagi N–H guruhining vodorod atomi vodorod bogʻ hosil qiladi. Radikallar bunda qatnashmaydi. Shu tarzda β-burma (β-struktura) hosil boʻladi.',
    'Другой участок цепи закручивается в спираль. Её витки удерживают водородные связи между пептидными связями: группа C=O одного витка связана с группой N–H следующего. Радикалы направлены наружу и в этих связях не участвуют.':
      'Zanjirning boshqa qismi spiralga oʻraladi. Uning oʻramlarini peptid bogʻlar orasidagi vodorod bogʻlar ushlab turadi: bir oʻramning C=O guruhi keyingisining N–H guruhi bilan bogʻlangan. Radikallar tashqariga yoʻnalgan va bu bogʻlarda qatnashmaydi.',
    'Гидрофобные взаимодействия': 'Gidrofob taʼsirlashuvlar',
    'Неполярные (гидрофобные) радикалы избегают воды и собираются внутри, а полярные остаются снаружи, в контакте с водой. Цепь сворачивается в компактную глобулу.':
      'Qutbsiz (gidrofob) radikallar suvdan qochib ichkarida toʻplanadi, qutbli radikallar esa tashqarida, suv bilan kontaktda qoladi. Zanjir ixcham globulaga oʻraladi.',
    'Радикалы с противоположными зарядами притягиваются: отрицательно заряженная группа –COO⁻ и положительно заряженная –NH₃⁺ образуют ионную связь.':
      'Qarama-qarshi zaryadli radikallar tortishadi: manfiy zaryadlangan –COO⁻ guruh va musbat zaryadlangan –NH₃⁺ guruh ion bogʻ hosil qiladi.',
    'Атомы серы двух остатков цистеина соединяются ковалентной связью –S–S–. Дисульфидные мостики делают третичную структуру прочнее.':
      'Ikki sistein qoldigʻining oltingugurt atomlari –S–S– kovalent bogʻ bilan birikadi. Disulfid koʻpriklar uchlamchi strukturani mustahkamroq qiladi.',
    'Есть не у всех белков — только у тех, что состоят из нескольких цепей (субъединиц). Гемоглобин — две α- и две β-цепи, в каждой гем с атомом железа, связывающим кислород. Цепи удерживают ван-дер-ваальсовы силы, водородные, ионные и гидрофобные взаимодействия.':
      'Hamma oqsillarda ham emas — faqat bir nechta zanjirdan (subbirlikdan) iborat oqsillarda boʻladi. Gemoglobin — ikkita α- va ikkita β-zanjir, har birida kislorod bogʻlovchi temir atomli gem bor. Zanjirlarni Van-der-Vaals kuchlari, vodorod, ion va gidrofob taʼsirlashuvlar ushlab turadi.',
    'При нагревании рвутся водородные и ионные связи, ослабевают гидрофобные взаимодействия: белок теряет четвертичную, третичную и вторичную структуру. Дисульфидный мостик рвётся последним, от 90 °C. Первичная структура сохраняется.':
      'Qizdirilganda vodorod va ion bogʻlar uziladi, gidrofob taʼsirlashuvlar zaiflashadi: oqsil toʻrtlamchi, uchlamchi va ikkilamchi strukturasini yoʻqotadi. Disulfid koʻprik eng oxirida, 90 °C dan yuqorida uziladi. Birlamchi struktura saqlanib qoladi.',
    'Ренатурация': 'Renaturatsiya',
    'При охлаждении цепь снова сворачивается — это ренатурация. Первичная структура сохранилась, а она и определяет, как уложится белок.':
      'Sovitilganda zanjir yana oʻraladi — bu renaturatsiya. Birlamchi struktura saqlanib qolgan, oqsilning qanday joylashishini esa aynan u belgilaydi.',
    'аминогруппа': 'aminoguruh',
    'карбоксильная группа': 'karboksil guruh',
    'радикал': 'radikal',
    'водородная связь': 'vodorod bogʻ',
    'водородные связи': 'vodorod bogʻlar',
    'гидрофобные радикалы': 'gidrofob radikallar',
    'ионная связь': 'ion bogʻ',
    'дисульфидный мостик': 'disulfid koʻprik',
    'наш белок: 1 цепь': 'bizning oqsil: 1 zanjir',
    'гемоглобин: 4 цепи': 'gemoglobin: 4 zanjir',
    'гем': 'gem',
    'ван-дер-ваальсовы взаимодействия': 'van-der-vaals taʼsirlashuvlari',
    'гемоглобин: цепи слиплись': 'gemoglobin: zanjirlar yopishib qoldi',
    'первичная структура сохраняется': 'birlamchi struktura saqlanadi',
    'дисульфидный мостик разорван': 'disulfid koʻprik uzilgan',
    'Тренировка пройдена: от аминокислот до гемоглобина': 'Mashq yakunlandi: aminokislotalardan gemoglobingacha',
    'Ответьте на вопрос и посмотрите, <b>как сворачивается белок</b>. Ошиблись — выберите другой вариант.':
      'Savolga javob bering va <b>oqsil qanday oʻralishini</b> koʻring. Adashsangiz — boshqa variantni tanlang.',

    // aerobes
    'Значок: пробирка с бактериями, вверху — кислород': 'Belgi: bakteriyali probirka, tepasida — kislorod',
    'Учебная сцена: бактерии и кислород': 'Oʻquv sahnasi: bakteriyalar va kislorod',
    'К прошлому вопросу': 'Oldingi savolga',
    'Посев, сутки в тепле и лупы — шаг за шагом': 'Ekish, iliq joyda bir sutka va lupalar — bosqichma-bosqich',
    'Четыре пробирки с питательной средой: кислород проникает сверху, бактерии четырёх групп растут в разных слоях; лупы показывают, что происходит с отдельной клеткой':
      'Ozuqa muhitli toʻrtta probirka: kislorod yuqoridan kiradi, toʻrt guruh bakteriyalari turli qatlamlarda oʻsadi; lupalar alohida hujayrada nima sodir boʻlayotganini koʻrsatadi',
    'нужен O₂': 'O₂ kerak',
    'облигатные': 'obligat',
    'O₂ — яд': 'O₂ — zahar',
    'факультативные': 'fakultativ',
    'факуль-': 'fakul-',
    'тативные': 'tativ',
    'с O₂ лучше': 'O₂ bilan yaxshiroq',
    'аэротолерантные': 'aerotolerant',
    'аэротоле-': 'aerotole-',
    'рантные': 'rant',
    'O₂ не важен': 'O₂ muhim emas',
    'дышит кислородом: {34 АТФ}': 'kislorod bilan nafas oladi: {34 ATF}',
    'делится': 'boʻlinmoqda',
    'кислорода нет': 'kislorod yoʻq',
    'энергии нет — гибнет': 'energiya yoʻq — nobud boʻladi',
    'кислород — яд': 'kislorod — zahar',
    'клетка гибнет': 'hujayra nobud boʻladi',
    'живёт и делится': 'yashaydi va boʻlinadi',
    'делится часто': 'tez-tez boʻlinadi',
    'делится реже': 'kamroq boʻlinadi',
    'кислород не использует': 'kisloroddan foydalanmaydi',
    'брожение: {2 АТФ}, делится': 'bijgʻish: {2 ATF}, boʻlinadi',
    'делится так же': 'xuddi shunday boʻlinadi',
    'Засеять бактерии': 'Bakteriyalarni ekish',
    'Оставить на сутки в тепле': 'Bir sutkaga iliq joyda qoldirish',
    'Под лупой: аэробы': 'Lupa ostida: aeroblar',
    'Под лупой: облигатные анаэробы': 'Lupa ostida: obligat anaeroblar',
    'Под лупой: факультативные анаэробы': 'Lupa ostida: fakultativ anaeroblar',
    'Под лупой: аэротолерантные анаэробы': 'Lupa ostida: aerotolerant anaeroblar',
    'Сравнить все пробирки': 'Barcha probirkalarni solishtirish',
    'Посев': 'Ekish',
    'Сутки': 'Bir sutka',
    'Облигатные анаэробы': 'Obligat anaeroblar',
    'Факультативные анаэробы': 'Fakultativ anaeroblar',
    'Аэротолерантные анаэробы': 'Aerotolerant anaeroblar',
    'Кислород попадает в среду из воздуха: вверху его много, у дна нет':
      'Kislorod muhitga havodan kiradi: yuqorida koʻp, tubida yoʻq',
    'Бактерии засеяли по всей толще среды — и вверху, и у дна':
      'Bakteriyalar muhitning butun qalinligi boʻylab — yuqorida ham, tubida ham ekildi',
    'За сутки бактерии размножились — у каждой группы по-своему':
      'Bir sutkada bakteriyalar koʻpaydi — har bir guruh oʻzicha',
    'Аэробы: кислород нужен для дыхания': 'Aeroblar: nafas olish uchun kislorod kerak',
    'Облигатные анаэробы: кислород губителен': 'Obligat anaeroblar: kislorod halokatli',
    'Факультативные анаэробы: живут везде, но с кислородом лучше':
      'Fakultativ anaeroblar: hamma joyda yashaydi, lekin kislorod bilan yaxshiroq',
    'Аэротолерантные анаэробы: кислород не нужен, но и не вредит':
      'Aerotolerant anaeroblar: kislorod kerak emas, lekin zarar ham qilmaydi',
    'Сутки в тепле:': 'Iliq joyda bir sutka:',
    'Где растут бактерии, зависит от их отношения к кислороду':
      'Bakteriyalarning qayerda oʻsishi ularning kislorodga munosabatiga bogʻliq',
    'Где в пробирке кислород': 'Probirkada kislorod qayerda',
    'Кислород попадает в питательную среду только из воздуха — через поверхность. Вглубь он проходит плохо: вверху его много, ниже меньше, у дна нет совсем. <b>Голубым</b> показано, где кислород есть.':
      'Kislorod ozuqa muhitiga faqat havodan — yuza orqali kiradi. Chuqurlikka yomon oʻtadi: yuqorida koʻp, pastroqda kam, tubida umuman yoʻq. <b>Havorang</b> bilan kislorod bor joy koʻrsatilgan.',
    'Бактерии — по всей среде': 'Bakteriyalar — butun muhit boʻylab',
    'В каждую пробирку засеяли бактерии одной группы и перемешали: сначала клетки есть везде — и у поверхности, и у дна.':
      'Har bir probirkaga bitta guruh bakteriyalari ekildi va aralashtirildi: boshida hujayralar hamma joyda — yuza yaqinida ham, tubida ham bor.',
    'Кто где размножился': 'Kim qayerda koʻpaydi',
    'Бактерии размножаются делением. Где условия подходят, клеток становится всё больше, где не подходят — клетки гибнут. У каждой группы получилась своя картина.':
      'Bakteriyalar boʻlinish yoʻli bilan koʻpayadi. Sharoit mos kelgan joyda hujayralar tobora koʻpayadi, mos kelmagan joyda esa nobud boʻladi. Har bir guruhda oʻziga xos manzara hosil boʻldi.',
    'Кислород необходим': 'Kislorod zarur',
    'Аэробам кислород нужен для дыхания: оно даёт <b>34 АТФ</b> с одной молекулы глюкозы. У дна кислорода нет — нет и энергии, клетки не делятся и гибнут. Поэтому аэробы растут только у поверхности. Аэробы — многие животные, растения, грибы и часть бактерий.':
      'Aeroblarga kislorod nafas olish uchun kerak: u bitta glyukoza molekulasidan <b>34 ATF</b> beradi. Tubida kislorod yoʻq — energiya ham yoʻq, hujayralar boʻlinmaydi va nobud boʻladi. Shuning uchun aeroblar faqat yuza yaqinida oʻsadi. Aeroblar — koʻplab hayvonlar, oʻsimliklar, zamburugʻlar va bakteriyalarning bir qismi.',
    'Кислород губителен': 'Kislorod halokatli',
    '«Облигатные» — значит «обязательные»: эти анаэробы живут только там, где кислорода нет. Кислород их убивает, поэтому вверху они гибнут, а у дна размножаются. Так живут бактерии дна водоёмов и глубоких слоёв почвы.':
      '«Obligat» — «majburiy» degani: bu anaeroblar faqat kislorod yoʻq joyda yashaydi. Kislorod ularni oʻldiradi, shuning uchun yuqorida nobud boʻladi, tubida esa koʻpayadi. Suv havzalari tubi va tuproqning chuqur qatlamlaridagi bakteriyalar shunday yashaydi.',
    'С кислородом лучше': 'Kislorod bilan yaxshiroq',
    '«Факультативные» — значит «необязательные»: живут и с кислородом, и без него. С кислородом дышат — <b>34 АТФ</b> с молекулы глюкозы, без кислорода переходят на брожение — <b>2 АТФ</b>. Вверху энергии больше, поэтому и клеток больше. Примеры: дрожжи, некоторые бактерии кишечника, паразитические черви.':
      '«Fakultativ» — «majburiy boʻlmagan» degani: kislorod bilan ham, unsiz ham yashaydi. Kislorod bilan nafas oladi — bitta glyukoza molekulasidan <b>34 ATF</b>, kislorodsiz bijgʻishga oʻtadi — <b>2 ATF</b>. Yuqorida energiya koʻproq, shuning uchun hujayralar ham koʻproq. Misollar: achitqi zamburugʻlari, ichakdagi ayrim bakteriyalar, parazit chuvalchanglar.',
    'Кислород не губителен, но и не нужен': 'Kislorod halokatli emas, lekin kerak ham emas',
    'Использовать кислород они не умеют и всегда получают энергию брожением — <b>2 АТФ</b> с молекулы глюкозы. Но кислород их не убивает. Энергии везде одинаково, поэтому бактерии растут равномерно по всей пробирке. Пример — молочнокислые бактерии.':
      'Ular kisloroddan foydalana olmaydi va energiyani doimo bijgʻish orqali oladi — bitta glyukoza molekulasidan <b>2 ATF</b>. Ammo kislorod ularni oʻldirmaydi. Hamma joyda energiya bir xil, shuning uchun bakteriyalar probirka boʻylab bir tekis oʻsadi. Misol — sut kislota bakteriyalari.',
    'Отношение к кислороду': 'Kislorodga munosabat',
    'Аэробы — у поверхности: кислород нужен для дыхания. Облигатные анаэробы — у дна: кислород губителен. Факультативные анаэробы — везде, но больше вверху: с кислородом лучше. Аэротолерантные анаэробы — равномерно: кислород не нужен и не вредит.':
      'Aeroblar — yuza yaqinida: nafas olish uchun kislorod kerak. Obligat anaeroblar — tubida: kislorod halokatli. Fakultativ anaeroblar — hamma joyda, lekin yuqorida koʻproq: kislorod bilan yaxshiroq. Aerotolerant anaeroblar — bir tekis: kislorod kerak emas va zarar qilmaydi.',
    'Где за сутки размножатся аэробы?': 'Bir sutkada aeroblar qayerda koʻpayadi?',
    'Растут у поверхности: им нужен кислород': 'Yuza yaqinida oʻsadi: ularga kislorod kerak',
    'Растут у поверхности: живут и без кислорода, но с ним лучше': 'Yuza yaqinida oʻsadi: kislorodsiz ham yashaydi, ammo u bilan yaxshiroq',
    'Тогда аэробы росли бы и у дна, только реже.': 'Unda aeroblar tubida ham oʻsgan boʻlar edi, faqat siyrakroq.',
    'Растут по всей толще: им нужен кислород': 'Butun qalinlik boʻylab oʻsadi: ularga kislorod kerak',
    'У дна кислорода нет — кому нужен кислород, тот там не вырастет.': 'Tubida kislorod yoʻq — kimga kislorod kerak boʻlsa, u yerda oʻsmaydi.',
    'Растут по всей толще: живут и без кислорода, но с ним лучше': 'Butun qalinlik boʻylab oʻsadi: kislorodsiz ham yashaydi, ammo u bilan yaxshiroq',
    'У дна кислорода нет, а без кислорода аэробы не живут.': 'Tubida kislorod yoʻq, kislorodsiz esa aeroblar yashamaydi.',
    'облигатные анаэробы': 'obligat anaeroblar',
    'Где за сутки размножатся облигатные анаэробы?': 'Bir sutkada obligat anaeroblar qayerda koʻpayadi?',
    'Растут у дна: кислород для них яд': 'Tubida oʻsadi: kislorod ular uchun zahar',
    'Растут у дна: кислород им безразличен': 'Tubida oʻsadi: kislorod ularga farqsiz',
    'Тогда облигатные анаэробы росли бы и вверху.': 'Unda obligat anaeroblar yuqorida ham oʻsgan boʻlar edi.',
    'Растут везде поровну: кислород для них яд': 'Hamma joyda bir xil oʻsadi: kislorod ular uchun zahar',
    'Где кислород губит клетки, они не размножаются.': 'Kislorod hujayralarni halok qilgan joyda ular koʻpaymaydi.',
    'Растут везде поровну: кислород им безразличен': 'Hamma joyda bir xil oʻsadi: kislorod ularga farqsiz',
    'Облигатным анаэробам кислород не безразличен.': 'Obligat anaeroblarga kislorod farqsiz emas.',
    'факультативные анаэробы': 'fakultativ anaeroblar',
    'Где за сутки размножатся факультативные анаэробы?': 'Bir sutkada fakultativ anaeroblar qayerda koʻpayadi?',
    'Растут везде, вверху гуще: с кислородом лучше': 'Hamma joyda oʻsadi, yuqorida quyuqroq: kislorod bilan yaxshiroq',
    'Растут везде, вверху гуще: кислород безразличен': 'Hamma joyda oʻsadi, yuqorida quyuqroq: kislorod farqsiz',
    'Факультативным анаэробам кислород не безразличен.': 'Fakultativ anaeroblarga kislorod farqsiz emas.',
    'Растут везде поровну: с кислородом лучше': 'Hamma joyda bir xil oʻsadi: kislorod bilan yaxshiroq',
    'Где клеткам лучше, там их и больше.': 'Hujayralarga qayerda yaxshiroq boʻlsa, oʻsha yerda ular koʻproq.',
    'Растут везде поровну: кислород безразличен': 'Hamma joyda bir xil oʻsadi: kislorod farqsiz',
    'Кислород факультативным анаэробам не безразличен.': 'Fakultativ anaeroblarga kislorod farqsiz emas.',
    'аэротолерантные анаэробы': 'aerotolerant anaeroblar',
    'Где за сутки размножатся аэротолерантные анаэробы?': 'Bir sutkada aerotolerant anaeroblar qayerda koʻpayadi?',
    'Аэротолерантных анаэробов кислород не губит.': 'Aerotolerant anaeroblarni kislorod halok qilmaydi.',
    'Растут только у дна: кислород для них яд': 'Faqat tubida oʻsadi: kislorod ular uchun zahar',
    'Растут только у самого дна: кислород им безразличен': 'Faqat eng tubida oʻsadi: kislorod ularga farqsiz',
    'Если кислород безразличен, вверху расти не хуже.': 'Agar kislorod farqsiz boʻlsa, yuqorida ham kam oʻsmaydi.',
    'Под лупой аэроб у поверхности, кислорода много. Что дальше?':
      'Lupa ostida yuza yaqinida aerob, kislorod koʻp. Keyin nima boʻladi?',
    'Клетка дышит кислородом и получает 34 АТФ': 'Hujayra kislorod bilan nafas oladi va 34 ATF oladi',
    'Клетка дышит кислородом и получает 2 АТФ': 'Hujayra kislorod bilan nafas oladi va 2 ATF oladi',
    'Дыхание кислородом даёт куда больше 2 АТФ.': 'Kislorod bilan nafas olish 2 ATF dan ancha koʻp beradi.',
    'Клетка не использует кислород и получает 2 АТФ': 'Hujayra kisloroddan foydalanmaydi va 2 ATF oladi',
    'Кислорода много — аэроб использует кислород.': 'Kislorod koʻp — aerob kisloroddan foydalanadi.',
    'Клетка не использует кислород и получает 34 АТФ': 'Hujayra kisloroddan foydalanmaydi va 34 ATF oladi',
    'Под лупой облигатный анаэроб у поверхности. Что дальше?':
      'Lupa ostida yuza yaqinida obligat anaerob. Keyin nima boʻladi?',
    'Кислород входит в клетку и губит её': 'Kislorod hujayraga kiradi va uni halok qiladi',
    'Кислород входит в клетку и не мешает ей': 'Kislorod hujayraga kiradi va unga xalaqit bermaydi',
    'Тогда облигатные анаэробы росли бы и у поверхности.': 'Unda obligat anaeroblar yuza yaqinida ham oʻsgan boʻlar edi.',
    'Кислород остаётся снаружи и губит клетку': 'Kislorod tashqarida qoladi va hujayrani halok qiladi',
    'Кислород проходит через мембрану любой клетки.': 'Kislorod har qanday hujayraning membranasidan oʻtadi.',
    'Кислород остаётся снаружи и не мешает клетке': 'Kislorod tashqarida qoladi va hujayraga xalaqit bermaydi',
    'Мембрана кислород не задерживает.': 'Membrana kislorodni ushlab qolmaydi.',
    'Под лупой факультативный анаэроб у поверхности. Что дальше?':
      'Lupa ostida yuza yaqinida fakultativ anaerob. Keyin nima boʻladi?',
    'Дыхание даёт клетке больше, чем 2 АТФ.': 'Nafas olish hujayraga 2 ATF dan koʻproq beradi.',
    'В клетке идёт брожение, она получает 2 АТФ': 'Hujayrada bijgʻish ketmoqda, u 2 ATF oladi',
    'Кислород факультативный анаэроб использует.': 'Fakultativ anaerob kisloroddan foydalanadi.',
    'В клетке идёт брожение, она получает 34 АТФ': 'Hujayrada bijgʻish ketmoqda, u 34 ATF oladi',
    'Под лупой аэротолерантный анаэроб у поверхности. Что дальше?':
      'Lupa ostida yuza yaqinida aerotolerant anaerob. Keyin nima boʻladi?',
    'Кислород не используется, клетка получает 2 АТФ': 'Kislorod ishlatilmaydi, hujayra 2 ATF oladi',
    'Кислород не используется, клетка получает 34 АТФ': 'Kislorod ishlatilmaydi, hujayra 34 ATF oladi',
    'Без дыхания кислородом столько АТФ не получить.': 'Kislorod bilan nafas olmasdan buncha ATF olib boʻlmaydi.',
    'Кислород идёт на дыхание, клетка получает 34 АТФ': 'Kislorod nafas olishga ketadi, hujayra 34 ATF oladi',
    'Аэротолерантные анаэробы не умеют использовать кислород.': 'Aerotolerant anaeroblar kisloroddan foydalana olmaydi.',
    'Кислород идёт на дыхание, клетка получает 2 АТФ': 'Kislorod nafas olishga ketadi, hujayra 2 ATF oladi',
    'Аэротолерантные анаэробы кислородом не дышат.': 'Aerotolerant anaeroblar kislorod bilan nafas olmaydi.',
    'Бактерии засеяли по всей толще среды': 'Bakteriyalar muhitning butun qalinligi boʻylab ekildi',
    'Аэробы размножились у поверхности': 'Aeroblar yuza yaqinida koʻpaydi',
    'Облигатные анаэробы размножились у дна': 'Obligat anaeroblar tubida koʻpaydi',
    'Факультативные анаэробы — везде, вверху гуще': 'Fakultativ anaeroblar — hamma joyda, yuqorida quyuqroq',
    'Аэротолерантные анаэробы — поровну везде': 'Aerotolerant anaeroblar — hamma joyda bir xil',
    'Аэробы под лупой': 'Aeroblar lupa ostida',
    'Облигатные анаэробы под лупой': 'Obligat anaeroblar lupa ostida',
    'Факультативные анаэробы под лупой': 'Fakultativ anaeroblar lupa ostida',
    'Аэротолерантные анаэробы под лупой': 'Aerotolerant anaeroblar lupa ostida',
    'Аэробам кислород нужен для дыхания': 'Aeroblarga nafas olish uchun kislorod kerak',
    'Облигатным анаэробам кислород губителен': 'Obligat anaeroblarga kislorod halokatli',
    'Факультативным анаэробам с кислородом лучше': 'Fakultativ anaeroblarga kislorod bilan yaxshiroq',
    'Аэротолерантным анаэробам кислород безразличен': 'Aerotolerant anaeroblarga kislorod farqsiz',
    '24 ч': '24 soat',
    'Выберите, что произойдёт дальше: где вырастут бактерии и что кислород сделает с клеткой.':
      'Keyin nima sodir boʻlishini tanlang: bakteriyalar qayerda oʻsadi va kislorod hujayrani nima qiladi.',
    'кислорода': 'kislorod',
    'ч': 'soat',
    'O₂ нет': 'O₂ yoʻq',
    'O₂ много': 'O₂ koʻp'
  };

  window.EDUSAT_SIM_LANG.register(DICT, []);
})();
