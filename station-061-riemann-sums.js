// ==========================================================================
// المحطة ٦١ — مجموع ريمان: مستطيلات تحت المنحنى
// f(x) = x² على [0, 2]: ثلاث طرق لاختيار ارتفاع المستطيل (يسار/يمين/منتصف)،
// والمجموع يقترب من المساحة الدقيقة 8/3 كلما زاد عدد المستطيلات.
// ==========================================================================
LAB.define({
  id: 'riemann-sums', num: 61, category: 'integral', icon: LAB.ICON.area,
  title: { ar: 'مجموع ريمان: مستطيلات تحت المنحنى', en: 'Riemann sums: rectangles under a curve' },
  subtitle: { ar: 'التكامل', en: 'Integration' },
  card: {
    ar: 'المساحة تحت المنحنى بتتقاس بمستطيلات. كل ما تصغّر عرض المستطيل، المساحة بتقرب من قيمة واحدة هي التكامل.',
    en: 'Area under a curve is measured with rectangles. As the width shrinks, the total closes in on one number: the integral.'
  },
  fact: {
    ar: 'نقسّم [a, b] إلى n قطعة متساوية عرضها Δx = (b − a)/n، ونأخذ ارتفاع كل مستطيل f(x*) عند نقطة داخل القطعة. المجموع Σ f(x*)Δx يسمى مجموع ريمان. الاختيار x* = الطرف الأيسر يعطي مجموعًا ناقصًا لدالة صاعدة، والطرف الأيمن زائدًا، والمنتصف أدقّ عادةً. هنا f(x) = x² على [0, 2]، فالقيمة الدقيقة ∫₀² x² dx = 8/3 ≈ 2.667.',
    en: 'Split [a, b] into n equal pieces of width Δx = (b − a)/n and take each rectangle’s height as f(x*) at a point inside its piece. The total Σ f(x*)Δx is a Riemann sum. Left endpoints undershoot a rising function, right endpoints overshoot, and the midpoint is usually the most accurate. Here f(x) = x² on [0, 2], so the exact value is ∫₀² x² dx = 8/3 ≈ 2.667.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي n = 1 وشوف الفرق بين الطرف الأيسر والأيمن. بعدين كبّر n: الاختلاف بينهم بيضمر والخطأ بينزل.',
    en: '<b>Try this:</b> set n = 1 and compare left with right. Then raise n: the two rules converge and the error falls.'
  },
  source: { label: 'Riemann sum', url: 'https://en.wikipedia.org/wiki/Riemann_sum' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var n = 6, rule = 'left';
    var A = 0, B = 2, EX = 8 / 3;
    function f(x) { return x * x; }

    var mS = api.metric({ label: { ar: 'المجموع', en: 'the sum' } });
    var mX = api.metric({ label: { ar: 'القيمة الدقيقة', en: 'exact value' } });
    var mE = api.metric({ label: { ar: 'الخطأ', en: 'error' } });
    var mN = api.metric({ label: { ar: 'عرض المستطيل', en: 'rectangle width' } });

    api.ui.slider(api.panel, {
      label: { ar: 'عدد المستطيلات n', en: 'number of rectangles n' },
      min: 1, max: 40, step: 1, value: n,
      format: function (v) { return String(v); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });
    api.ui.segmented(api.panel, {
      label: { ar: 'ارتفاع المستطيل عند', en: 'rectangle height at' },
      value: 'left',
      options: [
        { value: 'left', label: { ar: 'الطرف الأيسر', en: 'left end' } },
        { value: 'right', label: { ar: 'الطرف الأيمن', en: 'right end' } },
        { value: 'mid', label: { ar: 'المنتصف', en: 'midpoint' } }
      ],
      onchange: function (v) { rule = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.22, xhi: 2.3, ylo: -0.35, yhi: 4.7, pad: { l: 42, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      var h = (B - A) / n, sum = 0, i;
      var fill = rule === 'mid' ? 'rgba(74,168,224,.28)' : 'rgba(74,168,224,.20)';
      P.frame({ xlab: 'x', ylab: 'y' });
      for (i = 0; i < n; i++) {
        var x0 = A + i * h, x1 = x0 + h;
        var xs = rule === 'left' ? x0 : rule === 'right' ? x1 : (x0 + x1) / 2;
        var hh = f(xs);
        sum += hh * h;
        P.rect(x0, x1, 0, hh, { fill: fill, stroke: 'rgba(74,168,224,.6)' });
      }
      P.curve(f, { from: A, to: B, color: api.C.amber, width: 2.3 });
      P.legend([
        { c: api.C.amber, t: api.t('الدالة', 'the curve') },
        { c: '#4aa8e0', t: api.t('المستطيلات', 'rectangles') }
      ], { pos: 'tl' });

      mS.set(sum.toFixed(4));
      mX.set(EX.toFixed(4));
      mE.set((sum - EX).toFixed(4));
      mN.set(h.toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التكامل هو نهاية مجموع ريمان: تصغير عرض المستطيل بيحوّل التقريب إلى قيمة دقيقة.',
      '<b>Takeaway:</b> The integral is the limit of a Riemann sum: shrinking the width turns an approximation into an exact number.'));
  }
});
