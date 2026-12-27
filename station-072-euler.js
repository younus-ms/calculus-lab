// ==========================================================================
// المحطة ٧٢ — طريقة أويلر: حلّ عددي بخطوات مستقيمة
// y′ = y، y(0) = 1، والحل الدقيق e^t. أويلر يمشي بخطوة h: y ← y + h·y′.
// الخطأ من رتبة h، ولهذا تنصيف الخطوة ينصّف الخطأ تقريبًا.
// ==========================================================================
LAB.define({
  id: 'euler', num: 72, category: 'series', icon: LAB.ICON.grid,
  title: { ar: 'طريقة أويلر: حلّ بخطوات مستقيمة', en: 'Euler’s method: a solution in straight steps' },
  subtitle: { ar: 'المعادلات التفاضلية', en: 'Differential equations' },
  card: {
    ar: 'لو مش قادر تحل المعادلة بالتحليل، امشي بخطوة صغيرة في اتجاه الميل. أويلر بيعمل كده بالحرف، والخطأ بيصغر بصغر الخطوة.',
    en: 'When the equation has no tidy solution, step forward along the slope. Euler does exactly that, and the error shrinks with the step.'
  },
  fact: {
    ar: 'طريقة أويلر: من نقطة (tₙ, yₙ) نحسب الميل y′ = f(tₙ, yₙ)، ثم ننتقل إلى tₙ₊₁ = tₙ + h و yₙ₊₁ = yₙ + h·f(tₙ, yₙ). هذا هو خط المماس ممتدًّا خطوة واحدة. الخطأ الكلي من رتبة h: تنصيف الخطوة ينصّف الخطأ تقريبًا، ولهذا تظهر المضلّعات القريبة من الحل الدقيق أكثر فأكثر. هنا y′ = y و y(0) = 1، فالحل الدقيق y = e^t، وأويلر يقلّل تقديره لأن المماس يقع دائمًا تحت منحنى محدّب.',
    en: 'Euler’s method: from (tₙ, yₙ) compute the slope y′ = f(tₙ, yₙ), then move to tₙ₊₁ = tₙ + h and yₙ₊₁ = yₙ + h·f(tₙ, yₙ). That is the tangent line extended one step. The total error is order h, so halving the step roughly halves the error, which is why the polyline hugs the exact curve as h shrinks. Here y′ = y with y(0) = 1, so the exact solution is y = e^t, and Euler always underestimates because the tangent sits below a convex curve.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي h = 1: المضلّع بعيد جدًا. نصّف h مرتين وشوف الخطأ بينزل لحوالي الربع.',
    en: '<b>Try this:</b> set h = 1 and the polyline is far off. Halve h twice and the error drops to about a quarter.'
  },
  source: { label: 'Euler method', url: 'https://en.wikipedia.org/wiki/Euler_method' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var h = 0.5, T = 3;
    var mE = api.metric({ label: { ar: 'تقدير أويلر عند T', en: 'Euler estimate at T' } });
    var mX = api.metric({ label: { ar: 'القيمة الدقيقة', en: 'exact value' } });
    var mErr = api.metric({ label: { ar: 'الخطأ', en: 'error' } });
    var mN = api.metric({ label: { ar: 'عدد الخطوات', en: 'number of steps' } });

    api.ui.slider(api.panel, {
      label: { ar: 'طول الخطوة h', en: 'step size h' },
      min: 0.05, max: 1, step: 0.05, value: h,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { h = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.05, xhi: 3.2, ylo: -0.4, yhi: 21, pad: { l: 42, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 't', ylab: 'y' });
      P.curve(function (t) { return Math.exp(t); }, { from: 0, to: T, color: api.C.teal, width: 2.4, samples: 240 });

      // مضلّع أويلر
      var pts = [[0, 1]], tt = 0, yy = 1;
      var guard = 0;
      while (tt < T - 1e-9 && guard++ < 400) {
        var step = Math.min(h, T - tt);
        yy = yy + step * yy;
        tt = tt + step;
        pts.push([tt, yy]);
      }
      ctx.save();
      ctx.beginPath();
      pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(P.X(p[0]), P.Y(p[1])); else ctx.lineTo(P.X(p[0]), P.Y(p[1])); });
      ctx.strokeStyle = api.C.amber; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      pts.forEach(function (p) { P.dot(p[0], p[1], { color: api.C.amber, r: 2.8 }); });

      var est = yy, ex = Math.exp(T);
      P.legend([
        { c: api.C.teal, t: api.t('الحل الدقيق', 'exact solution'), v: ex.toFixed(3) },
        { c: api.C.amber, t: api.t('أويلر', 'Euler'), v: est.toFixed(3) }
      ], { pos: 'tl' });

      mE.set(est.toFixed(4));
      mX.set(ex.toFixed(4));
      mErr.set((ex - est).toFixed(4));
      mN.set(String(pts.length - 1));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> أويلر بيحوّل المعادلة التفاضلية إلى مشي بخطوات. الخطأ بيصغر مع h، بس ببطء من الرتبة الأولى.',
      '<b>Takeaway:</b> Euler turns a differential equation into a walk in straight steps. The error shrinks with h, but only at first order.'));
  }
});
