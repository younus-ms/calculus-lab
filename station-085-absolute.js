// ==========================================================================
// المحطة ٨٥ — التقارب المطلق والشرطي
// Σ(−1)^{n+1}/n تتقارب (إلى ln 2) بينما Σ1/n تتباعد.
// إشارات الحدود هي التي أنقذت التقارب — ولهذا يسمى التقارب شرطيًا.
// ==========================================================================
LAB.define({
  id: 'absolute', num: 85, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'التقارب الشرطي: الإشارات هي الفرق', en: 'Conditional convergence: the signs make the difference' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'نفس الحدود بالضبط: بإشارات متبادلة بتتقارب، وبإشارات موجبة بتتباعد. الترتيب والإشارة مش تفصيلة.',
    en: 'The same terms exactly: alternating they converge, all positive they diverge. Signs and order are not a detail.'
  },
  fact: {
    ar: 'نقول عن متسلسلة إنها متقاربة تقاربًا مطلقًا إذا تقاربت متسلسلة القيم المطلقة. إذا تقاربت المتسلسلة وتباعدت متسلسلة القيم المطلقة فالتقارب شرطي. المتسلسلة التوافقية المتبادلة Σ(−1)^{n+1}/n هي المثال الكلاسيكي: تتقارب إلى ln 2، بينما Σ1/n تتباعد (تتراكم مثل ln n). السبب أن الحدود الموجبة والسالبة تتقارب في الإلغاء، فيبقى صافي صغير. ونتيجة ذلك أن إعادة ترتيب الحدود يمكن أن تغيّر المجموع إلى أي قيمة — خاصية غريبة لا تحدث في التقارب المطلق.',
    en: 'A series converges absolutely if the series of absolute values converges. If the series converges but the absolute-value series diverges, the convergence is conditional. The alternating harmonic series Σ(−1)^{n+1}/n is the classic case: it converges to ln 2 while Σ1/n diverges, piling up like ln n. Positive and negative terms cancel in a controlled way, leaving a small net. A consequence is that rearranging the terms can change the sum to any value at all, a strangeness that absolute convergence rules out.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر n: المنحنى العلوي بيستقر عند 0.693، والسفلي بيطلع بلا سقف. نفس الحدود، مصير مختلف.',
    en: '<b>Try this:</b> raise n: the upper curve settles at 0.693 while the lower climbs without a ceiling. Same terms, different fate.'
  },
  source: { label: 'Absolute convergence', url: 'https://en.wikipedia.org/wiki/Absolute_convergence' },

  init: function (api) {
    var st = api.stage({ ratio: 0.82, onDraw: function () { draw(); } });
    var n = 20, NMAX = 60, L = Math.log(2);
    function alt(k) { var s = 0; for (var i = 1; i <= k; i++) s += (i % 2 ? 1 : -1) / i; return s; }
    function harm(k) { var s = 0; for (var i = 1; i <= k; i++) s += 1 / i; return s; }

    var mA = api.metric({ label: { ar: 'المتبادلة Sₙ', en: 'alternating Sₙ' } });
    var mH = api.metric({ label: { ar: 'التوافقية Hₙ', en: 'harmonic Hₙ' } });
    var mV = api.metric({ label: { ar: 'نوع التقارب', en: 'kind of convergence' } });

    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحدود n', en: 'number of terms n' },
      min: 1, max: NMAX, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, topH = H * 0.50;
      var P1 = api.plot({ xlo: 0, xhi: NMAX + 2, ylo: 0.4, yhi: 1.1, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 44, r: 16, t: 14, b: 22 } });
      P1.frame({ ylab: 'Sₙ', yfmt: function (v) { return v.toFixed(2); } });
      P1.hline(L, { color: 'rgba(239,100,114,.8)', width: 1.4, dash: [6, 4] });
      var ctx = P1.ctx;
      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,.55)'; ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (var i = 1; i <= NMAX; i++) {
        if (i === 1) ctx.moveTo(P1.X(i), P1.Y(alt(i))); else ctx.lineTo(P1.X(i), P1.Y(alt(i)));
      }
      ctx.stroke();
      ctx.fillStyle = 'rgba(55,214,194,.9)';
      for (var j = 1; j <= NMAX; j++) { ctx.beginPath(); ctx.arc(P1.X(j), P1.Y(alt(j)), 2, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
      P1.vline(n, { color: 'rgba(147,166,192,.3)', dash: [3, 3] });
      P1.legend([
        { c: api.C.teal, t: api.t('المتبادلة', 'alternating') },
        { c: api.C.red, t: api.t('النهاية', 'the limit'), v: '0.69315' }
      ], { pos: 'tr' });

      var P2 = api.plot({ xlo: 0, xhi: NMAX + 2, ylo: 0, yhi: 5.2, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 44, r: 16, t: 12, b: 26 } });
      P2.frame({ xlab: 'n', ylab: 'Hₙ', yfmt: function (v) { return v.toFixed(1); } });
      var ctx2 = P2.ctx;
      ctx2.save();
      ctx2.strokeStyle = 'rgba(239,100,114,.75)'; ctx2.lineWidth = 1.8;
      ctx2.beginPath();
      for (var k = 1; k <= NMAX; k++) {
        var yh = Math.min(harm(k), 5.1);
        if (k === 1) ctx2.moveTo(P2.X(k), P2.Y(yh)); else ctx2.lineTo(P2.X(k), P2.Y(yh));
      }
      ctx2.stroke();
      ctx2.restore();
      P2.vline(n, { color: 'rgba(147,166,192,.3)', dash: [3, 3] });
      P2.text(api.t('بلا سقف: تتباعد', 'no ceiling: diverges'), P2.gx0 + 8, P2.gy0 - 8, { align: 'left', color: api.C.red });

      mA.set(alt(n).toFixed(6));
      mH.set(harm(n).toFixed(6));
      mV.set(api.t('شرطي', 'conditional'));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الإشارات المتبادلة تُنتج إلغاءً منضبطًا. تقارب المتسلسلة مع تباعد قيمها المطلقة = تقارب شرطي.',
      '<b>Takeaway:</b> Alternating signs create controlled cancellation. A series that converges while its absolute values diverge is conditionally convergent.'));
  }
});
