// ==========================================================================
// المحطة ٤٦ — لوبيتال في حالة ∞/∞
// x/e^x → 0 و ln x / x → 0: المقام ينمو أسرع، ونسبة المشتقتين تكشف ذلك.
// ==========================================================================
LAB.define({
  id: 'lhopital-inf', num: 46, category: 'apps', icon: LAB.ICON.curve,
  title: { ar: 'لوبيتال في حالة ∞/∞', en: 'L\u2019Hôpital for ∞/∞' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'لما البسط والمقام يكبروا بلا حد، السؤال هو مين أسرع. نسبة المشتقتين بتحسم المقارنة: مشتقة e^x هي e^x نفسها، فمفيش أسرع منها.',
    en: 'When numerator and denominator both grow without bound, the question is which grows faster. The derivative ratio settles it: the derivative of e^x is e^x itself, so nothing outruns it.'
  },
  fact: {
    ar: 'قاعدة لوبيتال تنطبق أيضًا على ∞/∞. لـ x/e^x: نسبة المشتقتين 1/e^x → 0، فالنهاية صفر — الأسي يهزم أي كثيرة حدود. لـ ln x / x: نسبة المشتقتين (1/x)/1 = 1/x → 0 أيضًا. الترتيب النهائي للنمو: ln x أبطأ من أي قوة x^p، وأي قوة أبطأ من e^x. هذا الترتيب هو سبب أن الخوارزميات الأسّية تُعدّ مستحيلة عمليًا حتى مع ثوابت صغيرة.',
    en: 'L\u2019Hôpital also covers ∞/∞. For x/e^x the derivative ratio is 1/e^x → 0, so the limit is zero: the exponential beats any polynomial. For ln x / x the derivative ratio is (1/x)/1 = 1/x → 0 as well. The final growth order is ln x slower than any power x^p, and any power slower than e^x. That ordering is why exponential algorithms are treated as impractical even with small constants.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر x لـ 20: x/e^x بتبقى 4×10⁻⁷ تقريبًا، بينما ln x / x تبقى 0.15 — الاثنان بيقربوا من صفر لكن بسرعات مختلفة تمامًا.',
    en: '<b>Try this:</b> push x to 20: x/e^x is about 4×10⁻⁷ while ln x / x is still 0.15. Both head to zero, at very different speeds.'
  },
  source: { label: "L'Hôpital's rule — infinity over infinity", url: 'https://en.wikipedia.org/wiki/L%27H%C3%B4pital%27s_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var which = 'exp', x = 3;
    var FNS = {
      exp: {
        f: function (v) { return v / Math.exp(v); },
        d: function (v) { return 1 / Math.exp(v); },
        top: function (v) { return v; }, bot: function (v) { return Math.exp(v); },
        name: 'x / e^x', yhi: 1
      },
      log: {
        f: function (v) { return Math.log(v) / v; },
        d: function (v) { return (1 / v) / 1; },
        top: function (v) { return Math.log(v); }, bot: function (v) { return v; },
        name: 'ln x / x', yhi: 1
      }
    };

    var mT = api.metric({ label: { ar: 'البسط', en: 'numerator' } });
    var mB = api.metric({ label: { ar: 'المقام', en: 'denominator' } });
    var mR = api.metric({ label: { ar: 'النسبة', en: 'ratio' } });
    var mL = api.metric({ label: { ar: 'نسبة المشتقتين', en: 'derivative ratio' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'النسبة', en: 'The ratio' },
      value: 'exp',
      options: [
        { value: 'exp', label: { ar: 'x / e^x', en: 'x / e^x' } },
        { value: 'log', label: { ar: 'ln x / x', en: 'ln x / x' } }
      ],
      onchange: function (v) { which = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: 1, max: 25, step: 0.1, value: x,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var fn = FNS[which];
      var P = api.plot({ xlo: 0, xhi: 25, ylo: 0, yhi: 1.1, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(fn.f, { from: 0.2, to: 25, color: api.C.teal, width: 2.6 });
      P.curve(fn.d, { from: 0.2, to: 25, color: api.C.amber, width: 1.7, dash: [6, 3] });
      P.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.dot(x, fn.f(x), { color: api.C.teal, r: 5 });
      P.dot(x, fn.d(x), { color: api.C.amber, r: 4 });
      P.legend([
        { c: api.C.teal, t: fn.name, v: fn.f(x).toFixed(6) },
        { c: api.C.amber, t: api.t('نسبة المشتقتين', 'derivative ratio'), v: fn.d(x).toFixed(6) }
      ]);

      mT.set(fn.top(x).toExponential(3));
      mB.set(fn.bot(x).toExponential(3));
      mR.set(fn.f(x).toExponential(3));
      mL.set(fn.d(x).toExponential(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ∞/∞ يُحلّ بمقارنة المشتقات: e^x يهزم كل كثيرة حدود، و x يهزم ln x. نسبة المشتقتين هي مقياس السرعة النسبية.',
      '<b>Takeaway:</b> ∞/∞ is settled by comparing derivatives: e^x beats every polynomial and x beats ln x. The derivative ratio measures the relative speed.'));
  }
});
