// ==========================================================================
// المحطة ٧٥ — طريقة الحلقات (washer): دوران المنطقة بين منحنيين
// R(x) = √x و r(x) = x/2 على [0, 4] حول المحور x.
// V = π∫(R² − r²) dx = π∫(x − x²/4) dx = 8π/3.
// ==========================================================================
LAB.define({
  id: 'washer', num: 75, category: 'integral', icon: LAB.ICON.surface,
  title: { ar: 'طريقة الحلقات: الدوران بين منحنيين', en: 'The washer method: rotating between two curves' },
  subtitle: { ar: 'تطبيقات التكامل', en: 'Applications of integration' },
  card: {
    ar: 'لما المنطقة بين منحنيين تدور، كل مقطع بيبقى حلقة نصف قطرها الخارجي R والداخلي r. الحجم = π∫(R² − r²).',
    en: 'Spin the region between two curves and each slice becomes a washer with outer radius R and inner radius r. Volume = π∫(R² − r²).'
  },
  fact: {
    ar: 'طريقة الحلقات تعميم لطريقة الأقراص: مساحة الحلقة = πR² − πr²، والحجم هو تكامل هذه المساحات. هنا المنطقة بين R(x) = √x و r(x) = x/2 على [0, 4] تدور حول المحور x، فـ V = π∫₀⁴ (x − x²/4) dx = π(8 − 64/12) = 8π/3 ≈ 8.378. المنحنيان يتقاطعان عند x = 0 و x = 4، ولهذا كانت الحدود 0 و 4 — نفس فكرة المساحة بين منحنيين، لكن بالدوران.',
    en: 'The washer method generalises disks: a washer’s area is πR² − πr², and the volume integrates those areas. Here the region between R(x) = √x and r(x) = x/2 on [0, 4] rotates about the x-axis, so V = π∫₀⁴ (x − x²/4) dx = π(8 − 64/12) = 8π/3 ≈ 8.378. The curves meet at x = 0 and x = 4, which is where the limits come from: the same idea as area between curves, now spun around.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد عدد الحلقات: المجموع بيقرب من 8π/3. جرّب b أصغر من 4: الحلقة بتبقى أرقّ من ناحية الفتحة.',
    en: '<b>Try this:</b> raise the number of washers and the sum closes on 8π/3. Try b below 4 and the washer’s hole narrows.'
  },
  source: { label: 'Washer method', url: 'https://en.wikipedia.org/wiki/Disc_integration#Washer_method' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var b = 4, n = 7;
    function R(x) { return Math.sqrt(Math.max(0, x)); }
    function r(x) { return x / 2; }

    var mV = api.metric({ label: { ar: 'الحجم الدقيق', en: 'exact volume' } });
    var mS = api.metric({ label: { ar: 'مجموع الحلقات', en: 'sum of washers' } });
    var mE = api.metric({ label: { ar: 'الفرق', en: 'difference' } });
    var mN = api.metric({ label: { ar: 'سمك الحلقة', en: 'washer thickness' } });

    api.ui.slider(api.panel, {
      label: { ar: 'النهاية b', en: 'end point b' },
      min: 1, max: 4, step: 0.05, value: b,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { b = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحلقات n', en: 'number of washers n' },
      min: 1, max: 20, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.2, xhi: 4.35, ylo: -2.4, yhi: 2.4, pad: { l: 40, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'x', ylab: 'y' });
      var h = b / n, i;

      for (i = 0; i < n; i++) {
        var xc = (i + 0.5) * h;
        var Ro = R(xc), Ri = Math.min(r(xc), Ro);
        var rx = Math.abs(P.X(xc + h / 2) - P.X(xc));
        var ryo = Math.abs(P.Y(Ro) - P.Y(0)), ryi = Math.abs(P.Y(Ri) - P.Y(0));
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(P.X(xc), P.Y(0), Math.max(1, rx), Math.max(1, ryo), 0, 0, Math.PI * 2);
        ctx.ellipse(P.X(xc), P.Y(0), Math.max(1, rx), Math.max(1, ryi), 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(74,168,224,.22)';
        ctx.fill('evenodd');
        ctx.strokeStyle = 'rgba(74,168,224,.70)'; ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(P.X(xc), P.Y(0), Math.max(1, rx), Math.max(1, ryo), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(P.X(xc), P.Y(0), Math.max(1, rx), Math.max(1, ryi), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      P.curve(R, { from: 0, to: b, color: api.C.amber, width: 2.3 });
      P.curve(r, { from: 0, to: b, color: api.C.teal, width: 2.3 });
      P.curve(function (x) { return -R(x); }, { from: 0, to: b, color: 'rgba(247,178,63,.45)', width: 1.6 });
      P.curve(function (x) { return -r(x); }, { from: 0, to: b, color: 'rgba(55,214,194,.45)', width: 1.6 });
      P.hline(0, { color: 'rgba(147,166,192,.5)', width: 1.1 });

      var exact = Math.PI * (b * b / 2 - Math.pow(b, 3) / 12), sum = 0;
      for (i = 0; i < n; i++) {
        var xm = (i + 0.5) * h;
        var Ro2 = R(xm), Ri2 = Math.min(r(xm), Ro2);
        sum += Math.PI * (Ro2 * Ro2 - Ri2 * Ri2) * h;
      }
      P.legend([
        { c: api.C.amber, t: api.t('نصف القطر الخارجي R', 'outer radius R') },
        { c: api.C.teal, t: api.t('الداخلي r', 'inner radius r') },
        { c: '#4aa8e0', t: api.t('الحلقات', 'washers'), v: sum.toFixed(3) }
      ], { pos: 'tr' });

      mV.set(exact.toFixed(4));
      mS.set(sum.toFixed(4));
      mE.set((sum - exact).toFixed(4));
      mN.set(h.toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الحلقة = قرص ناقص قرص. نفس فكرة الأقراص، بطرح نصف القطر الداخلي قبل الضرب في π.',
      '<b>Takeaway:</b> A washer is a disk minus a disk: subtract the inner radius squared before multiplying by π.'));
  }
});
