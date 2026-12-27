// ==========================================================================
// المحطة ٥٥ — المشتقات الجزئية: خريطة سطح
// f(x, y) = x² + y²/2: الخريطة ملوّنة بقيمة f، والنقطتان تعطيان الميل في كل اتجاه.
// ==========================================================================
LAB.define({
  id: 'partials-surface', num: 55, category: 'multivar', icon: LAB.ICON.surface,
  title: { ar: 'المشتقات الجزئية: خريطة سطح', en: 'Partial derivatives: a map of a surface' },
  subtitle: { ar: 'التفاضل متعدد المتغيرات', en: 'Multivariable' },
  card: {
    ar: 'لما يكون عندك متغيرين، الميل بيبقى مش رقم واحد: ميل في اتجاه x وميل في اتجاه y. الرسم بيلوّن ارتفاع السطح وبيوضح الاتجاهين.',
    en: 'With two variables the slope is not one number: there is a slope along x and a slope along y. The drawing colours the height of the surface and shows both directions.'
  },
  fact: {
    ar: 'المشتقة الجزئية بالنسبة لـ x هي معدل تغيّر f عندما يتحرك x وحدها و y ثابتة: ∂f/∂x = 2x هنا. وبالنسبة لـ y: ∂f/∂y = y. أي أن السطح f = x² + y²/2 هو قطع مكافئ بيضاوي، والخطوط الكنتورية دوائر بيضاوية الشكل. المشتقة الجزئية لا تعطي «الميل الحقيقي» في اتجاه عشوائي — هذا يحتاج المشتقة الاتجاهية والتدرّج، وهما في المحطتين القادمتين.',
    en: 'The partial derivative with respect to x is the rate of change of f as x moves alone with y held fixed: here ∂f/∂x = 2x. With respect to y it is ∂f/∂y = y. The surface f = x² + y²/2 is an elliptic paraboloid and its contours are ellipses. A partial derivative does not give the “true slope” in an arbitrary direction; that needs the directional derivative and the gradient, which the next stations cover.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك النقطة على محور x: الميل في اتجاه x بيزيد، وميل y بيفضل زي ما هو. السطح مش متماثل في الاتجاهين.',
    en: '<b>Try this:</b> slide the point along x: the x-slope grows while the y-slope stays put. The surface is not symmetric between the two directions.'
  },
  source: { label: 'Partial derivative', url: 'https://en.wikipedia.org/wiki/Partial_derivative' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var px = 1.2, py = 1.0;
    function f(v, w) { return v * v + w * w / 2; }
    function fx(v) { return 2 * v; }
    function fy(w) { return w; }

    var mF = api.metric({ label: { ar: 'ارتفاع f', en: 'height f' } });
    var mX = api.metric({ label: { ar: '∂f/∂x', en: '∂f/∂x' } });
    var mY = api.metric({ label: { ar: '∂f/∂y', en: '∂f/∂y' } });
    var mG = api.metric({ label: { ar: 'طول التدرّج', en: 'gradient length' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الإحداثي x', en: 'coordinate x' },
      min: -2.4, max: 2.4, step: 0.02, value: px,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { px = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الإحداثي y', en: 'coordinate y' },
      min: -2.4, max: 2.4, step: 0.02, value: py,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { py = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -2.6, xhi: 2.6, ylo: -2.6, yhi: 2.6, pad: { l: 40, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'x', ylab: 'y' });
      // خريطة حرارية: كل خلية تُلوَّن بارتفاع f عند مركزها (محسوب لحظيًا).
      var cells = 34, maxF = f(2.6, 2.6);
      for (var i = 0; i < cells; i++) {
        for (var j = 0; j < cells; j++) {
          var x0 = -2.6 + 5.2 * i / cells, x1 = -2.6 + 5.2 * (i + 1) / cells;
          var y0 = -2.6 + 5.2 * j / cells, y1 = -2.6 + 5.2 * (j + 1) / cells;
          var t = Math.min(1, f((x0 + x1) / 2, (y0 + y1) / 2) / maxF);
          // تدرّج لوني: أزرق داكن (منخفض) ← تركواز ← كهرماني (مرتفع)
          // تدرّج: أزرق داكن (منخفض) ← تركواز ← كهرماني (مرتفع)، بشفافية متزايدة مع الارتفاع.
          var r = Math.round(8 + 228 * Math.pow(t, 1.5));
          var g = Math.round(30 + 150 * Math.pow(t, 0.8));
          var b = Math.round(70 + 80 * (1 - t));
          ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.16 + 0.55 * t) + ')';
          ctx.fillRect(P.X(x0), P.Y(y1), Math.abs(P.X(x1) - P.X(x0)) + 1, Math.abs(P.Y(y0) - P.Y(y1)) + 1);
        }
      }
      // خطوط كنتورية عند قيم مختارة (تُحسب نقاطها من الدالة نفسها).
      [0.5, 1.5, 3, 5].forEach(function (level) {
        var pts = [];
        for (var a = 0; a <= 360; a += 4) {
          var th = a * Math.PI / 180;
          // حل f = level في الاتجاه: x = r cosθ، y = r sinθ ⟹ r² (cos² + sin²/2) = level
          var k = Math.cos(th) * Math.cos(th) + Math.sin(th) * Math.sin(th) / 2;
          var rr = Math.sqrt(level / k);
          if (rr < 2.6) pts.push([rr * Math.cos(th), rr * Math.sin(th)]);
        }
        if (pts.length > 4) {
          ctx.save(); ctx.beginPath(); ctx.strokeStyle = 'rgba(234,241,250,.35)'; ctx.lineWidth = 1;
          pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(P.X(p[0]), P.Y(p[1])); else ctx.lineTo(P.X(p[0]), P.Y(p[1])); });
          ctx.closePath(); ctx.stroke(); ctx.restore();
        }
      });
      // النقطة وخطّا الاتجاه
      P.line(px - 0.9, py, px + 0.9, py, { color: 'rgba(247,178,63,.85)', width: 1.6, dash: [5, 4] });
      P.line(px, py - 0.9, px, py + 0.9, { color: 'rgba(154,140,248,.85)', width: 1.6, dash: [5, 4] });
      P.dot(px, py, { color: api.C.ink, r: 5.2 });
      // التدرّج: سهم في اتجاه أقصى صعود
      var gx = fx(px), gy = fy(py), gl = Math.hypot(gx, gy) || 1;
      var scale = 0.9 / Math.max(1, gl) * 1.6;
      P.arrow(px, py, px + gx * scale, py + gy * scale, { color: api.C.red, width: 2.2 });
      P.legend([
        { c: api.C.amber, t: api.t('اتجاه x', 'x direction'), v: gx.toFixed(2) },
        { c: api.C.violet, t: api.t('اتجاه y', 'y direction'), v: gy.toFixed(2) },
        { c: api.C.red, t: api.t('التدرّج ∇f', 'gradient ∇f') }
      ]);

      mF.set(f(px, py).toFixed(3));
      mX.set(gx.toFixed(3));
      mY.set(gy.toFixed(3));
      mG.set(gl.toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المشتقة الجزئية تعزل اتجاهًا واحدًا: y ثابتة في ∂f/∂x والعكس. الاتجاهان معًا يكوّنان التدرّج، وهو اتجاه أقصى صعود.',
      '<b>Takeaway:</b> A partial derivative isolates one direction: y is held fixed in ∂f/∂x and vice versa. The two together form the gradient, the direction of steepest ascent.'));
  }
});
