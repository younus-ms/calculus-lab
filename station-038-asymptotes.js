// ==========================================================================
// المحطة ٣٨ — الخطوط المقاربة: رأسية ومائلة
// f = (x² + 1)/(x − 1): مقارب رأسي عند x = 1 ومائل y = x + 1.
// ==========================================================================
LAB.define({
  id: 'asymptotes', num: 38, category: 'apps', icon: LAB.ICON.tangent,
  title: { ar: 'الخطوط المقاربة: رأسية ومائلة', en: 'Asymptotes: vertical and oblique' },
  subtitle: { ar: 'رسم المنحنيات', en: 'Curve sketching' },
  card: {
    ar: 'المنحنى بيقرب من خط مستقيم ولا بيلمسه: خط رأسي عند مكان القسمة على صفر، وخط مائل لما البسط أعلى درجة من المقام بدرجة واحدة.',
    en: 'The curve approaches a straight line without touching it: a vertical line where the division hits zero, and an oblique one when the top is exactly one degree above the bottom.'
  },
  fact: {
    ar: 'قسمة (x²+1) على (x−1) تعطي x + 1 + 2/(x−1). الحدّ 2/(x−1) يذهب إلى صفر عندما يكبر x، فالمنحنى يقترب من المستقيم y = x + 1، وهذا هو المقارب المائل. وعند x = 1 يقترب المقام من الصفر فيذهب المنحنى إلى ±∞، فهناك مقارب رأسي x = 1. المسافة بين المنحنى والمقارب المائل تُحسب مباشرة: |2/(x−1)|، وهي تنصعّ إلى الصفر كلما ابتعدت.',
    en: 'Dividing (x²+1) by (x−1) gives x + 1 + 2/(x−1). The term 2/(x−1) goes to zero as x grows, so the curve approaches the line y = x + 1, the oblique asymptote. At x = 1 the denominator hits zero and the curve runs to ±∞, so x = 1 is a vertical asymptote. The gap to the oblique line is exactly |2/(x−1)|, shrinking to zero as you move away.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر x لـ 20: الفرق بين f والمستقيم يبقى حوالي 0.1 فقط. قرّب x من 1: المنحنى يهرب من الشاشة.',
    en: '<b>Try this:</b> push x to 20 and the gap to the line is only about 0.1. Move x toward 1 and the curve leaves the screen.'
  },
  source: { label: 'Asymptote — vertical and oblique', url: 'https://en.wikipedia.org/wiki/Asymptote' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var x = 4;
    function f(v) { return (v * v + 1) / (v - 1); }
    function asym(v) { return v + 1; }           // من القسمة المطولة

    var mX = api.metric({ label: { ar: 'قيمة x', en: 'x' } });
    var mF = api.metric({ label: { ar: 'f(x)', en: 'f(x)' } });
    var mG = api.metric({ label: { ar: 'الفرق عن المقارب', en: 'gap to the asymptote' } });

    api.ui.slider(api.panel, {
      label: { ar: 'قيمة x', en: 'value x' },
      min: -6, max: 12, step: 0.02, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -6, xhi: 12, ylo: -12, yhi: 18, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      // المقاربان
      P.vline(1, { color: api.C.red, dash: [5, 4], width: 1.4 });
      P.text('x = 1', P.X(1) + 6, P.gy1 + 14, { color: api.C.red, dir: 'ltr' });
      P.curve(asym, { color: api.C.violet, dash: [6, 4], width: 1.4 });
      P.text('y = x + 1', P.gx1 - 6, P.Y(asym(11)) - 8, { align: 'right', color: api.C.violet, dir: 'ltr' });
      // الفرعان، كل واحد على حدة لتفادي خط وهمي عند x = 1
      P.curve(f, { from: -6, to: 0.96, color: api.C.teal, width: 2.3 });
      P.curve(f, { from: 1.04, to: 12, color: api.C.teal, width: 2.3 });
      var y0 = f(x), gap = Math.abs(y0 - asym(x));
      P.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.dot(x, y0, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      // المسافة إلى المقارب المائل تُرسم كقطعة رأسية
      P.line(x, y0, x, asym(x), { color: 'rgba(239,100,114,.8)', width: 1.4, dash: [3, 3] });

      mX.set(x.toFixed(2));
      mF.set(Math.abs(y0) < 1e4 ? y0.toFixed(3) : '∞');
      mG.set(gap.toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> القسمة المطولة تكشف المقارب المائل: f = x + 1 + 2/(x−1). الحدّ الأخير يذهب إلى صفر، والفرق المعروض على الشاشة هو قيمته المطلقة.',
      '<b>Takeaway:</b> Long division exposes the oblique asymptote: f = x + 1 + 2/(x−1). The last term fades to zero, and the gap on screen is its absolute value.'));
  }
});
