// ==========================================================================
// المحطة ٢٤ — الاشتقاق الضمني: دائرة
// x² + y² = r² ⟹ 2x + 2y·y′ = 0 ⟹ y′ = −x/y. نتحقق منها عدديًا على القوس.
// ==========================================================================
LAB.define({
  id: 'implicit-circle', num: 24, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'الاشتقاق الضمني: الدائرة', en: 'Implicit differentiation: the circle' },
  subtitle: { ar: 'الاشتقاق الضمني', en: 'Implicit differentiation' },
  card: {
    ar: 'في الدائرة y مش مكتوبة بدلالة x بشكل مباشر. لكن اشتقاق المعادلة كلها بالنسبة لـ x بيدي الميل بسهولة: −x/y.',
    en: 'On a circle, y is not written explicitly in terms of x. But differentiating the whole equation with respect to x gives the slope at once: −x/y.'
  },
  fact: {
    ar: 'نشتق طرفي x² + y² = r² بالنسبة لـ x، ونتذكر أن y دالة في x: 2x + 2y·(dy/dx) = 0، فيكون dy/dx = −x/y. لاحظ أن الميل لا يعتمد على r وحدها بل على موضع النقطة: عند أعلى الدائرة الميل صفر، وعند أقصى اليمين لا نهائي (مماس رأسي)، وفوق المحور في الربع الأول الميل سالب. النقطتان (3, 4) و (3, −4) لهما ميلان متضادان.',
    en: 'Differentiate both sides of x² + y² = r² with respect to x, remembering that y is a function of x: 2x + 2y·(dy/dx) = 0, so dy/dx = −x/y. The slope depends on where the point is, not on r alone: zero at the top, infinite at the far right (a vertical tangent), negative in the first quadrant. The points (3, 4) and (3, −4) carry opposite slopes.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك الزاوية: عند أعلى الدائرة الميل 0، وعند اليمين الميل يميل للانفجار. قارن الميل المحسوب بالقاعدة بالميل العددي على القوس.',
    en: '<b>Try this:</b> sweep the angle: the slope is 0 at the top and blows up at the right. Compare the rule\u2019s slope with the slope measured along the arc.'
  },
  source: { label: 'Implicit differentiation', url: 'https://en.wikipedia.org/wiki/Implicit_function#Implicit_differentiation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var r = 2.5, th = 0.9;                     // نصف القطر وزاوية النقطة على الدائرة

    var mX = api.metric({ label: { ar: 'الإحداثي x', en: 'x' } });
    var mY = api.metric({ label: { ar: 'الإحداثي y', en: 'y' } });
    var mS = api.metric({ label: { ar: 'الميل −x/y', en: 'slope −x/y' } });
    var mN = api.metric({ label: { ar: 'الميل العددي', en: 'measured slope' } });

    api.ui.slider(api.panel, {
      label: { ar: 'نصف القطر r', en: 'radius r' },
      min: 1, max: 3.5, step: 0.05, value: r,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { r = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الزاوية على الدائرة', en: 'angle on the circle' },
      min: 0, max: 360, step: 1, value: th * 180 / Math.PI,
      format: function (v) { return v.toFixed(0) + '°'; },
      oninput: function (v) { th = v * Math.PI / 180; draw(); }
    });

    function draw() {
      var lim = r * 1.25;
      var P = api.plot({ xlo: -lim, xhi: lim, ylo: -lim, yhi: lim, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      // الدائرة تُرسم من المعادلة نفسها: نصف أعلى ونصف أسفل.
      P.curve(function (v) { return Math.sqrt(Math.max(0, r * r - v * v)); }, { from: -r, to: r, color: api.C.teal, width: 2.4, samples: 300 });
      P.curve(function (v) { return -Math.sqrt(Math.max(0, r * r - v * v)); }, { from: -r, to: r, color: api.C.teal, width: 2.4, samples: 300 });
      var px = r * Math.cos(th), py = r * Math.sin(th);
      var slope = -px / py;                     // y′ = −x/y
      // المماس: ميله −x/y ويمر بالنقطة.
      var t = r * 0.9;
      P.line(px - t, py - t * slope, px + t, py + t * slope, { color: 'rgba(247,178,63,.95)', width: 1.7 });
      P.line(0, 0, px, py, { color: 'rgba(154,140,248,.5)', width: 1.2, dash: [4, 4] });
      P.dot(px, py, { color: api.C.amber, r: 5.4, halo: 'rgba(247,178,63,.2)' });
      P.text('r', P.X(px * 0.5), P.Y(py * 0.5) - 6, { align: 'center', color: api.C.violet });
      P.legend([
        { c: api.C.teal, t: 'x² + y² = r²' },
        { c: api.C.amber, t: api.t('الميل −x/y', 'slope −x/y'), v: isFinite(slope) ? slope.toFixed(3) : '∞' }
      ]);
      // الميل العددي على القوس: فرق مركزي على الفرع الذي تقع عليه النقطة.
      var e = 1e-5, sgn = py >= 0 ? 1 : -1;
      var arc = function (v) { return sgn * Math.sqrt(Math.max(0, r * r - v * v)); };
      var num = (arc(px + e) - arc(px - e)) / (2 * e);
      mX.set(px.toFixed(3));
      mY.set(py.toFixed(3));
      mS.set(isFinite(slope) ? slope.toFixed(3) : '∞');
      mN.set(isFinite(num) ? num.toFixed(3) : '∞');
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> اشتق المعادلة كلها بدل عزل y: 2x + 2y·y′ = 0 تعطي y′ = −x/y. الميل يتغيّر مع الموضع، ويصبح لانهائيًا عند المماس الرأسي.',
      '<b>Takeaway:</b> Differentiate the whole equation instead of solving for y: 2x + 2y·y′ = 0 gives y′ = −x/y. The slope changes with position and becomes infinite at a vertical tangent.'));
  }
});
