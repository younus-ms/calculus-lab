// ==========================================================================
// المحطة ٩٩ — الكسور الجزئية: تفكيك المقام
// 1/(x² − 1) = ½/(x − 1) − ½/(x + 1)، فالتكامل = ½ ln|(x − 1)/(x + 1)|.
// ==========================================================================
LAB.define({
  id: 'partial-fractions', num: 99, category: 'integral', icon: LAB.ICON.area,
  title: { ar: 'الكسور الجزئية: فكّك المقام تكامل', en: 'Partial fractions: split the denominator, finish the integral' },
  subtitle: { ar: 'تطبيقات التكامل', en: 'Applications of integration' },
  card: {
    ar: 'لو المقام اتفكك لعوامل، الكسر بيتقسم لكسرين بسيطين، وكل واحد بيتكامل لوغاريتم.',
    en: 'If the denominator factors, the fraction splits into simple pieces, and each piece integrates to a logarithm.'
  },
  fact: {
    ar: 'الكسر 1/(x² − 1) مقامه (x − 1)(x + 1)، فنكتبه ½/(x − 1) − ½/(x + 1). كل جزء صورته u′/u فيتكامل إلى لوغاريتم، والنتيجة ½ln|x − 1| − ½ln|x + 1| = ½ln|(x − 1)/(x + 1)|. هذه الطريقة تعمل مع كل مقام يتفكك لعوامل خطية مختلفة، ومع العوامل المكررة نضيف كسورًا لكل قوة، ومع العوامل التربيعية غير القابلة للتفكيك يظهر قوس ظل. قيمتها العملية أن التكامل العددي والتكامل المغلق يعطيان نفس الرقم، وهذا ما تقارنه اللوحة.',
    en: 'The fraction 1/(x² − 1) has denominator (x − 1)(x + 1), so we write it as ½/(x − 1) − ½/(x + 1). Each piece has the form u′/u and integrates to a logarithm, giving ½ln|x − 1| − ½ln|x + 1| = ½ln|(x − 1)/(x + 1)|. The method handles any denominator that factors into distinct linear factors; repeated factors get a term per power, and irreducible quadratics bring in an arctangent. Its practical value is that the numerical integral and the closed form agree, which is what the panel compares.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> مدّ b: التكامل يقترب من ½ln 3 ≈ 0.5493. الفرق بين العددي والمغلق صفر تقريبًا.',
    en: '<b>Try this:</b> stretch b and the integral approaches ½ln 3 ≈ 0.5493. The gap between the numerical and closed forms is essentially zero.'
  },
  source: { label: 'Partial fractions in integration', url: 'https://en.wikipedia.org/wiki/Partial_fraction_decomposition' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var b = 3.4;
    function f(x) { return 1 / (x * x - 1); }
    function closed(z) { return 0.5 * Math.log(Math.abs((z - 1) / (z + 1))); }
    function simp(g, a, z, N) {
      N = N || 600; if (N % 2) N++;
      var h = (z - a) / N, s = g(a) + g(z);
      for (var i = 1; i < N; i++) s += g(a + i * h) * (i % 2 ? 4 : 2);
      return s * h / 3;
    }

    var mN = api.metric({ label: { ar: 'تكامل عددي', en: 'numerical integral' } });
    var mC = api.metric({ label: { ar: 'الصيغة المغلقة', en: 'the closed form' } });
    var mD = api.metric({ label: { ar: 'الفرق', en: 'the difference' } });
    var mL = api.metric({ label: { ar: 'النهاية ½ln 3', en: 'the limit ½ln 3' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الحد الأعلى b', en: 'the upper limit b' },
      min: 2, max: 6, step: 0.05, value: b,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { b = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: 0.98, xhi: 6.2, ylo: -2.4, yhi: 2.4, pad: { l: 46, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.area(f, 2, b, { fill: 'rgba(74,168,224,.26)' });
      P.vline(1, { color: 'rgba(239,100,114,.65)', dash: [4, 4], width: 1.3 });
      P.text('x = 1', P.X(1) + 7, P.gy1 + 16, { align: 'left', dir: 'ltr', color: api.C.red });
      P.curve(f, { from: 1.03, to: 6.2, color: api.C.teal, width: 2.3, samples: 420 });
      P.hline(0, { color: 'rgba(140,175,215,.30)', width: 1 });
      P.vline(b, { color: 'rgba(147,166,192,.45)', dash: [3, 3] });
      P.text('b = ' + b.toFixed(2), P.X(b) - 4, P.gy0 - 8, { align: 'right', dir: 'ltr', color: api.C.muted });
      P.legend([
        { c: api.C.blue, t: api.t('المساحة من 2 إلى b', 'the area from 2 to b') },
        { c: api.C.teal, t: api.t('1/(x² − 1)', '1/(x² − 1)') }
      ], { pos: 'tr' });

      var num = simp(f, 2, b), cl = closed(b) - closed(2);
      mN.set(num.toFixed(6));
      mC.set(cl.toFixed(6));
      mD.set(Math.abs(num - cl).toExponential(2));
      mL.set((0.5 * Math.log(3)).toFixed(6));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> تفكيك المقام يحوّل الكسر لكسور بسيطة، وكل واحد بيتكامل لوغاريتم. العددي والمغلق بيتفقان.',
      '<b>Takeaway:</b> Factoring the denominator breaks the fraction into simple pieces, each integrating to a log. Numerical and closed forms agree.'));
  }
});
