// ==========================================================================
// المحطة ٨٤ — اختبار المقارنة
// Σ 1/(n² + 1) أصغر حدًّا من Σ 1/n²، والأخيرة متقاربة، فالأولى متقاربة أيضًا.
// ==========================================================================
LAB.define({
  id: 'comparison', num: 84, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'اختبار المقارنة: احصرها بين متسلسلتين', en: 'The comparison test: squeeze it between two series' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'لو حدود متسلسلتك أصغر من حدود متسلسلة متقاربة، فهي متقاربة. المقارنة أرخص اختبار وأكثره استخدامًا.',
    en: 'If your terms are smaller than those of a convergent series, yours converges too. Comparison is the cheapest and most used test.'
  },
  fact: {
    ar: 'اختبار المقارنة: إذا كانت 0 ≤ aₙ ≤ bₙ لكل n، فإن تقارب Σbₙ يعني تقارب Σaₙ، وتباعد Σaₙ يعني تباعد Σbₙ. هنا aₙ = 1/(n² + 1) و bₙ = 1/n²، والمقارنة واضحة لأن المقام أكبر. وبما أن Σ1/n² متقاربة (متسلسلة p مع p = 2 > 1)، فإن Σ1/(n² + 1) متقاربة أيضًا. الفكرة أن الحدود الأصغر لا يمكن أن تصنع مجموعًا أكبر من الحد الأقصى المعروف، والفرق بين المجموعين صغير: 1.0767 مقابل π²/6 ≈ 1.6449.',
    en: 'The comparison test: if 0 ≤ aₙ ≤ bₙ for every n, then convergence of Σbₙ gives convergence of Σaₙ, and divergence of Σaₙ gives divergence of Σbₙ. Here aₙ = 1/(n² + 1) and bₙ = 1/n², and the comparison is clear because the denominator is larger. Since Σ1/n² converges (a p-series with p = 2 > 1), Σ1/(n² + 1) converges too. The idea: smaller terms cannot build a larger total than a known ceiling, and the two sums end up close, 1.0767 against π²/6 ≈ 1.6449.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد n: مجموع المتسلسلة الأصغر بيفضل تحت مجموع 1/n² وبيفضل ثابتًا — ده معنى التقارب.',
    en: '<b>Try this:</b> raise n: the smaller series stays below the 1/n² sum and keeps settling. That is what convergence looks like.'
  },
  source: { label: 'Direct comparison test', url: 'https://en.wikipedia.org/wiki/Direct_comparison_test' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var n = 20, NMAX = 40;
    function a(i) { return 1 / (i * i + 1); }
    function b(i) { return 1 / (i * i); }
    function sum(fn, nn) { var s = 0; for (var i = 1; i <= nn; i++) s += fn(i); return s; }

    var mA = api.metric({ label: { ar: 'مجموع 1/(n²+1)', en: 'sum of 1/(n²+1)' } });
    var mB = api.metric({ label: { ar: 'مجموع 1/n²', en: 'sum of 1/n²' } });
    var mG = api.metric({ label: { ar: 'الفرق', en: 'gap' } });
    var mV = api.metric({ label: { ar: 'الحالة', en: 'verdict' } });

    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحدود n', en: 'number of terms n' },
      min: 1, max: NMAX, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, topH = H * 0.52;
      var P1 = api.plot({ xlo: 0, xhi: NMAX + 1.5, ylo: -0.02, yhi: 1.06, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 44, r: 16, t: 14, b: 22 } });
      P1.frame({ ylab: '1/n²' });
      for (var i = 1; i <= NMAX; i++) {
        P1.rect(i - 0.42, i + 0.42, 0, Math.min(b(i), 1.06), { fill: 'rgba(55,214,194,.18)', stroke: 'rgba(55,214,194,.45)' });
      }
      for (var j = 1; j <= n; j++) {
        P1.rect(j - 0.42, j + 0.42, 0, Math.min(a(j), 1.06), { fill: 'rgba(247,178,63,.55)', stroke: 'rgba(247,178,63,.9)' });
      }
      P1.legend([
        { c: api.C.teal, t: api.t('الحد الأعلى 1/n²', 'the ceiling 1/n²') },
        { c: api.C.amber, t: api.t('متسلسلتنا', 'our series') }
      ], { pos: 'tr' });

      var P2 = api.plot({ xlo: 0, xhi: NMAX + 1.5, ylo: 0.9, yhi: 1.8, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 44, r: 16, t: 12, b: 26 } });
      P2.frame({ xlab: 'n', ylab: 'Sₙ', yfmt: function (v) { return v.toFixed(1); } });
      var ctx = P2.ctx;
      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,.8)'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (var k = 1; k <= NMAX; k++) {
        var yb = sum(b, k);
        if (k === 1) ctx.moveTo(P2.X(k), P2.Y(yb)); else ctx.lineTo(P2.X(k), P2.Y(yb));
      }
      ctx.stroke();
      ctx.strokeStyle = api.C.amber; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (var m = 1; m <= NMAX; m++) {
        var ya = sum(a, m);
        if (m === 1) ctx.moveTo(P2.X(m), P2.Y(ya)); else ctx.lineTo(P2.X(m), P2.Y(ya));
      }
      ctx.stroke();
      ctx.restore();
      P2.vline(n, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P2.legend([
        { c: api.C.teal, t: api.t('مجموع 1/n²', 'sum of 1/n²'), v: sum(b, n).toFixed(4) },
        { c: api.C.amber, t: api.t('مجموعنا', 'our sum'), v: sum(a, n).toFixed(4) }
      ], { pos: 'br' });

      mA.set(sum(a, n).toFixed(5));
      mB.set(sum(b, n).toFixed(5));
      mG.set((sum(b, n) - sum(a, n)).toFixed(5));
      mV.set(api.t('متقاربة', 'converges'));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> سقف معروف لمتسلسلة متقاربة يكفي لإثبات تقارب أي متسلسلة أصغر منه حدًّا.',
      '<b>Takeaway:</b> A known ceiling from a convergent series is enough to prove convergence of anything with smaller terms.'));
  }
});
