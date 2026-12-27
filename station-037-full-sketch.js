// ==========================================================================
// المحطة ٣٧ — رسم منحنى كامل: قمم وقيعان وانقلاب
// f = x³ − 3x² + 1: f′ = 3x² − 6x، f″ = 6x − 6. كل النقاط المهمة تُحسب عدديًا.
// ==========================================================================
LAB.define({
  id: 'full-sketch', num: 37, category: 'apps', icon: LAB.ICON.tangent,
  title: { ar: 'رسم منحنى كامل من مشتقتيه', en: 'Sketching a curve from its derivatives' },
  subtitle: { ar: 'رسم المنحنيات', en: 'Curve sketching' },
  card: {
    ar: 'رسم المنحنى مش تخمين: المشتقة الأولى بتحدد الصعود والهبوط، والثانية بتحدد التقوّس، والاتنين مع بعض بيرسموا الشكل كله.',
    en: 'Sketching a curve is not guesswork: the first derivative gives the rises and falls, the second gives the bending, and together they draw the whole shape.'
  },
  fact: {
    ar: 'الخطوات: (1) أصفار f′ تحدد النقاط الحرجة: هنا 3x² − 6x = 0 عند x = 0 و x = 2. (2) اختبار الإشارة: صاعدة على (−∞, 0)، نازلة على (0, 2)، صاعدة على (2, ∞) — فقمة محلية عند 0 (f = 1) وقاع محلي عند 2 (f = −3). (3) f″ = 6x − 6 تنعدم عند x = 1: انقلاب، والتقعر لأسفل قبلها ولأعلى بعدها. (4) القيمة عند الانقلاب f(1) = −1، وهي ليست قمة ولا قاعًا. الرسم يعرض كل هذه النقاط محسوبة من المعادلة لا موضوعة يدويًا.',
    en: 'The steps: (1) zeros of f′ give the critical points; here 3x² − 6x = 0 at x = 0 and x = 2. (2) A sign test shows rising on (−∞, 0), falling on (0, 2), rising on (2, ∞): a local maximum at 0 with f = 1 and a local minimum at 2 with f = −3. (3) f″ = 6x − 6 vanishes at x = 1: an inflection, concave down before and up after. (4) f(1) = −1 there, neither a peak nor a trough. The drawing plots every one of these from the equation, not by hand.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك x من 0 لـ 2: المنحنى نازل والقمم والقيعان معلّمة. عند 1 بالضبط بيتغيّر التقوّس مع أن الميل سالب.',
    en: '<b>Try this:</b> move x from 0 to 2: the curve falls between the marked peak and trough, and at exactly 1 the bending changes while the slope stays negative.'
  },
  source: { label: 'Curve sketching with derivatives', url: 'https://en.wikipedia.org/wiki/Derivative_test' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var x = 2.4;
    function f(v) { return v * v * v - 3 * v * v + 1; }
    function d(v) { return 3 * v * v - 6 * v; }
    function dd(v) { return 6 * v - 6; }

    var mF = api.metric({ label: { ar: 'قيمة f', en: 'value f' } });
    var mD = api.metric({ label: { ar: 'الميل f′', en: 'slope f′' } });
    var mC = api.metric({ label: { ar: 'التقعر f″', en: 'bend f″' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -1.4, max: 3.6, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -1.4, xhi: 3.6, ylo: -5, yhi: 5, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      P.curve(f, { color: api.C.teal, width: 2.6 });
      // النقاط الحرجة محسوبة من جذور f′ (بحث ثنائي على شبكة).
      var crit = [];
      for (var k = -140; k < 360; k++) {
        var a1 = k / 100, b1 = (k + 1) / 100;
        if (d(a1) * d(b1) < 0) {
          var lo = a1, hi = b1;
          for (var j = 0; j < 40; j++) { var m = (lo + hi) / 2; if (d(lo) * d(m) <= 0) hi = m; else lo = m; }
          crit.push((lo + hi) / 2);
        }
      }
      crit.forEach(function (z) {
        var kind = dd(z) < 0 ? api.t('قمة', 'max') : api.t('قاع', 'min');
        P.dot(z, f(z), { color: dd(z) < 0 ? api.C.violet : api.C.green, r: 5 });
        P.text(kind, P.X(z) + 7, P.Y(f(z)) + (dd(z) < 0 ? -10 : 16), { color: dd(z) < 0 ? api.C.violet : api.C.green });
      });
      // نقطة الانقلاب: جذر f″
      P.vline(1, { color: 'rgba(239,100,114,.45)', dash: [4, 4] });
      P.dot(1, f(1), { color: api.C.red, r: 4.6 });
      P.text(api.t('انقلاب', 'inflection'), P.X(1) + 8, P.Y(f(1)) + 16, { color: api.C.red });

      var y0 = f(x), m = d(x);
      P.line(x - 0.6, y0 - 0.6 * m, x + 0.6, y0 + 0.6 * m, { color: 'rgba(247,178,63,.95)', width: 1.6 });
      P.dot(x, y0, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      P.legend([
        { c: api.C.teal, t: 'f = x³ − 3x² + 1' },
        { c: api.C.violet, t: api.t('قمة محلية (0, 1)', 'local max (0, 1)') },
        { c: api.C.green, t: api.t('قاع محلي (2, −3)', 'local min (2, −3)') },
        { c: api.C.red, t: api.t('انقلاب (1, −1)', 'inflection (1, −1)') }
      ], { pos: 'bl' });

      mF.set(y0.toFixed(3));
      mD.set(m.toFixed(3));
      mC.set(dd(x).toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> أصفار f′ تعطي القمم والقيعان، وأصفار f″ تعطي الانقلاب. ثلاث نقاط محسوبة ترسم شكل المنحنى كله بلا تخمين.',
      '<b>Takeaway:</b> Zeros of f′ give the peaks and troughs, zeros of f″ the inflections. Three computed points draw the whole shape without guesswork.'));
  }
});
