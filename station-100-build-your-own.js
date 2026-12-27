// ==========================================================================
// المحطة ١٠٠ — الختام: ابنِ الدالة بنفسك
// f(x) = a x³ + b x² + c x + d مع مشتقتيه وتكاملها على الرسم نفسه:
// كل أدوات المختبر في لوحة واحدة.
// ==========================================================================
LAB.define({
  id: 'build-your-own', num: 100, category: 'apps', icon: LAB.ICON.curve,
  title: { ar: 'الختام: ابنِ الدالة بنفسك', en: 'The last station: build the function yourself' },
  subtitle: { ar: 'كل الأدوات في لوحة واحدة', en: 'Every tool in one panel' },
  card: {
    ar: 'حرّك المعاملات الأربعة: تشوف الدالة ومشتقتها الأولى والثانية والمساحة تحتها في نفس اللحظة. كل محطة سابقة جزء من الصورة دي.',
    en: 'Move the four coefficients and watch the function, its first and second derivatives and the area beneath it all at once. Every earlier station is a piece of this picture.'
  },
  fact: {
    ar: 'هذه المحطة تجمع كل ما سبق. كثيرة الحدود f(x) = ax³ + bx² + cx + d لها مشتقة f′(x) = 3ax² + 2bx + c ومشتقة ثانية f″(x) = 6ax + 2b. جذور f′ هي النقاط الحرجة: بينها تتغير الدالة بين صعود وهبوط، وعندها يكون المماس أفقيًا. إشارة f″ تحدد التقوّس: موجبة يعني تحدّب لأعلى (قاع)، سالبة تحدّب لأسفل (قمة). المساحة تحت المنحنى بين حدّين هي التكامل المحدد، وقيمته قد تكون سالبة إذا كان المنحنى تحت المحور. كل هذه الأرقام محسوبة من المعاملات لحظيًا، لا مخزّنة.',
    en: 'This station gathers everything before it. The cubic f(x) = ax³ + bx² + cx + d has f′(x) = 3ax² + 2bx + c and f″(x) = 6ax + 2b. The roots of f′ are the critical points: between them the function switches between rising and falling, and there the tangent is horizontal. The sign of f″ sets the bending: positive means concave up (a valley), negative concave down (a peak). The area under the curve between two limits is the definite integral, and it is negative when the curve sits below the axis. Every number here is computed from the coefficients live, none of it is stored.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي a = 0: بتصير كثيرة حدود من الدرجة التانية و f″ ثابتة. غيّر d: المنحنى بيطلع وينزل والمساحة بتتغير معاه.',
    en: '<b>Try this:</b> set a = 0 and the cubic becomes a parabola with constant f″. Change d and the whole curve slides, taking the area with it.'
  },
  source: { label: 'Derivative — higher derivatives and shape', url: 'https://en.wikipedia.org/wiki/Derivative' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var a = 0.5, bb = -0.4, c = -1.6, d = 0.8, xp = 0.9;
    function f(x) { return ((a * x + bb) * x + c) * x + d; }
    function df(x) { return 3 * a * x * x + 2 * bb * x + c; }
    function d2f(x) { return 6 * a * x + 2 * bb; }
    // المساحة من −2 إلى 2 بصيغة مغلقة لكثيرة الحدود.
    function area(a2, b2) {
      function F(x) { return a * Math.pow(x, 4) / 4 + bb * Math.pow(x, 3) / 3 + c * x * x / 2 + d * x; }
      return F(b2) - F(a2);
    }

    var mV = api.metric({ label: { ar: 'f(x)', en: 'f(x)' } });
    var mD = api.metric({ label: { ar: 'f′(x)', en: 'f′(x)' } });
    var m2 = api.metric({ label: { ar: 'f″(x)', en: 'f″(x)' } });
    var mA = api.metric({ label: { ar: 'المساحة من −2 إلى 2', en: 'area from −2 to 2' } });

    api.ui.slider(api.panel, {
      label: { ar: 'معامل x³: a', en: 'the cubic coefficient a' },
      min: -1, max: 1, step: 0.05, value: a,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { a = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'معامل x²: b', en: 'the quadratic coefficient b' },
      min: -2, max: 2, step: 0.05, value: bb,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { bb = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'معامل x: c', en: 'the linear coefficient c' },
      min: -3, max: 3, step: 0.05, value: c,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { c = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الثابت d', en: 'the constant d' },
      min: -3, max: 3, step: 0.05, value: d,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { d = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'النقطة x', en: 'the point x' },
      min: -2, max: 2, step: 0.02, value: xp,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { xp = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -2.4, xhi: 2.4, ylo: -6, yhi: 6, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.hline(0, { color: 'rgba(140,175,215,.35)', width: 1 });
      // المساحة تحت f بين −2 و2
      P.area(f, -2, 2, { fill: 'rgba(74,168,224,.18)' });
      // الثلاث دوال
      P.curve(f, { from: -2.4, to: 2.4, color: api.C.teal, width: 2.5, samples: 400 });
      P.curve(df, { from: -2.4, to: 2.4, color: api.C.amber, width: 1.9, samples: 400 });
      P.curve(d2f, { from: -2.4, to: 2.4, color: api.C.violet, width: 1.7, dash: [5, 4], samples: 400 });
      // النقاط الحرجة: جذور f′
      var A = 3 * a, B = 2 * bb, C = c;
      var roots = [];
      if (Math.abs(A) < 1e-9) {
        if (Math.abs(B) > 1e-9) roots = [-C / B];
      } else {
        var disc = B * B - 4 * A * C;
        if (disc >= 0) {
          var sq = Math.sqrt(disc);
          roots = [(-B + sq) / (2 * A), (-B - sq) / (2 * A)];
        }
      }
      roots.forEach(function (r) {
        if (r < -2.4 || r > 2.4) return;
        P.vline(r, { color: 'rgba(91,217,122,.45)', dash: [3, 3], width: 1.2 });
        P.dot(r, f(r), { color: api.C.green, r: 4 });
      });
      // النقطة المختارة: المماس
      var x0 = xp, y0 = f(x0), m0 = df(x0);
      P.line(x0 - 1.1, y0 - 1.1 * m0, x0 + 1.1, y0 + 1.1 * m0, { color: 'rgba(234,241,250,.55)', width: 1.3 });
      P.dot(x0, y0, { color: api.C.ink, r: 4.5, halo: 'rgba(234,241,250,.15)' });

      P.legend([
        { c: api.C.teal, t: 'f(x)', v: y0.toFixed(2) },
        { c: api.C.amber, t: 'f′(x)', v: m0.toFixed(2) },
        { c: api.C.violet, t: 'f″(x)', v: d2f(x0).toFixed(2) },
        { c: api.C.green, t: api.t('نقاط حرجة', 'critical points'), v: String(roots.length) }
      ], { pos: 'tr' });

      mV.set(y0.toFixed(3));
      mD.set(m0.toFixed(3));
      m2.set(d2f(x0).toFixed(3));
      mA.set(area(-2, 2).toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الدالة ومشتقتاها والمساحة تحتها وجه واحد للشيء نفسه. غيّر معاملًا وشوف الأربعة بيتحركوا مع بعض.',
      '<b>Takeaway:</b> The function, its two derivatives and the area beneath it are one face of the same thing. Change one coefficient and watch all four move together.'));
  }
});
