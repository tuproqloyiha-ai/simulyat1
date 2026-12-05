/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 5B
   Covers: gametogenesis, embryogenesis, germ-layers.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  function tr(s) {
    return window.EDUSAT_SIM_LANG.translateText(s);
  }

  var DICT = {
    // ── Gametogenesis (gametogenesis) DOM & UI ─────────────────────────────
    'Значок: сперматозоид у яйцеклетки': 'Belgisi: tuxum hujayra yonidagi spermatozoid',
    'Учебная сцена: гаметогенез': 'Oʻquv sahnasi: gametogenez',
    'Фазы гаметогенеза': 'Gametogenez fazalari',
    'Схема гаметогенеза по фазам: клетки, их хромосомы и набор n и c':
      'Gametogenezning fazalar boʻyicha sxemasi: hujayralar, ularning xromosomalari hamda n va c toʻplami',

    // ── Gametogenesis: Buttons, Labels, Tabs ───────────────────────────────
    'Семенник': 'Urugʻdon',
    'Яичник': 'Tuxumdon',
    'Созревание': 'Yetilish',
    'Формирование': 'Shakllanish',
    'Обзор': 'Umumiy koʻrinish',
    'Внутрь семенника': 'Urugʻdon ichiga',
    'Стенка канальца': 'Kanalcha devori',
    'Фаза размножения': 'Koʻpayish fazasi',
    'Фаза размножения: митоз': 'Koʻpayish fazasi: mitoz',
    'Митоз ещё раз': 'Yana mitoz',
    'Фаза роста': 'Oʻsish fazasi',
    'Фаза созревания': 'Yetilish fazasi',
    'Фаза формирования': 'Shakllanish fazasi',
    'Акросома и жгутик': 'Akrosoma va xivchin',
    'Ядро уплотняется': 'Yadro zichlashadi',
    'Лишняя цитоплазма': 'Ortiqcha sitoplazma',
    'К обзору': 'Umumiy koʻrinishga',
    'Внутрь яичника': 'Tuxumdon ichiga',
    'Фолликул крупно': 'Follikul yirik planda',
    'Овуляция': 'Ovulyatsiya',
    'Путь сперматозоидов': 'Spermatozoidlar yoʻli',
    'Слияние ядер': 'Yadrolarning qoʻshilishi',
    'Из зиготы — тело': 'Zigotadan — tana',
    'В маточную трубу': 'Bachadon nayiga',
    'Сперматозоиды у яйцеклетки': 'Tuxum hujayra yonidagi spermatozoidlar',
    'Акросомная реакция': 'Akrosoma reaksiyasi',
    'Мейоз II завершается': 'Meyoz II yakunlanadi',
    'Заглянуть в ядра': 'Yadrolarga qarash',
    'Где идёт': 'Qayerda kechadi',
    'Срез семенника': 'Urugʻdon kesmasi',
    'Яичник в разрезе': 'Tuxumdon kesmada',
    'Овоцит в фолликуле': 'Follikuldagi ovotsit',
    'Митоз сперматогония': 'Spermatogoniy mitozi',
    'Четвёртый митоз': 'Toʻrtinchi mitoz',
    'Сперматоцит I порядка': 'I tartib spermatotsit',
    'Сперматида': 'Spermatida',
    'Сперматозоид готов': 'Spermatozoid tayyor',
    'Весь путь': 'Butun yoʻl',
    'Идёт постоянно': 'Doimiy davom etadi',
    'Митоз овогония': 'Ovogoniy mitozi',
    'Митозы — только до рождения': 'Mitozlar — faqat tugʻilishgacha',
    'Овоцит I порядка': 'I tartib ovotsit',
    'Профаза I — и остановка': 'Profaza I — va toʻxtash',
    'Цикл яичника': 'Tuxumdon sikli',
    'Где встречаются гаметы': 'Gametalar qayerda uchrashadi',
    'Ампула маточной трубы': 'Bachadon nayining ampulasi',
    'Проникает один сперматозоид': 'Bitta spermatozoid kiradi',
    'Два гаплоидных набора — одно ядро': 'Ikkita gaploid toʻplam — bitta yadro',
    '23 пары гомологов': '23 juft gomolog',
    'без делений': 'boʻlinishlarsiz',
    'сперматогоний': 'spermatogoniy',
    'сперматогонии': 'spermatogoniylar',
    'сперматогония': 'spermatogoniyni',
    'сперматогониев': 'spermatogoniylar',
    'сперматоцит I порядка': 'I tartib spermatotsit',
    '2 сперматоцита II порядка': '2 ta II tartib spermatotsit',
    '4 сперматиды': '4 ta spermatida',
    '4 сперматозоида': '4 ta spermatozoid',
    'овогоний': 'ovogoniy',
    'овогонии': 'ovogoniylar',
    'овогония': 'ovogoniyni',
    'овогониев': 'ovogoniylar',
    'овоцит I порядка': 'I tartib ovotsit',
    'овоцит II порядка': 'II tartib ovotsit',
    'полярное тельце I порядка': 'I tartib qutb tanachasi',
    'полярные тельца II порядка': 'II tartib qutb tanachalari',
    '3 полярных тельца': '3 ta qutb tanachasi',
    'семенник (яичко)': 'urugʻdon (moyak)',
    'придаток семенника': 'urugʻdon ortigʻi',
    'семявыносящий проток': 'urugʻ chiqarish yoʻli',
    'дольки с извитыми канальцами': 'egri-bugri kanalchali boʻlakchalar',
    'срез под микроскопом': 'mikroskop ostidagi kesma',
    'извитой семенной каналец': 'egri-bugri urugʻ kanalchasi',
    'сперматозоиды в просвете': 'boʻshliqdagi spermatozoidlar',
    'клетки Лейдига': 'Leydig hujayralari',
    'сперматоциты': 'spermatotsitlar',
    'сперматиды': 'spermatidalar',
    'сперматозоиды': 'spermatozoidlar',
    'клетка Сертоли': 'Sertoli hujayrasi',
    'удвоение ДНК (репликация)': 'DNK ikkilanishi (replikatsiya)',
    'центросома удваивается': 'sentrosoma ikkilanadi',
    'ядро уплотняется': 'yadro zichlashadi',
    'митохондрии — у основания жгутика': 'mitoxondriyalar — xivchin asosida',
    'лишняя цитоплазма': 'ortiqcha sitoplazma',
    'жгутик·2': 'xivchin·2',
    'сперматозоиды уходят в просвет': 'spermatozoidlar boʻshliqqa chiqadi',
    'сперматогоний: митоз': 'spermatogoniy: mitoz',
    'сперматоцит: мейоз': 'spermatotsit: meyoz',
    'извитые семенные канальцы': 'egri-bugri urugʻ kanalchalari',
    'яичник': 'tuxumdon',
    'маточная труба': 'bachadon nayi',
    'яичник в разрезе': 'tuxumdon kesmada',
    'мелкие фолликулы': 'mayda follikullar',
    'растущий фолликул': 'oʻsayotgan follikul',
    'созревший фолликул': 'yetilgan follikul',
    'жёлтое тело': 'sariq tana',
    'фолликулярные клетки': 'follikul hujayralari',
    'желток — запас питательных веществ': 'sarigʻlik — oziq moddalar zaxirasi',
    'остановка в профазе I: овоцит ждёт годы': 'profaza I da toʻxtash: ovotsit yillar davomida kutadi',
    'фолликул созревает': 'follikul yetilmoqda',
    'веретено — у края клетки': 'boʻlinish duki — hujayra chetida',
    'деление неравномерное': 'boʻlinish notekis',
    'фолликул лопается — овуляция': 'follikul yoriladi — ovulyatsiya',
    'маточная (фаллопиева) труба': 'bachadon (fallopiy) nayi',
    'лучистый венец': 'nursimon toj',
    'доведите сперматозоид до овоцита': 'spermatozoidni ovotsitgacha olib boring',
    'полярное тельце I порядка делится': 'I tartib qutb tanachasi boʻlinadi',
    'полярное тельце II порядка': 'II tartib qutb tanachasi',
    'ядро яйцеклетки': 'tuxum hujayra yadrosi',
    'растущие фолликулы': 'oʻsayotgan follikullar',
    'созревает следующий фолликул': 'navbatdagi follikul yetilmoqda',
    'белое тело': 'oq tana',
    '2 хроматиды': '2 ta xromatida',
    'Остановка в профазе I': 'Profaza I da toʻxtash',
    'Остановка в метафазе II': 'Metafaza II da toʻxtash',
    'с полового созревания': 'balogʻatga yetishdan boshlab',
    'В зону созревания': 'Yetilish zonasiga',
    'до рождения': 'tugʻilishgacha',
    'рождение': 'tugʻilish',
    'половое созревание': 'balogʻatga yetish',
    'встреча со сперматозоидом': 'spermatozoid bilan uchrashuv',
    'Овогонии делятся до рождения': 'Ovogoniylar tugʻilishgacha boʻlinadi',
    'зачатие': 'urugʻlanish',
    'порядка': 'tartib',
    'Где идёт оплодотворение': 'Urugʻlanish qayerda kechadi',
    'Где идёт сперматогенез': 'Spermatogenez qayerda kechadi',
    'Где идёт овогенез и откуда исходная клетка': 'Ovogenez qayerda kechadi va boshlangʻich hujayra qayerdan olinadi',
    'Обзор: сперматогенез идёт постоянно': 'Umumiy koʻrinish: spermatogenez doimiy kechadi',
    'размножения': 'koʻpayish',
    'роста': 'oʻsish',
    'созревание': 'yetilish',
    'созревания': 'yetilish',
    'формирование': 'shakllanish',
    'формирования': 'shakllanish',
    'Оплодотворение:': 'Urugʻlanish:',
    'сперматозоид: n = 23 (22 + X или Y)': 'spermatozoid: n = 23 (22 + X yoki Y)',
    'n = 23 (22 + X или Y)': 'n = 23 (22 + X yoki Y)',
    'от матери — из яйцеклетки: 23 (22 + X)': 'onadan — tuxum hujayradan: 23 (22 + X)',
    'от отца: 23 (22 + X или Y)': 'otadan: 23 (22 + X yoki Y)',
    'от отца — из сперматозоида: 23 (22 + X или Y)': 'otadan — spermatozoiddan: 23 (22 + X yoki Y)',
    'здесь Y — мальчик': 'bu yerda Y — oʻgʻil bola',
    '2n = 46: 23 пары': '2n = 46: 23 juft',
    '2n = 46: 23 пары гомологов': '2n = 46: 23 juft gomolog',
    'Зигота — одна клетка, в ядре 46 хромосом': 'Zigota — bitta hujayra, yadroda 46 ta xromosoma',
    'ДНК удвоилась: хромосомы двухроматидные': 'DNK ikkilandi: xromosomalar ikki xromatidalik',
    'Хроматиды расходятся: в каждой клетке 46': 'Xromatidalar ajraladi: har bir hujayrada 46 ta',
    'Делятся дальше: 4, 8… — в каждой те же 46': 'Keyingi boʻlinish: 4, 8… — har birida oʻsha 46 ta',
    '16, 32… клеток — у каждой 46 хромосом': '16, 32… hujayra — har birida 46 ta xromosoma',
    'Клетки делятся — из них складывается тело': 'Hujayralar boʻlinadi — ulardan tana shakllanadi',
    'Клетки тела — из зиготы, в каждой 46': 'Tana hujayralari — zigotadan, har birida 46 ta',
    'проведите сперматозоид сквозь венец': 'spermatozoidni nursimon toj orasidan oʻtkazing',
    'потяните ядро сперматозоида': 'spermatozoid yadrosini torting',
    'потяните ядро сперматозоида к ядру яйцеклетки': 'spermatozoid yadrosini tuxum hujayra yadrosi tomon torting',
    'из яйцеклетки — от матери: розовые': 'tuxum hujayradan — onadan: pushti',
    'Всё из яйцеклетки — от матери: хромосомы розовые': 'Tuxum hujayradagi hammasi — onadan: xromosomalar pushti',
    'из сперматозоида — от отца: синие': 'spermatozoiddan — otadan: koʻk',
    'Всё из сперматозоида — от отца: хромосомы синие': 'Spermatozoiddagi hammasi — otadan: xromosomalar koʻk',
    'потяните другой сперматозоид к яйцеклетке': 'boshqa spermatozoidni tuxum hujayra tomon torting',
    'не проникает: оболочка оплодотворения': 'kirmaydi: urugʻlanish qobigʻi',
    'наружная за полюсом': 'tashqisi qutb ortida',
    'внутренняя за полюсом': 'ichkisi qutb ortida',
    'плечи наружной — к полюсу': 'tashqisining yelkalari — qutbga',
    'плечи внутренней — к полюсу': 'ichkisining yelkalari — qutbga',
    'полость матки': 'bachadon boʻshligʻi',
    'канал шейки матки': 'bachadon boʻyni kanali',
    'лопнувший фолликул': 'yorilgan follikul',
    'хромосомы яйцеклетки — от матери': 'tuxum hujayra xromosomalari — onadan',
    'овоцит II порядка — n2c': 'II tartib ovotsit — n2c',
    'блестящая оболочка': 'yaltiroq qobiq',
    'ферменты растворяют оболочку': 'fermentlar qobiqni eritadi',
    'ядро сперматозоида — nc: 23 хромосомы': 'spermatozoid yadrosi — nc: 23 ta xromosoma',
    'мембраны сливаются': 'membranalar qoʻshiladi',
    'проникает один сперматозоид': 'bitta spermatozoid kiradi',
    'оболочка оплодотворения: другие не проникнут': 'urugʻlanish qobigʻi: boshqalari kira olmaydi',
    'ядро сперматозоида — nc': 'spermatozoid yadrosi — nc',
    'хроматиды расходятся — мейоз II': 'xromatidalar ajraladi — meyoz II',
    'три полярных тельца': 'uchta qutb tanachasi',
    'полярные тельца разрушаются': 'qutb tanachalari yemiriladi',
    'ядро яйцеклетки — nc': 'tuxum hujayra yadrosi — nc',
    'ядро зиготы — 2n2c': 'zigota yadrosi — 2n2c',

    // ── Gametogenesis Quiz Questions, Options & Explanations ───────────────
    'фаза размножения': 'koʻpayish fazasi',
    'Сперматогонии — 2n2c. Как они делятся в фазе размножения?':
      'Spermatogoniylar — 2n2c. Koʻpayish fazasida ular qanday boʻlinadi?',
    'Делятся митозом и дают клетки 2n2c': 'Mitoz bilan boʻlinadi va 2n2c hujayralar beradi',
    'Делятся митозом и дают клетки nc': 'Mitoz bilan boʻlinadi va nc hujayralar beradi',
    'Митоз не уменьшает набор хромосом.': 'Mitoz xromosomalar toʻplamini kamaytirmaydi.',
    'Делятся мейозом и дают клетки 2n2c': 'Meyoz bilan boʻlinadi va 2n2c hujayralar beradi',
    'Сперматогонии мейозом не делятся.': 'Spermatogoniylar meyoz bilan boʻlinmaydi.',
    'Делятся мейозом и дают клетки nc': 'Meyoz bilan boʻlinadi va nc hujayralar beradi',
    'Сперматогонии в мейоз не вступают.': 'Spermatogoniylar meyozga kirishmaydi.',
    'фаза роста': 'oʻsish fazasi',
    'Сперматогониев стало шестнадцать. Один из них растёт — кем он становится?':
      'Spermatogoniylar oʻn oltita boʻldi. Ulardan biri oʻsmoqda — u nima boʻlib qoladi?',
    'Сперматоцитом I порядка, 2n4c': 'I tartib spermatotsitga, 2n4c',
    'Сперматоцитом I порядка, 4n4c': 'I tartib spermatotsitga, 4n4c',
    'При удвоении ДНК хромосом не становится больше: каждая теперь из двух хроматид.':
      'DNK ikkilanganda xromosomalar soni koʻpaymaydi: har biri endi ikkita xromatidadan iborat.',
    'Сперматоцитом II порядка, 2n4c': 'II tartib spermatotsitga, 2n4c',
    'Сперматоцит II порядка получается при делении, а в фазе роста делений нет.':
      'II tartib spermatotsit boʻlinishda hosil boʻladi, oʻsish fazasida esa boʻlinish yoʻq.',
    'Сперматоцитом II порядка, 4n4c': 'II tartib spermatotsitga, 4n4c',
    'Сперматоциты II порядка образуются только при делении.':
      'II tartib spermatotsitlar faqat boʻlinishda hosil boʻladi.',
    'Сперматоцит I порядка (2n4c) вступает в мейоз. Что происходит в профазе I?':
      'I tartib spermatotsit (2n4c) meyozga kiradi. Profaza I da nima sodir boʻladi?',
    'Гомологичные хромосомы сливаются': 'Gomologik xromosomalar qoʻshilib ketadi',
    'При конъюгации хромосомы не сливаются: их число в клетке не меняется.':
      'Konyugatsiyada xromosomalar qoʻshilib ketmaydi: hujayradagi soni oʻzgarmaydi.',
    'Сестринские хроматиды сближаются': 'Qardosh xromatidalar yaqinlashadi',
    'Сестринские хроматиды и так вместе: их держит центромера.':
      'Qardosh xromatidalar shundoq ham birga: ularni sentromera ushlab turadi.',
    'Сестринские хроматиды сливаются': 'Qardosh xromatidalar qoʻshilib ketadi',
    'Слияния нет: хромосома остаётся из двух хроматид.':
      'Qoʻshilish yoʻq: xromosoma ikki xromatidaligicha qoladi.',
    'Образовались биваленты. Что дальше делают хроматиды?':
      'Bivalentlar hosil boʻldi. Xromatidalar keyin nima qiladi?',
    'Несестринские обмениваются участками': 'Qardosh boʻlmaganlari qismlar bilan almashadi',
    'Несестринские сливаются в одну': 'Qardosh boʻlmaganlari bittaga qoʻshiladi',
    'Хроматиды не сливаются: в биваленте их так и остаётся четыре.':
      'Xromatidalar qoʻshilib ketmaydi: bivalentda ular toʻrttaligicha qoladi.',
    'Сестринские обмениваются участками': 'Qardoshlari qismlar bilan almashadi',
    'Сестринские хроматиды одинаковы: обмен между ними ничего бы не изменил.':
      'Qardosh xromatidalar bir xil: ular orasidagi almashish hech narsani oʻzgartirmagan boʻlardi.',
    'Сестринские сливаются в одну': 'Qardoshlari bittaga qoʻshiladi',
    'Сестринские хроматиды не сливаются: хромосома остаётся из двух хроматид.':
      'Qardosh xromatidalar qoʻshilib ketmaydi: xromosoma ikki xromatidaligicha qoladi.',
    'Биваленты выстроились на экваторе. Что расходится в анафазе I?':
      'Bivalentlar ekvatorda tizildi. Anafaza I da nima ajraladi?',
    'Расходятся гомологи, образуются клетки n2c': 'Gomologlar ajraladi, n2c hujayralar hosil boʻladi',
    'Расходятся гомологи, образуются клетки 2n2c': 'Gomologlar ajraladi, 2n2c hujayralar hosil boʻladi',
    'Хромосомы каждой пары уходят к разным полюсам: пар в новых клетках не останется.':
      'Har bir juftning xromosomalari turli qutblarga ketadi: yangi hujayralarda juftlar qolmaydi.',
    'Расходятся хроматиды, образуются клетки n2c': 'Xromatidalar ajraladi, n2c hujayralar hosil boʻladi',
    'В анафазе I центромеры не делятся: сестринские хроматиды остаются вместе.':
      'Anafaza I da sentromeralar boʻlinmaydi: qardosh xromatidalar birga qoladi.',
    'Расходятся хроматиды, образуются клетки 2n2c': 'Xromatidalar ajraladi, 2n2c hujayralar hosil boʻladi',
    'Так идёт анафаза митоза, а в анафазе I центромеры не делятся.':
      'Mitoz anafazasi shunday kechadi, anafaza I da esa sentromeralar boʻlinmaydi.',
    'Сперматоциты II порядка (n2c) — в метафазе II. Что расходится в анафазе II?':
      'II tartib spermatotsitlar (n2c) — metafaza II da. Anafaza II da nima ajraladi?',
    'Расходятся хроматиды, образуются клетки nc': 'Xromatidalar ajraladi, nc hujayralar hosil boʻladi',
    'Хроматиды уходят к разным полюсам: хромосомы станут однохроматидными.':
      'Xromatidalar turli qutblarga ketadi: xromosomalar bir xromatidalik boʻladi.',
    'Расходятся гомологи, образуются клетки nc': 'Gomologlar ajraladi, nc hujayralar hosil boʻladi',
    'Гомологичных пар в клетке нет: они разошлись ещё в анафазе I.':
      'Hujayrada gomologik juftlar yoʻq: ular hali anafaza I dayoq ajralib ketgan.',
    'Гомологи разошлись ещё в мейозе I: пар в клетке не осталось.':
      'Gomologlar hali meyoz I dayoq ajralgan: hujayrada juftlar qolmagan.',
    'фаза формирования': 'shakllanish fazasi',
    'Четыре сперматиды — nc. Что с ними происходит в фазе формирования?':
      'Toʻrtta spermatida — nc. Shakllanish fazasida ular bilan nima sodir boʻladi?',
    'Не делятся, сперматозоиды будут nc': 'Boʻlinmaydi, spermatozoidlar nc boʻladi',
    'Не делятся, сперматозоиды будут n2c': 'Boʻlinmaydi, spermatozoidlar n2c boʻladi',
    'ДНК в сперматидах не удваивается: набор прежний.':
      'Spermatidalarda DNK ikkilanmaydi: toʻplam oʻzgarmaydi.',
    'Делятся, сперматозоиды будут nc': 'Boʻlinadi, spermatozoidlar nc boʻladi',
    'В фазе формирования клетки не делятся.': 'Shakllanish fazasida hujayralar boʻlinmaydi.',
    'Делятся, сперматозоиды будут n2c': 'Boʻlinadi, spermatozoidlar n2c boʻladi',
    'Делений в фазе формирования нет.': 'Shakllanish fazasida boʻlinish boʻlmaydi.',
    'В сперматиде — аппарат Гольджи, митохондрии, центриоли. Что дальше?':
      'Spermatidada — Golji apparati, mitoxondriyalar, sentriolalar. Keyin nima?',
    'Аппарат Гольджи образует акросому': 'Golji apparati akrosoma hosil qiladi',
    'Аппарат Гольджи образует жгутик': 'Golji apparati xivchin hosil qiladi',
    'Жгутик растёт не из аппарата Гольджи.': 'Xivchin Golji apparatidan oʻsmaydi.',
    'Митохондрии образуют акросому': 'Mitoxondriyalar akrosoma hosil qiladi',
    'Акросома образуется не из митохондрий.': 'Akrosoma mitoxondriyalardan hosil boʻlmaydi.',
    'Митохондрии образуют жгутик': 'Mitoxondriyalar xivchin hosil qiladi',
    'Жгутик растёт не из митохондрий.': 'Xivchin mitoxondriyalardan oʻsmaydi.',
    'средняя часть': 'oʻrta qism',
    'На ядре — акросома, растёт жгутик. Что и где расположится дальше?':
      'Yadro ustida — akrosoma, xivchin oʻsmoqda. Keyin nima va qayerda joylashadi?',
    'Митохондрии ложатся спиралью у жгутика': 'Mitoxondriyalar xivchin yonida spiral boʻlib yotadi',
    'Митохондрии уходят с цитоплазмой': 'Mitoxondriyalar sitoplazma bilan ketadi',
    'Без митохондрий жгутику не хватило бы энергии для движения.':
      'Mitoxondriyalarsiz xivchinga harakatlanish uchun energiya yetmagan boʻlar edi.',
    'Центриоли ложатся спиралью у жгутика': 'Sentriolalar xivchin yonida spiral boʻlib yotadi',
    'Центриоли спиралью не ложатся: от одной из них растёт жгутик.':
      'Sentriolalar spiral boʻlib yotmaydi: ulardan biridan xivchin oʻsadi.',
    'Центриоли уходят с цитоплазмой': 'Sentriolalar sitoplazma bilan ketadi',
    'От центриоли растёт жгутик: она остаётся при нём.':
      'Sentrioladan xivchin oʻsadi: u xivchin yonida qoladi.',
    'Овоциты образуются из овогониев. Как и когда делятся овогонии?':
      'Ovotsitlar ovogoniylardan hosil boʻladi. Ovogoniylar qanday va qachon boʻlinadi?',
    'Делятся митозом, только до рождения': 'Mitoz bilan boʻlinadi, faqat tugʻilishgacha',
    'Делятся митозом всю жизнь': 'Butun umr mitoz bilan boʻlinadi',
    'У взрослой женщины новые овогонии не появляются: запас фолликулов ограничен.':
      'Voyaga yetgan ayolda yangi ovogoniylar paydo boʻlmaydi: follikullar zaxirasi cheklangan.',
    'Делятся мейозом, только до рождения': 'Meyoz bilan boʻlinadi, faqat tugʻilishgacha',
    'Мейозом делятся не овогонии.': 'Meyoz bilan ovogoniylar boʻlinmaydi.',
    'Делятся мейозом всю жизнь': 'Butun umr meyoz bilan boʻlinadi',
    'В фазе размножения набор хромосом не уменьшается.':
      'Koʻpayish fazasida xromosomalar toʻplami kamaymaydi.',
    'Овогониев стало шестнадцать. Один из них растёт — кем он становится?':
      'Ovogoniylar oʻn oltita boʻldi. Ulardan biri oʻsmoqda — u nima boʻlib qoladi?',
    'Становится овоцитом I порядка, 2n4c': 'I tartib ovotsitga aylanadi, 2n4c',
    'Становится овоцитом I порядка, 4n4c': 'I tartib ovotsitga aylanadi, 4n4c',
    'Становится овотидой, 2n4c': 'Ovotidaga aylanadi, 2n4c',
    'Овотида — клетка после мейоза, а мейоз ещё не начался.':
      'Ovotida — meyozdan keyingi hujayra, meyoz esa hali boshlanmagan.',
    'Становится овотидой, 4n4c': 'Ovotidaga aylanadi, 4n4c',
    'Овотида получается только после мейоза.': 'Ovotida faqat meyozdan keyin hosil boʻladi.',
    'Овоцит I порядка (2n4c) вступает в мейоз ещё до рождения. Что в профазе I?':
      'I tartib ovotsit (2n4c) hali tugʻilishdan oldin meyozga kiradi. Profaza I da nima boʻladi?',
    'остановка в профазе I': 'profaza I da toʻxtash',
    'Девочка ещё не родилась. Где остановится мейоз овоцита и надолго ли?':
      'Qizaloq hali tugʻilmagan. Ovotsit meyozi qayerda va qancha muddatga toʻxtaydi?',
    'Останавливается в профазе I до полового созревания':
      'Balogʻatga yetishgacha profaza I da toʻxtaydi',
    'Останавливается в профазе I до оплодотворения':
      'Urugʻlanishgacha profaza I da toʻxtaydi',
    'Эта остановка кончается ещё в яичнике, до встречи со сперматозоидом.':
      'Bu toʻxtash hali tuxumdondayoq, spermatozoid bilan uchrashishdan oldin tugaydi.',
    'Останавливается в метафазе I до полового созревания':
      'Balogʻatga yetishgacha metafaza I da toʻxtaydi',
    'Ядро овоцита целое, а в метафазе его оболочки уже нет.':
      'Ovotsit yadrosi butun, metafazada esa uning qobigʻi endi yoʻq.',
    'Останавливается в метафазе I до оплодотворения':
      'Urugʻlanishgacha metafaza I da toʻxtaydi',
    'Оболочка ядра у овоцита цела: до метафазы мейоз не дошёл.':
      'Ovotsit yadrosi qobigʻi butun: meyoz metafazagacha yetib bormagan.',
    'мейоз I овоцита': 'ovotsit meyoz I i',
    'Годы спустя мейоз I завершается. Как делятся цитоплазма и хромосомы?':
      'Yillar oʻtib meyoz I yakunlanadi. Sitoplazma va xromosomalar qanday boʻlinadi?',
    'Цитоплазма неравно, хромосомы поровну': 'Sitoplazma noteng, xromosomalar teng',
    'Цитоплазма неравно, хромосомы неравно': 'Sitoplazma noteng, xromosomalar noteng',
    'Хромосомы расходятся поровну: гомологи каждой пары уходят в разные клетки.':
      'Xromosomalar teng ajraladi: har bir juftning gomologlari turli hujayralarga ketadi.',
    'Цитоплазма поровну, хромосомы поровну': 'Sitoplazma teng, xromosomalar teng',
    'Цитоплазма делится неравно: почти вся достаётся одной клетке.':
      'Sitoplazma noteng boʻlinadi: deyarli hammasi bitta hujayraga tegadi.',
    'Цитоплазма поровну, хромосомы неравно': 'Sitoplazma teng, xromosomalar noteng',
    'Полярное тельце — маленькая клетка: цитоплазма делится не поровну.':
      'Qutb tanachasi — kichik hujayra: sitoplazma teng boʻlinmaydi.',
    'овуляция': 'ovulyatsiya',
    'Овуляция: куда попадёт овоцит II порядка и на какой стадии его мейоз?':
      'Ovulyatsiya: II tartib ovotsit qayerga tushadi va uning meyozi qaysi bosqichda?',
    'В трубу, мейоз на этапе метафазы II': 'Nayga, meyoz metafaza II bosqichida',
    'В трубу, мейоз уже завершён': 'Nayga, meyoz allaqachon yakunlangan',
    'Мейоз II в этой клетке ещё не завершён.': 'Bu hujayrada meyoz II hali yakunlanmagan.',
    'Сразу в матку, мейоз на этапе метафазы II': 'Toʻgʻri bachadonga, meyoz metafaza II bosqichida',
    'Из яичника в матку клетка напрямую не попадает.':
      'Tuxumdondan bachadonga hujayra toʻgʻridan-toʻgʻri tushmaydi.',
    'Сразу в матку, мейоз уже завершён': 'Toʻgʻri bachadonga, meyoz allaqachon yakunlangan',
    'Из яичника клетка попадает не в матку.': 'Tuxumdondan hujayra bachadonga tushmaydi.',
    'конец мейоза II': 'meyoz II oxiri',
    'Овоцит II порядка ждёт в метафазе II. Когда и где завершится мейоз II?':
      'II tartib ovotsit metafaza II da kutmoqda. Meyoz II qachon va qayerda yakunlanadi?',
    'После входа сперматозоида, в трубе': 'Spermatozoid kirgandan keyin, nayda',
    'После входа сперматозоида, в матке': 'Spermatozoid kirgandan keyin, bachadonda',
    'Сперматозоид встречает овоцит раньше, чем тот дошёл бы до матки.':
      'Spermatozoid ovotsitni u bachadonga yetib borgunidan oldin uchratadi.',
    'После слияния ядер, в трубе': 'Yadrolar qoʻshilgandan keyin, nayda',
    'У овоцита II порядка ядра нет: хромосомы на веретене, сливаться пока нечему.':
      'II tartib ovotsitda yadro yoʻq: xromosomalar dukda, hozircha qoʻshiladigan narsa yoʻq.',
    'После слияния ядер, в матке': 'Yadrolar qoʻshilgandan keyin, bachadonda',
    'Ядра у овоцита II порядка пока нет — сливаться нечему.':
      'II tartib ovotsitda hozircha yadro yoʻq — qoʻshiladigan narsa yoʻq.',
    'Что расходится в анафазе II и какой набор будет у яйцеклетки?':
      'Anafaza II da nima ajraladi va tuxum hujayrada qanday toʻplam boʻladi?',
    'Расходятся хроматиды, образуется яйцеклетка nc': 'Xromatidalar ajraladi, nc tuxum hujayra hosil boʻladi',
    'Расходятся хроматиды, образуется яйцеклетка n2c': 'Xromatidalar ajraladi, n2c tuxum hujayra hosil boʻladi',
    'Хроматиды уходят в разные клетки: хромосомы станут однохроматидными.':
      'Xromatidalar turli hujayralarga ketadi: xromosomalar bir xromatidalik boʻladi.',
    'Расходятся гомологи, образуется яйцеклетка nc': 'Gomologlar ajraladi, nc tuxum hujayra hosil boʻladi',
    'Гомологичных пар в клетке нет: они разошлись ещё в мейозе I.':
      'Hujayrada gomologik juftlar yoʻq: ular hali meyoz I dayoq ajralib ketgan.',
    'Расходятся гомологи, образуется яйцеклетка n2c': 'Gomologlar ajraladi, n2c tuxum hujayra hosil boʻladi',
    'Гомологи разошлись в мейозе I: пар в клетке не осталось.':
      'Gomologlar meyoz I da ajralgan: hujayrada juftlar qolmagan.',
    'акросомная реакция': 'akrosoma reaksiyasi',
    'К овоциту плывут сперматозоиды. Как один пройдёт его оболочки?':
      'Ovotsit tomon spermatozoidlar suzmoqda. Ulardan biri uning qobiqlaridan qanday oʻtadi?',
    'Акросома растворит оболочки ферментами': 'Akrosoma fermentlar bilan qobiqlarni eritadi',
    'Акросома проколет оболочку, как игла': 'Akrosoma qobiqni ignadek teshib oʻtadi',
    'Акросома — мягкий пузырёк: прочную оболочку ей не проколоть.':
      'Akrosoma — yumshoq pufakcha: mustahkam qobiqni u tesha olmaydi.',
    'Митохондрии растворят оболочки ферментами': 'Mitoxondriyalar fermentlar bilan qobiqlarni eritadi',
    'Митохондрии — в средней части, а к оболочке сперматозоид подходит головкой.':
      'Mitoxondriyalar — oʻrta qismda, qobiqqa esa spermatozoid boshchasi bilan yaqinlashadi.',
    'Митохондрии проколют оболочку, как игла': 'Mitoxondriyalar qobiqni ignadek teshib oʻtadi',
    'Митохондрии — в средней части сперматозоида, у оболочки их нет.':
      'Mitoxondriyalar — spermatozoidning oʻrta qismida, qobiq yonida ular yoʻq.',
    'Сперматозоид прошёл оболочку — впереди мембрана овоцита. Что дальше?':
      'Spermatozoid qobiqdan oʻtdi — oldinda ovotsit membranasi. Keyin nima?',
    'Мембраны сливаются, входит один сперматозоид': 'Membranalar qoʻshiladi, bitta spermatozoid kiradi',
    'Мембраны сливаются, входят все сперматозоиды': 'Membranalar qoʻshiladi, hamma spermatozoidlar kiradi',
    'В норме входит только один сперматозоид.': 'Meʼyorda faqat bitta spermatozoid kiradi.',
    'Мембрана растворяется, входит один сперматозоид': 'Membrana eriydi, bitta spermatozoid kiradi',
    'Ферменты растворили только оболочку: мембрана овоцита цела.':
      'Fermentlar faqat qobiqni eritdi: ovotsit membranasi butun.',
    'Мембрана растворяется, входят все сперматозоиды': 'Membrana eriydi, hamma spermatozoidlar kiradi',
    'Мембрана овоцита не растворяется: иначе клетка погибла бы.':
      'Ovotsit membranasi erimaydi: aks holda hujayra halok boʻlgan boʻlardi.',
    'кортикальная реакция': 'kortikal reaksiya',
    'Мембраны слились. Что не пустит других сперматозоидов?':
      'Membranalar qoʻshildi. Boshqa spermatozoidlarni nima kiritmaydi?',
    'Гранулы овоцита уплотнят оболочку': 'Ovotsit granulalari qobiqni zichlashtiradi',
    '✓ Верно: гранулы под мембраной — кортикальные, это кортикальная реакция.':
      '✓ Toʻgʻri: membrana ostidagi granulalar — kortikal granulalar, bu kortikal reaksiya.',
    'Гранулы овоцита растворят оболочку': 'Ovotsit granulalari qobiqni eritadi',
    'Растворённая оболочка пропустила бы и других сперматозоидов.':
      'Eritilgan qobiq boshqa spermatozoidlarni ham oʻtkazib yuborgan boʻlar edi.',
    'Проникший сперматозоид уплотнит оболочку': 'Kirgan spermatozoid qobiqni zichlashtiradi',
    'Сперматозоид оболочку не меняет: его ядро уже в цитоплазме.':
      'Spermatozoid qobiqni oʻzgartirmaydi: uning yadrosi allaqachon sitoplazmada.',
    'Проникший сперматозоид растворит оболочку': 'Kirgan spermatozoid qobiqni eritadi',
    'Сперматозоид уже внутри — оболочку он больше не меняет.':
      'Spermatozoid allaqachon ichkarida — u endi qobiqni oʻzgartirmaydi.',
    'Ядро сперматозоида в цитоплазме. Что происходит с овоцитом II порядка?':
      'Spermatozoid yadrosi sitoplazmada. II tartib ovotsit bilan nima sodir boʻladi?',
    'Мейоз II отделяет полярное тельце': 'Meyoz II qutb tanachasini ajratadi',
    'Мейоз II делит овоцит пополам': 'Meyoz II ovotsitni teng ikkiga boʻladi',
    'Деление неравное: цитоплазма и желток не делятся поровну.':
      'Boʻlinish noteng: sitoplazma va sarigʻlik teng boʻlinmaydi.',
    'Митоз отделяет полярное тельце': 'Mitoz qutb tanachasini ajratadi',
    'Овоцит II порядка митозом не делится.': 'II tartib ovotsit mitoz bilan boʻlinmaydi.',
    'Митоз делит овоцит пополам': 'Mitoz ovotsitni teng ikkiga boʻladi',
    'Митоза здесь нет: овоцит II порядка им не делится.':
      'Bu yerda mitoz yoʻq: II tartib ovotsit u bilan boʻlinmaydi.',
    'слияние ядер': 'yadrolar qoʻshilishi',
    'В яйцеклетке — её ядро и ядро сперматозоида. Что происходит дальше?':
      'Tuxum hujayrada — uning oʻz yadrosi va spermatozoid yadrosi. Keyin nima sodir boʻladi?',
    'Ядра сливаются, у зиготы 2n = 46': 'Yadrolar qoʻshiladi, zigotada 2n = 46',
    'Ядра сливаются, у зиготы n = 23': 'Yadrolar qoʻshiladi, zigotada n = 23',
    'Хромосомы обоих ядер сохраняются: наборы складываются.':
      'Ikkala yadroning xromosomalari saqlanadi: toʻplamlar qoʻshiladi.',
    'Идёт кроссинговер, у зиготы 2n = 46': 'Krossingover ketadi, zigotada 2n = 46',
    'Кроссинговер идёт в профазе I мейоза, а не при оплодотворении.':
      'Krossingover urugʻlanishda emas, meyozning profaza I ida ketadi.',
    'Идёт кроссинговер, у зиготы n = 23': 'Krossingover ketadi, zigotada n = 23',
    'Обмен участками — кроссинговер: он бывает в мейозе, а не при оплодотворении.':
      'Qismlar almashishi — krossingover: u urugʻlanishda emas, meyozda boʻladi.',
    'У зиготы 46 хромосом. Из чего состоит каждая пара аутосом?':
      'Zigotada 46 ta xromosoma. Har bir autosomalar jufti nimadan iborat?',
    'Из гомологов от матери и от отца': 'Ona va otadan kelgan gomologlardan',
    'Из гомологов одного родителя': 'Bitta ota-onaning gomologlaridan',
    'Яйцеклетка и сперматозоид дали по одной хромосоме в каждую пару.':
      'Tuxum hujayra va spermatozoid har bir juftga bittadan xromosoma bergan.',
    'Из сестринских хроматид матери и отца': 'Ona va otaning qardosh xromatidalaridan',
    'Сестринские хроматиды — копии одной хромосомы: от разных родителей их не бывает.':
      'Qardosh xromatidalar — bitta xromosomaning nusxalari: turli ota-onadan ular boʻlmaydi.',
    'Из сестринских хроматид одного родителя': 'Bitta ota-onaning qardosh xromatidalaridan',
    'Пара — это две хромосомы, а не две хроматиды одной хромосомы.':
      'Juft — bu bitta xromosomaning ikki xromatidasi emas, ikkita xromosomadir.',
    'дробление': 'maydalanish',
    'Зигота готова — 2n = 46. Как она делится дальше?':
      'Zigota tayyor — 2n = 46. U keyin qanday boʻlinadi?',
    'Делится митозом, в клетках по 46': 'Mitoz bilan boʻlinadi, hujayralarda 46 tadan',
    'Делится митозом, в клетках по 23': 'Mitoz bilan boʻlinadi, hujayralarda 23 tadan',
    'Митоз сохраняет набор хромосом.': 'Mitoz xromosomalar toʻplamini saqlaydi.',
    'Делится мейозом, в клетках по 46': 'Meyoz bilan boʻlinadi, hujayralarda 46 tadan',
    'Зигота человека мейозом не делится.': 'Odam zigotasi meyoz bilan boʻlinmaydi.',
    'Делится мейозом, в клетках по 23': 'Meyoz bilan boʻlinadi, hujayralarda 23 tadan',
    'У человека мейоз даёт гаметы, а не клетки зародыша.':
      'Odamda meyoz murtak hujayralarini emas, gametalarni beradi.',

    // ── Gametogenesis Long Explanations ────────────────────────────────────
    'Сперматогенез идёт в семенниках (яичках). Они вынесены из брюшной полости в мошонку: там около 34 °C — прохладнее, чем внутри тела, и при такой температуре сперматозоиды образуются нормально. Перегородки делят семенник на дольки, в дольках — извитые семенные канальцы. Готовые сперматозоиды уходят в придаток семенника, дозревают там и дальше идут по семявыносящему протоку.':
      'Spermatogenez urugʻdonlarda (moyaklarda) kechadi. Ular qorin boʻshligʻidan yorgʻoqqa chiqarilgan: u yerda taxminan 34 °C — tana ichidagidan salqinroq va bunday haroratda spermatozoidlar normal hosil boʻladi. Toʻsiqlar urugʻdonni boʻlakchalarga ajratadi, boʻlakchalarda esa egri-bugri urugʻ kanalchalari bor. Tayyor spermatozoidlar urugʻdon ortigʻiga oʻtadi, u yerda yetiladi va keyin urugʻ chiqarish yoʻli boʻylab ketadi.',
    'Под микроскопом на срезе — много извитых семенных канальцев. Стенка канальца — несколько слоёв клеток: в ней и идёт сперматогенез, а в просвет выходят готовые сперматозоиды. Между канальцами — кровеносные сосуды и клетки Лейдига: они выделяют мужской половой гормон тестостерон.':
      'Mikroskop ostidagi kesmada koʻplab egri-bugri urugʻ kanalchalari koʻrinadi. Kanalcha devori — bir necha hujayra qavati: unda spermatogenez kechadi, boʻshliqqa esa tayyor spermatozoidlar chiqadi. Kanalchalar orasida — qon tomirlari va Leydig hujayralari: ular erkak jinsiy gormoni testosteronni ajratadi.',
    'Сперматогенез идёт от стенки канальца к просвету. У самой стенки делятся сперматогонии, глубже лежат крупные сперматоциты, ближе к просвету — сперматиды; сперматозоиды головками сидят в стенке, хвостами — в просвете. Высокие клетки Сертоли тянутся от стенки до просвета: питают и защищают развивающиеся клетки. Сперматогенез начинается с полового созревания (примерно с 12 лет) и идёт всю жизнь; путь от сперматогония до сперматозоида — около 75 дней.':
      'Spermatogenez kanalcha devoridan boʻshliqqa qarab boradi. Devorning oʻzida spermatogoniylar boʻlinadi, chuqurroqda yirik spermatotsitlar yotadi, boʻshliqqa yaqinroqda — spermatidalar; spermatozoidlar boshchalari bilan devorda, dumlari bilan boʻshliqda turadi. Baland Sertoli hujayralari devordan boʻshliqqacha choʻzilgan: rivojlanayotgan hujayralarni oziqlantiradi va himoya qiladi. Spermatogenez balogʻatga yetishdan (taxminan 12 yoshdan) boshlanadi va butun umr davom etadi; spermatogoniydan spermatozoidgacha boʻlgan yoʻl — taxminan 75 kun.',
    'Сперматогоний (<b>2n2c</b>) у стенки канальца делится митозом. Интерфаза: ДНК удваивается — <b>2n4c</b>. Профаза: хромосомы спирализуются, ядерная оболочка распадается, центросомы расходятся к полюсам, растёт веретено деления. Метафаза: хромосомы — на экваторе. Анафаза: сестринские хроматиды расходятся к полюсам (<b>4n4c</b>). Телофаза: ядра собираются, клетка перешнуровывается — два сперматогония <b>2n2c</b>, как материнский.':
      'Kanalcha devoridagi spermatogoniy (<b>2n2c</b>) mitoz bilan boʻlinadi. Interfaza: DNK ikkilanadi — <b>2n4c</b>. Profaza: xromosomalar spirallashadi, yadro qobigʻi parchalanadi, sentrosomalar qutblarga tarqaladi, boʻlinish duki oʻsadi. Metafaza: xromosomalar ekvatorda. Anafaza: qardosh xromatidalar qutblarga ajraladi (<b>4n4c</b>). Telofaza: yadrolar yigʻiladi, hujayra tortilib boʻlinadi — ona hujayra kabi ikkita spermatogoniy <b>2n2c</b>.',
    'Обе дочерние клетки делятся тем же митозом, теперь поперёк: сперматогониев — четыре. Перед каждым делением ДНК удваивается (<b>2n4c</b>), в анафазе — <b>4n4c</b>, и каждая дочерняя клетка снова получает <b>2n2c</b>.':
      'Ikkala qiz hujayra ham oʻsha mitoz bilan boʻlinadi, endi koʻndalangiga: spermatogoniylar toʻrtta boʻldi. Har bir boʻlinishdan oldin DNK ikkilanadi (<b>2n4c</b>), anafazada — <b>4n4c</b>, va har bir qiz hujayra yana <b>2n2c</b> oladi.',
    'Четыре сперматогония делятся разом — их восемь. Набор у каждого прежний — <b>2n2c</b>: митоз его сохраняет.':
      'Toʻrtta spermatogoniy birvarakayiga boʻlinadi — ular sakkizta boʻldi. Har biridagi toʻplam oʻsha-oʻsha — <b>2n2c</b>: mitoz uni saqlab qoladi.',
    'Восемь сперматогониев — шестнадцать: за четыре митоза из одной клетки — 16, у каждой тот же набор <b>2n2c</b>, что у исходной.':
      'Sakkizta spermatogoniy — oʻn oltita: toʻrtta mitozda bitta hujayradan 16 ta, har birida boshlangʻich hujayradagidek <b>2n2c</b> toʻplam.',
    'Часть сперматогониев перестаёт делиться и растёт — это сперматоциты I порядка; остальные продолжают делиться. Интерфаза перед мейозом: клетка растёт, ДНК удваивается — <b>2n4c</b>, центросома удваивается. У сперматогенеза фаза роста короткая.':
      'Spermatogoniylarning bir qismi boʻlinishdan toʻxtaydi va oʻsadi — bular I tartib spermatotsitlar; qolganlari boʻlinishda davom etadi. Meyozdan oldingi interfaza: hujayra oʻsadi, DNK ikkilanadi — <b>2n4c</b>, sentrosoma ikkilanadi. Spermatogenezda oʻsish fazasi qisqa.',
    'Сразу после интерфазы сперматоцит I порядка переходит в зону созревания — ближе к просвету канальца — и делится мейозом. Профаза I: гомологичные хромосомы каждой пары сближаются (конъюгация) — биваленты, несестринские хроматиды обмениваются участками — кроссинговер (у розовой появляется синий участок, у синей — розовый). Метафаза I: биваленты на экваторе. Анафаза I: гомологи расходятся к полюсам, центромеры не делятся. Телофаза I: два сперматоцита II порядка <b>n2c</b> (то же, что 1n2c) — по одной хромосоме из каждой пары.':
      'Interfazadan darhol keyin I tartib spermatotsit yetilish zonasiga — kanalcha boʻshligʻiga yaqinroq — oʻtadi va meyoz bilan boʻlinadi. Profaza I: har bir juftning gomologik xromosomalari yaqinlashadi (konyugatsiya) — bivalentlar, qardosh boʻlmagan xromatidalar qismlar bilan almashadi — krossingover (pushtida koʻk qism, koʻkda esa pushti qism paydo boʻladi). Metafaza I: bivalentlar ekvatorda. Anafaza I: gomologlar qutblarga ajraladi, sentromeralar boʻlinmaydi. Telofaza I: ikkita II tartib spermatotsit <b>n2c</b> (1n2c bilan bir xil) — har bir juftdan bittadan xromosoma.',
    'Перед мейозом II ДНК не удваивается. В каждом сперматоците II порядка хромосомы встают на экватор, в анафазе II расходятся сестринские хроматиды (2n2c в каждой клетке). Телофаза II: четыре сперматиды с набором <b>nc</b> (то же, что 1n1c). После кроссинговера сёстры уже не одинаковые — все четыре сперматиды разные.':
      'Meyoz II dan oldin DNK ikkilanmaydi. Har bir II tartib spermatotsitda xromosomalar ekvatorga turadi, anafaza II da qardosh xromatidalar ajraladi (har bir hujayrada 2n2c). Telofaza II: <b>nc</b> toʻplamli (1n1c bilan bir xil) toʻrtta spermatida. Krossingoverdan keyin qardoshlar endi bir xil emas — toʻrttala spermatida ham har xil.',
    'Делений больше нет: сперматида перестраивается в сперматозоид (спермиогенез). В ней — ядро (<b>nc</b>), аппарат Гольджи, митохондрии и центриоли: из них и строятся части сперматозоида. Сперматиды сдвигаются к просвету канальца.':
      'Endi boʻlinishlar yoʻq: spermatida spermatozoidga qayta quriladi (spermiogenez). Unda — yadro (<b>nc</b>), Golji apparati, mitoxondriyalar va sentriolalar bor: ulardan spermatozoid qismlari quriladi. Spermatidalar kanalcha boʻshligʻi tomon siljiydi.',
    'Из аппарата Гольджи образуется акросома — пузырёк с ферментами, которые растворяют оболочки яйцеклетки; она ложится шапочкой на ядро. Центриоли уходят к заднему краю ядра, и от одной из них растёт жгутик.':
      'Golji apparatidan akrosoma — tuxum hujayra qobiqlarini erituvchi fermentli pufakcha hosil boʻladi; u yadro ustiga qalpoqcha boʻlib yotadi. Sentriolalar yadroning orqa chetiga oʻtadi va ulardan biridan xivchin oʻsadi.',
    'Ядро уплотняется и вытягивается — головка сперматозоида. Митохондрии собираются у основания жгутика и укладываются спиралью: это средняя часть, она даёт энергию (АТФ) для движения жгутика.':
      'Yadro zichlashadi va choʻziladi — spermatozoid boshchasi. Mitoxondriyalar xivchin asosida toʻplanib spiral shaklida joylashadi: bu oʻrta qism, u xivchin harakati uchun energiya (ATF) beradi.',
    'Лишняя цитоплазма отбрасывается (её поглощают клетки Сертоли) — сперматозоид готов: головка (ядро <b>nc</b> и акросома), средняя часть с митохондриями и жгутик. Итог: из одного сперматоцита I порядка — четыре сперматозоида.':
      'Ortiqcha sitoplazma tashlab yuboriladi (uni Sertoli hujayralari yutadi) — spermatozoid tayyor: boshcha (<b>nc</b> yadro va akrosoma), mitoxondriyali oʻrta qism va xivchin. Natija: bitta I tartib spermatotsitdan — toʻrtta spermatozoid.',
    'Из одного сперматоцита I порядка — четыре сперматозоида':
      'Bitta I tartib spermatotsitdan — toʻrtta spermatozoid',
    'Четыре фазы на одной схеме. Размножение: сперматогонии <b>2n2c</b> делятся митозом. Рост: сперматоцит I порядка удваивает ДНК (<b>2n4c</b>). Созревание: мейоз I даёт два сперматоцита II порядка <b>n2c</b>, мейоз II — четыре сперматиды <b>nc</b>. Формирование: сперматиды без делений становятся сперматозоидами. Итог: из одного сперматоцита I порядка — четыре сперматозоида.':
      'Toʻrtta faza bitta sxemada. Koʻpayish: spermatogoniylar <b>2n2c</b> mitoz bilan boʻlinadi. Oʻsish: I tartib spermatotsit DNK ni ikkilantiradi (<b>2n4c</b>). Yetilish: meyoz I ikkita II tartib spermatotsit <b>n2c</b>, meyoz II esa toʻrtta spermatida <b>nc</b> beradi. Shakllanish: spermatidalar boʻlinishlarsiz spermatozoidlarga aylanadi. Natija: bitta I tartib spermatotsitdan — toʻrtta spermatozoid.',
    'Во всех извитых канальцах сразу идёт сперматогенез: у стенки делятся сперматогонии, глубже растут и делятся сперматоциты, у просвета созревают сперматиды, готовые сперматозоиды уходят в просвет. Из канальцев они идут в придаток семенника, дозревают там и дальше — в семявыносящий проток. С полового созревания до старости образуется до 30 млн сперматозоидов в сутки; путь от сперматогония до сперматозоида — около 75 дней.':
      'Barcha egri-bugri kanalchalarda bir vaqtning oʻzida spermatogenez ketadi: devor yonida spermatogoniylar boʻlinadi, chuqurroqda spermatotsitlar oʻsadi va boʻlinadi, boʻshliq yonida spermatidalar yetiladi, tayyor spermatozoidlar boʻshliqqa chiqadi. Kanalchalardan ular urugʻdon ortigʻiga oʻtib u yerda yetiladi va keyin urugʻ chiqarish yoʻliga boradi. Balogʻatga yetishdan qarilikka qadar sutkasiga 30 milliongacha spermatozoid hosil boʻladi; spermatogoniydan spermatozoidgacha boʻlgan yoʻl — taxminan 75 kun.',
    'Обзор: семенник в работе': 'Umumiy koʻrinish: urugʻdon ish jarayonida',
    'Сперматозоиды образуются постоянно — до 30 млн в сутки':
      'Spermatozoidlar doimiy hosil boʻladi — sutkasiga 30 milliongacha',
    'Овогенез идёт в яичниках. Это парные железы в малом тазу по бокам от матки. Над каждым яичником раскрывается воронка маточной трубы с бахромками: она подхватывает клетку, которая выходит из яичника при овуляции. В маточной трубе происходит оплодотворение, а зародыш дальше развивается в матке.<br><small>3D-модель органов — «Female Reproductive System», Stanford Medicine EdTech, CC BY 4.0 (изменена).</small>':
      'Ovogenez tuxumdonlarda kechadi. Ular kichik chanoqda bachadonning ikki yonida joylashgan juft bezlardir. Har bir tuxumdon ustida shokilali bachadon nayi voronkasi ochiladi: u ovulyatsiyada tuxumdondan chiqqan hujayrani ilib oladi. Bachadon nayida urugʻlanish sodir boʻladi, murtak esa keyin bachadonda rivojlanadi.<br><small>Organlar 3D-modeli — «Female Reproductive System», Stanford Medicine EdTech, CC BY 4.0 (oʻzgartirilgan).</small>',
    'В яичнике — фолликулы: овоцит, окружённый фолликулярными клетками. Мелких фолликулов больше всего — в каждом овоцит I порядка, он ждёт здесь с рождения. С полового созревания примерно раз в 28 суток один фолликул созревает: растёт, в нём появляется полость с жидкостью. Созревший фолликул лопается — овуляция, а на его месте образуется жёлтое тело (выделяет гормон прогестерон).':
      'Tuxumdonda — follikullar: follikul hujayralari bilan oʻralgan ovotsit. Mayda follikullar eng koʻp — har birida I tartib ovotsit bor, u bu yerda tugʻilganidan beri kutadi. Balogʻatga yetishdan boshlab taxminan har 28 sutkada bitta follikul yetiladi: oʻsadi, unda suyuqlikli boʻshliq paydo boʻladi. Yetilgan follikul yoriladi — ovulyatsiya, uning oʻrnida esa sariq tana hosil boʻladi (progesteron gormonini ajratadi).',
    'Овоцит I порядка (<b>2n4c</b>) уже вырос и запас питательные вещества, вокруг — блестящая оболочка и фолликулярные клетки. Его хромосомы уже удвоены и лежат парами: мейоз начался ещё до рождения и остановился в профазе I. Так овоцит может ждать от рождения до 45–50 лет. Запас фолликулов ограничен: новые не образуются.':
      'I tartib ovotsit (<b>2n4c</b>) allaqachon oʻsgan va oziq moddalarni zaxiralagan, atrofida — yaltiroq qobiq va follikul hujayralari. Uning xromosomalari allaqachon ikkilangan va juft boʻlib yotadi: meyoz hali tugʻilishdan oldin boshlangan va profaza I da toʻxtagan. Ovotsit tugʻilishdan 45–50 yoshgacha shunday kutishi mumkin. Follikullar zaxirasi cheklangan: yangilari hosil boʻlmaydi.',
    'До рождения, на 3–8-м месяце внутриутробного развития, в яичнике зародыша овогонии (<b>2n2c</b>) делятся митозом. Интерфаза: ДНК удваивается — <b>2n4c</b>. Профаза: хромосомы спирализуются, ядерная оболочка распадается, растёт веретено деления. Метафаза: хромосомы — на экваторе. Анафаза: сестринские хроматиды расходятся к полюсам (<b>4n4c</b>). Телофаза: ядра собираются, клетка делится перетяжкой — у двух дочерних овогониев снова <b>2n2c</b>.':
      'Tugʻilishdan oldin, homilalik rivojlanishining 3–8-oyida, murtak tuxumdonida ovogoniylar (<b>2n2c</b>) mitoz bilan boʻlinadi. Interfaza: DNK ikkilanadi — <b>2n4c</b>. Profaza: xromosomalar spirallashadi, yadro qobigʻi parchalanadi, boʻlinish duki oʻsadi. Metafaza: xromosomalar ekvatorda. Anafaza: qardosh xromatidalar qutblarga ajraladi (<b>4n4c</b>). Telofaza: yadrolar yigʻiladi, hujayra tortilib boʻlinadi — ikkita qiz ovogoniyda yana <b>2n2c</b>.',
    'Обе дочерние клетки делятся тем же митозом, теперь поперёк: овогониев — четыре, набор у каждого прежний — <b>2n2c</b>.':
      'Ikkala qiz hujayra ham oʻsha mitoz bilan boʻlinadi, endi koʻndalangiga: ovogoniylar toʻrtta, har biridagi toʻplam oʻsha-oʻsha — <b>2n2c</b>.',
    'Четыре овогония делятся разом — их восемь, у каждого тот же набор <b>2n2c</b>.':
      'Toʻrtta ovogoniy birvarakayiga boʻlinadi — ular sakkizta, har birida oʻsha <b>2n2c</b> toʻplam.',
    'Восемь овогониев — шестнадцать: за четыре митоза из одной клетки — 16. Овогонии делятся только до рождения: потом новые не образуются, и запас будущих яйцеклеток ограничен.':
      'Sakkizta ovogoniy — oʻn oltita: toʻrtta mitozda bitta hujayradan 16 ta. Ovogoniylar faqat tugʻilishgacha boʻlinadi: keyin yangilari hosil boʻlmaydi va boʻlajak tuxum hujayralar zaxirasi cheklangan.',
    'Овогоний перестаёт делиться и растёт — это овоцит I порядка. В цитоплазме копится желток — запас питательных веществ, вокруг собираются фолликулярные клетки: вместе с овоцитом это фолликул. Перед мейозом ДНК удваивается — <b>2n4c</b>. В отличие от сперматогенеза фаза роста длительная.':
      'Ovogoniy boʻlinishdan toʻxtaydi va oʻsadi — bu I tartib ovotsit. Sitoplazmada sarigʻlik — oziq moddalar zaxirasi toʻplanadi, atrofida follikul hujayralari yigʻiladi: ovotsit bilan birga bu follikuldir. Meyozdan oldin DNK ikkilanadi — <b>2n4c</b>. Spermatogenezdan farqli oʻlaroq, oʻsish fazasi davomli.',
    'Ещё до рождения овоцит I порядка вступает в мейоз: гомологичные хромосомы сближаются (конъюгация) и обмениваются участками — кроссинговер (у розовой появляется синий участок, у синей — розовый). На этом мейоз останавливается: к рождению все овоциты I порядка ждут в профазе I — до полового созревания, а многие до 45–50 лет. Мейоз уже начался — это фаза созревания, хотя овоцит ещё растёт: поэтому пунктир зоны созревания он переходит во время профазы I.':
      'Hali tugʻilishdan oldin I tartib ovotsit meyozga kiradi: gomologik xromosomalar yaqinlashadi (konyugatsiya) va qismlar bilan almashadi — krossingover (pushtida koʻk qism, koʻkda esa pushti qism paydo boʻladi). Shu yerda meyoz toʻxtaydi: tugʻilishga kelib barcha I tartib ovotsitlar profaza I da — balogʻatga yetishgacha, koʻpchiligi esa 45–50 yoshgacha kutadi. Meyoz allaqachon boshlangan — bu yetilish fazasi, garchi ovotsit hali oʻsayotgan boʻlsa ham: shuning uchun u yetilish zonasi punktirini profaza I paytida kesib oʻtadi.',
    'С полового созревания примерно раз в 28 суток под действием гормонов один фолликул созревает и подходит к поверхности яичника, а его овоцит I порядка завершает мейоз I. Гомологичные хромосомы расходятся, но деление неравномерное: веретено у края клетки, почти вся цитоплазма и желток достаются овоциту II порядка (<b>n2c</b>), лишние хромосомы забирает маленькое полярное тельце I порядка (n2c) — оно отшнуровывается под блестящую оболочку.':
      'Balogʻatga yetishdan boshlab taxminan har 28 sutkada gormonlar taʼsirida bitta follikul yetiladi va tuxumdon yuzasiga yaqinlashadi, uning I tartib ovotsiti esa meyoz I ni yakunlaydi. Gomologik xromosomalar ajraladi, ammo boʻlinish notekis: boʻlinish duki hujayra chetida, deyarli barcha sitoplazma va sarigʻlik II tartib ovotsitga (<b>n2c</b>) tegadi, ortiqcha xromosomalarni esa kichik I tartib qutb tanachasi (n2c) oladi — u yaltiroq qobiq ostiga ajralib chiqadi.',
    'Созревший фолликул лопается — это овуляция. Овоцит II порядка с лучистым венцом из фолликулярных клеток выходит в брюшную полость; бахромки воронки маточной трубы подхватывают его, и по трубе он движется в её широкую часть — ампулу. На месте лопнувшего фолликула образуется жёлтое тело. Мейоз овоцита остановлен в метафазе II: дальше он пойдёт, только если встретится сперматозоид.':
      'Yetilgan follikul yoriladi — bu ovulyatsiya. Follikul hujayralaridan iborat nursimon tojli II tartib ovotsit qorin boʻshligʻiga chiqadi; bachadon nayi voronkasi shokilalari uni ilib oladi va nay boʻylab uning keng qismi — ampulaga harakatlanadi. Yorilgan follikul oʻrnida sariq tana hosil boʻladi. Ovotsit meyozi metafaza II da toʻxtatilgan: u faqat spermatozoid uchrasa davom etadi.',
    'Мейоз II завершается, только если в овоцит II порядка проник сперматозоид (в ампуле маточной трубы). Деление снова неравномерное: яйцеклетка <b>nc</b> и полярное тельце II порядка; полярное тельце I порядка тоже может разделиться. Итог — одна яйцеклетка и три полярных тельца II порядка (они разрушаются). Затем ядра яйцеклетки и сперматозоида сливаются — зигота 2n2c.':
      'Meyoz II faqat II tartib ovotsitga spermatozoid kirgandagina (bachadon nayi ampulasida) yakunlanadi. Boʻlinish yana notekis: tuxum hujayra <b>nc</b> va II tartib qutb tanachasi; I tartib qutb tanachasi ham boʻlinishi mumkin. Natija — bitta tuxum hujayra va uchta II tartib qutb tanachasi (ular yemiriladi). Soʻngra tuxum hujayra va spermatozoid yadrolari qoʻshiladi — zigota 2n2c.',
    'Из одного овоцита I порядка — одна яйцеклетка и три полярных тельца':
      'Bitta I tartib ovotsitdan — bitta tuxum hujayra va uchta qutb tanachasi',
    'Три фазы на одной схеме. Размножение (до рождения): овогонии <b>2n2c</b> делятся митозом. Рост: овоцит I порядка удваивает ДНК (<b>2n4c</b>). Созревание: мейоз I — после остановки в профазе I до полового созревания — даёт овоцит II порядка <b>n2c</b> и полярное тельце, мейоз II — яйцеклетку <b>nc</b>. Итог: из одного овоцита I порядка — одна яйцеклетка и три полярных тельца.':
      'Uchta faza bitta sxemada. Koʻpayish (tugʻilishgacha): ovogoniylar <b>2n2c</b> mitoz bilan boʻlinadi. Oʻsish: I tartib ovotsit DNK ni ikkilantiradi (<b>2n4c</b>). Yetilish: meyoz I — balogʻatga yetishgacha profaza I da toʻxtagandan keyin — II tartib ovotsit <b>n2c</b> va qutb tanachasini, meyoz II esa tuxum hujayra <b>nc</b> ni beradi. Natija: bitta I tartib ovotsitdan — bitta tuxum hujayra va uchta qutb tanachasi.',
    'Обзор: яичник в работе': 'Umumiy koʻrinish: tuxumdon ish jarayonida',
    'Овоциты выходят по одному примерно раз в 28 суток, их запас ограничен':
      'Ovotsitlar taxminan har 28 sutkada bittadan chiqadi, ularning zaxirasi cheklangan',
    'Сперматозоиды образуются постоянно, а яйцеклетки — по одной: примерно раз в 28 суток в яичнике созревает один фолликул, при овуляции выходит один овоцит II порядка. На месте лопнувшего фолликула образуется жёлтое тело (выделяет гормон прогестерон), потом оно превращается в белое тело — рубец. Пока созревает один фолликул, следующие уже растут. Запас овоцитов ограничен: новые овогонии после рождения не образуются, а овоциты расходуются до 45–50 лет.':
      'Spermatozoidlar doimiy hosil boʻladi, tuxum hujayralar esa bittadan: taxminan har 28 sutkada tuxumdonda bitta follikul yetiladi, ovulyatsiyada bitta II tartib ovotsit chiqadi. Yorilgan follikul oʻrnida sariq tana (progesteron gormonini ajratadi) hosil boʻladi, keyin u oq tana — chandiqqa aylanadi. Bitta follikul yetilayotganda keyingilari allaqachon oʻsmoqda. Ovotsitlar zaxirasi cheklangan: tugʻilgandan keyin yangi ovogoniylar hosil boʻlmaydi, ovotsitlar esa 45–50 yoshgacha sarflanadi.',
    'Оплодотворение — слияние яйцеклетки и сперматозоида. У человека оно происходит в маточной трубе, в её широкой части — ампуле: туда при овуляции попадает овоцит II порядка из яичника, а навстречу ему по матке поднимаются сперматозоиды.<br><small>3D-модель органов — «Female Reproductive System», Stanford Medicine EdTech, CC BY 4.0 (изменена).</small>':
      'Urugʻlanish — tuxum hujayra va spermatozoidning qoʻshilishi. Odamda u bachadon nayida, uning keng qismi — ampulada sodir boʻladi: u yerga ovulyatsiyada tuxumdondan II tartib ovotsit tushadi, unga peshvoz bachadon boʻylab spermatozoidlar koʻtariladi.<br><small>Organlar 3D-modeli — «Female Reproductive System», Stanford Medicine EdTech, CC BY 4.0 (oʻzgartirilgan).</small>',
    'Из влагалища сперматозоиды проходят канал шейки матки, полость матки и попадают в маточные трубы. До ампулы трубы доплывают немногие из сотен миллионов. Овоцит II порядка вышел из лопнувшего фолликула яичника и движется по трубе навстречу.':
      'Qindan spermatozoidlar bachadon boʻyni kanali va bachadon boʻshligʻi orqali oʻtib bachadon naylariga tushadi. Nay ampulasigacha yuz millionlardan ozginasi suzib boradi. II tartib ovotsit tuxumdonning yorilgan follikulidan chiqqan va nay boʻylab qarshi tomonga harakatlanmoqda.',
    'Овоцит II порядка окружён двумя оболочками: первичной (блестящей) и вторичной — фолликулярными клетками лучистого венца. Мейоз II в нём остановлен в метафазе: хромосомы стоят на веретене у края клетки, рядом — полярное тельце I порядка.':
      'II tartib ovotsit ikkita qobiq bilan oʻralgan: birlamchi (yaltiroq) va ikkilamchi — nursimon tojning follikul hujayralari. Unda meyoz II metafazada toʻxtatilgan: xromosomalar hujayra chetida boʻlinish dukida turibdi, yonida — I tartib qutb tanachasi.',
    'К яйцеклетке подплывают десятки сперматозоидов. Они протискиваются между фолликулярными клетками лучистого венца к блестящей оболочке, но оплодотворит яйцеклетку только один.':
      'Tuxum hujayra yoniga oʻnlab spermatozoidlar suzib keladi. Ular nursimon tojning follikul hujayralari orasidan yaltiroq qobiq tomon siqilib oʻtadi, ammo tuxum hujayrani faqat bittasi urugʻlantiradi.',
    'У блестящей оболочки акросома сперматозоида — пузырёк с ферментами на головке — разрушается, и ферменты растворяют оболочку. В головке — ядро с гаплоидным набором (n = 23).':
      'Yaltiroq qobiq yonida spermatozoid akrosomasi — boshchadagi fermentli pufakcha — yemiriladi va fermentlar qobiqni eritadi. Boshchada gaploid toʻplamli (n = 23) yadro bor.',
    'Мембраны сперматозоида и яйцеклетки сливаются, ядро сперматозоида погружается в цитоплазму. Сразу по мембране яйцеклетки проходит кортикальная реакция: гранулы под мембраной выбрасывают содержимое, оболочка отходит и уплотняется — это оболочка оплодотворения, другие сперматозоиды уже не проникнут.':
      'Spermatozoid va tuxum hujayra membranalari qoʻshiladi, spermatozoid yadrosi sitoplazmaga botadi. Darhol tuxum hujayra membranasi boʻylab kortikal reaksiya oʻtadi: membrana ostidagi granulalar tarkibini chiqaradi, qobiq ajraladi va zichlashadi — bu urugʻlanish qobigʻi, boshqa spermatozoidlar endi kira olmaydi.',
    'Проникновение сперматозоида запускает конец мейоза II: сестринские хроматиды расходятся, отделяется полярное тельце II порядка, полярное тельце I порядка тоже может разделиться. Полярные тельца не нужны — они разрушаются. В яйцеклетке собирается ядро с набором n, ядро сперматозоида набухает — у каждого по 23 хромосомы.':
      'Spermatozoid kirishi meyoz II yakunini ishga tushiradi: qardosh xromatidalar ajraladi, II tartib qutb tanachasi ajralib chiqadi, I tartib qutb tanachasi ham boʻlinishi mumkin. Qutb tanachalari kerak emas — ular yemiriladi. Tuxum hujayrada n toʻplamli yadro yigʻiladi, spermatozoid yadrosi shishadi — har birida 23 tadan xromosoma.',
    'Ядра яйцеклетки и сперматозоида сближаются и сливаются: n = 23 от матери и n = 23 от отца — у зиготы диплоидный набор 2n = 46. В модели — по 2 хромосомы в каждом наборе, настоящий набор — в лупе.':
      'Tuxum hujayra va spermatozoid yadrolari yaqinlashadi va qoʻshiladi: onadan n = 23 va otadan n = 23 — zigotada diploid toʻplam 2n = 46. Modelda — har bir toʻplamda 2 tadan xromosoma, haqiqiy toʻplam — lupada.',
    'Упорядочим хромосомы зиготы: 23 от матери (из яйцеклетки) и 23 от отца (из сперматозоида). 22 из них — аутосомы, одна — половая: в яйцеклетке всегда X, в сперматозоиде — X или Y. У каждой материнской аутосомы есть отцовская того же вида.':
      'Zigota xromosomalarini tartibga solamiz: 23 tasi onadan (tuxum hujayradan) va 23 tasi otadan (spermatozoiddan). Ulardan 22 tasi — autosomalar, bittasi — jinsiy: tuxum hujayrada doim X, spermatozoidda — X yoki Y. Har bir ona autosomasi uchun oʻsha turdagi ota autosomasi bor.',
    'Хромосомы зиготы складываются в 23 пары: в каждой паре одна хромосома от матери, другая — от отца. 22 пары аутосом и пара половых хромосом: X от матери и X или Y от отца — пол будущего ребёнка зависит от сперматозоида (44 + XY — мальчик, 44 + XX — девочка). Поэтому гаметы и должны быть гаплоидными: при оплодотворении набор восстанавливается, а не удваивается.':
      'Zigota xromosomalari 23 juftga yigʻiladi: har bir juftda bitta xromosoma onadan, ikkinchisi — otadan. 22 juft autosoma va bir juft jinsiy xromosoma: onadan X va otadan X yoki Y — boʻlajak bolaning jinsi spermatozoidga bogʻliq (44 + XY — oʻgʻil bola, 44 + XX — qiz bola). Shuning uchun gametalar gaploid boʻlishi shart: urugʻlanishda toʻplam ikkilanmaydi, balki tiklanadi.',
    'Зигота делится митозом — начинается дробление. Перед каждым делением ДНК удваивается: хромосомы становятся двухроматидными, а при делении сестринские хроматиды расходятся в две новые клетки. Поэтому у каждой клетки зародыша те же 46 хромосом, что у зиготы: 23 от матери и 23 от отца. Клетки делятся, почти не успевая расти, — зародыш внутри блестящей оболочки не увеличивается.':
      'Zigota mitoz bilan boʻlinadi — maydalanish boshlanadi. Har bir boʻlinishdan oldin DNK ikkilanadi: xromosomalar ikki xromatidalik boʻladi, boʻlinishda esa qardosh xromatidalar ikkita yangi hujayraga ajraladi. Shuning uchun murtakning har bir hujayrasida zigotadagi kabi 46 ta xromosoma: 23 tasi onadan va 23 tasi otadan. Hujayralar deyarli oʻsishga ulgurmasdan boʻlinadi — yaltiroq qobiq ichidagi murtak kattalashmaydi.',
    'Клетки делятся дальше: 16, 32… — так из одной зиготы получаются все клетки тела (около 30 триллионов). Каждая получает тот же набор, что был у зиготы, — 2n = 46: и аутосомы, и половые хромосомы. Нейрон, клетка кожи, клетка кишечника и лейкоцит выглядят и работают по-разному, а хромосомы у них одни и те же.':
      'Hujayralar boʻlinishda davom etadi: 16, 32… — shu tariqa bitta zigotadan tananing barcha hujayralari (qariyb 30 trillion) hosil boʻladi. Har biri zigotada boʻlgan toʻplamning oʻzini oladi — 2n = 46: autosomalar ham, jinsiy xromosomalar ham. Neyron, teri hujayrasi, ichak hujayrasi va leykotsit turlicha koʻrinadi va ishlaydi, ammo ulardagi xromosomalar bir xil.',

    // ── Embryogenesis (embryogenesis) DOM & UI ─────────────────────────────
    'Значок: гаструла — наружный слой голубой, внутренний жёлтый':
      'Belgisi: gastrula — tashqi qavati koʻk, ichki qavati sariq',
    'Учебная сцена: эмбриогенез': 'Oʻquv sahnasi: embriogenez',
    'Весь путь по шагам: оплодотворение, дробление, гаструляция, нейруляция, органогенез, плацента':
      'Bosqichma-bosqich butun yoʻl: urugʻlanish, maydalanish, gastrulyatsiya, neyrulyatsiya, organogenez, yoʻldosh',
    'Выберите, что происходит дальше на каждом шаге эмбриогенеза':
      'Embriogenezning har bir bosqichida keyin nima sodir boʻlishini tanlang',
    'Этапы эмбриогенеза': 'Embriogenez bosqichlari',
    'Оплодотворение в маточной трубе, затем зародыш в разрезе: дробление, бластула, гаструла, нейрула; цветом показаны зародышевые листки':
      'Bachadon nayida urugʻlanish, soʻngra murtak kesmada: maydalanish, blastula, gastrula, neyrula; ranglar bilan murtak varaqalari koʻrsatilgan',
    'Выберите, что происходит дальше: от встречи гамет до плаценты.':
      'Keyin nima sodir boʻlishini tanlang: gametalar uchrashuvidan yoʻldoshgacha.',
    'Тренировка пройдена: от гамет до плода':
      'Mashq yakunlandi: gametalardan homilagacha',

    // ── Embryogenesis Chapters, Buttons, 3D & Diagram Labels ───────────────
    'Дробление': 'Maydalanish',
    'Имплантация': 'Implantatsiya',
    'Гаструляция': 'Gastrulyatsiya',
    'Нейруляция': 'Neyrulyatsiya',
    'Органогенез': 'Organogenez',
    'Плацента': 'Yoʻldosh',
    'Приблизить яйцеклетку': 'Tuxum hujayrani yaqinlashtirish',
    'Завершить мейоз II': 'Meyoz II ni yakunlash',
    'Первое деление': 'Birinchi boʻlinish',
    'Второе деление': 'Ikkinchi boʻlinish',
    'Делиться дальше': 'Boʻlinishda davom etish',
    'Образовать бластулу': 'Blastula hosil qilish',
    'К стенке матки': 'Bachadon devoriga',
    'Внедриться в стенку': 'Devorga kirib joylashish',
    'Начать гаструляцию': 'Gastrulyatsiyani boshlash',
    'Впячивание до конца': 'Oxirigacha ichga botish',
    'Вытянуть гаструлу': 'Gastrulani choʻzish',
    'Разрезать поперёк': 'Koʻndalang kesish',
    'Заложить мезодерму': 'Mezodermani shakllantirish',
    'Обособить хорду': 'Xordani ajratish',
    'Нервный желобок': 'Nerv egatchasi',
    'Замкнуть нервную трубку': 'Nerv naychasini yopish',
    'Образовать целом': 'Selom hosil qilish',
    'Зародышевые оболочки': 'Murtak pardalari',
    'Образовать плаценту': 'Yoʻldosh hosil qilish',
    'Плод растёт': 'Homila oʻsadi',
    'Обмен через плаценту': 'Yoʻldosh orqali almashinuv',
    'Кровь матери и плода не смешивается: вещества переходят через плацентарный барьер':
      'Ona va homila qoni aralashmaydi: moddalar yoʻldosh toʻsigʻi orqali oʻtadi',
    'Где происходит оплодотворение': 'Urugʻlanish qayerda sodir boʻladi',
    'Встреча гамет': 'Gametalar uchrashuvi',
    'Два гаплоидных набора': 'Ikkita gaploid toʻplam',
    'Первое деление — митоз': 'Birinchi boʻlinish — mitoz',
    'Морула': 'Morula',
    'Бластула': 'Blastula',
    'Внедрение в стенку матки': 'Bachadon devoriga kirib joylashish',
    'Гаструла': 'Gastrula',
    'Гаструла вытягивается': 'Gastrula choʻziladi',
    'Разрез поперёк': 'Koʻndalang kesma',
    'Хорда и нервная пластинка': 'Xorda va nerv plastinkasi',
    'Нервная трубка': 'Nerv naychasi',
    'Нейрула': 'Neyrula',
    'Плацентарный барьер': 'Yoʻldosh toʻsigʻi',
    ' <span class="lan">Эмбриогенез человека не изучается подробно в школьном курсе, поэтому данные этапы показаны на примере эмбриогенеза ланцетника.</span>':
      ' <span class="lan">Odam embriogenezi maktab kursida batafsil oʻrganilmaydi, shuning uchun bu bosqichlar lansetnik embriogenezi misolida koʻrsatilgan.</span>',
    'сперматозоиды': 'spermatozoidlar',
    'первичная оболочка': 'birlamchi qobiq',
    'вторичная оболочка': 'ikkilamchi qobiq',
    'полярное тельце': 'qutb tanachasi',
    'после мейоза I': 'meyoz I dan keyin',
    'пузырёк с ферментами': 'fermentli pufakcha',
    'ферменты акросомы': 'akrosoma fermentlari',
    'растворяют оболочку': 'qobiqni eritadi',
    'ядро сперматозоида — n': 'spermatozoid yadrosi — n',
    'оболочка оплодотворения': 'urugʻlanish qobigʻi',
    'другие сперматозоиды не проникнут': 'boshqa spermatozoidlar kira olmaydi',
    'набор n: 23 хромосомы': 'n toʻplam: 23 ta xromosoma',
    'в каждой — две хроматиды': 'har birida — ikkita xromatida',
    'хроматиды расходятся': 'xromatidalar ajraladi',
    'первое полярное тельце делится': 'birinchi qutb tanachasi boʻlinadi',
    'второе полярное тельце': 'ikkinchi qutb tanachasi',
    'отшнуровывается': 'ajralib chiqmoqda',
    'отшнуровалось': 'ajralib chiqdi',
    'в каждом — набор n': 'har birida — n toʻplam',
    'ядро яйцеклетки — n': 'tuxum hujayra yadrosi — n',
    '23 хромосомы от матери': 'onadan 23 ta xromosoma',
    'потяните к ядру яйцеклетки': 'tuxum hujayra yadrosi tomon torting',
    '23 хромосомы от отца': 'otadan 23 ta xromosoma',
    'ядро зиготы — 2n': 'zigota yadrosi — 2n',
    'n от матери + n от отца': 'onadan n + otadan n',
    'Потяните ядро сперматозоида к ядру яйцеклетки': 'Spermatozoid yadrosini tuxum hujayra yadrosi tomon torting',
    'Сведите ядра: потяните ядро сперматозоида к ядру яйцеклетки': 'Yadrolarni birlashtiring: spermatozoid yadrosini tuxum hujayra yadrosi tomon torting',
    'Попробуйте ещё — оболочка не пустит ни одного': 'Yana urinib koʻring — qobiq birortasini ham kiritmaydi',
    'Перетащите сперматозоид к яйцеклетке': 'Spermatozoidni tuxum hujayra tomon tortib keling',
    'не проникает': 'kirmaydi',
    'Матка, маточные трубы, яичники': 'Bachadon, bachadon naylari, tuxumdonlar',
    'Маточная труба изнутри': 'Bachadon nayi ichkaridan',
    'Яйцеклетка и сперматозоиды': 'Tuxum hujayra va spermatozoidlar',
    'Кортикальная реакция': 'Kortikal reaksiya',
    'Набор зиготы · 2n = 46': 'Zigota toʻplami · 2n = 46',
    'Ядра сливаются': 'Yadrolar qoʻshiladi',
    'Ампула трубы': 'Nay ampulasi',
    '1-е сутки': '1-sutka',
    'Слизистая матки': 'Bachadon shilliq qavati',
    'Стенка матки': 'Bachadon devori',
    'Маточная труба': 'Bachadon nayi',
    'Вход в матку': 'Bachadonga kirish',
    'Полость матки': 'Bachadon boʻshligʻi',
    '1–2-е сутки': '1–2-sutka',
    '2-е сутки': '2-sutka',
    '3-и сутки': '3-sutka',
    '4-е сутки': '4-sutka',
    '5-е сутки': '5-sutka',
    '6–7-е сутки': '6–7-sutka',
    '7–12-е сутки': '7–12-sutka',
    'зародыш в разрезе': 'murtak kesmada',
    'бластопор': 'blastopor',
    'бластула': 'blastula',
    'нервные валики': 'nerv valiklari',
    'нервная трубка': 'nerv naychasi',
    'зародыш целиком': 'murtak butunligicha',
    'в глубине — на заднем конце': 'ichkarida — orqa uchida',
    'хромосомы удваиваются': 'xromosomalar ikkilanadi',
    'каждая — из двух хроматид': 'har biri — ikkita xromatidadan',
    'в каждое новое ядро — по 46': 'har bir yangi yadroga — 46 tadan',
    'бластомеры': 'blastomerlar',
    'в каждом — 46 хромосом': 'har birida — 46 ta xromosoma',
    'спереди — половина из 32 клеток': 'oldinda — 32 ta hujayraning yarmi',
    'остальные — с обратной стороны': 'qolganlari — orqa tomonda',
    'размер зародыша не меняется': 'murtak oʻlchami oʻzgarmaydi',
    'клетки делятся дальше': 'hujayralar boʻlinishda davom etadi',
    'в срезе — 16 → 32': 'kesmada — 16 → 32',
    'бластоцель': 'blastosel',
    'первичная полость': 'birlamchi boʻshliq',
    'клетки расходятся к стенке': 'hujayralar devorga tarqaladi',
    'жидкость между клетками': 'hujayralar orasidagi suyuqlik',
    'зародыш в полости матки': 'murtak bachadon boʻshligʻida',
    'зародыш плывёт к матке': 'murtak bachadon tomon suzmoqda',
    'Маточная труба · к матке': 'Bachadon nayi · bachadon tomon',
    'Вход в полость матки': 'Bachadon boʻshligʻiga kirish',
    'вышла из оболочки': 'qobiqdan chiqdi',
    'бластула прикрепляется': 'blastula birikmoqda',
    'к слизистой матки': 'bachadon shilliq qavatiga',
    'слизистая матки — эндометрий': 'bachadon shilliq qavati — endometriy',
    'железы и сосуды': 'bezlar va qon tomirlari',
    'зародыш погружается в слизистую': 'murtak shilliq qavatga botmoqda',
    'наружные клетки растворяют её': 'tashqi hujayralar uni eritmoqda',
    'железа слизистой': 'shilliq qavat bezi',
    'слизистая смыкается': 'shilliq qavat yopiladi',
    'зародыш — внутри неё': 'murtak — uning ichida',
    'Слизистая матки · вблизи': 'Bachadon shilliq qavati · yaqindan',
    'Зародыш в слизистой матки': 'Bachadon shilliq qavatidagi murtak',
    'первичный рот': 'birlamchi ogʻiz',
    'на заднем конце зародыша': 'murtakning orqa uchida',
    'гаструла вытягивается': 'gastrula choʻziladi',
    'передний конец': 'oldingi uchi',
    'проведите пальцем по пунктиру': 'barmogʻingizni punktir boʻylab oʻtkazing',
    'разрез поперёк': 'koʻndalang kesma',
    'разрезать зародыш поперёк': 'murtakni koʻndalang kesish',
    'Гаструла · в разрезе': 'Gastrula · kesmada',
    'Гаструла · разрез поперёк': 'Gastrula · koʻndalang kesma',
    'Гаструла · поперечный разрез': 'Gastrula · koʻndalang kesim',
    'нервная система': 'nerv tizimi',
    'органы чувств': 'sezgi organlari',
    'Нервная система: головной и спинной мозг, нервы': 'Nerv tizimi: bosh va orqa miya, nervlar',
    'Органы чувств: сетчатка, хрусталик глаза': 'Sezgi organlari: koʻz toʻr pardasi, gavhari',
    'Эпидермис кожи, волосы, ногти, кожные железы': 'Teri epidermisi, sochlar, tirnoqlar, teri bezlari',
    'Эмаль зубов': 'Tish emali',
    'мышцы, скелет': 'mushaklar, skelet',
    'Мышцы: скелетные, гладкие, сердечная': 'Mushaklar: skelet, silliq, yurak mushaklari',
    'Скелет: кости и хрящи': 'Skelet: suyaklar va togʻaylar',
    'Кровь, сердце и сосуды': 'Qon, yurak va tomirlar',
    'Почки, половые железы, дерма кожи': 'Buyraklar, jinsiy bezlar, teri dermasi',
    'кишечник': 'ichak',
    'железы': 'bezlar',
    'Эпителий кишечника и желудка': 'Ichak va meʼda epiteliysi',
    'Печень, поджелудочная железа': 'Jigar, meʼda osti bezi',
    'Лёгкие: эпителий бронхов и альвеол': 'Oʻpka: bronxlar va alveolalar epiteliysi',
    'Щитовидная железа, тимус': 'Qalqonsimon bez, timus',
    'головной мозг': 'bosh miya',
    'спинной мозг': 'orqa miya',
    'кожа — эпидермис': 'teri — epidermis',
    'кишечная трубка': 'ichak naychasi',
    'бьётся с 22-х суток': '22-sutkadan urib turadi',
    'хорда': 'xorda',
    'сосуды': 'qon tomirlari',
    'аорта': 'aorta',
    'сетчатка, хрусталик': 'toʻr parda, gavhar',
    'Нейрула · поперечный разрез': 'Neyrula · koʻndalang kesma',
    'Зародыш растёт и изгибается': 'Murtak oʻsadi va egiladi',
    'Зародыш человека · 5 недель': 'Odam murtagi · 5 hafta',
    'Нажмите на листок — его органы засветятся': 'Varaqani bosing — uning organlari yorishadi',
    'эктодермы': 'ektoderma',
    'мезодермы': 'mezoderma',
    'энтодермы': 'entoderma',
    'жидкость защищает от высыхания, ударов и инфекций':
      'suyuqlik qurib qolish, zarbalar va infeksiyalardan himoya qiladi',
    'защита, газообмен, питание; ворсинки образуют плаценту':
      'himoya, gaz almashinuvi, oziqlanish; vorsinkalar yoʻldoshni hosil qiladi',
    'питание, кроветворение, первичные половые клетки':
      'oziqlanish, qon yaratish, birlamchi jinsiy hujayralar',
    'газообмен, накопление продуктов обмена':
      'gaz almashinuvi, moddalar almashinuvi mahsulotlarini toʻplash',
    'к зародышу — питание и O₂, обратно — продукты обмена':
      'murtakka — ozuqa va O₂, orqaga — moddalar almashinuvi mahsulotlari',
    'амнион': 'amnion',
    'внутри — околоплодная жидкость': 'ichida — homila oldi suyuqligi',
    'хорион с ворсинками': 'vorsinkali xorion',
    'желточный мешок': 'sarigʻlik xaltasi',
    'аллантоис': 'allantois',
    'пуповина': 'kindik',
    'стенка матки': 'bachadon devori',
    'Нажмите на оболочку — узнаете, зачем она': 'Pardani bosing — uning vazifasini bilib olasiz',
    'плацента': 'yoʻldosh',
    'ворсинки хориона + слизистая матки': 'xorion vorsinkalari + bachadon shilliq qavati',
    'сосуды: к плоду и от плода': 'tomirlar: homilaga va homiladan',
    'уменьшается': 'kichrayadi',
    'поворачивается головой вниз': 'boshi bilan pastga buriladi',
    'к родам — головой вниз': 'tugʻruqqa — boshi bilan pastga',
    'плод · 9 недель': 'homila · 9 hafta',
    'гормоны сохраняют беременность': 'gormonlar homiladorlikni saqlaydi',
    'околоплодная жидкость': 'homila oldi suyuqligi',
    'Зародыш · 5 недель · оболочки': 'Murtak · 5 hafta · pardalar',
    'Ворсинка плаценты · вблизи': 'Yoʻldosh vorsinkasi · yaqindan',
    'не готово': 'tayyor emas',
    'зародыш': 'murtak',
    'с околоплодной жидкостью': 'homila oldi suyuqligi bilan',
    'растёт до хориона': 'xoriongacha oʻsadi',
    'хорион': 'xorion',
    'его ворсинки уходят в плаценту': 'uning vorsinkalari yoʻldoshga kiradi',
    '<input type="range" min="5" max="38" step="0.01" value="5" aria-label="Срок беременности, недель от зачатия"><output aria-live="off"></output><span class="g3ring"></span>':
      '<input type="range" min="5" max="38" step="0.01" value="5" aria-label="Homiladorlik muddati, urugʻlanishdan haftalar"><output aria-live="off"></output><span class="g3ring"></span>',
    'Срок беременности, недель от зачатия': 'Homiladorlik muddati, urugʻlanishdan haftalar',
    'мочевина': 'mochevina',
    'антитело': 'antitana',
    'алкоголь': 'alkogol',
    'кровь матери': 'ona qoni',
    'от артерий стенки матки': 'bachadon devori arteriyalaridan',
    'ворсинка хориона': 'xorion vorsinkasi',
    'часть плода': 'homila qismi',
    'капилляр плода': 'homila kapillyari',
    'по пуповине — к плоду': 'kindik boʻylab — homilaga',
    'плацентарный барьер': 'yoʻldosh toʻsigʻi',
    'наружный слой': 'tashqi qavat',
    'внутренний слой': 'ichki qavat',
    'гастроцель': 'gastrosel',
    'полость первичной кишки': 'birlamchi ichak boʻshligʻi',
    'из энтодермы': 'entodermadan',
    'нервная пластинка': 'nerv plastinkasi',
    'нервный желобок': 'nerv egatchasi',
    'зачаток ЦНС': 'MNT boshlangʻichi',
    'целом': 'selom',
    'вторичная полость тела': 'ikkilamchi tana boʻshligʻi',
    'эпидермис кожи': 'teri epidermisi',
    'позвонок (скелет)': 'umurtqa (skelet)',
    'аорта и кровь': 'aorta va qon',
    'эпителий кишки': 'ichak epiteliysi',
    'поджелудочная железа': 'meʼda osti bezi',
    'Зигота · 46 хромосом': 'Zigota · 46 ta xromosoma',
    'Хромосомы удваиваются': 'Xromosomalar ikkilanadi',
    '2 бластомера': '2 ta blastomer',
    'Клетки делятся': 'Hujayralar boʻlinadi',
    '4 бластомера': '4 ta blastomer',
    '8 бластомеров': '8 ta blastomer',
    '16 бластомеров': '16 ta blastomer',
    'Морула · 32 бластомера': 'Morula · 32 ta blastomer',
    'Морула · в разрезе': 'Morula · kesmada',
    'Бластула · в разрезе': 'Blastula · kesmada',
    'Гаструляция · в разрезе': 'Gastrulyatsiya · kesmada',
    'Три зародышевых листка': 'Uchta murtak varaqasi',
    'Ранняя нейрула · поперечный разрез': 'Erta neyrula · koʻndalang kesma',
    'Нейруляция · поперечный разрез': 'Neyrulyatsiya · koʻndalang kesma',
    'Нейрула · осевые органы': 'Neyrula · oʻq organlari',
    'Кровь матери и плода не смешивается': 'Ona va homila qoni aralashmaydi',
    'от отца: 23 (X или Y)': 'otadan: 23 (X yoki Y)',
    'от отца: 23 (22 + X или Y)': 'otadan: 23 (22 + X yoki Y)',
    'Хорда': 'Xorda',

    // ── Embryogenesis Narrations ───────────────────────────────────────────
    '<b>Оплодотворение</b> — слияние яйцеклетки (n) и сперматозоида (n) в <b>зиготу</b> (2n). У человека оно <b>внутреннее</b> — в <b>маточной трубе</b>: из яичника при <b>овуляции</b> выходит яйцеклетка (овоцит II порядка), навстречу по матке и трубе плывут <b>сперматозоиды</b>.':
      '<b>Urugʻlanish</b> — tuxum hujayra (n) va spermatozoid (n) ning qoʻshilib <b>zigota</b> (2n) hosil qilishi. Odamda u <b>ichki</b> — <b>bachadon nayida</b> kechadi: <b>ovulyatsiya</b>da tuxumdondan tuxum hujayra (II tartib ovotsit) chiqadi, unga peshvoz bachadon va nay boʻylab <b>spermatozoidlar</b> suzib keladi.',
    '<b>Яйцеклетка</b> (n) крупная и неподвижная, с запасом питательных веществ. Её окружают <b>первичная оболочка</b> (её образует сама яйцеклетка) и <b>вторичная</b> — фолликулярные клетки. <b>Сперматозоиды</b> (n) мелкие и подвижные — их ведёт жгутик. До яйцеклетки доплывают немногие из сотен миллионов.':
      '<b>Tuxum hujayra</b> (n) yirik va harakatsiz, oziq moddalar zaxirasiga ega. Uni <b>birlamchi qobiq</b> (uni tuxum hujayraning oʻzi hosil qiladi) va <b>ikkilamchi</b> — follikul hujayralari oʻrab turadi. <b>Spermatozoidlar</b> (n) mayda va harakatchan — ularni xivchin yetaklaydi. Tuxum hujayragacha yuz millionlardan ozginasi suzib yetadi.',
    'Сперматозоид касается оболочки, и <b>акросома</b> — пузырёк на его головке — выбрасывает <b>ферменты</b>. Они растворяют оболочку, и сперматозоид проходит сквозь неё к мембране яйцеклетки.':
      'Spermatozoid qobiqqa tegadi va uning boshchasidagi pufakcha — <b>akrosoma</b> — <b>fermentlar</b> chiqaradi. Ular qobiqni eritadi va spermatozoid uning orasidan tuxum hujayra membranasiga oʻtadi.',
    'Мембраны сперматозоида и яйцеклетки сливаются — внутрь попадает <b>ядро сперматозоида</b>. Сразу по яйцеклетке бежит волна: гранулы под мембраной выбрасывают содержимое, и оболочка становится <b>оболочкой оплодотворения</b> — <b>другие сперматозоиды проникнуть уже не могут</b>.':
      'Spermatozoid va tuxum hujayra membranalari qoʻshiladi — ichkariga <b>spermatozoid yadrosi</b> kiradi. Darhol tuxum hujayra boʻylab toʻlqin yuguradi: membrana ostidagi granulalar tarkibini chiqaradi va qobiq <b>urugʻlanish qobigʻiga</b> aylanadi — <b>boshqa spermatozoidlar endi kira olmaydi</b>.',
    'Только теперь <b>овоцит II порядка</b> заканчивает <b>мейоз II</b>: сестринские хроматиды расходятся. Над веретеном мембрана выпячивается бугорком, он перешнуровывается — и лишние хроматиды уходят во <b>второе полярное тельце</b> (почти без цитоплазмы: она остаётся яйцеклетке). Первое полярное тельце тоже делится. Остаётся гаплоидное <b>ядро яйцеклетки (n)</b>. Ядро сперматозоида (n) набухает, хвост и его митохондрии разрушаются; в обоих ядрах хромосомы раскручиваются.':
      'Endigina <b>II tartib ovotsit</b> <b>meyoz II</b> ni yakunlaydi: qardosh xromatidalar ajraladi. Boʻlinish duki ustida membrana doʻnglik boʻlib boʻrtadi, u tortilib ajraladi — va ortiqcha xromatidalar <b>ikkinchi qutb tanachasiga</b> oʻtadi (deyarli sitoplazmasiz: u tuxum hujayrada qoladi). Birinchi qutb tanachasi ham boʻlinadi. Gaploid <b>tuxum hujayra yadrosi (n)</b> qoladi. Spermatozoid yadrosi (n) shishadi, dumi va uning mitoxondriyalari yemiriladi; ikkala yadroda ham xromosomalar yoyiladi.',
    'В ядре яйцеклетки — её гаплоидный набор: <b>23 хромосомы</b> (22 + X). В ядре сперматозоида — тоже <b>23</b> (22 + X или 22 + Y; здесь Y — будет мальчик). Вне деления хромосомы раскручены — это нити <b>хроматина</b>; на рисунке они упаковываются, чтобы набор было видно: в каждом ядре — 23, в лупе — те же 23 крупно. В мейозе II на веретене для наглядности нарисованы по 2 хромосомы.':
      'Tuxum hujayra yadrosida — uning gaploid toʻplami: <b>23 ta xromosoma</b> (22 + X). Spermatozoid yadrosida — ham <b>23 ta</b> (22 + X yoki 22 + Y; bu yerda Y — oʻgʻil bola boʻladi). Boʻlinishdan tashqarida xromosomalar yoyilgan — bular <b>xromatin</b> iplari; rasmda toʻplam koʻrinishi uchun ular zichlanmoqda: har bir yadroda 23 ta, lupada — oʻsha 23 tasi yirik koʻrinishda. Meyoz II da koʻrgazmalilik uchun dukda 2 tadan xromosoma chizilgan.',
    'Ядра сближаются и <b>сливаются</b>: 23 хромосомы от матери + 23 от отца встают в одно ядро — <b>46</b>, n + n = <b>2n</b>. Это <b>зигота</b> — первая клетка нового организма, диплоидная. С оплодотворения начинается <b>эмбриональный период</b>: до рождения или выхода из яйцевых оболочек.':
      'Yadrolar yaqinlashadi va <b>qoʻshiladi</b>: onadan 23 ta xromosoma + otadan 23 tasi bitta yadroga joylashadi — <b>46</b>, n + n = <b>2n</b>. Bu <b>zigota</b> — yangi organizmning birinchi hujayrasi, diploid. Urugʻlanishdan <b>embrional davr</b> boshlanadi: tugʻilishgacha yoki tuxum qobiqlaridan chiqqungacha.',
    'Разложим 46 хромосом зиготы по видам: 23 от матери (из яйцеклетки) и 23 от отца (из сперматозоида). Они сходятся в <b>23 пары гомологичных хромосом</b>: в каждой паре одна хромосома от матери, другая — от отца. Пара 23 — половые хромосомы: X от матери и Y от отца (XY — будет мальчик; от отца с X — девочка, XX).':
      'Zigotaning 46 ta xromosomasini turlarga ajratamiz: 23 tasi onadan (tuxum hujayradan) va 23 tasi otadan (spermatozoiddan). Ular <b>23 juft gomologik xromosomalar</b>ga yigʻiladi: har bir juftda bitta xromosoma onadan, ikkinchisi — otadan. 23-juft — jinsiy xromosomalar: onadan X va otadan Y (XY — oʻgʻil bola boʻladi; otadan X bilan — qiz bola, XX).',
    'Зигота делится <b>митозом</b>. Перед делением каждая из 46 хромосом <b>удваивается</b> — становится из двух сестринских хроматид. Оболочка ядра исчезает, сестринские хроматиды расходятся в два новых ядра — в каждом снова <b>46</b>, и клетка делится. Два <b>бластомера</b> — в каждом <b>2n = 46</b>, как у зиготы (на рисунке — схемой, без веретена и фаз митоза). Полярные тельца больше не нужны — они разрушаются.':
      'Zigota <b>mitoz</b> bilan boʻlinadi. Boʻlinishdan oldin 46 ta xromosomaning har biri <b>ikkilanadi</b> — ikkita qardosh xromatidadan iborat boʻladi. Yadro qobigʻi yoʻqoladi, qardosh xromatidalar ikkita yangi yadroga ajraladi — har birida yana <b>46</b> tadan, va hujayra boʻlinadi. Ikkita <b>blastomer</b> — har birida zigotadagi kabi <b>2n = 46</b> (rasmda — sxema tarzida, duk va mitoz fazalarisiz). Qutb tanachalari endi kerak emas — ular yemiriladi.',
    'Зародыш плывёт по маточной трубе к матке — его несут реснички эпителия и сокращения стенки трубы. По пути оба бластомера делятся митозом одновременно: хромосомы удваиваются, хроматиды расходятся в новые ядра — в каждом по 46. Деления быстрые, с короткими интерфазами. Бластомеры не растут: <b>размер зародыша не меняется</b>.':
      'Murtak bachadon nayi boʻylab bachadon tomon suzmoqda — uni epiteliy kiprikchalari va nay devori qisqarishlari olib ketadi. Yoʻlda ikkala blastomer ham bir vaqtda mitoz bilan boʻlinadi: xromosomalar ikkilanadi, xromatidalar yangi yadrolarga ajraladi — har birida 46 tadan. Boʻlinishlar tez, qisqa interfazalar bilan kechadi. Blastomerlar oʻsmaydi: <b>murtak oʻlchami oʻzgarmaydi</b>.',
    'Зародыш проходит узкую часть трубы. Деления продолжаются: 8, 16, 32 клетки — в каждой тот же набор <b>2n</b>. Около 32 бластомеров — <b>морула</b>: плотный шарик без полости (спереди видна половина клеток, остальные — с обратной стороны). Клетки уменьшаются до размера обычных соматических клеток.':
      'Murtak nayning tor qismidan oʻtadi. Boʻlinishlar davom etadi: 8, 16, 32 ta hujayra — har birida oʻsha <b>2n</b> toʻplam. Taxminan 32 ta blastomer — <b>morula</b>: boʻshliqsiz zich sharcha (oldindan hujayralarning yarmi koʻrinadi, qolganlari — orqa tomonda). Hujayralar oddiy somatik hujayralar oʻlchamigacha kichrayadi.',
    'На 4-е сутки зародыш входит в полость матки. На срезе видно: клетки продолжают делиться, между ними собирается жидкость, клетки расходятся к стенке. Итог дробления — <b>бластула</b>: однослойный зародыш с полостью — <b>бластоцелем</b> (первичной полостью). Зародыш стал многоклеточным. Бластула выходит из оболочки оплодотворения.':
      '4-sutkada murtak bachadon boʻshligʻiga kiradi. Kesmada koʻrinib turibdi: hujayralar boʻlinishda davom etadi, ular orasida suyuqlik yigʻiladi, hujayralar devor tomon tarqaladi. Maydalanish natijasi — <b>blastula</b>: boʻshliq — <b>blastosel</b> (birlamchi boʻshliq) ga ega bir qavatli murtak. Murtak koʻp hujayraliga aylandi. Blastula urugʻlanish qobigʻidan chiqadi.',
    'На 6–7-е сутки бластула (у человека её называют бластоцистой) прикрепляется к слизистой оболочке матки — <b>эндометрию</b>, обычно в дне или на задней стенке матки. Слизистая к этому времени утолщена, богата железами и сосудами.':
      '6–7-sutkada blastula (odamda uni blastotsista deyishadi) bachadon shilliq qavatiga — <b>endometriy</b>ga, odatda bachadon tubida yoki orqa devorida birikadi. Shilliq qavat bu vaqtga kelib qalinlashgan, bezlar va qon tomirlariga boy boʻladi.',
    'Наружные клетки зародыша выделяют ферменты и растворяют слизистую — зародыш погружается в неё между железами и сосудами, и слизистая смыкается над ним. Это <b>имплантация</b>. Из наружных клеток потом разовьётся <b>хорион</b> с ворсинками, а из ворсинок и слизистой матки — <b>плацента</b>.':
      'Murtakning tashqi hujayralari fermentlar ajratib shilliq qavatni eritadi — murtak bezlar va qon tomirlari orasida uning ichiga botadi va shilliq qavat uning ustidan yopiladi. Bu <b>implantatsiya</b>. Tashqi hujayralardan keyin vorsinkali <b>xorion</b>, vorsinkalar va bachadon shilliq qavatidan esa — <b>yoʻldosh</b> rivojlanadi.',
    'Клетки бластулы начинают различаться: будущая <b>эктодерма</b> и будущая <b>энтодерма</b>. Клетки нижней части <b>впячиваются</b> внутрь — бластоцель уменьшается.':
      'Blastula hujayralari farqlana boshlaydi: boʻlajak <b>ektoderma</b> va boʻlajak <b>entoderma</b>. Pastki qism hujayralari ichkariga <b>botib kiradi</b> — blastosel kichrayadi.',
    '<b>Гаструла</b> — двухслойный зародыш: наружный листок — <b>эктодерма</b>, внутренний — <b>энтодерма</b>. Новая полость — <b>гастроцель</b>, полость первичной кишки — вытесняет бластоцель и открывается наружу <b>бластопором</b> — первичным ртом.':
      '<b>Gastrula</b> — ikki qavatli murtak: tashqi varaq — <b>ektoderma</b>, ichki varaq — <b>entoderma</b>. Yangi boʻshliq — <b>gastrosel</b>, birlamchi ichak boʻshligʻi — blastoselni siqib chiqaradi va tashqariga <b>blastopor</b> — birlamchi ogʻiz bilan ochiladi.',
    'Гаструла вытягивается вдоль оси: <b>бластопор</b> (первичный рот) оказывается на её заднем конце, полость первичной кишки тянется от переднего конца к бластопору. Разрежьте зародыш поперёк — проведите пальцем по пунктиру.':
      'Gastrula oʻq boʻylab choʻziladi: <b>blastopor</b> (birlamchi ogʻiz) uning orqa uchida boʻlib qoladi, birlamchi ichak boʻshligʻi oldingi uchidan blastoporgacha choʻziladi. Murtakni koʻndalang kesing — barmogʻingizni punktir boʻylab oʻtkazing.',
    'Чтобы видеть, как закладываются органы вдоль тела, разрежем зародыш <b>поперёк</b>, посередине: в срезе — кольцо эктодермы снаружи и кольцо энтодермы вокруг полости первичной кишки. Бластопор — в глубине полости, на заднем конце.':
      'Tana boʻylab organlar qanday shakllanishini koʻrish uchun murtakni oʻrtasidan <b>koʻndalang</b> kesamiz: kesmada — tashqarida ektoderma halqasi va birlamchi ichak boʻshligʻi atrofida entoderma halqasi. Blastopor — boʻshliq ichkarisida, orqa uchida.',
    'Поперечный разрез гаструлы. В конце гаструляции между эктодермой и энтодермой закладывается третий листок — <b>мезодерма</b>: у ланцетника — выпячиваниями стенки первичной кишки. У кишечнополостных мезодермы нет.':
      'Gastrulaning koʻndalang kesimi. Gastrulyatsiya oxirida ektoderma va entoderma orasida uchinchi varaq — <b>mezoderma</b> shakllanadi: lansetnikda — birlamchi ichak devorining boʻrtib chiqishlari orqali. Boʻshliqichlilarda mezoderma yoʻq.',
    'Из мезодермы обособляется <b>хорда</b> — внутренний осевой скелет хордовых. Под ней энтодерма замыкается в <b>кишечную трубку</b>. Под влиянием хорды эктодерма над ней становится <b>нервной пластинкой</b>.':
      'Mezodermadan xordalilarning ichki oʻq skeleti — <b>xorda</b> ajralib chiqadi. Uning ostida entoderma <b>ichak naychasiga</b> yopiladi. Xorda taʼsirida uning ustidagi ektoderma <b>nerv plastinkasiga</b> aylanadi.',
    'Нервная пластинка прогибается: края поднимаются <b>нервными валиками</b>, середина опускается — получается <b>нервный желобок</b>.':
      'Nerv plastinkasi egiladi: chetlari <b>nerv valiklari</b> boʻlib koʻtariladi, oʻrtasi pastga tushadi — <b>nerv egatchasi</b> hosil boʻladi.',
    'Валики смыкаются — нервная пластинка сворачивается в <b>нервную трубку</b>, зачаток центральной нервной системы. Трубка погружается под эктодерму, а эктодерма над ней срастается.':
      'Valiklar tutashadi — nerv plastinkasi markaziy nerv tizimining boshlangʻichi boʻlgan <b>nerv naychasiga</b> oʻraladi. Naycha ektoderma ostiga botadi, uning ustidagi ektoderma esa qoʻshilib oʻsadi.',
    'Карманы мезодермы по бокам разрастаются, их полость — <b>целом</b>, вторичная полость тела. <b>Нейрула</b> — зародыш с комплексом осевых органов: нервная трубка, хорда, кишечная трубка. Их закладка — <b>первичный органогенез</b>.':
      'Mezoderma choʻntaklari yon tomonlarda oʻsadi, ularning boʻshligʻi — <b>selom</b>, ikkilamchi tana boʻshligʻidir. <b>Neyrula</b> — oʻq organlari majmuasiga ega murtak: nerv naychasi, xorda, ichak naychasi. Ularning shakllanishi — <b>birlamchi organogenez</b>.',
    'Из зародышевых листков развиваются все ткани и органы: нервная ткань — из <b>эктодермы</b>, соединительные и мышечные — из <b>мезодермы</b>, эпителий — из всех трёх листков. К 5-й неделе зародыш человека длиной 5–7 мм похож на боб: голова, жаберные дуги, бьётся сердце, по спине — сомиты, растут зачатки рук и ног. Нажмите на листок — его органы засветятся.':
      'Murtak varaqalaridan barcha toʻqimalar va organlar rivojlanadi: nerv toʻqimasi — <b>ektodermadan</b>, biriktiruvchi va mushak toʻqimalari — <b>mezodermadan</b>, epiteliy — uchala varaqdan. 5-haftaga kelib uzunligi 5–7 mm boʻlgan odam murtagi loviyaga oʻxshaydi: bosh, jabra yoylari, yurak uradi, orqa boʻylab somitlar, qoʻl va oyoq boshlangʻichlari oʻsadi. Varaqani bosing — uning organlari yorishadi.',
    '<b>Амнион</b> окружает зародыш: околоплодная жидкость защищает от высыхания, перепадов температуры, ударов и инфекций. <b>Хорион</b> — защита, газообмен, питание, выделение. <b>Желточный мешок</b> — питание, кроветворение, первичные половые клетки. <b>Аллантоис</b> — газообмен, накопление продуктов обмена. С ними (у амниот) зародыш развивается вне воды.<br><small>3D-модели зародыша: NIH 3D, стадии Карнеги 14–23 (kbrowne, Virtual Human Embryo Project, CC BY 4.0).</small>':
      '<b>Amnion</b> murtakni oʻraydi: homila oldi suyuqligi qurib qolish, harorat oʻzgarishlari, zarbalar va infeksiyalardan himoya qiladi. <b>Xorion</b> — himoya, gaz almashinuvi, oziqlanish, ajratish. <b>Sarigʻlik xaltasi</b> — oziqlanish, qon yaratish, birlamchi jinsiy hujayralar. <b>Allantois</b> — gaz almashinuvi, moddalar almashinuvi mahsulotlarini toʻplash. Ular yordamida (amniotlarda) murtak suvdan tashqarida rivojlanadi.<br><small>Murtak 3D-modellari: NIH 3D, Karnegi 14–23 bosqichlari (kbrowne, Virtual Human Embryo Project, CC BY 4.0).</small>',
    'Ворсинки хориона врастают в стенку матки — образуется <b>плацента</b>, временный орган: ворсинки хориона (часть плода) и слизистая оболочка матки (часть матери). Желточный мешок и аллантоис редуцированы — их функции берёт на себя плацента. <b>Пуповина</b> с сосудами соединяет зародыш с плацентой.':
      'Xorion vorsinkalari bachadon devoriga oʻsib kiradi — <b>yoʻldosh</b> (platsenta), vaqtinchalik organ hosil boʻladi: xorion vorsinkalari (homila qismi) va bachadon shilliq qavati (ona qismi). Sarigʻlik xaltasi va allantois reduksiyaga uchragan — ularning vazifalarini yoʻldosh oʻz zimmasiga oladi. Qon tomirli <b>kindik</b> murtakni yoʻldosh bilan bogʻlaydi.',
    'Органы заложены — с 9-й недели зародыш называют <b>плодом</b>: дальше органы растут и созревают. Плод растёт в околоплодной жидкости, матка растёт вместе с ним. Плацента — ещё и эндокринная железа: её гормоны (<b>прогестерон</b> и др.) сохраняют беременность и готовят организм к родам. К 32–34-й неделе плод обычно поворачивается головой вниз — так он и рождается.<br><small>3D-модели: зародыш — NIH 3D, стадии Карнеги 14–23 (kbrowne, Virtual Human Embryo Project); плод — «Fetus in womb», Medical Animations, и «Fetus», gelmi.com.br (Sketchfab); все — CC BY 4.0.</small>':
      'Organlar shakllangan — 9-haftadan murtakni <b>homila</b> deb atashadi: keyin organlar oʻsadi va yetiladi. Homila homila oldi suyuqligida oʻsadi, bachadon ham u bilan birga oʻsadi. Yoʻldosh — yana endokrin bez hamdir: uning gormonlari (<b>progesteron</b> va boshq.) homiladorlikni saqlaydi va organizmni tugʻruqqa tayyorlaydi. 32–34-haftaga kelib homila odatda boshi bilan pastga buriladi — u shunday tugʻiladi.<br><small>3D-modellar: murtak — NIH 3D, Karnegi 14–23 bosqichlari (kbrowne, Virtual Human Embryo Project); homila — «Fetus in womb», Medical Animations va «Fetus», gelmi.com.br (Sketchfab); barchasi — CC BY 4.0.</small>',
    '<b>Кровь матери и плода не смешивается</b> — между ними плацентарный барьер: стенка ворсинки и стенка капилляра плода. Из крови матери плод получает <b>кислород</b> и <b>питательные вещества</b>, а отдаёт <b>углекислый газ</b> и продукты обмена (<b>мочевину</b>). По сосудам пуповины они идут к плоду и обратно. Через барьер проходят и <b>антитела</b> матери — они защищают плод (естественный пассивный иммунитет), — и вредные вещества, например <b>алкоголь</b>: он нарушает развитие плода.':
      '<b>Ona va homila qoni aralashmaydi</b> — ular orasida yoʻldosh toʻsigʻi bor: vorsinka devori va homila kapillyari devori. Ona qonidan homila <b>kislorod</b> va <b>oziq moddalar</b> oladi, <b>karbonat angidrid</b> va moddalar almashinuvi mahsulotlarini (<b>mochevina</b>) beradi. Kindik tomirlari boʻylab ular homilaga boradi va qaytadi. Toʻsiq orqali onaning <b>antitanalari</b> — ular homilani himoya qiladi (tabiiy passiv immunitet) — va zararli moddalar, masalan <b>alkogol</b> ham oʻtadi: u homila rivojlanishini buzadi.',

    // ── Embryogenesis Quiz ─────────────────────────────────────────────────
    'Оплодотворение. Как сперматозоид проходит оболочки яйцеклетки?':
      'Urugʻlanish. Spermatozoid tuxum hujayra qobiqlaridan qanday oʻtadi?',
    'Ферменты акросомы растворяют оболочки яйцеклетки':
      'Akrosoma fermentlari tuxum hujayra qobiqlarini eritadi',
    'Ферменты митохондрий растворяют оболочки яйцеклетки':
      'Mitoxondriya fermentlari tuxum hujayra qobiqlarini eritadi',
    'Митохондрии дают энергию для движения, ферментов наружу они не выделяют.':
      'Mitoxondriyalar harakat uchun energiya beradi, tashqariga ferment chiqarmaydi.',
    'Жгутик сперматозоида пробивает оболочки яйцеклетки':
      'Spermatozoid xivchini tuxum hujayra qobiqlarini teshib oʻtadi',
    'Жгутик только продвигает сперматозоид вперёд, оболочки он не разрушает.':
      'Xivchin faqat spermatozoidni oldinga siljitadi, qobiqlarni yemirmaydi.',
    'Ядро сперматозоида растворяет оболочки яйцеклетки':
      'Spermatozoid yadrosi tuxum hujayra qobiqlarini eritadi',
    'В ядре хранятся хромосомы, ферментов наружу оно не выделяет.':
      'Yadroda xromosomalar saqlanadi, u tashqariga ferment chiqarmaydi.',
    'Оплодотворение. Сперматозоид проник в овоцит II порядка. Что происходит с овоцитом?':
      'Urugʻlanish. Spermatozoid II tartib ovotsitga kirdi. Ovotsit bilan nima sodir boʻladi?',
    'Овоцит завершает мейоз II и отделяет полярное тельце':
      'Ovotsit meyoz II ni yakunlaydi va qutb tanachasini ajratadi',
    'Овоцит завершает мейоз I и отделяет полярное тельце':
      'Ovotsit meyoz I ni yakunlaydi va qutb tanachasini ajratadi',
    'Мейоз I закончился ещё до овуляции, так и получился овоцит II порядка.':
      'Meyoz I hali ovulyatsiyadan oldin tugagan, II tartib ovotsit shunday hosil boʻlgan.',
    'Овоцит завершает мейоз II и делится на две равные клетки':
      'Ovotsit meyoz II ni yakunlaydi va ikkita teng hujayraga boʻlinadi',
    'Деление неравномерное: почти вся цитоплазма остаётся в яйцеклетке.':
      'Boʻlinish notekis: deyarli barcha sitoplazma tuxum hujayrada qoladi.',
    'Овоцит завершает мейоз I и делится на две равные клетки':
      'Ovotsit meyoz I ni yakunlaydi va ikkita teng hujayraga boʻlinadi',
    'Мейоз I закончился ещё в яичнике, до овуляции.':
      'Meyoz I hali tuxumdondayoq, ovulyatsiyadan oldin tugagan.',
    'Оплодотворение. Мейоз II завершён, в яйцеклетке два гаплоидных ядра. Что происходит дальше?':
      'Urugʻlanish. Meyoz II yakunlandi, tuxum hujayrada ikkita gaploid yadro bor. Keyin nima sodir boʻladi?',
    'Ядра гамет сливаются, и у зиготы 46 хромосом':
      'Gametalar yadrolari qoʻshiladi va zigotada 46 ta xromosoma boʻladi',
    '✓ Верно. В каждой паре хромосом зиготы одна от матери, другая от отца.':
      '✓ Toʻgʻri. Zigotaning har bir xromosomalar juftida biri onadan, ikkinchisi otadan.',
    'Ядра гамет сливаются, и у зиготы 23 хромосомы':
      'Gametalar yadrolari qoʻshiladi va zigotada 23 ta xromosoma boʻladi',
    'При слиянии ядер хромосом не становится меньше.':
      'Yadrolar qoʻshilganda xromosomalar soni kamaymaydi.',
    'Идёт кроссинговер, и у зиготы 46 хромосом':
      'Krossingover ketadi va zigotada 46 ta xromosoma boʻladi',
    'Идёт кроссинговер, и у зиготы 23 хромосомы':
      'Krossingover ketadi va zigotada 23 ta xromosoma boʻladi',
    'Кроссинговер происходит в мейозе, а не при оплодотворении.':
      'Krossingover urugʻlanishda emas, meyozda sodir boʻladi.',
    'Начинается дробление. Что происходит с зиготой?':
      'Maydalanish boshlanadi. Zigota bilan nima sodir boʻladi?',
    'Зигота делится митозом, а бластомеры не успевают расти':
      'Zigota mitoz bilan boʻlinadi, blastomerlar esa oʻsishga ulgurmaydi',
    '✓ Верно. Бластомеры уменьшаются до размера соматических клеток.':
      '✓ Toʻgʻri. Blastomerlar somatik hujayralar oʻlchamigacha kichrayadi.',
    'Зигота делится митозом, и бластомеры успевают вырасти':
      'Zigota mitoz bilan boʻlinadi va blastomerlar oʻsishga ulguradi',
    'При дроблении размер и масса зародыша почти не меняются.':
      'Maydalanishda murtakning oʻlchami va massasi deyarli oʻzgarmaydi.',
    'Зигота делится мейозом, а бластомеры не успевают расти':
      'Zigota meyoz bilan boʻlinadi, blastomerlar esa oʻsishga ulgurmaydi',
    'Мейоз у человека идёт только при образовании гамет.':
      'Odamda meyoz faqat gametalar hosil boʻlishida kechadi.',
    'Зигота делится мейозом, и бластомеры успевают вырасти':
      'Zigota meyoz bilan boʻlinadi va blastomerlar oʻsishga ulguradi',
    'У животных мейоз даёт гаметы, а не клетки зародыша.':
      'Hayvonlarda meyoz murtak hujayralarini emas, gametalarni beradi.',
    'Дробление. Получилась морула — плотный шарик клеток. Что происходит дальше?':
      'Maydalanish. Morula — zich hujayralar sharchasi hosil boʻldi. Keyin nima sodir boʻladi?',
    'Внутри появляется первичная полость — бластоцель':
      'Ichkarida birlamchi boʻshliq — blastosel paydo boʻladi',
    '✓ Верно. Это бластула на примере ланцетника, у человека — бластоциста.':
      '✓ Toʻgʻri. Bu lansetnik misolida blastula, odamda — blastotsista.',
    'Внутри появляется вторичная полость — бластоцель':
      'Ichkarida ikkilamchi boʻshliq — blastosel paydo boʻladi',
    'Вторичная полость тела появится гораздо позже и называется иначе.':
      'Ikkilamchi tana boʻshligʻi ancha keyinroq paydo boʻladi va boshqacha ataladi.',
    'Внутри появляется первичная полость — гастроцель':
      'Ichkarida birlamchi boʻshliq — gastrosel paydo boʻladi',
    'Гастроцель — полость первичной кишки, а кишки у зародыша ещё нет.':
      'Gastrosel — birlamchi ichak boʻshligʻi, murtakda esa hali ichak yoʻq.',
    'Внутри появляется вторичная полость — гастроцель':
      'Ichkarida ikkilamchi boʻshliq — gastrosel paydo boʻladi',
    'Гастроцель — полость первичной кишки, её у зародыша пока нет.':
      'Gastrosel — birlamchi ichak boʻshligʻi, murtakda u hozircha yoʻq.',
    'гаструляция': 'gastrulyatsiya',
    'Начинается гаструляция у ланцетника: клетки впячиваются внутрь. Как теперь устроен зародыш?':
      'Lansetnikda gastrulyatsiya boshlanadi: hujayralar ichkariga botib kiradi. Endi murtak qanday tuzilgan?',
    'Эктодерма покрывает зародыш, а энтодерма выстилает гастроцель':
      'Ektoderma murtakni qoplaydi, entoderma esa gastroselni toʻshaydi',
    '✓ Верно. Получилась гаструла — двухслойный зародыш с бластопором.':
      '✓ Toʻgʻri. Blastoporli ikki qavatli murtak — gastrula hosil boʻldi.',
    'Энтодерма покрывает зародыш, а эктодерма выстилает гастроцель':
      'Entoderma murtakni qoplaydi, ektoderma esa gastroselni toʻshaydi',
    'Энтодерма не покрывает зародыш снаружи.':
      'Entoderma murtakni tashqaridan qoplamaydi.',
    'Эктодерма покрывает зародыш, а энтодерма выстилает бластоцель':
      'Ektoderma murtakni qoplaydi, entoderma esa blastoselni toʻshaydi',
    'Бластоцель — полость бластулы, при впячивании её вытесняет другая полость.':
      'Blastosel — blastula boʻshligʻi, ichga botishda uni boshqa boʻshliq siqib chiqaradi.',
    'Энтодерма покрывает зародыш, а эктодерма выстилает бластоцель':
      'Entoderma murtakni qoplaydi, ektoderma esa blastoselni toʻshaydi',
    'Энтодерма не лежит снаружи, а бластоцель при впячивании вытесняется.':
      'Entoderma tashqarida yotmaydi, blastosel esa ichga botishda siqib chiqariladi.',
    'Гаструляция заканчивается. Что происходит с зародышем?':
      'Gastrulyatsiya tugamoqda. Murtak bilan nima sodir boʻladi?',
    'Между эктодермой и энтодермой закладывается мезодерма':
      'Ektoderma va entoderma orasida mezoderma shakllanadi',
    '✓ Верно. Зародыш стал трёхслойным.': '✓ Toʻgʻri. Murtak uch qavatli boʻldi.',
    'Между эктодермой и мезодермой закладывается энтодерма':
      'Ektoderma va mezoderma orasida entoderma shakllanadi',
    'Энтодерма уже есть: она выстилает гастроцель.':
      'Entoderma allaqachon bor: u gastroselni toʻshab turadi.',
    'Между мезодермой и энтодермой закладывается эктодерма':
      'Mezoderma va entoderma orasida ektoderma shakllanadi',
    'Эктодерма уже есть: она покрывает зародыш снаружи.':
      'Ektoderma allaqachon bor: u murtakni tashqaridan qoplab turadi.',
    'Мезодерма не закладывается, зародыш остаётся двухслойным':
      'Mezoderma shakllanmaydi, murtak ikki qavatli boʻlib qoladi',
    'Двухслойными остаются кишечнополостные, а не ланцетник и человек.':
      'Ikki qavatli boʻlib lansetnik va odam emas, boʻshliqichlilar qoladi.',
    'Начинается нейруляция. Какой осевой орган закладывается первым и из какого листка?':
      'Neyrulyatsiya boshlanadi. Qaysi oʻq organi birinchi boʻlib va qaysi varaqdan shakllanadi?',
    'Из мезодермы обособляется хорда': 'Mezodermadan xorda ajralib chiqadi',
    'Из эктодермы обособляется хорда': 'Ektodermadan xorda ajralib chiqadi',
    'Наружный листок хорду не образует.': 'Tashqi varaq xordani hosil qilmaydi.',
    'Из мезодермы обособляется кишечная трубка': 'Mezodermadan ichak naychasi ajralib chiqadi',
    'Кишечная трубка образуется из энтодермы.': 'Ichak naychasi entodermadan hosil boʻladi.',
    'Из эктодермы обособляется кишечная трубка': 'Ektodermadan ichak naychasi ajralib chiqadi',
    'Кишечная трубка — производное энтодермы.': 'Ichak naychasi — entoderma hosilasi.',
    'Нейруляция. Хорда обособилась. Что происходит над ней?':
      'Neyrulyatsiya. Xorda ajralib chiqdi. Uning ustida nima sodir boʻladi?',
    'Эктодерма над хордой сворачивается в нервную трубку':
      'Xorda ustidagi ektoderma nerv naychasiga oʻraladi',
    '✓ Верно. Нервная пластинка становится желобком, затем трубкой.':
      '✓ Toʻgʻri. Nerv plastinkasi egatchaga, soʻngra naychaga aylanadi.',
    'Эктодерма над хордой превращается в хрящи позвоночника':
      'Xorda ustidagi ektoderma umurtqa togʻaylariga aylanadi',
    'Хрящи позвоночника развиваются из мезодермы.':
      'Umurtqa togʻaylari mezodermadan rivojlanadi.',
    'Эктодерма над хордой превращается в мышцы спины':
      'Xorda ustidagi ektoderma orqa mushaklariga aylanadi',
    'Мышцы спины развиваются из мезодермы.':
      'Orqa mushaklari mezodermadan rivojlanadi.',
    'Эктодерма над хордой сворачивается в кровеносный сосуд':
      'Xorda ustidagi ektoderma qon tomiriga oʻraladi',
    'Кровеносные сосуды развиваются из мезодермы.':
      'Qon tomirlari mezodermadan rivojlanadi.',
    'Нейруляция. Осевые органы заложены. Что происходит дальше?':
      'Neyrulyatsiya. Oʻq organlari shakllandi. Keyin nima sodir boʻladi?',
    'В мезодерме появляется целом — вторичная полость тела':
      'Mezodermada selom — ikkilamchi tana boʻshligʻi paydo boʻladi',
    '✓ Верно. Это нейрула. Закладка осевых органов — первичный органогенез.':
      '✓ Toʻgʻri. Bu neyrula. Oʻq organlarining shakllanishi — birlamchi organogenez.',
    'В мезодерме появляется целом — первичная полость тела':
      'Mezodermada selom — birlamchi tana boʻshligʻi paydo boʻladi',
    'Первичная полость — бластоцель, она появилась ещё у бластулы.':
      'Birlamchi boʻshliq — blastosel, u hali blastuladayoq paydo boʻlgan.',
    'В эктодерме появляется целом — вторичная полость тела':
      'Ektodermada selom — ikkilamchi tana boʻshligʻi paydo boʻladi',
    'Эктодерма — наружный листок, полость тела она не образует.':
      'Ektoderma — tashqi varaq, u tana boʻshligʻini hosil qilmaydi.',
    'В эктодерме появляется целом — первичная полость тела':
      'Ektodermada selom — birlamchi tana boʻshligʻi paydo boʻladi',
    'Эктодерма полость тела не образует.': 'Ektoderma tana boʻshligʻini hosil qilmaydi.',
    'производные листков': 'varaqalar hosilalari',
    'Органогенез продолжается. Что развивается из энтодермы?':
      'Organogenez davom etadi. Entodermadan nima rivojlanadi?',
    'Из энтодермы развиваются печень и поджелудочная железа':
      'Entodermadan jigar va meʼda osti bezi rivojlanadi',
    '✓ Верно. Ещё из энтодермы развивается эпителий кишечника и лёгких.':
      '✓ Toʻgʻri. Yana entodermadan ichak va oʻpka epiteliysi rivojlanadi.',
    'Из энтодермы развиваются почки и мочеточники':
      'Entodermadan buyraklar va siydik yoʻllari rivojlanadi',
    'Почки и мочеточники развиваются из мезодермы.':
      'Buyraklar va siydik yoʻllari mezodermadan rivojlanadi.',
    'Из энтодермы развивается мышечная ткань желудка и кишечника':
      'Entodermadan meʼda va ichakning mushak toʻqimasi rivojlanadi',
    'Мышечная ткань желудка и кишечника развивается из мезодермы.':
      'Meʼda va ichakning mushak toʻqimasi mezodermadan rivojlanadi.',
    'Из энтодермы развиваются хрусталик и сетчатка глаза':
      'Entodermadan koʻz gavhari va toʻr pardasi rivojlanadi',
    'Хрусталик и сетчатка глаза развиваются из эктодермы.':
      'Koʻz gavhari va toʻr pardasi ektodermadan rivojlanadi.',
    'Плацента. Зародыш растёт в стенке матки. Что образует плаценту?':
      'Yoʻldosh. Murtak bachadon devorida oʻsmoqda. Yoʻldoshni nima hosil qiladi?',
    'Ворсинки хориона врастают в слизистую оболочку матки':
      'Xorion vorsinkalari bachadon shilliq qavatiga oʻsib kiradi',
    '✓ Верно. Плацента — временный орган из тканей зародыша и матери.':
      '✓ Toʻgʻri. Yoʻldosh — murtak va ona toʻqimalaridan iborat vaqtinchalik organ.',
    'Ворсинки амниона врастают в слизистую оболочку матки':
      'Amnion vorsinkalari bachadon shilliq qavatiga oʻsib kiradi',
    'У амниона ворсинок нет: он ограничивает полость с околоплодной жидкостью.':
      'Amnionda vorsinkalar yoʻq: u homila oldi suyuqligi boʻlgan boʻshliqni chegaralaydi.',
    'Желточный мешок врастает в слизистую оболочку матки':
      'Sarigʻlik xaltasi bachadon shilliq qavatiga oʻsib kiradi',
    'Желточный мешок у человека редуцирован, в матку он не врастает.':
      'Odamda sarigʻlik xaltasi reduksiyaga uchragan, u bachadonga oʻsib kirmaydi.',
    'Пуповина врастает в слизистую оболочку матки':
      'Kindik bachadon shilliq qavatiga oʻsib kiradi',
    'Пуповина соединяет зародыш с плацентой, в стенку матки она не врастает.':
      'Kindik murtakni yoʻldosh bilan bogʻlaydi, bachadon devoriga oʻsib kirmaydi.',
    'Плацента. Плод растёт. Как он получает кислород?':
      'Yoʻldosh. Homila oʻsmoqda. U kislorodni qanday oladi?',
    'Кислород переходит в кровь плода через плаценту':
      'Kislorod homila qoniga yoʻldosh orqali oʻtadi',
    '✓ Верно. Между кровью матери и плода — плацентарный барьер.':
      '✓ Toʻgʻri. Ona va homila qoni orasida — yoʻldosh toʻsigʻi bor.',
    'Кислород поступает к плоду через околоплодную жидкость':
      'Kislorod homilaga homila oldi suyuqligi orqali keladi',
    'Околоплодная жидкость защищает плод, кислорода она не приносит.':
      'Homila oldi suyuqligi homilani himoya qiladi, kislorod yetkazib bermaydi.',
    'Кровь матери перетекает в кровь плода через плаценту':
      'Ona qoni yoʻldosh orqali homila qoniga oqib oʻtadi',
    'Кровь матери и плода не смешивается.': 'Ona va homila qoni aralashmaydi.',
    'Кровь матери поступает к плоду через околоплодную жидкость':
      'Ona qoni homilaga homila oldi suyuqligi orqali keladi',
    'Кровь матери к плоду не попадает.': 'Ona qoni homilaga tushmaydi.',

    // ── Germ Layers (germ-layers) DOM, Cards & Explanations ────────────────
    'Значок: три зародышевых листка': 'Belgisi: uchta murtak varaqasi',
    'Зародышевые листки': 'Murtak varaqalari',
    'Органы и ткани — из конспекта NeoFamily и заданий ЕГЭ ·':
      'Organlar va toʻqimalar — EduSAT Academy konspekti va imtihon topshiriqlaridan ·',
    'Зародышевые листки: тренажёр ЕГЭ': 'Murtak varaqalari: mashq trenajyori',
    'наружный': 'tashqi',
    'внутренний': 'ichki',
    'средний': 'oʻrta',
    'Здесь была ошибка': 'Bu yerda xato boʻlgan',
    'Без единой ошибки. Новый раунд подберёт органы, которые встречались реже.':
      'Bitta ham xatosiz. Yangi raund kamroq uchragan organlarni tanlab beradi.',
    'Ошибки отмечены ✗ в колонках. «Повторить ошибки» — ещё раз только эти органы.':
      'Xatolar ustunlarda ✗ bilan belgilangan. «Xatolarni takrorlash» — yana faqat shu organlar.',
    'Сбросить сохранённую статистику по всем органам?':
      'Barcha organlar boʻyicha saqlangan statistika tiklansinmi?',

    'Производное эпидермиса — из эктодермы, как волосы, ногти, когти и перья.':
      'Epidermis hosilasi — ektodermadan, xuddi soch, tirnoq, changal va patlar kabi.',
    'Потовые и сальные железы кожи — производные эпидермиса, поэтому развиваются из эктодермы.':
      'Terining ter va yogʻ bezlari — epidermis hosilalari, shuning uchun ektodermadan rivojlanadi.',
    'Вся нервная система — из эктодермы: рецепторы, нервы, спинной и головной мозг.':
      'Butun nerv tizimi — ektodermadan: retseptorlar, nervlar, orqa va bosh miya.',
    'Гипофиз и эпифиз — железы внутренней секреции, но развиваются из эктодермы. Щитовидная железа развивается из энтодермы.':
      'Gipofiz va epifiz — ichki sekretsiya bezlari, ammo ektodermadan rivojlanadi. Qalqonsimon bez entodermadan rivojlanadi.',
    'Эпителий желудка и кишечника развивается из энтодермы. Мышцы их стенки развиваются из мезодермы.':
      'Meʼda va ichak epiteliysi entodermadan rivojlanadi. Ularning devor mushaklari mezodermadan rivojlanadi.',
    'Эпителий дыхательной системы (трахеи, бронхов, альвеол лёгких) развивается из энтодермы.':
      'Nafas olish tizimi (traxeya, bronxlar, oʻpka alveolalari) epiteliysi entodermadan rivojlanadi.',
    'Печень и поджелудочная железа — выросты кишечной трубки, поэтому из энтодермы.':
      'Jigar va meʼda osti bezi — ichak naychasining oʻsimtalari, shuning uchun entodermadan.',
    'Щитовидная и паращитовидные железы развиваются из энтодермы. Гипофиз развивается из эктодермы.':
      'Qalqonsimon va qalqonsimon oldi bezlari entodermadan rivojlanadi. Gipofiz ektodermadan rivojlanadi.',
    'Все мышечные ткани (гладкая, поперечно-полосатая скелетная и сердечная) развиваются из мезодермы.':
      'Barcha mushak toʻqimalari (silliq, koʻndalang-targʻil skelet va yurak mushagi) mezodermadan rivojlanadi.',
    'Соединительные ткани (кровь, лимфа, костная, хрящевая, жировая) развиваются из мезодермы.':
      'Biriktiruvchi toʻqimalar (qon, limfa, suyak, togʻay, yogʻ toʻqimasi) mezodermadan rivojlanadi.',
    'Почки и мочеточники развиваются из мезодермы. Эпителий мочевого пузыря развивается из энтодермы.':
      'Buyraklar va siydik yoʻllari mezodermadan rivojlanadi. Siydik pufagi epiteliysi entodermadan rivojlanadi.',
    'Половая система (матка, яичники, семенники) развивается из мезодермы.':
      'Jinsiy tizim (bachadon, tuxumdonlar, urugʻdonlar) mezodermadan rivojlanadi.',
    'Кровеносная система (сердце и сосуды) развивается из мезодермы.':
      'Qon aylanish tizimi (yurak va tomirlar) mezodermadan rivojlanadi.',
    'Склера и сосудистая оболочка глаза развиваются из мезодермы. Сетчатка и хрусталик развиваются из эктодермы.':
      'Koʻzning sklerasi va tomirli pardasi mezodermadan rivojlanadi. Toʻr parda va gavhar ektodermadan rivojlanadi.',

    'Эпидермис кожи': 'Teri epidermisi',
    'Эпидермис — наружный слой кожи, он развивается из эктодермы. Дерма кожи развивается из мезодермы.':
      'Epidermis — terining tashqi qavati, u ektodermadan rivojlanadi. Teri dermasi mezodermadan rivojlanadi.',
    'Волосы': 'Sochlar',
    'Ногти': 'Tirnoqlar',
    'Когти': 'Changallar',
    'Перья': 'Patlar',
    'Потовые железы': 'Ter bezlari',
    'Сальные железы': 'Yogʻ bezlari',
    'Эмаль зубов — из эктодермы: её образует эпителий ротовой полости.':
      'Tish emali — ektodermadan: uni ogʻiz boʻshligʻi epiteliysi hosil qiladi.',
    'Хрусталик глаза': 'Koʻz gavhari',
    'Хрусталик и сетчатка глаза развиваются из эктодермы. Склера и сосудистая оболочка глаза развиваются из мезодермы.':
      'Koʻz gavhari va toʻr pardasi ektodermadan rivojlanadi. Koʻzning sklerasi va tomirli pardasi mezodermadan rivojlanadi.',
    'Эпителий ротовой полости': 'Ogʻiz boʻshligʻi epiteliysi',
    'Эпителий ротовой полости развивается из эктодермы. Эпителий желудка и кишечника развивается из энтодермы.':
      'Ogʻiz boʻshligʻi epiteliysi ektodermadan rivojlanadi. Meʼda va ichak epiteliysi entodermadan rivojlanadi.',
    'Эпителий носовой полости': 'Burun boʻshligʻi epiteliysi',
    'Эпителий носовой полости развивается из эктодермы. Эпителий трахеи и бронхов развивается из энтодермы.':
      'Burun boʻshligʻi epiteliysi ektodermadan rivojlanadi. Traxeya va bronxlar epiteliysi entodermadan rivojlanadi.',
    'Эпителий анального отверстия': 'Anal teshik epiteliysi',
    'Эпителий анального отверстия развивается из эктодермы. Эпителий кишечника развивается из энтодермы.':
      'Anal teshik epiteliysi ektodermadan rivojlanadi. Ichak epiteliysi entodermadan rivojlanadi.',
    'Нервы': 'Nervlar',
    'Спинной мозг': 'Orqa miya',
    'Головной мозг': 'Bosh miya',
    'Органы чувств': 'Sezgi organlari',
    'Органы чувств — из эктодермы, как и вся нервная система.':
      'Sezgi organlari — ektodermadan, xuddi butun nerv tizimi kabi.',
    'Сетчатка глаза': 'Koʻz toʻr pardasi',
    'Сетчатка и хрусталик глаза развиваются из эктодермы. Склера и сосудистая оболочка глаза развиваются из мезодермы.':
      'Koʻz toʻr pardasi va gavhari ektodermadan rivojlanadi. Koʻzning sklerasi va tomirli pardasi mezodermadan rivojlanadi.',
    'Гипофиз': 'Gipofiz',
    'Эпифиз': 'Epifiz',
    'Нервная ткань': 'Nerv toʻqimasi',
    'Нервная ткань — из эктодермы, как и вся нервная система.':
      'Nerv toʻqimasi — ektodermadan, xuddi butun nerv tizimi kabi.',
    'Нервная система': 'Nerv tizimi',
    'Нервная трубка образуется из эктодермы, из неё развиваются головной и спинной мозг. Хорда под ней развивается из мезодермы.':
      'Nerv naychasi ektodermadan hosil boʻladi, undan bosh va orqa miya rivojlanadi. Uning ostidagi xorda mezodermadan rivojlanadi.',
    'Нервная пластинка — утолщённая эктодерма на спинной стороне зародыша; она сворачивается в нервную трубку.':
      'Nerv plastinkasi — murtakning orqa tomonidagi qalinlashgan ektoderma; u nerv naychasiga oʻraladi.',
    'Роговые чешуи рептилий': 'Sudralib yuruvchilarning muguz tangachalari',
    'Роговые чешуи рептилий — производное эпидермиса, поэтому развиваются из эктодермы. Чешуя костных рыб развивается из мезодермы.':
      'Sudralib yuruvchilarning muguz tangachalari — epidermis hosilasi, shuning uchun ektodermadan rivojlanadi. Suyakli baliqlar tangachasi mezodermadan rivojlanadi.',
    'Мозговое вещество надпочечников': 'Buyrak usti bezining magʻiz moddasi',
    'Мозговое вещество надпочечников развивается из эктодермы, как нервная система. Кора надпочечников развивается из мезодермы.':
      'Buyrak usti bezining magʻiz moddasi xuddi nerv tizimi kabi ektodermadan rivojlanadi. Buyrak usti bezi poʻstlogʻi mezodermadan rivojlanadi.',
    'Эпителий желудка': 'Meʼda epiteliysi',
    'Эпителий кишечника': 'Ichak epiteliysi',
    'Эпителий жёлчного пузыря': 'Oʻt pufagi epiteliysi',
    'Эпителий жёлчного пузыря — из энтодермы, как и печень.':
      'Oʻt pufagi epiteliysi — entodermadan, xuddi jigar kabi.',
    'Эпителий мочевого пузыря': 'Siydik pufagi epiteliysi',
    'Эпителий мочевого пузыря развивается из энтодермы. Почки и мочеточники развиваются из мезодермы.':
      'Siydik pufagi epiteliysi entodermadan rivojlanadi. Buyraklar va siydik yoʻllari mezodermadan rivojlanadi.',
    'Эпителий трахеи': 'Traxeya epiteliysi',
    'Эпителий бронхов': 'Bronxlar epiteliysi',
    'Эпителий альвеол лёгких': 'Oʻpka alveolalari epiteliysi',
    'Жабры': 'Jabralar',
    'Жабры рыб — из энтодермы: они образуются в стенке глотки.':
      'Baliqlar jabralari — entodermadan: ular halqum devorida hosil boʻladi.',
    'Евстахиевы трубы': 'Yevstaxiy naylari',
    'Евстахиевы (слуховые) трубы — из энтодермы: они отходят от глотки.':
      'Yevstaxiy (eshitish) naylari — entodermadan: ular halqumdan chiqadi.',
    'Поджелудочная железа': 'Meʼda osti bezi',
    'Щитовидная железа': 'Qalqonsimon bez',
    'Паращитовидные железы': 'Qalqonsimon oldi bezlari',
    'Тимус (вилочковая железа)': 'Timus (ayrisimon bez)',
    'Тимус (вилочковая железа) — из энтодермы, как щитовидная железа.':
      'Timus (ayrisimon bez) — entodermadan, xuddi qalqonsimon bez kabi.',
    'Плавательный пузырь рыб': 'Baliqlarning suzgich pufagi',
    'Плавательный пузырь — вырост кишечной трубки, поэтому из энтодермы, как и лёгкие.':
      'Suzgich pufak — ichak naychasining oʻsimtasi, shuning uchun xuddi oʻpka kabi entodermadan.',
    'Гладкая мышечная ткань': 'Silliq mushak toʻqimasi',
    'Поперечно-полосатая скелетная мышечная ткань': 'Koʻndalang-targʻil skelet mushak toʻqimasi',
    'Сердечная мышечная ткань': 'Yurak mushak toʻqimasi',
    'Мышечная ткань желудка': 'Meʼda mushak toʻqimasi',
    'Мышечная ткань стенки желудка развивается из мезодермы, как все мышечные ткани. Эпителий желудка развивается из энтодермы.':
      'Meʼda devorining mushak toʻqimasi barcha mushak toʻqimalari kabi mezodermadan rivojlanadi. Meʼda epiteliysi entodermadan rivojlanadi.',
    'Мышечная ткань бронхов': 'Bronxlar mushak toʻqimasi',
    'Мышечная ткань стенки бронхов развивается из мезодермы, как все мышечные ткани. Эпителий бронхов развивается из энтодермы.':
      'Bronxlar devorining mushak toʻqimasi barcha mushak toʻqimalari kabi mezodermadan rivojlanadi. Bronxlar epiteliysi entodermadan rivojlanadi.',
    'Лимфа': 'Limfa',
    'Костная ткань': 'Suyak toʻqimasi',
    'Хрящевая ткань': 'Togʻay toʻqimasi',
    'Жировая ткань': 'Yogʻ toʻqimasi',
    'Скелет': 'Skelet',
    'Опорно-двигательный аппарат (скелет и мышцы) развивается из мезодермы.':
      'Tayanch-harakat apparati (skelet va mushaklar) mezodermadan rivojlanadi.',
    'Мочеточники': 'Siydik yoʻllari',
    'Яичники': 'Tuxumdonlar',
    'Семенники': 'Urugʻdonlar',
    'Кровеносные сосуды': 'Qon tomirlari',
    'Лимфатические сосуды': 'Limfa tomirlari',
    'Лимфатическая система — из мезодермы, как и кровеносная.':
      'Limfa tizimi — mezodermadan, xuddi qon aylanish tizimi kabi.',
    'Кора надпочечников': 'Buyrak usti bezi poʻstlogʻi',
    'Кора надпочечников развивается из мезодермы. Мозговое вещество надпочечников развивается из эктодермы.':
      'Buyrak usti bezi poʻstlogʻi mezodermadan rivojlanadi. Buyrak usti bezining magʻiz moddasi ektodermadan rivojlanadi.',
    'Склера глаза': 'Koʻz sklerasi',
    'Сосудистая оболочка глаза': 'Koʻzning tomirli pardasi',
    'Хорда обособляется из мезодермы. Нервная трубка над ней образуется из эктодермы.':
      'Xorda mezodermadan ajralib chiqadi. Uning ustidagi nerv naychasi ektodermadan hosil boʻladi.',
    'Соединительная ткань': 'Biriktiruvchi toʻqima',
    'Миокард': 'Miokard',
    'Миокард — сердечная мышечная ткань, он развивается из мезодермы, как и всё сердце.':
      'Miokard — yurak mushak toʻqimasi, u butun yurak kabi mezodermadan rivojlanadi.',
    'Селезёнка': 'Taloq',
    'Селезёнка — из мезодермы, хотя лежит рядом с желудком и поджелудочной железой.':
      'Taloq — mezodermadan, garchi meʼda va meʼda osti bezi yonida yotsa ham.',
    'Сухожилия': 'Paylar',
    'Сухожилия — плотная соединительная ткань, поэтому из мезодермы, как кости и мышцы.':
      'Paylar — zich biriktiruvchi toʻqima, shuning uchun suyaklar va mushaklar kabi mezodermadan.',
    'Чешуя костных рыб': 'Suyakli baliqlar tangachasi',
    'Чешуя костных рыб образуется в дерме, поэтому развивается из мезодермы. Роговые чешуи рептилий развиваются из эктодермы.':
      'Suyakli baliqlar tangachasi dermada hosil boʻladi, shuning uchun mezodermadan rivojlanadi. Sudralib yuruvchilarning muguz tangachalari ektodermadan rivojlanadi.',
    'Дерма кожи': 'Teri dermasi',
    'Дерма — соединительнотканный слой кожи, она развивается из мезодермы. Эпидермис кожи развивается из эктодермы.':
      'Derma — terining biriktiruvchi toʻqima qavati, u mezodermadan rivojlanadi. Teri epidermisi ektodermadan rivojlanadi.'
  };

  var REGEX = [
    // gametogenesis dynamic labels
    [/^Оплодотворение:\s*([^\n]+)$/, function (_, rest) {
      return 'Urugʻlanish: ' + tr(rest);
    }],
    [/^в каждой —\s*(\d+)\s*хромосом(?:а|ы)?$/, function (_, n) {
      return 'har birida — ' + n + ' ta xromosoma';
    }],
    [/^в каждой —\s*(.+)$/, function (_, rest) {
      return 'har birida — ' + tr(rest);
    }],
    [/^1\s*из\s*(\d+)$/, function (_, n) {
      return n + ' tadan 1';
    }],

    // embryogenesis dynamic labels
    [/^(\d+)\s+бластомера?$/i, function (_, n) {
      return n + ' ta blastomer';
    }],
    [/^(\d+)\s+бластомеров$/i, function (_, n) {
      return n + ' ta blastomer';
    }],
    [/^плод ·\s*(\d+)\s+недел[яиь]$/i, function (_, n) {
      return 'homila · ' + n + ' hafta';
    }],
    [/^Образуется плацента ·\s*(\d+(?:[.,–-]\d+)?)\s*нед\.$/i, function (_, n) {
      return 'Yoʻldosh hosil boʻlmoqda · ' + n + ' hafta';
    }],
    [/^Плод в матке ·\s*(\d+(?:[.,–-]\d+)?)\s*нед\.$/i, function (_, n) {
      return 'Homila bachadonda · ' + n + ' hafta';
    }],
    [/^(\d+(?:[.,–-]\d+)?)\s*нед\. от зачатия$/i, function (_, n) {
      return 'urugʻlanishdan ' + n + ' hafta';
    }],
    [/^Из\s+(эктодермы|мезодермы|энтодермы)$/i, function (_, layer) {
      var lUz = tr(layer);
      return lUz.charAt(0).toUpperCase() + lUz.slice(1) + 'dan';
    }],
    [/^([^:]+):\s*из яичника при <b>овуляции<\/b> выходит яйцеклетка \(овоцит II порядка\), навстречу по матке и трубе плывут <b>сперматозоиды<\/b>\.$/, function (_, head) {
      return tr(head) + ': <b>ovulyatsiya</b>da tuxumdondan tuxum hujayra (II tartib ovotsit) chiqadi, unga peshvoz bachadon va nay boʻylab <b>spermatozoidlar</b> suzib keladi.';
    }],
    [/^([^:]+):\s*сюда из яичника при <b>овуляции<\/b> выходит яйцеклетка \(овоцит II порядка\)\.$/, function (_, head) {
      return tr(head) + ': bu yerga <b>ovulyatsiya</b>da tuxumdondan tuxum hujayra (II tartib ovotsit) chiqadi.';
    }],
    [/^([^.]+)\.\s*Разрежьте зародыш поперёк — проведите пальцем по пунктиру\.$/, function (_, head) {
      return tr(head) + '. Murtakni koʻndalang kesing — barmogʻingizni punktir boʻylab oʻtkazing.';
    }],
    [/^([^.]+)\.\s*Разрежем его поперёк\.$/, function (_, head) {
      return tr(head) + '. Uni koʻndalang kesamiz.';
    }],
    [/^([^.]+)\.\s*Под влиянием хорды эктодерма над ней становится <b>нервной пластинкой<\/b>\.$/, function (_, head) {
      return tr(head) + '. Xorda taʼsirida uning ustidagi ektoderma <b>nerv plastinkasiga</b> aylanadi.';
    }],

    // germ-layers column header template
    [/^<span class="nm">([^<]+)<\/span><span class="sub">([^<]+)<span class="w">\s*листок<\/span><span class="cnt">([^<]*)<\/span><\/span><span class="mark" aria-hidden="true"><\/span><\/div>$/, function (_, nm, sub, cnt) {
      return '<span class="nm">' + tr(nm) + '</span><span class="sub">' + tr(sub) + '<span class="w"> varaq</span><span class="cnt">' + tr(cnt) + '</span></span><span class="mark" aria-hidden="true"></span></div>';
    }],
    [/^([^:]+):\s*(\d+)\s+из\s+(\d+)\s*·\s*повтор$/, function (_, k, a, b) {
      return tr(k) + ': ' + b + ' tadan ' + a + ' · takrorlash';
    }]
  ];

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
