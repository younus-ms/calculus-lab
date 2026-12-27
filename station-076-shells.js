// ==========================================================================
// المحطة ٧٦ — طريقة القشور: الدوران حول المحور y
// f(x) = 2x − x²/2 على [0, 2] حول المحور y. القشرة نصف قطرها x وارتفاعها f(x)
// وسمكها dx، فالحجم = 2π∫ x·f(x) dx = 20π/3.
// ==========================================================================
LAB.define({
  id: 'shells', num: 76, category: 'integral', icon: LAB.ICON.surface,
  title: { ar: 'طريقة القشور: لفّ حول المحور y', en: 'The shell method: wrapping about the y-axis' },
  subtitle: { ar: 'تطبيقات التكامل', en: 'Applications of integration' },
  card: {
    ar: 'لما المنطقة تدور حول المحور y، الأسطوانات بتبقى قشور رقيقة: نصف قطرها x وارتفاعها f(x). الحجم = 2π∫ x f(x) dx.',
    en: 'Spinning a region about the y-axis makes thin cylindrical shells: radius x, height f(x). Volume = 2π∫ x f(x) dx.'
  },
  fact: {
    ar: 'القشرة الأسطوانية نصف قطرها x وارتفاعها f(x) وسمكها dx حجمها ≈ 2πx·f(x)·dx (المحيط × الارتفاع × السمك). بجمعها نحصل على V = 2π∫ₐᵇ x f(x) dx. المهم أن الاختيار بين الأقراص والقشور مسألة راحة: نفس الجسم يمكن قطعه أفقيًا (أقراص) أو رأسيًا (قشور). هنا f(x) = 2x − x²/2 على [0, 2] حول المحور y، فـ V = 2π∫₀²(2x² − x³/2) dx = 2π(16/3 − 2) = 20π/3 ≈ 20.94.',
    en: 'A shell of radius x, height f(x) and thickness dx has volume ≈ 2πx·f(x)·dx (circumference × height × thickness). Adding them gives V = 2π∫ₐᵇ x f(x) dx. The point is that disks and shells are a choice of slicing: the same solid can be cut horizontally (disks) or vertically (shells). Here f(x) = 2x − x²/2 on [0, 2] about the y-axis, so V = 2π∫₀²(2x² − x³/2) dx = 2π(16/3 − 2) = 20π/3 ≈ 20.94.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد عدد القشور: المجموع بيقرب من 20π/3. لاحظ أن القشرة البعيدة عن المحور بتحمل حجمًا أكبر لأن نصف قطرها أكبر.',
    en: '<b>Try this:</b> raise the number of shells and the sum closes on 20π/3. A shell far from the axis carries more volume, because its radius is larger.'
  },
  source: { label: 'Shell integration', url: 'https://en.wikipedia.org/wiki/Shell_integration' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var b = 2, n = 6;
    function f(x) { return 2 * x - x * x / 2; }

    var mV = api.metric({ label: { ar: 'الحجم الدقيق', en: 'exact volume' } });
    var mS = api.metric({ label: { ar: 'مجموع القشور', en: 'sum of shells' } });
    var mE = api.metric({ label: { ar: 'الفرق', en: 'difference' } });
    var mN = api.metric({ label: { ar: 'عدد القشور', en: 'number of shells' } });

    api.ui.slider(api.panel, {
      label: { ar: 'النهاية b', en: 'end point b' },
      min: 0.5, max: 2, step: 0.05, value: b,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { b = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد القشور n', en: 'number of shells n' },
      min: 1, max: 24, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.2, xhi: 2.4, ylo: -0.6, yhi: 2.9, pad: { l: 40, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'x', ylab: 'y' });
      var h = b / n, i;

      for (i = 0; i < n; i++) {
        var xc = (i + 0.5) * h, yv = f(xc);
        var rx = Math.abs(P.X(xc + h / 2) - P.X(xc));
        ctx.save();
        ctx.beginPath();
        ctx.rect(P.X(xc - h / 2), P.Y(yv), Math.abs(P.X(xc + h / 2) - P.X(xc - h / 2)), Math.abs(P.Y(0) - P.Y(yv)));
        ctx.fillStyle = 'rgba(154,140,248,.16)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(154,140,248,.55)'; ctx.lineWidth = 1; ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(P.X(xc), P.Y(yv), Math.max(1, rx), Math.max(1, Math.abs(P.Y(0.06) - P.Y(0))), 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(154,140,248,.30)'; ctx.fill();
        ctx.strokeStyle = 'rgba(154,140,248,.75)'; ctx.stroke();
        ctx.restore();
      }

      P.area(f, 0, b, { fill: 'rgba(74,168,224,.14)' });
      P.curve(f, { from: 0, to: b, color: api.C.amber, width: 2.4 });
      P.hline(0, { color: 'rgba(147,166,192,.5)', width: 1.1 });

      var exact = 2 * Math.PI * (2 * Math.pow(b, 3) / 3 - Math.pow(b, 4) / 8), sum = 0;
      for (i = 0; i < n; i++) {
        var xm = (i + 0.5) * h;
        sum += 2 * Math.PI * xm * f(xm) * h;
      }
      P.legend([
        { c: api.C.amber, t: api.t('المنحنى', 'the curve') },
        { c: '#9a8cf8', t: api.t('القشور', 'shells'), v: sum.toFixed(3) }
      ], { pos: 'tl' });

      mV.set(exact.toFixed(4));
      mS.set(sum.toFixed(4));
      mE.set((sum - exact).toFixed(4));
      mN.set(String(n));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> القشرة = محيط × ارتفاع × سمك. اختيار القشور أو الأقراص هو اختيار اتجاه القطع، والنتيجة واحدة.',
      '<b>Takeaway:</b> A shell is circumference × height × thickness. Shells or disks is just the direction of the cut, and the volume is the same.'));
  }
});
