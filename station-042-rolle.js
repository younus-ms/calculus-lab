// ==========================================================================
// المحطة ٤٢ — نظرية رول: نفس الارتفاع يعني مماسًا أفقيًا
// f = x² − 4x + 3 على [1, 3]: f(1) = f(3) = 0، ف يوجد c = 2 بـ f′(c) = 0.
// ==========================================================================
LAB.define({
  id: 'rolle', num: 42, category: 'apps', icon: LAB.ICON.tangent,
  title: { ar: 'نظرية رول: نفس الارتفاع', en: 'Rolle\u2019s theorem: same height, flat tangent' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'لو بدأت وانتهيت على نفس الارتفاع، لازم تكون وقفت لحظة عند قمة أو قاع — أي مماس أفقي في مكان ما في النص.',
    en: 'Start and finish at the same height and somewhere in between you must have paused at a peak or a trough: a horizontal tangent.'
  },
  fact: {
    ar: 'نظرية رول حالة خاصة من نظرية القيمة المتوسطة: إذا كان f(a) = f(b) فإن ميل القاطع صفر، ف يوجد c بـ f′(c) = 0. هنا f = x² − 4x + 3 على [1, 3]، و f(1) = f(3) = 0، و f′ = 2x − 4 تنعدم عند c = 2 بالضبط — وهو قاع المنحنى. النظرية تفشل بدون الاتصال أو بدون الاشتقاق: دالة |x| على [−1, 1] لها نفس الارتفاع عند الطرفين، لكن لا يوجد أي مماس أفقي.',
    en: 'Rolle\u2019s theorem is the mean value theorem with f(a) = f(b): the secant slope is zero, so some c has f′(c) = 0. Here f = x² − 4x + 3 on [1, 3] has f(1) = f(3) = 0 and f′ = 2x − 4 vanishing at c = 2 exactly, the bottom of the curve. The theorem fails without continuity or differentiability: |x| on [−1, 1] has equal endpoint heights yet no horizontal tangent anywhere.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك c: عند 2 الميل صفر والمنحنى في قاعه. في أي مكان تاني الميل مش صفر.',
    en: '<b>Try this:</b> move c: at 2 the slope is zero and the curve sits at its bottom. Everywhere else the slope is nonzero.'
  },
  source: { label: "Rolle's theorem", url: 'https://en.wikipedia.org/wiki/Rolle%27s_theorem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var A = 1, B = 3, c = 1.4;
    function f(v) { return v * v - 4 * v + 3; }
    function d(v) { return 2 * v - 4; }

    var mF = api.metric({ label: { ar: 'قيمة f(c)', en: 'value f(c)' } });
    var mD = api.metric({ label: { ar: 'الميل f′(c)', en: 'slope f′(c)' } });

    api.ui.slider(api.panel, {
      label: { ar: 'النقطة c', en: 'the point c' },
      min: A, max: B, step: 0.005, value: c,
      format: function (v) { return v.toFixed(3); },
      oninput: function (v) { c = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: 0.6, xhi: 3.4, ylo: -1.6, yhi: 1.4, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      P.curve(f, { from: 0.6, to: 3.4, color: api.C.teal, width: 2.6 });
      // الوتر الأفقي بين الطرفين
      P.line(A, f(A), B, f(B), { color: api.C.red, width: 1.8, dash: [5, 4] });
      P.dot(A, f(A), { color: api.C.red, r: 4 });
      P.dot(B, f(B), { color: api.C.red, r: 4 });
      P.vline(A, { color: 'rgba(147,166,192,.35)', dash: [4, 4] });
      P.vline(B, { color: 'rgba(147,166,192,.35)', dash: [4, 4] });
      var y0 = f(c), m = d(c);
      P.line(c - 0.7, y0 - 0.7 * m, c + 0.7, y0 + 0.7 * m, { color: 'rgba(247,178,63,.95)', width: 1.8 });
      P.dot(c, y0, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      P.vline(2, { color: 'rgba(91,217,122,.6)', dash: [4, 4] });
      P.dot(2, f(2), { color: api.C.green, r: 4.6 });
      P.text(api.t('المماس الأفقي المضمون', 'the guaranteed flat tangent'), P.X(2) + 6, P.Y(f(2)) + 18, { color: api.C.green });
      P.legend([
        { c: api.C.red, t: 'f(1) = f(3) = 0' },
        { c: api.C.amber, t: api.t('الميل عند c', 'slope at c'), v: m.toFixed(3) }
      ], { pos: 'tr' });

      mF.set(y0.toFixed(3));
      mD.set(m.toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> تساوي الارتفاع عند الطرفين يفرض وجود نقطة بمماس أفقي. الشرط الضروري هو الاتصال والاشتقاق، وبدونهم تسقط النظرية.',
      '<b>Takeaway:</b> Equal endpoint heights force a horizontal tangent somewhere inside. Continuity and differentiability are what the theorem needs; without them it fails.'));
  }
});
