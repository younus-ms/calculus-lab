// ==========================================================================
// المحطة ٥٣ — حدّ خطأ تايلور: كم يبقى من الخطأ؟
// نقارن الخطأ الحقيقي بحدّ لاغرانج (e^x·x^(n+1)/(n+1)!) على مقياس لوغاريتمي.
// ==========================================================================
LAB.define({
  id: 'taylor-error', num: 53, category: 'apps', icon: LAB.ICON.sigma,
  title: { ar: 'حدّ خطأ تايلور', en: 'The Taylor error bound' },
  subtitle: { ar: 'متسلسلات تايلور', en: 'Taylor series' },
  card: {
    ar: 'مش كفاية إن الخطأ بيصغر: عايزين نعرف حده الأقصى قبل ما نحسب. حدّ لاغرانج بيعطينا رقمًا مضمونًا، والخطأ الحقيقي دايمًا تحته.',
    en: 'It is not enough that the error shrinks: we want a guaranteed ceiling before computing. The Lagrange bound gives a number the true error never exceeds.'
  },
  fact: {
    ar: 'حدّ لاغرانج لخطأ كثيرة تايلور من الدرجة n حول 0: |R_n(x)| ≤ M·|x|^(n+1)/(n+1)!، حيث M أكبر قيمة للمشتقة رقم n+1 على الفترة. لـ e^x تكون كل المشتقات e^x، فأكبر قيمة على [0, x] هي e^x نفسها. على الشاشة يظهر الحدّ والخطأ الحقيقي على مقياس لوغاريتمي: الخطأ الحقيقي دائمًا تحت الحدّ، والاثنان ينزلان مع n بسرعة عامليّة. الحدّ متحفظ: قد يكون أكبر من الخطأ الحقيقي بعدة أضعاف، لكنه مضمون.',
    en: 'The Lagrange remainder for a degree-n Taylor polynomial about 0 is |R_n(x)| ≤ M·|x|^(n+1)/(n+1)!, where M bounds the (n+1)-th derivative on the interval. For e^x every derivative is e^x, so the bound on [0, x] uses e^x itself. The screen shows the bound and the true error on a logarithmic scale: the true error always sits below the bound, and both fall factorially in n. The bound is conservative — it can exceed the true error several times over — but it is guaranteed.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند x = 2 والدرجة 4: الحدّ حوالي 0.54 والخطأ الحقيقي 0.11. زوّد الدرجة لـ 8: الاثنان ينزلوا تحت 10⁻⁵.',
    en: '<b>Try this:</b> at x = 2 with degree 4 the bound is about 0.54 while the true error is 0.11. Raise the degree to 8 and both fall below 10⁻⁵.'
  },
  source: { label: 'Taylor series — Lagrange remainder', url: 'https://en.wikipedia.org/wiki/Taylor%27s_theorem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var n = 4, x = 2;
    function partial(v, deg) {
      var s = 1, term = 1;
      for (var k = 1; k <= deg; k++) { term *= v / k; s += term; }
      return s;
    }
    // حدّ لاغرانج لـ e^x حول 0: e^x·|x|^(n+1)/(n+1)!
    function bound(v, deg) {
      var fact = 1;
      for (var k = 2; k <= deg + 1; k++) fact *= k;
      return Math.exp(Math.abs(v)) * Math.pow(Math.abs(v), deg + 1) / fact;
    }

    var mN = api.metric({ label: { ar: 'الدرجة n', en: 'degree n' } });
    var mT = api.metric({ label: { ar: 'الخطأ الحقيقي', en: 'true error' } });
    var mB = api.metric({ label: { ar: 'حدّ لاغرانج', en: 'Lagrange bound' } });
    var mR = api.metric({ label: { ar: 'الحدّ ÷ الخطأ', en: 'bound ÷ error' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الدرجة n', en: 'Degree n' },
      min: 1, max: 14, step: 1, value: n,
      format: function (v) { return String(v); },
      oninput: function (v) { n = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -3, max: 3, step: 0.05, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      // اللوحة: الخطأ الحقيقي والحدّ على مقياس لوغاريتمي مقابل الدرجة.
      var P = api.plot({ xlo: 1, xhi: 14, ylo: -16, yhi: 2, pad: { l: 48, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: api.t('الدرجة n', 'degree n'), ylab: api.t('log₁₀ الخطأ', 'log₁₀ error') });
      P.curve(function (d) { var e = Math.abs(Math.exp(x) - partial(x, d)); return Math.log(Math.max(1e-16, e)) / Math.LN10; },
        { from: 1, to: 14, color: api.C.teal, width: 2.4, samples: 60 });
      P.curve(function (d) { return Math.log(Math.max(1e-16, bound(x, d))) / Math.LN10; },
        { from: 1, to: 14, color: api.C.amber, width: 2, dash: [6, 3], samples: 60 });
      P.vline(n, { color: 'rgba(247,178,63,.35)', dash: [3, 3] });
      var te = Math.abs(Math.exp(x) - partial(x, n)), bd = bound(x, n);
      P.dot(n, Math.log(Math.max(1e-16, te)) / Math.LN10, { color: api.C.teal, r: 5 });
      P.dot(n, Math.log(Math.max(1e-16, bd)) / Math.LN10, { color: api.C.amber, r: 4.6 });
      P.legend([
        { c: api.C.teal, t: api.t('الخطأ الحقيقي', 'true error') },
        { c: api.C.amber, t: api.t('حدّ لاغرانج', 'Lagrange bound') }
      ]);

      mN.set(String(n));
      mT.set(te.toExponential(2));
      mB.set(bd.toExponential(2));
      mR.set(te > 0 ? (bd / te).toFixed(2) : '—');
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الحدّ دائمًا فوق الخطأ الحقيقي، والاثنان ينزلان بسرعة عامليّة. الحدّ يسمح بالحكم على الدقة قبل الحساب.',
      '<b>Takeaway:</b> The bound always sits above the true error, and both fall factorially. The bound lets you judge accuracy before computing.'));
  }
});
