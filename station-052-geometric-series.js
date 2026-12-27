// ==========================================================================
// المحطة ٥٢ — متسلسلة هندسية ونصف قطر التقارب
// 1/(1 − x) = 1 + x + x² + … داخل |x| < 1 فقط، وخارجها تتباعد.
// ==========================================================================
LAB.define({
  id: 'geometric-series', num: 52, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'متسلسلة هندسية ونصف قطر التقارب', en: 'The geometric series and its radius' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'المتسلسلة الهندسية بتساوي 1/(1−x) لكن جوه نطاق واحد بس: |x| < 1. بره النطاق ده المجاميع بتطير، مهما زوّدت حدود.',
    en: 'The geometric series equals 1/(1−x) only inside one range: |x| < 1. Outside it the partial sums run away, however many terms you add.'
  },
  fact: {
    ar: 'المجموع الجزئي 1 + x + … + xⁿ = (1 − x^(n+1))/(1 − x). إذا كان |x| < 1 فإن x^(n+1) → 0 فيتقارب المجموع إلى 1/(1−x)؛ وإذا كان |x| ≥ 1 فلا يذهب إلى صفر فتتباعد المتسلسلة. نصف قطر التقارب هنا 1، وهو المسافة من المركز (0) إلى أقرب نقطة تفرد (1).',
    en: 'The partial sum 1 + x + … + xⁿ equals (1 − x^(n+1))/(1 − x). If |x| < 1 then x^(n+1) → 0 and the sum converges to 1/(1−x); if |x| ≥ 1 it does not vanish and the series diverges. The radius of convergence is 1, the distance from the centre (0) to the nearest singularity (1).'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند x = 0.8 الدرجة 10 تعطي 4.46 مقابل 5 الحقيقية. عند x = 1.2 المجاميع بتكبر بلا توقف.',
    en: '<b>Try this:</b> at x = 0.8 degree 10 gives 4.46 against the true 5. At x = 1.2 the partial sums grow without bound.'
  },
  source: { label: 'Geometric series — radius of convergence', url: 'https://en.wikipedia.org/wiki/Geometric_series' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var x = 0.6, n = 6;
    function target(v) { return 1 / (1 - v); }
    function partial(v, deg) {
      var s = 0, term = 1;
      for (var k = 0; k <= deg; k++) { s += term; term *= v; }
      return s;
    }

    var mX = api.metric({ label: { ar: 'قيمة x', en: 'value x' } });
    var mN = api.metric({ label: { ar: 'عدد الحدود', en: 'terms' } });
    var mP = api.metric({ label: { ar: 'المجموع الجزئي', en: 'partial sum' } });
    var mE = api.metric({ label: { ar: 'الخطأ', en: 'error' } });

    api.ui.slider(api.panel, {
      label: { ar: 'قيمة x', en: 'value x' },
      min: -1.6, max: 1.6, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحدود', en: 'number of terms' },
      min: 1, max: 40, step: 1, value: n,
      format: function (v) { return String(v); },
      oninput: function (v) { n = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -1.6, xhi: 1.6, ylo: -4, yhi: 6, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(target, { from: -1.6, to: 0.97, color: api.C.teal, width: 2.4 });
      P.curve(target, { from: 1.03, to: 1.6, color: api.C.teal, width: 2.4 });
      P.vline(1, { color: 'rgba(239,100,114,.6)', dash: [4, 4] });
      P.text(api.t('حدود التقارب: |x| < 1', 'convergence: |x| < 1'), P.X(0), P.gy1 + 16, { align: 'center', color: api.C.red });
      P.curve(function (v) { return partial(v, n); }, { color: api.C.amber, width: 2 });
      P.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.dot(x, partial(x, n), { color: api.C.amber, r: 5 });
      if (Math.abs(x) < 1) P.dot(x, target(x), { color: api.C.teal, r: 4.6 });
      P.legend([
        { c: api.C.teal, t: '1/(1 − x)' },
        { c: api.C.amber, t: api.t('المجموع الجزئي', 'partial sum'), v: Math.abs(partial(x, n)) < 1e6 ? partial(x, n).toFixed(3) : '∞' }
      ]);

      mX.set(x.toFixed(2));
      mN.set(String(n));
      mP.set(Math.abs(partial(x, n)) < 1e6 ? partial(x, n).toFixed(4) : '∞');
      mE.set(Math.abs(x) < 1 ? Math.abs(partial(x, n) - target(x)).toExponential(2) : api.t('لا يتقارب', 'diverges'));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المتسلسلة تساوي الدالة داخل |x| < 1 فقط. نصف قطر التقارب هو المسافة إلى أقرب تفرد، وخارجها لا تفيد زيادة الحدود.',
      '<b>Takeaway:</b> The series equals the function only for |x| < 1. The radius of convergence is the distance to the nearest singularity, and beyond it extra terms do not help.'));
  }
});
