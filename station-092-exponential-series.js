// ==========================================================================
// المحطة ٩٢ — متسلسلة الدالة الأسية Σ xᵏ/k!
// eˣ = Σ xᵏ/k!، ونصف قطر التقارب لانهائي: كل حد بيقسم على k! فيغلب أي نمو.
// ==========================================================================
LAB.define({
  id: 'exp-series', num: 92, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'متسلسلة eˣ: أقوى متسلسلة في التفاضل', en: 'The series for eˣ: the most useful series of all' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'eˣ = 1 + x + x²/2 + x³/6 + … . كل حد بيقسم على مضروب أكبر، فالمتسلسلة بتقرب لأي x.',
    en: 'eˣ = 1 + x + x²/2 + x³/6 + … Each term divides by a bigger factorial, so the series converges for every x.'
  },
  fact: {
    ar: 'متسلسلة ماكلورين للدالة الأسية هي eˣ = Σ xᵏ/k!، وكل مشتقة لها تساوي نفسها، فمعاملات تايلور كلها 1/k!. اختبار النسبة يعطي |aₖ₊₁/aₖ| = |x|/(k+1) ← 0 لأي x، إذن نصف قطر التقارب لانهائي: المتسلسلة تتقارب لكل عدد حقيقي، بل لكل عدد مركب. عمليًا هذا هو التعريف الحسابي لـ eˣ: الآلة الحاسبة تحسب eˣ بجمع حدود هذه المتسلسلة حتى يصغر الحد عن دقة الجهاز. عندما x = 1 نحصل على e = 1 + 1 + 1/2 + 1/6 + … ≈ 2.718281828.',
    en: 'The Maclaurin series of the exponential is eˣ = Σ xᵏ/k!, and since every derivative of eˣ is itself, all the Taylor coefficients are 1/k!. The ratio test gives |aₖ₊₁/aₖ| = |x|/(k+1) → 0 for every x, so the radius of convergence is infinite: the series converges for every real number, and indeed for every complex one. In practice this is the computational definition of eˣ: a calculator sums these terms until the next one drops below machine precision. At x = 1 it gives e = 1 + 1 + 1/2 + 1/6 + … ≈ 2.718281828.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي x = 2 و n = 6: الخطأ أقل من واحد من ألف. خلّي x = −2: المتسلسلة بتتذبذب شوية قبل ما تستقر.',
    en: '<b>Try this:</b> set x = 2 and n = 6 and the error is under one part in a thousand. Set x = −2 and the partial sums wobble before settling.'
  },
  source: { label: 'Exponential function — power series', url: 'https://en.wikipedia.org/wiki/Exponential_function' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var xv = 1.2, n = 4;
    // المجموع الجزئي يُحسب بضرب الحد السابق في x/k — بلا حساب مضاريب كبيرة.
    function ser(x, nn) { var s = 0, t = 1; for (var k = 0; k <= nn; k++) { s += t; t *= x / (k + 1); } return s; }

    var mE = api.metric({ label: { ar: 'eˣ الدقيقة', en: 'the exact eˣ' } });
    var mS = api.metric({ label: { ar: 'المتسلسلة', en: 'the series' } });
    var mG = api.metric({ label: { ar: 'الخطأ', en: 'the error' } });
    var mR = api.metric({ label: { ar: 'نصف القطر', en: 'the radius' } });

    api.ui.slider(api.panel, {
      label: { ar: 'قيمة x', en: 'value x' },
      min: -2, max: 2, step: 0.01, value: xv,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { xv = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحدود n', en: 'number of terms n' },
      min: 0, max: 15, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -2, xhi: 2, ylo: -0.6, yhi: 7.6, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(Math.exp, { from: -2, to: 2, color: api.C.teal, width: 2.4, samples: 260 });
      P.curve(function (t) { return ser(t, n); }, { from: -2, to: 2, color: api.C.amber, width: 2.1, samples: 260 });
      P.vline(xv, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.dot(xv, Math.exp(xv), { color: api.C.teal, r: 4.5 });
      P.dot(xv, ser(xv, n), { color: api.C.amber, r: 4.5 });
      P.legend([
        { c: api.C.teal, t: api.t('eˣ', 'eˣ') },
        { c: api.C.amber, t: api.t('المتسلسلة', 'the series'), v: 'n = ' + n }
      ], { pos: 'tl' });

      mE.set(Math.exp(xv).toFixed(6));
      mS.set(ser(xv, n).toFixed(6));
      mG.set(api.sci(Math.abs(Math.exp(xv) - ser(xv, n)), 2));
      mR.set(api.t('∞', '∞'));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل حد بيقسم على k!، فالحدود بتصغر أسرع من أي قوة. نصف القطر لانهائي و eˣ بيتحسب بجمع حدودها.',
      '<b>Takeaway:</b> Each term divides by k!, so the terms shrink faster than any power. The radius is infinite, and eˣ is computed by summing these terms.'));
  }
});
