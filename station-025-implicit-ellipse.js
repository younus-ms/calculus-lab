// ==========================================================================
// المحطة ٢٥ — الاشتقاق الضمني: القطع الناقص
// x²/a² + y²/b² = 1 ⟹ y′ = −(b²x)/(a²y). المحوران يغيّران الميل.
// ==========================================================================
LAB.define({
  id: 'implicit-ellipse', num: 25, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'الاشتقاق الضمني: القطع الناقص', en: 'Implicit differentiation: the ellipse' },
  subtitle: { ar: 'الاشتقاق الضمني', en: 'Implicit differentiation' },
  card: {
    ar: 'في القطع الناقص، شدّ المحور الأفقي أو الرأسي بيغيّر ميل المماس عند نفس النقطة. الصيغة الضمنية بتحسب الميل من المعادلة مباشرة.',
    en: 'On an ellipse, stretching one axis changes the tangent slope at the same point. The implicit formula reads the slope straight off the equation.'
  },
  fact: {
    ar: 'باشتقاق x²/a² + y²/b² = 1 نحصل على 2x/a² + (2y/b²)·y′ = 0، أي y′ = −(b²x)/(a²y). لاحظ أن b² في البسط و a² في المقام: زيادة b (التمديد الرأسي) تزيد حدة الميل، وزيادة a تجعله أهدأ. عند تقاطع القطع مع المحور الأفقي (y = 0) يكون الميل لانهائيًا (مماس رأسي)، وعند تقاطعه مع المحور الرأسي يكون صفرًا.',
    en: 'Differentiating x²/a² + y²/b² = 1 gives 2x/a² + (2y/b²)·y′ = 0, so y′ = −(b²x)/(a²y). Note b² on top and a² below: stretching b steepens the slope and stretching a flattens it. Where the ellipse meets the horizontal axis (y = 0) the slope is infinite (a vertical tangent); where it meets the vertical axis the slope is zero.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضع a = b: بتبقى دائرة والميل −x/y. كبّر b: الميل بيزيد في المقدار عند نفس x.',
    en: '<b>Try this:</b> set a = b and it is a circle with slope −x/y. Raise b and the slope grows in size at the same x.'
  },
  source: { label: 'Implicit differentiation — ellipse', url: 'https://en.wikipedia.org/wiki/Implicit_function' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var a = 3, b = 2, th = 0.8;

    var mX = api.metric({ label: { ar: 'الإحداثي x', en: 'x' } });
    var mY = api.metric({ label: { ar: 'الإحداثي y', en: 'y' } });
    var mS = api.metric({ label: { ar: 'الميل −b²x/(a²y)', en: 'slope −b²x/(a²y)' } });

    api.ui.slider(api.panel, {
      label: { ar: 'نصف المحور الأفقي a', en: 'horizontal semi-axis a' },
      min: 1, max: 4, step: 0.05, value: a,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { a = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'نصف المحور الرأسي b', en: 'vertical semi-axis b' },
      min: 0.6, max: 4, step: 0.05, value: b,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { b = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الزاوية على القطع', en: 'angle on the ellipse' },
      min: 0, max: 360, step: 1, value: th * 180 / Math.PI,
      format: function (v) { return v.toFixed(0) + '°'; },
      oninput: function (v) { th = v * Math.PI / 180; draw(); }
    });

    function draw() {
      var lim = Math.max(a, b) * 1.3;
      var P = api.plot({ xlo: -lim, xhi: lim, ylo: -lim, yhi: lim, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      // القطع يُرسم من المعادلة: y = ±b·√(1 − x²/a²)
      P.curve(function (v) { return b * Math.sqrt(Math.max(0, 1 - v * v / (a * a))); }, { from: -a, to: a, color: api.C.teal, width: 2.4, samples: 300 });
      P.curve(function (v) { return -b * Math.sqrt(Math.max(0, 1 - v * v / (a * a))); }, { from: -a, to: a, color: api.C.teal, width: 2.4, samples: 300 });
      var px = a * Math.cos(th), py = b * Math.sin(th);
      var slope = -(b * b * px) / (a * a * py);
      var t = Math.max(a, b) * 0.7;
      P.line(px - t, py - t * slope, px + t, py + t * slope, { color: 'rgba(247,178,63,.95)', width: 1.7 });
      P.dot(px, py, { color: api.C.amber, r: 5.2, halo: 'rgba(247,178,63,.2)' });
      P.legend([
        { c: api.C.teal, t: 'x²/a² + y²/b² = 1' },
        { c: api.C.amber, t: api.t('الميل', 'slope'), v: isFinite(slope) ? slope.toFixed(3) : '∞' }
      ]);
      mX.set(px.toFixed(3));
      mY.set(py.toFixed(3));
      mS.set(isFinite(slope) ? slope.toFixed(3) : '∞');
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> y′ = −(b²x)/(a²y): التماثل بين المحورين يظهر في الصيغة. الميل يعتمد على موضع النقطة وعلى شكل القطع معًا.',
      '<b>Takeaway:</b> y′ = −(b²x)/(a²y): the two axes enter the formula in opposite roles. The slope depends on both the point and the shape.'));
  }
});
