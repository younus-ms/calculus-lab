// ==========================================================================
// المحطة ٦٢ — المجموع كحدّ: من المستطيلات إلى التكامل
// f(x) = x² على [0, 1] بالمجموع الأيمن. الخطأ ≈ 1/(2n)، أي أنه يتناقص
// كخط مستقيم ميله −1 على مقياس لوغاريتمي — وهذا هو معنى النهاية.
// ==========================================================================
LAB.define({
  id: 'riemann-limit', num: 62, category: 'integral', icon: LAB.ICON.sigma,
  title: { ar: 'المجموع كحدّ: من المستطيلات إلى التكامل', en: 'The sum as a limit: rectangles become the integral' },
  subtitle: { ar: 'التكامل', en: 'Integration' },
  card: {
    ar: 'شوف الخطأ بينزل إزاي مع زيادة n: على مقياس لوغاريتمي بيتناقص في خط مستقيم، وده معناه أن المجموع بيتقارب للنهاية.',
    en: 'Watch the error fall as n rises: on a log scale it drops along a straight line, which is what convergence looks like.'
  },
  fact: {
    ar: 'بالنسبة لـ f(x) = x² على [0, 1] يكون المجموع الأيمن (1/n³)(1² + 2² + … + n²) = 1/3 + 1/(2n) + 1/(6n²)، فالقيمة الدقيقة 1/3. إذن الخطأ ≈ 1/(2n): كل مضاعفة لـ n تنصّف الخطأ. على مقياس لوغاريتمي للطرفين (log n مقابل log الخطأ) يصبح الخطأ خطًّا مستقيمًا ميله −1، وهذا دليل عملي على أن المجموع يتقارب إلى التكامل بمعدل الرتبة الأولى.',
    en: 'For f(x) = x² on [0, 1] the right sum is (1/n³)(1² + 2² + … + n²) = 1/3 + 1/(2n) + 1/(6n²), against the exact value 1/3. So the error is about 1/(2n): doubling n halves it. On a log-log plot (log n against log error) the error becomes a straight line of slope −1, which is practical evidence that the sum converges to the integral at first order.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضاعف n من 10 لـ 20 لـ 40: الخطأ بيتنصّف كل مرة. النقطة الحمراء بتفضل ماشية على نفس الخط المستقيم.',
    en: '<b>Try this:</b> double n from 10 to 20 to 40: the error halves each time. The red dot keeps sliding along the same straight line.'
  },
  source: { label: 'Limit of a Riemann sum', url: 'https://en.wikipedia.org/wiki/Riemann_sum#Riemann_integral' },

  init: function (api) {
    var st = api.stage({ ratio: 0.86, onDraw: function () { draw(); } });
    var n = 8, EX = 1 / 3;
    function f(x) { return x * x; }
    function rightSum(nn) {
      var s = 0;
      for (var i = 1; i <= nn; i++) { var x = i / nn; s += f(x); }
      return s / nn;
    }

    var mS = api.metric({ label: { ar: 'المجموع الأيمن', en: 'right sum' } });
    var mE = api.metric({ label: { ar: 'الخطأ', en: 'error' } });
    var mR = api.metric({ label: { ar: 'الخطأ × n', en: 'error × n' } });

    api.ui.slider(api.panel, {
      label: { ar: 'عدد المستطيلات n', en: 'number of rectangles n' },
      min: 2, max: 400, step: 2, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, topH = H * 0.52;
      var sum = rightSum(n), err = Math.abs(sum - EX);

      // أعلى: المستطيلات (نرسم 64 كحد أقصى حتى تبقى واضحة)
      var P1 = api.plot({ xlo: -0.02, xhi: 1.06, ylo: -0.08, yhi: 1.12, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 44, r: 16, t: 12, b: 24 } });
      P1.frame({ ylab: 'y' });
      var show = Math.min(n, 64), hh = 1 / n, i;
      for (i = 0; i < n; i++) {
        var x0 = i * hh, x1 = x0 + hh, yv = f(x1);
        if (i < show) P1.rect(x0, x1, 0, yv, { fill: 'rgba(74,168,224,.22)', stroke: 'rgba(74,168,224,.55)' });
      }
      P1.curve(f, { from: 0, to: 1, color: api.C.amber, width: 2.2 });
      P1.text(api.t('المجموع الأيمن على [0, 1]', 'right sum on [0, 1]'), P1.gx0 + 8, P1.gy0 - 8, { align: 'left' });

      // أسفل: الخطأ على مقياس لوغاريتمي مزدوج
      var P2 = api.plot({ xlo: 0.2, xhi: 2.7, ylo: -3.7, yhi: -0.1, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 48, r: 16, t: 14, b: 26 } });
      P2.frame({
        xlab: 'log n', ylab: 'log |error|',
        xfmt: function (v) { return v.toFixed(1); },
        yfmt: function (v) { return v.toFixed(1); }
      });
      // النقاط المحسوبة
      var pts = [];
      for (var k = 2; k <= 400; k += 2) {
        var e = Math.abs(rightSum(k) - EX);
        if (e > 0) pts.push([Math.log10(k), Math.log10(e)]);
      }
      var ctx = P2.ctx;
      ctx.save();
      ctx.fillStyle = 'rgba(55,214,194,.75)';
      pts.forEach(function (p) {
        ctx.beginPath(); ctx.arc(P2.X(p[0]), P2.Y(p[1]), 1.7, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
      // خط المرجع ميل −1 المار بالنقطة الحالية
      var lx = Math.log10(n), ly = Math.log10(err);
      if (isFinite(lx) && isFinite(ly)) {
        P2.line(lx - 0.6, ly + 0.6, lx + 0.9, ly - 0.9, { color: 'rgba(247,178,63,.55)', width: 1.3, dash: [5, 4] });
        P2.dot(lx, ly, { color: api.C.red, r: 5, halo: 'rgba(239,100,114,.20)' });
      }
      P2.legend([
        { c: api.C.teal, t: api.t('الخطأ المقاس', 'measured error') },
        { c: api.C.amber, t: api.t('ميل −1', 'slope −1') }
      ], { pos: 'tr' });

      mS.set(sum.toFixed(5));
      mE.set(err.toFixed(5));
      mR.set((err * n).toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الخطأ بيتناقص مع n، وعلى مقياس لوغاريتمي بيبقى خطًّا مستقيمًا — ده شكل التقارب، وهو اللي بنسميه نهاية المجموع.',
      '<b>Takeaway:</b> The error shrinks with n and stays a straight line on a log plot: that is what convergence looks like, and it is what we mean by the limit of the sum.'));
  }
});
