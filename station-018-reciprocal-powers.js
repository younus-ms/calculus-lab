// ==========================================================================
// المحطة ١٨ — الأسّ السالب والجذر: 1/x و 1/x² و √x
// نفس قاعدة القوة لكن الأسّ سالب أو كسري، والميل يُقاس عدديًا على الشاشة.
// ==========================================================================
LAB.define({
  id: 'reciprocal-powers', num: 18, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'الأسّ السالب والجذر', en: 'Negative and fractional powers' },
  subtitle: { ar: 'قواعد الاشتقاق', en: 'Rules' },
  card: {
    ar: '1/x هي x مرفوعة لأسّ −1، و√x هي x مرفوعة لنصف. قاعدة القوة تشتغل مع الاتنين، والميل بيوضح سلوك المنحنى: 1/x دايمًا نازل، و√x بيبطّأ.',
    en: '1/x is x to the power −1 and √x is x to the half. The power rule handles both, and the slope shows the behaviour: 1/x always falls, √x keeps slowing down.'
  },
  fact: {
    ar: 'بقاعدة القوة: مشتقة x⁻¹ هي −x⁻²، ومشتقة x⁻² هي −2x⁻³، ومشتقة x^0.5 هي 0.5x^−0.5. لاحظ أن ميل 1/x سالب دائمًا ويكبر في المقدار عند الاقتراب من الصفر (المنحنى يهرب من المحور الرأسي)، وأن ميل √x يذهب إلى ما لا نهاية عند الصفر (المماس رأسي) — وهذا مثال على نقطة تكون فيها المشتقة غير موجودة كعدد منتهٍ.',
    en: 'By the power rule the derivative of x⁻¹ is −x⁻², of x⁻² is −2x⁻³, and of x^0.5 is 0.5x^−0.5. The slope of 1/x is always negative and grows in size near zero, as the curve escapes up the vertical axis, while the slope of √x blows up at zero, a vertical tangent. That is an example of a point where the derivative exists only as an infinite limit, not as a finite number.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> على 1/x عند x = 0.5: الميل −4، وعند x = 2: الميل −0.25. نفس المنحنى، ميل أهدأ بكثير.',
    en: '<b>Try this:</b> on 1/x at x = 0.5 the slope is −4, and at x = 2 it is −0.25: same curve, a far gentler slope.'
  },
  source: { label: 'Power rule — negative and fractional exponents', url: 'https://en.wikipedia.org/wiki/Power_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var which = 'inv', x = 1.0;
    var FNS = {
      inv: { f: function (v) { return 1 / v; }, d: function (v) { return -1 / (v * v); }, name: '1/x', n: '−1' },
      inv2: { f: function (v) { return 1 / (v * v); }, d: function (v) { return -2 / (v * v * v); }, name: '1/x²', n: '−2' },
      root: { f: Math.sqrt, d: function (v) { return 0.5 / Math.sqrt(v); }, name: '√x', n: '0.5' }
    };
    var mN = api.metric({ label: { ar: 'الأسّ n', en: 'exponent n' } });
    var mF = api.metric({ label: { ar: 'f(x)', en: 'f(x)' } });
    var mR = api.metric({ label: { ar: 'القاعدة', en: 'the rule' } });
    var mS = api.metric({ label: { ar: 'الميل العددي', en: 'measured slope' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'الدالة', en: 'Function' },
      value: 'inv',
      options: [
        { value: 'inv', label: { ar: '1/x', en: '1/x' } },
        { value: 'inv2', label: { ar: '1/x²', en: '1/x²' } },
        { value: 'root', label: { ar: '√x', en: '√x' } }
      ],
      onchange: function (v) { which = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: 0.12, max: 3, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var fn = FNS[which];
      var P = api.plot({ xlo: 0, xhi: 3, ylo: 0, yhi: which === 'root' ? 2.2 : 4.2, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      P.curve(fn.f, { from: 0.02, to: 3, color: api.C.teal, width: 2.5 });
      P.curve(fn.d, { from: 0.02, to: 3, color: api.C.amber, width: 1.7, dash: [6, 3] });
      var y0 = fn.f(x), m = fn.d(x);
      P.dot(x, y0, { color: api.C.teal, r: 5 });
      // المماس: نقصّ طوله حتى يبقى داخل اللوحة عند المنحدرات الكبيرة.
      var dx = Math.min(0.5, 3 / Math.max(1, Math.abs(m)));
      P.line(x - dx, y0 - dx * m, x + dx, y0 + dx * m, { color: 'rgba(247,178,63,.9)', width: 1.6 });
      P.legend([
        { c: api.C.teal, t: 'f = ' + fn.name },
        { c: api.C.amber, t: api.t('f′ (المشتقة)', 'f′ (derivative)') }
      ]);
      mN.set(fn.n);
      mF.set(y0.toFixed(4));
      mR.set(m.toFixed(4));
      mS.set(((fn.f(x + 1e-6) - fn.f(x - 1e-6)) / 2e-6).toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> نفس القاعدة تعمل للأسّ السالب والكسري. الميل السالب الكبير قرب الصفر يفسّر هروب 1/x، وميل √x اللانهائي يفسّر مماسها الرأسي عند الصفر.',
      '<b>Takeaway:</b> One rule covers negative and fractional exponents. The large negative slope near zero explains how 1/x escapes, and the infinite slope of √x explains its vertical tangent at zero.'));
  }
});
