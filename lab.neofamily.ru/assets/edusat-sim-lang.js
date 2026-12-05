/* ==========================================================================
   EduSAT Academy — Universal Simulation Runtime Translator (RU <-> O'Z)
   Translates static DOM, dynamic JS DOM, SVG <text>, <canvas> labels,
   nested srcdoc iframes (diffusion / osmosis), and preserves Russian 100%.
   Eliminates partial Russo-Uzbek mixing via exact/phrase/chem translators.
   ========================================================================== */
(function () {
  'use strict';

  var LANG_KEY = 'edusat-lang';
  var CYR_RE = /[\u0400-\u04FF]/;
  var SLUG = (typeof window.__EDUSAT_SIM_SLUG === 'string' && window.__EDUSAT_SIM_SLUG) ||
    ((/^\/sim\/([^\/?#]+)/.exec(location.pathname) || [])[1]) || '';

  var RUS_SLUGS = {
    'root-vowels': 1,
    'pre-pri': 1,
    'suffixes': 1,
    'verb-endings': 1,
    'ne-spelling': 1,
    'slitno-razdelno': 1,
    'n-nn': 1,
    'stress': 1,
    'paronyms': 1,
    'word-forms': 1,
    'grammar-errors': 1,
    'commas': 1,
    'introductory-words': 1,
    'parts-of-speech': 1,
    'expressive-means': 1,
    'idioms': 1
  };
  var IS_RUS_TRAINER = !!RUS_SLUGS[SLUG];

  var RUS_WORD_OPT_SLUGS = {
    'root-vowels': 1,
    'pre-pri': 1,
    'suffixes': 1,
    'verb-endings': 1,
    'n-nn': 1,
    'stress': 1,
    'paronyms': 1,
    'word-forms': 1
  };

  var MOL_BIO_SLUGS = {
    'polynucleotide': 1,
    'transcription': 1,
    'translation': 1,
    'replication': 1,
    'protein-synthesis-tasks': 1
  };
  var IS_MOL_BIO = !!MOL_BIO_SLUGS[SLUG];

  function getInitialLang() {
    try {
      var sp = new URLSearchParams(location.search);
      var q = sp.get('lang');
      if (q === 'uz' || q === 'ru') return q;
    } catch (e) {}
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'uz' || saved === 'ru') return saved;
    } catch (e) {}
    return 'ru';
  }

  var currentLang = getInitialLang();
  try {
    document.documentElement.lang = currentLang;
    document.documentElement.setAttribute('data-lang', currentLang);
  } catch (e) {}

  /* --------------------------------------------------------------------------
     1. Exact UI, Button, Heading, Cheat-Sheet, 3D & Domain Dictionary (RU -> O'Z)
     -------------------------------------------------------------------------- */
  var EXACT_UZ = {
    // Brand & Navigation
    'Лаборатория NeoFamily': 'EduSAT Academy',
    'EduSAT Academy': 'EduSAT Academy',
    'В каталог': 'Katalogga',
    'Назад': 'Orqaga',
    'Назад в каталог': 'Katalogga qaytish',
    '← Назад': '← Orqaga',
    '← В каталог': '← Katalogga',
    'Все симуляции': 'Barcha simulyatsiyalar',
    'Все тренажёры': 'Barcha trenajyorlar',
    'Тренажёр': 'Trenajyor',
    'Симулятор': 'Simulyator',
    'Симуляция': 'Simulyatsiya',
    'Анимация': 'Animatsiya',
    'Калькулятор': 'Kalkulyator',
    'Интерактивная симуляция': 'Interaktiv simulyatsiya',
    'Биология': 'Biologiya',
    'Химия': 'Kimyo',
    'Русский язык': 'Rus tili',

    // Common Actions, States & Controls
    'Пояснения': 'Izohlar',
    'Объяснение': 'Tushuntirish',
    'Справка': 'Maʼlumotnoma',
    'справка': 'maʼlumotnoma',
    'Справка: теория и алгоритм': 'Maʼlumotnoma: nazariya va algoritm',
    'Подсказка': 'Yordam',
    'Просмотр': 'Koʻrish',
    'Тренировка': 'Mashq',
    'Режим': 'Rejim',
    'режим': 'rejim',
    'Настройки': 'Sozlamalar',
    'Параметры': 'Parametrlar',
    'Сцена': 'Sahna',
    'сцена': 'sahna',
    'Сцена сброшена.': 'Sahna boshlangʻich holatga qaytarildi.',
    'Проверить': 'Tekshirish',
    'Проверить ответ': 'Javobni tekshirish',
    'Старт': 'Boshlash',
    'старт': 'boshlash',
    'Начало': 'Boshi',
    'Финал': 'Yakun',
    'Запуск': 'Ishga tushirish',
    'Запустить': 'Ishga tushirish',
    '▶ Запустить': '▶ Ishga tushirish',
    'Пауза': 'Pauza',
    'пауза': 'pauza',
    'Пауза (P)': 'Pauza (P)',
    'Продолжить': 'Davom etish',
    'Продолжить (P)': 'Davom etish (P)',
    'Сбросить': 'Tiklash',
    'Сброс': 'Tiklash',
    'Сначала': 'Boshidan',
    '↻ Сначала': '↻ Boshidan',
    'Начать заново': 'Boshidan boshlash',
    'Загрузить снова': 'Qayta yuklash',
    'Подождать': 'Kutish',
    'Дальше': 'Keyingisi',
    'Дальше →': 'Keyingisi →',
    'Дальше ▶': 'Keyingisi ▶',
    'Далее': 'Keyingisi',
    'Далее →': 'Keyingisi →',
    '· дальше —': '· keyingisi —',
    '-канал': '-kanal',
    'Telegram-канал': 'Telegram-kanal',
    'Сайт NeoFamily': 'EduSAT Academy sayti',
    'Следующее задание': 'Keyingi topshiriq',
    'К следующему этапу': 'Keyingi bosqichga',
    'К предыдущему этапу': 'Oldingi bosqichga',
    'Новый раунд': 'Yangi raund',
    'Новый раунд ↻': 'Yangi raund ↻',
    'Результат раунда': 'Raund natijasi',
    'Сбросить прогресс': 'Natijani tozalash',
    'Не знаю': 'Bilmayman',
    'не знаю': 'bilmayman',
    'не знаю —': 'bilmayman —',
    'Ещё раз': 'Yana bir bor',
    '↻ Ещё раз': '↻ Yana bir bor',
    'Пройти ещё раз': 'Qayta yechish',
    'Повторить ошибки': 'Xatolarni takrorlash',
    'Повторить ошибки ↻': 'Xatolarni takrorlash ↻',
    'По шагам': 'Bosqichma-bosqich',
    'по шагам': 'bosqichma-bosqich',
    'Авто': 'Avto',
    'автоматически': 'avtomatik tarzda',
    'Ответом': 'Javob kiritish',
    'Ответ': 'Javob',
    'Итог': 'Natija',
    'итог': 'natija',
    'итоги': 'natijalar',
    'Итог →': 'Natija →',
    'Итоги →': 'Natijalar →',
    'К итогу': 'Natijaga',
    'Итог опыта': 'Tajriba natijasi',
    'Выбор': 'Tanlov',
    'выбор —': 'tanlov —',
    'Пробел': 'Boʻsh joy',
    'пробел': 'boʻsh joy',
    'проверить и дальше —': 'tekshirish va keyingisi —',
    'клавиша': 'tugma',
    'клавишей': 'tugma bilan',
    'кнопки': 'tugmalar',
    'стереть': 'oʻchirish',
    'ввод —': 'kiritish —',
    'скачок': 'sakrash',
    'ход': 'yurish',
    'инфо': 'maʼlumot',
    'подпись': 'yozuv',
    'Подписи': 'Yozuvlar',
    'Верно': 'Toʻgʻri',
    'Неверно': 'Notoʻgʻri',
    'верно': 'toʻgʻri',
    'неверно': 'notoʻgʻri',
    'Правильно!': 'Toʻgʻri!',
    'Ошибка': 'Xato',
    'Ошибок': 'Xatolar',
    'ошибок:': 'xatolar:',
    'были ошибки': 'xatolar boʻlgan',
    'отвечали верно': 'toʻgʻri javob berilgan',
    'ещё не встречалось': 'hali uchramagan',
    'ещё не встречался': 'hali uchramagan',
    'ещё не встречалась': 'hali uchramagan',
    '· условие': '· shart',
    '· после неверного': '· xato javobdan keyin',
    'Без ошибок · с ошибками': 'Xatosiz · xatolar bilan',
    'все утверждения верно': 'barcha mulohazalar toʻgʻri',
    'Тренировка пройдена': 'Mashq yakunlandi',
    'Тренировка завершена': 'Mashq yakunlandi',
    'Без единой ошибки!': 'Birorta ham xatosiz!',
    'Повторите:': 'Takrorlang:',
    'Варианты ответа': 'Javob variantlari',
    'Варианты': 'Variantlar',
    'Клавиатура': 'Klaviatura',
    'клавиатура': 'klaviatura',
    'Выберите вариант. Ошиблись — выберите другой.': 'Variantni tanlang. Xato qilsangiz — boshqasini tanlang.',
    '✓ Верно — смотрите, как это происходит.': '✓ Toʻgʻri — qanday sodir boʻlishini kuzating.',
    'Готово': 'Tayyor',
    'Закрыть': 'Yopish',
    'Закрыть ✕': 'Yopish ✕',
    'Открыть': 'Ochish',
    'Показать': 'Koʻrsatish',
    'Скрыть': 'Yashirish',
    'Подсветить': 'Ajratib koʻrsatish',
    'Скачать': 'Yuklab olish',
    'Да': 'Ha',
    'Нет': 'Yoʻq',
    'да': 'ha',
    'нет': 'yoʻq',
    'Всё': 'Barchasi',
    'Все': 'Barchasi',
    'все': 'barchasi',
    'Вперемешку': 'Aralash',
    'Случайный': 'Tasodifiy',
    'Пример': 'Misol',
    'Примеры': 'Misollar',
    'Вопрос': 'Savol',
    'вопрос': 'savol',
    'Решение': 'Yechim',
    'Уравнения реакции': 'Reaksiya tenglamalari',
    'Уравнения реакций': 'Reaksiya tenglamalari',
    'Уравнение реакции': 'Reaksiya tenglamasi',
    'Уравнения': 'Tenglamalar',
    'Что дано': 'Nima berilgan',
    'Вывод': 'Xulosa',
    'Наблюдение:': 'Kuzatuv:',
    'Определите': 'Aniqlang',
    'Получите': 'Hosil qiling',
    'Меняйте': 'Oʻzgartiring',
    'Приблизить': 'Yaqinlashtirish',
    'Вращайте модель': 'Modelni aylantiring',
    'По камере': 'Kamera boʻyicha',
    'От поверхности': 'Sirtdan',
    'В глубину': 'Chuqurlikka',
    'Глубже': 'Chuqurroq',
    'По взгляду': 'Qarash boʻyicha',
    'Томограмма': 'Tomogramma',
    'Область': 'Soha',
    'Клапан': 'Klapan',
    'Открыт': 'Ochiq',
    'Закрыт': 'Yopiq',
    'Обучение': 'Oʻrganish',
    'Инициация': 'Initsiatsiya',
    'Элонгация': 'Elongatsiya',
    'Терминация': 'Terminatsiya',
    'Выполнено шагов': 'Bajarilgan qadamlar',
    'Текущий шаг': 'Joriy qadam',
    'Тип': 'Tur',
    'Тип задачи': 'Masala turi',
    'Уровень': 'Daraja',
    'Подготовка': 'Tayyorgarlik',
    'Опыт': 'Tajriba',
    'Опыты': 'Tajribalar',
    'опыт': 'tajriba',
    'Таблица': 'Jadval',
    'ФИПИ': 'Rasmiy imtihon bazasi',
    'открытый банк ФИПИ': 'ochiq topshiriqlar banki',
    'сборник Д. Ю. Добротина': 'D. Y. Dobrotin toʻplami',
    'Добротин': 'Dobrotin',
    'реальный ЕГЭ': 'real imtihon',
    'реальный ЕГЭ, собрано EduSAT Academy': 'real imtihon, EduSAT Academy toʻplami',
    'реальный ЕГЭ, собрано И. С. Ермолаевым': 'real imtihon, I. S. Yermolayev toʻplami',
    'ЕГЭ/Ермолаев': 'YDI / Yermolayev',
    'ЕГЭ/EduSAT Academy': 'YDI / EduSAT Academy',
    'Для работы симуляции нужен включённый JavaScript.': 'Simulyatsiya ishlashi uchun JavaScript yoqilgan boʻlishi kerak.',
    'Для работы симулятора нужен включённый JavaScript.': 'Simulyator ishlashi uchun JavaScript yoqilgan boʻlishi kerak.',
    'Прогресс сохраняется в этом браузере и не сбрасывается при обновлении страницы.': 'Natija ushbu brauzerda saqlanadi va sahifa yangilanganda oʻchib ketmaydi.',
    'Задания — из банка заданий EduSAT Academy ·': 'Topshiriqlar — EduSAT Academy topshiriqlar bankidan ·',

    // Units & Numbers
    'об/мин': 'ayl/daq',
    'кДж': 'kJ',
    'моль': 'mol',
    'мин': 'daq',
    'сек': 'son',
    'нм': 'nm',
    'мМ': 'mM',
    'МПа': 'MPa',
    'атм': 'atm',
    'усл. ед.': 'sh.b.',
    'кг': 'kg',
    'мг': 'mg',
    'мл': 'ml',
    'г': 'g',
    'л': 'l',
    'Время, ч': 'Vaqt, soat',
    'одним знаком': 'bitta belgi bilan',
    'знаками': 'belgi bilan',
    'целых': 'butun',
    'десятых': 'oʻndan bir',
    'сотых': 'yuzdan bir',
    'тысячных': 'mingdan bir',
    'Число — целое': 'Son — butun son',
    'знаков после запятой': 'verguldan keyingi xonalar',
    'раз': 'marta',
    'раза': 'marta',

    // 3D Anatomy Sims (eye, heart-contraction, urinary-system, respiratory-system, brain, digestive-system)
    'Глубина среза': 'Kesim chuqurligi',
    'Срез': 'Kesim',
    'Плоскость': 'Tekislik',
    'среза': 'kesim',
    'Без среза': 'Kesimsiz',
    'Зафиксировать срез': 'Kesimni mahkamlash',
    'Зафиксировать': 'Mahkamlash',
    'Фронтальная': 'Frontal',
    'Сагиттальная': 'Sagittal',
    'Поперечная': 'Koʻndalang',
    'Продольный': 'Boʻylama',
    'Поперечный': 'Koʻndalang',
    'По ракурсу': 'Rakurs boʻyicha',
    'Горизонтальная': 'Gorizontal',
    'Оставить ¼': '¼ qismini qoldirish',
    'Целиком': 'Toʻliq',
    'Модель': 'Model',
    'Вся система': 'Butun sistema',
    'Где: лабораторный стол': 'Qayerda: laboratoriya stoli',
    ', правой кнопкой — двигайте': ', oʻng tugma bilan — siljiting',
    ', правой кнопкой — чтобы сдвинуть': ', oʻng tugma bilan — surish uchun',
    'Потяните,': 'Tortib aylantiring,',
    'чтобы повернуть': 'aylantirish uchun',
    'Срез прошёл через весь выбранный отдел': 'Kesim tanlangan butun boʻlim orqali oʻtdi',
    'Строение глаза в 3D': 'Koʻz tuzilishi (3D)',
    'Вращайте глазное яблоко, выбирайте плоскость и глубину среза — рассмотрите оболочки и внутреннее строение глаза.': 'Koʻz soqqasini aylantiring, kesim tekisligi va chuqurligini tanlang — koʻz pardalari va ichki tuzilishini koʻrib chiqing.',
    'Глаз целиком': 'Butun koʻz',
    'Вращайте глаз': 'Koʻzni aylantiring',
    'коснитесь ткани': 'toʻqimaga teging',
    'щёлкните по ткани': 'toʻqima ustiga bosing',
    'Загружается модель глаза…': 'Koʻz modeli yuklanmoqda…',
    'Структура': 'Tuzilma',
    'не выбрана': 'tanlanmagan',
    'Сокращение сердца': 'Yurak qisqarishi',
    'Вращайте сердце и меняйте глубину среза — смотрите, как сокращаются предсердия и желудочки и работают клапаны.': 'Yurakni aylantiring va kesim chuqurligini oʻzgartiring — boʻlmachalar, qorinchalar qisqarishi va klapanlar ishlashini kuzating.',
    'Вращайте сердце': 'Yurakni aylantiring',
    'Сердце целиком': 'Butun yurak',
    'Загружается модель сердца…': 'Yurak modeli yuklanmoqda…',
    'Момент цикла': 'Sikl lahzasi',
    'Систола предсердий': 'Boʻlmachalar sistolasi',
    'Систола желудочков': 'Qorinchalar sistolasi',
    'Общая диастола': 'Umumiy diastola',
    'Не выбран': 'Tanlanmagan',
    'Трёхстворчатый': 'Uch tavaqali',
    'Митральный': 'Mitral (ikki tavaqali)',
    'Лёгочного ствола': 'Oʻpka poyasi klapani',
    'Аортальный': 'Aorta klapani',
    'Мочевыделительная система': 'Ayirish sistemasi',
    'Вращайте модель, приближайте органы и меняйте глубину среза.': 'Modelni aylantiring, organlarni yaqinlashtiring va kesim chuqurligini oʻzgartiring.',
    'Загружается модель…': 'Model yuklanmoqda…',
    'Правая почка': 'Oʻng buyrak',
    'Левая почка': 'Chap buyrak',
    'Пузырь': 'Siydik pufagi',
    'Чашечки и лоханка': 'Kosachalar va jom',
    'Дыхательная система': 'Nafas olish sistemasi',
    'Проследите путь воздуха от носовой полости до лёгких. Поворачивайте модель и исследуйте органы в разрезе.': 'Havoning burun boʻshligʻidan oʻpkagacha boʻlgan yoʻlini kuzating. Modelni aylantiring va organlarni kesmada oʻrganing.',
    'Вид спереди': 'Old koʻrinish',
    'Загружается модель дыхательной системы…': 'Nafas olish sistemasi modeli yuklanmoqda…',
    'Носовая полость': 'Burun boʻshligʻi',
    'Гортань и трахея': 'Hiqildoq va traxeya',
    'Лёгкие и бронхи': 'Oʻpka va bronxlar',
    'Бронхи': 'Bronxlar',
    'Головной мозг в 3D': 'Bosh miya (3D)',
    'Вращайте мозг, выбирайте отделы и меняйте глубину среза — исследуйте его строение снаружи и изнутри.': 'Miyani aylantiring, boʻlimlarni tanlang va kesim chuqurligini oʻzgartiring — uning tashqi va ichki tuzilishini oʻrganing.',
    'Вращайте мозг': 'Miyani aylantiring',
    'Мозг целиком': 'Butun miya',
    'На снимке МРТ серое вещество светлее белого': 'MRT tasvirida kulrang modda oq moddadan yorugʻroq koʻrinadi',
    'Загружается модель мозга…': 'Miya modeli yuklanmoqda…',
    'Отдел': 'Boʻlim',
    'мозга': 'miya',
    'Большие полушария': 'Katta yarimsharlar',
    'Промежуточный мозг': 'Oraliq miya',
    'Средний мозг': 'Oʻrta miya',
    'Мост': 'Koʻprik',
    'Мозжечок': 'Miyacha',
    'Продолговатый мозг': 'Uzunchoq miya',
    'Доли больших полушарий': 'Katta yarimsharlar boʻlaklari',
    'Лобные': 'Peshona',
    'Теменные': 'Tepa',
    'Височные': 'Chakka',
    'Затылочные': 'Ensa',
    'поперёк направления взгляда': 'qarash yoʻnalishiga koʻndalang',
    'параллельно щели между полушариями': 'yarimsharlar orasidagi yoriqqa parallel',
    'отделяет переднюю часть от задней': 'old qismni orqa qismdan ajratadi',
    'отделяет верхнюю часть от нижней': 'yuqori qismni pastki qismdan ajratadi',
    'Пищеварительная система в 3D': 'Ovqat hazm qilish sistemasi (3D)',
    'Вращайте модель, приближайте отдельные органы и исследуйте их строение на срезах в трёх анатомических плоскостях.': 'Modelni aylantiring, alohida organlarni yaqinlashtiring va uchta anatomik tekislikdagi kesimlarda tuzilishini oʻrganing.',
    'Загружается 3D-модель…': '3D-model yuklanmoqda…',
    'Полость рта': 'Ogʻiz boʻshligʻi',
    'Глотка': 'Halqum',
    'Пищевод': 'Qiziloʻngach',
    'Тонкая кишка': 'Ingichka ichak',
    'Толстая кишка': 'Yoʻgʻon ichak',
    'Прямая кишка': 'Toʻgʻri ichak',
    'и анальный канал': 'va anal kanali',
    'Желчный пузырь': 'Oʻt pufagi',
    'Поджелудочная': 'Oshqozon osti',
    'железа': 'bezi',
    'Спереди': 'Oldindan',
    'Сзади': 'Orqadan',

    // Biology: General, Cytology, Microscopy, Methods
    'Биология как наука': 'Biologiya — fan sifatida',
    'Методы биологических исследований': 'Biologik tadqiqot usullari',
    'Признаки живых систем': 'Tiriklik belgilari',
    'Уровни организации живой природы': 'Tirik tabiatning tuzilish darajalari',
    'Уровни организации живого': 'Tiriklikning tuzilish darajalari',
    'Биология - комплексная наука': 'Biologiya — kompleks fan',
    'Разделы биологии': 'Biologiya boʻlimlari',
    'Методы биологии': 'Biologiya metodlari',
    'Разделы': 'Boʻlimlar',
    'Методы': 'Metodlar',
    'Раздел биологии': 'Biologiya boʻlimi',
    'Предмет изучения': 'Oʻrganish predmeti',
    'Признак': 'Belgi',
    'Признаки': 'Belgilar',
    'Уровни': 'Darajalar',
    'Метод': 'Metod',
    'Частнонаучный метод': 'Xususiy ilmiy metod',
    'Частнонаучные методы': 'Xususiy ilmiy metodlar',
    'Применение метода': 'Metodning qoʻllanilishi',
    'Пример применения': 'Qoʻllanish misoli',
    'Применение': 'Qoʻllanilishi',
    'Иллюстрация признака': 'Belgi tasviri',
    'Рост': 'Oʻsish',
    'Размножение': 'Koʻpayish',
    'Шпаргалка: признаки, уровни, разделы и методы': 'Eslatma: belgilar, darajalar, boʻlimlar va metodlar',
    'Все примеры тренажёра': 'Trenajyorning barcha misollari',
    'Задание 1 ЕГЭ: по примеру из таблицы назовите': '1-topshiriq: jadvaldagi misol boʻyicha ayting —',
    'признак живого, уровень, раздел или метод биологии': 'tiriklik belgisi, daraja, boʻlim yoki biologiya metodi',
    'Центрифугирование': 'Sentrifugalash',
    'Разделите органоиды клетки: ядра, митохондрии, лизосомы и рибосомы.': 'Hujayra organoidlarini ajrating: yadro, mitoxondriya, lizosoma va ribosomalar.',
    'Скорость вращения ротора': 'Rotor aylanish tezligi',
    'Хроматография': 'Xromatografiya',
    'Разделите пигменты листа на бумаге и в колонке.': 'Barg pigmentlarini qogʻozda va kolonkada ajrating.',
    'фильтр': 'filtr',
    'Электрофорез': 'Elektroforez',
    'Разделите фрагменты ДНК в геле и узнайте, кто отец ребёнка.': 'DNK fragmentlarini gelda ajrating va bolaning otasi kim ekanligini aniqlang.',
    'от матери': 'onadan',
    'от отца': 'otadan',
    'Метод меченых атомов': 'Nishonlangan atomlar usuli',
    'Проследите путь атома: из какой молекулы кислород фотосинтеза.': 'Atom yoʻlini kuzating: fotosintez kislorodi qaysi molekuladan ajraladi.',
    'Строение клетки: органоиды и включения': 'Hujayra tuzilishi: organoidlar va kiritmalar',
    'Двигайте и приближайте клетку, нажмите на любую её часть — в пояснении появится, что это и зачем.': 'Hujayrani siljiting va yaqinlashtiring, istalgan qismiga bosing — izohda uning nomi va vazifasi chiqadi.',
    'Животная': 'Hayvon hujayrasi',
    'Растительная': 'Oʻsimlik hujayrasi',
    'Грибная': 'Zamburugʻ hujayrasi',
    'Бактериальная': 'Bakteriya hujayrasi',
    'Клетка': 'Hujayra',
    '← Клетка': '← Hujayra',
    'Ядро': 'Yadro',
    'ядро': 'yadro',
    'Цитоплазма': 'Sitoplazma',
    'Мембрана': 'Membrana',
    'Митохондрия': 'Mitoxondriya',
    'митохондрия': 'mitoxondriya',
    'Хлоропласт': 'Xloroplast',
    'хлоропласт': 'xloroplast',
    'Органоид': 'Organoid',
    'органоид': 'organoid',
    'Рибосома': 'Ribosoma',
    'Лизосома': 'Lizosoma',
    'Вакуоль': 'Vakuol',
    'Аппарат Гольджи': 'Golji apparati',
    'аппарат Гольджи': 'Golji apparati',
    'ЭПС': 'EPT',
    'ДНК-полимераза': 'DNK-polimeraza',
    'РНК-полимераза': 'RNK-polimeraza',
    'клеточный центр': 'hujayra markazi',
    'микротрубочка': 'mikronaycha',
    'центриоли': 'sentriolalar',
    'актин': 'aktin',
    'миозин': 'miozin',
    'кинезин': 'kinezin',
    'панель': 'panel',
    'Бактериофаг': 'Bakteriofag',
    'ДНК-вирус': 'DNK-virus',
    'Ретровирус': 'Retrovirus',
    'Вирус': 'Virus',
    'вирус': 'virus',
    'ВИЧ': 'OIV',
    'Бактерия': 'Bakteriya',
    'бактерия': 'bakteriya',
    'Грамположительная': 'Gram-musbat',
    'Грамотрицательная': 'Gram-manfiy',
    'Грам+': 'Gram+',
    'Грам−': 'Gram−',
    'Деление': 'Boʻlinish',
    'Конъюгация': 'Konyugatsiya',
    'Спора': 'Spora',
    'неклеточная форма жизни': 'hujayrasiz hayot shakli',
    'прокариотическая клетка': 'prokariot hujayra',
    'Вирус или бактерия?': 'Virus yoki bakteriya?',
    'Дано название болезни — кто её возбудитель:': 'Kasallik nomi berilgan — uning qoʻzgʻatuvchisi nima:',
    'вирус или бактерия': 'virus yoki bakteriya',
    '? После ответа — возбудитель и его строение.': '? Javobdan soʻng — qoʻzgʻatuvchi va uning tuzilishi.',
    'Все болезни тренажёра': 'Trenajyordagi barcha kasalliklar',
    'Чем вирус отличается от бактерии': 'Virus bakteriyadan nimasi bilan farq qiladi',
    'Кто вызывает болезнь?': 'Kasallikni nima qoʻzgʻatadi?',
    'Болезней в раунде': 'Raunddagi kasalliklar',
    'вирус —': 'virus —',
    '· бактерия —': '· bakteriya —',
    'Облигатный внутриклеточный паразит: признаки живого проявляет только внутри клетки-хозяина. Своих рибосом и обмена веществ нет.': 'Majburiy hujayra ichki paraziti: tiriklik belgilarini faqat xoʻjayin hujayra ichida namoyon qiladi. Oʻz ribosomasi va modda almashinuvi yoʻq.',
    'Оформленного ядра нет: кольцевая ДНК лежит в нуклеоиде. Рибосомы мелкие — 70S, клеточная стенка из муреина.': 'Shakllangan yadro yoʻq: halqasimon DNK nukleoidda joylashgan. Ribosomalari mayda — 70S, hujayra devori mureindan.',
    'Болезни — из конспекта EduSAT Academy «Вирусы. Бактерии», банка заданий ЕГЭ и частые болезни школьного курса ·': 'Kasalliklar — EduSAT Academy «Viruslar. Bakteriyalar» konspekti, topshiriqlar banki va maktab kursidagi asosiy kasalliklardan ·',
    'Жизненный цикл вирусов: бактериофаг, ДНК-вирус, ретровирус': 'Viruslarning hayot sikli: bakteriofag, DNK-virus, retrovirus',
    'Выберите вирус и пройдите его цикл по этапам — от прикрепления до выхода новых вирусов.': 'Virusni tanlang va uning siklini bosqichma-bosqich — birikishdan yangi viruslar chiqishigacha bajaring.',
    'АТФ': 'ATF',
    'АДФ': 'ADF',
    'АМФ': 'AMF',
    'иРНК': 'iRNK',
    'тРНК': 'tRNK',
    'рРНК': 'rRNK',
    'ДНК': 'DNK',
    'РНК': 'RNK',
    'НАД·Н': 'NAD·H',
    'аденозинтрифосфат': 'adenozintrifosfat',
    'заряд': 'zaryad',
    'Автоцикл': 'Avtosikl',
    'Разрядить: гидролиз': 'Sarflash: gidroliz',
    'Зарядить: фосфорилирование': 'Zaryadlash: fosforlanish',
    'Разрядить': 'Sarflash',
    ': гидролиз': ': gidroliz',
    'Зарядить': 'Zaryadlash',
    ': фосфорилирование': ': fosforlanish',
    'АТФ — батарейка клетки: заряди и разряди молекулу': 'ATF — hujayra batareyasi: molekulani zaryadlang va sarflang',
    'Поднесите': 'Yaqinlashtiring',
    'воду': 'suvni',
    'к макроэргической связи, чтобы получить энергию, и верните': 'energiya olish uchun makroergik bogʻga, va qaytaring',
    ', чтобы снова зарядить АТФ.': 'ATF ni qayta zaryadlash uchun.',
    'фосфат': 'fosfat',
    'на атоме': 'atomida',
    'остаток фосфорной кислоты': 'fosfat kislota qoldigʻi',
    'АТФ в клетке: симулятор энергетического обмена': 'Hujayrada ATF: energiya almashinuvi simulyatori',
    'АТФ в клетке': 'Hujayrada ATF',
    ': симулятор энергетического обмена': ': energiya almashinuvi simulyatori',
    'Включайте': 'Yoqing',
    'работу клетки': 'hujayra ishini',
    ', добавляйте': ', qoʻshing',
    'глюкозу': 'glyukozani',
    'и смотрите, как': 'va kuzating, qanday qilib',
    'тратится и заряжается снова.': 'sarflanadi va qayta zaryadlanadi.',
    'с кислородом': 'kislorod bilan',
    'без кислорода': 'kislorodsiz',
    'яд (цианид)': 'zahar (sianid)',
    'Na⁺/K⁺-насос': 'Na⁺/K⁺-nasos',
    'Насос': 'Nasos',
    'Кинезин': 'Kinezin',
    'Свечение': 'Yorishish',
    'Свет': 'Yorugʻlik',
    'Добавить глюкозу': 'Glyukoza qoʻshish',
    '+ глюкоза': '+ glyukoza',
    'Глюкоза': 'Glyukoza',
    'Энергетический обмен': 'Energiya almashinuvi',
    'Проследите путь глюкозы до CO₂ и воды и увидьте, где клетка получает больше всего АТФ.': 'Glyukozaning CO₂ va suvgacha boʻlgan yoʻlini kuzating va hujayra eng koʻp ATF ni qayerda olishini koʻring.',
    'Зачем клетке брожение': 'Hujayraga bijgʻish nega kerak',
    'концентрацию глюкозы': 'glyukoza konsentratsiyasini',
    'интенсивность брожения': 'bijgʻish jadalligini',
    'и смотрите, как меняется': 'va qanday oʻzgarishini kuzating',
    'скорость образования АТФ': 'ATF hosil boʻlish tezligi',
    'Молочнокислое': 'Sut kislotali',
    'Спиртовое': 'Spirtli',
    'Концентрация глюкозы': 'Glyukoza konsentratsiyasi',
    'Интенсивность брожения': 'Bijgʻish jadalligi',
    'Проследите путь от кванта света и воды до глюкозы.': 'Yorugʻlik kvanti va suvdan glyukozagacha boʻlgan yoʻlni kuzating.',
    'Засейте бактерии в пробирки и посмотрите, где они вырастут и при чём здесь кислород.': 'Bakteriyalarni probirkalarga eking va ular qayerda oʻsishini hamda kislorodning bunga qanday aloqasi borligini koʻring.',
    'Вторичная': 'Ikkilamchi',
    'Третичная': 'Uchlamchi',
    'Четвертичная': 'Toʻrtlamchi',
    'Первичная': 'Birlamchi',
    'первичной': 'birlamchi',
    'четвертичной': 'toʻrtlamchi',
    'структуры.': 'tuzilishgacha.',
    'пептидная связь': 'peptid bogʻ',
    'Пептидная связь →': 'Peptid bogʻ →',
    'Сворачивание белка: четыре уровня структуры': 'Oqsilning oʻralishi: tuzilishning toʻrt darajasi',
    'Соедините': 'Bogʻlang',
    'аминокислоты': 'aminokislotalarni',
    'пептидными связями и сверните цепь — от': 'peptid bogʻlar bilan va zanjirni oʻrang —',
    'Крахмал': 'Kraxmal',
    'Гликоген': 'Glikogen',
    'Целлюлоза': 'Sellyuloza',
    'Хитин': 'Xitin',
    'α и β': 'α va β',
    'Замкнуть в кольцо →': 'Halqaga yopish →',
    'Кольцо': 'Halqa',
    'Углеводы: от глюкозы к полисахаридам': 'Uglevodlar: glyukozadan polisaxaridlargacha',
    'Посмотрите, как': 'Kuzating, qanday qilib',
    'замыкается в кольцо и почему из': 'halqaga yopiladi va nega',
    '-глюкозы получаются разные полисахариды.': '-glyukozadan turli polisaxaridlar hosil boʻladi.',

    // Membrane, Diffusion, Osmosis, Cytoskeleton, Endosymbiosis, Phagocytosis, Replication, Transcription, Translation
    'Фосфолипидный бислой: симулятор самосборки мембраны': 'Fosfolipid qoʻsh qavat: membrananing oʻz-oʻzidan yigʻilish simulyatori',
    '— разрушьте его касанием и посмотрите, как он восстановится.': '— uni tegib buzing va qanday tiklanishini kuzating.',
    'бислой': 'qoʻsh qavat',
    'число': 'soni',
    'постоянно': 'doimiy',
    '— вода никуда не исчезает': '— suv hech qayerga yoʻqolmaydi',
    'Проведите пальцем или мышью по мембране, чтобы раздвинуть фосфолипиды': 'Fosfolipidlarni surish uchun membrana boʻylab barmoq yoki sichqoncha bilan yuring',
    'Фосфолипиды в воде': 'Suvdagi fosfolipidlar',
    'Фосфолипиды в воде сами собираются в': 'Suvda fosfolipidlar oʻz-oʻzidan yigʻilib hosil qiladi:',
    'Молекул воды': 'Suv molekulalari',
    'случайный раствор': 'tasodifiy eritma',
    'готовый бислой': 'tayyor qoʻsh qavat',
    'гидрофильная головка': 'gidrofil boshcha',
    'гидрофобные хвосты': 'gidrofob dumchalar',
    'вода': 'suv',
    'хвосты спрятались от воды': 'dumchalar suvdan yashirindi',
    'Хвостов спрятано от воды': 'Suvdan yashiringan dumchalar',
    'фосфолипидов:': 'fosfolipidlar:',
    'двойной слой': 'qoʻsh qavat',
    'Разбросать молекулы': 'Molekulalarni sochish',
    'Свечение спрятанных хвостов': 'Yashiringan dumchalar yorishishi',
    'Текучесть мембраны': 'Membrana oquvchanligi',
    'Текучесть мембраны: температура, холестерин и ненасыщенные жирные кислоты': 'Membrana oquvchanligi: harorat, xolesterin va toʻyinmagan yogʻ kislotalari',
    '— и смотрите, как меняется бислой.': '— va qoʻsh qavat qanday oʻzgarishini kuzating.',
    '— температура фазового перехода: ниже неё бислой в состоянии геля, выше — жидкий. Пунктир — та же мембрана без холестерина.': '— faza oʻtish harorati: undan pastda qoʻsh qavat gel holatida, yuqorida — suyuq. Punktir — xolesterinsiz xuddi shu membrana.',
    'гель (твёрдая)': 'gel (qattiq)',
    'жидкая': 'suyuq',
    'состояние:': 'holati:',
    'Текучесть от температуры': 'Oquvchanlikning haroratga bogʻliqligi',
    'Точка — текущее состояние мембраны. T': 'Nuqta — membrananing joriy holati. T',
    'Бислой в разрезе': 'Qoʻsh qavat kesimi',
    'Холестерин': 'Xolesterin',
    'холестерин': 'xolesterin',
    'доля среди липидов': 'lipidlar orasidagi ulushi',
    'Ненасыщенные ЖК': 'Toʻyinmagan yogʻ kislotalari',
    'ненасыщенные хвосты': 'toʻyinmagan dumchalar',
    'Давление среды': 'Muhit bosimi',
    'давление': 'bosim',
    'поверхность': 'yuzada',
    '0 % — прямые': '0 % — toʻgʻri',
    '100 % — с изгибом': '100 % — egilgan',
    'температуру': 'haroratni',
    '37 °C — тело': '37 °C — tana harorati',
    'Осмос через полупроницаемую мембрану': 'Yarim oʻtkazuvchan membrana orqali osmos',
    'Осмос через полупроницаемую мембрану — симулятор NeoFamily': 'Yarim oʻtkazuvchan membrana orqali osmos — EduSAT Academy',
    'Осмос через полупроницаемую мембрану — симулятор EduSAT Academy': 'Yarim oʻtkazuvchan membrana orqali osmos — EduSAT Academy',
    'Наблюдайте, как вода переходит через мембрану туда, где концентрация растворённых веществ выше.': 'Suv membranadan erigan moddalar konsentratsiyasi yuqori boʻlgan tomonga qanday oʻtishini kuzating.',
    'Растворённых частиц нет. Молекулы воды проходят через мембрану в обе стороны одинаково часто, поэтому уровни не меняются. Добавьте соль с одной стороны.': 'Erigan zarralar yoʻq. Suv molekulalari membranadan har ikki tomonga bir xil tezlikda oʻtadi, shuning uchun sathlar oʻzgarmaydi. Bir tomonga tuz qoʻshing.',
    'Молекул воды слева': 'Chap tomondagi suv molekulalari',
    'Молекул воды справа': 'Oʻng tomondagi suv molekulalari',
    'полупроницаемая мембрана': 'yarim oʻtkazuvchan membrana',
    'вода — проходит': 'suv — oʻtadi',
    'соль — не проходит': 'tuz — oʻtmaydi',
    'Чистая вода с обеих сторон': 'Har ikki tomonda toza suv',
    'Добавить соль слева': 'Chapga tuz qoʻshish',
    'Добавить соль справа': 'Oʻngga tuz qoʻshish',
    'Пассивный транспорт: простая и облегчённая диффузия — симулятор NeoFamily': 'Passiv transport: oddiy va yengillashtirilgan diffuziya — EduSAT Academy',
    'Пассивный транспорт: простая и облегчённая диффузия — симулятор EduSAT Academy': 'Passiv transport: oddiy va yengillashtirilgan diffuziya — EduSAT Academy',
    'Молекулы O₂ проходят прямо через липидный бислой — по градиенту концентрации, без затрат энергии.': 'O₂ molekulalari toʻgʻridan-toʻgʻri lipid qoʻsh qavat orqali — konsentratsiya gradiyenti boʻyicha, energiya sarflamasdan oʻtadi.',
    'Пассивный транспорт через мембрану': 'Membrana orqali passiv transport',
    'Пассивный транспорт': 'Passiv transport',
    'Простая диффузия': 'Oddiy diffuziya',
    'Простая': 'Oddiy',
    'Облегчённая диффузия': 'Yengillashtirilgan diffuziya',
    'Облегчённая': 'Yengillashtirilgan',
    'фосфолипидный бислой': 'fosfolipid qoʻsh qavat',
    'Молекул O₂ слева': 'Chapdagi O₂ molekulalari',
    'Молекул O₂ справа': 'Oʻngdagi O₂ molekulalari',
    'O₂ слева': 'Chapda O₂',
    'O₂ справа': 'Oʻngda O₂',
    'Добавить O₂ слева': 'Chapga O₂ qoʻshish',
    'Добавить O₂ справа': 'Oʻngga O₂ qoʻshish',
    'Закрыть каналы': 'Kanallarni yopish',
    'Открыть каналы': 'Kanallarni ochish',
    'Выраженный градиент концентрации': 'Yaqqol konsentratsiya gradiyenti',
    'Слева молекул O₂ значительно больше.': 'Chap tomonda O₂ molekulalari ancha koʻp.',
    'макс. 700': 'maks. 700',
    'Клетка в растворах: плазмолиз, тургор, гемолиз': 'Eritmalardagi hujayra: plazmoliz, turgor, gemoliz',
    'Добавляйте соль или воду — и смотрите, куда пойдёт вода и что станет с клеткой.': 'Tuz yoki suv qoʻshing — suv qayerga oʻtishini va hujayra bilan nima sodir boʻlishini kuzating.',
    'Увидеть:': 'Koʻrish:',
    'Растительная клетка · лук': 'Oʻsimlik hujayrasi · piyoz',
    'Животная клетка · эритроцит': 'Hayvon hujayrasi · eritrotsit',
    '+ Дистиллированная вода': '+ Distillangan suv',
    'дистиллированная вода': 'distillangan suv',
    '+ Вода': '+ Suv',
    '+ Соль': '+ Tuz',
    '↻ Новый эритроцит': '↻ Yangi eritrotsit',
    'Натрий-калиевый насос: активный транспорт': 'Natriy-kaliy nasosi: faol transport',
    'За': 'Har',
    '1 АТФ': '1 ATF ga',
    'насос выносит из клетки': 'nasos hujayradan chiqaradi',
    'и вносит': 'va kiritadi',
    '— против градиента концентрации.': '— konsentratsiya gradiyentiga qarshi.',
    'потрачено': 'sarflandi',
    'Na⁺ наружу': 'Na⁺ tashqariga',
    'Фосфат': 'Fosfat',
    'K⁺ внутрь': 'K⁺ ichkariga',
    'снаружи клетки': 'hujayra tashqarisida',
    'снаружи': 'tashqarida',
    'внутри клетки': 'hujayra ichida',
    'внутри': 'ichkarida',
    'наружу': 'tashqariga',
    'внутрь': 'ichkariga',
    '+ АТФ': '+ ATF',
    'Шаг 1': '1-qadam',
    'Шаг 2': '2-qadam',
    'Шаг 3': '3-qadam',
    'Присоединить 3 Na⁺ →': '3 ta Na⁺ biriktirish →',
    'Моторные белки: транспорт по микротрубочке': 'Motor oqsillar: mikronaycha boʻylab transport',
    'Нажимайте на моторный белок: каждый шаг —': 'Motor oqsilga bosing: har bir qadam —',
    'пути и': 'yoʻl va',
    'одна молекула АТФ': 'bitta ATF molekulasi',
    'шагов': 'qadam',
    'пройдено': 'bosib oʻtildi',
    '← Динеин': '← Dinein',
    'Кинезин →': 'Kinezin →',
    'Фагоцитоз: как клетка захватывает и переваривает бактерию': 'Fagotsitoz: hujayra bakteriyani qanday qamrab oladi va hazm qiladi',
    'Проводите фагоцитоз': 'Fagotsitozni bajaring',
    '— от прикрепления бактерии до выведения остатков.': '— bakteriyaning birikishidan qoldiqlarning chiqarilishigacha.',
    'Этап фагоцитоза': 'Fagotsitoz bosqichi',
    'клетка готова к захвату': 'hujayra qamrab olishga tayyor',
    'Прикрепить бактерию': 'Bakteriyani biriktirish',
    'Аутолиз': 'Autoliz',
    'мембрана (бислой), фагосома': 'membrana (qoʻsh qavat), fagosoma',
    'бактерия и мономеры': 'bakteriya va monomerlar',
    'первичная лизосома': 'birlamchi lizosoma',
    'гидролазы': 'gidrolazalar',
    'фаголизосома': 'fagolizosoma',
    'остаточное тельце': 'qoldiq tanacha',
    'Бактерий переварено': 'Hazm qilingan bakteriyalar',
    'мономеров усвоено:': 'oʻzlashtirilgan monomerlar:',
    'Клетка и бактерия': 'Hujayra va bakteriya',
    'Цитоскелет: функции трёх видов нитей': 'Sitoskelet: uch xil ipchalarning vazifalari',
    'Выберите вид нитей сверху и нажмите на функцию — рассмотрите, как она устроена вблизи.': 'Yuqoridan ipchalar turini tanlang va vazifasiga bosing — u yaqindan qanday tuzilganini koʻring.',
    'Микротрубочки': 'Mikronaychalar',
    'Промежуточные филаменты': 'Oraliq filamentlar',
    'Микрофиламенты': 'Mikrofilamentlar',
    'Вязкость цитоплазмы': 'Sitoplazma qovushqoqligi',
    '← золь, жидкая': '← zol, suyuq',
    'гель, вязкая →': 'gel, qovushqoq →',
    'Секреторный путь: ЭПС → аппарат Гольджи → мембрана клетки': 'Sekretor yoʻl: EPT → Golji apparati → hujayra membranasi',
    'Проведите белок': 'Oqsilni oʻtkazing',
    ': от рибосомы на ЭПС через аппарат Гольджи — в кровь или в мембрану!': ': EPT dagi ribosomadan Golji apparati orqali — qonga yoki membranaga!',
    'Синтезировать белок': 'Oqsil sintezlash',
    'белок': 'oqsil',
    'гормон': 'gormon',
    'гликопротеин': 'glikoprotein',
    'тренировка': 'mashq',
    'Эндосимбиоз: как появились митохондрии и хлоропласты': 'Endosimbioz: mitoxondriya va xloroplastlar qanday paydo boʻlgan',
    'Проведите клетку по пути симбиоза': 'Hujayrani simbioz yoʻlidan oʻtkazing',
    ': от захвата бактерии до органоида с двумя мембранами!': ': bakteriyani qamrab olishdan qoʻsh membranali organoidgacha!',
    'клетка-хозяин и бактерия': 'xoʻjayin hujayra va bakteriya',
    'Клетка-хозяин и бактерия': 'Xoʻjayin hujayra va bakteriya',
    'Этап эндосимбиоза': 'Endosimbioz bosqichi',
    'мембрана хозяина → наружная': 'xoʻjayin membranasi → tashqi',
    'мембрана бактерии → внутренняя': 'bakteriya membranasi → ichki',
    'кольцевая ДНК': 'halqasimon DNK',
    'гены, ушедшие в ядро': 'yadroga koʻchgan genlar',
    'рибосомы: 80S у эукариота, 70S у прокариота': 'ribosomalar: eukariotda 80S, prokariotda 70S',
    'белок из цитоплазмы': 'sitoplazmadan kelgan oqsil',
    'белок органоида': 'organoid oqsili',
    'Генов перенесено в ядро': 'Yadroga koʻchirilgan genlar',
    'белков доставлено из цитоплазмы:': 'sitoplazmadan keltirilgan oqsillar:',
    'В ядре белки не синтезируются.': 'Yadroda oqsillar sintezlanmaydi.',

    // Enzymes, Replication, Transcription, Translation, Polynucleotide, Chromatin
    'Фермент и субстрат: симулятор работы фермента': 'Ferment va substrat: ferment ishlashi simulyatori',
    'Добавляйте': 'Qoʻshing',
    'и смотрите, как работает фермент.': 'va ferment qanday ishlashini kuzating.',
    'Субстрата в растворе': 'Eritmadagi substrat',
    'продукта:': 'mahsulot:',
    '· ингибитора:': '· ingibitor:',
    'тип фермента': 'ferment turi',
    'активен сам': 'oʻzi faol',
    'нужен кофермент': 'koferment kerak',
    'продукт': 'mahsulot',
    'Реакций проведено': 'Oʻtkazilgan reaksiyalar',
    'молекул фермента:': 'ferment molekulalari:',
    '— не расходуется': '— sarflanmaydi',
    'Фермент в растворе': 'Eritmadagi ferment',
    'Добавить субстрат': 'Substrat qoʻshish',
    'Добавить кофермент': 'Koferment qoʻshish',
    'Добавить ингибитор': 'Ingibitor qoʻshish',
    'От чего зависит скорость работы фермента': 'Ferment ishlash tezligi nimalarga bogʻliq',
    '— и смотрите, как меняется скорость реакции.': '— va reaksiya tezligi qanday oʻzgarishini kuzating.',
    'точка — сейчас, линия — если менять только этот параметр': 'nuqta — hozirgi holat, chiziq — faqat shu parametr oʻzgarsa',
    'Фермент:': 'Ferment:',
    '· желудок': '· oshqozon',
    '· печень': '· jigar',
    '· тонкая кишка': '· ingichka ichak',
    'Пепсин': 'Pepsin',
    'Каталаза': 'Katalaza',
    'Трипсин': 'Tripsin',
    '↻ Новый фермент': '↻ Yangi ferment',
    'Скорость': 'Tezlik',
    'реакции': 'reaksiya',
    'Субстрат': 'Substrat',
    'Фермент': 'Ferment',
    '· кислая': '· kislotali',
    'щелочная ·': 'ishqoriy ·',
    'Репликация ДНК': 'DNK replikatsiyasi',
    ', как в клетке: выберите фермент внизу и нажмите на ДНК.': 'huddi hujayradagidek: pastdan fermentni tanlang va DNK ga bosing.',
    'Применяйте ферменты': 'Fermentlarni qoʻllang',
    'строго по порядку': 'qatʼiy tartibda',
    'Ферменты': 'Fermentlar',
    'Двойная спираль ДНК': 'DNK qoʻsh spirali',
    'Завершить репликацию →': 'Replikatsiyani yakunlash →',
    'Гипотезы': 'Gipotezalar',
    'Консервативно': 'Konservativ',
    'Дисперсно': 'Dispersiv',
    'Полуконсервативно': 'Yarim konservativ',
    'Транскрипция: симулятор синтеза и созревания РНК': 'Transkripsiya: RNK sintezi va yetilishi simulyatori',
    'Синтезируйте РНК': 'RNK sintezlang',
    'в ядре': 'yadroda',
    'строго по порядку: выберите тип РНК, затем участника внизу и нажмите на сцену.': 'qatʼiy tartibda: RNK turini, soʻngra pastdan ishtirokchini tanlang va sahnaga bosing.',
    'выберите участника': 'ishtirokchini tanlang',
    'Какую РНК синтезируем?': 'Qaysi RNK ni sintezlaymiz?',
    'вырезаемые участки': 'qirqib olinadigan qismlar',
    '(в РНК вместо Т)': '(RNK da T oʻrnida)',
    'Ген на ДНК': 'DNK dagi gen',
    'РНК · одна цепь': 'RNK · bitta zanjir',
    'ДНК · две цепи': 'DNK · ikkita zanjir',
    'присоединено': 'biriktirildi',
    'Присоединить': 'Biriktirish',
    'Посадка на иРНК →': 'iRNK ga qoʻnish →',
    'Отправить иРНК в цитоплазму →': 'iRNK ni sitoplazmaga yuborish →',
    'Образование полинуклеотидной цепи': 'Polinukleotid zanjirining hosil boʻlishi',
    'Присоединяйте нуклеотиды к': 'Nukleotidlarni ulang',
    '3′-концу': '3′-uchiga',
    'цепи и смотрите, как образуется': 'zanjirning va qanday hosil boʻlishini kuzating',
    'фосфодиэфирная связь': 'fosfodiefir bogʻ',
    'новая цепь': 'yangi zanjir',
    'Трансляция: симулятор биосинтеза белка': 'Translyatsiya: oqsil biosintezi simulyatori',
    'Запустите': 'Ishga tushiring',
    'трансляцию': 'translyatsiyani',
    'или введите свою': 'yoki oʻzingiznikini kiriting',
    '— и посмотрите, какой белок получится.': '— va qanday oqsil hosil boʻlishini koʻring.',
    'кодон': 'kodon',
    'стоп-кодон': 'stop-kodon',
    'стоп': 'stop',
    'триплет': 'triplet',
    'Спирализация хроматина: от ДНК до хромосомы': 'Xromatin spirallashuvi: DNK dan xromosomaga qadar',
    'Потяните ползунок —': 'Surish tugmasini torting —',
    'ДНК на белках-гистонах': 'giston oqsillaridagi DNK',
    'уложится в нуклеосомы, фибриллу, петли и спираль и станет': 'nukleosomalar, fibrilla, ilmoqlar va spiralga oʻralib aylanadi',
    'хромосомой': 'xromosomaga',
    'Нуклеосомы': 'Nukleosomalar',
    'интерфаза': 'interfaza',
    'метафаза': 'metafaza',
    'сестринские хроматиды': 'qiz xromatidalari',
    'Хромосомы и плоидность': 'Xromosomalar va ploidlik',
    'Где лежат наши 46 хромосом, чем гомологи отличаются от сестринских хроматид и зачем гаметам набор n.': '46 ta xromosomamiz qayerda joylashgan, gomologlar qiz xromatidalaridan nimasi bilan farq qiladi va gametalarga n toʻplam nega kerak.',
    'удвоение ДНК': 'DNK ikkilanishi',
    'Набор зиготы': 'Zigota toʻplami',
    'Задачи линии 27: биосинтез белка': '27-yoʻnalish masalalari: oqsil biosintezi',
    'Решите': 'Yeching',
    'задачи линии 27': '27-yoʻnalish masalalarini',
    'сами, шаг за шагом:': 'oʻzingiz, bosqichma-bosqich:',
    'рамка считывания': 'oʻqish ramkasi',
    ', тРНК, шпильки РНК, вирусы и': ', tRNK, RNK shpilkalari, viruslar va',
    'мутации': 'mutatsiyalar',

    // Cell Division, Embryogenesis, Germ layers, Chromosome-set
    'Деление клетки: митоз и мейоз': 'Hujayra boʻlinishi: mitoz va meyoz',
    'Выберите митоз или мейоз и пройдите деление по фазам — следите за хромосомами и набором n и c.': 'Mitoz yoki meyozni tanlang va boʻlinishni fazalar boʻyicha oʻting — xromosomalar hamda n va c toʻplamini kuzating.',
    'Митоз': 'Mitoz',
    'Мейоз': 'Meyoz',
    'митоз': 'mitoz',
    'мейоз': 'meyoz',
    'Мейоз I': 'Meyoz I',
    'Мейоз II': 'Meyoz II',
    'Профаза': 'Profaza',
    'Метафаза': 'Metafaza',
    'Анафаза': 'Anafaza',
    'Телофаза': 'Telofaza',
    'Профаза I': 'Profaza I',
    'Метафаза I': 'Metafaza I',
    'Анафаза I': 'Anafaza I',
    'Телофаза I': 'Telofaza I',
    'Интеркинез': 'Interkinez',
    'Профаза II': 'Profaza II',
    'Метафаза II': 'Metafaza II',
    'Анафаза II': 'Anafaza II',
    'Телофаза II': 'Telofaza II',
    'G1-период': 'G1-davr',
    'S-период': 'S-davr',
    'G2-период': 'G2-davr',
    'Кроссинговер': 'Krossingover',
    'метафазная пластинка': 'metafaza plastinkasi',
    'нити веретена деления': 'boʻlinish urchugʻi iplari',
    'перетяжка: цитокинез': 'boʻgʻilish: sitokinez',
    'ядерная оболочка распадается': 'yadro qobigʻi parchalanadi',
    'центросомы расходятся': 'sentrosomalar ajraladi',
    'хромосома: 2 хроматиды': 'xromosoma: 2 ta xromatida',
    'сестринские хроматиды расходятся': 'qiz xromatidalari ajraladi',
    'хиазма — перекрест хроматид': 'xiazma — xromatidalar kesishuvi',
    'Хромосомный набор': 'Xromosoma toʻplami',
    'ЕГЭ по биологии:': 'Biologiya boʻyicha YDI:',
    'определите набор хромосом, фазу и тип деления': 'xromosomalar toʻplamini, faza va boʻlinish turini aniqlang',
    'клетки на рисунке.': 'rasmdagi hujayra uchun.',
    'Рисунок': 'Rasm',
    'в наборе: 0 случаев': 'toʻplamda: 0 ta holat',
    'Как определить набор по рисунку': 'Rasm boʻyicha toʻplamni qanday aniqlash mumkin',
    'Цвет хромосом значения не имеет. На рисунках показывают не все хромосомы, а одну-две пары.': 'Xromosomalar rangining ahamiyati yoʻq. Rasmlarda barcha xromosomalar emas, faqat bir-ikki jufti koʻrsatiladi.',
    '1. Плоидность (n)': '1. Ploidlik (n)',
    'Ищем гомологичные хромосомы — одинаковые по размеру и форме:': 'Gomologik xromosomalarni — oʻlchami va shakli bir xillarini qidiramiz:',
    'одинаковых нет — клетка гаплоидная (': 'bir xillari yoʻq — hujayra gaploid (',
    'две одинаковые — диплоидная (': 'ikkitasi bir xil — diploid (',
    'три одинаковые — триплоидная (': 'uchtasi bir xil — triploid (',
    '), четыре — тетраплоидная (': '), toʻrttasi — tetraploid (',
    'Если групп одинаковых хромосом несколько, считаем по любой одной.': 'Agar bir xil xromosomalar guruhi bir nechta boʻlsa, ixtiyoriy bittasi boʻyicha hisoblaymiz.',
    '2. Набор ДНК (c)': '2. DNK toʻplami (c)',
    'Смотрим, из скольких хроматид состоят хромосомы:': 'Xromosomalar nechta xromatidadan tuzilganini koʻramiz:',
    'однохроматидные — молекул ДНК столько же, сколько хромосом:': 'bir xromatidali — DNK molekulalari soni xromosomalar soniga teng:',
    'двухроматидные — на каждую хромосому две молекулы ДНК:': 'ikki xromatidali — har bir xromosomaga ikkita DNK molekulasi toʻgʻri keladi:',
    'однохроматидные': 'bir xromatidali',
    'двухроматидные': 'ikki xromatidali',
    'Набор ДНК не бывает меньше набора хромосом:': 'DNK toʻplami xromosoma toʻplamidan kichik boʻlmaydi:',
    'записей': 'kabi yozuvlar',
    'не существует.': 'mavjud emas.',
    'Числа перед': 'Oldindagi sonlar',
    '— это число наборов, а не число хромосом: 60 хромосом диплоидной клетки записывают как': '— bu xromosomalar soni emas, toʻplamlar soni: diploid hujayraning 60 ta xromosomasi quyidagicha yoziladi:',
    ', а не': ', ammo emas',
    '. Единицу обычно не пишут:': '. Birlik odatda yozilmaydi:',
    '3. Анафаза и телофаза': '3. Anafaza va telofaza',
    'В анафазе клетка ещё одна — считаем хромосомы у обоих полюсов: набор вдвое больше исходного (у клетки 2': 'Anafazada hujayra hali bitta — har ikki qutbdagi xromosomalarni sanaymiz: toʻplam dastlabkisidan ikki barobar katta (2n hujayrada',
    ', у ': ', da ',
    '). В телофазе образуются два ядра — набор указываем для каждого из них.': '). Telofazada ikkita yadro hosil boʻladi — toʻplamni ularning har biri uchun koʻrsatamiz.',
    '4. Тип деления': '4. Boʻlinish turi',
    'мейоз I': 'meyoz I',
    '— гомологи есть, но лежат поодиночке: на экваторе не парами, у каждого полюса и в каждом ядре есть гомологи;': '— gomologlar bor, lekin yakka yotadi: ekvatorda juft emas, har bir qutbda va har bir yadroda gomologlar mavjud;',
    'гомологов нет (в анафазе и телофазе хромосомы однохроматидные) —': 'gomologlar yoʻq (anafaza va telofazada xromosomalar bir xromatidali) —',
    'мейоз II': 'meyoz II',
    'У полиплоидного растения тип деления дают в условии: по рисунку митоз клетки 4': 'Poliploid oʻsimlikda boʻlinish turi shartda beriladi: rasm boʻyicha 4n hujayra mitozini',
    'не отличить от мейоза II клетки 8': '8n hujayraning meyoz II sidan ajratib boʻlmaydi',
    'Все случаи тренажёра': 'Trenajyordagi barcha holatlar',
    'Рисунки — в стиле заданий ЕГЭ ·': 'Rasmlar — imtihon topshiriqlari uslubida ·',
    'От встречи яйцеклетки и сперматозоида до зародыша и плаценты.': 'Tuxum hujayra va spermatozoid uchrashuvidan murtak va yoʻldoshgacha.',
    'матка': 'bachadon',
    'акросома': 'akrosoma',
    'Гаметогенез и оплодотворение': 'Gametogenez va urugʻlanish',
    'Загляните в семенник и яичник, пройдите путь от первичных половых клеток до гамет и их слияния — следите за набором хромосом n и ДНК c.': 'Urugʻdon va tuxumdon ichiga nazar tashlang, birlamchi jinsiy hujayralardan gametalar va ularning qoʻshilishigacha boʻlgan yoʻlni oʻting — xromosoma toʻplami n va DNK c ni kuzating.',
    'Сперматогенез': 'Spermatogenez',
    'Овогенез': 'Ovogenez',
    'Оплодотворение': 'Urugʻlanish',
    'Зародышевые листки: что из чего развивается': 'Murtak varaqlari: qaysi organdan nima rivojlanadi',
    'Из какого листка развивается орган —': 'Organ qaysi murtak varagʻidan rivojlanadi —',
    'эктодермы, энтодермы или мезодермы': 'ektoderma, endoderma yoki mezodermadan',
    '? Перетащите карточку в колонку.': '? Kartochkani ustunga sudrab qoʻying.',
    'Эктодерма': 'Ektoderma',
    'Энтодерма': 'Endoderma',
    'Мезодерма': 'Mezoderma',
    'наружный листок': 'tashqi varaq',
    'внутренний листок': 'ichki varaq',
    'средний листок': 'oʻrta varaq',
    'В раунде': 'Raundda',
    'листок —': 'varaq —',
    'Как определить листок': 'Varaqni qanday aniqlash mumkin',
    'Покровы:': 'Qoplamlar:',
    'Входы в организм:': 'Organizmga kirish yoʻllari:',
    'Вся нервная система': 'Butun nerv sistemasi',
    'Выстилка кишечной трубки:': 'Ichak naychasi qoplamasi:',
    'Железы — выросты кишечной трубки:': 'Bezlar — ichak nayi oʻsiqlari:',
    'Ткани:': 'Toʻqimalar:',
    'Системы органов:': 'Organlar sistemasi:',
    'эпидермис и его производные — волосы, ногти, когти, перья, кожные железы; эмаль зубов, хрусталик.': 'epidermis va uning hosilalari — soch, tirnoq, changal, pat, teri bezlari; tish emali, koʻz gavhari.',
    'эпителий ротовой и носовой полостей, анального отверстия.': 'ogʻiz va burun boʻshliqlari, anal teshigi epiteliysi.',
    'и органы чувств, сетчатка, гипофиз, эпифиз, мозговое вещество надпочечников.': 'va sezgi organlari, toʻr parda, gipofiz, epifiz, buyrak usti bezi magʻiz qismi.',
    'эпителий желудка и кишечника, жёлчного и мочевого пузыря, трахеи, бронхов и альвеол лёгких; жабры, евстахиевы трубы.': 'oshqozon va ichak, oʻt va siydik pufagi, traxeya, bronx va oʻpka alveolalari epiteliysi; jabra va Yevstaxiy naylari.',
    'печень, поджелудочная, щитовидная и паращитовидные железы, тимус.': 'jigar, oshqozon osti bezi, qalqonsimon va qalqonoldi bezlari, ayrisimon bez (timus).',
    'все мышечные и соединительные — кровь, лимфа, костная, хрящевая, жировая.': 'barcha mushak va biriktiruvchi toʻqimalar — qon, limfa, suyak, togʻay, yogʻ toʻqimasi.',
    'скелет и мышцы, почки и мочеточники, половая (матка, яичники, семенники), сердце и сосуды, лимфатическая.': 'skelet va mushaklar, buyrak va siydik yoʻllari, jinsiy (bachadon, tuxumdon, urugʻdon), yurak va qon tomirlari, limfa sistemasi.',
    'Кора надпочечников, склера, сосудистая оболочка глаза, дерма кожи.': 'Buyrak usti bezi poʻstlogʻi, sklera, koʻzning tomirli pardasi, teri dermasi.',
    'Ловушки.': 'Chalgʻituvchi holatlar.',
    'В этих органах части развиваются из разных листков:': 'Bu organlarning qismlari turli murtak varaqlaridan rivojlanadi:',
    'Кожа:': 'Teri:',
    'эпидермис развивается из эктодермы, дерма из мезодермы.': 'epidermis ektodermadan, derma mezodermadan rivojlanadi.',
    'Надпочечники:': 'Buyrak usti bezlari:',
    'мозговое вещество развивается из эктодермы, кора из мезодермы.': 'magʻiz qismi ektodermadan, poʻstloq qismi mezodermadan rivojlanadi.',
    'Пищеварительный тракт:': 'Hazm qilish trakti:',
    'эпителий ротовой полости и анального отверстия развивается из эктодермы, эпителий желудка и кишечника из энтодермы.': 'ogʻiz boʻshligʻi va anal teshigi epiteliysi ektodermadan, oshqozon va ichak epiteliysi endodermadan rivojlanadi.',
    'Желудок, кишечник, бронхи:': 'Oshqozon, ichak, bronxlar:',
    'эпителий развивается из энтодермы, мышечная ткань стенки из мезодермы.': 'epiteliysi endodermadan, devorining mushak toʻqimasi mezodermadan rivojlanadi.',
    'Все органы и ткани тренажёра': 'Trenajyordagi barcha organ va toʻqimalar',
    'Органы и ткани — из конспекта EduSAT Academy и заданий ЕГЭ ·': 'Organ va toʻqimalar — EduSAT Academy konspekti va imtihon topshiriqlaridan ·',

    // Genetics, Pedigree, Mendel, Morgan, Hardy-Weinberg, Evolution, Zoology, Experiments
    'Законы Менделя': 'Mendel qonunlari',
    'Скрестите горох и проследите путь аллелей через гаметы — три закона Менделя по шагам.': 'Noʻxatni chatishtiring va allellarning gametalar orqali oʻtishini kuzating — Mendelning uchta qonuni bosqichma-bosqich.',
    '1-й закон': '1-qonun',
    '· единообразие': '· bir xillik',
    '2-й закон': '2-qonun',
    '· расщепление': '· ajralish',
    '3-й закон': '3-qonun',
    '· независимое наследование': '· mustaqil irsiylanish',
    'Решётка Пеннета': 'Pennet katagi',
    'Закон Моргана': 'Morgan qonuni',
    'Скрестите дрозофил: гены одной хромосомы наследуются вместе, а кроссинговер нарушает сцепление.': 'Drozofilalarni chatishtiring: bitta xromosomadagi genlar birga irsiylanadi, krossingover esa birikishni buzadi.',
    'Сцепление': 'Birikish',
    '· полное': '· toʻliq',
    '· неполное сцепление': '· chala birikish',
    'Карта генов': 'Genlar xaritasi',
    '· расстояние': '· masofa',
    'Расстояние': 'Masofa',
    '17 М': '17 M',
    'Закон Харди–Вайнберга: калькулятор': 'Xardi–Vaynberg qonuni: kalkulyator',
    'Введите известные данные и получите': 'Maʼlum boʻlgan qiymatlarni kiriting va oling:',
    'и состав популяции — в том числе после': 'hamda populyatsiya tarkibini — shu jumladan',
    'гибели': 'nobud boʻlish',
    'притока': 'kelib qoʻshilish',
    'особей.': 'individlardan keyin.',
    'особей': 'individlar',
    'доля': 'ulush',
    'Частота аллеля A — p': 'A allel chastotasi — p',
    'Частота аллеля a — q': 'a allel chastotasi — q',
    'введите условие': 'shartni kiriting',
    'Условие': 'Shart',
    'Общая численность': 'Umumiy son',
    'Доминирование': 'Dominantlik',
    'полное': 'toʻliq',
    'неполное': 'chala',
    'Что известно': 'Nima maʼlum',
    'Гибель и приток': 'Nobud boʻlish va oqim',
    'гибель, %': 'nobud boʻlish, %',
    'приток, %': 'oqim, %',
    'дом. фенотип': 'dom. fenotip',
    'как считается': 'qanday hisoblanadi',
    'AA + Aa: гибнет одинаковая доля AA и Aa; приток делится между ними в текущем соотношении.': 'AA + Aa: AA va Aa ning bir xil ulushi nobud boʻladi; kelib qoʻshilish ular oʻrtasida joriy nisbatda taqsimlanadi.',
    'Исходная популяция': 'Boshlangʻich populyatsiya',
    'После гибели и притока': 'Nobud boʻlish va oqimdan keyin',
    'Родословные': 'Shajara (nasl-nasab)',
    'Задачи линии 4 ЕГЭ: найди семью, по которой виден': '4-yoʻnalish masalalari: shajara boʻyicha',
    'тип наследования': 'irsiylanish turi',
    ', выбери': 'koʻrinadigan oilani toping,',
    'схему скрещивания': 'chatishtirish sxemasini',
    'и ответь на вопрос задания.': 'tanlang va topshiriq savoliga javob bering.',
    'Заданий в раунде': 'Raunddagi topshiriqlar',
    'Задания — линия 4 ЕГЭ по биологии из банка EduSAT Academy (ФИПИ и EduSAT Academy) ·': 'Topshiriqlar — biologiya boʻyicha 4-yoʻnalish EduSAT Academy bankidan ·',
    'Как решать задачи с родословной': 'Shajara masalalarini qanday yechish kerak',
    'мужчина': 'erkak',
    'женщина': 'ayol',
    'признак проявился': 'belgi namoyon boʻlgan',
    'признак не проявился': 'belgi namoyon boʻlmagan',
    'брак': 'nikoh',
    'I, II, III — поколения': 'I, II, III — avlodlar',
    'У родителей без признака родился ребёнок с признаком.': 'Belgisi boʻlmagan ota-onadan belgili farzand tugʻildi.',
    'Тогда родители — гетерозиготы (Aa), ребёнок — aa.': 'Demak ota-ona — geterozigota (Aa), bola esa — aa.',
    'Признак может «пропускать» поколения.': 'Belgi avlodlarni «sakrab» oʻtishi mumkin.',
    'У двух родителей с признаком (Aa) родился ребёнок без признака (aa).': 'Belgisi bor ikki ota-onadan (Aa) belgisiz bola (aa) tugʻildi.',
    'Признак есть в каждом поколении.': 'Belgi har bir avlodda uchraydi.',
    'У ребёнка с признаком хотя бы один родитель с признаком.': 'Belgili bolaning kamida bitta ota-onasi belgili boʻladi.',
    'Тип наследования.': 'Irsiylanish turi.',
    'Найди семью, где у родителей одинаковый фенотип, а среди детей есть ребёнок с другим фенотипом (расщепление).': 'Ota-onasi bir xil fenotipga ega boʻlib, bolalari orasida boshqa fenotipli bola (ajralish) boʻlgan oilani toping.',
    'Генотипы.': 'Genotiplar.',
    'Рецессивный фенотип — всегда aa. Доминантный — Aa, если у человека есть ребёнок или родитель aa; иначе A_.': 'Retsessiv fenotip — har doim aa. Dominant — agar kishining aa farzandi yoki ota-onasi boʻlsa Aa; aks holda A_.',
    'Схема скрещивания.': 'Chatishtirish sxemasi.',
    'Запиши генотипы родителей из вопроса, их гаметы и потомков F₁.': 'Savoldagi ota-onaning genotiplarini, ularning gametalarini va F₁ avlodlarini yozing.',
    'Признак во всех заданиях аутосомный: ген лежит в неполовой хромосоме, признак одинаково часто встречается у мужчин и женщин.': 'Barcha topshiriqlarda belgi autosomali: gen jinsiy boʻlmagan xromosomada joylashgan, erkaklar va ayollarda bir xil chastotada uchraydi.',
    'Гомологичные и аналогичные органы': 'Gomologik va analogik organlar',
    'Пара органов растений или животных —': 'Oʻsimlik yoki hayvon organlari jufti —',
    'гомологичные или аналогичные': 'gomologikmi yoki analogik',
    '? Решает происхождение, а не функция.': '? Vazifa emas, kelib chiqish hal qiladi.',
    'Пара': 'Juftlik',
    'в наборе: 0 пар': 'toʻplamda: 0 ta juftlik',
    'гомологичные —': 'gomologik —',
    '· аналогичные —': '· analogik —',
    'Чем гомологичные органы отличаются от аналогичных': 'Gomologik organlar analogik organlardan nimasi bilan farq qiladi',
    'Гомологичные органы': 'Gomologik organlar',
    'одно происхождение, функции любые': 'kelib chiqishi bir, vazifalari har xil boʻlishi mumkin',
    '— видоизменения одних и тех же органов с разными или одинаковыми функциями: колючка кактуса и ловчий лист росянки — листья.': '— turli yoki bir xil vazifali aynan bir xil organlarning shakl oʻzgarishi: kaktus tikani va rasanka tutuvchi bargi — barglardir.',
    '— одни и те же органы (структуры) животных одного типа, имеющие одинаковые или разные функции: крыло птицы и ласт кита — передние конечности хордовых.': '— bir tipdagi hayvonlarning bir xil yoki har xil vazifali aynan bir xil organlari (tuzilmalari): qush qanoti va kit suzgichi — xordalilarning oldingi oyoqlari.',
    'Аналогичные органы': 'Analogik organlar',
    'разное происхождение, функция одна': 'kelib chiqishi har xil, vazifasi bir',
    '— видоизменения разных органов, но с одинаковой функцией и внешним сходством: клубень картофеля — побег, клубень георгина — корень.': '— vazifasi va tashqi koʻrinishi oʻxshash boʻlgan turli organlarning shakl oʻzgarishi: kartoshka tugunagi — novda, georgin tugunagi — ildiz.',
    '— органы (структуры) животных разных типов, имеющие одинаковую функцию: крылья птицы (хордовые) и бабочки (членистоногие).': '— bir xil vazifali turli tipdagi hayvonlarning organlari (tuzilmalari): qush qanoti (xordalilar) va kapalak qanoti (boʻgʻimoyoqlilar).',
    'Гомологичные органы — результат дивергенции, аналогичные — конвергенции.': 'Gomologik organlar — divergensiya, analogik organlar — konvergensiya natijasidir.',
    'Все пары тренажёра': 'Trenajyordagi barcha juftliklar',
    'Пары — из конспекта EduSAT Academy ·': 'Juftliklar — EduSAT Academy konspektidan ·',
    'Хордовые': 'Xordalilar',
    'Членистоногие': 'Boʻgʻimoyoqlilar',
    'Мышечное сокращение: от мышцы до саркомера': 'Mushak qisqarishi: mushakdan sarkomergacha',
    'Спуститесь от мышцы руки до молекул и посмотрите, как Ca²⁺ и АТФ заставляют нити скользить.': 'Qoʻl mushagidan molekulalargacha tushing va Ca²⁺ hamda ATF iplarni qanday sirpantirishini kuzating.',
    'что происходит дальше': 'keyin nima sodir boʻladi',
    ', и посмотрите, как это происходит. Ошиблись — выберите другой вариант.': ', va buning qanday sodir boʻlishini kuzating. Xato qilsangiz — boshqa variantni tanlang.',
    'мышцы': 'mushaklar',
    'Полное и неполное превращение': 'Toʻliq va chala rivojlanish',
    'Отряд насекомых или его представитель — какое у них развитие:': 'Hasharotlar turkumi yoki uning vakili — ularda rivojlanish qanday:',
    'полное или неполное превращение': 'toʻliq yoki chala rivojlanish',
    '? Решает, есть ли стадия куколки.': '? Gʻumbak davri bor-yoʻqligi hal qiladi.',
    'Насекомые': 'Hasharotlar',
    'Отряды': 'Turkumlar',
    'полное —': 'toʻliq —',
    '· неполное —': '· chala —',
    'Чем полное превращение отличается от неполного': 'Toʻliq rivojlanish chala rivojlanishdan nimasi bilan farq qiladi',
    'Полное превращение': 'Toʻliq rivojlanish',
    'есть стадия куколки': 'gʻumbak davri mavjud',
    'куколка': 'gʻumbak',
    'Личинка не похожа на взрослое насекомое (гусеница и бабочка), в куколке её тело перестраивается.': 'Lichinka yetuk hasharotga oʻxshamaydi (qurt va kapalak), gʻumbakda uning tanasi qayta quriladi.',
    'Неполное превращение': 'Chala rivojlanish',
    'куколки нет': 'gʻumbak davri yoʻq',
    'Личинка похожа на взрослое насекомое, отличается размерами и недоразвитием некоторых органов; растёт, линяет и становится взрослой.': 'Lichinka yetuk hasharotga oʻxshaydi, oʻlchamlari va ayrim organlarining toʻliq rivojlanmaganligi bilan farqlanadi; oʻsadi, tullaydi va yetuk hasharotga aylanadi.',
    'Все насекомые тренажёра': 'Trenajyordagi barcha hasharotlar',
    'Насекомые — из конспекта EduSAT Academy и банка заданий ЕГЭ ·': 'Hasharotlar — EduSAT Academy konspekti va topshiriqlar bankidan ·',
    'яйцо': 'tuxum',
    'личинка': 'lichinka',
    'взрослое насекомое': 'yetuk hasharot',
    'взрослое насекомое (имаго)': 'yetuk hasharot (imago)',
    'листок': 'varaq',
    'лист': 'barg',
    'побег': 'novda',

    // Data Analysis & Experiment
    'Что следует из графика': 'Grafikdan nima kelib chiqadi',
    'Задание 21 ЕГЭ: следует ли утверждение из данных?': '21-topshiriq: mulohaza maʼlumotlardan kelib chiqadimi?',
    'Верное, но не отражённое в графике, — не выбираем.': 'Toʻgʻri boʻlsa-da, grafikda aks etmaganini — tanlamaymiz.',
    'Графики и диаграммы': 'Grafiklar va diagrammalar',
    'Таблицы': 'Jadvallar',
    'Заданий:': 'Topshiriqlar:',
    'Утверждения': 'Mulohazalar',
    'Следует': 'Kelib chiqadi',
    'Не следует': 'Kelib chiqmaydi',
    'следует —': 'kelib chiqadi —',
    '· не следует —': '· kelib chiqmaydi —',
    'Как решать задание 21': '21-topshiriqni qanday yechish kerak',
    'В задании просят выбрать утверждения, которые': 'Topshiriqda quyidagi mulohazalarni tanlash soʻraladi:',
    'можно сформулировать на основании анализа данных': 'maʼlumotlar tahlili asosida shakllantirish mumkin boʻlgan',
    '. Значит, выбираем только то, что проверяется по самому графику, диаграмме или таблице и по условию задания.': '. Demak, faqat grafik, diagramma yoki jadval hamda topshiriq sharti boʻyicha tekshiriladiganlarini tanlaymiz.',
    'Верных утверждений всегда два из пяти': 'Toʻgʻri mulohazalar doimo beshtadan ikkita boʻladi',
    'В реальном ЕГЭ в ответе задания 21 всегда две цифры. Поэтому в спорных случаях помогает': 'Real imtihonda 21-topshiriq javobida doimo ikkita raqam boʻladi. Shuning uchun bahsli hollarda yordam beradi:',
    'метод исключения': 'istisno qilish usuli',
    'Следует из данных — выбираем': 'Maʼlumotlardan kelib chiqadi — tanlaymiz',
    'Это видно по осям, столбцам или строкам: значения, рост и спад, «больше — меньше», «во сколько раз».': 'Bu oʻqlar, ustunlar yoki qatorlardan koʻrinadi: qiymatlar, oʻsish va pasayish, «koʻp — kam», «necha marta».',
    'Противоречит данным — нет': 'Maʼlumotlarga zid — yoʻq',
    'По данным выходит иначе: «всегда», «у всех», «равномерно», а на графике не так.': 'Maʼlumotlarga koʻra boshqacha chiqadi: «har doim», «barchasida», «tekis», grafikda esa unday emas.',
    'Нет в данных — нет': 'Maʼlumotlarda yoʻq — yoʻq',
    'Причины и механизмы («из-за…», «вызывает…»), то, чего не измеряли (доля — не число, плотность — не объём), то, что за краем графика, другие организмы и условия.': 'Sabab va mexanizmlar («tufayli…», «keltirib chiqaradi…»), oʻlchanmagan narsalar (ulush — son emas, zichlik — hajm emas), grafik chegarasidan tashqaridagi maʼlumotlar, boshqa organizm va sharoitlar.',
    'Верно, но не из данных — нет': 'Toʻgʻri, lekin maʼlumotlardan emas — yoʻq',
    'Главная ловушка: правда из учебника, которой нет на графике. Пепсин и правда работает в желудке, но график «активность — pH» об этом молчит.': 'Asosiy tuzoq: darslikdagi grafikda yoʻq haqiqat. Pepsin haqiqatan ham oshqozonda ishlaydi, lekin «faollik — pH» grafigi bu haqda hech narsa demaydi.',
    'Порядок: название и оси — что измеряли и в чём; в утверждении — какая величина и при каких условиях; сверить с данными. «Так бывает в жизни» — не довод.': 'Tartib: sarlavha va oʻqlar — nima va nimada oʻlchangan; mulohazada — qaysi kattalik va qanday sharoitlarda; maʼlumotlar bilan solishtirish. «Hayotda shunday boʻladi» — dalil emas.',
    'Все задания тренажёра': 'Trenajyorning barcha topshiriqlari',
    'Переменные в эксперименте': 'Eksperimentdagi oʻzgaruvchilar',
    'ЕГЭ по биологии, задание 22:': 'Biologiya, 22-topshiriq:',
    'переменные и отрицательный контроль': 'oʻzgaruvchilar va salbiy nazorat',
    'в реальных экспериментах.': 'real eksperimentlarda.',
    'Все эксперименты тренажёра': 'Trenajyorning barcha eksperimentlari',
    'Эксперименты — из банка заданий EduSAT Academy, графики перерисованы ·': 'Eksperimentlar — EduSAT Academy topshiriqlar bankidan, grafiklar qayta chizilgan ·',
    'Как поставить эксперимент': 'Eksperimentni qanday qoʻyish kerak',
    'Проведите пять опытов сами: найдите переменные, поставьте контроль и проверьте нулевую гипотезу.': 'Beshta tajribani oʻzingiz oʻtkazing: oʻzgaruvchilarni toping, nazorat qoʻying va nol gipotezani tekshiring.',
    'Эксперимент': 'Eksperiment',
    'большая': 'katta',
    'малая': 'kichik',

    // Chemistry UI, Atom, Classes, Bonds, Oxidation, Balancing, Organic, Electrolysis, Redox, Calculations
    'ЕГЭ по химии:': 'Kimyo boʻyicha YDI:',
    'Неорганика': 'Noorganik kimyo',
    'Органика': 'Organik kimyo',
    'Написать': 'Yozish',
    'наберите формулу': 'formulani kiriting',
    'Орбитали': 'Orbitallar',
    'Ионы': 'Ionlar',
    'Формулы': 'Formulalar',
    'Названия': 'Nomlar',
    'ОВР': 'OQR',
    'Связи': 'Bogʻlar',
    'Окисление': 'Oksidlanish',
    'Восстановление': 'Qaytarilish',
    'Разложение': 'Parchalanish',
    'Смешивание': 'Aralashtirish',
    'Смешивание растворов': 'Eritmalarni aralashtirish',
    'Приготовление раствора': 'Eritma tayyorlash',
    'Разбавление': 'Suyultirish',
    'Упаривание': 'Bugʻlatish',
    'Концентрирование': 'Konsentrlash',
    'Электролиз': 'Elektroliz',
    'медный купорос': 'mis kuporosi',
    'Насыпать медный купорос →': 'Mis kuporosi solish →',
    'Раствор': 'Eritma',
    'раствор': 'eritma',
    'р-р': 'eritma',
    'фильтрат': 'filtrat',
    'сухой остаток': 'quruq qoldiq',
    'получен раствор': 'eritma hosil boʻldi',
    'шпатель': 'shpatel',
    'стакан': 'stakan',
    'пробирка': 'probirka',
    'кристалл': 'kristall',
    'штатив': 'shtativ',
    '≈ 1/5 объёма': '≈ hajmning 1/5 qismi',
    'устье пробирки': 'probirka ogʻzi',
    'дно пробирки': 'probirka tubi',
    'Таблица веществ': 'Moddalar jadvali',
    'Таблица Менделеева': 'Mendeleyev jadvali',
    'Таблица растворимости': 'Eruvchanlik jadvali',
    'Растворимость': 'Eruvchanlik',
    'Какие реакции': 'Qaysi reaksiyalar',
    'Какие вещества': 'Qaysi moddalar',
    'Примеси': 'Qoʻshimchalar',
    'примеси': 'qoʻshimchalar',
    'Выход продукта': 'Mahsulot unumi',
    'выход': 'unum',
    'Примеси и выход': 'Qoʻshimchalar va unum',
    'Количество теплоты': 'Issiqlik miqdori',
    'Масса или объём вещества': 'Moddaning massasi yoki hajmi',
    'Добавление воды и вещества': 'Suv va modda qoʻshish',
    'Удаление воды и добавление вещества': 'Suvni bugʻlatish va modda qoʻshish',
    'Исходные вещества': 'Boshlangʻich moddalar',
    'Продукты реакции': 'Reaksiya mahsulotlari',
    'Исходные вещества и продукты': 'Boshlangʻich moddalar va mahsulotlar',
    'недостаток': 'kam miqdorda',
    'избыток': 'ortiqcha',
    'Избыток и недостаток': 'Ortiqcha va kam miqdor',
    'осадок': 'choʻkma',
    'бесцветный газ': 'rangsiz gaz',
    'бурый осадок': 'qoʻngʻir choʻkma',
    'газ с резким запахом': 'oʻtkir hidli gaz',
    'выделяется бесцветный газ': 'rangsiz gaz ajraladi',
    'выделяется газ с резким запахом': 'oʻtkir hidli gaz ajraladi',
    'газ': 'gaz',
    'сплав': 'qotishma',
    'сплавл.': 'suyuqlant.',
    'смесь': 'aralashma',
    'вещество': 'modda',
    'в-во': 'modda',
    'в-ва': 'modda',
    'металл': 'metall',
    'формула': 'formula',
    'Атомные соотношения': 'Atom nisbatlari',
    'Массовые соотношения': 'Massa nisbatlari',
    'Кристаллогидраты': 'Kristallogidratlar',
    'Молярная концентрация': 'Molyar konsentratsiya',
    'Тепловой эффект реакции': 'Reaksiyaning issiqlik effekti',
    'Протоны и электроны': 'Protonlar va elektronlar',
    'Пластинки': 'Plastinkalar',
    'Порции': 'Porsiyalar',
    'Технический образец': 'Texnik namuna',
    'Пропорция по уравнению': 'Tenglama boʻyicha proporsiya',
    'Расчёт по уравнению': 'Tenglama boʻyicha hisoblash',
    'Выпадение осадка безводной соли': 'Suvsiz tuz choʻkmaga tushishi',
    'Ещё один сосуд': 'Yana bir idish',
    'Алгоритм:': 'Algoritm:',
    'Алгоритм решения': 'Yechish algoritmi',
    'Примеси и выход продукта': 'Qoʻshimchalar va mahsulot unumi',
    'Задание 28 ЕГЭ по химии:': 'Kimyo, 28-topshiriq:',
    'расчёты по уравнению реакции': 'reaksiya tenglamasi boʻyicha hisoblar',
    '— технический образец с примесями, выход продукта.': '— qoʻshimchali texnik namuna, mahsulot unumi.',
    'Массовая доля вещества в растворе': 'Eritmadagi moddaning massa ulushi',
    'Задание 26 ЕГЭ по химии:': 'Kimyo, 26-topshiriq:',
    'рассчитайте массовую долю вещества в растворе': 'eritmadagi moddaning massa ulushini hisoblang',
    '— разбавление, упаривание, смешивание растворов и добавление вещества.': '— suyultirish, bugʻlatish, eritmalarni aralashtirish va modda qoʻshish.',
    'Задание 27 ЕГЭ по химии:': 'Kimyo, 27-topshiriq:',
    'расчёты по термохимическому уравнению': 'termokimyoviy tenglama boʻyicha hisoblar',
    '— тепловой эффект, количество теплоты, масса и объём вещества.': '— issiqlik effekti, issiqlik miqdori, modda massasi va hajmi.',
    'Расчётная задача': 'Hisoblash masalasi',
    'Задание 34 ЕГЭ по химии:': 'Kimyo, 34-topshiriq:',
    'комбинированная расчётная задача': 'aralash hisoblash masalasi',
    '— смеси и растворы, избыток и недостаток, массовая доля в конечном растворе.': '— aralashmalar va eritmalar, ortiqcha va kam miqdor, yakuniy eritmadagi massa ulushi.',
    'Задачи: банк заданий EduSAT Academy — реальные ЕГЭ, сборник Д. Ю. Добротина, ФИПИ ·': 'Masalalar: EduSAT Academy topshiriqlar banki — real imtihonlar, D. Y. Dobrotin toʻplami, rasmiy baza ·',
    'цифры и': 'raqamlar va',
    'Молекулярное уравнение': 'Molekulyar tenglama',
    'Молекулярное': 'Molekulyar',
    'Полное ионное уравнение': 'Toʻliq ionli tenglama',
    'Полное ионное': 'Toʻliq ionli',
    'Сокращённое ионное уравнение': 'Qisqartirilgan ionli tenglama',
    'Сокращённое ионное': 'Qisqartirilgan ionli',
    'Доливают воду': 'Suv quyiladi',
    'Вносят вещество': 'Modda solinadi',
    'Пропускают газ': 'Gaz oʻtkaziladi',
    'Выпадает осадок': 'Choʻkma tushadi',
    'Выделяется газ': 'Gaz ajralib chiqadi',
    'Охлаждают': 'Sovutiladi',
    'Нагревают': 'Qizdiriladi',
    'Провести электролиз': 'Elektroliz oʻtkazish',
    'Приливают раствор': 'Eritma quyiladi',
    'Прилить раствор': 'Eritma quyish',
    'Опускают пластинку': 'Plastinka tushiriladi',
    'Опустить пластинку': 'Plastinkani tushirish',
    'Отбирают порцию': 'Porsiya olinadi',
    'Отделяют осадок': 'Choʻkma ajratiladi',
    'Осадок отфильтровывают': 'Choʻkma filtrlanadi',
    'Пластинку вынимают': 'Plastinka chiqarib olinadi',
    'Сплав выкладывают в стакан': 'Qotishma stakanga solinadi',
    'Твёрдый остаток пересыпают в стакан': 'Qattiq qoldiq stakanga solinadi',
    'Растворяют вещество': 'Modda eritiladi',
    'Выпаривают воду': 'Suv bugʻlatiladi',
    'Выпадают кристаллы': 'Kristallar tushadi',
    'Растворяют газ': 'Gaz eritiladi',
    'Газ улетучивается': 'Gaz uchib ketadi',
    'Вещество растворяется': 'Modda eriydi',
    'Задание было на ЕГЭ-2024': 'Topshiriq 2024-yilgi imtihonda tushgan',
    'Запиши уравнение реакции.': 'Reaksiya tenglamasini yozing.',
    'Запиши уравнения реакций.': 'Reaksiya tenglamalarini yozing.',
    'Запиши термохимическое уравнение с Q.': 'Q bilan termokimyoviy tenglamani yozing.',
    '1. По условию протекает реакция:': '1. Shartga koʻra quyidagi reaksiya ketadi:',
    'Пусть x – количество выделившейся теплоты, тогда': 'x — ajralgan issiqlik miqdori boʻlsin, u holda',
    'Найдём массу конечного раствора': 'Yakuniy eritma massasini topamiz',
    'Найдем массу полученного раствора': 'Hosil boʻlgan eritma massasini topamiz',
    'Найдем массу исходного раствора': 'Boshlangʻich eritma massasini topamiz',
    'Найдем выход реакции': 'Reaksiya unumini topamiz',
    '3. Найдем выход реакции:': '3. Reaksiya unumini topamiz:',
    'm(конечн. р-ра)': 'm(yakuniy eritma)',
    'm(р-ра)': 'm(eritma)',
    'V(смеси)': 'V(aralashma)',
    'm(образца)': 'm(namuna)',
    'φ(примесей)': 'φ(qoʻshimcha)',
    'ω(примесей)': 'ω(qoʻshimcha)',
    'V(примесей)': 'V(qoʻshimcha)',
    'm(примесей)': 'm(qoʻshimcha)',
    'теоретически': 'nazariy',
    'практически': 'amaliy',
    'теор': 'naz.',
    'практ': 'amal.',
    'По коэффициентам уравнения — количество искомого вещества.': 'Tenglama koeffitsiyentlari boʻyicha — izlanayotgan modda miqdori.',
    'Больше вещества, чем позволяет растворимость, не растворится; при охлаждении выпадает избыток.': 'Eruvchanlikdan ortiq modda erimaydi; sovutilganda ortiqchasi choʻkmaga tushadi.',
    'Дальше — по уравнениям реакций, масса раствора и ω.': 'Keyin — reaksiya tenglamalari boʻyicha, eritma massasi va ω.',
    'Дальше — по уравнениям реакций с порцией.': 'Keyin — porsiya bilan reaksiya tenglamalari boʻyicha.',
    'Запиши уравнения реакций и найди n остальных веществ.': 'Reaksiya tenglamalarini yozing va qolgan moddalarning n miqdorini toping.',
    'Смесь двух веществ — x и y моль, система уравнений.': 'Ikki modda aralashmasi — x va y mol, tenglamalar sistemasi.',
    'Запиши уравнение разложения.': 'Parchalanish tenglamasini yozing.',
    'Дальше — реакции остатка, масса раствора и ω.': 'Keyin — qoldiq reaksiyalari, eritma massasi va ω.',
    'Запиши уравнение электролиза.': 'Elektroliz tenglamasini yozing.',
    'Дальше — реакции с добавленным раствором, масса раствора и ω.': 'Keyin — qoʻshilgan eritma bilan reaksiyalar, eritma massasi va ω.',
    'Запиши уравнение замещения (менее активный металл оседает на пластинке).': 'Oʻrin olish tenglamasini yozing (kamroq faol metall plastinkaga oʻtiradi).',
    'Дальше — состав раствора, его масса и ω.': 'Keyin — eritma tarkibi, uning massasi va ω.',
    'Число атомов каждого элемента — через x и y (по формулам).': 'Har bir element atomlari soni — x va y orqali (formulalar boʻyicha).',
    'Составь систему из соотношения атомов и массы смеси.': 'Atomlar nisbati va aralashma massasidan sistema tuzing.',
    'Найди x, y, затем массы и доли.': 'x, y ni, soʻngra massalar va ulushlarni toping.',
    'Пусть x и y моль веществ смеси — составь систему по массе смеси и массе протонов.': 'Aralashmadagi moddalar x va y mol boʻlsin — aralashma massasi va protonlar massasi boʻyicha sistema tuzing.',
    'Дальше — по уравнениям реакций.': 'Keyin — reaksiya tenglamalari boʻyicha.',
    'По уравнениям — продукты, масса раствора и ω.': 'Tenglamalar boʻyicha — mahsulotlar, eritma massasi va ω.',
    'Советы для решения задания 26': '26-topshiriqni yechish boʻyicha maslahatlar',
    'Нарисуй стаканы и выпиши формулы.': 'Stakanlarni chizing va formulalarni yozib chiqing.',
    '1 л = 1000 мл; 1 кг = 1000 г; 1 г = 1000 мг.': '1 l = 1000 ml; 1 kg = 1000 g; 1 g = 1000 mg.',
    'Чек-лист задания 34': '34-topshiriq chek-listi',
    'Внимательно прочитай условие.': 'Shartni diqqat bilan oʻqing.',
    'Нарисуй схему задачи.': 'Masala sxemasini chizing.',
    'Нарисуй табличку: n, моль; m, г; M, г/моль.': 'Jadval chizing: n, mol; m, g; M, g/mol.',
    'Найди n остальных веществ по уравнениям реакций.': 'Reaksiya tenglamalari boʻyicha qolgan moddalarning n miqdorini toping.',
    'Удобна таблица: до реакции — прореагировало (образовалось) — осталось после реакции.': 'Qulay jadval: reaksiyagacha — reaksiyaga kirishdi (hosil boʻldi) — reaksiyadan keyin qoldi.',
    'При охлаждении горячего насыщенного раствора выпадает избыток вещества.': 'Issiq toʻyingan eritma sovutilganda moddaning ortiqcha qismi choʻkmaga tushadi.',
    'Электролиз часто останавливают: прореагировала только часть соли, остальная осталась в растворе.': 'Elektroliz koʻpincha toʻxtatiladi: tuzning faqat bir qismi reaksiyaga kirishadi, qolgani eritmada qoladi.',
    'Масса раствора уменьшается на металл на катоде, газы и осадки.': 'Eritma massasi katoddagi metall, gazlar va choʻkmalar massasiga kamayadi.',
    'Протон: заряд +1, масса 1; нейтрон: заряд 0, масса 1; электрон: заряд −1, масса около 0.': 'Proton: zaryadi +1, massasi 1; neytron: zaryadi 0, massasi 1; elektron: zaryadi −1, massasi deyarli 0.',
    'В x моль Na₂O — 2 · 11x моль протонов натрия и 8x моль протонов кислорода.': 'x mol Na₂O da — 2 · 11x mol natriy protonlari va 8x mol kislorod protonlari bor.',

    // Inorganic-classes & cheat-sheet
    'Классификация неорганических веществ': 'Noorganik moddalar tasnifi',
    'Задание 5 ЕГЭ по химии:': 'Kimyo, 5-topshiriq:',
    'к какому классу относится вещество': 'modda qaysi sinfga tegishli',
    '— по формуле, систематическому или тривиальному названию.': '— formulasi, sistematik yoki trivial nomi boʻyicha.',
    'По одному': 'Bittalab',
    'Как на ЕГЭ': 'Imtihondagidek',
    'К какому классу относится вещество?': 'Modda qaysi sinfga kiradi?',
    'Вещества и задания — конспект EduSAT Academy и задания линии 5: реальный ЕГЭ, ФИПИ, сборник Добротина ·': 'Moddalar va topshiriqlar — EduSAT Academy konspekti va 5-yoʻnalish topshiriqlari: real imtihon, rasmiy baza, Dobrotin toʻplami ·',
    'Справка: классы неорганических веществ': 'Maʼlumotnoma: noorganik moddalar sinflari',
    'Классы': 'Sinflar',
    'Оксиды': 'Oksidlar',
    'Основания': 'Asoslar',
    'Бинарные': 'Binar moddalar',
    'Тривиальные названия': 'Trivial nomlar',
    'Классы неорганических веществ': 'Noorganik moddalar sinflari',
    'Простые вещества': 'Oddiy moddalar',
    '; P — белый P': '; P — oq P',
    ', красный, чёрный; S — ромбическая и моноклинная S': ', qizil, qora; S — rombik va monoklin S',
    'и озон O': 'va ozon O',
    'Сложные вещества': 'Murakkab moddalar',
    'Бинарные соединения химического элемента с кислородом в степени окисления −2.': 'Kimyoviy elementning oksidlanish darajasi −2 boʻlgan kislorod bilan binar birikmalari.',
    'Основные': 'Asosli',
    '+2 основный': '+2 asosli',
    'оксиды металлов в степени окисления +1 и +2, кроме BeO, ZnO, PbO, SnO': 'BeO, ZnO, PbO, SnO dan tashqari +1 va +2 oksidlanish darajali metall oksidlari',
    'Амфотерные': 'Amfoter',
    'оксиды металлов в степени окисления +3 и +4, а также BeO, ZnO, PbO, SnO': '+3 va +4 oksidlanish darajali metall oksidlari, shuningdek BeO, ZnO, PbO, SnO',
    'Кислотные': 'Kislotali',
    'оксиды металлов в степени окисления от +5, а также оксиды неметаллов': '+5 dan yuqori oksidlanish darajali metall oksidlari hamda nometall oksidlari',
    'Несолеобразующие': 'Tuz hosil qilmaydigan',
    'не образуют солей': 'tuz hosil qilmaydi',
    'Двойные (смешанные)': 'Qoʻsh (aralash)',
    'катионы металла в двух степенях окисления': 'ikki xil oksidlanish darajali metall kationlari',
    'С ростом степени окисления металла основные свойства оксидов ослабевают, кислотные — усиливаются:': 'Metallning oksidlanish darajasi ortishi bilan oksidlarning asos xossalari susayadi, kislota xossalari kuchayadi:',
    '+4 амфотерный': '+4 amfoter',
    '+7 кислотный': '+7 kislotali',
    '+3 амфотерный': '+3 amfoter',
    '+6 кислотный': '+6 kislotali',
    'Основания и амфотерные гидроксиды': 'Asoslar va amfoter gidroksidlar',
    'Гидроксиды — сложные вещества, в состав которых входит гидроксогруппа −OH.': 'Gidroksidlar — tarkibida −OH gidroksogruppasi boʻlgan murakkab moddalar.',
    'Щёлочи': 'Ishqorlar',
    'гидроксиды щелочных (Li, Na, K, Rb, Cs) и щелочноземельных (Ca, Sr, Ba) металлов; растворимы, сильные': 'ishqoriy (Li, Na, K, Rb, Cs) va ishqoriy-yer (Ca, Sr, Ba) metallarning gidroksidlari; suvda eriydi, kuchli',
    'Нерастворимые основания': 'Erimaydigan asoslar',
    'остальные гидроксиды металлов в степени окисления +1 и +2; слабые': '+1 va +2 oksidlanish darajali qolgan metall gidroksidlari; kuchsiz',
    'Слабое растворимое': 'Kuchsiz eruvchan',
    'гидроксид аммония — исключение: растворим, но слабое основание': 'ammoniy gidroksid — istisno: suvda eriydi, lekin kuchsiz asos',
    'Амфотерные гидроксиды': 'Amfoter gidroksidlar',
    'гидроксиды металлов в степени окисления +3 или +4, а также Be(OH)': '+3 yoki +4 oksidlanish darajali metall gidroksidlari, shuningdek Be(OH)',
    'Амфотерный гидроксид называют и как основание, и как кислоту: Al(OH)': 'Amfoter gidroksidni asos sifatida ham, kislota sifatida ham atashadi: Al(OH)',
    '(метаалюминиевая кислота), соль — метаалюминат; Zn(OH)': '(metaalyuminat kislota), tuzi — metaalyuminat; Zn(OH)',
    ', соль — цинкат.': ', tuzi — sinkat.',
    'Сложные вещества, состоящие из атомов водорода и кислотного остатка.': 'Vodorod atomlari va kislota qoldigʻidan tuzilgan murakkab moddalar.',
    'По кислороду': 'Kislorod tarkibiga koʻra',
    'бескислородные: HF, HCl, HBr, HI, H': 'kislorodsiz: HF, HCl, HBr, HI, H',
    'S; кислородсодержащие: HNO': 'S; kislorodli: HNO',
    'Кислотные гидроксиды': 'Kislotali gidroksidlar',
    'кислородсодержащие кислоты — это кислотные гидроксиды: H': 'kislorodli kislotalar — bu kislotali gidroksidlardir: H',
    '— гидроксид серы(VI), H': '— oltingugurt(VI) gidroksidi, H',
    '— гидроксид фосфора(V). Замещаемый водород — в группах −OH (на структурных формулах — сиреневым)': '— fosfor(V) gidroksidi. Almashtiriladigan vodorod — −OH guruhlarida (tuzilish formulalarida — siyohrang bilan)',
    'структурных формулах': 'tuzilish formulalarida',
    'Летучие водородные': 'Uchuvchan vodorodli',
    'Se — летучие водородные соединения, их растворы — бескислородные кислоты': 'Se — uchuvchan vodorodli birikmalar, ularning eritmalari — kislorodsiz kislotalar',
    'По основности': 'Negizligiga koʻra',
    'число атомов водорода, которые замещаются на металл: у кислородсодержащих — число групп −OH, у бескислородных — число атомов H. Одноосновные HCl, HNO': 'metallga almashinadigan vodorod atomlari soni: kislorodlilarda — −OH guruhlar soni, kislorodsizlarda — H atomlari soni. Bir negizli HCl, HNO',
    '; двухосновные H': '; ikki negizli H',
    'S; трёхосновная H': 'S; uch negizli H',
    '— двухосновная: HPO(OH)': '— ikki negizli: HPO(OH)',
    ', один H связан с фосфором; H': ', bitta H fosfor bilan bogʻlangan; H',
    '— одноосновная: H': '— bir negizli: H',
    'По силе': 'Kuchiga koʻra',
    'бескислородные: HCl, HBr, HI — сильные, остальные — слабые. Кислородсодержащие H': 'kislorodsiz: HCl, HBr, HI — kuchli, qolganlari — kuchsiz. Kislorodli H',
    '— по правилу Полинга: из числа атомов кислорода y вычитают число атомов водорода x; разность y − x ≥ 2 — кислота сильная, y − x ≤ 1 — слабая. H': '— Poling qoidasi boʻyicha: kislorod atomlari soni y dan vodorod atomlari soni x ayriladi; ayirma y − x ≥ 2 boʻlsa — kislota kuchli, y − x ≤ 1 boʻlsa — kuchsiz. H',
    ': кислорода 4, водорода 2, 4 − 2 = 2 — сильная; H': ': kislorod 4 ta, vodorod 2 ta, 4 − 2 = 2 — kuchli; H',
    ': 3 − 2 = 1 — слабая': ': 3 − 2 = 1 — kuchsiz',
    'Сложные вещества, состоящие из катионов металлов или аммония и анионов кислоты.': 'Metall yoki ammoniy kationlari va kislota anionlaridan tuzilgan murakkab moddalar.',
    'Средние': 'Oʻrta',
    'продукт полного замещения атомов водорода кислоты на катионы металла или аммония': 'kislotaning barcha vodorod atomlari metall yoki ammoniy kationlariga toʻliq almashinishi mahsuloti',
    'Кислые': 'Nordon',
    'продукт неполного замещения атомов водорода кислоты: в анионе остался H': 'kislota vodorod atomlarining chala almashinishi mahsuloti: anionda H qolgan',
    'продукт неполного замещения гидроксильных групп основания на кислотные остатки: в катионе осталась OH': 'asos gidroksil guruhlarining kislota qoldiqlariga chala almashinishi mahsuloti: kationda OH qolgan',
    'Двойные': 'Qoʻsh',
    'два типа катионов и один тип аниона': 'ikki xil kation va bir xil anion',
    'Смешанные': 'Aralash',
    'один тип катионов и два типа анионов': 'bir xil kation va ikki xil anion',
    'Комплексные': 'Kompleks',
    'катион и анион из комплексообразователя и лигандов': 'kompleks hosil qiluvchi va ligandlardan iborat kation va anion',
    'Кристаллогидраты — соли с молекулами воды: Na': 'Kristallogidratlar — suv molekulalari saqlovchi tuzlar: Na',
    'Бинарные вещества': 'Binar moddalar',
    'Состоят из двух элементов. Оксиды тоже бинарные вещества, но у них свой класс (вкладка «Оксиды»).': 'Ikki elementdan tashkil topgan. Oksidlar ham binar moddalar, lekin ularning oʻz sinfi bor («Oksidlar» boʻlimi).',
    'свой класс: два элемента, один из них кислород в степени окисления −2': 'alohida sinf: ikki element, biri −2 oksidlanish darajali kislorod',
    'Пероксиды': 'Peroksidlar',
    'два элемента, один из них кислород в степени окисления −1': 'ikki element, biri −1 oksidlanish darajali kislorod',
    'Надпероксиды': 'Superoksidlar',
    'кислород в степени окисления −½': '−½ oksidlanish darajali kislorod',
    'Гидриды': 'Gidridlar',
    'соединения водорода с металлами': 'vodorodning metallar bilan birikmalari',
    'соединения водорода с неметаллами': 'vodorodning nometallar bilan birikmalari',
    'Прочие бинарные': 'Boshqa binar moddalar',
    'галогениды и сульфиды неметаллов, нитриды, фосфиды, карбиды, силициды': 'nometall galogenidlari va sulfidlari, nitridlar, fosfidlar, karbidlar, silitsidlar',
    'Тривиальные названия (из конспекта)': 'Trivial nomlar (konspektdan)',

    // Trivial-names, Balancing, Oxidation-states, Atom-structure, Chemical-bonds, States-of-matter
    'Номенклатура веществ': 'Moddalar nomenklaturasi',
    'выберите формулу по названию': 'nomi boʻyicha formulani tanlang',
    'или название по формуле.': 'yoki formula boʻyicha nomini.',
    'в наборе: 0 названий': 'toʻplamda: 0 ta nom',
    'Тривиальные': 'Trivial',
    'Систематические': 'Sistematik',
    'Название → формула': 'Nom → formula',
    '→ формула': '→ formula',
    'Формула → название': 'Formula → nom',
    '→ название': '→ nom',
    'Написать формулу': 'Formula yozish',
    'Таблица названий': 'Nomlar jadvali',
    'Тривиальные названия: таблицы EduSAT Academy ·': 'Trivial nomlar: EduSAT Academy jadvallari ·',
    'Коэффициент не нужен — только формула': 'Koeffitsiyent kerak emas — faqat formula',
    'Слишком длинная формула': 'Formula juda uzun',
    'Закройте скобку': 'Qavsni yoping',
    'Уравнивание реакций': 'Reaksiyalarni tenglashtirish',
    'расставьте коэффициенты': 'koeffitsiyentlarni qoʻying',
    '— атомов каждого элемента слева и справа должно быть поровну.': '— chap va oʻng tomondagi har bir element atomlari soni teng boʻlishi kerak.',
    'на уровне: 0 реакций': 'bosqichda: 0 ta reaksiya',
    'Один продукт': 'Bitta mahsulot',
    'Два продукта': 'Ikkita mahsulot',
    'Ионный обмен': 'Ion almashinuv',
    'Пустая клетка —': 'Boʻsh katak —',
    '; клетку выбирают нажатием': '; katak bosish orqali tanlanadi',
    'цифры,': 'raqam,',
    'Реакции: школьный курс неорганической химии, «Признаки реакций ионного обмена» и «ОВР» лаборатории ·': 'Reaksiyalar: maktab noorganik kimyo kursi, laboratoriyaning «Ion almashinuv belgilari» va «OQR» boʻlimlari ·',
    'ЕГЭ по химии, задание 3:': 'Kimyo, 3-topshiriq:',
    'расставьте степени окисления': 'oksidlanish darajalarini qoʻying',
    'элементов в веществах.': 'moddalardagi elementlarning.',
    'Формулы по названиям': 'Nomlar boʻyicha formulalar',
    'Простые': 'Oddiy',
    'Расставьте степени окисления': 'Oksidlanish darajalarini qoʻying',
    'Выберите два элемента': 'Ikkita element tanlang',
    'Составьте формулу': 'Formula tuzing',
    'Новый подход': 'Yangi yondashuv',
    'Все вещества': 'Barcha moddalar',
    'Правила — конспект EduSAT Academy «Степень окисления и валентность»; задания ЕГЭ — банк заданий EduSAT Academy, линия 3 ·': 'Qoidalar — EduSAT Academy «Oksidlanish darajasi va valentlik» konspekti; topshiriqlar — EduSAT Academy banki, 3-yoʻnalish ·',
    'Справка: степень окисления': 'Maʼlumotnoma: oksidlanish darajasi',
    'Правила': 'Qoidalar',
    'Постоянные': 'Doimiy',
    'Исключения': 'Istisnolar',
    'Высшая и низшая': 'Eng yuqori va eng quyi',
    'Разные степени': 'Turli darajalar',
    'Алгоритм': 'Algoritm',
    'Сложный анион': 'Murakkab anion',
    'Анионы для задания 3': '3-topshiriq uchun anionlar',
    'Степень окисления': 'Oksidlanish darajasi',
    'Степени окисления': 'Oksidlanish darajalari',
    'Валентность': 'Valentlik',
    'Электроотрицательность': 'Elektrmanfiylik',
    'ЭО': 'EM',
    'Элемент': 'Element',
    'Вещество': 'Modda',
    'Некоторые элементы': 'Ayrim elementlar',
    '— условный заряд, который приобретает атом вследствие отдачи или присоединения электронов: натрий отдаёт электрон и становится катионом Na': '— atom elektron berishi yoki biriktirishi natijasida oladigan shartli zaryad: natriy elektron berib Na kationiga aylanadi',
    ', хлор принимает его и становится анионом Cl': ', xlor esa uni qabul qilib Cl anioniga aylanadi',
    'Два главных правила': 'Ikkita asosiy qoida',
    '1. Степень окисления элемента в': '1. Elementning oksidlanish darajasi',
    'простом веществе': 'oddiy moddada',
    'равна 0.': '0 ga teng.',
    'Сумма степеней окисления': 'Oksidlanish darajalari yigʻindisi',
    'всех атомов в соединении равна 0, а в ионе — заряду иона. Число атомов (индекс) умножаем на степень окисления.': 'birikmadagi barcha atomlar uchun 0 ga, ionda esa ion zaryadiga teng. Atomlar soni (indeks) oksidlanish darajasiga koʻpaytiriladi.',
    'Постоянные и самые характерные степени окисления': 'Doimiy va eng xarakterli oksidlanish darajalari',
    'всегда': 'har doim',
    'имеют в соединениях одну и ту же степень окисления:': 'birikmalarda bir xil oksidlanish darajasiga ega:',
    'Щелочные металлы (IA группа): Li, Na, K, Rb, Cs': 'Ishqoriy metallar (IA guruh): Li, Na, K, Rb, Cs',
    'Элементы II группы (кроме Hg): Be, Mg, Ca, Sr, Ba, Zn': 'II guruh elementlari (Hg dan tashqari): Be, Mg, Ca, Sr, Ba, Zn',
    'Алюминий Al': 'Alyuminiy Al',
    'Фтор F': 'Ftor F',
    'чаще всего': 'koʻpincha',
    'Водород H': 'Vodorod H',
    'Кислород O': 'Kislorod O',
    'Случай': 'Holat',
    'Водород с металлами (гидриды)': 'Vodorod metallar bilan (gidridlar)',
    'Кислород в пероксидах': 'Kislorod peroksidlarda',
    'Кислород со фтором': 'Kislorod ftor bilan',
    'Сера в пирите': 'Oltingugurt piritda',
    'Углерод в карбидах с группой C': 'Uglerod C₂ guruhli karbidlarda',
    'Водород в силане (водород электроотрицательнее кремния)': 'Vodorod silanda (vodorod kremniydan elektrmanfiyroq)',
    'Хлор с азотом (азот электроотрицательнее хлора)': 'Xlor azot bilan (azot xlordan elektrmanfiyroq)',
    'В пероксидах атомы кислорода связаны друг с другом (–O–O–), в пирите так же связаны атомы серы (S–S), в карбидах CaC': 'Peroksidlarda kislorod atomlari oʻzaro (–O–O–), piritda oltingugurt atomlari (S–S), karbidlarda CaC',
    '— атомы углерода (C≡C): поэтому у них −1, а не −2 и не −4. В Al': '— uglerod atomlari (C≡C) oʻzaro bogʻlangan: shuning uchun ularda −2 yoki −4 emas, balki −1 boʻladi. Al',
    'связей C–C нет — там углерод −4. В пирите железо +2: если взять серу −2, вышло бы Fe +4, а для железа характерны +2 и +3.': 'da C–C bogʻi yoʻq — u yerda uglerod −4. Piritda temir +2: agar oltingugurt −2 olinsa Fe +4 chiqardi, temir uchun esa +2 va +3 xarakterli.',
    'Высшая, низшая и промежуточная степени окисления': 'Eng yuqori, eng quyi va oraliq oksidlanish darajalari',
    'Высшая': 'Eng yuqori',
    'Низшая': 'Eng quyi',
    'степень окисления элементов IV–VII групп главных подгрупп равна': 'IV–VII guruh asosiy guruhcha elementlarining oksidlanish darajasi teng',
    '№ группы − ': 'guruh raqami − ',
    ': Si −4, P −3, S −2, Cl −1. У металлов низшая степень окисления равна 0: Na, Pb, Fe, Cr.': ': Si −4, P −3, S −2, Cl −1. Metallarda eng quyi oksidlanish darajasi 0 ga teng: Na, Pb, Fe, Cr.',
    'Промежуточная': 'Oraliq',
    'степень окисления некоторых элементов IV–VII групп главных подгрупп равна': 'IV–VII guruh asosiy guruhcha ayrim elementlarining oksidlanish darajasi teng',
    '№ группы − 2': 'guruh raqami − 2',
    'Элементы с разными степенями окисления': 'Turli oksidlanish darajali elementlar',
    'все от −4 до +4': '−4 dan +4 gacha barchasi',
    'все от −3 до +5': '−3 dan +5 gacha barchasi',
    'Алгоритм расчёта': 'Hisoblash algoritmi',
    'Находим элемент с постоянной или наиболее характерной степенью окисления.': 'Doimiy yoki eng xarakterli oksidlanish darajali elementni topamiz.',
    'Неизвестную степень окисления обозначаем': 'Nomaʼlum oksidlanish darajasini belgilaymiz:',
    'Составляем уравнение: сумма степеней окисления равна нулю или заряду иона.': 'Tenglama tuzamiz: oksidlanish darajalari yigʻindisi nolga yoki ion zaryadiga teng.',
    'Решаем уравнение и находим': 'Tenglamani yechamiz va topamiz:',
    'В ионе сумма равна': 'Ionda yigʻindi teng',
    'заряду иона': 'ion zaryadiga',
    'Вещество со сложным анионом': 'Murakkab anionli modda',
    'Если вещество содержит сложный анион (NO': 'Agar modda tarkibida murakkab anion (NO',
    'и др.), то для элемента, связанного с этим анионом, в уравнение записывают': 'va boshq.) boʻlsa, bu anion bilan bogʻlangan element uchun tenglamaga yoziladi:',
    'заряд иона': 'ion zaryadi',
    '(заряды ионов — в таблице растворимости):': '(ion zaryadlari — eruvchanlik jadvalida):',
    'Все анионы для задания 3 и их названия': '3-topshiriq uchun barcha anionlar va ularning nomlari',
    'Анион': 'Anion',
    'Какие элементы образуют': 'Qaysi elementlar hosil qiladi',
    'гипохлорит, гипобромит': 'gipoxlorit, gipobromit',
    'хлорит, бромит, нитрит, хромит, метаалюминат': 'xlorit, bromit, nitrit, xromit, metaalyuminat',
    'хлорат, бромат, иодат, нитрат, метафосфат': 'xlorat, bromat, yodat, nitrat, metafosfat',
    'перхлорат, перманганат': 'perxlorat, permanganat',
    'бериллат, цинкат': 'berillat, sinkat',
    'карбонат, силикат, сульфит, селенит': 'karbonat, silikat, sulfit, selenit',
    'сульфат, хромат, манганат, феррат': 'sulfat, xromat, manganat, ferrat',
    'Ещё в тренажёре: Cr': 'Trenajyorda yana bor: Cr',
    'дихромат': 'dixromat',
    '. Кислые остатки — с приставкой «гидро-»: HSO': '. Nordon qoldiqlar — «gidro-» old qoʻshimchasi bilan: HSO',
    '— гидросульфат, HSO': '— gidrosulfat, HSO',
    '— гидросульфит, HCO': '— gidrosulfit, HCO',
    '— гидрокарбонат, HPO': '— gidrokarbonat, HPO',
    '— гидрофосфат, H': '— gidrofosfat, H',
    '— дигидрофосфат, HS': '— digidrofosfat, HS',
    '— гидросульфид. Бескислородные — на «-ид»: F': '— gidrosulfid. Kislorodsizlar — «-id» bilan: F',
    '— фторид, Cl': '— ftorid, Cl',
    '— хлорид, Br': '— xlorid, Br',
    '— бромид, I': '— bromid, I',
    '— иодид, S': '— yodid, S',
    '— сульфид, N': '— sulfid, N',
    '— нитрид, P': '— nitrid, P',
    '— фосфид, C': '— fosfid, C',
    '— карбид, Si': '— karbid, Si',
    '— силицид, H': '— silitsid, H',
    '— гидрид; O': '— gidrid; O',
    '— пероксид.': '— peroksid.',
    'Название соли — анион и катион в родительном падеже; у металла с разными степенями окисления она пишется римской цифрой: сульфат железа(III) — Fe': 'Tuz nomi — kation va aniondan tuziladi; oʻzgaruvchan oksidlanish darajali metallda u rim raqami bilan yoziladi: temir(III) sulfat — Fe',
    '(железо +3).': '(temir +3).',
    'Органические вещества': 'Organik moddalar',
    'Для того чтобы определить степень окисления на атомах углерода, следует:': 'Uglerod atomlaridagi oksidlanish darajasini aniqlash uchun quyidagilarni bajarish kerak:',
    'Разбить молекулу на': 'Molekulani boʻling:',
    'фрагменты': 'fragmentlarga',
    ', содержащие только один атом углерода.': ', faqat bitta uglerod atomini saqlovchi.',
    'Расставить все степени окисления у элементов, с которыми связан атом углерода.': 'Uglerod atomi bogʻlangan barcha elementlarning oksidlanish darajalarini qoʻyib chiqing.',
    'Суммировать полученные степени окисления с учётом количества атомов. Атом углерода примет': 'Olingan oksidlanish darajalarini atomlar sonini hisobga olib qoʻshing. Uglerod atomi qabul qiladi:',
    'противоположное значение': 'qarama-qarshi qiymatni',
    'полученной суммы.': 'olingan yigʻindining.',
    'у азота три (III), в CH': 'azotda uch (III), CH',
    'у углерода четыре (IV).': 'uglerodda toʻrt (IV).',
    'Валентные возможности атома зависят от его электронного строения: от числа': 'Atomning valentlik imkoniyatlari uning elektron tuzilishiga bogʻliq: quyidagilar soniga:',
    'неспаренных электронов': 'juftlashmagan elektronlar',
    'неподелённых электронных пар': 'boʻlinmagan elektron juftlari',
    'свободных орбиталей': 'boʻsh orbitallar',
    'на внешнем энергетическом уровне. Связь образуется по': 'tashqi energetik pogʻonada. Bogʻ hosil boʻladi:',
    'обменному': 'almashinish',
    'механизму (каждый атом даёт по электрону) или по': 'mexanizmi (har bir atom bittadan elektron beradi) yoki',
    'донорно-акцепторному': 'donor-akseptor mexanizmi boʻyicha',
    '(один атом даёт неподелённую пару, другой — свободную орбиталь).': '(bir atom boʻlinmagan juftni, boshqasi boʻsh orbitalni beradi).',
    'Сера': 'Oltingugurt',
    ': в основном состоянии два неспаренных электрона — валентность II (H': ': asosiy holatda ikkita juftlashmagan elektron — valentligi II (H',
    'S); в возбуждённых состояниях электроны переходят на 3d-подуровень — валентность IV (SO': 'S); qoʻzgʻalgan holatlarda elektronlar 3d-pogʻonachaga oʻtadi — valentligi IV (SO',
    'Азот': 'Azot',
    '). Высшая валентность азота — IV, а не V.': '). Azotning eng yuqori valentligi — V emas, IV.',
    'Связь по донорно-акцепторному механизму есть в катионе аммония (NH': 'Donor-akseptor mexanizmli bogʻ ammoniy kationida (NH',
    '), в солях аминов ([CH': '), amin tuzlarida ([CH',
    ']Cl), в соединениях азота +5 (N': ']Cl), azot +5 birikmalarida (N',
    '), в угарном газе CO, в озоне O': '), is gazi CO da, ozon O₃ da',
    'и в комплексных соединениях (Na': 'va kompleks birikmalarda (Na',
    'Чаще всего валентность численно равна степени окисления: в CH': 'Koʻpincha valentlik son jihatidan oksidlanish darajasiga teng: CH',
    'у углерода IV и −4, в NH': 'da uglerodda IV va −4, NH',
    'у азота III и −3, в H': 'da azotda III va −3, H',
    'O у кислорода II и −2, в HCl у хлора I и −1. Исключения:': 'O da kislorodda II va −2, HCl da xlorda I va −1. Istisnolar:',
    'Простые вещества H': 'Oddiy moddalar H',
    'C (алмаз, графит)': 'C (olmos, grafit)',
    'Азот в NH': 'NH₄⁺ dagi azot',
    'Азот в HNO': 'HNO₃ dagi azot',
    'Угарный газ CO: углерод / кислород': 'Is gazi CO: uglerod / kislorod',
    'Кислород в пероксидах H': 'Peroksidlardagi kislorod H',
    'Сера в пирите FeS': 'Piritdagi oltingugurt FeS',
    'Углерод в органических веществах (CH': 'Organik moddalardagi uglerod (CH',
    'всегда IV': 'har doim IV',
    'Строение атома: орбитали и электронные конфигурации': 'Atom tuzilishi: orbitallar va elektron konfiguratsiyalar',
    'Посмотрите, что такое': 'Koʻring, nima bu',
    'орбиталь': 'orbital',
    ', в каком порядке электроны заполняют': ', elektronlar qanday tartibda toʻldiradi',
    'подуровни': 'pogʻonachalarni',
    'и как записывается': 'va qanday yoziladi',
    'электронная конфигурация': 'elektron konfiguratsiya',
    'Подуровни': 'Pogʻonachalar',
    'Заполнение': 'Toʻldirish',
    '4-й период': '4-davr',
    'Внешний слой': 'Tashqi qavat',
    'Возбуждение': 'Qoʻzgʻalish',
    'Любой элемент': 'Istalgan element',
    'Признаки реакций ионного обмена': 'Ion almashinuv reaksiyalarining belgilari',
    'ЕГЭ по химии, задание 30:': 'Kimyo, 30-topshiriq:',
    'определите признак реакции': 'reaksiya belgisini aniqlang',
    'по сокращённому ионному уравнению.': 'qisqartirilgan ionli tenglama boʻyicha.',
    'Посмотреть эксперимент →': 'Tajribani koʻrish →',
    'Таблица реакций': 'Reaksiyalar jadvali',
    'Реакции: лист EduSAT Academy «Топ самых важных РИО для №30» и банк заданий, линия 24 ·': 'Reaksiyalar: EduSAT Academy «30-masala uchun eng muhim IAR» roʻyxati va 24-yoʻnalish topshiriqlar banki ·',
    'признаков': 'belgi',
    'Агрегатное состояние веществ': 'Moddalarning agregat holati',
    'газ, жидкость или твёрдое': 'gaz, suyuqlik yoki qattiq',
    '— каким бывает вещество при обычных условиях и как оно выглядит.': '— oddiy sharoitda modda qanday holatda boʻladi va qanday koʻrinadi.',
    'в наборе: 0 веществ': 'toʻplamda: 0 ta modda',
    'При обычных условиях это вещество —': 'Oddiy sharoitda bu modda —',
    'Вещества — из заданий реального ЕГЭ банка EduSAT Academy ·': 'Moddalar — EduSAT Academy bazasidagi real imtihon topshiriqlaridan ·',
    'Взаимодействие сульфата меди(II) с железом': 'Mis(II) sulfatning temir bilan taʼsirlashuvi',
    'Растворите': 'Eriting',
    'и опустите в раствор': 'va eritmaga tushiring',
    'железный гвоздь': 'temir mixni',
    '— он покроется медью, а раствор позеленеет.': '— u mis bilan qoplanadi, eritma esa yashil rangga kiradi.',
    'Свойства щелочей': 'Ishqorlarning xossalari',
    ', затем добавьте щёлочь к кислоте, солям, меди и алюминию: где идёт реакция?': ', soʻngra ishqorni kislota, tuzlar, mis va alyuminiyga qoʻshing: reaksiya qayerda boradi?',
    'Индикатор': 'Indikator',
    'Кислая соль': 'Nordon tuz',
    'Металлы': 'Metallar',
    'Налить раствор NaOH в пробирку →': 'Probirkaga NaOH eritmasini quyish →',
    'индикаторная бумага': 'indikator qogʻozi',
    'щелочная среда': 'ishqoriy muhit',
    'медь Cu': 'mis Cu',
    'Na^+ и SO_4^{2−} — ионы-наблюдатели': 'Na^+ va SO_4^{2−} — kuzatuvchi ionlar',
    'Na^+ и SO_4^{2−} — ионы-наблюдатели: остаются в растворе': 'Na^+ va SO_4^{2−} — kuzatuvchi ionlar: eritmada qoladi',
    'Электролиз растворов': 'Eritmalar elektrolizi',
    'Перетащите стакан к электролизёру, клавишей включите ток. Нажмите на': 'Stakanni elektrolizyorga sudrab keling, tugma bilan tokni yoqing. Bosing:',
    'катод': 'katod',
    'анод': 'anod',
    '— увидите частицы.': '— zarralarni koʻrasiz.',
    'Катод': 'Katod',
    'Анод': 'Anod',
    'Налить раствор →': 'Eritma quyish →',
    'Нейтрализация щёлочи кислотой': 'Ishqorni kislota bilan neytrallash',
    ', добавьте': ', qoʻshing',
    ', затем по каплям': ', soʻngra tomchilatib',
    'серную кислоту': 'sulfat kislotani',
    '— малиновая окраска исчезнет.': '— malina rangi yoʻqoladi.',
    'Нейтрализация': 'Neytrallash',
    'Насыпать гидроксид натрия →': 'Natriy gidroksid solish →',
    'Добавить фенолфталеин': 'Fenolftalein qoʻshish',
    'фенол-': 'fenol-',
    'фталеин': 'ftalein',
    'Качественная реакция на ионы меди(II)': 'Mis(II) ionlariga sifat reaksiyasi',
    ', слейте растворы — выпадет голубой осадок': ', eritmalarni quying — havorang choʻkma tushadi',
    'Химическая связь и кристаллические решётки': 'Kimyoviy bogʻ va kristall panjaralar',
    'Соедините атомы сами:': 'Atomlarni oʻzingiz bogʻlang:',
    'общая пара': 'umumiy juft',
    'переход электрона': 'elektron oʻtishi',
    'общие электроны металла': 'metallning umumiy elektronlari',
    '— и испытайте решётки молотком, нагревом и током.': '— va panjaralarni bolgʻa, qizdirish hamda tok bilan sinab koʻring.',
    'Решётки': 'Panjaralar',
    'Задания ЕГЭ': 'Imtihon topshiriqlari',
    'ЕГЭ': 'YDI',
    'Химические свойства сложных веществ': 'Murakkab moddalarning kimyoviy xossalari',
    'Основания, амфотерные гидроксиды, кислоты и соли:': 'Asoslar, amfoter gidroksidlar, kislotalar va tuzlar:',
    'протекает ли реакция и что получится': 'reaksiya ketadimi va nima hosil boʻladi',
    '. ЕГЭ по химии, задания 6–9, 29 и 31.': '. Kimyo, 6–9, 29 va 31-topshiriqlar.',
    '2 · написать продукты': '2 · mahsulotlarni yozish',
    '3 · найди реагент': '3 · reagentni top',
    'Реагент': 'Reagent',
    'Класс веществ': 'Moddalar sinfi',
    'Протекает': 'Ketadi',
    'Не протекает': 'Ketmaydi',
    'Свойства кислот': 'Kislotalarning xossalari',
    'соляной кислоты и узнайте, с чем она реагирует:': 'xlorid kislotani va u nimalar bilan reaksiyaga kirishishini bilib oling:',
    'Налить соляную кислоту →': 'Xlorid kislota quyish →',
    'Алканы: химические свойства': 'Alkanlar: kimyoviy xossalari',
    'Выберите реакцию и алкан — и проведите её сами на': 'Reaksiya va alkanni tanlang — va uni oʻzingiz bajaring:',
    'Хлорирование': 'Xlorlash',
    'Нитрование': 'Nitrolash',
    'Дегидрирование': 'Degidrogenlash',
    'Дегидроциклизация': 'Degidrotsikllash',
    'Изомеризация': 'Izomerlanish',
    'Окисление бутана': 'Butanning oksidlanishi',
    'Пиролиз до ацетилена': 'Atsetilengacha piroliz',
    'Крекинг': 'Kreking',
    'Инициирование': 'Initsiatsiya',
    'Перетащи': 'Sudrab keling',
    'Взять': 'Olish',
    'Получился': 'Hosil boʻldi:',
    'Алкены: химические свойства': 'Alkenlar: kimyoviy xossalari',
    'Выберите реакцию и алкен — и проведите её сами на': 'Reaksiya va alkenni tanlang — va uni oʻzingiz bajaring:',
    'Бромирование': 'Bromlash',
    'Гидрогалогенирование': 'Gidrogalogenlash',
    'Гидробромирование': 'Gidrobromlash',
    'Гидробромирование + H₂O₂': 'Gidrobromlash + H₂O₂',
    'Гидратация': 'Gidratatsiya',
    'Гидрирование': 'Gidrogenlash',
    'Мягкое окисление': 'Yumshoq oksidlanish',
    'Жёсткое окисление': 'Qattiq oksidlanish',
    'Полимеризация': 'Polimerlanish',
    'К другому атому C': 'Boshqa C atomiga',
    'Теперь — к другому атому C': 'Endi — boshqa C atomiga',
    'Попробуй к другому атому C — где водородов больше': 'Boshqa C atomiga urinib koʻring — vodorod koʻproq joyga',
    'Неустойчивый карбкатион': 'Beqaror karbkation',
    'Протонирование': 'Protonlash',
    'Почему этот карбкатион?': 'Nega aynan bu karbkation?',
    'Какие устойчивые': 'Qaysi birlari barqaror',
    'Алкины: химические свойства': 'Alkinlar: kimyoviy xossalari',
    'Выберите реакцию и алкин — и проведите её сами на': 'Reaksiya va alkinni tanlang — va uni oʻzingiz bajaring:',
    'Галогенирование': 'Galogenlash',
    'Щелочные металлы': 'Ishqoriy metallar',
    'Реактив Толленса': 'Tollens reaktivi',
    'Димеризация': 'Dimerlanish',
    'Тримеризация': 'Trimerlanish',
    'Получение ацетилена': 'Atsetilen olish',
    'Горение серы на воздухе и в кислороде': 'Oltingugurtning havoda va kislorodda yonishi',
    'из пероксида водорода, подожгите': 'vodorod peroksiddan oling, yoqing',
    'серу': 'oltingugurtni',
    'и сравните горение на воздухе и в кислороде.': 'va havoda hamda kislorodda yonishini taqqoslang.',
    'Кислород': 'Kislorod',
    'На воздухе': 'Havoda',
    'В кислороде': 'Kislorodda',
    'Получение кислорода': 'Kislorod olish',
    'Налить пероксид водорода →': 'Vodorod peroksid quyish →',
    'пробка': 'tiqin',
    'Каталитическое окисление аммиака': 'Ammiakning katalitik oksidlanishi',
    '«вулканом», раскалите и внесите в колбу с': '«vulqon» bilan qizdirib choʻgʻlantiring va kolbaga kiriting:',
    'аммиаком': 'ammiakli',
    '— начнётся «огненная метель».': '— «olovli boʻron» boshlanadi.',
    'Аммиак': 'Ammiak',
    '«Вулкан»': '«Vulqon»',
    'Катализатор': 'Katalizator',
    'Налить раствор аммиака в колбу →': 'Kolbaga ammiak eritmasini quyish →',
    'ОВР по признакам реакции': 'Reaksiya belgilari boʻyicha OQR',
    'ЕГЭ по химии, задание 29:': 'Kimyo, 29-topshiriq:',
    'составьте окислительно-восстановительную реакцию': 'oksidlanish-qaytarilish reaksiyasini tuzing',
    'по признаку — осадку, газу, смене окраски.': 'belgisi boʻyicha — choʻkma, gaz yoki rang oʻzgarishi.',
    '· пропуск': '· boʻsh joy',
    '· пропуски': '· boʻsh joylar',
    'Перечень веществ': 'Moddalar roʻyxati',
    'Таблица переходов': 'Oʻtishlar jadvali',
    'Таблица переходов окислителей и восстановителей': 'Oksidlovchi va qaytaruvchilarning oʻtishlar jadvali',
    'Переходы окислителей и восстановителей': 'Oksidlovchi va qaytaruvchilarning oʻtishlari',
    'по конспекту EduSAT Academy «ОВР (29 линия)»': 'EduSAT Academy «OQR (29-yoʻnalish)» konspekti boʻyicha',
    'Реакции: конспект EduSAT Academy «Переходы типичных окислителей и восстановителей»; задания 29 — ФИПИ ·': 'Reaksiyalar: EduSAT Academy konspekti; 29-topshiriqlar — rasmiy baza ·',
    'Взаимодействие натрия с водой': 'Natriyning suv bilan taʼsirlashuvi',
    'Бросьте': 'Tashlang',
    'в воду с фенолфталеином: газ, пламя, малиновый след.': 'fenolftaleinli suvga: gaz, alanga, malina rang iz.',
    'Опыт опасный — не повторяйте!': 'Tajriba xavfli — uyda takrorlamang!',
    'Натрий': 'Natriy',
    'Тип реакции': 'Reaksiya turi',
    'Налить воду в чашку Петри →': 'Petri idishiga suv quyish →',
    'H2SO4(конц.)': 'H₂SO₄(kons.)',

    // Solutions & Crystals Phrases
    'Ионная решётка — твёрдое': 'Ion panjara — qattiq',
    'Ионная решётка — твёрдое; в воде не растворяется, поэтому выпадает осадком': 'Ion panjara — qattiq; suvda erimaydi, shuning uchun choʻkmaga tushadi',
    'Немолекулярное строение — твёрдое; в воде не растворяется, поэтому выпадает осадком': 'Nomolekulyar tuzilish — qattiq; suvda erimaydi, shuning uchun choʻkmaga tushadi',
    'Белые кристаллы': 'Oq kristallar',

    // Elements & Simple/Organic Substances
    'водород': 'vodorod', 'кислород': 'kislorod', 'азот': 'azot', 'хлор': 'xlor', 'бром': 'brom', 'иод': 'yod', 'фтор': 'ftor',
    'натрий': 'natriy', 'калий': 'kaliy', 'литий': 'litiy', 'рубидий': 'rubidiy', 'цезий': 'seziy',
    'кальций': 'kalsiy', 'магний': 'magniy', 'барий': 'bariy', 'стронций': 'stronsiy', 'бериллий': 'berilliy',
    'алюминий': 'alyuminiy', 'железо': 'temir', 'медь': 'mis', 'цинк': 'rux', 'серебро': 'kumush', 'свинец': 'qoʻrgʻoshin',
    'хром': 'xrom', 'марганец': 'marganets', 'кремний': 'kremniy', 'углерод': 'uglerod', 'фосфор': 'fosfor', 'сера': 'oltingugurt',
    'белый фосфор': 'oq fosfor', 'алмаз': 'olmos', 'малахит': 'malaxit', 'поваренная соль': 'osh tuzi',
    'соль': 'tuz', 'аммиак': 'ammiak', 'фосфин': 'fosfin', 'метан': 'metan', 'этан': 'etan',
    'пропан': 'propan', 'бутан': 'butan', 'пентан': 'pentan', 'гексан': 'geksan', 'гептан': 'geptan',
    'этен': 'eten', 'пропен': 'propen', 'метилпропен': 'metilpropen', 'бутен-1': 'buten-1', 'бутен-2': 'buten-2',
    'пропин': 'propin', 'бутин-1': 'butin-1', 'бутин-2': 'butin-2', 'ацетилен': 'atsetilen',
    'бензол': 'benzol', 'толуол': 'toluol', 'метанол': 'metanol', 'этанол': 'etanol', 'метиламин': 'metilamin',
    'формальдегид': 'formaldegid', 'ацетальдегид': 'atsetaldegid', 'глюкоза': 'glyukoza',
    'углекислый газ': 'karbonat angidrid', 'угарный газ': 'is gazi', 'фенолфталеин': 'fenolftalein',
    'кислотному оксиду': 'kislotali oksidga', 'средней соли': 'oʻrta tuzga', 'кислой соли': 'nordon tuzga',

    // Russian-language Trainer UI strings & Instructions
    'вставьте пропущенную букву': 'tushirib qoldirilgan harfni qoʻying',
    'запятые': 'vergullar',
    'запятых': 'ta vergul',
    'Словарные': 'Lugʻaviy soʻzlar',
    'Словарные слова': 'Lugʻaviy soʻzlar',
    'Все слова': 'Barcha soʻzlar',
    'Все слова тренажёра': 'Trenajyorning barcha soʻzlari',
    'Наречия': 'Ravishlar',
    'Нар.': 'Rav.',
    'Прич.': 'Sifd.',
    'Глаголы': 'Feʼllar',
    'Глаг.': 'Feʼl.',
    'Прилагательные': 'Sifatlar',
    'Прил.': 'Sif.',
    'Существительные': 'Otlar',
    'Сущ.': 'Ot.',
    'Причастия': 'Sifatdoshlar',
    'Деепричастия': 'Ravishdoshlar',
    'Деепр.': 'Ravishd.',
    'Числительные': 'Sonlar',
    'Числ.': 'Son.',
    'Местоимения': 'Olmoshlar',
    'Мест.': 'Olm.',
    'Краткие и наречия': 'Qisqa shakllar va ravishlar',
    'Кр. и нар.': 'Qisqa va rav.',
    'Прилагательные и наречия': 'Sifatlar va ravishlar',
    'Правописание': 'Imlo',
    'Орфография': 'Orfografiya',
    'Ударение': 'Urgʻu',
    'Орфоэпия': 'Orfoepiya',
    'Пунктуация': 'Punktuatsiya',
    'Часть речи': 'Soʻz turkumi',
    'Средство выразительности': 'Tasviriy vosita',
    'Грамматическая ошибка': 'Grammatik xato',
    'Без ошибок': 'Xatosiz',
    'Ошибки нет': 'Xato yoʻq',
    'Слитно': 'Qoʻshib',
    'Раздельно': 'Ajratib',
    'Через дефис': 'Chiziqcha bilan',
    'слитно —': 'qoʻshib —',
    '· раздельно —': '· ajratib —',
    'Вводное слово': 'Kirish soʻz',
    'Не вводное слово': 'Kirish soʻz emas',
    'Гласные в корне': 'Oʻzakdagi unlilar',
    'вставьте безударную гласную': 'urgʻusiz unlini qoʻying',
    'в корень — словарные слова и исключения из правил чередования.': 'oʻzakka — lugʻaviy soʻzlar va almashinish qoidalari istisnolari.',
    'Исключения из чередования': 'Almashinish istisnolari',
    'Слова: навигатор ФИПИ к заданию 9 ЕГЭ ·': 'Soʻzlar: rasmiy imtihon navigatori (9-topshiriq) ·',
    'Приставки пре- и при-': 'pre- va pri- old qoʻshimchalari',
    'вставьте е или и': 'e yoki i harfini qoʻying',
    '— проверьте по значению приставки или вспомните словарное слово.': '— old qoʻshimcha maʼnosi boʻyicha tekshiring yoki lugʻaviy soʻzni eslang.',
    'По значению': 'Maʼnosiga koʻra',
    'Словарные слова — из': 'Lugʻaviy soʻzlar —',
    '«Умного справочника» EduSAT Academy': 'EduSAT Academy «Aqlli maʼlumotnoma»sidan',
    'Окончания глаголов и суффиксы причастий': 'Feʼl qoʻshimchalari va sifatdosh suffikslari',
    '— после ответа тренажёр покажет спряжение и правило.': '— javobdan soʻng trenajyor tuslanish va qoidani koʻrsatadi.',
    'Слова: задания линии 12 ЕГЭ (ФИПИ) ·': 'Soʻzlar: 12-yoʻnalish topshiriqlari (rasmiy baza) ·',
    'Н и НН в суффиксах': 'Suffikslarda Н va НН',
    'вставьте н или нн': 'н yoki нн qoʻying',
    '— после ответа тренажёр покажет правило.': '— javobdan soʻng trenajyor qoidani koʻrsatadi.',
    'н —': 'н —',
    '· нн —': '· нн —',
    'Слова: задания линии 15 ЕГЭ (ФИПИ) ·': 'Soʻzlar: 15-yoʻnalish topshiriqlari (rasmiy baza) ·',
    'Слитно или раздельно': 'Qoʻshib yoki ajratib',
    'Задание 14 ЕГЭ: как пишется выделенное слово —': '14-topshiriq: ajratilgan soʻz qanday yoziladi —',
    'слитно или раздельно': 'qoʻshibmi yoki ajratib',
    '? Наречия из навигатора ФИПИ.': '? Rasmiy navigator ravishlari.',
    'Пары': 'Juftliklar',
    'Слова — из навигатора ФИПИ к ЕГЭ-2026 ·': 'Soʻzlar — rasmiy imtihon navigatoridan ·',
    'Тренажёр суффиксов': 'Suffikslar trenajyori',
    'в суффикс — после ответа тренажёр покажет правило.': 'suffiksga — javobdan soʻng trenajyor qoidani koʻrsatadi.',
    'Слова: задания линии 11 ЕГЭ (ФИПИ) ·': 'Soʻzlar: 11-yoʻnalish topshiriqlari (rasmiy baza) ·',
    'НЕ с разными частями речи': 'Turli soʻz turkumlari bilan НЕ',
    'НЕ (НИ) слитно или раздельно': 'НЕ (НИ) qoʻshib yoki ajratib',
    '— после ответа тренажёр покажет верное написание и правило.': '— javobdan soʻng trenajyor toʻgʻri yozilishini va qoidani koʻrsatadi.',
    'Части речи:': 'Soʻz turkumlari:',
    'Правила: НЕ и НИ с частями речи': 'Qoidalar: soʻz turkumlari bilan НЕ va НИ',
    'Предложения — из банка линии 13: реальные ЕГЭ, ФИПИ и EduSAT Academy ·': 'Gaplar — 13-yoʻnalish bankidan: real imtihonlar, rasmiy baza va EduSAT Academy ·',
    'Тренажёр ударений': 'Urgʻu trenajyori',
    'нажмите на ударную гласную': 'urgʻuli unlini bosing',
    '— при ошибке тренажёр покажет верное ударение.': '— xato boʻlsa trenajyor toʻgʻri urgʻuni koʻrsatadi.',
    'Весь орфоэпический список': 'Butun orfoepik roʻyxat',
    'Источник слов: «Орфоэпический список — 2026» ФИПИ (Навигатор самостоятельной подготовки к ЕГЭ) ·': 'Soʻzlar manbai: rasmiy «Orfoepik roʻyxat» ·',
    'Части речи по контексту': 'Kontekst boʻyicha soʻz turkumlari',
    'определите часть речи': 'soʻz turkumini aniqlang',
    'выделенного слова — после ответа тренажёр покажет разряд.': 'ajratilgan soʻzning — javobdan soʻng trenajyor maʼno turini koʻrsatadi.',
    'С контекстом': 'Kontekst bilan',
    'Разряды — по таблицам навигатора ФИПИ к ЕГЭ-2026 ·': 'Turlar — rasmiy imtihon navigatori jadvallari boʻyicha ·',
    'вставьте подходящий пароним': 'mos paronimni qoʻying',
    '— после ответа тренажёр покажет значения всех слов группы.': '— javobdan soʻng trenajyor guruhdagi barcha soʻzlarning maʼnosini koʻrsatadi.',
    'Все группы паронимов': 'Barcha paronimlar guruhlari',
    'Группы паронимов — по словнику ФИПИ ·': 'Paronimlar guruhlari — rasmiy lugʻat boʻyicha ·',
    'Сколько запятых': 'Nechta vergul',
    'сколько запятых': 'nechta vergul',
    'нужно поставить в предложении? После ответа тренажёр расставит их.': 'gapda qoʻyish kerak? Javobdan soʻng trenajyor ularni joylashtiradi.',
    'Все предложения тренажёра': 'Trenajyorning barcha gaplari',
    'Предложения — из заданий ФИПИ к ЕГЭ ·': 'Gaplar — rasmiy imtihon topshiriqlaridan ·',
    'Морфологические нормы': 'Morfologik meʼyorlar',
    'вставьте слово в верной форме': 'soʻzni toʻgʻri shaklda qoʻying',
    '— после ответа тренажёр покажет правило и пример.': '— javobdan soʻng trenajyor qoida va misolni koʻrsatadi.',
    'Все части речи': 'Barcha soʻz turkumlari',
    'Все формы по темам': 'Mavzular boʻyicha barcha shakllar',
    'Задания — по банку линии 7: реальные ЕГЭ, ФИПИ и EduSAT Academy ·': 'Topshiriqlar — 7-yoʻnalish bankidan: real imtihonlar, rasmiy baza va EduSAT Academy ·',
    'Средства выразительности': 'Tasviriy vositalar',
    'какое средство подчёркнуто в контексте': 'kontekstda qaysi vosita ajratib koʻrsatilgan',
    '— после ответа тренажёр объяснит, почему.': '— javobdan soʻng trenajyor nega ekanini tushuntiradi.',
    'Все средства тренажёра': 'Trenajyorning barcha vositalari',
    'Задания — по банку линии 22 (реальные ЕГЭ, ФИПИ и EduSAT Academy) ·': 'Topshiriqlar — 22-yoʻnalish bankidan (real imtihonlar, rasmiy baza va EduSAT Academy) ·',
    'Вводные и лжевводные слова': 'Kirish soʻzlar va soxta kirish soʻzlar',
    'вводное слово или нет': 'kirish soʻzmi yoki yoʻq',
    '— после ответа тренажёр покажет запятые и правило.': '— javobdan soʻng trenajyor vergullar va qoidani koʻrsatadi.',
    'Роль постоянная': 'Doimiy vazifa',
    'Постоянная роль': 'Doimiy vazifa',
    'Роль от контекста': 'Kontekstga bogʻliq vazifa',
    'От контекста': 'Kontekstga koʻra',
    'Вводное': 'Kirish soʻz',
    'Задания — по банку линии 18 (реальные ЕГЭ, ФИПИ и EduSAT Academy) и колоде «Умного повторения» EduSAT Academy ·': 'Topshiriqlar — 18-yoʻnalish banki va EduSAT Academy «Aqlli takrorlash» toʻplamidan ·',
    'Грамматические ошибки': 'Grammatik xatolar',
    'найдите грамматическую ошибку': 'grammatik xatoni toping',
    'или убедитесь, что её нет, — после ответа тренажёр покажет исправление и правило.': 'yoki xato yoʻqligiga ishonch hosil qiling — javobdan soʻng trenajyor tuzatish va qoidani koʻrsatadi.',
    'Типы ошибок:': 'Xato turlari:',
    'Типы ошибок задания 8': '8-topshiriq xato turlari',
    'Предложения — из банка линии 8: реальные ЕГЭ, ФИПИ и EduSAT Academy ·': 'Gaplar — 8-yoʻnalish bankidan: real imtihonlar, rasmiy baza va EduSAT Academy ·',
    'допишите пропущенное слово': 'tushirib qoldirilgan soʻzni yozib toʻldiring',
    'во фразеологизме — подсказкой служит его значение.': 'frazeologizmda — uning maʼnosi yordam beradi.',
    'Выражение': 'Ibora',
    'Значение': 'Maʼno',
    'Все фразеологизмы тренажёра': 'Trenajyorning barcha frazeologizmlari',
    'Список — навигатор ФИПИ к ЕГЭ-2026 ·': 'Roʻyxat — rasmiy imtihon navigatoridan ·',

    // Remaining exact DOM fragments, titles & cheat-sheet paragraphs
    'Синтез белка': 'Oqsil sintezi',
    'Аэробы и анаэробы': 'Aeroblar va anaeroblar',
    'ЭO': 'EM',
    'ЭО': 'EM',
    'до': 'gacha',
    '- и': '- va',
    'или': 'yoki',
    ', у 3': ', 3n da',
    '№ группы − 8': 'guruh raqami − 8',
    ') и VI (SO': ') va VI (SO',
    'от −4 до +4': '−4 dan +4 gacha',
    'имеют одну и ту же степень окисления:': 'bir xil oksidlanish darajasiga ega:',
    'ЕГЭ по химии, задание 29 · по конспекту EduSAT Academy «ОВР (29 линия)» · EduSAT Academy': 'Kimyo, 29-topshiriq · EduSAT Academy «OQR (29-yoʻnalish)» konspekti boʻyicha · EduSAT Academy',
    ': сначала решите утверждения, в которых уверены. Уже нашли два верных — остальные не выбираем, даже если в каком-то сомневаетесь. Три утверждения точно не следуют из данных — значит, оставшиеся два и есть ответ.': ': avval ishonchingiz komil boʻlgan mulohazalarni belgilang. Ikkita toʻgʻrisini topdingizmi — qolganlarida ikkilansangiz ham tanlamang. Uchta mulohaza maʼlumotlardan aniq kelib chiqmaydi — demak, qolgan ikkitasi javobdir.',
    'Нуклеиновая кислота — только один тип, ДНК или РНК, — в белковом капсиде; у сложных вирусов поверх него суперкапсид с шипами. Виден только в электронный микроскоп.': 'Nuklein kislota — faqat bitta turi, DNK yoki RNK — oqsil kapsidi ichida joylashgan; murakkab viruslarda uning ustida tikanli superkapsid boʻladi. Faqat elektron mikroskopda koʻrinadi.',
    'Формы: кокки (диплококки, стрептококки, стафилококки), палочки, вибрионы, спириллы, спирохеты (тонкие извитые клетки: бледная трепонема, боррелия). Бактериальные заболевания лечат антибиотиками.': 'Shakllari: kokklar (diplokokklar, streptokokklar, stafilokokklar), tayoqchalar, vibrionlar, spirillalar, spiroxetalar (ingichka buralgan hujayralar: oqish treponema, borreliya). Bakterial kasalliklar antibiotiklar bilan davolanadi.',
    'Антибиотики действуют на структуры бактерий — клеточную стенку, рибосомы 70S, их ферменты. У вирусов этих структур нет, поэтому вирусные болезни антибиотиками не лечат.': 'Antibiotiklar bakteriyalar tuzilmalariga — hujayra devoriga, 70S ribosomalariga va fermentlariga taʼsir qiladi. Viruslarda bu tuzilmalar yoʻq, shuning uchun virusli kasalliklar antibiotiklar bilan davolanmaydi.',
    '— гомологи лежат парами, биваленты (профаза I, метафаза I); к полюсам расходятся двухроматидные хромосомы (анафаза I); в ядре двухроматидные без гомологов (телофаза I,': '— gomologlar juft boʻlib yotadi, bivalentlar (profaza I, metafaza I); qutblarga ikki xromatidali xromosomalar ajraladi (anafaza I); yadroda gomologlarsiz ikki xromatidali xromosomalar boʻladi (telofaza I,',
    'гаплоидной клетки: рисунки одинаковые, решает условие. Клетка исходно диплоидная — мейоз II (гомологи разошлись в мейозе I), исходно гаплоидная — митоз (гаплоидная клетка мейозом не делится).': 'gaploid hujayraning boʻlinishi rasmda bir xil koʻrinadi, masalani shart hal qiladi. Hujayra dastlab diploid boʻlsa — meyoz II (gomologlar meyoz I da ajralgan), dastlab gaploid boʻlsa — mitoz (gaploid hujayra meyoz bilan boʻlinmaydi).',
    'Вероятность — доля нужных потомков, десятичной дробью: Aa × Aa → 0,75 с доминантным признаком, Aa × aa → 0,5. Гетерозигота Aa даёт 2 типа гамет, гомозиготы AA и aa — 1.': 'Ehtimollik — kerakli avlodlar ulushi, oʻnli kasrda: Aa × Aa → 0,75 dominant belgili, Aa × aa → 0,5. Aa geterozigota 2 xil gameta, AA va aa gomozigotalar 1 xil gameta hosil qiladi.',
    'Гибель — какая часть особей этого генотипа погибает (в % от особей генотипа или в особях). Приток — сколько особей этого генотипа приходит извне (в % от численности популяции или в особях). Доли считаются сразу после этого, без скрещивания.': 'Nobud boʻlish — shu genotipdagi individlarning qancha qismi halok boʻladi (genotip individlaridan % da yoki sonda). Oqim — shu genotipdagi qancha individ tashqaridan qoʻshiladi (populyatsiya sonidan % da yoki sonda). Ulushlar shundan darhol keyin, chatishtirishsiz hisoblanadi.',
    'Как решать: у растения определите, видоизменение какого органа перед вами — корня, побега или листа; у животных — один ли у них тип. Одно и то же — гомологичные, разное при одной функции — аналогичные. Похожий вид и общая функция сами по себе ничего не решают.': 'Qanday yechiladi: oʻsimlikda qarshingizdagi organ qaysi organning shakl oʻzgarishi — ildiz, novda yoki barg ekanligini aniqlang; hayvonlarda esa ularning bir tipga mansubligini tekshiring. Bir xil kelib chiqish — gomologik, bitta vazifada turlicha kelib chiqish — analogik. Oʻxshash tashqi koʻrinish va umumiy vazifa oʻz-oʻzidan hech narsani hal qilmaydi.',
    'Как решать: вспомните, к какому отряду относится насекомое, — тип превращения один у всего отряда. Полное превращение — у жуков, двукрылых, перепончатокрылых, бабочек и блох. Неполное — у стрекоз, прямокрылых, равнокрылых, клопов, тараканов, вшей, богомолов и термитов.': 'Qanday yechiladi: hasharot qaysi turkumga kirishini eslang — rivojlanish turi butun turkumda bir xil. Toʻliq rivojlanish — qoʻngʻizlar, ikki qanotlilar, pardaqanotlilar, kapalaklar va burgalarda. Chala rivojlanish — ninachilar, toʻgʻriqanotlilar, tengqanotlilar, qandalalar, suvaraklar, bitlar, beshiktervatarlar va termitlarda.',
    '— способность атома смещать к себе электроны других атомов. Атом с большей электроотрицательностью притягивает электронную плотность и получает частичный отрицательный заряд δ−, другой атом — частичный положительный заряд δ+. Самый электроотрицательный элемент — фтор.': '— atomning boshqa atomlar elektronlarini oʻziga tortish qobiliyati. Elektrmanfiyligi katta atom elektron zichlikni tortib, qisman manfiy δ− zaryad oladi, ikkinchi atom esa qisman musbat δ+ zaryadga ega boʻladi. Eng elektrmanfiy element — ftor.',
    'степень окисления положительна и равна номеру группы: B +3 (III группа), C +4 (IV), N +5 (V). Исключения: кислород (VI группа) — высшая +2, фтор (VII) — 0, железо (VIII) — +6, медь (I) — +2.': 'oksidlanish darajasi musbat va guruh raqamiga teng: B +3 (III guruh), C +4 (IV), N +5 (V). Istisnolar: kislorod (VI guruh) — eng yuqori +2, ftor (VII) — 0, temir (VIII) — +6, mis (I) — +2.',
    'Комплексное соединение — так же: внешняя сфера даёт заряд комплексного иона, а по нему находят центральный атом. Группа OH в комплексе — гидроксид-ион с зарядом −1.': 'Kompleks birikmada ham shunday: tashqi sfera kompleks ion zaryadini beradi, uning boʻyicha markaziy atom topiladi. Kompleksdagi OH guruhi — zaryadi −1 boʻlgan gidroksid-iondir.',
    'Сумма степеней окисления всех атомов по-прежнему 0. Степень окисления углерода бывает любой — от −4 до +4, а валентность углерода в органических веществах всегда IV.': 'Barcha atomlar oksidlanish darajalari yigʻindisi avvalgidek 0 ga teng. Uglerodning oksidlanish darajasi −4 dan +4 gacha har qanday boʻlishi mumkin, organik moddalardagi valentligi esa har doim IV.',
    '— способность атомов химических элементов образовывать определённое число химических связей с атомами других химических элементов: в H–Cl у хлора одна связь (валентность I), в H–O–H у кислорода две (II), в NH': '— kimyoviy element atomlarining boshqa kimyoviy element atomlari bilan maʼlum sondagi kimyoviy bogʻlar hosil qilish qobiliyati: H–Cl da xlor bitta bogʻ (valentligi I), H–O–H da kislorod ikkita (II), NH',
    ': возбуждённого состояния нет (на внешнем уровне нет свободных орбиталей), три неспаренных электрона — валентность III; за счёт неподелённой пары — ещё одна связь по донорно-акцепторному механизму, валентность IV (NH': ': qoʻzgʻalgan holati yoʻq (tashqi pogʻonada boʻsh orbitallar mavjud emas), uchta juftlashmagan elektron — valentligi III; boʻlinmagan elektron jufti hisobiga donor-akseptor mexanizmi boʻyicha yana bitta bogʻ hosil qiladi, valentligi IV (NH',
    'образованы атомами одного химического элемента: металлы, неметаллы, благородные газы. Аллотропия — несколько простых веществ одного элемента: C — графит, алмаз, фуллерен C': 'bitta kimyoviy element atomlaridan tashkil topgan: metallar, nometallar, inert gazlar. Allotropiya — bir elementning bir nechta oddiy modda hosil qilishi: C — grafit, olmos, fulleren C',
    'состоят из атомов двух или нескольких химических элементов: оксиды, гидроксиды (основания, амфотерные гидроксиды, кислородсодержащие кислоты), кислоты, соли и бинарные вещества.': 'ikki yoki undan ortiq kimyoviy element atomlaridan tuzilgan: oksidlar, gidroksidlar (asoslar, amfoter gidroksidlar, kislorodli kislotalar), kislotalar, tuzlar va binar moddalar.',
    'Реакции: конспекты EduSAT Academy по химическим свойствам оснований, кислот, солей и оксидов; банк заданий EduSAT Academy — линии 6–9, 29 и 31 (реальный ЕГЭ, ФИПИ, сборник Добротина) ·': 'Reaksiyalar: EduSAT Academy asoslar, kislotalar, tuzlar va oksidlar xossalari konspektlari; EduSAT Academy topshiriqlar banki — 6–9, 29 va 31-yoʻnalishlar ·',

    // Placeholders, Tooltips (title) & ARIA Labels
    'буквы А, У, Г, Ц': 'A, U, G, C harflari',
    'например, 1000': 'masalan, 1000',
    'Все симуляции, анимации и тренажёры': 'Barcha simulyatsiyalar, animatsiyalar va trenajyorlar',
    'Скорость симуляции': 'Simulyatsiya tezligi',
    'Скорость анимации': 'Animatsiya tezligi',
    'Скорость опыта': 'Tajriba tezligi',
    'Показывать или скрывать пояснения': 'Izohlarni koʻrsatish yoki yashirish',
    'Длина раунда': 'Raund uzunligi',
    'Настройки раунда': 'Raund sozlamalari',
    'Тема': 'Mavzu',
    'Шаг назад (←)': 'Bir qadam orqaga (←)',
    'Начать сначала': 'Boshidan boshlash',
    'Начать сначала (клавиша R)': 'Boshidan boshlash (R tugmasi)',
    'Начать реакцию сначала': 'Reaksiyani boshidan boshlash',
    'Вернуться на шаг назад': 'Bir qadam orqaga qaytish',
    'Вернуться на шаг назад (←)': 'Bir qadam orqaga qaytish (←)',
    'Вернуться к предыдущему этапу (←)': 'Oldingi bosqichga qaytish (←)',
    'Вернуться к предыдущему вопросу (←)': 'Oldingi savolga qaytish (←)',
    'К началу вопроса (←)': 'Savol boshiga (←)',
    'К прошлому вопросу (←)': 'Oldingi savolga (←)',
    'Назад: к началу вопроса': 'Orqaga: savol boshiga',
    'Выберите, что происходит дальше на каждом шаге': 'Har bir qadamda keyin nima sodir boʻlishini tanlang',
    'Выберите, что произойдёт дальше на каждом шаге': 'Har bir qadamda keyin nima sodir boʻlishini tanlang',
    'Очистить сохранённую статистику': 'Saqlangan statistikani tozalash',
    'Очистить сохранённую статистику по всем словам': 'Barcha soʻzlar boʻyicha statistikani tozalash',
    'Очистить сохранённую статистику по всем заданиям': 'Barcha topshiriqlar boʻyicha statistikani tozalash',
    'Очистить сохранённую статистику по всем примерам': 'Barcha misollar boʻyicha statistikani tozalash',
    'Очистить сохранённую статистику по всем органам': 'Barcha organlar boʻyicha statistikani tozalash',
    'Очистить сохранённую статистику по всем случаям': 'Barcha holatlar boʻyicha statistikani tozalash',
    'Очистить сохранённую статистику по всем экспериментам': 'Barcha eksperimentlar boʻyicha statistikani tozalash',
    'Очистить сохранённую статистику по всем парам': 'Barcha juftliklar boʻyicha statistikani tozalash',
    'Очистить сохранённую статистику по всем предложениям': 'Barcha gaplar boʻyicha statistikani tozalash',
    'Очистить сохранённую статистику по всем выражениям': 'Barcha iboralar boʻyicha statistikani tozalash',
    'Очистить сохранённую статистику по всем названиям': 'Barcha nomlar boʻyicha statistikani tozalash',
    'Очистить сохранённую статистику по всем веществам': 'Barcha moddalar boʻyicha statistikani tozalash',
    'Очистить сохранённую статистику по всем реакциям': 'Barcha reaksiyalar boʻyicha statistikani tozalash',
    'Приблизить (+)': 'Yaqinlashtirish (+)',
    'Отдалить (−)': 'Uzoqlashtirish (−)',
    'Отдалить': 'Uzoqlashtirish',
    'Закрыть (Esc)': 'Yopish (Esc)',
    'Показать опыт ещё раз (R)': 'Tajribani yana koʻrsatish (R)',
    'Показать разбор ещё раз (R)': 'Tahlilni yana koʻrsatish (R)',
    'Пауза (пробел)': 'Pauza (boʻsh joy)',
    'Этапы опыта': 'Tajriba bosqichlari',
    'Этапы': 'Bosqichlar',
    'Плоскость среза': 'Kesim tekisligi',
    'Цифры': 'Raqamlar',
    'Шаги': 'Qadamlar',
    'Клавиатура формулы': 'Formula klaviaturasi',
    'Поле ответа': 'Javob maydoni',
    'Справочные таблицы': 'Maʼlumot jadvallari',
    'Как решать': 'Qanday yechish kerak',
    'Режим прохождения': 'Oʻtish rejimi',
    'Стадии реакции': 'Reaksiya bosqichlari',
    'Справка: свойства классов, растворимость, ряд активности': 'Maʼlumotnoma: sinflar xossalari, eruvchanlik, aktivlik qatori',
    'Справка: классы веществ по конспекту': 'Maʼlumotnoma: konspekt boʻyicha moddalar sinflari',
    'Правила определения степеней окисления': 'Oksidlanish darajasini aniqlash qoidalari',
    'По правилу Марковникова': 'Markovnikov qoidasi boʻyicha',
    'Против правила Марковникова': 'Markovnikov qoidasiga qarshi',
    'Реакция Вагнера': 'Vagner reaksiyasi',
    'Реакция Кучерова': 'Kucherov reaksiyasi',
    'Реакция Коновалова': 'Konovalov reaksiyasi',
    'Риформинг': 'Riforming',
    'Из карбида кальция': 'Kalsiy karbiddan',
    'Удвоение ацетилена': 'Atsetilenning dimerlanishi',
    'Утроение: реакция Зелинского': 'Trimerlanish: Zelinskiy reaksiyasi',
    'Только алкины с концевой тройной связью': 'Faqat uchki uch bogʻli alkinlar',
    'Аммиачный раствор оксида серебра': 'Kumush oksidining ammiakli eritmasi',
    'Исходные вещества — формулами': 'Boshlangʻich moddalar — formulalar bilan',
    'Исходные вещества — названиями': 'Boshlangʻich moddalar — nomlar bilan',
    'Формулы и названия вперемешку': 'Formulalar va nomlar aralash',
    'Даны исходные вещества — выберите продукты': 'Boshlangʻich moddalar berilgan — mahsulotlarni tanlang',
    'Пропущен окислитель, восстановитель или среда': 'Oksidlovchi, qaytaruvchi yoki muhit tushirib qoldirilgan',
    'Пропущено несколько веществ': 'Bir nechta modda tushirib qoldirilgan',
    'Выбрать вещества из вариантов': 'Variantlardan moddalarni tanlash',
    'Написать формулы на своей клавиатуре': 'Klaviaturada formulalarni yozish',
    'Скачать таблицу переходов в PDF': 'Oʻtishlar jadvalini PDF da yuklab olish',
    'Исходный ракурс (Home)': 'Dastlabki rakurs (Home)',
    'Скрыть описание (Esc)': 'Tavsifni yashirish (Esc)',
    'Вернуть исходный вид (R)': 'Dastlabki koʻrinishga qaytarish (R)',
    'Вся система (0)': 'Butun sistema (0)',
    'Глаз целиком (0)': 'Butun koʻz (0)',
    'Сердце целиком (0)': 'Butun yurak (0)',
    'Модель целиком (0)': 'Butun model (0)',
    'Скорость: в 8 раз медленнее': 'Tezlik: 8 barobar sekin',
    'Скорость: в 4 раза медленнее': 'Tezlik: 4 barobar sekin',
    'Скорость: в 2 раза медленнее': 'Tezlik: 2 barobar sekin',
    'Скорость: как в жизни': 'Tezlik: hayotdagidek',
    'Каждый антикодон — от 3′ к 5′: так тРНК стоит над иРНК': 'Har bir antikodon — 3′ dan 5′ ga: tRNK iRNK ustida shunday turadi',
    'Каждый антикодон — от 5′ к 3′, как в задаче: тРНК развернётся над кодоном': 'Har bir antikodon — 5′ dan 3′ ga, masaladagidek: tRNK kodon ustiga aylanib oʻrnashadi',
    'Отменить последнее (←)': 'Oxirgisini bekor qilish (←)',
    'Задача с начала': 'Masalani boshidan boshlash',
    'Ползунок к началу (R)': 'Surish tugmasini boshiga qaytarish (R)',
    'К хроматину': 'Xromatinga',
    'К хромосоме': 'Xromosomaga',
    'Смотреть процесс по шагам': 'Jarayonni bosqichma-bosqich koʻrish',
    'Смотреть по шагам: кнопка внизу — следующее действие': 'Bosqichma-bosqich koʻrish: pastdagi tugma — keyingi harakat',
    'На каждом шаге выберите, что произойдёт дальше': 'Har bir qadamda keyin nima sodir boʻlishini tanlang',
    'Путь глюкозы по шагам': 'Glyukoza yoʻli bosqichma-bosqich',
    'Вся клетка (0)': 'Butun hujayra (0)',
    'Вернуться к клетке (Esc)': 'Hujayraga qaytish (Esc)'
  };

  // Case-insensitive lookup table (keys length >= 3) so Title Case / lowercase both match cleanly
  var EXACT_UZ_LOWER = {};
  function indexKey(k, v) {
    EXACT_UZ[k] = v;
    var ck = cleanKey(k);
    if (ck && ck !== k && !EXACT_UZ[ck]) {
      EXACT_UZ[ck] = v.replace(/\s*\n\s*/g, ' ').trim();
    }
    if (k && k.length >= 3) {
      var lowK = k.toLowerCase();
      if (!EXACT_UZ_LOWER[lowK]) {
        EXACT_UZ_LOWER[lowK] = v;
      }
    }
    if (ck && ck.length >= 3) {
      var lowCk = ck.toLowerCase();
      if (!EXACT_UZ_LOWER[lowCk]) {
        EXACT_UZ_LOWER[lowCk] = EXACT_UZ[ck] || v;
      }
    }
  }
  for (var ek in EXACT_UZ) {
    if (Object.prototype.hasOwnProperty.call(EXACT_UZ, ek)) {
      indexKey(ek, EXACT_UZ[ek]);
    }
  }
  var REGEX_UZ = [];

  /* --------------------------------------------------------------------------
     2. Systematic Chemical Nomenclature Translator (RU -> O'Z)
     -------------------------------------------------------------------------- */
  var CHEM_CATIONS = {
    'натрия': 'natriy', 'калия': 'kaliy', 'лития': 'litiy', 'рубидия': 'rubidiy', 'цезия': 'seziy', 'франция': 'fransiy',
    'аммония': 'ammoniy', 'кальция': 'kalsiy', 'магния': 'magniy', 'бария': 'bariy', 'стронция': 'stronsiy', 'бериллия': 'berilliy',
    'алюминия': 'alyuminiy', 'цинка': 'rux', 'меди': 'mis', 'железа': 'temir', 'хрома': 'xrom', 'марганца': 'marganets',
    'свинца': 'qoʻrgʻoshin', 'олова': 'qalay', 'серебра': 'kumush', 'золота': 'oltin', 'ртути': 'simob',
    'никеля': 'nikel', 'кобальта': 'kobalt', 'висмута': 'vismut', 'сурьмы': 'surma', 'мышьяка': 'mishyak',
    'водорода': 'vodorod', 'углерода': 'uglerod', 'кремния': 'kremniy', 'азота': 'azot', 'фосфора': 'fosfor',
    'серы': 'oltingugurt', 'хлора': 'xlor', 'брома': 'brom', 'иода': 'yod', 'йода': 'yod', 'фтора': 'ftor',
    'бора': 'bor', 'селена': 'selen', 'теллура': 'tellur', 'титана': 'titan', 'ванадия': 'vanadiy', 'вольфрама': 'volfram',
    'метила': 'metil', 'этила': 'etil'
  };

  var CHEM_ANIONS = {
    'оксид': 'oksid', 'монооксид': 'monooksid', 'диоксид': 'dioksid', 'триоксид': 'trioksid', 'пероксид': 'peroksid', 'надпероксид': 'superoksid',
    'гидроксид': 'gidroksid', 'оксогидроксид': 'oksogidroksid', 'гидрид': 'gidrid',
    'фторид': 'ftorid', 'хлорид': 'xlorid', 'бромид': 'bromid', 'иодид': 'yodid', 'йодид': 'yodid',
    'сульфид': 'sulfid', 'гидросульфид': 'gidrosulfid', 'нитрид': 'nitrid', 'фосфид': 'fosfid',
    'карбид': 'karbid', 'силицид': 'silitsid', 'борид': 'borid', 'ацетиленид': 'atsetilenid',
    'сульфат': 'sulfat', 'гидросульфат': 'gidrosulfat', 'сульфит': 'sulfit', 'гидросульфит': 'gidrosulfit', 'тиосульфат': 'tiosulfat',
    'нитрат': 'nitrat', 'нитрит': 'nitrit', 'карбонат': 'karbonat', 'гидрокарбонат': 'gidrokarbonat',
    'фосфат': 'fosfat', 'ортофосфат': 'ortofosfat', 'метафосфат': 'metafosfat', 'гидрофосфат': 'gidrofosfat', 'дигидрофосфат': 'digidrofosfat',
    'фосфит': 'fosfit', 'гипофосфит': 'gipofosfit', 'силикат': 'silikat', 'метасиликат': 'metasilikat',
    'хромат': 'xromat', 'дихромат': 'dixromat', 'хромит': 'xromit', 'манганат': 'manganat', 'перманганат': 'permanganat',
    'феррат': 'ferrat', 'феррит': 'ferrit', 'алюминат': 'alyuminat', 'метаалюминат': 'metaalyuminat',
    'цинкат': 'sinkat', 'бериллат': 'berillat', 'плюмбат': 'plyumbat', 'станнат': 'stannat', 'борат': 'borat', 'тетраборат': 'tetraborat',
    'гипохлорит': 'gipoxlorit', 'хлорит': 'xlorit', 'хлорат': 'xlorat', 'перхлорат': 'perxlorat',
    'гипобромит': 'gipobromit', 'бромит': 'bromit', 'бромат': 'bromat', 'гипоиодит': 'gipoyodit', 'иодат': 'yodat', 'периодат': 'peryodat',
    'селенит': 'selenit', 'селенат': 'selenat', 'цианид': 'sianid', 'роданид': 'rodanid',
    'ацетат': 'atsetat', 'формиат': 'formiat', 'оксалат': 'oksalat', 'стеарат': 'stearat', 'пальмитат': 'palmitat', 'олеат': 'oleat',
    'бензоат': 'benzoat', 'фенолят': 'fenolyat', 'метилат': 'metilat', 'этилат': 'etilat',
    'гидроксихлорид': 'gidroksixlorid', 'гидроксокарбонат': 'gidroksokarbonat',
    'тетрагидроксоалюминат': 'tetragidroksoalyuminat', 'тетрагидроксоцинкат': 'tetragidroksosinkat', 'гексагидроксохромат': 'geksagidroksoxromat'
  };

  var CHEM_ACIDS = {
    'серная': 'sulfat', 'сернистая': 'sulfit', 'сероводородная': 'sulfid',
    'азотная': 'nitrat', 'азотистая': 'nitrit',
    'соляная': 'xlorid', 'хлороводородная': 'xlorid',
    'хлорноватистая': 'gipoxlorit', 'хлористая': 'xlorit', 'хлорноватая': 'xlorat', 'хлорная': 'perxlorat',
    'бромоводородная': 'bromid', 'иодоводородная': 'yodid', 'йодоводородная': 'yodid',
    'фтороводородная': 'ftorid', 'плавиковая': 'ftorid',
    'фосфорная': 'fosfat', 'ортофосфорная': 'ortofosfat', 'метафосфорная': 'metafosfat', 'фосфористая': 'fosfit',
    'угольная': 'karbonat', 'кремниевая': 'silikat', 'метакремниевая': 'metasilikat',
    'борная': 'borat', 'хромовая': 'xromat', 'дихромовая': 'dixromat', 'марганцевая': 'permanganat',
    'уксусная': 'sirka', 'муравьиная': 'chumoli', 'щавелевая': 'oksalat', 'бензойная': 'benzoy',
    'стеариновая': 'stearin', 'пальмитиновая': 'palmitin', 'олеиновая': 'olein', 'молочная': 'sut', 'аминоуксусная': 'aminosirka'
  };

  var CHEM_HYDRIDES = {
    'фтороводород': 'vodorod ftorid', 'хлороводород': 'vodorod xlorid',
    'бромоводород': 'vodorod bromid', 'иодоводород': 'vodorod yodid',
    'сероводород': 'vodorod sulfid', 'селеноводород': 'vodorod selenid'
  };

  var ANION_RE = new RegExp(
    '(^|[^\\u0400-\\u04FF])(' + Object.keys(CHEM_ANIONS).join('|') + ')\\s+(' + Object.keys(CHEM_CATIONS).join('|') + ')(\\s*\\([IVX]+\\))?(?=[^\\u0400-\\u04FF]|$)',
    'gi'
  );
  var ACID_RE = new RegExp(
    '(^|[^\\u0400-\\u04FF])(' + Object.keys(CHEM_ACIDS).join('|') + ')\\s+кислота(?=[^\\u0400-\\u04FF]|$)',
    'gi'
  );
  var HYDRIDE_RE = new RegExp(
    '(^|[^\\u0400-\\u04FF])(' + Object.keys(CHEM_HYDRIDES).join('|') + ')(?=[^\\u0400-\\u04FF]|$)',
    'gi'
  );

  function translateChemInString(str) {
    var out = str;
    out = out.replace(ANION_RE, function (full, pre, an, cat, val) {
      var aUz = CHEM_ANIONS[an.toLowerCase()];
      var cUz = CHEM_CATIONS[cat.toLowerCase()];
      if (!aUz || !cUz) return full;
      var combined = cUz + (val ? val.replace(/\s+/g, '') : '') + ' ' + aUz;
      if (an[0] === an[0].toUpperCase() && an[0] !== an[0].toLowerCase()) {
        combined = combined.charAt(0).toUpperCase() + combined.slice(1);
      }
      return pre + combined;
    });
    out = out.replace(ACID_RE, function (full, pre, acidAdj) {
      var kUz = CHEM_ACIDS[acidAdj.toLowerCase()];
      if (!kUz) return full;
      var res = kUz + ' kislota';
      if (acidAdj[0] === acidAdj[0].toUpperCase() && acidAdj[0] !== acidAdj[0].toLowerCase()) {
        res = res.charAt(0).toUpperCase() + res.slice(1);
      }
      return pre + res;
    });
    out = out.replace(HYDRIDE_RE, function (full, pre, h) {
      var hUz = CHEM_HYDRIDES[h.toLowerCase()];
      if (!hUz) return full;
      if (h[0] === h[0].toUpperCase() && h[0] !== h[0].toLowerCase()) {
        return pre + hUz.charAt(0).toUpperCase() + hUz.slice(1);
      }
      return pre + hUz;
    });
    return out;
  }

  /* --------------------------------------------------------------------------
     3. Phrase Rules for Dynamic Sentences & Structured Labels
     -------------------------------------------------------------------------- */
  var TITLE_SUFFIX_RE = /\s+—\s+(симуляция|тренажёр|калькулятор)\s+для\s+подготовки\s+к\s+ЕГЭ(?:-\d+)?\s+в\s+лаборатории\s+(?:NeoFamily|EduSAT Academy)$/i;

  var PHRASE_RULES = [
    [/—\s*симуляция\s+для\s+подготовки\s+к\s+ЕГЭ(?:-\d+)?\s+в\s+лаборатории\s+(?:NeoFamily|EduSAT Academy)/gi, '— EduSAT Academy interaktiv simulyatsiyasi'],
    [/—\s*тренажёр\s+для\s+подготовки\s+к\s+ЕГЭ(?:-\d+)?\s+в\s+лаборатории\s+(?:NeoFamily|EduSAT Academy)/gi, '— EduSAT Academy interaktiv trenajyori'],
    [/—\s*калькулятор\s+для\s+подготовки\s+к\s+ЕГЭ(?:-\d+)?\s+в\s+лаборатории\s+(?:NeoFamily|EduSAT Academy)/gi, '— EduSAT Academy interaktiv kalkulyatori'],
    [/в\s+лаборатории\s+(?:NeoFamily|EduSAT Academy)/gi, 'EduSAT Academy laboratoriyasida'],
    [/Банк\s+заданий\s+(?:NeoFamily|EduSAT Academy)/gi, 'EduSAT Academy topshiriqlar banki'],
    [/Примеры\s+—\s+из\s+банка\s+заданий\s+(?:NeoFamily|EduSAT Academy):\s+сначала\s+ФИПИ\s*\(реальный\s+ЕГЭ\)/gi, 'Misollar — EduSAT Academy bazasidan: avval rasmiy imtihon namunalari'],
    [/Задание\s+было\s+на\s+ЕГЭ-(\d+)/gi, 'Topshiriq $1-yilgi imtihonda tushgan'],
    [/Задание\s+(\d+)\s+ЕГЭ(?:-\d+)?\s*:/gi, '$1-topshiriq:'],
    [/задание\s+(\d+)\s+ЕГЭ(?:-\d+)?/gi, '$1-topshiriq'],
    [/ЕГЭ-(\d+),\s*основная\s+волна/gi, 'YDI-$1, asosiy bosqich'],
    [/ЕГЭ-(\d+)/gi, 'YDI-$1'],
    [/подготовка\s+к\s+ЕГЭ/gi, 'imtihonga tayyorgarlik'],
    [/ФИПИ\s*\(реальный\s+ЕГЭ\)/gi, 'rasmiy imtihon bazasi'],
    [/открытый\s+банк\s+ФИПИ/gi, 'ochiq topshiriqlar banki'],
    [/сборник\s+Д\.\s*Ю\.\s*Добротина/gi, 'D. Y. Dobrotin toʻplami'],
    [/по\s+примеру\s+из\s+таблицы\s+назовите/gi, 'jadvaldagi misol boʻyicha ayting'],
    [/признак\s+живого,\s*уровень,\s*раздел\s+или\s+метод\s+биологии/gi, 'tiriklik belgisi, daraja, boʻlim yoki biologiya metodi'],
    [/независимую\s+и\s+зависимую\s+переменные/gi, 'mustaqil va bogʻliq oʻzgaruvchilarni'],
    [/независимая\s+переменная/gi, 'mustaqil oʻzgaruvchi'],
    [/зависимая\s+переменная/gi, 'bogʻliq oʻzgaruvchi'],
    [/отрицательный\s+контроль/gi, 'salbiy nazorat'],
    [/нулевая\s+гипотеза/gi, 'nol gipoteza'],
    [/выберите\s+вариант/gi, 'variantni tanlang'],
    [/выберите\s+ответ/gi, 'javobni tanlang'],
    [/следующий\s+вопрос/gi, 'keyingi savol'],
    [/предыдущий\s+вопрос/gi, 'oldingi savol'],
    [/правильный\s+ответ/gi, 'toʻgʻri javob'],
    [/ваш\s+ответ/gi, 'sizning javobingiz'],
    [/из\s+ряда\s+элементов/gi, 'elementlar qatoridan'],
    [/высшая\s+и\s+низшая\s+степень\s+окисления/gi, 'eng yuqori va eng quyi oksidlanish darajasi'],
    [/степень\s+окисления/gi, 'oksidlanish darajasi'],
    [/массовая\s+доля/gi, 'massa ulushi'],
    [/количество\s+вещества/gi, 'modda miqdori'],
    [/реакция\s+ионного\s+обмена/gi, 'ion almashinuv reaksiyasi'],
    [/окислительно-восстановительная\s+реакция/gi, 'oksidlanish-qaytarilish reaksiyasi']
  ];

  // Safe scientific / domain / UI acronyms that are ALWAYS valid to translate inside any non-rus string
  var SAFE_ACRONYMS = {
    'АТФ': 'ATF', 'АДФ': 'ADF', 'АМФ': 'AMF',
    'иРНК': 'iRNK', 'тРНК': 'tRNK', 'рРНК': 'rRNK',
    'ДНК': 'DNK', 'РНК': 'RNK',
    'НАД·Н': 'NAD·H', 'НАДН': 'NADH', 'НАД': 'NAD', 'ФАД': 'FAD',
    'ЭПС': 'EPT', 'ОВР': 'OQR', 'ЕГЭ': 'YDI', 'ВИЧ': 'OIV',
    'АУГ': 'AUG', 'УАА': 'UAA', 'УАГ': 'UAG', 'УГА': 'UGA',
    'дАТФ': 'dATF', 'дТТФ': 'dTTF', 'дГТФ': 'dGTF', 'дЦТФ': 'dCTF',
    'УТФ': 'UTF', 'ГТФ': 'GTF', 'ЦТФ': 'CTF',
    'ФИПИ': 'rasmiy baza',
    'EduSAT': 'EduSAT',
    'NeoFamily': 'EduSAT Academy'
  };

  // Word-level map WITHOUT isolated Russian function words (в, на, и, с, к, от, до, по, из, для, без, при, или, но, да, нет)
  // so untranslated Russian clauses never become broken Russo-Uzbek!
  var WORD_MAP = {
    'биология': 'biologiya', 'химия': 'kimyo', 'физика': 'fizika', 'русский': 'rus', 'язык': 'tili',
    'центрифугирование': 'sentrifugalash', 'хроматография': 'xromatografiya', 'электрофорез': 'elektroforez',
    'осмос': 'osmos', 'диффузия': 'diffuziya', 'плазмолиз': 'plazmoliz', 'тургор': 'turgor', 'гемолиз': 'gemoliz',
    'фагоцитоз': 'fagotsitoz', 'экзоцитоз': 'ekzotsitoz', 'эндоцитоз': 'endotsitoz', 'эндосимбиоз': 'endosimbioz',
    'репликация': 'replikatsiya', 'транскрипция': 'transkripsiya', 'трансляция': 'translyatsiya',
    'цитоскелет': 'sitoskelet', 'гликолиз': 'glikoliz', 'брожение': 'bijgʻish', 'фотосинтез': 'fotosintez',
    'аэробы': 'aeroblar', 'анаэробы': 'anaeroblar', 'эмбриогенез': 'embriogenez', 'гаметогенез': 'gametogenez',
    'хроматин': 'xromatin', 'углеводы': 'uglevodlar', 'электролиз': 'elektroliz',
    'алканы': 'alkanlar', 'алкены': 'alkenlar', 'алкины': 'alkinlar', 'паронимы': 'paronimlar',
    'ударения': 'urgʻular', 'фразеологизмы': 'frazeologizmlar', 'эмульгация': 'emulgatsiya',
    'симуляция': 'simulyatsiya', 'тренажёр': 'trenajyor', 'тренажер': 'trenajyor', 'лаборатория': 'laboratoriya',
    'клетка': 'hujayra', 'клетки': 'hujayrasi', 'клеточный': 'hujayraviy', 'клеточная': 'hujayraviy',
    'ядро': 'yadro', 'ядра': 'yadro', 'цитоплазма': 'sitoplazma', 'мембрана': 'membrana', 'мембраны': 'membranasi',
    'органоид': 'organoid', 'органоиды': 'organoidlar', 'митохондрия': 'mitoxondriya', 'митохондрии': 'mitoxondriyalar',
    'хлоропласт': 'xloroplast', 'хлоропласты': 'xloroplastlar', 'рибосома': 'ribosoma', 'рибосомы': 'ribosomalar',
    'лизосома': 'lizosoma', 'вакуоль': 'vakuol', 'белок': 'oqsil', 'белки': 'oqsillar', 'белка': 'oqsilning',
    'фермент': 'ferment', 'ферменты': 'fermentlar', 'субстрат': 'substrat', 'кофермент': 'koferment', 'ингибитор': 'ingibitor',
    'продукт': 'mahsulot', 'продукты': 'mahsulotlar', 'реакция': 'reaksiya', 'реакции': 'reaksiyasi', 'уравнение': 'tenglama',
    'скорость': 'tezlik', 'температура': 'harorat', 'давление': 'bosim', 'концентрация': 'konsentratsiya',
    'раствор': 'eritma', 'раствора': 'eritma', 'растворы': 'eritmalar', 'вода': 'suv', 'воды': 'suvning', 'водой': 'suv bilan',
    'соль': 'tuz', 'соли': 'tuzlar', 'кислота': 'kislota', 'кислоты': 'kislotalar', 'щёлочь': 'ishqor', 'щелочь': 'ishqor',
    'основание': 'asos', 'оксид': 'oksid', 'газ': 'gaz', 'осадок': 'choʻkma', 'ион': 'ion', 'ионы': 'ionlar',
    'атом': 'atom', 'атомы': 'atomlar', 'молекула': 'molekula', 'молекулы': 'molekulalar', 'молекул': 'molekulalari',
    'электрон': 'elektron', 'электроны': 'elektronlar', 'связь': 'bogʻ', 'связи': 'bogʻlar',
    'энергия': 'energiya', 'теплота': 'issiqlik', 'масса': 'massa', 'массу': 'massasi', 'объём': 'hajm', 'объем': 'hajm',
    'ошибка': 'xato', 'ошибки': 'xatolar', 'ошибок': 'xato', 'вопрос': 'savol', 'вопросы': 'savollar',
    'ответ': 'javob', 'ответы': 'javoblar', 'правильно': 'toʻgʻri', 'верно': 'toʻgʻri', 'неверно': 'notoʻgʻri',
    'пример': 'misol', 'примеры': 'misollar', 'задание': 'topshiriq', 'задания': 'topshiriqlar', 'задача': 'masala', 'задачи': 'masalalar',
    'шаг': 'qadam', 'этап': 'bosqich', 'фаза': 'faza', 'уровень': 'daraja', 'раздел': 'boʻlim', 'метод': 'metod',
    'признак': 'belgi', 'процесс': 'jarayon', 'результат': 'natija', 'итог': 'yakun', 'вывод': 'xulosa',
    'раунд': 'raund', 'серия': 'seriya', 'время': 'vaqt', 'счёт': 'hisob', 'прогресс': 'natija',
    'следующий': 'keyingi', 'следующая': 'keyingi', 'предыдущий': 'oldingi', 'предыдущая': 'oldingi',
    'показать': 'koʻrsatish', 'скрыть': 'yashirish', 'выбрать': 'tanlash', 'выберите': 'tanlang', 'проверить': 'tekshirish',
    'добавить': 'qoʻshish', 'удалить': 'oʻchirish', 'изменить': 'oʻzgartirish', 'сбросить': 'tiklash', 'начать': 'boshlash',
    'запустить': 'ishga tushirish', 'остановить': 'toʻxtatish', 'продолжить': 'davom etish',
    'влево': 'chapga', 'вправо': 'oʻngga', 'слева': 'chapda', 'справа': 'oʻngda', 'сверху': 'yuqorida', 'снизу': 'pastda',
    'больше': 'koʻproq', 'меньше': 'kamroq', 'равно': 'teng', 'одинаково': 'bir xil',
    'высокий': 'yuqori', 'низкий': 'past', 'сильный': 'kuchli', 'слабый': 'kuchsiz',
    'живой': 'tirik', 'природа': 'tabiat', 'организм': 'organizm', 'организмы': 'organizmlar',
    'растение': 'oʻsimlik', 'растения': 'oʻsimliklar', 'животное': 'hayvon', 'животные': 'hayvonlar',
    'человек': 'odam', 'ткань': 'toʻqima', 'ткани': 'toʻqimalar', 'орган': 'organ', 'органы': 'organlar',
    'сердце': 'yurak', 'лёгкие': 'oʻpka', 'легкие': 'oʻpka', 'желудок': 'oshqozon', 'печень': 'jigar',
    'почка': 'buyrak', 'почки': 'buyraklar', 'кишка': 'ichak', 'мозг': 'miya', 'глаз': 'koʻz',
    'мышца': 'mushak', 'кровь': 'qon', 'нерв': 'nerv', 'кость': 'suyak',
    'генотип': 'genotip', 'фенотип': 'fenotip', 'ген': 'gen', 'гены': 'genlar', 'аллель': 'allel',
    'хромосома': 'xromosoma', 'хромосомы': 'xromosomalar', 'хроматида': 'xromatida', 'гамета': 'gameta', 'гаметы': 'gametalar',
    'зигота': 'zigota', 'доминантный': 'dominant', 'рецессивный': 'retsessiv', 'скрещивание': 'chatishtirish',
    'наследование': 'irsiylanish', 'мутация': 'mutatsiya', 'эволюция': 'evolyutsiya', 'экология': 'ekologiya',
    'популяция': 'populyatsiya', 'вид': 'tur', 'среда': 'muhit', 'фактор': 'omil',
    'слово': 'soʻz', 'слова': 'soʻzlar', 'слов': 'ta soʻz', 'предложение': 'gap', 'предложения': 'gaplar', 'предложений': 'ta gap',
    'буква': 'harf', 'букву': 'harfni', 'гласная': 'unli', 'согласная': 'undosh',
    'приставка': 'old qoʻshimcha', 'корень': 'oʻzak', 'суффикс': 'suffiks', 'окончание': 'qoʻshimcha',
    'существительное': 'ot', 'прилагательное': 'sifat', 'глагол': 'feʼl', 'причастие': 'sifatdosh',
    'деепричастие': 'ravishdosh', 'наречие': 'ravish', 'местоимение': 'olmosh', 'предлог': 'koʻmakchi',
    'союз': 'bogʻlovchi', 'частица': 'yuklama', 'запятая': 'vergul', 'правило': 'qoida', 'исключение': 'istisno',
    // Chemical elements (for standalone labels)
    'алюминий': 'alyuminiy', 'железо': 'temir', 'сера': 'oltingugurt', 'калий': 'kaliy',
    'кальций': 'kalsiy', 'магний': 'magniy', 'серебро': 'kumush', 'натрий': 'natriy',
    'литий': 'litiy', 'рубидий': 'rubidiy', 'цезий': 'seziy', 'бериллий': 'berilliy',
    'барий': 'bariy', 'углерод': 'uglerod', 'марганец': 'marganets', 'хром': 'xrom',
    'свинец': 'qoʻrgʻoshin', 'фосфор': 'fosfor', 'иод': 'yod', 'фтор': 'ftor',
    'водород': 'vodorod', 'кислород': 'kislorod', 'азот': 'azot', 'хлор': 'xlor', 'бром': 'brom',
    'медь': 'mis', 'цинк': 'rux', 'кремний': 'kremniy', 'пропан': 'propan', 'бутан': 'butan',
    'пентан': 'pentan', 'гексан': 'geksan', 'гептан': 'geptan', 'бензол': 'benzol', 'толуол': 'toluol',
    'метанол': 'metanol', 'этанол': 'etanol', 'метиламин': 'metilamin', 'формальдегид': 'formaldegid',
    'ацетальдегид': 'atsetaldegid', 'малахит': 'malaxit'
  };

  var MOL_LETTERS = { 'А': 'A', 'У': 'U', 'Г': 'G', 'Ц': 'C', 'Т': 'T' };

  var trCache = new Map();

  function cleanKey(str) {
    return str.replace(/\u00AD/g, '').replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function lookupExact(trimmed) {
    if (EXACT_UZ[trimmed]) return EXACT_UZ[trimmed];
    if (trimmed.length >= 3) {
      var low = trimmed.toLowerCase();
      if (EXACT_UZ_LOWER[low]) {
        var val = EXACT_UZ_LOWER[low];
        if (trimmed[0] === trimmed[0].toUpperCase() && trimmed[0] !== trimmed[0].toLowerCase()) {
          return val.charAt(0).toUpperCase() + val.slice(1);
        }
        return val;
      }
    }
    return null;
  }

  function translateText(raw) {
    if (!raw || typeof raw !== 'string') return raw;
    if (!CYR_RE.test(raw)) return raw;

    var cached = trCache.get(raw);
    if (cached !== undefined) return cached;

    var lead = (/^\s*/.exec(raw) || [''])[0];
    var trail = (/\s*$/.exec(raw) || [''])[0];
    var rawTrim = raw.replace(/\u00AD/g, '').replace(/\u00A0/g, ' ').trim();
    if (rawTrim && EXACT_UZ[rawTrim]) {
      var resRaw = lead + EXACT_UZ[rawTrim] + trail;
      trCache.set(raw, resRaw);
      return resRaw;
    }

    var trimmed = cleanKey(raw);
    if (!trimmed) return raw;

    // 0. Molecular biology nucleotide letters (А, Г, Ц, У, Т)
    if (IS_MOL_BIO && trimmed.length === 1 && MOL_LETTERS[trimmed]) {
      var resMol = lead + MOL_LETTERS[trimmed] + trail;
      trCache.set(raw, resMol);
      return resMol;
    }

    // 1. Direct / case-insensitive exact lookup
    var exact = lookupExact(trimmed);
    if (exact) {
      var res1 = lead + exact + trail;
      trCache.set(raw, res1);
      return res1;
    }

    // 1.25 Domain regex template rules
    for (var rx = 0; rx < REGEX_UZ.length; rx++) {
      var rule = REGEX_UZ[rx];
      if (rule[0].test(trimmed)) {
        var rRx = trimmed.replace(rule[0], rule[1]);
        if (rRx !== trimmed) {
          var rRxOut = lead + rRx + trail;
          trCache.set(raw, rRxOut);
          return rRxOut;
        }
      }
    }

    // 1.5 Handle long page titles ending with " — симуляция/тренажёр/калькулятор для подготовки к ЕГЭ..."
    var m;
    if ((m = TITLE_SUFFIX_RE.exec(trimmed))) {
      var headTitle = trimmed.slice(0, m.index).trim();
      var kindWord = m[1].toLowerCase();
      var kindUz = kindWord === 'тренажёр' ? 'EduSAT Academy interaktiv trenajyori'
        : kindWord === 'калькулятор' ? 'EduSAT Academy interaktiv kalkulyatori'
        : 'EduSAT Academy interaktiv simulyatsiyasi';
      var titleUz = translateText(headTitle) + ' — ' + kindUz;
      var resTitle = lead + titleUz + trail;
      trCache.set(raw, resTitle);
      return resTitle;
    }

    // 1.75 Handle leading/trailing UI arrows & icons (→, ←, ▶, ↻, ✓, ✗)
    if ((m = /^([←↻✓✗▶•·]\s+)?(.+?)(\s+[→←▶↻])?$/.exec(trimmed)) && (m[1] || m[3]) && m[2]) {
      var innerCore = m[2].trim();
      if (innerCore && innerCore !== trimmed && CYR_RE.test(innerCore)) {
        var trCore = translateText(innerCore);
        if (!CYR_RE.test(trCore)) {
          var rArr = lead + (m[1] || '') + trCore + (m[3] || '') + trail;
          trCache.set(raw, rArr);
          return rArr;
        }
      }
    }

    // 2. Dynamic structured patterns
    if ((m = /^из\s+(\d+)$/i.exec(trimmed))) {
      var rIz = lead + m[1] + ' tadan' + trail;
      trCache.set(raw, rIz);
      return rIz;
    }
    if ((m = /^(\d+)\s+из\s+(\d+)$/.exec(trimmed))) {
      var r = lead + m[2] + ' tadan ' + m[1] + '-si' + trail;
      trCache.set(raw, r);
      return r;
    }
    if ((m = /^Шаг\s+(\d+)(?:\s+из\s+(\d+))?$/i.exec(trimmed))) {
      var r2 = lead + (m[2] ? m[2] + ' tadan ' + m[1] + '-qadam' : m[1] + '-qadam') + trail;
      trCache.set(raw, r2);
      return r2;
    }
    if ((m = /^в\s+(?:списке|наборе|банке|раунде):\s*(\d+)\s*(слов|слова|слово|примеров|примера|заданий|задания|задач|задачи|предложений|предложения|болезней|органов|веществ|вещества|вещество|случаев|случая|реакций|реакции|названий|названия|пар|пары)?$/i.exec(trimmed))) {
      var ctxLabel = /списке/i.test(trimmed) ? 'roʻyxatda'
        : /раунде/i.test(trimmed) ? 'raundda'
        : /банке/i.test(trimmed) ? 'bankda'
        : 'toʻplamda';
      var noun = m[2] || '';
      var nounUz = /слов/i.test(noun) ? 'ta soʻz'
        : /предлож/i.test(noun) ? 'ta gap'
        : /пример/i.test(noun) ? 'ta misol'
        : /болезн/i.test(noun) ? 'ta kasallik'
        : /орган/i.test(noun) ? 'ta organ'
        : /веществ/i.test(noun) ? 'ta modda'
        : /случа/i.test(noun) ? 'ta holat'
        : /реакц/i.test(noun) ? 'ta reaksiya'
        : /назван/i.test(noun) ? 'ta nom'
        : /пар/i.test(noun) ? 'ta juftlik'
        : /задач/i.test(noun) ? 'ta masala'
        : /задан/i.test(noun) ? 'ta topshiriq' : 'ta';
      var r3 = lead + ctxLabel + ': ' + m[1] + (nounUz ? ' ' + nounUz : '') + trail;
      trCache.set(raw, r3);
      return r3;
    }
    if ((m = /^на\s+уровне:\s*(\d+)\s*(реакций|реакции|заданий|задач|примеров)?$/i.exec(trimmed))) {
      var uNoun = m[2] || '';
      var uUz = /реакц/i.test(uNoun) ? 'ta reaksiya'
        : /задач/i.test(uNoun) ? 'ta masala'
        : /пример/i.test(uNoun) ? 'ta misol' : 'ta topshiriq';
      var rLvl = lead + 'bosqichda: ' + m[1] + ' ' + uUz + trail;
      trCache.set(raw, rLvl);
      return rLvl;
    }
    if ((m = /^(.+?)\s+([\d.,]+)\s*(об\/мин|кДж|моль|мин|сек|нм|мМ|МПа|атм|кг|мг|мл|г|л|усл\.\s*ед\.)$/i.exec(trimmed))) {
      var leftPart = translateText(m[1]);
      var unitKey = m[3].replace(/\s+/g, ' ');
      var unitPart = EXACT_UZ[unitKey] || EXACT_UZ_LOWER[unitKey.toLowerCase()] || m[3];
      var r4 = lead + leftPart + ' ' + m[2] + ' ' + unitPart + trail;
      trCache.set(raw, r4);
      return r4;
    }
    if ((m = /^([\d.,]+)\s*(об\/мин|кДж|моль|мин|сек|нм|мМ|МПа|атм|кг|мг|мл|г|л|усл\.\s*ед\.)$/i.exec(trimmed))) {
      var unitKey2 = m[2].replace(/\s+/g, ' ');
      var unitPart2 = EXACT_UZ[unitKey2] || EXACT_UZ_LOWER[unitKey2.toLowerCase()] || m[2];
      var r5 = lead + m[1] + ' ' + unitPart2 + trail;
      trCache.set(raw, r5);
      return r5;
    }

    // 3. Phrase rules + Systematic chemical nomenclature
    var out = trimmed;
    for (var i = 0; i < PHRASE_RULES.length; i++) {
      out = out.replace(PHRASE_RULES[i][0], PHRASE_RULES[i][1]);
    }
    out = translateChemInString(out);

    var exactAfter = lookupExact(out);
    if (exactAfter) {
      var r6 = lead + exactAfter + trail;
      trCache.set(raw, r6);
      return r6;
    }

    // 4. Compound title / colon splitting (guard against half-translated hybrids)
    if ((m = /^(.+?)\s+—\s+(.+)$/.exec(out))) {
      var leftT = lookupExact(m[1]) || (m[1].indexOf(' — ') === -1 ? translateText(m[1]) : m[1]);
      var rightT = lookupExact(m[2]) || (m[2].indexOf(' — ') === -1 ? translateText(m[2]) : m[2]);
      if (!CYR_RE.test(leftT) && !CYR_RE.test(rightT)) {
        var combinedDash = lead + leftT + ' — ' + rightT + trail;
        trCache.set(raw, combinedDash);
        return combinedDash;
      }
    }
    if ((m = /^([^:]{2,60}):\s+(.+)$/.exec(out))) {
      var headUz = lookupExact(m[1]);
      if (headUz) {
        var rightColon = lookupExact(m[2]) || translateText(m[2]);
        var combinedColon = lead + headUz + ': ' + rightColon + trail;
        trCache.set(raw, combinedColon);
        return combinedColon;
      }
    }

    // 5. Safe acronyms & attached numbers+units (never leaves broken prepositions)
    out = out.replace(/[А-Яа-яЁёA-Za-z·]+/g, function (tok) {
      if (SAFE_ACRONYMS[tok]) return SAFE_ACRONYMS[tok];
      return tok;
    });
    out = out
      .replace(/(\d)\s*об\/мин(?![А-Яа-яЁёA-Za-z])/g, '$1 ayl/daq')
      .replace(/(\d)\s*кДж(?![А-Яа-яЁёA-Za-z])/g, '$1 kJ')
      .replace(/(\d)\s*моль(?![А-Яа-яЁёA-Za-z])/g, '$1 mol')
      .replace(/(\d)\s*мин(?![А-Яа-яЁёA-Za-z])/g, '$1 daq')
      .replace(/(\d)\s*сек(?![А-Яа-яЁёA-Za-z])/g, '$1 son')
      .replace(/(\d)\s*нм(?![А-Яа-яЁёA-Za-z])/g, '$1 nm')
      .replace(/(\d)\s*мМ(?![А-Яа-яЁёA-Za-z])/g, '$1 mM')
      .replace(/(\d)\s*МПа(?![А-Яа-яЁёA-Za-z])/g, '$1 MPa')
      .replace(/(\d)\s*кг(?![А-Яа-яЁёA-Za-z])/g, '$1 kg')
      .replace(/(\d)\s*мг(?![А-Яа-яЁёA-Za-z])/g, '$1 mg')
      .replace(/(\d)\s*мл(?![А-Яа-яЁёA-Za-z])/g, '$1 ml')
      .replace(/(\d)\s*г(?![А-Яа-яЁёA-Za-z])/g, '$1 g')
      .replace(/(\d)\s*л(?![А-Яа-яЁёA-Za-z])/g, '$1 l');

    // 6. Guarded Word-level translation:
    // Only substitute WORD_MAP words if every remaining Cyrillic word >= 2 chars is known
    // OR it's a compact label (<= 3 Cyrillic words with high hit ratio) so prose isn't half-baked!
    var cyrWords = out.match(/[А-Яа-яЁё]+(?:-[А-Яа-яЁё]+)*/g) || [];
    if (cyrWords.length > 0) {
      var hits = 0;
      for (var w = 0; w < cyrWords.length; w++) {
        if (WORD_MAP[cyrWords[w].toLowerCase()]) hits++;
      }
      if (hits === cyrWords.length || (cyrWords.length <= 2 && hits >= 1)) {
        out = out.replace(/[А-Яа-яЁё]+(?:-[А-Яа-яЁё]+)*/g, function (word) {
          var low = word.toLowerCase();
          if (WORD_MAP[low]) {
            var uz = WORD_MAP[low];
            if (word[0] === word[0].toUpperCase() && word[0] !== word[0].toLowerCase()) {
              return uz.charAt(0).toUpperCase() + uz.slice(1);
            }
            return uz;
          }
          return word;
        });
      }
    }

    var finalStr = lead + out + trail;
    if (trCache.size > 4000) trCache.clear();
    trCache.set(raw, finalStr);
    return finalStr;
  }

  /* --------------------------------------------------------------------------
     Element Protection (Scripts, 3D Base64 Data, Russian-Trainer Target Words)
     -------------------------------------------------------------------------- */
  var SKIP_TAGS = {
    SCRIPT: 1,
    STYLE: 1,
    NOSCRIPT: 1,
    TEXTAREA: 1,
    CODE: 1,
    PRE: 1,
    TEMPLATE: 1
  };

  function isProtectedElement(el) {
    if (!el || el.nodeType !== 1) return false;
    var cur = el;
    while (cur && cur.nodeType === 1) {
      if (SKIP_TAGS[cur.tagName]) return true;
      if (cur.hasAttribute('data-ed-no-tr') || cur.classList.contains('ed-sim-lang-switch')) return true;
      if (cur.isContentEditable) return true;
      if (IS_RUS_TRAINER) {
        if (cur.matches('#word, .word, .wordbox, #question, .qbox, #ctx, .ctx, #phr, #clueText, .mistakes, #doneMistakes, .letters, #letters, #sentence, .sentence, .example-word')) {
          return true;
        }
        if (RUS_WORD_OPT_SLUGS[SLUG] && cur.matches('#opts, .opts')) {
          return true;
        }
      }
      cur = cur.parentElement;
    }
    return false;
  }

  var INLINE_ONLY_TAGS = { B: 1, STRONG: 1, I: 1, EM: 1, U: 1, SUB: 1, SUP: 1, CODE: 1, SMALL: 1, MARK: 1, ABBR: 1, BR: 1, SPAN: 1 };
  function isInlineProseContainer(el) {
    if (!el || el.nodeType !== 1 || el.children.length === 0) return false;
    var tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG' || tag === 'TABLE' || tag === 'UL' || tag === 'OL') return false;
    var desc = el.getElementsByTagName('*');
    for (var i = 0; i < desc.length; i++) {
      var d = desc[i];
      if (!INLINE_ONLY_TAGS[d.tagName]) return false;
      if (d.id || d.hasAttribute('onclick') || (d.className && typeof d.className === 'string' && d.className.indexOf('kbd') >= 0)) return false;
    }
    return true;
  }

  function translateHtmlProse(rawHtml) {
    if (!rawHtml || !CYR_RE.test(rawHtml)) return null;
    var norm = cleanKey(rawHtml.replace(/&nbsp;/gi, ' ').replace(/&shy;/gi, ''));
    var hit = lookupExact(norm);
    if (hit) return hit;
    for (var i = 0; i < REGEX_UZ.length; i++) {
      if (REGEX_UZ[i][0].test(norm)) {
        var rep = norm.replace(REGEX_UZ[i][0], REGEX_UZ[i][1]);
        if (rep !== norm) return rep;
      }
    }
    return null;
  }

  function applyTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    var parent = node.parentElement;
    if (!parent || isProtectedElement(parent)) return;

    var curVal = node.nodeValue;
    if (currentLang === 'uz') {
      if (node.__edUz === curVal && typeof node.__edRu === 'string') return;
      if (!CYR_RE.test(curVal)) return;
      var ruVal = (node.__edUz === curVal && typeof node.__edRu === 'string') ? node.__edRu : curVal;
      var trVal = cleanKey(ruVal);
      var uzVal;
      if ((trVal === 'пробел' || trVal === 'Пробел') && (parent.tagName === 'KBD' || parent.classList.contains('kbd'))) {
        uzVal = ruVal.replace(trVal, trVal[0] === 'П' ? 'Probel' : 'probel');
      } else {
        uzVal = translateText(ruVal);
      }
      node.__edRu = ruVal;
      node.__edUz = uzVal;
      if (curVal !== uzVal) {
        node.nodeValue = uzVal;
      }
    } else {
      if (typeof node.__edRu === 'string' && curVal !== node.__edRu) {
        node.nodeValue = node.__edRu;
      }
    }
  }

  var TRANS_ATTRS = ['title', 'placeholder', 'aria-label', 'alt', 'label'];
  function applyElementAttrs(el) {
    if (!el || el.nodeType !== 1 || isProtectedElement(el)) return;
    if (!el.__edRuAttrs) el.__edRuAttrs = {};
    for (var i = 0; i < TRANS_ATTRS.length; i++) {
      var attr = TRANS_ATTRS[i];
      if (!el.hasAttribute(attr)) continue;
      var val = el.getAttribute(attr);
      if (currentLang === 'uz') {
        if (!CYR_RE.test(val)) continue;
        if (!(attr in el.__edRuAttrs)) el.__edRuAttrs[attr] = val;
        var uz = translateText(el.__edRuAttrs[attr]);
        if (uz !== val) el.setAttribute(attr, uz);
      } else if (attr in el.__edRuAttrs) {
        if (val !== el.__edRuAttrs[attr]) el.setAttribute(attr, el.__edRuAttrs[attr]);
      }
    }
    if (el.tagName === 'INPUT' && (el.type === 'button' || el.type === 'submit' || el.type === 'reset')) {
      var v = el.value || '';
      if (currentLang === 'uz') {
        if (CYR_RE.test(v)) {
          if (!('value' in el.__edRuAttrs)) el.__edRuAttrs.value = v;
          var uzV = translateText(el.__edRuAttrs.value);
          if (uzV !== v) el.value = uzV;
        }
      } else if ('value' in el.__edRuAttrs && v !== el.__edRuAttrs.value) {
        el.value = el.__edRuAttrs.value;
      }
    }
  }

  var docTitleRu = null;
  function applyDocumentTitle() {
    if (typeof document.title !== 'string') return;
    if (currentLang === 'uz') {
      if (CYR_RE.test(document.title)) {
        if (!docTitleRu) docTitleRu = document.title;
        var nextTitle = translateText(docTitleRu);
        if (document.title !== nextTitle) document.title = nextTitle;
      }
    } else if (docTitleRu && document.title !== docTitleRu) {
      document.title = docTitleRu;
    }
  }

  var nativeInnerHtmlDesc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');

  var isApplying = false;
  function tryInlineHtmlSwap(el) {
    if (!el || el.nodeType !== 1 || isProtectedElement(el)) return false;
    if (currentLang === 'uz') {
      if (el.__edRuHtml && el.innerHTML !== el.__edRuHtml) return false;
      if (isInlineProseContainer(el)) {
        var curH = el.innerHTML;
        var uzH = translateHtmlProse(curH);
        if (uzH && uzH !== curH && nativeInnerHtmlDesc && nativeInnerHtmlDesc.set) {
          el.__edRuHtml = curH;
          nativeInnerHtmlDesc.set.call(el, uzH);
          return true;
        }
      }
    } else if (typeof el.__edRuHtml === 'string') {
      if (nativeInnerHtmlDesc && nativeInnerHtmlDesc.set && el.innerHTML !== el.__edRuHtml) {
        nativeInnerHtmlDesc.set.call(el, el.__edRuHtml);
      }
      return true;
    }
    return false;
  }

  function walkAndTranslate(root) {
    if (!root || isApplying) return;
    isApplying = true;
    try {
      applyDocumentTitle();
      if (root.nodeType === 3) {
        applyTextNode(root);
        return;
      }
      if (root.nodeType === 1) {
        if (isProtectedElement(root)) return;
        applyElementAttrs(root);
        if (tryInlineHtmlSwap(root)) return;
      }
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
      var node;
      while ((node = walker.nextNode())) {
        if (node.nodeType === 3) {
          applyTextNode(node);
        } else if (node.nodeType === 1) {
          applyElementAttrs(node);
          tryInlineHtmlSwap(node);
        }
      }
    } finally {
      isApplying = false;
    }
  }

  /* --------------------------------------------------------------------------
     Hook Node.prototype.textContent & Element.prototype.innerHTML Setters
     -------------------------------------------------------------------------- */
  var nativeTextDesc = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
  if (nativeTextDesc && nativeTextDesc.set && nativeTextDesc.configurable) {
    Object.defineProperty(Node.prototype, 'textContent', {
      configurable: true,
      enumerable: nativeTextDesc.enumerable,
      get: function () {
        return nativeTextDesc.get.call(this);
      },
      set: function (val) {
        var s = (val == null) ? '' : String(val);
        if (this.nodeType === 1 && !isApplying && !isProtectedElement(this) && CYR_RE.test(s)) {
          if (currentLang === 'uz') {
            var uz = translateText(s);
            if (
              this.__edLastRaw === s &&
              this.__edLastUz === uz &&
              this.childNodes.length === 1 &&
              this.firstChild &&
              this.firstChild.nodeType === 3 &&
              this.firstChild.nodeValue === uz
            ) {
              return;
            }
            this.__edLastRaw = s;
            this.__edLastUz = uz;
            nativeTextDesc.set.call(this, uz);
            if (this.firstChild && this.firstChild.nodeType === 3) {
              this.firstChild.__edRu = s;
              this.firstChild.__edUz = uz;
            }
            return;
          } else {
            this.__edLastRaw = s;
          }
        }
        nativeTextDesc.set.call(this, val);
      }
    });
  }

  if (nativeInnerHtmlDesc && nativeInnerHtmlDesc.set && nativeInnerHtmlDesc.configurable) {
    Object.defineProperty(Element.prototype, 'innerHTML', {
      configurable: true,
      enumerable: nativeInnerHtmlDesc.enumerable,
      get: function () {
        return nativeInnerHtmlDesc.get.call(this);
      },
      set: function (val) {
        var s = (val == null) ? '' : String(val);
        if (!isApplying && this.nodeType === 1 && !isProtectedElement(this) && CYR_RE.test(s)) {
          if (currentLang === 'uz') {
            var directProse = translateHtmlProse(s);
            if (directProse) {
              this.__edRuHtml = s;
              nativeInnerHtmlDesc.set.call(this, directProse);
              return;
            }
          } else {
            delete this.__edRuHtml;
          }
        }
        nativeInnerHtmlDesc.set.call(this, val);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Hook Canvas 2D Context (fillText, strokeText, measureText)
     -------------------------------------------------------------------------- */
  if (window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype) {
    var ctxProto = window.CanvasRenderingContext2D.prototype;
    var origFillText = ctxProto.fillText;
    var origStrokeText = ctxProto.strokeText;
    var origMeasureText = ctxProto.measureText;

    ctxProto.fillText = function (text, x, y, maxWidth) {
      var s = (text == null) ? '' : String(text);
      if (currentLang === 'uz' && CYR_RE.test(s)) s = translateText(s);
      return arguments.length >= 4
        ? origFillText.call(this, s, x, y, maxWidth)
        : origFillText.call(this, s, x, y);
    };
    ctxProto.strokeText = function (text, x, y, maxWidth) {
      var s = (text == null) ? '' : String(text);
      if (currentLang === 'uz' && CYR_RE.test(s)) s = translateText(s);
      return arguments.length >= 4
        ? origStrokeText.call(this, s, x, y, maxWidth)
        : origStrokeText.call(this, s, x, y);
    };
    ctxProto.measureText = function (text) {
      var s = (text == null) ? '' : String(text);
      if (currentLang === 'uz' && CYR_RE.test(s)) s = translateText(s);
      return origMeasureText.call(this, s);
    };
  }

  /* --------------------------------------------------------------------------
     Hook HTMLIFrameElement.prototype.srcdoc (for diffusion / osmosis inner docs)
     -------------------------------------------------------------------------- */
  var srcdocDesc = window.HTMLIFrameElement && Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'srcdoc');
  if (srcdocDesc && srcdocDesc.set && srcdocDesc.configurable) {
    Object.defineProperty(HTMLIFrameElement.prototype, 'srcdoc', {
      configurable: true,
      enumerable: srcdocDesc.enumerable,
      get: function () {
        return srcdocDesc.get.call(this);
      },
      set: function (html) {
        var str = String(html || '');
        if (str.indexOf('/assets/edusat-sim-lang.js') === -1) {
          var packScripts = '';
          try {
            var docScripts = document.querySelectorAll('script[src*="/assets/edusat-sim-lang-"]');
            for (var ps = 0; ps < docScripts.length; ps++) {
              var psSrc = docScripts[ps].getAttribute('src');
              if (psSrc) packScripts += '<script src="' + psSrc.replace(/"/g, '&quot;') + '"></script>';
            }
          } catch (e) {}
          var inject = '<script>window.__EDUSAT_SIM_SLUG=' + JSON.stringify(SLUG) + ';window.__EDUSAT_NESTED=true;</script><script src="/assets/edusat-sim-lang.js"></script>' + packScripts;
          if (/<script[^>]+src=["']\/assets\/theme\.js["'][^>]*>\s*<\/script>/i.test(str)) {
            str = str.replace(/(<script[^>]+src=["']\/assets\/theme\.js["'][^>]*>\s*<\/script>)/i, '$1' + inject);
          } else if (/<head[^>]*>/i.test(str)) {
            str = str.replace(/(<head[^>]*>)/i, '$1' + inject);
          } else {
            str = inject + str;
          }
          str = str.replace(/Лаборатория\s+NeoFamily|NeoFamily/gi, 'EduSAT Academy');
          str = str.replace(/href="https?:\/\/lab\.neofamily\.ru\/"/gi, 'href="/"');
        }
        return srcdocDesc.set.call(this, str);
      }
    });
  }

  /* --------------------------------------------------------------------------
     MutationObserver & Language Switching API
     -------------------------------------------------------------------------- */
  var moPending = false;
  var moRoots = [];
  function flushMo() {
    moPending = false;
    if (currentLang !== 'uz') {
      moRoots.length = 0;
      return;
    }
    var list = moRoots.splice(0, moRoots.length);
    for (var i = 0; i < list.length; i++) {
      if (list[i] && (list[i] === document.body || document.documentElement.contains(list[i]))) {
        walkAndTranslate(list[i]);
      }
    }
  }

  var observer = window.MutationObserver ? new MutationObserver(function (records) {
    if (isApplying || currentLang !== 'uz') return;
    for (var i = 0; i < records.length; i++) {
      var rec = records[i];
      if (rec.type === 'characterData') {
        applyTextNode(rec.target);
      } else if (rec.type === 'childList') {
        for (var j = 0; j < rec.addedNodes.length; j++) {
          var an = rec.addedNodes[j];
          if (an.nodeType === 3) applyTextNode(an);
          else if (an.nodeType === 1 && !isProtectedElement(an)) {
            if (moRoots.indexOf(an) === -1) moRoots.push(an);
          }
        }
      } else if (rec.type === 'attributes') {
        applyElementAttrs(rec.target);
      }
    }
    if (moRoots.length && !moPending) {
      moPending = true;
      queueMicrotask ? queueMicrotask(flushMo) : setTimeout(flushMo, 0);
    }
  }) : null;

  function setLanguage(nextLang, persist) {
    var normalized = (nextLang === 'uz') ? 'uz' : 'ru';
    currentLang = normalized;
    document.documentElement.lang = normalized;
    document.documentElement.setAttribute('data-lang', normalized);
    if (persist) {
      try { localStorage.setItem(LANG_KEY, normalized); } catch (e) {}
    }

    if (document.body) {
      walkAndTranslate(document.body);
    } else {
      applyDocumentTitle();
    }

    // Update standalone floating pill state if mounted
    var pills = document.querySelectorAll('.ed-sim-lang-switch [data-ed-lang]');
    for (var i = 0; i < pills.length; i++) {
      pills[i].setAttribute('aria-pressed', pills[i].getAttribute('data-ed-lang') === normalized ? 'true' : 'false');
    }

    // Propagate language change to nested iframes (e.g. diffusion / osmosis)
    var frames = document.querySelectorAll('iframe');
    for (var f = 0; f < frames.length; f++) {
      try {
        if (frames[f].contentWindow) {
          frames[f].contentWindow.postMessage({ type: 'edusat:set-lang', lang: normalized }, '*');
        }
      } catch (e) {}
    }

    // Trigger redraw for canvas-driven simulations
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  }

  /* --------------------------------------------------------------------------
     Standalone Switcher Pill (shown when opened directly or outside #simModal)
     -------------------------------------------------------------------------- */
  function isInCatalogModal() {
    try {
      return !!(window.parent && window.parent !== window && window.parent.document && window.parent.document.getElementById('simModal'));
    } catch (e) {
      return false;
    }
  }

  function mountStandaloneSwitcher() {
    if (isInCatalogModal() || window.__EDUSAT_NESTED) return;
    if (!document.body || document.getElementById('edSimLangSwitch')) return;

    var style = document.createElement('style');
    style.id = 'ed-sim-lang-css';
    style.setAttribute('data-theme-skip', '');
    style.textContent = [
      '.ed-sim-lang-switch{position:fixed;right:14px;bottom:14px;z-index:2147483000;display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:999px;background:rgba(255,255,255,.92);border:1px solid rgba(25,35,34,.14);box-shadow:0 6px 20px rgba(15,23,22,.12);backdrop-filter:blur(8px);font-family:Inter,system-ui,sans-serif}',
      'html[data-theme="dark"] .ed-sim-lang-switch,body.dark .ed-sim-lang-switch{background:rgba(22,30,29,.92);border-color:rgba(255,255,255,.16);box-shadow:0 8px 24px rgba(0,0,0,.4)}',
      '.ed-sim-lang-switch button{appearance:none;border:0;background:transparent;color:#52615f;font:700 11px/1 Inter,system-ui,sans-serif;letter-spacing:.03em;padding:6px 10px;border-radius:999px;cursor:pointer;transition:background .15s,color .15s}',
      'html[data-theme="dark"] .ed-sim-lang-switch button,body.dark .ed-sim-lang-switch button{color:#a8b8b5}',
      '.ed-sim-lang-switch button[aria-pressed="true"]{background:#287b68;color:#fff}'
    ].join('');
    (document.head || document.documentElement).appendChild(style);

    var box = document.createElement('div');
    box.id = 'edSimLangSwitch';
    box.className = 'ed-sim-lang-switch';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Til / Язык');

    var btnRu = document.createElement('button');
    btnRu.type = 'button';
    btnRu.setAttribute('data-ed-lang', 'ru');
    btnRu.setAttribute('aria-pressed', currentLang === 'ru' ? 'true' : 'false');
    btnRu.textContent = 'RU';

    var btnUz = document.createElement('button');
    btnUz.type = 'button';
    btnUz.setAttribute('data-ed-lang', 'uz');
    btnUz.setAttribute('aria-pressed', currentLang === 'uz' ? 'true' : 'false');
    btnUz.textContent = 'OʻZ';

    btnRu.addEventListener('click', function () { setLanguage('ru', true); });
    btnUz.addEventListener('click', function () { setLanguage('uz', true); });

    box.appendChild(btnRu);
    box.appendChild(btnUz);
    document.body.appendChild(box);
  }

  window.addEventListener('message', function (ev) {
    if (ev && ev.data && ev.data.type === 'edusat:set-lang') {
      if (ev.data.lang === 'uz' || ev.data.lang === 'ru') {
        setLanguage(ev.data.lang, false);
      }
    }
  });

  window.addEventListener('storage', function (ev) {
    if (ev.key === LANG_KEY && (ev.newValue === 'uz' || ev.newValue === 'ru') && ev.newValue !== currentLang) {
      setLanguage(ev.newValue, false);
    }
  });

  function boot() {
    mountStandaloneSwitcher();
    if (observer && document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: TRANS_ATTRS
      });
      var titleEl = document.querySelector('title');
      if (titleEl) {
        observer.observe(titleEl, { childList: true, characterData: true, subtree: true });
      }
    }
    if (currentLang === 'uz') {
      walkAndTranslate(document.body);
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  window.addEventListener('load', function () {
    mountStandaloneSwitcher();
    if (currentLang === 'uz' && document.body) {
      walkAndTranslate(document.body);
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    }
  });

  function registerPack(exactMap, regexList) {
    if (exactMap) {
      for (var k in exactMap) {
        if (Object.prototype.hasOwnProperty.call(exactMap, k)) {
          indexKey(k, exactMap[k]);
        }
      }
    }
    if (Array.isArray(regexList)) {
      for (var i = 0; i < regexList.length; i++) {
        REGEX_UZ.push(regexList[i]);
      }
    }
    trCache.clear();
  }

  window.EDUSAT_SIM_LANG = {
    get: function () { return currentLang; },
    set: setLanguage,
    translateText: translateText,
    register: registerPack
  };
})();
