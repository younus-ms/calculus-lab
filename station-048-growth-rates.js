// ==========================================================================
// المحطة ٤٨ — ترتيب سرعات النمو: لوغاريتم < قوة < أسي
// نقارن ln x و x^n و e^x على نفس المحور، ونعرض أين يتقاطعوا.
// ==========================================================================
LAB.define({
  id: 'growth-rates', num: 48, category: 'apps', icon: LAB.ICON.curve,
  title: { ar: 'ترتيب سرعات النمو', en: 'The order of growth' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'كل الدوال دي بتكبر، لكن مش بنفس السرعة: اللوغاريتم أبطأ شيء، والقوة في النص، والأسي بيهزم الاتنين في النهاية — مهما كان الأسّ كبير.',
    en: 'All these functions grow, but not at the same speed: the logarithm is slowest, a power sits in the middle, and the exponential beats both in the end, however large the power.'
  },
  fact: {
    ar: 'الترتيب النهائي: ln x ≪ x^n ≪ e^x لأي n > 0. البرهان بنسبة المشتقات: مشتقة ln x هي 1/x التي تذهب إلى صفر، ومشتقة x^n هي n x^(n−1) التي تكبر، ومشتقة e^x هي e^x التي تكبر أسرع من أي قوة. معنى ذلك عمليًا: خوارزمية O(e^x) تصبح مستحيلة عند x = 50 بينما O(x³) تبقى ممكنة، رغم أن لكل منهما «نموًا» صحيحًا رياضيًا.',
    en: 'The eventual order is ln x ≪ x^n ≪ e^x for any n > 0. The proof compares derivatives: the derivative of ln x is 1/x, which goes to zero; that of x^n is n x^(n−1), which grows; and that of e^x is e^x, which outgrows every power. Practically: an O(e^x) algorithm is hopeless at x = 50 while O(x³) is still fine, even though both grow correctly in the mathematical sense.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند x = 10: ln 10 = 2.3 و x³ = 1000 و e^10 = 22026. كبّر n لـ 6: القوة بتتقدم لكن الأسي بيسبقها عند x = 20.',
    en: '<b>Try this:</b> at x = 10: ln 10 = 2.3, x³ = 1000, e^10 = 22026. Raise n to 6 and the power advances, yet the exponential still passes it by x = 20.'
  },
  source: { label: 'Orders of growth — exponential vs polynomial', url: 'https://en.wikipedia.org/wiki/Time_complexity' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var n = 3, x = 6;
    function pow(v) { return Math.pow(v, n); }

    var mN = api.metric({ label: { ar: 'الأسّ n', en: 'exponent n' } });
    var mL = api.metric({ label: { ar: 'ln x', en: 'ln x' } });
    var mP = api.metric({ label: { ar: 'xⁿ', en: 'xⁿ' } });
    var mE = api.metric({ label: { ar: 'eˣ', en: 'eˣ' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الأسّ n في xⁿ', en: 'exponent n in xⁿ' },
      min: 1, max: 8, step: 0.1, value: n,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { n = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: 1, max: 20, step: 0.1, value: x,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      // محور رأسي لوغاريتمي: يسمح برؤية الدوال الثلاث معًا رغم فرق المقاييس.
      var P = api.plot({ xlo: 1, xhi: 20, ylo: 0, yhi: 10, pad: { l: 48, r: 16, t: 18, b: 30 } });
      P.frame({
        xlab: 'x', ylab: api.t('log₁₀ y', 'log₁₀ y'),
        yfmt: function (v) { return v.toFixed(0); }
      });
      P.curve(function (v) { return Math.log(v) / Math.LN10; }, { from: 1, to: 20, color: api.C.blue, width: 2.2 });
      P.curve(function (v) { return n * Math.log(v) / Math.LN10; }, { from: 1, to: 20, color: api.C.amber, width: 2.2 });
      P.curve(function (v) { return v / Math.LN10; }, { from: 1, to: 20, color: api.C.red, width: 2.2 });
      P.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.dot(x, Math.log(x) / Math.LN10, { color: api.C.blue, r: 4.4 });
      P.dot(x, n * Math.log(x) / Math.LN10, { color: api.C.amber, r: 4.4 });
      P.dot(x, x / Math.LN10, { color: api.C.red, r: 4.4 });
      P.legend([
        { c: api.C.blue, t: 'ln x', v: Math.log(x).toFixed(2) },
        { c: api.C.amber, t: 'xⁿ', v: pow(x).toExponential(2) },
        { c: api.C.red, t: 'eˣ', v: Math.exp(x).toExponential(2) }
      ]);

      mN.set(n.toFixed(1));
      mL.set(Math.log(x).toFixed(2));
      mP.set(pow(x).toExponential(2));
      mE.set(Math.exp(x).toExponential(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> على مقياس لوغاريتمي تبان الخطوط مستقيمة، وميل كل خط هو سرعة نموه: الأسي أشدّ انحدارًا دائمًا، واللوغاريتم أهدأها.',
      '<b>Takeaway:</b> On a logarithmic scale the curves straighten, and each slope is its growth rate: the exponential is always steepest and the logarithm gentlest.'));
  }
});
