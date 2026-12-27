// ==========================================================================
// المحطة ٨١ — متسلسلة القوى ونصف قطر التقارب
// Σ xⁿ/n تتقارب لـ |x| < 1 (إلى −ln(1 − x)) وتتباعد لـ |x| > 1.
// عند x = −1 تتقارب (متسلسلة متبادلة)، وعند x = 1 تتباعد (توافقية).
// ==========================================================================
LAB.define({
  id: 'power-series', num: 81, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'متسلسلة القوى: نصف قطر التقارب', en: 'Power series: the radius of convergence' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'متسلسلة القوى بتتقارب في فترة حول المركز وبتتباعد خارجها. نصف قطر الفترة هو أهم رقم فيها.',
    en: 'A power series converges on an interval around its centre and diverges outside it. The radius of that interval is the number that matters.'
  },
  fact: {
    ar: 'لمتسلسلة القوى Σ xⁿ/n نصف قطر تقارب R = 1: تتقارب عندما |x| < 1 إلى −ln(1 − x)، وتتباعد عندما |x| > 1. الطرفان يحتاجان فحصًا منفصلًا: عند x = 1 نحصل على المتسلسلة التوافقية Σ1/n التي تتباعد، وعند x = −1 على المتسلسلة المتبادلة التي تتقارب إلى ln 2. إذن فترة التقارب هي [−1, 1). هذا هو النمط العام: نصف القطر يأتي من اختبار النسبة، والطرفان يُفحصان يدويًا.',
    en: 'The power series Σ xⁿ/n has radius of convergence R = 1: it converges for |x| < 1 to −ln(1 − x) and diverges for |x| > 1. The endpoints need separate work: at x = 1 we get the harmonic series Σ1/n, which diverges, and at x = −1 the alternating series, which converges to ln 2. So the interval of convergence is [−1, 1). That is the general pattern: the ratio test gives the radius, and the endpoints are checked by hand.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قرّب x من 1 من الداخل: المجاميع الجزئية بتطلع لفوق ببطء شديد. جرّب x = 1.2: بتطلع بلا توقف.',
    en: '<b>Try this:</b> push x toward 1 from inside and the partial sums climb very slowly. Try x = 1.2 and they climb without stopping.'
  },
  source: { label: 'Radius of convergence', url: 'https://en.wikipedia.org/wiki/Radius_of_convergence' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var x = 0.7, N = 40;
    function S(nn) {
      var s = 0;
      for (var i = 1; i <= nn; i++) s += Math.pow(x, i) / i;
      return s;
    }

    var mS = api.metric({ label: { ar: 'المجموع الجزئي', en: 'partial sum' } });
    var mL = api.metric({ label: { ar: 'النهاية −ln(1 − x)', en: 'the limit −ln(1 − x)' } });
    var mV = api.metric({ label: { ar: 'الحالة', en: 'verdict' } });
    var mR = api.metric({ label: { ar: 'نصف القطر R', en: 'radius R' } });

    api.ui.slider(api.panel, {
      label: { ar: 'قيمة x', en: 'value x' },
      min: -1.5, max: 1.5, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var lim = x < 1 ? -Math.log(1 - x) : NaN;
      var conv = Math.abs(x) < 1;
      var ymax = conv ? Math.max(lim * 1.15, 1.2) : 8;
      var P = api.plot({ xlo: 0, xhi: N + 2, ylo: -0.05, yhi: ymax, pad: { l: 46, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'n', ylab: 'Sₙ', yfmt: function (v) { return v.toFixed(1); } });

      if (conv && isFinite(lim)) {
        P.hline(lim, { color: 'rgba(239,100,114,.8)', width: 1.5, dash: [6, 4] });
        P.text(lim.toFixed(3), P.gx1 - 8, P.Y(lim) - 6, { align: 'right', dir: 'ltr', color: api.C.red });
      }

      ctx.save();
      ctx.strokeStyle = conv ? 'rgba(55,214,194,.6)' : 'rgba(239,100,114,.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (var i = 1; i <= N; i++) {
        var y = Math.min(S(i), ymax);
        if (i === 1) ctx.moveTo(P.X(i), P.Y(y)); else ctx.lineTo(P.X(i), P.Y(y));
      }
      ctx.stroke();
      ctx.fillStyle = conv ? 'rgba(55,214,194,.9)' : 'rgba(239,100,114,.9)';
      for (var j = 1; j <= N; j++) {
        ctx.beginPath(); ctx.arc(P.X(j), P.Y(Math.min(S(j), ymax)), 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      P.legend([
        { c: conv ? api.C.teal : api.C.red, t: conv ? api.t('مجاميع جزئية', 'partial sums') : api.t('تتباعد', 'diverging') },
        { c: api.C.red, t: api.t('النهاية', 'the limit'), v: conv ? lim.toFixed(3) : '—' }
      ], { pos: 'tl' });

      mS.set(S(N).toFixed(5));
      mL.set(conv ? lim.toFixed(5) : '∞');
      mV.set(conv ? api.t('متقاربة', 'converges') : api.t('متباعدة', 'diverges'));
      mR.set('1');
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> نصف القطر من اختبار النسبة، والطرفان يُفحصان يدويًا. هنا الفترة [−1, 1).',
      '<b>Takeaway:</b> The ratio test gives the radius; the endpoints are checked by hand. Here the interval is [−1, 1).'));
  }
});
