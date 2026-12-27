// ==========================================================================
// المحطة ٤٠ — من المشتقة إلى الدالة: قراءة f′ لإعادة بناء f
// f′(x) = x² − 1 معطاة؛ الدالة تُبنى بجمع المساحات (تكامل عددي) من نقطة بداية.
// ==========================================================================
LAB.define({
  id: 'from-derivative', num: 40, category: 'apps', icon: LAB.ICON.area,
  title: { ar: 'من المشتقة إلى الدالة', en: 'From the derivative back to the function' },
  subtitle: { ar: 'رسم المنحنيات', en: 'Curve sketching' },
  card: {
    ar: 'لو عندك المشتقة بس، تقدر تعيد بناء الدالة: كل مساحة تحت المشتقة بتتحول إلى ارتفاع في الدالة. الفرق الوحيد إن نقطة البداية حرة.',
    en: 'Given only the derivative you can rebuild the function: area under the derivative becomes height in the function. The only freedom is the starting point.'
  },
  fact: {
    ar: 'بما أن f(b) − f(a) هو المساحة تحت f′ بين a و b، فإن الدالة تُستعاد بجمع هذه المساحات. هنا f′(x) = x² − 1، فالدالة x³/3 − x + C. الرسم يبني الدالة عدديًا (طريقة شبه المنحرف) من f(0) = C، ويظهر أن f تنزل حيث f′ سالبة (بين −1 و 1) وتصعد حيث f′ موجبة. تغيير C يرفع المنحنى أو ينزله ولا يغيّر شكله — ولهذا تُكتب + C.',
    en: 'Since f(b) − f(a) is the area under f′ between a and b, the function is rebuilt by accumulating those areas. Here f′(x) = x² − 1, so the function is x³/3 − x + C. The drawing builds it numerically (trapezoid rule) from f(0) = C, and shows f falling where f′ is negative (between −1 and 1) and rising where it is positive. Changing C shifts the curve up or down without changing its shape, which is why we write + C.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك C: المنحنى بيطلع وينزل بنفس الشكل. حرّك x: كل ما تعدّي منطقة سالبة، الدالة تنزل.',
    en: '<b>Try this:</b> move C and the curve shifts without changing shape. Move x: each stretch where f′ is negative makes the function fall.'
  },
  source: { label: 'Antiderivative — accumulation of area', url: 'https://en.wikipedia.org/wiki/Antiderivative' },

  init: function (api) {
    var st = api.stage({ ratio: 0.64, onDraw: function () { draw(); } });
    var x = 1.4, C = 1;
    function d(v) { return v * v - 1; }
    // تكامل عددي بطريقة شبه المنحرف من 0 إلى x.
    function F(v) {
      var n = 400, a = Math.min(0, v), b = Math.max(0, v), h = (b - a) / n, s = 0;
      for (var i = 0; i < n; i++) {
        var t0 = a + i * h, t1 = t0 + h;
        s += (d(t0) + d(t1)) / 2 * h;
      }
      return C + (v < 0 ? -s : s);
    }

    var mC = api.metric({ label: { ar: 'الثابت C', en: 'constant C' } });
    var mX = api.metric({ label: { ar: 'قيمة x', en: 'x' } });
    var mF = api.metric({ label: { ar: 'f(x)', en: 'f(x)' } });
    var mD = api.metric({ label: { ar: 'f′(x)', en: 'f′(x)' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -2.2, max: 2.2, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الثابت C (نقطة البداية)', en: 'constant C (start)' },
      min: -2, max: 3, step: 0.05, value: C,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { C = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, topH = H * 0.42;
      // أعلى: المشتقة والمساحة حتى x
      var P1 = api.plot({ xlo: -2.2, xhi: 2.2, ylo: -2.4, yhi: 4, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 44, r: 16, t: 12, b: 22 } });
      P1.ctx.fillStyle = '#04070d'; P1.ctx.fillRect(0, 0, W, topH);
      P1.frame({ ylab: 'f′' });
      P1.area(d, Math.min(0, x), Math.max(0, x), { fill: 'rgba(247,178,63,.20)', stroke: 'rgba(247,178,63,.6)' });
      P1.curve(d, { color: api.C.amber, width: 2.2 });
      P1.vline(x, { color: 'rgba(247,178,63,.4)', dash: [3, 3] });
      P1.dot(x, d(x), { color: api.C.amber, r: 4.4 });

      // أسفل: الدالة المبنية
      var P2 = api.plot({ xlo: -2.2, xhi: 2.2, ylo: -4, yhi: 6, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 44, r: 16, t: 12, b: 24 } });
      P2.frame({ xlab: 'x', ylab: 'f' });
      P2.curve(F, { color: api.C.teal, width: 2.4, samples: 200 });
      P2.vline(x, { color: 'rgba(55,214,194,.35)', dash: [3, 3] });
      P2.dot(x, F(x), { color: api.C.teal, r: 5, halo: 'rgba(55,214,194,.18)' });

      mC.set(C.toFixed(2));
      mX.set(x.toFixed(2));
      mF.set(F(x).toFixed(3));
      mD.set(d(x).toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المشتقة تعطي شكل الدالة كاملًا إلا نقطة بداية واحدة: C. المساحة تحت f′ هي الفرق بين قيم f، وهذه أول خطوة نحو التكامل.',
      '<b>Takeaway:</b> The derivative fixes the shape completely except for one starting value, C. The area under f′ is the difference between f values, which is the first step toward integration.'));
  }
});
