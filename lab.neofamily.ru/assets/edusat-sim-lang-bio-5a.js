/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 5A
   Covers: chromosomes, cell-division, chromosome-set.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  function tr(s) {
    return window.EDUSAT_SIM_LANG.translateText(s);
  }

  var DICT = {
    // ── Chromosomes (chromosomes) DOM & UI ─────────────────────────────────
    'Значок: в клетке пара гомологичных хромосом — розовая от мамы и синяя от папы':
      'Belgisi: hujayrada gomologik xromosomalar jufti — onadan pushti va otadan koʻk',
    'Учебная сцена: хромосомы в клетках тела и в гаметах':
      'Oʻquv sahnasi: tana hujayralarida va gametalarda xromosomalar',
    'Главы': 'Boblar',
    'Тело человека, клетки, ядро, хромосомы: пары гомологов, сестринские хроматиды, деление клетки, гаметы и зигота':
      'Odam tanasi, hujayralar, yadro, xromosomalar: gomolog juftlar, qardosh xromatida, hujayra boʻlinishi, gametalar va zigota',
    'Пересобрать ещё раз: новый случайный выбор в каждой паре':
      'Yana qayta yigʻish: har bir juftda yangi tasodifiy tanlov',
    'Время в жизни клетки: после деления — перед делением':
      'Hujayra hayotidagi vaqt: boʻlinishdan keyin — boʻlinishdan oldin',
    'Сперматозоид: проведите его к яйцеклетке':
      'Spermatozoid: uni tuxum hujayra tomon olib boring',
    '← Назад': '← Orqaga',
    '←<span class="tx"> Назад</span>': '←<span class="tx"> Orqaga</span>',
    'Выберите, <b>что произойдёт дальше</b>, и посмотрите, как это бывает с хромосомами. Ошиблись — выберите другой.':
      '<b>Keyin nima sodir boʻlishini</b> tanlang va xromosomalar bilan bu qanday kechishini koʻring. Xato qilsangiz — boshqasini tanlang.',

    // ── Chromosomes: Controls, Chapters, Diagram Labels ────────────────────
    'от мамы': 'onadan',
    'от папы': 'otadan',
    'нейрон (мозг)': 'neyron (miya)',
    'клетка кожи': 'teri hujayrasi',
    'клетка кишечника': 'ichak hujayrasi',
    'лейкоцит (кровь)': 'leykotsit (qon)',
    'мальчик': 'oʻgʻil bola',
    'девочка': 'qiz bola',
    'Набор клетки тела: 46 хромосом — 23 пары':
      'Tana hujayrasi toʻplami: 46 ta xromosoma — 23 juft',
    '46 хромосом — 23 пары': '46 ta xromosoma — 23 juft',
    '46 хромосом': '46 ta xromosoma',
    'после деления': 'boʻlinishdan keyin',
    'перед делением': 'boʻlinishdan oldin',
    'гомологичные хромосомы': 'gomologik xromosomalar',
    'от мамы и от папы: A и a': 'onadan va otadan: A va a',
    'копии: A и A': 'nusxalar: A va A',
    'Где хромосомы': 'Xromosomalar qayerda',
    '23 пары': '23 juft',
    'Гомологи': 'Gomologlar',
    'Хроматиды': 'Xromatidalar',
    'Плоидность': 'Ploidlik',
    'Нерасхождение': 'Ajralmaslik',
    'Заглянуть в клетки': 'Hujayralarga qarash',
    'Приблизить ядро': 'Yadroni yaqinlashtirish',
    'Полный набор — 46 хромосом — лежит в ядре каждой клетки тела':
      'Toʻliq toʻplam — 46 ta xromosoma — tananing har bir hujayrasi yadrosida yotadi',
    'Разложить по парам': 'Juftlarga ajratish',
    'Аутосомы и половые хромосомы': 'Autosomalar va jinsiy xromosomalar',
    'Где ещё половые хромосомы?': 'Jinsiy xromosomalar yana qayerda?',
    'Половые хромосомы (XX или XY) — в каждой клетке тела, а не только в половых':
      'Jinsiy xromosomalar (XX yoki XY) — faqat jinsiy hujayralarda emas, tananing har bir hujayrasida bor',
    'Рассмотреть одну пару': 'Bitta juftni koʻrib chiqish',
    'Сравнить гены': 'Genlarni solishtirish',
    'Гомологи: одна хромосома от мамы, другая от папы — гены те же, аллели могут различаться':
      'Gomologlar: bitta xromosoma onadan, ikkinchisi otadan — genlar bir xil, allellar farqlanishi mumkin',
    'Что внутри хромосомы?': 'Xromosoma ichida nima bor?',
    'Удвоить ДНК': 'DNK ni ikkilantirish',
    'Сёстры или гомологи?': 'Qardoshlarmi yoki gomologlarmi?',
    'Сестринские хроматиды — копии одной молекулы ДНК, гомологи — хромосомы от мамы и от папы':
      'Qardosh xromatidalar — bitta DNK molekulasining nusxalari, gomologlar — onadan va otadan oʻtgan xromosomalar',
    'Тот же набор?': 'Oʻsha toʻplammi?',
    'Тот же набор: после деления — 46 однохроматидных, перед делением — 46 двухроматидных':
      'Oʻsha toʻplam: boʻlinishdan keyin — 46 ta bir xromatidalik, boʻlinishdan oldin — 46 ta ikki xromatidalik',
    'Почему на рисунках 4 хромосомы?': 'Nega rasmlarda 4 ta xromosoma?',
    'n и 2n': 'n va 2n',
    'n — по одной хромосоме каждого вида, 2n — по две (пары гомологов)':
      'n — har bir turdagi xromosomadan bittadan, 2n — ikkitadan (gomolog juftlar)',
    'Поделить клетку': 'Hujayrani boʻlish',
    'Митоз: сестринские хроматиды расходятся — у новых клеток тот же набор 2n':
      'Mitoz: qardosh xromatidalar ajraladi — yangi hujayralarda oʻsha 2n toʻplam boʻladi',
    'Поделить ещё раз': 'Yana boʻlish',
    'И ещё раз': 'Va yana bir bor',
    '8 клеток — у каждой тот же набор хромосом 2n, что у исходной клетки':
      '8 ta hujayra — har birida boshlangʻich hujayranikidek 2n xromosoma toʻplami',
    'Зачем гаметам набор n?': 'Gametalarga n toʻplam nima uchun kerak?',
    'Попробовать оплодотворить': 'Urugʻlantirib koʻrish',
    'А в следующем поколении?': 'Keyingi avlodda-chi?',
    'Значит, гаметам нужен набор вдвое меньше — n: тогда n + n = 2n':
      'Demak, gametalarga ikki baravar kichik toʻplam — n kerak: shunda n + n = 2n boʻladi',
    'Мейоз: из клетки 2n — клетки n, в каждой по одной хромосоме из каждой пары':
      'Meyoz: 2n hujayradan — n hujayralar, har birida har bir juftdan bittadan xromosoma',
    'Мейоз на кариотипе': 'Kariotipda meyoz',
    'Разделить пары': 'Juftlarni ajratish',
    'В гамете 23 хромосомы — по одной из каждой пары: и мамины, и папины':
      'Gametada 23 ta xromosoma — har bir juftdan bittadan: onaniki ham, otaniki ham',
    'Наборы гамет': 'Gameta toʻplamlari',
    'Разложить набор зиготы': 'Zigota toʻplamini yoyib koʻrish',
    'Зигота делится': 'Zigota boʻlinadi',
    'Из зиготы — всё тело': 'Zigotadan — butun tana',
    'Гаметы n + n → зигота 2n → митозом все клетки тела получают 2n = 46':
      'Gametalar n + n → zigota 2n → mitoz bilan barcha tana hujayralari 2n = 46 oladi',
    'Если хромосомы не разойдутся?': 'Agar xromosomalar ajralmasa-chi?',
    'Нерасхождение хромосом в мейозе → гаметы с лишней (n + 1) или без одной (n − 1) хромосомы':
      'Meyozda xromosomalarning ajralmasligi → ortiqcha (n + 1) yoki bitta kam (n − 1) xromosomali gametalar',
    'Нерасхождение на кариотипе': 'Kariotipda ajralmaslik',
    'Разделить': 'Ajratish',
    'У человека: гамета с 24 хромосомами (две 21-е) или с 22 (без 21-й)':
      'Odamda: 24 xromosomali gameta (ikkita 21-) yoki 22 xromosomali (21-siz)',
    'Ребёнок с лишней хромосомой': 'Ortiqcha xromosomali bola',
    'Кариотип ребёнка': 'Bolaning kariotipi',
    'Ребёнок без одной хромосомы': 'Bitta xromosomasiz bola',

    // ── Chromosomes: Chapter & Step Narrations ─────────────────────────────
    'У человека 46 хромосом. Где они?': 'Odamda 46 ta xromosoma bor. Ular qayerda?',
    'Не так, что одни хромосомы — в мозге, а другие — в коже. В теле около 30 триллионов клеток, и полный набор из <b>46 хромосом</b> лежит в ядре каждой из них.':
      'Baʼzi xromosomalar miyada, boshqalari terida joylashgan emas. Tanada qariyb 30 trillion hujayra bor va <b>46 ta xromosomadan</b> iborat toʻliq toʻplam ularning har birining yadrosida yotadi.',
    'Клетки разных органов': 'Turli organlar hujayralari',
    'Нейрон, клетка кожи, клетка кишечника, лейкоцит — очень разные клетки тела (<b>соматические</b>), но в ядре у каждой один и тот же набор — <b>46 хромосом</b>. Пока клетка не делится, хромосомы раскручены в тонкие нити — <b>хроматин</b>. У зрелых эритроцитов ядра нет, и хромосом в них нет.':
      'Neyron, teri hujayrasi, ichak hujayrasi, leykotsit — juda har xil tana hujayralari (<b>somatik</b>), ammo har birining yadrosida aynan bir xil toʻplam — <b>46 ta xromosoma</b> bor. Hujayra boʻlinmayotganda xromosomalar yupqa iplar — <b>xromatin</b> holida yoyilgan boʻladi. Yetuk eritrotsitlarda yadro yoʻq, ularda xromosoma ham yoʻq.',
    '46 хромосом в ядре': 'Yadroda 46 ta xromosoma',
    'Хромосома — молекула ДНК вместе с белками. В неделящейся клетке хромосомы раскручены — это <b>хроматин</b>, у каждой хромосомы своя область ядра; по отдельности их в микроскоп не видно. Упаковываются (спирализуются) хромосомы перед делением, когда ДНК уже удвоена, — тогда они двухроматидные (глава «Хроматиды»). Здесь хроматин упакован в однохроматидные хромосомы — чтобы их посчитать.':
      'Xromosoma — oqsillar bilan birga DNK molekulasi. Boʻlinmayotgan hujayrada xromosomalar yoyilgan — bu <b>xromatin</b>, har bir xromosomaning yadroda oʻz sohasi bor; mikroskopda ularni alohida koʻrib boʻlmaydi. Xromosomalar boʻlinishdan oldin, DNK allaqachon ikkilangan paytda zichlanadi (spirallashadi) — shunda ular ikki xromatidalik boʻladi («Xromatidalar» bobi). Bu yerda sanash uchun xromatin bir xromatidalik xromosomalarga oʻralgan.',
    'Кариотип': 'Kariotip',
    'Разложим хромосомы по размеру и форме: они складываются в <b>23 пары</b>. В каждой паре одна хромосома — от мамы, другая — от папы. Набор хромосом клеток тела, характерный для вида, — <b>кариотип</b>.':
      'Xromosomalarni oʻlchami va shakli boʻyicha teramiz: ular <b>23 juft</b>ga yigʻiladi. Har bir juftda bitta xromosoma — onadan, ikkinchisi — otadan. Turga xos boʻlgan tana hujayralarining xromosoma toʻplami — <b>kariotip</b>.',
    '22 пары — <b>аутосомы</b>, у мужчин и женщин они одинаковые. 23-я пара — <b>половые хромосомы</b>: у женщины XX, у мужчины XY. X-хромосома крупная, Y — маленькая. Этот набор — из клетки кожи мужчины.':
      '22 juft — <b>autosomalar</b>, erkak va ayollarda ular bir xil. 23-juft — <b>jinsiy xromosomalar</b>: ayolda XX, erkakda XY. X-xromosoma yirik, Y — kichik. Bu toʻplam — erkak kishining teri hujayrasidan.',
    'Половые хромосомы — в каждой клетке': 'Jinsiy xromosomalar — har bir hujayrada',
    'Частая ошибка: «половые хромосомы — только в половых клетках, а аутосомы — только в клетках тела». Нет: в каждой клетке тела есть и 44 аутосомы, и 2 половые хромосомы — XX или XY.':
      'Koʻp uchraydigan xato: «jinsiy xromosomalar — faqat jinsiy hujayralarda, autosomalar esa — faqat tana hujayralarida». Yoʻq: tananing har bir hujayrasida 44 ta autosoma ham, 2 ta jinsiy xromosoma — XX yoki XY ham bor.',
    'Пара гомологичных хромосом': 'Gomologik xromosomalar jufti',
    'Гомологичные хромосомы — пара: одна пришла от мамы с яйцеклеткой, другая — от папы со сперматозоидом. Длина и форма у них одинаковые, центромера — на одном и том же месте.':
      'Gomologik xromosomalar — juftlik: biri onadan tuxum hujayra bilan, ikkinchisi otadan spermatozoid bilan kelgan. Ularning uzunligi va shakli bir xil, sentromerasi esa bir xil joyda.',
    'Те же гены, разные аллели': 'Oʻsha genlar, har xil allellar',
    'В гомологах одни и те же гены лежат в одних и тех же местах — <b>локусах</b>. Но варианты гена — <b>аллели</b> — могут различаться (A и a): например, от мамы — голубые глаза, от папы — карие. Так у нас есть вклад и мамы, и папы.':
      'Gomologlarda aynan bir xil genlar aynan bir xil joylarda — <b>lokuslarda</b> yotadi. Ammo gen variantlari — <b>allellar</b> — farqlanishi mumkin (A va a): masalan, onadan — koʻk koʻzlar, otadan — qoʻngʻir koʻzlar. Shunday qilib bizda onaning ham, otaning ham hissasi bor.',
    'Хроматида — это <b>одна</b> очень длинная молекула ДНК, плотно уложенная с белками-гистонами: ДНК → нуклеосомы → фибрилла → хроматида. Однохроматидная хромосома — одна молекула ДНК.':
      'Xromatida — bu giston oqsillari bilan zich joylashtirilgan <b>bitta</b> juda uzun DNK molekulasi: DNK → nukleosomalar → fibrilla → xromatida. Bir xromatidalik xromosoma — bitta DNK molekulasi.',
    'Перед делением ДНК удваивается (S-период интерфазы). Хромосома становится двухроматидной: две <b>сестринские хроматиды</b> — две одинаковые молекулы ДНК, соединённые в центромере. Хромосом столько же, молекул ДНК — вдвое больше.':
      'Boʻlinishdan oldin DNK ikkilanadi (interfazaning S-davri). Xromosoma ikki xromatidalik boʻladi: ikkita <b>qardosh xromatida</b> — sentromerada birikkan ikkita bir xil DNK molekulasi. Xromosomalar soni oʻsha-oʻsha, DNK molekulalari esa ikki baravar koʻp.',
    'Сестринские хроматиды и гомологи': 'Qardosh xromatidalar va gomologlar',
    '<b>Сестринские хроматиды</b> — копии одной молекулы ДНК: все аллели одинаковые (A и A); расходятся в митозе и в мейозе II. <b>Гомологи</b> — хромосомы от мамы и от папы (A и a); расходятся в мейозе I.':
      '<b>Qardosh xromatidalar</b> — bitta DNK molekulasining nusxalari: barcha allellar bir xil (A va A); mitozda va meyoz II da ajraladi. <b>Gomologlar</b> — onadan va otadan oʻtgan xromosomalar (A va a); meyoz I da ajraladi.',
    'Один набор в разное время': 'Turli vaqtda bitta toʻplam',
    'После деления каждая хромосома — одна хроматида, одна молекула ДНК: 46 хромосом и 46 молекул ДНК. Перед делением ДНК удваивается: хромосом по-прежнему 46, но каждая — из двух сестринских хроматид, и молекул ДНК уже 92. Рисунки с однохроматидными и с двухроматидными хромосомами показывают <b>один и тот же набор</b> — просто в разное время жизни клетки.':
      'Boʻlinishdan keyin har bir xromosoma — bitta xromatida, bitta DNK molekulasi: 46 ta xromosoma va 46 ta DNK molekulasi. Boʻlinishdan oldin DNK ikkilanadi: xromosomalar hamon 46 ta, lekin har biri ikkita qardosh xromatidadan iborat va DNK molekulalari soni endi 92 ta. Bir xromatidalik va ikki xromatidalik xromosomalar tasvirlangan rasmlar <b>aynan bir xil toʻplamni</b> koʻrsatadi — shunchaki hujayra hayotining turli vaqtlarida.',
    'Почему на рисунках 4 хромосомы': 'Nega rasmlarda 4 ta xromosoma',
    'Нарисовать 46 хромосом трудно, а все 23 пары при делении ведут себя одинаково. Поэтому на рисунках оставляют 1, 2 или 3 пары — модель: 2n = 2, 2n = 4 или 2n = 6. Разницы нет: деление идёт так же. В этой симуляции модель — 2n = 4, две пары гомологов. У человека 2n = 46, у дрозофилы 2n = 8.':
      '46 ta xromosomani chizish qiyin, barcha 23 juft esa boʻlinishda bir xilda tutadi. Shuning uchun rasmlarda 1, 2 yoki 3 juft qoldiriladi — model: 2n = 2, 2n = 4 yoki 2n = 6. Farqi yoʻq: boʻlinish xuddi shunday ketadi. Ushbu simulyatsiyada model — 2n = 4, ikki juft gomolog. Odamda 2n = 46, drozofilada 2n = 8.',
    'Гаплоидный и диплоидный набор': 'Gaploid va diploid toʻplam',
    '<b>Плоидность</b> — сколько хромосом каждого вида в клетке. По одной — гаплоидный набор (n), у гамет. По две — диплоидный (2n), у клеток тела. В форме X — одна хромосома из двух хроматид: 2n остаётся 2n, ДНК (c) — вдвое больше.':
      '<b>Ploidlik</b> — hujayrada har bir turdagi xromosomalardan nechtadan borligi. Bittadan — gaploid toʻplam (n), gametalarda. Ikkitadan — diploid (2n), tana hujayralarida. X shaklida — ikki xromatidali bitta xromosoma: 2n oʻzgarishsiz 2n qoladi, DNK (c) esa ikki baravar koʻp.',
    'Как получается такой же набор': 'Qanday qilib oʻsha toʻplam hosil boʻladi',
    'Клетки тела делятся митозом. Каждая из двух новых клеток должна получить <b>точно такой же набор</b>, как у материнской: 2n, те же самые хромосомы. Рассмотри исходную клетку: две пары гомологов, каждая хромосома — из одной хроматиды (2n2c).':
      'Tana hujayralari mitoz bilan boʻlinadi. Ikkita yangi hujayraning har biri ona hujayraniki bilan <b>aynan bir xil toʻplamni</b> olishi kerak: 2n, oʻsha xromosomalarning oʻzini. Boshlangʻich hujayrani koʻrib chiqing: ikki juft gomolog, har bir xromosoma bitta xromatidani tashkil etadi (2n2c).',
    'Перед делением каждая хромосома удваивается — становится двухроматидной. В митозе к полюсам расходятся <b>сестринские хроматиды</b>: каждая новая клетка получает по одной копии каждой хромосомы — тот же набор, что был у материнской: 2n → 2n. Так из зиготы получаются все клетки тела. Фазы митоза подробно — в симуляции <a href="https://lab.neofamily.ru/cell-division/" target="_blank" rel="noopener">«Деление клетки»</a>.':
      'Boʻlinishdan oldin har bir xromosoma ikkilanadi — ikki xromatidalik boʻladi. Mitozda qutblarga <b>qardosh xromatidalar</b> ajraladi: har bir yangi hujayra har bir xromosomadan bittadan nusxa oladi — ona hujayradagi oʻsha toʻplam: 2n → 2n. Shunday qilib zigotadan tananing barcha hujayralari hosil boʻladi. Mitoz fazalari batafsil — <a href="https://lab.neofamily.ru/cell-division/" target="_blank" rel="noopener">«Hujayra boʻlinishi»</a> simulyatsiyasida.',
    'Ещё деление: 4 клетки': 'Yana boʻlinish: 4 ta hujayra',
    'Каждая из двух клеток снова удваивает ДНК и делится митозом: сестринские хроматиды расходятся. Получается 4 клетки — и у каждой тот же набор, что был у исходной.':
      'Ikkita hujayraning har biri yana DNK ni ikkilantiradi va mitoz bilan boʻlinadi: qardosh xromatidalar ajraladi. 4 ta hujayra hosil boʻladi — va har birida boshlangʻich hujayradagidek oʻsha toʻplam.',
    'И ещё раз: 8 клеток': 'Va yana bir bor: 8 ta hujayra',
    'После третьего деления — 8 клеток, у каждой тот же набор 2n, что у исходной клетки. Так клетки тела делятся снова и снова, и набор хромосом не меняется: перед каждым делением ДНК удваивается, а в каждую новую клетку уходит по одной копии каждой хромосомы.':
      'Uchinchi boʻlinishdan keyin — 8 ta hujayra, har birida boshlangʻich hujayranikidek 2n toʻplam. Shu tariqa tana hujayralari qayta-qayta boʻlinadi va xromosomalar toʻplami oʻzgarmaydi: har bir boʻlinishdan oldin DNK ikkilanadi, har bir yangi hujayraga esa har bir xromosomadan bittadan nusxa oʻtadi.',
    'Мейоз — два деления подряд, а ДНК удваивается один раз, перед первым. В первом делении расходятся <b>гомологичные хромосомы</b>: из каждой пары в клетку попадает одна — мамина или папина, случайно (показан один вариант). Во втором делении расходятся сестринские хроматиды. Итог — 4 гаплоидные клетки (n). Фазы мейоза и кроссинговер — в симуляции <a href="https://lab.neofamily.ru/cell-division/#meyoz" target="_blank" rel="noopener">«Деление клетки»</a>.':
      'Meyoz — ketma-ket ikkita boʻlinish, DNK esa faqat bir marta, birinchisidan oldin ikkilanadi. Birinchi boʻlinishda <b>gomologik xromosomalar</b> ajraladi: har bir juftdan hujayraga bittasi — onaniki yoki otaniki tasodifiy tushadi (bitta variant koʻrsatilgan). Ikkinchi boʻlinishda qardosh xromatidalar ajraladi. Natija — 4 ta gaploid hujayra (n). Meyoz fazalari va krossingover — <a href="https://lab.neofamily.ru/cell-division/#meyoz" target="_blank" rel="noopener">«Hujayra boʻlinishi»</a> simulyatsiyasida.',
    'Клетка, из которой образуются гаметы': 'Gametalar hosil boʻladigan hujayra',
    'Это клетка человека: 23 пары хромосом, в каждой паре одна хромосома — от его мамы (розовая), другая — от его папы (синяя). Посмотрим, как в мейозе из 46 хромосом в гамету попадает 23.':
      'Bu odam hujayrasi: 23 juft xromosoma, har bir juftda bitta xromosoma — uning onasidan (pushti), ikkinchisi — otasidan (koʻk). Meyozda 46 ta xromosomadan gametaga qanday qilib 23 tasi tushishini koʻraylik.',
    'В клетке, из которой образуются гаметы, 23 пары хромосом: в каждой одна — от мамы этого человека, другая — от папы. В мейозе из каждой пары в гамету попадает <b>одна</b> хромосома — поэтому в гамете 23. Какая из двух — решается в каждой паре заново и случайно, поэтому в одной гамете и мамины, и папины хромосомы, а у разных гамет наборы разные.':
      'Gametalar hosil boʻladigan hujayrada 23 juft xromosoma bor: har birida biri — shu odamning onasidan, ikkinchisi — otasidan. Meyozda har bir juftdan gametaga <b>bitta</b> xromosoma tushadi — shuning uchun gametada 23 ta. Ikkalasidan qaysi biri tushishi har bir juftda yangidan va tasodifiy hal boʻladi, shuning uchun bitta gametada onaning ham, otaning ham xromosomalari boʻladi, turli gametalarning toʻplamlari esa har xil.',
    'Если бы гаметы были 2n': 'Agar gametalar 2n boʻlganida edi',
    'Представим, что гаметы — как клетки тела: в яйцеклетке 46 хромосом (в лупе — по видам, по две каждого вида) и в сперматозоиде 46. Что будет, если такие гаметы сольются? Это мысленный опыт: на самом деле так не бывает.':
      'Tasavvur qilaylik, gametalar tana hujayralari kabi: tuxum hujayrada 46 ta xromosoma (lupada — turlar boʻyicha, har bir turdan ikkitadan) va spermatozoidda 46 ta. Bunday gametalar qoʻshilsa nima boʻladi? Bu fikriy tajriba: aslida bunday boʻlmaydi.',
    'Сперматозоид с 46 хромосомами входит в яйцеклетку с 46: в ядре зиготы 46 + 46 = 92 хромосомы, по четыре каждого вида, — вдвое больше нормы. На самом деле так не бывает: это мысленный опыт.':
      '46 xromosomali spermatozoid 46 xromosomali tuxum hujayraga kiradi: zigota yadrosida 46 + 46 = 92 ta xromosoma, har bir turdan toʻrttadan — meʼyordan ikki baravar koʻp. Aslida bunday boʻlmaydi: bu fikriy tajriba.',
    'Набор рос бы с каждым поколением': 'Toʻplam har avlodda ortib borardi',
    'Ребёнок с 92 хромосомами передал бы своим детям гаметы по 92 — у внуков стало бы 184, дальше 368… Чтобы число хромосом сохранялось из поколения в поколение, в гаметах должно быть вдвое меньше хромосом — гаплоидный набор, n = 23. Такие клетки получаются в <b>мейозе</b>.':
      '92 xromosomali bola oʻz farzandlariga 92 tadan xromosomali gameta berardi — nevaralarda 184 ta, keyin 368 ta boʻlardi… Avloddan avlodga xromosomalar soni saqlanib qolishi uchun gametalarda xromosomalar ikki baravar kam — gaploid toʻplam, n = 23 boʻlishi kerak. Bunday hujayralar <b>meyozda</b> hosil boʻladi.',
    'Яйцеклетка (22 аутосомы + X) и сперматозоид (22 аутосомы + X или Y) — гаплоидные: n = 23. Сперматозоид входит в яйцеклетку, ядра сближаются, и два гаплоидных набора объединяются: 23 + 23 = 46 — диплоидный набор зиготы (2n). Аутосомы есть и в гаметах, а половые хромосомы — и в зиготе.':
      'Tuxum hujayra (22 autosoma + X) va spermatozoid (22 autosoma + X yoki Y) — gaploid: n = 23. Spermatozoid tuxum hujayraga kiradi, yadrolar yaqinlashadi va ikkita gaploid toʻplam birlashadi: 23 + 23 = 46 — zigotaning diploid toʻplami (2n). Autosomalar gametalarda ham, jinsiy xromosomalar esa zigotada ham bor.',
    'В зиготе — два гаплоидных набора: 23 хромосомы из яйцеклетки (22 аутосомы + X) и 23 из сперматозоида (22 аутосомы + X или Y). Разложим их по видам: у каждой хромосомы мамы есть хромосома того же вида от папы.':
      'Zigotada ikkita gaploid toʻplam bor: tuxum hujayradan 23 ta xromosoma (22 autosoma + X) va spermatozoiddan 23 ta (22 autosoma + X yoki Y). Ularni turlarga ajratamiz: onaning har bir xromosomasi uchun otadan ham oʻsha turdagi xromosoma bor.',
    'В зиготе хромосомы снова парные: в каждой паре одна хромосома от мамы, другая от папы. 44 + XY — мальчик, 44 + XX — девочка: пол ребёнка зависит от того, какую половую хромосому — X или Y — принёс сперматозоид.':
      'Zigotada xromosomalar yana juft: har bir juftda bitta xromosoma onadan, ikkinchisi otadan. 44 + XY — oʻgʻil bola, 44 + XX — qiz bola: bolaning jinsi spermatozoid qaysi jinsiy xromosomani — X yoki Y ni olib kelganiga bogʻliq.',
    'Дробление зиготы': 'Zigotaning maydalanishi',
    'Зигота делится митозом. Перед каждым делением ДНК удваивается — хромосомы становятся двухроматидными, а при делении сестринские хроматиды расходятся в две новые клетки. Поэтому у каждой клетки зародыша — те же 46 хромосом, что были в зиготе: 23 от мамы и 23 от папы. Клетки делятся, а общий размер зародыша почти не растёт.':
      'Zigota mitoz bilan boʻlinadi. Har bir boʻlinishdan oldin DNK ikkilanadi — xromosomalar ikki xromatidalik boʻladi, boʻlinishda esa qardosh xromatidalar ikkita yangi hujayraga ajraladi. Shuning uchun murtakning har bir hujayrasida zigotadagi kabi 46 ta xromosoma boʻladi: 23 tasi onadan va 23 tasi otadan. Hujayralar boʻlinadi, ammo murtakning umumiy oʻlchami deyarli oʻsmaydi.',
    'Из зиготы — весь организм': 'Zigotadan — butun organizm',
    'Клетки делятся дальше: 16, 32… — так из одной зиготы получаются все клетки тела (около 30 триллионов). Каждая получает тот же набор, что был в зиготе: 46 хромосом (2n) — и аутосомы, и половые хромосомы.':
      'Hujayralar boʻlinishda davom etadi: 16, 32… — shu tariqa bitta zigotadan tananing barcha hujayralari (qariyb 30 trillion) hosil boʻladi. Har biri zigotadagi toʻplamning oʻzini oladi: 46 ta xromosoma (2n) — autosomalar ham, jinsiy xromosomalar ham.',
    'Ошибка в мейозе': 'Meyozdagi xato',
    'Иногда хромосомы в мейозе расходятся неправильно. Здесь в мейозе II обе сестринские хроматиды одной хромосомы ушли к одному полюсу. Из четырёх гамет две нормальные (n), у одной эта хромосома лишняя (<b>n + 1</b>), у другой её нет (<b>n − 1</b>). Если не разойдутся гомологи в мейозе I, нормальных гамет не будет вовсе.':
      'Baʼzan meyozda xromosomalar notoʻgʻri ajraladi. Bu yerda meyoz II da bitta xromosomaning ikkala qardosh xromatidasi bitta qutbga ketib qoldi. Toʻrtta gametadan ikkitasi normal (n), birida bu xromosoma ortiqcha (<b>n + 1</b>), boshqasida u yoʻq (<b>n − 1</b>). Agar meyoz I da gomologlar ajralmasa, umuman normal gameta boʻlmaydi.',
    'Клетка папы': 'Otaning hujayrasi',
    'Клетка папы перед мейозом: 46 хромосом, 23 пары. Все они синие — ребёнку достанутся «от папы». В норме каждая гамета получит по одной хромосоме каждого вида.':
      'Otaning meyozdan oldingi hujayrasi: 46 ta xromosoma, 23 juft. Ularning hammasi koʻk — bolaga «otadan» oʻtadi. Meʼyorda har bir gameta har bir turdagi xromosomadan bittadan oladi.',
    'Та же ошибка на всём наборе человека. В норме пары расходятся и каждая гамета получает по одной хромосоме каждого вида — 23. Если 21-я пара не разошлась, в одну гамету попадут обе 21-е (24 хромосомы), а в другую — ни одной (22). В модели выше не разошлись сестринские хроматиды в мейозе II — итог тот же: гаметы n + 1 и n − 1. Так же могут не разойтись и другие хромосомы, например половые.':
      'Odamning butun toʻplamidagi xuddi shu xato. Meʼyorda juftlar ajraladi va har bir gameta har bir turdagi xromosomadan bittadan — 23 ta oladi. Agar 21-juft ajralmasa, bitta gametaga ikkala 21-xromosoma (24 ta xromosoma), ikkinchisiga esa birortasi ham tushmaydi (22 ta). Yuqoridagi modelda meyoz II da qardosh xromatidalar ajralmadi — natija oʻsha: n + 1 va n − 1 gametalar. Boshqa xromosomalar, masalan, jinsiy xromosomalar ham xuddi shunday ajralmay qolishi mumkin.',
    'Лишняя хромосома': 'Ortiqcha xromosoma',
    'Сперматозоид n + 1 и нормальная яйцеклетка n дают зиготу 2n + 1: хромосом одного вида — три (<b>трисомия</b>). У человека это 47 хромосом. Три 21-е хромосомы — <b>синдром Дауна</b>; так же возникают 47, XXY (синдром Клайнфельтера) и 47, XXX.':
      'n + 1 spermatozoid va normal n tuxum hujayra 2n + 1 zigota beradi: bir turdagi xromosomalar uchta (<b>trisomiya</b>). Odamda bu 47 ta xromosoma. Uchta 21-xromosoma — <b>Daun sindromi</b>; xuddi shunday 47, XXY (Klaynfelter sindromi) va 47, XXX ham yuzaga keladi.',
    'Кариотип ребёнка: 47': 'Bolaning kariotipi: 47',
    'Сперматозоид с 24 хромосомами (две 21-е) и нормальная яйцеклетка (23) дают зиготу с 47 хромосомами: 21-х — три. Это <b>синдром Дауна</b>; такой набор — в каждой клетке тела ребёнка.':
      '24 xromosomali (ikkita 21-) spermatozoid va normal tuxum hujayra (23) 47 xromosomali zigota beradi: 21-xromosomadan uchta. Bu <b>Daun sindromi</b>; bunday toʻplam bolaning tanasidagi har bir hujayrada boʻladi.',
    'Недостающая хромосома': 'Yetishmayotgan xromosoma',
    'Сперматозоид n − 1 и яйцеклетка n дают зиготу 2n − 1: хромосома одного вида — одна (<b>моносомия</b>), у человека 45 хромосом. Без одной аутосомы зародыш не развивается; живут только с одной X-хромосомой — 45, X0, <b>синдром Шерешевского — Тёрнера</b>. Изменение числа хромосом — геномная мутация.':
      'n − 1 spermatozoid va n tuxum hujayra 2n − 1 zigota beradi: bir turdagi xromosoma bitta (<b>monosomiya</b>), odamda 45 ta xromosoma. Bitta autosomasiz murtak rivojlanmaydi; faqat bitta X-xromosoma bilan yashash mumkin — 45, X0, <b>Shereshevskiy — Terner sindromi</b>. Xromosomalar sonining oʻzgarishi — genom mutatsiyasi.',
    'Кариотип ребёнка: 45': 'Bolaning kariotipi: 45',
    'Если не разошлись половые хромосомы, бывает сперматозоид без X и Y (22 хромосомы). С нормальной яйцеклеткой (23) получается 45 хромосом с одной X — 45, X0, <b>синдром Шерешевского — Тёрнера</b>.':
      'Agar jinsiy xromosomalar ajralmagan boʻlsa, X va Y siz spermatozoid (22 xromosoma) boʻlishi mumkin. Normal tuxum hujayra (23) bilan bitta X li 45 ta xromosoma hosil boʻladi — 45, X0, <b>Shereshevskiy — Terner sindromi</b>.',

    // ── Chromosomes Canvas / SVG Labels ────────────────────────────────────
    'В неделящейся клетке хромосомы раскручены — это хроматин':
      'Boʻlinmayotgan hujayrada xromosomalar yoyilgan — bu xromatin',
    'Упакуем хроматин — станут видны хромосомы':
      'Xromatinni zichlaymiz — xromosomalar koʻrinadi',
    'Перед делением: 46 хромосом, каждая — из двух хроматид':
      'Boʻlinishdan oldin: 46 ta xromosoma, har biri ikkita xromatidani tashkil etadi',
    'После деления: те же 46 хромосом — по одной хроматиде':
      'Boʻlinishdan keyin: oʻsha 46 ta xromosoma — bittadan xromatida',
    'Удвоение ДНК: хромосом снова 46, а молекул ДНК — 92':
      'DNK ikkilanishi: xromosomalar yana 46 ta, DNK molekulalari esa — 92 ta',
    'Кариотип: 46 хромосом — 23 пары': 'Kariotip: 46 ta xromosoma — 23 juft',
    '1–22: аутосомы': '1–22: autosomalar',
    'половые хромосомы': 'jinsiy xromosomalar',
    'одинаковая длина': 'uzunligi bir xil',
    'центромера на том же месте': 'sentromera oʻsha joyda',
    'аллели: A и a —': 'allellar: A va a —',
    'варианты одного гена': 'bitta genning variantlari',
    'аллели: A и a — варианты одного гена': 'allellar: A va a — bitta genning variantlari',
    'гены — в тех же местах': 'genlar — oʻsha joylarda',
    '2 хроматиды = 2 одинаковые молекулы ДНК': '2 ta xromatida = 2 ta bir xil DNK molekulasi',
    'строка сверху': 'yuqoridan qator',
    '1 пара': '1 juft',
    '2 пары': '2 juft',
    '3 пары': '3 juft',
    '2n = 46 · у человека': '2n = 46 · odamda',
    'Все 23 пары делятся одинаково — поэтому на рисунках 1, 2 или 3 пары. Здесь — 2 пары: 2n = 4':
      'Barcha 23 juft bir xilda boʻlinadi — shuning uchun rasmlarda 1, 2 yoki 3 juft. Bu yerda — 2 juft: 2n = 4',
    '23 пары делятся одинаково: на рисунках — 1, 2 или 3 пары. Здесь — 2 пары: 2n = 4':
      '23 juft bir xilda boʻlinadi: rasmlarda — 1, 2 yoki 3 juft. Bu yerda — 2 juft: 2n = 4',
    '23 пары делятся одинаково: на рисунках — 1, 2 или 3 пары. Здесь — 2n = 4':
      '23 juft bir xilda boʻlinadi: rasmlarda — 1, 2 yoki 3 juft. Bu yerda — 2n = 4',
    'диплоидная': 'diploid',
    '2n2c — до удвоения ДНК': '2n2c — DNK ikkilanishidan oldin',
    'тоже диплоидная': 'ham diploid',
    '2n4c — после удвоения ДНК': '2n4c — DNK ikkilanishidan keyin',
    'гаплоидная (гамета)': 'gaploid (gameta)',
    'Как в каждой новой клетке получается такой же набор хромосом?':
      'Qanday qilib har bir yangi hujayrada xuddi shunday xromosoma toʻplami hosil boʻladi?',
    'Интерфаза: ДНК удваивается — каждая хромосома из двух хроматид':
      'Interfaza: DNK ikkilanadi — har bir xromosoma ikki xromatidani tashkil etadi',
    'Профаза: образуется веретено деления': 'Profaza: boʻlinish dukchasi hosil boʻladi',
    'Метафаза: хромосомы на экваторе': 'Metafaza: xromosomalar ekvatorda',
    'Анафаза: к полюсам расходятся сестринские хроматиды':
      'Anafaza: qutblarga qardosh xromatidalar ajraladi',
    'Телофаза: образуются две дочерние клетки':
      'Telofaza: ikkita qiz hujayra hosil boʻladi',
    'В каждой клетке — по одной копии каждой хромосомы: тот же набор 2n':
      'Har bir hujayrada — har bir xromosomadan bittadan nusxa: oʻsha 2n toʻplam',
    'Каждая клетка снова удваивает ДНК и делится — 4 клетки':
      'Har bir hujayra yana DNK ni ikkilantiradi va boʻlinadi — 4 ta hujayra',
    'И ещё раз — 8 клеток, и у каждой тот же набор, что у исходной':
      'Yana bir bor — 8 ta hujayra, har birida boshlangʻich hujayradagidek oʻsha toʻplam',
    'Мейоз. Сначала ДНК удваивается — как перед митозом':
      'Meyoz. Avval DNK ikkilanadi — xuddi mitozdan oldingidek',
    'Гомологи встают парами': 'Gomologlar juft boʻlib turadi',
    'Пары расходятся: в каждую клетку — по одной хромосоме из пары':
      'Juftlar ajraladi: har bir hujayraga — juftdan bittadan xromosoma',
    'В каждой клетке — по одной хромосоме каждого вида: набор n':
      'Har bir hujayrada — har bir turdagi xromosomadan bittadan: n toʻplam',
    'Второе деление: расходятся сестринские хроматиды':
      'Ikkinchi boʻlinish: qardosh xromatidalar ajraladi',
    'Четыре клетки — у каждой набор n (у человека n = 23)':
      'Toʻrtta hujayra — har birida n toʻplam (odamda n = 23)',
    'яйцеклетка: 2n = 46': 'tuxum hujayra: 2n = 46',
    'сперматозоид: 2n = 46': 'spermatozoid: 2n = 46',
    'Представим: в гаметах, как в клетках тела, 2n = 46':
      'Tasavvur qilaylik: gametalarda tana hujayralaridagidek 2n = 46',
    'Зигота получила бы 92 хромосомы — вдвое больше нормы':
      'Zigota 92 ta xromosoma olgan boʻlar edi — meʼyordan ikki baravar koʻp',
    'родители': 'ota-onalar',
    'дети': 'bolalar',
    'внуки': 'nevaralar',
    'Ребёнок получил бы 92 хромосомы — вдвое больше':
      'Bola 92 ta xromosoma olgan boʻlar edi — ikki baravar koʻp',
    'Его дети — уже 184, дальше 368… Набор рос бы с каждым поколением':
      'Uning bolalari — endi 184 ta, keyin 368 ta… Toʻplam har avlodda ortib borardi',
    'Гаметы гаплоидные: и в яйцеклетке, и в сперматозоиде n = 23':
      'Gametalar gaploid: tuxum hujayrada ham, spermatozoidda ham n = 23',
    'Сперматозоид проникает в яйцеклетку': 'Spermatozoid tuxum hujayraga kiradi',
    'Ядра сближаются — два набора по 23 объединяются':
      'Yadrolar yaqinlashadi — 23 tadan ikkita toʻplam birlashadi',
    '23 + 23 = 46: у зиготы снова диплоидный набор 2n':
      '23 + 23 = 46: zigotada yana diploid 2n toʻplam',
    'яйцеклетка: n = 23': 'tuxum hujayra: n = 23',
    'яйцеклетка: n = 23 (22 + X)': 'tuxum hujayra: n = 23 (22 + X)',
    'сперматозоид: n = 23': 'spermatozoid: n = 23',
    'сперматозоид: n = 23 (22 + Y)': 'spermatozoid: n = 23 (22 + Y)',
    'В клетке — 23 пары: розовые — от мамы этого человека, синие — от его папы':
      'Hujayrada — 23 juft: pushtilari — shu odamning onasidan, koʻklari — otasidan',
    'Розовые — от мамы этого человека, синие — от его папы':
      'Pushtilari — shu odamning onasidan, koʻklari — otasidan',
    'Клетка, из которой образуются гаметы: 23 пары':
      'Gametalar hosil boʻladigan hujayra: 23 juft',
    'Клетка до мейоза: 23 пары': 'Meyozdan oldingi hujayra: 23 juft',
    '↻ Пересобрать ещё раз': '↻ Yana qayta yigʻish',
    'кнопка': 'tugma',
    'В каждой паре — свой выбор: в гамету уходит то мамина, то папина':
      'Har bir juftda — oʻz tanlovi: gametaga goh onaniki, goh otaniki oʻtadi',
    'В каждой гамете — 23 хромосомы: и мамины, и папины':
      'Har bir gametada — 23 ta xromosoma: onaniki ham, otaniki ham',
    'Ещё раз: в каждой паре — снова случайный выбор':
      'Yana bir bor: har bir juftda — yana tasodifiy tanlov',
    'От мамы — из яйцеклетки: 23 (22 + X)': 'Onadan — tuxum hujayradan: 23 (22 + X)',
    'От папы — из сперматозоида: 23 (22 + Y)': 'Otadan — spermatozoiddan: 23 (22 + Y)',
    'Упорядочим: 23 хромосомы от мамы и 23 от папы':
      'Tartibga solamiz: onadan 23 ta xromosoma va otadan 23 ta',
    'Зигота: 46 хромосом — 23 пары': 'Zigota: 46 ta xromosoma — 23 juft',
    'Ряды сходятся в 23 пары: в каждой — мамина и папина':
      'Qatorlar 23 juftga birikadi: har birida — onaniki va otaniki',
    'Зигота — одна клетка: в её ядре 46 хромосом':
      'Zigota — bitta hujayra: uning yadrosida 46 ta xromosoma bor',
    'Перед делением ДНК удваивается — хромосомы двухроматидные':
      'Boʻlinishdan oldin DNK ikkilanadi — xromosomalar ikki xromatidalik',
    'Хроматиды расходятся: у каждой новой клетки — 46 хромосом':
      'Xromatidalar ajraladi: har bir yangi hujayrada — 46 ta xromosoma',
    'Клетки делятся дальше: 4, 8… — в каждой те же 46 хромосом':
      'Hujayralar boʻlinishda davom etadi: 4, 8… — har birida oʻsha 46 ta xromosoma',
    '16, 32… клеток — и у каждой 46 хромосом': '16, 32… hujayra — va har birida 46 ta xromosoma',
    'Клетки делятся дальше — из них складывается тело':
      'Hujayralar boʻlinishda davom etadi — ulardan tana shakllanadi',
    'Так из зиготы получаются все клетки тела — в каждой 46 хромосом':
      'Shunday qilib zigotadan tananing barcha hujayralari hosil boʻladi — har birida 46 ta xromosoma',
    'Мейоз в клетке папы. Мейоз I — без ошибок':
      'Otaning hujayrasida meyoz. Meyoz I — xatosiz',
    'Мейоз II: обе хроматиды одной хромосомы — к одному полюсу':
      'Meyoz II: bitta xromosomaning ikkala xromatidasi — bitta qutbga',
    'Сестринские хроматиды не разошлись': 'Qardosh xromatidalar ajralmadi',
    'Гаметы: две нормальные (n), n + 1 и n − 1':
      'Gametalar: ikkitasi normal (n), n + 1 va n − 1',
    'сперматозоид': 'spermatozoid',
    'яйцеклетка': 'tuxum hujayra',
    '2n + 1 · трисомия': '2n + 1 · trisomiya',
    '2n − 1 · моносомия': '2n − 1 · monosomiya',
    'Сперматозоид с лишней хромосомой и нормальная яйцеклетка':
      'Ortiqcha xromosomali spermatozoid va normal tuxum hujayra',
    'Сперматозоид без одной хромосомы и нормальная яйцеклетка':
      'Bitta xromosomasiz spermatozoid va normal tuxum hujayra',
    'Зигота 2n + 1: хромосом одного вида — три (трисомия)':
      '2n + 1 zigota: bir turdagi xromosomalar uchta (trisomiya)',
    'Зигота 2n − 1: хромосома одного вида — одна (моносомия)':
      '2n − 1 zigota: bir turdagi xromosoma bitta (monosomiya)',
    'Ребёнок: 47 хромосом — три 21-е': 'Bola: 47 ta xromosoma — uchta 21-',
    'Ребёнок: 45 хромосом — X0': 'Bola: 45 ta xromosoma — X0',
    'синдром Дауна': 'Daun sindromi',
    'синдром Шерешевского — Тёрнера': 'Shereshevskiy — Terner sindromi',
    'Клетка папы перед мейозом: 46 хромосом':
      'Otaning meyozdan oldingi hujayrasi: 46 ta xromosoma',
    'Клетка папы: 46 хромосом': 'Otaning hujayrasi: 46 ta xromosoma',
    'Гамета 2: 22 — без 21-й': '2-gameta: 22 — 21-siz',
    'Гамета 1: 24 — две 21-е': '1-gameta: 24 — ikkita 21-',
    'Пары расходятся: в каждую гамету — по одной хромосоме пары':
      'Juftlar ajraladi: har bir gametaga — juftdan bittadan xromosoma',
    '21-я пара не разошлась: обе 21-е — в одной гамете, в другой — ни одной':
      '21-juft ajralmadi: ikkala 21- — bitta gametada, ikkinchisida — birortasi ham yoʻq',
    'Сперматозоид: 24 — две 21-е': 'Spermatozoid: 24 — ikkita 21-',
    'Сперматозоид: 22 — без X и Y': 'Spermatozoid: 22 — X va Y siz',
    'Яйцеклетка: 23 (22 + X)': 'Tuxum hujayra: 23 (22 + X)',
    'Сперматозоид с лишней 21-й и нормальная яйцеклетка':
      'Ortiqcha 21-xromosomali spermatozoid va normal tuxum hujayra',
    'Сперматозоид без половой хромосомы и нормальная яйцеклетка':
      'Jinsiy xromosomasiz spermatozoid va normal tuxum hujayra',
    '24 + 23 = 47: три 21-е — синдром Дауна':
      '24 + 23 = 47: uchta 21- — Daun sindromi',
    'Не разошлись половые: 22 + 23 = 45, X0 — синдром Шерешевского — Тёрнера':
      'Jinsiylari ajralmadi: 22 + 23 = 45, X0 — Shereshevskiy — Terner sindromi',
    'Проведите сперматозоид к клетке': 'Spermatozoidni hujayra tomon olib boring',
    'Проведите сперматозоид к яйцеклетке': 'Spermatozoidni tuxum hujayra tomon olib boring',

    // ── Chromosomes Quiz Questions & Options ───────────────────────────────
    'где хромосомы': 'xromosomalar qayerda',
    'Заглянем в клетки разных органов человека. Где находятся его 46 хромосом?':
      'Odamning turli organlari hujayralariga qaraylik. Uning 46 ta xromosomasi qayerda joylashgan?',
    'Все 46 хромосом находятся в ядре клетки любого органа':
      'Barcha 46 ta xromosoma har qanday organ hujayrasining yadrosida joylashgan',
    'В ядре клетки каждого органа находятся только его хромосомы':
      'Har bir organ hujayrasining yadrosida faqat oʻzining xromosomalari joylashgan',
    'Хромосомы не распределены по органам: «своих» хромосом у мозга или кожи нет.':
      'Xromosomalar organlar boʻyicha taqsimlanmagan: miya yoki terining «oʻz» xromosomalari yoʻq.',
    'Все 46 хромосом находятся в цитоплазме клетки любого органа':
      'Barcha 46 ta xromosoma har qanday organ hujayrasining sitoplazmasida joylashgan',
    'Так ДНК находится у бактерий, а не в неделящейся клетке человека.':
      'Bakteriyalarda DNK shunday joylashgan, odamning boʻlinmayotgan hujayrasida emas.',
    'В цитоплазме клетки каждого органа находятся только его хромосомы':
      'Har bir organ hujayrasining sitoplazmasida faqat oʻzining xromosomalari joylashgan',
    'кариотип': 'kariotip',
    'Разложим 46 хромосом клетки мужчины по парам. Что увидим?':
      'Erkak hujayrasining 46 ta xromosomasini juftlarga ajratamiz. Nimani koʻramiz?',
    'Хромосомы каждой пары получены от матери и от отца, в 23-й паре X и Y':
      'Har bir juftning xromosomalari onadan va otadan olingan, 23-juftda X va Y',
    'Хромосомы каждой пары получены от матери и от отца, в 23-й паре X и X':
      'Har bir juftning xromosomalari onadan va otadan olingan, 23-juftda X va X',
    'Пара XX бывает у женщин, а это клетка мужчины.':
      'XX jufti ayollarda boʻladi, bu esa erkak hujayrasi.',
    'Хромосомы каждой пары образовались удвоением одной, в 23-й паре X и Y':
      'Har bir juft xromosomalari bittasining ikkilanishidan hosil boʻlgan, 23-juftda X va Y',
    'Копии хромосомы появляются только после удвоения ДНК, а пары есть и до него.':
      'Xromosoma nusxalari faqat DNK ikkilanishidan keyin paydo boʻladi, juftlar esa undan oldin ham bor.',
    'Хромосомы каждой пары образовались удвоением одной, в 23-й паре X и X':
      'Har bir juft xromosomalari bittasining ikkilanishidan hosil boʻlgan, 23-juftda X va X',
    'Половые хромосомы мужчины — X и Y. В каких клетках его тела они есть?':
      'Erkakning jinsiy xromosomalari — X va Y. Ular tanasining qaysi hujayralarida bor?',
    'Обе хромосомы, X и Y, есть в клетках всех органов':
      'Ikkala xromosoma ham — X va Y — barcha organlar hujayralarida bor',
    'X-хромосома есть в клетках всех органов, а Y только в половых':
      'X-xromosoma barcha organlar hujayralarida, Y esa faqat jinsiy hujayralarda bor',
    'Y-хромосома есть не только в половых клетках.':
      'Y-xromosoma faqat jinsiy hujayralardagina emas.',
    'Y-хромосома есть в клетках всех органов, а X только в половых':
      'Y-xromosoma barcha organlar hujayralarida, X esa faqat jinsiy hujayralarda bor',
    'X-хромосома есть не только в половых клетках.':
      'X-xromosoma faqat jinsiy hujayralardagina emas.',
    'Обе хромосомы, X и Y, есть только в половых клетках':
      'Ikkala xromosoma ham — X va Y — faqat jinsiy hujayralarda bor',
    'Половыми их называют за роль в определении пола, а не по месту в теле.':
      'Ularni tanadagi joyiga koʻra emas, jinsni aniqlashdagi roliga koʻra jinsiy deb atashadi.',
    'Возьмём 1-ю пару гомологичных хромосом. Как в них расположены гены?':
      '1-juft gomologik xromosomalarni olaylik. Ularda genlar qanday joylashgan?',
    'Гены расположены в одних и тех же локусах, а аллели могут различаться':
      'Genlar bir xil lokuslarda joylashgan, allellar esa farqlanishi mumkin',
    'Гены расположены в одних и тех же локусах, и аллели всегда одинаковые':
      'Genlar bir xil lokuslarda joylashgan va allellar har doim bir xil',
    'Хромосомы пары получены от разных родителей, а их аллели бывают разными.':
      'Juft xromosomalari turli ota-onalardan olingan, ularning allellari esa har xil boʻladi.',
    'Гены расположены в разных локусах, а аллели могут различаться':
      'Genlar turli lokuslarda joylashgan, allellar esa farqlanishi mumkin',
    'У гомологичных хромосом каждый ген находится в одном и том же месте, локусе.':
      'Gomologik xromosomalarda har bir gen bir xil joyda — lokusda joylashadi.',
    'Гены расположены в разных локусах, и аллели всегда одинаковые':
      'Genlar turli lokuslarda joylashgan va allellar har doim bir xil',
    'хромосома и ДНК': 'xromosoma va DNK',
    'Заглянем внутрь хромосомы до удвоения ДНК. Из чего она состоит?':
      'DNK ikkilanishidan oldin xromosoma ichiga qaraylik. U nimadan iborat?',
    'Хромосома состоит из одной молекулы ДНК и белков-гистонов':
      'Xromosoma bitta DNK molekulasi va giston oqsillaridan iborat',
    'Хромосома состоит из одной молекулы ДНК, белков в ней нет':
      'Xromosoma bitta DNK molekulasidan iborat, unda oqsillar yoʻq',
    'Хромосома, как и хроматин, состоит из ДНК и белков, которые её упаковывают.':
      'Xromosoma ham xuddi xromatin kabi DNK va uni oʻrab turuvchi oqsillardan iborat.',
    'Хромосома состоит из одной полинуклеотидной цепи и белков-гистонов':
      'Xromosoma bitta polinukleotid zanjiri va giston oqsillaridan iborat',
    'Хроматида не цепь ДНК: молекула ДНК состоит из двух полинуклеотидных цепей.':
      'Xromatida bitta DNK zanjiri emas: DNK molekulasi ikkita polinukleotid zanjiridan iborat.',
    'Хромосома состоит из одной полинуклеотидной цепи, белков в ней нет':
      'Xromosoma bitta polinukleotid zanjiridan iborat, unda oqsillar yoʻq',
    'Перед делением ДНК каждой хромосомы удваивается. Что образуется?':
      'Boʻlinishdan oldin har bir xromosomaning DNK si ikkilanadi. Nima hosil boʻladi?',
    'Образуются две сестринские хроматиды, одинаковые копии: A и A':
      'Ikkita qardosh xromatida, bir xil nusxalar hosil boʻladi: A va A',
    'Образуются две сестринские хроматиды с разными аллелями: A и a':
      'Har xil allelli ikkita qardosh xromatida hosil boʻladi: A va a',
    'ДНК удваивается комплементарно, и копия повторяет исходную молекулу.':
      'DNK komplementar tarzda ikkilanadi va nusxa dastlabki molekulani takrorlaydi.',
    'Образуются две гомологичные хромосомы, одинаковые копии: A и A':
      'Ikkita gomologik xromosoma, bir xil nusxalar hosil boʻladi: A va A',
    'Гомологичные хромосомы получены одна от матери, другая от отца.':
      'Gomologik xromosomalarning biri onadan, ikkinchisi otadan olingan.',
    'Образуются две гомологичные хромосомы с разными аллелями: A и a':
      'Har xil allelli ikkita gomologik xromosoma hosil boʻladi: A va a',
    'хромосомы и молекулы ДНК': 'xromosomalar va DNK molekulalari',
    'Как перед делением меняется число хромосом и молекул ДНК?':
      'Boʻlinishdan oldin xromosomalar va DNK molekulalari soni qanday oʻzgaradi?',
    'Хромосом остаётся 46, а молекул ДНК становится 92':
      'Xromosomalar 46 ta qoladi, DNK molekulalari esa 92 ta boʻladi',
    'Хромосом остаётся 46, и молекул ДНК тоже остаётся 46':
      'Xromosomalar 46 ta qoladi, DNK molekulalari ham 46 ta qoladi',
    'Перед делением ДНК удваивается: в каждой хромосоме две молекулы ДНК.':
      'Boʻlinishdan oldin DNK ikkilanadi: har bir xromosomada ikkitadan DNK molekulasi.',
    'Хромосом становится 92, и молекул ДНК тоже становится 92':
      'Xromosomalar 92 ta boʻladi, DNK molekulalari ham 92 ta boʻladi',
    'Две сестринские хроматиды, соединённые центромерой, — одна хромосома.':
      'Sentromera bilan birikkan ikkita qardosh xromatida — bitta xromosoma.',
    'Хромосом становится 92, а молекул ДНК остаётся 46':
      'Xromosomalar 92 ta boʻladi, DNK molekulalari esa 46 ta qoladi',
    'Хромосом не может быть больше, чем молекул ДНК.':
      'Xromosomalar soni DNK molekulalari sonidan koʻp boʻlishi mumkin emas.',
    'гаплоидный набор': 'gaploid toʻplam',
    'В модели у клеток тела 2n = 4. Какой набор хромосом получит гамета?':
      'Modelda tana hujayralarida 2n = 4. Gameta qanday xromosoma toʻplamini oladi?',
    'В гамету попадает по однохроматидной хромосоме из каждой пары':
      'Gametaga har bir juftdan bir xromatidalik xromosomadan tushadi',
    'В гамету попадает по двухроматидной хромосоме из каждой пары':
      'Gametaga har bir juftdan ikki xromatidalik xromosomadan tushadi',
    'Набор гаметы nc, а у двухроматидной хромосомы две молекулы ДНК.':
      'Gameta toʻplami nc, ikki xromatidalik xromosomada esa ikkita DNK molekulasi bor.',
    'В гамету попадают обе однохроматидные хромосомы одной пары':
      'Gametaga bitta juftning ikkala bir xromatidalik xromosomasi tushadi',
    'В такой гамете нет хромосомы другой пары и её генов.':
      'Bunday gametada boshqa juftning xromosomasi va uning genlari yoʻq.',
    'В гамету попадают обе двухроматидные хромосомы одной пары':
      'Gametaga bitta juftning ikkala ikki xromatidalik xromosomasi tushadi',
    'метафаза митоза': 'mitoz metafazasi',
    'Клетка 2n = 4 делится митозом. Как располагаются хромосомы в метафазе?':
      '2n = 4 hujayra mitoz bilan boʻlinmoqda. Metafazada xromosomalar qanday joylashadi?',
    'Отдельные двухроматидные хромосомы выстраиваются на экваторе':
      'Alohida ikki xromatidalik xromosomalar ekvatorda tiziladi',
    'Пары гомологичных хромосом выстраиваются на экваторе':
      'Gomologik xromosomalar juftlari ekvatorda tiziladi',
    'В митозе гомологичные хромосомы не сближаются и парами не выстраиваются.':
      'Mitozda gomologik xromosomalar yaqinlashmaydi va juft boʻlib tizilmaydi.',
    'Отдельные двухроматидные хромосомы собираются у полюсов':
      'Alohida ikki xromatidalik xromosomalar qutblarda toʻplanadi',
    'В метафазе у полюсов только центросомы, от них идут нити веретена.':
      'Metafazada qutblarda faqat sentrosomalar boʻladi, ulardan boʻlinish duki iplari chiqadi.',
    'Пары гомологичных хромосом собираются у полюсов':
      'Gomologik xromosomalar juftlari qutblarda toʻplanadi',
    'анафаза митоза': 'mitoz anafazasi',
    'Начинается анафаза митоза. Что происходит с хромосомами?':
      'Mitoz anafazasi boshlanadi. Xromosomalar bilan nima sodir boʻladi?',
    'Расходятся сестринские хроматиды, и у новых клеток будет набор 2n':
      'Qardosh xromatidalar ajraladi va yangi hujayralarda 2n toʻplam boʻladi',
    'Расходятся сестринские хроматиды, и у новых клеток будет набор n':
      'Qardosh xromatidalar ajraladi va yangi hujayralarda n toʻplam boʻladi',
    'Каждая новая клетка получает по копии каждой хромосомы, и набор не уменьшается.':
      'Har bir yangi hujayra har bir xromosomadan bittadan nusxa oladi va toʻplam kamaymaydi.',
    'Расходятся двухроматидные хромосомы, и у новых клеток будет набор 2n':
      'Ikki xromatidalik xromosomalar ajraladi va yangi hujayralarda 2n toʻplam boʻladi',
    'В анафазе митоза центромера каждой хромосомы делится надвое.':
      'Mitoz anafazasida har bir xromosomaning sentromerasi ikkiga boʻlinadi.',
    'Расходятся двухроматидные хромосомы, и у новых клеток будет набор n':
      'Ikki xromatidalik xromosomalar ajraladi va yangi hujayralarda n toʻplam boʻladi',
    'мейоз I и II': 'meyoz I va II',
    'Клетка 2n = 4 вступает в мейоз. Что расходится в первом и во втором делении?':
      '2n = 4 hujayra meyozga kirishadi. Birinchi va ikkinchi boʻlinishda nima ajraladi?',
    'Сначала расходятся гомологичные хромосомы, потом хроматиды':
      'Avval gomologik xromosomalar, keyin xromatidalar ajraladi',
    'Сначала расходятся хроматиды, потом гомологичные хромосомы':
      'Avval xromatidalar, keyin gomologik xromosomalar ajraladi',
    'Первое деление мейоза редукционное: уже в нём набор уменьшается вдвое.':
      'Meyozning birinchi boʻlinishi reduksion: undayoq toʻplam ikki baravar kamayadi.',
    'В обоих делениях расходятся гомологичные хромосомы':
      'Ikkala boʻlinishda ham gomologik xromosomalar ajraladi',
    'После первого деления в клетке уже нет пар гомологичных хромосом.':
      'Birinchi boʻlinishdan keyin hujayrada endi gomologik xromosomalar jufti qolmaydi.',
    'В обоих делениях расходятся сестринские хроматиды':
      'Ikkala boʻlinishda ham qardosh xromatidalar ajraladi',
    'Расхождение сестринских хроматид не уменьшает набор, а мейоз даёт клетки n.':
      'Qardosh xromatidalarning ajralishi toʻplamni kamaytirmaydi, meyoz esa n hujayralar beradi.',
    'гаметы: от матери и от отца': 'gametalar: onadan va otadan',
    'Из этой клетки мейозом образуются гаметы. Что получит каждая?':
      'Bu hujayradan meyoz yoʻli bilan gametalar hosil boʻladi. Har biri nima oladi?',
    'Гамета получит по хромосоме из каждой пары: часть от матери, часть от отца':
      'Gameta har bir juftdan bittadan xromosoma oladi: bir qismi onadan, bir qismi otadan',
    'Гамета получит по хромосоме из каждой пары: все от одного родителя':
      'Gameta har bir juftdan bittadan xromosoma oladi: hammasi bitta ota-onadan',
    'Пары гомологичных хромосом расходятся независимо друг от друга и случайно.':
      'Gomologik xromosomalar juftlari bir-biridan mustaqil va tasodifiy ajraladi.',
    'Гамета получит любые 23 хромосомы: часть от матери, часть от отца':
      'Gameta istalgan 23 ta xromosomani oladi: bir qismi onadan, bir qismi otadan',
    'Если в гамету попадут обе хромосомы одной пары, гены другой пары потеряются.':
      'Agar gametaga bitta juftning ikkala xromosomasi tushib qolsa, boshqa juftning genlari yoʻqoladi.',
    'Гамета получит любые 23 хромосомы: все от одного родителя':
      'Gameta istalgan 23 ta xromosomani oladi: hammasi bitta ota-onadan',
    'Оплодотворение: гаметы сливаются. Какой набор будет у зиготы?':
      'Urugʻlanish: gametalar qoʻshiladi. Zigotaning toʻplami qanday boʻladi?',
    'Зигота диплоидна: 44 аутосомы и две половые хромосомы':
      'Zigota diploid: 44 ta autosoma va ikkita jinsiy xromosoma',
    'Зигота диплоидна: 46 аутосом, а половых хромосом нет':
      'Zigota diploid: 46 ta autosoma, jinsiy xromosomalar esa yoʻq',
    'Каждая гамета несёт половую хромосому, и при оплодотворении она не теряется.':
      'Har bir gameta jinsiy xromosoma tashiydi va urugʻlanishda u yoʻqolmaydi.',
    'Зигота гаплоидна: 22 аутосомы и одна половая хромосома':
      'Zigota gaploid: 22 ta autosoma va bitta jinsiy xromosoma',
    'При оплодотворении объединяются наборы двух гаплоидных гамет.':
      'Urugʻlanishda ikkita gaploid gametaning toʻplamlari birlashadi.',
    'Зигота гаплоидна: 23 аутосомы, а половых хромосом нет':
      'Zigota gaploid: 23 ta autosoma, jinsiy xromosomalar esa yoʻq',
    'пол ребёнка': 'bolaning jinsi',
    'Разложим набор зиготы по парам. От чего зависит пол ребёнка?':
      'Zigota toʻplamini juftlarga ajratamiz. Bolaning jinsi nimaga bogʻliq?',
    'Пол зависит от половой хромосомы, которую принёс сперматозоид':
      'Jins spermatozoid olib kelgan jinsiy xromosomaga bogʻliq',
    'Пол зависит от половой хромосомы, которую принесла яйцеклетка':
      'Jins tuxum hujayra olib kelgan jinsiy xromosomaga bogʻliq',
    'Все яйцеклетки несут одну и ту же половую хромосому X.':
      'Barcha tuxum hujayralar aynan bir xil X jinsiy xromosomasini tashiydi.',
    'Пол зависит от аутосом, которые принёс сперматозоид':
      'Jins spermatozoid olib kelgan autosomalarga bogʻliq',
    'Аутосомы у мужчин и женщин не отличаются, пол от них не зависит.':
      'Erkaklar va ayollarda autosomalar farq qilmaydi, jins ularga bogʻliq emas.',
    'Пол зависит от аутосом, которые принесла яйцеклетка':
      'Jins tuxum hujayra olib kelgan autosomalarga bogʻliq',
    'деление зиготы': 'zigota boʻlinishi',
    'Как делится зигота и сколько хромосом получает каждая клетка?':
      'Zigota qanday boʻlinadi va har bir hujayra nechta xromosoma oladi?',
    'Клетки зародыша образуются митозом, у каждой 46 хромосом':
      'Murtak hujayralari mitoz bilan hosil boʻladi, har birida 46 ta xromosoma',
    'Клетки зародыша образуются мейозом, у каждой 46 хромосом':
      'Murtak hujayralari meyoz bilan hosil boʻladi, har birida 46 ta xromosoma',
    'У человека мейоз идёт только при образовании гамет.':
      'Odamda meyoz faqat gametalar hosil boʻlishida kechadi.',
    'Клетки зародыша образуются митозом, у каждой 23 хромосомы':
      'Murtak hujayralari mitoz bilan hosil boʻladi, har birida 23 ta xromosoma',
    'Перед каждым митозом ДНК удваивается, и набор хромосом не уменьшается.':
      'Har bir mitozdan oldin DNK ikkilanadi va xromosomalar toʻplami kamaymaydi.',
    'Клетки зародыша образуются мейозом, у каждой 23 хромосомы':
      'Murtak hujayralari meyoz bilan hosil boʻladi, har birida 23 ta xromosoma',
    'нерасхождение хромосом': 'xromosomalarning ajralmasligi',
    'Нерасхождение одной хромосомы в мейозе II. Какие будут гаметы?':
      'Meyoz II da bitta xromosomaning ajralmasligi. Gametalar qanday boʻladi?',
    'Две гаметы получат набор n, а две другие n + 1 и n − 1':
      'Ikkita gameta n toʻplamni oladi, qolgan ikkitasi esa n + 1 va n − 1',
    'Все четыре гаметы получат ошибочный набор: n + 1 или n − 1':
      'Toʻrttala gameta ham xato toʻplam oladi: n + 1 yoki n − 1',
    'Хроматиды не разошлись только в одной из двух клеток мейоза II.':
      'Xromatidalar meyoz II dagi ikkita hujayradan faqat bittasidagina ajralmadi.',
    'Две гаметы получат набор n, а две другие удвоенный набор 2n':
      'Ikkita gameta n toʻplamni, qolgan ikkitasi esa ikkilangan 2n toʻplamni oladi',
    'Не разошлась одна хромосома, а не весь набор.':
      'Butun toʻplam emas, bitta xromosoma ajralmadi.',
    'Все четыре гаметы получат удвоенный набор 2n':
      'Toʻrttala gameta ham ikkilangan 2n toʻplamni oladi',
    'Сперматозоид 24 (две 21-е) оплодотворил нормальную яйцеклетку. Что у ребёнка?':
      '24 xromosomali (ikkita 21-) spermatozoid normal tuxum hujayrani urugʻlantirdi. Bolada nima boʻladi?',
    'У ребёнка синдром Дауна, это геномная мутация':
      'Bolada Daun sindromi bor, bu genom mutatsiyasi',
    'У ребёнка синдром Дауна, это хромосомная мутация':
      'Bolada Daun sindromi bor, bu xromosoma mutatsiyasi',
    'Хромосомная мутация меняет строение хромосомы, а здесь строение прежнее.':
      'Xromosoma mutatsiyasi xromosoma tuzilishini oʻzgartiradi, bu yerda esa tuzilishi avvalgidek.',
    'У ребёнка синдром Клайнфельтера, это геномная мутация':
      'Bolada Klaynfelter sindromi bor, bu genom mutatsiyasi',
    'При синдроме Клайнфельтера 21-х хромосом две, как у всех, а здесь три.':
      'Klaynfelter sindromida 21-xromosoma hammadagi kabi ikkita boʻladi, bu yerda esa uchta.',
    'У ребёнка синдром Клайнфельтера, это хромосомная мутация':
      'Bolada Klaynfelter sindromi bor, bu xromosoma mutatsiyasi',
    'Сперматозоид 22 (без X и Y) оплодотворил нормальную яйцеклетку. Что у ребёнка?':
      '22 xromosomali (X va Y siz) spermatozoid normal tuxum hujayrani urugʻlantirdi. Bolada nima boʻladi?',
    'У ребёнка 45 хромосом, X0: это синдром Шерешевского — Тёрнера':
      'Bolada 45 ta xromosoma, X0: bu Shereshevskiy — Terner sindromi',
    'У ребёнка 45 хромосом, X0: это синдром Клайнфельтера':
      'Bolada 45 ta xromosoma, X0: bu Klaynfelter sindromi',
    'При синдроме Клайнфельтера X-хромосома лишняя: 47, XXY.':
      'Klaynfelter sindromida X-xromosoma ortiqcha: 47, XXY.',
    'У ребёнка 47 хромосом, XXX: это синдром Шерешевского — Тёрнера':
      'Bolada 47 ta xromosoma, XXX: bu Shereshevskiy — Terner sindromi',
    'Сперматозоид не принёс половой хромосомы, а яйцеклетка несёт одну X.':
      'Spermatozoid jinsiy xromosoma olib kelmadi, tuxum hujayra esa bitta X tashiydi.',
    'У ребёнка 47 хромосом, XXX: это синдром Клайнфельтера':
      'Bolada 47 ta xromosoma, XXX: bu Klaynfelter sindromi',

    // ── Cell Division (cell-division) DOM & UI ─────────────────────────────
    'Значок: клетка делится надвое, в каждой половине — розовая и синяя хромосомы':
      'Belgisi: hujayra ikkiga boʻlinadi, har bir yarmida — pushti va koʻk xromosomalar',
    'Учебная сцена: деление клетки': 'Oʻquv sahnasi: hujayra boʻlinishi',
    'Выберите, что происходит дальше на каждом шаге деления':
      'Boʻlinishning har bir qadamida keyin nima sodir boʻlishini tanlang',
    'Вернуться к предыдущему вопросу': 'Oldingi savolga qaytish',
    'Деление в тренировке': 'Mashqdagi boʻlinish',
    'Набор хромосом клетки': 'Hujayraning xromosoma toʻplami',
    'Митоз гаплоидной клетки (n)': 'Gaploid hujayra mitozi (n)',
    'Гаплоидная клетка, n': 'Gaploid hujayra, n',
    'Митоз диплоидной клетки (2n)': 'Diploid hujayra mitozi (2n)',
    'Диплоидная клетка, 2n': 'Diploid hujayra, 2n',
    'Митоз триплоидной клетки (3n)': 'Triploid hujayra mitozi (3n)',
    'Триплоидная клетка, 3n': 'Triploid hujayra, 3n',
    'Фазы деления': 'Boʻlinish fazalari',
    'Клетка: ядро, хромосомы, центросомы, веретено деления':
      'Hujayra: yadro, xromosomalar, sentrosomalar, boʻlinish duki',
    'Тренировка, митоз: что происходит дальше':
      'Mashq, mitoz: keyin nima sodir boʻladi',
    'Тренировка, мейоз: что происходит дальше':
      'Mashq, meyoz: keyin nima sodir boʻladi',

    // ── Cell Division Steps & Controls ─────────────────────────────────────
    'Удвоить ДНК (S-период)': 'DNK ni ikkilantirish (S-davr)',
    'потяните — хроматиды разойдутся': 'torting — xromatidalar ajraladi',
    'Телофаза и цитокинез': 'Telofaza va sitokinez',
    'Две клетки с таким же набором хромосом, как у материнской: 2n2c':
      'Ona hujayradagidek xromosoma toʻplamiga ega ikkita hujayra: 2n2c',
    'потяните — гомологи разойдутся': 'torting — gomologlar ajraladi',
    'Четыре гаплоидные клетки 1n1c — у каждой свой набор генов':
      'Toʻrtta gaploid hujayra 1n1c — har birining oʻz gen toʻplami',
    'Интерфаза · G1': 'Interfaza · G1',
    'Клетка растёт': 'Hujayra oʻsadi',
    'Клетка растёт, синтезирует РНК и белки, органоидов становится больше. Хромосомы деспирализованы — это тонкие нити хроматина в ядре. Розовые и синие — гомологичные хромосомы: розовая — от матери, синяя — от отца. Набор — <b>2n2c</b>.':
      'Hujayra oʻsadi, RNK va oqsillar sintezlaydi, organoidlar koʻpayadi. Xromosomalar despirallashgan — bular yadrodagi yupqa xromatin iplaridir. Pushti va koʻklari — gomologik xromosomalar: pushtisi — onadan, koʻki — otadan. Toʻplam — <b>2n2c</b>.',
    'Интерфаза · S и G2': 'Interfaza · S va G2',
    'S-период: репликация ДНК — каждая хромосома из однохроматидной становится двухроматидной. Хромосом столько же, ДНК вдвое больше: <b>2n2c → 2n4c</b>. Центросомы удваиваются. G2: синтез белков веретена (тубулинов), накопление АТФ.':
      'S-davr: DNK replikatsiyasi — har bir xromosoma bir xromatidalikdan ikki xromatidalikka aylanadi. Xromosomalar soni oʻsha-oʻsha, DNK esa ikki baravar koʻp: <b>2n2c → 2n4c</b>. Sentrosomalar ikkilanadi. G2: boʻlinish duki oqsillari (tubulinlar) sintezi, ATF toʻplanishi.',
    'Спирализация хромосом': 'Xromosomalar spirallashuvi',
    'Хроматин спирализуется — видны хромосомы из двух хроматид. Ядрышко разбирается и исчезает: синтез рРНК прекращается. Ядерная оболочка распадается. Центросомы расходятся к полюсам, между ними начинают образовываться нити веретена деления. <b>2n4c</b>.':
      'Xromatin spirallashadi — ikkita xromatidalik xromosomalar koʻrinadi. Yadrocha parchalanadi va yoʻqoladi: rRNK sintezi toʻxtaydi. Yadro qobigʻi parchalanadi. Sentrosomalar qutblarga tarqaladi, ular orasida boʻlinish duki iplari hosil boʻla boshlaydi. <b>2n4c</b>.',
    'Нити веретена деления прикрепляются к центромерам хромосом с двух сторон и выстраивают хромосомы по экватору клетки — это метафазная пластинка. <b>2n4c</b>.':
      'Boʻlinish duki iplari xromosomalar sentromeralariga ikki tomondan birikadi va xromosomalarni hujayra ekvatori boʻylab tizadi — bu metafaza plastinkasi. <b>2n4c</b>.',
    'Расходятся сестринские хроматиды': 'Qardosh xromatidalar ajraladi',
    'Центромеры разделяются, нити веретена укорачиваются, сестринские хроматиды расходятся к полюсам. Каждая хроматида — теперь самостоятельная хромосома: хромосом вдвое больше — <b>4n4c</b>. Клетка вытягивается.':
      'Sentromeralar boʻlinadi, boʻlinish duki iplari qisqaradi, qardosh xromatidalar qutblarga ajraladi. Endi har bir xromatida mustaqil xromosoma: xromosomalar ikki baravar koʻp — <b>4n4c</b>. Hujayra choʻziladi.',
    'Две дочерние клетки': 'Ikkita qiz hujayra',
    'Хромосомы деспирализуются, собираются ядерные оболочки, появляются ядрышки, веретено разрушается. Цитокинез: сократимое кольцо из микрофиламентов перетягивает клетку (у растений и грибов строится перегородка). В каждой дочерней клетке — <b>2n2c</b>, как в G1.':
      'Xromosomalar despirallashadi, yadro qobiqlari yigʻiladi, yadrochalar paydo boʻladi, boʻlinish duki parchalanadi. Sitokinez: mikrofilamentlardan iborat qisqaruvchi halqa hujayrani tortib boʻladi (oʻsimlik va zamburugʻlarda toʻsiq quriladi). Har bir qiz hujayrada — G1 dagidek <b>2n2c</b>.',
    'Перед мейозом': 'Meyozdan oldin',
    'Перед мейозом клетка проходит интерфазу. Хромосомы деспирализованы — тонкие нити хроматина. Розовые и синие — гомологичные хромосомы: розовая — от матери, синяя — от отца. Набор — <b>2n2c</b>.':
      'Meyozdan oldin hujayra interfazadan oʻtadi. Xromosomalar despirallashgan — yupqa xromatin iplari. Pushti va koʻklari — gomologik xromosomalar: pushtisi — onadan, koʻki — otadan. Toʻplam — <b>2n2c</b>.',
    'Репликация ДНК: хромосомы становятся двухроматидными — <b>2n2c → 2n4c</b>. Центросомы удваиваются. Мейоз состоит из двух делений, которые идут друг за другом.':
      'DNK replikatsiyasi: xromosomalar ikki xromatidalik boʻladi — <b>2n2c → 2n4c</b>. Sentrosomalar ikkilanadi. Meyoz ketma-ket boradigan ikkita boʻlinishdan iborat.',
    'Хромосомы спирализуются. Ядрышко разбирается и исчезает: синтез рРНК прекращается. Гомологичные хромосомы сближаются — конъюгация: образуются биваленты (тетрады) — пары гомологичных хромосом, по 4 хроматиды. В митозе этого нет. <b>2n4c</b>.':
      'Xromosomalar spirallashadi. Yadrocha parchalanadi va yoʻqoladi: rRNK sintezi toʻxtaydi. Gomologik xromosomalar yaqinlashadi — konyugatsiya: bivalentlar (tetradalar) — 4 ta xromatidadan iborat gomologik xromosomalar juftlari hosil boʻladi. Mitozda bunday boʻlmaydi. <b>2n4c</b>.',
    'Несестринские хроматиды гомологичных хромосом перекрещиваются (место перекреста — хиазма) и обмениваются участками — кроссинговер. Ядерная оболочка распадается, центросомы расходятся к полюсам, между ними образуются нити веретена деления. <b>2n4c</b>.':
      'Gomologik xromosomalarning qardosh boʻlmagan xromatidalar kesishadi (kesishish joyi — xiazma) va qismlar bilan almashadi — krossingover. Yadro qobigʻi parchalanadi, sentrosomalar qutblarga tarqaladi, ular orasida boʻlinish duki iplari hosil boʻladi. <b>2n4c</b>.',
    'Биваленты на экваторе': 'Bivalentlar ekvatorda',
    'Биваленты выстраиваются по экватору — метафазная пластинка. Нити веретена прикрепляются к центромере каждой хромосомы с одного полюса (в митозе — с обоих). <b>2n4c</b>.':
      'Bivalentlar ekvator boʻylab tiziladi — metafaza plastinkasi. Boʻlinish duki iplari har bir xromosomaning sentromerasiga bitta qutbdan birikadi (mitozda — ikkalasidan). <b>2n4c</b>.',
    'Расходятся гомологичные хромосомы': 'Gomologik xromosomalar ajraladi',
    'Биваленты распадаются: гомологичные хромосомы случайным образом расходятся к полюсам. Центромеры не делятся — каждая хромосома остаётся двухроматидной. Набор не меняется — <b>2n4c</b>.':
      'Bivalentlar ajraladi: gomologik xromosomalar tasodifiy tarzda qutblarga tarqaladi. Sentromeralar boʻlinmaydi — har bir xromosoma ikki xromatidalikligicha qoladi. Toʻplam oʻzgarmaydi — <b>2n4c</b>.',
    'Две гаплоидные клетки': 'Ikkita gaploid hujayra',
    'Образуются ядерные оболочки и ядрышки, веретено разрушается, цитокинез: сократимое кольцо у животных, перегородка у растений и грибов. Итог мейоза I — две гаплоидные клетки с двухроматидными хромосомами: <b>1n2c</b> в каждой.':
      'Yadro qobiqlari va yadrochalar hosil boʻladi, boʻlinish duki parchalanadi, sitokinez: hayvonlarda qisqaruvchi halqa, oʻsimlik va zamburugʻlarda toʻsiq. Meyoz I natijasi — ikki xromatidalik xromosomali ikkita gaploid hujayra: har birida <b>1n2c</b>.',
    'Перерыв между делениями': 'Boʻlinishlar orasidagi tanaffus',
    'Репликации ДНК нет — хромосомы уже двухроматидные. Центросомы удваиваются: без них клетке не поделиться. <b>1n2c</b>.':
      'DNK replikatsiyasi yoʻq — xromosomalar allaqachon ikki xromatidalik. Sentrosomalar ikkilanadi: ularsiz hujayra boʻlina olmaydi. <b>1n2c</b>.',
    'Как в митозе': 'Xuddi mitozdagidek',
    'Хромосомы спирализуются. Ядрышко разбирается и исчезает: синтез рРНК прекращается. Ядерная оболочка распадается, центросомы расходятся к полюсам, между ними начинают образовываться нити веретена деления. <b>1n2c</b>.':
      'Xromosomalar spirallashadi. Yadrocha parchalanadi va yoʻqoladi: rRNK sintezi toʻxtaydi. Yadro qobigʻi parchalanadi, sentrosomalar qutblarga tarqaladi, ular orasida boʻlinish duki iplari hosil boʻla boshlaydi. <b>1n2c</b>.',
    'Хромосомы на экваторе': 'Xromosomalar ekvatorda',
    'Нити веретена прикрепляются к центромерам с обоих полюсов, хромосомы выстраиваются по экватору — метафазная пластинка. <b>1n2c</b>.':
      'Boʻlinish duki iplari sentromeralarga ikkala qutbdan birikadi, xromosomalar ekvator boʻylab tiziladi — metafaza plastinkasi. <b>1n2c</b>.',
    'Центромеры делятся, сестринские хроматиды расходятся к полюсам — теперь это однохроматидные хромосомы. После кроссинговера сестринские хроматиды различаются. <b>2n2c</b>.':
      'Sentromeralar boʻlinadi, qardosh xromatidalar qutblarga tarqaladi — endi bular bir xromatidalik xromosomalar. Krossingoverdan keyin qardosh xromatidalar farqlanadi. <b>2n2c</b>.',
    'Четыре гаплоидные клетки': 'Toʻrtta gaploid hujayra',
    'Хромосомы деспирализуются, образуются ядра, цитокинез. Итог мейоза — четыре гаплоидные клетки с однохроматидными хромосомами: <b>1n1c</b> в каждой. Все они генетически разные.':
      'Xromosomalar despirallashadi, yadrolar hosil boʻladi, sitokinez. Meyoz natijasi — bir xromatidalik xromosomali toʻrtta gaploid hujayra: har birida <b>1n1c</b>. Ularning hammasi genetik jihatdan har xil.',
    'Клетка растёт, синтезирует РНК и белки, органоидов становится больше. Хромосомы деспирализованы — это тонкие нити хроматина в ядре. Клетка гаплоидная: каждой хромосомы по одной, гомологичных нет (гаплоидны, например, клетки трутня — самца пчелы — и гаметофита мха). Набор — <b>1n1c</b>.':
      'Hujayra oʻsadi, RNK va oqsillar sintezlaydi, organoidlar koʻpayadi. Xromosomalar despirallashgan — bular yadrodagi yupqa xromatin iplari. Hujayra gaploid: har bir xromosomadan bittadan, gomologlari yoʻq (masalan, truten — erkak ari va mox gametofiti hujayralari gaploid). Toʻplam — <b>1n1c</b>.',
    'Клетка растёт, синтезирует РНК и белки, органоидов становится больше. Хромосомы деспирализованы — это тонкие нити хроматина в ядре. Клетка триплоидная: гомологичных хромосом по три — розовая, синяя и фиолетовая (триплоиден, например, эндосперм семени цветковых растений). Набор — <b>3n3c</b>.':
      'Hujayra oʻsadi, RNK va oqsillar sintezlaydi, organoidlar koʻpayadi. Xromosomalar despirallashgan — bular yadrodagi yupqa xromatin iplari. Hujayra triploid: gomologik xromosomalar uchtadan — pushti, koʻk va binafsha (masalan, gulli oʻsimliklar urugʻi endospermi triploid). Toʻplam — <b>3n3c</b>.',

    // ── Cell Division Quiz Questions & Labels ──────────────────────────────
    'ДНК удваивается — набор становится 2n4c': 'DNK ikkilanadi — toʻplam 2n4c boʻladi',
    'ДНК удваивается — набор становится 4n4c': 'DNK ikkilanadi — toʻplam 4n4c boʻladi',
    'При удвоении ДНК число хромосом не меняется.': 'DNK ikkilanishida xromosomalar soni oʻzgarmaydi.',
    'ДНК спирализуется — набор становится 2n4c': 'DNK spirallashadi — toʻplam 2n4c boʻladi',
    'Спирализация только упаковывает ДНК — молекул ДНК от неё не прибавляется.':
      'Spirallashuv faqat DNK ni zichlaydi — undan DNK molekulalari koʻpaymaydi.',
    'ДНК спирализуется — набор становится 4n4c': 'DNK spirallashadi — toʻplam 4n4c boʻladi',
    'В интерфазе ДНК не спирализуется: хромосомы остаются нитями хроматина.':
      'Interfazada DNK spirallashmaydi: xromosomalar xromatin iplari holicha qoladi.',
    'Хроматин спирализуется — видны хромосомы из двух хроматид':
      'Xromatin spirallashadi — ikki xromatidadan iborat xromosomalar koʻrinadi',
    'Хроматин спирализуется — видны хромосомы из одной хроматиды':
      'Xromatin spirallashadi — bir xromatidadan iborat xromosomalar koʻrinadi',
    'ДНК удвоилась ещё в S-периоде — однохроматидных хромосом в профазе нет.':
      'DNK hali S-davrdayoq ikkilangan — profazada bir xromatidalik xromosomalar yoʻq.',
    'Хроматин деспирализуется — видны хромосомы из двух хроматид':
      'Xromatin despirallashadi — ikki xromatidadan iborat xromosomalar koʻrinadi',
    'В интерфазе хроматин уже деспирализован — хромосом не видно.':
      'Interfazada xromatin allaqachon despirallashgan — xromosomalar koʻrinmaydi.',
    'Хроматин деспирализуется — видны хромосомы из одной хроматиды':
      'Xromatin despirallashadi — bir xromatidadan iborat xromosomalar koʻrinadi',
    'распад ядерной оболочки': 'yadro qobigʻining parchalanishi',
    'Ядерная оболочка распадается на обрывки': 'Yadro qobigʻi boʻlaklarga parchalanadi',
    'Ядерная оболочка делится перетяжкой надвое': 'Yadro qobigʻi tortilish orqali ikkiga boʻlinadi',
    'Перетяжкой ядро делится при амитозе — там хромосомы не спирализуются.':
      'Yadro amitozda tortilish bilan boʻlinadi — u yerda xromosomalar spirallashmaydi.',
    'Ядро целиком распадается на обрывки': 'Yadro butunlay boʻlaklarga parchalanadi',
    'Хромосомы целы — они спирализованы и видны в ядре.':
      'Xromosomalar butun — ular spirallashgan va yadroda koʻrinadi.',
    'Ядро целиком делится перетяжкой надвое': 'Yadro butunlay tortilish orqali ikkiga boʻlinadi',
    'Интерфаза, G1-период: 2n2c, нити хроматина. Что происходит в S-периоде?':
      'Interfaza, G1-davr: 2n2c, xromatin iplari. S-davrda nima sodir boʻladi?',
    'Каждая молекула ДНК удваивается (репликация) — хромосома становится двухроматидной. Хромосом столько же, ДНК вдвое больше: <b>2n2c → 2n4c</b>. Центросома тоже удваивается.':
      'Har bir DNK molekulasi ikkilanadi (replikatsiya) — xromosoma ikki xromatidalik boʻladi. Xromosomalar soni oʻsha-oʻsha, DNK ikki baravar koʻp: <b>2n2c → 2n4c</b>. Sentrosoma ham ikkilanadi.',
    'ДНК удвоилась — 2n4c. С чего начинается профаза?':
      'DNK ikkilandi — 2n4c. Profaza nimadan boshlanadi?',
    'спирализация хромосом': 'xromosomalar spirallashuvi',
    'Профаза: спирализация': 'Profaza: spirallashuv',
    'Хроматин спирализуется (уплотняется) — в микроскоп видны хромосомы, каждая из двух сестринских хроматид, соединённых центромерой. Ядрышко разбирается и исчезает: синтез рРНК прекращается. <b>2n4c</b>.':
      'Xromatin spirallashadi (zichlashadi) — mikroskopda sentromera bilan birikkan ikkita qardosh xromatidadan iborat xromosomalar koʻrinadi. Yadrocha parchalanadi va yoʻqoladi: rRNK sintezi toʻxtaydi. <b>2n4c</b>.',
    'центросомы и веретено': 'sentrosomalar va boʻlinish duki',
    'Профаза. Хромосомы спирализовались. Что происходит дальше?':
      'Profaza. Xromosomalar spirallashdi. Keyin nima sodir boʻladi?',
    'Центросомы расходятся к полюсам, растёт веретено из микротрубочек':
      'Sentrosomalar qutblarga tarqaladi, mikrotrubochkalardan iborat boʻlinish duki oʻsadi',
    'Центросомы расходятся к полюсам, растёт веретено из микрофиламентов':
      'Sentrosomalar qutblarga tarqaladi, mikrofilamentlardan iborat boʻlinish duki oʻsadi',
    'Микрофиламенты — нити из актина, а веретено деления строится из другого белка.':
      'Mikrofilamentlar — aktin iplari, boʻlinish duki esa boshqa oqsildan quriladi.',
    'Центромеры расходятся к полюсам, растёт веретено из микротрубочек':
      'Sentromeralar qutblarga tarqaladi, mikrotrubochkalardan iborat boʻlinish duki oʻsadi',
    'Центромера — участок хромосомы, соединяющий сестринские хроматиды.':
      'Sentromera — qardosh xromatidalarni bogʻlovchi xromosoma qismi.',
    'Центромеры расходятся к полюсам, растёт веретено из микрофиламентов':
      'Sentromeralar qutblarga tarqaladi, mikrofilamentlardan iborat boʻlinish duki oʻsadi',
    'Центросомы расходятся к полюсам клетки, между ними растут нити веретена деления — микротрубочки из белка тубулина. <b>2n4c</b>.':
      'Sentrosomalar hujayra qutblariga tarqaladi, ular orasida boʻlinish duki iplari — tubulin oqsilidan iborat mikrotrubochkalar oʻsadi. <b>2n4c</b>.',
    'Профаза. Центросомы разошлись, растёт веретено. Что происходит дальше?':
      'Profaza. Sentrosomalar tarqaldi, boʻlinish duki oʻsmoqda. Keyin nima sodir boʻladi?',
    'Профаза: распад оболочки ядра': 'Profaza: yadro qobigʻining parchalanishi',
    'Ядерная оболочка распадается на обрывки — пузырьки и участки ЭПС. <b>2n4c</b>.':
      'Yadro qobigʻi boʻlaklarga — pufakchalar va EPT qismlariga parchalanadi. <b>2n4c</b>.',
    'прикрепление нитей веретена': 'boʻlinish duki iplarining birikishi',
    'Оболочки ядра нет, начинается метафаза. Что происходит дальше?':
      'Yadro qobigʻi yoʻq, metafaza boshlanadi. Keyin nima sodir boʻladi?',
    'Нити веретена прикрепляются к центромерам с двух сторон':
      'Boʻlinish duki iplari sentromeralarga ikki tomondan birikadi',
    'Нити веретена прикрепляются к центромерам с одной стороны':
      'Boʻlinish duki iplari sentromeralarga bir tomondan birikadi',
    'Хромосома, захваченная нитями одного полюса, ушла бы к нему целиком.':
      'Bitta qutb iplari bilan ushlangan xromosoma unga butunlay ketib qolgan boʻlar edi.',
    'Нити веретена прикрепляются к концам хромосом с двух сторон':
      'Boʻlinish duki iplari xromosomalar uchlariga ikki tomondan birikadi',
    'Концы хромосом свободны: нити веретена к ним не прикрепляются.':
      'Xromosomalar uchlari erkin: boʻlinish duki iplari ularga birikmaydi.',
    'Нити веретена прикрепляются к концам хромосом с одной стороны':
      'Boʻlinish duki iplari xromosomalar uchlariga bir tomondan birikadi',
    'Нити веретена «ищут» хромосомы и прикрепляются к центромере каждой — к её кинетохору — с двух сторон, от обоих полюсов. <b>2n4c</b>.':
      'Boʻlinish duki iplari xromosomalarni «izlaydi» va har birining sentromerasiga — uning kinetoxoriga — ikki tomondan, har ikki qutbdan birikadi. <b>2n4c</b>.',
    'Метафаза. Нити прикрепились к центромерам. Что происходит дальше?':
      'Metafaza. Iplar sentromeralarga birikdi. Keyin nima sodir boʻladi?',
    'Хромосомы выстраиваются по экватору клетки':
      'Xromosomalar hujayra ekvatori boʻylab tiziladi',
    'Хромосомы собираются у одного из полюсов':
      'Xromosomalar qutblardan birida toʻplanadi',
    'Хромосому тянут нити обоих полюсов — к одному из них она не уйдёт.':
      'Xromosomani har ikki qutb iplari tortadi — ulardan biriga u ketib qolmaydi.',
    'Пары гомологичных хромосом выстраиваются по экватору':
      'Gomologik xromosomalar juftlari ekvatorda tiziladi',
    'В митозе нет конъюгации: гомологичные хромосомы не образуют бивалентов.':
      'Mitozda konyugatsiya yoʻq: gomologik xromosomalar bivalentlar hosil qilmaydi.',
    'Пары гомологичных хромосом собираются у одного из полюсов':
      'Gomologik xromosomalar juftlari qutblardan birida toʻplanadi',
    'Хромосомы выстраиваются по экватору клетки — метафазная пластинка. Они максимально спирализованы: так лучше всего виден кариотип. <b>2n4c</b>.':
      'Xromosomalar hujayra ekvatori boʻylab tiziladi — metafaza plastinkasi. Ular maksimal darajada spirallashgan: shunda kariotip eng yaxshi koʻrinadi. <b>2n4c</b>.',
    'деление центромер, 4n4c': 'sentromeralarning boʻlinishi, 4n4c',
    'Метафазная пластинка собрана, начинается анафаза. Что происходит дальше?':
      'Metafaza plastinkasi yigʻildi, anafaza boshlanadi. Keyin nima sodir boʻladi?',
    'Центромеры делятся — набор становится 4n4c':
      'Sentromeralar boʻlinadi — toʻplam 4n4c boʻladi',
    'Центромеры делятся — набор остаётся 2n4c':
      'Sentromeralar boʻlinadi — toʻplam 2n4c qoladi',
    'Каждая хроматида стала самостоятельной хромосомой — их число изменилось.':
      'Har bir xromatida mustaqil xromosomaga aylandi — ularning soni oʻzgardi.',
    'Центросомы делятся — набор становится 4n4c':
      'Sentrosomalar boʻlinadi — toʻplam 4n4c boʻladi',
    'Центросомы не делятся: у каждого полюса веретена — своя центросома.':
      'Sentrosomalar boʻlinmaydi: boʻlinish dukining har bir qutbida oʻz sentrosomasi bor.',
    'Центросомы делятся — набор остаётся 2n4c':
      'Sentrosomalar boʻlinadi — toʻplam 2n4c qoladi',
    'Анафаза: центромеры делятся': 'Anafaza: sentromeralar boʻlinadi',
    'Центромеры делятся надвое: каждая хроматида — теперь самостоятельная однохроматидная хромосома. Хромосом вдвое больше: <b>2n4c → 4n4c</b>.':
      'Sentromeralar ikkiga boʻlinadi: endi har bir xromatida mustaqil bir xromatidalik xromosoma. Xromosomalar ikki baravar koʻp: <b>2n4c → 4n4c</b>.',
    'расхождение хроматид': 'xromatidalarning ajralishi',
    'Анафаза. Центромеры разделились — набор 4n4c. Что происходит дальше?':
      'Anafaza. Sentromeralar boʻlindi — toʻplam 4n4c. Keyin nima sodir boʻladi?',
    'Сестринские хроматиды расходятся: их тянут укорачивающиеся нити':
      'Qardosh xromatidalar ajraladi: ularni qisqarayotgan iplar tortadi',
    'Сестринские хроматиды расходятся: их толкают удлиняющиеся нити':
      'Qardosh xromatidalar ajraladi: ularni uzayayotgan iplar itaradi',
    'Удлиняясь, нити от полюса толкали бы хроматиды от полюса, а не к нему.':
      'Uzaygan iplar qutbdan xromatidalarni qutbga emas, undan uzoqqa itargan boʻlar edi.',
    'Гомологичные хромосомы расходятся: их тянут укорачивающиеся нити':
      'Gomologik xromosomalar ajraladi: ularni qisqarayotgan iplar tortadi',
    'В митозе гомологичные хромосомы не отходят друг от друга к разным полюсам.':
      'Mitozda gomologik xromosomalar bir-biridan turli qutblarga uzoqlashmaydi.',
    'Гомологичные хромосомы расходятся: их толкают удлиняющиеся нити':
      'Gomologik xromosomalar ajraladi: ularni uzayayotgan iplar itaradi',
    'Анафаза: к полюсам': 'Anafaza: qutblarga',
    'Нити веретена укорачиваются и тянут сестринские хроматиды — теперь дочерние хромосомы — к противоположным полюсам, центромерой вперёд. Клетка вытягивается. <b>4n4c</b>.':
      'Boʻlinish duki iplari qisqaradi va qardosh xromatidalarni — endi qiz xromosomalarni — qarama-qarshi qutblarga, sentromerasi oldinda holda tortadi. Hujayra choʻziladi. <b>4n4c</b>.',
    'телофаза: два ядра': 'telofaza: ikkita yadro',
    'Хромосомы у полюсов, начинается телофаза. Что происходит дальше?':
      'Xromosomalar qutblarda, telofaza boshlanadi. Keyin nima sodir boʻladi?',
    'Хромосомы деспирализуются, у каждого полюса собирается ядро 2n2c':
      'Xromosomalar despirallashadi, har bir qutbda 2n2c yadro yigʻiladi',
    'Хромосомы деспирализуются, у каждого полюса собирается ядро 2n4c':
      'Xromosomalar despirallashadi, har bir qutbda 2n4c yadro yigʻiladi',
    'Хромосомы у полюсов однохроматидные: на каждую — одна молекула ДНК.':
      'Qutblardagi xromosomalar bir xromatidalik: har biriga bitta DNK molekulasi toʻgʻri keladi.',
    'Хромосомы спирализуются сильнее, у каждого полюса собирается ядро 2n2c':
      'Xromosomalar kuchliroq spirallashadi, har bir qutbda 2n2c yadro yigʻiladi',
    'В ядре неделящейся клетки ДНК не спирализована.':
      'Boʻlinmayotgan hujayra yadrosida DNK spirallashmagan boʻladi.',
    'Хромосомы спирализуются сильнее, у каждого полюса собирается ядро 2n4c':
      'Xromosomalar kuchliroq spirallashadi, har bir qutbda 2n4c yadro yigʻiladi',
    'Телофаза: два ядра': 'Telofaza: ikkita yadro',
    'Хромосомы деспирализуются, вокруг них собираются ядерные оболочки, появляются ядрышки, веретено разбирается. В каждом новом ядре — <b>2n2c</b>.':
      'Xromosomalar despirallashadi, ular atrofida yadro qobiqlari yigʻiladi, yadrochalar paydo boʻladi, boʻlinish duki parchalanadi. Har bir yangi yadroda — <b>2n2c</b>.',
    'Телофаза. Животная клетка: два ядра по 2n2c. Что происходит дальше?':
      'Telofaza. Hayvon hujayrasi: 2n2c dan ikkita yadro. Keyin nima sodir boʻladi?',
    'Сократимое кольцо из микрофиламентов перетягивает клетку надвое':
      'Mikrofilamentlardan iborat qisqaruvchi halqa hujayrani tortib ikkiga boʻladi',
    'Сократимое кольцо из микротрубочек перетягивает клетку надвое':
      'Mikrotrubochkalardan iborat qisqaruvchi halqa hujayrani tortib ikkiga boʻladi',
    'Микротрубочки — материал веретена деления, а не кольца перетяжки.':
      'Mikrotrubochkalar — boʻlinish dukining materiali, tortuvchi halqaniki emas.',
    'Перегородка из микрофиламентов растёт между ядрами и делит клетку':
      'Mikrofilamentlardan iborat toʻsiq yadrolar orasida oʻsib hujayrani boʻladi',
    'Перегородка — новая клеточная стенка, а у животной клетки стенки нет.':
      'Toʻsiq — yangi hujayra devori, hayvon hujayrasida esa devor yoʻq.',
    'Перегородка из микротрубочек растёт между ядрами и делит клетку':
      'Mikrotrubochkalardan iborat toʻsiq yadrolar orasida oʻsib hujayrani boʻladi',
    'Сократимое кольцо из микрофиламентов (актин и миозин) перетягивает клетку надвое. Две клетки — с тем же набором, что у материнской: <b>2n2c</b>. У растений и грибов вместо перетяжки строится перегородка.':
      'Mikrofilamentlardan (aktin va miozin) iborat qisqaruvchi halqa hujayrani ikkiga tortib boʻladi. Ona hujayradagidek toʻplamga ega ikkita hujayra: <b>2n2c</b>. Oʻsimlik va zamburugʻlarda tortilish oʻrniga toʻsiq quriladi.',
    'Каждая молекула ДНК удваивается — хромосома становится двухроматидной: <b>2n2c → 2n4c</b>. Центросома тоже удваивается. Дальше — два деления подряд.':
      'Har bir DNK molekulasi ikkilanadi — xromosoma ikki xromatidalik boʻladi: <b>2n2c → 2n4c</b>. Sentrosoma ham ikkilanadi. Keyin — ketma-ket ikkita boʻlinish.',
    'ДНК удвоилась — 2n4c. С чего начинается профаза I?':
      'DNK ikkilandi — 2n4c. Profaza I nimadan boshlanadi?',
    'Профаза I: спирализация': 'Profaza I: spirallashuv',
    'Хроматин спирализуется — видны хромосомы из двух сестринских хроматид. Ядрышко разбирается и исчезает. <b>2n4c</b>.':
      'Xromatin spirallashadi — ikkita qardosh xromatidadan iborat xromosomalar koʻrinadi. Yadrocha parchalanadi va yoʻqoladi. <b>2n4c</b>.',
    'Профаза I. Хромосомы спирализовались. Что происходит дальше?':
      'Profaza I. Xromosomalar spirallashdi. Keyin nima sodir boʻladi?',
    'Гомологичные хромосомы сближаются попарно — образуются биваленты':
      'Gomologik xromosomalar juft-juft boʻlib yaqinlashadi — bivalentlar hosil boʻladi',
    'Гомологичные хромосомы сливаются в одну — образуются биваленты':
      'Gomologik xromosomalar bittaga qoʻshiladi — bivalentlar hosil boʻladi',
    'Хромосомы бивалента не сливаются: в нём две хромосомы и четыре хроматиды.':
      'Bivalent xromosomalari qoʻshilib ketmaydi: unda ikkita xromosoma va toʻrtta xromatida bor.',
    'Сестринские хроматиды сближаются попарно — образуются биваленты':
      'Qardosh xromatidalar juft-juft boʻlib yaqinlashadi — bivalentlar hosil boʻladi',
    'Сестринские хроматиды и так соединены центромерой.':
      'Qardosh xromatidalar shundoq ham sentromera bilan birikkan.',
    'Сестринские хроматиды сливаются в одну — образуются биваленты':
      'Qardosh xromatidalar bittaga qoʻshiladi — bivalentlar hosil boʻladi',
    'Сестринские хроматиды не сливаются: в хромосоме их так и остаётся две.':
      'Qardosh xromatidalar qoʻshilib ketmaydi: xromosomada ular ikkitaligicha qoladi.',
    'Гомологичные хромосомы — одна от матери, другая от отца — сближаются и ложатся рядом (конъюгация). Образуются биваленты (тетрады): 2 хромосомы, 4 хроматиды. В митозе этого нет. <b>2n4c</b>.':
      'Gomologik xromosomalar — biri onadan, ikkinchisi otadan — yaqinlashadi va yonma-yon yotadi (konyugatsiya). Bivalentlar (tetradalar) hosil boʻladi: 2 ta xromosoma, 4 ta xromatida. Mitozda bunday boʻlmaydi. <b>2n4c</b>.',
    'Профаза I. Образовался бивалент. Что происходит в нём дальше?':
      'Profaza I. Bivalent hosil boʻldi. Unda keyin nima sodir boʻladi?',
    'Несестринские хроматиды обмениваются участками':
      'Qardosh boʻlmagan xromatidalar qismlar bilan almashadi',
    'Несестринские хроматиды теряют участки':
      'Qardosh boʻlmagan xromatidalar qismlarini yoʻqotadi',
    'Хроматиды не теряют участков — иначе гаметам не хватало бы генов.':
      'Xromatidalar qismlarini yoʻqotmaydi — aks holda gametalarga genlar yetishmagan boʻlar edi.',
    'Сестринские хроматиды обмениваются участками':
      'Qardosh xromatidalar qismlar bilan almashadi',
    'Сестринские хроматиды — копии: от обмена между ними ничего бы не изменилось.':
      'Qardosh xromatidalar — nusxalar: ular orasidagi almashishdan hech narsa oʻzgarmagan boʻlar edi.',
    'Сестринские хроматиды теряют участки':
      'Qardosh xromatidalar qismlarini yoʻqotadi',
    'Несестринские хроматиды гомологичных хромосом перекрещиваются (хиазма) и обмениваются участками — кроссинговер. Теперь в хромосоме есть участки и от матери, и от отца.':
      'Gomologik xromosomalarning qardosh boʻlmagan xromatidalar kesishadi (xiazma) va qismlar bilan almashadi — krossingover. Endi xromosomada onadan ham, otadan ham olingan qismlar bor.',
    'Профаза I. Кроссинговер прошёл. Что происходит дальше?':
      'Profaza I. Krossingover oʻtdi. Keyin nima sodir boʻladi?',
    'Конец профазы I': 'Profaza I oxiri',
    'Ядерная оболочка распадается на обрывки, центросомы расходятся к полюсам, между ними растут нити веретена деления. <b>2n4c</b>.':
      'Yadro qobigʻi boʻlaklarga parchalanadi, sentrosomalar qutblarga tarqaladi, ular orasida boʻlinish duki iplari oʻsadi. <b>2n4c</b>.',
    'нити от одного полюса': 'bitta qutbdan iplar',
    'Оболочки ядра нет, начинается метафаза I. Что происходит дальше?':
      'Yadro qobigʻi yoʻq, metafaza I boshlanadi. Keyin nima sodir boʻladi?',
    'К центромере каждой хромосомы прикрепляются нити одного полюса':
      'Har bir xromosomaning sentromerasiga bitta qutb iplari birikadi',
    'К центромере каждой хромосомы прикрепляются нити обоих полюсов':
      'Har bir xromosomaning sentromerasiga ikkala qutb iplari birikadi',
    'Нити от обоих полюсов к каждой хромосоме — так в митозе, не в мейозе I.':
      'Har bir xromosomaga ikkala qutbdan iplar — bu mitozda, meyoz I da emas.',
    'К концам каждой хромосомы прикрепляются нити одного полюса':
      'Har bir xromosomaning uchlariga bitta qutb iplari birikadi',
    'К концам каждой хромосомы прикрепляются нити обоих полюсов':
      'Har bir xromosomaning uchlariga ikkala qutb iplari birikadi',
    'Нити веретена прикрепляются к центромере каждой хромосомы бивалента — только от одного из полюсов (в митозе — от обоих). <b>2n4c</b>.':
      'Boʻlinish duki iplari bivalentning har bir xromosomasi sentromerasiga birikadi — faqat bitta qutbdan (mitozda — ikkalasidan). <b>2n4c</b>.',
    'биваленты на экваторе': 'bivalentlar ekvatorda',
    'Метафаза I. Нити прикрепились к бивалентам. Что происходит дальше?':
      'Metafaza I. Iplar bivalentlarga birikdi. Keyin nima sodir boʻladi?',
    'Биваленты выстраиваются по экватору клетки':
      'Bivalentlar hujayra ekvatori boʻylab tiziladi',
    'Биваленты собираются у одного из полюсов':
      'Bivalentlar qutblardan birida toʻplanadi',
    'Хромосомы бивалента держат нити разных полюсов — к одному он не уйдёт.':
      'Bivalent xromosomalarini turli qutblar iplari ushlab turadi — bittasiga u ketib qolmaydi.',
    'Хромосомы поодиночке выстраиваются по экватору':
      'Xromosomalar yakka holda ekvatorda tiziladi',
    'Гомологичные хромосомы соединились в пары ещё в профазе I.':
      'Gomologik xromosomalar hali profaza I dayoq juftlarga birikkan.',
    'Хромосомы поодиночке собираются у одного из полюсов':
      'Xromosomalar yakka holda qutblardan birida toʻplanadi',
    'Метафаза I: биваленты на экваторе': 'Metafaza I: bivalentlar ekvatorda',
    'Биваленты выстраиваются по экватору — метафазная пластинка. В митозе на экваторе стоят отдельные хромосомы, а здесь — пары гомологичных. <b>2n4c</b>.':
      'Bivalentlar ekvator boʻylab tiziladi — metafaza plastinkasi. Mitozda ekvatorda alohida xromosomalar turadi, bu yerda esa — gomologik xromosomalar juftlari. <b>2n4c</b>.',
    'Биваленты на экваторе, начинается анафаза I. Что происходит дальше?':
      'Bivalentlar ekvatorda, anafaza I boshlanadi. Keyin nima sodir boʻladi?',
    'Гомологичные хромосомы расходятся к полюсам, центромеры не делятся':
      'Gomologik xromosomalar qutblarga ajraladi, sentromeralar boʻlinmaydi',
    'Гомологичные хромосомы расходятся к полюсам, центромеры делятся':
      'Gomologik xromosomalar qutblarga ajraladi, sentromeralar boʻlinadi',
    'К полюсу уходит целая хромосома бивалента — с обеими хроматидами.':
      'Qutbga bivalentning butun xromosomasi — ikkala xromatidasi bilan birga ketadi.',
    'Сестринские хроматиды расходятся к полюсам, центромеры делятся':
      'Qardosh xromatidalar qutblarga ajraladi, sentromeralar boʻlinadi',
    'В мейозе I сестринские хроматиды остаются вместе.':
      'Meyoz I da qardosh xromatidalar birga qoladi.',
    'Сестринские хроматиды расходятся к полюсам, центромеры не делятся':
      'Qardosh xromatidalar qutblarga ajraladi, sentromeralar boʻlinmaydi',
    'Анафаза I: расходятся гомологи': 'Anafaza I: gomologlar ajraladi',
    'Биваленты распадаются: гомологичные хромосомы случайным образом расходятся к полюсам. Центромеры не делятся — хромосомы остаются двухроматидными. Набор не меняется — <b>2n4c</b>.':
      'Bivalentlar ajraladi: gomologik xromosomalar tasodifiy tarzda qutblarga tarqaladi. Sentromeralar boʻlinmaydi — xromosomalar ikki xromatidalikligicha qoladi. Toʻplam oʻzgarmaydi — <b>2n4c</b>.',
    'итог мейоза I: 1n2c': 'meyoz I natijasi: 1n2c',
    'Телофаза I. Хромосомы собрались у полюсов. Что получится в итоге?':
      'Telofaza I. Xromosomalar qutblarda toʻplandi. Natijada nima hosil boʻladi?',
    'Получаются две клетки по 1n2c, хромосомы в них двухроматидные':
      '1n2c dan ikkita hujayra hosil boʻladi, ulardagi xromosomalar ikki xromatidalik',
    'Получаются две клетки по 1n1c, хромосомы в них однохроматидные':
      '1n1c dan ikkita hujayra hosil boʻladi, ulardagi xromosomalar bir xromatidalik',
    'Хроматиды в мейозе I не разделялись — хромосомы остались двухроматидными.':
      'Meyoz I da xromatidalar boʻlinmagan — xromosomalar ikki xromatidalikligicha qolgan.',
    'Получаются две клетки по 2n4c, хромосомы в них двухроматидные':
      '2n4c dan ikkita hujayra hosil boʻladi, ulardagi xromosomalar ikki xromatidalik',
    'Гомологичные хромосомы разошлись по разным клеткам — пар в клетке нет.':
      'Gomologik xromosomalar turli hujayralarga ajralgan — hujayrada juftlar yoʻq.',
    'Получаются две клетки по 2n2c, хромосомы в них однохроматидные':
      '2n2c dan ikkita hujayra hosil boʻladi, ulardagi xromosomalar bir xromatidalik',
    'Телофаза I: две клетки': 'Telofaza I: ikkita hujayra',
    'Образуются ядра, цитоплазма делится: две гаплоидные клетки с двухроматидными хромосомами — <b>1n2c</b> в каждой. Это итог мейоза I — редукционного деления.':
      'Yadrolar hosil boʻladi, sitoplazma boʻlinadi: ikki xromatidalik xromosomali ikkita gaploid hujayra — har birida <b>1n2c</b>. Bu meyoz I — reduksion boʻlinish natijasidir.',
    'Мейоз I закончился: две клетки по 1n2c. Что происходит в интеркинезе?':
      'Meyoz I tugadi: 1n2c dan ikkita hujayra. Interkinezda nima sodir boʻladi?',
    'ДНК не удваивается, центросомы удваиваются':
      'DNK ikkilanmaydi, sentrosomalar ikkilanadi',
    'ДНК удваивается, центросомы удваиваются':
      'DNK ikkilanadi, sentrosomalar ikkilanadi',
    'Хромомы и так двухроматидные — копировать ДНК ещё раз незачем.':
      'Xromosomalar shundoq ham ikki xromatidalik — DNK ni yana nusxalashga hojat yoʻq.',
    'Хромосомы и так двухроматидные — копировать ДНК ещё раз незачем.':
      'Xromosomalar shundoq ham ikki xromatidalik — DNK ni yana nusxalashga hojat yoʻq.',
    'ДНК не удваивается, центросомы не удваиваются':
      'DNK ikkilanmaydi, sentrosomalar ikkilanmaydi',
    'В каждой клетке одна центросома, а для деления нужны две.':
      'Har bir hujayrada bitta sentrosoma bor, boʻlinish uchun esa ikkita kerak.',
    'ДНК удваивается, центросомы не удваиваются':
      'DNK ikkilanadi, sentrosomalar ikkilanmaydi',
    'Короткий перерыв между делениями. Репликации нет — хромосомы уже двухроматидные. Центросомы удваиваются: без них клетке не поделиться. <b>1n2c</b>.':
      'Boʻlinishlar orasidagi qisqa tanaffus. Replikatsiya yoʻq — xromosomalar allaqachon ikki xromatidalik. Sentrosomalar ikkilanadi: ularsiz hujayra boʻlina olmaydi. <b>1n2c</b>.',
    'В каждой клетке 1n2c и две центросомы. Что происходит в профазе II?':
      'Har bir hujayrada 1n2c va ikkita sentrosoma bor. Profaza II da nima sodir boʻladi?',
    'Хромосомы спирализуются, конъюгации и кроссинговера нет':
      'Xromosomalar spirallashadi, konyugatsiya va krossingover boʻlmaydi',
    'Хромосомы спирализуются, снова образуются биваленты':
      'Xromosomalar spirallashadi, yana bivalentlar hosil boʻladi',
    'Пар гомологов в клетке нет: они разошлись в мейозе I.':
      'Hujayrada gomolog juftlar yoʻq: ular meyoz I da ajralib ketgan.',
    'Хромосомы деспирализуются, конъюгации и кроссинговера нет':
      'Xromosomalar despirallashadi, konyugatsiya va krossingover boʻlmaydi',
    'После телофазы I хромосомы и так деспирализованы.':
      'Telofaza I dan keyin xromosomalar shundoq ham despirallashgan.',
    'Хромосомы деспирализуются, снова образуются биваленты':
      'Xromosomalar despirallashadi, yana bivalentlar hosil boʻladi',
    'Как в митозе: хромосомы спирализуются, ядрышко исчезает, ядерная оболочка распадается, центросомы расходятся к полюсам, растут нити веретена. Конъюгации и кроссинговера нет. <b>1n2c</b>.':
      'Xuddi mitozdagidek: xromosomalar spirallashadi, yadrocha yoʻqoladi, yadro qobigʻi parchalanadi, sentrosomalar qutblarga tarqaladi, boʻlinish duki iplari oʻsadi. Konyugatsiya va krossingover yoʻq. <b>1n2c</b>.',
    'Ядерной оболочки нет, веретено готово. Что происходит в метафазе II?':
      'Yadro qobigʻi yoʻq, boʻlinish duki tayyor. Metafaza II da nima sodir boʻladi?',
    'Хромосомы встают на экватор поодиночке, их тянут нити обоих полюсов':
      'Xromosomalar ekvatorga yakka holda turadi, ularni ikkala qutb iplari tortadi',
    'Хромосомы встают на экватор поодиночке, их тянут нити одного полюса':
      'Xromosomalar ekvatorga yakka holda turadi, ularni bitta qutb iplari tortadi',
    'Биваленты встают на экватор, их хромосомы тянут нити одного полюса':
      'Bivalentlar ekvatorga turadi, ularning xromosomalarini bitta qutb iplari tortadi',
    'Бивалентов нет: гомологичные хромосомы разошлись ещё в мейозе I.':
      'Bivalentlar yoʻq: gomologik xromosomalar hali meyoz I dayoq ajralib ketgan.',
    'Биваленты встают на экватор, их хромосомы тянут нити обоих полюсов':
      'Bivalentlar ekvatorga turadi, ularning xromosomalarini ikkala qutb iplari tortadi',
    'Хромосомы на экваторе, начинается анафаза II. Что происходит дальше?':
      'Xromosomalar ekvatorda, anafaza II boshlanadi. Keyin nima sodir boʻladi?',
    'Центромеры делятся — набор становится 2n2c':
      'Sentromeralar boʻlinadi — toʻplam 2n2c boʻladi',
    'Центромеры делятся — набор становится 1n1c':
      'Sentromeralar boʻlinadi — toʻplam 1n1c boʻladi',
    'Пока хроматиды в одной клетке, ДНК в ней не убавилось.':
      'Xromatidalar bitta hujayrada turar ekan, undagi DNK kamaymaydi.',
    'Центросомы делятся — набор становится 2n2c':
      'Sentrosomalar boʻlinadi — toʻplam 2n2c boʻladi',
    'Центросомы делятся — набор становится 1n1c':
      'Sentrosomalar boʻlinadi — toʻplam 1n1c boʻladi',
    'Анафаза II: центромеры делятся': 'Anafaza II: sentromeralar boʻlinadi',
    'Центромеры делятся: каждая хроматида становится самостоятельной хромосомой. Хромосом вдвое больше — <b>2n2c</b> в каждой из двух клеток.':
      'Sentromeralar boʻlinadi: har bir xromatida mustaqil xromosomaga aylanadi. Xromosomalar ikki baravar koʻp — ikkita hujayraning har birida <b>2n2c</b>.',
    'Анафаза II. Центромеры разделились — 2n2c. Что происходит дальше?':
      'Anafaza II. Sentromeralar boʻlindi — 2n2c. Keyin nima sodir boʻladi?',
    'Сестринские хроматиды расходятся к полюсам и различаются участками':
      'Qardosh xromatidalar qutblarga ajraladi va qismlari bilan farqlanadi',
    'Сестринские хроматиды расходятся к полюсам и не различаются, как в митозе':
      'Qardosh xromatidalar qutblarga ajraladi va xuddi mitozdagidek farqlanmaydi',
    'После кроссинговера сестринские хроматиды больше не копии друг друга.':
      'Krossingoverdan keyin qardosh xromatidalar endi bir-birining nusxasi emas.',
    'Гомологичные хромосомы расходятся к полюсам и различаются участками':
      'Gomologik xromosomalar qutblarga ajraladi va qismlari bilan farqlanadi',
    'Гомологичных хромосом в этой клетке нет: они разошлись в мейозе I.':
      'Bu hujayrada gomologik xromosomalar yoʻq: ular meyoz I da ajralib ketgan.',
    'Гомологичные хромосомы расходятся к полюсам и не различаются, как в митозе':
      'Gomologik xromosomalar qutblarga ajraladi va xuddi mitozdagidek farqlanmaydi',
    'Анафаза II: к полюсам': 'Anafaza II: qutblarga',
    'Сестринские хроматиды расходятся к полюсам второго деления. После кроссинговера они различаются — участки от матери и от отца в них разные. <b>2n2c</b>.':
      'Qardosh xromatidalar ikkinchi boʻlinish qutblariga ajraladi. Krossingoverdan keyin ular farqlanadi — ulardagi ona va otadan kelgan qismlar har xil. <b>2n2c</b>.',
    'итог мейоза: 1n1c': 'meyoz natijasi: 1n1c',
    'Телофаза II. Хроматиды разошлись к полюсам. Что получится в итоге?':
      'Telofaza II. Xromatidalar qutblarga ajraldi. Natijada nima hosil boʻladi?',
    'Образуются четыре клетки, в каждой 1n1c':
      'Toʻrtta hujayra hosil boʻladi, har birida 1n1c',
    'Образуются четыре клетки, в каждой 2n2c':
      'Toʻrtta hujayra hosil boʻladi, har birida 2n2c',
    'Хроматиды разойдутся по разным клеткам — хромосом каждого вида будет по одной.':
      'Xromatidalar turli hujayralarga ajraladi — har bir turdagi xromosomadan bittadan boʻladi.',
    'Образуются две клетки, в каждой 1n1c':
      'Ikkita hujayra hosil boʻladi, har birida 1n1c',
    'Делятся обе клетки, получившиеся после мейоза I.':
      'Meyoz I dan keyin hosil boʻlgan ikkala hujayra ham boʻlinadi.',
    'Образуются две клетки, в каждой 2n2c':
      'Ikkita hujayra hosil boʻladi, har birida 2n2c',
    'Телофаза II: четыре клетки': 'Telofaza II: toʻrtta hujayra',
    'Хромосомы деспирализуются, образуются ядра, цитокинез. Итог мейоза — четыре гаплоидные клетки <b>1n1c</b>, у каждой своё сочетание генов: кроссинговер и случайное расхождение хромосом.':
      'Xromosomalar despirallashadi, yadrolar hosil boʻladi, sitokinez. Meyoz natijasi — toʻrtta gaploid hujayra <b>1n1c</b>, har birining oʻz genlar uygʻunligi: krossingover va xromosomalarning tasodifiy ajralishi.',
    'Хромосомы деспирализуются, образуются ядра, цитоплазма делится. Итог мейоза — четыре гаплоидные клетки <b>1n1c</b>, у каждой своё сочетание генов: кроссинговер и случайное расхождение хромосом.':
      'Xromosomalar despirallashadi, yadrolar hosil boʻladi, sitoplazma boʻlinadi. Meyoz natijasi — toʻrtta gaploid hujayra <b>1n1c</b>, har birining oʻz genlar uygʻunligi: krossingover va xromosomalarning tasodifiy ajralishi.',
    'центросома': 'sentrosoma',
    'две центросомы': 'ikkita sentrosoma',
    'центромеры разделились': 'sentromeralar boʻlindi',
    'нити укорачиваются': 'iplar qisqarmoqda',
    'дочерние хромосомы': 'qiz xromosomalar',
    'гомологичные хромосомы расходятся': 'gomologik xromosomalar ajralmoqda',
    'хромосомы двухроматидные: ДНК не удваивается':
      'xromosomalar ikki xromatidalik: DNK ikkilanmaydi',
    'центросомы удваиваются': 'sentrosomalar ikkilanmoqda',
    'нити от обоих полюсов': 'ikkala qutbdan iplar',
    'участки после кроссинговера': 'krossingoverdan keyingi qismlar',
    'гомологичные хромосомы сближаются': 'gomologik xromosomalar yaqinlashmoqda',
    'бивалент|2 хромосомы': 'bivalent|2 ta xromosoma',
    'хромосома|2 хроматиды': 'xromosoma|2 ta xromatida',
    'несестринские хроматиды': 'qardosh boʻlmagan xromatidalar',
    'обмен участками — кроссинговер': 'qismlar almashishi — krossingover',
    'если бы хромосома была спирализована': 'agar xromosoma spirallashgan boʻlsa',
    'если бы хромосомы были спирализованы': 'agar xromosomalar spirallashgan boʻlsa',
    'однохроматидная': 'bir xromatidalik',
    'двухроматидная': 'ikki xromatidalik',
    'одинаковых нет': 'bir xillari yoʻq',
    'одинаковых по две': 'ikkitadan bir xil',
    'одинаковых по три': 'uchtadan bir xil',
    'одинаковых по четыре': 'toʻrttadan bir xil',
    'одинаковых по шесть': 'oltitadan bir xil',
    'одинаковых по восемь': 'sakkiztadan bir xil',
    'Тренировка пройдена: митоз завершён': 'Mashq yakunlandi: mitoz tugallandi',
    'Тренировка пройдена: мейоз завершён': 'Mashq yakunlandi: meyoz tugallandi',

    // ── Chromosome Set (chromosome-set) DOM & JS ───────────────────────────
    'Значок: хромосома в клетке': 'Belgisi: hujayradagi xromosoma',
    'Вопросы к рисунку': 'Rasmga oid savollar',
    'Делящаяся клетка': 'Boʻlinayotgan hujayra',
    'митоза': 'mitozning',
    'мейоза I': 'meyoz I ning',
    'мейоза II': 'meyoz II ning',
    'гаплоидной': 'gaploid',
    'диплоидной': 'diploid',
    'триплоидной': 'triploid',
    'тетраплоидной': 'tetraploid',
    'оболочка ядра распадается → <b>профаза</b>': 'yadro qobigʻi parchalanmoqda → <b>profaza</b>',
    'хромосомы на экваторе → <b>метафаза</b>': 'xromosomalar ekvatorda → <b>metafaza</b>',
    'хромосомы расходятся к полюсам → <b>анафаза</b>': 'xromosomalar qutblarga ajralmoqda → <b>anafaza</b>',
    'образуются два ядра → <b>телофаза</b>': 'ikkita yadro hosil boʻlmoqda → <b>telofaza</b>',
    'гомологи есть, но лежат поодиночке, не парами → <b>митоз</b> (в профазе I — пары-биваленты, в мейозе II гомологов нет)':
      'gomologlar bor, ammo juft boʻlib emas, yakka-yakka yotibdi → <b>mitoz</b> (profaza I da — bivalent juftlar, meyoz II da gomologlar yoʻq)',
    'гомологи на экваторе поодиночке, не парами → <b>митоз</b> (в метафазе I — пары-биваленты, в мейозе II гомологов нет)':
      'gomologlar ekvatorda yakka holda, juft boʻlmasdan → <b>mitoz</b> (metafaza I da — bivalent juftlar, meyoz II da gomologlar yoʻq)',
    'у каждого полюса есть гомологи → <b>митоз</b> (в анафазе I и II у полюса гомологов нет)':
      'har bir qutbda gomologlar bor → <b>mitoz</b> (anafaza I va II da qutbda gomologlar yoʻq)',
    'в каждом ядре есть гомологи → <b>митоз</b> (в телофазе I и II гомологов в ядре нет)':
      'har bir yadroda gomologlar bor → <b>mitoz</b> (telofaza I va II da yadroda gomologlar yoʻq)',
    'гомологи сближены парами — биваленты → <b>мейоз I</b> (в митозе гомологи поодиночке, в мейозе II их нет)':
      'gomologlar juft boʻlib yaqinlashgan — bivalentlar → <b>meyoz I</b> (mitozda gomologlar yakka holda, meyoz II da ular yoʻq)',
    'на экваторе пары гомологов — биваленты → <b>мейоз I</b> (в митозе и мейозе II хромосомы стоят поодиночке)':
      'ekvatorda gomologlar juftlari — bivalentlar → <b>meyoz I</b> (mitoz va meyoz II da xromosomalar yakka turadi)',
    'к полюсам расходятся гомологи, они двухроматидные → <b>мейоз I</b> (в митозе и мейозе II — однохроматидные)':
      'qutblarga gomologlar ajralmoqda, ular ikki xromatidalik → <b>meyoz I</b> (mitoz va meyoz II da — bir xromatidalik)',
    'гомологов нет, а клетка исходно 2<i>n</i> — значит, они разошлись в мейозе I → <b>мейоз II</b> (у исходно <i>n</i> был бы митоз)':
      'gomologlar yoʻq, hujayra esa dastlab 2<i>n</i> — demak, ular meyoz I da ajralgan → <b>meyoz II</b> (dastlab <i>n</i> boʻlganda mitoz boʻlar edi)',
    'у полюса гомологов нет, хромосомы однохроматидные, клетка исходно 2<i>n</i> → <b>мейоз II</b> (в анафазе I — двухроматидные)':
      'qutbda gomologlar yoʻq, xromosomalar bir xromatidalik, hujayra dastlab 2<i>n</i> → <b>meyoz II</b> (anafaza I da — ikki xromatidalik)',
    'гомологов нет — они разошлись в мейозе I → <b>мейоз II</b> (в профазе I гомологи лежат парами)':
      'gomologlar yoʻq — ular meyoz I da ajralgan → <b>meyoz II</b> (profaza I da gomologlar juft boʻlib yotadi)',
    'гомологов нет — они разошлись в мейозе I → <b>мейоз II</b> (в метафазе I на экваторе пары гомологов)':
      'gomologlar yoʻq — ular meyoz I da ajralgan → <b>meyoz II</b> (metafaza I da ekvatorda gomologlar juftlari)',
    'к полюсам идут однохроматидные хромосомы → <b>мейоз II</b> (в анафазе I — двухроматидные)':
      'qutblarga bir xromatidalik xromosomalar ketmoqda → <b>meyoz II</b> (anafaza I da — ikki xromatidalik)',
    'гомологов нет; исходно гаплоидная клетка делится только митозом → <b>митоз</b> (у исходно 2<i>n</i> такой рисунок — мейоз II)':
      'gomologlar yoʻq; dastlab gaploid hujayra faqat mitoz bilan boʻlinadi → <b>mitoz</b> (dastlab 2<i>n</i> boʻlganda bunday rasm — meyoz II)',
    '<b>Митоз</b> в клетке <b>полиплоидного</b> растения.':
      '<b>Poliploid</b> oʻsimlik hujayrasida <b>mitoz</b>.',
    'Клетка делится <b>митозом</b>.': 'Hujayra <b>mitoz</b> bilan boʻlinadi.',
    'Клетка делится <b>мейозом</b>.': 'Hujayra <b>meyoz</b> bilan boʻlinadi.',
    'гаплоидная': 'gaploid',
    'триплоидная': 'triploid',
    'тетраплоидная': 'tetraploid',
    'Набор хромосом и ДНК <small>— в каждом новом ядре</small>':
      'Xromosomalar va DNK toʻplami <small>— har bir yangi yadroda</small>',
    'Набор хромосом и ДНК': 'Xromosomalar va DNK toʻplami',
    'Фаза деления': 'Boʻlinish fazasi',
    'Тип деления': 'Boʻlinish turi',
    'тип деления дан в условии': 'boʻlinish turi shartda berilgan',
    'Набор': 'Toʻplam',
    'Без единой ошибки. Новый раунд — новые рисунки.':
      'Bitta ham xatosiz. Yangi raund — yangi rasmlar.',
    'Ошибки — ниже. «Повторить ошибки» — те же случаи, но с новыми рисунками.':
      'Xatolar — quyida. «Xatolarni takrorlash» — oʻsha holatlar, lekin yangi rasmlar bilan.',
    'Митоз диплоидной клетки': 'Diploid hujayra mitozi',
    'Митоз гаплоидной клетки': 'Gaploid hujayra mitozi',
    'Митоз полиплоидной клетки': 'Poliploid hujayra mitozi',
    '<small>в каждом новом ядре</small>': '<small>har bir yangi yadroda</small>',
    'Сбросить сохранённую статистику по всем случаям?':
      'Barcha holatlar boʻyicha saqlangan statistika tiklansinmi?'
  };

  var REGEX = [
    // chromosomes dynamic labels
    [/^хромосом:\s*(\d+)$/, function (_, n) { return 'xromosomalar: ' + n; }],
    [/^от мамы:\s*(.+)$/, function (_, m) { return 'onadan: ' + m; }],
    [/^от папы:\s*(.+)$/, function (_, p) { return 'otadan: ' + p; }],

    // cell-division dynamic end note
    [/^Две клетки с таким же набором хромосом,\s*как у материнской:\s*(.+)$/, function (_, nc) {
      return 'Ona hujayradagidek xromosoma toʻplamiga ega ikkita hujayra: ' + nc;
    }],

    // chromosome-set dynamic templates
    [/^<svg class="cellpic" viewBox="([^"]+)" xmlns="([^"]+)" role="img" aria-label="Делящаяся клетка">$/, function (_, vb, ns) {
      return '<svg class="cellpic" viewBox="' + vb + '" xmlns="' + ns + '" role="img" aria-label="Boʻlinayotgan hujayra">';
    }],
    [/^в ядре гомологов нет,\s*хромосомы двухроматидные → <b>мейоз I<\/b> \(в телофазе II было бы (.*?)\)$/, function (_, fm) {
      return 'yadroda gomologlar yoʻq, xromosomalar ikki xromatidalik → <b>meyoz I</b> (telofaza II da ' + fm + ' boʻlar edi)';
    }],
    [/^в ядре гомологов нет,\s*хромосомы однохроматидные,\s*клетка исходно 2<i>n<\/i> → <b>мейоз II<\/b> \(в телофазе I было бы (.*?)\)$/, function (_, fm) {
      return 'yadroda gomologlar yoʻq, xromosomalar bir xromatidalik, hujayra dastlab 2<i>n</i> → <b>meyoz II</b> (telofaza I da ' + fm + ' boʻlar edi)';
    }],
    [/^в ядре однохроматидные хромосомы → <b>мейоз II<\/b> \(в телофазе I было бы (.*?)\)$/, function (_, fm) {
      return 'yadroda bir xromatidalik xromosomalar → <b>meyoz II</b> (telofaza I da ' + fm + ' boʻlar edi)';
    }],
    [/^Клетка исходно <b>(гаплоидная|диплоидная|триплоидная|тетраплоидная)<\/b>\.$/, function (_, p) {
      return 'Hujayra dastlab <b>' + tr(p) + '</b>.';
    }],
    [/^(\d+)\s*<small>из\s+(\d+)\s+(ответа|ответов)\s+верно<\/small>$/, function (_, ok, n) {
      return ok + ' <small>' + n + ' ta javobdan toʻgʻri</small>';
    }],
    [/^([^:]+):\s*(\d+)\s+из\s+(\d+)$/, function (_, k, a, b) {
      return tr(k) + ': ' + b + ' tadan ' + a;
    }],
    [/^Верно без ошибок:\s*(\d+)\s*·\s*были ошибки:\s*(\d+)\s*·\s*не встречалось:\s*(\d+)$/, function (_, g, err, un) {
      return 'Xatosiz toʻgʻri: ' + g + ' · xatolar boʻlgan: ' + err + ' · uchramagan: ' + un;
    }],
    [/^(в одном ядре|у обоих полюсов)\s+(.+)$/, function (_, place, desc) {
      var pUz = place === 'в одном ядре' ? 'bitta yadroda' : 'ikkala qutbda';
      return pUz + ' ' + tr(desc);
    }]
  ];

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
