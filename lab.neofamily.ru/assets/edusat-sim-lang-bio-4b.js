/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 4B
   Covers: translation (ribosome protein synthesis).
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

  var AA_MAP = {
    'Фен': 'Fen', 'Лей': 'Ley', 'Сер': 'Ser', 'Тир': 'Tir', 'Цис': 'Sis',
    'Три': 'Tri', 'Про': 'Pro', 'Гис': 'Gis', 'Глн': 'Gln', 'Арг': 'Arg',
    'Иле': 'Ile', 'Мет': 'Met', 'Тре': 'Tre', 'Асн': 'Asn', 'Лиз': 'Liz',
    'Вал': 'Val', 'Ала': 'Ala', 'Асп': 'Asp', 'Глу': 'Glu', 'Гли': 'Gli',
    'Пил': 'Pil'
  };

  function aa(s) {
    return String(s).replace(/(^|[^А-Яа-яЁёA-Za-z0-9_])(Фен|Лей|Сер|Тир|Цис|Три|Про|Гис|Глн|Арг|Иле|Мет|Тре|Асн|Лиз|Вал|Ала|Асп|Глу|Гли|Пил)(?=$|[^А-Яа-яЁёA-Za-z0-9_])/g, function (_, pre, w) {
      return pre + (AA_MAP[w] || w);
    });
  }

  var DICT = {
    // ── DOM & UI Chrome ───────────────────────────────────────────────────
    'Логотип: рибосома на иРНК и цепь аминокислот':
      'Logotip: iRNK dagi ribosoma va aminokislotalar zanjiri',
    'Учебная сцена: трансляция на рибосоме':
      'Oʻquv sahnasi: ribosomada translyatsiya',
    'Своя иРНК, синтез от начала до конца':
      'Oʻz iRNK si, boshidan oxirigacha sintez',
    'Трансляция по шагам с пояснениями':
      'Izohlar bilan bosqichma-bosqich translyatsiya',
    'Выберите, что происходит дальше на каждом шаге трансляции':
      'Translyatsiyaning har bir qadamida keyin nima sodir boʻlishini tanlang',
    'Тренировка с первого вопроса': 'Birinchi savoldan mashq',
    'Сбросить: тренировка с первого вопроса': 'Tiklash: birinchi savoldan mashq',
    'Стадии трансляции': 'Translyatsiya bosqichlari',
    'Как записаны антикодоны': 'Antikodonlar qanday yozilgan',
    'Рибосома на иРНК: тРНК приносят аминокислоты, растёт полипептидная цепь':
      'iRNK dagi ribosoma: tRNK aminokislotalarni olib keladi, polipeptid zanjiri oʻsadi',
    'Что вводить': 'Nimani kiritish',
    'Ввести иРНК от 5′ к 3′': 'iRNK ni 5′ dan 3′ ga kiritish',
    'Ввести антикодоны тРНК по порядку': 'tRNK antikodonlarini tartib bilan kiritish',
    'Последовательность иРНК от 5′- к 3′-концу':
      '5′-uchidan 3′-uchigacha iRNK ketma-ketligi',
    'Антикодоны тРНК по порядку': 'tRNK antikodonlari tartib bilan',
    'Вернуть иРНК из примера': 'Misoldagi iRNK ni qaytarish',
    'Вернуть антикодоны из примера': 'Misoldagi antikodonlarni qaytarish',
    'К началу трансляции': 'Translyatsiya boshiga',
    'Таблица генетического кода': 'Genetik kod jadvali',
    '<span class="l">Таблица кода</span><span class="m">Таблица</span><span class="s">Код</span>':
      '<span class="l">Kod jadvali</span><span class="m">Jadval</span><span class="s">Kod</span>',
    '<div class="gc-box"><div class="gc-head"><p class="gt-cap">Генетический код (иРНК от 5′ к 3′ концу)</p>':
      '<div class="gc-box"><div class="gc-head"><p class="gt-cap">Genetik kod (iRNK 5′ uchidan 3′ uchigacha)</p>',
    '<button type="button" class="gc-x" aria-label="Закрыть таблицу">✕</button></div><div class="gt">':
      '<button type="button" class="gc-x" aria-label="Jadvalni yopish">✕</button></div><div class="gt">',
    '<div class="gt-h" style="grid-column:1;grid-row:1/3"><span class="lg">Первое основание</span><span class="sm">1-е</span></div>':
      '<div class="gt-h" style="grid-column:1;grid-row:1/3"><span class="lg">Birinchi asos</span><span class="sm">1-</span></div>',
    '<div class="gt-h top" style="grid-column:2/6;grid-row:1">Второе основание</div>':
      '<div class="gt-h top" style="grid-column:2/6;grid-row:1">Ikkinchi asos</div>',
    '<div class="gt-h" style="grid-column:6;grid-row:1/3"><span class="lg">Третье основание</span><span class="sm">3-е</span></div>':
      '<div class="gt-h" style="grid-column:6;grid-row:1/3"><span class="lg">Uchinchi asos</span><span class="sm">3-</span></div>',
    '</div><p class="gc-note">Первое основание кодона иРНК ищут слева, второе сверху, третье справа; прочерк означает <span style="white-space:nowrap">стоп-кодон</span>.</p></div>':
      '</div><p class="gc-note">iRNK kodonining birinchi asosi chapdan, ikkinchisi yuqoridan, uchinchisi oʻngdan izlanadi; chiziqcha <span style="white-space:nowrap">stop-kodonni</span> bildiradi.</p></div>',
    'Пройдите <b>трансляцию</b> шаг за шагом — от посадки рибосомы на иРНК до готового <b>белка</b>.':
      '<b>Translyatsiya</b>ni bosqichma-bosqich oʻting — ribosomaning iRNK ga oʻtirishidan tayyor <b>oqsil</b>gacha.',
    'Введите <b>антикодоны тРНК</b> по порядку — и посмотрите, какие получатся <b>иРНК</b> и <b>белок</b>.':
      '<b>tRNK antikodonlarini</b> tartib bilan kiriting — va qanday <b>iRNK</b> hamda <b>oqsil</b> hosil boʻlishini koʻring.',
    'Выберите, <b>что происходит дальше</b> на каждом шаге, и посмотрите, как идёт <b>трансляция</b>.':
      'Har bir qadamda <b>keyin nima sodir boʻlishini</b> tanlang va <b>translyatsiya</b> qanday kechishini koʻring.',
    'Закрыть таблицу': 'Jadvalni yopish',
    'Генетический код (иРНК от 5′ к 3′ концу)':
      'Genetik kod (iRNK 5′ uchidan 3′ uchigacha)',
    'Первое основание': 'Birinchi asos',
    'Второе основание': 'Ikkinchi asos',
    'Третье основание': 'Uchinchi asos',
    'Первое основание кодона иРНК ищут слева, второе сверху, третье справа; прочерк означает стоп-кодон.':
      'iRNK kodonining birinchi asosi chapdan, ikkinchisi yuqoridan, uchinchisi oʻngdan izlanadi; chiziqcha stop-kodonni bildiradi.',

    // ── Labels & Scene Explanations ────────────────────────────────────────
    'Аминокислоту определяют по кодону иРНК, а не по антикодону.':
      'Aminokislota antikodon boʻyicha emas, iRNK kodoni boʻyicha aniqlanadi.',
    'Антикодон антипараллелен кодону: сверьте 5′- и 3′‑концы.':
      'Antikodon kodonga antiparallel: 5′- va 3′‑uchlarni solishtiring.',
    'Антикодон не повторяет кодон, а комплементарен ему.':
      'Antikodon kodonni takrorlamaydi, balki unga komplementar boʻladi.',
    'подготовка тРНК': 'tRNK tayyorlanishi',
    'Подготовка к трансляции. Что делает аминоацил-тРНК-синтетаза?':
      'Translyatsiyaga tayyorgarlik. Aminoatsil-tRNK-sintetaza nima qiladi?',
    'Она присоединяет метионин к 3′‑концу тРНК, тратя АТФ':
      'U ATF sarflab, metioninni tRNK ning 3′‑uchiga biriktiradi',
    'Она присоединяет метионин к 5′‑концу тРНК, тратя АТФ':
      'U ATF sarflab, metioninni tRNK ning 5′‑uchiga biriktiradi',
    'На 5′‑конце тРНК нет акцепторного участка для аминокислоты.':
      'tRNK ning 5′‑uchida aminokislota uchun akseptor qism yoʻq.',
    'Она присоединяет метионин к 3′‑концу тРНК, образуя АТФ':
      'U ATF hosil qilib, metioninni tRNK ning 3′‑uchiga biriktiradi',
    'АТФ при этом не образуется: на присоединение аминокислоты нужна энергия.':
      'Bunda ATF hosil boʻlmaydi: aminokislota birikishi uchun energiya kerak.',
    'Она присоединяет метионин к 5′‑концу тРНК, образуя АТФ':
      'U ATF hosil qilib, metioninni tRNK ning 5′‑uchiga biriktiradi',
    'посадка малой субъединицы': 'kichik subbirlikning oʻtirishi',
    'Начинается инициация трансляции. Что происходит первым?':
      'Translyatsiya initsiatsiyasi boshlanadi. Birinchi boʻlib nima sodir boʻladi?',
    'Малая субъединица садится на иРНК у 5′‑конца':
      'Kichik subbirlik iRNK ning 5′‑uchi yoniga oʻtiradi',
    'Малая субъединица садится на иРНК у 3′‑конца':
      'Kichik subbirlik iRNK ning 3′‑uchi yoniga oʻtiradi',
    'С 3′‑конца иРНК трансляция не начинается.':
      'iRNK ning 3′‑uchidan translyatsiya boshlanmaydi.',
    'Большая субъединица садится на иРНК у 5′‑конца':
      'Katta subbirlik iRNK ning 5′‑uchi yoniga oʻtiradi',
    'Большая субъединица сама на иРНК не садится.':
      'Katta subbirlik iRNK ga oʻzi oʻtirmaydi.',
    'Большая субъединица садится на иРНК у 3′‑конца':
      'Katta subbirlik iRNK ning 3′‑uchi yoniga oʻtiradi',
    'поиск старт-кодона': 'start-kodonni qidirish',
    'Малая субъединица села на иРНК у 5′‑конца. Что она делает дальше?':
      'Kichik subbirlik iRNK ning 5′‑uchi yoniga oʻtirdi. U keyin nima qiladi?',
    'Она идёт до кодона иРНК 5′‑АУГ‑3′, не синтезируя белок':
      'U oqsil sintezlamay, 5′‑AUG‑3′ iRNK kodonigacha boradi',
    'Она идёт до кодона иРНК 5′‑АУГ‑3′, синтезируя белок':
      'U oqsil sintezlab, 5′‑AUG‑3′ iRNK kodonigacha boradi',
    'До старт-кодона аминокислоты в цепь не присоединяются.':
      'Start-kodongacha zanjirga aminokislotalar birikmaydi.',
    'Она идёт до кодона иРНК 5′‑УАГ‑3′, не синтезируя белок':
      'U oqsil sintezlamay, 5′‑UAG‑3′ iRNK kodonigacha boradi',
    'С кодона иРНК 5′‑УАГ‑3′ синтез белка не начинается.':
      '5′‑UAG‑3′ iRNK kodonidan oqsil sintezi boshlanmaydi.',
    'Она идёт до кодона иРНК 5′‑УАГ‑3′, синтезируя белок':
      'U oqsil sintezlab, 5′‑UAG‑3′ iRNK kodonigacha boradi',
    'Одна малая субъединица белок не синтезирует.':
      'Yolgʻiz kichik subbirlik oqsil sintezlamaydi.',
    'первая тРНК': 'birinchi tRNK',
    'Найден старт-кодон иРНК 5′‑АУГ‑3′. Что делает тРНК с метионином?':
      '5′‑AUG‑3′ iRNK start-kodoni topildi. Metioninli tRNK nima qiladi?',
    'тРНК до сборки рибосомы встаёт к старт-кодону':
      'tRNK ribosoma yigʻilishidan oldin start-kodon qarshisiga turadi',
    'тРНК после сборки рибосомы встаёт к старт-кодону':
      'tRNK ribosoma yigʻilgandan keyin start-kodon qarshisiga turadi',
    'Большая субъединица присоединяется к малой только после тРНК с метионином.':
      'Katta subbirlik kichik subbirlikka faqat metioninli tRNK dan keyingina birikadi.',
    'тРНК до сборки рибосомы встаёт к следующему кодону':
      'tRNK ribosoma yigʻilishidan oldin keyingi kodon qarshisiga turadi',
    'Следующий кодон иРНК 5′‑ГЦУ‑3′ не кодирует метионин.':
      'Keyingi 5′‑GCU‑3′ iRNK kodoni metioninni kodlamaydi.',
    'тРНК после сборки рибосомы встаёт к следующему кодону':
      'tRNK ribosoma yigʻilgandan keyin keyingi kodon qarshisiga turadi',
    'В рибосоме две тРНК: с Мет и с Ала. Что происходит дальше?':
      'Ribosomada ikkita tRNK bor: Met va Ala bilan. Keyin nima sodir boʻladi?',
    'Пептидная связь образуется, первая тРНК остаётся пустой':
      'Peptid bogʻ hosil boʻladi, birinchi tRNK boʻsh qoladi',
    'Пептидная связь образуется, вторая тРНК остаётся пустой':
      'Peptid bogʻ hosil boʻladi, ikkinchi tRNK boʻsh qoladi',
    'Цепь из Мет и Ала на первой тРНК не остаётся.':
      'Met va Ala dan iborat zanjir birinchi tRNK da qolmaydi.',
    'Водородная связь образуется, первая тРНК остаётся пустой':
      'Vodorod bogʻ hosil boʻladi, birinchi tRNK boʻsh qoladi',
    'Аминокислоты в цепь соединяются не водородными связями.':
      'Aminokislotalar zanjirga vodorod bogʻlar bilan birikmaydi.',
    'Водородная связь образуется, вторая тРНК остаётся пустой':
      'Vodorod bogʻ hosil boʻladi, ikkinchi tRNK boʻsh qoladi',
    'сдвиг рибосомы': 'ribosomaning siljishi',
    'Цепь перешла на вторую тРНК, первая пуста. Что происходит дальше?':
      'Zanjir ikkinchi tRNK ga oʻtdi, birinchisi boʻsh. Keyin nima sodir boʻladi?',
    'Рибосома сдвигается на кодон, пустая тРНК уходит':
      'Ribosoma bitta kodonga siljiydi, boʻsh tRNK chiqib ketadi',
    'Рибосома сдвигается на нуклеотид, пустая тРНК уходит':
      'Ribosoma bitta nukleotidga siljiydi, boʻsh tRNK chiqib ketadi',
    'На один нуклеотид рибосома не сдвигается: так сбилась бы рамка считывания.':
      'Ribosoma bitta nukleotidga siljimaydi: aks holda oʻqish ramkasi buzilar edi.',
    'Рибосома сдвигается на кодон, тРНК с цепью уходит':
      'Ribosoma bitta kodonga siljiydi, zanjirli tRNK chiqib ketadi',
    'тРНК с цепью из рибосомы не уходит.': 'Zanjirli tRNK ribosomadan chiqib ketmaydi.',
    'Рибосома сдвигается на нуклеотид, тРНК с цепью уходит':
      'Ribosoma bitta nukleotidga siljiydi, zanjirli tRNK chiqib ketadi',
    'Для него нет тРНК, синтез останавливается':
      'Uning uchun tRNK yoʻq, sintez toʻxtaydi',
    'Для него нет тРНК, синтез идёт дальше':
      'Uning uchun tRNK yoʻq, sintez davom etadi',
    'Без тРНК новая аминокислота к цепи не присоединится.':
      'tRNK siz zanjirga yangi aminokislota birikmaydi.',
    'Подходит тРНК 3′‑АУЦ‑5′, синтез останавливается':
      '3′‑AUC‑5′ tRNK yaqinlashadi, sintez toʻxtaydi',
    'В таблице генетического кода у кодона иРНК 5′‑УАГ‑3′ нет аминокислоты.':
      'Genetik kod jadvalida 5′‑UAG‑3′ iRNK kodonining aminokislotasi yoʻq.',
    'Подходит тРНК 3′‑АУЦ‑5′, синтез идёт дальше':
      '3′‑AUC‑5′ tRNK yaqinlashadi, sintez davom etadi',
    'конец трансляции': 'translyatsiya oxiri',
    'Синтез остановился. Что происходит дальше?':
      'Sintez toʻxtadi. Keyin nima sodir boʻladi?',
    'Белок отделяется, субъединицы рибосомы расходятся':
      'Oqsil ajraladi, ribosoma subbirliklari tarqaladi',
    'Белок отделяется, рибосома движется дальше':
      'Oqsil ajraladi, ribosoma oldinga harakatlanadi',
    'После стоп-кодона рибосома иРНК не читает.':
      'Stop-kodondan keyin ribosoma iRNK ni oʻqimaydi.',
    'Белок остаётся на тРНК, субъединицы рибосомы расходятся':
      'Oqsil tRNK da qoladi, ribosoma subbirliklari tarqaladi',
    'Готовый белок на последней тРНК не остаётся.':
      'Tayyor oqsil oxirgi tRNK da qolmaydi.',
    'Белок остаётся на тРНК, рибосома движется дальше':
      'Oqsil tRNK da qoladi, ribosoma oldinga harakatlanadi',
    'Рибосома и иРНК': 'Ribosoma va iRNK',
    'Трансляция — синтез белка на рибосоме по матрице иРНК: каждые три нуклеотида (кодон) кодируют одну аминокислоту. Рибосома пока разобрана, в ней два сайта под два соседних кодона.':
      'Translyatsiya — iRNK matritsasi boʻyicha ribosomada oqsil sintezi: har uchta nukleotid (kodon) bitta aminokislotani kodlaydi. Ribosoma hozircha ajralgan, unda ikkita qoʻshni kodon uchun ikkita sayt bor.',
    'Малая субъединица садится на иРНК': 'Kichik subbirlik iRNK ga oʻtiradi',
    'Малая субъединица рибосомы садится на иРНК у 5′-конца.':
      'Ribosomaning kichik subbirligi iRNK ning 5′-uchi yoniga oʻtiradi.',
    'Поиск старт-кодона': 'Start-kodonni qidirish',
    'Малая субъединица движется по иРНК к 3′-концу, пока не дойдёт до старт-кодона 5′‑АУГ‑3′.':
      'Kichik subbirlik iRNK boʻylab 3′-uchga qarab 5′‑AUG‑3′ start-kodonigacha boradi.',
    'Старт-кодон 5′‑АУГ‑3′': 'Start-kodon 5′‑AUG‑3′',
    'С кодона иРНК 5′‑АУГ‑3′ начинается синтез белка. Он кодирует аминокислоту метионин, поэтому первой в цепи встаёт метионин.':
      'Oqsil sintezi 5′‑AUG‑3′ iRNK kodonidan boshlanadi. U metionin aminokislotasini kodlaydi, shuning uchun zanjirda birinchi boʻlib metionin turadi.',
    'Первая тРНК — с метионином': 'Birinchi tRNK — metionin bilan',
    'К старт-кодону подходит тРНК с метионином. Её антикодон 3′‑УАЦ‑5′ комплементарен кодону иРНК 5′‑АУГ‑3′: пары А и У, У и А, Г и Ц.':
      'Start-kodonga metioninli tRNK yaqinlashadi. Uning 3′‑UAC‑5′ antikodoni 5′‑AUG‑3′ iRNK kodoniga komplementar: A va U, U va A, G va C juftlari.',
    'Рибосома собрана': 'Ribosoma yigʻildi',
    'Присоединяется большая субъединица, и рибосома собрана. В первом сайте тРНК с метионином, второй сайт ждёт следующую тРНК.':
      'Katta subbirlik birikadi va ribosoma yigʻiladi. Birinchi saytda metioninli tRNK turadi, ikkinchi sayt keyingi tRNK ni kutadi.',
    'тРНК приносит аминокислоту': 'tRNK aminokislota olib keladi',
    'Во втором сайте рибосомы — следующий кодон. К нему подходит тРНК с комплементарным антикодоном и приносит аминокислоту, которую кодирует этот кодон.':
      'Ribosomaning ikkinchi saytida keyingi kodon turadi. Unga komplementar antikodonli tRNK keladi va shu kodon kodlaydigan aminokislotani olib keladi.',
    'Антикодон узнаёт кодон': 'Antikodon kodonni taniydi',
    'Антикодон тРНК комплементарен кодону иРНК (пары А и У, Г и Ц), поэтому каждая аминокислота встаёт на своё место.':
      'tRNK antikodoni iRNK kodoniga komplementar (A va U, G va C juftlari), shuning uchun har bir aminokislota oʻz joyiga tushadi.',
    'Между аминокислотами образуется пептидная связь. Растущая цепь переходит на аминокислоту новой тРНК, а первая тРНК остаётся пустой.':
      'Aminokislotalar orasida peptid bogʻ hosil boʻladi. Oʻsayotgan zanjir yangi tRNK ning aminokislotasiga oʻtadi, birinchi tRNK esa boʻsh qoladi.',
    'Рибосома сдвигается на кодон': 'Ribosoma bitta kodonga siljiydi',
    'Рибосома перемещается по иРНК на три нуклеотида к 3′-концу. тРНК с цепью оказывается в первом сайте, пустая тРНК уходит, во второй сайт входит новый кодон.':
      'Ribosoma iRNK boʻylab 3′-uchga qarab uchta nukleotidga siljiydi. Zanjirli tRNK birinchi saytga tushadi, boʻsh tRNK chiqib ketadi, ikkinchi saytga yangi kodon kiradi.',
    'Во втором сайте стоп-кодон (5′‑УАА‑3′, 5′‑УАГ‑3′ или 5′‑УГА‑3′). Ни одна тРНК к нему не подходит, поэтому новая аминокислота не присоединяется.':
      'Ikkinchi saytda stop-kodon (5′‑UAA‑3′, 5′‑UAG‑3′ yoki 5′‑UGA‑3′). Unga birorta ham tRNK kelmaydi, shuning uchun yangi aminokislota birikmaydi.',
    'Белок отделяется': 'Oqsil ajraladi',
    'Готовая полипептидная цепь отделяется от последней тРНК, а рибосома распадается на большую и малую субъединицы.':
      'Tayyor polipeptid zanjiri oxirgi tRNK dan ajraladi, ribosoma esa katta va kichik subbirliklarga parchalanadi.',
    'Белок синтезирован': 'Oqsil sintezlandi',
    'Порядок аминокислот в белке задан порядком кодонов иРНК. Измените иРНК в поле внизу и посмотрите, какой белок получится.':
      'Oqsildagi aminokislotalar tartibi iRNK kodonlari tartibi bilan belgilanadi. Pastdagi maydonda iRNK ni oʻzgartiring va qanday oqsil hosil boʻlishini koʻring.',
    'Малая субъединица движется по иРНК от 5′- к 3′-концу и ищет старт-кодон 5′‑АУГ‑3′.':
      'Kichik subbirlik iRNK boʻylab 5′-uchdan 3′-uchga harakatlanadi va 5′‑AUG‑3′ start-kodonini qidiradi.',
    'Нет старт-кодона': 'Start-kodon yoʻq',
    'Старт-кодона нет': 'Start-kodon yoʻq',
    'В этой иРНК нет кодона 5′‑АУГ‑3′. Малая субъединица проходит иРНК до конца, большая так и не присоединяется — белок не образуется.':
      'Bu iRNK da 5′‑AUG‑3′ kodoni yoʻq. Kichik subbirlik iRNK ni oxirigacha bosib oʻtadi, katta subbirlik esa birikmaydi — oqsil hosil boʻlmaydi.',
    'Нет стоп-кодона': 'Stop-kodon yoʻq',
    'Стоп-кодона нет': 'Stop-kodon yoʻq',
    'Рибосома дошла до 3′-конца иРНК, но не встретила стоп-кодон. Синтез не завершился: цепь так и осталась на тРНК.':
      'Ribosoma iRNK ning 3′-uchiga yetib bordi, ammo stop-kodonni uchratmadi. Sintez tugallanmadi: zanjir tRNK da qolib ketdi.',
    'иРНК по антикодонам': 'antikodonlar boʻyicha iRNK',
    'Кодон иРНК комплементарен антикодону тРНК и антипараллелен ему: антикодон записан от 3′ к 5′, кодон от 5′ к 3′. Рибосома уже движется по иРНК, показан только этот участок.':
      'iRNK kodoni tRNK antikodoniga komplementar va antiparallel: antikodon 3′ dan 5′ ga, kodon 5′ dan 3′ ga yoziladi. Ribosoma iRNK boʻylab allaqachon harakatlanmoqda, faqat shu qism koʻrsatilgan.',
    'Антикодоны записаны от 5′ к 3′, как в задаче. Но тРНК встаёт к кодону антипараллельно, поэтому каждый антикодон разворачиваем от 3′ к 5′ — и к нему подбираем кодон.':
      'Antikodonlar masaladagidek 5′ dan 3′ ga yozilgan. Ammo tRNK kodonga antiparallel turadi, shuning uchun har bir antikodonni 3′ dan 5′ ga aylantiramiz — va unga mos kodon tanlaymiz.',
    'Антикодон разворачивается': 'Antikodon buriladi',
    'Фрагмент белка': 'Oqsil fragmenti',
    'По антикодонам тРНК найдены кодоны иРНК, а порядок кодонов задал порядок аминокислот: под каждым кодоном стоит его аминокислота. Дальше рибосома продолжит синтез.':
      'tRNK antikodonlari boʻyicha iRNK kodonlari topildi, kodonlar tartibi esa aminokislotalar tartibini belgiladi: har bir kodon ostida uning aminokislotasi turadi. Keyin ribosoma sintezni davom ettiradi.',
    'Синтез белка на рибосоме': 'Ribosomada oqsil sintezi',
    'Трансляция — синтез белка на рибосоме по матрице иРНК. Рибосома читает иРНК от 5′-конца к 3′-концу, по одному кодону.':
      'Translyatsiya — iRNK matritsasi boʻyicha ribosomada oqsil sintezi. Ribosoma iRNK ni 5′-uchdan 3′-uchga qarab, bitta-bitta kodon boʻylab oʻqiydi.',
    'Подготовка тРНК': 'tRNK tayyorlanishi',
    'Подготовка к трансляции': 'Translyatsiyaga tayyorgarlik',
    'Аминокислоты активируются и присоединяются к своим тРНК. Это делает фермент аминоацил-тРНК-синтетаза с затратой энергии АТФ.':
      'Aminokislotalar faollashadi va oʻz tRNK lariga birikadi. Buni ATF energiyasi sarfi bilan aminoatsil-tRNK-sintetaza fermenti bajaradi.',
    'Присоединить Мет': 'Met ni biriktirish',
    'Метионин на 3′-конце тРНК': 'tRNK ning 3′-uchida metionin',
    'Энергия АТФ потрачена: метионин присоединился к 3′-концу тРНК с антикодоном 3′‑УАЦ‑5′. Одна тРНК — один антикодон и одна определённая аминокислота.':
      'ATF energiyasi sarflandi: metionin 3′‑UAC‑5′ antikodonli tRNK ning 3′-uchiga birikdi. Bitta tRNK — bitta antikodon va bitta muayyan aminokislota.',
    'Посадка на иРНК': 'iRNK ga oʻtirish',
    'Малая субъединица': 'Kichik subbirlik',
    'Найти старт-кодон': 'Start-kodonni topish',
    'Малая субъединица движется по иРНК к 3′-концу и находит старт-кодон 5′‑АУГ‑3′.':
      'Kichik subbirlik iRNK boʻylab 3′-uchga harakatlanadi va 5′‑AUG‑3′ start-kodonini topadi.',
    'Первая тРНК': 'Birinchi tRNK',
    'К старт-кодону подходит первая (инициаторная) тРНК с антикодоном 3′‑УАЦ‑5′. Она несёт метионин (Мет). тРНК антипараллельна иРНК: у иРНК слева 5′-конец, а у тРНК 3′-конец.':
      'Start-kodonga 3′‑UAC‑5′ antikodonli birinchi (initsiator) tRNK yaqinlashadi. U metionin (Met) tashiydi. tRNK iRNK ga antiparallel: iRNK ning chapida 5′-uchi, tRNK da esa 3′-uchi.',
    'Собрать рибосому': 'Ribosomani yigʻish',
    'Большая субъединица': 'Katta subbirlik',
    'Затем присоединяется большая субъединица — рибосома собрана. В рибосоме два сайта: в них помещаются только два кодона.':
      'Soʻngra katta subbirlik birikadi — ribosoma yigʻildi. Ribosomada ikkita sayt bor: ularga faqat ikkita kodon sigʻadi.',
    'Цепь на новую тРНК': 'Zanjirni yangi tRNK ga oʻtkazish',
    'Цепь на новой тРНК': 'Zanjir yangi tRNK da',
    'Сдвиг на кодон': 'Kodonga siljish',
    'Сдвиг на один кодон': 'Bitta kodonga siljish',
    'Отделить белок': 'Oqsilni ajratish',
    'Готовая полипептидная цепь отделяется от последней тРНК.':
      'Tayyor polipeptid zanjiri oxirgi tRNK dan ajraladi.',
    'Распад рибосомы': 'Ribosoma parchalanishi',
    'Рибосома распадается': 'Ribosoma parchalanadi',
    'Рибосома распадается на субъединицы. Порядок кодонов иРНК задал порядок аминокислот в белке.':
      'Ribosoma subbirliklarga parchalanadi. iRNK kodonlarining tartibi oqsildagi aminokislotalar tartibini belgiladi.',
    'кодон иРНК': 'iRNK kodoni',
    '3′-конец иРНК': 'iRNK ning 3′-uchi',
    'аминоацил-тРНК-синтетаза': 'aminoatsil-tRNK-sintetaza',
    'антикодон': 'antikodon',
    'аминокислот': 'aminokislota',
    'аминокислота': 'aminokislota',
    'тРНК антипараллельна иРНК': 'tRNK iRNK ga antiparallel',
    'Стоп-кодона нет — синтез не завершён':
      'Stop-kodon yoʻq — sintez yakunlanmadi',
    'Нет старт-кодона 5′‑АУГ‑3′: белок не синтезирован':
      '5′‑AUG‑3′ start-kodoni yoʻq: oqsil sintezlanmadi',
    'малая субъединица': 'kichik subbirlik',
    'большая субъединица': 'katta subbirlik',
    'старт-кодон': 'start-kodon',
    'полипептидная цепь': 'polipeptid zanjiri',
    'тРНК нет': 'tRNK yoʻq',
    'В РНК нет Т (тимина) — вместо него У.':
      'RNK da T (timin) yoʻq — uning oʻrnida U.',
    'Можно вводить только буквы А, У, Г, Ц.':
      'Faqat A, U, G, C harflarini kiritish mumkin.',
    'В антикодоне три нуклеотида.': 'Antikodonda uchta nukleotid boʻladi.',
    'Тренировка пройдена: белок синтезирован':
      'Mashq yakunlandi: oqsil sintezlandi',
    'тРНК для метионина': 'metionin uchun tRNK',
    'тРНК с метионином': 'metioninli tRNK',
    'Рибосома доходит до стоп-кодона (5′‑УАА‑3′, 5′‑УАГ‑3′ или 5′‑УГА‑3′). Для него нет тРНК, поэтому синтез останавливается.':
      'Ribosoma stop-kodonga (5′‑UAA‑3′, 5′‑UAG‑3′ yoki 5′‑UGA‑3′) yetib keladi. Uning uchun tRNK yoʻq, shuning uchun sintez toʻxtaydi.',
    '<div class="opts" role="group" aria-label="Варианты ответа"></div>':
      '<div class="opts" role="group" aria-label="Javob variantlari"></div>',
    '<div class="tfb"><p class="why"></p><span class="kbd-hint" aria-hidden="true">выбор — <kbd>1</kbd>–<kbd>4</kbd> · дальше — <kbd>Enter</kbd></span>':
      '<div class="tfb"><p class="why"></p><span class="kbd-hint" aria-hidden="true">tanlash — <kbd>1</kbd>–<kbd>4</kbd> · keyingi — <kbd>Enter</kbd></span>',
    '<button class="btn primary tnext" type="button" disabled>Далее →</button></div>':
      '<button class="btn primary tnext" type="button" disabled>Keyingisi →</button></div>'
  };

  var REGEX = [
    // Uppercase nucleotides-only strings & exact 3-letter Cyrillic amino acid codes (case-sensitive!)
    [/^[АУГЦТ]{3,}$/, function (s) { return mol(s); }],
    [/^(?:Фен|Лей|Сер|Тир|Цис|Три|Про|Гис|Глн|Арг|Иле|Мет|Тре|Асн|Лиз|Вал|Ала|Асп|Глу|Гли|Пил)$/, function (s) {
      return aa(s);
    }],
    [/^(?:(?:Фен|Лей|Сер|Тир|Цис|Три|Про|Гис|Глн|Арг|Иле|Мет|Тре|Асн|Лиз|Вал|Ала|Асп|Глу|Гли|Пил|—)\s+){2,}(?:Фен|Лей|Сер|Тир|Цис|Три|Про|Гис|Глн|Арг|Иле|Мет|Тре|Асн|Лиз|Вал|Ала|Асп|Глу|Гли|Пил|—)$/, function (s) {
      return aa(s);
    }],
    [/^Пауза\s+<span class="kbd">пробел<\/span>$/, 'Pauza <span class="kbd">probel</span>'],
    [/^тРНК\s+с\s+(Ала|Фен|Лиз|Гли|Мет|Арг|Про|Сер|Тир|Цис|Три|Гис|Глн|Иле|Тре|Асн|Вал|Асп|Глу|Лей)$/, function (_, x) {
      return aa(x) + ' bilan tRNK';
    }],
    [/^(?:Начинается элонгация\.\s*)?Какая тРНК подойдёт к (?:следующему )?кодону иРНК\s+([35]′[-\u2011][АУГЦТ]{3}[-\u2011][35]′)\?$/, function (full, cod) {
      var prefix = full.indexOf('Начинается элонгация.') === 0 ? 'Elongatsiya boshlanadi. ' : '';
      return prefix + (full.indexOf('следующему') >= 0 ? 'Keyingi ' : '') + mol(cod) + ' iRNK kodoniga qaysi tRNK mos keladi?';
    }],
    [/^тРНК с антикодоном\s+([35]′[-\u2011][АУГЦТ]{3}[-\u2011][35]′)\s+приносит к нему\s+(\S+)$/, function (_, anti, x) {
      return mol(anti) + ' antikodonli tRNK unga ' + aa(x) + ' olib keladi';
    }],
    [/^Рибосома дошла до кодона иРНК\s+([35]′[-\u2011][АУГЦТ]{3}[-\u2011][35]′)\.\s*Что происходит дальше\?$/, function (_, cod) {
      return 'Ribosoma ' + mol(cod) + ' iRNK kodonigacha yetib keldi. Keyin nima sodir boʻladi?';
    }],
    [/^В записи антикодон — от 5′ к 3′:\s*5′[-\u2011]([АУГЦ]+|\{t\})[-\u2011]3′\.\s*Но тРНК встаёт к кодону антипараллельно,\s*поэтому антикодон разворачиваем:\s*3′[-\u2011]([АУГЦ]+|\{a\})[-\u2011]5′\.\s*Ему комплементарен кодон иРНК\s*5′[-\u2011]([АУГЦ]+|\{c\})[-\u2011]3′\.$/, function (_, t, a, c) {
      return 'Yozuvda antikodon — 5′ dan 3′ ga: 5′‑' + mol(t) + '‑3′. Ammo tRNK kodonga antiparallel turadi, shuning uchun antikodonni aylantiramiz: 3′‑' + mol(a) + '‑5′. Unga 5′‑' + mol(c) + '‑3′ iRNK kodoni komplementar.';
    }],
    [/^К следующему кодону подходит тРНК со своей аминокислотой —\s*([^\s.]+)\.\s*Её антикодон\s*3′[-\u2011]([АУГЦ]+|\{anti\})[-\u2011]5′\s*комплементарен кодону иРНК\s*5′[-\u2011]([АУГЦ]+|\{cod\})[-\u2011]3′\.$/, function (_, a, anti, cod) {
      return 'Keyingi kodonga oʻz aminokislotasi — ' + aa(a) + ' bilan tRNK yaqinlashadi. Uning 3′‑' + mol(anti) + '‑5′ antikodoni 5′‑' + mol(cod) + '‑3′ iRNK kodoniga komplementar.';
    }],
    [/^Кодон иРНК\s+5′[-\u2011]([АУГЦ]+|\{cod\})[-\u2011]3′:\s*(.+)$/, function (_, cod, a) {
      return 'iRNK kodoni 5′‑' + mol(cod) + '‑3′: ' + aa(a);
    }],
    [/^Цикл повторяется:\s*к кодону иРНК\s+5′[-\u2011]([АУГЦ]+|\{cod\})[-\u2011]3′\s+во втором сайте подходит тРНК с антикодоном\s+3′[-\u2011]([АУГЦ]+|\{anti\})[-\u2011]5′\.\s*Она несёт\s+([^\s.]+)\.$/, function (_, cod, anti, a) {
      return 'Sikl takrorlanadi: ikkinchi saytdagi 5′‑' + mol(cod) + '‑3′ iRNK kodoniga 3′‑' + mol(anti) + '‑5′ antikodonli tRNK yaqinlashadi. U ' + aa(a) + ' tashiydi.';
    }],
    [/^Между аминокислотами\s+(\S+)\s+и\s+(\S+)\s+образуется пептидная связь\.$/, function (_, p, n) {
      return aa(p) + ' va ' + aa(n) + ' aminokislotalari orasida peptid bogʻ hosil boʻladi.';
    }],
    [/^Цепь\s+(.+?)\s+переходит на тРНК во втором сайте\.\s*Первая тРНК остаётся пустой\.$/, function (_, ch) {
      return aa(ch) + ' zanjiri ikkinchi saytdagi tRNK ga oʻtadi. Birinchi tRNK boʻsh qoladi.';
    }],
    [/^Рибосома сдвигается на один кодон:\s*пустая тРНК уходит,\s*её место занимает следующая тРНК — с дипептидом\s+(.+?)\.\s*Освободившаяся тРНК снова возьмёт такую же аминокислоту\.$/, function (_, ch) {
      return 'Ribosoma bitta kodonga siljiydi: boʻsh tRNK chiqib ketadi, uning oʻrnini ' + aa(ch) + ' dipeptidli keyingi tRNK egallaydi. Boʻshagan tRNK yana shunday aminokislota oladi.';
    }],
    [/^Рибосома сдвигается на один кодон,\s*пустая тРНК уходит\.\s*Во втором сайте теперь\s+(.+?)\.$/, function (_, nxt) {
      return 'Ribosoma bitta kodonga siljiydi, boʻsh tRNK chiqib ketadi. Ikkinchi saytda endi ' + tr(mol(aa(nxt))) + '.';
    }],
    [/^кодон иРНК\s+([АУГЦ]+)$/, function (_, cod) {
      return 'iRNK kodoni ' + mol(cod);
    }],
    [/^(.+?)\s+из\s+(\d+)\s+аминокислот[а-я]*$/, function (_, head, n) {
      return tr(aa(head)) + ' (' + n + ' ta aminokislotadan iborat)';
    }],
    [/^Не длиннее\s+(\d+)\s+нуклеотидов\.$/, function (_, n) {
      return n + ' ta nukleotiddan uzun boʻlmasin.';
    }],
    [/^Антикодон\s+(\d+),\s*от\s*([35]′)\s*к\s*([35]′)$/, function (_, num, l, r) {
      return num + '-antikodon, ' + l + ' dan ' + r + ' ga';
    }],
    [/^Такой тРНК нет:\s*антикодону\s+([35]′)[-\u2011]([АУГЦ]+)[-\u2011]([35]′)\s+соответствует стоп-кодон\s+5′[-\u2011]([АУГЦ]+)[-\u2011]3′\.$/, function (_, l, v, r, c) {
      return 'Bunday tRNK yoʻq: ' + l + '‑' + mol(v) + '‑' + r + ' antikodoniga 5′‑' + mol(c) + '‑3′ stop-kodoni mos keladi.';
    }]
  ];

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
