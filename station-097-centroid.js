// ==========================================================================
// المحطة ٩٧ — مركز كتلة صفيحة
// x̄ = ∫x·f / ∫f و ȳ = ½∫f² / ∫f: كل إحداثي نسبة تكاملين.
// ==========================================================================
LAB.define({
  id: 'centroid', num: 97, category: 'integral', icon: LAB.ICON.area,
  title: { ar: 'مركز الكتلة: نقطة واحدة تمثّل الشكل كله', en: 'Centre of mass: one point that stands for the whole shape' },
  subtitle: { ar: 'تطبيقات التكامل', en: 'Applications of integration' },
  card: {
    ar: 'الشكل المفلطح له مركز ثقل واحد. إحداثياته متوسطات موزونة بالمساحة، والتكامل هو اللي بيحسبها.',
    en: 'A flat shape has one balance point. Its coordinates are averages weighted by area, and the integral computes them.'
  },
  fact: {
    ar: 'لصفيحة رقيقة تحدها الدالة f(x) فوق المحور الأفقي بين 0 و b، المساحة A = ∫f dx، والإحداثي الأفقي للمركز x̄ = (1/A)∫x·f dx، والرأسي ȳ = (1/A)∫½f² dx. الفكرة أن كل شريحة رأسية عرضها dx وارتفاعها f(x) كتلتها f(x)dx ومركزها عند (x, f(x)/2)، فنجمع مواضع الشرائح موزونة بكتلها. النتيجة: ȳ دائمًا أقل من أقصى ارتفاع، لأن الكتلة موزعة على كل الارتفاعات لا عند القمة. الشكل المتماثل حول محور يكون x̄ على المحور مباشرة.',
    en: 'For a thin plate bounded by f(x) above the horizontal axis between 0 and b, the area is A = ∫f dx, the horizontal coordinate of the centre is x̄ = (1/A)∫x·f dx, and the vertical one is ȳ = (1/A)∫½f² dx. The idea: each vertical strip of width dx and height f(x) has mass f(x)dx and its own centre at (x, f(x)/2), so we average the strip positions weighted by their masses. One consequence: ȳ always lies below the maximum height, because mass is spread through all heights, not piled at the top. A shape symmetric about an axis has x̄ right on that axis.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> مدّ b لليمين: x̄ بيتحرك ببطء لأن الذيل خفيف. لاحظ إن ȳ دايمًا أقل من نص أقصى ارتفاع.',
    en: '<b>Try this:</b> stretch b to the right and x̄ creeps along slowly because the tail is light. Note that ȳ always sits below half the peak height.'
  },
  source: { label: 'Centroid', url: 'https://en.wikipedia.org/wiki/Centroid' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var b = 3.2, sx = 1.4, A0 = 3;
    function f(x) { return A0 * Math.exp(-x); }
    // تكامل سمبسون: دقيق بما يكفي لهذه الدوال الملساء.
    function simp(g, a, z, N) {
      N = N || 240; if (N % 2) N++;
      var h = (z - a) / N, s = g(a) + g(z);
      for (var i = 1; i < N; i++) s += g(a + i * h) * (i % 2 ? 4 : 2);
      return s * h / 3;
    }

    var mAr = api.metric({ label: { ar: 'المساحة', en: 'the area' } });
    var mXb = api.metric({ label: { ar: 'x̄', en: 'x̄' } });
    var mYb = api.metric({ label: { ar: 'ȳ', en: 'ȳ' } });
    var mPk = api.metric({ label: { ar: 'أقصى ارتفاع', en: 'the peak height' } });

    api.ui.slider(api.panel, {
      label: { ar: 'نهاية الشكل b', en: 'the shape ends at b' },
      min: 0.6, max: 5.5, step: 0.05, value: b,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { b = v; sx = Math.min(sx, b * 0.96); draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'موضع الشريحة x', en: 'the strip at x' },
      min: 0, max: 5.5, step: 0.05, value: sx,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { sx = Math.min(v, b); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.3, xhi: 5.8, ylo: -0.5, yhi: 3.5, pad: { l: 42, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      var A = simp(f, 0, b), Mx = simp(function (x) { return x * f(x); }, 0, b);
      var My = simp(function (x) { return 0.5 * f(x) * f(x); }, 0, b);
      var xc = Mx / A, yc = My / A;
      // المنطقة بعد الإطار (frame يعيد طلاء الخلفية)
      P.area(f, 0, b, { fill: 'rgba(74,168,224,.20)' });
      // الشريحة الرأسية عند x
      if (sx > 0.001) {
        P.rect(sx, sx + 0.14, 0, f(sx), { fill: 'rgba(247,178,63,.45)', stroke: 'rgba(247,178,63,.9)' });
        P.dot(sx + 0.07, f(sx) / 2, { color: api.C.amber, r: 3.4 });
      }
      P.curve(f, { from: 0, to: 5.6, color: api.C.blue, width: 2.4, samples: 260 });
      // المركز: خطوط مساعدة إلى المحورين
      P.vline(xc, { from: 0, to: yc, color: 'rgba(239,100,114,.6)', dash: [4, 4], width: 1.2 });
      P.hline(yc, { from: 0, to: xc, color: 'rgba(239,100,114,.6)', dash: [4, 4], width: 1.2 });
      P.dot(xc, yc, { color: api.C.red, r: 6, halo: 'rgba(239,100,114,.20)' });
      P.text('(' + xc.toFixed(2) + ', ' + yc.toFixed(2) + ')', P.X(xc), P.Y(yc) - 12, { align: 'center', dir: 'ltr', color: api.C.red });
      P.legend([
        { c: api.C.blue, t: api.t('المنحنى f', 'the curve f') },
        { c: api.C.amber, t: api.t('شريحة', 'a strip'), v: 'dx' },
        { c: api.C.red, t: api.t('المركز', 'the centre') }
      ], { pos: 'tr' });

      mAr.set(A.toFixed(4));
      mXb.set(xc.toFixed(4));
      mYb.set(yc.toFixed(4));
      mPk.set(f(0).toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المركز متوسط موزون: كل شريحة بكتلتها وموضعها. ȳ = ½∫f²/∫f أقل من نص الارتفاع الأقصى.',
      '<b>Takeaway:</b> The centre is a weighted average: each strip contributes its mass and its position. ȳ = ½∫f²/∫f sits below half the peak.'));
  }
});
