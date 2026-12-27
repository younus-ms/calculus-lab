// ==========================================================================
// المحطة ٣٦ — التقعر والمشتقة الثانية
// f = x³ − 3x²: f″ = 6x − 6. فوق الصفر التقعر لأعلى، وتحته لأسفل، والصفر نقطة انقلاب.
// ==========================================================================
LAB.define({
  id: 'concavity', num: 36, category: 'apps', icon: LAB.ICON.tangent,
  title: { ar: 'التقعر والمشتقة الثانية', en: 'Concavity and the second derivative' },
  subtitle: { ar: 'رسم المنحنيات', en: 'Curve sketching' },
  card: {
    ar: 'المشتقة الأولى بتقول هل المنحنى بيصعد ولا بينزل. المشتقة الثانية بتقول هل بيتقوّس لأعلى ولا لأسفل — أي هل الميل نفسه بيزيد ولا بيقل.',
    en: 'The first derivative says whether the curve rises or falls. The second says which way it bends: whether the slope itself is increasing or decreasing.'
  },
  fact: {
    ar: 'إذا كانت f″ > 0 كان المنحنى مقعّرًا لأعلى (كالكأس)، وإذا كانت f″ < 0 كان مقعّرًا لأسفل (كالقبة). النقطة التي تتغيّر عندها إشارة f″ هي نقطة انقلاب. هنا f = x³ − 3x²، فـ f′ = 3x² − 6x و f″ = 6x − 6: التقعر لأسفل على x < 1 ولأعلى على x > 1، والانقلاب عند x = 1. لاحظ أن f′ عند x = 1 تساوي −3، أي أن المنحنى ينزل هناك ومع ذلك يغيّر اتجاه تقعّره.',
    en: 'If f″ > 0 the curve is concave up (like a cup); if f″ < 0 it is concave down (like a dome). A point where the sign of f″ changes is an inflection point. Here f = x³ − 3x², so f′ = 3x² − 6x and f″ = 6x − 6: concave down for x < 1, concave up for x > 1, with the inflection at x = 1. Note that f′(1) = −3, so the curve is falling there while changing the direction it bends.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك x عبر 1 وشوف لون المنطقة بيتغيّر والميل بيستمر في النزول — الانقلاب مش قمة ولا قاع.',
    en: '<b>Try this:</b> move x across 1: the band changes colour while the slope keeps falling. An inflection point is neither a peak nor a trough.'
  },
  source: { label: 'Second derivative — concavity and inflection', url: 'https://en.wikipedia.org/wiki/Second_derivative' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var x = 1.6;
    function f(v) { return v * v * v - 3 * v * v; }
    function d(v) { return 3 * v * v - 6 * v; }
    function dd(v) { return 6 * v - 6; }

    var mF = api.metric({ label: { ar: 'قيمة f', en: 'value f' } });
    var mD = api.metric({ label: { ar: 'الميل f′', en: 'slope f′' } });
    var mC = api.metric({ label: { ar: 'التقعر f″', en: 'concavity f″' } });
    var mS = api.metric({ label: { ar: 'الحالة', en: 'shape' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -1.2, max: 3.2, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -1.2, xhi: 3.2, ylo: -6, yhi: 6, pad: { l: 44, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      for (var i = 0; i < 220; i++) {
        var a = -1.2 + 4.4 * i / 220, b = -1.2 + 4.4 * (i + 1) / 220;
        var s = dd((a + b) / 2);
        ctx.fillStyle = s > 0 ? 'rgba(55,214,194,.09)' : s < 0 ? 'rgba(154,140,248,.10)' : 'transparent';
        ctx.fillRect(P.X(a), P.gy1, Math.max(1, P.X(b) - P.X(a)), P.gy0 - P.gy1);
      }
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      P.curve(f, { color: api.C.teal, width: 2.6 });
      P.curve(d, { color: 'rgba(247,178,63,.85)', width: 1.6, dash: [5, 4] });
      // نقطة الانقلاب
      P.vline(1, { color: 'rgba(239,100,114,.5)', dash: [4, 4] });
      P.dot(1, f(1), { color: api.C.red, r: 4.6 });
      P.text(api.t('نقطة انقلاب', 'inflection'), P.X(1) + 8, P.Y(f(1)) + 16, { color: api.C.red });
      // المماس عند النقطة الحالية
      var y0 = f(x), m = d(x);
      P.line(x - 0.7, y0 - 0.7 * m, x + 0.7, y0 + 0.7 * m, { color: 'rgba(247,178,63,.95)', width: 1.6 });
      P.dot(x, y0, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      P.legend([
        { c: api.C.teal, t: 'f = x³ − 3x²' },
        { c: api.C.amber, t: "f′ (الميل)" },
        { c: api.C.violet, t: api.t('بنفسجي: f″ < 0 (مقعّر لأسفل)', 'violet: f″ < 0 (concave down)') }
      ], { pos: 'bl' });

      mF.set(y0.toFixed(3));
      mD.set(m.toFixed(3));
      mC.set(dd(x).toFixed(3));
      mS.set(dd(x) > 0 ? api.t('مقعّر لأعلى', 'concave up') : dd(x) < 0 ? api.t('مقعّر لأسفل', 'concave down') : api.t('انقلاب', 'inflection'));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> f″ تحدد شكل التقوّس: موجبة كالكأس، سالبة كالقبة، وصفرها نقطة انقلاب — وهي ليست قمة ولا قاعًا بالضرورة.',
      '<b>Takeaway:</b> f″ sets the bend: positive is cup-like, negative dome-like, and its zero is an inflection, which need not be a peak or a trough.'));
  }
});
