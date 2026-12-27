// ==========================================================================
// المحطة ٦٨ — التكامل المعتّل (اللامنتهي): ∫₁^∞ x^(−p) dx
// يتقارب إذا وفقط إذا p > 1، وقيمته 1/(p − 1). اللوحة السفلية ترسم
// التكامل الجزئي I(b) مقابل b: مستوى ثابت عند التقارب، وصعود عند التباعد.
// ==========================================================================
LAB.define({
  id: 'improper', num: 68, category: 'integral', icon: LAB.ICON.curve,
  title: { ar: 'التكامل المعتّل: مساحة بلا نهاية', en: 'Improper integrals: area without end' },
  subtitle: { ar: 'التكامل', en: 'Integration' },
  card: {
    ar: 'مساحة تمتد لمالانهاية قد تكون رقمًا محددًا! السر في سرعة تناقص الارتفاع: p > 1 بيتقارب، p ≤ 1 بيتباعد.',
    en: 'An area running to infinity can still be a finite number. Everything depends on how fast the height decays: p > 1 converges, p ≤ 1 diverges.'
  },
  fact: {
    ar: '∫₁^∞ x^(−p) dx يُعرَّف بنهاية التكامل الجزئي ∫₁^b عندما b → ∞. لـ p ≠ 1 يكون التكامل الجزئي (b^(1−p) − 1)/(1−p)، وله نهاية منتهية 1/(p − 1) فقط إذا p > 1؛ عند p < 1 يصبح b^(1−p) غير محدود، وعند p = 1 يكون التكامل ln b الذي يتباعد أيضًا. هذا هو معيار السلسلة التوافقية المعمّمة نفسه: ∫₁^∞ x^(−p) يتقارب ⟺ p > 1.',
    en: '∫₁^∞ x^(−p) dx is defined as the limit of the partial integral ∫₁^b as b → ∞. For p ≠ 1 the partial integral is (b^(1−p) − 1)/(1−p), which has a finite limit 1/(p − 1) only when p > 1; for p < 1 the term b^(1−p) grows without bound, and at p = 1 the integral is ln b, which diverges too. This is the same rule as the general p-series: ∫₁^∞ x^(−p) converges exactly when p > 1.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي p = 0.8 وبعدين 1.2: نفس الشكل تقريبًا، لكن اللوحة السفلية بتفرق بينهم فورًا — واحدة بتستقر وواحدة بتطلع لفوق.',
    en: '<b>Try this:</b> set p = 0.8 then 1.2: the curves look almost the same, but the lower panel separates them at once, one levelling off and one climbing.'
  },
  source: { label: 'Improper integral', url: 'https://en.wikipedia.org/wiki/Improper_integral' },

  init: function (api) {
    var st = api.stage({ ratio: 0.86, onDraw: function () { draw(); } });
    var p = 1.4, b = 12, BMAX = 60;
    function f(x) { return Math.pow(x, -p); }
    function I(bb) {
      if (Math.abs(p - 1) < 1e-9) return Math.log(bb);
      return (Math.pow(bb, 1 - p) - 1) / (1 - p);
    }

    var mI = api.metric({ label: { ar: 'التكامل الجزئي I(b)', en: 'partial integral I(b)' } });
    var mL = api.metric({ label: { ar: 'النهاية', en: 'the limit' } });
    var mS = api.metric({ label: { ar: 'الحالة', en: 'verdict' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الأس p', en: 'exponent p' },
      min: 0.2, max: 2.5, step: 0.02, value: p,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { p = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الحد الأعلى b', en: 'upper limit b' },
      min: 2, max: BMAX, step: 0.5, value: b,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { b = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, topH = H * 0.50;

      var P1 = api.plot({ xlo: 0, xhi: BMAX, ylo: -0.06, yhi: 1.7, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 44, r: 16, t: 12, b: 24 } });
      P1.frame({ ylab: 'y' });
      P1.area(f, 1, Math.max(1.05, b), { fill: 'rgba(74,168,224,.24)', stroke: 'rgba(74,168,224,.6)' });
      P1.curve(f, { from: 1, to: BMAX, color: api.C.amber, width: 2.3, samples: 600 });
      P1.vline(b, { color: 'rgba(147,166,192,.55)', dash: [4, 4] });
      P1.text('p = ' + p.toFixed(2), P1.gx1 - 8, P1.gy1 + 14, { align: 'right', dir: 'ltr', color: api.C.amber });

      var P2 = api.plot({ xlo: 0, xhi: BMAX, ylo: -0.1, yhi: 3.2, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 44, r: 16, t: 12, b: 26 } });
      P2.frame({ xlab: 'b', ylab: 'I(b)' });
      // منحنى التكامل الجزئي (مقصوص عند سقف اللوحة)
      P2.curve(function (t) { return Math.min(3.15, I(Math.max(1.0001, t))); }, { from: 1, to: BMAX, color: api.C.teal, width: 2.4, samples: 600 });
      if (p > 1) {
        var lim = 1 / (p - 1);
        if (lim < 3.15) P2.hline(lim, { color: 'rgba(239,100,114,.75)', width: 1.4, dash: [6, 4] });
      }
      P2.vline(b, { color: 'rgba(147,166,192,.45)', dash: [3, 3] });
      P2.dot(b, Math.min(3.15, I(b)), { color: api.C.teal, r: 4.6, halo: 'rgba(55,214,194,.18)' });
      P2.legend([
        { c: api.C.teal, t: api.t('التكامل الجزئي', 'partial integral') },
        { c: api.C.red, t: api.t('النهاية', 'the limit'), v: p > 1 ? (1 / (p - 1)).toFixed(3) : '∞' }
      ], { pos: 'tr' });

      var part = I(b);
      mI.set(part.toFixed(4));
      mL.set(p > 1 ? (1 / (p - 1)).toFixed(4) : '∞');
      mS.set(p > 1 ? api.t('متقارب', 'converges') : api.t('متباعد', 'diverges'));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> مساحة لا منتهية الطول قد تكون منتهية القيمة. المعيار بسيط: p > 1 يتقارب، وإلا يتباعد.',
      '<b>Takeaway:</b> An infinitely long region can have a finite area. The test is simple: p > 1 converges, otherwise it diverges.'));
  }
});
