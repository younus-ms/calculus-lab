// ==========================================================================
// المحطة ٣٥ — إشارة المشتقة: متى يصعد المنحنى ومتى ينزل؟
// f(x) = x³ − 3x: f′ = 3x² − 3، وتُلوَّن المناطق حسب إشارة المشتقة.
// ==========================================================================
LAB.define({
  id: 'first-derivative-sign', num: 35, category: 'apps', icon: LAB.ICON.tangent,
  title: { ar: 'إشارة المشتقة: صعود وهبوط', en: 'The sign of the derivative: rising and falling' },
  subtitle: { ar: 'رسم المنحنيات', en: 'Curve sketching' },
  card: {
    ar: 'المشتقة الموجبة معناها المنحنى بيصعد، والسالبة معناها بينزل، والصفر معناها وقفة. الرسم بيلوّن كل منطقة بلونها.',
    en: 'A positive derivative means the curve rises, a negative one means it falls, and zero means it pauses. The drawing colours each region accordingly.'
  },
  fact: {
    ar: 'إذا كانت f′ > 0 على فترة فإن f متزايدة عليها، وإذا كانت f′ < 0 فإنها متناقصة — وهذا نتيجة مباشرة لنظرية القيمة المتوسطة. هنا f(x) = x³ − 3x و f′(x) = 3x² − 3 = 3(x−1)(x+1): متزايدة على (−∞, −1) و(1, ∞)، ومتناقصة على (−1, 1). تغيّر الإشارة من + إلى − عند −1 يعطي قيمة عظمى محلية (2)، ومن − إلى + عند 1 يعطي قيمة صغرى محلية (−2).',
    en: 'If f′ > 0 on an interval then f increases there, and if f′ < 0 it decreases; this follows directly from the mean value theorem. Here f(x) = x³ − 3x and f′(x) = 3x² − 3 = 3(x−1)(x+1): increasing on (−∞, −1) and (1, ∞), decreasing on (−1, 1). The sign change from + to − at −1 gives a local maximum of 2, and from − to + at 1 a local minimum of −2.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك x عبر −1: المشتقة بتتحول من موجب لسالب والمنحنى بيقفل من قمة. عبر 1: العكس.',
    en: '<b>Try this:</b> move x across −1: the derivative flips from positive to negative and the curve turns at a peak. Across 1 it does the opposite.'
  },
  source: { label: 'First derivative test — increasing and decreasing', url: 'https://en.wikipedia.org/wiki/Derivative_test' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var x = 0.6;
    function f(v) { return v * v * v - 3 * v; }
    function d(v) { return 3 * v * v - 3; }

    var mF = api.metric({ label: { ar: 'قيمة f', en: 'value f' } });
    var mD = api.metric({ label: { ar: 'المشتقة f′', en: 'derivative f′' } });
    var mS = api.metric({ label: { ar: 'الحالة', en: 'behaviour' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -2.2, max: 2.2, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -2.2, xhi: 2.2, ylo: -4.2, yhi: 4.2, pad: { l: 44, r: 16, t: 18, b: 30 } });
      // تلوين المناطق حسب إشارة المشتقة (تُحسب من الدالة نفسها).
      var ctx = P.ctx;
      for (var i = 0; i < 220; i++) {
        var a = -2.2 + 4.4 * i / 220, b = -2.2 + 4.4 * (i + 1) / 220;
        var mid = (a + b) / 2, s = d(mid);
        ctx.fillStyle = s > 0 ? 'rgba(91,217,122,.10)' : s < 0 ? 'rgba(239,100,114,.10)' : 'rgba(147,166,192,.1)';
        ctx.fillRect(P.X(a), P.gy1, Math.max(1, P.X(b) - P.X(a)), P.gy0 - P.gy1);
      }
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      P.curve(f, { color: api.C.teal, width: 2.6 });
      P.curve(d, { color: api.C.amber, width: 1.8, dash: [6, 3] });
      // النقطتان الحرجتان: أصفار المشتقة.
      [-1, 1].forEach(function (z) { P.dot(z, f(z), { color: api.C.violet, r: 4.6 }); });
      P.text(api.t('قمة محلية', 'local max'), P.X(-1) - 6, P.Y(2) - 10, { align: 'right', color: api.C.violet });
      P.text(api.t('قاع محلي', 'local min'), P.X(1) + 6, P.Y(-2) + 16, { color: api.C.violet });
      P.vline(x, { color: 'rgba(247,178,63,.35)', dash: [3, 3] });
      P.dot(x, f(x), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      P.legend([
        { c: api.C.teal, t: 'f = x³ − 3x' },
        { c: api.C.amber, t: "f′ = 3x² − 3" },
        { c: api.C.green, t: api.t('أخضر: f′ > 0 (صعود)', 'green: f′ > 0 (rising)') },
        { c: api.C.red, t: api.t('أحمر: f′ < 0 (هبوط)', 'red: f′ < 0 (falling)') }
      ], { pos: 'bl' });

      mF.set(f(x).toFixed(3));
      mD.set(d(x).toFixed(3));
      mS.set(d(x) > 0 ? api.t('صاعد', 'rising') : d(x) < 0 ? api.t('نازل', 'falling') : api.t('واقف', 'level'));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> إشارة f′ تحدد اتجاه الحركة، وتغيّرها يحدد القمم والقيعان: + إلى − قمة، و− إلى + قاع. الخطوات الملوّنة هي القراءة البصرية للمشتقة.',
      '<b>Takeaway:</b> The sign of f′ sets the direction and its changes mark the peaks and troughs: + to − is a maximum, − to + a minimum. The coloured bands are the derivative read visually.'));
  }
});
