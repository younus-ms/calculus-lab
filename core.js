// ==========================================================================
// Calculus Lab — المحرّك الأساسي (core)
// مسؤول عن أربعة أشياء فقط:
//   1) تسجيل المحطات المئة (كل محطة ملف مستقل يسجّل نفسه عبر LAB.define).
//   2) اللغة: عربي/إنجليزي مع حفظ اختيار المستخدم على جهازه.
//   3) التنقّل بين الصفحة الرئيسية والمحطات عبر الـ hash في العنوان (#/s7).
//   4) المكوّنات المشتركة: المنزلقات، بطاقات الأرقام، لوحة الرسم canvas،
//      وأداة رسم الدوال (LAB.plot) التي تحوّل إحداثيات الرياضيات إلى بكسل.
// كل محطة تستقبل كائن api وتبني داخله واجهتها ورسمها بنفسها.
// ==========================================================================
(function () {
  'use strict';

  var LAB = (window.LAB = window.LAB || { stations: [] });
  // سجل المحطات: كل ملف محطة ينادي LAB.define({...}) وقت التحميل.
  LAB.define = function (s) { LAB.stations.push(s); };

  var LS_LANG = 'calc.lang';
  var DEFAULT_LANG = 'ar';
  // اللغة الحالية: ?lang=ar|en في العنوان (مفيدة للعرض على بروجكتور)،
  // وإلا آخر اختيار محفوظ، وإلا العربية. أي اختيار جديد يُحفظ كافتراضي.
  LAB.lang = (function () {
    try {
      var forced = new URLSearchParams(location.search).get('lang');
      if (forced === 'ar' || forced === 'en') return forced;
    } catch (e) {}
    try { return localStorage.getItem(LS_LANG) || DEFAULT_LANG; } catch (e) { return DEFAULT_LANG; }
  })();
  LAB.t = function (ar, en) { return LAB.lang === 'ar' ? ar : en; };
  // اختيار النص المناسب من كائن {ar, en}: كل نص في المحطات يُكتب بالشكل ده.
  LAB.pick = function (o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return o[LAB.lang] != null ? o[LAB.lang] : o.en;
  };
  // تنسيق الأرقام: فاصلة آلاف (1,234) وعدد منازل عشرية محدد.
  LAB.fmt = function (v, d) {
    if (v == null || isNaN(v) || !isFinite(v)) return '—';
    var n = Number(v);
    var s = (d == null) ? String(Math.round(n)) : n.toFixed(d);
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };
  // عزل رقمي: نغلّف القيمة بمحرفَي LRI/PDI (U+2066/U+2069) حتى تظهر الأرقام
  // والوحدات بترتيب صحيح جوه نص عربي (RTL) — شرط أساسي في كل بطاقة رقم.
  // العزل الرقمي: نستخدم LRE/PDF (U+202A/U+202C) لأنها مدعومة في الكانفس
  // أيضًا (محارف العزل U+2066/U+2069 لا يطبقها كانفس كروم).
  LAB.n = function (s) { return '\u202a' + s + '\u202c'; };
  // صيغة رقمية مختصرة للقيم الصغيرة جدًا أو الكبيرة جدًا (1.2×10⁻⁴).
  LAB.sci = function (v, d) {
    if (v == null || isNaN(v) || !isFinite(v)) return '—';
    var a = Math.abs(v);
    if (a !== 0 && (a < 1e-3 || a >= 1e5)) {
      var e = Math.floor(Math.log10(a));
      var m = v / Math.pow(10, e);
      return m.toFixed(d == null ? 2 : d) + '\u00d710' + String(e).replace('-', '\u207b')
        .replace(/[0-9]/g, function (c) { return '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'[+c]; });
    }
    return LAB.fmt(v, d);
  };

  // عزل المقاطع اللاتينية/الرياضية داخل النص العربي: أي مقطع متصل من حروف
  // لاتينية أو أرقام أو رموز رياضية بين نص عربي يُغلَّف بعنصر .fx (LTR isolate)
  // حتى لا يقلب محرك الاتجاه ترتيب المعادلة. الوسوم <b> وأمثالها تُترك كما هي.
  var MATH_RUN = /[A-Za-z0-9\u00b2\u00b3\u00b9\u2070-\u209f\u03b1-\u03c9\u0391-\u03a9+\-\u2212*\/^=<>|()\[\]{}\u2032\u2033~\u2248\u2264\u2265\u2192\u2190\u221e\u00b7.,;:!?'"\u2066\u2069 ]+/g;
  LAB.rich = function (s) {
    if (s == null) return '';
    s = String(s);
    if (LAB.lang !== 'ar') return s;
    return s.split(/(<[^>]+>)/).map(function (part) {
      if (!part || part.charAt(0) === '<') return part;
      return part.replace(MATH_RUN, function (m) {
        // المسافات تبقى خارج العزل، وإلا التصقت الكلمة العربية بالمقطع الرياضي.
        var lead = /^\s*/.exec(m)[0], trail = /\s*$/.exec(m)[0];
        var body = m.slice(lead.length, m.length - trail.length);
        if (!/[A-Za-z0-9]/.test(body)) return m;         // مسافات أو رموز فقط: اتركها
        return lead + '<span class="fx">' + body + '</span>' + trail;
      });
    }).join('');
  };

  // ألوان موحّدة لكل الرسومات (تُستخدم في المحطات بدل كتابة الأكواد).
  LAB.C = {
    teal: '#37d6c2', amber: '#f7b23f', violet: '#9a8cf8', red: '#ef6472',
    green: '#5bd97a', blue: '#4aa8e0', ink: '#eaf1fa', muted: 'rgba(147,166,192,.75)',
    grid: 'rgba(120,160,200,.12)', axis: 'rgba(140,175,215,.45)', faint: 'rgba(147,166,192,.35)'
  };

  // أيقونات SVG مضمّنة (بدون أي ملف خارجي).
  var ICON = {
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.1.9 1.8V17h5.2v-1.3c0-.7.3-1.3.9-1.8A6 6 0 0 0 12 3z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
    curve: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 20h18"/><path d="M4 17c5 0 6-12 16-12"/></svg>',
    tangent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 20h18"/><path d="M4 15c4 0 5-6 9-6"/><path d="M9 20l7-11" opacity=".75"/></svg>',
    area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3 20h18"/><path d="M4 17c5 0 6-9 16-9"/><path d="M5 20v-3M9 20v-5M13 20v-7M17 20v-8" opacity=".7"/></svg>',
    sigma: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M17 5H7l6 7-6 7h10"/></svg>',
    surface: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3 18c4-9 14-9 18 0"/><path d="M3 13c4-9 14-9 18 0" opacity=".6"/><path d="M12 6v14" opacity=".4"/></svg>'
  };
  LAB.ICON = ICON;

  // تصنيفات المحطات الستة: كل محطة تعلن تصنيفها في تعريفها (category)،
  // والفهرس يستخدم هذه القائمة للفلترة والعرض.
  LAB.CATS = [
    { id: 'limits',       ar: 'النهايات والاتصال',        en: 'Limits & continuity',  color: '#37d6c2' },
    { id: 'derivative',   ar: 'المشتقة وقواعدها',         en: 'Derivatives & rules',  color: '#f7b23f' },
    { id: 'apps',         ar: 'تطبيقات التفاضل',          en: 'Applications',         color: '#5bd97a' },
    { id: 'multivar',     ar: 'التفاضل متعدد المتغيرات',  en: 'Multivariable',        color: '#9a8cf8' },
    { id: 'integral',     ar: 'التكامل',                  en: 'Integration',          color: '#4aa8e0' },
    { id: 'series',       ar: 'المتسلسلات والمعادلات',    en: 'Series & ODEs',        color: '#ef6472' }
  ];
  LAB.cat = function (id) {
    for (var i = 0; i < LAB.CATS.length; i++) if (LAB.CATS[i].id === id) return LAB.CATS[i];
    return { id: id || '', ar: '', en: '', color: '#93a6c0' };
  };

  var app = document.getElementById('app');
  var rafId = null;
  var cleanupFns = [];
  var stageRefs = [];

  // تنظيف كامل قبل الانتقال لمحطة أخرى: إيقاف حلقة الرسم، فصل ResizeObserver،
  // وتنفيذ أي دالة تنظيف سجّلتها المحطة — وإلا بقيت حلقات رسم تعمل في الخلفية.
  function stopAll() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    stageRefs.forEach(function (fn) { try { fn(); } catch (e) {} });
    stageRefs = [];
    cleanupFns.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanupFns = [];
  }

  /* ---------------- controls ---------------- */
  function ctl(panel, label) {
    var d = document.createElement('div');
    d.className = 'ctl';
    d.innerHTML = '<div class="ctl-head"><span class="ctl-label">' + label + '</span><span class="ctl-val"></span></div>';
    panel.appendChild(d);
    return d;
  }

  var ui = {
    // منزلق (range input): عنوان + قيمة حالية + شريط سحب، وينادي o.oninput مع كل حركة.
    // اتجاه الشريط LTR دائمًا حتى لا ينقلب سلوك السحب في الواجهة العربية.
    slider: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var valEl = d.querySelector('.ctl-val');
      var inp = document.createElement('input');
      inp.type = 'range';
      inp.className = 'range';
      inp.min = o.min; inp.max = o.max; inp.step = o.step == null ? 1 : o.step;
      inp.value = o.value;
      d.appendChild(inp);
      var fmt = o.format || function (v) { return LAB.fmt(v, o.digits); };
      function show() { valEl.textContent = LAB.n(fmt(Number(inp.value))); }
      inp.addEventListener('input', function () { show(); if (o.oninput) o.oninput(Number(inp.value)); });
      show();
      return {
        input: inp,
        set: function (v) { inp.value = v; show(); },
        get value() { return Number(inp.value); }
      };
    },
    // أزرار اختيار (segmented): خيار واحد ظاهر كـ«مفعّل».
    segmented: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var seg = document.createElement('div');
      seg.className = 'seg';
      var btns = o.options.map(function (op) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'seg-btn';
        b.textContent = LAB.pick(op.label);
        b.addEventListener('click', function () {
          btns.forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on');
          if (o.onchange) o.onchange(op.value);
        });
        seg.appendChild(b);
        return b;
      });
      d.appendChild(seg);
      if (o.value != null) {
        var i = o.options.map(function (x) { return x.value; }).indexOf(o.value);
        if (i >= 0) btns[i].classList.add('on');
      }
      return {
        select: function (v) {
          btns.forEach(function (x) { x.classList.remove('on'); });
          var i = o.options.map(function (x) { return x.value; }).indexOf(v);
          if (i >= 0) btns[i].classList.add('on');
        }
      };
    },
    // مفتاح تشغيل/إيقاف بسيط فوق نفس نمط الأزرار، مع نص مختلف لكل حالة.
    toggle: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var seg = document.createElement('div');
      seg.className = 'seg';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'seg-btn' + (o.value ? ' on' : '');
      var state = !!o.value;
      var onLabel = LAB.pick(o.onLabel || { ar: 'مفعّل', en: 'On' });
      var offLabel = LAB.pick(o.offLabel || { ar: 'متوقف', en: 'Off' });
      function paint() { b.textContent = state ? onLabel : offLabel; b.classList.toggle('on', state); }
      b.addEventListener('click', function () { state = !state; paint(); if (o.onchange) o.onchange(state); });
      seg.appendChild(b);
      d.appendChild(seg);
      paint();
      return { get value() { return state; }, set: function (v) { state = !!v; paint(); } };
    },
    // حقل نص قصير (للمحطات التي تحتاج إدخالًا من الطالب).
    text: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'search';
      inp.style.width = '100%';
      inp.value = o.value || '';
      inp.maxLength = o.maxLength || 40;
      inp.addEventListener('input', function () { if (o.oninput) o.oninput(inp.value); });
      d.appendChild(inp);
      return { el: inp, get value() { return inp.value; }, set: function (v) { inp.value = v; } };
    },
    // زر تنفيذ فعل. يُعيد مقبضًا لتغيير نص الزر لاحقًا (تشغيل/إيقاف مؤقت).
    button: function (panel, o) {
      var d = document.createElement('div');
      d.className = 'ctl';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.innerHTML = LAB.pick(o.label);
      b.addEventListener('click', function () { if (o.onclick) o.onclick(b); });
      d.appendChild(b);
      panel.appendChild(d);
      return { el: b, setLabel: function (html) { b.innerHTML = html; } };
    }
  };
  LAB.ui = ui;

  /* ---------------- stage ---------------- */
  // لوحة الرسم: canvas داخل الحاوية، أبعادها الفيزيائية مضروبة في
  // devicePixelRatio حتى لا تبدو ضبابية على شاشات retina، وتراقب تغيّر العرض
  // بـ ResizeObserver ثم تنادي onDraw. الارتفاع من النسبة o.ratio.
  function makeStage(host, o) {
    o = o || {};
    var cv = document.createElement('canvas');
    cv.className = 'cv';
    host.appendChild(cv);
    var ctx = cv.getContext('2d');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = 0, H = 0;
    var ratio = o.ratio || 0.58;
    var api = {
      ctx: ctx, canvas: cv,
      get w() { return W; }, get h() { return H; },
      fit: fit, redraw: fit
    };
    function fit() {
      var r = host.getBoundingClientRect();
      W = Math.max(300, Math.round(r.width));
      H = Math.max(170, Math.round(W * ratio));
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (o.onResize) o.onResize(W, H);
      if (o.onDraw) o.onDraw(ctx, W, H);
    }
    var ro = new ResizeObserver(function () { fit(); });
    ro.observe(host);
    stageRefs.push(function () { ro.disconnect(); });
    fit();
    return api;
  }

  // بطاقة رقم واحدة (metric): عنوان + قيمة + وحدة.
  function makeMetric(host, o) {
    var tile = document.createElement('div');
    tile.className = 'metric';
    tile.innerHTML = '<div class="m-val"><span class="m-num">—</span><span class="m-unit"></span></div><div class="m-lab"></div>';
    host.appendChild(tile);
    var numEl = tile.querySelector('.m-num');
    var unitEl = tile.querySelector('.m-unit');
    tile.querySelector('.m-lab').innerHTML = LAB.rich(LAB.pick(o.label));
    if (o.unit) unitEl.textContent = LAB.pick(o.unit);
    return {
      el: tile,
      // توحيد الصيغة: أي قيمة بين 0.001 و10000 تُعرض عشريًا عاديًا حتى لو وصلت
      // بصيغة علمية من المحطة، والصيغة العلمية تبقى للحالات المتطرفة فقط.
      set: function (v, unit) {
        var s = String(v);
        var m = /^(-?\d+(?:\.\d+)?)[eE]([+-]?\d+)$/.exec(s);
        if (m) {
          var num = parseFloat(s);
          if (Math.abs(num) >= 1e-3 && Math.abs(num) < 1e4) {
            s = num.toFixed(Math.abs(num) < 0.01 ? 5 : 4).replace(/0+$/, '').replace(/\.$/, '');
          }
        }
        numEl.textContent = '\u2066' + s + '\u2069';
        if (unit != null) unitEl.textContent = unit;
      },
      tone: function (color) { numEl.style.color = color || ''; }
    };
  }

  /* ---------------- canvas text + plot helper ---------------- */
  // نص على الكانفس: اتجاه الفقرة يتبع لغة الواجهة حتى يترتب النص العربي
  // والأرقام صح (bidi). المحاذاة تُقاس على الصندوق، فالطرف x يعني نفس الجهة.
  function ctext(ctx, str, x, y, o) {
    o = o || {};
    ctx.save();
    ctx.direction = o.dir || (LAB.lang === 'ar' ? 'rtl' : 'ltr');
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = o.baseline || 'alphabetic';
    ctx.font = o.font || '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
    ctx.fillStyle = o.color || LAB.C.muted;
    // محرفا الشرطة العليا (′ ″) غير موجودين في خطوط الكانفس الافتراضية،
    // فنستبدلهما بعلامات اقتباس عادية حتى يظهر f′ و f″ على الرسم.
    ctx.fillText(String(str).replace(/\u2032/g, "'").replace(/\u2033/g, "''"), x, y);
    ctx.restore();
  }
  LAB.ctext = ctext;

  // خطوات "لطيفة" لمحاور الرسم (1، 2، 5 × 10^n) حتى تبقى الأرقام قابلة للقراءة.
  function niceStep(range, count) {
    var raw = range / Math.max(1, count);
    var p = Math.pow(10, Math.floor(Math.log10(raw)));
    var m = raw / p;
    var s = m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10;
    return s * p;
  }

  // أداة الرسم الرياضي: تحوّل إحداثيات (x,y) إلى بكسل، وترسم شبكة ومحاور
  // ومنحنى/مماس/مستطيلات/منطقة. تُبنى من جديد في كل إعادة رسم لأن أبعاد
  // اللوحة تتغيّر مع حجم الشاشة.
  LAB.plot = function (st, o) {
    o = o || {};
    var ctx = st.ctx, W = st.w, H = st.h;
    var pad = o.pad || { l: 44, r: 16, t: 16, b: 30 };
    var xlo = o.xlo, xhi = o.xhi, ylo = o.ylo, yhi = o.yhi;
    // o.view يسمح برسم أكثر من لوحة داخل نفس الكانفس (لوحة فوق لوحة) — يُستخدم في
    // المحطات التي تقارن دالتين أو ثلاث بمقاييس مختلفة.
    var vx = o.view ? o.view.x : 0, vy = o.view ? o.view.y : 0;
    var vw = o.view ? o.view.w : W, vh = o.view ? o.view.h : H;
    var gx0 = vx + pad.l, gx1 = vx + vw - pad.r, gy0 = vy + vh - pad.b, gy1 = vy + pad.t;
    function X(v) { return gx0 + ((v - xlo) / (xhi - xlo)) * (gx1 - gx0); }
    function Y(v) { return gy0 - ((v - ylo) / (yhi - ylo)) * (gy0 - gy1); }
    function iX(px) { return xlo + ((px - gx0) / (gx1 - gx0)) * (xhi - xlo); }
    function iY(py) { return ylo + ((gy0 - py) / (gy0 - gy1)) * (yhi - ylo); }
    var P = {
      ctx: ctx, w: W, h: H, xlo: xlo, xhi: xhi, ylo: ylo, yhi: yhi,
      X: X, Y: Y, iX: iX, iY: iY, gx0: gx0, gx1: gx1, gy0: gy0, gy1: gy1,
      // خلفية متدرّجة + شبكة + محاور بأرقام
      frame: function (opts) {
        opts = opts || {};
        var bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#050a14'); bg.addColorStop(1, '#03060c');
        ctx.fillStyle = bg; ctx.fillRect(vx, vy, vw, vh);
        var sx = niceStep(xhi - xlo, Math.max(3, Math.round((gx1 - gx0) / 78)));
        var sy = niceStep(yhi - ylo, Math.max(2, Math.round((gy0 - gy1) / 52)));
        ctx.lineWidth = 1;
        ctx.strokeStyle = LAB.C.grid;
        var v, px, py;
        for (v = Math.ceil(xlo / sx) * sx; v <= xhi + 1e-9; v += sx) {
          px = Math.round(X(v)) + 0.5;
          ctx.beginPath(); ctx.moveTo(px, gy1); ctx.lineTo(px, gy0); ctx.stroke();
        }
        for (v = Math.ceil(ylo / sy) * sy; v <= yhi + 1e-9; v += sy) {
          py = Math.round(Y(v)) + 0.5;
          ctx.beginPath(); ctx.moveTo(gx0, py); ctx.lineTo(gx1, py); ctx.stroke();
        }
        // المحاور: الصفر إن كان داخل المدى، وإلا حدود الإطار
        var ax = (ylo <= 0 && yhi >= 0) ? Y(0) : gy0;
        var ay = (xlo <= 0 && xhi >= 0) ? X(0) : gx0;
        ctx.strokeStyle = LAB.C.axis; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(gx0, ax); ctx.lineTo(gx1, ax);
        ctx.moveTo(ay, gy0); ctx.lineTo(ay, gy1); ctx.stroke();
        // أرقام المحاور
        var xf = opts.xfmt || function (v) { return LAB.fmt(v, Math.abs(sx) < 1 ? 2 : 0); };
        var yf = opts.yfmt || function (v) { return LAB.fmt(v, Math.abs(sy) < 1 ? 2 : 0); };
        ctx.direction = 'ltr';
        for (v = Math.ceil(xlo / sx) * sx; v <= xhi + 1e-9; v += sx) {
          if (Math.abs(v) < 1e-9) continue;
          ctext(ctx, xf(v), X(v), Math.min(gy0 + 13, vy + vh - 4), { align: 'center', dir: 'ltr', color: LAB.C.faint, font: '600 9.5px system-ui,sans-serif' });
        }
        for (v = Math.ceil(ylo / sy) * sy; v <= yhi + 1e-9; v += sy) {
          if (Math.abs(v) < 1e-9) continue;
          ctext(ctx, yf(v), gx0 - 5, Y(v) + 3, { align: 'right', dir: 'ltr', color: LAB.C.faint, font: '600 9.5px system-ui,sans-serif' });
        }
        if (opts.xlab) ctext(ctx, opts.xlab, gx1 - 2, ax - 6, { align: 'right', color: LAB.C.muted });
        if (opts.ylab) ctext(ctx, opts.ylab, gx0 + 3, gy1 + 9, { align: 'left', color: LAB.C.muted });
        return P;
      },
      // منحنى دالة: أخذ عينات من from إلى to، مع قص القيم الخارجة عن المدى
      // حتى لا ترسم خطوطًا رأسية وهمية عند القفزات.
      curve: function (f, opts) {
        opts = opts || {};
        var a = opts.from == null ? xlo : opts.from;
        var b = opts.to == null ? xhi : opts.to;
        var n = opts.samples || 420;
        var yy = yhi + (yhi - ylo) * 2, yl = ylo - (yhi - ylo) * 2;
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = opts.color || LAB.C.teal;
        ctx.lineWidth = opts.width || 2.1;
        if (opts.dash) ctx.setLineDash(opts.dash);
        ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        var started = false;
        for (var i = 0; i <= n; i++) {
          var xv = a + (b - a) * i / n;
          var yv = f(xv);
          if (!isFinite(yv) || yv > yy || yv < yl) { started = false; continue; }
          var px = X(xv), py = Y(yv);
          if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
        return P;
      },
      // منطقة تحت المنحنى بين a وb (للنهايات/التكامل/المتوسط).
      area: function (f, a, b, opts) {
        opts = opts || {};
        var n = opts.samples || 240;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(X(a), Y(opts.base == null ? 0 : opts.base));
        for (var i = 0; i <= n; i++) {
          var xv = a + (b - a) * i / n;
          var yv = f(xv);
          if (!isFinite(yv)) continue;
          ctx.lineTo(X(xv), Y(Math.max(ylo, Math.min(yhi, yv))));
        }
        ctx.lineTo(X(b), Y(opts.base == null ? 0 : opts.base));
        ctx.closePath();
        ctx.fillStyle = opts.fill || 'rgba(55,214,194,.16)';
        ctx.fill();
        if (opts.stroke) { ctx.strokeStyle = opts.stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
        ctx.restore();
        return P;
      },
      // مستطيل بإحداثيات رياضية (قاعدة رسم مستطيلات ريمان).
      rect: function (x0, x1, y0, y1, opts) {
        opts = opts || {};
        ctx.save();
        var px = X(Math.min(x0, x1)), pw = Math.abs(X(x1) - X(x0));
        var py = Y(Math.max(y0, y1)), ph = Math.abs(Y(y1) - Y(y0));
        if (opts.fill) { ctx.fillStyle = opts.fill; ctx.fillRect(px, py, pw, ph); }
        if (opts.stroke !== null) {
          ctx.strokeStyle = opts.stroke || LAB.C.teal;
          ctx.lineWidth = opts.width || 1;
          ctx.strokeRect(px + 0.5, py + 0.5, Math.max(0.5, pw - 1), Math.max(0.5, ph - 1));
        }
        ctx.restore();
        return P;
      },
      // خط مستقيم بين نقطتين في إحداثيات الرياضيات.
      line: function (x0, y0, x1, y1, opts) {
        opts = opts || {};
        ctx.save();
        ctx.strokeStyle = opts.color || LAB.C.amber;
        ctx.lineWidth = opts.width || 1.8;
        if (opts.dash) ctx.setLineDash(opts.dash);
        ctx.beginPath(); ctx.moveTo(X(x0), Y(y0)); ctx.lineTo(X(x1), Y(y1)); ctx.stroke();
        ctx.restore();
        return P;
      },
      // سهم (للمتجهات: التدرّج، اتجاه الصعود، السرعات).
      arrow: function (x0, y0, x1, y1, opts) {
        opts = opts || {};
        var px0 = X(x0), py0 = Y(y0), px1 = X(x1), py1 = Y(y1);
        var ang = Math.atan2(py1 - py0, px1 - px0);
        var head = opts.head || 7;
        ctx.save();
        ctx.strokeStyle = opts.color || LAB.C.violet;
        ctx.fillStyle = opts.color || LAB.C.violet;
        ctx.lineWidth = opts.width || 2;
        ctx.beginPath(); ctx.moveTo(px0, py0); ctx.lineTo(px1, py1); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(px1, py1);
        ctx.lineTo(px1 - head * Math.cos(ang - 0.4), py1 - head * Math.sin(ang - 0.4));
        ctx.lineTo(px1 - head * Math.cos(ang + 0.4), py1 - head * Math.sin(ang + 0.4));
        ctx.closePath(); ctx.fill();
        ctx.restore();
        return P;
      },
      // نقطة (مع هالة اختيارية) — النقطة التي يحرّكها الطالب.
      dot: function (x, y, opts) {
        opts = opts || {};
        var r = opts.r || 4;
        ctx.save();
        if (opts.halo) {
          ctx.fillStyle = opts.halo;
          ctx.beginPath(); ctx.arc(X(x), Y(y), r + 5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = opts.color || LAB.C.amber;
        ctx.beginPath(); ctx.arc(X(x), Y(y), r, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        return P;
      },
      // خط رأسي/أفقي متقطّع (خط مساعدة عند x أو y).
      vline: function (x, opts) { opts = opts || {}; return P.line(x, opts.from == null ? ylo : opts.from, x, opts.to == null ? yhi : opts.to, opts); },
      hline: function (y, opts) { opts = opts || {}; return P.line(opts.from == null ? xlo : opts.from, y, opts.to == null ? xhi : opts.to, y, opts); },
      // صندوق خلفية شبه شفاف: يُرسم تحت أي نص فوق الرسم حتى يبقى مقروءًا.
      box: function (px, py, w, h) {
        ctx.save();
        var r = 6;
        ctx.beginPath();
        ctx.moveTo(px + r, py);
        ctx.arcTo(px + w, py, px + w, py + h, r);
        ctx.arcTo(px + w, py + h, px, py + h, r);
        ctx.arcTo(px, py + h, px, py, r);
        ctx.arcTo(px, py, px + w, py, r);
        ctx.closePath();
        ctx.fillStyle = 'rgba(4,8,16,.80)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(36,55,79,.85)'; ctx.lineWidth = 1; ctx.stroke();
        ctx.restore();
        return P;
      },
      // مفتاح ألوان: مربّع صغير بلون العنصر + نصه. items = [{c:'#..', t:'...'}]
      // تُرسم في الزاوية العلوية اليسرى افتراضيًا، وتُقاس بالبكسل من النص نفسه.
      legend: function (items, opts) {
        opts = opts || {};
        ctx.save();
        ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
        var wmax = 0, vmax = 0;
        items.forEach(function (it) {
          wmax = Math.max(wmax, ctx.measureText(it.t).width);
          if (it.v != null) vmax = Math.max(vmax, ctx.measureText(String(it.v)).width);
        });
        var lh = 18, padX = 10, padY = 8;
        var bw = wmax + vmax + (vmax ? 40 : 26), bh = items.length * lh + padY * 2 - 4;
        var pos = opts.pos || 'tl';
        var bx = opts.x != null ? opts.x : (pos === 'tr' || pos === 'br') ? gx1 - bw - 8
               : (pos === 'tc' || pos === 'bc') ? gx0 + (gx1 - gx0 - bw) / 2 : gx0 + 8;
        var by = opts.y != null ? opts.y : (pos === 'bl' || pos === 'br' || pos === 'bc') ? gy0 - bh - 10 : gy1 + 8;
        ctx.restore();
        P.box(bx, by, bw, bh);
        var rtl = LAB.lang === 'ar';
        items.forEach(function (it, i) {
          var y = by + padY + 9 + i * lh;
          // النقطة في الجهة القريبة من بداية السطر (يمين في العربية)، والنص بعده،
          // والقيمة الرقمية في الطرف الآخر باتجاه LTR دائمًا حتى لا تنتقل الإشارة.
          ctx.save();
          ctx.fillStyle = it.c || LAB.C.teal;
          ctx.beginPath(); ctx.arc(rtl ? bx + bw - 12 : bx + 12, y - 3.5, 3.4, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          ctext(ctx, it.t, rtl ? bx + bw - 20 : bx + 20, y,
            { align: rtl ? 'right' : 'left', color: LAB.C.muted, font: '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif' });
          if (it.v != null) {
            ctext(ctx, String(it.v), rtl ? bx + 10 : bx + bw - 10, y,
              { align: rtl ? 'left' : 'right', dir: 'ltr', color: it.c || LAB.C.ink, font: '700 10.5px system-ui,sans-serif' });
          }
        });
        return P;
      },
      // نص بإحداثيات البكسل (لا الرياضيات) — للعناوين والملاحظات.
      text: function (str, px, py, opts) { ctext(ctx, str, px, py, opts); return P; },
      // نص بإحداثيات الرياضيات، مع إزاحة بكسل اختيارية.
      label: function (str, x, y, opts) {
        opts = opts || {};
        ctext(ctx, str, X(x) + (opts.dx || 0), Y(y) + (opts.dy || 0), opts);
        return P;
      }
    };
    return P;
  };

  /* ---------------- chrome ---------------- */
  function headerHTML() {
    return '<header class="topbar"><div class="wrap topbar-in">' +
      '<a class="brand" href="#/" style="color:inherit"><span class="dot"></span>' +
      '<span><span class="bt">' + LAB.t('مختبر التفاضل والتكامل', 'Calculus Lab') + '</span>' +
      '<span class="bs">' + LAB.t('١٠٠ محطة · تفتح بالرسم', '100 STATIONS · DRIVEN BY THE DRAWING') + '</span></span></a>' +
      '<span class="spacer"></span>' +
      '<div class="langswitch">' +
      '<button data-lang="ar" class="' + (LAB.lang === 'ar' ? 'on' : '') + '">عربي</button>' +
      '<button data-lang="en" class="' + (LAB.lang === 'en' ? 'on' : '') + '">EN</button>' +
      '</div></div></header>';
  }

  var indexFilter = { q: '', cat: '' };

  function cardHTML(s) {
    var c = LAB.cat(s.category);
    return '<a class="fact-card" href="#/s' + s.num + '" data-cat="' + (s.category || '') + '">' +
      '<div class="fc-top"><span class="fc-num">' + (s.num < 10 ? '0' + s.num : s.num) + '</span>' +
      '<span class="fc-icon" style="color:' + c.color + ';background:' + c.color + '18;border-color:' + c.color + '38">' + (s.icon || ICON.curve) + '</span></div>' +
      '<h3>' + LAB.rich(LAB.pick(s.title)) + '</h3>' +
      '<p>' + LAB.rich(LAB.pick(s.card)) + '</p>' +
      '<span class="go"><span class="dot" style="background:' + c.color + '"></span>' + LAB.pick(c) + ' ' + ICON.next + '</span></a>';
  }

  // الفلترة تتحكم في إظهار البطاقات عبر data-cat ونص البحث — بدون أي رسم
  // أو تهيئة لمحطة غير مفتوحة (مئة محطة تعني أن التهيئة الكسولة ضرورة).
  function applyFilter() {
    var q = (indexFilter.q || '').trim().toLowerCase();
    var cat = indexFilter.cat || '';
    var shown = 0;
    var cards = app.querySelectorAll('.fact-card');
    for (var i = 0; i < cards.length; i++) {
      var el = cards[i];
      var okCat = !cat || el.getAttribute('data-cat') === cat;
      var okQ = !q || el.getAttribute('data-search').indexOf(q) >= 0;
      var vis = okCat && okQ;
      el.style.display = vis ? '' : 'none';
      if (vis) shown++;
    }
    var counter = document.getElementById('idxCount');
    if (counter) counter.textContent = shown + ' / ' + LAB.stations.length;
    var empty = document.getElementById('idxEmpty');
    if (empty) empty.style.display = shown ? 'none' : '';
  }

  function homeHTML() {
    var list = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; });
    var cards = list.map(function (s) {
      var html = cardHTML(s);
      var search = (LAB.pick(s.title) + ' ' + LAB.pick(s.card) + ' ' + (s.title.en || '') + ' ' + (s.card.en || '')).toLowerCase();
      return html.replace('<a class="fact-card"', '<a data-search="' + search.replace(/"/g, '&quot;') + '" class="fact-card"');
    }).join('');

    var chips = '<button class="chip' + (indexFilter.cat ? '' : ' on') + '" data-cat="">' +
      LAB.t('الكل', 'All') + '</button>' +
      LAB.CATS.map(function (c) {
        return '<button class="chip' + (indexFilter.cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '" style="--c:' + c.color + '">' +
          LAB.pick(c) + '</button>';
      }).join('');

    return '<main class="wrap">' +
      '<section class="hero">' +
      '<span class="kicker">' + LAB.t('١٠٠ محطة · محاكاة تفاعلية', '100 STATIONS · INTERACTIVE') + '</span>' +
      '<h1>' + LAB.t('التفاضل والتكامل… <em>بالرسم والحركة</em>', 'Calculus… <em>by drawing and moving</em>') + '</h1>' +
      '<p class="lead">' + LAB.t(
        'مئة محطة، كل واحدة فكرة واحدة: تحرّك نقطة على منحنى فيتحوّل القاطع إلى مماس، تزيد عدد المستطيلات فتصير المساحة تكاملًا، تصغّر h فيستقر خارج القسمة على المشتقة. الأرقام كلها محسوبة من الدالة نفسها، مش محفوظة في صورة.',
        'A hundred stations, one idea each: move a point on a curve and the secant becomes the tangent, add rectangles and the sum becomes the integral, shrink h and the difference quotient settles on the derivative. Every number is computed from the function itself, never stored in a picture.') + '</p>' +
      '</section>' +
      '<section class="idxbar">' +
      '<input id="idxSearch" class="search" type="search" placeholder="' + LAB.t('ابحث في المحطات…', 'Search stations…') + '" value="' + (indexFilter.q || '').replace(/"/g, '&quot;') + '">' +
      '<div class="chips">' + chips + '</div>' +
      '<div class="idxcount" id="idxCount">' + LAB.stations.length + ' / ' + LAB.stations.length + '</div>' +
      '</section>' +
      '<section class="grid">' + cards + '</section>' +
      '<p class="idxempty" id="idxEmpty" style="display:none">' + LAB.t('مفيش محطة بالاسم ده. جرّب كلمة تانية.', 'No station matches that. Try another word.') + '</p>' +
      '<footer class="footer"><div class="cols"><span><b>' + LAB.t('مختبر التفاضل والتكامل', 'Calculus Lab') + '</b> — ' +
      LAB.t('أداة تدريس، مش بديل عن الكتاب.', 'a teaching tool, not a textbook.') + '</span>' +
      '<span>' + LAB.t('كل القيم محسوبة من الدالة · الرسومات دقيقة وليست صورًا', 'every value computed from the function · drawings are computed, not images') + '</span></div></footer>' +
      '</main>';
  }

  function bindIndex() {
    var input = document.getElementById('idxSearch');
    if (input) {
      input.addEventListener('input', function () { indexFilter.q = input.value; applyFilter(); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { input.value = ''; indexFilter.q = ''; applyFilter(); } });
    }
    app.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        indexFilter.cat = b.getAttribute('data-cat');
        app.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        applyFilter();
      });
    });
    applyFilter();
  }

  function byNum(n) {
    for (var i = 0; i < LAB.stations.length; i++) if (LAB.stations[i].num === n) return LAB.stations[i];
    return null;
  }

  // بناء صفحة المحطة: الترقيم، العنوان، الجملة العلمية، لوحة الرسم،
  // بطاقات الأرقام، لوحة التحكم، «الخلاصة»، سطر المصدر، وأزرار التنقل.
  function stationHTML(num) {
    var s = byNum(num);
    if (!s) return '';
    var total = LAB.stations.length;
    var rail = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; }).map(function (x) {
      return '<a href="#/s' + x.num + '" class="' + (x.num === num ? 'on' : '') + '" title="' + LAB.pick(x.title) + '">' + x.num + '</a>';
    }).join('');

    return '<div class="wrap"><nav class="rail">' + rail + '</nav></div>' +
      '<main class="wrap station">' +
      '<div class="eyebrow"><span>' + LAB.t('المحطة', 'STATION') + ' ' + num + ' / ' + total + '</span>' +
      '<span class="pill" style="background:' + LAB.cat(s.category).color + '18;border-color:' + LAB.cat(s.category).color + '55;color:' + LAB.cat(s.category).color + '">' + LAB.pick(LAB.cat(s.category)) + '</span>' +
      (s.model ? '<span class="pill">' + LAB.t('نموذج مبسّط', 'simplified model') + '</span>' : '') +
      // عنوان فرعي مكرر: إذا كان نص التصنيف هو نفسه العنوان الفرعي لا نكرره مرتين.
      (function () {
        var sub = LAB.pick(s.subtitle || { ar: '', en: '' });
        var cat = LAB.pick(LAB.cat(s.category));
        return (sub && sub !== cat) ? '<span>' + sub + '</span>' : '';
      })() + '</div>' +
      '<h1>' + LAB.rich(LAB.pick(s.title)) + '</h1>' +
      '<p class="fact">' + LAB.rich(LAB.pick(s.fact)) + '</p>' +
      '<div class="station-grid">' +
      '<section class="card stage-card"><div class="stage"></div>' +
      '<div class="stage-note"><span>' + LAB.t('حرّك المتغيّر وشوف الشكل بيتغيّر', 'Move the control and watch the picture change') + '</span>' +
      '<span class="badge">' + LAB.t('محسوب من الدالة', 'computed from the function') + '</span></div>' +
      '<div class="metrics"></div></section>' +
      '<aside class="card controls"><h2>' + LAB.t('لوحة التحكم', 'CONTROLS') + '</h2><div class="panel"></div>' +
      '<div class="hint">' + LAB.rich(LAB.pick(s.tryThis || { ar: '', en: '' })) + '</div></aside>' +
      '</div>' +
      '<div class="takeaway"><div class="tk">' + ICON.spark + '</div><div class="tx"></div></div>' +
      '<div class="station-foot">' +
      '<span>' + LAB.t('المصدر', 'Source') + ': <a href="' + s.source.url + '" target="_blank" rel="noopener">' + s.source.label + '</a></span>' +
      '<span>' + LAB.t('القيم محسوبة · الرسم دقيق مبسّط', 'values computed · drawing is a simplified schematic') + '</span>' +
      '</div>' +
      '<div class="navrow">' +
      '<button class="navbtn" id="prevBtn"' + (num <= 1 ? ' disabled' : '') + '>' + ICON.back + LAB.t('المحطة السابقة', 'Previous') + '</button>' +
      '<button class="navbtn" id="allBtn">' + ICON.grid + LAB.t('كل المحطات', 'All stations') + '</button>' +
      '<button class="navbtn" id="nextBtn"' + (num >= total ? ' disabled' : '') + '>' + LAB.t('المحطة التالية', 'Next') + ICON.next + '</button>' +
      '</div></main>';
  }

  // تشغيل المحطة: تجهيز كائن api الذي تستخدمه المحطة للوصول إلى لوحة الرسم
  // والتحكم والبطاقات وحلقة الرسم، ثم نداء s.init(api). أي خطأ داخل محطة
  // لا يُسقط التطبيق كله، بل يظهر مكان اللوحة فقط.
  function initStation(num) {
    var s = byNum(num);
    var stageEl = app.querySelector('.stage');
    var panelEl = app.querySelector('.panel');
    var metricsEl = app.querySelector('.metrics');
    var takeEl = app.querySelector('.takeaway .tx');
    var api = {
      t: LAB.t, pick: LAB.pick, fmt: LAB.fmt, n: LAB.n, sci: LAB.sci, C: LAB.C, lang: LAB.lang,
      num: num, station: s, ui: ui,
      panel: panelEl,
      stage: function (o) { return makeStage(stageEl, o); },
      metric: function (o) { return makeMetric(metricsEl, o); },
      plot: function (o) { return LAB.plot(api._st, o); },
      setTakeaway: function (html) { takeEl.innerHTML = LAB.rich(html); },
      // حلقة الرسم: requestAnimationFrame مع فرق زمن dt بالثواني (محدود بـ0.05
      // حتى لا تقفز الحركة بعد تجميد التبويب).
      anim: function (fn) {
        if (rafId) cancelAnimationFrame(rafId);
        var last = 0;
        function step(ts) {
          var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
          last = ts;
          try { fn(dt, ts / 1000); } catch (e) { console.error(e); cancelAnimationFrame(rafId); return; }
          rafId = requestAnimationFrame(step);
        }
        rafId = requestAnimationFrame(step);
      },
      onCleanup: function (fn) { cleanupFns.push(fn); }
    };
    // كل محطة تنشئ لوحتها مرة واحدة؛ api._st يحتفظ بها لأداة الرسم (api.plot).
    // أول ضبط أبعاد يحدث داخل makeStage قبل أن نحتفظ بالمرجع، فنؤجّل أول رسم
    // إلى ما بعد الإنشاء، وبعدها كل تغيير حجم يعيد الرسم عادي.
    var origStage = api.stage;
    api.stage = function (o) {
      var opts = o || {};
      var userDraw = opts.onDraw;
      opts.onDraw = function (ctx, W, H) { if (api._st && userDraw) userDraw(ctx, W, H); };
      api._st = origStage(opts);
      // أول رسم يُؤجَّل لما بعد انتهاء init، لأن المحطة تُنشئ بطاقات الأرقام
      // والمنزلقات بعد اللوحة، والرسم الأول يحتاجها موجودة.
      if (userDraw) setTimeout(function () { try { userDraw(api._st.ctx, api._st.w, api._st.h); } catch (e) { console.error(e); } }, 0);
      return api._st;
    };
    try {
      s.init(api);
    } catch (err) {
      console.error('station init failed', err);
      stageEl.innerHTML = '<div style="padding:32px;color:#ef6472;font-size:14px">' +
        LAB.t('المحطة لم تُحمّل. افتح الـ console.', 'Station failed to load. Check the console.') + '</div>';
    }
  }

  // التوجيه: يقرأ العنوان (#/s3 مثلًا)، يعيد بناء الصفحة، يضبط اتجاه المستند
  // (rtl/ltr)، ويربط أزرار اللغة والتنقل. يُنادى عند كل تغيير في الـ hash.
  function render() {
    stopAll();
    var m = /^#\/s(\d+)$/.exec(location.hash || '');
    var num = m ? Number(m[1]) : 0;
    document.documentElement.lang = LAB.lang;
    document.documentElement.dir = LAB.lang === 'ar' ? 'rtl' : 'ltr';
    app.innerHTML = headerHTML() + (num ? stationHTML(num) : homeHTML());

    app.querySelectorAll('.langswitch button').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-lang');
        if (l === LAB.lang) return;
        LAB.lang = l;
        try { localStorage.setItem(LS_LANG, l); } catch (e) {}
        render();
      });
    });

    if (num) {
      var s = byNum(num);
      document.title = (s ? LAB.pick(s.title) : '') + ' · ' + LAB.t('مختبر التفاضل والتكامل', 'Calculus Lab');
      initStation(num);
      // توسيط شريط المحطات الأفقي على المحطة المفتوحة (مع 100 محطة ضروري).
      var railEl = app.querySelector('.rail');
      var onEl = app.querySelector('.rail a.on');
      if (railEl && onEl) { try { onEl.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }
      var prev = document.getElementById('prevBtn');
      var next = document.getElementById('nextBtn');
      var all = document.getElementById('allBtn');
      if (prev) prev.addEventListener('click', function () { location.hash = '#/s' + (num - 1); });
      if (next) next.addEventListener('click', function () { location.hash = '#/s' + (num + 1); });
      if (all) all.addEventListener('click', function () { location.hash = '#/'; });
    } else {
      document.title = LAB.t('مختبر التفاضل والتكامل', 'Calculus Lab');
      bindIndex();
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  // اختصار لوحة المفاتيح: يمين/شمال للتنقل، مع تجاهله أثناء الكتابة في حقل.
  window.addEventListener('keydown', function (e) {
    var m = /^#\/s(\d+)$/.exec(location.hash || '');
    if (!m) return;
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var n = Number(m[1]);
    if (e.key === 'ArrowRight' && n < LAB.stations.length) location.hash = '#/s' + (n + 1);
    if (e.key === 'ArrowLeft' && n > 1) location.hash = '#/s' + (n - 1);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
