// ==========================================================================
// المحطة ٨٣ — متسلسلة p واختبار التكامل
// Σ 1/n^p و ∫₁^∞ x^(−p) dx: الاثنان يتقاربان معًا، وفقط عندما p > 1.
// ==========================================================================
LAB.define({
  id: 'p-series', num: 83, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'متسلسلة p: نفس سؤال التكامل المعتّل', en: 'The p-series: the same question as an improper integral' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'Σ 1/n^p بتتقارب لو p > 1 بس. نفس الشرط بالحرف اللي شفناه في التكامل المعتّل، وده مش مصادفة.',
    en: 'Σ 1/n^p converges only when p > 1, exactly the condition the improper integral had. That is no coincidence.'
  },
  fact: {
    ar: 'اختبار التكامل: إذا كانت f موجبة ومتناقصة، فإن Σ f(n) و ∫₁^∞ f(x) dx تتقاربان أو تتباعدان معًا. بتطبيقه على f(x) = x^(−p) نحصل على متسلسلة p: تتقارب ⟺ p > 1. الحدود هي مساحات أعمدة، والتكامل هو المساحة تحت المنحنى، والفرق بينهما محصور بين حدّين منتهيين — لهذا يتشاركان نفس المصير. أشهر حالتين: p = 1 المتسلسلة التوافقية تتباعد، و p = 2 تتقارب إلى π²/6.',
    en: 'The integral test: if f is positive and decreasing, then Σ f(n) and ∫₁^∞ f(x) dx converge or diverge together. Applied to f(x) = x^(−p) it gives the p-series: converges exactly when p > 1. The terms are areas of columns and the integral is the area under the curve, with the gap between them bounded by finite amounts, which is why they share a fate. Two famous cases: p = 1 is the harmonic series, which diverges, and p = 2 converges to π²/6.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك p حوالين 1: عند 0.9 المجموع بيكبر بلا توقف، وعند 1.1 بيستقر. الفرق صغير في الشكل وكبير في النتيجة.',
    en: '<b>Try this:</b> move p around 1: at 0.9 the sum climbs forever, at 1.1 it settles. The curves look alike; the outcomes do not.'
  },
  source: { label: 'Integral test for convergence', url: 'https://en.wikipedia.org/wiki/Integral_test_for_convergence' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var p = 1.6, n = 20, NMAX = 40;
    function f(x) { return Math.pow(x, -p); }
    function S(nn) { var s = 0; for (var i = 1; i <= nn; i++) s += f(i); return s; }
    function I(bb) { return p === 1 ? Math.log(bb) : (Math.pow(bb, 1 - p) - 1) / (1 - p); }

    var mS = api.metric({ label: { ar: 'المجموع الجزئي', en: 'partial sum' } });
    var mI = api.metric({ label: { ar: 'التكامل ∫₁^n', en: 'the integral ∫₁^n' } });
    var mV = api.metric({ label: { ar: 'الحالة', en: 'verdict' } });
    var mL = api.metric({ label: { ar: 'النهاية إن وُجدت', en: 'the limit, if any' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الأس p', en: 'exponent p' },
      min: 0.4, max: 3, step: 0.02, value: p,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { p = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحدود n', en: 'number of terms n' },
      min: 1, max: NMAX, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: 0, xhi: NMAX + 1.5, ylo: -0.05, yhi: 1.12, pad: { l: 44, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'n', ylab: 'y', yfmt: function (v) { return v.toFixed(2); } });

      // أعمدة الحدود
      for (var i = 1; i <= NMAX; i++) {
        var y = f(i);
        P.rect(i - 0.5, i + 0.5, 0, Math.min(y, 1.12), { fill: i <= n ? 'rgba(74,168,224,.30)' : 'rgba(74,168,224,.12)', stroke: 'rgba(74,168,224,.45)' });
      }
      // منحنى الدالة (مساحة التكامل)
      P.curve(f, { from: 0.5, to: NMAX + 1, color: api.C.amber, width: 2.2, samples: 400 });

      var conv = p > 1;
      P.legend([
        { c: '#4aa8e0', t: api.t('الحدود', 'the terms') },
        { c: api.C.amber, t: api.t('الدالة', 'the function') },
        { c: conv ? api.C.teal : api.C.red, t: api.t('الحالة', 'verdict'), v: conv ? api.t('متقاربة', 'converges') : api.t('متباعدة', 'diverges') }
      ], { pos: 'tr' });

      mS.set(S(n).toFixed(5));
      mI.set(I(n).toFixed(5));
      mV.set(conv ? api.t('متقاربة', 'converges') : api.t('متباعدة', 'diverges'));
      mL.set(conv ? (1 / (p - 1)).toFixed(5) : '∞');
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> متسلسلة p والتكامل المعتّل بنفس الشرط: p > 1. العمود والمساحة تحت المنحنى مصيرهما واحد.',
      '<b>Takeaway:</b> The p-series and the improper integral share one condition: p > 1. Columns and the area under the curve rise or settle together.'));
  }
});
