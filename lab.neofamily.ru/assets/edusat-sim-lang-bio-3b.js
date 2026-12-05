/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 3B
   Covers: viruses, cytoskeleton.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  var DICT = {
    // ── Viruses (viruses) ──────────────────────────────────────────────────
    'Значок: бактериофаг — головка, хвост и нити': 'Belgi: bakteriofag — boshcha, dum va iplar',
    'Учебная сцена: жизненный цикл вирусов': 'Oʻquv sahnasi: viruslarning hayot sikli',
    'Режим цикла': 'Sikl rejimi',
    'Пройти цикл по этапам': 'Siklni bosqichma-bosqich oʻtish',
    'На каждом шаге выберите, что происходит дальше': 'Har bir bosqichda keyin nima sodir boʻlishini tanlang',
    'Этапы цикла': 'Sikl bosqichlari',
    'Вирус и клетка-хозяин: этапы жизненного цикла': 'Virus va xoʻjayin hujayra: hayot sikli bosqichlari',
    'белковые нити фага': 'fagning oqsil iplari',
    'РНК-полимераза бактерии': 'bakteriya RNK-polimerazasi',
    'рибосомы бактерии': 'bakteriya ribosomalari',
    'обратная транскриптаза': 'teskari transkriptaza',
    'суперкапсид —\nучасток мембраны\nклетки': 'superkapsid —\nhujayra membranasi\nqismi',
    'Впрыскивание': 'Kiritish (inʼeksiya)',
    'Синтез': 'Sintez',
    'Сборка': 'Yigʻilish',
    'Лизис': 'Lizis',
    'Бактериофаг — вирус бактерий: головка с ДНК и белковый хвост':
      'Bakteriofag — bakteriyalar virusi: DNK li boshcha va oqsil dumi',
    'Прикрепление к бактерии': 'Bakteriyaga birikish',
    'Бактериофаг поражает только бактерии — фаг опускается на свою клетку':
      'Bakteriofag faqat bakteriyalarni zararlaydi — fag oʻz hujayrasiga tushadi',
    'Нити фага нашли рецепторы на стенке бактерии — фаг прикрепился':
      'Fag iplari bakteriya devoridagi retseptorlarni topdi — fag birikdi',
    'Растворить стенку': 'Devorni eritish',
    'Фаг садится на клеточную стенку и растворяет её участок':
      'Fag hujayra devoriga oʻtiradi va uning bir qismini eritadi',
    'Впрыснуть ДНК': 'DNK ni kiritish',
    'ДНК фага — в бактерию': 'Fag DNK si — bakteriyaga',
    'Надави на головку фага — чехол сократится': 'Fag boshchasini bosing — gʻilof qisqaradi',
    'Чехол сокращается, хвостовой стержень прокалывает оболочку':
      'Gʻilof qisqaradi, dum sterjeni qobiqni teshib oʻtadi',
    'ДНК фага по хвостовому стержню уходит в бактерию':
      'Fag DNK si dum sterjeni boʻylab bakteriya ichiga kiradi',
    'В бактерии — ДНК фага, снаружи — пустая белковая оболочка':
      'Bakteriyada — fag DNK si, tashqarida — boʻsh oqsil qobiq',
    'Выбрать путь': 'Yoʻlni tanlash',
    'Лизогенный цикл': 'Lizogen sikl',
    'Дальше — литический или лизогенный цикл. Выбери, что сделает ДНК фага':
      'Keyingisi — litik yoki lizogen sikl. Fag DNK si nima qilishini tanlang',
    'ДНК фага в бактерии. Дальше — литический или лизогенный цикл':
      'Fag DNK si bakteriyada. Keyingisi — litik yoki lizogen sikl',
    'Встроить ДНК фага': 'Fag DNK sini kiritish',
    'ДНК фага — в кольцо': 'Fag DNK si — halqaga',
    'Перетащи ДНК фага в кольцевую ДНК бактерии':
      'Fag DNK sini bakteriyaning halqasimon DNK siga sudrab oʻting',
    'Лизогенный цикл: ДНК бактерии — кольцевая, лежит прямо в цитоплазме':
      'Lizogen sikl: bakteriya DNK si — halqasimon, toʻgʻridan-toʻgʻri sitoplazmada yotadi',
    'Кольцо раскрывается, ДНК фага встаёт между концами — это профаг':
      'Halqa ochiladi, fag DNK si uchlar orasiga joylashadi — bu profag',
    'Деление бактерии': 'Bakteriya boʻlinishi',
    'Разделить бактерию': 'Bakteriyani boʻlish',
    'Потяни дочернюю клетку — бактерия разделится надвое':
      'Qiz hujayrani torting — bakteriya ikkiga boʻlinadi',
    'Бактерия растёт и делится, профаг копируется вместе с её ДНК':
      'Bakteriya oʻsadi va boʻlinadi, profag uning DNK si bilan birga nusxalanadi',
    'Профаг — в обеих дочерних клетках: он передаётся при каждом делении':
      'Profag — ikkala qiz hujayrada ham bor: u har bir boʻlinishda oʻtadi',
    'Профаг вырезается': 'Profag qirqib olinadi',
    'Позже — например, при облучении — профаг вырезается из ДНК бактерии':
      'Keyinchalik — masalan, nurlanishda — profag bakteriya DNK sidan qirqib olinadi',
    'ДНК фага снова свободна — дальше литический цикл':
      'Fag DNK si yana erkin — keyin litik sikl boshlanadi',
    'Синтез ДНК фага': 'Fag DNK si sintezi',
    'ДНК-полимераза бактерии копирует ДНК фага':
      'Bakteriya DNK-polimerazasi fag DNK sini nusxalaydi',
    'Копий ДНК фага становится много': 'Fag DNK si nusxalari koʻpayadi',
    'Синтез иРНК фага': 'Fag iRNK si sintezi',
    'Построить иРНК фага': 'Fag iRNK sini qurish',
    'Проведи РНК-полимеразу по ДНК фага': 'RNK-polimerazani fag DNK si boʻylab olib yuring',
    'РНК-полимераза бактерии садится на ДНК фага': 'Bakteriya RNK-polimerazasi fag DNK siga oʻtiradi',
    'РНК-полимераза бактерии строит по ДНК фага иРНК фага':
      'Bakteriya RNK-polimerazasi fag DNK si boʻyicha fag iRNK sini quradi',
    'Синтез белков фага': 'Fag oqsillari sintezi',
    'Синтез белка фага': 'Fag oqsili sintezi',
    'Проведи рибосому по иРНК фага — от 5′ к 3′': 'Ribosomani fag iRNK si boʻylab 5′ dan 3′ ga yurgizing',
    'иРНК фага уходит к рибосомам бактерии': 'Fag iRNK si bakteriya ribosomalariga ketadi',
    'Рибосома бактерии идёт по иРНК фага — растёт белок фага':
      'Bakteriya ribosomasi fag iRNK si boʻylab boradi — fag oqsili oʻsadi',
    'Белок сворачивается в капсомер — часть головки фага':
      'Oqsil kapsomerga — fag boshchasining bir qismiga oʻraladi',
    'Рибосомы одна за другой строят белки фага — у иРНК копятся капсомеры':
      'Ribosomalar ketma-ket fag oqsillarini quradi — iRNK yonida kapsomerlar toʻplanadi',
    'Собрать новые фаги': 'Yangi faglarni yigʻish',
    'Хвост — к головке': 'Dumni — boshchaga',
    'Присоедини хвост к головке с ДНК': 'Dumni DNK li boshchaga biriktiring',
    'ДНК фага подходит к капсомерам — вокруг неё собирается головка':
      'Fag DNK si kapsomerlarga yaqinlashadi — uning atrofida boshcha yigʻiladi',
    'Из белков хвоста рядом собирается хвост': 'Dum oqsillaridan yonida dum yigʻiladi',
    'То же самое — у каждой иРНК фага по всей клетке':
      'Xuddi shunday — butun hujayra boʻylab har bir fag iRNK sida sodir boʻladi',
    'Лизис клетки': 'Hujayra lizisi',
    'Фермент фага разрушает стенку изнутри — клетку распирает':
      'Fag fermenti devorni ichkaridan yemiradi — hujayra shishib ketadi',
    'Клетка разрушается — новые фаги выходят и заражают другие бактерии':
      'Hujayra parchalanadi — yangi faglar chiqib boshqa bakteriyalarni zararlaydi',
    'Из одного фага — много новых: их по генам фага построила сама бактерия':
      'Bitta fagdan — koʻplab yangilari: ularni fag genlari boʻyicha bakteriyaning oʻzi qurdi',
    'головка (капсид)': 'boshcha (kapsid)',
    'ДНК фага': 'fag DNK si',
    'сократительный\nчехол': 'qisqaruvchi\ngʻilof',
    'базальная\nпластинка': 'bazal\nplastinka',
    'белковые нити\n(фибриллы)': 'oqsil iplar\n(fibrillalar)',
    'рецепторы': 'retseptorlar',
    'белковые нити\nфага': 'fagning\noqsil iplari',
    'пустая оболочка фага': 'fagning boʻsh qobigʻi',
    'профаг': 'profag',
    'ДНК бактерии\n(кольцевая)': 'bakteriya DNK si\n(halqasimon)',
    'копии ДНК фага': 'fag DNK si nusxalari',
    'РНК-полимераза\nбактерии': 'bakteriya\nRNK-polimerazasi',
    'иРНК фага': 'fag iRNK si',
    'рибосомы\nбактерии': 'bakteriya\nribosomalari',
    'капсомеры': 'kapsomerlar',
    'головка с ДНК': 'DNK li boshcha',
    'хвост': 'dum',
    'новые фаги': 'yangi faglar',
    'Проникновение': 'Kirish',
    'Встраивание': 'Joylashish',
    'Синтез ДНК и иРНК': 'DNK va iRNK sintezi',
    'ДНК-содержащий вирус: белковый капсид, внутри — ДНК':
      'DNK saqlovchi virus: oqsil kapsid, ichida — DNK',
    'Прикрепление к клетке': 'Hujayraga birikish',
    'Вирус размножается только внутри клетки-хозяина':
      'Virus faqat xoʻjayin hujayra ichida koʻpayadi',
    'Белковые нити вируса связались с рецепторами мембраны':
      'Virusning oqsil iplari membrana retseptorlari bilan bogʻlandi',
    'Войти в клетку': 'Hujayraga kirish',
    'Вирус — внутрь клетки': 'Virus — hujayra ichiga',
    'Надави на вирус — мембрана впустит его в клетку':
      'Virusni bosing — membrana uni hujayraga kiritadi',
    'Клетка сама втягивает вирус': 'Hujayra virusni oʻzi ichkariga tortadi',
    'Мембрана сомкнулась: вирус внутри клетки, в пузырьке':
      'Membrana tutashdi: virus hujayra ichida, pufakchada',
    'К ядру': 'Yadroga',
    'Пузырёк раскрывается, капсид выходит в цитоплазму':
      'Pufakcha ochiladi, kapsid sitoplazmaga chiqadi',
    'Капсид едет по микротрубочке к ядру': 'Kapsid mikronaycha boʻylab yadroga boradi',
    'Капсид у поры ядра': 'Kapsid yadro porasi yonida',
    'ДНК — в ядро': 'DNK — yadroga',
    'ДНК вируса — в ядро': 'Virus DNK si — yadroga',
    'Протяни ДНК вируса через пору в ядро': 'Virus DNK sini pora orqali yadroga torting',
    'ДНК вируса входит в ядро через пору': 'Virus DNK si pora orqali yadroga kiradi',
    'ДНК вируса — в ядре, пустой капсид распадается':
      'Virus DNK si — yadroda, boʻsh kapsid parchalanadi',
    'Встроить в ДНК клетки': 'Hujayra DNK siga kiritish',
    'ДНК вируса — в ДНК клетки': 'Virus DNK si — hujayra DNK siga',
    'Перетащи ДНК вируса в ДНК клетки': 'Virus DNK sini hujayra DNK siga sudrab oʻting',
    'В ядре — ДНК клетки, двойная нить': 'Yadroda — hujayra DNK si, qoʻsh ip',
    'ДНК клетки расходится, ДНК вируса встаёт между концами':
      'Hujayra DNK si ajraladi, virus DNK si uchlar orasiga joylashadi',
    'Копировать ДНК вируса': 'Virus DNK sini nusxalash',
    'ДНК-полимераза клетки копирует ДНК вируса (репликация)':
      'Hujayra DNK-polimerazasi virus DNK sini nusxalaydi (replikatsiya)',
    'Синтез иРНК вируса': 'Virus iRNK si sintezi',
    'Построить иРНК вируса': 'Virus iRNK sini qurish',
    'Проведи РНК-полимеразу по ДНК вируса': 'RNK-polimerazani virus DNK si boʻylab olib yuring',
    'РНК-полимераза клетки садится на ДНК вируса':
      'Hujayra RNK-polimerazasi virus DNK siga oʻtiradi',
    'По ДНК вируса строится иРНК вируса (транскрипция)':
      'Virus DNK si boʻyicha virus iRNK si quriladi (transkripsiya)',
    'Синтез белков капсида': 'Kapsid oqsillari sintezi',
    'Синтез белка капсида': 'Kapsid oqsili sintezi',
    'Проведи рибосому по иРНК вируса — от 5′ к 3′':
      'Ribosomani virus iRNK si boʻylab 5′ dan 3′ ga yurgizing',
    'иРНК вируса выходит из ядра к свободным рибосомам':
      'Virus iRNK si yadrodan erkin ribosomalarga chiqadi',
    'иРНК вируса выходит из ядра к рибосомам клетки':
      'Virus iRNK si yadrodan hujayra ribosomalariga chiqadi',
    'Рибосома клетки идёт по иРНК вируса — растёт белок капсида':
      'Hujayra ribosomasi virus iRNK si boʻylab boradi — kapsid oqsili oʻsadi',
    'Белок сворачивается в капсомер': 'Oqsil kapsomerga oʻraladi',
    'Рибосомы клетки строят капсомеры — они копятся у иРНК':
      'Hujayra ribosomalari kapsomerlarni quradi — ular iRNK yonida toʻplanadi',
    'Собрать новые вирусы': 'Yangi viruslarni yigʻish',
    'Собрать капсид': 'Kapsidni yigʻish',
    'Сдвинь капсомеры к ДНК вируса — соберётся капсид':
      'Kapsomerlarni virus DNK siga suring — kapsid yigʻiladi',
    'Копия ДНК вируса выходит из ядра — к капсомерам':
      'Virus DNK si nusxasi yadrodan chiqadi — kapsomerlarga',
    'Капсомеры собираются в капсид вокруг ДНК':
      'Kapsomerlar DNK atrofida kapsidga yigʻiladi',
    'Так же, по очереди, собираются другие вирусы':
      'Xuddi shunday, navbat bilan boshqa viruslar ham yigʻiladi',
    'Разрушить клетку': 'Hujayrani parchalash',
    'Новые вирусы переполняют клетку — её распирает':
      'Yangi viruslar hujayrani toʻldirib yuboradi — u shishadi',
    'Клетка разрушается и гибнет — новые вирусы выходят и заражают соседние клетки':
      'Hujayra parchalanadi va nobud boʻladi — yangi viruslar chiqib qoʻshni hujayralarni zararlaydi',
    'Новые вирусы построила сама клетка — по генам вируса':
      'Yangi viruslarni hujayraning oʻzi — virus genlari boʻyicha qurdi',
    'капсид\n(из капсомеров)': 'kapsid\n(kapsomerlardan)',
    'ДНК вируса': 'virus DNK si',
    'белковые нити': 'oqsil iplar',
    'клетка человека': 'odam hujayrasi',
    'пузырёк': 'pufakcha',
    'пора ядра': 'yadro porasi',
    'копии ДНК вируса': 'virus DNK si nusxalari',
    'иРНК вируса': 'virus iRNK si',
    'новые вирусы': 'yangi viruslar',
    'Связывание': 'Bogʻlanish',
    'Обратная транскрипция': 'Teskari transkripsiya',
    'Интеграция': 'Integratsiya',
    'Суперкапсид': 'Superkapsid',
    'Ретровирус (ВИЧ): РНК-содержащий вирус с суперкапсидом':
      'Retrovirus (OIV): superkapsidli RNK saqlovchi virus',
    'Срезать оболочку': 'Qobiqni kesish',
    'Проведи по вирусу — срежь переднюю половину оболочки':
      'Virus ustidan yuring — qobiqning old yarmisini kesing',
    'Под оболочкой — капсид: в нём РНК вируса и ферменты':
      'Qobiq ostida — kapsid: unda virus RNK si va fermentlar bor',
    'Прикрепление к Т-лимфоциту': 'T-limfotsitga birikish',
    'ВИЧ поражает Т-лимфоциты': 'OIV T-limfotsitlarni zararlaydi',
    'Шипы вируса связались с рецепторами Т-лимфоцита':
      'Virus tikanaklari T-limfotsit retseptorlari bilan bogʻlandi',
    'Проникнуть в клетку': 'Hujayraga kirish',
    'Оболочка — в мембрану': 'Qobiq — membranaga',
    'Надави на вирус — его оболочка сольётся с мембраной':
      'Virusni bosing — uning qobigʻi membrana bilan qoʻshiladi',
    'Суперкапсид сливается с мембраной': 'Superkapsid membrana bilan qoʻshiladi',
    'Капсид с РНК вируса — в цитоплазме': 'Virus RNK li kapsid — sitoplazmada',
    'Построить ДНК по РНК': 'RNK boʻyicha DNK qurish',
    'Проведи обратную транскриптазу по РНК вируса — от 3′ к 5′':
      'Teskari transkriptazani virus RNK si boʻylab 3′ dan 5′ ga olib yuring',
    'Капсид раскрывается: РНК вируса и ферменты':
      'Kapsid ochiladi: virus RNK si va fermentlar',
    'Обратная транскриптаза идёт по РНК — за ней сразу ДНК вируса':
      'Teskari transkriptaza RNK boʻylab boradi — uning ortidan darhol virus DNK si hosil boʻladi',
    'Вместо РНК — двойная ДНК вируса': 'RNK oʻrniga — virusning qoʻsh DNK si',
    'ДНК вируса вместе с интегразой идёт к ядру и проходит через пору':
      'Virus DNK si integraza bilan birga yadroga boradi va pora orqali oʻtadi',
    'Перетащи ДНК вируса к ДНК клетки': 'Virus DNK sini hujayra DNK siga sudrab oʻting',
    'В ядре — ДНК Т-лимфоцита': 'Yadroda — T-limfotsit DNK si',
    'Интеграза разрезает ДНК клетки и встраивает ДНК вируса':
      'Integraza hujayra DNK sini kesadi va virus DNK sini joylashtiradi',
    'РНК-полимераза клетки садится на встроенную ДНК вируса':
      'Hujayra RNK-polimerazasi joylashtirilgan virus DNK siga oʻtiradi',
    'По ДНК вируса строится иРНК вируса': 'Virus DNK si boʻyicha virus iRNK si quriladi',
    'Ещё одна иРНК и новые РНК вируса — для будущих вирионов':
      'Yana bir iRNK va yangi virus RNK lari — boʻlajak virionlar uchun',
    'Проведи свободную рибосому по иРНК вируса — от 5′ к 3′':
      'Erkin ribosomani virus iRNK si boʻylab 5′ dan 3′ ga yurgizing',
    'иРНК вируса выходит из ядра к свободным рибосомам':
      'Virus iRNK si yadrodan erkin ribosomalarga chiqadi',
    'Свободная рибосома идёт по иРНК вируса — растёт белок капсида':
      'Erkin ribosoma virus iRNK si boʻylab boradi — kapsid oqsili oʻsadi',
    'Другие рибосомы идут по этой же иРНК — строят белки капсида и ферменты вируса':
      'Boshqa ribosomalar xuddi shu iRNK boʻylab boradi — kapsid oqsillari va virus fermentlarini quradi',
    'Белки капсида и ферменты копятся у ядра, рядом с иРНК':
      'Kapsid oqsillari va fermentlar yadro yonida, iRNK atrofida toʻplanadi',
    'Белки шипов': 'Tikanak oqsillari',
    'Синтез белка шипа': 'Tikanak oqsili sintezi',
    'Протяни иРНК вируса через рибосому на ЭПС — от 5′ к 3′':
      'Virus iRNK sini EPT dagi ribosoma orqali 5′ dan 3′ ga torting',
    'Вторая иРНК вируса выходит к рибосоме на шероховатой ЭПС':
      'Virusning ikkinchi iRNK si donador EPT dagi ribosomaga chiqadi',
    'иРНК идёт через рибосому на ЭПС — белок шипа встраивается в мембрану ЭПС':
      'iRNK EPT dagi ribosoma orqali oʻtadi — tikanak oqsili EPT membranasiga joylashadi',
    'Белки шипов в мембране пузырьков идут из ЭПС в комплекс Гольджи':
      'Pufakchalar membranasidagi tikanak oqsillari EPT dan Golji kompleksiga boradi',
    'Пузырьки сливаются с мембраной клетки — шипы оказываются снаружи':
      'Pufakchalar hujayra membranasi bilan qoʻshiladi — tikanaklar tashqarida qoladi',
    'Сдвинь белки капсида к РНК вируса — соберётся капсид':
      'Kapsid oqsillarini virus RNK siga suring — kapsid yigʻiladi',
    'Белки капсида и новые РНК вируса идут к местам сборки у мембраны':
      'Kapsid oqsillari va yangi virus RNK lari membrana yonidagi yigʻilish joylariga boradi',
    'Вокруг РНК вируса и ферментов собирается капсид':
      'Virus RNK si va fermentlar atrofida kapsid yigʻiladi',
    'Так же собираются другие капсиды — по одной РНК в каждом':
      'Boshqa kapsidlar ham xuddi shunday yigʻiladi — har birida bittadan RNK',
    'Образование суперкапсида': 'Superkapsid hosil boʻlishi',
    'Капсид подходит к мембране, где уже стоят шипы':
      'Kapsid allaqachon tikanaklar turgan membranaga yaqinlashadi',
    'Мембрана с шипами обволакивает капсид — это будущий суперкапсид':
      'Tikanakli membrana kapsidni oʻrab oladi — bu boʻlajak superkapsid',
    'Шейка смыкается — вирион уносит участок мембраны клетки':
      'Boʻyincha tutashadi — virion hujayra membranasining bir qismini olib ketadi',
    'Следом отпочковываются другие вирионы — один за другим':
      'Ortidan boshqa virionlar ham birin-ketin kurtaklanib ajraladi',
    'Новые ВИЧ выходят и заражают другие Т-лимфоциты':
      'Yangi OIV lar chiqadi va boshqa T-limfotsitlarni zararlaydi',
    'Гены ВИЧ встроены в ДНК клетки — она сама выпускает новые вирусы':
      'OIV genlari hujayra DNK siga kiritilgan — u oʻzi yangi viruslarni chiqaradi',
    'суперкапсид': 'superkapsid',
    'суперкапсид\n(часть мембраны клетки)': 'superkapsid\n(hujayra membranasi qismi)',
    'шипы\n(гликопротеины)': 'tikanaklar\n(glikoproteinlar)',
    'капсид': 'kapsid',
    'РНК вируса': 'virus RNK si',
    'обратная\nтранскриптаза': 'teskari\ntranskriptaza',
    'Т-лимфоцит': 'T-limfotsit',
    'интеграза': 'integraza',
    'свободная\nрибосома': 'erkin\nribosoma',
    'белок\nкапсида': 'kapsid\noqsili',
    'белки капсида': 'kapsid oqsillari',
    'ферменты вируса': 'virus fermentlari',
    'шероховатая ЭПС': 'donador EPT',
    'рибосома\nна ЭПС': 'EPT dagi\nribosoma',
    'шипы в мембране': 'membranadagi tikanaklar',
    'комплекс Гольджи': 'Golji kompleksi',
    'капсид\n(внутри РНК)': 'kapsid\n(ichida RNK)',
    'шипы': 'tikanaklar',
    'У клетки кожи нет рецепторов для ВИЧ — вирус не прикрепляется':
      'Teri hujayrasida OIV uchun retseptorlar yoʻq — virus birikmaydi',
    'ДНК, бактерия': 'DNK, bakteriya',
    'ДНК, клетка человека': 'DNK, odam hujayrasi',
    'РНК, Т-лимфоцит': 'RNK, T-limfotsit',
    'Как попадает в клетку': 'Hujayraga qanday kiradi',
    'впрыскивает ДНК': 'DNK ni kiritadi',
    'втягивается в пузырьке': 'pufakchada ichkariga tortiladi',
    'оболочка сливается': 'qobigʻi qoʻshiladi',
    'Встраивание в ДНК клетки': 'Hujayra DNK siga joylashish',
    'при лизогенном цикле': 'lizogen siklda',
    'может встроиться': 'joylashishi mumkin',
    'Как выходит': 'Qanday chiqadi',
    'лизис, клетка гибнет': 'lizis, hujayra nobud boʻladi',
    'клетка разрушается': 'hujayra parchalanadi',
    'почкование, суперкапсид': 'kurtaklanish, superkapsid',
    'У всех: белки вируса синтезируются на рибосомах клетки':
      'Barchasida: virus oqsillari hujayra ribosomalarida sintezlanadi',
    'Вирус бактерий': 'Bakteriyalar virusi',
    'Бактериофаг (фаг) — вирус, поражающий бактерии. Головка — это капсид из белка; в ней лежит генетический материал фага: ДНК или РНК (здесь ДНК). Хвост — полый белковый стержень в <b>сократительном чехле</b>: работает как шприц. На конце хвоста — базальная пластинка, от неё отходят белковые нити (фибриллы).':
      'Bakteriofag (fag) — bakteriyalarni zararlovchi virus. Boshcha — oqsildan tuzilgan kapsid; unda fagning irsiy materiali: DNK yoki RNK (bu yerda DNK) yotadi. Dum — <b>qisqaruvchi gʻilof</b> ichidagi kovak oqsil sterjen: shprits kabi ishlaydi. Dum uchida — bazal plastinka, undan oqsil iplar (fibrillalar) chiqadi.',
    'Вирус размножается только внутри клетки-хозяина — это облигатный внутриклеточный паразит. Фаг поражает только «свои» бактерии: белковые нити узнают <b>рецепторы</b> на клеточной стенке. У клеток человека таких рецепторов нет — фаги для нас безопасны, ими даже лечат бактериальные инфекции.':
      'Virus faqat xoʻjayin hujayra ichida koʻpayadi — bu majburiy hujayra ichki paraziti. Fag faqat «oʻz» bakteriyalarini zararlaydi: oqsil iplar hujayra devoridagi <b>retseptorlar</b>ni taniydi. Odam hujayralarida bunday retseptorlar yoʻq — faglar biz uchun xavfsiz, ular bilan hatto bakterial infeksiyalar davolanadi.',
    'Растворение стенки': 'Devorning erishi',
    'Фаг садится базальной пластинкой на клеточную стенку (муреин) и растворяет её участок — открывает путь своей ДНК.':
      'Fag bazal plastinkasi bilan hujayra devoriga (murein) oʻtiradi va uning bir qismini eritadi — oʻz DNK siga yoʻl ochadi.',
    'Сократительный чехол сокращается, хвостовой стержень прокалывает оболочку бактерии, и ДНК фага <b>впрыскивается</b> в клетку. Белковая оболочка фага остаётся снаружи — в клетку попадает только генетический материал.':
      'Qisqaruvchi gʻilof qisqaradi, dum sterjeni bakteriya qobigʻini teshib oʻtadi va fag DNK si hujayraga <b>kiritiladi</b>. Fagning oqsil qobigʻi tashqarida qoladi — hujayraga faqat irsiy material kiradi.',
    'Два пути': 'Ikki yoʻl',
    '<b>Литический цикл</b>: ДНК фага сразу копируется, бактерия строит новые фаги и разрушается (лизис). <b>Лизогенный цикл</b>: ДНК фага встраивается в кольцевую ДНК бактерии (это профаг) и передаётся дочерним клеткам при делении; позже профаг может вырезаться, и начинается литический цикл.':
      '<b>Litik sikl</b>: fag DNK si darhol nusxalanadi, bakteriya yangi faglarni quradi va parchalanadi (lizis). <b>Lizogen sikl</b>: fag DNK si bakteriyaning halqasimon DNK siga joylashadi (bu profag) va boʻlinishda qiz hujayralarga uzatiladi; keyinchalik profag qirqilib chiqishi mumkin va litik sikl boshlanadi.',
    'ДНК бактерии — одна кольцевая молекула в цитоплазме, ядра у бактерии нет. ДНК фага <b>встраивается в кольцевую ДНК бактерии</b> — это <b>профаг</b>.':
      'Bakteriya DNK si — sitoplazmadagi bitta halqasimon molekula, bakteriyada yadro yoʻq. Fag DNK si <b>bakteriyaning halqasimon DNK siga joylashadi</b> — bu <b>profag</b>.',
    'Профаг при делении': 'Boʻlinishda profag',
    'Бактерия делится: её ДНК копируется вместе с профагом, и профаг оказывается в обеих дочерних клетках. Так он передаётся многим поколениям бактерий, а клетки живут.':
      'Bakteriya boʻlinadi: uning DNK si profag bilan birga nusxalanadi va profag ikkala qiz hujayrada ham boʻladi. Shu tarzda u bakteriyalarning koʻplab avlodlariga uzatiladi, hujayralar esa yashaydi.',
    'Вырезание профага': 'Profagning qirqilib chiqishi',
    'При неблагоприятных условиях (например, при облучении) профаг вырезается из ДНК бактерии. Дальше — литический цикл: синтез, сборка, лизис.':
      'Noqulay sharoitlarda (masalan, nurlanishda) profag bakteriya DNK sidan qirqilib chiqadi. Keyin — litik sikl: sintez, yigʻilish, lizis.',
    'Ферменты бактерии (ДНК-полимераза) многократно копируют ДНК фага. Своего обмена веществ у вируса нет — нуклеотиды, ферменты и энергия АТФ берутся у клетки.':
      'Bakteriya fermentlari (DNK-polimeraza) fag DNK sini koʻp marta nusxalaydi. Virusning oʻz modda almashinuvi yoʻq — nukleotidlar, fermentlar va ATF energiyasi hujayradan olinadi.',
    'Синтез РНК фага': 'Fag RNK si sintezi',
    'РНК-полимераза бактерии строит по ДНК фага <b>иРНК фага</b> (транскрипция). Ядра у бактерии нет: иРНК сразу оказывается в цитоплазме, рядом с рибосомами.':
      'Bakteriya RNK-polimerazasi fag DNK si boʻyicha <b>fag iRNK sini</b> quradi (transkripsiya). Bakteriyada yadro yoʻq: iRNK darhol sitoplazmada, ribosomalar yonida boʻladi.',
    'Своих рибосом у вирусов нет. <b>Рибосомы бактерии</b> по иРНК фага синтезируют белки фага — капсомеры головки, белки хвоста и нитей (трансляция).':
      'Viruslarning oʻz ribosomalari yoʻq. <b>Bakteriya ribosomalari</b> fag iRNK si boʻyicha fag oqsillarini — boshcha kapsomerlari, dum va iplar oqsillarini sintezlaydi (translyatsiya).',
    'Вокруг копии ДНК фага из капсомеров собирается головка — ДНК упаковывается внутрь. К головкам присоединяются хвосты с базальной пластинкой и нитями — получаются <b>новые фаговые частицы</b>.':
      'Fag DNK si nusxasi atrofida kapsomerlardan boshcha yigʻiladi — DNK ichkariga joylanadi. Boshchalarga bazal plastinkali va ipli dumlar birikadi — <b>yangi fag zarralari</b> hosil boʻladi.',
    '<b>Лизис</b> — разрушение клетки: ферменты фага растворяют стенку изнутри, бактерия гибнет. Новые фаги выходят и заражают соседние бактерии.':
      '<b>Lizis</b> — hujayraning parchalanishi: fag fermentlari devorni ichkaridan eritadi, bakteriya nobud boʻladi. Yangi faglar chiqib qoʻshni bakteriyalarni zararlaydi.',
    'Простой вирус': 'Oddiy virus',
    'Простой вирус: только нуклеиновая кислота и белковая оболочка — <b>капсид</b> из капсомеров (вирусных белков); суперкапсида нет. Генетический материал — ДНК.':
      'Oddiy virus: faqat nuklein kislota va oqsil qobiq — kapsomerlardan (virus oqsillaridan) iborat <b>kapsid</b>; superkapsid yoʻq. Irsiy material — DNK.',
    'Этапы 1–2': '1–2-bosqichlar',
    'Вирус поражает только клетки, на мембране которых есть подходящие <b>рецепторы</b>: белки вируса связываются с ними. У бактерии рецепторов для вируса человека нет.':
      'Virus faqat membranasida mos <b>retseptorlar</b>i bor hujayralarni zararlaydi: virus oqsillari ular bilan bogʻlanadi. Bakteriyada odam virusi uchun retseptorlar yoʻq.',
    'Мембрана клетки впячивается и обволакивает вирус — он попадает внутрь клетки в пузырьке. Клетка сама втягивает то, что связалось с её рецепторами.':
      'Hujayra membranasi ichkariga botib, virusni oʻrab oladi — u hujayra ichiga pufakchada tushadi. Hujayra oʻz retseptorlari bilan bogʻlangan narsani oʻzi ichkariga tortadi.',
    'Путь к ядру': 'Yadroga yoʻl',
    'Пузырёк раскрывается, капсид выходит в цитоплазму. Моторный белок клетки везёт его по <b>микротрубочке</b> к ядру — тем же путём клетка переносит свои грузы.':
      'Pufakcha ochiladi, kapsid sitoplazmaga chiqadi. Hujayraning motor oqsili uni <b>mikronaycha</b> boʻylab yadroga tashiydi — hujayra oʻz yuklarini ham xuddi shu yoʻl bilan koʻchiradi.',
    'У поры ядра капсид раскрывается: <b>ДНК вируса</b> проходит в ядро, пустой капсид распадается.':
      'Yadro porasi yonida kapsid ochiladi: <b>virus DNK si</b> yadroga oʻtadi, boʻsh kapsid parchalanadi.',
    'ДНК вируса <b>может встроиться в ДНК клетки</b>. Тогда при каждом делении клетка копирует её вместе со своими генами. Своей интегразы, как у ретровируса, у ДНК-вируса нет — ДНК клетки разрезают и сшивают <b>ферменты самой клетки</b>.':
      'Virus DNK si <b>hujayra DNK siga joylashishi mumkin</b>. Unda har bir boʻlinishda hujayra uni oʻz genlari bilan birga nusxalaydi. Retrovirusdagidek oʻz integrazasi DNK-virusda yoʻq — hujayra DNK sini <b>hujayraning oʻz fermentlari</b> kesadi va tikadi.',
    'Ферменты клетки (ДНК-полимераза) многократно копируют ДНК вируса — для каждого будущего вируса своя копия.':
      'Hujayra fermentlari (DNK-polimeraza) virus DNK sini koʻp marta nusxalaydi — har bir boʻlajak virus uchun oʻz nusxasi.',
    'РНК-полимераза клетки строит по ДНК вируса <b>иРНК вируса</b>.':
      'Hujayra RNK-polimerazasi virus DNK si boʻyicha <b>virus iRNK sini</b> quradi.',
    'иРНК вируса выходит из ядра через пору к рибосомам. <b>Рибосомы клетки</b> синтезируют по ней белки капсида — капсомеры. Своих рибосом у вируса нет.':
      'Virus iRNK si yadrodan pora orqali ribosomalarga chiqadi. <b>Hujayra ribosomalari</b> u boʻyicha kapsid oqsillarini — kapsomerlarni sintezlaydi. Virusning oʻz ribosomalari yoʻq.',
    'Копии ДНК вируса выходят из ядра. Капсомеры собираются в <b>капсиды</b> вокруг ДНК — получаются новые вирусы.':
      'Virus DNK si nusxalari yadrodan chiqadi. Kapsomerlar DNK atrofida <b>kapsidlar</b>ga yigʻiladi — yangi viruslar hosil boʻladi.',
    'Новые вирусы копятся в клетке. Клетка разрушается и гибнет, вирусы выходят и заражают соседние клетки.':
      'Yangi viruslar hujayrada toʻplanadi. Hujayra parchalanadi va nobud boʻladi, viruslar chiqib qoʻshni hujayralarni zararlaydi.',
    'Сложный РНК-содержащий вирус. Снаружи у него <b>суперкапсид</b>: часть мембраны клетки-хозяина (фосфолипиды и белки) с вирусными гликопротеинами — шипами. Капсид с РНК лежит под ним.':
      'Murakkab RNK saqlovchi virus. Tashqarisida unda <b>superkapsid</b>: virus glikoproteinlari — tikanaklari boʻlgan xoʻjayin hujayra membranasining bir qismi (fosfolipidlar va oqsillar). RNK li kapsid uning ostida yotadi.',
    'Что внутри': 'Ichida nima bor',
    'Под суперкапсидом — <b>капсид</b> из капсомеров. В нём <b>РНК вируса</b> и ферменты вируса: <b>обратная транскриптаза</b> (ревертаза) и интеграза.':
      'Superkapsid ostida — kapsomerlardan tuzilgan <b>kapsid</b>. Unda <b>virus RNK si</b> va virus fermentlari: <b>teskari transkriptaza</b> (revertaza) va integraza bor.',
    'Шипы вируса связываются с <b>рецепторами</b> на мембране клетки. ВИЧ поражает Т-лимфоциты — у клеток кожи таких рецепторов нет.':
      'Virus tikanaklari hujayra membranasidagi <b>retseptorlar</b> bilan bogʻlanadi. OIV T-limfotsitlarni zararlaydi — teri hujayralarida bunday retseptorlar yoʻq.',
    'Оболочка вируса (суперкапсид) <b>сливается с мембраной</b> клетки — две мембраны становятся одной. Капсид с РНК вируса оказывается в цитоплазме.':
      'Virus qobigʻi (superkapsid) hujayra <b>membranasi bilan qoʻshiladi</b> — ikkita membrana bitta boʻladi. Virus RNK li kapsid sitoplazmada qoladi.',
    'Фермент вируса <b>обратная транскриптаза</b> (РНК-зависимая ДНК-полимераза) строит по РНК вируса его ДНК: РНК → ДНК. Это обратный путь — обычно в клетке по ДНК строится РНК.':
      'Virus fermenti <b>teskari transkriptaza</b> (RNK ga bogʻliq DNK-polimeraza) virus RNK si boʻyicha uning DNK sini quradi: RNK → DNK. Bu teskari yoʻl — odatda hujayrada DNK boʻyicha RNK quriladi.',
    'В ядро': 'Yadroga',
    'ДНК вируса вместе с ферментом интегразой проходит через пору в ядро.':
      'Virus DNK si integraza fermenti bilan birga pora orqali yadroga oʻtadi.',
    '<b>Интеграза</b> встраивает ДНК вируса в ДНК клетки. Теперь при каждом делении клетки ДНК вируса копируется вместе с её генами — количество вирусной ДНК растёт.':
      '<b>Integraza</b> virus DNK sini hujayra DNK siga joylashtiradi. Endi hujayraning har bir boʻlinishida virus DNK si uning genlari bilan birga nusxalanadi — virus DNK si miqdori ortadi.',
    'РНК-полимераза клетки строит по встроенной ДНК вируса <b>иРНК вируса</b> и новые РНК вируса для будущих вирионов.':
      'Hujayra RNK-polimerazasi joylashtirilgan virus DNK si boʻyicha <b>virus iRNK sini</b> va boʻlajak virionlar uchun yangi virus RNK larini quradi.',
    'Трансляция: свободные рибосомы': 'Translyatsiya: erkin ribosomalar',
    'иРНК вируса выходит из ядра через пору. <b>Свободные рибосомы</b> клетки синтезируют по ней белок капсида: по одной иРНК идёт сразу несколько рибосом, и каждая строит такой же белок. На свободных рибосомах синтезируются и ферменты вируса — обратная транскриптаза и интеграза. Эти белки остаются в цитоплазме и идут к месту сборки.':
      'Virus iRNK si yadrodan pora orqali chiqadi. Hujayraning <b>erkin ribosomalari</b> u boʻyicha kapsid oqsilini sintezlaydi: bitta iRNK boʻylab bir yoʻla bir nechta ribosomalar boradi va har biri xuddi shunday oqsil quradi. Erkin ribosomalarda virus fermentlari — teskari transkriptaza va integraza ham sintezlanadi. Bu oqsillar sitoplazmada qolib, yigʻilish joyiga boradi.',
    'Трансляция: рибосомы на ЭПС': 'Translyatsiya: EPT dagi ribosomalar',
    'Белки шипов синтезируют <b>рибосомы на шероховатой ЭПС</b>: рибосома сидит на мембране, иРНК протягивается через неё, а растущий белок встраивается в мембрану ЭПС. В мембране пузырьков он идёт в <b>комплекс Гольджи</b> и дальше к мембране клетки; по пути к нему присоединяются углеводы — получается гликопротеин. Пузырёк сливается с мембраной клетки, и шип оказывается снаружи.':
      'Tikanak oqsillarini <b>donador EPT dagi ribosomalar</b> sintezlaydi: ribosoma membranada oʻtiradi, iRNK u orqali tortiladi, oʻsayotgan oqsil esa EPT membranasiga joylashadi. Pufakchalar membranasida u <b>Golji kompleksiga</b> va keyin hujayra membranasiga boradi; yoʻlda unga uglevodlar birikadi — glikoprotein hosil boʻladi. Pufakcha hujayra membranasi bilan qoʻshiladi va tikanak tashqarida qoladi.',
    'Новая молекула РНК вируса объединяется с белками: вокруг неё и ферментов собирается капсид.':
      'Yangi virus RNK molekulasi oqsillar bilan birlashadi: uning va fermentlarning atrofida kapsid yigʻiladi.',
    'Капсид подходит к участку мембраны, где уже стоят шипы, и выпячивает её: мембрана обволакивает капсид — это будущий <b>суперкапсид</b>.':
      'Kapsid allaqachon tikanaklar turgan membrana qismiga yaqinlashadi va uni boʻrttiradi: membrana kapsidni oʻrab oladi — bu boʻlajak <b>superkapsid</b>.',
    'Шейка смыкается, и вирион отделяется, унося <b>участок мембраны клетки</b> — свой суперкапсид. Клетка какое-то время выпускает один за другим новые вирусы, а потом гибнет: так ВИЧ уничтожает Т-лимфоциты и развивается СПИД.':
      'Boʻyincha tutashadi va virion ajralib chiqib, <b>hujayra membranasining bir qismini</b> — oʻz superkapsidini olib ketadi. Hujayra bir muddat birin-ketin yangi viruslarni chiqaradi, soʻng nobud boʻladi: OIV T-limfotsitlarni shunday yoʻq qiladi va OITS rivojlanadi.',
    'У клетки кишки нет рецепторов для фага — он не прикрепляется':
      'Ichak hujayrasida fag uchun retseptorlar yoʻq — u birikmaydi',
    'У бактерии нет рецепторов для этого вируса — он не прикрепляется':
      'Bakteriyada bu virus uchun retseptorlar yoʻq — u birikmaydi',
    'Литический': 'Litik',
    'сразу копии и лизис': 'darhol nusxalar va lizis',
    'Лизогенный': 'Lizogen',
    'встроиться в ДНК': 'DNK ga joylashish',
    'Тренировка пройдена: цикл бактериофага': 'Mashq yakunlandi: bakteriofag sikli',
    'прикрепление фага': 'fag birikishi',
    'Начинается прикрепление. Чем и к каким бактериям прикрепляется фаг?':
      'Birikish boshlanadi. Fag nima bilan va qaysi bakteriyalarga birikadi?',
    'Белковые нити узнают рецепторы бактерии определённого вида.':
      'Oqsil iplar maʼlum turdagi bakteriya retseptorlarini taniydi.',
    'Белковые нити прикрепляются к клеточной стенке любой бактерии.':
      'Oqsil iplar istalgan bakteriyaning hujayra devoriga birikadi.',
    'Фаг заражает не любые бактерии.': 'Fag har qanday bakteriyani zararlayvermaydi.',
    'Головка узнаёт рецепторы бактерии определённого вида.':
      'Boshcha maʼlum turdagi bakteriya retseptorlarini taniydi.',
    'В головке хранится ДНК, к клетке головка не прикрепляется.':
      'Boshchada DNK saqlanadi, boshcha hujayraga birikmaydi.',
    'Головка прикрепляется к клеточной стенке любой бактерии.':
      'Boshcha istalgan bakteriyaning hujayra devoriga birikadi.',
    'Головка фага к клеткам не прикрепляется.': 'Fag boshchasi hujayralarga birikmaydi.',
    'впрыскивание ДНК': 'DNK ni kiritish',
    'Фаг прикрепился к бактерии. Как его ДНК попадает внутрь?':
      'Fag bakteriyaga birikdi. Uning DNK si ichkariga qanday tushadi?',
    'Фаг растворяет участок стенки и впрыскивает только ДНК.':
      'Fag devorning bir qismini eritadi va faqat DNK ni kiritadi.',
    'Фаг целиком проходит в бактерию через поры её стенки.':
      'Fag butunlay bakteriyaga uning devori poralari orqali oʻtadi.',
    'Целиком фаг в бактерию не попадает.': 'Fag butunlay bakteriyaga kirmaydi.',
    'Бактерия поглощает фаг целиком путём фагоцитоза.':
      'Bakteriya fagni fagotsitoz yoʻli bilan butunlay yutadi.',
    'У бактерий нет фагоцитоза.': 'Bakteriyalarda fagotsitoz yoʻq.',
    'Фаг впрыскивает в бактерию ДНК вместе со своими рибосомами.':
      'Fag bakteriyaga DNK ni oʻz ribosomalari bilan birga kiritadi.',
    'Рибосом у вирусов нет.': 'Viruslarda ribosomalar yoʻq.',
    '✓ Верно. ДНК уходит в бактерию, когда сокращается чехол фага.':
      '✓ Toʻgʻri. Fag gʻilofi qisqarganda DNK bakteriya ichiga kiradi.',
    'лизогенный цикл': 'lizogen sikl',
    'ДНК фага в бактерии. Что с ней происходит в лизогенном цикле?':
      'Fag DNK si bakteriyada. Lizogen siklda u bilan nima sodir boʻladi?',
    'ДНК фага встраивается в ДНК бактерии и удваивается с ней.':
      'Fag DNK si bakteriya DNK siga joylashadi va u bilan birga ikki hissa ortadi.',
    'ДНК фага встраивается в ДНК ядра бактерии.':
      'Fag DNK si bakteriya yadrosi DNK siga joylashadi.',
    'У бактерий нет ядра.': 'Bakteriyalarda yadro yoʻq.',
    'ДНК фага сразу разрушает ДНК бактерии, и клетка гибнет.':
      'Fag DNK si darhol bakteriya DNK sini parchalaydi va hujayra nobud boʻladi.',
    'В лизогенном цикле бактерия не гибнет.': 'Lizogen siklda bakteriya nobud boʻlmaydi.',
    'ДНК фага встраивается, но при делении достаётся одной клетке.':
      'Fag DNK si joylashadi, lekin boʻlinishda bitta hujayraga nasib etadi.',
    'Каждая дочерняя клетка получает копию всей ДНК бактерии.':
      'Har bir qiz hujayra butun bakteriya DNK sining nusxasini oladi.',
    '✓ Верно. Встроенная ДНК фага называется профагом.':
      '✓ Toʻgʻri. Joylashtirilgan fag DNK si profag deb ataladi.',
    'синтез ДНК и белков фага': 'fag DNK si va oqsillari sintezi',
    'Профаг вырезался, начинается синтез. Что синтезирует ДНК и белки фага?':
      'Profag qirqilib chiqdi, sintez boshlanadi. Fag DNK si va oqsillarini nima sintezlaydi?',
    'Ферменты и рибосомы бактерии синтезируют их по генам фага.':
      'Bakteriya fermentlari va ribosomalari ularni fag genlari boʻyicha sintezlaydi.',
    'Фаг сам синтезирует их, используя вещества и энергию бактерии.':
      'Fag bakteriya moddalari va energiyasidan foydalanib, ularni oʻzi sintezlaydi.',
    'Обмена веществ у вирусов нет, сами они ничего не синтезируют.':
      'Viruslarda modda almashinuvi yoʻq, ular oʻzlari hech narsa sintezlamaydi.',
    'Рибосомы фага синтезируют их внутри бактерии.':
      'Fag ribosomalari ularni bakteriya ichida sintezlaydi.',
    'ДНК фага сама удваивается и синтезирует белки фага.':
      'Fag DNK si oʻzi ikki hissa ortadi va fag oqsillarini sintezlaydi.',
    'ДНК не фермент и сама ничего не синтезирует.':
      'DNK ferment emas va oʻzi hech narsa sintezlamaydi.',
    'сборка фагов': 'faglar yigʻilishi',
    'Начинается сборка. Как образуются новые фаги?':
      'Yigʻilish boshlanadi. Yangi faglar qanday hosil boʻladi?',
    'Белки фага собираются в головки, и в них упаковывается ДНК фага.':
      'Fag oqsillari boshchalarga yigʻiladi va ularga fag DNK si joylanadi.',
    'Белки фага собираются в головки, и в них упаковывается иРНК фага.':
      'Fag oqsillari boshchalarga yigʻiladi va ularga fag iRNK si joylanadi.',
    'Наследственная информация фага хранится не в иРНК.':
      'Fagning irsiy axboroti iRNK da saqlanmaydi.',
    'Новые фаги образуются делением, как бактерии.':
      'Yangi faglar bakteriyalardek boʻlinish orqali hosil boʻladi.',
    'Вирусы не делятся.': 'Viruslar boʻlinmaydi.',
    'Рибосомы бактерии собирают головки и вкладывают в них иРНК фага.':
      'Bakteriya ribosomalari boshchalarni yigʻadi va ularga fag iRNK sini soladi.',
    'Рибосомы синтезируют белки, а вирусы не собирают.':
      'Ribosomalar oqsillarni sintezlaydi, viruslarni esa yigʻmaydi.',
    'лизис': 'lizis',
    'Начинается выход новых фагов. Что происходит с бактерией?':
      'Yangi faglar chiqishi boshlanadi. Bakteriya bilan nima sodir boʻladi?',
    'Ферменты фага разрушают бактерию, и новые фаги выходят наружу.':
      'Fag fermentlari bakteriyani parchalaydi va yangi faglar tashqariga chiqadi.',
    'Ферменты фага разрушают бактерию, и фаги размножаются вне клеток.':
      'Fag fermentlari bakteriyani parchalaydi va faglar hujayralardan tashqarida koʻpayadi.',
    'Вне клеток вирусы не размножаются.': 'Hujayralardan tashqarida viruslar koʻpaymaydi.',
    'Фаги отпочковываются, унося участок мембраны бактерии.':
      'Faglar bakteriya membranasining bir qismini olib kurtaklanib ajraladi.',
    'Так выходят вирусы с суперкапсидом, а у фага его нет.':
      'Superkapsidli viruslar shunday chiqadi, fagda esa u yoʻq.',
    'Бактерия выводит фаги экзоцитозом и остаётся живой.':
      'Bakteriya faglarni ekzotsitoz bilan chiqaradi va tirik qoladi.',
    'У бактерий нет экзоцитоза.': 'Bakteriyalarda ekzotsitoz yoʻq.',
    '✓ Верно. Разрушение бактерии называется лизисом.':
      '✓ Toʻgʻri. Bakteriyaning parchalanishi lizis deb ataladi.',
    'Тренировка пройдена: цикл ДНК-вируса': 'Mashq yakunlandi: DNK-virus sikli',
    'проникновение вируса': 'virus kirishi',
    'Начинается проникновение. Как ДНК-вирус попадает в клетку?':
      'Kirish boshlanadi. DNK-virus hujayraga qanday tushadi?',
    'Клетка поглощает вирус целиком в мембранном пузырьке.':
      'Hujayra virusni membranali pufakchada butunlay yutadi.',
    'Вирус впрыскивает в клетку ДНК, а капсид остаётся снаружи.':
      'Virus hujayraga DNK ni kiritadi, kapsid esa tashqarida qoladi.',
    'Хвостового отростка, как у фага, у этого вируса нет.':
      'Fagdagidek dum oʻsimtasi bu virusda yoʻq.',
    'Капсид сливается с мембраной, и ДНК попадает в цитоплазму.':
      'Kapsid membrana bilan qoʻshiladi va DNK sitoplazmaga tushadi.',
    'Капсид белковый и с мембраной не сливается.':
      'Kapsid oqsilli va membrana bilan qoʻshilmaydi.',
    'Вирус проходит в клетку через белки-каналы мембраны.':
      'Virus hujayraga membrana oqsil-kanallari orqali kiradi.',
    'Каналы мембраны пропускают ионы, а не вирусы.':
      'Membrana kanallari viruslarni emas, ionlarni oʻtkazadi.',
    'ДНК вируса в ядре': 'Virus DNK si yadroda',
    'Вирус проник в клетку. Что дальше происходит с его ДНК?':
      'Virus hujayraga kirdi. Keyin uning DNK si bilan nima sodir boʻladi?',
    'ДНК вируса попадает в ядро и может встроиться в ДНК клетки.':
      'Virus DNK si yadroga tushadi va hujayra DNK siga joylashishi mumkin.',
    'ДНК вируса попадает в ядро и заменяет собой ДНК клетки.':
      'Virus DNK si yadroga tushadi va hujayra DNK sini almashtiradi.',
    'Своя ДНК у заражённой клетки сохраняется.':
      'Zararlangan hujayrada oʻz DNK si saqlanib qoladi.',
    'ДНК вируса остаётся в цитоплазме, и рибосомы строят по ней белки.':
      'Virus DNK si sitoplazmada qoladi va ribosomalar u boʻyicha oqsillar quradi.',
    'Рибосомы не синтезируют белок прямо по ДНК.':
      'Ribosomalar oqsilni toʻgʻridan-toʻgʻri DNK boʻyicha sintezlamaydi.',
    'ДНК вируса встраивается в ДНК клетки прямо в цитоплазме.':
      'Virus DNK si toʻgʻridan-toʻgʻri sitoplazmada hujayra DNK siga joylashadi.',
    'Хромосомы клетки находятся не в цитоплазме.':
      'Hujayra xromosomalari sitoplazmada joylashmagan.',
    'синтез ДНК и иРНК вируса': 'virus DNK si va iRNK si sintezi',
    'Начинается синтез ДНК и иРНК вируса. По какой матрице их строят?':
      'Virus DNK si va iRNK si sintezi boshlanadi. Ular qaysi matritsa boʻyicha quriladi?',
    'Ферменты клетки строят новые ДНК и иРНК по ДНК вируса.':
      'Hujayra fermentlari virus DNK si boʻyicha yangi DNK va iRNK quradi.',
    'Ферменты клетки строят новые ДНК и иРНК по иРНК вируса.':
      'Hujayra fermentlari virus iRNK si boʻyicha yangi DNK va iRNK quradi.',
    'Ферменты клетки не строят нуклеиновые кислоты по иРНК.':
      'Hujayra fermentlari iRNK boʻyicha nuklein kislotalar qurmaydi.',
    'Ферменты клетки строят новые ДНК и иРНК по белкам вируса.':
      'Hujayra fermentlari virus oqsillari boʻyicha yangi DNK va iRNK quradi.',
    'Белок не служит матрицей для нуклеиновых кислот.':
      'Oqsil nuklein kislotalar uchun matritsa boʻlib xizmat qilmaydi.',
    'Ферменты клетки строят новые ДНК и иРНК без матрицы.':
      'Hujayra fermentlari matritsasiz yangi DNK va iRNK quradi.',
    'Без матрицы порядок нуклеотидов был бы случайным.':
      'Matritsasiz nukleotidlar tartibi tasodifiy boʻlar edi.',
    'Начинается трансляция. Где и по какой матрице синтезируются капсомеры?':
      'Translyatsiya boshlanadi. Kapsomerlar qayerda va qaysi matritsa boʻyicha sintezlanadi?',
    'Рибосомы клетки в цитоплазме синтезируют их по иРНК вируса.':
      'Sitoplazmadagi hujayra ribosomalari ularni virus iRNK si boʻyicha sintezlaydi.',
    'Рибосомы клетки в ядре синтезируют их по иРНК вируса.':
      'Yadrodagi hujayra ribosomalari ularni virus iRNK si boʻyicha sintezlaydi.',
    'Рибосомы клетки в цитоплазме синтезируют их прямо по ДНК вируса.':
      'Sitoplazmadagi hujayra ribosomalari ularni toʻgʻridan-toʻgʻri virus DNK si boʻyicha sintezlaydi.',
    'По ДНК белок не синтезируется.': 'DNK boʻyicha oqsil sintezlanmaydi.',
    'Рибосомы клетки в ядре синтезируют их прямо по ДНК вируса.':
      'Yadrodagi hujayra ribosomalari ularni toʻgʻridan-toʻgʻri virus DNK si boʻyicha sintezlaydi.',
    'сборка вирусов': 'viruslar yigʻilishi',
    'Начинается сборка. Как образуются новые вирусы?':
      'Yigʻilish boshlanadi. Yangi viruslar qanday hosil boʻladi?',
    'Капсомеры собираются в капсиды, и в них упаковывается ДНК вируса.':
      'Kapsomerlar kapsidlarga yigʻiladi va ularga virus DNK si joylanadi.',
    'Капсомеры собираются в капсиды, и в них упаковывается иРНК вируса.':
      'Kapsomerlar kapsidlarga yigʻiladi va ularga virus iRNK si joylanadi.',
    'Наследственная информация вируса хранится не в иРНК.':
      'Virusning irsiy axboroti iRNK da saqlanmaydi.',
    'Новые вирусы образуются делением, как клетки.':
      'Yangi viruslar hujayralardek boʻlinish orqali hosil boʻladi.',
    'Рибосомы клетки собирают капсиды и вкладывают в них иРНК вируса.':
      'Hujayra ribosomalari kapsidlarni yigʻadi va ularga virus iRNK sini soladi.',
    'выход вирусов': 'viruslar chiqishi',
    'Начинается выход новых вирусов. Что происходит с клеткой?':
      'Yangi viruslar chiqishi boshlanadi. Hujayra bilan nima sodir boʻladi?',
    'Клетка разрушается, вирусы выходят и заражают соседние клетки.':
      'Hujayra parchalanadi, viruslar chiqib qoʻshni hujayralarni zararlaydi.',
    'Клетка разрушается, и вирусы размножаются вне клеток.':
      'Hujayra parchalanadi va viruslar hujayralardan tashqarida koʻpayadi.',
    'Вирусы отпочковываются с мембраной, а клетка остаётся живой.':
      'Viruslar membrana bilan kurtaklanib ajraladi, hujayra esa tirik qoladi.',
    'Так выходят вирусы с суперкапсидом, а у этого вируса его нет.':
      'Superkapsidli viruslar shunday chiqadi, bu virusda esa u yoʻq.',
    'Ферменты вируса растворяют клеточную стенку, и вирусы выходят.':
      'Virus fermentlari hujayra devorini eritadi va viruslar chiqadi.',
    'У клеток человека нет клеточной стенки.': 'Odam hujayralarida hujayra devori yoʻq.',
    'Тренировка пройдена: цикл ВИЧ': 'Mashq yakunlandi: OIV sikli',
    'строение ВИЧ': 'OIV tuzilishi',
    'Перед вами ВИЧ. Что лежит под его оболочкой, суперкапсидом?':
      'Oldingizda OIV. Uning qobigʻi — superkapsid ostida nima yotadi?',
    'Под оболочкой лежит капсид с РНК вируса и обратной транскриптазой.':
      'Qobiq ostida virus RNK si va teskari transkriptazaga ega kapsid yotadi.',
    'Под оболочкой лежит капсид с ДНК вируса и обратной транскриптазой.':
      'Qobiq ostida virus DNK si va teskari transkriptazaga ega kapsid yotadi.',
    'Наследственный материал ВИЧ не ДНК.': 'OIV ning irsiy materiali DNK emas.',
    'Под оболочкой лежит капсид с РНК вируса и рибосомами.':
      'Qobiq ostida virus RNK si va ribosomalarga ega kapsid yotadi.',
    'Под оболочкой лежит капсид с ДНК вируса и рибосомами.':
      'Qobiq ostida virus DNK si va ribosomalarga ega kapsid yotadi.',
    'связывание с рецептором': 'retseptor bilan bogʻlanish',
    'Начинается связывание. С какими клетками связывается ВИЧ?':
      'Bogʻlanish boshlanadi. OIV qaysi hujayralar bilan bogʻlanadi?',
    'Шипы ВИЧ связываются с рецепторами Т-лимфоцитов.':
      'OIV tikanaklari T-limfotsit retseptorlari bilan bogʻlanadi.',
    'Шипы ВИЧ связываются с рецепторами В-лимфоцитов.':
      'OIV tikanaklari B-limfotsit retseptorlari bilan bogʻlanadi.',
    'У В-лимфоцитов нет рецептора, через который входит ВИЧ.':
      'B-limfotsitlarda OIV kiradigan retseptor yoʻq.',
    'Шипы ВИЧ связываются с рецепторами клеток эпителия кожи.':
      'OIV tikanaklari teri epiteliy hujayralari retseptorlari bilan bogʻlanadi.',
    'У клеток эпителия кожи нет рецепторов к шипам ВИЧ.':
      'Teri epiteliy hujayralarida OIV tikanaklariga retseptorlar yoʻq.',
    'Шипы ВИЧ связываются с рецепторами любой клетки организма.':
      'OIV tikanaklari organizmdagi istalgan hujayra retseptorlari bilan bogʻlanadi.',
    'ВИЧ заражает не любые клетки.': 'OIV har qanday hujayrani zararlayvermaydi.',
    'проникновение ВИЧ': 'OIV kirishi',
    'Начинается проникновение. Как ВИЧ попадает в Т-лимфоцит?':
      'Kirish boshlanadi. OIV T-limfotsitga qanday tushadi?',
    'Суперкапсид сливается с мембраной, и капсид попадает внутрь.':
      'Superkapsid membrana bilan qoʻshiladi va kapsid ichkariga tushadi.',
    'ВИЧ впрыскивает РНК в клетку, а оболочка остаётся снаружи.':
      'OIV hujayraga RNK ni kiritadi, qobiq esa tashqarida qoladi.',
    'Хвостового отростка, как у фага, у ВИЧ нет.': 'Fagdagidek dum oʻsimtasi OIV da yoʻq.',
    'Капсид сливается с мембраной, а суперкапсид остаётся снаружи.':
      'Kapsid membrana bilan qoʻshiladi, superkapsid esa tashqarida qoladi.',
    'ВИЧ проходит в клетку через белки-каналы мембраны.':
      'OIV hujayraga membrana oqsil-kanallari orqali kiradi.',
    'обратная транскрипция': 'teskari transkripsiya',
    'Капсид ВИЧ попал в цитоплазму. Что происходит дальше?':
      'OIV kapsidi sitoplazmaga tushdi. Keyin nima sodir boʻladi?',
    'Обратная транскриптаза строит ДНК по матрице РНК вируса.':
      'Teskari transkriptaza virus RNK si matritsasi boʻyicha DNK quradi.',
    'Обратная транскриптаза строит РНК по матрице ДНК клетки.':
      'Teskari transkriptaza hujayra DNK si matritsasi boʻyicha RNK quradi.',
    'Обратная транскриптаза РНК не строит.': 'Teskari transkriptaza RNK qurmaydi.',
    'ДНК-полимераза клетки строит ДНК по матрице РНК вируса.':
      'Hujayra DNK-polimerazasi virus RNK si matritsasi boʻyicha DNK quradi.',
    'ДНК-полимераза клетки строит ДНК только по ДНК.':
      'Hujayra DNK-polimerazasi DNK ni faqat DNK boʻyicha quradi.',
    'ДНК-полимераза клетки строит РНК по матрице ДНК клетки.':
      'Hujayra DNK-polimerazasi hujayra DNK si matritsasi boʻyicha RNK quradi.',
    'ДНК-полимераза РНК не строит.': 'DNK-polimeraza RNK qurmaydi.',
    'интеграция': 'integratsiya',
    'ДНК вируса построена. Что с ней происходит в ядре?':
      'Virus DNK si qurildi. Yadroda u bilan nima sodir boʻladi?',
    'Интеграза встраивает ДНК вируса в ДНК клетки.':
      'Integraza virus DNK sini hujayra DNK siga joylashtiradi.',
    'Интеграза заменяет ДНК клетки на ДНК вируса.':
      'Integraza hujayra DNK sini virus DNK si bilan almashtiradi.',
    'Обратная транскриптаза встраивает ДНК вируса в ДНК клетки.':
      'Teskari transkriptaza virus DNK sini hujayra DNK siga joylashtiradi.',
    'Обратная транскриптаза строит ДНК, но не встраивает её.':
      'Teskari transkriptaza DNK quradi, lekin uni joylashtirmaydi.',
    'Обратная транскриптаза заменяет ДНК клетки на ДНК вируса.':
      'Teskari transkriptaza hujayra DNK sini virus DNK si bilan almashtiradi.',
    'Начинается транскрипция. Что происходит в ядре?':
      'Transkripsiya boshlanadi. Yadroda nima sodir boʻladi?',
    'РНК-полимераза клетки строит РНК по встроенной ДНК вируса.':
      'Hujayra RNK-polimerazasi joylashtirilgan virus DNK si boʻyicha RNK quradi.',
    'РНК-полимераза клетки многократно копирует ДНК вируса.':
      'Hujayra RNK-polimerazasi virus DNK sini koʻp marta nusxalaydi.',
    'РНК-полимераза ДНК не строит.': 'RNK-polimeraza DNK qurmaydi.',
    'Обратная транскриптаза строит РНК по встроенной ДНК вируса.':
      'Teskari transkriptaza joylashtirilgan virus DNK si boʻyicha RNK quradi.',
    'Обратная транскриптаза многократно копирует ДНК вируса.':
      'Teskari transkriptaza virus DNK sini koʻp marta nusxalaydi.',
    'Встроенную ДНК вируса обратная транскриптаза не копирует.':
      'Joylashtirilgan virus DNK sini teskari transkriptaza nusxalamaydi.',
    'Начинается трансляция. Где и по какой матрице синтезируются белки ВИЧ?':
      'Translyatsiya boshlanadi. OIV oqsillari qayerda va qaysi matritsa boʻyicha sintezlanadi?',
    'сборка ВИЧ': 'OIV yigʻilishi',
    'Начинается сборка. Какая нуклеиновая кислота попадёт в капсид?':
      'Yigʻilish boshlanadi. Kapsidga qaysi nuklein kislota tushadi?',
    'В капсид попадает новая РНК, построенная по ДНК вируса.':
      'Kapsidga virus DNK si boʻyicha qurilgan yangi RNK tushadi.',
    'В капсид попадает та же РНК, что вошла в клетку с вирусом.':
      'Kapsidga virus bilan hujayraga kirgan oʻsha RNK tushadi.',
    'Та РНК распалась при обратной транскрипции.':
      'U RNK teskari transkripsiya paytida parchalanib ketgan.',
    'В капсид попадает ДНК вируса, вырезанная из ДНК клетки.':
      'Kapsidga hujayra DNK sidan qirqib olingan virus DNK si tushadi.',
    'ДНК вируса остаётся встроенной в ДНК клетки.':
      'Virus DNK si hujayra DNK siga joylashtirilgan holda qoladi.',
    'В капсид попадает РНК, построенная обратной транскриптазой.':
      'Kapsidga teskari transkriptaza qurgan RNK tushadi.',
    'суперкапсид и выход': 'superkapsid va chiqish',
    'Образуется суперкапсид. Откуда у нового ВИЧ берётся оболочка?':
      'Superkapsid hosil boʻladi. Yangi OIV da qobiq qayerdan olinadi?',
    'Вирус отпочковывается, унося участок мембраны клетки с шипами.':
      'Virus tikanakli hujayra membranasining bir qismini olib kurtaklanib ajraladi.',
    'Вирус сам синтезирует себе оболочку из своих липидов и белков.':
      'Virus oʻz lipidlari va oqsillaridan oʻziga qobiqni oʻzi sintezlaydi.',
    'Вирус уносит с собой участок клеточной стенки Т-лимфоцита.':
      'Virus oʻzi bilan T-limfotsit hujayra devorining bir qismini olib ketadi.',
    'Капсид покрывается мембраной комплекса Гольджи внутри клетки.':
      'Kapsid hujayra ichida Golji kompleksi membranasi bilan qoplanadi.',
    'Капсиды ВИЧ в комплекс Гольджи не попадают.':
      'OIV kapsidlari Golji kompleksiga tushmaydi.',
    'Выберите вирус и на каждом шаге решите, что происходит дальше, — до выхода новых вирусов.':
      'Virusni tanlang va har bir bosqichda keyin nima sodir boʻlishini hal qiling — yangi viruslar chiqquniga qadar.',

    // ── Cytoskeleton (cytoskeleton) ────────────────────────────────────────
    'Логотип: микротрубочка, промежуточный филамент и микрофиламент':
      'Logotip: mikronaycha, oraliq filament va mikrofilament',
    'Учебная сцена: цитоскелет клетки': 'Oʻquv sahnasi: hujayra sitoskeleti',
    'Вид нитей цитоскелета': 'Sitoskelet iplari turi',
    'Клетка с нитями цитоскелета: микротрубочки, промежуточные филаменты и микрофиламенты':
      'Sitoskelet iplariga ega hujayra: mikronaychalar, oraliq filamentlar va mikrofilamentlar',
    'Фазы митоза': 'Mitoz fazalari',
    'Вязкость цитоплазмы: влево — золь, жидкая; вправо — гель, вязкая':
      'Sitoplazma qovushqoqligi: chapga — zol, suyuq; oʻngga — gel, qovushqoq',
    'Функции': 'Vazifalar',
    'ровная мембрана': 'tekis membrana',
    'по микроворсинкам': 'mikrovorsinkalar boʻylab',
    'Циклоз': 'Sikloz',
    'ток цитоплазмы вокруг вакуоли': 'vakuol atrofida sitoplazma oqimi',
    'Транспорт пузырьков': 'Pufakchalar transporti',
    'Транспорт': 'Transport',
    'Форма клетки': 'Hujayra shakli',
    'Форма': 'Shakl',
    'Реснички и жгутики': 'Kiprikchalar va xivchinlar',
    'Веретено деления': 'Boʻlinish urchugʻi',
    'Веретено': 'Urchuq',
    'Прочность': 'Mustahkamlik',
    'Ламина ядра': 'Yadro laminasi',
    'Ламина': 'Lamina',
    'Ногти и волосы': 'Tirnoqlar va sochlar',
    'Ногти, волосы': 'Tirnoqlar, sochlar',
    'Мышечное сокращение': 'Mushak qisqarishi',
    'Сокращение': 'Qisqarish',
    'Циклоз и вязкость': 'Sikloz va qovushqoqlik',
    'Сперматозоид · жгутик': 'Spermatozoid · xivchin',
    'Митоз · клетка 2n = 4': 'Mitoz · hujayra 2n = 4',
    'Нервная клетка': 'Nerv hujayrasi',
    'Мышечная клетка · нити актина и миозина': 'Mushak hujayrasi · aktin va miozin iplari',
    'Лист элодеи · клетка': 'Elodeya bargi · hujayra',
    'Лист элодеи · цитоплазма у стенки': 'Elodeya bargi · devor yonidagi sitoplazma',
    'Кожа · корень волоса': 'Teri · soch ildizi',
    'Кончик пальца · ноготь': 'Barmoq uchi · tirnoq',
    'Рассмотреть рост нитей': 'Iplar oʻsishini koʻrish',
    'Бактерия у мембраны': 'Bakteriya membrana yonida',
    'К клетке подплывает бактерия и прилипает к мембране. В месте касания под мембраной собираются нити актина — микрофиламенты — и выталкивают выросты клетки — псевдоподии (ложноножки).':
      'Hujayraga bakteriya suzib keladi va membranaga yopishadi. Tegish joyida membrana ostida aktin iplari — mikrofilamentlar yigʻiladi va hujayra oʻsimtalarini — psevdopodiyalarni (soxta oyoqlarni) itarib chiqaradi.',
    'Захватить бактерию': 'Bakteriyani qamrab olish',
    'Как растёт псевдоподия': 'Soxta oyoq qanday oʻsadi',
    'На кончике псевдоподии нити актина растут: к их концам у мембраны одна за другой присоединяются молекулы актина, и нити толкают мембрану вперёд. Нити ветвятся — получается густая сеть, она выталкивает псевдоподию вокруг бактерии.':
      'Soxta oyoq uchida aktin iplari oʻsadi: ularning membrana yonidagi uchlariga ketma-ket aktin molekulalari birikadi va iplar membranani oldinga itaradi. Iplar shoxlanadi — zich toʻr hosil boʻlib, u bakteriya atrofida soxta oyoqni chiqaradi.',
    'Псевдоподии: нити актина растут и выталкивают мембрану, клетка захватывает частицу — фагоцитоз':
      'Soxta oyoqlar: aktin iplari oʻsadi va membranani itaradi, hujayra zarrani qamrab oladi — fagotsitoz',
    'Захват — фагоцитоз': 'Qamrab olish — fagotsitoz',
    'Псевдоподии обхватывают бактерию со всех сторон и смыкаются — бактерия оказывается внутри клетки, в пузырьке — фагосоме. Это фагоцитоз, вид эндоцитоза. Нити актина вокруг фагосомы разбираются, и она уходит вглубь клетки. Что с ней будет дальше — в симуляции «Фагоцитоз».':
      'Soxta oyoqlar bakteriyani har tomondan oʻrab tutashadi — bakteriya hujayra ichida, pufakchada — fagosomada qoladi. Bu fagotsitoz, endotsitozning bir turi. Fagosoma atrofidagi aktin iplari ajraladi va u hujayra ichkarisiga ketadi. Keyin u bilan nima boʻlishi — «Fagotsitoz» simulyatsiyasida.',
    'Рассмотреть десмосому': 'Desmosomani koʻrish',
    'Канаты от ядра к десмосомам': 'Yadrodan desmosomalargacha arqonlar',
    'Промежуточные филаменты — прочные белковые канаты (в клетках кожи — из кератина). Они тянутся от ядра к десмосомам — контактам с соседними клетками — и через них продолжаются в соседние клетки: вся ткань связана одной сетью.':
      'Oraliq filamentlar — mustahkam oqsil arqonlar (teri hujayralarida — keratindan). Ular yadrodan desmosomalargacha — qoʻshni hujayralar bilan kontaktlargacha choʻziladi va ular orqali qoʻshni hujayralarga davom etadi: butun toʻqima yagona toʻr bilan bogʻlangan.',
    'Растянуть клетку': 'Hujayrani choʻzish',
    'Десмосома': 'Desmosoma',
    'Десмосома скрепляет две клетки, как заклёпка. С внутренней стороны мембраны — плотная пластинка, к ней петлями крепятся промежуточные филаменты. В щели между клетками белки сцепления держатся друг за друга.':
      'Desmosoma ikki hujayrani parchin mix kabi biriktiradi. Membrananing ichki tomonida zich plastinka bor, unga halqalar bilan oraliq filamentlar birikadi. Hujayralar orasidagi tirqishda bogʻlovchi oqsillar bir-birini ushlab turadi.',
    'Потяните край клетки вправо': 'Hujayra chetini oʻngga torting',
    'Прочность: канаты промежуточных филаментов от ядра к десмосомам держат клетку и ткань при растяжении':
      'Mustahkamlik: yadrodan desmosomalargacha choʻzilgan oraliq filament arqonlari choʻzilishda hujayra va toʻqimani ushlab turadi',
    'Растяжение': 'Choʻzilish',
    'Потяните край клетки. Волнистые канаты распрямляются и натягиваются — дальше клетка почти не тянется: промежуточные филаменты держат её и через десмосомы передают нагрузку соседним клеткам. Поэтому кожа выдерживает растяжение и трение.':
      'Hujayra chetini torting. Toʻlqinsimon arqonlar toʻgʻrilanadi va taranglashadi — keyin hujayra deyarli choʻzilmaydi: oraliq filamentlar uni ushlab turadi va desmosomalar orqali yukni qoʻshni hujayralarga uzatadi. Shuning uchun teri choʻzilish va ishqalanishga chidaydi.',
    'Рассмотреть клетки корня': 'Ildiz hujayralarini koʻrish',
    'Корень волоса': 'Soch ildizi',
    'Волос растёт из корня, который сидит в коже. Внизу, у сосочка с кровеносным сосудом, живые клетки корня всё время делятся — новые клетки выталкивают прежние вверх.':
      'Soch teri ichida joylashgan ildizdan oʻsadi. Pastda, qon tomirli soʻrgʻich yonida ildizning tirik hujayralari doimo boʻlinadi — yangi hujayralar oldingilarini yuqoriga itaradi.',
    'Стержень волоса': 'Soch poyasi',
    'Клетки заполняются кератином': 'Hujayralar keratin bilan toʻladi',
    'Поднимаясь, клетки синтезируют белок кератин — он собирается в промежуточные филаменты. Пучки кератина заполняют клетку, ядро разрушается — клетка отмирает (ороговевает) и становится частью волоса.':
      'Yuqoriga koʻtarilar ekan, hujayralar keratin oqsilini sintezlaydi — u oraliq filamentlarga yigʻiladi. Keratin dastalari hujayrani toʻldiradi, yadro parchalanadi — hujayra nobud boʻladi (muguzlashadi) va sochning bir qismiga aylanadi.',
    'Сравнить с ногтем': 'Tirnoq bilan taqqoslash',
    'Волос над кожей — плотно сжатые мёртвые клетки, заполненные кератином. Нити кератина прочно сшиты между собой, поэтому волос крепкий и упругий. Роговой слой кожи — тоже мёртвые клетки с кератином.':
      'Teri ustidagi soch — keratin bilan toʻlgan zich siqilgan oʻlik hujayralar. Keratin iplari oʻzaro mustahkam tikilgan, shuning uchun soch pishiq va qayishqoq. Terining muguz qavati ham — keratinli oʻlik hujayralardir.',
    'Ногти и волосы: клетки заполняются кератином — промежуточными филаментами, отмирают и уплотняются в волос и ноготь':
      'Tirnoqlar va sochlar: hujayralar keratin — oraliq filamentlar bilan toʻladi, nobud boʻladi hamda soch va tirnoqqa zichlashadi',
    'Ноготь': 'Tirnoq',
    'Ноготь растёт так же: клетки в корне ногтя, под кожным валиком, делятся, заполняются кератином, отмирают и уплотняются в ногтевую пластинку. Пластинка нарастает от корня и сдвигается к кончику пальца.':
      'Tirnoq ham xuddi shunday oʻsadi: teri valigi ostidagi tirnoq ildizida hujayralar boʻlinadi, keratin bilan toʻladi, nobud boʻladi va tirnoq plastinkasiga zichlashadi. Plastinka ildizdan oʻsib, barmoq uchiga siljiydi.',
    'Разобрать ламину': 'Laminani ajratish',
    'Под внутренней мембраной ядерной оболочки лежит ламина — сеть промежуточных филаментов из белков ламинов. Она выстилает ядро изнутри: держит форму ядра и его оболочку, к ней крепится хроматин. В ячейках сети — ядерные поры.':
      'Yadro qobigʻining ichki membranasi ostida lamina — lamin oqsillaridan iborat oraliq filamentlar toʻri yotadi. U yadroni ichkaridan qoplaydi: yadro shaklini va uning qobigʻini ushlaydi, unga xromatin birikadi. Toʻr kataklarida — yadro poralari.',
    'Собрать ламину': 'Laminani yigʻish',
    'Ядро без ламины': 'Laminasiz yadro',
    'Без ламины ядро теряет форму, а затем ядерная оболочка распадается на мелкие пузырьки. Так происходит перед делением клетки: ламина разбирается, и вслед за ней распадается оболочка ядра.':
      'Laminasiz yadro shaklini yoʻqotadi, soʻng yadro qobigʻi mayda pufakchalarga parchalanadi. Hujayra boʻlinishidan oldin shunday boʻladi: lamina ajraladi va uning ortidan yadro qobigʻi parchalanadi.',
    'Ламина ядра: сеть промежуточных филаментов под оболочкой держит форму ядра, без неё оболочка распадается':
      'Yadro laminasi: qobiq ostidagi oraliq filamentlar toʻri yadro shaklini ushlaydi, unsiz qobiq parchalanadi',
    'Ламина собрана': 'Lamina yigʻildi',
    'Пузырьки снова сливаются в ядерную оболочку, под ней собирается ламина — ядро округляется. Так же в конце деления вокруг хромосом собираются новые ядерные оболочки и ламина (функция «Веретено деления», телофаза).':
      'Pufakchalar yana yadro qobigʻiga qoʻshiladi, uning ostida lamina yigʻiladi — yadro yumaloqlanadi. Xuddi shunday boʻlinish oxirida xromosomalar atrofida yangi yadro qobiqlari va lamina yigʻiladi («Boʻlinish urchugʻi» funksiyasi, telofaza).',
    'Сделать срез': 'Kesim qilish',
    'Центриоли и центросфера': 'Sentriolalar va sentrosfera',
    'Клеточный центр (центросома) лежит рядом с ядром. Это две центриоли под прямым углом друг к другу, каждая — полый цилиндр из микротрубочек, и центросфера вокруг них — уплотнённая цитоплазма, в ней начинаются микротрубочки клетки.':
      'Hujayra markazi (sentrosoma) yadro yonida yotadi. Bu bir-biriga toʻgʻri burchak ostida joylashgan ikkita sentriola — har biri mikronaychalardan tuzilgan kovak silindr — va ular atrofidagi sentrosfera — zichlashgan sitoplazma boʻlib, unda hujayra mikronaychalari boshlanadi.',
    'Срез центриоли': 'Sentriola kesimi',
    'По кругу — 9 триплетов: в каждом три микротрубочки, сросшиеся стенками. В центре микротрубочек нет — формула 9 × 3 + 0.':
      'Aylana boʻylab — 9 ta triplet: har birida devorlari tutashgan uchta mikronaycha. Markazda mikronaychalar yoʻq — formula 9 × 3 + 0.',
    'Клеточный центр: две центриоли 9 × 3 + 0 и центросфера, от неё растут микротрубочки':
      'Hujayra markazi: ikkita 9 × 3 + 0 sentriola va sentrosfera, undan mikronaychalar oʻsadi',
    'Функция клеточного центра': 'Hujayra markazi vazifasi',
    'Клеточный центр — центр сборки микротрубочек: они начинаются в центросфере и растут к краям клетки. Перед делением центриоли удваиваются и расходятся к полюсам — от них растут нити веретена деления. Так же, как центриоль, устроено базальное тельце реснички. У высших растений центриолей нет.':
      'Hujayra markazi — mikronaychalar yigʻilish markazi: ular sentrosferada boshlanadi va hujayra chetlariga qarab oʻsadi. Boʻlinishdan oldin sentriolalar ikki hissa ortib qutblarga tarqaladi — ulardan boʻlinish urchugʻi iplari oʻsadi. Kiprikchaning bazal tanachasi ham sentriola kabi tuzilgan. Yuksak oʻsimliklarda sentriolalar yoʻq.',
    'Рассмотреть ресничку': 'Kiprikchani koʻrish',
    'Реснички — выросты клетки с микротрубочками внутри: от базального тельца под мембраной растёт аксонема. Реснички бьют волной — быстрый удар вперёд, медленный возврат — и гонят слизь с пылью и бактериями. Так клетки мерцательного эпителия очищают трахею.':
      'Kiprikchalar — ichida mikronaychalari boʻlgan hujayra oʻsimtalari: membrana ostidagi bazal tanachadan aksonema oʻsadi. Kiprikchalar toʻlqin boʻlib tebranadi — oldinga tez zarba, sekin qaytish — va chang hamda bakteriyali shilimshiqni haydaydi. Tebranuvchi epiteliy hujayralari traxeyani shunday tozalaydi.',
    'Срез аксонемы': 'Aksonema kesimi',
    'Строение реснички': 'Kiprikcha tuzilishi',
    'Ресничка — вырост клетки, покрытый мембраной. Внутри — аксонема из микротрубочек, у основания, в цитоплазме, — базальное тельце.':
      'Kiprikcha — membrana bilan qoplangan hujayra oʻsimtasi. Ichida — mikronaychalardan tuzilgan aksonema, asosida, sitoplazmada — bazal tanacha.',
    'Перетащите срез вдоль реснички': 'Kesimni kiprikcha boʻylab sudrab oʻting',
    'Срез базального тельца': 'Bazal tanacha kesimi',
    'По кругу 9 пар микротрубочек (дуплетов), в центре 2 одиночные — 9 × 2 + 2. Белок динеин сдвигает соседние дуплеты друг относительно друга — ресничка изгибается.':
      'Aylana boʻylab 9 juft mikronaycha (duplet), markazda 2 ta yakka — 9 × 2 + 2. Dinein oqsili qoʻshni dupletlarni bir-biriga nisbatan siljitadi — kiprikcha egiladi.',
    'Сравнить со жгутиком': 'Xivchin bilan taqqoslash',
    'Базальное тельце устроено как центриоль: 9 триплетов, в центре пусто — 9 × 3 + 0. Из него вырастает аксонема.':
      'Bazal tanacha sentriola kabi tuzilgan: 9 ta triplet, markaz boʻsh — 9 × 3 + 0. Undan aksonema oʻsib chiqadi.',
    'Основание жгутика': 'Xivchin asosi',
    'Жгутик устроен так же — аксонема 9 × 2 + 2, у основания базальное тельце. Но жгутик один и длинный: по нему бежит волна, и сперматозоид плывёт.':
      'Xivchin xuddi shunday tuzilgan — aksonema 9 × 2 + 2, asosida bazal tanacha. Lekin xivchin bitta va uzun: u boʻylab toʻlqin yuguradi va spermatozoid suzadi.',
    'Перетащите срез вдоль жгутика': 'Kesimni xivchin boʻylab sudrab oʻting',
    'У основания жгутика, как и у реснички, — базальное тельце: 9 триплетов, в центре пусто — 9 × 3 + 0. Из него вырастает аксонема 9 × 2 + 2. Перетащите срез и сравните.':
      'Xivchin asosida ham, xuddi kiprikchadagidek, bazal tanacha bor: 9 ta triplet, markaz boʻsh — 9 × 3 + 0. Undan 9 × 2 + 2 aksonema oʻsib chiqadi. Kesimni sudrab taqqoslang.',
    'Реснички и жгутики: аксонема 9 × 2 + 2, в основании — базальное тельце 9 × 3 + 0':
      'Kiprikchalar va xivchinlar: aksonema 9 × 2 + 2, asosida — bazal tanacha 9 × 3 + 0',
    'Функция ресничек и жгутиков': 'Kiprikcha va xivchinlar vazifasi',
    'Движение. Реснички гонят жидкость вдоль клеток: слизь в трахее, яйцеклетку в маточной трубе. Жгутик двигает саму клетку — сперматозоид плывёт. Внутри у тех и других — микротрубочки 9 × 2 + 2.':
      'Harakat. Kiprikchalar suyuqlikni hujayralar boʻylab haydaydi: traxeyada shilimshiqni, bachadon nayida tuxum hujayrani. Xivchin hujayraning oʻzini harakatlantiradi — spermatozoid suzadi. Ikkalasining ham ichida — 9 × 2 + 2 mikronaychalar.',
    'Везти по микротрубочке': 'Mikronaycha boʻylab tashish',
    'Пузырёк от аппарата Гольджи': 'Golji apparatidan pufakcha',
    'От края цистерны аппарата Гольджи отшнуровывается пузырёк с веществами, которые клетка выделит. Его подхватывает белок-мотор кинезин — он стоит на микротрубочке.':
      'Golji apparati sisternasi chetidan hujayra chiqaradigan moddali pufakcha uzilib chiqadi. Uni motor-oqsil kinezin ilib oladi — u mikronaychada turadi.',
    'Слить с мембраной': 'Membrana bilan qoʻshish',
    'Кинезин везёт к мембране': 'Kinezin membranaga tashiydi',
    'Микротрубочки — «рельсы» клетки. Кинезин шагает к плюс-концу микротрубочки — от центра клетки к мембране. Каждый шаг — 8 нм, на него тратится одна молекула АТФ. В линзе шаги замедлены: на самом деле их до 100 в секунду.':
      'Mikronaychalar — hujayra «relslari». Kinezin mikronaychaning plyus-uchi tomon — hujayra markazidan membranaga qarab qadam tashlaydi. Har bir qadam — 8 nm, unga bitta ATF molekulasi sarflanadi. Linzada qadamlar sekinlashtirilgan: aslida ular soniyasiga 100 tagacha boradi.',
    'Везти обратно': 'Orqaga tashish',
    'Экзоцитоз и эндоцитоз': 'Ekzotsitoz va endotsitoz',
    'Пузырёк сливается с мембраной, и его содержимое выходит из клетки — экзоцитоз. Рядом мембрана впячивается, захватывает частицы снаружи и отшнуровывается внутрь пузырьком — эндоцитоз. Его подхватывает другой мотор — динеин.':
      'Pufakcha membrana bilan qoʻshiladi va uning tarkibi hujayradan chiqadi — ekzotsitoz. Yonida membrana ichkariga botib, tashqaridagi zarralarni qamrab oladi va ichkariga pufakcha boʻlib uziladi — endotsitoz. Uni boshqa motor — dinein ilib oladi.',
    'Динеин везёт к центру клетки': 'Dinein hujayra markaziga tashiydi',
    'Динеин шагает к минус-концу микротрубочки — к центру клетки, где лежит клеточный центр. По одним и тем же микротрубочкам грузы едут в обе стороны: направление задаёт мотор.':
      'Dinein mikronaychaning minus-uchi tomon — hujayra markazi yotgan markazga qarab qadam tashlaydi. Xuddi oʻsha mikronaychalar boʻylab yuklar ikkala tomonga boradi: yoʻnalishni motor belgilaydi.',
    'Транспорт: по микротрубочкам белки-моторы везут пузырьки — к мембране и к центру клетки':
      'Transport: mikronaychalar boʻylab motor oqsillar pufakchalarni tashiydi — membranaga va hujayra markaziga',
    'Функция: транспорт': 'Vazifasi: transport',
    'Микротрубочки — пути внутриклеточного транспорта. Белки-моторы, расходуя АТФ, везут по ним пузырьки и органоиды: кинезин — к мембране, динеин — к центру клетки. Как шагают моторы — в симуляции «Моторные белки».':
      'Mikronaychalar — hujayra ichki transporti yoʻllari. Motor oqsillar ATF sarflab, ular boʻylab pufakchalar va organoidlarni tashiydi: kinezin — membranaga, dinein — hujayra markaziga. Motorlar qanday qadam tashlashi — «Motor oqsillar» simulyatsiyasida.',
    'Разобрать микротрубочки': 'Mikronaychalarni ajratish',
    'Микротрубочки и форма клетки': 'Mikronaychalar va hujayra shakli',
    'У нервной клетки длинные отростки — дендриты и аксон. Внутри них пучки микротрубочек, самых жёстких нитей цитоскелета. Как распорки, они держат форму клетки и её отростков.':
      'Nerv hujayrasining uzun oʻsimtalari — dendritlar va akson bor. Ularning ichida sitoskeletning eng qattiq iplari — mikronaychalar dastalari joylashgan. Tirgak kabi ular hujayra va uning oʻsimtalari shaklini ushlab turadi.',
    'Собрать снова': 'Qayta yigʻish',
    'Микротрубочки разобраны': 'Mikronaychalar ajraldi',
    'Микротрубочки в клетке постоянно разбираются и собираются снова. Колхицин препятствует их сборке (полимеризации), поэтому при его действии микротрубочки разрушаются — укорачиваются до клеточного центра. Без опоры отростки втягиваются, клетка округляется.':
      'Hujayradagi mikronaychalar doimo ajraladi va qayta yigʻiladi. Kolxitsin ularning yigʻilishiga (polimerizatsiyasiga) toʻsqinlik qiladi, shuning uchun uning taʼsirida mikronaychalar yemiriladi — hujayra markazigacha qisqaradi. Tayanchsiz oʻsimtalar ichkariga tortiladi, hujayra yumaloqlanadi.',
    'Форма клетки: микротрубочки — опора длинных отростков, без них клетка округляется':
      'Hujayra shakli: mikronaychalar — uzun oʻsimtalar tayanchi, ularsiz hujayra yumaloqlanadi',
    'Микротрубочки собраны снова': 'Mikronaychalar qayta yigʻildi',
    'Микротрубочки снова отрастают от клеточного центра, заходят в отростки и выталкивают их — клетка восстанавливает форму. Так микротрубочки задают общую форму клетки, а мелкие выросты и впячивания мембраны создают микрофиламенты (актин).':
      'Mikronaychalar yana hujayra markazidan oʻsib chiqadi, oʻsimtalarga kiradi va ularni itarib chiqaradi — hujayra shaklini tiklaydi. Mikronaychalar hujayraning umumiy shaklini shunday belgilaydi, membrananing mayda oʻsimta va botiqliklarini esa mikrofilamentlar (aktin) hosil qiladi.',
    'Хромосомы спирализуются, каждая — из двух хроматид. Пары центриолей расходятся к полюсам клетки, между ними из микротрубочек собирается веретено деления. Ламина и ядерная оболочка распадаются.':
      'Xromosomalar spirallashadi, har biri — ikkita xromatidadan iborat. Sentriolalar juftlari hujayra qutblariga tarqaladi, ular orasida mikronaychalardan boʻlinish urchugʻi yigʻiladi. Lamina va yadro qobigʻi parchalanadi.',
    'Нити веретена — микротрубочки — прикрепляются к центромерам хромосом с двух сторон. Хромосомы выстраиваются на экваторе клетки.':
      'Urchuq iplari — mikronaychalar — xromosomalar sentromeralariga ikki tomondan birikadi. Xromosomalar hujayra ekvatorida saf tortadi.',
    'Хроматиды каждой хромосомы расходятся: нити веретена укорачиваются и тянут их к противоположным полюсам. У каждого полюса — по одной хроматиде от каждой хромосомы.':
      'Har bir xromosomaning xromatidalari ajraladi: urchuq iplari qisqaradi va ularni qarama-qarshi qutblarga tortadi. Har bir qutbda — har bir xromosomadan bittadan xromatida.',
    'Цитокинез': 'Sitokinez',
    'У полюсов хроматиды деспирализуются, вокруг них собираются ламина и ядерные оболочки — получаются два ядра. Веретено разбирается. Под мембраной на экваторе собирается сократительное кольцо — уже не из микротрубочек, а из микрофиламентов (нитей актина).':
      'Qutblarda xromatidalar despirallashadi, ular atrofida lamina va yadro qobiqlari yigʻiladi — ikkita yadro hosil boʻladi. Urchuq ajraladi. Ekvatorda membrana ostida qisqaruvchi halqa yigʻiladi — endi mikronaychalardan emas, mikrofilamentlardan (aktin iplaridan).',
    'Веретено из микротрубочек разводит хроматиды к полюсам, кольцо из микрофиламентов делит клетку':
      'Mikronaychalardan tuzilgan urchuq xromatidalarni qutblarga ajratadi, mikrofilamentlardan tuzilgan halqa esa hujayrani boʻladi',
    'Сократительное кольцо — не микротрубочки, а микрофиламенты: нити актина с белком миозином. Кольцо сжимается и перешнуровывает клетку надвое — получаются две клетки с набором хромосом 2n = 4 и своим клеточным центром. У растений цитоплазму делит клеточная пластинка.':
      'Qisqaruvchi halqa — mikronaychalar emas, mikrofilamentlar: miozin oqsilli aktin iplari. Halqa siqiladi va hujayrani ikkiga bogʻib boʻladi — 2n = 4 xromosoma toʻplamiga va oʻz hujayra markaziga ega ikkita hujayra hosil boʻladi. Oʻsimliklarda sitoplazmani hujayra plastinkasi boʻladi.',
    'Рассмотреть микроворсинку': 'Mikrovorsinkani koʻrish',
    'Щёточная каёмка': 'Choʻtkasimon hoshiya',
    'Клетки, которые всасывают вещества (например, клетки кишечника), покрыты тысячами микроворсинок — щёточной каёмкой: её выталкивают из клетки пучки нитей актина. Питательные вещества проходят в клетку через мембрану микроворсинок — всасываются.':
      'Moddalarni soʻradigan hujayralar (masalan, ichak hujayralari) minglab mikrovorsinkalar — choʻtkasimon hoshiya bilan qoplangan: uni hujayradan aktin iplari dastalari itarib chiqaradi. Oziq moddalar mikrovorsinkalar membranasi orqali hujayraga oʻtadi — soʻriladi.',
    'Сравнить с ресничкой': 'Kiprikcha bilan taqqoslash',
    'Внутри микроворсинки': 'Mikrovorsinka ichida',
    'Микроворсинка — вырост клетки, покрытый мембраной. Её каркас — пучок из 20–30 микрофиламентов (нитей актина), сшитых белками; внизу пучок уходит в терминальную сеть под мембраной. Вещества проходят через мембрану по белкам-переносчикам.':
      'Mikrovorsinka — membrana bilan qoplangan hujayra oʻsimtasi. Uning karkasi — oqsillar bilan tikilgan 20–30 ta mikrofilament (aktin ipi) dastasi; pastda dasta membrana ostidagi terminal toʻrga ketadi. Moddalar membrana orqali tashuvchi oqsillar boʻylab oʻtadi.',
    'Сравнить площадь': 'Yuzani taqqoslash',
    'Микроворсинка и ресничка': 'Mikrovorsinka va kiprikcha',
    'Справа в линзе — срез реснички в том же масштабе. Ресничка в два с половиной раза толще микроворсинки и в несколько раз длиннее. Внутри микроворсинки — пучок микрофиламентов, она не двигается. Внутри реснички — микротрубочки 9 × 2 + 2 с ручками белка динеина: благодаря им ресничка бьётся.':
      'Oʻngda linzada — xuddi shu masshtabda kiprikcha kesimi. Kiprikcha mikrovorsinkadan ikki yarim baravar qalin va bir necha baravar uzun. Mikrovorsinka ichida — mikrofilamentlar dastasi, u harakatlanmaydi. Kiprikcha ichida — dinein oqsili dastaklariga ega 9 × 2 + 2 mikronaychalar: ular tufayli kiprikcha tebranadi.',
    'Микроворсинки: каркас из микрофиламентов, увеличивают поверхность всасывания в десятки раз':
      'Mikrovorsinkalar: mikrofilamentlardan tuzilgan karkas, soʻrish yuzasini oʻnlab marta oshiradi',
    'Площадь поверхности': 'Yuza maydoni',
    'Мембрана, которая повторяет все микроворсинки, во много раз длиннее ровной под ними. Так микроворсинки увеличивают площадь поверхности клетки в десятки раз (у клеток кишечника — примерно в 20 раз), и питательных веществ всасывается больше.':
      'Barcha mikrovorsinkalarni takrorlaydigan membrana ularning ostidagi tekis membranadan koʻp marta uzunroq. Shu tarzda mikrovorsinkalar hujayra yuzasi maydonini oʻnlab marta (ichak hujayralarida — taxminan 20 marta) oshiradi va koʻproq oziq moddalar soʻriladi.',
    'Сократить': 'Qisqartirish',
    'Актин и миозин': 'Aktin va miozin',
    'В мышечной клетке тонкие нити актина (микрофиламенты) и толстые нити белка миозина лежат рядом и заходят друг между другом. Нити актина прикреплены к поперечным пластинкам, нить миозина — посередине, от неё к актину отходят головки.':
      'Mushak hujayrasida ingichka aktin iplari (mikrofilamentlar) va qalin miozin oqsili iplari yonma-yon yotadi va bir-birining orasiga kiradi. Aktin iplari koʻndalang plastinkalarga birikkan, miozin ipi — oʻrtada, undan aktin tomon boshchalar chiqadi.',
    'Миозин тянет актин': 'Miozin aktinni tortadi',
    'Головки миозина цепляются за актин, поворачиваются и тянут его к середине, потом отцепляются и цепляются снова — дальше по нити. На каждый такой «гребок» головка тратит одну молекулу АТФ. Нити не укорачиваются, а скользят друг вдоль друга — пластинки сближаются.':
      'Miozin boshchalari aktinga ilashadi, buriladi va uni oʻrtaga tortadi, soʻng uzilib ip boʻylab narida yana ilashadi. Har bir shunday «eshish» harakatiga boshcha bitta ATF molekulasini sarflaydi. Iplar qisqarmaydi, balki bir-biri boʻylab sirpanadi — plastinkalar yaqinlashadi.',
    'Мышечное сокращение: головки миозина тянут нити актина к середине — мышца укорачивается':
      'Mushak qisqarishi: miozin boshchalari aktin iplarini oʻrtaga tortadi — mushak qisqaradi',
    'Мышца сокращается': 'Mushak qisqaradi',
    'Таких участков в мышечной клетке тысячи подряд. Все они укорачиваются разом — клетка и вся мышца сокращаются. Запускает сокращение нервный импульс, энергию даёт АТФ. Головки отпускают актин — мышца расслабляется.':
      'Mushak hujayrasida bunday qismlar ketma-ket minglab joylashgan. Ularning barchasi birdan qisqaradi — hujayra va butun mushak qisqaradi. Qisqarishni nerv impulsi ishga tushiradi, energiyani ATF beradi. Boshchalar aktinni qoʻyib yuboradi — mushak boʻshashadi.',
    'Рассмотреть нити актина': 'Aktin iplarini koʻrish',
    'В клетке листа элодеи почти всё место занимает центральная вакуоль, а цитоплазма тонким слоем лежит у стенки. Цитоплазма течёт по кругу вокруг вакуоли и несёт хлоропласты — это циклоз.':
      'Elodeya bargi hujayrasida deyarli hamma joyni markaziy vakuol egallaydi, sitoplazma esa devor yonida yupqa qatlam boʻlib yotadi. Sitoplazma vakuol atrofida aylana boʻylab oqadi va xloroplastlarni olib yuradi — bu sikloz.',
    'Изменить вязкость': 'Qovushqoqlikni oʻzgartirish',
    'Вдоль клетки у стенки тянутся пучки микрофиламентов (актина). Белок миозин, связанный с органоидами и мембранами, шагает по ним и тратит АТФ — он тянет за собой цитоплазму, а с ней плывут хлоропласты.':
      'Hujayra boʻylab devor yonida mikrofilamentlar (aktin) dastalari choʻzilgan. Organoidlar va membranalar bilan bogʻlangan miozin oqsili ular boʻylab qadam tashlaydi va ATF sarflaydi — u oʻzi bilan sitoplazmani tortadi, u bilan birga xloroplastlar suzadi.',
    'Циклоз и вязкость: по нитям актина миозин тянет цитоплазму, сеть актина делает её вязкой или жидкой':
      'Sikloz va qovushqoqlik: aktin iplari boʻylab miozin sitoplazmani tortadi, aktin toʻri esa uni qovushqoq yoki suyuq qiladi',
    'Передвиньте ползунок. Когда нити актина сшиваются в густую сеть, цитоплазма становится вязкой, как желе (гель), и движение замирает. Сеть разбирается — цитоплазма снова жидкая (золь) и течёт. Так микрофиламенты меняют вязкость цитоплазмы.':
      'Suragichni siljiting. Aktin iplari zich toʻrga tikilganda, sitoplazma jele kabi qovushqoq (gel) boʻlib qoladi va harakat toʻxtaydi. Toʻr ajralganda — sitoplazma yana suyuq (zol) boʻladi va oqadi. Mikrofilamentlar sitoplazma qovushqoqligini shunday oʻzgartiradi.',
    'Полые трубки из тубулина': 'Tubulindan kovak naychalar',
    'Самые толстые нити цитоскелета (около 25 нм) — полые трубки из белка тубулина. Они расходятся от клеточного центра к краям клетки. Выберите функцию внизу.':
      'Sitoskeletning eng qalin iplari (taxminan 25 nm) — tubulin oqsilidan iborat kovak naychalar. Ular hujayra markazidan hujayra chetlariga tarqaladi. Pastdan vazifani tanlang.',
    'Прочные белковые канаты': 'Mustahkam oqsil arqonlar',
    'Нити толщиной около 10 нм, свитые из белковых волокон, как канат. Тянутся от ядра к контактам с соседними клетками (десмосомам) и выстилают ядро изнутри.':
      'Qalinligi taxminan 10 nm boʻlgan, oqsil tolalaridan arqon kabi eshilgan iplar. Yadrodan qoʻshni hujayralar bilan kontaktlargacha (desmosomalargacha) choʻziladi va yadroni ichkaridan qoplaydi.',
    'Тонкие нити из актина': 'Aktindan ingichka iplar',
    'Самые тонкие нити (около 7 нм) из белка актина. Под мембраной они образуют густую сеть, их пучки тянутся через клетку.':
      'Aktin oqsilidan iborat eng ingichka iplar (taxminan 7 nm). Membrana ostida ular zich toʻr hosil qiladi, dastalari esa hujayra boʻylab choʻziladi.',
    'Аксонема': 'Aksonema',
    'Базальное тельце жгутика': 'Xivchinning bazal tanachasi',
    'У основания жгутика — базальное тельце: 9 триплетов, в центре пусто — 9 × 3 + 0, как у центриоли и у реснички.':
      'Xivchin asosida — bazal tanacha: 9 ta triplet, markazda boʻsh — 9 × 3 + 0, xuddi sentriola va kiprikchadagidek.',
    'Аксонема жгутика': 'Xivchin aksonemasi',
    'Дальше в жгутике — аксонема: 9 пар микротрубочек по кругу и 2 одиночные в центре — 9 × 2 + 2, как у реснички.':
      'Keyinroq xivchinda — aksonema: aylana boʻylab 9 juft mikronaycha va markazda 2 ta yakka — 9 × 2 + 2, xuddi kiprikchadagidek.',
    '«Моторные белки»': '«Motor oqsillar»',
    '9 × 3 + 0 — как у центриоли': '9 × 3 + 0 — sentrioladagidek',
    'Срез жгутика': 'Xivchin kesimi',
    '9 × 2 + 2 — как у реснички': '9 × 2 + 2 — kiprikchadagidek',
    'Кинезин шагает': 'Kinezin qadam tashlaydi',
    'к плюс-концу →': 'plyus-uch tomon →',
    'Динеин шагает': 'Dinein qadam tashlaydi',
    '← к минус-концу': '← minus-uch tomon',
    'Срез микроворсинки': 'Mikrovorsinka kesimi',
    'пучок нитей актина': 'aktin iplari dastasi',
    'Срезы в одном масштабе': 'Kesimlar bitta masshtabda',
    'актин · 9 × 2 + 2': 'aktin · 9 × 2 + 2',
    'Миозин шагает по актину': 'Miozin aktin boʻylab qadam tashlaydi',
    'и тянет органоиды →': 'va organoidlarni tortadi →',
    'К концам нитей присоединяются молекулы': 'Iplar uchlariga molekulalar birikadi',
    'нити удлиняются и толкают мембрану': 'iplar uzayadi va membranani itaradi',
    'канаты держатся за пластинку': 'arqonlar plastinkani ushlab turadi',
    'Ламина — вид изнутри ядра': 'Lamina — yadroning ichki koʻrinishi',
    'сеть из белков ламинов': 'lamin oqsillaridan toʻr',
    'Появится на следующем этапе': 'Keyingi bosqichda paydo boʻladi',
    'под прямым углом': 'toʻgʻri burchak ostida',
    'центросфера': 'sentrosfera',
    'реснички': 'kiprikchalar',
    'слизь с пылью и бактериями': 'chang va bakteriyali shilimshiq',
    'аксонема': 'aksonema',
    'базальное тельце': 'bazal tanacha',
    'дуплет': 'duplet',
    'центральная пара': 'markaziy juftlik',
    'жгутик': 'xivchin',
    'головка': 'boshcha',
    'минус-конец': 'minus-uch',
    'плюс-конец': 'plyus-uch',
    'нити веретена': 'urchuq iplari',
    'экватор': 'ekvator',
    'хроматиды': 'xromatidalar',
    'ламина': 'lamina',
    'Это микрофиламенты, а не микротрубочки!': 'Bular mikronaychalar emas, mikrofilamentlar!',
    'Это микрофиламенты,': 'Bular mikrofilamentlar,',
    'а не микротрубочки!': 'mikronaychalar emas!',
    'сократительное кольцо': 'qisqaruvchi halqa',
    'отростки': 'oʻsimtalar',
    'микроворсинки': 'mikrovorsinkalar',
    'питательные вещества': 'oziq moddalar',
    'пучок актина': 'aktin dastasi',
    'терминальная сеть': 'terminal toʻr',
    'нить актина': 'aktin ipi',
    'микроворсинка': 'mikrovorsinka',
    'ресничка': 'kiprikcha',
    'десмосомы': 'desmosomalar',
    'пластинка': 'plastinka',
    'белки сцепления': 'bogʻlovchi oqsillar',
    'волос': 'soch',
    'корень волоса': 'soch ildizi',
    'кожа': 'teri',
    'сосочек': 'soʻrgʻich',
    'живые клетки': 'tirik hujayralar',
    'кератин': 'keratin',
    'стержень волоса': 'soch poyasi',
    'роговой слой кожи': 'terining muguz qavati',
    'ногтевая пластинка': 'tirnoq plastinkasi',
    'корень ногтя': 'tirnoq ildizi',
    'ногтевое ложе': 'tirnoq oʻrni',
    'пузырьки оболочки': 'qobiq pufakchalari',
    'головки миозина': 'miozin boshchalari',
    'головка миозина': 'miozin boshchasi',
    'нити актина': 'aktin iplari',
    'пучки актина': 'aktin dastalari',
    'сеть актина': 'aktin toʻri',
    'фазы митоза': 'mitoz fazalari',
    'ползунок вязкости': 'qovushqoqlik suragichi',
    'передвиньте ползунок →': 'suragichni siljiting →',
    'золь — жидкая': 'zol — suyuq',
    'густеет…': 'quyuqlashmoqda…',
    'гель — вязкая': 'gel — qovushqoq',
    'Вернуться к клетке': 'Hujayraga qaytish',
    'ядерная оболочка': 'yadro qobigʻi'
  };

  var REGEX = [
    [/^(.+?)\s+—\s+в работе$/, function (_, x) {
      return window.EDUSAT_SIM_LANG.translateText(x) + ' — ishlamoqda';
    }],
    [/^(.+?)\s+—\s+отдельная сцена$/, function (_, x) {
      return window.EDUSAT_SIM_LANG.translateText(x) + ' — alohida sahna';
    }],
    [/^(.+?)\s+—\s+появится на следующем этапе$/, function (_, x) {
      return window.EDUSAT_SIM_LANG.translateText(x) + ' — keyingi bosqichda paydo boʻladi';
    }]
  ];

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
