// ==========================================================================
// المحطة ٣٤ — التحسين: أقرب نقطة على منحنى
// المسافة من P(3, 1) إلى (x, x²): d² = (x−3)² + (x²−1)². أقل مسافة عند d²′ = 0.
// ==========================================================================
LAB.define({
  id: 'closest-point', num: 34, category: 'apps', icon: LAB.ICON.area,
  title: { ar: 'التحسين: أقرب نقطة على منحنى', en: 'Optimisation: the closest point on a curve' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'لو عايز أقرب نقطة على القطع المكافئ لنقطة ثابتة، المسافة نفسها مش سهلة، لكن مربعها سهل. تصغير المربع = تصغير المسافة، والمشتقة بتلاقي النقطة.',
    en: 'The closest point on a parabola to a fixed point: the distance itself is awkward, but its square is easy. Minimising the square minimises the distance, and the derivative finds the point.'
  },
  fact: {
    ar: 'المسافة من P(3, 1) إلى النقطة (x, x²) هي √((x−3)² + (x²−1)²). بدل تصغير الجذر نصغّر مربعه: f(x) = (x−3)² + (x²−1)²، ومشتقتها 4x³ − 2x − 6. عند الحل x ≈ 1.29 يكون المستقيم الواصل عموديًا على المماس: ميل الواصل × ميل المماس = −1، وهذه هي الحالة الهندسية الدنيا. لاحظ أن تصغير d² بدل d صحيح لأن الجذر دالة متزايدة.',
    en: 'The distance from P(3, 1) to the point (x, x²) is √((x−3)² + (x²−1)²). Rather than minimise the root, minimise the square: f(x) = (x−3)² + (x²−1)², with derivative 4x³ − 2x − 6. At the solution x ≈ 1.29 the joining segment is perpendicular to the tangent, so the two slopes multiply to −1 — the geometric condition for a minimum. Minimising d² instead of d is valid because the root is increasing.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك x حوالين 1.3 وشوف المسافة بتنزل لأقل قيمة ثم ترجع تزيد. عندها ميل الواصل × ميل المماس = −1.',
    en: '<b>Try this:</b> sweep x around 1.3 and the distance falls to a minimum then rises. At that point the segment slope times the tangent slope is −1.'
  },
  source: { label: 'Optimisation — distance to a curve', url: 'https://en.wikipedia.org/wiki/Optimization_problem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66, onDraw: function () { draw(); } });
    var x = 0.4, px = 3, py = 1;
    function f(v) { return (v - px) * (v - px) + (v * v - py) * (v * v - py); }
    // أقل قيمة: بحث ثنائي على المشتقة 4x³ − 2x − 6 في [0, 3].
    function df(v) { return 4 * v * v * v - 2 * v - 6; }
    var a = 0, b = 3;
    for (var i = 0; i < 60; i++) { var m = (a + b) / 2; if (df(m) < 0) a = m; else b = m; }
    var xBest = (a + b) / 2;

    var mX = api.metric({ label: { ar: 'الموضع x', en: 'position x' } });
    var mD = api.metric({ label: { ar: 'المسافة d', en: 'distance d' } });
    var mQ = api.metric({ label: { ar: 'مربع المسافة d²', en: 'squared distance d²' } });
    var mP = api.metric({ label: { ar: 'حاصل ضرب الميلين', en: 'product of slopes' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x على القطع', en: 'position x on the parabola' },
      min: -1.5, max: 3, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, topH = H * 0.58;
      var P1 = api.plot({ xlo: -2, xhi: 4.4, ylo: -1.4, yhi: 6, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 34, r: 16, t: 12, b: 22 } });
      P1.ctx.fillStyle = '#04070d'; P1.ctx.fillRect(0, 0, W, topH);
      P1.frame({ xlab: 'x', ylab: 'y' });
      P1.curve(function (v) { return v * v; }, { color: api.C.teal, width: 2.4 });
      P1.dot(px, py, { color: api.C.red, r: 5 });
      P1.text('P', P1.X(px) + 8, P1.Y(py) - 4, { color: api.C.red });
      var qy = x * x;
      P1.line(px, py, x, qy, { color: 'rgba(247,178,63,.95)', width: 1.8 });
      P1.dot(x, qy, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      // المماس عند النقطة، لإظهار التعامد عند الحل.
      var m2 = 2 * x;
      P1.line(x - 0.9, qy - 0.9 * m2, x + 0.9, qy + 0.9 * m2, { color: 'rgba(154,140,248,.8)', width: 1.4 });
      P1.dot(xBest, xBest * xBest, { color: api.C.green, r: 4.4 });

      var P2 = api.plot({ xlo: -1.5, xhi: 3, ylo: 0, yhi: 40, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 34, r: 16, t: 12, b: 24 } });
      P2.frame({ xlab: 'x', ylab: 'd²' });
      P2.curve(f, { color: api.C.violet, width: 2.2, samples: 240 });
      P2.dot(xBest, f(xBest), { color: api.C.green, r: 4.6 });
      P2.vline(xBest, { color: 'rgba(91,217,122,.55)', dash: [4, 4] });
      P2.text(api.t('أقل مسافة عند ', 'closest at ') + api.n('x = ' + xBest.toFixed(3)), P2.X(xBest) + 8, P2.Y(f(xBest)) - 6, { color: api.C.green, dir: 'ltr' });
      P2.dot(x, f(x), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });

      var d = Math.hypot(x - px, qy - py);
      var segSlope = (qy - py) / ((x - px) || 1e-9);
      mX.set(x.toFixed(2));
      mD.set(d.toFixed(3));
      mQ.set(f(x).toFixed(3));
      mP.set((segSlope * m2).toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> تصغير مربع المسافة أسهل من المسافة ويؤدي لنفس النقطة. عند الحل يكون الواصل عموديًا على المماس: ميل × ميل = −1.',
      '<b>Takeaway:</b> Minimising the squared distance is easier than the distance and gives the same point. At the solution the segment is perpendicular to the tangent: the two slopes multiply to −1.'));
  }
});
