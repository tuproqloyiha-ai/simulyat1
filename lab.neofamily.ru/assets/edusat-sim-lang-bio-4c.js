    [/^<div class="bl res (ok|bad)"><span class="mk">(✓|✗)<\/span><span class="v">(.*?)<\/span><\/div>$/, function (_, cls, mk, v) {
      return '<div class="bl res ' + cls + '"><span class="mk">' + mk + '</span><span class="v">' + tr(v) + '</span></div>';
    }],
    [/^<div class="bl"><span class="k prot">свойство<\/span><span class="v"><b>([^<]+)<\/b>:\s*([^<]+)<\/span><\/div>$/, function (_, k, desc) {
      return '<div class="bl"><span class="k prot">xususiyat</span><span class="v"><b>' + tr(k) + '</b>: ' + tr(desc) + '</span></div>';
    }],
    [/^(?:Верхней|Нижней|верхней|нижней) цепи$/, function (s) {
      return (s[0] === 'В' ? 'Yuqori' : s[0] === 'Н' ? 'Pastki' : s[0] === 'в' ? 'yuqori' : 'pastki') + ' zanjirning';
    }],
    [/^на верхней цепи,\s*от 5′ к 3′$/, 'yuqori zanjirda, 5′ dan 3′ ga'],
    [/^на нижней цепи,\s*от 5′ к 3′$/, 'pastki zanjirda, 5′ dan 3′ ga'],
    [/^нижняя цепь$/, 'pastki zanjir'],
    [/^верхняя цепь$/, 'yuqori zanjir'],
    [/^не в рамке \(сдвиг\)$/, 'ramkada emas (siljish)'],
    [/^стоп-кодон в рамке$/, 'stop-kodon ramkada'],
    [/^нет стоп-кодона$/, 'stop-kodon yoʻq'],

    // Additional dynamic templates & static HTML solution steps (JS 0..57)
    [/^По принципу комплементарности (?:на основе|по) матричной \(транскрибируемой\) цепи(?:\s+ДНК)?(?:\s*\((верхней|нижней)\))?\s+находим\s+(иРНК|РНК|участок тРНК):\s*<b>([^<]+)<\/b>(.*)$/, function (_, dir, kind, seq, tail) {
      var dirUz = dir ? (dir === 'верхней' ? ' (yuqori)' : ' (pastki)') : '';
      var kindUz = kind === 'иРНК' ? 'iRNK ni' : kind === 'РНК' ? 'RNK ni' : 'tRNK qismini';
      var tailUz = tail === ' — она совпадает с РНК вируса.' ? ' — u virus RNK siga mos tushadi.' : tail;
      return 'Komplementarlik prinsipi boʻyicha DNK ning matritsa (transkripsiyalanuvchi) zanjiri' + dirUz + ' asosida ' + kindUz + ' topamiz: <b>' + mol(seq) + '</b>' + tailUz;
    }],
    [/^(Фрагмент открытой рамки считывания|Открытая рамка считывания):\s*<b>([^<]+)<\/b>\.$/, function (_, head, seq) {
      var hUz = head.indexOf('Фрагмент') === 0 ? 'Ochiq oʻqish ramkasi fragmenti' : 'Ochiq oʻqish ramkasi';
      return hUz + ': <b>' + mol(seq) + '</b>.';
    }],
    [/^По таблице генетического кода(?:\s+по иРНК)?\s+находим\s+(фрагмент конца полипептида|фрагмент вирусного полипептида|фрагмент полипептида|полипептид):\s*<b>([^<]+)<\/b>\.$/, function (_, what, pep) {
      var wUz = what === 'полипептид' ? 'polipeptidni'
        : what === 'фрагмент вирусного полипептида' ? 'virus polipeptidi fragmentini'
        : what === 'фрагмент конца полипептида' ? 'polipeptid oxiri fragmentini'
        : 'polipeptid fragmentini';
      return 'Genetik kod jadvali boʻyicha ' + wUz + ' topamiz: <b>' + aa(pep) + '</b>.';
    }],
    [/^Антикодоны тРНК от 3′ к 5′:\s*([^.]+)\.$/, function (_, list) {
      return 'tRNK antikodonlari 3′ dan 5′ ga: ' + mol(list) + '.';
    }],
    [/^По принципу комплементарности по антикодонам тРНК находим иРНК:\s*<b>([^<]+)<\/b>\.$/, function (_, seq) {
      return 'tRNK antikodonlari boʻyicha komplementarlik prinsipi asosida iRNK ni topamiz: <b>' + mol(seq) + '</b>.';
    }],
    [/^По принципу комплементарности по минус-нитевой РНК вируса находим плюс-нитевую иРНК:\s*<b>([^<]+)<\/b>\.$/, function (_, seq) {
      return 'Virusning minus-zanjirli RNK si boʻyicha komplementarlik prinsipi asosida plyus-zanjirli iRNK ni topamiz: <b>' + mol(seq) + '</b>.';
    }],
    [/^По принципу комплементарности по\s+(иРНК|РНК вируса)\s+находим матричную \(транскрибируемую\) цепь ДНК,\s*по ней — смысловую \(кодирующую\)\.\s*(Фрагмент ДНК|Двуцепочечный фрагмент ДНК)\s+— сверху смысловая \(кодирующая\) цепь,\s*снизу матричная \(транскрибируемая\):$/, function (_, src, hdr) {
      var sUz = src === 'иРНК' ? 'iRNK' : 'virus RNK si';
      var hUz = hdr === 'Фрагмент ДНК' ? 'DNK fragmenti' : 'Ikki zanjirli DNK fragmenti';
      return sUz + ' boʻyicha komplementarlik prinsipi asosida DNK ning matritsa (transkripsiyalanuvchi) zanjirini, u boʻyicha esa maʼnoli (kodlovchi) zanjirni topamiz. ' + hUz + ' — yuqorida maʼnoli (kodlovchi) zanjir, pastda matritsa (transkripsiyalanuvchi):';
    }],
    [/^Аминокислоте\s+(\S+)\s+соответствуют кодоны иРНК:\s*([^.]+)\.$/, function (_, a, list) {
      return aa(a) + ' aminokislotasiga quyidagi iRNK kodonlari mos keladi: ' + mol(list) + '.';
    }],
    [/^После шпильки через несколько нуклеотидов на РНК есть кодон\s+([^\s]+)\s+—\s+с него начинается открытая рамка считывания\.$/, function (_, cod) {
      return 'Shpilkadan keyin bir necha nukleotid oʻtib RNK da ' + mol(cod) + ' kodoni bor — ochiq oʻqish ramkasi undan boshlanadi.';
    }],
    [/^Кодон иРНК\s+([^\s]+)\s+—\s+(замена|замены)\s+([^:]+):\s*(.+?)\s+\(в матричной цепи\s+([^)]+)\)\.$/, function (_, cod, kind, ords, lets, tl) {
      var kindUz = kind === 'замена' ? 'almashishi' : 'almashishlari';
      return 'iRNK kodoni ' + mol(cod) + ' — ' + tr(ords) + ' ' + kindUz + ': ' + mol(lets) + ' (matritsa zanjirda ' + mol(tl) + ').';
    }],
    [/^Открытая рамка начинается кодоном\s+([^\s]+)\s+после шпильки\.\s*Нажми на него и строй рамку сам,\s*кодон за кодоном,\s*к 3′-концу\.$/, function (_, first) {
      return 'Ochiq ramka shpilkadan keyin ' + aa(mol(first)) + ' kodoni bilan boshlanadi. Unga bosing va ramkani kodonma-kodon 3′-uchga qarab oʻzingiz quring.';
    }],
    [/^\s*Кодон иРНК\s+([^\s]+)\s+в начале фрагмента — не старт-кодон:\s*он не в рамке,\s*а старт-кодон гена — левее,\s*за краем фрагмента\.$/, function (_, cod) {
      return ' Fragment boshidagi ' + mol(cod) + ' iRNK kodoni start-kodon emas: u ramkada emas, genning start-kodoni esa chaproqda, fragment chekkasidan tashqarida.';
    }],
    [/^В рамке\s+(\d+)\s+кодон[а-я]*$/, function (_, n) {
      return 'Ramkada ' + n + ' ta kodon';
    }],
    [/^(первый|второй|третий|четвёртый|пятый|шестой|первого|второго|третьего|четвёртого|пятого|шестого)(кодон|триплет|кодона|триплета)\s+([^\s]+)\s+(верхней|нижней)\s+цепи ДНК$/, function (_, ord, unit, cod, dir) {
      return (dir === 'верхней' ? 'yuqori' : 'pastki') + ' DNK zanjirining ' + tr(ord) + ' ' + (unit.indexOf('кодон') === 0 ? 'kodoni' : 'tripleti') + ' ' + mol(cod);
    }],
    [/^(первый|второй|третий|четвёртый|пятый|шестой)\s+(кодон|триплет)\s+([^\s]+)\s+(верхней|нижней)\s+цепи ДНК$/, function (_, ord, unit, cod, dir) {
      return (dir === 'верхней' ? 'yuqori' : 'pastki') + ' DNK zanjirining ' + tr(ord) + ' ' + (unit === 'кодон' ? 'kodoni' : 'tripleti') + ' ' + mol(cod);
    }],
    [/^В иРНК один кодон\s+([^\s]+)\s+—\s+с него начинается\s+(фрагмент|открытая рамка)\.$/, function (_, f, what) {
      return 'iRNK da bitta ' + aa(mol(f)) + ' kodoni bor — ' + (what === 'фрагмент' ? 'fragment' : 'ochiq ramka') + ' undan boshlanadi.';
    }],
    [/^В иРНК\s+([^\s]+)\s+кодон[а-я]*\s+([^\s.]+)\.\s*(Фрагмент|Открытая рамка)\s+начинается с одного из них — проверим каждый\.$/, function (_, numW, f, what) {
      return 'iRNK da ' + tr(numW) + ' ta ' + aa(mol(f)) + ' kodoni bor. ' + (what === 'Фрагмент' ? 'Fragment' : 'Ochiq ramka') + ' ulardan biridan boshlanadi — har birini tekshiramiz.';
    }],
    [/^В иРНК\s+([^\s]+)\s+стоп-кодон[а-я]*:\s*([^.]+)\.$/, function (_, numW, list) {
      return 'iRNK da ' + tr(numW) + ' ta stop-kodon bor: ' + mol(list) + '.';
    }]
  ];