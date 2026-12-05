/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 5C
   Covers: homologs-analogs, insect-metamorphosis.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  function tr(s) {
    return window.EDUSAT_SIM_LANG.translateText(s);
  }

  var DICT = {
    // ── Homologs & Analogs (homologs-analogs) DOM & UI ─────────────────────
    'Значок: одно происхождение и разное происхождение':
      'Belgisi: bir xil kelib chiqish va har xil kelib chiqish',
    'Набор пар': 'Juftliklar toʻplami',
    'Какие это органы': 'Bular qanday organlar',
    'Пары — из конспекта NeoFamily ·':
      'Juftliklar — EduSAT Academy konspektidan ·',
    'Гомологичные': 'Gomologik',
    'гомологичные': 'gomologik',
    'Аналогичные': 'Analogik',
    'аналогичные': 'analogik',
    'Растения · гомологичные': 'Oʻsimliklar · gomologik',
    'Растения · аналогичные': 'Oʻsimliklar · analogik',
    'Животные · гомологичные': 'Hayvonlar · gomologik',
    'Животные · аналогичные': 'Hayvonlar · analogik',
    'Без единой ошибки. Запустите новый раунд: тренажёр подберёт пары, которые встречались реже.':
      'Bitta ham xatosiz. Yangi raundni boshlang: trenajyor kamroq uchragan juftliklarni tanlab beradi.',
    'Пары с ошибками — ниже. «Повторить ошибки» — ещё раз только эти пары.':
      'Xatoli juftliklar — quyida. «Xatolarni takrorlash» — yana faqat shu juftliklar.',
    'Сбросить сохранённую статистику по всем парам?':
      'Barcha juftliklar boʻyicha saqlangan statistika tiklansinmi?',

    // ── Homologs & Analogs: Pair Titles & Subheadings ──────────────────────
    'выросты коры': 'poʻstloq oʻsimtalari',
    'семя': 'urugʻ',
    'плод': 'meva',
    'гаметофит (n)': 'gametofit (n)',
    'оплодотворение (3n)': 'urugʻlanish (3n)',
    'Моллюски': 'Mollyuskalar',
    'Кишечнополостные': 'Boʻshliqichlilar',
    'Плоские черви': 'Yassi chuvalchanglar',
    'Иглокожие': 'Ignatanlilar',
    'Кольчатые черви': 'Halqali chuvalchanglar',

    'Клубень георгина и боковые корни ромашки (корни)':
      'Georgin tugunagi va romashka yon ildizlari (ildizlar)',
    'Клубень|георгина': 'Tugunak|georgin',
    'Боковые корни|ромашки': 'Yon ildizlar|romashka',
    'Оба — корни. Функции разные: у георгина — запас веществ, у ромашки — всасывание воды.':
      'Ikkalasi ham — ildizlar. Funksiyalari har xil: georginda — moddalar zaxirasi, romashkada — suv shimish.',

    'Корнеплод моркови и главный корень астры (корни)':
      'Sabzi ildizmevasi va astra asosiy ildizi (ildizlar)',
    'Корнеплод|моркови': 'Ildizmeva|sabzi',
    'Главный корень|астры': 'Asosiy ildiz|astra',
    'Оба — главные корни: у моркови главный корень утолщён и запасает вещества.':
      'Ikkalasi ham — asosiy ildizlar: sabzining asosiy ildizi yoʻgʻonlashgan va moddalarni zaxiralaydi.',

    'Корнеплод репы и корень одуванчика (корни)':
      'Sholgʻom ildizmevasi va qoʻqioʻt ildizi (ildizlar)',
    'Корнеплод|репы': 'Ildizmeva|sholgʻom',
    'Корень|одуванчика': 'Ildiz|qoʻqioʻt',
    'Оба — корни, и функция одна: толстый главный корень запасает питательные вещества.':
      'Ikkalasi ham — ildizlar, funksiyasi ham bir xil: yoʻgʻon asosiy ildiz oziq moddalarni zaxiralaydi.',

    'Клубень картофеля и ус земляники (побеги)':
      'Kartoshka tugunagi va qulupnay jingalagi (novdalar)',
    'Клубень|картофеля': 'Tugunak|kartoshka',
    'Ус|земляники': 'Jingalak|qulupnay',
    'Оба — побеги, на обоих есть почки. Клубень запасает вещества, ус — для размножения.':
      'Ikkalasi ham — novdalar, ikkalasida ham kurtaklar bor. Tugunak moddalarni zaxiralaydi, jingalak — koʻpayish uchun.',

    'Корневище ландыша и клубни картофеля (побеги)':
      'Marvaridgul ildizpoyasi va kartoshka tugunaklari (novdalar)',
    'Корневище|ландыша': 'Ildizpoya|marvaridgul',
    'Клубни|картофеля': 'Tugunaklar|kartoshka',
    'Оба — подземные побеги с почками; функция одна — запас веществ.':
      'Ikkalasi ham — kurtakli yer osti novdalari; funksiyasi bir xil — moddalar zaxirasi.',

    'Клубень картофеля и луковица тюльпана (побеги)':
      'Kartoshka tugunagi va lola piyozi (novdalar)',
    'Луковица|тюльпана': 'Piyozbosh|lola',
    'Оба — побеги: у клубня — почки-«глазки», у луковицы — донце (стебель) и чешуи (листья).':
      'Ikkalasi ham — novdalar: tugunakda — «koʻzcha» kurtaklar, piyozboshda — tubcha (poya) va tangachalar (barglar).',

    'Корневище ландыша и побег примулы (побеги)':
      'Marvaridgul ildizpoyasi va primula novdasi (novdalar)',
    'Побег|примулы': 'Novda|primula',
    'Оба — побеги: корневище — подземный побег с почками и чешуйками, хоть и похоже на корень.':
      'Ikkalasi ham — novdalar: ildizpoya — garchi ildizga oʻxshasa ham, kurtak va tangachali yer osti novdasidir.',

    'Шишки ели и стробила хвоща (побеги)':
      'Qoraqaragʻay qubbalari va qirqboʻgʻim strobili (novdalar)',
    'Шишки|ели': 'Qubbalar|qoraqaragʻay',
    'Стробилы|хвоща': 'Strobillar|qirqboʻgʻim',
    'Оба — видоизменённые побеги: укороченная ось с чешуями; функция одна — размножение.':
      'Ikkalasi ham — shakli oʻzgargan novdalar: tangachali qisqargan oʻq; funksiyasi bir xil — koʻpayish.',

    'Вайя папоротника и побег сосны (побеги)':
      'Qirqquloq vayyasi va qaragʻay novdasi (novdalar)',
    'Вайя|папоротника': 'Vayya|qirqquloq',
    'Побег|сосны': 'Novda|qaragʻay',
    'Оба — побеги: вайя только похожа на лист — она стеблевого происхождения и растёт верхушкой.':
      'Ikkalasi ham — novdalar: vayya faqat bargga oʻxshaydi — u poya kelib chiqishiga ega va uchidan oʻsadi.',

    'Колючка кактуса и ловчий аппарат росянки (листья)':
      'Kaktus tikanagi va shudringoʻt tutqich apparati (barglar)',
    'Колючка|кактуса': 'Tikanak|kaktus',
    'Ловчий аппарат|росянки': 'Tutqich apparati|shudringoʻt',
    'Оба — листья. Функции разные: колючка защищает, ловчий лист росянки ловит насекомых.':
      'Ikkalasi ham — barglar. Funksiyalari har xil: tikanak himoya qiladi, shudringoʻtning tutqich bargi hasharotlarni tutadi.',

    'Колючки кактуса и усики гороха (листья)':
      'Kaktus tikanaklari va noʻxat gajaklari (barglar)',
    'Колючки|кактуса': 'Tikanaklar|kaktus',
    'Усики|гороха': 'Gajaklar|noʻxat',
    'Оба — листья. Функции разные: колючки защищают, усики гороха цепляются за опору.':
      'Ikkalasi ham — barglar. Funksiyalari har xil: tikanaklar himoya qiladi, noʻxat gajaklari tayanchga ilashadi.',

    'Иголка кактуса и лист яблони (листья)':
      'Kaktus ignasi va olma bargi (barglar)',
    'Иголка|кактуса': 'Igna|kaktus',
    'Лист|яблони': 'Barg|olma',
    'Оба — листья. Функции разные: иголка защищает и бережёт воду, лист яблони фотосинтезирует.':
      'Ikkalasi ham — barglar. Funksiyalari har xil: igna himoya qiladi va suvni tejaydi, olma bargi fotosintez qiladi.',

    'Листья паслена и усы гороха (листья)':
      'Ituzum barglari va noʻxat gajaklari (barglar)',
    'Листья|паслёна': 'Barglar|ituzum',
    'Оба — листья. Функции разные: лист паслёна фотосинтезирует, усики гороха цепляются за опору.':
      'Ikkalasi ham — barglar. Funksiyalari har xil: ituzum bargi fotosintez qiladi, noʻxat gajaklari tayanchga ilashadi.',

    'Стеблевые чешуи хвоща и колючки барбариса (листья)':
      'Qirqboʻgʻim poya tangachalari va zirk tikanaklari (barglar)',
    'Стеблевые чешуи|хвоща': 'Poya tangachalari|qirqboʻgʻim',
    'Колючки|барбариса': 'Tikanaklar|zirk',
    'Оба — листья: у хвоща они стали мелкими чешуйками на стебле, у барбариса — колючками.':
      'Ikkalasi ham — barglar: qirqboʻgʻimda ular poyadagi mayda tangachalarga, zirkda esa — tikanaklarga aylangan.',

    'Ловчие листья росянки и сочные чешуи лука (листья)':
      'Shudringoʻt tutqich barglari va piyozning sersuv tangachalari (barglar)',
    'Ловчие листья|росянки': 'Tutqich barglar|shudringoʻt',
    'Сочные чешуи|лука': 'Sersuv tangachalar|piyoz',
    'Оба — листья. Функции разные: росянка ловит насекомых, чешуи луковицы запасают вещества.':
      'Ikkalasi ham — barglar. Funksiyalari har xil: shudringoʻt hasharotlarni tutadi, piyozbosh tangachalari moddalarni zaxiralaydi.',

    'Лепестки розы и листья капусты (листья)':
      'Atirgul tojbarglari va karam barglari (barglar)',
    'Лепестки|розы': 'Tojbarglar|atirgul',
    'Листья|капусты': 'Barglar|karam',
    'Оба — листья: лепестки привлекают опылителей, листья кочана капусты запасают вещества.':
      'Ikkalasi ham — barglar: tojbarglar changlatuvchilarni jalb qiladi, karam boshining barglari moddalarni zaxiralaydi.',

    'Листья и прицветники бугенвиллии (листья)':
      'Bugenvilliya barglari va guloldi barglari (barglar)',
    'Листья|бугенвиллии': 'Barglar|bugenvilliya',
    'Прицветники|бугенвиллии': 'Guloldi barglari|bugenvilliya',
    'Оба — листья: яркие прицветники привлекают опылителей, обычные листья фотосинтезируют.':
      'Ikkalasi ham — barglar: yorqin guloldi barglari changlatuvchilarni jalb qiladi, oddiy barglar fotosintez qiladi.',

    'Клубень картофеля и клубень георгина (побег-корень)':
      'Kartoshka tugunagi va georgin tugunagi (novda-ildiz)',
    'У картофеля клубень — побег (есть почки-«глазки»), у георгина — корень; функция одна — запас веществ.':
      'Kartoshkada tugunak — novda («koʻzcha» kurtaklari bor), georginda — ildiz; funksiyasi bir xil — moddalar zaxirasi.',

    'Луковица тюльпана и корнеплод свёклы (побег-корень)':
      'Lola piyozi va lavlagi ildizmevasi (novda-ildiz)',
    'Корнеплод|свёклы': 'Ildizmeva|lavlagi',
    'Луковица — укороченный побег (донце и чешуи), корнеплод — корень; функция одна — запас веществ.':
      'Piyozbosh — qisqargan novda (tubcha va tangachalar), ildizmeva — ildiz; funksiyasi bir xil — moddalar zaxirasi.',

    'Колючки боярышника и колючки барбариса (побег-лист)':
      'Doʻlana tikanaklari va zirk tikanaklari (novda-barg)',
    'Колючки|боярышника': 'Tikanaklar|doʻlana',
    'Колючка боярышника — побег (растёт из пазухи листа), барбариса — лист; функция одна — защита.':
      'Doʻlana tikanagi — novda (barg qoʻltigʻidan oʻsadi), zirkniki — barg; funksiyasi bir xil — himoya.',

    'Усики гороха и усики винограда (лист-побег)':
      'Noʻxat gajaklari va uzum jingalaklari (barg-novda)',
    'Усики|винограда': 'Jingalaklar|uzum',
    'Усики гороха — часть листа, усики винограда — побеги; функция одна — цепляться за опору.':
      'Noʻxat gajaklari — barg qismi, uzum jingalaklari — novdalar; funksiyasi bir xil — tayanchga ilashish.',

    'Колючки барбариса и выросты стебля ежевики (лист-выросты коры)':
      'Zirk tikanaklari va maymunjon poya oʻsimtalari (barg-poʻstloq oʻsimtalari)',
    'Выросты стебля|ежевики': 'Poya oʻsimtalari|maymunjon',
    'Колючки барбариса — листья, шипы ежевики — выросты коры, а не орган; функция одна — защита.':
      'Zirk tikanaklari — barglar, maymunjon tikanlari — organ emas, poʻstloq oʻsimtalari; funksiyasi bir xil — himoya.',

    'Шипы розы и иголки кактуса (выросты коры-лист)':
      'Atirgul tikanlari va kaktus ignalari (poʻstloq oʻsimtalari-barg)',
    'Шипы|розы': 'Tikanlar|atirgul',
    'Иголки|кактуса': 'Ignalar|kaktus',
    'Шипы розы — выросты коры (легко отламываются), иголки кактуса — листья; функция одна — защита.':
      'Atirgul tikanlari — poʻstloq oʻsimtalari (oson sinadi), kaktus ignalari — barglar; funksiyasi bir xil — himoya.',

    'Шипы розы и колючки боярышника (выросты коры-побег)':
      'Atirgul tikanlari va doʻlana tikanaklari (poʻstloq oʻsimtalari-novda)',
    'Шипы розы — выросты коры, колючки боярышника — побеги; функция одна — защита.':
      'Atirgul tikanlari — poʻstloq oʻsimtalari, doʻlana tikanaklari — novdalar; funksiyasi bir xil — himoya.',

    'Шип крыжовника и игла кактуса (выросты коры-лист)':
      'Krijovnik tikani va kaktus ignasi (poʻstloq oʻsimtalari-barg)',
    'Шип|крыжовника': 'Tikan|krijovnik',
    'Игла|кактуса': 'Igna|kaktus',
    'Шип крыжовника — вырост коры, игла кактуса — лист; функция одна — защита.':
      'Krijovnik tikani — poʻstloq oʻsimtasi, kaktus ignasi — barg; funksiyasi bir xil — himoya.',

    'Корнеплод моркови и корневище папоротника (корень-побег)':
      'Sabzi ildizmevasi va qirqquloq ildizpoyasi (ildiz-novda)',
    'Корневище|папоротника': 'Ildizpoya|qirqquloq',
    'Корнеплод — корень, корневище — подземный побег (есть почки); функция одна — запас веществ.':
      'Ildizmeva — ildiz, ildizpoya — yer osti novda (kurtaklari bor); funksiyasi bir xil — moddalar zaxirasi.',

    'Корень мака и корневище ландыша (корень-побег)':
      'Koʻknor ildizi va marvaridgul ildizpoyasi (ildiz-novda)',
    'Корень|мака': 'Ildiz|koʻknor',
    'Корневище только похоже на корень: это подземный побег — на нём есть почки и чешуйки.':
      'Ildizpoya faqat ildizga oʻxshaydi: bu yer osti novda — unda kurtaklar va tangachalar bor.',

    'Споры мха и семена сосны (споры-семена)':
      'Yoʻsin sporalari va qaragʻay urugʻlari (sporalar-urugʻlar)',
    'Споры|мха': 'Sporalar|yoʻsin',
    'Семена|сосны': 'Urugʻlar|qaragʻay',
    'Спора — одна клетка, семя — многоклеточное, с зародышем; функция одна — размножение и расселение.':
      'Spora — bitta hujayra, urugʻ — koʻp hujayrali, murtakli; funksiyasi bir xil — koʻpayish va tarqalish.',

    'Эндосперм голосеменных и эндосперм покрытосеменных (гаплоидный женский гаметофит и триплоидный результат слияния спермия и диплоидной центральной клетки зародышевого мешка)':
      'Ochiq urugʻlilar endospermi va yopiq urugʻlilar endospermi (gaploid urgʻochi gametofit hamda spermiy va murtak xaltasining diploid markaziy hujayrasi qoʻshilishining triploid natijasi)',
    'Эндосперм|голосеменных': 'Endosperm|ochiq urugʻlilar',
    'Эндосперм|покрытосеменных': 'Endosperm|yopiq urugʻlilar',
    'Голосеменные: гаметофит (n); цветковые: спермий + центральная клетка (3n). Оба питают зародыш.':
      'Ochiq urugʻlilar: gametofit (n); gulli oʻsimliklar: spermiy + markaziy hujayra (3n). Ikkalasi ham murtakni oziqlantiradi.',

    'Кедровые орешки и грецкие орехи (семена и плоды)':
      'Kedr yongʻoqchalari va grek yongʻoqlari (urugʻlar va mevalar)',
    'Кедровые орешки': 'Kedr yongʻoqchalari',
    'Грецкие орехи': 'Grek yongʻoqlari',
    'Кедровый «орешек» — семя (у голосеменных плодов нет), грецкий орех — плод; оба защищают зародыш.':
      'Kedr «yongʻoqchasi» — urugʻ (ochiq urugʻlilarda meva boʻlmaydi), grek yongʻogʻi — meva; ikkalasi ham murtakni himoya qiladi.',

    'Волосы человека и шерсть собаки': 'Odam sochi va it juni',
    'Волосы|человека': 'Soch|odam',
    'Шерсть|собаки': 'Jun|it',
    'Оба — хордовые: волосы и шерсть — одно и то же роговое образование кожи млекопитающих.':
      'Ikkalasi ham — xordalilar: soch va jun — sutemizuvchilar terisining aynan bir xil muguz hosilasi.',

    'Когти кошки и ногти обезьяны': 'Mushuk changallari va maymun tirnoqlari',
    'Когти|кошки': 'Changallar|mushuk',
    'Ногти|обезьяны': 'Tirnoqlar|maymun',
    'Оба — хордовые: когти и ногти — роговые пластинки на концах пальцев; функции разные.':
      'Ikkalasi ham — xordalilar: changal va tirnoqlar — barmoq uchlaridagi muguz plastinkalar; funksiyalari har xil.',

    'Чешуя ящерицы и перо птицы': 'Kaltakesak tangachasi va qush pati',
    'Чешуя|ящерицы': 'Tangacha|kaltakesak',
    'Перо|птицы': 'Pat|qush',
    'Оба — хордовые: перо — роговое образование кожи, как чешуя рептилий. Функции разные.':
      'Ikkalasi ham — xordalilar: pat — xuddi sudralib yuruvchilar tangachasi kabi terining muguz hosilasi. Funksiyalari har xil.',

    'Роговые чешуи ящерицы и панциря черепахи':
      'Kaltakesak va toshbaqa kosasining muguz tangachalari',
    'Роговые чешуи|ящерицы': 'Muguz tangachalar|kaltakesak',
    'Роговые чешуи|панциря черепахи': 'Muguz tangachalar|toshbaqa kosasi',
    'Оба — хордовые, пресмыкающиеся: роговые чешуи кожи; функция одна — защита.':
      'Ikkalasi ham — xordalilar, sudralib yuruvchilar: terining muguz tangachalari; funksiyasi bir xil — himoya.',

    'Чешуя акулы и зубы акулы': 'Akula tangachasi va akula tishlari',
    'Чешуя|акулы': 'Tangacha|akula',
    'Зубы|акулы': 'Tishlar|akula',
    'Зубы акулы — видоизменённые чешуи кожи. Функции разные: защита тела и захват добычи.':
      'Akula tishlari — terining shakli oʻzgargan tangachalari. Funksiyalari har xil: tanani himoya qilish va oʻljani tutish.',

    'Передние конечности лошади и крылья птицы':
      'Otning oldingi oyoqlari va qush qanotlari',
    'Передние конечности|лошади': 'Oldingi oyoqlar|ot',
    'Крылья|птицы': 'Qanotlar|qush',
    'Оба — хордовые: крыло — видоизменённая передняя конечность. Функции разные — бег и полёт.':
      'Ikkalasi ham — xordalilar: qanot — shakli oʻzgargan oldingi oyoq. Funksiyalari har xil — yugurish va uchish.',

    'Передние конечности дельфина и грудные плавники рыбы':
      'Delfinning oldingi oyoqlari va baliqning koʻkrak suzgichlari',
    'Передние конечности|дельфина': 'Oldingi oyoqlar|delfin',
    'Грудные плавники|рыбы': 'Koʻkrak suzgichlari|baliq',
    'Оба — хордовые: конечность гомологична плавнику. А сходство формы из-за жизни в воде — конвергенция.':
      'Ikkalasi ham — xordalilar: oyoq suzgichga gomologikdir. Suvda yashash tufayli shakl oʻxshashligi esa — konvergensiya.',

    'Крыло птицы и ласты кита': 'Qush qanoti va kit kurakoyoqlari',
    'Крыло|птицы': 'Qanot|qush',
    'Ласты|кита': 'Kurakoyoqlar|kit',
    'Оба — хордовые: крыло и ласт — передние конечности. Функции разные — полёт и плавание.':
      'Ikkalasi ham — xordalilar: qanot va kurakoyoq — oldingi oyoqlar. Funksiyalari har xil — uchish va suzish.',

    'Предплечье лягушки и курицы': 'Baqa va tovuq bilagi',
    'Предплечье|лягушки': 'Bilak|baqa',
    'Предплечье|курицы': 'Bilak|tovuq',
    'Оба — хордовые: предплечье — один и тот же отдел передней конечности, у курицы — в крыле.':
      'Ikkalasi ham — xordalilar: bilak — oldingi oyoqning aynan bir boʻlimi, tovuqda — qanot tarkibida.',

    'Ноги мыши и крылья летучей мыши': 'Sichqon oyoqlari va koʻrshapalak qanotlari',
    'Ноги|мыши': 'Oyoqlar|sichqon',
    'Крылья|летучей мыши': 'Qanotlar|koʻrshapalak',
    'Оба — хордовые: крыло летучей мыши — передняя конечность с перепонкой между пальцами.':
      'Ikkalasi ham — xordalilar: koʻrshapalak qanoti — barmoqlari orasida pardasi bor oldingi oyoq.',

    'Передние конечности совы и передние конечности летучей мыши':
      'Boyoʻgʻlining oldingi oyoqlari va koʻrshapalakning oldingi oyoqlari',
    'Передние конечности|совы': 'Oldingi oyoqlar|boyoʻgʻli',
    'Передние конечности|летучей мыши': 'Oldingi oyoqlar|koʻrshapalak',
    'Оба — хордовые: одна и та же передняя конечность. А плоскости крыла аналогичны: перья и кожная перепонка.':
      'Ikkalasi ham — xordalilar: aynan bir xil oldingi oyoq. Qanot yuzalari esa analogik: patlar va teri pardasi.',

    'Задние конечности кенгуру и задние конечности тушканчика':
      'Kenguruning orqa oyoqlari va qoʻshoyoqning orqa oyoqlari',
    'Задние конечности|кенгуру': 'Orqa oyoqlar|kenguru',
    'Задние конечности|тушканчика': 'Orqa oyoqlar|qoʻshoyoq',
    'Оба — хордовые: один и тот же орган, и функция одна — прыжки.':
      'Ikkalasi ham — xordalilar: aynan bir organ va funksiyasi bir xil — sakrash.',

    'Ласты ихтиозавра и рука человека': 'Ixtiozavr kurakoyoqlari va odam qoʻli',
    'Ласты|ихтиозавра': 'Kurakoyoqlar|ixtiozavr',
    'Рука|человека': 'Qoʻl|odam',
    'Оба — хордовые: ласт ихтиозавра и рука — передние конечности. Функции разные.':
      'Ikkalasi ham — xordalilar: ixtiozavr kurakoyogʻi va qoʻl — oldingi oyoqlar. Funksiyalari har xil.',

    'Нос обезьяны и хобот слона': 'Maymun burni va fil xartumi',
    'Нос|обезьяны': 'Burun|maymun',
    'Хобот|слона': 'Xartum|fil',
    'Оба — хордовые: хобот — нос, сросшийся с верхней губой; слон им ещё и хватает.':
      'Ikkalasi ham — xordalilar: xartum — yuqori lab bilan qoʻshilib ketgan burun; fil u bilan ushlaydi ham.',

    'Стремечко рептилий и человека': 'Sudralib yuruvchilar va odam uzangisi',
    'Стремечко|рептилий': 'Uzangi suyakcha|sudralib yuruvchilar',
    'Стремечко|человека': 'Uzangi suyakcha|odam',
    'Оба — хордовые: стремечко — слуховая косточка среднего уха (у рептилий она одна).':
      'Ikkalasi ham — xordalilar: uzangi — oʻrta quloqning eshitish suyakchasi (sudralib yuruvchilarda u bitta).',

    'Киль летучей мыши и киль птицы': 'Koʻrshapalak toʻsh toji va qush toʻsh toji',
    'Киль|летучей мыши': 'Toʻsh toji|koʻrshapalak',
    'Киль|птицы': 'Toʻsh toji|qush',
    'Оба — хордовые: киль — вырост грудины, к нему крепятся мышцы крыльев.':
      'Ikkalasi ham — xordalilar: toʻsh toji (kil) — toʻsh suyagining oʻsimtasi, unga qanot mushaklari birikadi.',

    'Хвост бобра и хвост белки': 'Qunduz dumi va olmaxon dumi',
    'Хвост|бобра': 'Dum|qunduz',
    'Хвост|белки': 'Dum|olmaxon',
    'Оба — хордовые: хвост — один и тот же орган. Функции разные: руль в воде и балансир в прыжке.':
      'Ikkalasi ham — xordalilar: dum — aynan bir organ. Funksiyalari har xil: suvda rul va sakrashda muvozanat saqlagich.',

    'Антенны рака и хелицеры паука': 'Qisqichbaqa moʻylovlari va oʻrgimchak xelitseralari',
    'Антенны|рака': 'Moʻylovlar|qisqichbaqa',
    'Хелицеры|паука': 'Xelitseralar|oʻrgimchak',
    'Оба — членистоногие: антенны и хелицеры — видоизменённые головные конечности.':
      'Ikkalasi ham — boʻgʻimoyoqlilar: moʻylovlar va xelitseralar — shakli oʻzgargan bosh oyoqchalari.',

    'Конечности рака и конечности пчелы': 'Qisqichbaqa oyoqlari va ari oyoqlari',
    'Конечности|рака': 'Oyoqlar|qisqichbaqa',
    'Конечности|пчелы': 'Oyoqlar|ari',
    'Оба — членистоногие: членистые конечности — один и тот же орган.':
      'Ikkalasi ham — boʻgʻimoyoqlilar: boʻgʻimli oyoqlar — aynan bir organ.',

    'Роющие конечности крота и медведки': 'Krot va buzoqboshining qazuvchi oyoqlari',
    'Роющие конечности|крота': 'Qazuvchi oyoqlar|krot',
    'Роющие конечности|медведки': 'Qazuvchi oyoqlar|buzoqboshi',
    'Крот — хордовое, медведка — насекомое: конечности разного строения, функция одна — рыть.':
      'Krot — xordali, buzoqboshi — hasharot: oyoqlar tuzilishi har xil, funksiyasi bir xil — qazish.',

    'Крылья птицы и крылья бабочки': 'Qush qanotlari va kapalak qanotlari',
    'Крылья|бабочки': 'Qanotlar|kapalak',
    'У птицы крыло — передняя конечность, у бабочки — складка покровов; функция одна — полёт.':
      'Qushda qanot — oldingi oyoq, kapalakda — tana qoplamining burmasi; funksiyasi bir xil — uchish.',

    'Крылья воробья и саранчи': 'Chumchuq va chigirtka qanotlari',
    'Крылья|воробья': 'Qanotlar|chumchuq',
    'Крылья|саранчи': 'Qanotlar|chigirtka',
    'Крыло воробья — передняя конечность, саранчи — вырост покровов груди; функция одна — полёт.':
      'Chumchuq qanoti — oldingi oyoq, chigirtkaniki — koʻkrak qoplami oʻsimtasi; funksiyasi bir xil — uchish.',

    'Крыло летучей мыши и крыло бабочки': 'Koʻrshapalak qanoti va kapalak qanoti',
    'Крыло|летучей мыши': 'Qanot|koʻrshapalak',
    'Крыло|бабочки': 'Qanot|kapalak',
    'Крыло летучей мыши — передняя конечность, бабочки — вырост покровов; функция одна — полёт.':
      'Koʻrshapalak qanoti — oldingi oyoq, kapalakniki — qoplam oʻsimtasi; funksiyasi bir xil — uchish.',

    'Усы таракана и рыбы сома': 'Suvarak va laqqa baliq moʻylovlari',
    'Усы|таракана': 'Moʻylovlar|suvarak',
    'Усы|рыбы сома': 'Moʻylovlar|laqqa baliq',
    'У таракана усы — антенны, у сома — кожные выросты у рта; функция одна — осязание.':
      'Suvarakda moʻylovlar — antennalar, laqqa baliqda — ogʻiz atrofidagi teri oʻsimtalari; funksiyasi bir xil — tuygʻu.',

    'Глаз зайца и глаз пчелы': 'Quyon koʻzi va ari koʻzi',
    'Глаз|зайца': 'Koʻz|quyon',
    'Глаз|пчелы': 'Koʻz|ari',
    'У зайца глаз камерный, у пчелы — фасеточный, из множества глазков; функция одна — зрение.':
      'Quyonda koʻz kamerali, arida — koʻplab koʻzchalardan iborat fasetkali; funksiyasi bir xil — koʻrish.',

    'Глаза осьминога и собаки': 'Sakkizoyoq va it koʻzlari',
    'Глаза|осьминога': 'Koʻzlar|sakkizoyoq',
    'Глаза|собаки': 'Koʻzlar|it',
    'Моллюск и хордовое: глаза похожи, но развиваются из разных зачатков; функция одна — зрение.':
      'Mollyuska va xordali: koʻzlar oʻxshash, ammo har xil boshlangʻichlardan rivojlanadi; funksiyasi bir xil — koʻrish.',

    'Глаз кальмара и глаз крота': 'Kalmar koʻzi va krot koʻzi',
    'Глаз|кальмара': 'Koʻz|kalmar',
    'Глаз|крота': 'Koʻz|krot',
    'Моллюск и хордовое: глаза развиваются по-разному; функция одна — зрение.':
      'Mollyuska va xordali: koʻzlar turlicha rivojlanadi; funksiyasi bir xil — koʻrish.',

    'Плавник кита и плавник рака': 'Kit suzgichi va qisqichbaqa suzgichi',
    'Плавник|кита': 'Suzgich|kit',
    'Плавник|рака': 'Suzgich|qisqichbaqa',
    'Хвостовой плавник кита — лопасть без костей, у рака — из ножек брюшка; функция одна — плавание.':
      'Kitning dum suzgichi — suyaksiz kurak, qisqichbaqada — qorin oyoqchalaridan; funksiyasi bir xil — suzish.',

    'Жабры рака и жабры рыбы': 'Qisqichbaqa jabralari va baliq jabralari',
    'Жабры|рака': 'Jabralar|qisqichbaqa',
    'Жабры|рыбы': 'Jabralar|baliq',
    'У рака жабры — выросты у основания ног, у рыбы — на жаберных дугах; функция одна — дыхание.':
      'Qisqichbaqada jabralar — oyoqlar asosidagi oʻsimtalar, baliqda — jabra yoylarida; funksiyasi bir xil — nafas olish.',

    'Легкие лягушки и легкие паука': 'Baqa oʻpkasi va oʻrgimchak oʻpkasi',
    'Лёгкие|лягушки': 'Oʻpka|baqa',
    'Лёгкие|паука': 'Oʻpka|oʻrgimchak',
    'У лягушки лёгкие — выросты глотки, у паука — лёгочные мешки брюшка; функция одна — дыхание.':
      'Baqada oʻpka — halqum oʻsimtalari, oʻrgimchakda — qorindagi oʻpka xaltachalari; funksiyasi bir xil — nafas olish.',

    'Панцирь черепахи и раковина улитки': 'Toshbaqa kosasi va shilliqqurt chigʻanogʻi',
    'Панцирь|черепахи': 'Kosa|toshbaqa',
    'Раковина|улитки': 'Chigʻanoq|shilliqqurt',
    'Панцирь черепахи — из костей, раковину улитки выделяет мантия; функция одна — защита.':
      'Toshbaqa kosasi — suyaklardan, shilliqqurt chigʻanogʻini mantiya ajratadi; funksiyasi bir xil — himoya.',

    'Усы таракана и вибриссы кошки': 'Suvarak moʻylovlari va mushuk vibrissalari',
    'Вибриссы|кошки': 'Vibrissalar|mushuk',
    'У таракана усы — антенны, у кошки вибриссы — особые волосы; функция одна — осязание.':
      'Suvarakda moʻylovlar — antennalar, mushukda vibrissalar — maxsus tuklar; funksiyasi bir xil — tuygʻu.',

    'Щупальца осьминога и щупальца гидры': 'Sakkizoyoq paypaslagichlari va gidra paypaslagichlari',
    'Щупальца|осьминога': 'Paypaslagichlar|sakkizoyoq',
    'Щупальца|гидры': 'Paypaslagichlar|gidra',
    'У осьминога щупальца — часть ноги моллюска, у гидры — выросты тела; функция одна — ловить добычу.':
      'Sakkizoyoqda paypaslagichlar — mollyuska oyogʻining bir qismi, gidrada — tana oʻsimtalari; funksiyasi bir xil — oʻlja tutish.',

    'Глаза кальмара и глаза пчелы': 'Kalmar koʻzlari va ari koʻzlari',
    'Глаза|кальмара': 'Koʻzlar|kalmar',
    'Глаза|пчелы': 'Koʻzlar|ari',
    'У кальмара глаз камерный, у пчелы — фасеточный; функция одна — зрение.':
      'Kalmarda koʻz kamerali, arida — fasetkali; funksiyasi bir xil — koʻrish.',

    'Присоски осьминога и присоски бычьего цепня':
      'Sakkizoyoq soʻrgʻichlari va qoramol tasmasimon chuvalchangi soʻrgʻichlari',
    'Присоски|осьминога': 'Soʻrgʻichlar|sakkizoyoq',
    'Присоски|бычьего цепня': 'Soʻrgʻichlar|qoramol tasmasimoni',
    'Моллюск и плоский червь: присоски возникли независимо; функция одна — прикрепляться.':
      'Mollyuska va yassi chuvalchang: soʻrgʻichlar mustaqil paydo boʻlgan; funksiyasi bir xil — yopishish.',

    'Присоски морской звезды и кальмара': 'Dengiz yulduzi va kalmar soʻrgʻichlari',
    'Присоски|морской звезды': 'Soʻrgʻichlar|dengiz yulduzi',
    'Присоски|кальмара': 'Soʻrgʻichlar|kalmar',
    'Иглокожее и моллюск: присоски возникли независимо; функция одна — присасываться.':
      'Ignatanli va mollyuska: soʻrgʻichlar mustaqil paydo boʻlgan; funksiyasi bir xil — yopishib olish.',

    'Присоски пиявок и ленточных червей': 'Zuluklar va tasmasimon chuvalchanglar soʻrgʻichlari',
    'Присоски|пиявок': 'Soʻrgʻichlar|zuluklar',
    'Присоски|ленточных червей': 'Soʻrgʻichlar|tasmasimon chuvalchanglar',
    'Кольчатые и плоские черви — разные типы: присоски возникли независимо, функция одна.':
      'Halqali va yassi chuvalchanglar — har xil tiplar: soʻrgʻichlar mustaqil paydo boʻlgan, funksiyasi bir xil.',

    'Челюсти пиявки и челюсти насекомых': 'Zuluk jagʻlari va hasharotlar jagʻlari',
    'Челюсти|пиявки': 'Jagʻlar|zuluk',
    'Челюсти|насекомых': 'Jagʻlar|hasharotlar',
    'У насекомых челюсти — видоизменённые конечности, у пиявки — выросты глотки; функция одна — питание.':
      'Hasharotlarda jagʻlar — shakli oʻzgargan oyoqchalar, zulukda — halqum oʻsimtalari; funksiyasi bir xil — oziqlanish.',

    // ── Insect Metamorphosis (insect-metamorphosis) DOM & JS ───────────────
    'Значок: бабочка': 'Belgisi: kapalak',
    'Какое превращение': 'Qanday oʻzgarish',
    'Насекомые — из конспекта NeoFamily и банка заданий ЕГЭ ·':
      'Hasharotlar — EduSAT Academy konspekti va imtihon topshiriqlari bankidan ·',
    'Полное и неполное превращение насекомых: тренажёр ЕГЭ':
      'Hasharotlarning toʻliq va chala oʻzgarishi: mashq trenajyori',
    'Полное': 'Toʻliq',
    'полное': 'toʻliq',
    'Неполное': 'Chala',
    'неполное': 'chala',
    'превращение': 'oʻzgarish',
    'Полное превращение': 'Toʻliq oʻzgarish',
    'Неполное превращение': 'Chala oʻzgarish',
    'Без единой ошибки. Запустите новый раунд: тренажёр подберёт тех, кто встречался реже.':
      'Bitta ham xatosiz. Yangi raundni boshlang: trenajyor kamroq uchraganlarini tanlab beradi.',
    'Личинка не похожа на взрослое насекомое (имаго); в куколке её тело перестраивается.':
      'Lichinka voyaga yetgan hasharotga (imago) oʻxshamaydi; gʻumbakda uning tanasi qayta quriladi.',
    'Куколки нет: личинка похожа на взрослое насекомое (имаго), отличается размерами и недоразвитием некоторых органов.':
      'Gʻumbak yoʻq: lichinka voyaga yetgan hasharotga (imago) oʻxshaydi, oʻlchami va ayrim organlarining toʻliq rivojlanmaganligi bilan farqlanadi.',
    'Жесткокрылые': 'Qattiqqanotlilar',
    'жуки': 'qoʻngʻizlar',
    'жук': 'qoʻngʻiz',
    'майский жук': 'may qoʻngʻizi',
    'колорадский жук': 'kolorado qoʻngʻizi',
    'божья коровка': 'xonqizi',
    'жук навозничек': 'goʻngqoʻngʻiz',
    'Двукрылые': 'Ikki qanotlilar',
    'мухи': 'pashshalar',
    'муха': 'pashsha',
    'комары': 'chivinlar',
    'комар': 'chivin',
    'слепни': 'soʻnalar',
    'слепень': 'soʻna',
    'оводы': 'boʻkalar',
    'овод': 'boʻka',
    'комнатная муха': 'uy pashshasi',
    'дрозофила': 'drozofila',
    'малярийный комар': 'bezgak chivini',
    'Перепончатокрылые': 'Pardaqanotlilar',
    'пчёлы': 'asalarilar',
    'пчела': 'asalari',
    'осы': 'arilar',
    'оса': 'ari',
    'шмели': 'tukli arilar',
    'шмель': 'tukli ari',
    'шершни': 'qovoqarilar',
    'шершень': 'qovoqari',
    'муравьи': 'chumolilar',
    'муравей': 'chumoli',
    'медоносная пчела': 'asalchi ari',
    'лесной муравей': 'oʻrmon chumolisi',
    'Чешуекрылые': 'Tangachaqanotlilar',
    'бабочки': 'kapalaklar',
    'гусеница': 'kapalak qurti',
    'бабочка': 'kapalak',
    'Гусеница — это личинка: не похожа на бабочку (имаго); в куколке её тело перестраивается.':
      'Kapalak qurti — bu lichinka: kapalakka (imago) oʻxshamaydi; gʻumbakda uning tanasi qayta quriladi.',
    'капустная белянка': 'karam kapalagi',
    'бабочка-крапивница': 'qichitqi kapalagi',
    'махаон': 'maxaon',
    'бабочка репейница': 'qariqiz kapalagi',
    'тутовый шелкопряд': 'tut ipak qurti',
    'непарный шелкопряд': 'tengsiz ipak qurti',
    'Блохи': 'Burgalar',
    'блоха': 'burga',
    'Личинка червеобразная, без ног — не похожа на взрослую блоху; в куколке её тело перестраивается.':
      'Lichinkasi chuvalchangsimon, oyoqsiz — voyaga yetgan burgaga oʻxshamaydi; gʻumbakda uning tanasi qayta quriladi.',
    'блоха человеческая': 'odam burgasi',
    'Стрекозы': 'Ninachilar',
    'стрекоза': 'ninachi',
    'Куколки нет: личинка живёт в воде, после последней линьки из неё выходит взрослая стрекоза.':
      'Gʻumbak yoʻq: lichinka suvda yashaydi, oxirgi tullashdan keyin undan voyaga yetgan ninachi chiqadi.',
    'стрекоза коромысло': 'koromyslo ninachisi',
    'Прямокрылые': 'Toʻgʻriqanotlilar',
    'саранча': 'chigirtka',
    'кузнечики': 'temirchaklar',
    'кузнечик': 'temirchak',
    'медведки': 'buzoqboshilar',
    'медведка': 'buzoqboshi',
    'сверчки': 'chirildoqlar',
    'сверчок': 'chirildoq',
    'зелёный кузнечик': 'yashil temirchak',
    'перелётная саранча': 'uchuvchi chigirtka',
    'итальянская саранча': 'italyan chigirtkasi',
    'Равнокрылые': 'Tengqanotlilar',
    'цикады': 'sikadalar',
    'цикада': 'sikada',
    'тля': 'oʻsimlik biti',
    'Клопы': 'Qandalalar',
    'полужесткокрылые': 'yarim qattiqqanotlilar',
    'клоп': 'qandala',
    'постельный клоп': 'toʻshak qandalasi',
    'клоп-солдатик': 'askar qandala',
    'клоп вредная черепашка': 'zararli xasva qandalasi',
    'Тараканы': 'Suvaraklar',
    'таракан': 'suvarak',
    'рыжий таракан': 'malla suvarak',
    'чёрный таракан': 'qora suvarak',
    'Вши': 'Bitlar',
    'вошь': 'bit',
    'Куколки нет: личинка похожа на взрослую вошь, только мельче.':
      'Gʻumbak yoʻq: lichinka voyaga yetgan bitga oʻxshaydi, faqat kichikroq.',
    'Богомолы': 'Beshiktervatarlar',
    'богомол': 'beshiktervatar',
    'Термиты': 'Termitlar',
    'термит': 'termit',
    'Куколки нет: личинка похожа на взрослого термита, только мельче.':
      'Gʻumbak yoʻq: lichinka voyaga yetgan termitga oʻxshaydi, faqat kichikroq.'
  };

  var REGEX = [
    // homologs-analogs dynamic templates
    [/^(\d+)\s*<small>из\s+(\d+)\s+(?:пары|пар)\s+верно<\/small>$/, function (_, ok, n) {
      return ok + ' <small>' + n + ' ta juftlikdan toʻgʻri</small>';
    }],
    [/^Пара:\s*(.+)$/, function (_, rest) {
      return 'Juftlik: ' + tr(rest);
    }],
    [/^в наборе:\s*(\d+)\s+(?:пара|пары|пар)$/, function (_, n) {
      return 'toʻplamda: ' + n + ' ta juftlik';
    }],

    // insect-metamorphosis dynamic templates & concatenated labels
    [/^<span class="alt">,\s*или\s*([^<]+)<\/span>$/, function (_, alt) {
      return '<span class="alt">, yoki ' + tr(alt) + '</span>';
    }],
    [/^,\s*или\s+(.+)$/, function (_, alt) {
      return ', yoki ' + tr(alt);
    }],
    [/^<button type="button" class="opt" data-c="([^"]+)" aria-label="(\d+):\s*([^"]+)"><span class="t">([^<]+)<\/span><span class="s">превращение<\/span><\/button>$/, function (_, c, idx, lng, nm) {
      return '<button type="button" class="opt" data-c="' + c + '" aria-label="' + idx + ': ' + tr(lng) + '"><span class="t">' + tr(nm) + '</span><span class="s">oʻzgarish</span></button>';
    }],
    [/^(?:Отряд|отряд)\s+(.+)$/, function (_, ord) {
      return tr(ord) + ' turkumi';
    }],
    [/^(\d+):\s*(Полное|Неполное)\s+превращение$/i, function (_, idx, kind) {
      return idx + ': ' + tr(kind) + ' oʻzgarish';
    }]
  ];

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
