// ==========================================================================
// المحطة ٦٩ — التكامل العددي: شبه المنحرف مقابل سمبسون
// f(x) = 4/(1 + x²) على [0, 1]، والتكامل الدقيق π.
// سمبسون (قطع مكافئة) أسرع تقاربًا بكثير من شبه المنحرف.
// ==========================================================================
LAB.define({
  id: 'numerical', num: 69, category: 'integral', icon: LAB.ICON.sigma,
  title: { ar: 'التكامل العددي: شبه المنحرف وسمبسون', en: 'Numerical integration: trapezoid and Simpson' },
  subtitle: { ar: 'التكامل', en: 'Integration' },
  card: {
    ar: 'لما الدالة ما لهاش دالة أصلية بسيطة، بنقيس المساحة بأشكال هندسية. القطع المكافئة بتغلب الخطوط المستقيمة بفارق كبير.',
    en: 'When a function has no tidy antiderivative, we measure area with shapes. Parabolas beat straight lines by a wide margin.'
  },
  fact: {
    ar: 'قاعدة شبه المنحرف تستبدل كل قطعة بخط مستقيم، وخطؤها من رتبة h². قاعدة سمبسون تستبدل كل زوج من القطع بقوس مكافئ، وخطؤها من رتبة h⁴، أي أن مضاعفة n تقلّل الخطأ 16 مرة. هنا f(x) = 4/(1 + x²) على [0, 1] و ∫₀¹ f = π، وهي الحالة الكلاسيكية التي تُستخدم لحساب π. جرّب n = 8: سمبسون يعطي دقة أعلى من شبه المنحرف بمراحل.',
    en: 'The trapezoid rule replaces each piece with a straight line and its error is order h². Simpson’s rule replaces each pair of pieces with a parabolic arc, with error of order h⁴, so doubling n cuts the error by 16. Here f(x) = 4/(1 + x²) on [0, 1] and ∫₀¹ f = π, the classic case used to compute π. Try n = 8: Simpson is far more accurate than the trapezoid rule.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي n = 4 وشوف القطع المكافئة بتلف حول المنحنى. بعدين ضاعف n مرتين: خطأ سمبسون بينزل بحوالى 16 مرة كل مضاعفة.',
    en: '<b>Try this:</b> set n = 4 and watch the parabolas hug the curve. Then double n twice: Simpson’s error drops about 16-fold per doubling.'
  },
  source: { label: 'Simpson’s rule', url: 'https://en.wikipedia.org/wiki/Simpson%27s_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var n = 4, rule = 'trap';
    var EX = Math.PI;
    function f(x) { return 4 / (1 + x * x); }

    var mV = api.metric({ label: { ar: 'قيمة القاعدة', en: 'the rule’s value' } });
    var mE = api.metric({ label: { ar: 'القيمة الدقيقة π', en: 'exact value π' } });
    var mErr = api.metric({ label: { ar: 'الخطأ', en: 'error' } });

    api.ui.slider(api.panel, {
      label: { ar: 'عدد القطع n (زوجي)', en: 'number of pieces n (even)' },
      min: 2, max: 40, step: 2, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });
    api.ui.segmented(api.panel, {
      label: { ar: 'القاعدة', en: 'rule' },
      value: 'trap',
      options: [
        { value: 'trap', label: { ar: 'شبه المنحرف', en: 'trapezoid' } },
        { value: 'mid', label: { ar: 'المنتصف', en: 'midpoint' } },
        { value: 'simp', label: { ar: 'سمبسون', en: 'Simpson' } }
      ],
      onchange: function (v) { rule = v; draw(); }
    });

    function trapVal(nn) {
      var h = 1 / nn, s = 0;
      for (var i = 0; i < nn; i++) s += (f(i * h) + f((i + 1) * h)) / 2 * h;
      return s;
    }
    function midVal(nn) {
      var h = 1 / nn, s = 0;
      for (var i = 0; i < nn; i++) s += f((i + 0.5) * h) * h;
      return s;
    }
    function simpVal(nn) {
      var m = nn % 2 ? nn + 1 : nn, h = 1 / m, s = f(0) + f(1);
      for (var i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * f(i * h);
      return s * h / 3;
    }

    function draw() {
      var P = api.plot({ xlo: -0.03, xhi: 1.05, ylo: -0.2, yhi: 4.5, pad: { l: 42, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'x', ylab: 'y' });
      var h = 1 / n, i;

      if (rule === 'simp') {
        // قطع مكافئة: نمرّر قطعًا تربيعيًا عبر ثلاث نقاط متتالية
        for (i = 0; i < n; i += 2) {
          var xa = i * h, xb = xa + h, xc = xa + 2 * h;
          var ya = f(xa), yb = f(xb), yc = f(xc);
          ctx.save();
          ctx.beginPath();
          for (var k = 0; k <= 24; k++) {
            var t = xa + (xc - xa) * k / 24;
            var s = t - xb;
            // لاغرانج على ثلاث نقاط متساوية البُعد
            var val = ya * (s * (s - h)) / (2 * h * h)
                    + yb * ((h * h - s * s)) / (h * h)
                    + yc * (s * (s + h)) / (2 * h * h);
            if (k === 0) ctx.moveTo(P.X(t), P.Y(val)); else ctx.lineTo(P.X(t), P.Y(val));
          }
          ctx.lineTo(P.X(xc), P.Y(0)); ctx.lineTo(P.X(xa), P.Y(0)); ctx.closePath();
          ctx.fillStyle = 'rgba(154,140,248,.22)'; ctx.fill();
          ctx.strokeStyle = 'rgba(154,140,248,.75)'; ctx.lineWidth = 1.3; ctx.stroke();
          ctx.restore();
        }
      } else if (rule === 'mid') {
        for (i = 0; i < n; i++) {
          var x0 = i * h, x1 = x0 + h, ym = f((x0 + x1) / 2);
          P.rect(x0, x1, 0, ym, { fill: 'rgba(74,168,224,.22)', stroke: 'rgba(74,168,224,.6)' });
        }
      } else {
        for (i = 0; i < n; i++) {
          var a0 = i * h, b0 = a0 + h;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(P.X(a0), P.Y(0));
          ctx.lineTo(P.X(a0), P.Y(f(a0)));
          ctx.lineTo(P.X(b0), P.Y(f(b0)));
          ctx.lineTo(P.X(b0), P.Y(0));
          ctx.closePath();
          ctx.fillStyle = 'rgba(74,168,224,.22)'; ctx.fill();
          ctx.strokeStyle = 'rgba(74,168,224,.65)'; ctx.lineWidth = 1.2; ctx.stroke();
          ctx.restore();
        }
      }

      P.curve(f, { from: 0, to: 1, color: api.C.amber, width: 2.4, samples: 400 });
      P.text(api.t('4/(1 + x²) على [0, 1]', '4/(1 + x²) on [0, 1]'), P.gx0 + 8, P.gy0 - 8, { align: 'left' });

      var v = rule === 'simp' ? simpVal(n) : rule === 'mid' ? midVal(n) : trapVal(n);
      P.legend([
        { c: api.C.amber, t: api.t('الدالة', 'the curve') },
        { c: rule === 'simp' ? '#9a8cf8' : '#4aa8e0', t: rule === 'simp' ? api.t('قطع مكافئة', 'parabolas') : api.t('قطع مستقيمة', 'straight pieces'), v: v.toFixed(6) }
      ], { pos: 'tr' });

      mV.set(v.toFixed(6));
      mE.set(EX.toFixed(6));
      mErr.set((v - EX).toExponential(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> اختيار شكل التقريب بيحدد سرعة التقارب. سمبسون بيرفع رتبة الدقة من h² إلى h⁴ بنفس عدد الحسابات تقريبًا.',
      '<b>Takeaway:</b> The shape you approximate with sets how fast the answer converges. Simpson lifts the order from h² to h⁴ for nearly the same amount of work.'));
  }
});
