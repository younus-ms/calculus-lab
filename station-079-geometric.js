// ==========================================================================
// المحطة ٧٩ — المتسلسلة الهندسية: مجموع لا نهائي بقيمة منتهية
// Σ rᵏ من k = 0 إلى ∞ = 1/(1 − r) عندما |r| < 1.
// ==========================================================================
LAB.define({
  id: 'geometric-series', num: 79, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'المتسلسلة الهندسية: مجموع لا نهائي بقيمة منتهية', en: 'The geometric series: an infinite sum with a finite value' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'لو كل حد أصغر من اللي قبله بنسبة ثابتة، مجموع الحدود كلها بيساوي رقمًا محددًا: 1/(1 − r).',
    en: 'When each term is a fixed fraction of the one before, the infinite total equals a single number: 1/(1 − r).'
  },
  fact: {
    ar: 'المجموع الجزئي للمتسلسلة الهندسية هو Sₙ = (1 − r^{n+1})/(1 − r). عندما |r| < 1 يكون r^{n+1} → 0، فالنهاية 1/(1 − r). هذا هو أصل الكسور العشرية المتكررة: 0.333… = 3/10 · 1/(1 − 1/10) = 1/3. وعندما |r| ≥ 1 لا توجد نهاية: الحدود لا تصغر، والمجموع الجزئي يكبر بلا حدّ. الرسم يُظهر المجاميع الجزئية كنقاط تقترب من الخط الأحمر، والمسافة المتبقية بعد n حدًّا هي r^{n+1}/(1 − r) بالضبط.',
    en: 'The partial sum of a geometric series is Sₙ = (1 − r^{n+1})/(1 − r). When |r| < 1 the power r^{n+1} → 0, so the limit is 1/(1 − r). This is where repeating decimals come from: 0.333… = 3/10 · 1/(1 − 1/10) = 1/3. When |r| ≥ 1 there is no limit: the terms do not shrink and the partial sums grow without bound. The plot shows the partial sums as points closing on the red line, and the remainder after n terms is exactly r^{n+1}/(1 − r).'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قرّب r من 1: النهاية بتكبر جدًا والتقارب بيبطأ. خلّي r سالبة: النقاط بتتنطّط حول الخط وتستقر عليه.',
    en: '<b>Try this:</b> push r toward 1 and the limit grows while convergence slows. Make r negative and the points bounce around the line before settling.'
  },
  source: { label: 'Geometric series', url: 'https://en.wikipedia.org/wiki/Geometric_series' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var r = 0.6, n = 5;
    function partial(nn) {
      var s = 0, p = 1;
      for (var i = 0; i <= nn; i++) { s += p; p *= r; }
      return s;
    }

    var mS = api.metric({ label: { ar: 'المجموع الجزئي Sₙ', en: 'partial sum Sₙ' } });
    var mL = api.metric({ label: { ar: 'النهاية', en: 'the limit' } });
    var mE = api.metric({ label: { ar: 'الباقي', en: 'remainder' } });

    api.ui.slider(api.panel, {
      label: { ar: 'النسبة r', en: 'ratio r' },
      min: -0.95, max: 0.95, step: 0.01, value: r,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { r = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحدود n', en: 'number of terms n' },
      min: 0, max: 30, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var lim = 1 / (1 - r);
      var ymax = Math.max(lim * 1.25, 2), ymin = Math.min(0, lim * 1.25 - 1.5);
      var P = api.plot({ xlo: -1, xhi: 32, ylo: ymin - 0.3, yhi: ymax, pad: { l: 46, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'n', ylab: 'Sₙ', yfmt: function (v) { return v.toFixed(1); } });
      P.hline(lim, { color: 'rgba(239,100,114,.85)', width: 1.6, dash: [6, 4] });
      P.text(lim.toFixed(4), P.gx1 - 8, P.Y(lim) - 6, { align: 'right', dir: 'ltr', color: api.C.red });

      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,.55)'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (var i = 0; i <= 30; i++) {
        var y = partial(i);
        if (i === 0) ctx.moveTo(P.X(i), P.Y(y)); else ctx.lineTo(P.X(i), P.Y(y));
      }
      ctx.stroke();
      ctx.fillStyle = 'rgba(55,214,194,.9)';
      for (var j = 0; j <= 30; j++) {
        ctx.beginPath(); ctx.arc(P.X(j), P.Y(partial(j)), 2.6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      P.vline(n, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.dot(n, partial(n), { color: api.C.ink, r: 5, halo: 'rgba(240,244,250,.15)' });

      P.legend([
        { c: api.C.teal, t: api.t('المجاميع الجزئية', 'partial sums') },
        { c: api.C.red, t: api.t('النهاية', 'the limit'), v: lim.toFixed(4) }
      ], { pos: 'tl' });

      mS.set(partial(n).toFixed(6));
      mL.set(lim.toFixed(6));
      mE.set((Math.pow(r, n + 1) / (1 - r)).toFixed(6));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> متسلسلة هندسية بنسبة |r| < 1 لها مجموع 1/(1 − r). الباقي بعد n حدًّا يذهب إلى الصفر مثل rⁿ.',
      '<b>Takeaway:</b> A geometric series with |r| < 1 sums to 1/(1 − r). The remainder after n terms vanishes like rⁿ.'));
  }
});
