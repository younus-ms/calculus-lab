// ==========================================================================
// المحطة ١٣ — قاعدة القوة: n xⁿ⁻¹
// الأسّ n قابل للتغيير (سالب وكسري أيضًا)، والميل العددي يُقارن بالقاعدة كل إطار.
// ==========================================================================
LAB.define({
  id: 'power-rule', num: 13, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'قاعدة القوة: n xⁿ⁻¹', en: 'The power rule: n xⁿ⁻¹' },
  subtitle: { ar: 'قواعد الاشتقاق', en: 'Rules' },
  card: {
    ar: 'مشتقة xⁿ هي n xⁿ⁻¹ — حتى لو n كسرية أو سالبة. الرسم بيقارن الميل المحسوب عدديًا بالقاعدة في كل إطار.',
    en: 'The derivative of xⁿ is n xⁿ⁻¹, even when n is fractional or negative. The drawing compares the numerically measured slope with the rule at every frame.'
  },
  fact: {
    ar: 'قاعدة القوة: مشتقة xⁿ هي n xⁿ⁻¹ لكل أسّ ثابت n (مثل 2، 3، 0.5، −1، −2). مثال: x² → 2x، و x³ → 3x²، و √x = x^0.5 → 0.5x^−0.5، و 1/x = x^−1 → −x^−2. القاعدة تُثبت من خارج الفرق: ((x+h)ⁿ − xⁿ)/h → n xⁿ⁻¹. لاحظ أن الميل يزيد أسرع مع الأسّ الكبير، ويصبح سالبًا عند x > 0 إذا كان n سالبًا.',
    en: 'The power rule: the derivative of xⁿ is n xⁿ⁻¹ for every constant n (2, 3, 0.5, −1, −2). For example x² → 2x, x³ → 3x², √x = x^0.5 → 0.5x^−0.5, and 1/x = x^−1 → −x^−2. The rule comes from the difference quotient: ((x+h)ⁿ − xⁿ)/h → n xⁿ⁻¹. The slope climbs faster for larger n and turns negative for positive x when n is negative.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضع n = 3 و x = 2: القاعدة تعطي 12. جرّب n = −1: الميل سالب دائمًا، وقيمته −1/x².',
    en: '<b>Try this:</b> set n = 3 and x = 2: the rule gives 12. Then try n = −1: the slope is always negative, equal to −1/x².'
  },
  source: { label: 'Power rule', url: 'https://en.wikipedia.org/wiki/Power_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var n = 2, x = 1.5;

    var mN = api.metric({ label: { ar: 'الأسّ n', en: 'exponent n' } });
    var mF = api.metric({ label: { ar: 'f(x) = xⁿ', en: 'f(x) = xⁿ' } });
    var mR = api.metric({ label: { ar: 'القاعدة n xⁿ⁻¹', en: 'rule: n xⁿ⁻¹' } });
    var mS = api.metric({ label: { ar: 'الميل العددي', en: 'measured slope' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الأسّ n', en: 'Exponent n' },
      min: -2, max: 4, step: 0.1, value: n,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { n = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: 0.2, max: 3, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function f(v) { return Math.pow(v, n); }
    function d(v) { return n * Math.pow(v, n - 1); }
    // الميل العددي: فرق مركزي بخطوة صغيرة — مقياس مستقل عن القاعدة.
    function numeric(v) {
      var e = 1e-6;
      return (f(v + e) - f(v - e)) / (2 * e);
    }

    function draw() {
      var lo = 0.001, hi = 3;
      var ymin = Infinity, ymax = -Infinity;
      for (var i = 0; i <= 240; i++) {
        var v = lo + (hi - lo) * i / 240, yv = f(v);
        if (isFinite(yv) && Math.abs(yv) < 40) { ymin = Math.min(ymin, yv); ymax = Math.max(ymax, yv); }
      }
      if (!isFinite(ymin)) { ymin = 0; ymax = 1; }
      var pad = (ymax - ymin) * 0.15 || 1;
      var P = api.plot({ xlo: 0, xhi: hi, ylo: Math.max(-40, ymin - pad), yhi: Math.min(40, ymax + pad), pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      P.curve(f, { from: lo, to: hi, color: api.C.teal, width: 2.6 });
      P.curve(d, { from: lo, to: hi, color: api.C.amber, width: 1.9, dash: [6, 3] });
      var y0 = f(x), m = d(x);
      P.dot(x, y0, { color: api.C.teal, r: 5 });
      P.line(x - 0.6, y0 - 0.6 * m, x + 0.6, y0 + 0.6 * m, { color: 'rgba(247,178,63,.9)', width: 1.6 });
      P.legend([
        { c: api.C.teal, t: 'xⁿ' },
        { c: api.C.amber, t: api.t('المشتقة (المماس)', 'derivative (tangent)') }
      ]);
      mN.set(n.toFixed(1));
      mF.set(y0.toFixed(4));
      mR.set(m.toFixed(4));
      mS.set(numeric(x).toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> القاعدة تصدق على كل أسّ ثابت: الميل = n xⁿ⁻¹، والميل العددي على الشاشة يطابقها. الأسّ السالب يقلب اتجاه الميل.',
      '<b>Takeaway:</b> The rule holds for every constant exponent: slope = n xⁿ⁻¹, and the measured slope on screen matches it. A negative exponent flips the slope.'));
  }
});
