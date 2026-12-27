// ==========================================================================
// المحطة ٦٤ — النظرية الأساسية، الجزء الثاني: احسب المساحة بدالة أصلية
// f(x) = 0.8 + sin x على [a, b]، والدالة الأصلية F(x) = 0.8x − cos x.
// المساحة = F(b) − F(a)، ويطابقها التكامل العددي.
// ==========================================================================
LAB.define({
  id: 'ftc-part2', num: 64, category: 'integral', icon: LAB.ICON.area,
  title: { ar: 'النظرية الأساسية ٢: المساحة بطرح قيمتين', en: 'The fundamental theorem, part 2' },
  subtitle: { ar: 'التكامل', en: 'Integration' },
  card: {
    ar: 'عشان تحسب مساحة، مش لازم تجمع مستطيلات: كفاية تلاقي دالة أصلية وتطرح قيمتها عند الطرفين.',
    en: 'You do not need to add rectangles: find an antiderivative and subtract its values at the two ends.'
  },
  fact: {
    ar: 'إذا كانت F دالة أصلية لـ f (أي F′ = f) فإن ∫ₐᵇ f(x) dx = F(b) − F(a). السبب أن F(b) − F(a) هو التغيّر الكلي في F، ومعدل تغيّره هو f، فالتغيّر الكلي هو تجميع f. هنا f(x) = 0.8 + sin x، فـ F(x) = 0.8x − cos x. اللوحة تعرض المساحة محسوبة بطريقتين: الطرح F(b) − F(a)، والتكامل العددي — والفرق بينهما مجرد خطأ تقريب.',
    en: 'If F is an antiderivative of f (that is F′ = f) then ∫ₐᵇ f(x) dx = F(b) − F(a). The reason: F(b) − F(a) is the total change in F, its rate of change is f, so the total change accumulates f. Here f(x) = 0.8 + sin x, so F(x) = 0.8x − cos x. The panel shows the area computed two ways, by the subtraction F(b) − F(a) and by numerical integration; the gap is only rounding.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك b لحد ما المساحة تبقى سالبة (بعد ما المنحنى ينزل تحت المحور). الطرح بيتابع الشغل صح بدون أي حالة خاصة.',
    en: '<b>Try this:</b> move b until the area turns negative, where the curve drops below the axis. The subtraction keeps working with no special case.'
  },
  source: { label: 'Fundamental theorem of calculus', url: 'https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var a = 0.4, b = 3.4;
    function f(x) { return 0.8 + Math.sin(x); }
    function F(x) { return 0.8 * x - Math.cos(x); }
    function trap(lo, hi) {
      var n = 2000, s = 0, h = (hi - lo) / n;
      for (var i = 0; i < n; i++) s += (f(lo + i * h) + f(lo + (i + 1) * h)) / 2 * h;
      return s;
    }

    var mS = api.metric({ label: { ar: 'F(b) − F(a)', en: 'F(b) − F(a)' } });
    var mN = api.metric({ label: { ar: 'التكامل العددي', en: 'numerical integral' } });
    var mG = api.metric({ label: { ar: 'الفرق', en: 'difference' } });

    var sa = api.ui.slider(api.panel, {
      label: { ar: 'الحد الأدنى a', en: 'lower limit a' },
      min: 0, max: 4, step: 0.02, value: a,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { a = Math.min(v, b - 0.05); sa.set(a); draw(); }
    });
    var sb = api.ui.slider(api.panel, {
      label: { ar: 'الحد الأعلى b', en: 'upper limit b' },
      min: 0, max: 4, step: 0.02, value: b,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { b = Math.max(v, a + 0.05); sb.set(b); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.15, xhi: 4.15, ylo: -0.9, yhi: 2.0, pad: { l: 44, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'x', ylab: 'y' });
      // المساحة الموجبة والسالبة تُرسم بنفس التظليل لأن التكامل يجمع بإشارتها.
      P.area(f, a, b, { fill: 'rgba(74,168,224,.24)', stroke: 'rgba(74,168,224,.6)' });
      P.hline(0, { color: 'rgba(147,166,192,.5)', width: 1 });
      P.curve(f, { from: 0, to: 4, color: api.C.amber, width: 2.3 });
      P.vline(a, { color: 'rgba(147,166,192,.6)', dash: [4, 4] });
      P.vline(b, { color: 'rgba(147,166,192,.6)', dash: [4, 4] });
      P.label('a', a, 0, { dx: -2, dy: 16, color: api.C.muted, dir: 'ltr', align: 'right' });
      P.label('b', b, 0, { dx: 2, dy: 16, color: api.C.muted, dir: 'ltr', align: 'left' });

      var exact = F(b) - F(a), num = trap(a, b);
      P.legend([
        { c: api.C.teal, t: 'F(b) − F(a)', v: exact.toFixed(4) },
        { c: '#4aa8e0', t: api.t('المساحة', 'the area') }
      ], { pos: 'tl' });

      mS.set(exact.toFixed(4));
      mN.set(num.toFixed(4));
      mG.set((exact - num).toFixed(6));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المساحة = تغيّر الدالة الأصلية بين الطرفين. التكامل بقى عملية طرح، مش جمع مستطيلات.',
      '<b>Takeaway:</b> Area equals the change in the antiderivative between the limits. Integration becomes a subtraction, not a pile of rectangles.'));
  }
});
