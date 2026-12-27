// ==========================================================================
// المحطة ٢٦ — الاشتقاق الضمني: أين يكون المماس رأسيًا؟
// x² + xy + y² = 7 ⟹ y′ = −(2x + y)/(x + 2y). المقام يصفر عند x + 2y = 0.
// ==========================================================================
LAB.define({
  id: 'implicit-vertical', num: 26, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'أين يكون المماس رأسيًا؟', en: 'Where is the tangent vertical?' },
  subtitle: { ar: 'الاشتقاق الضمني', en: 'Implicit differentiation' },
  card: {
    ar: 'لما المقام في صيغة الميل يصفّر، الميل يهرب إلى ما لا نهاية: مماس رأسي. الصيغة الضمنية بتوريك المكان قبل ما ترسمه.',
    en: 'When the denominator of the slope formula hits zero the slope escapes to infinity: a vertical tangent. The implicit formula points to that spot before you even draw it.'
  },
  fact: {
    ar: 'باشتقاق x² + xy + y² = 7: 2x + (y + x·y′) + 2y·y′ = 0، ومنها y′ = −(2x + y)/(x + 2y). المقام يصفّر على المستقيم x + 2y = 0، وهناك المماس رأسي. البسط يصفّر على 2x + y = 0، وهناك المماس أفقي. على هذا القطع (بيضاوي مائل) توجد أربع نقاط بهذه الصفات، والرسم يعلّمها كلها.',
    en: 'Differentiating x² + xy + y² = 7 gives 2x + (y + x·y′) + 2y·y′ = 0, so y′ = −(2x + y)/(x + 2y). The denominator vanishes on the line x + 2y = 0, where the tangent is vertical; the numerator vanishes on 2x + y = 0, where it is horizontal. On this tilted ellipse there are four such points, all marked in the drawing.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك الزاوية لحد ما الميل يكبر جدًا: ده المكان اللي فيه x + 2y = 0. عنده الميل بيخرج من الرسم.',
    en: '<b>Try this:</b> sweep the angle until the slope grows huge: that is where x + 2y = 0. There the slope leaves the drawing.'
  },
  source: { label: 'Implicit differentiation — vertical tangents', url: 'https://en.wikipedia.org/wiki/Implicit_curve' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var th = 0.7;
    var C = 7;                                  // ثابت المعادلة x² + xy + y² = C

    var mX = api.metric({ label: { ar: 'الإحداثي x', en: 'x' } });
    var mY = api.metric({ label: { ar: 'الإحداثي y', en: 'y' } });
    var mS = api.metric({ label: { ar: 'الميل', en: 'slope' } });
    var mV = api.metric({ label: { ar: 'المقام عند النقطة', en: 'denominator at the point' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع على القطع', en: 'position on the curve' },
      min: 0, max: 360, step: 1, value: th * 180 / Math.PI,
      format: function (v) { return v.toFixed(0) + '°'; },
      oninput: function (v) { th = v * Math.PI / 180; draw(); }
    });

    // نطاقات القطع: القيمة العظمى لـ x تحدث عندما dy/dx لا نهائي... نستخدم
    // الدوران عبر تحويل خطي: النقاط تُحسب من حل المعادلة في y لكل x.
    // y = (−x ± √(4C − 3x²))/2، والمجال |x| ≤ √(4C/3).
    function branch(x, sgn) {
      var disc = 4 * C - 3 * x * x;
      if (disc < 0) return NaN;
      return (-x + sgn * Math.sqrt(disc)) / 2;
    }
    var xmax = Math.sqrt(4 * C / 3);

    // نختار النقطة من الزاوية: نوزّع الزاوية على محيط القطع تقريبيًا بالمعامل.
    function point() {
      var t = th / (Math.PI * 2);
      // نصف أعلى ثم نصف أسفل: نمرّ على x من xmax إلى −xmax ثم العودة
      var u = t < 0.5 ? 1 - t * 2 : t * 2 - 1;
      var x = -xmax + 2 * xmax * u;
      var sgn = t < 0.5 ? 1 : -1;
      return { x: x, y: branch(x, sgn) };
    }

    function draw() {
      var lim = 4.4;
      var P = api.plot({ xlo: -lim, xhi: lim, ylo: -lim, yhi: lim, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(function (v) { return branch(v, 1); }, { from: -xmax, to: xmax, color: api.C.teal, width: 2.4, samples: 400 });
      P.curve(function (v) { return branch(v, -1); }, { from: -xmax, to: xmax, color: api.C.teal, width: 2.4, samples: 400 });
      // المستقيمان اللذان يحددان المماس الأفقي والرأسي.
      P.line(-lim, lim / 2, lim, -lim / 2, { color: 'rgba(239,100,114,.55)', width: 1.2, dash: [5, 4] });
      P.line(-lim, 2 * lim, lim, -2 * lim, { color: 'rgba(154,140,248,.5)', width: 1.2, dash: [4, 4] });
      var p = point();
      if (isFinite(p.x) && isFinite(p.y)) {
        var den = p.x + 2 * p.y, num = 2 * p.x + p.y;
        var slope = -num / den;
        var t2 = 1.2;
        P.line(p.x - t2, p.y - t2 * slope, p.x + t2, p.y + t2 * slope, { color: 'rgba(247,178,63,.95)', width: 1.8 });
        P.dot(p.x, p.y, { color: api.C.amber, r: 5.2, halo: 'rgba(247,178,63,.2)' });
        mX.set(p.x.toFixed(3));
        mY.set(p.y.toFixed(3));
        mS.set(isFinite(slope) ? slope.toFixed(3) : '∞');
        mV.set(den.toFixed(3));
      }
      P.legend([
        { c: api.C.teal, t: 'x² + xy + y² = 7' },
        { c: api.C.red, t: api.t('مماس رأسي: x + 2y = 0', 'vertical tangent: x + 2y = 0') },
        { c: api.C.violet, t: api.t('مماس أفقي: 2x + y = 0', 'horizontal tangent: 2x + y = 0') }
      ], { pos: 'bl' });
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الصيغة الضمنية تكشف الهندسة: أصفار المقام هي المماسات الرأسية، وأصفار البسط هي الأفقية، بلا حاجة لعزل y.',
      '<b>Takeaway:</b> The implicit formula exposes the geometry: zeros of the denominator are vertical tangents, zeros of the numerator are horizontal ones, with no need to solve for y.'));
  }
});
