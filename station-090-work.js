// ==========================================================================
// المحطة ٩٠ — الشغل: رفع الماء من خزان
// كل طبقة رقيقة عند ارتفاع y كتلتها ρπR²dy وتُرفع مسافة (H − y).
// W = ρgπR²∫₀^H (H − y) dy = ρgπR²H²/2.
// ==========================================================================
LAB.define({
  id: 'work', num: 90, category: 'integral', icon: LAB.ICON.area,
  title: { ar: 'الشغل: رفع الماء من خزان', en: 'Work: lifting water out of a tank' },
  subtitle: { ar: 'تطبيقات التكامل', en: 'Applications of integration' },
  card: {
    ar: 'كل طبقة ماء بتترفع مسافة مختلفة. الشغل هو تكامل: وزن الطبقة × المسافة اللي بترتفعها.',
    en: 'Each layer of water is lifted a different distance. Work is the integral of weight times the distance that layer rises.'
  },
  fact: {
    ar: 'الشغل = القوة × المسافة. في خزان أسطواني نصف قطره R وارتفاعه H، الطبقة الأفقية عند الارتفاع y سمكها dy وحجمها πR²dy ووزنها ρgπR²dy، وتحتاج أن تُرفع مسافة (H − y) حتى تخرج من الفتحة العلوية. إذن W = ρgπR²∫₀^H (H − y) dy = ρgπR²H²/2. لاحظ أن R² يدخل في المساحة و H² يدخل من التكامل — فالخزان الأوسع يحتاج شغلًا أكبر بالتناسب مع R²، والأعلى يحتاج شغلًا أكبر بالتناسب مع H². هذه هي نفس فكرة ريمان: تقسيم الجسم إلى شرائح وجمع الشغل لكل شريحة.',
    en: 'Work is force times distance. In a cylindrical tank of radius R and height H, the horizontal layer at height y has thickness dy, volume πR²dy and weight ρgπR²dy, and must rise (H − y) to reach the top. So W = ρgπR²∫₀^H (H − y) dy = ρgπR²H²/2. Note that R² enters through the area and H² through the integral: a wider tank needs more work in proportion to R², and a taller one in proportion to H². It is the Riemann idea again: slice the body, then add the work for each slice.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضاعف R: الشغل بيبقى أربع مرات. ضاعف H: الشغل بيبقى أربع مرات كمان، لأن الطبقات بتبعد أكتر والكمية بتزيد.',
    en: '<b>Try this:</b> double R and the work quadruples. Double H and it quadruples too, because the layers are both farther and more numerous.'
  },
  source: { label: 'Work (physics) — pumping liquids', url: 'https://en.wikipedia.org/wiki/Work_(physics)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var R = 1.2, H = 4, y = 1.4;
    var RHO = 1000, G = 9.81;
    function work(HH, RR) { return RHO * G * Math.PI * RR * RR * HH * HH / 2; }

    var mW = api.metric({ label: { ar: 'الشغل الكلي', en: 'total work' }, unit: { ar: 'ك.ج', en: 'kJ' } });
    var mS = api.metric({ label: { ar: 'شغل الطبقة عند y', en: 'work for the layer at y' } });
    var mV = api.metric({ label: { ar: 'حجم الماء', en: 'water volume' }, unit: { ar: 'م³', en: 'm³' } });

    api.ui.slider(api.panel, {
      label: { ar: 'ارتفاع الخزان H', en: 'tank height H' },
      min: 1, max: 8, step: 0.1, value: H,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { H = v; y = Math.min(y, H - 0.05); draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'نصف القطر R', en: 'radius R' },
      min: 0.4, max: 2.5, step: 0.05, value: R,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { R = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'ارتفاع الطبقة y', en: 'layer height y' },
      min: 0, max: 7.9, step: 0.05, value: y,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { y = Math.min(v, H - 0.05); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -2.9, xhi: 2.9, ylo: -0.5, yhi: 8.8, pad: { l: 40, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ ylab: 'y' });
      // جدران الخزان
      P.line(-R, 0, -R, H, { color: 'rgba(147,166,192,.85)', width: 2 });
      P.line(R, 0, R, H, { color: 'rgba(147,166,192,.85)', width: 2 });
      P.line(-R, 0, R, 0, { color: 'rgba(147,166,192,.85)', width: 2 });
      // الماء
      ctx.save();
      ctx.fillStyle = 'rgba(74,168,224,.30)';
      ctx.fillRect(P.X(-R), P.Y(H), Math.abs(P.X(R) - P.X(-R)), Math.abs(P.Y(0) - P.Y(H)));
      ctx.restore();
      // الطبقة المختارة
      P.rect(-R, R, y, Math.min(y + 0.25, H), { fill: 'rgba(247,178,63,.55)', stroke: 'rgba(247,178,63,.95)' });
      // سهم الرفع
      P.arrow(0, y + 0.12, 0, H + 0.6, { color: api.C.red, width: 2 });
      P.text((H - y).toFixed(2) + ' m', P.X(0) + 8, P.Y((y + H) / 2), { align: 'left', dir: 'ltr', color: api.C.red });
      P.text(api.t('الفتحة', 'outlet'), P.X(0) - 6, P.Y(H) - 8, { align: 'right', color: api.C.muted });

      P.legend([
        { c: '#4aa8e0', t: api.t('الماء', 'water') },
        { c: api.C.amber, t: api.t('الطبقة', 'the layer'), v: 'dy' },
        { c: api.C.red, t: api.t('مسافة الرفع', 'lift'), v: (H - y).toFixed(2) + 'm' }
      ], { pos: 'tl' });

      var W = work(H, R);
      mW.set((W / 1000).toFixed(2));
      mS.set((RHO * G * Math.PI * R * R * 0.25 * (H - y) / 1000).toFixed(3));
      mV.set((Math.PI * R * R * H).toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الشغل تكامل: وزن كل طبقة × المسافة اللي بترتفعها. R² من المساحة، و H² من التكامل.',
      '<b>Takeaway:</b> Work is an integral: each layer’s weight times the distance it rises. R² comes from the area and H² from the integral.'));
  }
});
