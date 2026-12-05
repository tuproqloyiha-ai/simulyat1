/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 3A
   Covers: cell-structure, endosymbiosis, secretory-pathway.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  var DICT = {
    // ── Cell Structure (cell-structure) ────────────────────────────────────
    'Логотип: клетка с ядром, митохондрией и лизосомой': 'Logotip: yadroli, mitoxondriyali va lizosomali hujayra',
    'Учебная сцена: строение клетки': 'Oʻquv sahnasi: hujayra tuzilishi',
    'Тип клетки': 'Hujayra turi',
    'Клетка с ядром, органоидами и включениями: её можно двигать, приближать и нажимать на части':
      'Yadroli, organoidli va kiritmali hujayra: uni surish, yaqinlashtirish va qismlariga bosish mumkin',
    'Клеточная стенка бактерии': 'Bakteriya hujayra devori',
    'Грамположительная бактерия: толстая стенка из муреина': 'Gram-musbat bakteriya: mureindan iborat qalin devor',
    'Грамотрицательная бактерия: тонкий слой муреина и наружная мембрана':
      'Gram-manfiy bakteriya: yupqa murein qatlami va tashqi membrana',
    'Показать всю клетку': 'Butun hujayrani koʻrsatish',
    'Процессы в бактериальной клетке': 'Bakteriya hujayrasidagi jarayonlar',
    'Клеточная стенка из хитина и относительно крупная вакуоль с клеточным соком. Пластид нет: грибы — гетеротрофы, питаются всасыванием. Запасной углевод — гликоген, как у животных.':
      'Xitindan iborat hujayra devori va hujayra shirasi bilan nisbatan yirik vakuol. Plastidalar yoʻq: zamburugʻlar — geterotroflar, shimish orqali oziqlanadi. Zaxira uglevod — hayvonlardagi kabi glikogen.',
    'Оформленного ядра и мембранных органоидов нет: кольцевая ДНК лежит прямо в цитоплазме, это нуклеоид. Рибосомы мелкие, 70S, стенка из муреина, микротрубочек нет. Размножается делением надвое, без митоза и мейоза.':
      'Shakllangan yadro va membranali organoidlar yoʻq: halqasimon DNK toʻgʻridan-toʻgʻri sitoplazmada yotadi — bu nukleoid. Ribosomalari mayda (70S), devori mureindan, mikronaychalar yoʻq. Mitoz va meyozsiz ikkiga boʻlinish orqali koʻpayadi.',
    'Внутренняя среда': 'Ichki muhit',
    'Полужидкое содержимое клетки: гиалоплазма (цитозоль) с растворёнными белками, сахарами и солями, а в ней — органоиды и включения. Мембраны делят клетку на отсеки — компартменты, и несовместимые реакции идут раздельно.':
      'Hujayraning yarim suyuq tarkibi: erigan oqsillar, qandlar va tuzlarga ega gialoplazma (sitozol), uning ichida esa organoidlar va kiritmalar joylashgan. Membranalar hujayrani boʻlimlarga — kompartmentlarga ajratadi, bir-biriga zid reaksiyalar alohida boradi.',
    'Полужидкое содержимое клетки: гиалоплазма с органоидами и включениями. В растительной клетке её оттесняет к стенке вакуоль. Видно, как цитоплазма течёт по кругу и несёт хлоропласты и митохондрии — это циклоз.':
      'Hujayraning yarim suyuq tarkibi: organoidlar va kiritmalarga ega gialoplazma. Oʻsimlik hujayrasida uni vakuol devor tomonga siqib qoʻyadi. Sitoplazma aylana boʻylab oqib, xloroplastlar va mitoxondriyalarni olib yurishi koʻrinadi — bu sikloz.',
    'Оболочка клетки': 'Hujayra qobigʻi',
    'Плазматическая мембрана': 'Plazmatik membrana',
    'Плазмалемма — бислой фосфолипидов с белками. Отделяет клетку от среды и пропускает вещества избирательно. С ней сливаются секреторные пузырьки — экзоцитоз; при эндоцитозе она впячивается и замыкает пузырёк внутри клетки.':
      'Plazmalemma — oqsilli fosfolipid qoʻsh qavati. Hujayrani muhitdan ajratadi va moddalarni tanlab oʻtkazadi. U bilan sekretor pufakchalar qoʻshiladi — ekzotsitoz; endotsitozda esa u ichkariga botib, pufakchani hujayra ichiga yopadi.',
    'Гликокаликс': 'Glikokaliks',
    'Слой олигосахаридов — углеводных цепей — на наружной стороне мембраны животной клетки. Выполняет рецепторную функцию: по нему клетки узнают друг друга. Клеточной стенки у животных нет.':
      'Hayvon hujayrasi membranasining tashqi tomonidagi oligosaxaridlar — uglevod zanjirlari qatlami. Retseptor vazifasini bajaradi: hujayralar u orqali bir-birini taniydi. Hayvonlarda hujayra devori yoʻq.',
    'Микроворсинки': 'Mikrovorsinkalar',
    'Пальцевидные выросты клетки, покрытые мембраной. Внутри — пучок микрофиламентов (актин), а не микротрубочки, поэтому они не бьют, как реснички. Увеличивают поверхность клетки, например всасывающую в кишечнике.':
      'Membrana bilan qoplangan barmoqsimon hujayra oʻsimtalari. Ichida mikronaychalar emas, mikrofilamentlar dastasi (aktin) bor, shuning uchun ular kiprikchalardek tebranmaydi. Hujayra yuzasini, masalan ichakdagi soʻrish yuzasini oshiradi.',
    'Ядро — не органоид': 'Yadro — organoid emas',
    'Отдельная часть клетки, двумембранная структура. Хранит наследственную информацию (ДНК), управляет обменом веществ, ростом и делением клетки. Внутри — кариоплазма, хроматин и ядрышко; в оболочке — поры.':
      'Hujayraning alohida qismi, qoʻsh membranali tuzilma. Irsiy axborot (DNK)ni saqlaydi, moddalar almashinuvi, hujayra oʻsishi va boʻlinishini boshqaradi. Ichida karioplazma, xromatin va yadrocha; qobigʻida esa poralar bor.',
    'Часть ядра': 'Yadro qismi',
    'Ядерная оболочка': 'Yadro qobigʻi',
    'Кариолемма — две мембраны, между ними перинуклеарное пространство. Наружная мембрана покрыта рибосомами и переходит в шероховатую ЭПС, поэтому полость ЭПС сообщается с пространством между мембранами ядра.':
      'Kariolemma — ikkita membrana, ular orasida perinuklear boʻshliq bor. Tashqi membrana ribosomalar bilan qoplangan va donador EPT ga oʻtadi, shuning uchun EPT boʻshligʻi yadro membranalari orasidagi boʻshliq bilan tutashadi.',
    'Ядерная пора': 'Yadro porasi',
    'Отверстие в обеих мембранах ядра, закрытое белковым комплексом. Через поры из ядра выходят иРНК и субъединицы рибосом, а в ядро входят белки, нужные для его работы.':
      'Yadroning ikkala membranasidagi oqsil kompleksi bilan berkitilgan teshik. Poralar orqali yadrodan iRNK va ribosoma subbirliklari chiqadi, yadroga esa uning ishi uchun zarur oqsillar kiradi.',
    'Ядрышко': 'Yadrocha',
    'Плотное тельце без мембраны. Здесь из рРНК и белков собираются субъединицы рибосом; через поры они выходят в цитоплазму. В активно работающих клетках ядрышек бывает несколько.':
      'Membranasiz zich tanacha. Bu yerda rRNK va oqsillardan ribosoma subbirliklari yigʻiladi; ular poralar orqali sitoplazmaga chiqadi. Faol ishlaydigan hujayralarda yadrochalar bir nechta boʻlishi mumkin.',
    'Наследственный материал: ДНК, намотанная на белки-гистоны. Плотные тёмные участки неактивны, рыхлые светлые работают — с них идёт транскрипция. Перед делением хроматин уплотняется в хромосомы.':
      'Irsiy material: giston oqsillariga oʻralgan DNK. Zich toʻq qismlari nofaol, gʻovak yorugʻ qismlari ishlaydi — ulardan transkripsiya ketadi. Boʻlinishdan oldin xromatin xromosomalarga zichlashadi.',
    'Компартмент': 'Kompartment',
    'Кариоплазма': 'Karioplazma',
    'Ядерный сок — внутренняя среда ядра. В ней хроматин, ядрышко и ферменты синтеза ДНК и РНК: репликация и транскрипция идут здесь, отдельно от цитоплазмы.':
      'Yadro shirasi — yadroning ichki muhiti. Unda xromatin, yadrocha hamda DNK va RNK sintezi fermentlari joylashgan: replikatsiya va transkripsiya sitoplazmadan alohida holda shu yerda boradi.',
    'Двумембранный органоид': 'Qoʻsh membranali organoid',
    '«Энергетическая станция» клетки. Наружная мембрана гладкая, внутренняя образует кристы. Здесь органические вещества окисляются кислородом до CO₂ и H₂O, а энергия запасается в АТФ. Есть своя кольцевая ДНК и рибосомы 70S.':
      'Hujayraning «energetik stansiyasi». Tashqi membranasi silliq, ichkisi kristalar hosil qiladi. Bu yerda organik moddalar kislorod bilan CO₂ va H₂O gacha oksidlanadi, energiya esa ATF da toʻplanadi. Oʻzining halqasimon DNK si va 70S ribosomalari bor.',
    'Часть митохондрии': 'Mitoxondriya qismi',
    'Гладкая мембрана, которая отделяет митохондрию от цитоплазмы. Под ней — межмембранное пространство и внутренняя мембрана со складками-кристами.':
      'Mitoxondriyani sitoplazmadan ajratib turadigan silliq membrana. Uning ostida membranalararo boʻshliq va krista-burmali ichki membrana joylashgan.',
    'Щель между наружной и внутренней мембраной. Сюда дыхательная цепь перекачивает протоны H⁺; возвращаясь в матрикс через АТФ-синтазу, они дают энергию на синтез АТФ.':
      'Tashqi va ichki membrana orasidagi tirqish. Nafas olish zanjiri bu yerga H⁺ protonlarini haydaydi; ATF-sintaza orqali matriksga qaytib, ATF sintezi uchun energiya beradi.',
    'Кристы': 'Kristalar',
    'Складки внутренней мембраны — они увеличивают её площадь. На кристах сидят белки дыхательной цепи и АТФ-синтазы (грибовидные тела): здесь синтезируется АТФ.':
      'Ichki membrana burmalari — ular uning yuzasini oshiradi. Kristalarda nafas olish zanjiri oqsillari va ATF-sintazalar (qoʻziqorinsimon tanachalar) joylashgan: bu yerda ATF sintezlanadi.',
    'Белок-фермент на кристах, похожий на гриб: ножка в мембране, головка в матриксе. Через неё протоны H⁺ возвращаются из межмембранного пространства в матрикс, и энергия их тока идёт на синтез АТФ из АДФ и фосфата.':
      'Kristalardagi qoʻziqoringa oʻxshash oqsil-ferment: oyoqchasi membranada, boshchasi matriksda. U orqali H⁺ protonlari membranalararo boʻshliqdan matriksga qaytadi va ularning oqimi energiyasi ADF va fosfatdan ATF sintezlashga ketadi.',
    'Внутреннее содержимое митохондрии со щелочной средой (pH около 8). Здесь кольцевая ДНК, рибосомы 70S, РНК и ферменты цикла Кребса.':
      'Mitoxondriyaning ishqoriy muhitli (pH 8 atrofida) ichki tarkibi. Bu yerda halqasimon DNK, 70S ribosomalar, RNK va Krebs sikli fermentlari bor.',
    'Собственная ДНК митохондрии — кольцевая, как у бактерий. Это один из доводов теории эндосимбиоза: митохондрии произошли от аэробных бактерий.':
      'Mitoxondriyaning oʻz DNK si — bakteriyalarnikidek halqasimon. Bu endosimbioz nazariyasining dalillaridan biri: mitoxondriyalar aerob bakteriyalardan kelib chiqqan.',
    'Немембранный органоид': 'Membranasiz organoid',
    'Мелкие рибосомы, как у бактерий. Есть в митохондриях и пластидах и синтезируют белки, нужные самим этим органоидам.':
      'Bakteriyalarnikidek mayda ribosomalar. Mitoxondriya va plastidalarda boʻlib, shu organoidlarning oʻziga kerakli oqsillarni sintezlaydi.',
    'Одномембранный органоид': 'Bir membranali organoid',
    'Шероховатая ЭПС': 'Donador EPT',
    'Система мембранных цистерн с рибосомами 80S на внешней стороне. Синтезирует белки для мембран, лизосом и на экспорт; в полости ЭПС белки принимают нужную форму и в пузырьках уходят к аппарату Гольджи.':
      'Tashqi tomonida 80S ribosomalari boʻlgan membranali sisternalar sistemasi. Membranalar, lizosomalar va eksport uchun oqsillar sintezlaydi; EPT boʻshligʻida oqsillar kerakli shaklga kiradi va pufakchalarda Golji apparatiga joʻnaydi.',
    'Рибосомы на ЭПС': 'EPT dagi ribosomalar',
    'Рибосомы 80S на мембране ЭПС. Белок, который они синтезируют, сразу попадает в полость ЭПС: это белки для лизосом, мембран, вакуолей и для выведения из клетки.':
      'EPT membranasidagi 80S ribosomalar. Ular sintezlaydigan oqsil darhol EPT boʻshligʻiga tushadi: bular lizosomalar, membranalar, vakuollar uchun va hujayradan chiqariladigan oqsillardir.',
    'Группа рибосом': 'Ribosomalar guruhi',
    'Полисома': 'Polisoma',
    'Несколько рибосом на одной иРНК, прикреплённые к мембране шероховатой ЭПС. Каждая рибосома синтезирует свою молекулу белка, и белок сразу уходит в полость ЭПС — на экспорт, для мембран и лизосом.':
      'Donador EPT membranasiga birikkan bitta iRNK dagi bir nechta ribosomalar. Har bir ribosoma oʻz oqsil molekulasini sintezlaydi va oqsil darhol EPT boʻshligʻiga — eksport, membranalar va lizosomalar uchun oʻtadi.',
    'Полость ЭПС': 'EPT boʻshligʻi',
    'Внутреннее пространство ЭПС. Здесь новые белки принимают нужную форму и копятся до отправки в аппарат Гольджи. Полость ЭПС сообщается с пространством между мембранами ядра.':
      'EPT ning ichki boʻshligʻi. Bu yerda yangi oqsillar kerakli shaklga kiradi va Golji apparatiga yuborilgunga qadar toʻplanadi. EPT boʻshligʻi yadro membranalari orasidagi boʻshliq bilan tutashadi.',
    'Гладкая ЭПС': 'Silliq EPT',
    'Система мембранных каналов без рибосом, отходит от шероховатой ЭПС. Синтезирует липиды (в том числе фосфолипиды мембран) и углеводы — например, гликоген в печени; обезвреживает яды и запасает ионы Ca²⁺.':
      'Ribosomalarsiz membranali kanallar sistemasi, donador EPT dan ajralib chiqadi. Lipidlar (jumladan membrana fosfolipidlari) va uglevodlarni — masalan, jigarda glikogenni sintezlaydi; zaharlarni zararsizlantiradi va Ca²⁺ ionlarini zaxiralaydi.',
    'Стопка плоских цистерн. Принимает пузырьки из ЭПС, окончательно меняет белки (присоединяет углеводы), сортирует и упаковывает их в пузырьки, образует лизосомы. Видно, как пузырьки отшнуровываются и уходят к мембране.':
      'Yassi sisternalar toʻplami. EPT dan pufakchalarni qabul qiladi, oqsillarni yakuniy oʻzgartiradi (uglevodlar biriktiradi), saralaydi va pufakchalarga qadoqlaydi, lizosomalar hosil qiladi. Pufakchalar qanday uzilib membranaga ketishi koʻrinadi.',
    'Стопка плоских цистерн. Принимает пузырьки из ЭПС, окончательно меняет белки и упаковывает их в пузырьки. У растений ещё синтезирует полисахариды клеточной стенки — пузырьки несут их к мембране.':
      'Yassi sisternalar toʻplami. EPT dan pufakchalarni qabul qiladi, oqsillarni yakuniy oʻzgartiradi va pufakchalarga qadoqlaydi. Oʻsimliklarda yana hujayra devori polisaxaridlarini sintezlaydi — pufakchalar ularni membranaga olib boradi.',
    'Пузырёк с гидролитическими ферментами и кислой средой (pH около 5). Образуется в аппарате Гольджи. Сливается с эндосомой и переваривает пищу, а ещё — старые органоиды клетки (аутофагия).':
      'Gidrolitik fermentlar va kislotali muhitga (pH 5 atrofida) ega pufakcha. Golji apparatida hosil boʻladi. Endosoma bilan qoʻshilib oziqni, shuningdek hujayraning eski organoidlarini (autofagiya) hazm qiladi.',
    'Пероксисома': 'Peroksisoma',
    'Пузырёк с ферментами-окислителями. Каталаза разлагает пероксид водорода H₂O₂ до воды и кислорода; пероксисомы обезвреживают токсичные вещества и окисляют жирные кислоты. Тёмная сердцевина — скопление ферментов (кристаллоид).':
      'Oksidlovchi fermentli pufakcha. Katalaza vodorod peroksid H₂O₂ ni suv va kislorodga parchalaydi; peroksisomalar zaharli moddalarni zararsizlantiradi va yogʻ kislotalarini oksidlaydi. Toʻq oʻzak — fermentlar toʻplami (kristalloid).',
    'Временная везикула': 'Vaqtinchalik vezikula',
    'Транспортная везикула': 'Transport vezikulasi',
    'Пузырёк с белками, который отшнуровался от ЭПС. Он сольётся с цистерной аппарата Гольджи — так ЭПС и аппарат Гольджи обмениваются веществами.':
      'EPT dan uzilib chiqqan oqsilli pufakcha. U Golji apparati sisternasi bilan qoʻshiladi — EPT va Golji apparati moddalar bilan shunday almashinadi.',
    'Секреторная везикула': 'Sekretor vezikula',
    'Пузырёк из аппарата Гольджи с готовым веществом (например, гормоном). По микротрубочке он едет к мембране, сливается с ней и выпускает содержимое наружу — экзоцитоз.':
      'Tayyor modda (masalan, gormon) saqlovchi Golji apparatidan chiqqan pufakcha. U mikronaycha boʻylab membranaga boradi, u bilan qoʻshiladi va tarkibini tashqariga chiqaradi — ekzotsitoz.',
    'Пузырёк из аппарата Гольджи с полисахаридами для клеточной стенки. Он сливается с плазмалеммой и отдаёт содержимое в стенку — так она растёт и утолщается.':
      'Hujayra devori uchun polisaxaridlar saqlovchi Golji apparatidan chiqqan pufakcha. U plazmalemma bilan qoʻshiladi va tarkibini devorga beradi — devor shu tarzda oʻsadi va qalinlashadi.',
    'Пузырёк из аппарата Гольджи с ферментами. Он сливается с мембраной, ферменты выходят наружу и переваривают пищу вне клетки, а гриб всасывает готовые вещества.':
      'Fermentlar saqlovchi Golji apparatidan chiqqan pufakcha. U membrana bilan qoʻshiladi, fermentlar tashqariga chiqib oziqni hujayradan tashqarida hazm qiladi, zamburugʻ esa tayyor moddalarni shimib oladi.',
    'Эндоцитозная везикула': 'Endotsitoz vezikulasi',
    'Эндосома: мембрана впятилась внутрь и замкнулась вокруг пищевой частицы. Пузырёк по микротрубочке уходит вглубь клетки, где сольётся с лизосомой.':
      'Endosoma: membrana ichkariga botib, oziq zarrasi atrofida yopildi. Pufakcha mikronaycha boʻylab hujayra ichkarisiga ketadi va u yerda lizosoma bilan qoʻshiladi.',
    'Пищеварительная вакуоль': 'Hazm vakuoli',
    'Эндосома слилась с лизосомой — получилась вторичная лизосома. Ферменты расщепляют полимеры пищи до мономеров, а мономеры уходят в цитоплазму.':
      'Endosoma lizosoma bilan qoʻshildi — ikkilamchi lizosoma hosil boʻldi. Fermentlar oziq polimerlarini monomerlargacha parchalaydi, monomerlar esa sitoplazmaga oʻtadi.',
    'Пузырёк с непереваренными остатками пищи. Он сливается с мембраной и выбрасывает остатки наружу — экзоцитоз (у инфузории — через порошицу).':
      'Hazm boʻlmagan oziq qoldiqlari saqlovchi pufakcha. U membrana bilan qoʻshiladi va qoldiqlarni tashqariga chiqarib tashlaydi — ekzotsitoz (infuzoriyada — poroshitsa orqali).',
    'Пища': 'Oziq',
    'Пищевая частица': 'Oziq zarrasi',
    'Например, бактерия. Животная клетка без клеточной стенки может захватить её эндоцитозом: мембрана впячивается и замыкает частицу в пузырёк.':
      'Masalan, bakteriya. Hujayra devorisiz hayvon hujayrasi uni endotsitoz yoʻli bilan qamrab olishi mumkin: membrana ichkariga botib, zarrani pufakchaga yopadi.',
    'Сократительная вакуоль': 'Qisqaruvchi vakuol',
    'Есть только у пресноводных одноклеточных (у инфузории-туфельки их две). Каналы собирают лишнюю воду и жидкие продукты обмена, вакуоль сжимается и выталкивает их наружу — клетка не лопается.':
      'Faqat chuchuk suvda yashovchi bir hujayralilarda boʻladi (tufelkachada ular ikkita). Kanallar ortiqcha suv va suyuq almashinuv mahsulotlarini yigʻadi, vakuol qisqarib ularni tashqariga itarib chiqaradi — hujayra yorilib ketmaydi.',
    'Две центриоли под прямым углом и центросфера вокруг. Это центр организации микротрубочек: от него расходится цитоскелет, а при делении он образует веретено деления.':
      'Toʻgʻri burchak ostida joylashgan ikkita sentriola va atrofida sentrosfera. Bu mikronaychalarni tashkil etish markazi: undan sitoskelet tarqaladi, boʻlinishda esa u boʻlinish urchugʻini hosil qiladi.',
    'Центриоль': 'Sentriola',
    'Цилиндр из 9 триплетов микротрубочек (9×3+0). Две центриоли клеточного центра стоят под прямым углом; из центриолей образуются базальные тельца ресничек и жгутиков.':
      '9 ta mikronaychalar tripletidan iborat silindr (9×3+0). Hujayra markazining ikkita sentriolasi toʻgʻri burchak ostida turadi; sentriolalardan kiprikcha va xivchinlarning bazal tanachalari hosil boʻladi.',
    'Две центриоли и центросфера, от них расходятся микротрубочки. По ЕГЭ клеточный центр есть у грибной клетки, но в жизни у многих грибов (например, дрожжей) центриолей нет: микротрубочки отходят от полярного тельца на оболочке ядра.':
      'Ikkita sentriola va sentrosfera, ulardan mikronaychalar tarqaladi. Imtihon dasturiga koʻra zamburugʻ hujayrasida hujayra markazi bor, lekin tabiatda koʻpchilik zamburugʻlarda (masalan, achitqilarda) sentriolalar yoʻq: mikronaychalar yadro qobigʻidagi qutb tanachasidan chiqadi.',
    'Самые толстые нити цитоскелета — полые трубочки из белка тубулина. Поддерживают форму клетки и служат рельсами: моторные белки везут по ним пузырьки и органоиды. Видно, как концы растут и укорачиваются.':
      'Sitoskeletning eng qalin iplari — tubulin oqsilidan tuzilgan kovak naychalar. Hujayra shaklini saqlaydi va relslar vazifasini bajaradi: motor oqsillar ular boʻylab pufakchalar va organoidlarni tashiydi. Uchlari qanday oʻsishi va qisqarishi koʻrinadi.',
    'Самые толстые нити цитоскелета — полые трубочки из белка тубулина. У растений лежат под плазмалеммой и направляют укладку волокон целлюлозы в клеточной стенке.':
      'Sitoskeletning eng qalin iplari — tubulin oqsilidan tuzilgan kovak naychalar. Oʻsimliklarda plazmalemma ostida yotadi va hujayra devorida sellyuloza tolalarining joylashishini yoʻnaltiradi.',
    'Самые тонкие нити — из белка актина. Сеть под мембраной поддерживает её и меняет форму клетки (ложноножки); вместе с миозином обеспечивают сокращение и движение цитоплазмы.':
      'Eng ingichka iplar — aktin oqsilidan. Membrana ostidagi toʻr uni ushlab turadi va hujayra shaklini oʻzgartiradi (soxta oyoqlar); miozin bilan birga qisqarish va sitoplazma harakatini taʼminlaydi.',
    'Тонкие нити из белка актина. Вдоль них белок миозин тянет органоиды — так возникает циклоз, движение цитоплазмы по кругу вокруг вакуоли.':
      'Aktin oqsilidan iborat ingichka iplar. Ular boʻylab miozin oqsili organoidlarni tortadi — shu tarzda sikloz, yaʼni sitoplazmaning vakuol atrofida aylana harakati yuzaga keladi.',
    'Прочные нити средней толщины из разных белков, например кератинов. Делают клетку прочной на разрыв; ламины укрепляют ядерную оболочку изнутри.':
      'Turli oqsillardan, masalan keratinlardan iborat oʻrta qalinlikdagi mustahkam iplar. Hujayrani uzilishga mustahkam qiladi; laminlar yadro qobigʻini ichkaridan mustahkamlaydi.',
    'Реснички': 'Kiprikchalar',
    'Короткие многочисленные выросты, покрытые мембраной. Внутри — аксонема из микротрубочек 9×2+2, в основании — базальное тельце 9×3+0. Бьют волной и двигают клетку (инфузория-туфелька) или жидкость (эпителий дыхательных путей).':
      'Membrana bilan qoplangan kalta koʻp sonli oʻsimtalar. Ichida — 9×2+2 mikronaychalardan iborat aksonema, asosida — 9×3+0 bazal tanacha. Toʻlqin boʻlib tebranadi va hujayrani (tufelka-infuzoriya) yoki suyuqlikni (nafas yoʻllari epiteliyi) harakatlantiradi.',
    'Жгутик': 'Xivchin',
    'Длинный подвижный вырост, покрытый мембраной, обычно один-два на клетку. Строение как у реснички: аксонема 9×2+2, базальное тельце 9×3+0. Бьёт волной и толкает клетку (сперматозоид, эвглена зелёная).':
      'Membrana bilan qoplangan uzun harakatchan oʻsimta, odatda hujayrada bitta-ikkita boʻladi. Tuzilishi kiprikchadagi kabi: aksonema 9×2+2, bazal tanacha 9×3+0. Toʻlqinsimon urib hujayrani itaradi (spermatozoid, yashil evglena).',
    'Базальное тельце': 'Bazal tanacha',
    'Основание реснички или жгутика. Устроено как центриоль: 9 триплетов микротрубочек (9×3+0); из него растёт аксонема 9×2+2.':
      'Kiprikcha yoki xivchin asosi. Sentrioladek tuzilgan: 9 ta mikronaychalar tripleti (9×3+0); undan 9×2+2 aksonema oʻsib chiqadi.',
    'Две субъединицы из рРНК и белков, собранные в ядрышке. По иРНК синтезирует белок — трансляция. Свободные рибосомы 80S делают белки для самой клетки; несколько рибосом на одной иРНК — полисома.':
      'Yadrochada rRNK va oqsillardan yigʻilgan ikkita subbirlik. iRNK boʻyicha oqsil sintezlaydi — translyatsiya. Erkin 80S ribosomalar hujayraning oʻzi uchun oqsillar tayyorlaydi; bitta iRNK dagi bir nechta ribosomalar — polisoma.',
    'Несколько рибосом на одной иРНК: они идут по ней друг за другом, и каждая синтезирует свою молекулу белка. Свободные полисомы в цитоплазме делают белки для самой клетки.':
      'Bitta iRNK dagi bir nechta ribosomalar: ular undan ketma-ket yuradi va har biri oʻz oqsil molekulasini sintezlaydi. Sitoplazmadagi erkin polisomalar hujayraning oʻzi uchun oqsillar tayyorlaydi.',
    'Запасное включение': 'Zaxira kiritma',
    'Запасной углевод животных и грибов: гранулы из сильно разветвлённых цепей глюкозы. Пока запас не нужен, в обмене веществ он не участвует; потом гликоген расщепляется до глюкозы.':
      'Hayvonlar va zamburugʻlarning zaxira uglevodi: kuchli tarmoqlangan glyukoza zanjirlaridan iborat granulalar. Zaxira kerak boʻlmaguncha moddalar almashinuvida qatnashmaydi; keyin glikogen glyukozagacha parchalanadi.',
    'Жировая капля': 'Yogʻ tomchisi',
    'Запас жира — самый энергоёмкий: 1 г жира даёт 38,9 кДж. Пока запас не нужен, в обмене не участвует. Капля окружена не мембраной-бислоем, а одним слоем фосфолипидов.':
      'Yogʻ zaxirasi — eng energiyaga boy: 1 g yogʻ 38,9 kJ beradi. Zaxira kerak boʻlmaguncha almashinuvda qatnashmaydi. Tomchi qoʻsh qavatli membrana bilan emas, bitta fosfolipid qavati bilan oʻralgan.',
    'Белковые гранулы': 'Oqsil granulalari',
    'Запасной белок. Например, желток в яйцеклетке — запас питания для будущего зародыша. Пока он не нужен, в обмене не участвует. Полоски — белок уложен упорядоченно, почти как кристалл.':
      'Zaxira oqsil. Masalan, tuxum hujayradagi sarigʻlik — boʻlajak murtak uchun ozuqa zaxirasi. Kerak boʻlmaguncha almashinuvda qatnashmaydi. Chiziqlar — oqsil deyarli kristalldek tartibli joylashgan.',
    'Экскреторное включение': 'Ekskretor kiritma',
    'Кристаллы мочевой кислоты': 'Siydik kislota kristallari',
    'Отбросное (экскреторное) включение — конечный продукт обмена: в обмен веществ он уже не вернётся и подлежит удалению. Мочевая кислота — конечный продукт азотистого обмена у насекомых, птиц и пресмыкающихся.':
      'Chiqindi (ekskretor) kiritma — almashinuvning yakuniy mahsuloti: u moddalar almashinuviga qaytmaydi va chiqarib yuborilishi kerak. Siydik kislotasi — hasharotlar, qushlar va sudralib yuruvchilarda azotli almashinuvning yakuniy mahsuloti.',
    'Запасной углевод растений. Откладывается слоями вокруг центра образования — видна слоистость. Пока не нужен, в обмене не участвует; потом расщепляется до глюкозы.':
      'Oʻsimliklarning zaxira uglevodi. Hosil boʻlish markazi atrofida qatlam boʻlib toʻplanadi — qatlamlilik koʻrinadi. Kerak boʻlmaguncha almashinuvda qatnashmaydi; keyin glyukozagacha parchalanadi.',
    'Масляная капля': 'Moy tomchisi',
    'Запас жира (масла) — особенно много его в семенах подсолнечника и льна. Образуется на гладкой ЭПС. Окружена одним слоем фосфолипидов, а не мембраной-бислоем.':
      'Yogʻ (moy) zaxirasi — ayniqsa kungaboqar va zigʻir urugʻlarida koʻp. Silliq EPT da hosil boʻladi. Qoʻsh qavatli membrana bilan emas, bitta fosfolipid qavati bilan oʻralgan.',
    'Белковое зерно': 'Oqsil donachasi',
    'Алейроновое зерно — запасной белок растений, особенно много таких зёрен в семенах (например, в зерновке пшеницы). Внутри — кристаллоид из белка и округлый глобоид.':
      'Aleyron donachasi — oʻsimliklarning zaxira oqsili, bunday donachalar ayniqsa urugʻlarda (masalan, bugʻdoy donida) koʻp. Ichida — oqsildan kristalloid va yumaloq globoid bor.',
    'Друза оксалата кальция': 'Kalsiy oksalat druzasi',
    'Отбросное (экскреторное) включение: сросток кристаллов оксалата кальция — конечного продукта обмена. Клетка откладывает его в вакуоль, в обмен веществ он уже не вернётся.':
      'Chiqindi (ekskretor) kiritma: almashinuvning yakuniy mahsuloti — kalsiy oksalat kristallari tutami. Hujayra uni vakuolga toʻplaydi, u moddalar almashinuviga boshqa qaytmaydi.',
    'Плотный каркас из целлюлозы поверх плазмалеммы. Защищает клетку и держит форму; изнутри на неё давит вакуоль — тургор. Из-за стенки клетка растения не способна к фагоцитозу. Между клетками — срединная пластинка.':
      'Plazmalemma ustidagi sellyulozadan iborat zich karkas. Hujayrani himoya qiladi va shaklini saqlaydi; ichkaridan unga vakuol bosim beradi — turgor. Devor tufayli oʻsimlik hujayrasi fagotsitozga qodir emas. Hujayralar orasida — oʻrta plastinka.',
    'Связь клеток': 'Hujayralar aloqasi',
    'Плазмодесма': 'Plazmodesma',
    'Канал сквозь клеточную стенку: цитоплазма соседних клеток соединяется, по каналу идут вода и растворённые вещества. В центре канала проходит трубочка ЭПС.':
      'Hujayra devori orqali oʻtuvchi kanal: qoʻshni hujayralar sitoplazmasi tutashadi, kanal boʻylab suv va erigan moddalar oʻtadi. Kanal markazidan EPT naychasi oʻtadi.',
    'Соседняя клетка': 'Qoʻshni hujayra',
    'Клетки растения плотно прилегают друг к другу и разделены клеточными стенками. Цитоплазма соседних клеток соединена плазмодесмами.':
      'Oʻsimlik hujayralari bir-biriga zich yopishib turadi va hujayra devorlari bilan ajratilgan. Qoʻshni hujayralar sitoplazmasi plazmodesmalar bilan bogʻlangan.',
    'Центральная вакуоль': 'Markaziy vakuol',
    'Крупный пузырь с клеточным соком, окружён тонопластом. Хранит воду, соли, сахара, органические кислоты, пигменты и конечные продукты обмена; поддерживает тургор — давление на клеточную стенку.':
      'Tonoplast bilan oʻralgan hujayra shirali yirik pufak. Suv, tuzlar, qandlar, organik kislotalar, pigmentlar va almashinuvning yakuniy mahsulotlarini saqlaydi; turgorni — hujayra devoriga bosimni ushlab turadi.',
    'Часть вакуоли': 'Vakuol qismi',
    'Тонопласт': 'Tonoplast',
    'Мембрана вакуоли. Перекачивает в вакуоль и обратно воду, ионы и другие вещества — так клетка регулирует водно-солевой обмен и осмотическое давление.':
      'Vakuol membranasi. Vakuolga va undan tashqariga suv, ionlar va boshqa moddalarni oʻtkazadi — hujayra shu tarzda suv-tuz almashinuvi va osmotik bosimni boshqaradi.',
    'Клеточный сок': 'Hujayra shirasi',
    'Содержимое вакуоли: вода с растворёнными солями, сахарами, органическими кислотами, иногда пигментами. Сюда же клетка откладывает конечные продукты обмена.':
      'Vakuol tarkibi: erigan tuzlar, qandlar, organik kislotalar, baʼzan pigmentlarga ega suv. Hujayra shu yerga almashinuvning yakuniy mahsulotlarini ham toʻplaydi.',
    'Пластида с зелёным пигментом хлорофиллом — единственная, где идёт фотосинтез: из CO₂ и воды на свету синтезируется глюкоза. Внутри — граны из тилакоидов, строма, кольцевая ДНК и рибосомы 70S.':
      'Yashil xlorofill pigmentiga ega plastida — fotosintez kechadigan yagona plastida: yorugʻlikda CO₂ va suvdan glyukoza sintezlanadi. Ichida tilakoidlardan tuzilgan granalar, stroma, halqasimon DNK va 70S ribosomalar bor.',
    'Часть хлоропласта': 'Xloroplast qismi',
    'Оболочка хлоропласта': 'Xloroplast qobigʻi',
    'Две гладкие мембраны — наружная и внутренняя, между ними межмембранное пространство. Внутренняя мембрана окружает строму.':
      'Ikkita silliq membrana — tashqi va ichki, ular orasida membranalararo boʻshliq. Ichki membrana stromani oʻrab turadi.',
    'Стопка тилакоидов, сложенных как монетки. На мембранах тилакоидов — хлорофилл, белки электрон-транспортной цепи и АТФ-синтазы: здесь идёт световая фаза фотосинтеза.':
      'Tangalar kabi ustma-ust taxlangan tilakoidlar toʻplami. Tilakoid membranalarida xlorofill, elektron-transport zanjiri oqsillari va ATF-sintazalar joylashgan: bu yerda fotosintezning yorugʻlik bosqichi kechadi.',
    'Тилакоид': 'Tilakoid',
    'Плоский мешочек из мембраны, внутри — полость тилакоида. В мембране — хлорофилл и белки световой фазы фотосинтеза: энергия света запасается в АТФ, вода расщепляется и выделяется кислород. Стопка тилакоидов — грана.':
      'Membranadan yasalgan yassi xaltacha, ichida — tilakoid boʻshligʻi. Membranada xlorofill va fotosintezning yorugʻlik bosqichi oqsillari bor: yorugʻlik energiyasi ATF da toʻplanadi, suv parchalanadi va kislorod ajraladi. Tilakoidlar toʻplami — grana.',
    'Ламелла': 'Lamella',
    'Длинный тилакоид, который соединяет граны между собой, как мостик, и входит сразу в несколько стопок.':
      'Granalarni koʻprik kabi oʻzaro bogʻlaydigan va bir yoʻla bir nechta toʻplamlarga kiradigan uzun tilakoid.',
    'Полужидкое содержимое хлоропласта. Здесь кольцевая ДНК, рибосомы 70S, РНК, ферменты темновой фазы фотосинтеза и крахмальные зёрна.':
      'Xloroplastning yarim suyuq tarkibi. Bu yerda halqasimon DNK, 70S ribosomalar, RNK, fotosintezning qorongʻulik bosqichi fermentlari va kraxmal donachalari bor.',
    'Собственная ДНК хлоропласта — кольцевая, как у бактерий. Довод теории эндосимбиоза: хлоропласты произошли от цианобактерий.':
      'Xloroplastning oʻz DNK si — bakteriyalarnikidek halqasimon. Endosimbioz nazariyasining dalili: xloroplastlar sianobakteriyalardan kelib chiqqan.',
    'Лейкопласт': 'Leykoplast',
    'Бесцветная пластида без пигментов. Запасает питательные вещества, чаще всего крахмал крупными зёрнами. Много лейкопластов в корнях, клубнях (картофель), семенах и луковицах.':
      'Pigmentlarsiz rangsiz plastida. Oziq moddalarni, koʻpincha yirik donachalar holidagi kraxmalni zaxiralaydi. Leykoplastlar ildizlar, tuganaklar (kartoshka), urugʻlar va piyozboshlarda koʻp.',
    'Хромопласт': 'Xromoplast',
    'Пластида с каротиноидами — жёлтыми, оранжевыми и красными пигментами. Окрашивает лепестки, спелые плоды, осенние листья, корнеплод моркови. Яркий цвет привлекает опылителей.':
      'Karotinoidlarga — sariq, zargʻaldoq va qizil pigmentlarga ega plastida. Gultojibarglar, pishgan mevalar, kuzgi barglar, sabzi ildizmevasiga rang beradi. Yorqin rang changlatuvchilarni jalb qiladi.',
    'Плотный каркас поверх плазмалеммы, основа — хитин (как в покровах членистоногих). Из-за стенки грибы не способны к фагоцитозу: они выделяют ферменты наружу и всасывают готовые вещества.':
      'Plazmalemma ustidagi zich karkas, asosi — xitin (boʻgʻimoyoqlilar qoplamasidagidek). Devor tufayli zamburugʻlar fagotsitozga qodir emas: ular fermentlarni tashqariga chiqaradi va tayyor moddalarni shimib oladi.',
    'Цитозоль с растворёнными веществами, рибосомами и включениями. Мембранных органоидов нет: ни ЭПС, ни аппарата Гольджи, ни митохондрий, поэтому цитоплазма не разделена на отсеки.':
      'Erigan moddalar, ribosomalar va kiritmalarga ega sitozol. Membranali organoidlar yoʻq: na EPT, na Golji apparati, na mitoxondriya, shuning uchun sitoplazma boʻlimlarga ajratilmagan.',
    'Цитоплазматическая мембрана': 'Sitoplazmatik membrana',
    'Она же плазмалемма: бислой фосфолипидов с белками. Митохондрий у бактерий нет, поэтому дыхательные ферменты и АТФ-синтаза лежат прямо в этой мембране.':
      'Shuningdek plazmalemma: oqsilli fosfolipid qoʻsh qavati. Bakteriyalarda mitoxondriya yoʻq, shuning uchun nafas olish fermentlari va ATF-sintaza toʻgʻridan-toʻgʻri shu membranada yotadi.',
    'Две субъединицы из рРНК и белков; мельче рибосом 80S в цитоплазме эукариот. Такие же 70S есть в митохондриях и хлоропластах: довод теории эндосимбиоза. По иРНК синтезирует белок.':
      'rRNK va oqsillardan tuzilgan ikkita subbirlik; eukariotlar sitoplazmasidagi 80S ribosomalardan kichikroq. Xuddi shunday 70S mitoxondriya va xloroplastlarda ham bor: endosimbioz nazariyasi dalili. iRNK boʻyicha oqsil sintezlaydi.',
    'Копия гена: строится прямо на кольцевой ДНК. Ядерной оболочки нет, поэтому рибосомы садятся на иРНК, пока она ещё растёт, и сразу синтезируют белок: транскрипция и трансляция идут одновременно. Несколько рибосом на одной иРНК — это полисома.':
      'Gen nusxasi: toʻgʻridan-toʻgʻri halqasimon DNK da quriladi. Yadro qobigʻi yoʻq, shuning uchun ribosomalar iRNK hali oʻsayotgan paytidayoq unga oʻtiradi va darhol oqsil sintezlaydi: transkripsiya va translyatsiya bir vaqtda boradi. Bitta iRNK dagi bir nechta ribosomalar — polisoma.',
    'Слизистая капсула': 'Shilliq kapsula',
    'Самый поверхностный слой: слизь из полисахаридов поверх клеточной стенки. Защищает от высыхания и от фагоцитоза, помогает прикрепляться к поверхностям. Есть не у всех бактерий.':
      'Eng sirtqi qatlam: hujayra devori ustidagi polisaxaridli shilimshiq. Qurib qolish va fagotsitozdan himoya qiladi, yuzalarga birikishga yordam beradi. Hamma bakteriyalarda ham boʻlavermaydi.',
    'Клеточная стенка (грамположительная)': 'Hujayra devori (gram-musbat)',
    'Плотный каркас, держит форму и защищает клетку от разрыва водой. Основа — муреин (пептидогликан). У грамположительных бактерий стенка толстая: много слоёв муреина, поэтому пенициллин действует на них сильнее.':
      'Zich karkas, shaklni ushlaydi va hujayrani suvdan yorilishidan himoya qiladi. Asosi — murein (peptidoglikan). Gram-musbat bakteriyalarda devor qalin: koʻp murein qatlamlari bor, shuning uchun penitsillin ularga kuchliroq taʼsir qiladi.',
    'Клеточная стенка (грамотрицательная)': 'Hujayra devori (gram-manfiy)',
    'У грамотрицательных бактерий: тонкий слой муреина (пептидогликана) и поверх него наружная мембрана. Она задерживает пенициллин, поэтому такие бактерии к нему устойчивее.':
      'Gram-manfiy bakteriyalarda: yupqa murein (peptidoglikan) qatlami va uning ustida tashqi membrana. U penitsillinni ushlab qoladi, shuning uchun bunday bakteriyalar unga chidamliroq.',
    'Часть клеточной стенки': 'Hujayra devorining qismi',
    'Муреин': 'Murein',
    'Он же пептидогликан: длинные углеводные цепи, сшитые короткими пептидами в единую сетку вокруг всей клетки. Есть только у бактерий. Его сборку нарушают пенициллиновые антибиотики.':
      'Shuningdek peptidoglikan: butun hujayra atrofida yagona toʻrga qisqa peptidlar bilan tikilgan uzun uglevod zanjirlari. Faqat bakteriyalarda boʻladi. Uning yigʻilishini penitsillin antibiotiklari buzadi.',
    'Есть только у грамотрицательных бактерий: ещё один бислой поверх тонкого слоя муреина. Задерживает многие вещества, в том числе пенициллиновые антибиотики.':
      'Faqat gram-manfiy bakteriyalarda bor: yupqa murein qatlami ustidagi yana bir qoʻsh qavat. Koʻplab moddalarni, jumladan penitsillin antibiotiklarini ushlab qoladi.',
    'Синтезирует АТФ. У эукариот эти грибовидные белки стоят на кристах митохондрий, а у бактерии — прямо в цитоплазматической мембране: митохондрий у неё нет.':
      'ATF sintezlaydi. Eukariotlarda bu qoʻziqorinsimon oqsillar mitoxondriya kristalarida turadi, bakteriyada esa — toʻgʻridan-toʻgʻri sitoplazmatik membranada: unda mitoxondriya yoʻq.',
    'Генетический аппарат': 'Genetik apparat',
    'Нуклеоид': 'Nukleoid',
    'Участок цитоплазмы, где лежит кольцевая ДНК. Мембраны вокруг него нет, поэтому это не ядро: оформленного ядра у бактерий нет.':
      'Halqasimon DNK yotadigan sitoplazma qismi. Uning atrofida membrana yoʻq, shuning uchun bu yadro emas: bakteriyalarda shakllangan yadro yoʻq.',
    'Часть нуклеоида': 'Nukleoid qismi',
    'Кольцевая хромосома: одна замкнутая молекула ДНК, не связанная с белками-гистонами. Хранит основную наследственную информацию клетки и удваивается перед делением.':
      'Halqasimon xromosoma: giston oqsillari bilan bogʻlanmagan bitta yopiq DNK molekulasi. Hujayraning asosiy irsiy axborotini saqlaydi va boʻlinishdan oldin ikki hissa ortadi.',
    'Дополнительная ДНК': 'Qoʻshimcha DNK',
    'Плазмида': 'Plazmida',
    'Небольшая кольцевая молекула ДНК с дополнительными генами, например устойчивости к антибиотикам. Удваивается независимо от основной ДНК и может передаваться другим бактериям при конъюгации.':
      'Qoʻshimcha genlarga, masalan antibiotiklarga chidamlilik genlariga ega kichik halqasimon DNK molekulasi. Asosiy DNK dan mustaqil ikki hissa ortadi va konyugatsiya paytida boshqa bakteriyalarga uzatilishi mumkin.',
    'Выросты клетки': 'Hujayra oʻsimtalari',
    'Пили': 'Pililar',
    'Тонкие белковые ворсинки (фимбрии) на поверхности клетки. С их помощью бактерия прикрепляется к поверхностям и к другим клеткам.':
      'Hujayra yuzasidagi ingichka oqsil tukchalar (fimbriyalar). Ular yordamida bakteriya yuzalarga va boshqa hujayralarga birikadi.',
    'Половой пиль': 'Jinsiy pili',
    'Длинный пиль: соединяет две бактерии при конъюгации, и по нему копия плазмиды переходит в соседнюю клетку.':
      'Uzun pili: konyugatsiya paytida ikkita bakteriyani bogʻlaydi va u orqali plazmida nusxasi qoʻshni hujayraga oʻtadi.',
    'Органоид движения': 'Harakat organoidi',
    'Белковая нить из флагеллина, снаружи клетки, без мембраны: в отличие от жгутика эукариот, в нём нет тубулина и микротрубочек. Вращается штопором и толкает клетку вперёд.':
      'Flagellin oqsilidan iborat ip, hujayradan tashqarida, membranasiz: eukariot xivchinidan farqli oʻlaroq, unda tubulin va mikronaychalar yoʻq. Burgʻusimon aylanib, hujayrani oldinga itaradi.',
    'Часть жгутика': 'Xivchin qismi',
    'Основание жгутика': 'Xivchin asosi',
    'Белковый мотор в стенке и мембране: кольца вращают стержень, а с ним и всю нить жгутика.':
      'Devor va membranadagi oqsil motor: halqalar sterjenni, u bilan birga butun xivchin ipini aylantiradi.',
    'Волютин': 'Volyutin',
    'Запасные гранулы: в них бактерия хранит питательные вещества, фосфаты в виде полифосфатов. Пока запас не нужен, в обмене веществ он не участвует.':
      'Zaxira granulalar: ularda bakteriya oziq moddalarni, fosfatlarni polifosfatlar koʻrinishida saqlaydi. Zaxira kerak boʻlmaguncha moddalar almashinuvida qatnashmaydi.',
    'Складка мембраны': 'Membrana burmasi',
    'Впячивание мембраны': 'Membrana botiqligi',
    'Складка цитоплазматической мембраны внутрь клетки, на рисунках в ней показывают дыхательные ферменты. Складки мембраны, служащие для размещения ферментов, не нужно путать с мезосомами — артефактами, возникающими при подготовке микропрепарата.':
      'Sitoplazmatik membrananing hujayra ichkarisiga burmasi, rasmlarda unda nafas olish fermentlari koʻrsatiladi. Fermentlar joylashishi uchun xizmat qiladigan membrana burmalarini mikropreparat tayyorlashda paydo boʻladigan artefaktlar — mezosomalar bilan adashtirmaslik kerak.',
    'Перегородка': 'Toʻsiq',
    'Мембрана и клеточная стенка врастают внутрь и делят клетку на две дочерние. Веретена деления нет.':
      'Membrana va hujayra devori ichkariga oʻsib kiradi va hujayrani ikkita qiz hujayraga boʻladi. Boʻlinish urchugʻi yoʻq.',
    'Покоящаяся форма': 'Tinch holat shakli',
    'Кольцевая ДНК и немного цитоплазмы под толстой оболочкой. Выдерживает нагрев и высыхание, но гибнет от сильного ультрафиолета. Служит для переживания неблагоприятных условий, а не для размножения.':
      'Qalin qobiq ostida halqasimon DNK va biroz sitoplazma. Qizdirish va qurib qolishga chidaydi, lekin kuchli ultrabinafsha nuridan halok boʻladi. Koʻpayish uchun emas, noqulay sharoitlarni boshdan kechirish uchun xizmat qiladi.',
    'Часть споры': 'Spora qismi',
    'Оболочка споры': 'Spora qobigʻi',
    'Толстая многослойная оболочка: из-за неё спора выдерживает нагрев и высыхание.':
      'Qalin koʻp qavatli qobiq: shu tufayli spora qizdirish va qurib qolishga bardosh beradi.',
    'Мембрана споры': 'Spora membranasi',
    'Того же строения, что мембрана клетки: двойной слой липидов. Образуется вокруг копии ДНК и части цитоплазмы.':
      'Hujayra membranasi bilan bir xil tuzilishda: qoʻsh lipid qavati. DNK nusxasi va sitoplazmaning bir qismi atrofida hosil boʻladi.',
    'Рибосомы 70S в плотной цитоплазме споры. Пока спора покоится, синтез белка почти не идёт; при прорастании они снова работают.':
      'Sporaning zich sitoplazmasidagi 70S ribosomalar. Spora tinch holatda boʻlganda oqsil sintezi deyarli bormaydi; unib chiqishda ular yana ishlaydi.',
    'Копия кольцевой ДНК клетки: из неё после прорастания снова получится обычная бактерия.':
      'Hujayraning halqasimon DNK nusxasi: unib chiqqandan keyin undan yana oddiy bakteriya hosil boʻladi.',
    'Передача генов': 'Genlar uzatilishi',
    'Одна цепь ДНК': 'Bitta DNK zanjiri',
    'Плазмида удваивается: одна цепь отделяется от кольца и по половому пилю идёт в соседнюю клетку.':
      'Plazmida ikki hissa ortadi: bitta zanjir halqadan ajralib, jinsiy pili boʻylab qoʻshni hujayraga oʻtadi.',
    'На цепи, которая осталась в кольце, достраивается новая: плазмида в этой клетке снова двойная.':
      'Halqada qolgan zanjirda yangisi quriladi: bu hujayradagi plazmida yana qoʻsh zanjirli boʻladi.',
    'Вторая цепь': 'Ikkinchi zanjir',
    'В соседней клетке на пришедшей цепи как на матрице достраивается вторая: получается полноценная плазмида.':
      'Qoʻshni hujayrada kelgan zanjirda matritsa sifatida ikkinchisi quriladi: toʻlaqonli plazmida hosil boʻladi.',
    'Цепь-матрица': 'Matritsa zanjir',
    'Цепь ДНК, которая пришла из другой клетки и замкнулась в кольцо: по ней достраивается вторая.':
      'Boshqa hujayradan kelgan va halqaga yopilgan DNK zanjiri: u boʻylab ikkinchisi quriladi.',
    'Строит иРНК: идёт вдоль гена, расплетает ДНК и по матричной (транскрибируемой) цепи присоединяет нуклеотиды. Цепь растёт от 5′-конца к 3′-концу.':
      'iRNK quradi: gen boʻylab yuradi, DNK ni yoyadi va matritsa (transkripsiya qilinadigan) zanjir boʻyicha nukleotidlarni biriktiradi. Zanjir 5′-uchdan 3′-uchga qarab oʻsadi.',
    'Удваивает ДНК: идёт по цепи-матрице и достраивает к ней новую цепь. Работает при удвоении кольцевой ДНК и плазмид.':
      'DNK ni ikki hissa oshiradi: matritsa zanjir boʻylab yuradi va unga yangi zanjir quradi. Halqasimon DNK va plazmidalarni ikkilantirishda ishlaydi.',
    'Полисахариды': 'Polisaxaridlar',
    'Длинные цепи полисахаридов на поверхности клетки. В реальности это гликокаликс, но в ЕГЭ считаем, что у бактерий его нет.':
      'Hujayra yuzasidagi uzun polisaxarid zanjirlari. Aslida bu glikokaliks, lekin imtihon kursida bakteriyalarda u yoʻq deb hisoblanadi.',
    'Форма бактерий': 'Bakteriyalar shakli',
    'Кокки': 'Kokklar',
    'Шаровидные бактерии. Бывают поодиночке, парами, цепочками (стрептококк) и гроздьями (стафилококк). Обычно без жгутиков.':
      'Sharsimon bakteriyalar. Yakka, juft, zanjir (streptokokk) va shingil (stafilokokk) holda boʻladi. Odatda xivchinsiz.',
    'Палочки': 'Tayoqchalar (batsillalar)',
    'Палочковидные бактерии: кишечная, сенная, столбнячная палочка.':
      'Tayoqchasimon bakteriyalar: ichak tayoqchasi, pichan tayoqchasi, qoqshol tayoqchasi.',
    'Спириллы': 'Spirillalar',
    'Длинные спирально извитые бактерии.': 'Uzun spiral buralgan bakteriyalar.',
    'Вибрионы': 'Vibrionlar',
    'Бактерии, изогнутые в виде запятой. Например, холерный вибрион.':
      'Vergul shaklida egilgan bakteriyalar. Masalan, vabo vibrioni.',
    'Для сравнения': 'Taqqoslash uchun',
    'Животная клетка ≈ 24 мкм': 'Hayvon hujayrasi ≈ 24 mkm',
    'Обычная клетка эукариот: примерно в 10 раз больше бактерии, а по объёму — в сотни раз. Приблизьте бактерию, чтобы рассмотреть её строение.':
      'Oddiy eukariot hujayra: bakteriyadan taxminan 10 marta katta, hajmi boʻyicha esa — yuzlab marta. Tuzilishini koʻrish uchun bakteriyani yaqinlashtiring.',
    'Бактерия ≈ 3 мкм': 'Bakteriya ≈ 3 mkm',
    'Палочка длиной около 3 мкм, примерно с митохондрию. Приблизьте её, чтобы рассмотреть строение.':
      'Uzunligi taxminan 3 mkm boʻlgan tayoqcha, deyarli mitoxondriya kattaligida. Tuzilishini koʻrish uchun uni yaqinlashtiring.',
    'Деление надвое': 'Ikkiga boʻlinish',
    'Бинарное деление: кольцевая ДНК удваивается, копии расходятся, клетка растёт, а мембрана и стенка врастают внутрь перегородкой. Митоза и мейоза у бактерий нет.':
      'Binar boʻlinish: halqasimon DNK ikki hissa ortadi, nusxalar ajraladi, hujayra oʻsadi, membrana va devor esa ichkariga toʻsiq boʻlib oʻsib kiradi. Bakteriyalarda mitoz va meyoz yoʻq.',
    'Горизонтальный перенос генов. Плазмида удваивается: одна цепь ДНК по половому пилю идёт в соседнюю клетку, и там на ней как на матрице достраивается вторая. Полезный признак распространяется, а число клеток не увеличивается.':
      'Genlarning gorizontal koʻchishi. Plazmida ikki hissa ortadi: bitta DNK zanjiri jinsiy pili boʻylab qoʻshni hujayraga oʻtadi va u yerda uning ustida matritsa sifatida ikkinchisi quriladi. Foydali belgi tarqaladi, hujayralar soni esa ortmaydi.',
    'Переживание': 'Boshdan kechirish',
    'Образование споры': 'Spora hosil boʻlishi',
    'При неблагоприятных условиях вокруг кольцевой ДНК и части цитоплазмы образуется толстая оболочка, остальная клетка отмирает. Спора выдерживает нагрев и высыхание, но гибнет от сильного ультрафиолета. Из одной клетки — одна спора, поэтому это не размножение.':
      'Noqulay sharoitlarda halqasimon DNK va sitoplazmaning bir qismi atrofida qalin qobiq hosil boʻladi, hujayraning qolgan qismi nobud boʻladi. Spora qizdirish va qurishga chidaydi, lekin kuchli ultrabinafshadan halok boʻladi. Bitta hujayradan — bitta spora, shuning uchun bu koʻpayish emas.',
    'Пузырь с клеточным соком, окружён тонопластом. У грибов вакуоль относительно крупная, но меньше центральной вакуоли растений; выделительной функции она не выполняет.':
      'Tonoplast bilan oʻralgan hujayra shirali pufak. Zamburugʻlarda vakuol nisbatan yirik, lekin oʻsimliklarning markaziy vakuolidan kichikroq; ajratish funksiyasini bajarmaydi.',
    'Формы': 'Shakllar',
    'Дочерняя клетка уплывает': 'Qiz hujayra suzib ketadi',
    'Бактерия размножается делением надвое: ядра нет, митоза нет': 'Bakteriya ikkiga boʻlinish bilan koʻpayadi: yadro yoʻq, mitoz yoʻq',
    'Кольцевая ДНК удваивается: её копирует ДНК-полимераза': 'Halqasimon DNK ikki hissa ortadi: uni DNK-polimeraza nusxalaydi',
    'Клетка растёт в длину, копии ДНК расходятся': 'Hujayra boʻyiga oʻsadi, DNK nusxalari ajraladi',
    'Мембрана и стенка врастают внутрь: образуется перегородка': 'Membrana va devor ichkariga oʻsib kiradi: toʻsiq hosil boʻladi',
    'Получились две дочерние клетки, у каждой своя кольцевая ДНК': 'Ikkita qiz hujayra hosil boʻldi, har birida oʻz halqasimon DNK si bor',
    'Соседняя клетка уплывает': 'Qoʻshni hujayra suzib ketadi',
    'Конъюгация: клетка передаёт соседней копию плазмиды': 'Konyugatsiya: hujayra qoʻshnisiga plazmida nusxasini uzatadi',
    'Половой пиль тянется к соседней клетке и прикрепляется к ней': 'Jinsiy pili qoʻshni hujayra tomon choʻziladi va unga birikadi',
    'Плазмида удваивается: одна цепь ДНК отделяется от кольца': 'Plazmida ikki hissa ortadi: bitta DNK zanjiri halqadan ajraladi',
    'Цепь идёт по половому пилю, а на оставшейся цепи ДНК-полимераза строит новую': 'Zanjir jinsiy pili boʻylab boradi, qolgan zanjirda esa DNK-polimeraza yangisini quradi',
    'В соседней клетке пришедшая цепь замыкается в кольцо': 'Qoʻshni hujayrada kelgan zanjir halqaga yopiladi',
    'На этой цепи как на матрице ДНК-полимераза строит вторую': 'Bu zanjirda matritsa sifatida DNK-polimeraza ikkinchisini quradi',
    'Теперь полноценная плазмида есть у обеих клеток, а число клеток не изменилось': 'Endi ikkala hujayrada ham toʻlaqonli plazmida bor, hujayralar soni esa oʻzgarmadi',
    'Условия улучшились': 'Sharoit yaxshilandi',
    'Условия ухудшились: не хватает пищи и воды, бактерия образует спору': 'Sharoit yomonlashdi: oziq va suv yetishmayapti, bakteriya spora hosil qiladi',
    'Копия ДНК уходит к полюсу клетки': 'DNK nusxasi hujayra qutbiga ketadi',
    'Вокруг копии ДНК растёт мембрана: закладывается спора': 'DNK nusxasi atrofida membrana oʻsadi: spora shakllana boshlaydi',
    'Оболочка утолщается: спора выдержит нагрев и высыхание': 'Qobiq qalinlashadi: spora qizdirish va qurishga chidaydi',
    'Остальная клетка отмирает, спора остаётся': 'Hujayraning qolgan qismi nobud boʻladi, spora qoladi',
    'Это не размножение: из одной клетки одна спора': 'Bu koʻpayish emas: bitta hujayradan bitta spora',
    'Спора выдерживает нагрев и высыхание, но гибнет от сильного ультрафиолета': 'Spora qizdirish va qurishga chidaydi, lekin kuchli ultrabinafshadan halok boʻladi',
    'Условия улучшились: спора прорастает в новую клетку': 'Sharoit yaxshilandi: spora yangi hujayraga unib chiqadi',
    'Ядра нет: кольцевая ДНК лежит прямо в цитоплазме': 'Yadro yoʻq: halqasimon DNK toʻgʻridan-toʻgʻri sitoplazmada yotadi',
    'ничего': 'hech narsa',
    'Животная': 'Hayvon hujayrasi',
    'Растительная': 'Oʻsimlik hujayrasi',
    'Грибная': 'Zamburugʻ hujayrasi',
    'Бактериальная': 'Bakteriya hujayrasi',
    'Клеточная стенка': 'Hujayra devori',
    'Матрикс': 'Matriks',
    'Межмембранное пространство': 'Membranalararo boʻshliq',
    'Наружная мембрана': 'Tashqi membrana',
    'Внутренняя мембрана': 'Ichki membrana',
    'АТФ-синтаза': 'ATF-sintaza',
    'Кольцевая ДНК': 'Halqasimon DNK',
    'Хроматин': 'Xromatin',
    'Грана': 'Grana',
    'Строма': 'Stroma',
    'Клеточный центр': 'Hujayra markazi',
    'Микротрубочка': 'Mikronaycha',
    'Микрофиламенты': 'Mikrofilamentlar',
    'Промежуточные филаменты': 'Oraliq filamentlar',
    'Рибосомы 70S': '70S ribosomalar',
    'Клеточная стенка из целлюлозы': 'Sellyulozali hujayra devori',
    'Клеточная стенка из хитина': 'Xitinli hujayra devori',

    // ── Endosymbiosis (endosymbiosis) ──────────────────────────────────────
    'Логотип: органоид с двумя мембранами и кольцевой ДНК': 'Logotip: ikki membranali va halqasimon DNK li organoid',
    'Учебная сцена: клетка-хозяин, бактерия-симбионт и ядро': 'Oʻquv sahnasi: xoʻjayin hujayra, simbiont bakteriya va yadro',
    'Эндосимбиоз по шагам': 'Bosqichma-bosqich endosimbioz',
    'Выберите, что происходит дальше на каждом шаге эндосимбиоза': 'Endosimbiozning har bir bosqichida keyin nima sodir boʻlishini tanlang',
    'Какой органоид образуется': 'Qaysi organoid hosil boʻladi',
    'Край клетки-хозяина с ядром; снаружи — бактерия, будущий симбионт': 'Yadroli xoʻjayin hujayraning cheti; tashqarida — bakteriya, boʻlajak simbiont',
    'Этапы эндосимбиоза': 'Endosimbioz bosqichlari',
    'две митохондрии': 'ikkita mitoxondriya',
    'аэробная бактерия': 'aerob bakteriya',
    'аэробной бактерией': 'aerob bakteriya',
    'аэробной бактерии': 'aerob bakteriya',
    'Функция митохондрии: синтез АТФ': 'Mitoxondriya vazifasi: ATF sintezi',
    'получает от клетки:': 'hujayradan oladi:',
    'органику и O₂': 'organik modda va O₂',
    'даёт клетке:': 'hujayraga beradi:',
    'АТФ — энергию': 'ATF — energiya',
    'два хлоропласта': 'ikkita xloroplast',
    'цианобактерия': 'sianobakteriya',
    'цианобактерии': 'sianobakteriya',
    'цианобактерию': 'sianobakteriyani',
    'цианобактерией': 'sianobakteriya',
    'Функция хлоропласта: фотосинтез': 'Xloroplast vazifasi: fotosintez',
    'CO₂ и воду': 'CO₂ va suv',
    'глюкозу и O₂': 'glyukoza va O₂',
    'Контакт': 'Aloqa (kontakt)',
    'Захват': 'Qamrab olish',
    'Две мембраны': 'Ikki membrana',
    'Симбиоз': 'Simbioz',
    'Начать симбиоз': 'Simbiozni boshlash',
    'Функция': 'Vazifa',
    'Показать функцию органоида': 'Organoid vazifasini koʻrsatish',
    'Гены → в ядро': 'Genlar → yadroga',
    'Гены в ядро': 'Genlar yadroga',
    'Перенести гены в ядро': 'Genlarni yadroga koʻchirish',
    'Белки из ядра': 'Yadrodan oqsillar',
    'Синтезировать белки': 'Oqsillarni sintezlash',
    'Разделить органоид': 'Organoidni boʻlish',
    'бактерия внутри: две мембраны': 'bakteriya ichkarida: ikki membrana',
    'бактерия стала органоидом': 'bakteriya organoidga aylandi',
    'органоид работает на клетку': 'organoid hujayra uchun ishlaydi',
    'часть генов — в ядре': 'genlarning bir qismi — yadroda',
    'белки из ядра доставлены': 'yadrodan oqsillar yetkazildi',
    'Клетка-хозяин и аэробная бактерия': 'Xoʻjayin hujayra va aerob bakteriya',
    'Около двух миллиардов лет назад предок эукариот — крупная клетка с ядром — питался, захватывая других. Снаружи плавает аэробная бактерия: одна мембрана, кольцевая ДНК (замкнутая нить без оболочки), рибосомы 70S (у хозяина — 80S). Проведите эндосимбиоз по шагам — зелёная кнопка внизу.':
      'Taxminan ikki milliard yil avval eukariotlar ajdodi — yadroli yirik hujayra — boshqalarni qamrab olib oziqlangan. Tashqarida aerob bakteriya suzib yuribdi: bitta membrana, halqasimon DNK (qobiqsiz yopiq ip), 70S ribosomalar (xoʻjayinda — 80S). Endosimbiozni bosqichma-bosqich bajaring — pastdagi yashil tugma.',
    'Контакт с мембраной хозяина': 'Xoʻjayin membranasi bilan kontakt',
    'Бактерия подплывает и связывается с рецепторами плазматической мембраны. Клетка-хозяин «узнаёт» объект и готовится к захвату — начинается тот же фагоцитоз, что и при питании. Мембрана под бактерией прогибается.':
      'Bakteriya suzib kelib, plazmatik membrana retseptorlari bilan bogʻlanadi. Xoʻjayin hujayra obyektni «taniydi» va qamrab olishga tayyorlanadi — oziqlanishdagi kabi fagotsitoz boshlanadi. Bakteriya ostidagi membrana botib kiradi.',
    'Псевдоподии обтекают бактерию': 'Soxta oyoqlar bakteriyani oʻrab oladi',
    'Края ямки растут вверх складками из двух бислоёв — псевдоподиями — и смыкаются над бактерией. Мембрана не берётся из ниоткуда: соседние фосфолипиды подтягиваются к месту захвата. Пока всё идёт как при обычном фагоцитозе.':
      'Chuqurcha chetlari ikki qoʻsh qavatli burmalar — soxta oyoqlar shaklida yuqoriga oʻsib, bakteriya ustida tutashadi. Membrana yoʻqdan paydo boʻlmaydi: qoʻshni fosfolipidlar qamrab olish joyiga tortiladi. Hozircha hammasi oddiy fagotsitozdagidek bormoqda.',
    'Пузырёк не переваривается: вокруг бактерии две мембраны': 'Pufakcha hazm qilinmaydi: bakteriya atrofida ikki membrana',
    'Бактерия оказалась внутри пузырька из мембраны хозяина, но лизосомы с ним не сливаются — переваривания нет, бактерия живёт в цитоплазме. Вокруг неё две мембраны: наружная (синяя) — от клетки-хозяина, внутренняя (оранжевая) — собственная мембрана бактерии. Так возникает двумембранный органоид.':
      'Bakteriya xoʻjayin membranasidan hosil boʻlgan pufakcha ichida qoldi, lekin lizosomalar u bilan qoʻshilmaydi — hazm qilish yoʻq, bakteriya sitoplazmada yashaydi. Uning atrofida ikki membrana: tashqisi (koʻk) — xoʻjayin hujayradan, ichkisi (zargʻaldoq) — bakteriyaning oʻz membranasi. Qoʻsh membranali organoid shu tarzda vujudga keladi.',
    'Симбиоз: бактерия становится митохондрией': 'Simbioz: bakteriya mitoxondriyaga aylanadi',
    'Бактерия живёт в клетке и приносит ей пользу — так начинается симбиоз. Внутренняя мембрана складывается в кристы: на ней растёт площадь, где работают ферменты дыхания.':
      'Bakteriya hujayrada yashaydi va unga foyda keltiradi — simbioz shunday boshlanadi. Ichki membrana kristalarga taxlanadi: unda nafas olish fermentlari ishlaydigan yuza ortadi.',
    'Митохондрия получает от клетки органические вещества и кислород и окисляет их — это клеточное дыхание. Энергия запасается в АТФ, и клетка тратит её на все свои нужды. Поэтому митохондрии называют энергетическими станциями клетки.':
      'Mitoxondriya hujayradan organik moddalar va kislorod oladi hamda ularni oksidlaydi — bu hujayra nafas olishi. Energiya ATF da toʻplanadi va hujayra uni barcha ehtiyojlariga sarflaydi. Shuning uchun mitoxondriyalarni hujayraning energetik stansiyalari deb atashadi.',
    'Часть генов переезжает в ядро': 'Genlarning bir qismi yadroga koʻchadi',
    'За миллионы лет большинство генов бактерии переместились в ядерную ДНК: фрагменты кольцевой ДНК попадали в цитоплазму и встраивались в хромосомы. Кольцо укорачивается, но остаётся замкнутым — у митохондрии остаётся своя кольцевая ДНК с небольшим числом генов.':
      'Millionlab yillar davomida bakteriya genlarining aksariyati yadro DNK siga koʻchib oʻtdi: halqasimon DNK boʻlaklari sitoplazmaga tushib, xromosomalarga joylashdi. Halqa qisqaradi, lekin yopiq qoladi — mitoxondriyada kam sonli genlarga ega oʻz halqasimon DNK si saqlanib qoladi.',
    'Белки митохондрии: свои — и из цитоплазмы': 'Mitoxondriya oqsillari: oʻziniki — va sitoplazmadan',
    'Сначала митохондрия сам синтезирует два своих белка (бирюзовые): с её кольцевой ДНК списывается иРНК, и своя рибосома 70S собирает по ней белок. Затем работают оба гена, переехавшие в ядро: иРНК выходит из ядра через пору, рибосома хозяина (80S) собирает белок, и он переносится в митохондрию через обе мембраны. Органоид полуавтономен: без ядра он уже не обойдётся.':
      'Avval mitoxondriyaning oʻzi ikkita oqsilini (firuza rang) sintezlaydi: uning halqasimon DNK sidan iRNK koʻchiriladi va oʻzining 70S ribosomasi u boʻyicha oqsil yigʻadi. Soʻng yadroga koʻchgan ikkala gen ishlaydi: iRNK yadrodan pora orqali chiqadi, xoʻjayin ribosomasi (80S) oqsil yigʻadi va u ikkala membrana orqali mitoxondriyaga oʻtkaziladi. Organoid yarim avtonom: yadrosiz yashay olmaydi.',
    'Митохондрия делится, как бактерия': 'Mitoxondriya bakteriyadek boʻlinadi',
    'Органоид растёт, кольцевая ДНК удваивается, обе мембраны перетягиваются посередине — и получаются две митохондрии. Содержимое делится поровну: в каждой — своя кольцевая ДНК, рибосомы, один свой белок и один белок из цитоплазмы. Новые митохондрии возникают только делением уже существующих, как и их предки-бактерии.':
      'Organoid oʻsadi, halqasimon DNK ikki hissa ortadi, ikkala membrana oʻrtadan torayib ajraladi — va ikkita mitoxondriya hosil boʻladi. Tarkibi teng boʻlinadi: har birida oʻz halqasimon DNK si, ribosomalari, bitta oʻz oqsili va bitta sitoplazmadan kelgan oqsil bor. Yangi mitoxondriyalar xuddi ajdodlari bakteriyalar kabi faqat mavjudlarining boʻlinishidan paydo boʻladi.',
    'Признаки симбиотического происхождения митохондрий': 'Mitoxondriyalarning simbiotik kelib chiqish belgilari',
    'Две мембраны (наружная — от хозяина, внутренняя — от бактерии); своя кольцевая ДНК; рибосомы 70S, как у прокариот (у эукариот — 80S); размножение делением; большинство генов — в ядре (полуавтономность). Переключите «хлоропласт», чтобы сравнить, или повторите цикл.':
      'Ikki membrana (tashqisi — xoʻjayindan, ichkisi — bakteriyadan); oʻz halqasimon DNK si; prokariotlarnikidek 70S ribosomalar (eukariotlarda — 80S); boʻlinish orqali koʻpayish; genlarning aksariyati — yadroda (yarim avtonomlik). Taqqoslash uchun «xloroplast» ga oʻting yoki siklni takrorlang.',
    'Клетка-хозяин с митохондриями и цианобактерия': 'Mitoxondriyali xoʻjayin hujayra va sianobakteriya',
    'Хлоропласты появились позже митохондрий: клетка-хозяин уже дышала кислородом. Снаружи плавает цианобактерия — фотосинтезирующий прокариот: одна мембрана, кольцевая ДНК, рибосомы 70S (у хозяина — 80S), тилакоиды с хлорофиллом. Проведите эндосимбиоз по шагам — зелёная кнопка внизу.':
      'Xloroplastlar mitoxondriyalardan keyin paydo boʻlgan: xoʻjayin hujayra allaqachon kislorod bilan nafas olar edi. Tashqarida sianobakteriya — fotosintezlovchi prokariot suzib yuribdi: bitta membrana, halqasimon DNK, 70S ribosomalar (xoʻjayinda — 80S), xlorofilli tilakoidlar. Endosimbiozni bosqichma-bosqich bajaring — pastdagi yashil tugma.',
    'Цианобактерия связывается с рецепторами плазматической мембраны. Клетка-хозяин «узнаёт» объект и готовится к захвату — начинается тот же фагоцитоз, что и при питании. Мембрана под бактерией прогибается.':
      'Sianobakteriya plazmatik membrana retseptorlari bilan bogʻlanadi. Xoʻjayin hujayra obyektni «taniydi» va qamrab olishga tayyorlanadi — oziqlanishdagi kabi fagotsitoz boshlanadi. Bakteriya ostidagi membrana botib kiradi.',
    'Псевдоподии обтекают цианобактерию': 'Soxta oyoqlar sianobakteriyani oʻrab oladi',
    'Пузырёк не переваривается: вокруг цианобактерии две мембраны': 'Pufakcha hazm qilinmaydi: sianobakteriya atrofida ikki membrana',
    'Цианобактерия оказалась внутри пузырька из мембраны хозяина, но лизосомы с ним не сливаются — переваривания нет, бактерия живёт в цитоплазме. Вокруг неё две мембраны: наружная (синяя) — от клетки-хозяина, внутренняя (зелёная) — собственная мембрана цианобактерии. Так возникает двумембранный органоид.':
      'Sianobakteriya xoʻjayin membranasidan hosil boʻlgan pufakcha ichida qoldi, lekin lizosomalar u bilan qoʻshilmaydi — hazm qilish yoʻq, bakteriya sitoplazmada yashaydi. Uning atrofida ikki membrana: tashqisi (koʻk) — xoʻjayin hujayradan, ichkisi (yashil) — sianobakteriyaning oʻz membranasi. Qoʻsh membranali organoid shu tarzda vujudga keladi.',
    'Симбиоз: цианобактерия становится хлоропластом': 'Simbioz: sianobakteriya xloroplastga aylanadi',
    'Цианобактерия живёт в клетке и приносит ей пользу — так начинается симбиоз. Внутренняя мембрана впячивается, впячивания отшнуровываются плоскими мешочками — тилакоидами — и укладываются стопками: это граны.':
      'Sianobakteriya hujayrada yashaydi va unga foyda keltiradi — simbioz shunday boshlanadi. Ichki membrana botib kiradi, botiqliklar yassi xaltachalar — tilakoidlar shaklida uzilib chiqadi va ustma-ust toʻplanadi: bular granalar.',
    'Хлоропласт получает от клетки углекислый газ и воду и на свету синтезирует из них глюкозу, выделяя кислород, — это фотосинтез. Глюкоза идёт клетке в пищу, кислород — на дыхание в митохондриях.':
      'Xloroplast hujayradan karbonat angidrid va suv oladi hamda yorugʻlikda ulardan glyukoza sintezlab, kislorod ajratadi — bu fotosintez. Glyukoza hujayraga oziqqa, kislorod esa mitoxondriyalarda nafas olishga ketadi.',
    'За миллионы лет большинство генов цианобактерии переместились в ядерную ДНК: фрагменты кольцевой ДНК попадали в цитоплазму и встраивались в хромосомы. Кольцо укорачивается, но остаётся замкнутым — у хлоропласта остаётся своя кольцевая ДНК с небольшим числом генов.':
      'Millionlab yillar davomida sianobakteriya genlarining aksariyati yadro DNK siga koʻchib oʻtdi: halqasimon DNK boʻlaklari sitoplazmaga tushib, xromosomalarga joylashdi. Halqa qisqaradi, lekin yopiq qoladi — xloroplastda kam sonli genlarga ega oʻz halqasimon DNK si saqlanib qoladi.',
    'Белки хлоропласта: свои — и из цитоплазмы': 'Xloroplast oqsillari: oʻziniki — va sitoplazmadan',
    'Сначала хлоропласт сам синтезирует два своих белка (бирюзовые): с его кольцевой ДНК списывается иРНК, и своя рибосома 70S собирает по ней белок. Затем работают оба гена, переехавшие в ядро: иРНК выходит из ядра через пору, рибосома хозяина (80S) собирает белок, и он переносится в хлоропласт через обе мембраны. Органоид полуавтономен: без ядра он уже не обойдётся.':
      'Avval xloroplastning oʻzi ikkita oqsilini (firuza rang) sintezlaydi: uning halqasimon DNK sidan iRNK koʻchiriladi va oʻzining 70S ribosomasi u boʻyicha oqsil yigʻadi. Soʻng yadroga koʻchgan ikkala gen ishlaydi: iRNK yadrodan pora orqali chiqadi, xoʻjayin ribosomasi (80S) oqsil yigʻadi va u ikkala membrana orqali xloroplastga oʻtkaziladi. Organoid yarim avtonom: yadrosiz yashay olmaydi.',
    'Хлоропласт делится, как бактерия': 'Xloroplast bakteriyadek boʻlinadi',
    'Органоид растёт, кольцевая ДНК удваивается, обе мембраны перетягиваются посередине — и получаются два хлоропласта. Содержимое делится поровну: в каждом — своя кольцевая ДНК, рибосомы, грана, один свой белок и один белок из цитоплазмы. Новые хлоропласты возникают только делением уже существующих, как и их предки-цианобактерии.':
      'Organoid oʻsadi, halqasimon DNK ikki hissa ortadi, ikkala membrana oʻrtadan torayib ajraladi — va ikkita xloroplast hosil boʻladi. Tarkibi teng boʻlinadi: har birida oʻz halqasimon DNK si, ribosomalari, grana, bitta oʻz oqsili va bitta sitoplazmadan kelgan oqsil bor. Yangi xloroplastlar xuddi ajdodlari sianobakteriyalar kabi faqat mavjudlarining boʻlinishidan paydo boʻladi.',
    'Признаки симбиотического происхождения хлоропластов': 'Xloroplastlarning simbiotik kelib chiqish belgilari',
    'Две мембраны (наружная — от хозяина, внутренняя — от цианобактерии); своя кольцевая ДНК; рибосомы 70S, как у прокариот (у эукариот — 80S); размножение делением; большинство генов — в ядре (полуавтономность). Переключите «митохондрия», чтобы сравнить, или повторите цикл.':
      'Ikki membrana (tashqisi — xoʻjayindan, ichkisi — sianobakteriyadan); oʻz halqasimon DNK si; prokariotlarnikidek 70S ribosomalar (eukariotlarda — 80S); boʻlinish orqali koʻpayish; genlarning aksariyati — yadroda (yarim avtonomlik). Taqqoslash uchun «mitoxondriya» ga oʻting yoki siklni takrorlang.',
    'Переваривания не будет: вокруг бактерии две мембраны.': 'Hazm boʻlish yuz bermaydi: bakteriya atrofida ikki membrana.',
    'Симбиоз: бактерия стала органоидом.': 'Simbioz: bakteriya organoidga aylandi.',
    'Митохондрия — энергетическая станция клетки.': 'Mitoxondriya — hujayraning energetik stansiyasi.',
    'Хлоропласт снабжает клетку глюкозой и кислородом.': 'Xloroplast hujayrani glyukoza va kislorod bilan taʼminlaydi.',
    'Два гена встроились в ядерную ДНК. Кольцо стало короче, но замкнуто.': 'Ikkita gen yadro DNK siga joylashdi. Halqa qisqardi, lekin yopiq qoldi.',
    'Два белка органоид собрал сам; затем два белка из цитоплазмы доставлены в органоид.':
      'Ikkita oqsilni organoidning oʻzi yigʻdi; keyin sitoplazmadan ikkita oqsil organoidga yetkazildi.',
    'Новая бактерия: повторить цикл': 'Yangi bakteriya: siklni takrorlash',
    'мембрана хозяина': 'xoʻjayin membranasi',
    'плазматическая мембрана клетки-хозяина': 'xoʻjayin hujayraning plazmatik membranasi',
    'лизосомы не сливаются': 'lizosomalar qoʻshilmaydi',
    'лизосомы не сливаются — переваривания нет': 'lizosomalar qoʻshilmaydi — hazm boʻlmaydi',
    'тилакоиды': 'tilakoidlar',
    'внутренняя — от бактерии': 'ichkisi — bakteriyadan',
    'внутренняя мембрана — мембрана бактерии': 'ichki membrana — bakteriya membranasi',
    'наружная — от хозяина': 'tashqisi — xoʻjayindan',
    'наружная мембрана — от клетки-хозяина': 'tashqi membrana — xoʻjayin hujayradan',
    'кристы — складки мембраны': 'kristalar — membrana burmalari',
    'кристы — складки внутренней мембраны': 'kristalar — ichki membrana burmalari',
    'впячивание внутренней мембраны': 'ichki membrananing botib kirishi',
    'тилакоиды → граны': 'tilakoidlar → granalar',
    'отшнуровались плоские мешочки — тилакоиды; стопка = грана': 'yassi xaltachalar — tilakoidlar uzilib chiqdi; toʻplam = grana',
    'фрагмент ДНК → в ядро': 'DNK boʻlagi → yadroga',
    'кольцо короче, но замкнуто': 'halqa qisqaroq, lekin yopiq',
    'кольцо ДНК укорачивается, но остаётся замкнутым': 'DNK halqasi qisqaradi, lekin yopiq qoladi',
    'ген встроился в хромосому': 'gen xromosomaga joylashdi',
    'белок → в органоид': 'oqsil → organoidga',
    'белок из цитоплазмы → в органоид через две мембраны': 'sitoplazmadan oqsil → ikki membrana orqali organoidga',
    'иРНК с «переехавшего» гена': '«koʻchgan» gendan olingan iRNK',
    'рибосома хозяина 80S': 'xoʻjayin ribosomasi 80S',
    'иРНК с кольцевой ДНК': 'halqasimon DNK dan olingan iRNK',
    'своя рибосома 70S': 'oʻz ribosomasi 70S',
    'свой белок': 'oʻz oqsili',
    'кольцевая ДНК удвоилась': 'halqasimon DNK ikki hissa ortdi',
    'перетяжка': 'torayish (boʻlinish)',
    'Сценарий: аэробная бактерия → митохондрия.': 'Ssenariy: aerob bakteriya → mitoxondriya.',
    'Сценарий: цианобактерия → хлоропласт.': 'Ssenariy: sianobakteriya → xloroplast.',
    'Автоматический режим: этапы идут один за другим. Кнопка «Пауза» остановит процесс.':
      'Avtomatik rejim: bosqichlar ketma-ket boradi. «Pauza» tugmasi jarayonni toʻxtatadi.',
    'Рибосом 80S в органоиде нет.': 'Organoidda 80S ribosomalar yoʻq.',
    'ДНК из ядра не выходит.': 'DNK yadrodan chiqmaydi.',
    'Одна только ДНК не стала бы органоидом.': 'Faqat DNK ning oʻzi organoidga aylanmas edi.',
    'кристы': 'kristalar',
    'тилакоиды и граны': 'tilakoidlar va granalar',
    'Кристы': 'Kristalar',
    'Тилакоиды и граны': 'Tilakoidlar va granalar',
    'Тилакоиды и граны есть в хлоропластах, а не в митохондриях.': 'Tilakoidlar va granalar mitoxondriyalarda emas, xloroplastlarda bor.',
    'Кристы есть в митохондриях, а не в хлоропластах.': 'Kristalar xloroplastlarda emas, mitoxondriyalarda bor.',
    'Ядерная оболочка': 'Yadro qobigʻi',
    'Каналы ЭПС': 'EPT kanallari',
    'функция митохондрии': 'mitoxondriya vazifasi',
    'Митохондрия живёт в клетке. Что она получает от клетки и что даёт ей?':
      'Mitoxondriya hujayrada yashaydi. U hujayradan nima oladi va unga nima beradi?',
    'Она получает органические вещества и O₂, а даёт АТФ': 'U organik moddalar va O₂ oladi, ATF beradi',
    'Она получает органические вещества и O₂, а даёт глюкозу и O₂': 'U organik moddalar va O₂ oladi, glyukoza va O₂ beradi',
    'Глюкозу и O₂ митохондрия не образует.': 'Mitoxondriya glyukoza va O₂ hosil qilmaydi.',
    'Она получает CO₂ и воду, а даёт АТФ': 'U CO₂ va suv oladi, ATF beradi',
    'CO₂ и вода образуются в митохондрии, и она их выделяет.': 'CO₂ va suv mitoxondriyada hosil boʻladi va u ularni chiqaradi.',
    'Она получает CO₂ и воду, а даёт глюкозу и O₂': 'U CO₂ va suv oladi, glyukoza va O₂ beradi',
    'функция хлоропласта': 'xloroplast vazifasi',
    'Хлоропласт живёт в клетке. Что он получает от клетки и что даёт ей?':
      'Xloroplast hujayrada yashaydi. U hujayradan nima oladi va unga nima beradi?',
    'Он получает CO₂ и воду, а даёт глюкозу и O₂': 'U CO₂ va suv oladi, glyukoza va O₂ beradi',
    'Он получает CO₂ и воду, а даёт АТФ': 'U CO₂ va suv oladi, ATF beradi',
    'АТФ, образованная на свету, расходуется в самом хлоропласте.': 'Yorugʻlikda hosil boʻlgan ATF xloroplastning oʻzida sarflanadi.',
    'Он получает органические вещества и O₂, а даёт глюкозу и O₂': 'U organik moddalar va O₂ oladi, glyukoza va O₂ beradi',
    'Органические вещества и O₂ расходует митохондрия.': 'Organik moddalar va O₂ ni mitoxondriya sarflaydi.',
    'Он получает органические вещества и O₂, а даёт АТФ': 'U organik moddalar va O₂ oladi, ATF beradi',
    'гены в ядре': 'yadroda genlar',
    'Часть генов переходит в ядро и встраивается в хромосомы': 'Genlarning bir qismi yadroga oʻtadi va xromosomalarga joylashadi',
    'Все гены переходят в ядро и встраиваются в хромосомы': 'Barcha genlar yadroga oʻtadi va xromosomalarga joylashadi',
    'Часть генов переходит в ядро и остаётся там кольцом ДНК': 'Genlarning bir qismi yadroga oʻtadi va u yerda DNK halqasi boʻlib qoladi',
    'В хромосомах ядра ДНК линейная, а не кольцевая.': 'Yadro xromosomalarida DNK halqasimon emas, chiziqli.',
    'Все гены переходят в ядро и остаются там кольцом ДНК': 'Barcha genlar yadroga oʻtadi va u yerda DNK halqasi boʻlib qoladi',
    'синтез белков органоида': 'organoid oqsillari sintezi',
    'Часть собирают свои рибосомы 70S, часть синтезируется в цитоплазме':
      'Bir qismini oʻzining 70S ribosomalari yigʻadi, bir qismi sitoplazmada sintezlanadi',
    'Часть собирают свои рибосомы 80S, часть синтезируется в цитоплазме':
      'Bir qismini oʻzining 80S ribosomalari yigʻadi, bir qismi sitoplazmada sintezlanadi',
    'Часть собирают свои рибосомы 70S, часть синтезируется в ядре':
      'Bir qismini oʻzining 70S ribosomalari yigʻadi, bir qismi yadroda sintezlanadi',
    'Часть собирают свои рибосомы 80S, часть синтезируется в ядре':
      'Bir qismini oʻzining 80S ribosomalari yigʻadi, bir qismi yadroda sintezlanadi',
    'Органоид растёт перед делением. Как он делится?': 'Organoid boʻlinishdan oldin oʻsadi. U qanday boʻlinadi?',
    'Он удваивает кольцевую ДНК и делится перетяжкой надвое': 'U halqasimon DNK ni ikki hissa oshiradi va torayib ikkiga boʻlinadi',
    'Он удваивает кольцевую ДНК и делится митозом': 'U halqasimon DNK ni ikki hissa oshiradi va mitoz bilan boʻlinadi',
    'В органоиде нет веретена деления: оно разводит хромосомы ядра.': 'Organoidda boʻlinish urchugʻi yoʻq: u yadro xromosomalarini ajratadi.',
    'Он получает копию ДНК из ядра и делится перетяжкой надвое': 'U yadrodan DNK nusxasini oladi va torayib ikkiga boʻlinadi',
    'Он получает копию ДНК из ядра и делится митозом': 'U yadrodan DNK nusxasini oladi va mitoz bilan boʻlinadi',
    'Тренировка пройдена: бактерия стала митохондрией': 'Mashq yakunlandi: bakteriya mitoxondriyaga aylandi',
    'Тренировка пройдена: цианобактерия стала хлоропластом': 'Mashq yakunlandi: sianobakteriya xloroplastga aylandi',
    'Выберите, <b>что происходит дальше</b>, на каждом шаге: от захвата бактерии до деления органоида!':
      'Har bir bosqichda <b>keyin nima sodir boʻlishini</b> tanlang: bakteriyani qamrab olishdan organoid boʻlinishigacha!',

    // ── Secretory Pathway (secretory-pathway) ──────────────────────────────
    'Логотип: цистерны аппарата Гольджи и пузырёк с белком': 'Logotip: Golji apparati sisternalari va oqsilli pufakcha',
    'Учебная сцена: участок клетки с ЭПС, аппаратом Гольджи и плазматической мембраной':
      'Oʻquv sahnasi: EPT, Golji apparati va plazmatik membranaga ega hujayra qismi',
    'Какой белок проходит секреторный путь': 'Qaysi oqsil sekretor yoʻldan oʻtadi',
    'Белок-гормон: фосфорилирование в аппарате Гольджи, выход в кровь':
      'Gormon-oqsil: Golji apparatida fosforlanish, qonga chiqish',
    'Мембранный гликопротеин: гликозилирование в ЭПС, встраивание в мембрану':
      'Membrana glikoproteini: EPT da glikozillanish, membranaga joylashish',
    'Выберите, что происходит с белком дальше на каждом шаге':
      'Har bir bosqichda oqsil bilan keyin nima sodir boʻlishini tanlang',
    'Участок клетки: шероховатая ЭПС с рибосомами, аппарат Гольджи, плазматическая мембрана, снаружи — капилляр':
      'Hujayra qismi: ribosomali donador EPT, Golji apparati, plazmatik membrana, tashqarida — kapillyar',
    'Этапы секреторного пути': 'Sekretor yoʻl bosqichlari',
    'Тренировка: что происходит с гормоном дальше': 'Mashq: gormon bilan keyin nima sodir boʻladi',
    'Тренировка: что происходит с гликопротеином дальше': 'Mashq: glikoprotein bilan keyin nima sodir boʻladi',
    'Синтез на ЭПС': 'EPT da sintez',
    'Пузырёк к Гольджи': 'Goljiga pufakcha',
    'Отправить в аппарат Гольджи': 'Golji apparatiga yuborish',
    'Цистерны Гольджи': 'Golji sisternalari',
    'Провести через цистерны': 'Sisternalar orqali oʻtkazish',
    'Фосфорилировать белок': 'Oqsilni fosforlash',
    'Отправить к мембране': 'Membranaga yuborish',
    'В кровь': 'Qonga',
    'Выпустить в кровь': 'Qonga chiqarish',
    'Гормон в крови — он разносится к клеткам-мишеням': 'Gormon qonda — u nishon hujayralarga tarqatiladi',
    'Гликозилирование': 'Glikozillanish',
    'Присоединить углеводы': 'Uglevodlarni biriktirish',
    'В мембрану клетки': 'Hujayra membranasiga',
    'Встроить в мембрану': 'Membranaga joylashtirish',
    'Гликопротеин в мембране — его углеводы стали частью гликокаликса':
      'Glikoprotein membranada — uning uglevodlari glikokaliksning bir qismiga aylandi',
    'Клетка железы выделяет гормон': 'Bez hujayrasi gormon ajratadi',
    'Белок синтезируется на шероховатой ЭПС и через аппарат Гольджи идёт к мембране клетки. В Гольджи к нему присоединяется остаток фосфорной кислоты — так получается гормон, и он выходит в кровь. Проведите белок по шагам — зелёная кнопка внизу.':
      'Oqsil donador EPT da sintezlanadi va Golji apparati orqali hujayra membranasiga boradi. Goljida unga fosfat kislota qoldigʻi birikadi — shunday qilib gormon hosil boʻladi va u qonga chiqadi. Oqsilni bosqichma-bosqich oʻtkazing — pastdagi yashil tugma.',
    'Синтез белка на шероховатой ЭПС': 'Donador EPT da oqsil sintezi',
    'Рибосома закреплена на мембране ЭПС над белковой порой, а иРНК протягивается через неё от 5′ к 3′, по кодону за шаг. Растущая цепь аминокислот проходит через пору в канал ЭПС. После стоп-кодона рибосома распадается на субъединицы, а цепь прямо в канале ЭПС сворачивается в белок.':
      'Ribosoma EPT membranasida oqsil porasi ustida mahkamlangan, iRNK esa u orqali 5′ dan 3′ ga qarab, har qadamda bitta kodondan tortiladi. Oʻsayotgan aminokislotalar zanjiri pora orqali EPT kanaliga oʻtadi. Stop-kodondan keyin ribosoma subbirliklarga ajraladi, zanjir esa toʻgʻridan-toʻgʻri EPT kanalida oqsilga oʻraladi.',
    'Транспортный пузырёк: из ЭПС в аппарат Гольджи': 'Transport pufakchasi: EPT dan Golji apparatiga',
    'Белок перемещается к краю ЭПС. Мембрана выпячивается и отшнуровывается пузырьком с белком внутри. Пузырёк сливается с ближайшей к ЭПС цистерной Гольджи — его мембрана становится частью цистерны.':
      'Oqsil EPT chetiga siljiydi. Membrana boʻrtib chiqadi va ichida oqsil saqlovchi pufakcha boʻlib uziladi. Pufakcha EPT ga eng yaqin Golji sisternasi bilan qoʻshiladi — uning membranasi sisternaning bir qismiga aylanadi.',
    'Через цистерны аппарата Гольджи': 'Golji apparati sisternalari orqali',
    'Пузырёк отшнуровывается от края одной цистерны и сливается с краем следующей. Так, по краю аппарата Гольджи, белок переходит от цистерны к цистерне до последней.':
      'Pufakcha bir sisterna chetidan uzilib, keyingisining cheti bilan qoʻshiladi. Shu tarzda Golji apparati cheti boʻylab oqsil sisternadan sisternaga oxirgisigacha oʻtadi.',
    'Фосфорилирование: белок становится гормоном': 'Fosforlanish: oqsil gormonga aylanadi',
    'С молекулы АТФ на белок переносится остаток фосфорной кислоты (Ф), АТФ становится АДФ, а белок — готовым гормоном. Фосфорилируются далеко не все гормоны: это пример, чтобы показать суть модификации белка в аппарате Гольджи.':
      'ATF molekulasidan oqsilga fosfat kislota qoldigʻi (F) koʻchiriladi, ATF ADF ga aylanadi, oqsil esa tayyor gormon boʻladi. Hamma gormonlar ham fosforlanavermaydi: bu Golji apparatida oqsil modifikatsiyasi mohiyatini koʻrsatish uchun misol.',
    'Секреторный пузырёк и экзоцитоз': 'Sekretor pufakcha va ekzotsitoz',
    'От последней цистерны отшнуровывается секреторный пузырёк с гормоном. Он сливается с плазматической мембраной, и гормон выходит из клетки — это экзоцитоз. Мембрана пузырька становится частью плазматической мембраны.':
      'Oxirgi sisternadan gormonli sekretor pufakcha uzilib chiqadi. U plazmatik membrana bilan qoʻshiladi va gormon hujayradan chiqadi — bu ekzotsitoz. Pufakcha membranasi plazmatik membrananing bir qismiga aylanadi.',
    'Гормон попадает в кровь': 'Gormon qonga tushadi',
    'Через межклеточное пространство и поры в стенке капилляра гормон попадает в кровь. Кровь разносит его по всему организму, а действует он на клетки-мишени — те, у которых есть рецепторы к нему.':
      'Hujayralararo boʻshliq va kapillyar devoridagi poralar orqali gormon qonga tushadi. Qon uni butun organizm boʻylab tarqatadi, u esa nishon hujayralarga — oʻziga retseptorlari bor hujayralarga taʼsir qiladi.',
    'Путь гормона': 'Gormon yoʻli',
    'Рибосома на ЭПС → канал ЭПС → пузырёк → цистерны Гольджи → фосфорилирование → секреторный пузырёк → экзоцитоз → кровь. Так в аппарате Гольджи фосфорилируется, например, гормон FGF23. Переключите «гликопротеин», чтобы сравнить.':
      'EPT dagi ribosoma → EPT kanali → pufakcha → Golji sisternalari → fosforlanish → sekretor pufakcha → ekzotsitoz → qon. Masalan, FGF23 gormoni Golji apparatida shunday fosforlanadi. Taqqoslash uchun «glikoprotein» ga oʻting.',
    'Клетка встраивает гликопротеин в мембрану': 'Hujayra glikoproteinni membranaga joylashtiradi',
    'Мембранный белок идёт тем же путём: ЭПС → аппарат Гольджи → плазматическая мембрана. Но он всё время встроен в мембрану, а в канале ЭПС к нему присоединяется углеводная цепь — так получается гликопротеин.':
      'Membrana oqsili xuddi shu yoʻldan boradi: EPT → Golji apparati → plazmatik membrana. Lekin u hamma vaqt membranaga oʻrnashgan boʻladi, EPT kanalida esa unga uglevod zanjiri birikadi — shunday qilib glikoprotein hosil boʻladi.',
    'Рибосома закреплена на мембране ЭПС, а иРНК протягивается через неё от 5′ к 3′. Начало белка проходит через пору в канал ЭПС и сворачивается, а гидрофобный участок остаётся в мембране — белок встраивается в неё.':
      'Ribosoma EPT membranasida mahkamlangan, iRNK esa u orqali 5′ dan 3′ ga qarab tortiladi. Oqsil boshi pora orqali EPT kanaliga oʻtadi va oʻraladi, gidrofob qismi esa membranada qoladi — oqsil unga joylashadi.',
    'Гликозилирование в канале ЭПС': 'EPT kanalida glikozillanish',
    'К свернувшемуся белку подходит готовая углеводная цепь и присоединяется к его части в канале ЭПС. Белок с углеводной цепью — гликопротеин.':
      'Oʻralgan oqsilga tayyor uglevod zanjiri keladi va EPT kanalidagi uning qismiga birikadi. Uglevod zanjirli oqsil — glikoprotein.',
    'В мембране пузырька — в аппарат Гольджи': 'Pufakcha membranasida — Golji apparatiga',
    'Гликопротеин перемещается в мембране к краю ЭПС и вместе с её участком отшнуровывается пузырьком. Углеводная цепь обращена внутрь пузырька. Пузырёк сливается с цистерной Гольджи.':
      'Glikoprotein membranada EPT chetiga siljiydi va uning bir qismi bilan birga pufakcha boʻlib uziladi. Uglevod zanjiri pufakcha ichiga qaragan. Pufakcha Golji sisternasi bilan qoʻshiladi.',
    'Через цистерны Гольджи': 'Golji sisternalari orqali',
    'Гликопротеин переходит от цистерны к цистерне в мембране пузырьков — по краю аппарата Гольджи. Углеводная цепь всё время обращена в полость — внутрь цистерны или пузырька.':
      'Glikoprotein pufakchalar membranasida — Golji apparati cheti boʻylab sisternadan sisternaga oʻtadi. Uglevod zanjiri doimo boʻshliqqa — sisterna yoki pufakcha ichiga qaragan.',
    'В мембрану клетки: углеводы — в гликокаликс': 'Hujayra membranasiga: uglevodlar — glikokaliksga',
    'От последней цистерны отшнуровывается секреторный пузырёк с гликопротеином в мембране. Пузырёк сливается с плазматической мембраной: углеводная цепь оказывается снаружи клетки и становится частью гликокаликса.':
      'Oxirgi sisternadan membranasida glikoprotein boʻlgan sekretor pufakcha uzilib chiqadi. Pufakcha plazmatik membrana bilan qoʻshiladi: uglevod zanjiri hujayradan tashqarida qoladi va glikokaliksning bir qismiga aylanadi.',
    'Гликопротеин в мембране': 'Glikoprotein membranada',
    'Углеводная цепь гликопротеина и соседние цепи на мембране образуют гликокаликс — сигнальный и защитный слой животной клетки. Переключите «белок-гормон», чтобы сравнить.':
      'Glikoproteinning uglevod zanjiri va membranadagi qoʻshni zanjirlar glikokaliksni — hayvon hujayrasining signal va himoya qatlamini hosil qiladi. Taqqoslash uchun «gormon-oqsil» ga oʻting.',
    'Белок синтезирован в канале ЭПС.': 'Oqsil EPT kanalida sintezlandi.',
    'Белок в пузырьке перенесён в аппарат Гольджи.': 'Oqsil pufakchada Golji apparatiga koʻchirildi.',
    'Белок дошёл до последней цистерны.': 'Oqsil oxirgi sisternagacha yetib bordi.',
    'Белок фосфорилирован — гормон готов.': 'Oqsil fosforlandi — gormon tayyor.',
    'Экзоцитоз: гормон вышел из клетки.': 'Ekzotsitoz: gormon hujayradan chiqdi.',
    'Гормон в крови: он разносится к клеткам-мишеням.': 'Gormon qonda: u nishon hujayralarga tarqatiladi.',
    'Белок встроен в мембрану ЭПС, его часть в канале ЭПС свернулась.': 'Oqsil EPT membranasiga joylashtirildi, EPT kanalidagi qismi oʻraldi.',
    'Углеводная цепь присоединилась — это гликопротеин.': 'Uglevod zanjiri birikdi — bu glikoprotein.',
    'Гликопротеин дошёл до последней цистерны.': 'Glikoprotein oxirgi sisternagacha yetib bordi.',
    'синтез белка на ЭПС': 'EPT da oqsil sintezi',
    'Рибосома на ЭПС начала синтез белка. Что происходит дальше?': 'EPT dagi ribosoma oqsil sintezini boshladi. Keyin nima sodir boʻladi?',
    'Белок проходит в канал ЭПС и там сворачивается': 'Oqsil EPT kanaliga oʻtadi va u yerda oʻraladi',
    'Белок остаётся в цитоплазме и сворачивается там': 'Oqsil sitoplazmada qoladi va u yerda oʻraladi',
    'Белки на выведение из клетки в цитоплазме не остаются.': 'Hujayradan chiqariladigan oqsillar sitoplazmada qolmaydi.',
    'Белок синтезирует гладкая ЭПС у себя в канале': 'Oqsilni silliq EPT oʻz kanalida sintezlaydi',
    'На гладкой ЭПС нет рибосом: она синтезирует липиды и углеводы.': 'Silliq EPT da ribosomalar yoʻq: u lipidlar va uglevodlarni sintezlaydi.',
    'Белок из аминокислот собирает аппарат Гольджи': 'Aminokislotalardan oqsilni Golji apparati yigʻadi',
    'В аппарате Гольджи нет рибосом, а белок строят рибосомы.': 'Golji apparatida ribosomalar yoʻq, oqsilni esa ribosomalar quradi.',
    'Рибосома закреплена на мембране ЭПС над белковой порой, а иРНК протягивается через неё от 5′ к 3′. Растущая цепь аминокислот проходит через пору в канал ЭПС; после стоп-кодона рибосома распадается на субъединицы.':
      'Ribosoma EPT membranasida oqsil porasi ustida mahkamlangan, iRNK esa u orqali 5′ dan 3′ ga qarab tortiladi. Oʻsayotgan aminokislotalar zanjiri pora orqali EPT kanaliga oʻtadi; stop-kodondan keyin ribosoma subbirliklarga ajraladi.',
    'транспорт в аппарат Гольджи': 'Golji apparatiga transport',
    'Белок свернулся в канале ЭПС. Куда он транспортируется дальше?': 'Oqsil EPT kanalida oʻraldi. U keyin qayerga transport qilinadi?',
    'Везикула от ЭПС переносит белок в аппарат Гольджи': 'EPT dan chiqqan vezikula oqsilni Golji apparatiga tashiydi',
    'Белок переходит в лизосому, и там его переваривают': 'Oqsil lizosomaga oʻtadi va u yerda hazm qilinadi',
    'Лизосомы переваривают пищу и старые органоиды, а этот белок нужен.': 'Lizosomalar oziq va eski organoidlarni hazm qiladi, bu oqsil esa kerak.',
    'Белок выходит в цитоплазму и сам плывёт к мембране': 'Oqsil sitoplazmaga chiqadi va oʻzi membranaga suzib boradi',
    'Мембрана ЭПС не выпускает белок в цитоплазму.': 'EPT membranasi oqsilni sitoplazmaga chiqarmaydi.',
    'Белок через поры ядерной оболочки уходит в ядро': 'Oqsil yadro qobigʻi poralari orqali yadroga ketadi',
    'В ядро белки идут из цитоплазмы, а этот белок в канале ЭПС.': 'Yadroga oqsillar sitoplazmadan boradi, bu oqsil esa EPT kanalida.',
    'Транспортная везикула': 'Transport vezikulasi',
    'Белок перемещается к краю ЭПС, мембрана отшнуровывается везикулой с белком внутри. Везикула сливается с ближней цистерной аппарата Гольджи.':
      'Oqsil EPT chetiga siljiydi, membrana ichida oqsil saqlovchi vezikula boʻlib uziladi. Vezikula Golji apparatining yaqin sisternasi bilan qoʻshiladi.',
    'модификация в аппарате Гольджи': 'Golji apparatida modifikatsiya',
    '✓ Верно. Здесь это фосфорилирование, но так меняют не все гормоны.':
      '✓ Toʻgʻri. Bu yerda bu fosforlanish, lekin hamma gormonlar ham shunday oʻzgartirilmaydi.',
    'Что происходит с белком в аппарате Гольджи?': 'Golji apparatida oqsil bilan nima sodir boʻladi?',
    'Химическая модификация': 'Kimyoviy modifikatsiya',
    'Удлинение полипептидной цепи': 'Polipeptid zanjirining uzayishi',
    'Цепь аминокислот удлиняют рибосомы, а в аппарате Гольджи их нет.':
      'Aminokislotalar zanjirini ribosomalar uzaytiradi, Golji apparatida esa ular yoʻq.',
    'Образование вторичной структуры': 'Ikkilamchi tuzilish hosil boʻlishi',
    'Вторичная структура белка образуется ещё в ЭПС.': 'Oqsilning ikkilamchi tuzilishi hali EPT dayoq hosil boʻladi.',
    'Денатурация': 'Denaturatsiya',
    'При денатурации белок теряет природную структуру и перестаёт работать.':
      'Denaturatsiyada oqsil tabiiy tuzilishini yoʻqotadi va ishlashdan toʻxtaydi.',
    'Модификация в аппарате Гольджи': 'Golji apparatida modifikatsiya',
    'Везикулы переносят белок от цистерны к цистерне. В последней цистерне с АТФ на белок переходит остаток фосфорной кислоты: АТФ становится АДФ, а белок готовым гормоном.':
      'Vezikulalar oqsilni sisternadan sisternaga tashiydi. Oxirgi sisternada ATF dan oqsilga fosfat kislota qoldigʻi oʻtadi: ATF ADF ga aylanadi, oqsil esa tayyor gormonga.',
    'Гормон готов. Как он покидает клетку?': 'Gormon tayyor. U hujayrani qanday tark etadi?',
    'Везикула с гормоном сливается с мембраной клетки (экзоцитоз)':
      'Gormonli vezikula hujayra membranasi bilan qoʻshiladi (ekzotsitoz)',
    'Везикула с гормоном сливается с мембраной клетки (пиноцитоз)':
      'Gormonli vezikula hujayra membranasi bilan qoʻshiladi (pinotsitoz)',
    'При пиноцитозе клетка поглощает капли жидкости, а не выводит вещества.':
      'Pinotsitozda hujayra suyuqlik tomchilarini yutadi, moddalarni chiqarmaydi.',
    'Гормон выходит через белковые каналы мембраны клетки': 'Gormon hujayra membranasining oqsil kanallari orqali chiqadi',
    'Готовый свёрнутый белок через каналы мембраны не проходит.': 'Tayyor oʻralgan oqsil membrana kanallari orqali oʻtmaydi.',
    'Лизосома выносит гормон из клетки': 'Lizosoma gormonni hujayradan olib chiqadi',
    'В лизосоме гормон расщепили бы её ферменты.': 'Lizosomada gormonni uning fermentlari parchalab tashlagan boʻlar edi.',
    'От последней цистерны отшнуровывается секреторная везикула с гормоном. Она сливается с плазматической мембраной, и гормон выходит из клетки.':
      'Oxirgi sisternadan gormonli sekretor vezikula uzilib chiqadi. U plazmatik membrana bilan qoʻshiladi va gormon hujayradan chiqadi.',
    'гормон в крови': 'gormon qonda',
    'Гормон вышел из клетки. Что происходит дальше?': 'Gormon hujayradan chiqdi. Keyin nima sodir boʻladi?',
    'Гормон попадает в кровь, и она разносит его к клеткам-мишеням':
      'Gormon qonga tushadi va qon uni nishon hujayralarga tarqatadi',
    'Гормон уходит по протоку железы в полость органа': 'Gormon bez yoʻli orqali organ boʻshligʻiga ketadi',
    'У желёз внутренней секреции нет протоков.': 'Ichki sekretsiya bezlarida chiqarish yoʻllari yoʻq.',
    'Гормон попадает в кровь и действует на клетки рядом с железой':
      'Gormon qonga tushadi va bez yonidagi hujayralarga taʼsir qiladi',
    'Кровь уносит гормон далеко от железы.': 'Qon gormonni bezdan uzoqqa olib ketadi.',
    'Гормон переносят эритроциты по всему организму': 'Gormonni butun organizm boʻylab eritrotsitlar tashiydi',
    'Эритроциты переносят газы, а гормон растворён в плазме крови.':
      'Eritrotsitlar gazlarni tashiydi, gormon esa qon plazmasida erigan boʻladi.',
    'Гормон в крови': 'Gormon qonda',
    'Гормон проходит через поры стенки капилляра в кровь. Кровь разносит его по организму, а действует он на клетки-мишени, у которых есть рецепторы к нему.':
      'Gormon kapillyar devori poralari orqali qonga oʻtadi. Qon uni organizm boʻylab tarqatadi, u esa oʻziga retseptorlari boʻlgan nishon hujayralarga taʼsir qiladi.',
    'Рибосома на ЭПС начала синтез мембранного белка. Что происходит дальше?':
      'EPT dagi ribosoma membrana oqsilini sintezlashni boshladi. Keyin nima sodir boʻladi?',
    'Белок встраивается в мембрану ЭПС, его начало уходит в канал':
      'Oqsil EPT membranasiga joylashadi, uning boshi kanalga ketadi',
    'Белок целиком уходит в канал ЭПС и плавает там': 'Oqsil butunlay EPT kanaliga ketadi va u yerda suzadi',
    'Гидрофобный участок удерживает белок в мембране ЭПС.': 'Gidrofob qism oqsilni EPT membranasida ushlab turadi.',
    'Белок синтезирует гладкая ЭПС у себя в мембране': 'Oqsilni silliq EPT oʻz membranasida sintezlaydi',
    'Синтез мембранного белка': 'Membrana oqsili sintezi',
    'Начало цепи проходит через пору в канал ЭПС и сворачивается, гидрофобный участок остаётся в мембране. Рибосома после стоп-кодона распадается на субъединицы.':
      'Zanjir boshi pora orqali EPT kanaliga oʻtadi va oʻraladi, gidrofob qism membranada qoladi. Stop-kodondan keyin ribosoma subbirliklarga ajraladi.',
    'гликозилирование': 'glikozillanish',
    'Рядом с белком углеводная цепь. Что происходит дальше?': 'Oqsil yonida uglevod zanjiri bor. Keyin nima sodir boʻladi?',
    'Углеводная цепь присоединяется к части белка в канале ЭПС':
      'Uglevod zanjiri EPT kanalidagi oqsil qismiga birikadi',
    'Углеводная цепь присоединяется к хвосту белка в цитоплазме':
      'Uglevod zanjiri sitoplazmadagi oqsil dumiga birikadi',
    'Углеводная цепь в канале ЭПС, а хвост по другую сторону мембраны.':
      'Uglevod zanjiri EPT kanalida, dumi esa membrananing narigi tomonida.',
    'Аппарат Гольджи присоединяет цепь к части белка в канале ЭПС':
      'Golji apparati zanjirni EPT kanalidagi oqsil qismiga biriktiradi',
    'Белок сейчас в ЭПС, а аппарат Гольджи отдельный органоид.':
      'Oqsil hozir EPT da, Golji apparati esa alohida organoid.',
    'Аппарат Гольджи присоединяет цепь к хвосту белка в цитоплазме':
      'Golji apparati zanjirni sitoplazmadagi oqsil dumiga biriktiradi',
    'Углеводная цепь присоединяется к свернувшейся части белка в канале ЭПС. Белок с углеводной цепью называют гликопротеином.':
      'Uglevod zanjiri EPT kanalidagi oʻralgan oqsil qismiga birikadi. Uglevod zanjirli oqsil glikoprotein deb ataladi.',
    'Гликопротеин в мембране ЭПС. Куда он транспортируется дальше?':
      'Glikoprotein EPT membranasida. U keyin qayerga transport qilinadi?',
    'Везикула от ЭПС переносит гликопротеин в аппарат Гольджи':
      'EPT dan chiqqan vezikula glikoproteinni Golji apparatiga tashiydi',
    'Гликопротеин переходит в лизосому, и там его переваривают':
      'Glikoprotein lizosomaga oʻtadi va u yerda hazm qilinadi',
    'Гликопротеин выходит из мембраны в цитоплазму': 'Glikoprotein membranadan sitoplazmaga chiqadi',
    'Гликопротеин сразу встраивается в мембрану клетки': 'Glikoprotein darhol hujayra membranasiga joylashadi',
    'Везикулы из ЭПС не сливаются с мембраной клетки.': 'EPT dan chiqqan vezikulalar hujayra membranasi bilan qoʻshilmaydi.',
    'Гликопротеин вместе с участком мембраны ЭПС отшнуровывается везикулой; углеводная цепь обращена внутрь неё. Везикула сливается с цистерной аппарата Гольджи.':
      'Glikoprotein EPT membranasining bir qismi bilan birga vezikula boʻlib uziladi; uglevod zanjiri uning ichiga qaragan. Vezikula Golji apparati sisternasi bilan qoʻshiladi.',
    'углеводы снаружи': 'uglevodlar tashqarida',
    'Гликопротеин попал в аппарат Гольджи. Что происходит дальше?':
      'Glikoprotein Golji apparatiga tushdi. Keyin nima sodir boʻladi?',
    'Гликопротеин встраивается в мембрану клетки углеводами наружу':
      'Glikoprotein hujayra membranasiga uglevodlari tashqariga qaragan holda joylashadi',
    'Гликопротеин встраивается в мембрану клетки углеводами внутрь':
      'Glikoprotein hujayra membranasiga uglevodlari ichkariga qaragan holda joylashadi',
    'Полость везикулы в цитоплазму не открывается.': 'Vezikula boʻshligʻi sitoplazmaga ochilmaydi.',
    'Гликопротеин выходит из клетки свободным, углеводами наружу':
      'Glikoprotein hujayradan erkin holda, uglevodlari tashqariga qarab chiqadi',
    'Гликопротеин выходит из клетки свободным, углеводами внутрь':
      'Glikoprotein hujayradan erkin holda, uglevodlari ichkariga qarab chiqadi',
    'Везикулы проносят гликопротеин через цистерны, углеводы всё время обращены в полость. Секреторная везикула сливается с мембраной клетки, и углеводы оказываются снаружи.':
      'Vezikulalar glikoproteinni sisternalar orqali olib oʻtadi, uglevodlar doimo boʻshliqqa qaragan. Sekretor vezikula hujayra membranasi bilan qoʻshiladi va uglevodlar tashqarida qoladi.',
    'гликокаликс': 'glikokaliks',
    'Углеводы теперь снаружи клетки. Что происходит дальше?': 'Uglevodlar endi hujayradan tashqarida. Keyin nima sodir boʻladi?',
    'Они входят в гликокаликс и участвуют в узнавании клеток':
      'Ular glikokaliksga kiradi va hujayralarning bir-birini tanishida ishtirok etadi',
    'Они входят в гликокаликс и придают клетке жёсткую форму':
      'Ular glikokaliksga kiradi va hujayraga qattiq shakl beradi',
    'Тонкий гликокаликс не служит клетке жёсткой опорой.': 'Yupqa glikokaliks hujayra uchun qattiq tayanch boʻla olmaydi.',
    'Они входят в клеточную стенку и участвуют в узнавании клеток':
      'Ular hujayra devoriga kiradi va hujayralarning bir-birini tanishida ishtirok etadi',
    'У животной клетки нет клеточной стенки.': 'Hayvon hujayrasida hujayra devori yoʻq.',
    'Они входят в клеточную стенку и придают клетке жёсткую форму':
      'Ular hujayra devoriga kiradi va hujayraga qattiq shakl beradi',
    'Углеводные цепи гликопротеинов и гликолипидов на наружной стороне мембраны образуют гликокаликс. Он участвует в узнавании клеток и защищает мембрану.':
      'Membrananing tashqi tomonidagi glikoproteinlar va glikolipidlarning uglevod zanjirlari glikokaliksni hosil qiladi. U hujayralarni tanishda ishtirok etadi va membranani himoya qiladi.',
    'цепь аминокислот': 'aminokislotalar zanjiri',
    'белок сворачивается': 'oqsil oʻralmoqda',
    'шероховатая ЭПС': 'donador EPT',
    'плазматическая мембрана': 'plazmatik membrana',
    'капилляр': 'kapillyar',
    'субъединицы рибосомы': 'ribosoma subbirliklari',
    'канал ЭПС': 'EPT kanali',
    'углеводная цепь': 'uglevod zanjiri',
    'транспортный пузырёк': 'transport pufakchasi',
    'цистерны аппарата Гольджи': 'Golji apparati sisternalari',
    'пузырёк': 'pufakcha',
    'новый гликопротеин': 'yangi glikoprotein',
    'гликолипид': 'glikolipid',
    'межклеточное пространство': 'hujayralararo boʻshliq',
    'стенка капилляра': 'kapillyar devori',
    'эритроцит': 'eritrotsit',
    'с кровью — к клеткам-мишеням': 'qon bilan — nishon hujayralarga',
    'Белок-гормон: фосфорилирование в Гольджи, выход в кровь.':
      'Gormon-oqsil: Goljida fosforlanish, qonga chiqish.',
    'Гликопротеин: гликозилирование в ЭПС, встраивание в мембрану.':
      'Glikoprotein: EPT da glikozillanish, membranaga joylashish.',
    'Автоматический режим: шаги идут один за другим. «Пауза» остановит процесс.':
      'Avtomatik rejim: qadamlar ketma-ket boradi. «Pauza» jarayonni toʻxtatadi.',
    'Режим по шагам: каждый шаг запускается кнопкой.':
      'Bosqichma-bosqich rejim: har bir qadam tugma bilan ishga tushiriladi.',
    'Выберите, что происходит с белком <b>дальше</b>: на каждом шаге — четыре варианта, верный один!':
      'Oqsil bilan <b>keyin</b> nima sodir boʻlishini tanlang: har bir bosqichda — toʻrtta variant, bittasi toʻgʻri!',
    'Тренировка: путь гормона': 'Mashq: gormon yoʻli',
    'Тренировка: путь гликопротеина': 'Mashq: glikoprotein yoʻli',
    'На каждом шаге выберите, что происходит с белком дальше. Ошиблись — выберите другой вариант. После верного ответа сцена покажет этот шаг.':
      'Har bir bosqichda oqsil bilan keyin nima sodir boʻlishini tanlang. Xato qilsangiz — boshqa variantni tanlang. Toʻgʻri javobdan soʻng sahna bu qadamni koʻrsatadi.',
    'Белок-гормон': 'Gormon-oqsil',
    'Тренировка пройдена: гормон в крови': 'Mashq yakunlandi: gormon qonda',
    'Тренировка пройдена: гликопротеин в мембране': 'Mashq yakunlandi: glikoprotein membranada',
    'Животная клетка': 'Hayvon hujayrasi',
    'Растительная клетка': 'Oʻsimlik hujayrasi',
    'Грибная клетка': 'Zamburugʻ hujayrasi',
    'Бактериальная клетка': 'Bakteriya hujayrasi',
    'Чем отличается': 'Nimasi bilan farq qiladi',
    'Клеточной стенки нет, поэтому возможен фагоцитоз. На мембране расположен гликокаликс. Пластид нет, запасной углевод — гликоген. Есть клеточный центр, бывают реснички и жгутики. Вакуоли мелкие; сократительные — у пресноводных одноклеточных.':
      'Hujayra devori yoʻq, shuning uchun fagotsitoz mumkin. Membranada glikokaliks joylashgan. Plastidalar yoʻq, zaxira uglevod — glikogen. Hujayra markazi bor, kiprikcha va xivchinlar boʻladi. Vakuollar mayda; chuchuk suv bir hujayralilarida qisqaruvchi vakuollar bor.',
    'Клеточная стенка из целлюлозы, крупная центральная вакуоль с клеточным соком и пластиды. Запасной углевод — крахмал. Центриолей у высших растений нет. Цитоплазма движется вокруг вакуоли — это циклоз.':
      'Sellyulozadan iborat hujayra devori, hujayra shirali yirik markaziy vakuol va plastidalar bor. Zaxira uglevod — kraxmal. Oliy oʻsimliklarda sentriolalar yoʻq. Sitoplazma vakuol atrofida harakatlanadi — bu sikloz.',
    'Сначала митохондрия сама синтезирует два своих белка (бирюзовые): с её кольцевой ДНК списывается иРНК, и своя рибосома 70S собирает по ней белок. Затем работают оба гена, переехавшие в ядро: иРНК выходит из ядра через пору, рибосома хозяина (80S) собирает белок, и он переносится в митохондрию через обе мембраны. Органоид полуавтономен: без ядра он уже не обойдётся.':
      'Avval mitoxondriya oʻzining ikkita oqsilini (firuza rangli) oʻzi sintezlaydi: uning halqasimon DNK sidan iRNK koʻchiriladi va oʻz ribosomasi 70S u boʻyicha oqsil yigʻadi. Soʻngra yadroga koʻchgan har ikkala gen ishlaydi: iRNK yadrodan pora orqali chiqadi, xoʻjayin ribosomasi (80S) oqsil yigʻadi va u ikkala membrana orqali mitoxondriyaga oʻtkaziladi. Organoid yarim avtonom: yadrosiz yashay olmaydi.',
    'митохондрий': 'mitoxondriyalarning',
    'хлоропластов': 'xloroplastlarning',
    'бактерию': 'bakteriyani',
    'хлоропласта': 'xloroplastning',
    'хлоропласте': 'xloroplastda',
    'митохондриальных': 'mitoxondrial',
    'хлоропластных': 'xloroplast',
    'клетка-хозяин и ': 'xoʻjayin hujayra va ',
    'Органоид разделился: ': 'Organoid boʻlindi: ',
    ', в каждом — свой белок и белок из цитоплазмы.': ', har birida — oʻz oqsili va sitoplazmadan kelgan oqsil.',
    'Встраивание в плазматическую мембрану': 'Plazmatik membranaga joylashish',
    'Секреторный пузырёк сливается с плазматической мембраной, его мембрана становится её частью. Гликопротеин остаётся в мембране, а углеводная цепь, которая была внутри пузырька, теперь обращена наружу — в гликокаликс.':
      'Sekretor pufakcha plazmatik membrana bilan qoʻshiladi, uning membranasi hujayra membranasining bir qismiga aylanadi. Glikoprotein membranada qoladi, pufakcha ichida boʻlgan uglevod zanjiri esa endi tashqariga — glikokaliksga qaragan boʻladi.',
    'Гликопротеин в гликокаликсе': 'Glikokaliksdagi glikoprotein',
    'Рибосома на ЭПС → мембрана ЭПС → гликозилирование → пузырёк → цистерны Гольджи → секреторный пузырёк → плазматическая мембрана. Углеводы, обращённые в канал ЭПС, оказались снаружи: вместе с углеводами других гликопротеинов и гликолипидов они образуют гликокаликс — он участвует в узнавании клеток и защищает мембрану. Переключите «гормон», чтобы сравнить.':
      'EPT dagi ribosoma → EPT membranasi → glikozillanish → pufakcha → Golji sisternalari → sekretor pufakcha → plazmatik membrana. EPT kanaliga qaragan uglevodlar tashqarida qoldi: boshqa glikoproteinlar va glikolipidlarning uglevodlari bilan birga ular glikokaliksni hosil qiladi — u hujayralarni tanishda qatnashadi va membranani himoya qiladi. Taqqoslash uchun «gormon»ga oʻting.',
    'Белок синтезирован и свернулся в канале ЭПС.': 'Oqsil sintezlandi va EPT kanalida oʻraldi.',
    'Пузырёк слился с цистерной аппарата Гольджи.': 'Pufakcha Golji apparati sisternasi bilan qoʻshildi.',
    'Гидрофобный участок удерживает белок в мембране.': 'Gidrofob qism oqsilni membranada ushlab turadi.'
  };

  var REGEX = [
    // endosymbiosis dynamic templates & concatenations
    [/^клетка-хозяин и\s+(.+)$/, function (_, b) {
      return 'xoʻjayin hujayra va ' + window.EDUSAT_SIM_LANG.translateText(b);
    }],
    [/^захват\s+(.+)$/, function (_, b) {
      return window.EDUSAT_SIM_LANG.translateText(b) + 'ning qamrab olinishi';
    }],
    [/^Что по теории эндосимбиоза произойдёт с\s+(аэробной бактерией|цианобактерией)\?$/, function (_, b) {
      return 'Endosimbioz nazariyasiga koʻra ' + (b === 'аэробной бактерией' ? 'aerob bakteriya' : 'sianobakteriya') + ' bilan nima sodir boʻladi?';
    }],
    [/^Клетка захватит\s+(бактерию|цианобактерию)\s+целиком в мембранный пузырёк$/, function (_, b) {
      return 'Hujayra ' + (b === 'бактерию' ? 'bakteriyani' : 'sianobakteriyani') + ' butunlay membranali pufakchaga qamrab oladi';
    }],
    [/^В клетку проникнет кольцевая ДНК\s+(бактерии|цианобактерии)$/, function (_, b) {
      return 'Hujayraga ' + (b === 'бактерии' ? 'bakteriyaning' : 'sianobakteriyaning') + ' halqasimon DNK si kiradi';
    }],
    [/^Мембрана\s+(бактерии|цианобактерии)\s+сольётся с мембраной клетки$/, function (_, b) {
      return (b === 'бактерии' ? 'Bakteriya' : 'Sianobakteriya') + ' membranasi hujayra membranasi bilan qoʻshiladi';
    }],
    [/^Содержимое\s+(бактерии|цианобактерии)\s+тогда смешалось бы с цитоплазмой клетки\.$/, function (_, b) {
      return 'Unda ' + (b === 'бактерии' ? 'bakteriya' : 'sianobakteriya') + ' tarkibi hujayra sitoplazmasi bilan aralashib ketgan boʻlar edi.';
    }],
    [/^Клетка разрушит\s+(бактерию|цианобактерию)\s+гидролитическими ферментами$/, function (_, b) {
      return 'Hujayra ' + (b === 'бактерию' ? 'bakteriyani' : 'sianobakteriyani') + ' gidrolitik fermentlar bilan parchalab tashlaydi';
    }],
    [/^Разрушенная\s+(бактерия|цианобактерия)\s+не стала бы органоидом\.$/, function (_, b) {
      return 'Parchalangan ' + (b === 'бактерия' ? 'bakteriya' : 'sianobakteriya') + ' organoidga aylanmagan boʻlar edi.';
    }],
    [/^Какие мембранные структуры формируются у предка\s+(митохондрии|хлоропласта)\?$/, function (_, o) {
      return (o === 'митохондрии' ? 'Mitoxondriya' : 'Xloroplast') + ' ajdodida qanday membranali tuzilmalar shakllanadi?';
    }],
    [/^Ядро есть у клетки-хозяина, а у\s+(бактерии|цианобактерии)\s+его нет\.$/, function (_, b) {
      return 'Yadro xoʻjayin hujayrada bor, ' + (b === 'бактерии' ? 'bakteriyada' : 'sianobakteriyada') + ' esa yoʻq.';
    }],
    [/^ЭПС есть у клетки-хозяина, а у\s+(бактерии|цианобактерии)\s+её нет\.$/, function (_, b) {
      return 'EPT xoʻjayin hujayrada bor, ' + (b === 'бактерии' ? 'bakteriyada' : 'sianobakteriyada') + ' esa yoʻq.';
    }],
    [/^Проходят миллионы лет\. Что происходит с генами\s+(митохондрии|хлоропласта)\?$/, function (_, o) {
      return 'Millionlab yillar oʻtadi. ' + (o === 'митохондрии' ? 'Mitoxondriya' : 'Xloroplast') + ' genlari bilan nima sodir boʻladi?';
    }],
    [/^Своя кольцевая ДНК у\s+(митохондрий|хлоропластов)\s+есть и сейчас\.$/, function (_, o) {
      return (o === 'митохондрий' ? 'Mitoxondriyalarning' : 'Xloroplastlarning') + ' oʻz halqasimon DNK si hozir ham bor.';
    }],
    [/^(Митохондрии|Хлоропласты)\s+и сейчас хранят свою кольцевую ДНК\.$/, function (_, o) {
      return (o === 'Митохондрии' ? 'Mitoxondriyalar' : 'Xloroplastlar') + ' hozir ham oʻz halqasimon DNK sini saqlaydi.';
    }],
    [/^Гены теперь и в\s+(митохондрии|хлоропласте),\s*и в ядре\. Где происходит синтез\s+(митохондриальных|хлоропластных)\s+белков\?$/, function (_, o, adj) {
      return 'Genlar endi ' + (o === 'митохондрии' ? 'mitoxondriyada' : 'xloroplastda') + ' ham, yadroda ham bor. ' + (adj === 'митохондриальных' ? 'Mitoxondriya' : 'Xloroplast') + ' oqsillari sintezi qayerda kechadi?';
    }],
    [/^Органоид разделился:\s*(.+?),\s*в каждом — свой белок и белок из цитоплазмы\.$/, function (_, d) {
      return 'Organoid boʻlindi: ' + window.EDUSAT_SIM_LANG.translateText(d) + ', har birida — oʻz oqsili va sitoplazmadan kelgan oqsil.';
    }],
    [/^(.+?):\s*цикл завершён$/, function (_, x) {
      return window.EDUSAT_SIM_LANG.translateText(x) + ': sikl yakunlandi';
    }],
    [/^идёт:\s*(.+)$/, function (_, x) {
      return 'bormoqda: ' + window.EDUSAT_SIM_LANG.translateText(x);
    }],
    [/^Подождите:\s*этап\s*«([^»]+)»\s*ещё\s*идёт\.$/, function (_, st) {
      return 'Kuting: «' + window.EDUSAT_SIM_LANG.translateText(st) + '» bosqichi hali davom etmoqda.';
    }]
  ];

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
