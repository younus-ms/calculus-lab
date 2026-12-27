// ==========================================================================
// المحطة ١ — النهاية: الاقتراب من ثقب
// الدالة f(x) = (x²−1)/(x−1) غير معرّفة عند x = 1، ومع ذلك قيمها تقترب من 2.
// كل الأرقام هنا تُحسب من الصيغة نفسها في كل إطار؛ لا شيء محفوظ مسبقًا.
// ==========================================================================
LAB.define({
  id: 'limit-approach', num: 1, category: 'limits', icon: LAB.ICON.curve,
  title: { ar: 'النهاية: الاقتراب من ثقب', en: 'A limit: walking up to a hole' },
  subtitle: { ar: 'النهايات', en: 'Limits' },
  card: {
    ar: 'الدالة مش معرّفة عند x = 1، لكن قيمها حوالين النقطة بتبقى قريبة من 2. النهاية هي الرقم اللي القيم بتقرب منه، مش قيمة الدالة عنده.',
    en: 'The function has no value at x = 1, yet its values near that point stay close to 2. The limit is the number the values approach, not the value at the point.'
  },
  fact: {
    ar: 'نقول إن نهاية f عند a تساوي L إذا أمكن جعل f(x) قريبًا من L كما نشاء بجعل x قريبًا من a دون أن يساويه. هنا f(x) = (x²−1)/(x−1) = (x−1)(x+1)/(x−1) = x+1 لكل x ≠ 1، فالنهاية 2. وجود الثقب لا يغيّر النهاية؛ النهاية لا تسأل عن قيمة الدالة عند النقطة، بل عن سلوكها حولها.',
    en: 'We say the limit of f at a is L when f(x) can be made as close to L as we like by taking x close to a without equalling it. Here f(x) = (x²−1)/(x−1) = (x−1)(x+1)/(x−1) = x+1 for every x ≠ 1, so the limit is 2. The hole does not change the limit: a limit asks about behaviour near the point, not the value at it.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قرّب x من 1 من الناحيتين. القيمة f(x) بتفضل قريبة من 2، والمسافة |f(x) − 2| بتصغر — وده معنى النهاية بالضبط.',
    en: '<b>Try this:</b> move x toward 1 from either side. f(x) stays near 2 and the distance |f(x) − 2| shrinks. That is exactly what a limit means.'
  },
  source: { label: 'Limit of a function — (x²−1)/(x−1) at x = 1', url: 'https://en.wikipedia.org/wiki/Limit_of_a_function' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52, onDraw: function () { draw(); } });
    var x = 0.60;                       // موضع النقطة المتحركة
    var L = 2;                          // قيمة النهاية (x+1 عند x=1)

    // الدالة كما هي: قسمة على صفر عند x = 1 تعطي NaN، وهذا صحيح ومقصود.
    function f(v) { return (v * v - 1) / (v - 1); }

    var mX = api.metric({ label: { ar: 'الموضع x', en: 'Position x' } });
    var mF = api.metric({ label: { ar: 'قيمة f(x)', en: 'f(x)' } });
    var mD = api.metric({ label: { ar: 'البعد عن 2', en: 'distance to 2' } });

    api.ui.slider(api.panel, {
      label: { ar: 'حرّك x ناحية 1', en: 'Move x toward 1' },
      min: 0.5, max: 1.5, step: 0.001, value: x,
      format: function (v) { return v.toFixed(3); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.1, xhi: 2.3, ylo: 0, yhi: 3.4, pad: { l: 40, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      // المستقيم y = x+1: نفس الدالة بعد الاختصار، وهو ما يقترب منه الرسم.
      P.curve(function (v) { return v + 1; }, { color: 'rgba(55,214,194,.35)', width: 1.4, dash: [5, 5] });
      // الدالة الحقيقية: منحنى متصل إلا عند x = 1 (نقطتها مفقودة).
      P.curve(f, { from: -0.1, to: 2.3, color: api.C.teal, width: 2.4 });

      // الثقب: دائرة مفتوحة عند (1, 2) — هنا بالضبط لا توجد قيمة.
      var hx = P.X(1), hy = P.Y(L);
      P.ctx.save();
      P.ctx.fillStyle = '#050a14';
      P.ctx.beginPath(); P.ctx.arc(hx, hy, 5.5, 0, Math.PI * 2); P.ctx.fill();
      P.ctx.strokeStyle = api.C.red; P.ctx.lineWidth = 2;
      P.ctx.beginPath(); P.ctx.arc(hx, hy, 5.5, 0, Math.PI * 2); P.ctx.stroke();
      P.ctx.restore();
      P.text(api.t('ثقب', 'hole'), hx + 10, hy - 10, { color: api.C.red, align: 'left' });

      // النقطة المتحركة وخطوط المساعدة إلى المحورين.
      var yv = f(x);
      P.vline(x, { color: 'rgba(247,178,63,.35)', dash: [3, 3] });
      P.hline(yv, { color: 'rgba(247,178,63,.35)', dash: [3, 3], to: x });
      P.dot(x, yv, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });

      // جدول صغير: قيم من الناحيتين تدل على أن الاقتراب من 2 ليس صدفة.
      var rows = [[0.9, 1.1], [0.99, 1.01], [0.999, 1.001]];
      var bw = 184, bh = 78, tx = P.gx0 + 10, ty = P.gy1 + 8;
      P.box(tx, ty, bw, bh);
      P.text(api.t('من الشمال', 'from left'), tx + 8, ty + 14, { color: api.C.faint, font: '600 10px system-ui,sans-serif' });
      P.text(api.t('من اليمين', 'from right'), tx + 92, ty + 14, { color: api.C.faint, font: '600 10px system-ui,sans-serif' });
      for (var i = 0; i < rows.length; i++) {
        P.text(api.n(rows[i][0].toFixed(3) + ' → ' + f(rows[i][0]).toFixed(4)), tx + 8, ty + 32 + i * 14, { color: api.C.muted, font: '600 9.5px system-ui,sans-serif' });
        P.text(api.n(rows[i][1].toFixed(3) + ' → ' + f(rows[i][1]).toFixed(4)), tx + 92, ty + 32 + i * 14, { color: api.C.muted, font: '600 9.5px system-ui,sans-serif' });
      }

      mX.set(x.toFixed(3));
      mF.set(yv.toFixed(4));
      mD.set(Math.abs(yv - L).toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> النهاية 2 رغم أن f(1) غير معرّفة. النهاية تصف ما تقترب منه القيم، والدالة هنا هي x+1 بعد اختصار العامل (x−1).',
      '<b>Takeaway:</b> The limit is 2 even though f(1) is undefined. A limit describes what the values approach, and here the function is just x+1 once the factor (x−1) cancels.'));
  }
});
