// ==========================================================================
// المحطة ٨٠ — المتسلسلة المتبادلة: 1 − 1/2 + 1/3 − … = ln 2
// المجاميع الجزئية تتذبذب حول النهاية، وحدّ الخطأ هو الحد التالي نفسه.
// ==========================================================================
LAB.define({
  id: 'alternating', num: 80, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'المتسلسلة المتبادلة: تذبذب نحو النهاية', en: 'The alternating series: oscillating toward a limit' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'المتسلسلة التوافقية المتبادلة بتتقارب، لكن حدودها مش بتصغر بسرعة. كل مجموع جزئي بيقف على جانب مختلف من النهاية.',
    en: 'The alternating harmonic series converges, though its terms shrink slowly. Each partial sum lands on the opposite side of the limit.'
  },
  fact: {
    ar: 'المتسلسلة 1 − 1/2 + 1/3 − 1/4 + … تتقارب إلى ln 2 ≈ 0.693147، مع أن متسلسلة القيم المطلقة (التوافقية) تتباعد. هذا مثال على التقارب الشرطي: الترتيب مهم، وإعادة ترتيب الحدود يمكن أن تغيّر المجموع. اختبار المتسلسلات المتبادلة يقول: إذا كانت bₙ متناقصة ونهايتها صفر، فالمجموع يتقارب، والخطأ بعد n حدًّا لا يتجاوز bₙ₊₁. لهذا السبب التذبذب في الرسم يضيق ببطء، وكل مجموع جزئي محصور بين الحدين المجاورين.',
    en: 'The series 1 − 1/2 + 1/3 − 1/4 + … converges to ln 2 ≈ 0.693147, even though the series of absolute values (the harmonic series) diverges. That makes it conditionally convergent: order matters, and rearranging the terms can change the sum. The alternating series test says that if bₙ decreases to zero the sum converges, and the error after n terms is at most bₙ₊₁. That is why the oscillation in the plot narrows slowly, with every partial sum trapped between two neighbouring ones.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر n: الخطأ بيبقى أصغر من 1/(n+1) دائمًا. لاحظ أن الوصول لدقة 0.01 يحتاج حوالي 100 حدّ.',
    en: '<b>Try this:</b> raise n: the error stays below 1/(n+1) every time. Reaching 0.01 accuracy takes about 100 terms.'
  },
  source: { label: 'Alternating series test', url: 'https://en.wikipedia.org/wiki/Alternating_series_test' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var n = 5, NMAX = 60, L = Math.log(2);
    function S(nn) {
      var s = 0;
      for (var i = 1; i <= nn; i++) s += (i % 2 ? 1 : -1) / i;
      return s;
    }

    var mS = api.metric({ label: { ar: 'المجموع الجزئي Sₙ', en: 'partial sum Sₙ' } });
    var mL = api.metric({ label: { ar: 'النهاية ln 2', en: 'the limit ln 2' } });
    var mE = api.metric({ label: { ar: 'الخطأ', en: 'error' } });
    var mB = api.metric({ label: { ar: 'حدّ الخطأ 1/(n+1)', en: 'error bound 1/(n+1)' } });

    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحدود n', en: 'number of terms n' },
      min: 1, max: NMAX, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: 0, xhi: NMAX + 2, ylo: 0.45, yhi: 1.12, pad: { l: 46, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'n', ylab: 'Sₙ', yfmt: function (v) { return v.toFixed(2); } });
      P.hline(L, { color: 'rgba(239,100,114,.85)', width: 1.6, dash: [6, 4] });
      P.text('ln 2 = ' + L.toFixed(5), P.gx1 - 8, P.Y(L) - 6, { align: 'right', dir: 'ltr', color: api.C.red });

      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,.5)'; ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (var i = 1; i <= NMAX; i++) {
        var y = S(i);
        if (i === 1) ctx.moveTo(P.X(i), P.Y(y)); else ctx.lineTo(P.X(i), P.Y(y));
      }
      ctx.stroke();
      ctx.fillStyle = 'rgba(55,214,194,.9)';
      for (var j = 1; j <= NMAX; j++) {
        ctx.beginPath(); ctx.arc(P.X(j), P.Y(S(j)), 2.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      var band = 1 / (n + 1);
      ctx.save();
      ctx.fillStyle = 'rgba(154,140,248,.16)';
      ctx.fillRect(P.gx0, P.Y(L + band), P.gx1 - P.gx0, Math.abs(P.Y(L - band) - P.Y(L + band)));
      ctx.restore();
      P.hline(L + band, { color: 'rgba(154,140,248,.5)', width: 1, dash: [3, 3] });
      P.hline(L - band, { color: 'rgba(154,140,248,.5)', width: 1, dash: [3, 3] });

      P.vline(n, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.dot(n, S(n), { color: api.C.ink, r: 5, halo: 'rgba(240,244,250,.15)' });

      P.legend([
        { c: api.C.teal, t: api.t('المجاميع الجزئية', 'partial sums') },
        { c: '#9a8cf8', t: api.t('حدّ الخطأ', 'the error band') },
        { c: api.C.red, t: api.t('النهاية', 'the limit'), v: '0.69315' }
      ], { pos: 'tr' });

      mS.set(S(n).toFixed(6));
      mL.set(L.toFixed(6));
      mE.set(Math.abs(S(n) - L).toFixed(6));
      mB.set(band.toFixed(6));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التذبذب حول النهاية دليل على التقارب الشرطي. الخطأ محصور بالحد التالي، ولهذا نعرف متى نقف.',
      '<b>Takeaway:</b> Oscillation around the limit is the mark of conditional convergence. The error is capped by the next term, which is how we know when to stop.'));
  }
});
