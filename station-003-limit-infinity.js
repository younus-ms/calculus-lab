// ==========================================================================
// المحطة ٣ — النهاية عند اللانهاية: الخط المقارب الأفقي
// ثلاث دوال نسبتُها تقترب من عدد ثابت عندما يكبر x.
// ==========================================================================
LAB.define({
  id: 'limit-infinity', num: 3, category: 'limits', icon: LAB.ICON.curve,
  title: { ar: 'اللانهاية: الخط المقارب الأفقي', en: 'At infinity: the horizontal asymptote' },
  subtitle: { ar: 'النهايات', en: 'Limits' },
  card: {
    ar: 'لما x يكبر جدًا، الحد الأعلى في البسط والمقام هو اللي بيحكم. قسمة البسط والمقام على أعلى أس بتوريك الرقم اللي الدالة بتمشي نحوه.',
    en: 'When x grows large, the highest power in the numerator and denominator decides. Dividing both by that power shows the number the function walks toward.'
  },
  fact: {
    ar: 'نهاية (2x²+1)/(x²+3) عند اللانهاية = 2 لأن قسمة البسط والمقام على x² تعطي (2 + 1/x²)/(1 + 3/x²) وكل حد فيه 1/x² يذهب إلى صفر. كذلك 1/x → 0 و (3x+1)/(x−1) → 3. الرقم الناتج هو معادلة خط مقارب أفقي: الرسم يلتصق به كلما كبر x.',
    en: 'The limit of (2x²+1)/(x²+3) at infinity is 2, because dividing top and bottom by x² gives (2 + 1/x²)/(1 + 3/x²) and every 1/x² term goes to zero. Likewise 1/x → 0 and (3x+1)/(x−1) → 3. That number is the equation of a horizontal asymptote: the graph hugs it as x grows.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر x لـ 500 وشوف الفرق بين f(x) والخط المقارب. الفرق بيصغر بسرعة، لكنه ما بيوصلش صفر عند أي x منتهية.',
    en: '<b>Try this:</b> push x to 500 and watch the gap between f(x) and the asymptote. It shrinks fast but never reaches zero at any finite x.'
  },
  source: { label: 'Limit at infinity — rational functions', url: 'https://en.wikipedia.org/wiki/Limit_of_a_function' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52, onDraw: function () { draw(); } });
    var which = 'rat';                        // الدالة المختارة
    var x = 3;
    // كل دالة: الصيغة، النهاية المعروفة، ونطاق رأسي مناسب للرسم.
    var FNS = {
      rat: { f: function (v) { return (2 * v * v + 1) / (v * v + 3); }, L: 2, yhi: 3.2, name: '(2x²+1)/(x²+3)' },
      inv: { f: function (v) { return 1 / v; }, L: 0, yhi: 2.4, name: '1/x' },
      lin: { f: function (v) { return (3 * v + 1) / (v - 1); }, L: 3, yhi: 6, name: '(3x+1)/(x−1)' }
    };

    var mX = api.metric({ label: { ar: 'قيمة x', en: 'x' } });
    var mF = api.metric({ label: { ar: 'f(x)', en: 'f(x)' } });
    var mG = api.metric({ label: { ar: 'الفرق عن النهاية', en: 'gap to the limit' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'الدالة', en: 'Function' },
      value: 'rat',
      options: [
        { value: 'rat', label: { ar: 'نسبة تربيعية', en: 'quadratic ratio' } },
        { value: 'inv', label: { ar: '1/x', en: '1/x' } },
        { value: 'lin', label: { ar: 'نسبة خطية', en: 'linear ratio' } }
      ],
      onchange: function (v) { which = v; x = 3; draw(); }
    });
    // شريط لوغاريتمي: الموضع 0..3 يعني x = 10^الموضع (1 إلى 1000).
    api.ui.slider(api.panel, {
      label: { ar: 'حجم x (لوغاريتمي)', en: 'size of x (log scale)' },
      min: 0, max: 3, step: 0.01, value: 0.477,
      format: function (v) { return 'x = ' + Math.round(Math.pow(10, v)); },
      oninput: function (v) { x = Math.pow(10, v); draw(); }
    });

    function draw() {
      var fn = FNS[which];
      // المدى الأفقي يكبر مع x حتى تبقى النقطة ظاهرة على الرسم.
      var xhi = Math.max(12, x * 1.12);
      var P = api.plot({ xlo: 0, xhi: xhi, ylo: 0, yhi: fn.yhi, pad: { l: 42, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      // الخط المقارب الأفقي y = L
      P.hline(fn.L, { color: api.C.red, dash: [5, 4], width: 1.4 });
      P.text('y = ' + api.n(fn.L.toFixed(2)), P.gx1 - 4, P.Y(fn.L) - 6, { align: 'right', color: api.C.red });
      P.curve(fn.f, { from: 0.001, to: xhi, color: api.C.teal, width: 2.4 });
      var yv = fn.f(x);
      P.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.dot(x, yv, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      P.text(fn.name, P.gx0 + 6, P.gy1 + 12, { color: api.C.muted });

      mX.set(x.toFixed(0));
      mF.set(yv.toFixed(5));
      mG.set(Math.abs(yv - fn.L).toExponential(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> النهاية عند اللانهاية هي الرقم الذي يلتصق به المنحنى. الفرق يقترب من الصفر لكنه لا يساويه عند أي x منتهية.',
      '<b>Takeaway:</b> The limit at infinity is the number the curve hugs. The gap approaches zero but never equals it at any finite x.'));
  }
});
