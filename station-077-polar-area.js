// ==========================================================================
// المحطة ٧٧ — الإحداثيات القطبية: مساحة القطاع
// r = a(1 + cos θ) (قلب). المساحة = ½∫r² dθ، والمساحة الكلية = 3πa²/2.
// ==========================================================================
LAB.define({
  id: 'polar-area', num: 77, category: 'integral', icon: LAB.ICON.grid,
  title: { ar: 'الإحداثيات القطبية: مساحة القطاع', en: 'Polar coordinates: area of a sector' },
  subtitle: { ar: 'تطبيقات التكامل', en: 'Applications of integration' },
  card: {
    ar: 'في الإحداثيات القطبية المساحة مش مستطيلات، لكن قطاعات: كل قطاع صغير مساحته ½r²dθ.',
    en: 'In polar coordinates area is not built from rectangles but from sectors: each small sector has area ½r²dθ.'
  },
  fact: {
    ar: 'القطاع الدائري نصف قطره r وزاويته dθ مساحته ½r²dθ، لأن مساحة القرص كله πr² تقابل 2π. بجمع القطاعات على المنحنى r(θ) نحصل على A = ½∫ r(θ)² dθ. هنا r = a(1 + cos θ)، وهو قلب: عند θ = 0 يكون r = 2a وعند θ = π يكون r = 0. المساحة الكلية ½∫₀^{2π} a²(1 + cos θ)² dθ = 3πa²/2. لاحظ الفرق عن الإحداثيات الديكارتية: هنا نربّع r لا نضربها في عرض، ولهذا تظهر π في الناتج.',
    en: 'A circular sector of radius r and angle dθ has area ½r²dθ, since the whole disk πr² corresponds to 2π. Adding sectors along a curve r(θ) gives A = ½∫ r(θ)² dθ. Here r = a(1 + cos θ), a cardioid: at θ = 0 r = 2a and at θ = π r = 0. The total area is ½∫₀^{2π} a²(1 + cos θ)² dθ = 3πa²/2. Note the difference from Cartesian coordinates: r is squared rather than multiplied by a width, which is why π appears in the answer.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك θ: القطاع بيكبر بسرعة أكبر عند الطرف العريض للقلب، لأن r أكبر هناك.',
    en: '<b>Try this:</b> move θ: the sector grows faster at the wide end of the cardioid, where r is larger.'
  },
  source: { label: 'Polar coordinate system — area', url: 'https://en.wikipedia.org/wiki/Polar_coordinate_system#Area' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var a = 1, th = Math.PI * 0.9;
    function r(t) { return a * (1 + Math.cos(t)); }

    var mA = api.metric({ label: { ar: 'المساحة الممسوحة', en: 'area swept' } });
    var mT = api.metric({ label: { ar: 'المساحة الكلية', en: 'total area' } });
    var mR = api.metric({ label: { ar: 'نصف القطر r(θ)', en: 'radius r(θ)' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الحجم a', en: 'scale a' },
      min: 0.5, max: 1.6, step: 0.05, value: a,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { a = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الزاوية θ', en: 'angle θ' },
      min: 0, max: 2 * Math.PI, step: 0.02, value: th,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { th = v; draw(); }
    });

    // ½∫₀^θ (1 + cos t)² dt = ½[θ + 2 sin θ + θ/2 + sin 2θ/4]
    function sweptArea(t) { return 0.5 * a * a * (t + 2 * Math.sin(t) + t / 2 + Math.sin(2 * t) / 4); }

    function draw() {
      var P = api.plot({ xlo: -3.6, xhi: 3.6, ylo: -2.6, yhi: 2.6, pad: { l: 40, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'x', ylab: 'y' });

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(P.X(0), P.Y(0));
      var steps = Math.max(2, Math.round(th / 0.02));
      for (var i = 0; i <= steps; i++) {
        var t = th * i / steps, rr = r(t);
        ctx.lineTo(P.X(rr * Math.cos(t)), P.Y(rr * Math.sin(t)));
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(74,168,224,.26)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(74,168,224,.55)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();

      var pts = [];
      for (var k = 0; k <= 360; k++) {
        var tk = k * Math.PI / 180, rk = r(tk);
        pts.push([rk * Math.cos(tk), rk * Math.sin(tk)]);
      }
      ctx.save();
      ctx.beginPath();
      pts.forEach(function (p, idx) { if (idx === 0) ctx.moveTo(P.X(p[0]), P.Y(p[1])); else ctx.lineTo(P.X(p[0]), P.Y(p[1])); });
      ctx.closePath();
      ctx.strokeStyle = api.C.amber; ctx.lineWidth = 2.3; ctx.stroke();
      ctx.restore();

      var rt = r(th);
      P.line(0, 0, rt * Math.cos(th), rt * Math.sin(th), { color: api.C.red, width: 2 });
      P.dot(rt * Math.cos(th), rt * Math.sin(th), { color: api.C.red, r: 4 });

      var swept = sweptArea(th), total = 1.5 * Math.PI * a * a;
      P.legend([
        { c: '#4aa8e0', t: api.t('القطاع', 'the sector'), v: swept.toFixed(3) },
        { c: api.C.amber, t: api.t('المنحنى', 'the curve') }
      ], { pos: 'tl' });

      mA.set(swept.toFixed(4));
      mT.set(total.toFixed(4));
      mR.set(rt.toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> في القطبيات المساحة ½∫r² dθ: نصف × مربع نصف القطر × الزاوية. القطاع الصغير هو وحدة البناء.',
      '<b>Takeaway:</b> In polar coordinates area is ½∫r² dθ: one half times radius squared times angle. The tiny sector is the building block.'));
  }
});
