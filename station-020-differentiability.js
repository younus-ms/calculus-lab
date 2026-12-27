// ==========================================================================
// المحطة ٢٠ — قابلية الاشتقاق: الزاوية الحادة
// |x| عند الصفر: الميل من اليسار −1 ومن اليمين +1، فالمشتقة غير موجودة.
// ==========================================================================
LAB.define({
  id: 'differentiability', num: 20, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'قابلية الاشتقاق: الزاوية الحادة', en: 'Differentiability: the sharp corner' },
  subtitle: { ar: 'المشتقة', en: 'Derivatives' },
  card: {
    ar: 'الدالة المتصلة ليست بالضرورة قابلة للاشتقاق. |x| عند الصفر متصلة، لكن الميل من اليسار −1 ومن اليمين +1 — فلا مماس واحد.',
    en: 'A continuous function need not be differentiable. |x| is continuous at zero, yet the slope from the left is −1 and from the right +1, so there is no single tangent.'
  },
  fact: {
    ar: 'المشتقة موجودة عند a إذا كانت النهاية (f(a+h) − f(a))/h موجودة، أي أن النهايتين الجانبيتين متساويتان. عند |x| و a = 0: من اليمين h/h = 1، ومن اليسار −h/h = −1، فهما مختلفتان. الاتصال شرط ضروري غير كافٍ: |x| متصلة عند 0 لكن غير قابلة للاشتقاق، وx^(1/3) أسوأ — مماسها رأسي. التكبير لا يصلح الزاوية: تبقى زاوية عند كل مقياس.',
    en: 'The derivative exists at a when the limit (f(a+h) − f(a))/h exists, meaning both one-sided limits agree. At |x| with a = 0, the right side gives h/h = 1 and the left side −h/h = −1. Continuity is necessary but not sufficient: |x| is continuous at 0 yet not differentiable, and x^(1/3) is worse, with a vertical tangent. Zooming in never smooths a corner: it stays a corner at every scale.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> بدّل بين |x| و x² و x^(1/3) عند الصفر. الأول ميلين مختلفين، والثاني ميل واحد (صفر)، والثالث ميل لانهائي.',
    en: '<b>Try this:</b> switch between |x|, x² and x^(1/3) at zero. The first has two different slopes, the second a single slope of zero, the third an infinite one.'
  },
  source: { label: 'Differentiable function — continuity vs differentiability', url: 'https://en.wikipedia.org/wiki/Differentiable_function' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var which = 'abs', x = 0.6, zoom = 1;
    var FNS = {
      abs: { f: function (v) { return Math.abs(v); }, name: '|x|' },
      sq: { f: function (v) { return v * v; }, name: 'x²' },
      cube: { f: function (v) { return Math.cbrt(v); }, name: 'x^(1/3)' }
    };
    var mL = api.metric({ label: { ar: 'الميل من اليسار', en: 'slope from the left' } });
    var mR = api.metric({ label: { ar: 'الميل من اليمين', en: 'slope from the right' } });
    var mV = api.metric({ label: { ar: 'المشتقة عند 0', en: 'derivative at 0' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'الدالة', en: 'Function' },
      value: 'abs',
      options: [
        { value: 'abs', label: { ar: '|x|', en: '|x|' } },
        { value: 'sq', label: { ar: 'x²', en: 'x²' } },
        { value: 'cube', label: { ar: 'x^(1/3)', en: 'x^(1/3)' } }
      ],
      onchange: function (v) { which = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -1, max: 1, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });
    // التكبير: نضيّق النافذة حول الصفر — الزاوية تبقى زاوية.
    api.ui.slider(api.panel, {
      label: { ar: 'التكبير حول 0', en: 'Zoom around 0' },
      min: 0, max: 3, step: 0.05, value: 0,
      format: function (v) { return '×' + Math.round(Math.pow(10, v)); },
      oninput: function (v) { zoom = Math.pow(10, v); draw(); }
    });

    function draw() {
      var fn = FNS[which];
      var w = 1 / zoom;                         // نصف عرض النافذة
      var P = api.plot({ xlo: -w, xhi: w, ylo: -w * 1.1, yhi: w * 1.1, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({
        xlab: 'x', ylab: 'f(x)',
        xfmt: function (v) { return v.toPrecision(3); },
        yfmt: function (v) { return v.toPrecision(3); }
      });
      P.curve(fn.f, { color: api.C.teal, width: 2.6, samples: 400 });
      // الميلان الجانبيان عند الصفر بخطوة صغيرة جدًا.
      var e = Math.max(1e-7, w * 1e-4);
      var left = (fn.f(0) - fn.f(-e)) / e;
      var right = (fn.f(e) - fn.f(0)) / e;
      // وتران صغيران على الجهتين يوضحان الميلين.
      P.line(-w, fn.f(-e) + left * (-w + e), 0, fn.f(0), { color: 'rgba(239,100,114,.85)', width: 1.5 });
      P.line(0, fn.f(0), w, fn.f(e) + right * (w - e), { color: 'rgba(91,217,122,.85)', width: 1.5 });
      P.dot(0, fn.f(0), { color: api.C.amber, r: 4.6, halo: 'rgba(247,178,63,.2)' });
      P.legend([
        { c: api.C.red, t: api.t('الميل من اليسار', 'slope from the left'), v: isFinite(left) ? left.toFixed(2) : '∞' },
        { c: api.C.green, t: api.t('الميل من اليمين', 'slope from the right'), v: isFinite(right) ? right.toFixed(2) : '∞' }
      ], { pos: 'bc' });
      mL.set(isFinite(left) ? left.toFixed(3) : '∞');
      mR.set(isFinite(right) ? right.toFixed(3) : '∞');
      mV.set(Math.abs(left - right) < 1e-6 && isFinite(left) ? left.toFixed(3) : api.t('غير موجودة', 'does not exist'));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الاتصال لا يكفي: المشتقة تحتاج أن يتفق الميلان الجانبيان. تكبير الزاوية لا يصلحها، وتكبير x² يجعلها تبدو مستقيمة.',
      '<b>Takeaway:</b> Continuity is not enough: the derivative needs both one-sided slopes to agree. Zooming never repairs a corner, but it does make a smooth curve look straight.'));
  }
});
