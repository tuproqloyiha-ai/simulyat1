/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 4A
   Covers: polynucleotide, replication, transcription.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  function tr(s) {
    return window.EDUSAT_SIM_LANG.translateText(s);
  }

  function mol(s) {
    return String(s).replace(/[АУГЦТ]/g, function (c) {
      return ({ 'А': 'A', 'У': 'U', 'Г': 'G', 'Ц': 'C', 'Т': 'T' })[c] || c;
    });
  }

  var DICT = {
    // ── Polynucleotide (polynucleotide) ────────────────────────────────────
    'Логотип: участок полинуклеотидной цепи со свободной 3′-OH на конце':
      'Logotip: oxirida erkin 3′-OH boʻlgan polinukleotid zanjiri qismi',
    'Учебная сцена: присоединение нуклеотидов к 3′-концу полинуклеотидной цепи':
      'Oʻquv sahnasi: polinukleotid zanjirining 3′-uchiga nukleotidlar birikishi',
    'Одна цепь РНК: рибоза, урацил': 'Bitta RNK zanjiri: riboza, uratsil',
    'Две антипараллельные цепи ДНК: новая цепь растёт на матричной':
      'Ikkita antiparallel DNK zanjiri: yangi zanjir matritsa zanjirida oʻsadi',
    'Присоединённые нуклеотиды': 'Biriktirilgan nukleotidlar',
    'Полинуклеотидная цепь: нуклеотид подходит к 3′-концу, отщепляется пирофосфат, образуется фосфодиэфирная связь':
      'Polinukleotid zanjiri: nukleotid 3′-uchga yaqinlashadi, pirofosfat ajralib chiqadi, fosfodiefir bogʻ hosil boʻladi',
    'Какой нуклеотид присоединить': 'Qaysi nukleotidni biriktirish kerak',
    'α-фосфат — напротив 3′-OH…': 'α-fosfat — 3′-OH qarshisida…',
    '3′-OH атакует α-фосфат…': '3′-OH α-fosfatga hujum qiladi…',
    'Уходит пирофосфат…': 'Pirofosfat chiqib ketadi…',
    'Образуется фосфодиэфирная связь…': 'Fosfodiefir bogʻ hosil boʻladi…',
    'Нуклеотид, парный матрице, встаёт α-фосфатом к 3′-OH цепи.':
      'Matritsaga juft boʻlgan nukleotid α-fosfati bilan zanjirning 3′-OH tomoniga keladi.',
    'Нуклеотид с тремя фосфатами (α, β, γ) встаёт α-фосфатом к 3′-OH цепи.':
      'Uchta fosfatli (α, β, γ) nukleotid α-fosfati bilan zanjirning 3′-OH tomoniga keladi.',
    'Кислород 3′-OH атакует α-фосфат, связь α–β рвётся.':
      '3′-OH kislorodi α-fosfatga hujum qiladi, α–β bogʻ uziladi.',
    'Уходит пирофосфат (β + γ); энергия разрыва — на новую связь.':
      'Pirofosfat (β + γ) chiqib ketadi; uzilish energiyasi yangi bogʻga sarflanadi.',
    'Образуется фосфодиэфирная связь 3′-C — O — P — O — 5′-C.':
      '3′-C — O — P — O — 5′-C fosfodiefir bogʻi hosil boʻladi.',
    'Цепь РНК и её 3′-конец': 'RNK zanjiri va uning 3′-uchi',
    '<p>Нуклеотиды связаны фосфодиэфирными связями; атомы углерода пентозы пронумерованы 1′–5′. У 3′-углерода последнего нуклеотида — свободная группа OH: только к ней присоединяется новый нуклеотид.</p>':
      '<p>Nukleotidlar fosfodiefir bogʻlar bilan bogʻlangan; pentoza uglerod atomlari 1′–5′ raqamlangan. Oxirgi nukleotidning 3′-uglerodida erkin OH guruhi bor: yangi nukleotid faqat unga birikadi.</p>',
    '3′-конец': '3′-uchi',
    'Цепь удлинилась на один нуклеотид': 'Zanjir bitta nukleotidga uzaydi',
    '<p>Свободная 3′-OH теперь у нового нуклеотида — следующий присоединится к ней. Поэтому цепь растёт только от 5′ к 3′.</p>':
      '<p>Endi erkin 3′-OH yangi nukleotidda — keyingisi unga birikadi. Shuning uchun zanjir faqat 5′ dan 3′ ga qarab oʻsadi.</p>',
    'Цепь растёт от 5′ к 3′': 'Zanjir 5′ dan 3′ ga oʻsadi',
    '<p>3′-OH цепи + α-фосфат нуклеотида → фосфодиэфирная связь + пирофосфат. Поэтому цепь растёт только с 3′-конца. В клетке реакцию проводит фермент РНК-полимераза.</p>':
      '<p>Zanjirning 3′-OH + nukleotidning α-fosfati → fosfodiefir bogʻ + pirofosfat. Shuning uchun zanjir faqat 3′-uchidan oʻsadi. Hujayrada reaksiyani RNK-polimeraza fermenti olib boradi.</p>',
    'Новая цепь ДНК на матрице': 'Matritsada yangi DNK zanjiri',
    '<p>Цепи ДНК антипараллельны. Новая цепь растёт на матричной: к её свободной 3′-OH присоединяется нуклеотид, комплементарный матрице (А–Т, Г–Ц).</p>':
      '<p>DNK zanjirlari antiparallel. Yangi zanjir matritsa zanjirida oʻsadi: uning erkin 3′-OH guruhiga matritsaga komplementar nukleotid birikadi (A–T, G–C).</p>',
    'Новая цепь удлинилась на один нуклеотид': 'Yangi zanjir bitta nukleotidga uzaydi',
    '<p>Свободная 3′-OH теперь у нового нуклеотида — следующий встанет к ней, напротив следующего нуклеотида матрицы. Цепь растёт от 5′ к 3′.</p>':
      '<p>Endi erkin 3′-OH yangi nukleotidda — keyingisi matritsaning keyingi nukleotidi qarshisiga, unga birikadi. Zanjir 5′ dan 3′ ga oʻsadi.</p>',
    'Новая цепь растёт от 5′ к 3′': 'Yangi zanjir 5′ dan 3′ ga oʻsadi',
    '<p>3′-OH цепи + α-фосфат нуклеотида → фосфодиэфирная связь + пирофосфат. Новая цепь комплементарна матрице и антипараллельна ей. В клетке реакцию проводит фермент ДНК-полимераза.</p>':
      '<p>Zanjirning 3′-OH + nukleotidning α-fosfati → fosfodiefir bogʻ + pirofosfat. Yangi zanjir matritsaga komplementar va antiparallel. Hujayrada reaksiyani DNK-polimeraza fermenti olib boradi.</p>',
    'Нуклеотиды присоединяются к 3′-концу: цепь растёт 5′ → 3′':
      'Nukleotidlar 3′-uchga birikadi: zanjir 5′ → 3′ yoʻnalishda oʻsadi',
    'Цепи антипараллельны: матрица читается 3′ → 5′, а новая цепь растёт 5′ → 3′':
      'Zanjirlar antiparallel: matritsa 3′ → 5′ oʻqiladi, yangi zanjir esa 5′ → 3′ oʻsadi',
    'рост цепи': 'zanjir oʻsishi',
    'матрица': 'matritsa',
    'путь H': 'H yoʻli',
    '5′-конец': '5′-uchi',
    '↑ к 5′-концу': '↑ 5′-uchga tomon',
    'фосфодиэфирные\nсвязи': 'fosfodiefir\nbogʻlar',
    'фосфодиэфирные связи': 'fosfodiefir bogʻlar',
    ' — нуклеотид': ' — nukleotid',
    ' — дезоксинуклеозидтрифосфат': ' — dezoksinukleozidtrifosfat',
    ' — нуклеозидтрифосфат': ' — nukleozidtrifosfat',
    'пирофосфат': 'pirofosfat',
    'Перетащите к 3′-концу нуклеотид, парный матрице, или нажмите на него':
      'Matritsaga juft boʻlgan nukleotidni 3′-uchga sudrab oʻting yoki ustiga bosing',
    'Перетащите к 3′-концу нуклеотид, парный матрице':
      'Matritsaga juft boʻlgan nukleotidni 3′-uchga sudrab oʻting',
    'Нуклеотид, парный матрице, — к 3′-концу':
      'Matritsaga juft nukleotidni — 3′-uchga',
    'Перетащите нуклеотид к 3′-концу цепи или нажмите на него':
      'Nukleotidni zanjirning 3′-uchiga sudrab oʻting yoki ustiga bosing',
    'Перетащите нуклеотид к 3′-концу цепи':
      'Nukleotidni zanjirning 3′-uchiga sudrab oʻting',
    'Перетащите нуклеотид к 3′-концу':
      'Nukleotidni 3′-uchga sudrab oʻting',
    'стрелка': 'koʻrsatkich',
    'К 5′-концу нуклеотид не присоединяется: там фосфат, а не свободная 3′-OH.':
      'Nukleotid 5′-uchga birikmaydi: u yerda erkin 3′-OH emas, fosfat bor.',
    'Нуклеотид подходит к 3′-концу…': 'Nukleotid 3′-uchga yaqinlashmoqda…',
    'Как образуется связь': 'Bogʻ qanday hosil boʻladi',
    'Нуклеотид 3 из 3': '3 tadan 3-nukleotid',
    'ДНК: новая цепь растёт на матричной, нуклеотиды — по комплементарности.':
      'DNK: yangi zanjir matritsa zanjirida oʻsadi, nukleotidlar komplementarlik boʻyicha tanlanadi.',
    'РНК: одна цепь, пентоза — рибоза, вместо Т — У.':
      'RNK: bitta zanjir, pentoza — riboza, T oʻrniga — U.',

    // ── DNA Replication (replication) ──────────────────────────────────────
    'Логотип: двойная спираль': 'Logotip: qoʻsh spiral',
    'Учебная сцена репликации ДНК': 'DNK replikatsiyasi oʻquv sahnasi',
    'Вернуться к предыдущему этапу': 'Oldingi bosqichga qaytish',
    'Ферменты репликации — по порядку, как в клетке':
      'Replikatsiya fermentlari — hujayradagi tartibda',
    'Три гипотезы репликации: консервативная, дисперсная и полуконсервативная':
      'Replikatsiyaning uch gipotezasi: konservativ, dispers va yarim konservativ',
    'Выберите, что происходит дальше на каждом шаге репликации':
      'Replikatsiyaning har bir qadamida keyin nima sodir boʻlishini tanlang',
    'Короткая молекула ДНК из нуклеотидов удваивается по выбранной гипотезе: красные нуклеотиды — исходные, синие — новые':
      'Nukleotidlardan iborat qisqa DNK molekulasi tanlangan gipoteza boʻyicha ikki hissa ortadi: qizil nukleotidlar — dastlabki, koʻk — yangi',
    'Молекула ДНК и ферменты репликации': 'DNK molekulasi va replikatsiya fermentlari',
    'Гипотезы репликации ДНК': 'DNK replikatsiyasi gipotezalari',
    'Исходная молекула остаётся целой, новая строится целиком заново':
      'Dastlabki molekula butun qoladi, yangisi butunlay boshidan quriladi',
    'Старые и новые участки перемешаны в каждой цепи':
      'Har bir zanjirda eski va yangi qismlar aralashgan',
    'В каждой новой молекуле одна старая цепь и одна новая':
      'Har bir yangi molekulada bitta eski va bitta yangi zanjir bor',
    'Репликация ДНК: ферменты и гипотезы': 'DNK replikatsiyasi: fermentlar va gipotezalar',
    'Репликация ДНК: как работают ферменты': 'DNK replikatsiyasi: fermentlar qanday ishlaydi',
    'Молекула ДНК — двойная спираль из двух цепей. Цепи держатся вместе водородными связями между азотистыми основаниями (жёлтые и зелёные).':
      'DNK molekulasi — ikki zanjirdan iborat qoʻsh spiral. Zanjirlar azotli asoslar (sariq va yashil) orasidagi vodorod bogʻlar bilan birga ushlab turiladi.',
    'Хеликаза расплетает ДНК': 'Xelikaza DNK ni yoyadi',
    'Хеликаза разрывает водородные связи между комплементарными основаниями. Цепи расходятся — образуется репликативная вилка (Y-образная структура), которая движется вдоль ДНК. Расплетая спираль, хеликаза перекручивает её впереди вилки.':
      'Xelikaza komplementar asoslar orasidagi vodorod bogʻlarni uzadi. Zanjirlar ajraladi — DNK boʻylab harakatlanadigan replikatsiya vilkasi (Y-simon tuzilma) hosil boʻladi. Spiralni yoyarkan, xelikaza uni vilka oldida burab qoʻyadi.',
    'Топоизомераза снимает напряжение': 'Topoizomeraza taranglikni yoʻqotadi',
    'Хеликаза перекрутила спираль впереди вилки — возникло напряжение. Топоизомераза надрезает цепь, даёт спирали раскрутиться и возвращает её в исходное состояние — цепи становятся доступны для других ферментов.':
      'Xelikaza vilka oldidagi spiralni burab qoʻydi — taranglik yuzaga keldi. Topoizomeraza zanjirni kesadi, spiralga yoyilishga imkon beradi va uni dastlabki holatiga qaytaradi — zanjirlar boshqa fermentlar uchun ochiq boʻladi.',
    'SSB-белки стабилизируют цепи': 'SSB-oqsillar zanjirlarni barqarorlashtiradi',
    'Разъединённые материнские цепи стремятся снова «сшиться» друг с другом. Стабилизирующие белки SSB садятся на одиночные цепи и не дают им соединиться.':
      'Ajratilgan ona zanjirlar yana bir-biriga «tikilib» qolishga intiladi. Barqarorlashtiruvchi SSB-oqsillar yakka zanjirlarga oʻtirib, ularning qoʻshilishiga yoʻl qoʻymaydi.',
    'Праймаза синтезирует РНК-праймеры': 'Praymaza RNK-praymerlarni sintezlaydi',
    'На каждой материнской цепи праймаза строит короткий фрагмент РНК — праймер. Без праймера ДНК-полимераза не может начать работу. Праймер антипараллелен матрице: там, где у материнской цепи 3′-конец, у праймера 5′-конец.':
      'Har bir ona zanjirda praymaza qisqa RNK boʻlagi — praymer quradi. Praymersiz DNK-polimeraza ish boshlay olmaydi. Praymer matritsaga antiparallel: ona zanjirda 3′-uchi boʻlgan joyda praymerda 5′-uchi boʻladi.',
    'ДНК-полимераза строит лидирующую цепь': 'DNK-polimeraza yetakchi zanjirni quradi',
    'ДНК-полимераза присоединяется к праймеру и добавляет нуклеотиды к 3′-концу растущей цепи — комплементарно материнской. Лидирующая цепь (внизу) растёт непрерывно, вслед за вилкой.':
      'DNK-polimeraza praymerga birikadi va oʻsayotgan zanjirning 3′-uchiga ona zanjirga komplementar tarzda nukleotidlar qoʻshadi. Yetakchi zanjir (pastda) vilka ortidan uzluksiz oʻsadi.',
    'ДНК-полимераза строит отстающую цепь': 'DNK-polimeraza kechikuvchi zanjirni quradi',
    'Отстающая цепь (вверху) строится в противоположную сторону — фрагментами Оказаки. Для каждого фрагмента праймаза делает новый праймер, и к нему приходит новая молекула полимеразы.':
      'Kechikuvchi zanjir (yuqorida) qarama-qarshi tomonga — Okazaki fragmentlari shaklida quriladi. Har bir fragment uchun praymaza yangi praymer yasaydi va unga yangi polimeraza molekulasi keladi.',
    'Отстающая цепь — фрагментами Оказаки': 'Kechikuvchi zanjir — Okazaki fragmentlari bilan',
    'Хеликаза продолжает двигать вилку. Лидирующая цепь достраивается непрерывно, а на отстающей появляются всё новые фрагменты Оказаки — каждый со своим праймером.':
      'Xelikaza vilkani surishda davom etadi. Yetakchi zanjir uzluksiz qurilib boradi, kechikuvchi zanjirda esa har biri oʻz praymeriga ega yangi Okazaki fragmentlari paydo boʻladi.',
    'Нуклеаза удаляет праймеры': 'Nukleaza praymerlarni olib tashlaydi',
    'Когда участок скопирован, нуклеаза вырезает РНК-праймеры, а ДНК-полимераза заполняет образовавшиеся пробелы фрагментами ДНК.':
      'Qism nusxalangach, nukleaza RNK-praymerlarni qirqib tashlaydi, DNK-polimeraza esa hosil boʻlgan boʻshliqlarni DNK fragmentlari bilan toʻldiradi.',
    'Лигаза сшивает фрагменты': 'Ligaza fragmentlarni tikadi',
    'Лигаза соединяет концы фрагментов в одну непрерывную цепь — целостность новой молекулы ДНК восстановлена.':
      'Ligaza fragmentlar uchlarini bitta uzluksiz zanjirga birlashtiradi — yangi DNK molekulasining yaxlitligi tiklandi.',
    'Отдалим масштаб: две вилки': 'Masshtabni uzoqlashtiramiz: ikkita vilka',
    'От точки начала репликации две вилки движутся в противоположные стороны — между ними растёт репликационный пузырь. В каждой вилке работает свой набор ферментов.':
      'Replikatsiya boshlanish nuqtasidan ikkita vilka qarama-qarshi tomonga harakatlanadi — ular orasida replikatsiya pufagi oʻsadi. Har bir vilkada oʻz fermentlar toʻplami ishlaydi.',
    'В каждой вилке — лидирующая и отстающая цепь': 'Har bir vilkada — yetakchi va kechikuvchi zanjir',
    'Полимераза строит цепь только от 5′ к 3′. Поэтому одна и та же материнская цепь для правой вилки — матрица отстающей цепи (фрагменты Оказаки), а для левой — лидирующей. Для второй материнской цепи всё наоборот.':
      'Polimeraza zanjirni faqat 5′ dan 3′ ga quradi. Shuning uchun bir xil ona zanjir oʻng vilka uchun kechikuvchi zanjir (Okazaki fragmentlari) matritsasi, chap vilka uchun esa yetakchi zanjir matritsasidir. Ikkinchi ona zanjir uchun hammasi aksincha.',
    'Репликация идёт до концов молекулы': 'Replikatsiya molekula uchlarigacha boradi',
    'Ферменты работают, пока обе вилки не дойдут до концов молекулы. По пути праймеры удаляются, а фрагменты сшиваются в непрерывные цепи.':
      'Fermentlar ikkala vilka molekula uchlariga yetib borguncha ishlaydi. Yoʻl-yoʻlakay praymerlar olib tashlanadi, fragmentlar esa uzluksiz zanjirlarga tikiladi.',
    'Две одинаковые молекулы ДНК': 'Ikkita bir xil DNK molekulasi',
    'Вилки дошли до концов — репликация завершена. Получились две молекулы ДНК: в каждой одна старая (материнская) цепь и одна новая. Обе идентичны исходной.':
      'Vilkalar uchlarigacha yetib bordi — replikatsiya yakunlandi. Ikkita DNK molekulasi hosil boʻldi: har birida bitta eski (ona) zanjir va bitta yangi zanjir. Ikkalasi ham dastlabkisiga aynan oʻxshash.',
    'Отстающая цепь': 'Kechikuvchi zanjir',
    ' — фрагменты Оказаки': ' — Okazaki fragmentlari',
    'Лидирующая цепь — непрерывно': 'Yetakchi zanjir — uzluksiz',
    'Хеликаза': 'Xelikaza',
    'Репликативная вилка': 'Replikatsiya vilkasi',
    'Топоизомераза': 'Topoizomeraza',
    'хеликаза перекручивает спираль впереди': 'xelikaza oldindagi spiralni buraydi',
    'топоизомераза раскручивает спираль': 'topoizomeraza spiralni yozadi',
    'Праймаза': 'Praymaza',
    'РНК-праймер': 'RNK-praymer',
    'ДНК-полимераза заполняет пробел': 'DNK-polimeraza boʻshliqni toʻldiradi',
    'Нуклеаза': 'Nukleaza',
    'Лигаза': 'Ligaza',
    'фрагмент': 'fragment',
    'Оказаки': 'Okazaki',
    'лидирующая': 'yetakchi',
    'отстающая': 'kechikuvchi',
    'материнская цепь': 'ona zanjir',
    'стрелки — направление синтеза новой цепи: от 5\'-конца к 3\'-концу':
      'strelkalar — yangi zanjir sintezi yoʻnalishi: 5′-uchidan 3′-uchiga',
    'стрелки — направление синтеза новой цепи:': 'strelkalar — yangi zanjir sintezi yoʻnalishi:',
    'от 5\'-конца к 3\'-концу': '5′-uchidan 3′-uchiga',
    'вилка': 'vilka',
    'репликационный пузырь': 'replikatsiya pufagi',
    'отстающая: фрагменты Оказаки': 'kechikuvchi: Okazaki fragmentlari',
    'лидирующая: непрерывно': 'yetakchi: uzluksiz',
    'старая (материнская) цепь': 'eski (ona) zanjir',
    'полуконсервативная репликация': 'yarim konservativ replikatsiya',
    'полуконсервативная': 'yarim konservativ',
    'старая': 'eski',
    'новая': 'yangi',
    'хеликаза': 'xelikaza',
    'Перед вами двойная спираль ДНК. С чего начинается репликация?':
      'Oldingizda DNK qoʻsh spirali. Replikatsiya nimadan boshlanadi?',
    'Хеликаза разрывает водородные связи между цепями':
      'Xelikaza zanjirlar orasidagi vodorod bogʻlarni uzadi',
    'Хеликаза разрывает ковалентные связи внутри цепей':
      'Xelikaza zanjirlar ichidagi kovalent bogʻlarni uzadi',
    'Хеликаза не рвёт ковалентные связи: при её работе каждая цепь остаётся целой.':
      'Xelikaza kovalent bogʻlarni uzmaydi: uning ishlashida har bir zanjir butun qoladi.',
    'Праймаза разрывает водородные связи между цепями':
      'Praymaza zanjirlar orasidagi vodorod bogʻlarni uzadi',
    'Праймаза связей между цепями не разрывает.':
      'Praymaza zanjirlar orasidagi bogʻlarni uzmaydi.',
    'Праймаза разрывает ковалентные связи внутри цепей':
      'Praymaza zanjirlar ichidagi kovalent bogʻlarni uzadi',
    'Праймаза ничего в ДНК не разрывает.': 'Praymaza DNK da hech narsani uzmaydi.',
    'Хеликаза разрывает водородные связи между комплементарными основаниями. Цепи расходятся — образуется репликативная вилка, которая движется вдоль ДНК.':
      'Xelikaza komplementar asoslar orasidagi vodorod bogʻlarni uzadi. Zanjirlar ajraladi — DNK boʻylab harakatlanadigan replikatsiya vilkasi hosil boʻladi.',
    'топоизомераза': 'topoizomeraza',
    'Спираль впереди вилки перекручивается. Что происходит дальше?':
      'Vilka oldidagi spiral burilib ketmoqda. Keyin nima sodir boʻladi?',
    'Топоизомераза надрезает цепь — напряжение снимается':
      'Topoizomeraza zanjirni kesadi — taranglik yoʻqoladi',
    'Топоизомераза разрывает водородные связи — напряжение снимается':
      'Topoizomeraza vodorod bogʻlarni uzadi — taranglik yoʻqoladi',
    'Топоизомераза не разделяет цепи: водородные связи впереди вилки целы.':
      'Topoizomeraza zanjirlarni ajratmaydi: vilka oldidagi vodorod bogʻlar butun.',
    'Лигаза надрезает цепь — напряжение снимается':
      'Ligaza zanjirni kesadi — taranglik yoʻqoladi',
    'Лигаза цепи не надрезает и с перекрученной спиралью впереди вилки не работает.':
      'Ligaza zanjirni kesmaydi va vilka oldidagi burilgan spiral bilan ishlamaydi.',
    'Лигаза разрывает водородные связи — напряжение снимается':
      'Ligaza vodorod bogʻlarni uzadi — taranglik yoʻqoladi',
    'Лигаза не работает впереди вилки.': 'Ligaza vilka oldida ishlamaydi.',
    'Топоизомераза надрезает цепь, даёт спирали раскрутиться и снова сшивает надрез — напряжение впереди вилки снято.':
      'Topoizomeraza zanjirni kesadi, spiralning yozilishiga yoʻl beradi va kesikni yana tikadi — vilka oldidagi taranglik bartaraf etildi.',
    'Разделённые цепи стремятся снова соединиться. Что происходит дальше?':
      'Ajratilgan zanjirlar yana birlashishga intiladi. Keyin nima sodir boʻladi?',
    'SSB-белки садятся на одиночные цепи и не дают им соединиться':
      'SSB-oqsillar yakka zanjirlarga oʻtiradi va ularning birlashishiga yoʻl qoʻymaydi',
    'SSB-белки раз за разом разрывают водородные связи между цепями':
      'SSB-oqsillar zanjirlar orasidagi vodorod bogʻlarni qayta-qayta uzadi',
    'SSB-белки не разделяют цепи и водородных связей не разрывают.':
      'SSB-oqsillar zanjirlarni ajratmaydi va vodorod bogʻlarni uzmaydi.',
    'Топоизомераза садится на одиночные цепи и не даёт им соединиться':
      'Topoizomeraza yakka zanjirlarga oʻtiradi va ularning birlashishiga yoʻl qoʻymaydi',
    'Топоизомераза работает впереди вилки, на двойной спирали, а не на одиночных цепях.':
      'Topoizomeraza yakka zanjirlarda emas, vilka oldida, qoʻsh spiralda ishlaydi.',
    'Топоизомераза раз за разом разрывает водородные связи между цепями':
      'Topoizomeraza zanjirlar orasidagi vodorod bogʻlarni qayta-qayta uzadi',
    'Топоизомераза работает впереди вилки, на двойной спирали.':
      'Topoizomeraza vilka oldida, qoʻsh spiralda ishlaydi.',
    'SSB-белки садятся на одиночные цепи и не дают им снова соединиться, пока идёт копирование.':
      'SSB-oqsillar yakka zanjirlarga oʻtiradi va nusxalash davom etayotganda ularning yana birlashishiga yoʻl qoʻymaydi.',
    'праймаза': 'praymaza',
    'Цепи разделены и удерживаются. С чего начнётся новая цепь?':
      'Zanjirlar ajratilgan va ushlab turilibdi. Yangi zanjir nimadan boshlanadi?',
    'Праймаза строит на матрице короткий РНК-праймер':
      'Praymaza matritsada qisqa RNK-praymer quradi',
    'Праймаза строит на матрице короткий ДНК-праймер':
      'Praymaza matritsada qisqa DNK-praymer quradi',
    'Праймаза не синтезирует ДНК.': 'Praymaza DNK sintezlamaydi.',
    'ДНК-полимераза строит на матрице короткий РНК-праймер':
      'DNK-polimeraza matritsada qisqa RNK-praymer quradi',
    'ДНК-полимераза строит только ДНК, а не РНК.':
      'DNK-polimeraza RNK emas, faqat DNK quradi.',
    'ДНК-полимераза строит на матрице короткий ДНК-праймер':
      'DNK-polimeraza matritsada qisqa DNK-praymer quradi',
    'ДНК-полимераза не может начать новую цепь сама, с пустого места.':
      'DNK-polimeraza yangi zanjirni oʻzi, boʻsh joydan boshlay olmaydi.',
    'На каждой материнской цепи праймаза строит короткий фрагмент РНК — праймер. С него начнётся новая цепь.':
      'Har bir ona zanjirda praymaza qisqa RNK boʻlagi — praymer quradi. Yangi zanjir shundan boshlanadi.',
    'начало синтеза ДНК': 'DNK sintezi boshlanishi',
    'На матрицах готовы РНК-праймеры. Что происходит дальше?':
      'Matritsalarda RNK-praymerlar tayyor. Keyin nima sodir boʻladi?',
    'ДНК-полимераза присоединяет нуклеотиды ДНК к 3′-концу праймера':
      'DNK-polimeraza DNK nukleotidlarini praymerning 3′-uchiga biriktiradi',
    'ДНК-полимераза присоединяет нуклеотиды ДНК к 5′-концу праймера':
      'DNK-polimeraza DNK nukleotidlarini praymerning 5′-uchiga biriktiradi',
    'К 5′-концу ДНК-полимераза нуклеотиды не присоединяет.':
      'DNK-polimeraza nukleotidlarni 5′-uchga biriktirmaydi.',
    'Праймаза присоединяет нуклеотиды ДНК к 3′-концу праймера':
      'Praymaza DNK nukleotidlarini praymerning 3′-uchiga biriktiradi',
    'Праймаза присоединяет нуклеотиды ДНК к 5′-концу праймера':
      'Praymaza DNK nukleotidlarini praymerning 5′-uchiga biriktiradi',
    'Праймаза нуклеотиды ДНК не присоединяет.': 'Praymaza DNK nukleotidlarini biriktirmaydi.',
    'ДНК-полимераза у праймера': 'DNK-polimeraza praymer yonida',
    'ДНК-полимераза присоединяется к праймеру у его 3′-конца и добавляет к нему нуклеотиды ДНК — комплементарно матрице.':
      'DNK-polimeraza praymerning 3′-uchiga birikadi va unga matritsaga komplementar DNK nukleotidlarini qoʻshadi.',
    'направление 5′ → 3′': '5′ → 3′ yoʻnalish',
    'Полимераза села на праймер на нижней матрице. Что дальше?':
      'Polimeraza pastki matritsadagi praymerga oʻtirdi. Keyin nima boʻladi?',
    'ДНК-полимераза наращивает новую цепь от 5′ к 3′ — вслед за вилкой':
      'DNK-polimeraza yangi zanjirni 5′ dan 3′ ga — vilka ortidan oʻstiradi',
    'ДНК-полимераза наращивает новую цепь от 5′ к 3′ — в сторону от вилки':
      'DNK-polimeraza yangi zanjirni 5′ dan 3′ ga — vilkadan uzoqlashuvchi tomonga oʻstiradi',
    'Сверьтесь с 5′ и 3′ нижней матрицы: в эту сторону цепь от 5′ к 3′ не растёт.':
      'Pastki matritsaning 5′ va 3′ uchlarini tekshiring: bu tomonga zanjir 5′ dan 3′ ga oʻsmaydi.',
    'ДНК-полимераза наращивает новую цепь от 3′ к 5′ — вслед за вилкой':
      'DNK-polimeraza yangi zanjirni 3′ dan 5′ ga — vilka ortidan oʻstiradi',
    'Новая цепь не растёт от 3′ к 5′: нуклеотиды присоединяются только к её 3′-концу.':
      'Yangi zanjir 3′ dan 5′ ga oʻsmaydi: nukleotidlar faqat uning 3′-uchiga birikadi.',
    'ДНК-полимераза наращивает новую цепь от 3′ к 5′ — в сторону от вилки':
      'DNK-polimeraza yangi zanjirni 3′ dan 5′ ga — vilkadan uzoqlashuvchi tomonga oʻstiradi',
    'Новая цепь не растёт от 3′ к 5′ — ни в какую сторону.':
      'Yangi zanjir 3′ dan 5′ ga — hech qaysi tomonga oʻsmaydi.',
    'Лидирующая цепь': 'Yetakchi zanjir',
    'На нижней матрице новая цепь растёт от 5′ к 3′ туда же, куда движется вилка, — это лидирующая цепь.':
      'Pastki matritsada yangi zanjir 5′ dan 3′ ga vilka harakatlanayotgan tomonga qarab oʻsadi — bu yetakchi zanjir.',
    'отстающая цепь': 'kechikuvchi zanjir',
    'Новая цепь внизу растёт за вилкой. Как строится новая цепь вверху?':
      'Pastdagi yangi zanjir vilka ortidan oʻsadi. Yuqoridagi yangi zanjir qanday quriladi?',
    'Полимераза строит её фрагментами Оказаки — каждый растёт от вилки':
      'Polimeraza uni Okazaki fragmentlari bilan quradi — har biri vilkadan uzoqlashib oʻsadi',
    'Полимераза строит её фрагментами Оказаки — каждый растёт к вилке':
      'Polimeraza uni Okazaki fragmentlari bilan quradi — har biri vilka tomon oʻsadi',
    'Сверьтесь с 5′ и 3′ верхней матрицы: к вилке цепь от 5′ к 3′ здесь не растёт.':
      'Yuqori matritsaning 5′ va 3′ uchlarini tekshiring: bu yerda zanjir 5′ dan 3′ ga vilka tomon oʻsmaydi.',
    'Полимераза строит её непрерывно — она растёт к вилке':
      'Polimeraza uni uzluksiz quradi — u vilka tomon oʻsadi',
    'К вилке на верхней матрице пришлось бы строить от 3′ к 5′ — так полимераза не может.':
      'Yuqori matritsada vilka tomon 3′ dan 5′ ga qurishga toʻgʻri kelardi — polimeraza bunday qila olmaydi.',
    'Полимераза строит её непрерывно — она растёт от вилки':
      'Polimeraza uni uzluksiz quradi — u vilkadan uzoqlashib oʻsadi',
    'Матрица открывается у вилки постепенно — одним куском от вилки цепь не построить.':
      'Matritsa vilka yonida asta-sekin ochiladi — vilkadan uzoqlashib zanjirni bitta boʻlakda qurib boʻlmaydi.',
    'На верхней матрице новая цепь может расти от 5′ к 3′ только в сторону от вилки. Поэтому новая (отстающая) цепь строится короткими фрагментами Оказаки.':
      'Yuqori matritsada yangi zanjir 5′ dan 3′ ga faqat vilkadan uzoqlashuvchi tomonga oʻsa oladi. Shuning uchun yangi (kechikuvchi) zanjir qisqa Okazaki fragmentlari bilan quriladi.',
    'праймеры отстающей цепи': 'kechikuvchi zanjir praymerlari',
    'За вилкой на верхней матрице открылся одиночный участок. Что дальше?':
      'Yuqori matritsada vilka ortida yakka qism ochildi. Keyin nima boʻladi?',
    'Праймаза строит на этом участке новый РНК-праймер':
      'Praymaza bu qismda yangi RNK-praymer quradi',
    'Праймаза удлиняет первый фрагмент до самой вилки':
      'Praymaza birinchi fragmentni vilkagacha uzaytiradi',
    'Праймаза не удлиняет готовые фрагменты.': 'Praymaza tayyor fragmentlarni uzaytirmaydi.',
    'ДНК-полимераза строит на этом участке новый РНК-праймер':
      'DNK-polimeraza bu qismda yangi RNK-praymer quradi',
    'ДНК-полимераза не строит РНК.': 'DNK-polimeraza RNK qurmaydi.',
    'ДНК-полимераза удлиняет первый фрагмент до самой вилки':
      'DNK-polimeraza birinchi fragmentni vilkagacha uzaytiradi',
    'Фрагмент растёт только со своего 3′-конца, а он смотрит от вилки.':
      'Fragment faqat oʻzining 3′-uchidan oʻsadi, u esa vilkadan teskari tomonga qaragan.',
    'Новый праймер — новый фрагмент': 'Yangi praymer — yangi fragment',
    'Праймаза строит на открывшемся участке новый РНК-праймер, к нему приходит ДНК-полимераза и строит следующий фрагмент Оказаки — до предыдущего.':
      'Praymaza ochilgan qismda yangi RNK-praymer quradi, unga DNK-polimeraza keladi va oldingi fragmentgacha keyingi Okazaki fragmentini quradi.',
    'нуклеаза': 'nukleaza',
    'Новые цепи на этом участке готовы, но в них РНК-праймеры. Что дальше?':
      'Bu qismdagi yangi zanjirlar tayyor, lekin ularda RNK-praymerlar bor. Keyin nima boʻladi?',
    'Нуклеаза вырезает из новых цепей РНК-праймеры':
      'Nukleaza yangi zanjirlardan RNK-praymerlarni qirqib tashlaydi',
    'Нуклеаза вырезает из новых цепей фрагменты Оказаки':
      'Nukleaza yangi zanjirlardan Okazaki fragmentlarini qirqib tashlaydi',
    'Фрагменты Оказаки — это новая ДНК, она остаётся в цепи.':
      'Okazaki fragmentlari — bu yangi DNK, u zanjirda qoladi.',
    'Праймаза вырезает из новых цепей РНК-праймеры':
      'Praymaza yangi zanjirlardan RNK-praymerlarni qirqib tashlaydi',
    'Праймаза ничего не вырезает.': 'Praymaza hech narsani qirqib tashlamaydi.',
    'Праймаза вырезает из новых цепей фрагменты Оказаки':
      'Praymaza yangi zanjirlardan Okazaki fragmentlarini qirqib tashlaydi',
    'Праймаза ничего из цепей не вырезает.': 'Praymaza zanjirlardan hech narsani qirqmaydi.',
    'Нуклеаза вырезает из новых цепей РНК-праймеры — на их месте остаются пробелы.':
      'Nukleaza yangi zanjirlardan RNK-praymerlarni qirqib tashlaydi — ularning oʻrnida boʻshliqlar qoladi.',
    'заполнение пробелов': 'boʻshliqlarni toʻldirish',
    'Праймеры вырезаны — в цепях пробелы. Что происходит дальше?':
      'Praymerlar qirqildi — zanjirlarda boʻshliqlar bor. Keyin nima sodir boʻladi?',
    'ДНК-полимераза заполняет пробелы нуклеотидами ДНК':
      'DNK-polimeraza boʻshliqlarni DNK nukleotidlari bilan toʻldiradi',
    'ДНК-полимераза заполняет пробелы нуклеотидами РНК':
      'DNK-polimeraza boʻshliqlarni RNK nukleotidlari bilan toʻldiradi',
    'Лигаза заполняет пробелы нуклеотидами ДНК':
      'Ligaza boʻshliqlarni DNK nukleotidlari bilan toʻldiradi',
    'Лигаза не присоединяет отдельные нуклеотиды.': 'Ligaza alohida nukleotidlarni biriktirmaydi.',
    'Лигаза заполняет пробелы нуклеотидами РНК':
      'Ligaza boʻshliqlarni RNK nukleotidlari bilan toʻldiradi',
    'Лигаза пробелов не заполняет: отдельные нуклеотиды она не присоединяет.':
      'Ligaza boʻshliqlarni toʻldirmaydi: u alohida nukleotidlarni biriktirmaydi.',
    'Пробелы заполняются ДНК': 'Boʻshliqlar DNK bilan toʻldiriladi',
    'ДНК-полимераза достраивает соседний участок с его 3′-конца и заполняет пробел нуклеотидами ДНК — по принципу комплементарности.':
      'DNK-polimeraza qoʻshni qismni uning 3′-uchidan davom ettirib, boʻshliqni komplementarlik prinsipi boʻyicha DNK nukleotidlari bilan toʻldiradi.',
    'лигаза': 'ligaza',
    'Пробелы заполнены, но фрагменты не соединены. Что происходит дальше?':
      'Boʻshliqlar toʻldirildi, lekin fragmentlar birlashtirilmagan. Keyin nima sodir boʻladi?',
    'Лигаза сшивает соседние фрагменты новой цепи':
      'Ligaza yangi zanjirning qoʻshni fragmentlarini tikadi',
    'Лигаза сшивает новую цепь с материнской':
      'Ligaza yangi zanjirni ona zanjir bilan tikadi',
    'Новую и материнскую цепи держат водородные связи — их не сшивают.':
      'Yangi va ona zanjirlarni vodorod bogʻlar ushlab turadi — ular tikilmaydi.',
    'ДНК-полимераза сшивает соседние фрагменты новой цепи':
      'DNK-polimeraza yangi zanjirning qoʻshni fragmentlarini tikadi',
    'ДНК-полимераза присоединяет отдельные нуклеотиды, а готовые фрагменты не сшивает.':
      'DNK-polimeraza alohida nukleotidlarni biriktiradi, tayyor fragmentlarni esa tikmaydi.',
    'ДНК-полимераза сшивает новую цепь с материнской':
      'DNK-polimeraza yangi zanjirni ona zanjir bilan tikadi',
    'ДНК-полимераза готовые фрагменты и цепи не сшивает.':
      'DNK-polimeraza tayyor fragmentlar va zanjirlarni tikmaydi.',
    'Лигаза соединяет концы соседних фрагментов в одну непрерывную цепь.':
      'Ligaza qoʻshni fragmentlar uchlarini bitta uzluksiz zanjirga birlashtiradi.',
    'две вилки': 'ikkita vilka',
    'Участок у точки начала скопирован. Как скопируется вся молекула?':
      'Boshlanish nuqtasi yonidagi qism nusxalandi. Butun molekula qanday nusxalanadi?',
    'Две вилки идут от точки начала репликации в разные стороны':
      'Ikkita vilka replikatsiya boshlanish nuqtasidan turli tomonlarga ketadi',
    'Две вилки идут от концов молекулы навстречу друг другу':
      'Ikkita vilka molekula uchlaridan bir-biriga qarab yuradi',
    'Репликация ДНК клетки не начинается с концов молекулы.':
      'Hujayra DNK si replikatsiyasi molekula uchlaridan boshlanmaydi.',
    'Одна вилка идёт от точки начала репликации до конца молекулы':
      'Bitta vilka replikatsiya boshlanish nuqtasidan molekula oxirigacha boradi',
    'От точки начала одна вилка скопировала бы молекулу не целиком.':
      'Boshlanish nuqtasidan bitta vilka molekulani butunlay nusxalay olmas edi.',
    'Одна вилка идёт от одного конца молекулы до другого':
      'Bitta vilka molekulaning bir uchidan ikkinchi uchigacha boradi',
    '✓ Верно. У эукариот таких точек на молекуле много.':
      '✓ Toʻgʻri. Eukariotlarda molekulada bunday nuqtalar koʻp.',
    'Две вилки': 'Ikkita vilka',
    'От точки начала репликации две вилки движутся в противоположные стороны — между ними растёт репликационный пузырь. У эукариот таких точек на молекуле много.':
      'Replikatsiya boshlanish nuqtasidan ikkita vilka qarama-qarshi tomonlarga harakatlanadi — ular orasida replikatsiya pufagi oʻsadi. Eukariotlarda molekulada bunday nuqtalar koʻp.',
    'итог репликации': 'replikatsiya natijasi',
    'Вилки идут к концам молекулы. Что получится в итоге?':
      'Vilkalar molekula uchlariga bormoqda. Natijada nima hosil boʻladi?',
    'Две одинаковые молекулы: в каждой одна материнская цепь и одна новая':
      'Ikkita bir xil molekula: har birida bitta ona zanjir va bitta yangi zanjir',
    'Две одинаковые молекулы: одна из материнских цепей, другая из новых':
      'Ikkita bir xil molekula: biri ona zanjirlardan, ikkinchisi yangi zanjirlardan',
    'Две разные молекулы: в каждой одна материнская цепь и одна новая':
      'Ikkita har xil molekula: har birida bitta ona zanjir va bitta yangi zanjir',
    'Новые цепи комплементарны матрицам — обе молекулы повторяют исходную.':
      'Yangi zanjirlar matritsalarga komplementar — ikkala molekula ham dastlabkisini takrorlaydi.',
    'Две разные молекулы: одна из материнских цепей, другая из новых':
      'Ikkita har xil molekula: biri ona zanjirlardan, ikkinchisi yangi zanjirlardan',
    'Обе молекулы повторяют исходную: новые цепи строятся комплементарно матрицам.':
      'Ikkala molekula dastlabkisini takrorlaydi: yangi zanjirlar matritsalarga komplementar quriladi.',
    'Получились две молекулы ДНК: в каждой одна материнская цепь и одна новая (полуконсервативная репликация). Обе идентичны исходной.':
      'Ikkita DNK molekulasi hosil boʻldi: har birida bitta ona zanjir va bitta yangi zanjir (yarim konservativ replikatsiya). Ikkalasi ham dastlabkisiga aynan oʻxshash.',
    'Перед вами молекула ДНК — две цепи, соединённые водородными связями между основаниями. Чтобы скопировать ДНК, цепи сначала нужно разделить. Выберите фермент внизу и нажмите на молекулу. Какой фермент начнёт репликацию?':
      'Oldingizda DNK molekulasi — asoslar orasidagi vodorod bogʻlar bilan birikkan ikki zanjir. DNK ni nusxalash uchun avval zanjirlarni ajratish kerak. Pastdan fermentni tanlang va molekulaga bosing. Replikatsiyani qaysi ferment boshlaydi?',
    'Хеликаза уже работает — она продолжит расплетать ДНК сама, по мере движения вилки.':
      'Xelikaza allaqachon ishlamoqda — u vilka harakatlanishi bilan DNK ni oʻzi yoyishda davom etadi.',
    'Спираль впереди вилки перекручивается': 'Vilka oldidagi spiral burilib ketmoqda',
    'Хеликаза расплетает цепи, но из-за этого участок двойной спирали перед вилкой закручивается ещё сильнее и мешает работе. Какой фермент снимет это напряжение?':
      'Xelikaza zanjirlarni yoyadi, ammo shu sababli vilka oldidagi qoʻsh spiral qismi yanada kuchliroq burilib, ishga xalaqit beradi. Bu taranglikni qaysi ferment bartaraf etadi?',
    'Пока рано: напряжение в спирали возникает, только когда хеликаза уже расплетает ДНК. Сначала нужно разделить цепи.':
      'Hali erta: spiralda taranglik faqat xelikaza DNK ni yoya boshlaganda yuzaga keladi. Avval zanjirlarni ajratish kerak.',
    'Топоизомераза уже сняла напряжение и продолжает работать впереди вилки.':
      'Topoizomeraza allaqachon taranglikni bartaraf etdi va vilka oldida ishlashda davom etmoqda.',
    'Одиночные цепи стремятся соединиться': 'Yakka zanjirlar birlashishga intiladi',
    'Разделённые материнские цепи комплементарны и готовы снова «слипнуться». Что не даст им соединиться, пока идёт копирование?':
      'Ajratilgan ona zanjirlar komplementar boʻlib, yana «yopishib qolishga» tayyor. Nusxalash ketayotganda ularning birlashishiga nima yoʻl qoʻymaydi?',
    'Пока рано: SSB-белкам нужны одиночные цепи без напряжения. Сначала хеликаза разделяет цепи, а топоизомераза снимает напряжение.':
      'Hali erta: SSB-oqsillarga tarangliksiz yakka zanjirlar kerak. Avval xelikaza zanjirlarni ajratadi, topoizomeraza esa taranglikni yoʻqotadi.',
    'SSB-белки уже сидят на одиночных цепях и держат их раздельно.':
      'SSB-oqsillar allaqachon yakka zanjirlarda oʻtiribdi va ularni ajralgan holda ushlab turibdi.',
    'Нужна стартовая точка': 'Boshlangʻich nuqta kerak',
    'Цепи стабилизированы. Но ДНК-полимераза не умеет начинать новую цепь «с нуля» — ей нужен готовый 3′-конец, к которому можно присоединять нуклеотиды. Какой фермент создаст такую стартовую точку?':
      'Zanjirlar barqarorlashtirildi. Ammo DNK-polimeraza yangi zanjirni «noldan» boshlay olmaydi — unga nukleotidlarni biriktirish mumkin boʻlgan tayyor 3′-uch kerak. Bunday boshlangʻich nuqtani qaysi ferment yaratadi?',
    'Пока рано: праймазе нужны разделённые и стабилизированные одиночные цепи. Сначала хеликаза, топоизомераза и SSB-белки.':
      'Hali erta: praymazaga ajratilgan va barqarorlashtirilgan yakka zanjirlar kerak. Avval xelikaza, topoizomeraza va SSB-oqsillar.',
    'Праймаза уже сделала первые праймеры. На отстающей цепи новые праймеры будут появляться автоматически.':
      'Praymaza birinchi praymerlarni allaqachon yasadi. Kechikuvchi zanjirda yangi praymerlar avtomatik ravishda paydo boʻladi.',
    'Праймеры готовы': 'Praymerlar tayyor',
    'На обеих материнских цепях есть РНК-праймеры со свободным 3′-концом. Какой фермент будет наращивать новую цепь ДНК, подбирая нуклеотиды комплементарно матрице?':
      'Ikkala ona zanjirda ham erkin 3′-uchli RNK-praymerlar bor. Nukleotidlarni matritsaga komplementar tanlab, yangi DNK zanjirini qaysi ferment oʻstiradi?',
    'Лидирующая цепь (внизу) растёт непрерывно вслед за вилкой. Но полимераза умеет строить только от 5′ к 3′, поэтому вторую — отстающую — цепь (вверху) придётся строить иначе. Примените фермент ещё раз, к верхней цепи.':
      'Yetakchi zanjir (pastda) vilka ortidan uzluksiz oʻsadi. Ammo polimeraza faqat 5′ dan 3′ ga qura oladi, shuning uchun ikkinchi — kechikuvchi zanjirni (yuqorida) boshqacha qurishga toʻgʻri keladi. Fermentni yuqori zanjirga yana bir marta qoʻllang.',
    'ДНК-полимераза не может начать без РНК-праймера: ей нужен свободный 3′-конец. Сначала должна сработать праймаза.':
      'DNK-polimeraza RNK-praymersiz boshlay olmaydi: unga erkin 3′-uch kerak. Avval praymaza ishlashi lozim.',
    'Полимеразы уже построили новые цепи. Теперь их нужно «доработать».':
      'Polimerazalar yangi zanjirlarni allaqachon qurdi. Endi ularni «pishitib yetkazish» kerak.',
    'В новых цепях остались РНК-праймеры': 'Yangi zanjirlarda RNK-praymerlar qoldi',
    'Новые цепи построены, но в них есть чужеродные вставки — РНК-праймеры (розовые). Их нужно убрать и заменить на ДНК. Какой фермент это сделает?':
      'Yangi zanjirlar qurildi, lekin ularda begona qoʻshilmalar — RNK-praymerlar (pushti) bor. Ularni olib tashlash va DNK ga almashtirish kerak. Buni qaysi ferment bajaradi?',
    'Нуклеазе пока нечего вырезать: РНК-праймеры удаляют только после того, как ДНК-полимераза построит новые цепи.':
      'Nukleazada hozircha qirqadigan narsa yoʻq: RNK-praymerlar faqat DNK-polimeraza yangi zanjirlarni qurgandan keyin olib tashlanadi.',
    'Нуклеаза уже вырезала праймеры, а полимераза заполнила пробелы.':
      'Nukleaza praymerlarni allaqachon qirqdi, polimeraza esa boʻshliqlarni toʻldirdi.',
    'Остались разрывы между фрагментами': 'Fragmentlar orasida uzilishlar qoldi',
    'Праймеры заменены на ДНК, но между соседними фрагментами остались разрывы в сахарофосфатном остове. Какой фермент сшивает фрагменты в непрерывную цепь?':
      'Praymerlar DNK ga almashtirildi, ammo qoʻshni fragmentlar orasida shakar-fosfat skeletida uzilishlar qoldi. Fragmentlarni uzluksiz zanjirga qaysi ferment tikadi?',
    'Лигазе пока нечего сшивать: сначала полимераза должна построить фрагменты, а нуклеаза — удалить праймеры.':
      'Ligazada hozircha tikadigan narsa yoʻq: avval polimeraza fragmentlarni qurishi, nukleaza esa praymerlarni olib tashlashi kerak.',
    'Лигаза уже сшила фрагменты в непрерывные цепи.':
      'Ligaza fragmentlarni allaqachon uzluksiz zanjirlarga tikib qoʻydi.',
    'С начала': 'Boshidan',
    'Репликация завершена': 'Replikatsiya yakunlandi',
    'Все ферменты применены': 'Barcha fermentlar qoʻllanildi',
    'На этом участке новая ДНК готова. Отдалим масштаб: от точки начала репликации работают две вилки, и репликация идёт до концов молекулы. Нажмите «Завершить репликацию».':
      'Bu qismda yangi DNK tayyor. Masshtabni uzoqlashtiramiz: replikatsiya boshlanish nuqtasidan ikkita vilka ishlaydi va replikatsiya molekula uchlarigacha boradi. «Replikatsiyani yakunlash»ni bosing.',
    'к двойной спирали в начале молекулы (слева) — в точке начала репликации':
      'molekula boshidagi (chapdagi) qoʻsh spiralga — replikatsiya boshlanish nuqtasida',
    'впереди вилки — на перекрученную двойную спираль':
      'vilka oldiga — burilgan qoʻsh spiralga',
    'на одиночные цепи сразу за вилкой': 'vilka ortidagi yakka zanjirlarga',
    'на нижнюю (лидирующую) материнскую цепь слева — там начнётся новая цепь':
      'chapdagi pastki (yetakchi) ona zanjirga — u yerda yangi zanjir boshlanadi',
    'к 3′-концу РНК-праймера на нижней (лидирующей) цепи':
      'pastki (yetakchi) zanjirdagi RNK-praymerning 3′-uchiga',
    'к РНК-праймеру на верхней (отстающей) цепи':
      'yuqori (kechikuvchi) zanjirdagi RNK-praymerga',
    'на РНК-праймер (розовый участок) в новой цепи':
      'yangi zanjirdagi RNK-praymerga (pushti qism)',
    'на разрыв между соседними фрагментами новой цепи':
      'yangi zanjirning qoʻshni fragmentlari orasidagi uzilishga',
    'отпустите здесь': 'shu yerda qoʻyib yuboring',
    'место прикрепления': 'birikish joyi',
    'Репликация завершена. Нажмите «С начала».':
      'Replikatsiya yakunlandi. «Boshidan» tugmasini bosing.',
    'Пауза: фермент ещё работает. Нажмите ▶ вверху.':
      'Pauza: ferment hali ishlamoqda. Yuqoridagi ▶ tugmasini bosing.',
    'Фермент ещё работает — дождитесь окончания шага.':
      'Ferment hali ishlamoqda — qadam tugashini kuting.',
    'Все ферменты применены. Нажмите «Завершить репликацию».':
      'Barcha fermentlar qoʻllanildi. «Replikatsiyani yakunlash»ni bosing.',
    'Завершить репликацию': 'Replikatsiyani yakunlash',
    'Завершить репликацию →': 'Replikatsiyani yakunlash →',
    'Сначала выберите фермент внизу — подсвечен тот, чья очередь.':
      'Avval pastdan fermentni tanlang — navbati kelgani yoritilgan.',
    'Тренировка пройдена: репликация завершена':
      'Mashq yakunlandi: replikatsiya tugallandi',
    'перетащите фермент в подсвеченную область на ДНК':
      'fermentni DNK dagi yoritilgan sohaga sudrab oʻting',
    'водородные связи рвутся — цепи расходятся':
      'vodorod bogʻlar uziladi — zanjirlar ajraladi',
    'цепи расходятся': 'zanjirlar ajraladi',
    'к каждой цепи достраивается новая: напротив А — Т, напротив Г — Ц':
      'har bir zanjirga yangisi quriladi: A qarshisiga — T, G qarshisiga — C',
    'к каждой цепи — новая: А — Т, Г — Ц': 'har bir zanjirga — yangisi: A — T, G — C',
    'сравним две молекулы': 'ikkita molekulani solishtiramiz',
    'исходная молекула остаётся целой': 'dastlabki molekula butun qoladi',
    'по её образцу строится полностью новая молекула':
      'uning namunasi boʻyicha butunlay yangi molekula quriladi',
    'строится полностью новая молекула': 'butunlay yangi molekula quriladi',
    'молекула разрезается на участки': 'molekula qismlarga kesiladi',
    'старые участки расходятся по двум молекулам':
      'eski qismlar ikki molekula boʻylab tarqaladi',
    'участки расходятся по двум молекулам': 'qismlar ikki molekula boʻylab tarqaladi',
    'пробелы заполняются новыми нуклеотидами':
      'boʻshliqlar yangi nukleotidlar bilan toʻldiriladi',
    'пробелы — новые нуклеотиды': 'boʻshliqlar — yangi nukleotidlar',
    'участки сшиваются': 'qismlar tikiladi',
    'исходная молекула ДНК · выберите гипотезу внизу':
      'dastlabki DNK molekulasi · pastdan gipotezani tanlang',
    'выберите гипотезу внизу': 'pastdan gipotezani tanlang',
    'две одинаковые молекулы — копии исходной':
      'ikkita bir xil molekula — dastlabkisining nusxalari',
    'две одинаковые молекулы': 'ikkita bir xil molekula',
    'Верно — так ДНК и удваивается': 'Toʻgʻri — DNK xuddi shunday ikki hissa ortadi',
    'в каждой молекуле одна старая цепь и одна новая':
      'har bir molekulada bitta eski zanjir va bitta yangi zanjir bor',
    'в опыте обе молекулы оказались наполовину старыми':
      'tajribada ikkala molekula ham yarim eski boʻlib chiqdi',
    'в опыте каждая цепь — целиком старая или целиком новая':
      'tajribada har bir zanjir — butunlay eski yoki butunlay yangi',
    'Как удваивается ДНК?': 'DNK qanday ikki hissa ortadi?',
    'В 1950-х годах обсуждали три гипотезы. Выберите одну внизу и посмотрите, из каких нуклеотидов получатся две новые молекулы: красные — из исходной ДНК, синие — новые.':
      '1950-yillarda uchta gipoteza muhokama qilingan. Pastdan birini tanlang va ikkita yangi molekula qaysi nukleotidlardan hosil boʻlishini koʻring: qizil — dastlabki DNK dan, koʻk — yangi.',
    'Гипотеза 1': '1-gipoteza',
    'Консервативная': 'Konservativ',
    'Гипотеза 2': '2-gipoteza',
    'Дисперсная': 'Dispers',
    'Молекула разрезается на участки, старые участки расходятся по двум молекулам, а пробелы заполняются новыми нуклеотидами. Опыт Мезельсона и Сталя (1958) показал другое: каждая цепь целиком старая или целиком новая.':
      'Molekula qismlarga kesiladi, eski qismlar ikki molekulaga tarqaladi, boʻshliqlar esa yangi nukleotidlar bilan toʻldiriladi. Mezelson va Stal tajribasi (1958) boshqa narsani koʻrsatdi: har bir zanjir butunlay eski yoki butunlay yangi.',
    'Гипотеза 3': '3-gipoteza',
    'Полуконсервативная': 'Yarim konservativ',
    'Цепи расходятся, и каждая служит матрицей: напротив А встаёт Т, напротив Г — Ц. В каждой новой молекуле одна старая цепь и одна новая. Так ДНК и удваивается — это доказал опыт Мезельсона и Сталя (1958).':
      'Zanjirlar ajraladi va har biri matritsa vazifasini bajaradi: A qarshisiga T, G qarshisiga C keladi. Har bir yangi molekulada bitta eski va bitta yangi zanjir bor. DNK xuddi shunday ikki hissa ortadi — buni Mezelson va Stal tajribasi (1958) isbotlagan.',
    'конец': 'oxiri',
    'одинаковые': 'bir xil',
    'старые нуклеотиды': 'eski nukleotidlar',
    'новые нуклеотиды': 'yangi nukleotidlar',
    'легенда': 'izoh (legenda)',
    'Сравните <b>три гипотезы</b> репликации: выберите способ внизу и посмотрите, что получится.':
      'Replikatsiyaning <b>uchta gipotezasini</b> solishtiring: pastdan usulni tanlang va natijani koʻring.',
    'Применяйте ферменты <b>строго по порядку</b>, как в клетке: выберите фермент внизу и нажмите на ДНК.':
      'Fermentlarni hujayradagidek <b>qatʼiy tartibda</b> qoʻllang: pastdan fermentni tanlang va DNK ga bosing.',

    // ── Transcription (transcription) ──────────────────────────────────────
    'Учебная сцена транскрипции': 'Transkripsiya oʻquv sahnasi',
    'Тип РНК': 'RNK turi',
    'информационная (матричная) РНК — ген белка':
      'axborot (matritsa) RNK — oqsil geni',
    'транспортная РНК': 'transport RNK',
    'рибосомная РНК — гены в ядрышке': 'ribosomal RNK — yadrochadagi genlar',
    'азотистые основания': 'azotli asoslar',
    'Синтез и созревание РНК — участников выбираете вы':
      'RNK sintezi va yetilishi — ishtirokchilarni siz tanlaysiz',
    'Выберите, что происходит дальше на каждом шаге транскрипции':
      'Transkripsiyaning har bir bosqichida keyin nima sodir boʻlishini tanlang',
    'Ядро клетки: ДНК, РНК-полимераза и созревание РНК':
      'Hujayra yadrosi: DNK, RNK-polimeraza va RNK yetilishi',
    'Тренировка, иРНК: что происходит дальше':
      'Mashq, iRNK: keyin nima sodir boʻladi',
    'Тренировка, тРНК: что происходит дальше':
      'Mashq, tRNK: keyin nima sodir boʻladi',
    'Тренировка, рРНК: что происходит дальше':
      'Mashq, rRNK: keyin nima sodir boʻladi',
    'Мы внутри ядра клетки. Перед нами участок ДНК с геном белка. Под молекулой отмечены его части: промотор — «посадочная площадка» для фермента, экзоны и интроны самого гена, терминатор — сигнал остановки.':
      'Biz hujayra yadrosi ichidamiz. Oldimizda oqsil geniga ega DNK qismi. Molekula ostida uning qismlari belgilangan: promotor — ferment uchun «qoʻnish maydonchasi», genning ekzonlari va intronlari, terminator — toʻxtash signali.',
    'Мы внутри ядра клетки. Перед нами участок ДНК с геном транспортной РНК. Под молекулой отмечены его части: промотор — «посадочная площадка» для фермента, сам ген и терминатор — сигнал остановки.':
      'Biz hujayra yadrosi ichidamiz. Oldimizda transport RNK geniga ega DNK qismi. Molekula ostida uning qismlari belgilangan: promotor — ferment uchun «qoʻnish maydonchasi», genning oʻzi va terminator — toʻxtash signali.',
    'Мы в ядрышке — плотной части ядра, где лежат гены рибосомных РНК. Под молекулой отмечены части гена: промотор, участки будущих рРНК со вставками между ними и терминатор.':
      'Biz yadrochadamiz — ribosomal RNK genlari joylashgan yadroning zich qismida. Molekula ostida gen qismlari belgilangan: promotor, oralarida qoʻshilmalari bor boʻlajak rRNK qismlari va terminator.',
    'Транскрипция: синтез РНК на матрице ДНК':
      'Transkripsiya: DNK matritsasida RNK sintezi',
    'РНК-полимераза садится на промотор': 'RNK-polimeraza promotorga oʻtiradi',
    'РНК-полимераза узнаёт промотор — особый участок ДНК перед геном — и прочно связывается с ним. Затем она сама разрывает водородные связи и расплетает ДНК на небольшом участке: отдельная хеликаза для транскрипции не нужна.':
      'RNK-polimeraza promotorni — gen oldidagi maxsus DNK qismini taniydi va u bilan mustahkam bogʻlanadi. Soʻng oʻzi vodorod bogʻlarni uzadi va DNK ni kichik qismda yoyadi: transkripsiya uchun alohida xelikaza kerak emas.',
    'РНК-полимераза строит цепь РНК': 'RNK-polimeraza RNK zanjirini quradi',
    'Полимераза движется вдоль гена и читает только одну цепь ДНК — нижнюю, транскрибируемую (матричную); вторую, смысловую (кодирующую), она не читает. К каждому основанию матрицы она подбирает комплементарный нуклеотид: к А — У (в РНК вместо тимина урацил), к Т — А, к Г — Ц, к Ц — Г. РНК растёт от 5′- к 3′-концу и выходит из полимеразы, а ДНК позади снова закручивается.':
      'Polimeraza gen boʻylab harakatlanadi va faqat bitta DNK zanjirini — pastki, transkripsiyalanuvchi (matritsa) zanjirni oʻqiydi; ikkinchi, maʼnoli (kodlovchi) zanjirni oʻqimaydi. Matritsaning har bir asosiga komplementar nukleotid tanlaydi: A ga — U (RNK da timin oʻrniga uratsil), T ga — A, G ga — C, C ga — G. RNK 5′-uchdan 3′-uchga qarab oʻsadi va polimerazadan chiqadi, ortda qolgan DNK esa yana buraladi.',
    'Терминатор: конец транскрипции': 'Terminator: transkripsiya oxiri',
    'Дойдя до терминатора, полимераза отделяется от ДНК и отпускает готовую цепь. Это ещё не зрелая РНК, а пре-РНК: дальше её «дорабатывают» ферменты ядра.':
      'Terminatorga yetib borgach, polimeraza DNK dan ajraladi va tayyor zanjirni qoʻyib yuboradi. Bu hali yetuk RNK emas, balki pre-RNK: keyin uni yadro fermentlari «pishitib yetkazadi».',
    'Кэпирование': 'Kep qoʻshish',
    'К 5′-концу присоединяется кэп — защитный «колпачок» из изменённого нуклеотида. Он защищает РНК от разрушения, а потом помогает рибосоме узнать иРНК.':
      '5′-uchga kep — oʻzgartirilgan nukleotiddan iborat himoya «qalpoqchasi» birikadi. U RNK ni yemirilishdan himoya qiladi, keyin esa ribosomaga iRNK ni tanishga yordam beradi.',
    'Полиаденилирование': 'Poliadenillanish',
    'Фермент достраивает к 3′-концу поли-А-хвост — цепочку из адениловых нуклеотидов (в клетке их 100–250), которой нет в гене. Хвост защищает конец молекулы и продлевает жизнь иРНК.':
      'Ferment 3′-uchga poli-A-dum — genda boʻlmagan adenil nukleotidlar zanjirini (hujayrada 100–250 ta) qurib qoʻyadi. Dum molekula uchini himoya qiladi va iRNK umrini uzaytiradi.',
    'Сплайсинг': 'Splaysing',
    'Сплайсосома вырезает интроны — участки, не несущие информации о белке, — и сшивает экзоны в одну непрерывную последовательность. Вырезанные интроны разрушаются в ядре.':
      'Splaysosoma intronlarni — oqsil haqida axborot tashimaydigan qismlarni qirqib tashlaydi va ekzonlarni bitta uzluksiz ketma-ketlikka tikadi. Qirqilgan intronlar yadroda parchalanadi.',
    'Выход из ядра': 'Yadrodan chiqish',
    'Зрелая иРНК (кэп — экзоны — поли-А-хвост) выходит из ядра через ядерную пору в цитоплазму. Все этапы созревания прошли в ядре.':
      'Yetuk iRNK (kep — ekzonlar — poli-A-dum) yadrodan yadro porasi orqali sitoplazmaga chiqadi. Yetilishning barcha bosqichlari yadroda kechdi.',
    'иРНК в цитоплазме': 'iRNK sitoplazmada',
    'В цитоплазме иРНК встречает рибосому — начинается трансляция: по последовательности нуклеотидов будет собран белок.':
      'Sitoplazmada iRNK ribosomani uchratadi — translyatsiya boshlanadi: nukleotidlar ketma-ketligi boʻyicha oqsil yigʻiladi.',
    'Обрезка лишних концов': 'Ortiqcha uchlarni qirqish',
    'Нуклеаза отрезает лишние участки на 5′- и 3′-концах пре-тРНК — они были скопированы с гена, но в зрелой молекуле не нужны.':
      'Nukleaza pre-tRNK ning 5′- va 3′-uchlaridagi ortiqcha qismlarni kesib tashlaydi — ular gendan nusxalangan, lekin yetuk molekulada kerak emas.',
    'Сворачивание в «клеверный лист»': '«Beda bargi» shakliga oʻralish',
    'Одноцепочечная РНК комплементарна сама себе на нескольких участках. Эти участки спариваются — цепь складывается в «клеверный лист» с акцепторным стеблем и антикодоновой петлёй.':
      'Bir zanjirli RNK bir nechta qismlarda oʻz-oʻziga komplementar. Bu qismlar juftlashadi — zanjir akseptor poyasi va antikodon halqali «beda bargi» shakliga taxlanadi.',
    'Готовая тРНК выходит через ядерную пору в цитоплазму.':
      'Tayyor tRNK yadro porasi orqali sitoplazmaga chiqadi.',
    'тРНК в цитоплазме': 'tRNK sitoplazmada',
    'тРНК вышла из ядра, но пока «пустая». Чтобы участвовать в синтезе белка, она должна получить свою аминокислоту — это сделает специальный фермент.':
      'tRNK yadrodan chiqdi, lekin hozircha «boʻsh». Oqsil sintezida qatnashishi uchun u oʻz aminokislotasini olishi kerak — buni maxsus ferment bajaradi.',
    'Присоединение аминокислоты': 'Aminokislota birikishi',
    'Фермент (аминоацил-тРНК-синтетаза) узнаёт «свою» тРНК и «свою» аминокислоту и соединяет их: аминокислота прикрепляется к 3′-концу тРНК. На это тратится энергия АТФ. У каждой из 20 аминокислот — свой фермент и свои тРНК.':
      'Ferment (aminoatsil-tRNK-sintetaza) «oʻz» tRNK sini va «oʻz» aminokislotasini taniydi va ularni bogʻlaydi: aminokislota tRNK ning 3′-uchiga birikadi. Bunga ATF energiyasi sarflanadi. 20 ta aminokislotaning har birida oʻz fermenti va oʻz tRNK lari bor.',
    'тРНК «заряжена»': 'tRNK «zaryadlangan»',
    'тРНК с аминокислотой на 3′-конце (аминоацил-тРНК) готова к работе: антикодон на другом конце молекулы определит, напротив какого кодона иРНК она встанет в рибосоме.':
      '3′-uchida aminokislota boʻlgan tRNK (aminoatsil-tRNK) ishlashga tayyor: molekula narigi uchidagi antikodon uning ribosomada qaysi iRNK kodoni qarshisida turishini belgilaydi.',
    'тРНК несёт аминокислоту': 'tRNK aminokislota olib keladi',
    'тРНК приносит аминокислоту к рибосоме — там, при трансляции, аминокислоты соединятся в белок в порядке, записанном в иРНК.':
      'tRNK aminokislotani ribosomaga olib keladi — u yerda, translyatsiyada, aminokislotalar iRNK da yozilgan tartibda oqsilga birikadi.',
    'Разрезание пре-рРНК': 'Pre-rRNK ni kesish',
    'Ген рРНК прочитан целиком — получилась одна длинная пре-рРНК. Нуклеаза разрезает её на отдельные молекулы рРНК, а вставки между ними разрушаются.':
      'rRNK geni toʻliq oʻqildi — bitta uzun pre-rRNK hosil boʻldi. Nukleaza uni alohida rRNK molekulalariga kesadi, ular orasidagi qoʻshilmalar esa parchalanadi.',
    'Сборка субъединиц рибосомы': 'Ribosoma subbirliklarini yigʻish',
    'Рибосома — это рРНК вместе с белками. Белки приходят из цитоплазмы в ядрышко, молекулы рРНК сворачиваются и вместе с белками образуют малую и большую субъединицы.':
      'Ribosoma — bu oqsillar bilan birga rRNK dir. Oqsillar sitoplazmadan yadrochaga keladi, rRNK molekulalari oʻraladi va oqsillar bilan birga kichik hamda katta subbirliklarni hosil qiladi.',
    'Субъединицы рибосомы по отдельности выходят через ядерные поры в цитоплазму.':
      'Ribosoma subbirliklari alohida-alohida yadro poralari orqali sitoplazmaga chiqadi.',
    'Рибосома собрана': 'Ribosoma yigʻildi',
    'В цитоплазме к субъединицам подошла иРНК — только на ней малая и большая субъединицы соединяются в рабочую рибосому. Начинается трансляция.':
      'Sitoplazmada subbirliklarga iRNK yaqinlashdi — faqat uning ustida kichik va katta subbirliklar ishchi ribosomaga birlashadi. Translyatsiya boshlanadi.',
    'промотор': 'promotor',
    'терминатор': 'terminator',
    'лишний': 'ortiqcha',
    'лишний участок': 'ortiqcha qism',
    'вставка': 'qoʻshilma',
    'кодирующая часть гена': 'genning kodlovchi qismi',
    'аминоацил-тРНК-синтетаза': 'aminoatsil-tRNK-sintetaza',
    'АТФ — источник энергии': 'ATF — energiya manbai',
    'АТФ потрачена': 'ATF sarflandi',
    'энергия АТФ потрачена на присоединение': 'ATF energiyasi biriktirishga sarflandi',
    'ак': 'ak',
    'аминокислота': 'aminokislota',
    'аминокислота на 3′-конце': '3′-uchidagi aminokislota',
    'аминокислота присоединена к 3′-концу тРНК':
      'aminokislota tRNK ning 3′-uchiga biriktirildi',
    'тРНК принесла аминокислоту к рибосоме':
      'tRNK aminokislotani ribosomaga olib keldi',
    'смысловая (кодирующая) цепь — не транскрибируется':
      'maʼnoli (kodlovchi) zanjir — transkripsiyalanmaydi',
    'транскрибируемая (матричная) цепь — полимераза читает её 3′→5′':
      'transkripsiyalanuvchi (matritsa) zanjir — polimeraza uni 3′→5′ oʻqiydi',
    'смысловая (кодирующая)': 'maʼnoli (kodlovchi)',
    'транскрибируемая (матричная)': 'transkripsiyalanuvchi (matritsa)',
    'смысловая': 'maʼnoli',
    '(кодирующая)': '(kodlovchi)',
    'транскрибируемая': 'transkripsiyalanuvchi',
    '(матричная)': '(matritsa)',
    'расплетает ДНК сама, без хеликазы': 'DNK ni xelikazasiz oʻzi yoyadi',
    'полимераза сама расплетает ДНК — хеликаза не нужна':
      'polimeraza DNK ni oʻzi yoyadi — xelikaza kerak emas',
    'РНК растёт 5′→3′': 'RNK 5′→3′ oʻsadi',
    'растущая РНК': 'oʻsayotgan RNK',
    'позади ДНК снова закручивается': 'ortda DNK yana buraladi',
    'зрелая иРНК': 'yetuk iRNK',
    'пре-иРНК': 'pre-iRNK',
    'пре-иРНК (незрелая)': 'pre-iRNK (yetilmagan)',
    'пре-тРНК': 'pre-tRNK',
    'пре-рРНК': 'pre-rRNK',
    'кэп': 'kep',
    'поли-А-хвост': 'poli-A-dum',
    'поли‑А‑хвост': 'poli‑A‑dum',
    'поли-А-полимераза': 'poli-A-polimeraza',
    'сплайсосома': 'splaysosoma',
    'интрон вырезается': 'intron qirqilmoqda',
    'интрон разрушится': 'intron parchalanadi',
    'экзоны сшиты': 'ekzonlar tikilgan',
    'нуклеаза': 'nukleaza',
    'лишние концы отрежутся': 'ortiqcha uchlar kesiladi',
    'лишние концы (будут отрезаны)': 'ortiqcha uchlar (kesib tashlanadi)',
    '«клеверный лист»': '«beda bargi»',
    'тРНК — «клеверный лист»': 'tRNK — «beda bargi»',
    'антикодоновая петля': 'antikodon halqasi',
    'акцепторный стебель': 'akseptor poyasi',
    'малая субъединица': 'kichik subbirlik',
    'большая субъединица': 'katta subbirlik',
    'иРНК в рибосоме — начнётся трансляция':
      'iRNK ribosomada — translyatsiya boshlanadi',
    'Из рРНК и белков собралась рибосома': 'rRNK va oqsillardan ribosoma yigʻildi',
    'аминоацил-тРНК': 'aminoatsil-tRNK',
    'оболочка': 'qobiq',
    'ядерная оболочка (две мембраны с порами)':
      'yadro qobigʻi (porali ikki membrana)',
    'информация о белке': 'oqsil haqida axborot',
    'иРНК → на ней рибосома соберёт белок': 'iRNK → unda ribosoma oqsil yigʻadi',
    'адаптер для аминокислот': 'aminokislotalar uchun adapter',
    'тРНК → принесёт аминокислоту к рибосоме':
      'tRNK → aminokislotani ribosomaga olib keladi',
    'материал для рибосомы': 'ribosoma uchun material',
    'рРНК → вместе с белками образует рибосому':
      'rRNK → oqsillar bilan birga ribosoma hosil qiladi',
    'нажмите — запустить транскрипцию': 'bosing — transkripsiyani ishga tushirish',
    'терминатор достигнут: РНК отделяется, полимераза уходит':
      'terminatorga yetildi: RNK ajraladi, polimeraza ketadi',
    'цепь РНК растёт 5′→3′, полимераза движется по гену':
      'RNK zanjiri 5′→3′ oʻsadi, polimeraza gen boʻylab harakatlanadi',
    'полимераза садится на промотор и расплетает ДНК':
      'polimeraza promotorga oʻtiradi va DNK ni yoyadi',
    'Из дезоксирибонуклеотидов строится ДНК, а не РНК.':
      'Dezoksinukleotidlardan RNK emas, DNK quriladi.',
    'Рибосома синтезирует белок, а не РНК.':
      'Ribosoma RNK emas, oqsil sintezlaydi.',
    'В ядре клетки — ген, кодирующий белок. Что происходит при инициации транскрипции?':
      'Hujayra yadrosida — oqsil kodlovchi gen. Transkripsiya initsiatsiyasida nima sodir boʻladi?',
    'РНК-полимераза садится на промотор и сама расплетает ДНК':
      'RNK-polimeraza promotorga oʻtiradi va DNK ni oʻzi yoyadi',
    'РНК-полимераза садится на терминатор и сама расплетает ДНК':
      'RNK-polimeraza terminatorga oʻtiradi va DNK ni oʻzi yoyadi',
    'На терминаторе транскрипция заканчивается, а не начинается.':
      'Terminatorda transkripsiya boshlanmaydi, balki tugaydi.',
    'Хеликаза расплетает ДНК, а РНК-полимераза садится на промотор':
      'Xelikaza DNK ni yoyadi, RNK-polimeraza esa promotorga oʻtiradi',
    'Хеликаза работает при репликации, в транскрипции она не нужна.':
      'Xelikaza replikatsiyada ishlaydi, transkripsiyada u kerak emas.',
    'Хеликаза расплетает ДНК, а РНК-полимераза садится на терминатор':
      'Xelikaza DNK ni yoyadi, RNK-polimeraza esa terminatorga oʻtiradi',
    'РНК-полимераза садится на промотор и сама расплетает ДНК на небольшом участке: разрывает водородные связи между комплементарными основаниями.':
      'RNK-polimeraza promotorga oʻtiradi va kichik qismda DNK ni oʻzi yoyadi: komplementar asoslar orasidagi vodorod bogʻlarni uzadi.',
    'направление синтеза': 'sintez yoʻnalishi',
    'Начинается элонгация. Нижняя цепь матричная (транскрибируемая). Как пойдёт синтез?':
      'Elongatsiya boshlanadi. Pastki zanjir matritsa (transkripsiyalanuvchi) zanjirdir. Sintez qanday kechadi?',
    'РНК-полимераза читает нижнюю цепь от 3′ к 5′, а РНК растёт от 5′ к 3′':
      'RNK-polimeraza pastki zanjirni 3′ dan 5′ ga oʻqiydi, RNK esa 5′ dan 3′ ga oʻsadi',
    'РНК-полимераза читает нижнюю цепь от 5′ к 3′, а РНК растёт от 5′ к 3′':
      'RNK-polimeraza pastki zanjirni 5′ dan 3′ ga oʻqiydi, RNK esa 5′ dan 3′ ga oʻsadi',
    'Тогда РНК была бы параллельна матрице, а они антипараллельны.':
      'Unda RNK matritsaga parallel boʻlib qolardi, vaholanki ular antiparallel.',
    'РНК-полимераза читает нижнюю цепь от 3′ к 5′, а РНК растёт от 3′ к 5′':
      'RNK-polimeraza pastki zanjirni 3′ dan 5′ ga oʻqiydi, RNK esa 3′ dan 5′ ga oʻsadi',
    'Нуклеотиды присоединяются только к 3′‑концу растущей РНК.':
      'Nukleotidlar faqat oʻsayotgan RNK ning 3′‑uchiga birikadi.',
    'РНК-полимераза читает нижнюю цепь от 5′ к 3′, а РНК растёт от 3′ к 5′':
      'RNK-polimeraza pastki zanjirni 5′ dan 3′ ga oʻqiydi, RNK esa 3′ dan 5′ ga oʻsadi',
    'РНК растёт от 5′ к 3′': 'RNK 5′ dan 3′ ga oʻsadi',
    'РНК-полимераза читает матричную (транскрибируемую) цепь от 3′ к 5′, а цепь РНК растёт от 5′ к 3′, антипараллельно матрице. Смысловую (кодирующую) цепь полимераза не читает.':
      'RNK-polimeraza matritsa (transkripsiyalanuvchi) zanjirni 3′ dan 5′ ga oʻqiydi, RNK zanjiri esa matritsaga antiparallel holda 5′ dan 3′ ga oʻsadi. Maʼnoli (kodlovchi) zanjirni polimeraza oʻqimaydi.',
    'урацил вместо тимина': 'timin oʻrniga uratsil',
    'Следующее основание матрицы — аденин (А). Какой нуклеотид присоединится напротив?':
      'Matritsaning keyingi asosi — adenin (A). Qarshisiga qaysi nukleotid birikadi?',
    'Присоединится нуклеотид с урацилом (У) и рибозой':
      'Uratsil (U) va ribozali nukleotid birikadi',
    'Присоединится нуклеотид с тимином (Т) и рибозой':
      'Timin (T) va ribozali nukleotid birikadi',
    'При синтезе РНК нуклеотиды с тимином не встраиваются.':
      'RNK sintezida timinli nukleotidlar kiritilmaydi.',
    'Присоединится нуклеотид с урацилом (У) и дезоксирибозой':
      'Uratsil (U) va dezoksiribozali nukleotid birikadi',
    'Дезоксирибоза входит в нуклеотиды ДНК, а не РНК.':
      'Dezoksiriboza RNK emas, DNK nukleotidlariga kiradi.',
    'Присоединится нуклеотид с тимином (Т) и дезоксирибозой':
      'Timin (T) va dezoksiribozali nukleotid birikadi',
    'Урацил вместо тимина': 'Timin oʻrniga uratsil',
    'Напротив аденина матрицы встаёт нуклеотид РНК с урацилом: в РНК вместо тимина урацил, а сахар рибоза. Напротив Т встаёт А, напротив Г — Ц, напротив Ц — Г.':
      'Matritsa adenini qarshisiga uratsilli RNK nukleotidi keladi: RNK da timin oʻrniga uratsil, shakar esa riboza. T qarshisiga A, G qarshisiga C, C qarshisiga G keladi.',
    'Терминация: РНК-полимераза дошла до терминатора. Что происходит дальше?':
      'Terminatsiya: RNK-polimeraza terminatorga yetdi. Keyin nima sodir boʻladi?',
    'РНК-полимераза отделяется от ДНК и отпускает пре-иРНК':
      'RNK-polimeraza DNK dan ajraladi va pre-iRNK ni qoʻyib yuboradi',
    'РНК-полимераза отделяется от ДНК и отпускает зрелую иРНК':
      'RNK-polimeraza DNK dan ajraladi va yetuk iRNK ni qoʻyib yuboradi',
    'У эукариот только что синтезированной РНК ещё предстоит созревание.':
      'Eukariotlarda yangi sintezlangan RNK hali yetilishi kerak.',
    'РНК-полимераза уходит, а пре-иРНК остаётся связанной с ДНК':
      'RNK-polimeraza ketadi, pre-iRNK esa DNK bilan bogʻlangan holda qoladi',
    'РНК соединена с матрицей лишь временно, пока её синтезирует РНК-полимераза.':
      'RNK matritsa bilan faqat RNK-polimeraza uni sintezlayotgan vaqtda vaqtincha bogʻlanadi.',
    'РНК-полимераза уходит, а зрелая иРНК остаётся связанной с ДНК':
      'RNK-polimeraza ketadi, yetuk iRNK esa DNK bilan bogʻlangan holda qoladi',
    'Пре-иРНК': 'Pre-iRNK',
    'Дойдя до терминатора, полимераза отделяется от ДНК и отпускает цепь РНК. Это ещё незрелая РНК, пре-иРНК: дальше её ждёт процессинг.':
      'Terminatorga yetib borgach, polimeraza DNK dan ajraladi va RNK zanjirini qoʻyib yuboradi. Bu hali yetilmagan RNK, pre-iRNK: uni keyin protsessing kutmoqda.',
    'кэп и поли‑А‑хвост': 'kep va poli‑A‑dum',
    'Начинается процессинг (созревание) пре-иРНК. Что происходит с её концами?':
      'Pre-iRNK protsessingi (yetilishi) boshlanadi. Uning uchlari bilan nima sodir boʻladi?',
    'К 5′‑концу присоединяется кэп, а к 3′‑концу поли‑А‑хвост':
      '5′‑uchga kep, 3′‑uchga esa poli‑A‑dum birikadi',
    'К 5′‑концу присоединяется поли‑А‑хвост, а к 3′‑концу кэп':
      '5′‑uchga poli‑A‑dum, 3′‑uchga esa kep birikadi',
    'Кэп присоединяется к концу, с которого начинался синтез РНК.':
      'Kep RNK sintezi boshlangan uchga birikadi.',
    'К 5′‑концу присоединяется промотор, а к 3′‑концу терминатор':
      '5′‑uchga promotor, 3′‑uchga esa terminator birikadi',
    'Промотор и терминатор — участки ДНК, к РНК их не присоединяют.':
      'Promotor va terminator — DNK qismlari, ular RNK ga biriktirilmaydi.',
    'К 5′‑концу присоединяется старт-кодон, а к 3′‑концу стоп-кодон':
      '5′‑uchga start-kodon, 3′‑uchga esa stop-kodon birikadi',
    'Старт-кодон и стоп-кодон уже есть в самой цепи иРНК.':
      'Start-kodon va stop-kodon iRNK zanjirining oʻzida allaqachon bor.',
    '✓ Верно. Кэп и поли‑А‑хвост защищают концы РНК.':
      '✓ Toʻgʻri. Kep va poli‑A‑dum RNK uchlarini himoya qiladi.',
    'Кэп и поли‑А‑хвост': 'Kep va poli‑A‑dum',
    'Концы РНК защищаются: к 5′-концу присоединяется кэп, к 3′-концу — поли‑А‑хвост из адениловых нуклеотидов.':
      'RNK uchlari himoyalanadi: 5′-uchga kep, 3′-uchga esa adenil nukleotidlardan iborat poli-A-dum birikadi.',
    'сплайсинг': 'splaysing',
    'Начинается сплайсинг. В пре-иРНК чередуются экзоны и интроны (серые). Что происходит?':
      'Splaysing boshlanadi. Pre-iRNK da ekzonlar va intronlar (kulrang) almashinib keladi. Nima sodir boʻladi?',
    'Интроны вырезаются, а экзоны сшиваются в одну цепь':
      'Intronlar qirqib tashlanadi, ekzonlar esa bitta zanjirga tikiladi',
    'Интроны вырезаются, а экзоны остаются отдельными фрагментами':
      'Intronlar qirqib tashlanadi, ekzonlar esa alohida fragmentlar boʻlib qoladi',
    'Рибосома читает иРНК как одну непрерывную цепь.':
      'Ribosoma iRNK ni bitta uzluksiz zanjir sifatida oʻqiydi.',
    'Экзоны вырезаются, а интроны сшиваются в одну цепь':
      'Ekzonlar qirqib tashlanadi, intronlar esa bitta zanjirga tikiladi',
    'Экзоны — кодирующие (информативные) участки, их не вырезают.':
      'Ekzonlar — kodlovchi (axborotli) qismlar, ular qirqib tashlanmaydi.',
    'Экзоны вырезаются, а интроны остаются отдельными фрагментами':
      'Ekzonlar qirqib tashlanadi, intronlar esa alohida fragmentlar boʻlib qoladi',
    'Интроны вырезаются, экзоны сшиваются в одну непрерывную последовательность. Вырезанные интроны разрушаются в ядре.':
      'Intronlar qirqib tashlanadi, ekzonlar bitta uzluksiz ketma-ketlikka tikiladi. Qirqilgan intronlar yadroda parchalanadi.',
    'выход из ядра': 'yadrodan chiqish',
    'иРНК созрела: у неё есть кэп, экзоны и поли‑А‑хвост. Что происходит дальше?':
      'iRNK yetildi: unda kep, ekzonlar va poli‑A‑dum bor. Keyin nima sodir boʻladi?',
    'иРНК выходит из ядра в цитоплазму через ядерную пору':
      'iRNK yadrodan yadro porasi orqali sitoplazmaga chiqadi',
    'Сквозь мембраны ядра молекулы РНК не проходят.':
      'Yadro membranalari orqali RNK molekulalari oʻtmaydi.',
    'Рибосома входит в ядро через ядерную пору и находит иРНК':
      'Ribosoma yadro porasi orqali yadroga kiradi va iRNK ni topadi',
    'Белок синтезируется не в ядре.': 'Oqsil yadroda sintezlanmaydi.',
    '✓ Верно. В цитоплазме иРНК станет матрицей для синтеза белка.':
      '✓ Toʻgʻri. Sitoplazmada iRNK oqsil sintezi uchun matritsa boʻladi.',
    'Зрелая иРНК выходит из ядра через ядерную пору. В цитоплазме её встречает рибосома: начнётся трансляция, по иРНК соберётся белок.':
      'Yetuk iRNK yadrodan yadro porasi orqali chiqadi. Sitoplazmada uni ribosoma kutib oladi: translyatsiya boshlanadi, iRNK boʻyicha oqsil yigʻiladi.',
    'Перед вами ген тРНК. Как синтезируется тРНК?':
      'Oldingizda tRNK geni. tRNK qanday sintezlanadi?',
    'Транскрипция гена тРНК': 'tRNK geni transkripsiyasi',
    'Лишние концы отрезаны, тРНК пока линейная цепь. Что с ней происходит дальше?':
      'Ortiqcha uchlari kesildi, tRNK hozircha chiziqli zanjir. U bilan keyin nima sodir boʻladi?',
    'Цепь складывается в «клеверный лист» за счёт водородных связей':
      'Zanjir vodorod bogʻlar hisobiga «beda bargi» shakliga taxlanadi',
    'Цепь складывается в «клеверный лист» за счёт ковалентных связей':
      'Zanjir kovalent bogʻlar hisobiga «beda bargi» shakliga taxlanadi',
    'Цепь складывается в двойную спираль за счёт водородных связей':
      'Zanjir vodorod bogʻlar hisobiga qoʻsh spiralga taxlanadi',
    'Комплементарны лишь отдельные участки цепи, а не вся она.':
      'Zanjirning hammasi emas, faqat ayrim qismlari komplementar.',
    'Цепь складывается в двойную спираль за счёт ковалентных связей':
      'Zanjir kovalent bogʻlar hisobiga qoʻsh spiralga taxlanadi',
    '✓ Верно. Это вторичная структура тРНК, в ней три петли.':
      '✓ Toʻgʻri. Bu tRNK ning ikkilamchi strukturasi, unda uchta halqa bor.',
    '«Клеверный лист»': '«Beda bargi»',
    'Комплементарные участки цепи тРНК соединяются водородными связями, и молекула складывается в «клеверный лист» с тремя петлями. Затем тРНК выходит из ядра через ядерную пору.':
      'tRNK zanjirining komplementar qismlari vodorod bogʻlar bilan birikadi va molekula uchta halqali «beda bargi» shakliga taxlanadi. Soʻng tRNK yadro porasi orqali yadrodan chiqadi.',
    'аминокислота на 3′‑конце': '3′‑uchidagi aminokislota',
    'тРНК в цитоплазме, начинается подготовка к трансляции. Что происходит с тРНК?':
      'tRNK sitoplazmada, translyatsiyaga tayyorgarlik boshlanadi. tRNK bilan nima sodir boʻladi?',
    'Фермент присоединяет аминокислоту к 3′‑концу тРНК':
      'Ferment aminokislotani tRNK ning 3′‑uchiga biriktiradi',
    'Фермент присоединяет аминокислоту к антикодону тРНК':
      'Ferment aminokislotani tRNK antikodoniga biriktiradi',
    'Антикодон узнаёт кодон иРНК, аминокислоту к нему не присоединяют.':
      'Antikodon iRNK kodonini taniydi, unga aminokislota biriktirilmaydi.',
    'Рибосома присоединяет аминокислоту к 3′‑концу тРНК':
      'Ribosoma aminokislotani tRNK ning 3′‑uchiga biriktiradi',
    'Рибосома соединяет аминокислоты между собой, а к тРНК их не присоединяет.':
      'Ribosoma aminokislotalarni oʻzaro bogʻlaydi, tRNK ga esa biriktirmaydi.',
    'Рибосома присоединяет аминокислоту к антикодону тРНК':
      'Ribosoma aminokislotani tRNK antikodoniga biriktiradi',
    '✓ Верно. Это делает фермент аминоацил‑тРНК‑синтетаза с затратой энергии АТФ.':
      '✓ Toʻgʻri. Buni ATF energiyasini sarflagan holda aminoatsil‑tRNK‑sintetaza fermenti bajaradi.',
    'Аминокислота на 3′-конце': '3′-uchidagi aminokislota',
    'Фермент аминоацил-тРНК-синтетаза присоединяет аминокислоту к акцепторному участку на 3′-конце тРНК, тратя энергию АТФ. Антикодон в антикодоновой петле определит, напротив какого кодона иРНК встанет тРНК.':
      'Aminoatsil-tRNK-sintetaza fermenti ATF energiyasini sarflab, aminokislotani tRNK ning 3′-uchidagi akseptor qismiga biriktiradi. Antikodon halqasidagi antikodon tRNK ning iRNK dagi qaysi kodon qarshisida turishini belgilaydi.',
    'Перед вами ген рРНК в ядрышке. Как синтезируется рРНК?':
      'Oldingizda yadrochadagi rRNK geni. rRNK qanday sintezlanadi?',
    '✓ Верно, это транскрипция. Потом пре-рРНК разрезается на три молекулы рРНК.':
      '✓ Toʻgʻri, bu transkripsiya. Keyin pre-rRNK uchta rRNK molekulasiga kesiladi.',
    'Транскрипция гена рРНК': 'rRNK geni transkripsiyasi',
    'В ядрышке РНК-полимераза синтезирует длинную пре-рРНК на матрице ДНК. Затем её разрезают на три молекулы рРНК, а вставки между ними разрушаются.':
      'Yadrochada RNK-polimeraza DNK matritsasida uzun pre-rRNK sintezlaydi. Soʻng uni uchta rRNK molekulasiga kesiladi, oralaridagi qoʻshilmalar esa parchalanadi.',
    'Пре-рРНК разрезана на три рРНК. Что с ними происходит дальше?':
      'Pre-rRNK uchta rRNK ga kesildi. Ular bilan keyin nima sodir boʻladi?',
    'рРНК соединяются с белками и образуют субъединицы рибосомы':
      'rRNK oqsillar bilan birikib, ribosoma subbirliklarini hosil qiladi',
    'рРНК соединяются с белками и становятся матрицей для синтеза белка':
      'rRNK oqsillar bilan birikib, oqsil sintezi uchun matritsaga aylanadi',
    'Матрицей для синтеза белка служит иРНК.':
      'Oqsil sintezi uchun iRNK matritsa vazifasini bajaradi.',
    'рРНК без белков сворачиваются в субъединицы рибосомы':
      'rRNK oqsillarsiz ribosoma subbirliklariga oʻraladi',
    'Субъединицы рибосомы состоят не только из рРНК.':
      'Ribosoma subbirliklari faqat rRNK dan iborat emas.',
    'рРНК без белков становятся матрицей для синтеза белка':
      'rRNK oqsillarsiz oqsil sintezi uchun matritsaga aylanadi',
    'Рибосома — это рРНК вместе с белками. Белки приходят в ядрышко, молекулы рРНК сворачиваются и вместе с ними образуют малую и большую субъединицы.':
      'Ribosoma — bu oqsillar bilan birga rRNK dir. Oqsillar yadrochaga keladi, rRNK molekulalari oʻraladi va ular bilan birga kichik hamda katta subbirliklarni hosil qiladi.',
    'выход субъединиц из ядра': 'subbirliklarning yadrodan chiqishi',
    'Малая и большая субъединицы образовались в ядрышке. Что происходит дальше?':
      'Yadrochada kichik va katta subbirliklar hosil boʻldi. Keyin nima sodir boʻladi?',
    'Субъединицы по отдельности выходят из ядра через ядерные поры':
      'Subbirliklar alohida-alohida yadro poralari orqali yadrodan chiqadi',
    'Сквозь мембраны ядра такие крупные частицы не проходят.':
      'Yadro membranalari orqali bunday yirik zarralar oʻtmaydi.',
    'Целая рибосома выходит из ядра в цитоплазму через ядерную пору':
      'Butun ribosoma yadro porasi orqali yadrodan sitoplazmaga chiqadi',
    'В ядре субъединицы ещё не соединяются в рибосому.':
      'Yadroda subbirliklar hali ribosomaga birlashmaydi.',
    'Рибосома собирается в цитоплазме': 'Ribosoma sitoplazmada yigʻiladi',
    'Субъединицы по отдельности выходят через ядерные поры. В цитоплазме к ним подходит иРНК, на ней малая и большая субъединицы соединяются в рибосому.':
      'Subbirliklar alohida-alohida yadro poralari orqali chiqadi. Sitoplazmada ularga iRNK yaqinlashadi, uning ustida kichik va katta subbirliklar ribosomaga birlashadi.',
    'Перед вами участок ДНК с геном белка. Под молекулой отмечены его части: промотор, экзоны и интроны, терминатор. Чтобы синтезировать РНК, нужен фермент. Какой?':
      'Oldingizda oqsil geniga ega DNK qismi. Molekula ostida uning qismlari belgilangan: promotor, ekzonlar va intronlar, terminator. RNK sintezlash uchun ferment kerak. Qaysi biri?',
    'Перед вами участок ДНК с геном транспортной РНК. Под молекулой отмечены промотор, ген и терминатор. Чтобы синтезировать РНК, нужен фермент. Какой?':
      'Oldingizda transport RNK geniga ega DNK qismi. Molekula ostida promotor, gen va terminator belgilangan. RNK sintezlash uchun ferment kerak. Qaysi biri?',
    'Мы в ядрышке — здесь лежат гены рибосомных РНК. Под молекулой отмечены промотор, участки будущих рРНК со вставками и терминатор. Чтобы синтезировать РНК, нужен фермент. Какой?':
      'Biz yadrochadamiz — bu yerda ribosomal RNK genlari joylashgan. Molekula ostida promotor, qoʻshilmalarga ega boʻlajak rRNK qismlari va terminator belgilangan. RNK sintezlash uchun ferment kerak. Qaysi biri?',
    'Посадка РНК-полимеразы': 'RNK-polimerazaning oʻtirishi',
    'РНК-полимераза уже на ДНК.': 'RNK-polimeraza allaqachon DNK da.',
    'Синтез РНК полимеразой': 'Polimeraza yordamida RNK sintezi',
    'Полимераза на старте': 'Polimeraza startda',
    'РНК-полимераза села на промотор и сама расплела ДНК — без хеликазы. Что она делает дальше? Выберите следующий шаг.':
      'RNK-polimeraza promotorga oʻtirdi va DNK ni xelikazasiz oʻzi yoydi. Keyin nima qiladi? Keyingi qadamni tanlang.',
    'Пока рано: свободным нуклеотидам не к чему присоединяться. Сначала РНК-полимераза должна сесть на промотор и расплести ДНК.':
      'Hali erta: erkin nukleotidlar birikadigan joy yoʻq. Avval RNK-polimeraza promotorga oʻtirishi va DNK ni yoyishi kerak.',
    'Нуклеотиды уже встроены в цепь РНК.': 'Nukleotidlar allaqachon RNK zanjiriga kiritilgan.',
    'Кэп': 'Kep',
    'Пре-иРНК готова, но беззащитна': 'Pre-iRNK tayyor, lekin himoyasiz',
    'Полимераза дошла до терминатора и отпустила РНК. Концы такой молекулы быстро разрушат ферменты ядра. Чем защитить 5′-конец (левый)?':
      'Polimeraza terminatorga yetdi va RNK ni qoʻyib yubordi. Bunday molekula uchlarini yadro fermentlari tezda parchalaydi. 5′-uchini (chap) nima bilan himoyalash kerak?',
    'Пока рано: кэп присоединяют к 5′-концу уже синтезированной РНК. Сначала транскрипция.':
      'Hali erta: kep allaqachon sintezlangan RNK ning 5′-uchiga biriktiriladi. Avval transkripsiya.',
    'Кэп уже на 5′-конце.': 'Kep allaqachon 5′-uchda.',
    'Поли-А-хвост': 'Poli-A-dum',
    '5′-конец защищён': '5′-uchi himoyalangan',
    'Теперь нужно защитить другой конец — 3′ (правый). Какой «хвост» достраивает к нему фермент?':
      'Endi ikkinchi uchini — 3′ (oʻng) ni himoyalash kerak. Ferment unga qanday «dum» qurib beradi?',
    'Пока рано: поли-А-хвост достраивают к 3′-концу уже готовой РНК, после кэпирования 5′-конца.':
      'Hali erta: poli-A-dum 5′-uchiga kep qoʻshilgandan keyin tayyor RNK ning 3′-uchiga quriladi.',
    'Поли-А-хвост уже достроен.': 'Poli-A-dum allaqachon qurib boʻlingan.',
    'Сплайсосома': 'Splaysosoma',
    'Оба конца защищены': 'Ikkala uchi ham himoyalangan',
    'В РНК остались интроны (серые) — участки, скопированные с гена, но не несущие информации о белке. Их нужно вырезать, а экзоны сшить. Какой комплекс это сделает?':
      'RNK da intronlar (kulrang) qoldi — gendan nusxalangan, lekin oqsil haqida axborot tashimaydigan qismlar. Ularni qirqib tashlash, ekzonlarni esa tikish kerak. Buni qaysi kompleks bajaradi?',
    'В нашей модели сначала защищаем концы молекулы (кэп и поли-А-хвост), а уже потом вырезаем интроны.':
      'Modelimizda avval molekula uchlarini himoyalaymiz (kep va poli-A-dum), shundan keyingina intronlarni qirqib tashlaymiz.',
    'Интроны уже вырезаны, экзоны сшиты.':
      'Intronlar allaqachon qirqilgan, ekzonlar tikilgan.',
    'Нуклеаза': 'Nukleaza',
    'Пре-тРНК длиннее, чем нужно': 'Pre-tRNK keragidan uzunroq',
    'Полимераза скопировала весь ген, но на концах молекулы остались лишние участки (серые). Какой фермент их отрежет?':
      'Polimeraza butun genni nusxaladi, ammo molekula uchlarida ortiqcha qismlar (kulrang) qoldi. Ularni qaysi ferment kesib tashlaydi?',
    'Пре-рРНК — одна длинная молекула': 'Pre-rRNK — bitta uzun molekula',
    'Ген прочитан целиком — получилась длинная пре-рРНК. В ней несколько будущих рРНК, разделённых вставками (серые). Какой фермент её разрежет?':
      'Gen toʻliq oʻqildi — uzun pre-rRNK hosil boʻldi. Unda qoʻshilmalar (kulrang) bilan ajratilgan bir nechta boʻlajak rRNK lar bor. Uni qaysi ferment kesadi?',
    'Пока рано: нуклеазе нечего резать — сначала полимераза должна синтезировать РНК.':
      'Hali erta: nukleazada kesadigan narsa yoʻq — avval polimeraza RNK sintezlashi kerak.',
    'Нуклеаза уже сделала свою работу.': 'Nukleaza oʻz ishini allaqachon bajardi.',
    'Сворачивание': 'Oʻralish',
    'Лишнее удалено': 'Ortiqchasi olib tashlandi',
    'Одноцепочечная РНК на нескольких участках комплементарна сама себе. Что произойдёт с цепью дальше?':
      'Bir zanjirli RNK bir nechta qismlarda oʻz-oʻziga komplementar. Zanjir bilan keyin nima sodir boʻladi?',
    'Пока рано: сначала нуклеаза должна отрезать лишние концы, иначе тРНК свернётся неправильно.':
      'Hali erta: avval nukleaza ortiqcha uchlarni kesib tashlashi kerak, aks holda tRNK notoʻgʻri oʻraladi.',
    'тРНК уже свернулась.': 'tRNK allaqachon oʻraldi.',
    'Аминокислота': 'Aminokislota',
    'тРНК вышла из ядра и оказалась рядом с рибосомой. Но пока она «пустая»: что должно присоединиться к её 3′-концу, чтобы тРНК смогла участвовать в синтезе белка?':
      'tRNK yadrodan chiqib, ribosoma yonida paydo boʻldi. Lekin hozircha u «boʻsh»: tRNK oqsil sintezida qatnasha olishi uchun uning 3′-uchiga nima birikishi kerak?',
    'Пока рано: аминокислоту присоединяют к готовой тРНК уже в цитоплазме — после созревания и выхода из ядра.':
      'Hali erta: aminokislota tayyor tRNK ga sitoplazmada — yetilish va yadrodan chiqishdan keyin biriktiriladi.',
    'Аминокислота уже присоединена к 3′-концу.':
      'Aminokislota allaqachon 3′-uchiga biriktirilgan.',
    'Три молекулы рРНК готовы': 'Uchta rRNK molekulasi tayyor',
    'Рибосома — это не только РНК. Что нужно добавить, чтобы в ядрышке собрались субъединицы рибосомы?':
      'Ribosoma — bu faqat RNK emas. Yadrochada ribosoma subbirliklari yigʻilishi uchun nima qoʻshish kerak?',
    'Пока рано: белкам не с чем соединяться — сначала нуклеаза должна разрезать пре-рРНК на отдельные молекулы.':
      'Hali erta: oqsillar birikadigan narsa yoʻq — avval nukleaza pre-rRNK ni alohida molekulalarga kesishi kerak.',
    'Белки уже собраны в субъединицы.':
      'Oqsillar allaqachon subbirliklarga yigʻilgan.',
    'Отправить иРНК в цитоплазму': 'iRNK ni sitoplazmaga yuborish',
    'Отправить иРНК в цитоплазму →': 'iRNK ni sitoplazmaga yuborish →',
    'Отправить тРНК в цитоплазму': 'tRNK ni sitoplazmaga yuborish',
    'Отправить тРНК в цитоплазму →': 'tRNK ni sitoplazmaga yuborish →',
    'Отправить субъединицы в цитоплазму': 'Subbirliklarni sitoplazmaga yuborish',
    'Отправить субъединицы в цитоплазму →': 'Subbirliklarni sitoplazmaga yuborish →',
    'Зрелая иРНК готова: кэп — экзоны — поли-А-хвост. Теперь она покинет ядро через ядерную пору. Нажмите «Отправить иРНК в цитоплазму».':
      'Yetuk iRNK tayyor: kep — ekzonlar — poli-A-dum. Endi u yadro porasi orqali yadroni tark etadi. «iRNK ni sitoplazmaga yuborish»ni bosing.',
    'тРНК свернулась в «клеверный лист» и готова покинуть ядро через ядерную пору. Нажмите «Отправить тРНК в цитоплазму».':
      'tRNK «beda bargi» shakliga oʻraldi va yadro porasi orqali yadroni tark etishga tayyor. «tRNK ni sitoplazmaga yuborish»ni bosing.',
    'Малая и большая субъединицы собраны в ядрышке. Они выйдут в цитоплазму через ядерные поры по отдельности. Нажмите «Отправить субъединицы в цитоплазму».':
      'Kichik va katta subbirliklar yadrochada yigʻildi. Ular alohida-alohida yadro poralari orqali sitoplazmaga chiqadi. «Subbirliklarni sitoplazmaga yuborish»ni bosing.',
    'Транскрипция и созревание прошли в ядре: синтез пре-иРНК → кэп → поли-А-хвост → сплайсинг. Зрелая иРНК вышла в цитоплазму — на ней рибосома соберёт белок.':
      'Transkripsiya va yetilish yadroda kechdi: pre-iRNK sintezi → kep → poli-A-dum → splaysing. Yetuk iRNK sitoplazmaga chiqdi — unda ribosoma oqsil yigʻadi.',
    'Транскрипция и созревание прошли в ядре: синтез пре-тРНК → обрезка концов → сворачивание. В цитоплазме фермент присоединил к 3′-концу тРНК аминокислоту (с затратой АТФ) — тРНК принесёт её к рибосоме при трансляции.':
      'Transkripsiya va yetilish yadroda kechdi: pre-tRNK sintezi → uchlarni qirqish → oʻralish. Sitoplazmada ferment ATF sarflab tRNK ning 3′-uchiga aminokislota biriktirdi — tRNK uni translyatsiyada ribosomaga olib keladi.',
    'Транскрипция и сборка прошли в ядрышке: синтез пре-рРНК → разрезание → соединение с белками. Субъединицы вышли в цитоплазму и собрались в рибосому на иРНК — начинается трансляция.':
      'Transkripsiya va yigʻilish yadrochada kechdi: pre-rRNK sintezi → kesilish → oqsillar bilan birikish. Subbirliklar sitoplazmaga chiqdi va iRNK da ribosomaga yigʻildi — translyatsiya boshlanadi.',
    'С начала': 'Boshidan',
    'Гены в ядре клетки': 'Hujayra yadrosidagi genlar',
    'В ядре много молекул ДНК (у человека их 46), и на каждой — тысячи генов. Одни гены кодируют иРНК (по ней потом соберут белок), другие — тРНК и рРНК; гены рРНК собраны в ядрышке. Какая получится РНК, зависит от того, какой ген прочитает РНК-полимераза. Разберём по одному гену каждого вида: нажмите на подписанный ген или выберите тип РНК сверху.':
      'Yadroda koʻplab DNK molekulalari bor (odamda ular 46 ta) va har birida minglab genlar joylashgan. Ayrim genlar iRNK ni (keyinchalik uning boʻyicha oqsil yigʻiladi), boshqalari tRNK va rRNK ni kodlaydi; rRNK genlari yadrochada toʻplangan. Qanday RNK hosil boʻlishi RNK-polimeraza qaysi genni oʻqishiga bogʻliq. Har bir turdagi bittadan genni koʻrib chiqamiz: imzolangan genga bosing yoki yuqoridan RNK turini tanlang.',
    'Созревание завершено': 'Yetilish yakunlandi',
    'выберите ген на ДНК': 'DNK dagi genni tanlang',
    'РНК покидает ядро…': 'RNK yadroni tark etmoqda…',
    'отправьте РНК в цитоплазму': 'RNK ni sitoplazmaga yuboring',
    'все шаги выполнены': 'barcha qadamlar bajarildi',
    'к промотору — участку ДНК перед геном': 'promotorga — gen oldidagi DNK qismiga',
    'к РНК-полимеразе': 'RNK-polimerazaga',
    'к 5′-концу РНК (левому)': 'RNK ning 5′-uchiga (chap)',
    'к 3′-концу РНК (правому)': 'RNK ning 3′-uchiga (oʻng)',
    'на интрон — серый участок РНК': 'intronga — RNK ning kulrang qismiga',
    'на серый участок на конце пре-тРНК': 'pre-tRNK uchidagi kulrang qismga',
    'на серую вставку между рРНК': 'rRNK lar orasidagi kulrang qoʻshilmaga',
    'на цепь тРНК': 'tRNK zanjiriga',
    'к 3′-концу тРНК': 'tRNK ning 3′-uchiga',
    'на молекулы рРНК': 'rRNK molekulalariga',
    'Сначала выберите ген: нажмите на участок ДНК на схеме или на тип РНК сверху.':
      'Avval genni tanlang: sxemadagi DNK qismiga yoki yuqoridan RNK turiga bosing.',
    'Процесс завершён. Нажмите «С начала» или выберите другой тип РНК.':
      'Jarayon yakunlandi. «Boshidan» tugmasini bosing yoki boshqa RNK turini tanlang.',
    'Пауза: шаг ещё выполняется. Нажмите ▶ вверху.':
      'Pauza: qadam hali bajarilmoqda. Yuqoridagi ▶ tugmasini bosing.',
    'Шаг ещё выполняется — дождитесь окончания.':
      'Qadam hali bajarilmoqda — yakunlanishini kuting.',
    'Сначала выберите участника внизу — подсвечен тот, чья очередь.':
      'Avval pastdan ishtirokchini tanlang — navbati kelgani yoritilgan.',
    'Нажмите на подписанный ген.': 'Imzolangan genga bosing.',
    'Ген, кодирующий белок': 'Oqsil kodlovchi gen',
    'На каждом шаге выберите под сценой, что произойдёт дальше, — сцена покажет, как это происходит. Ошиблись — выберите другой вариант.':
      'Har bir qadamda sahna ostidan keyin nima sodir boʻlishini tanlang — sahna buni koʻrsatib beradi. Xato qilsangiz — boshqa variantni tanlang.',
    'Тренировка пройдена: иРНК в цитоплазме': 'Mashq yakunlandi: iRNK sitoplazmada',
    'Тренировка пройдена: тРНК несёт аминокислоту':
      'Mashq yakunlandi: tRNK aminokislota olib kelmoqda',
    'Тренировка пройдена: рибосома собрана': 'Mashq yakunlandi: ribosoma yigʻildi',
    'Много молекул ДНК — тысячи генов': 'Koʻp DNK molekulalari — minglab genlar',
    'Гены иРНК, тРНК и рРНК разбросаны по разным молекулам. Нажмите на подписанный ген.':
      'iRNK, tRNK va rRNK genlari turli molekulalar boʻylab tarqalgan. Imzolangan genga bosing.',
    'Гены разных РНК — на разных молекулах.': 'Turli RNK genlari — turli molekulalarda.',
    'Нажмите на подписанный ген (можно листать).':
      'Imzolangan genga bosing (varaqlash mumkin).',
    'мы в цитоплазме': 'biz sitoplazmadamiz',
    'мы в ядрышке': 'biz yadrochadamiz',
    'мы в ядре клетки': 'biz hujayra yadrosidamiz',
    'мы в цитоплазме, рядом с рибосомой': 'biz sitoplazmada, ribosoma yonidamiz',
    'мы внутри ядра клетки — в ядрышке': 'biz hujayra yadrosi ichida — yadrochadamiz',
    'мы внутри ядра клетки': 'biz hujayra yadrosi ichidamiz',
    'перетащите на подсвеченное место': 'yoritilgan joyga sudrab oʻting',
    'Исходная молекула остаётся целой, а по её образцу строится полностью новая. Опыт Мезельсона и Сталя (1958) это опроверг: после удвоения обе молекулы ДНК оказались наполовину из старых нуклеотидов.':
      'Dastlabki molekula butun qoladi, uning namunasi boʻyicha esa butunlay yangisi quriladi. Mezelson va Stal tajribasi (1958) buni inkor etdi: ikkilanishdan keyin har ikkala DNK molekulasi ham yarmigacha eski nukleotidlardan iborat boʻlib chiqdi.',
    'Так было бы при консервативной репликации, а опыт Мезельсона и Сталя её опроверг.':
      'Konservativ replikatsiyada shunday boʻlar edi, ammo Mezelson va Stal tajribasi buni inkor etdi.',
    'Неверно — опыт это опроверг': 'Notoʻgʻri — tajriba buni inkor etdi',
    'иРНК выходит из ядра, проходя сквозь его мембраны':
      'iRNK yadro membranalari orqali oʻtib yadrodan chiqadi',
    'Рибосома входит в ядро сквозь его мембраны и находит иРНК':
      'Ribosoma yadro membranalari orqali yadroga kiradi va iRNK ni topadi',
    '✓ Верно, это транскрипция. Потом у пре-тРНК обрезаются лишние концы.':
      '✓ Toʻgʻri, bu transkripsiya. Keyin pre-tRNK ning ortiqcha uchlari kesib tashlanadi.',
    'РНК-полимераза синтезирует пре-тРНК на матрице ДНК, как и иРНК. Затем ферменты ядра обрезают её лишние концы.':
      'RNK-polimeraza DNK matritsasida xuddi iRNK kabi pre-tRNK sintezlaydi. Soʻng yadro fermentlari uning ortiqcha uchlarini kesib tashlaydi.',
    'Между участками цепи ковалентные связи не образуются.':
      'Zanjir qismlari orasida kovalent bogʻlar hosil boʻlmaydi.',
    'Субъединицы по отдельности проходят из ядра сквозь его мембраны':
      'Subbirliklar alohida-alohida yadro membranalari orqali yadrodan oʻtadi',
    'Целая рибосома проходит из ядра сквозь его мембраны в цитоплазму':
      'Butun ribosoma yadro membranalari orqali yadrodan sitoplazmaga oʻtadi'
  };

  var REGEX = [
    // polynucleotide dynamic templates
    [/^([АУГЦТ])\s+—\s+не пара к\s+([АУГЦТ]):\s*напротив\s+([АУГЦТ])\s+встаёт\s+([АУГЦТ])\.$/, function (_, q, m1, m2, p) {
      return mol(q) + ' — ' + mol(m1) + ' ga juft emas: ' + mol(m2) + ' qarshisiga ' + mol(p) + ' keladi.';
    }],
    [/^Нуклеотид\s+(\d+)\s+из\s+(\d+)$/, function (_, a, b) {
      return b + ' tadan ' + a + '-nukleotid';
    }],
    [/^(РНК|ДНК)\s+нуклеотид\s+(\d+)$/, function (_, mode, i) {
      return (mode === 'РНК' ? 'RNK' : 'DNK') + ' nukleotidi ' + i;
    }],
    [/^(.+?)\s+—\s+(нуклеотид|дезоксинуклеозидтрифосфат|нуклеозидтрифосфат)$/, function (_, x, w) {
      var wUz = w === 'нуклеотид' ? 'nukleotid' : w === 'дезоксинуклеозидтрифосфат' ? 'dezoksinukleozidtrifosfat' : 'nukleozidtrifosfat';
      return tr(x) + ' — ' + wUz;
    }],

    // replication dynamic templates
    [/^Получились две одинаковые молекулы ДНК — в каждой одна материнская цепь и одна новая \(полуконсервативная репликация\)\. Ферментов применено:\s*(\d+),\s*ошибок при выборе:\s*(\d+)\.$/, function (_, n, e) {
      return 'Ikkita bir xil DNK molekulasi hosil boʻldi — har birida bitta ona zanjir va bitta yangi zanjir (yarim konservativ replikatsiya). Qoʻllanilgan fermentlar: ' + n + ', tanlashdagi xatolar: ' + e + '.';
    }],
    [/^([^:]+):\s*уже использована\.\s*(.+)$/, function (_, name, used) {
      return tr(name) + ': allaqachon ishlatilgan. ' + tr(used);
    }],
    [/^Не туда\.\s*(.+?)\s+—\s+куда прикрепить:\s*(.+?)\.\s*Перетащите фермент в подсвеченную область\.$/, function (_, name, where) {
      return 'Notoʻgʻri joy. ' + tr(name) + ' — qayerga biriktirish kerak: ' + tr(where) + '. Fermentni yoritilgan sohaga sudrab oʻting.';
    }],
    [/^нуклеотид\s+([АУГЦТ])$/, function (_, l) {
      return mol(l) + ' nukleotidi';
    }],

    // transcription dynamic templates & concatenations
    [/^экзон\s+(\d+)$/, function (_, n) { return n + '-ekzon'; }],
    [/^интрон\s+(\d+)$/, function (_, n) { return n + '-intron'; }],
    [/^весь\s+(.+)$/, function (_, nm) { return 'butun ' + tr(nm); }],
    [/^(.+?)\s+—\s+идёт процесс…$/, function (_, name) { return tr(name) + ' — jarayon ketmoqda…'; }],
    [/^(.+?)\s+—\s+нажмите на сцену$/, function (_, name) { return tr(name) + ' — sahnaga bosing'; }],
    [/^(.+?)\s+в цитоплазме$/, function (_, name) { return tr(name) + ' sitoplazmada'; }],
    [/^Сначала нажмите «([^»]+)»\.$/, function (_, lbl) { return 'Avval «' + tr(lbl) + '» tugmasini bosing.'; }],
    [/^([^:]+):\s*уже использовано\.\s*(.+)$/, function (_, name, used) {
      return tr(name) + ': allaqachon ishlatilgan. ' + tr(used);
    }],
    [/^Не туда:\s*(.+)$/, function (_, where) { return 'Notoʻgʻri joy: ' + tr(where); }],
    [/^(.+?)\s+Шагов выполнено:\s*(\d+),\s*ошибок при выборе:\s*(\d+)\.$/, function (_, sum, u, e) {
      return tr(sum) + ' Bajarilgan qadamlar: ' + u + ', tanlashdagi xatolar: ' + e + '.';
    }],
    [/^Это тоже\s+(.+?)\.\s*Нажмите на подписанный «([^»]+)»\.$/, function (_, g1, g2) {
      return 'Bu ham ' + tr(g1) + '. Imzolangan «' + tr(g2) + '»ga bosing.';
    }],
    [/^([^:]+):\s*полимераза прочитает именно этот участок ДНК\.$/, function (_, name) {
      return tr(name) + ': polimeraza aynan shu DNK qismini oʻqiydi.';
    }],
    [/^(Ген,\s*кодирующий белок|Ген\s+.+?):\s*свой путь — свои вопросы\.$/, function (_, g) {
      return tr(g) + ': oʻz yoʻli — oʻz savollari.';
    }],
    [/^Выбран ген\s+(.+?):\s*другой участок ДНК и свой путь созревания\.$/, function (_, t) {
      return tr(t) + ' geni tanlandi: boshqa DNK qismi va oʻz yetilish yoʻli.';
    }],
    [/^транскрипция гена\s*(.*)$/, function (_, g) {
      return (g ? tr(g.trim()) + ' ' : '') + 'geni transkripsiyasi';
    }],
    [/^(РНК-полимераза|Рибосома)\s+синтезирует\s+(.+?)\s+из\s+(рибонуклеотидов|дезоксирибонуклеотидов)$/, function (_, subj, prod, src) {
      var sUz = subj === 'РНК-полимераза' ? 'RNK-polimeraza' : 'Ribosoma';
      var srcUz = src === 'рибонуклеотидов' ? 'ribonukleotidlardan' : 'dezoksiribonukleotidlardan';
      return sUz + ' ' + srcUz + ' ' + tr(prod) + ' sintezlaydi';
    }],
    [/^Ген\s+(иРНК|тРНК|рРНК)$/, function (_, t) {
      return tr(t) + ' geni';
    }]
  ];

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
