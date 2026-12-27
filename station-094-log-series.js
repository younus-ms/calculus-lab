// ==========================================================================
// المحطة ٩٤ — متسلسلة ln(1 + x)
// ln(1 + x) = Σ (−1)ᵏ⁺¹ xᵏ/k لـ −1 < x ≤ 1، والخطأ محدود بالحد التالي.
// ==========================================================================
LAB.define({
  id: 'log-series', num: 94, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'متسلسلة ln(1 + x): تقارب بطيء عند الطرف', en: 'The series for ln(1 + x): slow convergence at the edge' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'اللوغاريتم بيتحسب بمتسلسلة متبادلة. عند x = 1 بتتقارب ببطء شديد، وده اللي بيخلي حساب اللوغاريتمات فنًّا لوحده.',
    en: 'The logarithm comes from an alternating series. At x = 1 it converges painfully slowly, which is why computing logarithms used to be an art.'
  },
  fact: {
    ar: 'بتكامل المتسلسلة الهندسية 1/(1 + t) = 1 − t + t² − … حدًّا حدًّا من 0 إلى x نحصل على ln(1 + x) = x − x²/2 + x³/3 − … لـ −1 < x ≤ 1. بما أنها متسلسلة متبادلة حدودها تتناقص إلى الصفر، فالخطأ بعد n حد لا يتجاوز الحد التالي xⁿ⁺¹/(n+1). لكن هذا الحد يقترب من 1/n عند x = 1، أي أن الألف حد الأولى تعطي دقة ثلاثة أرقام فقط — بطيء جدًا. عند x قريب من الصفر تتقارب بسرعة، وهذا سبب استخدام الصيغة ln((1+t)/(1−t)) في الحساب القديم.',
    en: 'Integrating the geometric series 1/(1 + t) = 1 − t + t² − … term by term from 0 to x gives ln(1 + x) = x − x²/2 + x³/3 − … for −1 < x ≤ 1. Because it is alternating with terms decreasing to zero, the error after n terms is at most the next term, xⁿ⁺¹/(n+1). At x = 1 that bound is about 1/n, so the first thousand terms buy only three correct digits: very slow. Near zero it converges fast, which is why the form ln((1+t)/(1−t)) was used for hand computation.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند x = 1 زوّد n لـ 40: الخطأ لسه أكبر من 0.02. قرّب x من الصفر وشوف السرعة.',
    en: '<b>Try this:</b> at x = 1 push n to 40 and the error is still above 0.02. Move x toward zero and watch the speed change.'
  },
  source: { label: 'Mercator series', url: 'https://en.wikipedia.org/wiki/Mercator_series' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var xv = 0.6, n = 6;
    function ser(x, nn) { var s = 0, p = x; for (var k = 1; k <= nn; k++) { s += (k % 2 ? 1 : -1) * p / k; p *= x; } return s; }
    function exact(x) { return Math.log(1 + x); }

    var mE = api.metric({ label: { ar: 'ln(1 + x)', en: 'ln(1 + x)' } });
    var mS = api.metric({ label: { ar: 'المتسلسلة', en: 'the series' } });
    var mG = api.metric({ label: { ar: 'الخطأ', en: 'the error' } });
    var mB = api.metric({ label: { ar: 'حد الخطأ', en: 'the error bound' } });

    api.ui.slider(api.panel, {
      label: { ar: 'قيمة x', en: 'value x' },
      min: -0.9, max: 1, step: 0.01, value: xv,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { xv = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحدود n', en: 'number of terms n' },
      min: 1, max: 40, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.95, xhi: 1.02, ylo: -2.7, yhi: 1.3, pad: { l: 46, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.vline(-1, { color: 'rgba(239,100,114,.55)', dash: [4, 4], width: 1.2 });
      P.curve(exact, { from: -0.94, to: 1.0, color: api.C.teal, width: 2.4, samples: 320 });
      P.curve(function (t) { return ser(t, n); }, { from: -0.94, to: 1.0, color: api.C.amber, width: 2.1, samples: 320 });
      P.vline(xv, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.dot(xv, exact(xv), { color: api.C.teal, r: 4.5 });
      P.dot(xv, ser(xv, n), { color: api.C.amber, r: 4.5 });
      P.text('x = -1', P.X(-1) + 7, P.gy1 + 14, { align: 'left', dir: 'ltr', color: api.C.red });
      P.legend([
        { c: api.C.teal, t: api.t('ln(1 + x)', 'ln(1 + x)') },
        { c: api.C.amber, t: api.t('المتسلسلة', 'the series'), v: 'n = ' + n }
      ], { pos: 'tr' });

      mE.set(exact(xv).toFixed(6));
      mS.set(ser(xv, n).toFixed(6));
      mG.set(api.sci(Math.abs(exact(xv) - ser(xv, n)), 2));
      mB.set(api.sci(Math.pow(Math.abs(xv), n + 1) / (n + 1), 2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> متسلسلة متبادلة، والخطأ ≤ الحد التالي. سريعة قرب الصفر وبطيئة جدًا عند x = 1.',
      '<b>Takeaway:</b> Alternating series, error ≤ the next term. Fast near zero, painfully slow at x = 1.'));
  }
});
