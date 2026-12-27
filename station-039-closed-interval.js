// ==========================================================================
// المحطة ٣٩ — القيم العظمى والصغرى على فترة مغلقة
// f = x³ − 3x على [−2, 3]: نفحص النقاط الحرجة والطرفين معًا.
// ==========================================================================
LAB.define({
  id: 'closed-interval', num: 39, category: 'apps', icon: LAB.ICON.tangent,
  title: { ar: 'العظمى والصغرى على فترة مغلقة', en: 'Absolute extremes on a closed interval' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'على فترة مغلقة، القيمة العظمى ممكن تكون عند طرف الفترة مش عند نقطة حرجة. لازم تفحص الاتنين: المشتقة بتلاقي الداخل، والطرفين بيتفحصوا لوحدهم.',
    en: 'On a closed interval the largest value may sit at an endpoint rather than at a critical point. You must check both: the derivative finds the interior, and the endpoints are examined on their own.'
  },
  fact: {
    ar: 'طريقة الفحص: (1) أصفار f′ داخل الفترة: هنا 3x² − 3 = 0 عند x = ±1. (2) قيم f عندها: f(−1) = 2 و f(1) = −2. (3) قيم f عند الطرفين: f(−2) = −2 و f(3) = 18. (4) المقارنة: العظمى المطلقة 18 عند x = 3 (طرف الفترة)، والصغرى المطلقة −2 وتحدث مرتين: عند الطرف x = −2 وعند النقطة الحرجة x = 1. الطرف هو ما يصنع الفرق هنا — بدونه كانت العظمى 2 فقط.',
    en: 'The test: (1) zeros of f′ inside the interval; here 3x² − 3 = 0 at x = ±1. (2) Their values: f(−1) = 2 and f(1) = −2. (3) Values at the endpoints: f(−2) = −2 and f(3) = 18. (4) Compare: the absolute maximum is 18 at x = 3, an endpoint, and the absolute minimum is −2, reached twice, at the endpoint x = −2 and at the critical point x = 1. The endpoint makes the difference here: without it the maximum would be only 2.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن f(3) = 18 بـ f(−1) = 2: الطرف بيكسب بفارق كبير. المشتقة عند 3 موجبة، أي أن الدالة لسه صاعدة عند الطرف.',
    en: '<b>Try this:</b> compare f(3) = 18 with f(−1) = 2: the endpoint wins by a wide margin, and the derivative at 3 is positive, so the function is still rising there.'
  },
  source: { label: 'Extreme value theorem', url: 'https://en.wikipedia.org/wiki/Extreme_value_theorem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var A = -2, B = 3, x = 1.6;
    function f(v) { return v * v * v - 3 * v; }
    function d(v) { return 3 * v * v - 3; }

    var mX = api.metric({ label: { ar: 'الموضع x', en: 'position x' } });
    var mF = api.metric({ label: { ar: 'قيمة f', en: 'value f' } });
    var mM = api.metric({ label: { ar: 'العظمى على الفترة', en: 'max on the interval' } });
    var mN = api.metric({ label: { ar: 'الصغرى على الفترة', en: 'min on the interval' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: A, max: B, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    // كل القيم المرشحة: النقاط الحرجة داخل الفترة + الطرفان.
    function candidates() {
      var list = [{ x: A, why: 'end' }, { x: B, why: 'end' }];
      [-1, 1].forEach(function (z) { if (z > A && z < B) list.push({ x: z, why: 'crit' }); });
      return list;
    }

    function draw() {
      var P = api.plot({ xlo: A - 0.3, xhi: B + 0.3, ylo: -6, yhi: 20, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      // حدود الفترة
      P.vline(A, { color: 'rgba(147,166,192,.5)', dash: [4, 4] });
      P.vline(B, { color: 'rgba(147,166,192,.5)', dash: [4, 4] });
      P.curve(f, { from: A, to: B, color: api.C.teal, width: 2.6 });
      var cs = candidates();
      var vals = cs.map(function (c) { return f(c.x); });
      var vmax = Math.max.apply(null, vals), vmin = Math.min.apply(null, vals);
      cs.forEach(function (c) {
        var v = f(c.x);
        var isMax = Math.abs(v - vmax) < 1e-9, isMin = Math.abs(v - vmin) < 1e-9;
        var col = isMax ? api.C.green : isMin ? api.C.red : api.C.muted;
        P.dot(c.x, v, { color: col, r: isMax || isMin ? 5.4 : 4 });
        P.text((isMax ? api.t('عظمى ', 'max ') : isMin ? api.t('صغرى ', 'min ') : '') + api.n(v.toFixed(2)),
          P.X(c.x) + 7, P.Y(v) + (isMax ? -8 : 16), { color: col, dir: 'ltr' });
      });
      P.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.dot(x, f(x), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      P.legend([
        { c: api.C.teal, t: 'f = x³ − 3x' + api.t(' على ', ' on ') + '[' + A + ', ' + B + ']' },
        { c: api.C.green, t: api.t('العظمى المطلقة (عند الطرف)', 'absolute max (at the endpoint)') },
        { c: api.C.red, t: api.t('الصغرى المطلقة', 'absolute min') }
      ], { pos: 'bl' });

      mX.set(x.toFixed(2));
      mF.set(f(x).toFixed(3));
      mM.set(vmax.toFixed(2));
      mN.set(vmin.toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> على فترة مغلقة قارن دائمًا: قيم النقاط الحرجة + قيم الطرفين. هنا العظمى عند الطرف x = 3، ولو تجاهلته لأخطأت.',
      '<b>Takeaway:</b> On a closed interval always compare the critical values with the endpoint values. Here the maximum is at the endpoint x = 3; ignoring it would give the wrong answer.'));
  }
});
