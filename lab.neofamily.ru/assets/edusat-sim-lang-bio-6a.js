/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 6A
   Covers: mendel, pedigree, morgan, hardy-weinberg.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  function tr(s) {
    return window.EDUSAT_SIM_LANG.translateText(s);
  }

  var DICT = {
    // ── Mendel (mendel) DOM & UI ───────────────────────────────────────────
    'Значок: решётка Пеннета — три жёлтые горошины и одна зелёная':
      'Belgisi: Pennet panjarasi — uchta sariq va bitta yashil noʻxat doni',
    'Учебная сцена: законы Менделя': 'Oʻquv sahnasi: Mendel qonunlari',
    'Закон Менделя': 'Mendel qonuni',
    'Схема скрещивания гороха: родители, клетки с хромосомами, гаметы, потомство, решётка Пеннета':
      'Noʻxatni chatishtirish sxemasi: ota-onalar, xromosomali hujayralar, gametalar, avlod, Pennet panjarasi',

    'ген окраски семян': 'urugʻ rangi geni',
    'ген формы семян': 'urugʻ shakli geni',
    'Закон единообразия гибридов F₁': 'F₁ duragaylarning bir xillik qonuni',
    'Потомство F₁': 'F₁ avlodi',
    'Образовать гаметы': 'Gametalar hosil qilish',
    'Всё потомство F₁': 'Butun F₁ avlodi',
    'F₁ единообразно: все Aa, семена жёлтые': 'F₁ bir xil: hammasi Aa, urugʻlari sariq',
    'Закон расщепления': 'Ajralish qonuni',
    'Гибриды F₁': 'F₁ duragaylari',
    'Расщепление': 'Ajralish',
    'Посчитать расщепление': 'Ajralishni hisoblash',
    'Вырастить 400 семян': '400 ta urugʻ oʻstirish',
    'F₂: 3 : 1 по фенотипу, 1 : 2 : 1 по генотипу':
      'F₂: fenotip boʻyicha 3 : 1, genotip boʻyicha 1 : 2 : 1',
    'Закон независимого наследования': 'Mustaqil irsiylanish qonuni',
    'Где лежат гены': 'Genlar qayerda yotadi',
    'Гаметы гибридов F₁': 'F₁ duragaylarining gametalari',
    '9 : 3 : 3 : 1 — признаки наследуются независимо':
      '9 : 3 : 3 : 1 — belgilar mustaqil irsiylanadi',
    'Чистые линии': 'Sof liniyalar',
    'Закон единообразия': 'Bir xillik qonuni',
    'Гибриды скрещивают между собой': 'Duragaylar oʻzaro chatishtiriladi',
    'Чистота гамет': 'Gametalar sofligi',
    'Расщепление — закон статистики': 'Ajralish — statistika qonuni',
    'Два признака': 'Ikkita belgi',
    'Гаметы родителей': 'Ota-ona gametalari',
    'Единообразие': 'Bir xillik',
    'Гены в разных парах хромосом': 'Genlar turli xromosoma juftlarida',
    'Независимое расхождение': 'Mustaqil ajralish',
    '4 типа гамет': '4 xil gameta',

    'Мендель скрещивал горох чистых линий — растения, которые много поколений дают потомство с тем же признаком. Ген окраски семян лежит в паре гомологичных хромосом, в каждой — свой аллель: <b>A</b> (жёлтая окраска) или <b>a</b> (зелёная). У родителей аллели одинаковые: <b>AA</b> и <b>aa</b> — гомозиготы.':
      'Mendel sof liniyali noʻxatlarni — koʻp avlodlar davomida oʻsha belgi bilan avlod beradigan oʻsimliklarni chatishtirgan. Urugʻ rangi geni gomologik xromosomalar juftida yotadi, har birida oʻz alleli bor: <b>A</b> (sariq rang) yoki <b>a</b> (yashil). Ota-onalarda allellar bir xil: <b>AA</b> va <b>aa</b> — gomozigotalar.',
    'В мейозе гомологичные хромосомы расходятся, поэтому в гамету попадает одна хромосома пары — и один аллель гена. Гомозигота даёт гаметы одного типа: у ♀ все гаметы <b>A</b>, у ♂ — <b>a</b>.':
      'Meyozda gomologik xromosomalar ajraladi, shuning uchun gametaga juftning bitta xromosomasi — va genning bitta alleli tushadi. Gomozigota bir xil turdagi gametalar beradi: ♀ da barcha gametalar <b>A</b>, ♂ da — <b>a</b>.',
    'Гаметы сливаются — образуется зигота <b>Aa</b>: один аллель от матери, другой от отца, это гетерозигота. Из зиготы развивается зародыш семени. Семя жёлтое: аллель <b>A</b> доминантный — он подавляет рецессивный аллель <b>a</b>.':
      'Gametalar qoʻshiladi — <b>Aa</b> zigota hosil boʻladi: bitta allel onadan, ikkinchisi otadan, bu geterozigota. Zigotadan urugʻ murtagi rivojlanadi. Urugʻ sariq: <b>A</b> alleli dominant — u retsessiv <b>a</b> allelini bostiradi.',
    'Любая гамета ♀ несёт <b>A</b>, любая гамета ♂ — <b>a</b>, поэтому все потомки <b>Aa</b> и все семена жёлтые. Первый закон Менделя: при скрещивании гомозигот, различающихся по одному признаку, первое поколение единообразно по генотипу и фенотипу.':
      'Istalgan ♀ gameta <b>A</b> ni, istalgan ♂ gameta <b>a</b> ni tashiydi, shuning uchun barcha avlodlar <b>Aa</b> va barcha urugʻlar sariq. Mendelning birinchi qonuni: bitta belgi boʻyicha farqlanuvchi gomozigotalar chatishtirilganda, birinchi avlod genotipi va fenotipi boʻyicha bir xil boʻladi.',
    'Теперь скрещиваем гибриды первого поколения: ♀ <b>Aa</b> × ♂ <b>Aa</b>. Семена у обоих жёлтые, но в клетках есть и рецессивный аллель <b>a</b>.':
      'Endi birinchi avlod duragaylarini chatishtiramiz: ♀ <b>Aa</b> × ♂ <b>Aa</b>. Ikkalasining ham urugʻlari sariq, ammo hujayralarda retsessiv <b>a</b> alleli ham bor.',
    'В мейозе хромосомы пары расходятся: половина гамет получает хромосому с <b>A</b>, половина — с <b>a</b>. В гамете только один аллель гена из пары — это закон чистоты гамет.':
      'Meyozda juft xromosomalari ajraladi: gametalarning yarmi <b>A</b> li xromosomani, yarmi <b>a</b> li xromosomani oladi. Gametada juftdan genning faqat bitta alleli boʻladi — bu gametalar sofligi qonuni.',
    'Любая гамета ♀ может слиться с любой гаметой ♂ — решётка Пеннета показывает все сочетания: <b>AA</b>, <b>Aa</b>, <b>Aa</b>, <b>aa</b>. У <b>aa</b> рецессивный признак снова проявился — семена зелёные.':
      'Istalgan ♀ gameta istalgan ♂ gameta bilan qoʻshilishi mumkin — Pennet panjarasi barcha birikmalarni koʻrsatadi: <b>AA</b>, <b>Aa</b>, <b>Aa</b>, <b>aa</b>. <b>aa</b> da retsessiv belgi yana yuzaga chiqdi — urugʻlar yashil.',
    'По фенотипу <b>3 : 1</b> — три жёлтых на одно зелёное, по генотипу <b>1 AA : 2 Aa : 1 aa</b>. Второй закон Менделя: при скрещивании гибридов F₁ во втором поколении идёт расщепление — 3 : 1 по фенотипу и 1 : 2 : 1 по генотипу.':
      'Fenotip boʻyicha <b>3 : 1</b> — bitta yashilga uchta sariq, genotip boʻyicha <b>1 AA : 2 Aa : 1 aa</b>. Mendelning ikkinchi qonuni: F₁ duragaylari chatishtirilganda ikkinchi avlodda ajralish ketadi — fenotip boʻyicha 3 : 1 va genotip boʻyicha 1 : 2 : 1.',
    'Каждое семя — случайная встреча гамет: вспыхивает клетка решётки, которая выпала. Чем больше потомков, тем ближе соотношение к 3 : 1. У Менделя было 6022 жёлтых и 2001 зелёное семя — <b>3,01 : 1</b>.':
      'Har bir urugʻ — gametalarning tasodifiy uchrashuvi: tushgan panjara katagi chaqnaydi. Avlodlar qancha koʻp boʻlsa, nisbat 3 : 1 ga shuncha yaqinlashadi. Mendelda 6022 ta sariq va 2001 ta yashil urugʻ boʻlgan — <b>3,01 : 1</b>.',
    'Дигибридное скрещивание: растения различаются окраской семян (жёлтая <b>A</b>, зелёная <b>a</b>) и формой (гладкая <b>B</b>, морщинистая <b>b</b>). Ген окраски лежит в синей паре хромосом, ген формы — в сиреневой: это разные пары.':
      'Diduragay chatishtirish: oʻsimliklar urugʻ rangi (sariq <b>A</b>, yashil <b>a</b>) va shakli (silliq <b>B</b>, burishgan <b>b</b>) bilan farqlanadi. Rang geni koʻk xromosoma juftida, shakl geni — binafsha juftda yotadi: bular har xil juftlardir.',
    'В мейозе хромосомы каждой пары расходятся: в гамету попадает по одной хромосоме из каждой пары. Гомозиготы дают гаметы одного типа: у ♀ <b>AABB</b> все гаметы <b>AB</b>, у ♂ <b>aabb</b> все гаметы <b>ab</b>.':
      'Meyozda har bir juftning xromosomalari ajraladi: gametaga har bir juftdan bittadan xromosoma tushadi. Gomozigotalar bir xil turdagi gametalar beradi: ♀ <b>AABB</b> da barcha gametalar <b>AB</b>, ♂ <b>aabb</b> da barcha gametalar <b>ab</b>.',
    'Гаметы <b>AB</b> и <b>ab</b> сливаются: все гибриды F₁ — <b>AaBb</b>. Семена жёлтые и гладкие, проявились оба доминантных признака. Первый закон выполняется и здесь.':
      '<b>AB</b> va <b>ab</b> gametalar qoʻshiladi: barcha F₁ duragaylari — <b>AaBb</b>. Urugʻlar sariq va silliq, ikkala dominant belgi ham namoyon boʻldi. Birinchi qonun bu yerda ham bajariladi.',
    'Ген окраски семян лежит в 1-й паре гомологичных хромосом: аллель <b>A</b> на одной хромосоме пары, <b>a</b> — на другой. Ген формы — во 2-й паре: <b>B</b> и <b>b</b>. Третий закон Менделя выполняется для генов из разных пар гомологичных хромосом: такие пары расходятся в мейозе независимо.':
      'Urugʻ rangi geni 1-gomologik xromosomalar juftida yotadi: <b>A</b> alleli juftning bir xromosomasida, <b>a</b> — ikkinchisida. Shakl geni — 2-juftda: <b>B</b> va <b>b</b>. Mendelning uchinchi qonuni turli gomologik xromosoma juftlaridagi genlar uchun bajariladi: bunday juftlar meyozda mustaqil ajraladi.',
    'В мейозе пары гомологичных хромосом расходятся независимо друг от друга. В одних клетках гибрида к одному полюсу идут <b>A</b> и <b>B</b>, в других — <b>A</b> и <b>b</b>: оба варианта равновероятны. Каждая клетка даёт 2 типа гамет, а все клетки вместе — 4.':
      'Meyozda gomologik xromosomalar juftlari bir-biridan mustaqil ajraladi. Duragayning baʼzi hujayralarida bir qutbga <b>A</b> va <b>B</b>, boshqalarida — <b>A</b> va <b>b</b> boradi: ikkala variant ham teng ehtimolli. Har bir hujayra 2 xil gameta, barcha hujayralar birgalikda esa 4 xil gameta beradi.',
    'Так же образуются гаметы у второго гибрида. Каждый гибрид <b>AaBb</b> даёт 4 типа гамет поровну, по 25 %: <b>AB, Ab, aB, ab</b>.':
      'Ikkinchi duragayda ham gametalar xuddi shunday hosil boʻladi. Har bir <b>AaBb</b> duragay teng miqdorda, 25 % dan 4 xil gameta beradi: <b>AB, Ab, aB, ab</b>.',
    '4 типа гамет ♀ × 4 типа гамет ♂ — 16 равновероятных сочетаний. Получаются семена четырёх фенотипов: жёлтые гладкие, жёлтые морщинистые, зелёные гладкие, зелёные морщинистые.':
      '4 xil ♀ gameta × 4 xil ♂ gameta — 16 ta teng ehtimolli birikma. Toʻrtta fenotipli urugʻlar hosil boʻladi: sariq silliq, sariq burishgan, yashil silliq, yashil burishgan.',
    'По фенотипу <b>9 : 3 : 3 : 1</b>, а по каждому признаку отдельно — <b>3 : 1</b> (12 : 4). Третий закон Менделя: гены разных пар наследуются независимо и дают все сочетания признаков — если они лежат в разных парах хромосом. У Менделя было 315 : 108 : 101 : 32.':
      'Fenotip boʻyicha <b>9 : 3 : 3 : 1</b>, har bir belgi boʻyicha alohida esa — <b>3 : 1</b> (12 : 4). Mendelning uchinchi qonuni: turli juftlar genlari mustaqil irsiylanadi va belgilarning barcha birikmalarini beradi — agar ular turli xromosoma juftlarida yotsa. Mendelda 315 : 108 : 101 : 32 boʻlgan.',

    'пары хромосом расходятся независимо': 'xromosoma juftlari mustaqil ajraladi',
    'жёлтые': 'sariq',
    'зелёные': 'yashil',
    'пары гомологичных хромосом': 'gomologik xromosomalar juftlari',
    'в гамете — одна хромосома из пары': 'gametada — juftdan bitta xromosoma',
    'проявился доминантный признак': 'dominant belgi namoyon boʻldi',
    'все семена жёлтые — генотип Aa': 'barcha urugʻlar sariq — Aa genotipi',
    'гаметы A и a — поровну': 'A va a gametalar — teng',
    'у aa проявился рецессивный признак': 'aa da retsessiv belgi namoyon boʻldi',
    'по фенотипу': 'fenotip boʻyicha',
    'по генотипу': 'genotip boʻyicha',
    'гладкие': 'silliq',
    'морщинистые': 'burishgan',
    'в гамете — по одной хромосоме каждой пары': 'gametada — har bir juftdan bittadan xromosoma',
    '1-й вариант': '1-variant',
    '2-й вариант': '2-variant',
    '4 типа гамет — поровну': '4 xil gameta — teng',
    'жёлтые : зелёные = 12 : 4 = 3 : 1': 'sariq : yashil = 12 : 4 = 3 : 1',
    'гладкие : морщинистые = 12 : 4 = 3 : 1': 'silliq : burishgan = 12 : 4 = 3 : 1',
    'гены окраски и формы — в разных парах хромосом':
      'rang va shakl genlari — turli xromosoma juftlarida',
    'гены окраски и формы —': 'rang va shakl genlari —',
    'в разных парах хромосом': 'turli xromosoma juftlarida',
    'ген формы, B и b': 'shakl geni, B va b',
    'ген окраски, A и a': 'rang geni, A va a',
    'B и b': 'B va b',
    'A и a': 'A va a',

    // ── Pedigree (pedigree) DOM, Problems & Explanations ───────────────────
    'Значок: родословная': 'Belgisi: shajara',
    'Родословная': 'Shajara',
    'Задания — линия 4 ЕГЭ по биологии из банка NeoFamily (ФИПИ и NeoFamily) ·':
      'Topshiriqlar — biologiyadan imtihon 4-chiziq topshiriqlari EduSAT Academy bankidan ·',
    'Схема скрещивания': 'Chatishtirish sxemasi',
    'у родителей разный фенотип': 'ota-onalarning fenotipi har xil',
    'все дети — как родители, расщепления нет':
      'barcha bolalar ota-onasidek, ajralish yoʻq',
    'у этой пары нет детей': 'bu juftlikning farzandi yoʻq',
    'Все задания без ошибок.': 'Barcha topshiriqlar xatosiz.',
    'Нажми на семью, по которой можно определить тип наследования.':
      'Irsiylanish turini aniqlash mumkin boʻlgan oilani bosing.',
    'Признак, обозначенный чёрным цветом, — доминантный или рецессивный?':
      'Qora rang bilan belgilangan belgi — dominantmi yoki retsessivmi?',
    'оба родителя с признаком, а у ребёнка его нет':
      'ikkalasi ota-ona ham belgiga ega, bolada esa u yoʻq',
    'оба родителя без признака, а у ребёнка он есть':
      'ikkalasi ota-ona ham belgisiz, bolada esa u bor',
    'с признаком': 'belgili',
    'без признака': 'belgisiz',

    'Определите вероятность рождения в браке, отмеченном цифрой 1, ребёнка с явно проявившимся признаком.':
      '1 raqami bilan belgilangan nikohda belgi yaqqol namoyon boʻlgan bola tugʻilishi ehtimolini aniqlang.',
    'Мать с признаком — [Aa]: её дочь без признака (aa) получила a от неё. Отец с признаком — [Aa]: его дочь без признака (aa) получила a от него.':
      'Belgili ona — [Aa]: uning belgisiz qizi (aa) undan a ni olgan. Belgili ota — [Aa]: uning belgisiz qizi (aa) undan a ni olgan.',
    'Выбери схему скрещивания в браке 1.': '1-nikohdagi chatishtirish sxemasini tanlang.',
    'Какова вероятность рождения ребёнка с признаком в браке 1?':
      '1-nikohda belgili bola tugʻilishi ehtimoli qancha?',
    'Потомки с признаком — [AA] и [Aa]: вероятность 0,75.':
      'Belgili avlodlar — [AA] va [Aa]: ehtimollik 0,75.',
    'Определите вероятность рождения в браке, отмеченном цифрой 1, ребёнка с признаком, обозначенным чёрным цветом.':
      '1 raqami bilan belgilangan nikohda qora rang bilan belgilangan belgili bola tugʻilishi ehtimolini aniqlang.',
    'Мать без признака — [Aa]: её дочь с признаком (aa) получила a от неё. Отец с признаком — [aa].':
      'Belgisiz ona — [Aa]: uning belgili qizi (aa) undan a ni olgan. Belgili ota — [aa].',
    'Потомки с признаком — [aa]: вероятность 0,5.':
      'Belgili avlodlar — [aa]: ehtimollik 0,5.',
    'Мать без признака — [aa]. Отец с признаком — [Aa]: его отец без признака (aa) передал ему a.':
      'Belgisiz ona — [aa]. Belgili ota — [Aa]: uning belgisiz otasi (aa) unga a ni oʻtkazgan.',
    'Потомки с признаком — [Aa]: вероятность 0,5.':
      'Belgili avlodlar — [Aa]: ehtimollik 0,5.',
    'Определите, сколько типов гамет образуется у родителя 1.':
      '1-ota-onada nechta turdagi gameta hosil boʻlishini aniqlang.',
    'Мать с признаком — [Aa]: её сын без признака (aa) получил a от неё. Отец без признака — [aa].':
      'Belgili ona — [Aa]: uning belgisiz oʻgʻli (aa) undan a ni olgan. Belgisiz ota — [aa].',
    'Выбери схему скрещивания в браке родителя 1.':
      '1-ota-onaning nikohidagi chatishtirish sxemasini tanlang.',
    'Сколько типов гамет образует родитель 1?': '1-ota-ona nechta turdagi gameta hosil qiladi?',
    'У родителя 1 генотип [Aa]: гаметы A и a, 2 типа.':
      '1-ota-onaning genotipi [Aa]: A va a gametalar, 2 xil.',
    'Определите вероятность рождения в браке, отмеченном цифрой 1, ребёнка с проявившимся признаком.':
      '1 raqami bilan belgilangan nikohda belgi namoyon boʻlgan bola tugʻilishi ehtimolini aniqlang.',
    'Мать с признаком — [Aa]: её сын без признака (aa) получил a от неё. Отец с признаком — [Aa]: его сын без признака (aa) получил a от него.':
      'Belgili ona — [Aa]: uning belgisiz oʻgʻli (aa) undan a ni olgan. Belgili ota — [Aa]: uning belgisiz oʻgʻli (aa) undan a ni olgan.',
    'Определите вероятность рождения ребёнка с признаком, обозначенным чёрным цветом, у родителей 1 и 2.':
      '1 va 2-ota-onalarda qora rang bilan belgilangan belgili bola tugʻilishi ehtimolini aniqlang.',
    'Мать без признака — [Aa]: её сын с признаком (aa) получил a от неё. Отец без признака — [Aa]: его сын с признаком (aa) получил a от него.':
      'Belgisiz ona — [Aa]: uning belgili oʻgʻli (aa) undan a ni olgan. Belgisiz ota — [Aa]: uning belgili oʻgʻli (aa) undan a ni olgan.',
    'Выбери схему скрещивания родителей 1 и 2.': '1 va 2-ota-onalarning chatishtirish sxemasini tanlang.',
    'Какова вероятность рождения ребёнка с признаком у родителей 1 и 2?':
      '1 va 2-ota-onalarda belgili bola tugʻilishi ehtimoli qancha?',
    'Потомки с признаком — [aa]: вероятность 0,25.':
      'Belgili avlodlar — [aa]: ehtimollik 0,25.',
    'Мать без признака — [Aa]: её дочь с признаком (aa) получила a от неё. Отец без признака — [Aa]: его дочь с признаком (aa) получила a от него.':
      'Belgisiz ona — [Aa]: uning belgili qizi (aa) undan a ni olgan. Belgisiz ota — [Aa]: uning belgili qizi (aa) undan a ni olgan.',
    'Определите вероятность рождения в браке, отмеченном цифрой 1, ребёнка с проявившимся признаком, обозначенным чёрным цветом.':
      '1 raqami bilan belgilangan nikohda qora rang bilan belgilangan belgili bola tugʻilishi ehtimolini aniqlang.',
    'Определите вероятность рождения в браке, отмеченном цифрой 1, ребёнка с проявившимся признаком, обозначенным чёрным цветом. Наблюдается полное доминирование.':
      '1 raqami bilan belgilangan nikohda qora rang bilan belgilangan belgili bola tugʻilishi ehtimolini aniqlang. Toʻliq dominantlik kuzatiladi.',
    'Определите, сколько вариантов гамет может дать особь, отмеченная цифрой 1.':
      '1 raqami bilan belgilangan individ nechta gameta variantini berishi mumkinligini aniqlang.',
    'Выбери схему скрещивания в браке особи 1.': '1-individ nikohidagi chatishtirish sxemasini tanlang.',
    'Сколько типов гамет образует особь 1?': '1-individ nechta turdagi gameta hosil qiladi?',
    'У особи 1 генотип [Aa]: гаметы A и a, 2 типа.':
      '1-individning genotipi [Aa]: A va a gametalar, 2 xil.',
    'Выбери схему скрещивания родителей человека 1.':
      '1-shaxs ota-onasining chatishtirish sxemasini tanlang.',
    'У родителя 1 генотип [aa]: гаметы только a, 1 тип.':
      '1-ota-onaning genotipi [aa]: faqat a gametalar, 1 xil.',
    'Определите, какова вероятность рождения ребёнка с признаком, обозначенным чёрным цветом, у родителей 1 и 2.':
      '1 va 2-ota-onalarda qora rang bilan belgilangan belgili bola tugʻilishi ehtimolini aniqlang.',
    'Определите, какова вероятность рождения ребёнка с признаком у родителей 1 и 2.':
      '1 va 2-ota-onalarda belgili bola tugʻilishi ehtimolini aniqlang.',
    'Определите, какова вероятность рождения ребёнка без признака у родителей 1 и 2.':
      '1 va 2-ota-onalarda belgisiz bola tugʻilishi ehtimolini aniqlang.',
    'Какова вероятность рождения ребёнка без признака у родителей 1 и 2?':
      '1 va 2-ota-onalarda belgisiz bola tugʻilishi ehtimoli qancha?',
    'Потомки без признака — [AA] и [Aa]: вероятность 0,75.':
      'Belgisiz avlodlar — [AA] va [Aa]: ehtimollik 0,75.',
    'Определите, сколько типов гамет образует мужчина, обозначенный номером 1, если признак наследуется аутосомно.':
      'Agar belgi autosom irsiylansa, 1 raqami bilan belgilangan erkak nechta turdagi gameta hosil qilishini aniqlang.',
    'Выбери схему скрещивания родителей мужчины 1.':
      '1-erkak ota-onasining chatishtirish sxemasini tanlang.',
    'Сколько типов гамет образует мужчина 1?': '1-erkak nechta turdagi gameta hosil qiladi?',
    'У мужчины 1 генотип [aa]: гаметы только a, 1 тип.':
      '1-erkakning genotipi [aa]: faqat a gametalar, 1 xil.',
    'Мать без признака — [Aa]: её сын с признаком (aa) получил a от неё. Отец с признаком — [aa].':
      'Belgisiz ona — [Aa]: uning belgili oʻgʻli (aa) undan a ni olgan. Belgili ota — [aa].',
    'Определите, сколько типов гамет образует мужчина, обозначенный номером 1.':
      '1 raqami bilan belgilangan erkak nechta turdagi gameta hosil qilishini aniqlang.',
    'Определите количество типов гамет, формируемых пробандом (отмечен стрелкой).':
      'Proband (strelka bilan belgilangan) hosil qiladigan gameta turlari sonini aniqlang.',
    'Выбери схему скрещивания родителей пробанда.':
      'Proband ota-onasining chatishtirish sxemasini tanlang.',
    'Сколько типов гамет образует пробанд?': 'Proband nechta turdagi gameta hosil qiladi?',
    'У пробанда генотип [aa]: гаметы только a, 1 тип.':
      'Probandning genotipi [aa]: faqat a gametalar, 1 xil.',
    'Мать без признака — [aa]. Отец с признаком — [Aa]: его дочь без признака (aa) получила a от него.':
      'Belgisiz ona — [aa]. Belgili ota — [Aa]: uning belgisiz qizi (aa) undan a ni olgan.',
    'Определите, сколько типов гамет образует родитель 1.':
      '1-ota-ona nechta turdagi gameta hosil qilishini aniqlang.',
    'Мать с признаком — [Aa]: её дочь без признака (aa) получила a от неё. Отец без признака — [aa].':
      'Belgili ona — [Aa]: uning belgisiz qizi (aa) undan a ni olgan. Belgisiz ota — [aa].',
    'Определите вероятность рождения в браке, отмеченном цифрой 1, ребёнка с признаком, обозначенным чёрным цветом, при условии полного доминирования одного аллеля над другим.':
      'Bir allelning ikkinchisi ustidan toʻliq dominantligi sharti bilan, 1 raqami bilan belgilangan nikohda qora rang bilan belgilangan belgili bola tugʻilishi ehtimolini aniqlang.',
    'Определите количество типов гамет у родителя, отмеченного цифрой 1.':
      '1 raqami bilan belgilangan ota-onadagi gameta turlari sonini aniqlang.',
    'Мать без признака — [aa]. Отец без признака — [aa].':
      'Belgisiz ona — [aa]. Belgisiz ota — [aa].',
    'Все потомки ([aa]) без признака: вероятность 0.':
      'Barcha avlodlar ([aa]) belgisiz: ehtimollik 0.',
    'Определите вероятность рождения ребёнка без признака в браке, отмеченном цифрой 1.':
      '1 raqami bilan belgilangan nikohda belgisiz bola tugʻilishi ehtimolini aniqlang.',
    'Какова вероятность рождения ребёнка без признака в браке 1?':
      '1-nikohda belgisiz bola tugʻilishi ehtimoli qancha?',
    'Потомки без признака — [aa]: вероятность 0,5.':
      'Belgisiz avlodlar — [aa]: ehtimollik 0,5.',
    'Определите вероятность рождения в браке, отмеченном цифрой 1, ребёнка без признака, обозначенного чёрным цветом.':
      '1 raqami bilan belgilangan nikohda qora rang bilan belgilangan belgisiz bola tugʻilishi ehtimolini aniqlang.',
    'Потомки без признака — [aa]: вероятность 0,25.':
      'Belgisiz avlodlar — [aa]: ehtimollik 0,25.',
    'Определите вероятность рождения в браке, отмеченном цифрой 1, ребёнка без признака, обозначенного чёрным цветом, при условии полного доминирования одного аллеля над другим.':
      'Bir allelning ikkinchisi ustidan toʻliq dominantligi sharti bilan, 1 raqami bilan belgilangan nikohda qora rang bilan belgilangan belgisiz bola tugʻilishi ehtimolini aniqlang.',
    'Определите, сколько типов гамет образует женщина, обозначенная номером 1.':
      '1 raqami bilan belgilangan ayol nechta turdagi gameta hosil qilishini aniqlang.',
    'Выбери схему скрещивания в браке женщины 1.':
      '1-ayol nikohidagi chatishtirish sxemasini tanlang.',
    'Сколько типов гамет образует женщина 1?': '1-ayol nechta turdagi gameta hosil qiladi?',
    'У женщины 1 генотип [Aa]: гаметы A и a, 2 типа.':
      '1-ayolning genotipi [Aa]: A va a gametalar, 2 xil.',
    'Все потомки ([aa]) без признака: вероятность 1.':
      'Barcha avlodlar ([aa]) belgisiz: ehtimollik 1.',
    'Определите долю возможных гетерозиготных потомков в браке, отмеченном цифрой 1.':
      '1 raqami bilan belgilangan nikohda mumkin boʻlgan geterozigota avlodlar ulushini aniqlang.',
    'Какая доля потомков в браке 1 — гетерозиготы?':
      '1-nikohdagi avlodlarning qanday ulushi — geterozigotalar?',
    'Гетерозиготы [Aa]: доля 0,5.': 'Geterozigotalar [Aa]: ulushi 0,5.',
    'Определите количество возможных генотипов потомков в браке, отмеченном цифрой 1, при полном доминировании одного аллеля над другим.':
      'Bir allelning ikkinchisi ustidan toʻliq dominantligi sharti bilan, 1 raqami bilan belgilangan nikohda avlodlarda mumkin boʻlgan genotiplar sonini aniqlang.',
    'Сколько генотипов может быть у потомков в браке 1?':
      '1-nikohdagi avlodlarda nechta genotip boʻlishi mumkin?',
    'Генотипы потомков: [AA], [Aa], [aa] — 3.':
      'Avlodlar genotiplari: [AA], [Aa], [aa] — 3 ta.',
    'Выбери схему скрещивания в браке мужчины 1.':
      '1-erkak nikohidagi chatishtirish sxemasini tanlang.',

    // ── Morgan (morgan) DOM & UI ───────────────────────────────────────────
    'Значок: пара хромосом после кроссинговера':
      'Belgisi: krossingoverdan keyingi xromosomalar jufti',
    'Учебная сцена: закон Моргана': 'Oʻquv sahnasi: Morgan qonuni',
    'Опыт Моргана: ♀︎ серая с нормальными крыльями × ♂︎ чёрный с зачаточными':
      'Morgan tajribasi: ♀︎ kulrang normal qanotli × ♂︎ qora boshlangʻich qanotli',
    '♀︎ серая с зачаточными крыльями × ♂︎ чёрный с нормальными':
      '♀︎ kulrang boshlangʻich qanotli × ♂︎ qora normal qanotli',
    'Схема скрещивания дрозофил: родители, клетки с хромосомами, гаметы, кроссинговер, потомство, решётка Пеннета':
      'Drozofilalarni chatishtirish sxemasi: ota-onalar, xromosomali hujayralar, gametalar, krossingover, avlod, Pennet panjarasi',
    'Расстояние между генами A и B, морганиды':
      'A va B genlari orasidagi masofa, morganidlar',

    'Полное сцепление': 'Toʻliq birikish',
    'Гибриды F₁': 'F₁ duragaylari',
    'Потомство': 'Avlod',
    'Скрестить самца F₁ с самкой aabb': 'F₁ erkagini aabb urgʻochi bilan chatishtirish',
    'Образование гамет': 'Gametalar hosil boʻlishi',
    'Гены одной хромосомы наследуются совместно (сцепленно)':
      'Bitta xromosoma genlari birgalikda (birikkan holda) irsiylanadi',
    'Неполное сцепление': 'Chala birikish',
    'Гибрид F₁': 'F₁ duragayi',
    'Образовать гаметы P': 'P gametalarini hosil qilish',
    'Скрестить самку F₁ с самцом aabb': 'F₁ urgʻochisini aabb erkak bilan chatishtirish',
    'Мейоз у самки F₁': 'F₁ urgʻochisida meyoz',
    'Обменять участки': 'Qismlarni almashtirish',
    'Два деления мейоза': 'Meyozning ikki boʻlinishi',
    'Вырастить 400 мух': '400 ta pashsha yetishtirish',
    'Сцепление нарушается при кроссинговере: 17 % — 17 морганид':
      'Birikish krossingoverda buziladi: 17 % — 17 morganid',
    'Расстояние между генами': 'Genlar orasidagi masofa',
    'Расчёт': 'Hisoblash',
    'Три гена': 'Uchta gen',
    'Рассчитать расстояние': 'Masofani hisoblash',
    'Карта из трёх генов': 'Uchta gendan iborat xarita',
    'Ген B — между генами A и C': 'B geni — A va C genlari orasida',
    'морганид': 'morganid',
    'морганида': 'morganid',
    'морганиды': 'morganid',
    'Опыт Моргана': 'Morgan tajribasi',
    'Группа сцепления': 'Birikish guruhi',
    'Анализирующее скрещивание': 'Tahliliy chatishtirish',
    'Мейоз самца F₁': 'F₁ erkagi meyozi',
    'Удвоение и конъюгация': 'Ikkilanish va konyugatsiya',
    'Много и мало': 'Koʻp va kam',
    'Четыре класса': 'Toʻrtta sinf',
    'Другие родители': 'Boshqa ota-onalar',
    'A сцеплен с b': 'A b bilan birikkan',
    'Карта': 'Xarita',
    'Морганида': 'Morganida',
    'Проверка опытом': 'Tajriba bilan tekshirish',
    'Расстояние по потомкам': 'Avlodlar boʻyicha masofa',

    'Томас Морган скрещивал мух-дрозофил. Окраска тела: серое (<b>A</b>) или чёрное (<b>a</b>); длина крыльев: нормальные крылья (<b>B</b>) или зачаточные (<b>b</b>). Оба гена лежат в одной паре гомологичных хромосом. Родители — гомозиготы: ♀ <b>AABB</b> (серая, нормальные крылья) и ♂ <b>aabb</b> (чёрный, зачаточные крылья).':
      'Tomas Morgan drozofila pashshalarini chatishtirgan. Tana rangi: kulrang (<b>A</b>) yoki qora (<b>a</b>); qanot uzunligi: normal qanotlar (<b>B</b>) yoki boshlangʻich (<b>b</b>). Ikkala gen bitta gomologik xromosomalar juftida yotadi. Ota-onalar — gomozigotalar: ♀ <b>AABB</b> (kulrang, normal qanotli) va ♂ <b>aabb</b> (qora, boshlangʻich qanotli).',
    'В мейозе гомологичные хромосомы расходятся: в гамету попадает одна хромосома пары — сразу с обоими генами. У ♀ все гаметы <b>AB</b>, у ♂ — <b>ab</b>.':
      'Meyozda gomologik xromosomalar ajraladi: gametaga juftning bitta xromosomasi — birdaniga ikkala gen bilan tushadi. ♀ da barcha gametalar <b>AB</b>, ♂ da — <b>ab</b>.',
    'Гаметы <b>AB</b> и <b>ab</b> сливаются: все гибриды F₁ — <b>AaBb</b>, серые с нормальными крыльями. В клетке гибрида одна хромосома пары несёт <b>A</b> и <b>B</b> (от матери), другая — <b>a</b> и <b>b</b> (от отца).':
      '<b>AB</b> va <b>ab</b> gametalar qoʻshiladi: barcha F₁ duragaylari — <b>AaBb</b>, kulrang va normal qanotli. Duragay hujayrasida juftning bir xromosomasi <b>A</b> va <b>B</b> ni (onadan), ikkinchisi — <b>a</b> va <b>b</b> ni (otadan) tashiydi.',
    'Гены окраски тела и длины крыльев лежат в одной хромосоме. Гены, расположенные в одной хромосоме, наследуются совместно (сцепленно); гены одной хромосомы образуют группу сцепления. У дрозофилы 4 пары хромосом — 4 группы сцепления. В 3-м законе Менделя гены лежали в разных парах хромосом и наследовались независимо.':
      'Tana rangi va qanot uzunligi genlari bitta xromosomada yotadi. Bitta xromosomada joylashgan genlar birgalikda (birikkan holda) irsiylanadi; bitta xromosoma genlari birikish guruhini hosil qiladi. Drozofilada 4 juft xromosoma — 4 ta birikish guruhi bor. Mendelning 3-qonunida genlar turli xromosoma juftlarida yotar va mustaqil irsiylanar edi.',
    'Самца F₁ скрещивают с рецессивной гомозиготой — самкой <b>aabb</b> (чёрная, зачаточные крылья). Её гаметы несут только <b>a</b> и <b>b</b>, поэтому по потомкам видно, какие гаметы дал самец.':
      'F₁ erkagini retsessiv gomozigota — <b>aabb</b> urgʻochi (qora, boshlangʻich qanotli) bilan chatishtirishadi. Uning gametalari faqat <b>a</b> va <b>b</b> ni tashiydi, shuning uchun avlodlardan erkak qanday gametalar bergani koʻrinadi.',
    'В мейозе самца F₁ хромосомы удваиваются и конъюгируют, но кроссинговер у самца дрозофилы не происходит: хроматиды не обмениваются участками. После двух делений — 4 гаметы: 2 <b>AB</b> и 2 <b>ab</b>.':
      'F₁ erkagi meyozida xromosomalar ikkilanadi va konyugatsiyalanadi, ammo drozofila erkagida krossingover sodir boʻlmaydi: xromatidalar qismlar bilan almashmaydi. Ikki boʻlinishdan keyin — 4 ta gameta: 2 ta <b>AB</b> va 2 ta <b>ab</b>.',
    'Гаметы самца F₁ — только <b>AB</b> и <b>ab</b>, поровну: новых сочетаний генов нет. У самки <b>aabb</b> все гаметы <b>ab</b>.':
      'F₁ erkagi gametalari — faqat <b>AB</b> va <b>ab</b>, teng miqdorda: yangi gen birikmalari yoʻq. <b>aabb</b> urgʻochida barcha gametalar <b>ab</b>.',
    'Потомков два класса, как родители P: <b>AaBb</b> (серые, нормальные крылья) и <b>aabb</b> (чёрные, зачаточные) — <b>1 : 1</b>. Если бы гены лежали в разных парах хромосом, было бы 4 класса по 25 %. Закон Моргана: гены, расположенные в одной хромосоме, наследуются совместно (сцепленно). У самки F₁ сцепление нарушается — режим «Кроссинговер».':
      'Avlodlar xuddi P ota-onalar kabi ikkita sinf: <b>AaBb</b> (kulrang, normal qanotli) va <b>aabb</b> (qora, boshlangʻich qanotli) — <b>1 : 1</b>. Agar genlar turli xromosoma juftlarida yotganida edi, 25 % dan 4 ta sinf boʻlardi. Morgan qonuni: bitta xromosomada joylashgan genlar birgalikda (birikkan holda) irsiylanadi. F₁ urgʻochisida birikish buziladi — «Krossingover» rejimi.',
    'Опыт Моргана: ♀ <b>AABB</b> (серая, нормальные крылья) × ♂ <b>aabb</b> (чёрный, зачаточные). Гены окраски тела и длины крыльев лежат в одной паре хромосом.':
      'Morgan tajribasi: ♀ <b>AABB</b> (kulrang, normal qanotli) × ♂ <b>aabb</b> (qora, boshlangʻich qanotli). Tana rangi va qanot uzunligi genlari bitta xromosomalar juftida yotadi.',
    'В мейозе хромосомы пары расходятся, и хромосома переходит в гамету целиком, с обоими генами: у ♀ <b>AABB</b> все гаметы <b>AB</b>, у ♂ <b>aabb</b> все гаметы <b>ab</b>.':
      'Meyozda juft xromosomalari ajraladi va xromosoma gametaga butunligicha, ikkala gen bilan oʻtadi: ♀ <b>AABB</b> da barcha gametalar <b>AB</b>, ♂ <b>aabb</b> da barcha gametalar <b>ab</b>.',
    'Гибрид <b>AaBb</b> получает от матери хромосому с <b>A</b> и <b>B</b>, от отца — с <b>a</b> и <b>b</b>.':
      '<b>AaBb</b> duragay onadan <b>A</b> va <b>B</b> li xromosomani, otadan — <b>a</b> va <b>b</b> lisini oladi.',
    'Самку F₁ скрещивают с самцом <b>aabb</b>. Его гаметы несут только <b>a</b> и <b>b</b>, поэтому по потомкам видно, какие гаметы дала самка.':
      'F₁ urgʻochisini <b>aabb</b> erkak bilan chatishtirishadi. Uning gametalari faqat <b>a</b> va <b>b</b> ni tashiydi, shuning uchun avlodlardan urgʻochi qanday gametalar bergani koʻrinadi.',
    'Перед мейозом хромосомы удваиваются — у каждой по 2 хроматиды. Гомологичные хромосомы сближаются и ложатся рядом (конъюгация): получается бивалент из 4 хроматид.':
      'Meyozdan oldin xromosomalar ikkilanadi — har birida 2 tadan xromatida. Gomologik xromosomalar yaqinlashadi va yonma-yon yotadi (konyugatsiya): 4 ta xromatidadan iborat bivalent hosil boʻladi.',
    'Несестринские хроматиды перекрещиваются и обмениваются участками — это кроссинговер. Ведите перекрест от концов хроматид вверх, к месту между генами. Обмен прошёл между генами — сцепление <b>A</b> с <b>B</b> нарушено: появились хроматиды <b>Ab</b> и <b>aB</b>.':
      'Qardosh boʻlmagan xromatidalar kesishadi va qismlar bilan almashadi — bu krossingover. Kesishuvni xromatidalar uchidan yuqoriga, genlar orasidagi joyga olib boring. Almashinuv genlar orasida oʻtdi — <b>A</b> ning <b>B</b> bilan birikishi buzildi: <b>Ab</b> va <b>aB</b> xromatidalari paydo boʻldi.',
    '♀ <b>AAbb</b> (серая, зачаточные крылья) × ♂ <b>aaBB</b> (чёрный, нормальные крылья). Так в большинстве задач ЕГЭ. Гены те же и лежат в одной паре хромосом.':
      '♀ <b>AAbb</b> (kulrang, boshlangʻich qanotli) × ♂ <b>aaBB</b> (qora, normal qanotli). Koʻpchilik imtihon masalalarida shunday. Genlar oʻsha-oʻsha va bitta xromosomalar juftida yotadi.',
    'Хромосома переходит в гамету целиком, с обоими генами: у ♀ <b>AAbb</b> все гаметы <b>Ab</b>, у ♂ <b>aaBB</b> все гаметы <b>aB</b>.':
      'Xromosoma gametaga butunligicha, ikkala gen bilan oʻtadi: ♀ <b>AAbb</b> da barcha gametalar <b>Ab</b>, ♂ <b>aaBB</b> da barcha gametalar <b>aB</b>.',
    'Гибрид <b>AaBb</b> получает от матери хромосому с <b>A</b> и <b>b</b>, от отца с <b>a</b> и <b>B</b>: <b>A</b> сцеплен с <b>b</b>, <b>a</b> сцеплен с <b>B</b>. Генотип тот же, что в опыте Моргана, а хромосомы — другие.':
      '<b>AaBb</b> duragay onadan <b>A</b> va <b>b</b> li xromosomani, otadan <b>a</b> va <b>B</b> lisini oladi: <b>A</b> — <b>b</b> bilan, <b>a</b> — <b>B</b> bilan birikkan. Genotip Morgan tajribasidagidek, ammo xromosomalar — boshqa.',
    'Самку F₁ скрещивают с самцом <b>aabb</b>: по потомкам видно, какие гаметы дала самка.':
      'F₁ urgʻochisini <b>aabb</b> erkak bilan chatishtirishadi: avlodlardan urgʻochi qanday gametalar bergani koʻrinadi.',
    'Несестринские хроматиды перекрещиваются и обмениваются участками. Ведите перекрест от концов хроматид вверх, к месту между генами. Обмен между генами даёт хроматиды <b>AB</b> и <b>ab</b> — новые сочетания по сравнению с хромосомами F₁.':
      'Qardosh boʻlmagan xromatidalar kesishadi va qismlar bilan almashadi. Kesishuvni xromatidalar uchidan yuqoriga, genlar orasidagi joyga olib boring. Genlar orasidagi almashinuv F₁ xromosomalariga nisbatan yangi birikmalar — <b>AB</b> va <b>ab</b> xromatidalarini beradi.',
    'Если известны расстояния между тремя генами, их порядок на хромосоме находят по самому большому расстоянию: оно — между крайними генами и равно сумме двух других. Ген C — в 8 М от B: слева или справа? Нажмите место, где он лежит: A–C = 25 М = 17 + 8, значит C справа от B, а B — между A и C.':
      'Agar uchta gen orasidagi masofalar maʼlum boʻlsa, ularning xromosomadagi tartibi eng katta masofa boʻyicha topiladi: u chetki genlar orasida boʻlib, qolgan ikkitasining yigʻindisiga teng. C geni B dan 8 M masofada: chapdami yoki oʻngda? U yotgan joyni bosing: A–C = 25 M = 17 + 8, demak C — B dan oʻngda, B esa A va C orasida.',

    'серые': 'kulrang',
    'чёрные': 'qora',
    'нормальные': 'normal',
    'зачаточные': 'boshlangʻich',
    'у самца дрозофилы нет кроссинговера: гаметы AB и ab':
      'drozofila erkagida krossingover yoʻq: AB va ab gametalar',
    'гены в разных парах дали бы 4 класса по 25 %':
      'turli juftlardagi genlar 25 % dan 4 ta sinf bergan boʻlar edi',
    'хромосомы удвоились: по 2 хроматиды': 'xromosomalar ikkilandi: 2 tadan xromatida',
    'конъюгация: гомологичные хромосомы сблизились':
      'konyugatsiya: gomologik xromosomalar yaqinlashdi',
    'у самца кроссинговера нет: хроматиды не обмениваются участками':
      'erkakda krossingover yoʻq: xromatidalar qismlar bilan almashmaydi',
    '50 %: сцепления не видно': '50 %: birikish koʻrinmaydi',
    '50 %: как при независимом наследовании — сцепления не видно':
      '50 %: xuddi mustaqil irsiylanishdagidek — birikish koʻrinmaydi',
    'кроссинговер: хроматиды обменялись участками':
      'krossingover: xromatidalar qismlar bilan almashdi',
    'сцепление A с B нарушено: Ab и aB': 'A ning B bilan birikishi buzildi: Ab va aB',
    'новые сочетания: AB и ab': 'yangi birikmalar: AB va ab',
    'в гамете — одна хромосома с обоими генами':
      'gametada — ikkala genli bitta xromosoma',
    'гибрид F₁': 'F₁ duragayi',
    'анализирующее скрещивание: самец F₁ × самка aabb':
      'tahliliy chatishtirish: F₁ erkagi × aabb urgʻochi',
    'серые,': 'kulrang,',
    'чёрные,': 'qora,',
    'только 2 класса': 'faqat 2 ta sinf',
    'у гибрида F₁: A сцеплен с b, a — с B':
      'F₁ duragayida: A — b bilan, a — B bilan birikkan',
    'у гибрида F₁: A сцеплен с B, a — с b':
      'F₁ duragayida: A — B bilan, a — b bilan birikkan',
    'анализирующее скрещивание: самка F₁ × самец aabb':
      'tahliliy chatishtirish: F₁ urgʻochisi × aabb erkak',
    'чёрные, зачаточные': 'qora, boshlangʻich',
    'Дано: A–B 17 М, B–C 8 М, A–C 25 М':
      'Berilgan: A–B 17 M, B–C 8 M, A–C 25 M',
    'C — в 8 М от B: слева или справа? Нажмите место':
      'C — B dan 8 M masofada: chapdami yoki oʻngda? Joyni bosing',
    'слева: тогда A–C = 17 − 8 = 9 М, а дано 25 М':
      'chapda: unda A–C = 17 − 8 = 9 M boʻlardi, berilgani esa 25 M',
    'самое большое расстояние — между крайними генами':
      'eng katta masofa — chetki genlar orasida',
    'оба гена — в одной хромосоме: группа сцепления':
      'ikkala gen — bitta xromosomada: birikish guruhi',
    'у Менделя (3-й закон) гены — в разных парах хромосом':
      'Mendelda (3-qonun) genlar — turli xromosoma juftlarida',
    'хромосома от матери': 'onadan kelgan xromosoma',
    'A и B — вместе': 'A va B — birga',
    'хромосома от отца': 'otadan kelgan xromosoma',
    'a и b — вместе': 'a va b — birga',
    'одна из 4 пар хромосом мухи': 'pashshaning 4 juft xromosomasidan biri',
    '8 М': '8 M',
    'A–C: 25 М = 17 + 8': 'A–C: 25 M = 17 + 8',

    // ── Hardy-Weinberg (hardy-weinberg) DOM & JS ───────────────────────────
    'Логотип: квадрат частот генотипов': 'Belgisi: genotiplar chastotasi kvadrati',
    'Калькулятор закона Харди–Вайнберга': 'Xardi–Vaynberg qonuni kalkulyatori',
    'Условие и результат': 'Shart va natija',
    'Тип доминирования': 'Dominantlik turi',
    'Единицы': 'Birliklar',
    'Точность': 'Aniqlik',
    'Единицы гибели и притока': 'Nobud boʻlish va kelib qoʻshilish birliklari',
    'Гибель AA': 'AA nobud boʻlishi',
    'Приток AA': 'AA kelib qoʻshilishi',
    'Гибель Aa': 'Aa nobud boʻlishi',
    'Приток Aa': 'Aa kelib qoʻshilishi',
    'Гибель aa': 'aa nobud boʻlishi',
    'Приток aa': 'aa kelib qoʻshilishi',
    'Гибель особей с доминантным фенотипом':
      'Dominant fenotipli individlarning nobud boʻlishi',
    'Приток особей с доминантным фенотипом':
      'Dominant fenotipli individlarning kelib qoʻshilishi',
    'Единицы на столбиках': 'Ustunchalardagi birliklar',
    'Состав популяции до и после гибели и притока':
      'Nobud boʻlish va kelib qoʻshilishdan oldin va keyingi populyatsiya tarkibi',
    'гетерозиготы (Aa)': 'geterozigotalar (Aa)',
    'доминантные гомозиготы (AA)': 'dominant gomozigotalar (AA)',
    'промежуточный фенотип (Aa)': 'oraliq fenotip (Aa)',
    'промежуточный': 'oraliq',
    'Введите число.': 'Son kiriting.',
    'Общая численность должна быть целым числом ≥ 1.':
      'Umumiy son ≥ 1 butun son boʻlishi kerak.',
    'Укажите общую численность популяции.': 'Populyatsiyaning umumiy sonini koʻrsating.',
    'Число особей не может быть больше общей численности.':
      'Individlar soni umumiy sondan katta boʻlishi mumkin emas.',
    'Доля должна быть от 0 до 1 (или от 0 до 100 %).':
      'Ulush 0 dan 1 gacha (yoki 0 dan 100 % gacha) boʻlishi kerak.',
    'Доля гетерозигот 2pq не может быть больше 0,5.':
      '2pq geterozigotalar ulushi 0,5 dan katta boʻlishi mumkin emas.',
    'гибели и притока': 'nobud boʻlish va kelib qoʻshilish',
    '<th>особей</th>': '<th>individlar</th>',
    '<tr><td class="empty-cell">Введите значение — результат появится здесь.</td></tr>':
      '<tr><td class="empty-cell">Qiymat kiriting — natija shu yerda paydo boʻladi.</td></tr>',
    '<tr><td class="empty-cell">Укажите гибель или приток — здесь появится новый состав популяции.</td></tr>':
      '<tr><td class="empty-cell">Nobud boʻlish yoki kelib qoʻshilishni koʻrsating — bu yerda populyatsiyaning yangi tarkibi paydo boʻladi.</td></tr>',
    '<tr><td class="empty-cell" style="color:#6f2418;font-weight:600">Все особи погибли.</td></tr>':
      '<tr><td class="empty-cell" style="color:#6f2418;font-weight:600">Barcha individlar nobud boʻldi.</td></tr>',
    'Состав популяции': 'Populyatsiya tarkibi',
    'после гибели и притока': 'nobud boʻlish va kelib qoʻshilishdan keyin',
    'После гибели и притока': 'Nobud boʻlish va kelib qoʻshilishdan keyin',
    'после гибели': 'nobud boʻlishdan keyin',
    'После гибели': 'Nobud boʻlishdan keyin',
    'после притока': 'kelib qoʻshilishdan keyin',
    'После притока': 'Kelib qoʻshilishdan keyin',
    'гибель или приток': 'nobud boʻlish yoki kelib qoʻshilish',
    'не заданы': 'koʻrsatilmagan',
    'все особи погибли': 'barcha individlar nobud boʻldi',
    'Введите условие —': 'Shartni kiriting —',
    'здесь появится состав популяции': 'bu yerda populyatsiya tarkibi paydo boʻladi',
    'гибнет, особей': 'nobud boʻladi, individ',
    'гибель, доля': 'nobud boʻlish, ulush',
    'приходит, особей': 'keladi, individ',
    'приток, доля': 'kelib qoʻshilish, ulush',
    'гибель': 'nobud boʻlish',
    'приток': 'kelib qoʻshilish'
  };

  var REGEX = [
    // mendel dynamic chromosome pair labels
    [/^(\d+)-я пара:\s*(.+)$/, function (_, n, rest) {
      return n + '-juft: ' + tr(rest);
    }],
    [/^(\d+)-я пара гомологичных хромосом$/, function (_, n) {
      return n + '-juft gomologik xromosomalar';
    }],

    // pedigree dynamic HTML & status strings
    [/^(<svg class="ped[^"]*"[^>]*aria-label=")Родословная(">)$/, function (_, pre, post) {
      return pre + 'Shajara' + post;
    }],
    [/^<span class="v-title ok">([\s\S]*?)Подходит:\s*([^.<]+)\.<\/span>$/, function (_, icon, fam) {
      var fUz = fam.replace(/\bи\b/g, 'va');
      return '<span class="v-title ok">' + icon + 'Mos keladi: ' + fUz + '.</span>';
    }],
    [/^<span class="v-title bad">([\s\S]*?)Не та семья:\s*([^.<]+)\.<\/span><p class="v-note">Подходящая — с ✓:\s*([^.<]+)\.<\/p>$/, function (_, icon, why, fam) {
      var fUz = fam.replace(/\bи\b/g, 'va');
      return '<span class="v-title bad">' + icon + 'Boshqa oila: ' + tr(why) + '.</span><p class="v-note">Mos keladigani — ✓ bilan: ' + fUz + '.</p>';
    }],
    [/^<p class="v-note">Подходящая семья — с ✓:\s*([^.<]+)\.<\/p>$/, function (_, fam) {
      var fUz = fam.replace(/\bи\b/g, 'va');
      return '<p class="v-note">Mos keladigan oila — ✓ bilan: ' + fUz + '.</p>';
    }],
    [/^<p class="v-note">Оба родителя (с признаком|без признака), а ребёнок (с ним|без него): каждый родитель передал ему аллель a\. Значит, родители (.*?), ребёнок (.*?)\.<\/p>$/, function (_, pHas, cHas, pGt, cGt) {
      var pText = pHas === 'с признаком' ? 'belgili' : 'belgisiz';
      var cText = cHas === 'с ним' ? 'belgili' : 'belgisiz';
      return '<p class="v-note">Ota-onalarning ikkalasi ham ' + pText + ', bola esa ' + cText + ': har bir ota-ona unga a allelini oʻtkazgan. Demak, ota-onalar ' + pGt + ', bola ' + cGt + '.</p>';
    }],
    [/^(\d+)\s+и\s+(\d+)$/, function (_, a, b) {
      return a + ' va ' + b;
    }],
    [/^(\d+)\s*<small>из\s+(\d+)<\/small>$/, function (_, a, b) {
      return a + ' <small>' + b + ' tadan</small>';
    }],
    [/^С ошибками —\s*(\d+)\s*(?:задание|задания|заданий)$/, function (_, n) {
      return 'Xatolar bilan — ' + n + ' ta topshiriq';
    }],
    [/^(\d+)\s+из\s+(\d+)\s*·\s*(.+)$/, function (_, a, b, rest) {
      return b + ' tadan ' + a + ' · ' + tr(rest);
    }],

    // morgan dynamic templates & labels
    [/^Расстояние A–B —\s*(\d+(?:[.,]\d+)?)\s*морганид[аы]?$/, function (_, d) {
      return 'A–B masofasi — ' + d + ' morganid';
    }],
    [/^кроссоверных:\s*(\d+)\s+из\s+(\d+)\s*—\s*(.+)$/, function (_, a, b, pct) {
      return 'krossover: ' + b + ' tadan ' + a + ' — ' + pct;
    }],
    [/^(\d+(?:[.,]\d+)?)\s*морганид[аы]?\s*=\s*(\d+(?:[.,]\d+)?\s*%)\s*кроссоверных гамет$/, function (_, d, pct) {
      return d + ' morganid = ' + pct + ' krossover gameta';
    }],
    [/^по\s+(\d+(?:[.,]\d+)?\s*%)$/, function (_, pct) {
      return pct + ' dan';
    }],
    [/^(\d+(?:[.,]\d+)?)\s*М$/, function (_, d) {
      return d + ' M';
    }],

    // hardy-weinberg dynamic tables & summaries
    [/^<tr><th>величина<\/th><th>доля<\/th><th>%<\/th>(<th>особей<\/th>)?<\/tr>$/, function (_, ind) {
      return '<tr><th>kattalik</th><th>ulush</th><th>%</th>' + (ind ? '<th>individlar</th>' : '') + '</tr>';
    }],
    [/^численность:\s*(.+?)\s*→\s*<b>(.+?)<\/b>$/, function (_, a, b) {
      return 'soni: ' + a + ' → <b>' + b + '</b>';
    }],
    [/^численность:\s*100\s*%\s*→\s*<b>(.+?)<\/b>\s*от исходной$/, function (_, b) {
      return 'soni: 100 % → boshlangʻichining <b>' + b + '</b> qismi';
    }],
    [/^до → после\s+(.+)$/, function (_, what) {
      var w = what === 'гибели и притока' ? 'nobud boʻlish va kelib qoʻshilishdan'
        : what === 'гибели' ? 'nobud boʻlishdan'
        : what === 'притока' ? 'kelib qoʻshilishdan' : tr(what) + 'dan';
      return 'oldin → ' + w + ' keyin';
    }],
    [/^AA <b>(.*?)<\/b> · Aa <b>(.*?)<\/b> · aa <b>(.*?)<\/b> особей$/, function (_, a, b, c) {
      return 'AA <b>' + a + '</b> · Aa <b>' + b + '</b> · aa <b>' + c + '</b> ta individ';
    }],
    [/^(.+?)\s+от исходной$/, function (_, pct) {
      return 'boshlangʻichining ' + pct + ' qismi';
    }],
    [/^(гибель|приток)\s+(\d+(?:[.,\s]\d+)?\s*%?)$/, function (_, k, v) {
      return (k === 'гибель' ? 'nobud boʻlish ' : 'kelib qoʻshilish ') + v;
    }]
  ];

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
