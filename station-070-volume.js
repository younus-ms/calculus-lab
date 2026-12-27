// ==========================================================================
// المحطة ٧٠ — حجم الدوران: أقراص مكدّسة
// f(x) = √x على [0, b] تدور حول المحور x. الحجم = π∫ f² dx = π b²/2.
// كل قرص نصف قطره f(x) وسمكه Δx، ومجموع الأقراص يقترب من الحجم الدقيق.
// ==========================================================================
LAB.define({
  id: 'volume', num: 70, category: 'integral', icon: LAB.ICON.surface,
  title: { ar: 'حجم الدوران: أقراص مكدّسة', en: 'Volume of revolution: stacked disks' },
  subtitle: { ar: 'التكامل', en: 'Integration' },
  card: {
    ar: 'لما تدوّر منحنى حول محور، كل مقطع بيبقى قرص. الحجم هو تكامل مساحات الأقراص: π f(x)².',
    en: 'Spin a curve about an axis and every slice becomes a disk. The volume is the integral of the disk areas: π f(x)².'
  },
  fact: {
    ar: 'طريقة الأقراص: نقطع الجسم إلى شرائح سمكها Δx، وكل شريحة قرص نصف قطره f(x) ومساحته π f(x)²، فالحجم ≈ Σ π f(x)² Δx، وبأخذ النهاية V = π∫ₐᵇ f(x)² dx. هنا f(x) = √x على [0, b]، فـ V = π∫₀^b x dx = π b²/2. لاحظ أن التربيع هو ما يحوّل الجذر إلى خط مستقيم، ولهذا الحجم يطلع بسيطًا. الصورة في اللوحة تُظهر نصف الجسم فقط (المقطع الطولي) مع الأقراص.',
    en: 'The disk method: slice the solid into slabs of thickness Δx; each slab is a disk of radius f(x) and area π f(x)², so the volume is about Σ π f(x)² Δx and in the limit V = π∫ₐᵇ f(x)² dx. Here f(x) = √x on [0, b], so V = π∫₀^b x dx = π b²/2. Squaring is what turns the square root into a straight line, which is why the volume comes out simple. The drawing shows half the solid, a longitudinal section, with the disks inside.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر عدد الأقراص: المجموع بيقرب من الحجم الدقيق. وبضاعفة b الحجم بيبقى أربع مرات (لأنه بيتناسب مع b²).',
    en: '<b>Try this:</b> raise the number of disks: the sum closes on the exact volume. Doubling b quadruples the volume, since it grows with b².'
  },
  source: { label: 'Solid of revolution', url: 'https://en.wikipedia.org/wiki/Solid_of_revolution' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var b = 3, n = 8;
    function f(x) { return Math.sqrt(Math.max(0, x)); }

    var mV = api.metric({ label: { ar: 'الحجم الدقيق', en: 'exact volume' } });
    var mS = api.metric({ label: { ar: 'مجموع الأقراص', en: 'sum of disks' } });
    var mE = api.metric({ label: { ar: 'الفرق', en: 'difference' } });
    var mN = api.metric({ label: { ar: 'سمك القرص', en: 'disk thickness' } });

    api.ui.slider(api.panel, {
      label: { ar: 'طول الجسم b', en: 'length b' },
      min: 0.5, max: 4, step: 0.05, value: b,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { b = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الأقراص n', en: 'number of disks n' },
      min: 1, max: 24, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.2, xhi: 4.3, ylo: -2.3, yhi: 2.3, pad: { l: 40, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'x', ylab: 'y' });
      var h = b / n, i;

      // الأقراص: قطع ناقصة عند منتصف كل شريحة
      for (i = 0; i < n; i++) {
        var xc = (i + 0.5) * h, r = f(xc);
        var rx = Math.abs(P.X(xc + h / 2) - P.X(xc));
        var ry = Math.abs(P.Y(r) - P.Y(0));
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(P.X(xc), P.Y(0), Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(74,168,224,.20)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(74,168,224,.65)'; ctx.lineWidth = 1.1; ctx.stroke();
        ctx.restore();
      }

      // نصف الجسم العلوي والسفلي (المقطع الطولي)
      P.curve(f, { from: 0, to: b, color: api.C.amber, width: 2.3 });
      P.curve(function (x) { return -f(x); }, { from: 0, to: b, color: api.C.amber, width: 2.3 });
      P.hline(0, { color: 'rgba(147,166,192,.55)', width: 1.2 });
      P.vline(b, { color: 'rgba(147,166,192,.35)', dash: [4, 4] });

      var exact = Math.PI * b * b / 2, sum = 0;
      for (i = 0; i < n; i++) {
        var xm = (i + 0.5) * h, rr = f(xm);
        sum += Math.PI * rr * rr * h;
      }
      P.legend([
        { c: api.C.amber, t: 'y = √x' },
        { c: '#4aa8e0', t: api.t('أقراص', 'disks'), v: sum.toFixed(3) }
      ], { pos: 'tr' });

      mV.set(exact.toFixed(4));
      mS.set(sum.toFixed(4));
      mE.set((sum - exact).toFixed(4));
      mN.set(h.toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الدوران بيحوّل المساحة إلى حجم، والتكامل بيجمع مساحات الأقراص π f². نفس فكرة ريمان، بشكل ثلاثي الأبعاد.',
      '<b>Takeaway:</b> Rotation turns area into volume, and the integral adds the disk areas π f². It is the Riemann idea in three dimensions.'));
  }
});
