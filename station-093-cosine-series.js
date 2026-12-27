// ==========================================================================
// المحطة ٩٣ — متسلسلة جيب التمام Σ (−1)ᵏ x²ᵏ/(2k)!
// cos x = 1 − x²/2! + x⁴/4! − …، وكل حدين بيزيدوا المدى اللي التقريب شغال فيه.
// ==========================================================================
LAB.define({
  id: 'cos-series', num: 93, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'متسلسلة cos x: كثيرة حدود بتلفّ حوالين الموجة', en: 'The series for cos x: a polynomial that hugs the wave' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'جيب التمام دالة بتتكرر، لكن متسلسلتها كثيرة حدود. كل حد جديد بيوسّع المدى اللي بتحاكي فيه الموجة.',
    en: 'Cosine repeats forever, yet its series is a polynomial. Each new term widens the stretch where the polynomial tracks the wave.'
  },
  fact: {
    ar: 'متسلسلة ماكلورين لجيب التمام هي cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + … . الحدود الفردية كلها غائبة لأن cos دالة زوجية، والإشارات تتبادل. اختبار النسبة يعطي x²/((2k+1)(2k+2)) ← 0، فنصف قطر التقارب لانهائي. لكن "التقارب" لا يعني "التقريب جيد في كل مكان": عند n = 2 (ثلاثة حدود) كثيرة الحدود جيدة حتى x ≈ 1.5 وتنحرف بعدها بسرعة، وكل حدين إضافيين يوسّعان المدى. لذلك نستخدم عددًا صغيرًا من الحدود قرب الصفر وعددًا أكبر بعيدًا عنه.',
    en: 'The Maclaurin series for cosine is cos x = 1 − x²/2! + x⁴/4! − x⁶/6! + … . All the odd terms are missing because cos is even, and the signs alternate. The ratio test gives x²/((2k+1)(2k+2)) → 0, so the radius of convergence is infinite. But "convergent" does not mean "accurate everywhere": at n = 2 (three terms) the polynomial is good out to x ≈ 1.5 and then swings away fast, and every two extra terms widen the range. That is why we use a few terms near zero and more terms farther out.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند x = 3.14 خلّي n = 2: التقريب بعيد جدًا. زوّد لحد n = 10: بيلتصق بالموجة.',
    en: '<b>Try this:</b> at x = 3.14 with n = 2 the approximation is far off. Raise n to 10 and it sticks to the wave.'
  },
  source: { label: 'Taylor series — trigonometric examples', url: 'https://en.wikipedia.org/wiki/Taylor_series' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var xv = 2.4, n = 3;
    // الحد k يُبنى من الحد السابق: t ← t · (−x²)/((2k−1)(2k)).
    function ser(x, nn) {
      var s = 1, t = 1;
      for (var k = 1; k <= nn; k++) { t *= -(x * x) / ((2 * k - 1) * (2 * k)); s += t; }
      return s;
    }

    var mE = api.metric({ label: { ar: 'cos x الدقيق', en: 'the exact cos x' } });
    var mS = api.metric({ label: { ar: 'المتسلسلة', en: 'the series' } });
    var mG = api.metric({ label: { ar: 'الخطأ', en: 'the error' } });
    var mT = api.metric({ label: { ar: 'آخر حد', en: 'the last term' } });

    api.ui.slider(api.panel, {
      label: { ar: 'قيمة x', en: 'value x' },
      min: -6, max: 6, step: 0.01, value: xv,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { xv = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحدود n', en: 'number of terms n' },
      min: 0, max: 12, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -6.2, xhi: 6.2, ylo: -2.3, yhi: 2.3, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.hline(0, { color: 'rgba(140,175,215,.30)', width: 1 });
      P.curve(Math.cos, { from: -6.2, to: 6.2, color: api.C.teal, width: 2.4, samples: 420 });
      P.curve(function (t) { return ser(t, n); }, { from: -6.2, to: 6.2, color: api.C.amber, width: 2.1, samples: 420 });
      P.vline(xv, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.dot(xv, Math.cos(xv), { color: api.C.teal, r: 4.5 });
      P.dot(xv, ser(xv, n), { color: api.C.amber, r: 4.5 });
      P.legend([
        { c: api.C.teal, t: api.t('cos x', 'cos x') },
        { c: api.C.amber, t: api.t('المتسلسلة', 'the series'), v: 'n = ' + n }
      ], { pos: 'tr' });

      var last = n === 0 ? 1 : ser(xv, n) - ser(xv, n - 1);
      mE.set(Math.cos(xv).toFixed(6));
      mS.set(ser(xv, n).toFixed(6));
      mG.set(api.sci(Math.abs(Math.cos(xv) - ser(xv, n)), 2));
      mT.set(api.sci(Math.abs(last), 2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كثيرة حدود تقدر تحاكي موجة، لكن مدى الدقة بيكبر مع عدد الحدود. التقارب لا يعني الدقة في كل مكان.',
      '<b>Takeaway:</b> A polynomial can track a wave, but the accurate range grows with the number of terms. Convergent does not mean accurate everywhere.'));
  }
});
