// ==========================================================================
// المحطة ٨٦ — متسلسلة ذات الحدّين (1 + x)^α
// C(α,k) = α(α−1)…(α−k+1)/k!، والمتسلسلة تتقارب لـ |x| < 1.
// لـ α الصحيحة تنتهي المتسلسلة (كثيرة حدود)، ولغير الصحيحة تستمر للأبد.
// ==========================================================================
LAB.define({
  id: 'binomial', num: 86, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'متسلسلة ذات الحدّين: تعميم (1 + x)ⁿ', en: 'The binomial series: (1 + x)ⁿ for any n' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'قانون ذات الحدّين بيشتغل لأي أُسّ، مش للأعداد الصحيحة بس. لو الأُسّ كسر، المتسلسلة ما بتنتهيش.',
    en: 'The binomial expansion works for any exponent, not just whole numbers. With a fractional exponent the series never ends.'
  },
  fact: {
    ar: 'متسلسلة ذات الحدّين هي (1 + x)^α = 1 + αx + α(α−1)x²/2! + … لـ |x| < 1 ولأي عدد حقيقي α. إذا كان α عددًا صحيحًا غير سالب تنتهي المتسلسلة عند الحد (α+1) وتعطي كثيرة الحدود المعروفة. أما إذا كان α كسرًا أو سالبًا فالمعاملات لا تنتهي، والمتسلسلة متسلسلة قوى لا نهائية نصف قطر تقاربها 1. مثال شهير: α = 1/2 يعطي √(1 + x) = 1 + x/2 − x²/8 + x³/16 − … وهي طريقة حساب الجذور تقريبيًا.',
    en: 'The binomial series is (1 + x)^α = 1 + αx + α(α−1)x²/2! + … for |x| < 1 and any real α. If α is a non-negative integer the series stops at term α+1 and gives the familiar polynomial. If α is fractional or negative the coefficients never stop, and the series is an infinite power series with radius 1. A famous case: α = 1/2 gives √(1 + x) = 1 + x/2 − x²/8 + x³/16 − …, a way to compute roots approximately.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي α = 3: المتسلسلة بتنتهي وبتطابق كثيرة الحدود تمامًا. خلّي α = 0.5: كل حد بيضيف تحسينًا صغيرًا.',
    en: '<b>Try this:</b> set α = 3 and the series terminates, matching the polynomial exactly. Set α = 0.5 and each term adds a small correction.'
  },
  source: { label: 'Binomial series', url: 'https://en.wikipedia.org/wiki/Binomial_series' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var al = 0.5, x = 0.4, n = 4;
    function coef(k) {
      var c = 1;
      for (var i = 0; i < k; i++) c *= (al - i) / (i + 1);
      return c;
    }
    function poly(xv, nn) {
      var s = 0, p = 1;
      for (var k = 0; k <= nn; k++) { s += coef(k) * p; p *= xv; }
      return s;
    }
    function exact(xv) { return Math.pow(1 + xv, al); }

    var mE = api.metric({ label: { ar: 'القيمة الدقيقة', en: 'the exact value' } });
    var mS = api.metric({ label: { ar: 'المتسلسلة', en: 'the series' } });
    var mG = api.metric({ label: { ar: 'الخطأ', en: 'error' } });
    var mR = api.metric({ label: { ar: 'نصف القطر', en: 'the radius' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الأس α', en: 'exponent α' },
      min: -2, max: 3, step: 0.1, value: al,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { al = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'قيمة x', en: 'value x' },
      min: -0.9, max: 0.9, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحدود n', en: 'number of terms n' },
      min: 1, max: 20, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P1 = api.plot({ xlo: -0.95, xhi: 0.95, ylo: -0.25, yhi: 2.45, pad: { l: 44, r: 16, t: 18, b: 30 } });
      var ctx = P1.ctx;
      P1.frame({ xlab: 'x', ylab: 'y' });
      P1.curve(exact, { from: -0.95, to: 0.95, color: api.C.teal, width: 2.4, samples: 300 });
      P1.curve(function (t) { return poly(t, n); }, { from: -0.95, to: 0.95, color: api.C.amber, width: 2.1, samples: 300 });
      P1.vline(x, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P1.dot(x, exact(x), { color: api.C.teal, r: 4.5 });
      P1.dot(x, poly(x, n), { color: api.C.amber, r: 4.5 });
      P1.legend([
        { c: api.C.teal, t: api.t('الدقيقة', 'the exact curve') },
        { c: api.C.amber, t: api.t('المتسلسلة', 'the series'), v: 'n = ' + n }
      ], { pos: 'tl' });

      mE.set(exact(x).toFixed(6));
      mS.set(poly(x, n).toFixed(6));
      mG.set(Math.abs(exact(x) - poly(x, n)).toExponential(2));
      mR.set('1');
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ذات الحدّين صالحة لأي أُسّ داخل |x| < 1. الأُسّ الصحيح يقطع المتسلسلة، وغيره يتركها لا نهائية.',
      '<b>Takeaway:</b> The binomial expansion holds for any exponent inside |x| < 1. A whole exponent cuts the series short; anything else leaves it infinite.'));
  }
});
