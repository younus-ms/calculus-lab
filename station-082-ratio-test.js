// ==========================================================================
// المحطة ٨٢ — اختبار النسبة
// L = lim aₙ₊₁/aₙ: إذا L < 1 تتقارب، L > 1 تتباعد. ثلاث متسلسلات للمقارنة.
// ==========================================================================
LAB.define({
  id: 'ratio-test', num: 82, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'اختبار النسبة: كم بيسرع الحد في الصغر', en: 'The ratio test: how fast the terms shrink' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'قارن كل حد باللي قبله: لو النسبة أقل من 1 في الآخر، الحدود بتصغر أسرع من أي شيء والتقارب مضمون.',
    en: 'Compare each term with the one before: if the ratio settles below 1, the terms shrink fast enough and convergence is guaranteed.'
  },
  fact: {
    ar: 'اختبار النسبة: احسب L = lim |aₙ₊₁/aₙ|. إذا L < 1 تتقارب المتسلسلة تقاربًا مطلقًا، وإذا L > 1 تتباعد، وإذا L = 1 فالاختبار لا يحكم (مثل Σ1/n و Σ1/n²، وكلاهما L = 1 لكن الأولى تتباعد والثانية تتقارب). هنا ثلاث حالات: Σ rⁿ بنسبة ثابتة r، و Σ xⁿ/n! بنسبة x/(n+1) → 0 فتتقارب دائمًا (نصف قطر لانهائي)، و Σ n!/nⁿ بنسبة تقترب من 1/e < 1 فتتقارب أيضًا لكن ببطء أشد.',
    en: 'The ratio test: compute L = lim |aₙ₊₁/aₙ|. If L < 1 the series converges absolutely, if L > 1 it diverges, and if L = 1 the test is silent (Σ1/n and Σ1/n² both give L = 1, yet one diverges and the other converges). Three cases here: Σ rⁿ with a constant ratio r, Σ xⁿ/n! with ratio x/(n+1) → 0 so it always converges (infinite radius), and Σ n!/nⁿ whose ratio tends to 1/e < 1, so it converges too, but far more slowly.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> بدّل بين المتسلسلات وشوف النسبة بتستقر على أي قيمة. لاحظ أن المتسلسلة الثالثة بتقارب أبطأ بكتير.',
    en: '<b>Try this:</b> switch series and watch where the ratio settles. The third series converges much more slowly than the others.'
  },
  source: { label: 'Ratio test', url: 'https://en.wikipedia.org/wiki/Ratio_test' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var kind = 'geom', r = 0.6, x = 1, n = 8, NMAX = 30;

    function term(i) {
      if (kind === 'geom') return Math.pow(r, i);
      if (kind === 'fact') return Math.pow(x, i) / fact(i);
      return fact(i) / Math.pow(i, i);
    }
    function fact(k) { var f = 1; for (var i = 2; i <= k; i++) f *= i; return f; }
    function ratio(i) {
      var a = term(i), b = term(i + 1);
      if (!isFinite(a) || a === 0) return NaN;
      return Math.abs(b / a);
    }
    function S(nn) { var s = 0; for (var i = 0; i <= nn; i++) s += term(i); return s; }

    var mL = api.metric({ label: { ar: 'النسبة عند n', en: 'the ratio at n' } });
    var mS = api.metric({ label: { ar: 'المجموع الجزئي', en: 'partial sum' } });
    var mV = api.metric({ label: { ar: 'الحالة', en: 'verdict' } });
    var mA = api.metric({ label: { ar: 'الحد aₙ', en: 'the term aₙ' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'المتسلسلة', en: 'the series' },
      value: 'geom',
      options: [
        { value: 'geom', label: { ar: 'rⁿ', en: 'rⁿ' } },
        { value: 'fact', label: { ar: 'xⁿ/n!', en: 'xⁿ/n!' } },
        { value: 'nn', label: { ar: 'n!/nⁿ', en: 'n!/nⁿ' } }
      ],
      onchange: function (v) { kind = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الحد n', en: 'index n' },
      min: 1, max: NMAX, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'النسبة r (للمتسلسلة الأولى)', en: 'ratio r (first series)' },
      min: 0.2, max: 1.4, step: 0.02, value: r,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { r = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: 0, xhi: NMAX + 2, ylo: -0.05, yhi: 1.6, pad: { l: 46, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'n', ylab: 'L', yfmt: function (v) { return v.toFixed(1); } });
      P.hline(1, { color: 'rgba(239,100,114,.75)', width: 1.4, dash: [6, 4] });
      P.text('L = 1', P.gx1 - 8, P.Y(1) - 6, { align: 'right', dir: 'ltr', color: api.C.red });

      ctx.save();
      ctx.strokeStyle = 'rgba(154,140,248,.75)'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      var started = false;
      for (var i = 1; i <= NMAX; i++) {
        var v = ratio(i);
        if (!isFinite(v) || v > 1.6) { started = false; continue; }
        if (!started) { ctx.moveTo(P.X(i), P.Y(v)); started = true; } else ctx.lineTo(P.X(i), P.Y(v));
      }
      ctx.stroke();
      ctx.fillStyle = 'rgba(154,140,248,.95)';
      for (var j = 1; j <= NMAX; j++) {
        var vv = ratio(j);
        if (!isFinite(vv) || vv > 1.6) continue;
        ctx.beginPath(); ctx.arc(P.X(j), P.Y(vv), 2.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      P.vline(n, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      var rn = ratio(n);
      if (isFinite(rn) && rn <= 1.6) P.dot(n, rn, { color: api.C.ink, r: 5, halo: 'rgba(240,244,250,.15)' });

      P.legend([
        { c: '#9a8cf8', t: api.t('النسبة', 'the ratio') },
        { c: api.C.red, t: api.t('الحد الفاصل', 'the boundary'), v: '1' }
      ], { pos: 'tl' });

      var L = kind === 'geom' ? r : kind === 'fact' ? 0 : 1 / Math.E;
      mL.set(isFinite(rn) ? rn.toFixed(4) : '—');
      mS.set(S(n).toFixed(5));
      mV.set(L < 1 ? api.t('متقاربة', 'converges') : api.t('متباعدة', 'diverges'));
      mA.set(term(n).toExponential(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> النسبة تحدد السرعة. L < 1 تقارب، L > 1 تباعد، و L = 1 لا يحكم — وقتها نجرّب اختبارًا آخر.',
      '<b>Takeaway:</b> The ratio measures the speed. L < 1 converges, L > 1 diverges, and L = 1 decides nothing, so we try another test.'));
  }
});
