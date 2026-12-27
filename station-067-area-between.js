// ==========================================================================
// المحطة ٦٧ — المساحة بين منحنيين
// f(x) = x² و g(x) = 2 − x يتقاطعان عند x = −2 و x = 1.
// المساحة = ∫ (الأعلى − الأسفل) dx، والمقطع الرأسي يوضّح الفكرة.
// ==========================================================================
LAB.define({
  id: 'area-between', num: 67, category: 'integral', icon: LAB.ICON.area,
  title: { ar: 'المساحة بين منحنيين', en: 'Area between two curves' },
  subtitle: { ar: 'التكامل', en: 'Integration' },
  card: {
    ar: 'لما يكون عندك منحنيين، المساحة بينهم هي تكامل الفرق: (الأعلى − الأسفل) على طول الفترة.',
    en: 'With two curves, the area between them is the integral of the gap: top minus bottom across the interval.'
  },
  fact: {
    ar: 'إذا كان g(x) ≥ f(x) على [a, b] فإن المساحة بينهما = ∫ₐᵇ (g − f) dx. هذا ليس تعريفًا جديدًا، بل مساحة تحت منحنى مطبَّقة على دالة الفرق. هنا x² و 2 − x يتقاطعان عند حلّ x² = 2 − x أي x = 1 و x = −2، والمساحة = ∫₋₂¹ (2 − x − x²) dx = 9/2 = 4.5. المقطع الرأسي المتحرك يُظهر أن ارتفاع الشريط هو الفرق بين المنحنيين عند تلك النقطة.',
    en: 'If g(x) ≥ f(x) on [a, b] the area between them is ∫ₐᵇ (g − f) dx. That is not a new definition: it is area under a curve applied to the difference function. Here x² and 2 − x meet where x² = 2 − x, that is x = 1 and x = −2, and the area is ∫₋₂¹ (2 − x − x²) dx = 9/2 = 4.5. The moving vertical slice shows the strip height as the gap between the curves at that point.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك المقطع: عند نقطة التقاطع الارتفاع بيبقى صفر، وده اللي بيحدد حدود التكامل.',
    en: '<b>Try this:</b> move the slice: the height hits zero at an intersection, which is exactly what fixes the limits.'
  },
  source: { label: 'Area between curves', url: 'https://en.wikipedia.org/wiki/Integral#Area_between_curves' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var x0 = -0.6;
    var A = -2, B = 1, EX = 4.5;
    function f(x) { return x * x; }
    function g(x) { return 2 - x; }

    var mA = api.metric({ label: { ar: 'المساحة الكلية', en: 'total area' } });
    var mH = api.metric({ label: { ar: 'ارتفاع المقطع', en: 'slice height' } });
    var mX = api.metric({ label: { ar: 'موضع المقطع x', en: 'slice position x' } });

    api.ui.slider(api.panel, {
      label: { ar: 'موضع المقطع x', en: 'slice position x' },
      min: A, max: B, step: 0.02, value: x0,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x0 = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -2.5, xhi: 1.5, ylo: -0.8, yhi: 4.6, pad: { l: 42, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'x', ylab: 'y' });

      // المنطقة بين المنحنيين: نمشي على الأعلى ثم نرجع على الأسفل
      ctx.save();
      ctx.beginPath();
      var i, n = 200;
      for (i = 0; i <= n; i++) {
        var xv = A + (B - A) * i / n;
        var top = Math.max(f(xv), g(xv));
        if (i === 0) ctx.moveTo(P.X(xv), P.Y(top)); else ctx.lineTo(P.X(xv), P.Y(top));
      }
      for (i = n; i >= 0; i--) {
        var xv2 = A + (B - A) * i / n;
        ctx.lineTo(P.X(xv2), P.Y(Math.min(f(xv2), g(xv2))));
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(74,168,224,.22)';
      ctx.fill();
      ctx.restore();

      P.curve(f, { from: -2.5, to: 1.5, color: api.C.amber, width: 2.3 });
      P.curve(g, { from: -2.5, to: 1.5, color: api.C.teal, width: 2.3 });

      // المقطع الرأسي
      var yTop = Math.max(f(x0), g(x0)), yBot = Math.min(f(x0), g(x0));
      P.line(x0, yBot, x0, yTop, { color: api.C.red, width: 2.4 });
      P.dot(x0, yTop, { color: api.C.red, r: 3.6 });
      P.dot(x0, yBot, { color: api.C.red, r: 3.6 });
      P.label((yTop - yBot).toFixed(2), x0, (yTop + yBot) / 2, { dx: -6, dy: -6, color: api.C.red, dir: 'ltr', align: 'right' });

      // نقطتا التقاطع
      [[A, f(A)], [B, f(B)]].forEach(function (p) {
        P.dot(p[0], p[1], { color: api.C.ink, r: 4, halo: 'rgba(240,244,250,.14)' });
        P.label(p[0].toFixed(0), p[0], p[1], { dx: 0, dy: -10, color: api.C.muted, dir: 'ltr', align: 'center' });
      });

      P.legend([
        { c: api.C.amber, t: 'y = x²' },
        { c: api.C.teal, t: 'y = 2 − x' },
        { c: api.C.red, t: api.t('المقطع', 'the slice'), v: (yTop - yBot).toFixed(2) }
      ], { pos: 'tr' });

      mA.set(EX.toFixed(4));
      mH.set((yTop - yBot).toFixed(4));
      mX.set(x0.toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المساحة بين منحنيين = تكامل الفرق. نقط التقاطع بتحدد الحدود، والفرق بيحدد الارتفاع.',
      '<b>Takeaway:</b> Area between curves is the integral of the gap. Intersections set the limits; the gap sets the height.'));
  }
});
