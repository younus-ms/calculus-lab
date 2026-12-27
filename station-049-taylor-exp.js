// ==========================================================================
// المحطة ٤٩ — متسلسلة تايلور لـ e^x
// مجموع جزئي حتى الدرجة n: 1 + x + x²/2! + … كل زيادة في الدرجة تقرّب المنحنى.
// ==========================================================================
LAB.define({
  id: 'taylor-exp', num: 49, category: 'apps', icon: LAB.ICON.sigma,
  title: { ar: 'متسلسلة تايلور لـ eˣ', en: 'The Taylor series of eˣ' },
  subtitle: { ar: 'متسلسلات تايلور', en: 'Taylor series' },
  card: {
    ar: 'كل زيادة في درجة كثيرة الحدود بتخليها تلتصق بالمنحنى الأصلي لمسافة أطول. عند الدرجة العالية، كثيرة حدود بسيطة بتحاكي e^x على فترة واسعة.',
    en: 'Each added degree makes the polynomial hug the curve further out. At high degree a simple polynomial mimics e^x over a wide stretch.'
  },
  fact: {
    ar: 'متسلسلة تايلور لـ e^x حول الصفر: 1 + x + x²/2! + x³/3! + … المجموع الجزئي من الدرجة n يطابق e^x في القيمة والمشتقات حتى الدرجة n عند x = 0، ولذلك يلتصق بالمنحنى قرب الصفر ثم ينفصل. الخطأ يُقدَّر بحدّ لاغرانج: e^ξ·x^(n+1)/(n+1)!، أي أن الحدّ التالي في المتسلسلة يعطي حجم الخطأ تقريبًا. المتسلسلة تتقارب لكل x حقيقي، لكن عدد الحدود المطلوب لدقة معينة يزيد مع كبر |x|.',
    en: 'The Taylor series of e^x about zero is 1 + x + x²/2! + x³/3! + … The partial sum of degree n matches e^x in value and in derivatives up to order n at x = 0, which is why it hugs the curve near zero and then departs. The error is bounded by the Lagrange remainder e^ξ·x^(n+1)/(n+1)!, so the next term of the series is roughly the size of the error. The series converges for every real x, but the number of terms needed for a given accuracy grows with |x|.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند x = 2: الدرجة 2 تعطي 5، و e² = 7.389. زوّد الدرجة لـ 6: الخطأ ينزل تحت 0.001.',
    en: '<b>Try this:</b> at x = 2: degree 2 gives 5 while e² = 7.389. Raise the degree to 6 and the error drops below 0.001.'
  },
  source: { label: 'Taylor series — exponential', url: 'https://en.wikipedia.org/wiki/Taylor_series' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var n = 2, x = 1.5;
    function partial(v, deg) {
      var s = 1, term = 1;
      for (var k = 1; k <= deg; k++) { term *= v / k; s += term; }
      return s;
    }

    var mN = api.metric({ label: { ar: 'الدرجة n', en: 'degree n' } });
    var mP = api.metric({ label: { ar: 'المجموع الجزئي', en: 'partial sum' } });
    var mE = api.metric({ label: { ar: 'القيمة الحقيقية eˣ', en: 'true eˣ' } });
    var mG = api.metric({ label: { ar: 'الخطأ', en: 'error' } });

    api.ui.slider(api.panel, {
      label: { ar: 'درجة كثيرة الحدود n', en: 'polynomial degree n' },
      min: 0, max: 12, step: 1, value: n,
      format: function (v) { return String(v); },
      oninput: function (v) { n = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -3, max: 3, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -3, xhi: 3, ylo: -2, yhi: 21, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(Math.exp, { color: api.C.teal, width: 2.6 });
      P.curve(function (v) { return partial(v, n); }, { color: api.C.amber, width: 2.2 });
      P.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.dot(x, Math.exp(x), { color: api.C.teal, r: 5 });
      P.dot(x, partial(x, n), { color: api.C.amber, r: 4.6 });
      // الفرق بينهما كقطعة رأسية
      P.line(x, Math.exp(x), x, partial(x, n), { color: 'rgba(239,100,114,.85)', width: 2 });
      P.legend([
        { c: api.C.teal, t: 'eˣ' },
        { c: api.C.amber, t: api.t('المجموع حتى الدرجة ', 'partial sum to degree ') + n }
      ]);
      mN.set(String(n));
      mP.set(partial(x, n).toFixed(6));
      mE.set(Math.exp(x).toFixed(6));
      mG.set(Math.abs(partial(x, n) - Math.exp(x)).toExponential(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل درجة إضافية تضيف حدًّا جديدًا وتطيل مدى المطابقة. الخطأ هو تقريبًا الحدّ التالي نفسه، فينزل بسرعة مع n.',
      '<b>Takeaway:</b> Each extra degree adds a term and extends the range of agreement. The error is roughly the next term itself, so it falls fast as n grows.'));
  }
});
