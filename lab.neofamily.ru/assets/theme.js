/* Тёмная тема lab.neofamily.ru — один файл на все страницы (docs/style.md, «Тёмная тема»).
   Подключение: <script src="/assets/theme.js"></script> в <head> сразу после <style> страницы.
   По умолчанию — как в системе (тема телефона или компьютера, prefers-color-scheme; заказчик, 12.10.2026), кнопкой ☾/☀
   в шапке — своя, пока система не сменит тему (localStorage lab-theme: «dark|L» — тёмная выбрана при светлой системе;
   13.10.2026: «как на телефоне… в браузере по умолчанию системную тему» — выбор кнопкой держался навсегда). Работает на сайте и стенде (http/https); ?theme=dark|light|auto
   в адресе — выбрать тему (auto — снова как в системе). В приложении — только в оболочке с мостом window.NeoLabApp
   (Android 0.1.3+, iOS 0.1.4+): тема телефона — NeoLabApp.systemDark(), смена темы — NeoLabApp.onTheme(тёмная); страницы снимка
   помечены <meta name="neolab-app"> (build_www.py), без моста (0.1.2) файл ничего не делает — страницы светлые
   (все вызовы в материалах — под window.labTheme).

   Как перекрашивает:
   - стили страницы — по ролям: фон темнеет, текст светлеет, линии темнеют, насыщенные кнопки и бирки остаются;
     для каждого правила с цветом — правило-двойник в конце страницы (только пока тема тёмная);
   - SVG и style="" в разметке — так же (текст — как текст, белое и чёрное в рисунке меняются местами, цветное — как есть);
   - холст — по таблице материала: labTheme.paint({fill:{цвет: роль|цвет}, stroke, text, halo, white}); без таблицы
     подписи светлеют, ореолы темнеют, белое — плашкой, светлое цветное приглушается; labTheme.c(цвет, роль) — точечно.
   Смена темы на ходу: событие 'labtheme' и 'resize' — материал перерисовывает запасные холсты. */
(function() {
    'use strict';
    if (window.labTheme) return;
    var KEY = 'lab-theme';

    function read(k) {
        try {
            return localStorage.getItem(k);
        } catch (e) {
            return null;
        }
    }

    function store(k, v) {
        try {
            if (v == null) localStorage.removeItem(k);
            else localStorage.setItem(k, v);
        } catch (e) {}
    }
    // сцена во фрейме srcdoc (diffusion, osmosis): адрес — у страницы-обёртки
    var loc = location;
    try {
        if (loc.protocol === 'about:' && window.parent !== window && parent.location.hostname) loc = parent.location;
    } catch (e) {}
    // ?theme=dark|light в адресе — выбрать тему (ссылки, проверки check.py --theme dark)
    var qs = /[?&]theme=(dark|light|auto)\b/.exec(loc.search);
    if (qs) store(KEY, qs[1] === 'auto' ? null : qs[1] + '|' + (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'D' : 'L'));
    // сайт и стенд (с 12.10.2026 — и прод, «можно в прод»); вне http(s) — приложение — ничего не делает
    var enabled = loc.protocol === 'http:' || loc.protocol === 'https:';
    // приложение: страница снимка (метка build_www.py; сцена-фрейм — по странице-обёртке) — тема только с мостом оболочки,
    // при любом адресе: Android отдаёт страницы по https, iOS — по своей схеме neolab: (lab-app 0.1.4)
    var APP = !!document.querySelector('meta[name="neolab-app"]'),
        BRIDGE = window.NeoLabApp || null;
    try {
        if (window.parent !== window) {
            APP = APP || !!parent.document.querySelector('meta[name="neolab-app"]');
            BRIDGE = BRIDGE || parent.NeoLabApp || null;
        }
    } catch (e) {}
    if (APP) enabled = !!BRIDGE;
    // Подводка (описание под заголовком) у симуляций и опытов — у них есть «Пояснения» — не на телефоне, не боком и не в
    // приложении: там она съедала высоту сцены (заказчик, 13.10.2026: «для экономии вертикального пространства… убирать описание
    // симулятора» — «телефон, приложение и те разрешения, где вёрстка из-за описания ломается»). На компьютере и планшете — только
    // в одну-две строки, иначе её тоже нет (класс lab-lead-off, fitLead ниже). Текст остаётся в странице — для поисковиков.
    // У тренажёров подводка — задание ЕГЭ — оставалась (до 07.11.2026).
    // Единая шапка материала (с 07.11.2026, заказчик: «у всех материалов внутри убрать видимое описание… Далее по единому
    // компоненту делать все материалы»; опрос: «Убрать везде», «Рядом, длинное — под»): подводки не видно нигде — ни у симуляций,
    // ни у тренажёров (текст остаётся в странице — для поисковиков); название переносится и стоит рядом с рядом кнопок, не
    // помещается в две строки или заходит на ряд — ряд под название (fitHead). Только у материалов — у них есть «← Лаборатория
    // NeoFamily» (a.back); у каталога те же классы шапки, его не трогаем. Свою вёрстку подводки и переноса названия материалы
    // больше не задают: эти правила сильнее.
    // Стиль — до проверки темы: в приложении без моста темы (старые версии) подводка тоже не нужна.
    (function() {
        if (APP) document.documentElement.classList.add('lab-app');
        var st = document.createElement('style');
        st.id = 'lab-lead';
        st.setAttribute('data-theme-skip', '');
        st.textContent = 'body:has(a.back) .intro .lead{display:none}' +
            'body:has(a.back) .intro .h1t{white-space:normal}' +
            // название одного размера у всех (как у 45 материалов; тренажёры были крупнее — 21 и до 30 px, phagocytosis и
            // secretory-pathway мельче — до 21 px)
            'body:has(a.back) .intro h1{font-size:clamp(20px,2.1vw,27px)}' +
            '@media (max-width:820px){body:has(a.back) .intro h1{font-size:18px}}' +
            '@media (max-width:820px),(orientation:landscape) and (max-height:500px){body:has(.explain-toggle) .intro .lead{display:none}}' +
            'html.lab-app body:has(.explain-toggle) .intro .lead{display:none}' +
            // отдельным правилом: браузер без :has() отбросил бы весь список селекторов
            'html.lab-lead-off .intro .lead{display:none}' +
            // длинное название на компьютере — ряд кнопок под ним (fitHead)
            'html.lab-head-stack .intro{grid-template-columns:minmax(0,1fr);row-gap:10px}html.lab-head-stack .intro .brand{justify-self:start}' +
            // телефон: ряд кнопок помещается рядом с названием — рядом, на высоте названия (fitHead)
            'html.lab-head-side .intro{grid-template-columns:minmax(0,1fr) auto}html.lab-head-side .intro .brand{justify-self:end;align-self:end;margin-bottom:var(--lab-side-mb,0px)}' +
            // в приложении название и во всю ширину бывает длиннее строки (fluidity на 1280 px) — переносится, а не уходит под ☾ и (i)
            'html.lab-app.lab-head-stack .intro .h1t{white-space:normal}';
        (document.head || document.documentElement).appendChild(st);
    })();
    if (!enabled) {
        window.labTheme = {
            dark: false,
            enabled: false,
            paint: function() {},
            on: function() {},
            toggle: function() {},
            c: function(v) {
                return v;
            },
            hex: function(v) {
                return v;
            }
        };
        return;
    }

    var root = document.documentElement;
    var DARK = false;

    /* ---------- цвет: разбор, OKLab ---------- */
    var NAMED = {
        white: [255, 255, 255, 1],
        black: [0, 0, 0, 1]
    };

    function parse(s) {
        s = String(s).trim().toLowerCase();
        var m;
        if (s[0] === '#') {
            var h = s.slice(1);
            if (h.length === 3 || h.length === 4) h = h.split('').map(function(c) {
                return c + c;
            }).join('');
            if (h.length !== 6 && h.length !== 8 || /[^0-9a-f]/.test(h)) return null;
            return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
        }
        if ((m = /^rgba?\(([^)]*)\)$/.exec(s))) {
            var p = m[1].split(/[\s,\/]+/).filter(Boolean);
            if (p.length < 3) return null;
            var c = p.slice(0, 3).map(function(v) {
                return /%$/.test(v) ? parseFloat(v) * 2.55 : parseFloat(v);
            });
            var a = p.length > 3 ? (/%$/.test(p[3]) ? parseFloat(p[3]) / 100 : parseFloat(p[3])) : 1;
            if (c.some(isNaN) || isNaN(a)) return null;
            return [c[0], c[1], c[2], a];
        }
        if ((m = /^hsla?\(([^)]*)\)$/.exec(s))) {
            var q = m[1].split(/[\s,\/]+/).filter(Boolean);
            if (q.length < 3) return null;
            var H = parseFloat(q[0]) / 360,
                S = parseFloat(q[1]) / 100,
                L = parseFloat(q[2]) / 100;
            var A = q.length > 3 ? (/%$/.test(q[3]) ? parseFloat(q[3]) / 100 : parseFloat(q[3])) : 1;
            if ([H, S, L, A].some(isNaN)) return null;
            var f = function(n) {
                var k = (n + H * 12) % 12;
                return L - S * Math.min(L, 1 - L) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
            };
            return [f(0) * 255, f(8) * 255, f(4) * 255, A];
        }
        return NAMED[s] ? NAMED[s].slice() : null;
    }

    function lin(c) {
        c /= 255;
        return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }

    function gam(c) {
        c = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
        return c * 255;
    }

    function toLab(c) {
        var r = lin(c[0]),
            g = lin(c[1]),
            b = lin(c[2]);
        var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
        var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
        var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
        return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
            1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
            0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
        ];
    }

    function fromLab(L, a, b) {
        var l = L + 0.3963377774 * a + 0.2158037573 * b,
            m = L - 0.1055613458 * a - 0.0638541728 * b,
            s = L - 0.0894841775 * a - 1.2914855480 * b;
        l = l * l * l;
        m = m * m * m;
        s = s * s * s;
        return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
    }
    // L и цветность C в OKLCH → sRGB, цветность урезается до охвата экрана
    function lch(L, C, h) {
        var lo = 0,
            hi = C,
            rgb = fromLab(L, C * Math.cos(h), C * Math.sin(h));
        var ok = function(v) {
            return v[0] >= -1e-4 && v[0] <= 1.0001 && v[1] >= -1e-4 && v[1] <= 1.0001 && v[2] >= -1e-4 && v[2] <= 1.0001;
        };
        if (!ok(rgb)) {
            for (var i = 0; i < 18; i++) {
                var mid = (lo + hi) / 2;
                if (ok(fromLab(L, mid * Math.cos(h), mid * Math.sin(h)))) lo = mid;
                else hi = mid;
            }
            rgb = fromLab(L, lo * Math.cos(h), lo * Math.sin(h));
        }
        return rgb.map(function(v) {
            return Math.max(0, Math.min(255, Math.round(gam(Math.max(0, Math.min(1, v))))));
        });
    }

    function fmt(rgb, a) {
        rgb = [rgb[0], rgb[1], rgb[2]];
        if (a >= 0.999) return '#' + rgb.map(function(v) {
            return (v < 16 ? '0' : '') + v.toString(16);
        }).join('');
        return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + (Math.round(a * 1000) / 1000) + ')';
    }

    /* ---------- роли ----------
       Тёмная палитра (нейтральный серый, как тёмная тема iOS): страница #1c1c1e (L≈.226), панель #2c2c2e (.293),
       поле и наведение #3a3a3c (.349), линия ≈#474749 (.395), второстепенный текст ≈#a3a3a8 (.74), текст ≈#ececf0 (.95). */
    var NEUTRAL = 0.022;

    function role(c, r) {
        var lab = toLab(c),
            L = lab[0],
            C = Math.hypot(lab[1], lab[2]),
            h = Math.atan2(lab[2], lab[1]);
        var neu = C < NEUTRAL,
            L2 = L,
            C2 = C;
        switch (r) {
            case 'page':
                L2 = 0.226;
                C2 = 0;
                break;
            case 'scene':
                L2 = 0.205;
                C2 = Math.min(C * 0.5, 0.012);
                break;
            case 'bg': // светлый оттенок (зелёный «верно», красный «ошибка») остаётся оттенком: тёмный, но того же тона
                if (L > 0.6 && (C < 0.09 || L > 0.9)) { // насыщенное среднее (точки, образцы цвета) — как есть; очень светлая подсветка — тёмной того же тона
                    if (C < 0.008) {
                        L2 = 0.293 + (1 - L) * 0.55;
                        C2 = C * 0.5;
                    } else {
                        L2 = 0.30 + (1 - L) * 0.4;
                        C2 = Math.min(Math.max(C * 2.2, 0.03), 0.07);
                    }
                }
                break;
            case 'fg':
                if (neu) {
                    if (L < 0.62) L2 = Math.min(0.95, 0.95 - (L - 0.28) * 0.85);
                } else if (L < 0.72) {
                    L2 = Math.max(L, 0.80 + (0.5 - L) * 0.15);
                    C2 = Math.min(C, 0.16);
                }
                break;
            case 'line':
                if (neu) {
                    if (L > 0.6) L2 = 0.293 + (1 - L);
                    else L2 = Math.min(0.95, 0.95 - (L - 0.28) * 0.85);
                } else if (L > 0.68) {
                    L2 = 0.40 + (1 - L) * 0.5;
                    C2 = Math.min(Math.max(C * 1.5, 0.04), 0.1);
                } else if (L <= 0.45) {
                    L2 = 0.72;
                }
                break;
            case 'dim':
                if (L > 0.62) L2 = 0.62 + (L - 0.62) * 0.55;
                break;
            case 'shadow':
                if (L > 0.6) {
                    L2 = 0.293 + (1 - L) * 0.55;
                    C2 = C * 0.5;
                }
                break;
            case 'objstroke': // светлая серая обводка (дорожка кольца, рамка) — линия, остальное — как предмет
                if (neu && L > 0.8) {
                    L2 = 0.293 + (1 - L);
                    break;
                }
                /* falls through */
            case 'obj':
                if (C < 0.008 && L > 0.94) L2 = 0.293 + (1 - L) * 0.55;
                else if (neu && L < 0.5) L2 = Math.min(0.95, 0.95 - (L - 0.28) * 0.85);
                else if (L > 0.62) L2 = 0.62 + (L - 0.62) * 0.55;
                break;
            default:
                return c;
        }
        if (Math.abs(L2 - L) < 1e-3 && Math.abs(C2 - C) < 1e-3) return c;
        var rgb = lch(L2, C2, h);
        return [rgb[0], rgb[1], rgb[2], c[3]];
    }
    // все цвета в значении свойства CSS (кроме содержимого url(…))
    var COLOR_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\([^()]*\)|hsla?\([^()]*\)|\b(?:white|black)\b/g;
    var valCache = {};

    function mapValue(v, r) {
        var k = r + '|' + v;
        if (k in valCache) return valCache[k];
        var urls = [];
        var s = v.replace(/url\((?:[^()"']|"[^"]*"|'[^']*')*\)/g, function(u) {
            urls.push(u);
            return '\u0001' + (urls.length - 1) + '\u0001';
        });
        s = s.replace(COLOR_RE, function(t) {
            var c = parse(t);
            if (!c) return t;
            var o = role(c, r);
            return o === c ? t : fmt(o, o[3]);
        });
        s = s.replace(/\u0001(\d+)\u0001/g, function(_, i) {
            return urls[+i];
        });
        return (valCache[k] = s);
    }

    function propRole(p) {
        if (/^background/.test(p)) return 'bg';
        if (p === 'color' || p === '-webkit-text-fill-color' || p === 'caret-color' || /^text-decoration/.test(p) || p === 'text-emphasis-color') return 'fg';
        if (/^(border|outline|column-rule)/.test(p)) return 'line';
        if (p === 'box-shadow' || p === 'text-shadow' || p === 'filter') return 'shadow';
        if (p === 'fill' || p === 'stroke' || p === 'stop-color' || p === 'flood-color' || p === 'lighting-color') return 'obj';
        return null;
    }

    function varRole(name, uses) {
        if (name === '--bg') return 'page';
        if (name === '--scene') return 'scene';
        var u = uses[name];
        if (u) {
            var best = null,
                n = 0;
            for (var r in u)
                if (u[r] > n) {
                    n = u[r];
                    best = r;
                }
            if (best) return best;
        }
        if (/soft|bg|panel|card|surface|paper/.test(name)) return 'bg';
        if (/ink|text|muted|fg|lbl|label/.test(name)) return 'fg';
        if (/line|border|rule|edge/.test(name)) return 'line';
        return 'obj';
    }

    /* ---------- стили страницы: правила-двойники ---------- */
    var SHORT = ['background', 'border', 'border-top', 'border-right', 'border-bottom', 'border-left', 'border-color', 'outline', 'text-decoration', 'column-rule'];

    function decls(st) {
        // [имя, значение, приоритет]; сокращения с var() CSSOM не раскладывает — берём их целиком
        var out = [],
            seen = {};
        for (var i = 0; i < st.length; i++) {
            var p = st[i],
                v = st.getPropertyValue(p);
            if (v === '') {
                for (var j = 0; j < SHORT.length; j++) {
                    var sh = SHORT[j];
                    if (p.indexOf(sh) === 0 && !seen[sh]) {
                        var sv = st.getPropertyValue(sh);
                        if (sv) {
                            seen[sh] = 1;
                            out.push([sh, sv, st.getPropertyPriority(sh)]);
                            break;
                        }
                    }
                }
                continue;
            }
            out.push([p, v, st.getPropertyPriority(p)]);
        }
        return out;
    }

    function sheetsRules(fn) {
        for (var i = 0; i < document.styleSheets.length; i++) {
            var sh = document.styleSheets[i];
            if (sh.ownerNode && (sh.ownerNode.id === 'lab-theme-gen' || sh.ownerNode.hasAttribute('data-theme-skip'))) continue;
            var rules;
            try {
                rules = sh.cssRules;
            } catch (e) {
                continue;
            }
            walk(rules, fn, []);
        }
    }

    function walk(rules, fn, wrap) {
        for (var i = 0; i < rules.length; i++) {
            var r = rules[i];
            if (r.type === 1) fn(r, wrap);
            else if (r.type === 4) walk(r.cssRules, fn, wrap.concat('@media ' + r.conditionText));
            else if (r.type === 12) walk(r.cssRules, fn, wrap.concat('@supports ' + r.conditionText));
            else if (r.type === 7) fn(r, wrap);
        }
    }
    var rootVars = {},
        varUses = {};

    function resolveVars(v, depth) {
        return v.replace(/var\(\s*(--[\w-]+)\s*(?:,([^()]*(?:\([^()]*\)[^()]*)*))?\)/g, function(_, n, fb) {
            var x = rootVars[n] != null ? rootVars[n] : (fb != null ? fb.trim() : '');
            return depth < 4 && /var\(/.test(x) ? resolveVars(x, depth + 1) : x;
        });
    }

    function buildCss() {
        rootVars = {};
        varUses = {};
        var multi = {};
        sheetsRules(function(r) {
            if (r.type !== 1) return;
            var ds = decls(r.style),
                isRoot = /^(:root|html)$/.test(r.selectorText.trim());
            ds.forEach(function(d) {
                if (d[0].indexOf('--') === 0) {
                    if (isRoot) rootVars[d[0]] = d[1].trim();
                    else multi[d[0]] = 1;
                    return;
                }
                var pr = propRole(d[0]);
                if (!pr) return;
                var re = /var\(\s*(--[\w-]+)/g,
                    m;
                while ((m = re.exec(d[1]))) {
                    var u = varUses[m[1]] || (varUses[m[1]] = {});
                    u[pr] = (u[pr] || 0) + 1;
                }
            });
        });
        var out = [];
        sheetsRules(function(r, wrap) {
            var body = [];
            if (r.type === 1 && /\[data-theme=["']?dark/.test(r.selectorText)) return;
            if (r.type === 7) { // @keyframes: переопределяем целиком, если в кадрах есть цвет
                var changed = false,
                    frames = [];
                for (var k = 0; k < r.cssRules.length; k++) {
                    var kf = r.cssRules[k],
                        parts = [];
                    decls(kf.style).forEach(function(d) {
                        var pr = propRole(d[0]),
                            v = d[1];
                        if (pr) {
                            var nv = mapValue(/var\(/.test(v) ? resolveVars(v, 0) : v, pr);
                            if (nv !== v) {
                                changed = true;
                                v = nv;
                            }
                        }
                        parts.push(d[0] + ':' + v + (d[2] ? ' !important' : ''));
                    });
                    frames.push(kf.keyText + '{' + parts.join(';') + '}');
                }
                if (changed) out.push(wrapIn(wrap, '@keyframes ' + r.name + '{' + frames.join('') + '}'));
                return;
            }
            var isPage = /^(html|body|html,\s*body|body,\s*html)$/.test(r.selectorText.trim());
            // обёртка холста (.canvas-wrap, .stage, .scene) — это фон сцены, а не плашка
            var isStage = /(^|[\s>+~,.#])(canvas-wrap|stage|scene)([\s>+~,:]|$)/.test(r.selectorText);
            var isText = /(^|[\s>+~,])(text|tspan)\b[^\s>+~,]*(,|$)/.test(r.selectorText);
            decls(r.style).forEach(function(d) {
                var p = d[0],
                    v = d[1],
                    nv;
                if (p.indexOf('--') === 0) {
                    var vr = varRole(p, varUses);
                    nv = mapValue(v, vr);
                } else {
                    var pr = propRole(p);
                    if (!pr) return;
                    if (pr === 'bg' && isPage) pr = 'page';
                    if (pr === 'bg' && isStage) pr = 'scene';
                    if (pr === 'obj' && p === 'fill' && isText) pr = 'fg';
                    if (/var\(/.test(v)) {
                        var names = (v.match(/--[\w-]+/g) || []),
                            lh = COLOR_OF[p];
                        // var() с одним значением на всю страницу и другой ролью — подставляем и красим по роли этого свойства
                        var resolvable = !names.some(function(n) {
                                return multi[n] || rootVars[n] == null;
                            }) &&
                            !names.every(function(n) {
                                return varRole(n, varUses) === pr;
                            });
                        if (resolvable) {
                            nv = mapValue(resolveVars(v, 0), pr);
                            if (nv === resolveVars(v, 0) && names.every(function(n) {
                                    return mapValue(rootVars[n] || '', varRole(n, varUses)) === (rootVars[n] || '');
                                })) resolvable = false;
                        }
                        // иначе — только явные цвета рядом с var() (дорожка ползунка, color-mix с белым), сами var() как есть
                        if (!resolvable) {
                            nv = mapValue(v, pr);
                            if (nv === v) return;
                        }
                        if (lh) { // сокращение (background, border…) — выводим только цвет; градиент без url() — как картинку
                            var col = topColor(nv);
                            if (col) {
                                p = lh;
                                nv = col;
                            } else if (p === 'background' && /gradient\(/.test(nv) && !/url\(/.test(nv)) p = 'background-image';
                            else return;
                        }
                    } else nv = mapValue(v, pr);
                }
                if (nv !== v) body.push(p + ':' + nv + (d[2] ? ' !important' : ''));
            });
            if (body.length) out.push(wrapIn(wrap, r.selectorText + '{' + body.join(';') + '}'));
        });
        return out.join('\n');
    }
    var COLOR_OF = {
        background: 'background-color',
        border: 'border-color',
        'border-top': 'border-top-color',
        'border-right': 'border-right-color',
        'border-bottom': 'border-bottom-color',
        'border-left': 'border-left-color',
        'border-color': 'border-color',
        outline: 'outline-color',
        'text-decoration': 'text-decoration-color',
        'column-rule': 'column-rule-color'
    };
    // цвет верхнего уровня в значении сокращения (не внутри url() и градиента)
    function topColor(v) {
        var re = /#[0-9a-fA-F]{3,8}\b|rgba?\([^()]*\)|hsla?\([^()]*\)|\b(?:white|black|transparent)\b/g,
            m;
        while ((m = re.exec(v))) {
            var d = 0;
            for (var j = 0; j < m.index; j++) {
                if (v[j] === '(') d++;
                else if (v[j] === ')') d--;
            }
            if (d === 0) return m[0];
        }
        return null;
    }

    function wrapIn(wrap, css) {
        for (var i = wrap.length - 1; i >= 0; i--) css = wrap[i] + '{' + css + '}';
        return css;
    }

    var BASE = [
        // только в тёмной: в светлой color-scheme:dark красил тёмным поля и полосы прокрутки, а сцена во фрейме (diffusion,
        // osmosis) по нему считала систему тёмной — в Chrome и Android тёмная сцена в светлой странице (13.10.2026)
        'html[data-theme=dark]{color-scheme:dark}',
        // кнопка темы — в шапке рядом с Telegram, по виду как кнопки-«пилюли» шапки
        // размер — как у кнопки Telegram рядом: страница задаёт --lab-btn (каталог — 40 и 34 px), по умолчанию 33 px
        '.lab-theme-btn{display:inline-flex;align-items:center;justify-content:center;width:var(--lab-btn,33px);height:var(--lab-btn,33px);flex:0 0 auto;padding:0;border:1px solid #d8e2df;border-radius:999px;background:#fff;color:#43514f;cursor:pointer;-webkit-tap-highlight-color:transparent}',
        '.lab-theme-btn:hover{background:#f4f7f6}',
        '.lab-theme-btn svg{width:16px;height:16px;display:block}',
        '.lab-theme-btn.at-logo{position:absolute;z-index:2;margin:0}',
        // размер логотипа известен до его загрузки: кнопки сразу встают к нему и не переносят ряд кнопок шапки на вторую строку (скачок 39 px на телефоне)
        '.brand img{aspect-ratio:auto 400/84}',
        '.lab-theme-btn.at-logo svg{width:13px;height:13px}',
        // приложение, телефонная шапка: справа в первой строке заголовка — место под [☾][i] (placeApp)
        '.lab-app-tr .intro h1 .h1t::before{content:"";float:right;width:var(--lab-tr,64px);height:1em}',
        '.lab-theme-btn .i-sun{display:none}',
        'html[data-theme=dark] .lab-theme-btn .i-sun{display:block}',
        'html[data-theme=dark] .lab-theme-btn .i-moon{display:none}',
        'html[data-theme=dark] .lab-theme-btn{background:#2c2c2e;border-color:#48484a;color:#ececf0}',
        'html[data-theme=dark] .lab-theme-btn:hover{background:#3a3a3c}',
        // кнопка (i) — справа от кнопки темы, такая же «пилюля»; по ней — всплывашка с правами и ссылкой на условия
        '.lab-theme-btn.at-top{position:absolute;z-index:2;margin:0}',
        '.lab-theme-btn.at-top svg{width:13px;height:13px}',
        '.lab-info-btn[aria-expanded=true]{background:#e7f3ef;border-color:#9fc9bc;color:#1f5e50}',
        'html[data-theme=dark] .lab-info-btn[aria-expanded=true]{background:#1f3a33;border-color:#3f6f62;color:#cfeee4}',
        '.lab-info-pop{position:fixed;z-index:2147483000;box-sizing:border-box;width:min(268px,calc(100vw - 20px));padding:11px 13px 12px;border:1px solid #d8e2df;border-radius:12px;background:#fff;color:#1f2b2a;box-shadow:0 10px 28px rgba(35,67,61,.16);font-family:inherit;font-size:13px;line-height:1.45;font-weight:400;text-align:left}',
        '.lab-info-pop[hidden]{display:none}',
        '.lab-info-pop b{display:block;margin:0 0 4px;font-weight:650}',
        '.lab-info-pop p{margin:0 0 8px;color:#43514f}',
        '.lab-info-pop a{color:#287b68;font-weight:600;text-decoration:none}',
        '.lab-info-pop a:hover{text-decoration:underline}',
        'html[data-theme=dark] .lab-info-pop{background:#2c2c2e;border-color:#48484a;color:#ececf0;box-shadow:0 10px 28px rgba(0,0,0,.45)}',
        'html[data-theme=dark] .lab-info-pop p{color:#b9bcc4}',
        'html[data-theme=dark] .lab-info-pop a{color:#7fd1b9}'
    ].join('\n');

    /* ---------- разметка: SVG-атрибуты и style="" ---------- */
    var ATTRS = ['fill', 'stroke', 'stop-color', 'flood-color'];
    // Роль SVG-атрибута: текст — как текст; превью-«интерфейс» (data-theme-ui: плашки и кнопки тренажёра) — как
    // разметка страницы; остальное — предмет (белое и чёрное меняются местами, цветное остаётся)
    function svgRole(el, a, ui) {
        var tag = el.localName;
        if (tag === 'text' || tag === 'tspan' || tag === 'textPath') return a === 'fill' ? 'fg' : ui ? 'line' : 'shadow';
        if (ui) return a === 'stroke' ? 'line' : 'bg';
        return a === 'stroke' ? 'objstroke' : 'obj';
    }

    function mapEl(el) {
        if (el.nodeType !== 1 || el.__labDone) return;
        el.__labDone = true;
        if (el.closest && el.closest('[data-theme-keep]')) return;
        if (el.namespaceURI === 'http://www.w3.org/2000/svg') {
            var ui = !!(el.closest && el.closest('[data-theme-ui]'));
            var forced = el.closest && el.closest('[data-theme-role]'),
                fr = forced && forced.getAttribute('data-theme-role');
            // у <g> с текстом внутри fill — для текста
            var textG = el.localName === 'g' && el.querySelector && el.querySelector('text') && !el.querySelector('rect,path,circle,ellipse,polygon,line,polyline');
            for (var i = 0; i < ATTRS.length; i++) {
                var a = ATTRS[i],
                    v = el.getAttribute(a);
                if (!v || v === 'none' || v === 'currentColor') continue;
                if (fr === 'keep') continue;
                var nv = mapValue(v, fr || (textG ? (a === 'fill' ? 'fg' : 'shadow') : svgRole(el, a, ui)));
                if (nv !== v) {
                    (el.__labA || (el.__labA = {}))[a] = v;
                    el.setAttribute(a, nv);
                }
            }
        }
        var css = el.getAttribute('style');
        if (css && /#|rgb|hsl|white|black|var\(/.test(css)) {
            var st = el.style,
                ch = false,
                orig = css;
            decls(st).forEach(function(d) {
                var pr = d[0].indexOf('--') === 0 ? varRole(d[0], varUses) : propRole(d[0]);
                if (!pr) return;
                var v = /var\(/.test(d[1]) ? resolveVars(d[1], 0) : d[1],
                    nv = mapValue(v, pr);
                if (nv !== v) {
                    st.setProperty(d[0], nv, d[2]);
                    ch = true;
                }
            });
            if (ch) el.__labS = orig;
        }
    }

    function mapTree(node) {
        if (node.nodeType !== 1) return;
        mapEl(node);
        var all = node.getElementsByTagName('*');
        for (var i = 0; i < all.length; i++) mapEl(all[i]);
    }

    function unmapTree() {
        var all = document.getElementsByTagName('*');
        for (var i = 0; i < all.length; i++) {
            var el = all[i];
            if (el.__labA) {
                for (var a in el.__labA) el.setAttribute(a, el.__labA[a]);
                el.__labA = null;
            }
            if (el.__labS != null) {
                el.setAttribute('style', el.__labS);
                el.__labS = null;
            }
            el.__labDone = false;
        }
    }
    var mo = null;

    function observe(on) {
        if (on && !mo && window.MutationObserver) {
            mo = new MutationObserver(function(list) {
                for (var i = 0; i < list.length; i++)
                    for (var j = 0; j < list[i].addedNodes.length; j++) mapTree(list[i].addedNodes[j]);
            });
            mo.observe(root, {
                childList: true,
                subtree: true
            });
        } else if (!on && mo) {
            mo.disconnect();
            mo = null;
        }
    }

    /* ---------- логотип NeoFamily: чёрный текст и обводки → светлые, пастельные круги как есть ---------- */
    var LOGO_HEAD = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZAAAABU';
    var logoDark = null;

    function logos(fn) {
        var imgs = document.querySelectorAll('img');
        for (var i = 0; i < imgs.length; i++) {
            var im = imgs[i],
                src = im.__labLogo || im.getAttribute('src') || '';
            // логотип встроен (base64) или файлом neofamily.png рядом (replication, transcription)
            if (src.indexOf(LOGO_HEAD) === 0 || /(^|\/)neofamily\.png(\?|$)/.test(src)) fn(im, src);
        }
    }

    function darkLogo(src, cb) {
        if (logoDark) return cb(logoDark);
        var im = new Image();
        im.onload = function() {
            var c = document.createElement('canvas');
            c.width = im.naturalWidth;
            c.height = im.naturalHeight;
            var x = c.getContext('2d');
            x.drawImage(im, 0, 0);
            var d = x.getImageData(0, 0, c.width, c.height),
                p = d.data;
            for (var i = 0; i < p.length; i += 4) {
                var r = p[i],
                    g = p[i + 1],
                    b = p[i + 2],
                    mx = Math.max(r, g, b),
                    mn = Math.min(r, g, b);
                if (mx - mn < 28 && mx < 150) {
                    var k = 236 - mx * 0.25;
                    p[i] = k;
                    p[i + 1] = k;
                    p[i + 2] = k + 4;
                }
            }
            x.putImageData(d, 0, 0);
            try {
                logoDark = c.toDataURL('image/png');
            } catch (e) {
                return;
            }
            cb(logoDark);
        };
        im.src = src;
    }

    function applyLogos() {
        logos(function(im, src) {
            if (DARK) {
                im.__labLogo = src;
                darkLogo(src, function(u) {
                    if (DARK) im.src = u;
                });
            } else if (im.__labLogo) {
                im.src = im.__labLogo;
            }
        });
    }

    /* ---------- холст ---------- */
    // таблица материала: { fill:{цвет: роль|цвет|'keep'|функция}, stroke:{…}, text:{…}, halo:{…}, white, darkFill };
    // готовый цвет с прозрачностью умножается на прозрачность исходного ('rgba(…,0.6)' по цвету с 0,5 → 0,3);
    // fill — заливки и градиенты (и обводки, если их нет в stroke), text — fillText, halo — strokeText (подложка под подписью).
    // Роли: scene — фон сцены, page/bg — фон панели, fg — текст и линии подписей, line — линия, dim — приглушить светлое,
    // obj — белое и чёрное меняются местами, keep — как есть.
    var ROLES = {
        scene: 1,
        page: 1,
        bg: 1,
        fg: 1,
        line: 1,
        dim: 1,
        obj: 1,
        shadow: 1
    };
    var paintMap = {
        fill: {},
        stroke: {},
        text: {},
        halo: {}
    };
    var DARKFILL = 'fg'; // тёмно-серая заливка без таблицы: 'fg' — осветлить (подписи, стрелки), 'keep' — вещество (опыты по химии)
    var WHITE = 'bg'; // белое без таблицы: 'bg' — плашка (по умолчанию), 'dim' — предмет (вещества и бумага в опытах)
    var cache = {
        fill: new Map(),
        stroke: new Map(),
        text: new Map(),
        halo: new Map()
    };
    // ключ таблицы — цвет без прозрачности; цвет с прозрачностью в таблице совпадает только с той же прозрачностью
    function key(c) {
        return Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]);
    }

    function akey(c) {
        return key(c) + '/' + Math.round(c[3] * 1000);
    }

    function lookup(tab, c) {
        var v = tab[akey(c)];
        if (v === undefined) v = tab[key(c)];
        if (v === undefined) return undefined;
        if (v === 'keep') return c;
        if (typeof v === 'function') return v(c);
        if (typeof v === 'string') return role(c, v);
        return [v[0], v[1], v[2], c[3] * v[3]];
    }
    // без таблицы: белые плашки, лупы и ореолы — тёмной панелью; светлое цветное — приглушить;
    // тёмно-серые линии и заливки (подписи, стрелки, оси) — осветлить; полупрозрачное тёмное (тени) — как есть
    function auto(c, r) {
        var lab = toLab(c),
            L = lab[0],
            C = Math.hypot(lab[1], lab[2]);
        if (C < NEUTRAL) {
            if (c[3] >= 0.6 && L > 0.94 && C < 0.007) return role(c, WHITE);
            if (r === 'fill' && DARKFILL === 'keep' && L < 0.5) return c; // чёрное вещество (осадок, уголь) — как есть
            if (c[3] >= (r === 'stroke' ? 0.35 : 0.6) && L < (r === 'stroke' ? 0.62 : 0.5)) return role(c, 'fg');
        }
        return L > 0.62 ? role(c, 'dim') : c;
    }
    var done = new Set();

    function cmap(v, r) {
        if (done.has(v)) return v;
        var ca = cache[r],
            hit = ca.get(v);
        if (hit !== undefined) return hit;
        var c = parse(v),
            out = v;
        if (c) {
            var m = lookup(paintMap[r], c);
            if (m === undefined && r === 'stroke') m = lookup(paintMap.fill, c);
            if (m === undefined) m = r === 'text' ? role(c, 'fg') : r === 'halo' ? role(c, 'shadow') : auto(c, r);
            if (m && m !== c) out = fmt([Math.round(m[0]), Math.round(m[1]), Math.round(m[2])], m[3]);
        }
        ca.set(v, out);
        return out;
    }

    function hookCanvas(P) {
        if (!P || P.__labHooked) return;
        P.__labHooked = true;
        [
            ['fillStyle', 'fill', '__lf'],
            ['strokeStyle', 'stroke', '__ls'],
            ['shadowColor', 'keep', null]
        ].forEach(function(x) {
            var d = Object.getOwnPropertyDescriptor(P, x[0]);
            if (!d || !d.set) return;
            Object.defineProperty(P, x[0], {
                configurable: true,
                enumerable: d.enumerable,
                get: d.get,
                set: function(v) {
                    if (x[2]) this[x[2]] = v;
                    d.set.call(this, DARK && typeof v === 'string' && x[1] !== 'keep' ? cmap(v, x[1]) : v);
                }
            });
        });
        var fT = P.fillText,
            sT = P.strokeText,
            sv = P.save,
            rs = P.restore;
        P.save = function() {
            (this.__lst || (this.__lst = [])).push(this.__lf, this.__ls);
            return sv.apply(this, arguments);
        };
        P.restore = function() {
            var s = this.__lst;
            if (s && s.length) {
                this.__ls = s.pop();
                this.__lf = s.pop();
            }
            return rs.apply(this, arguments);
        };
        P.fillText = function() {
            var raw = this.__lf;
            if (!DARK || typeof raw !== 'string') return fT.apply(this, arguments);
            var t = cmap(raw, 'text'),
                f = cmap(raw, 'fill');
            if (t === f) return fT.apply(this, arguments);
            rawSet.fill.call(this, t);
            var res = fT.apply(this, arguments);
            rawSet.fill.call(this, f);
            return res;
        };
        P.strokeText = function() {
            var raw = this.__ls;
            if (!DARK || typeof raw !== 'string') return sT.apply(this, arguments);
            var t = cmap(raw, 'halo'),
                f = cmap(raw, 'stroke');
            if (t === f) return sT.apply(this, arguments);
            rawSet.stroke.call(this, t);
            var res = sT.apply(this, arguments);
            rawSet.stroke.call(this, f);
            return res;
        };
    }
    var rawSet = {};

    function installCanvas() {
        var P = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
        if (!P || P.__labHooked) return;
        rawSet.fill = Object.getOwnPropertyDescriptor(P, 'fillStyle').set;
        rawSet.stroke = Object.getOwnPropertyDescriptor(P, 'strokeStyle').set;
        hookCanvas(P);
        if (window.CanvasGradient) {
            var G = CanvasGradient.prototype,
                aCS = G.addColorStop;
            G.addColorStop = function(o, c) {
                return aCS.call(this, o, DARK && typeof c === 'string' ? cmap(c, 'fill') : c);
            };
        }
    }

    function setPaint(m) {
        if (m && m.white) WHITE = m.white;
        if (m && m.darkFill) DARKFILL = m.darkFill;
        ['fill', 'stroke', 'text', 'halo'].forEach(function(k) {
            var src = m && m[k];
            if (!src) return;
            for (var c in src) {
                var from = parse(c);
                if (!from) continue;
                var to = src[c];
                paintMap[k][from[3] < 1 ? akey(from) : key(from)] = to === 'keep' || typeof to === 'function' || ROLES[to] ? to : parse(to);
            }
        });
        for (var r in cache) cache[r].clear();
    }

    /* ---------- включение ---------- */
    var gen = null,
        base = null,
        listeners = [];

    function cssNow() {
        if (!gen) {
            gen = document.createElement('style');
            gen.id = 'lab-theme-gen';
        }
        gen.textContent = buildCss();
        (document.body || document.head).appendChild(gen);
    }

    function apply(dark, initial) {
        DARK = dark;
        root.setAttribute('data-theme', dark ? 'dark' : 'light');
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            if (!meta.__labC) meta.__labC = meta.getAttribute('content');
            meta.setAttribute('content', dark ? '#1c1c1e' : meta.__labC);
        }
        if (dark) {
            installCanvas();
            for (var r in cache) cache[r].clear();
            cssNow();
            observe(true);
            if (document.body) mapTree(document.body);
            applyLogos();
        } else {
            if (gen && gen.parentNode) gen.parentNode.removeChild(gen);
            observe(false);
            unmapTree();
            applyLogos();
        }
        window.labTheme.dark = dark;
        if (BRIDGE && BRIDGE.onTheme) {
            try {
                BRIDGE.onTheme(!!dark);
            } catch (e) {}
        }
        if (!initial) {
            listeners.forEach(function(fn) {
                try {
                    fn(dark);
                } catch (e) {}
            });
            try {
                window.dispatchEvent(new CustomEvent('labtheme', {
                    detail: {
                        dark: dark
                    }
                }));
            } catch (e) {}
            window.dispatchEvent(new Event('resize'));
        }
    }
    // по умолчанию — как в системе (заказчик, 12.10.2026: «по умолчанию системная, а потом уже можно переключать»;
    // с 11.10 до 12.10 — светлая); кнопкой — своя, выбор помнится на всех страницах. В приложении тему телефона даёт оболочка:
    // её WebView со светлой темой оболочки всегда отвечает prefers-color-scheme: light
    var MQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function systemDark() {
        if (BRIDGE && BRIDGE.systemDark) {
            try {
                return !!BRIDGE.systemDark();
            } catch (e) {}
        }
        return !!(MQ && MQ.matches);
    }
    // выбор кнопкой держится, пока система в той же теме, что при нажатии; сменила (вечером Mac и телефон темнеют сами) —
    // снова как в системе. Прежняя запись без пометки системы («dark», до 13.10.2026 — навсегда) сбрасывается
    function choice() {
        var v = read(KEY),
            m = v && /^(dark|light)\|([DL])$/.exec(v);
        if (m && (m[2] === 'D') === systemDark()) return m[1] === 'dark';
        if (v) store(KEY, null);
        return null;
    }

    function want() {
        var c = choice();
        return c === null ? systemDark() : c;
    }

    function toggle() {
        var next = !DARK,
            sys = systemDark();
        // выбрали тему системы — это и есть «как в системе»: записи не нужно
        store(KEY, next === sys ? null : (next ? 'dark' : 'light') + '|' + (sys ? 'D' : 'L'));
        apply(next, false);
    }

    var SUN = '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.55 1.55M17.15 17.15l1.55 1.55M5.3 18.7l1.55-1.55M17.15 6.85l1.55-1.55"/></svg>';
    var MOON = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z"/></svg>';
    // кнопка — в каждое место [data-theme-slot] страницы (каталог: шапка и узкий экран), иначе — в шапку после Telegram
    function addButton() {
        if (document.querySelector('.lab-theme-btn')) return;
        var slots = [].slice.call(document.querySelectorAll('[data-theme-slot]'));
        if (!slots.length) {
            var brand = document.querySelector('.brand');
            if (!brand) return;
            var tg = brand.querySelector('.telegram-link');
            var sl = document.createElement('span');
            sl.style.display = 'contents';
            sl.setAttribute('data-auto', '');
            if (tg) brand.insertBefore(sl, tg.nextSibling);
            else brand.appendChild(sl);
            slots = [sl];
        }
        slots.forEach(function(sl) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'lab-theme-btn';
            b.title = 'Тёмная или светлая тема';
            b.setAttribute('aria-label', 'Переключить тёмную тему');
            b.innerHTML = MOON + SUN;
            b.addEventListener('click', toggle);
            if (sl.hasAttribute('data-auto')) b.setAttribute('data-auto', '');
            sl.appendChild(b);
            // (i) — только в шапке материала (место data-auto); у каталога свои места кнопки темы, там права — в подвале
            if (sl.hasAttribute('data-auto')) sl.appendChild(infoButton(true));
        });
        if (document.querySelector('.lab-theme-btn[data-auto]')) {
            placeBtn();
            // название и подводку — сразу, до кадра (а не таймером placeSoon): при смене размера окна и их текста (режимы
            // diffusion, phagocytosis, translation) подводка не мелькает в 3–4 строки, и сцена не меряет шапку дважды
            window.addEventListener('resize', fitHeader);
            if (window.MutationObserver) {
                var mo = new MutationObserver(function() {
                    fitHeader();
                    placeSoon();
                });
                [].forEach.call(document.querySelectorAll('.intro h1, .intro .lead'), function(el) {
                    mo.observe(el, {
                        childList: true,
                        characterData: true,
                        subtree: true
                    });
                });
            }
            window.addEventListener('resize', placeSoon);
            window.addEventListener('load', placeBtn);
            if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeBtn);
            // шапка меняет раскладку и после загрузки (скрипт материала дописывает подписи — fluidity на 1024 px): место (i)
            // пересчитать при любом изменении размера шапки; через placeSoon (таймер), а не в самом обработчике — без «ResizeObserver loop»
            var ib = document.querySelector('.lab-info-btn[data-auto]'),
                ibr = ib && ib.parentNode && ib.parentNode.parentNode;
            if (ibr && window.ResizeObserver) {
                var ro = new ResizeObserver(placeSoon);
                ro.observe(ibr);
                if (ibr.parentElement) ro.observe(ibr.parentElement);
            }
        }
    }

    // Длинное название на компьютере и планшете: рядом с рядом кнопок оно шло в 4–6 строк (fluidity, bilayer, enzyme-rate,
    // plasmolysis, na-k-pump, transcription, motor-proteins на 821–980 px) — справа над кнопками пустота и без подводки. Рядом
    // не помещается в две строки — ряд кнопок под название, название во всю ширину (класс lab-head-stack; решение заказчика
    // 14.10.2026, опрос: «Кнопки под название»). У тренажёра подводку (задание ЕГЭ) не прячут — она длиннее двух строк рядом
    // с кнопками (redox на 821–941 px) — тоже ряд кнопок под неё. Мерить — рядом с кнопками (класс снят на время замера);
    // названия режимов (phagocytosis) на этой ширине помнить, как тексты подводки.
    // Так же — название в одну строку заходит на ряд кнопок: с 1101 px у .h1t white-space:nowrap, название идёт над рядом
    // кнопок, а ниже его держит подводка; в приложении и программе подводки нет (lab-app), ряд поднимается к названию и
    // встаёт на текст (07.11.2026, программа для Windows: bilayer; ещё fluidity, transcription, viruses на 1101–1920 px).
    // На сайте так же (заказчик, 07.11.2026, опрос: «Ряд кнопок под название»): подводка в одну строку поднимает ряд, и конец
    // названия задевал логотип NeoFamily (phagocytosis на 1111–1221 px, secretory-pathway на 1111–1271 px).
    // Телефон и планшет до 820 px — наоборот: там ряд кнопок по вёрстке материала под названием; помещается рядом по тому же
    // правилу (название не больше двух строк, ряд не переносится и не заходит на текст) — рядом (класс lab-head-side;
    // 07.11.2026, commas на 390 px — Telegram один занимал целую строку: «какой смысл в таком отступе, если тг спокойно влезает
    // во второй ряд??»). Названия режимов на этой ширине помнить так же: хоть одно не помещается — ряд под названием у всех.
    var headW = -1,
        headTall = {},
        headSide = {};

    function fitHead() {
        var h1 = document.querySelector('.intro h1'),
            brand = document.querySelector('.intro .brand');
        if (!h1 || !brand) return;
        var on = root.classList.contains('lab-head-stack');
        if (on) root.classList.remove('lab-head-stack');
        if (root.classList.contains('lab-head-side')) root.classList.remove('lab-head-side');
        // приложение: при ряде под названием ☾ и (i) стоят в углу (placeApp, lab-app-tr) — мерить, как будто они в ряду, как
        // и будет без lab-head-stack. Иначе ряд у́же, название рядом помещается, ряд встаёт обратно, ☾ и (i) — в него, и снова
        // наезд: шапка мигала каждые ~70 мс (protein-folding, plasmolysis на 1180–1920 px, 07.11.2026)
        var tr = root.classList.contains('lab-app-tr'),
            lifted = [];
        if (tr) {
            root.classList.remove('lab-app-tr');
            [].forEach.call(document.querySelectorAll('.lab-theme-btn.at-logo'), function(el) {
                lifted.push([el, el.style.getPropertyValue('--lab-btn')]);
                el.classList.remove('at-logo');
                el.style.removeProperty('--lab-btn');
            });
        }
        var stack = false,
            side = false,
            hr = h1.getBoundingClientRect(),
            br = brand.getBoundingClientRect();
        if (window.innerWidth !== headW) {
            headW = window.innerWidth;
            headTall = {};
            headSide = {};
        }
        // рядом — ряд кнопок справа от названия (компьютер)
        if (hr.width && br.width && br.left >= hr.right - 1) {
            var task = document.querySelector('.explain-toggle') ? null : document.querySelector('.intro .lead');
            if (task && !task.getClientRects().length) task = null;
            headTall[h1.textContent + '\n' + (task ? task.textContent : '')] = textLines(h1) > 2 || !!task && textLines(task) > 2 || textOver(h1, br);
            for (var k in headTall)
                if (headTall[k]) stack = true;
        } else if (hr.width && br.width && br.top >= hr.bottom - 1) {
            // под названием (телефон): примерить рядом
            root.style.setProperty('--lab-side-mb', '0px');
            root.classList.add('lab-head-side');
            var h2 = h1.getBoundingClientRect(),
                b2 = brand.getBoundingClientRect();
            headSide[h1.textContent] = b2.left >= h2.right - 1 && b2.height <= br.height + 1 && textLines(h1) <= 2 && !textOver(h1, b2);
            // ряд стоит внизу колонки (над ним в колонке названия — строка «←») — поднять на середину названия нижним
            // отступом, а не transform: у ряда с transform логотип и ☾ (i) (position:absolute) отсчитываются от ряда и съезжают
            var dy = Math.round((h2.top + h2.bottom) / 2 - (b2.top + b2.bottom) / 2);
            root.classList.remove('lab-head-side');
            side = true;
            for (var s in headSide)
                if (!headSide[s]) side = false;
        }
        if (tr) {
            root.classList.add('lab-app-tr');
            lifted.forEach(function(p) {
                p[0].classList.add('at-logo');
                if (p[1]) p[0].style.setProperty('--lab-btn', p[1]);
            });
        }
        if (stack) root.classList.add('lab-head-stack');
        if (side) {
            root.style.setProperty('--lab-side-mb', -dy + 'px');
            root.classList.add('lab-head-side');
        }
    }
    // строки текста — по прямоугольникам текста, без значка (svg); прямоугольник ниже верха строки больше чем на полвысоты —
    // новая строка (у названия межстрочный 1,05 — прямоугольники соседних строк перекрываются)
    function textLines(el) {
        var rs = [],
            rg = document.createRange(),
            tw = document.createTreeWalker(el, 4),
            n, q;
        while ((n = tw.nextNode())) {
            if (!/\S/.test(n.nodeValue) || (n.parentNode.closest && n.parentNode.closest('svg'))) continue;
            rg.selectNodeContents(n);
            var cr = rg.getClientRects();
            for (q = 0; q < cr.length; q++)
                if (cr[q].width) rs.push([cr[q].top, cr[q].height]);
        }
        rs.sort(function(a, b) {
            return a[0] - b[0];
        });
        var lines = 0,
            top = -1e9,
            h = 0;
        for (q = 0; q < rs.length; q++)
            if (rs[q][0] >= top + h / 2) {
                lines++;
                top = rs[q][0];
                h = rs[q][1];
            }
        return lines;
    }
    // текст (без значка) заходит на прямоугольник r больше чем на 1 px по обеим осям
    function textOver(el, r) {
        var rg = document.createRange(),
            tw = document.createTreeWalker(el, 4),
            n, q, cr;
        while ((n = tw.nextNode())) {
            if (!/\S/.test(n.nodeValue) || (n.parentNode.closest && n.parentNode.closest('svg'))) continue;
            rg.selectNodeContents(n);
            cr = rg.getClientRects();
            for (q = 0; q < cr.length; q++) {
                if (cr[q].width && cr[q].right > r.left + 1 && cr[q].left < r.right - 1 && cr[q].bottom > r.top + 1 && cr[q].top < r.bottom - 1) return true;
            }
        }
        return false;
    }

    function fitHeader() {
        fitHead();
        fitLead();
    }

    // Подводка симуляции на компьютере и планшете — только в одну-две строки. В узком окне (821–1080 px: ряд кнопок справа
    // забирает ширину) она уходила в 3–7 строк, тянула шапку вниз, и справа над рядом кнопок стояла пустота (заказчик,
    // 14.10.2026, diffusion на ~850 px, подводка в 4 строки: «текст-описание симуляции должен уже исчезать, чтобы не вызывать
    // такую дыру справа сверху»; так было у 40 материалов из 41). Мерить — показанной (класс снят на время замера, кадр не
    // рисуется): колонки шапки от подводки не зависят. Высота — вместе с min-height, который держат материалы (diffusion —
    // под самый длинный текст режимов). Тексты (режимы), что были на этой ширине, помнить: хоть один в 3 строки — подводки
    // нет и в остальных, иначе на ширине, где один режим в 3 строки, а другой в 2, шапка прыгала бы при каждой смене режима
    // (translation на 901–951 px). У текста — последний замер: первый после смены ширины мог быть со старым min-height.
    var leadW = -1,
        leadTall = {};

    function fitLead() {
        var lead = document.querySelector('.intro .lead');
        if (!lead || !document.querySelector('.explain-toggle')) return;
        var off = root.classList.contains('lab-lead-off');
        if (off) root.classList.remove('lab-lead-off');
        var cs = getComputedStyle(lead),
            hide = false;
        // спрятана и без класса — телефон, телефон боком, приложение
        if (cs.display !== 'none') {
            var lh = parseFloat(cs.lineHeight);
            if (!(lh > 0)) lh = parseFloat(cs.fontSize) * 1.25; // line-height: normal — у Inter ~1,21 размера шрифта
            if (window.innerWidth !== leadW) {
                leadW = window.innerWidth;
                leadTall = {};
            }
            leadTall[lead.textContent] = lead.getBoundingClientRect().height > 2.5 * lh;
            for (var k in leadTall)
                if (leadTall[k]) hide = true;
        }
        if (hide) root.classList.add('lab-lead-off');
    }

    // Телефонная шапка материала: логотип стоит справа в строке «← Лаборатория NeoFamily» (position:absolute).
    // Там кнопка встаёт слева от логотипа, высотой как ссылка «←», — ряд кнопок шапки не растёт и сцена не становится ниже
    // (иначе на 320–375 px ряд переносился на новую строку, +38 px; protein-folding: подписи налезали). Не хватает места —
    // логотип чуть меньше (320 px). С кнопкой (i) их две: [☾][i][логотип]; на 320 px ужимаются промежутки, затем кнопки.
    function placeBtn() {
        var b = document.querySelector('.lab-theme-btn[data-auto]'),
            lg = document.querySelector('.brand img'),
            bk = document.querySelector('.back');
        if (!b) return;
        var btns = [b],
            inf = document.querySelector('.lab-info-btn[data-auto]');
        if (inf) btns.push(inf);
        fitHeader();
        if (placeApp(btns, bk)) return;
        // сначала считаем, потом пишем — и только то, что изменилось: лишняя перестановка после того, как материал
        // начал следить за размерами (ResizeObserver), даёт ошибку «ResizeObserver loop» (Safari, cuso4-naoh, pre-pri)
        var want = null;
        if (lg && bk && getComputedStyle(lg).position === 'absolute') {
            var oldH = lg.style.height;
            lg.style.height = '';
            var kr = bk.getBoundingClientRect(),
                lr = lg.getBoundingClientRect(),
                op = lg.offsetParent || document.body;
            if (kr.width && lr.width && Math.abs((lr.top + lr.height / 2) - (kr.top + kr.height / 2)) <= kr.height) {
                // две кнопки не помещаются — промежутки 6 и 5 px, затем кнопки на 2 px меньше (commas на 320 px)
                var n = btns.length,
                    tries = n > 1 ? [
                        [0, 8],
                        [0, 6],
                        [0, 5],
                        [2, 6],
                        [2, 5]
                    ] : [
                        [0, 8]
                    ];
                for (var gi = 0; gi < tries.length && !want; gi++) {
                    var size = Math.round(kr.height) - tries[gi][0],
                        gap = tries[gi][1];
                    var row = n * size + (n - 1) * gap,
                        need = row + 2 * gap - (lr.left - kr.right),
                        h = '',
                        lw = lr.width;
                    if (need > 0) {
                        var hh = lr.height * (lr.width - need) / lr.width;
                        if (hh >= 13) {
                            h = hh.toFixed(1) + 'px';
                            lw = lr.width - need;
                        } else continue;
                    }
                    var or = op.getBoundingClientRect(),
                        x0 = Math.round(lr.right - lw - or.left - gap - row);
                    want = {
                        h: h,
                        size: size + 'px',
                        top: Math.round(kr.top - or.top + op.scrollTop + (kr.height - size) / 2) + 'px',
                        left: []
                    };
                    for (var k = 0; k < n; k++) want.left.push(x0 + k * (size + gap) + 'px');
                }
            }
            lg.style.height = oldH;
        }
        if (want) {
            if (lg.style.height !== want.h) lg.style.height = want.h;
            if (inf && inf.classList.contains('at-top')) clearTop(inf);
            btns.forEach(function(el, k) {
                if (!el.classList.contains('at-logo')) el.classList.add('at-logo');
                if (el.style.getPropertyValue('--lab-btn') !== want.size) el.style.setProperty('--lab-btn', want.size);
                if (el.style.top !== want.top) el.style.top = want.top;
                if (el.style.left !== want.left[k]) el.style.left = want.left[k];
            });
            // ☾ и (i) ушли из ряда к логотипу — ряд у́же: примерить его рядом с названием заново, до первого кадра (иначе
            // Telegram у commas вставал к названию только после загрузки — шапка прыгала)
            fitHead();
        } else {
            btns.forEach(function(el) {
                if (el.classList.contains('at-logo')) {
                    el.classList.remove('at-logo');
                    el.style.left = el.style.top = '';
                    el.style.removeProperty('--lab-btn');
                }
            });
            if (lg && lg.style.height) lg.style.height = '';
            if (inf) placeInfoTop(inf, bk, lg);
        }
    }

    // Приложение, телефонная шапка — строки «←» и логотипа нет (их прячет build_www.py), ряд кнопок под заголовком:
    // [☾][i] — в правом верхнем углу, на высоте первой строки заголовка (на сайте они там же — в строке «←»), заголовку
    // справа место под них (float в .h1t). В ряду они его переполняли — «Пояснения» уходили на вторую строку
    // (replication, transcription, phagocytosis, endosymbiosis, secretory-pathway, carbohydrates, trivial-names на
    // iPhone 17 Pro), а (i) стояла то в ряду, то в конце заголовка (13.10.2026, «посмотри на единообразие оформления шапок»).
    function placeApp(btns, bk) {
        var h1 = document.querySelector('.intro h1'),
            t = h1 && h1.querySelector('.h1t'),
            brand = document.querySelector('.brand');
        var on = !!(APP && t && brand && !(bk && bk.getClientRects().length));
        if (on) {
            var hr0 = h1.getBoundingClientRect(),
                br0 = brand.getBoundingClientRect();
            on = hr0.width > 0 && br0.top >= hr0.bottom - 1;
        }
        if (!on) {
            if (root.classList.contains('lab-app-tr')) {
                root.classList.remove('lab-app-tr');
                btns.forEach(function(el) {
                    el.classList.remove('at-logo');
                    el.style.left = el.style.top = '';
                    el.style.removeProperty('--lab-btn');
                });
            }
            return false;
        }
        var size = 24,
            gap = 6,
            row = btns.length * size + (btns.length - 1) * gap,
            w = row + 8 + 'px';
        if (root.style.getPropertyValue('--lab-tr') !== w) root.style.setProperty('--lab-tr', w);
        if (!root.classList.contains('lab-app-tr')) root.classList.add('lab-app-tr');
        btns.forEach(function(el) {
            if (el.classList.contains('at-top')) clearTop(el);
            if (!el.classList.contains('at-logo')) el.classList.add('at-logo');
            if (el.style.getPropertyValue('--lab-btn') !== size + 'px') el.style.setProperty('--lab-btn', size + 'px');
        });
        // первая строка заголовка — по самому тексту (у заголовка бывает значок материала)
        var rg = document.createRange(),
            line = null,
            rs;
        rg.selectNodeContents(t);
        rs = rg.getClientRects();
        for (var i = 0; i < rs.length && !line; i++)
            if (rs[i].width && rs[i].height) line = rs[i];
        var hr = h1.getBoundingClientRect(),
            op = btns[0].offsetParent || document.body,
            or = op.getBoundingClientRect();
        var T = Math.round((line ? line.top + line.height / 2 : hr.top + 12) - size / 2 - or.top + op.scrollTop) + 'px';
        btns.forEach(function(el, k) {
            var L = Math.round(hr.right - row + k * (size + gap) - or.left + op.scrollLeft) + 'px';
            if (el.style.top !== T) el.style.top = T;
            if (el.style.left !== L) el.style.left = L;
        });
        return true;
    }

    // Компьютер и планшет: (i) — в ряду шапки рядом с ☾. Если из-за неё шапка выше (ряд кнопок сужает заголовок и подводка
    // уходит на строку ниже: trivial-names и diffusion на 1280, osmosis на 820 — сцена ниже на 20 px), (i) встаёт в строку
    // «← Лаборатория NeoFamily» к правому краю ряда кнопок: там пусто, и вёрстка не двигается. Строки «←» нет (приложение:
    // её прячет build_www.py) — в конец строки заголовка или подводки, где есть место (enzyme: «Фермент и субстрат: симулятор»).
    // Нигде нет места — остаётся в ряду.
    function placeInfoTop(inf, bk, lg) {
        var brand = inf.parentNode && inf.parentNode.parentNode,
            box = brand && brand.parentElement;
        var top = inf.classList.contains('at-top');
        // единая шапка материала (07.11.2026): (i) всегда в ряду рядом с ☾ — название переносится или ряд встаёт под него
        // (fitHead), а одна (i) в строке «←» выглядела чужой (cell-structure на 1280 px)
        if (document.querySelector('a.back')) {
            if (top) clearTop(inf);
            return;
        }
        if (!box) {
            if (top) clearTop(inf);
            return;
        }
        // мерить — в ряду и обычного размера: с размером строки «←» (25 px) кнопка в ряд помещается, и решение качалось бы
        // туда-обратно каждые 60 мс (fluidity на 1024 px)
        if (top) {
            inf.classList.remove('at-top');
            inf.style.removeProperty('--lab-btn');
        }
        var hWith = box.getBoundingClientRect().height;
        inf.style.display = 'none';
        var hWithout = box.getBoundingClientRect().height;
        inf.style.display = '';
        var spot = null;
        if (hWith - hWithout > 1) {
            var br = brand.getBoundingClientRect(),
                kr = bk ? bk.getBoundingClientRect() : null;
            if (kr && kr.width && kr.bottom <= br.top + 1) {
                // место у правого края строки «←» не занято видимым логотипом (телефонная шапка: логотип стоит там же)
                var size = Math.round(kr.height),
                    lr = lg ? lg.getBoundingClientRect() : null;
                if (!lr || !lr.width || lr.right <= br.right - size - 4 || lr.left >= br.right || lr.bottom <= kr.top || lr.top >= kr.bottom)
                    spot = {
                        size: size,
                        x: br.right - size,
                        y: kr.top
                    };
            }
            // тексты шапки над рядом кнопок — заголовок и подводка (nh3-oxidation, polynucleotide: заголовок во всю ширину)
            var texts = spot ? [] : [].filter.call(box.querySelectorAll('h1, p'), function(t) {
                // только текст целиком над рядом: на широком экране ряд стоит справа от заголовка, на той же высоте (phagocytosis на 1024)
                var tr = t.getBoundingClientRect();
                return !brand.contains(t) && tr.width && tr.bottom <= br.top + 1;
            });
            // строки всех этих текстов — по самому тексту: в заголовке бывает значок материала (svg), он не строка (fluidity)
            var lines = [],
                bxr = box.getBoundingClientRect().right,
                sz = 24,
                rg = document.createRange();
            for (var ti = 0; ti < texts.length; ti++) {
                var tw = document.createTreeWalker(texts[ti], 4),
                    tn;
                while ((tn = tw.nextNode()))
                    if (/\S/.test(tn.nodeValue)) {
                        rg.selectNodeContents(tn);
                        var cr = rg.getClientRects();
                        for (var q = 0; q < cr.length; q++)
                            if (cr[q].width) {
                                for (var li = 0; li < lines.length && Math.abs(lines[li].top - cr[q].top) >= 2; li++);
                                if (li === lines.length) lines.push({
                                    top: cr[q].top,
                                    h: cr[q].height,
                                    right: cr[q].right
                                });
                                else {
                                    lines[li].right = Math.max(lines[li].right, cr[q].right);
                                    lines[li].h = Math.max(lines[li].h, cr[q].height);
                                }
                            }
                    }
            }
            lines.sort(function(a, b) {
                return a.top - b.top;
            });
            // сверху вниз: (i) — в конце первой строки, где справа есть место и у всех строк, которых кнопка касается по высоте
            // (она выше строки подводки: иначе задевает соседнюю длинную — bilayer, translation; до 3 px — межстрочный отступ, не буквы)
            // строки заголовка идут чаще своей высоты (bilayer: шаг 18 px, рамка 22) — кнопку можно чуть сдвинуть по высоте;
            // ниже ряда кнопок не заходить; не встала в 24 px — 20 px, как у логотипа на 320 px (polynucleotide в приложении)
            for (var si = 0; si < 2 && !spot; si++)
                for (li = 0, sz = [24, 20][si]; li < lines.length && !spot; li++) {
                    for (var dy = 0; dy < 5 && !spot; dy++) {
                        var y = lines[li].top + (lines[li].h - sz) / 2 + [0, 3, -3, 5, -5][dy],
                            ok = y + sz <= br.top - 2;
                        for (q = 0; q < lines.length && ok; q++)
                            if (Math.min(y + sz, lines[q].top + lines[q].h) - Math.max(y, lines[q].top) > 3 && bxr - lines[q].right < sz + 10) ok = false;
                        if (ok) spot = {
                            size: sz,
                            x: bxr - sz,
                            y: y
                        };
                    }
                }
        }
        if (spot) {
            inf.classList.add('at-top');
            var op = inf.offsetParent || document.body,
                or = op.getBoundingClientRect();
            var L = Math.round(spot.x - or.left + op.scrollLeft) + 'px',
                T = Math.round(spot.y - or.top + op.scrollTop) + 'px';
            if (inf.style.getPropertyValue('--lab-btn') !== spot.size + 'px') inf.style.setProperty('--lab-btn', spot.size + 'px');
            if (inf.style.left !== L) inf.style.left = L;
            if (inf.style.top !== T) inf.style.top = T;
        } else if (top || inf.style.left) clearTop(inf);
    }

    function clearTop(inf) {
        inf.classList.remove('at-top');
        inf.style.left = inf.style.top = '';
        inf.style.removeProperty('--lab-btn');
    }

    /* ---------- кнопка (i): права и ссылка на условия использования ---------- */
    // Во всех материалах с 13.10.2026 (заказчик: «информационную (i) маленькую кнопку во все материалы… наверх… ховер или
    // всплывашка с гиперссылкой на правила»; каталог — как есть: права в подвале). В приложении — так же (/terms/ есть в снимке).
    var INFO_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 10.6v7.2"/><circle cx="12" cy="6.5" r="1.45" fill="currentColor" stroke="none"/></svg>';
    var pop = null,
        popBtn = null,
        popPinned = false,
        popT = 0;

    function infoButton(auto) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'lab-theme-btn lab-info-btn';
        b.title = 'Правообладатель и условия использования';
        b.setAttribute('aria-label', 'Правообладатель и условия использования');
        b.setAttribute('aria-expanded', 'false');
        b.setAttribute('aria-haspopup', 'dialog');
        b.innerHTML = INFO_ICON;
        if (auto) b.setAttribute('data-auto', '');
        // мышь: всплывает при наведении и держится, пока курсор на кнопке или на всплывашке; нажатие — закрепить;
        // касание: нажатие открывает и закрывает, касание мимо — закрывает
        b.addEventListener('click', function(e) {
            e.stopPropagation();
            if (pop && !pop.hidden && popBtn === b && popPinned) closePop();
            else {
                openPop(b);
                popPinned = true;
            }
        });
        b.addEventListener('mouseenter', function(e) {
            if (HOVER.matches) {
                clearTimeout(popT);
                if (!pop || pop.hidden) openPop(b);
            }
        });
        b.addEventListener('mouseleave', function() {
            if (HOVER.matches && !popPinned) closeSoon();
        });
        return b;
    }
    var HOVER = window.matchMedia ? matchMedia('(hover: hover) and (pointer: fine)') : {
        matches: false
    };

    function makePop() {
        pop = document.createElement('div');
        pop.className = 'lab-info-pop';
        pop.id = 'lab-info-pop';
        pop.hidden = true;
        pop.setAttribute('role', 'dialog');
        pop.setAttribute('aria-label', 'Правообладатель и условия использования');
        pop.innerHTML = '<b>© ' + new Date().getFullYear() + ' EduSAT Academy</b>' +
            '<p>Интерактивные симуляции, научные анимации и тренажёры для подготовки к экзаменам.</p>';
        pop.addEventListener('mouseenter', function() {
            clearTimeout(popT);
        });
        pop.addEventListener('mouseleave', function() {
            if (HOVER.matches && !popPinned) closeSoon();
        });
        pop.addEventListener('click', function(e) {
            e.stopPropagation();
        });
        document.body.appendChild(pop);
        document.addEventListener('click', function() {
            if (!pop.hidden) closePop();
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !pop.hidden) {
                closePop();
                if (popBtn) popBtn.focus();
            }
        });
        window.addEventListener('resize', function() {
            if (!pop.hidden) closePop();
        });
        // прокрутка страницы уводит кнопку — всплывашку закрыть (прокрутка внутри блоков материала её не трогает)
        window.addEventListener('scroll', function() {
            if (!pop.hidden) closePop();
        }, {
            passive: true
        });
    }

    function openPop(b) {
        if (!pop) makePop();
        if (popBtn && popBtn !== b) popBtn.setAttribute('aria-expanded', 'false');
        popBtn = b;
        popPinned = false;
        clearTimeout(popT);
        pop.hidden = false;
        // под кнопкой, правым краем к её правому краю (кнопка у правого края шапки), не за краями экрана
        var r = b.getBoundingClientRect(),
            w = pop.offsetWidth,
            vw = document.documentElement.clientWidth;
        pop.style.top = Math.round(r.bottom + 8) + 'px';
        pop.style.left = Math.round(Math.max(10, Math.min(vw - 10 - w, r.right - w))) + 'px';
        b.setAttribute('aria-expanded', 'true');
    }

    function closePop() {
        clearTimeout(popT);
        popPinned = false;
        if (pop) pop.hidden = true;
        if (popBtn) popBtn.setAttribute('aria-expanded', 'false');
    }

    function closeSoon() {
        clearTimeout(popT);
        popT = setTimeout(closePop, 220);
    }

    var placeT = 0;

    function placeSoon() {
        clearTimeout(placeT);
        placeT = setTimeout(placeBtn, 60);
    }

    window.labTheme = {
        enabled: true,
        dark: false,
        paint: function(m) {
            setPaint(m);
        },
        on: function(fn) {
            listeners.push(fn);
        },
        toggle: toggle,
        // #rrggbb по роли в тёмной теме (в светлой — как есть) — для смешивания цветов в коде материала
        hex: function(v, r) {
            if (!DARK) return v;
            var c = parse(v);
            if (!c) return v;
            var o = role(c, r || 'bg');
            return fmt([Math.round(o[0]), Math.round(o[1]), Math.round(o[2])], 1);
        },
        // цвет для холста по роли в тёмной теме (в светлой — как есть); холст его уже не перекрашивает
        c: function(v, r) {
            if (!DARK) return v;
            var c = parse(v);
            if (!c) return v;
            // запись rgb(r g b / a) материалы сами не используют — по ней холст узнаёт уже готовый цвет
            // вторым аргументом можно дать сразу тёмный цвет: labTheme.c('#светлый', '#тёмный')
            var o = r === 'keep' ? c : r && !ROLES[r] && parse(r) ? parse(r) : role(c, r || 'bg');
            var out = 'rgb(' + Math.round(o[0]) + ' ' + Math.round(o[1]) + ' ' + Math.round(o[2]) + ' / ' + (Math.round(o[3] * 1000) / 1000) + ')';
            done.add(out);
            return out;
        }
    };
    base = document.createElement('style');
    base.id = 'lab-theme-base';
    base.setAttribute('data-theme-skip', '');
    base.textContent = BASE;
    document.head.appendChild(base);
    if (want()) apply(true, true);
    else {
        root.setAttribute('data-theme', 'light');
        if (BRIDGE && BRIDGE.onTheme) {
            try {
                BRIDGE.onTheme(false);
            } catch (e) {}
        }
    }
    // система сменила тему (вечером телефон сам переходит на тёмную) — следом; выбор кнопкой при этом снимается (choice);
    // в приложении об этом говорит оболочка — событием neolab-system-theme
    var onSystem = function() {
        if (want() !== DARK) apply(want(), false);
    };
    if (MQ) {
        if (MQ.addEventListener) MQ.addEventListener('change', onSystem);
        else if (MQ.addListener) MQ.addListener(onSystem);
    }
    window.addEventListener('neolab-system-theme', onSystem);
    // кнопку — в шапку сразу, как только шапка разобрана (следующий за .brand элемент), до скриптов материала:
    // так она не сдвигает вёрстку после старта сцены. Каталог (места data-theme-slot) — по DOMContentLoaded.
    if (window.MutationObserver) {
        var early = new MutationObserver(function() {
            var br = document.querySelector('.brand');
            if (!br) return;
            if (br.querySelector('[data-theme-slot]')) {
                early.disconnect();
                return;
            }
            var nx = br;
            while (nx && !nx.nextElementSibling) nx = nx.parentElement;
            if (!nx || !nx.nextElementSibling) return;
            early.disconnect();
            addButton();
        });
        early.observe(root, {
            childList: true,
            subtree: true
        });
        document.addEventListener('DOMContentLoaded', function() {
            early.disconnect();
        });
    }
    document.addEventListener('DOMContentLoaded', function() {
        addButton();
        if (DARK) {
            cssNow();
            mapTree(document.body);
            applyLogos();
        }
    });
    // переключили в другой вкладке лаборатории — эта следует за ней
    window.addEventListener('storage', function(e) {
        if (e.key === KEY && want() !== DARK) apply(want(), false);
    });
    // вернулись «Назад»/«Вперёд» — браузер достаёт страницу из памяти (bfcache) в прежней теме, а о смене темы, пока
    // она там лежала, Safari не говорит ('storage' не приходит): сверить с выбором заново; так же — вкладка снова на экране
    // (12.10.2026: каталог светлый, а diffusion после «Вперёд» — тёмный)
    var recheck = function() {
        if (want() !== DARK) apply(want(), false);
    };
    window.addEventListener('pageshow', function(e) {
        if (e.persisted) recheck();
    });
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden) recheck();
    });
})();

/* «Открыть в программе» и «Скачать» — справа от «← Лаборатория NeoFamily» в шапке материала (docs/desktop-app.md, «Ссылки
   на материалы»). Только сайт в браузере на Mac и Windows: не на iPad (Safari iPadOS называет себя Mac — у него касания),
   не на телефонах и Linux, не внутри приложений и программы (страницы снимка помечены neolab-app). Ссылка
   neofamily-lab://<путь страницы>[#якорь] открывает программу «Лаборатория NeoFamily» на этом материале
   (lab-app/desktop/main.js, openLink); выбор не запоминается (решение заказчика 07.11.2026). Браузер не скажет, стоит ли
   программа, поэтому рядом всегда «Скачать», а если через 2 с страница не потеряла фокус — подсказка под кнопкой.
   С первого кадра и без сдвигов (заказчик, 07.11.2026: «при открытии мигает экран и меняется верстка от того что появляется
   кнопка»): ставится, как только разобрана ссылка «← Лаборатория NeoFamily» — наблюдатель запущен отсюда, из <head>, до
   первой отрисовки, — в саму строку, обёрткой нулевой ширины и высоты; пилюля выступает из неё (position:absolute). Строка,
   колонка и сетка шапки — те же, что без кнопки, а при смене шрифта кнопка едет вместе с соседкой. Размер — как у неё.
   Не помещается — «В программе» и «Скачать», иначе нет совсем; до 820 px (шапка телефона) — нет.
   Проверка по всем материалам — .deploy/tools/check_assets.py (deploy.sh без неё assets на прод не выложит). */
(function() {
    'use strict';
    if (window.labOpenApp) return;
    window.labOpenApp = true;
    var ua = navigator.userAgent || '';
    var MAC = /Macintosh/.test(ua) && !(navigator.maxTouchPoints > 1);
    if (!MAC && !/Windows NT/.test(ua)) return;
    if (window.NeoLabApp || document.querySelector('meta[name="neolab-app"]')) return;
    // сцена во фрейме srcdoc (diffusion, osmosis): адрес и переход — у страницы-обёртки; чужой фрейм — без кнопки
    var topWin = window,
        loc = location;
    try {
        if (window.parent !== window) {
            if (loc.protocol !== 'about:' || !parent.location.hostname) return;
            if (parent.NeoLabApp || parent.document.querySelector('meta[name="neolab-app"]')) return;
            topWin = parent;
            loc = parent.location;
        }
    } catch (e) {
        return;
    }
    if (!/^https?:$/.test(loc.protocol) || loc.pathname === '/' ||
        /^\/(?:privacy|terms|support|download|app|assets)(?:\/|$)/.test(loc.pathname)) return;
    var FIREFOX = /Firefox\//.test(ua),
        GAP = 8;
    var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" ' +
        'stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
    var CSS =
        // обёртка в строке «← Лаборатория NeoFamily»: нулевая ширина и высота — строке и колонке шапки не добавляет ничего
        'lab-open-app{display:inline-block;position:relative;width:0;height:0;margin:0;padding:0;border:0;vertical-align:top;overflow:visible}' +
        'lab-open-app[hidden]{display:none!important}' +
        'lab-open-app .lab-open-in{position:absolute;left:' + GAP + 'px;top:0;display:flex;align-items:center;gap:10px;white-space:nowrap;' +
        'visibility:hidden;font-style:normal;letter-spacing:normal;text-transform:none}' +
        'lab-open-app .lab-open-in.on{visibility:visible}' +
        'lab-open-app [hidden]{display:none!important}' +
        'lab-open-app a.lab-open-btn{display:inline-flex;align-items:center;gap:6px;box-sizing:border-box;height:25px;padding:4px 11px 4px 8px;' +
        'margin:0;border:1px solid #9fc9bc;border-radius:999px;background:#fff;color:#1f6f5c;font-family:inherit;font-size:12.5px;' +
        'font-weight:600;line-height:15px;text-decoration:none;cursor:pointer}' +
        'lab-open-app a.lab-open-btn:hover{background:#eef7f3}' +
        'lab-open-app a.lab-open-btn:focus-visible{outline:2px solid #287b68;outline-offset:2px}' +
        'lab-open-app a.lab-open-btn svg{width:13px;height:13px;display:block;flex:0 0 auto}' +
        'lab-open-app .lab-open-note{font-family:inherit;font-size:12px;line-height:15px;font-weight:400;color:#7a8785}' +
        'lab-open-app .lab-open-note a,.lab-open-pop a{color:#287b68;font-weight:600;text-decoration:none}' +
        'lab-open-app .lab-open-note a:hover,.lab-open-pop a:hover{text-decoration:underline}' +
        // подсказка «не открылась» — карточкой под кнопкой, как всплывашка (i)
        '.lab-open-pop{position:fixed;z-index:2147483000;box-sizing:border-box;width:min(280px,calc(100vw - 20px));padding:11px 13px 12px;' +
        'border:1px solid #d8e2df;border-radius:12px;background:#fff;color:#1f2b2a;box-shadow:0 10px 28px rgba(31,43,42,.16);' +
        'font-size:13px;line-height:1.4}' +
        '.lab-open-pop[hidden]{display:none}' +
        '.lab-open-pop b{display:block;margin:0 0 4px;font-weight:650}' +
        '.lab-open-pop p{margin:0;color:#43514f}' +
        'html[data-theme=dark] lab-open-app a.lab-open-btn{background:#2c2c2e;border-color:#3f6f62;color:#7fd1b9}' +
        'html[data-theme=dark] lab-open-app a.lab-open-btn:hover{background:#1f3a33}' +
        'html[data-theme=dark] lab-open-app .lab-open-note{color:#9a9ea6}' +
        'html[data-theme=dark] lab-open-app .lab-open-note a,html[data-theme=dark] .lab-open-pop a{color:#7fd1b9}' +
        'html[data-theme=dark] .lab-open-pop{background:#2c2c2e;border-color:#48484a;color:#ececf0;box-shadow:0 10px 28px rgba(0,0,0,.45)}' +
        'html[data-theme=dark] .lab-open-pop p{color:#b9bcc4}';
    // от полного к короткому; «Скачать» — во всех
    var STEPS = [
        ['Открыть в программе', true],
        ['Открыть в программе', false],
        ['В программе', false]
    ];
    var back, wrap, inner, btn, label, ask, pop, mo = null,
        popTimer = 0,
        waitTimer = 0,
        fitTimer = 0;

    function link() {
        var p = loc.pathname.replace(/^\/+|\/+$/g, '').replace(/\/index\.html$/, '');
        return 'neofamily-lab://' + p + (loc.hash || '');
    }

    // что ещё видно в шапке: кнопка ложится только на пустое место своей строки
    function blockers() {
        var head = back.closest('header, .intro') || back.parentElement,
            out = [];
        [].forEach.call(head.querySelectorAll('*'), function(e) {
            if (e === back || e.contains(back) || back.contains(e) || wrap.contains(e)) return;
            var r = e.getBoundingClientRect();
            if (r.width && r.height && getComputedStyle(e).visibility !== 'hidden') out.push(r);
        });
        return out;
    }

    function fit() {
        if (!wrap || !back.isConnected) return;
        var b = back.getBoundingClientRect();
        if (window.innerWidth <= 820 || !b.width) {
            wrap.hidden = true;
            return;
        }
        wrap.hidden = false;
        // размер — как у «← Лаборатория NeoFamily» этой страницы: у части материалов она мельче (11,5 px, 20 px высотой)
        var cs = getComputedStyle(back),
            fs = parseFloat(cs.fontSize) || 12.5;
        btn.style.height = Math.round(b.height) + 'px';
        btn.style.fontSize = cs.fontSize;
        btn.style.lineHeight = cs.lineHeight;
        btn.style.padding = cs.padding;
        inner.lastChild.style.fontSize = (fs - 0.5) + 'px';
        btn.firstChild.style.width = btn.firstChild.style.height = Math.round(fs + 0.5) + 'px';
        inner.style.top = '0px';
        inner.style.height = Math.round(b.height) + 'px';
        inner.style.top = Math.round(b.top - inner.getBoundingClientRect().top) + 'px';
        var head = back.closest('header, .intro') || back.parentElement || document.body;
        var lim = Math.min(head.getBoundingClientRect().right, document.documentElement.clientWidth - 8);
        var others = blockers();
        for (var i = 0; i < STEPS.length; i++) {
            label.textContent = STEPS[i][0];
            ask.hidden = !STEPS[i][1];
            var r = inner.getBoundingClientRect();
            var free = r.right <= lim + 0.5 && !others.some(function(q) {
                return q.left < r.right - 1 && q.right > r.left + 1 && q.top < r.bottom - 1 && q.bottom > r.top + 1;
            });
            if (free) {
                if (!inner.classList.contains('on')) {
                    inner.classList.add('on');
                    window.labOpenAppShownAt = performance.now();
                }
                return;
            }
        }
        wrap.hidden = true;
    }

    function fitSoon() {
        clearTimeout(fitTimer);
        fitTimer = setTimeout(fit, 50);
    }

    function hidePop() {
        clearTimeout(popTimer);
        if (pop) pop.hidden = true;
        document.removeEventListener('pointerdown', outside, true);
        window.removeEventListener('scroll', hidePop, true);
    }

    function outside(e) {
        if (pop && !pop.contains(e.target) && !wrap.contains(e.target)) hidePop();
    }

    function showPop() {
        if (!pop) {
            pop = document.createElement('div');
            pop.className = 'lab-open-pop';
            pop.setAttribute('role', 'status');
            pop.innerHTML = '<b>Программа не открылась?</b><p>Скачайте её или обновите до новой версии — <a href="/download/">скачать</a></p>';
            document.body.appendChild(pop);
        }
        var r = btn.getBoundingClientRect();
        pop.hidden = false;
        pop.style.top = Math.round(r.bottom + 8) + 'px';
        pop.style.left = Math.round(Math.max(10, Math.min(r.left, window.innerWidth - pop.offsetWidth - 10))) + 'px';
        clearTimeout(popTimer);
        popTimer = setTimeout(hidePop, 9000);
        document.addEventListener('pointerdown', outside, true);
        window.addEventListener('scroll', hidePop, true);
    }

    function launch(e) {
        var url = link();
        btn.href = url;
        hidePop();
        // Firefox без программы открыл бы вместо материала страницу ошибки — ему ссылку через невидимый фрейм
        if (FIREFOX) {
            e.preventDefault();
            var f = document.createElement('iframe');
            f.style.display = 'none';
            f.src = url;
            document.body.appendChild(f);
            setTimeout(function() {
                f.remove();
            }, 4000);
        }
        // программа открылась или браузер спросил разрешение — страница теряет фокус; нет — подсказка
        var lost = false,
            off = function() {
                lost = true;
            };
        window.addEventListener('blur', off);
        topWin.addEventListener('blur', off);
        document.addEventListener('visibilitychange', off);
        clearTimeout(waitTimer);
        waitTimer = setTimeout(function() {
            window.removeEventListener('blur', off);
            topWin.removeEventListener('blur', off);
            document.removeEventListener('visibilitychange', off);
            if (!lost && document.visibilityState === 'visible' && document.hasFocus()) showPop();
        }, 2000);
    }

    function mount() {
        if (wrap) return true;
        var b = document.querySelector('.intro a.back, a.back');
        if (!b || !b.parentNode) return false;
        back = b;
        var st = document.createElement('style');
        st.setAttribute('data-theme-skip', '');
        st.textContent = CSS;
        (document.head || document.documentElement).appendChild(st);
        wrap = document.createElement('lab-open-app');
        wrap.innerHTML = '<span class="lab-open-in"><a class="lab-open-btn">' + ICON + '<span></span></a>' +
            '<span class="lab-open-note"><span>Нет программы? </span><a href="/download/">Скачать</a></span></span>';
        inner = wrap.firstChild;
        btn = inner.firstChild;
        label = btn.lastChild;
        ask = inner.lastChild.firstChild;
        btn.href = link();
        btn.title = 'Открыть этот материал в программе «Лаборатория NeoFamily» для компьютера';
        btn.setAttribute('aria-label', 'Открыть в программе «Лаборатория NeoFamily»');
        if (topWin !== window) btn.target = '_top';
        btn.addEventListener('click', launch);
        back.parentNode.insertBefore(wrap, back.nextSibling);
        window.labOpenAppAt = performance.now();
        fit();
        window.addEventListener('resize', function() {
            hidePop();
            fitSoon();
        });
        window.addEventListener('load', fitSoon);
        document.addEventListener('DOMContentLoaded', fitSoon);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSoon);
        // шапка меняет раскладку и после загрузки (шрифт, theme.js, подписи материала) — вариант кнопки пересчитать
        if (window.ResizeObserver) {
            var ro = new ResizeObserver(fitSoon);
            ro.observe(back);
            var head = back.closest('header, .intro');
            if (head) ro.observe(head);
        }
        return true;
    }

    // этот файл — в <head>: ссылка «← Лаборатория NeoFamily» ещё не разобрана — ждать её наблюдателем, до первой отрисовки
    if (!mount()) {
        if (window.MutationObserver) {
            mo = new MutationObserver(function() {
                if (mount() && mo) {
                    mo.disconnect();
                    mo = null;
                }
            });
            mo.observe(document.documentElement, {
                childList: true,
                subtree: true
            });
        }
        document.addEventListener('DOMContentLoaded', function() {
            if (mo) {
                mo.disconnect();
                mo = null;
            }
            mount();
        });
    }
})();