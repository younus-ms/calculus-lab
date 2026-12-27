// ==========================================================================
// المحطة ٧٤ — طول القوس: مجموع أوتار صغيرة
// f(x) = x² على [0, b]. الطول = ∫ √(1 + f′²) dx، ومجموع الأوتار يقترب منه.
// ==========================================================================
LAB.define({
  id: 'arclength', num: 74, category: 'integral', icon: LAB.ICON.curve,
  title: { ar: 'طول القوس: قياس المنحنى نفسه', en: 'Arc length: measuring the curve itself' },
  subtitle: { ar: 'تطبيقات التكامل', en: 'Applications of integration' },
  card: {
    ar: 'طول القوس بيتقسم لأوتار صغيرة، وكل وتر طوله √(dx² + dy²). التكامل بيجمعهم: ∫ √(1 + f′²) dx.',
    en: 'A curve is chopped into tiny chords, each of length √(dx² + dy²). The integral adds them: ∫ √(1 + f′²) dx.'
  },
  fact: {
    ar: 'الوتر بين نقطتين متجاورتين على المنحنى طوله √(Δx² + Δy²) = Δx·√(1 + (Δy/Δx)²). بأخذ النهاية عندما Δx → 0 يصبح الطول ∫ₐᵇ √(1 + f′(x)²) dx. هنا f(x) = x² و f′(x) = 2x، فالتكامل ∫₀^b √(1 + 4x²) dx وله صيغة مغلقة: (b/2)√(1 + 4b²) + (1/4)·asinh(2b). لاحظ أن الطول دائمًا أكبر من الإزاحة الأفقية b، ويساويها فقط لو كان المنحنى أفقيًا.',
    en: 'The chord between two nearby points on a curve has length √(Δx² + Δy²) = Δx·√(1 + (Δy/Δx)²). In the limit Δx → 0 the length becomes ∫ₐᵇ √(1 + f′(x)²) dx. Here f(x) = x² and f′(x) = 2x, so the integral is ∫₀^b √(1 + 4x²) dx with the closed form (b/2)√(1 + 4b²) + (1/4)·asinh(2b). The length is always at least the horizontal run b, with equality only for a flat curve.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر b: الطول بيكبر أسرع من الإزاحة الأفقية لأن المنحنى بيستوي. زوّد عدد الأوتار: المجموع بيلحق بالتكامل.',
    en: '<b>Try this:</b> raise b: the length grows faster than the horizontal run as the curve steepens. Add chords and the sum catches the integral.'
  },
  source: { label: 'Arc length', url: 'https://en.wikipedia.org/wiki/Arc_length' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var b = 1.6, n = 6;
    function f(x) { return x * x; }
    function exact(bb) { return (bb / 2) * Math.sqrt(1 + 4 * bb * bb) + 0.25 * Math.asinh(2 * bb); }

    var mL = api.metric({ label: { ar: 'الطول الدقيق', en: 'exact length' } });
    var mS = api.metric({ label: { ar: 'مجموع الأوتار', en: 'sum of chords' } });
    var mE = api.metric({ label: { ar: 'الفرق', en: 'difference' } });
    var mI = api.metric({ label: { ar: 'الإزاحة الأفقية', en: 'horizontal run' } });

    api.ui.slider(api.panel, {
      label: { ar: 'النهاية b', en: 'end point b' },
      min: 0.2, max: 2.6, step: 0.05, value: b,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { b = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الأوتار n', en: 'number of chords n' },
      min: 1, max: 40, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.1, xhi: 2.75, ylo: -0.3, yhi: 7.2, pad: { l: 42, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(f, { from: 0, to: 2.6, color: 'rgba(55,214,194,.45)', width: 1.6, samples: 260 });

      // الأوتار على [0, b]
      var h = b / n, sum = 0, i;
      ctx.save();
      ctx.beginPath();
      for (i = 0; i < n; i++) {
        var x0 = i * h, x1 = x0 + h;
        var y0 = f(x0), y1 = f(x1);
        sum += Math.hypot(h, y1 - y0);
        if (i === 0) ctx.moveTo(P.X(x0), P.Y(y0)); else ctx.lineTo(P.X(x0), P.Y(y0));
        ctx.lineTo(P.X(x1), P.Y(y1));
      }
      ctx.strokeStyle = api.C.amber; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      for (i = 0; i <= n; i++) P.dot(i * h, f(i * h), { color: api.C.amber, r: 2.4 });

      var ex = exact(b);
      P.vline(b, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.legend([
        { c: api.C.amber, t: api.t('الأوتار', 'the chords'), v: sum.toFixed(4) },
        { c: api.C.teal, t: api.t('المنحنى', 'the curve'), v: ex.toFixed(4) }
      ], { pos: 'tl' });

      mL.set(ex.toFixed(4));
      mS.set(sum.toFixed(4));
      mE.set((ex - sum).toFixed(5));
      mI.set(b.toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الطول = تكامل √(1 + f′²). كل ما المنحنى يزيد ميلًا، الطول بيزيد أسرع من الإزاحة الأفقية.',
      '<b>Takeaway:</b> Length is the integral of √(1 + f′²). The steeper the curve, the faster the length outruns the horizontal run.'));
  }
});
