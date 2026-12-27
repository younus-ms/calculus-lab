// ==========================================================================
// المحطة ٥٤ — التقريب الخطي: المماس كأداة حساب
// √(a + h) ≈ √a + h/(2√a): الخطأ من رتبة h²، ويُعرض مقابل h على مقياسين.
// ==========================================================================
LAB.define({
  id: 'linear-approx', num: 54, category: 'apps', icon: LAB.ICON.tangent,
  title: { ar: 'التقريب الخطي: المماس كأداة حساب', en: 'Linear approximation: the tangent as a calculator' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'قرب نقطة معروفة، المماس بيشتغل كبديل سريع للدالة. √9.1 تقدر تحسبها في دماغك من √9: 3 + 0.1/6 = 3.0167.',
    en: 'Near a known point the tangent is a fast stand-in for the function. √9.1 can be had from √9: 3 + 0.1/6 = 3.0167.'
  },
  fact: {
    ar: 'التقريب الخطي: f(a + h) ≈ f(a) + f′(a)·h، وهو كثيرة تايلور من الدرجة الأولى. الخطأ يُقدَّر بـ f″(ξ)·h²/2، أي من رتبة h² — ولهذا يتحسّن التقريب أسرع بكثير من تصغير h. لـ √x عند a = 9: f′ = 1/(2√x) = 1/6، فالتقريب 3 + h/6، والخطأ الحقيقي لـ h = 0.1 حوالي 0.00023 فقط. هذا هو أساس كل الحسابات العددية السريعة قبل الآلات الحاسبة، وكذلك أساس طريقة نيوتن.',
    en: 'The linear approximation is f(a + h) ≈ f(a) + f′(a)·h, the degree-one Taylor polynomial. Its error is about f″(ξ)·h²/2, of order h², which is why it improves much faster than h shrinks. For √x at a = 9, f′ = 1/(2√x) = 1/6, so the estimate is 3 + h/6 and the true error at h = 0.1 is only about 0.00023. This is the basis of fast hand computation before calculators, and of Newton\u2019s method.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> h = 1: التقريب 3.1667 والحقيقة 3.1623 — خطأ 0.0044. h = 0.1: الخطأ ينزل لـ 0.00023، أي أقل من عُشر.',
    en: '<b>Try this:</b> at h = 1 the estimate is 3.1667 against the true 3.1623, an error of 0.0044. At h = 0.1 the error drops to 0.00023, less than a tenth.'
  },
  source: { label: 'Linear approximation', url: 'https://en.wikipedia.org/wiki/Linear_approximation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var a = 9, h = 0.6;
    function f(v) { return Math.sqrt(v); }
    function d(v) { return 0.5 / Math.sqrt(v); }

    var mH = api.metric({ label: { ar: 'الإزاحة h', en: 'offset h' } });
    var mL = api.metric({ label: { ar: 'التقريب الخطي', en: 'linear estimate' } });
    var mT = api.metric({ label: { ar: 'القيمة الحقيقية', en: 'true value' } });
    var mE = api.metric({ label: { ar: 'الخطأ', en: 'error' } });

    api.ui.slider(api.panel, {
      label: { ar: 'نقطة الارتكاز a', en: 'base point a' },
      min: 1, max: 16, step: 0.5, value: a,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { a = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الإزاحة h', en: 'offset h' },
      min: -1.2, max: 3, step: 0.02, value: h,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { h = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, topH = H * 0.56;
      var P1 = api.plot({ xlo: 0, xhi: 20, ylo: 0, yhi: 4.6, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 44, r: 16, t: 12, b: 22 } });
      P1.ctx.fillStyle = '#04070d'; P1.ctx.fillRect(0, 0, W, topH);
      P1.frame({ xlab: 'x', ylab: '√x' });
      P1.curve(f, { from: 0, to: 20, color: api.C.teal, width: 2.4 });
      var m = d(a), y0 = f(a);
      P1.curve(function (v) { return y0 + m * (v - a); }, { color: 'rgba(247,178,63,.9)', width: 1.6 });
      P1.dot(a, y0, { color: api.C.amber, r: 4.8 });
      P1.dot(a + h, f(a + h), { color: api.C.teal, r: 4.8 });
      P1.dot(a + h, y0 + m * h, { color: api.C.red, r: 4.4 });
      P1.line(a + h, f(a + h), a + h, y0 + m * h, { color: 'rgba(239,100,114,.85)', width: 1.8 });
      P1.legend([
        { c: api.C.teal, t: '√x' },
        { c: api.C.amber, t: api.t('المماس عند a', 'tangent at a') }
      ]);

      // لوحة الخطأ مقابل h على مقياس لوغاريتمي: ميل 2 يفضح رتبة h².
      var P2 = api.plot({ xlo: -2, xhi: 0.5, ylo: -9, yhi: -1, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 44, r: 16, t: 12, b: 24 } });
      P2.frame({ xlab: api.t('log₁₀ |h|', 'log₁₀ |h|'), ylab: api.t('log₁₀ الخطأ', 'log₁₀ error') });
      P2.curve(function (hh) {
        var e = Math.abs(f(a + hh) - (y0 + m * hh));
        return Math.log(Math.max(1e-9, e)) / Math.LN10;
      }, { from: -1.9, to: 0.4, color: api.C.violet, width: 2.2, samples: 200 });
      P2.vline(Math.log(Math.abs(h) || 1e-9) / Math.LN10, { color: 'rgba(247,178,63,.35)', dash: [3, 3] });

      mL.set((y0 + m * h).toFixed(6));
      mT.set(f(a + h).toFixed(6));
      mE.set(Math.abs(f(a + h) - (y0 + m * h)).toExponential(2));
      mH.set(h.toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المماس تقريب من الدرجة الأولى، وخطؤه من رتبة h² — ولهذا يتحسّن بسرعة مع تصغير h. لوحة الخطأ اللوغاريتمية تُظهر الميل 2.',
      '<b>Takeaway:</b> The tangent is a first-order approximation whose error is of order h², so it improves fast as h shrinks. The log-log error panel shows the slope of 2.'));
  }
});
