// ==========================================================================
// المحطة ٥٩ — المشتقة الاتجاهية: الميل في أي اتجاه
// f = x² + 2y²، u = (cos θ, sin θ): D_u f = ∇f · u = 2x cos θ + 4y sin θ.
// ==========================================================================
LAB.define({
  id: 'directional', num: 59, category: 'multivar', icon: LAB.ICON.surface,
  title: { ar: 'المشتقة الاتجاهية: الميل في أي اتجاه', en: 'The directional derivative: slope in any direction' },
  subtitle: { ar: 'التفاضل متعدد المتغيرات', en: 'Multivariable' },
  card: {
    ar: 'بدل اتجاهين ثابتين، تقدر تسأل: إيه الميل في اتجاه أي زاوية؟ الجواب حاصل ضرب نقطي بين التدرّج ومتجه الوحدة في الاتجاه ده.',
    en: 'Instead of two fixed directions, ask: what is the slope along any angle? The answer is the dot product of the gradient with the unit vector in that direction.'
  },
  fact: {
    ar: 'المشتقة الاتجاهية: D_u f = ∇f · u حيث u متجه وحدة. لـ f = x² + 2y² و u = (cos θ, sin θ): D_u f = 2x cos θ + 4y sin θ. القيمة العظمى عند θ = اتجاه التدرّج وتساوي |∇f|، والصغرى في الاتجاه المعاكس وتساوي −|∇f|، وفي الاتجاه العمودي على التدرّج تكون صفرًا (أنت تمشي على الكنتور بلا صعود ولا هبوط). الرسم يعرض القيمة كدالة في الزاوية، فتبدو كموجة جيبية حول الصفر.',
    en: 'The directional derivative is D_u f = ∇f · u for a unit vector u. For f = x² + 2y² and u = (cos θ, sin θ) it is 2x cos θ + 4y sin θ. The maximum occurs along the gradient and equals |∇f|; the minimum is opposite and equals −|∇f|; perpendicular to the gradient it is zero, since you are walking along the contour. The drawing plots the value against the angle, so it looks like a sine wave about zero.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> لفّ الزاوية: عند اتجاه التدرّج القيمة تساوي طول التدرّج، وعند العمودي عليها تساوي صفر بالضبط.',
    en: '<b>Try this:</b> sweep the angle: along the gradient the value equals the gradient length, and perpendicular to it the value is exactly zero.'
  },
  source: { label: 'Directional derivative', url: 'https://en.wikipedia.org/wiki/Directional_derivative' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var x = 1.2, y = 0.8, th = 40;
    function gradf() { return [2 * x, 4 * y]; }

    var mD = api.metric({ label: { ar: 'المشتقة الاتجاهية', en: 'directional derivative' } });
    var mG = api.metric({ label: { ar: 'طول التدرّج', en: 'gradient length' } });
    var mA = api.metric({ label: { ar: 'اتجاه التدرّج', en: 'gradient angle' }, unit: { ar: '°', en: '°' } });
    var mP = api.metric({ label: { ar: 'الزاوية بين u و ∇f', en: 'angle between u and ∇f' }, unit: { ar: '°', en: '°' } });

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
    api.ui.slider(api.panel, {
      label: { ar: 'زاوية الاتجاه u', en: 'direction angle u' },
      min: 0, max: 360, step: 1, value: th,
      format: function (v) { return v.toFixed(0) + '°'; },
      oninput: function (v) { th = v; draw(); }
    });

    function draw() {
      var g = gradf(), gl = Math.hypot(g[0], g[1]);
      var a = th * Math.PI / 180;
      var du = g[0] * Math.cos(a) + g[1] * Math.sin(a);
      var P = api.plot({ xlo: 0, xhi: 360, ylo: -Math.max(1, gl) * 1.1, yhi: Math.max(1, gl) * 1.1, pad: { l: 48, r: 16, t: 18, b: 30 } });
      P.frame({
        xlab: api.t('الزاوية θ', 'angle θ'), ylab: 'D_u f',
        xfmt: function (v) { return v.toFixed(0) + '°'; }
      });
      // القيمة كدالة في الزاوية: موجة جيبية تُحسب من نفس التدرّج.
      P.curve(function (deg) {
        var r = deg * Math.PI / 180;
        return g[0] * Math.cos(r) + g[1] * Math.sin(r);
      }, { color: api.C.teal, width: 2.4, samples: 400 });
      P.hline(0, { color: 'rgba(140,175,215,.45)', width: 1 });
      // الحدّان: طول التدرّج (أعلى قيمة) وسالبه.
      P.hline(gl, { color: 'rgba(91,217,122,.55)', dash: [4, 4], width: 1.2 });
      P.hline(-gl, { color: 'rgba(239,100,114,.45)', dash: [4, 4], width: 1.2 });
      P.vline(th, { color: 'rgba(247,178,63,.35)', dash: [3, 3] });
      P.dot(th, du, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      var gAng = (Math.atan2(g[1], g[0]) * 180 / Math.PI + 360) % 360;
      P.vline(gAng, { color: 'rgba(91,217,122,.6)', dash: [4, 4] });
      P.text(api.t('اتجاه التدرّج', 'gradient direction'), P.X(gAng) + 6, P.gy1 + 14, { color: api.C.green });
      P.text(api.t('صفر عند العمودي', 'zero when perpendicular'), P.X((gAng + 90) % 360) + 6, P.Y(0) - 6, { color: api.C.muted });
      P.legend([
        { c: api.C.teal, t: 'D_u f(θ)' },
        { c: api.C.amber, t: api.t('قيمتك الآن', 'your value'), v: du.toFixed(3) }
      ]);

      mD.set(du.toFixed(3));
      mG.set(gl.toFixed(3));
      mA.set(gAng.toFixed(1));
      var diff = Math.abs(((th - gAng + 540) % 360) - 180);
      mP.set((180 - diff).toFixed(1));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المشتقة الاتجاهية إسقاط التدرّج على اتجاه الحركة. أقصى قيمة = |∇f| في اتجاه التدرّج، وصفر على الكنتور.',
      '<b>Takeaway:</b> The directional derivative is the gradient projected onto your direction: maximum |∇f| along it, zero along the contour.'));
  }
});
