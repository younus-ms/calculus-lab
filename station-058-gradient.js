// ==========================================================================
// المحطة ٥٨ — التدرّج: اتجاه أقصى صعود
// f = x² + 2y²: التدرّج (2x, 4y) عمودي على خط الكنتور ويرشد لأسرع صعود.
// ==========================================================================
LAB.define({
  id: 'gradient', num: 58, category: 'multivar', icon: LAB.ICON.surface,
  title: { ar: 'التدرّج: اتجاه أقصى صعود', en: 'The gradient: the steepest way up' },
  subtitle: { ar: 'التفاضل متعدد المتغيرات', en: 'Multivariable' },
  card: {
    ar: 'التدرّج سهم بيجمع المشتقتين الجزئيتين، وبيشاور على اتجاه أسرع صعود، وطوله بيقول مدى انحدار السطح في الاتجاه ده.',
    en: 'The gradient is an arrow that gathers both partials. It points the steepest way up, and its length says how steep that way is.'
  },
  fact: {
    ar: 'التدرّج ∇f = (∂f/∂x, ∂f/∂y). لـ f = x² + 2y² يكون ∇f = (2x, 4y). خاصيتان أساسيتان: (1) التدرّج عمودي على خط الكنتور المار بالنقطة، (2) يشير في اتجاه أقصى زيادة لـ f، وطوله هو معدل الزيادة القصوى. هذا هو سبب استخدامه في الانحدار التدريجي وكل خوارزميات التحسين: السير عكس التدرّج ينزل بأسرع ما يمكن.',
    en: 'The gradient is ∇f = (∂f/∂x, ∂f/∂y). For f = x² + 2y² it is (2x, 4y). Two key properties: it is perpendicular to the contour through the point, and it points in the direction of fastest increase of f, with length equal to that maximum rate. That is why it drives gradient descent and every optimisation algorithm: walking against the gradient descends as fast as possible.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك النقطة: السهم بيفضل عموديًا على القطع الناقص اللي بتمر بيه. عند المحور الصادي السهم بيشاور لفوق بقوة أكبر.',
    en: '<b>Try this:</b> move the point: the arrow stays perpendicular to the ellipse through it. On the y-axis it points up hardest.'
  },
  source: { label: 'Gradient — steepest ascent', url: 'https://en.wikipedia.org/wiki/Gradient' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var x = 1.1, y = 0.7;
    function f(v, w) { return v * v + 2 * w * w; }

    var mGx = api.metric({ label: { ar: '∂f/∂x', en: '∂f/∂x' } });
    var mGy = api.metric({ label: { ar: '∂f/∂y', en: '∂f/∂y' } });
    var mL = api.metric({ label: { ar: 'طول التدرّج', en: 'gradient length' } });
    var mA = api.metric({ label: { ar: 'اتجاه الصعود', en: 'ascent direction' }, unit: { ar: '°', en: '°' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الإحداثي x', en: 'coordinate x' },
      min: -2, max: 2, step: 0.02, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الإحداثي y', en: 'coordinate y' },
      min: -2, max: 2, step: 0.02, value: y,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { y = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -2.4, xhi: 2.4, ylo: -2.4, yhi: 2.4, pad: { l: 40, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      // خطوط كنتورية لـ x² + 2y² = level (قطع ناقص)
      [0.4, 1, 1.8, 2.8, 4].forEach(function (lv) {
        var pts = [];
        for (var a = 0; a <= 360; a += 3) {
          var th = a * Math.PI / 180;
          var k = Math.cos(th) * Math.cos(th) + 2 * Math.sin(th) * Math.sin(th);
          var rr = Math.sqrt(lv / k);
          if (rr <= 2.4) pts.push([rr * Math.cos(th), rr * Math.sin(th)]);
        }
        if (pts.length < 5) return;
        ctx.save(); ctx.beginPath();
        pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(P.X(p[0]), P.Y(p[1])); else ctx.lineTo(P.X(p[0]), P.Y(p[1])); });
        ctx.closePath(); ctx.strokeStyle = 'rgba(147,166,192,.32)'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      });
      P.frame({ xlab: 'x', ylab: 'y' });
      // الكنتور المار بالنقطة الحالية، مرسوم بخط أوضح.
      var lv = f(x, y);
      if (lv > 1e-6) {
        var pts2 = [];
        for (var a2 = 0; a2 <= 360; a2 += 2) {
          var th2 = a2 * Math.PI / 180;
          var k2 = Math.cos(th2) * Math.cos(th2) + 2 * Math.sin(th2) * Math.sin(th2);
          var r2 = Math.sqrt(lv / k2);
          if (r2 <= 2.4) pts2.push([r2 * Math.cos(th2), r2 * Math.sin(th2)]);
        }
        if (pts2.length > 5) {
          ctx.save(); ctx.beginPath();
          pts2.forEach(function (p, i) { if (i === 0) ctx.moveTo(P.X(p[0]), P.Y(p[1])); else ctx.lineTo(P.X(p[0]), P.Y(p[1])); });
          ctx.closePath(); ctx.strokeStyle = 'rgba(55,214,194,.85)'; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore();
        }
      }
      // التدرّج والمماس للكنتور (عموديان).
      var gx = 2 * x, gy = 4 * y, gl = Math.hypot(gx, gy) || 1;
      var s = 0.85 / Math.max(1, gl / 1.4);
      P.arrow(x, y, x + gx * s, y + gy * s, { color: api.C.red, width: 2.4 });
      P.line(x - gy * 0.35, y + gx * 0.35, x + gy * 0.35, y - gx * 0.35, { color: 'rgba(247,178,63,.85)', width: 1.5, dash: [5, 4] });
      P.dot(x, y, { color: api.C.ink, r: 5 });
      P.legend([
        { c: api.C.teal, t: api.t('خط الكنتور', 'the contour') },
        { c: api.C.red, t: '∇f', v: '(' + gx.toFixed(2) + ', ' + gy.toFixed(2) + ')' },
        { c: api.C.amber, t: api.t('المماس للكنتور', 'contour tangent') }
      ], { pos: 'bl' });

      mGx.set(gx.toFixed(3));
      mGy.set(gy.toFixed(3));
      mL.set(gl.toFixed(3));
      mA.set((Math.atan2(gy, gx) * 180 / Math.PI).toFixed(1));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التدرّج عمودي على الكنتور ويشير لأقصى صعود. طوله هو أقصى معدل زيادة، ولهذا يسير التحسين عكسه.',
      '<b>Takeaway:</b> The gradient is perpendicular to the contour and points to steepest ascent. Its length is the maximum rate of increase, which is why optimisation walks against it.'));
  }
});
