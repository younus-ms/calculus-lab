// ==========================================================================
// المحطة ٥٠ — متسلسلة تايلور لـ sin x
// الحدود الفردية فقط: x − x³/3! + x⁵/5! − … الخطأ ينزل بسرعة، والمطابقة على كل المستقيم.
// ==========================================================================
LAB.define({
  id: 'taylor-sin', num: 50, category: 'apps', icon: LAB.ICON.sigma,
  title: { ar: 'متسلسلة تايلور لـ sin x', en: 'The Taylor series of sin x' },
  subtitle: { ar: 'متسلسلات تايلور', en: 'Taylor series' },
  card: {
    ar: 'الجيب متذبذب، لكن كثيرة حدود بدرجات فردية بتحاكيه على كل المستقيم — كل حد جديد بيضيف تذبذبًا جديدًا ويوسّع المطابقة.',
    en: 'The sine oscillates, yet a polynomial of odd degree imitates it across the whole line: each new term adds one more oscillation and widens the match.'
  },
  fact: {
    ar: 'متسلسلة sin x: x − x³/3! + x⁵/5! − x⁷/7! + … الحدود الزوجية غائبة لأن مشتقات sin عند الصفر تتبادل بين 0 و1 و0 و−1. الخطأ محدود بـ |x|^(n+1)/(n+1)!، وهو ينزل بسرعة: بدرجة 9 يصبح الخطأ أقل من 0.001 حتى عند x = 3. المتسلسلة تتقارب لكل x، وهذا مثال على أن متسلسلة قوى يمكن أن تمثل دالة غير كثيرة الحدود تمامًا على كل المستقيم.',
    en: 'The series for sin x is x − x³/3! + x⁵/5! − x⁷/7! + … Even powers are absent because the derivatives of sine at zero cycle through 0, 1, 0, −1. The error is bounded by |x|^(n+1)/(n+1)!, which falls fast: at degree 9 it is below 0.001 even at x = 3. The series converges for every x, an example of a power series representing a non-polynomial function on the whole line.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> درجة 3 عند x = 2 تعطي 0.667 بدل 0.909. درجة 9 عند نفس النقطة تعطي 0.9091 — فرق أقل من 0.0001.',
    en: '<b>Try this:</b> degree 3 at x = 2 gives 0.667 instead of 0.909. Degree 9 at the same point gives 0.9091, a gap under 0.0001.'
  },
  source: { label: 'Taylor series — sine', url: 'https://en.wikipedia.org/wiki/Taylor_series' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var n = 3, x = 2;
    // مجموع حدود sin حتى الحدّ الذي درجته n (الدرجات الفردية فقط).
    function partial(v, deg) {
      var s = 0, sign = 1, term = v, k = 1;
      s = v;
      while (k + 2 <= deg) {
        term *= v * v / ((k + 1) * (k + 2));
        sign = -sign;
        s += sign * term;
        k += 2;
      }
      return s;
    }
    function err(v, deg) {
      var s = 0, term = v, k = 1, sign = 1;
      s = v;
      while (k + 2 <= deg) {
        term *= v * v / ((k + 1) * (k + 2));
        sign = -sign; s += sign * term; k += 2;
      }
      return Math.abs(Math.sin(v) - s);
    }

    var mN = api.metric({ label: { ar: 'الدرجة n', en: 'degree n' } });
    var mP = api.metric({ label: { ar: 'المجموع الجزئي', en: 'partial sum' } });
    var mT = api.metric({ label: { ar: 'sin x', en: 'sin x' } });
    var mE = api.metric({ label: { ar: 'الخطأ', en: 'error' } });

    api.ui.slider(api.panel, {
      label: { ar: 'أعلى درجة n (فردية)', en: 'top degree n (odd)' },
      min: 1, max: 15, step: 2, value: n,
      format: function (v) { return String(v); },
      oninput: function (v) { n = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -6, max: 6, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, topH = H * 0.66;
      var P1 = api.plot({ xlo: -6, xhi: 6, ylo: -2.2, yhi: 2.2, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 44, r: 16, t: 14, b: 22 } });
      P1.ctx.fillStyle = '#04070d'; P1.ctx.fillRect(0, 0, W, topH);
      P1.frame({ xlab: 'x', ylab: 'y' });
      P1.curve(Math.sin, { color: api.C.teal, width: 2.4, samples: 600 });
      P1.curve(function (v) { return partial(v, n); }, { color: api.C.amber, width: 2, samples: 600 });
      P1.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P1.dot(x, Math.sin(x), { color: api.C.teal, r: 4.6 });
      P1.dot(x, partial(x, n), { color: api.C.amber, r: 4.6 });
      P1.legend([
        { c: api.C.teal, t: 'sin x' },
        { c: api.C.amber, t: api.t('كثيرة الحدود حتى الدرجة ', 'polynomial to degree ') + n }
      ], { pos: 'tl' });

      // لوحة الخطأ: منحنى الخطأ على نفس المدى (مقياس لوغاريتمي).
      var P2 = api.plot({ xlo: -6, xhi: 6, ylo: -9, yhi: 1, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 44, r: 16, t: 12, b: 24 } });
      P2.frame({ xlab: 'x', ylab: api.t('log₁₀ الخطأ', 'log₁₀ error') });
      P2.curve(function (v) { var e = err(v, n); return Math.log(Math.max(1e-12, e)) / Math.LN10; }, { color: api.C.red, width: 2, samples: 400 });
      P2.vline(x, { color: 'rgba(239,100,114,.3)', dash: [3, 3] });

      mN.set(String(n));
      mP.set(partial(x, n).toFixed(6));
      mT.set(Math.sin(x).toFixed(6));
      mE.set(err(x, n).toExponential(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> درجات فردية فقط، والخطأ ينهار بسرعة مع كل حدّ جديد. كثيرة حدود قصيرة تحاكي الجيب بدقة على فترة واسعة.',
      '<b>Takeaway:</b> Odd degrees only, and the error collapses with each new term. A short polynomial imitates the sine accurately over a wide stretch.'));
  }
});
