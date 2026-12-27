// ==========================================================================
// المحطة ٥١ — مركز تايلور: نقطة الارتكاز بتحدد مكان الدقة
// نفس الدرجة، لكن المركز a يتغيّر: كثيرة الحدود تلتصق حول a وتفترق بعيدًا عنها.
// ==========================================================================
LAB.define({
  id: 'taylor-center', num: 51, category: 'apps', icon: LAB.ICON.sigma,
  title: { ar: 'مركز تايلور: أين تكون الدقة؟', en: 'The Taylor centre: where accuracy lives' },
  subtitle: { ar: 'متسلسلات تايلور', en: 'Taylor series' },
  card: {
    ar: 'متسلسلة تايلور دقيقة حوالين النقطة اللي اتبنت عليها. حرّك المركز وشوف الدقة بتنتقل معاه.',
    en: 'A Taylor polynomial is accurate around the point it was built on. Move the centre and the accuracy moves with it.'
  },
  fact: {
    ar: 'متسلسلة تايلور حول a: f(a) + f′(a)(x−a) + f″(a)(x−a)²/2! + … كثيرة الحدود من الدرجة n تطابق f في القيمة والمشتقات حتى الدرجة n عند a، فيكون الخطأ صغيرًا قرب a ويكبر مع البعد |x−a|. هنا f = ln x حول a بدرجة ثابتة 3: كلما ابتعد x عن a كبر الخطأ. هذا سبب اختيار مراكز قريبة من نقطة الاستخدام في الحسابات العددية.',
    en: 'The Taylor series about a is f(a) + f′(a)(x−a) + f″(a)(x−a)²/2! + … A degree-n polynomial matches f in value and in derivatives up to order n at a, so the error is small near a and grows with the distance |x−a|. Here f = ln x about a with degree fixed at 3: the further x sits from a the larger the error. That is why numerical work chooses centres close to the point of use.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضع a = 1 و x = 1.2: الخطأ صغير جدًا. حرّك a لـ 2 مع نفس x: الخطأ يكبر لأن x ابتعد عن المركز.',
    en: '<b>Try this:</b> set a = 1 and x = 1.2: the error is tiny. Move a to 2 with the same x and the error grows, because x is now far from the centre.'
  },
  source: { label: 'Taylor series — centre of expansion', url: 'https://en.wikipedia.org/wiki/Taylor_series' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var a = 1.4, x = 1.9;
    // f = ln x ومشتقاتها عند a: f' = 1/x، f'' = −1/x²، f''' = 2/x³
    function f(v) { return Math.log(v); }
    function taylor(v) {
      var d1 = 1 / a, d2 = -1 / (a * a), d3 = 2 / (a * a * a);
      var t = v - a;
      return f(a) + d1 * t + d2 * t * t / 2 + d3 * t * t * t / 6;
    }

    var mA = api.metric({ label: { ar: 'المركز a', en: 'centre a' } });
    var mF = api.metric({ label: { ar: 'القيمة الحقيقية', en: 'true value' } });
    var mT = api.metric({ label: { ar: 'كثيرة الحدود', en: 'polynomial' } });
    var mE = api.metric({ label: { ar: 'الخطأ', en: 'error' } });

    api.ui.slider(api.panel, {
      label: { ar: 'المركز a', en: 'centre a' },
      min: 0.4, max: 4, step: 0.02, value: a,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { a = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: 0.4, max: 4, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: 0.2, xhi: 4.2, ylo: -1.6, yhi: 1.9, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(f, { from: 0.2, to: 4.2, color: api.C.teal, width: 2.5 });
      P.curve(taylor, { from: 0.2, to: 4.2, color: api.C.amber, width: 2.1 });
      P.vline(a, { color: 'rgba(91,217,122,.6)', dash: [4, 4] });
      P.dot(a, f(a), { color: api.C.green, r: 4.6 });
      P.text(api.t('المركز', 'centre'), P.X(a) + 6, P.Y(f(a)) - 10, { color: api.C.green });
      P.dot(x, f(x), { color: api.C.teal, r: 4.6 });
      P.dot(x, taylor(x), { color: api.C.amber, r: 4.6 });
      P.line(x, f(x), x, taylor(x), { color: 'rgba(239,100,114,.9)', width: 2 });
      P.legend([
        { c: api.C.teal, t: 'ln x' },
        { c: api.C.amber, t: api.t('تايلور درجة 3 حول a', 'Taylor degree 3 about a') }
      ]);

      mA.set(a.toFixed(2));
      mF.set(f(x).toFixed(6));
      mT.set(taylor(x).toFixed(6));
      mE.set(Math.abs(taylor(x) - f(x)).toExponential(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> دقة تايلور محلية: تبلغ ذروتها عند المركز وتضعف مع البعد عنه. اختيار المركز جزء من اختيار الأداة.',
      '<b>Takeaway:</b> Taylor accuracy is local: best at the centre, weaker with distance. Choosing the centre is part of choosing the tool.'));
  }
});
