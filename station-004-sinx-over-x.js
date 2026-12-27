// ==========================================================================
// المحطة ٤ — sin x / x: نهاية تُحصَر بين دالتين
// الرسم يجمع sin x/x مع الحدّين cos x و1، فيظهر أن النسبة محصورة وتهبط إلى 1.
// ==========================================================================
LAB.define({
  id: 'sinx-over-x', num: 4, category: 'limits', icon: LAB.ICON.curve,
  title: { ar: 'sin x / x: نهاية محصورة', en: 'sin x / x: a squeezed limit' },
  subtitle: { ar: 'النهايات', en: 'Limits' },
  card: {
    ar: 'عند الصفر البسط والمقام بيصفروا مع بعض، فالقسمة غير معرّفة. لكن النسبة محصورة بين cos x و1، والحدّان بيقربوا من 1 — فالنسبة كمان بتبقى 1.',
    en: 'At zero both numerator and denominator vanish, so the quotient is undefined. But the ratio is trapped between cos x and 1, and both bounds go to 1, so the ratio does too.'
  },
  fact: {
    ar: 'الهندسة تعطي، لزاوية x بالراديان وصغيرة وموجبة: sin x < x < tan x، وبالقسمة على sin x نحصل على 1 < x/sin x < 1/cos x أي cos x < sin x/x < 1. كل الأطراف تقترب من 1 عند x → 0، فبنظرية الحصر النهاية 1. هذه النهاية هي أساس مشتقة sin x = cos x، لأن خارج الفرق يعتمد عليها مباشرة.',
    en: 'Geometry gives, for a small positive angle x in radians: sin x < x < tan x, so dividing by sin x gives 1 < x/sin x < 1/cos x, that is cos x < sin x/x < 1. Every side approaches 1 as x → 0, so by the squeeze theorem the limit is 1. This limit is the reason the derivative of sin x is cos x; the difference quotient depends on it directly.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خد x = 0.1 ثم 0.01. النسبة 0.99833 ثم 0.99998، والحدّان cos x و1 بيضيّقوا عليها من الجهتين.',
    en: '<b>Try this:</b> set x = 0.1 then 0.01. The ratio reads 0.99833 then 0.99998, and the two bounds cos x and 1 close in from both sides.'
  },
  source: { label: 'Squeeze theorem — sin x / x', url: 'https://en.wikipedia.org/wiki/Squeeze_theorem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52, onDraw: function () { draw(); } });
    var x = 0.6;

    // الدالة على الصفر: نُعيد 1 صراحة لأن 0/0 تعطي NaN ونحن نعرف النهاية.
    function f(v) { return Math.abs(v) < 1e-9 ? 1 : Math.sin(v) / v; }

    var mX = api.metric({ label: { ar: 'الزاوية x', en: 'angle x' }, unit: { ar: 'راديان', en: 'rad' } });
    var mR = api.metric({ label: { ar: 'sin x / x', en: 'sin x / x' } });
    var mB = api.metric({ label: { ar: 'الفرق عن 1', en: 'gap to 1' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الزاوية x', en: 'Angle x' },
      min: -1, max: 1, step: 0.001, value: x,
      format: function (v) { return v.toFixed(3); },
      oninput: function (v) { x = Math.abs(v) < 1e-6 ? 1e-6 : v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -3.3, xhi: 3.3, ylo: -0.35, yhi: 1.35, pad: { l: 40, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      // الحدّان: y = 1 و y = cos x (متقطّعان)، والنسبة بينهما.
      P.hline(1, { color: 'rgba(239,100,114,.7)', dash: [5, 4], width: 1.3 });
      P.curve(function (v) { return Math.cos(v); }, { color: 'rgba(91,217,122,.85)', dash: [4, 4], width: 1.4 });
      P.curve(f, { from: -3.3, to: 3.3, color: api.C.teal, width: 2.6 });
      P.text('y = 1', P.gx1 - 4, P.Y(1) - 6, { align: 'right', color: api.C.red });
      P.text('y = cos x', P.gx0 + 6, P.Y(Math.cos(-3.3)) - 4, { color: api.C.green });

      var yv = f(x);
      P.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.dot(x, yv, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      // دليل الحصر: سهم رأسي بين الحدّين عند نفس x.
      P.line(x, Math.cos(x), x, 1, { color: 'rgba(154,140,248,.75)', width: 1.4 });
      P.text(api.t('محصورة هنا', 'squeezed here'), P.X(x) + 8, P.Y((Math.cos(x) + 1) / 2), { color: api.C.violet });

      // الثقب عند الصفر: النسبة غير معرّفة هناك.
      P.ctx.save();
      P.ctx.fillStyle = '#050a14';
      P.ctx.beginPath(); P.ctx.arc(P.X(0), P.Y(1), 4.5, 0, Math.PI * 2); P.ctx.fill();
      P.ctx.strokeStyle = api.C.teal; P.ctx.lineWidth = 1.8;
      P.ctx.beginPath(); P.ctx.arc(P.X(0), P.Y(1), 4.5, 0, Math.PI * 2); P.ctx.stroke();
      P.ctx.restore();

      mX.set(x.toFixed(3));
      mR.set(yv.toFixed(6));
      mB.set(Math.abs(1 - yv).toExponential(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> النسبة محصورة بين cos x و1، والحدّان يقتربان من 1، فالنهاية 1 — وهي النهاية التي تُبنى عليها مشتقة الجيب.',
      '<b>Takeaway:</b> The ratio is trapped between cos x and 1, both bounds approach 1, so the limit is 1. The derivative of sine is built on it.'));
  }
});
