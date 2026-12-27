// ==========================================================================
// المحطة ٤١ — نظرية القيمة المتوسطة: القاطع والمماس المتوازيان
// f = x³ − 3x + 1 على [0, 2]: ميل القاطع 1، ويوجد c بحيث f′(c) = 1.
// ==========================================================================
LAB.define({
  id: 'mvt', num: 41, category: 'apps', icon: LAB.ICON.tangent,
  title: { ar: 'القيمة المتوسطة: مماس موازٍ للقاطع', en: 'Mean value: a tangent parallel to the secant' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'لو قطعت مسافة بين نقطتين على منحنى، فيه نقطة في النص ميل المماس عندها يساوي ميل الوتر بين النقطتين بالضبط. دي نظرية القيمة المتوسطة.',
    en: 'Travel between two points on a curve and there is a point in between whose tangent slope equals the slope of the chord joining them. That is the mean value theorem.'
  },
  fact: {
    ar: 'إذا كانت f متصلة على [a, b] وقابلة للاشتقاق على (a, b)، ف يوجد c في (a, b) بحيث f′(c) = (f(b) − f(a))/(b − a). هنا f = x³ − 3x + 1 على [0, 2]: ميل القاطع = (3 − 1)/2 = 1، ونحل 3c² − 3 = 1 فنحصل على c = 2/√3 ≈ 1.155 داخل الفترة. النظرية لا تقول إن c وحيدة (قد تكون أكثر)، لكنها تضمن واحدة على الأقل — وهي أساس إثبات أن f′ > 0 تعني تزايدًا.',
    en: 'If f is continuous on [a, b] and differentiable on (a, b), some c in (a, b) satisfies f′(c) = (f(b) − f(a))/(b − a). Here f = x³ − 3x + 1 on [0, 2]: the secant slope is (3 − 1)/2 = 1, and 3c² − 3 = 1 gives c = 2/√3 ≈ 1.155 inside the interval. The theorem does not promise uniqueness (there may be several), only at least one, and it is the reason f′ > 0 implies increasing.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك c: عند 1.155 المماس بيبقى موازٍ للقاطع تمامًا، والفرق بين الميلين صفر.',
    en: '<b>Try this:</b> move c: at 1.155 the tangent is exactly parallel to the secant and the difference between the slopes is zero.'
  },
  source: { label: 'Mean value theorem', url: 'https://en.wikipedia.org/wiki/Mean_value_theorem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var A = 0, B = 2, c = 0.6;
    function f(v) { return v * v * v - 3 * v + 1; }
    function d(v) { return 3 * v * v - 3; }
    var sec = (f(B) - f(A)) / (B - A);
    // حل f′(c) = sec على الفترة: 3c² − 3 = sec
    var cStar = Math.sqrt((sec + 3) / 3);

    var mS = api.metric({ label: { ar: 'ميل القاطع', en: 'secant slope' } });
    var mD = api.metric({ label: { ar: 'ميل المماس عند c', en: 'tangent slope at c' } });
    var mE = api.metric({ label: { ar: 'الفرق', en: 'gap' } });

    api.ui.slider(api.panel, {
      label: { ar: 'النقطة c', en: 'the point c' },
      min: A, max: B, step: 0.005, value: c,
      format: function (v) { return v.toFixed(3); },
      oninput: function (v) { c = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: A - 0.2, xhi: B + 0.2, ylo: -1.5, yhi: 4, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      P.curve(f, { from: A, to: B, color: api.C.teal, width: 2.6 });
      // الوتر بين طرفي الفترة
      P.line(A, f(A), B, f(B), { color: api.C.red, width: 1.8, dash: [5, 4] });
      P.dot(A, f(A), { color: api.C.red, r: 4 });
      P.dot(B, f(B), { color: api.C.red, r: 4 });
      // المماس عند c
      var y0 = f(c), m = d(c);
      P.line(c - 1.0, y0 - 1.0 * m, c + 1.0, y0 + 1.0 * m, { color: 'rgba(247,178,63,.95)', width: 1.8 });
      P.dot(c, y0, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      // النقطة التي تضمنها النظرية
      P.vline(cStar, { color: 'rgba(91,217,122,.6)', dash: [4, 4] });
      P.dot(cStar, f(cStar), { color: api.C.green, r: 4.6 });
      P.text(api.t('c المضمونة', 'guaranteed c'), P.X(cStar) + 6, P.Y(f(cStar)) + 16, { color: api.C.green, dir: 'ltr' });
      P.legend([
        { c: api.C.red, t: api.t('القاطع', 'secant'), v: sec.toFixed(3) },
        { c: api.C.amber, t: api.t('المماس عند c', 'tangent at c'), v: m.toFixed(3) }
      ]);

      mS.set(sec.toFixed(3));
      mD.set(m.toFixed(3));
      mE.set(Math.abs(m - sec).toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> فيه دائمًا نقطة c يكون فيها المماس موازيًا للقاطع. النظرية تضمن الوجود لا الوحدة، وهي أساس كل استنتاج من إشارة المشتقة.',
      '<b>Takeaway:</b> There is always a point c where the tangent is parallel to the secant. The theorem guarantees existence, not uniqueness, and it underpins every conclusion drawn from the sign of a derivative.'));
  }
});
