// ==========================================================================
// المحطة ٤٤ — إشارة المشتقة والتزايد: متى تكون f′ ≥ 0؟
// f = x³: مشتقتها ≥ 0 دائمًا وتنعدم عند 0 فقط، والدالة تزايد صارم مع ذلك.
// ==========================================================================
LAB.define({
  id: 'monotonicity', num: 44, category: 'apps', icon: LAB.ICON.tangent,
  title: { ar: 'إشارة المشتقة والتزايد', en: 'The sign of the derivative and monotonicity' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'لو المشتقة موجبة، الدالة بتزيد. لكن مشتقة تساوي صفر في نقطة واحدة مش معناها إن الدالة وقفت — المهم إشارة المشتقة على فترة كاملة.',
    en: 'A positive derivative means the function increases. A derivative that is zero at a single point does not mean the function stopped; what matters is the sign over a whole interval.'
  },
  fact: {
    ar: 'من نظرية القيمة المتوسطة: إذا كانت f′ > 0 على فترة مفتوحة فإن f متزايدة زيادة صارمة عليها. و f = x³ حالة دقيقة: f′ = 3x² ≥ 0، وتنعدم عند 0 فقط، ومع ذلك f(0) = 0 < f(1) = 1 وأي x₁ < x₂ يعطي x₁³ < x₂³. القاعدة: انعدام المشتقة في نقاط منفصلة لا يكسر التزايد؛ الذي يكسره أن تكون المشتقة سالبة على فترة كاملة (كحالة دالة ثابتة على فترة، حيث f′ = 0 هناك).',
    en: 'From the mean value theorem: if f′ > 0 on an open interval then f is strictly increasing there. The function f = x³ is the sharp case: f′ = 3x² ≥ 0, zero only at 0, and yet f is strictly increasing, since any x₁ < x₂ gives x₁³ < x₂³. The rule: isolated zeros of the derivative do not break monotonicity; what does break it is a negative derivative over a whole interval (or a derivative that is zero on a whole interval, where the function is constant).'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك x عبر 0: الميل صفر لحظة واحدة فقط، والدالة مستمرة في الصعود قبلها وبعدها.',
    en: '<b>Try this:</b> move x across 0: the slope is zero for one instant only, and the function keeps rising before and after.'
  },
  source: { label: 'Monotonic function — derivative test', url: 'https://en.wikipedia.org/wiki/Monotonic_function' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var which = 'cube', x = -1.1;
    var FNS = {
      cube: { f: function (v) { return v * v * v; }, d: function (v) { return 3 * v * v; }, name: 'x³', note: { ar: 'f′ ≥ 0 دائمًا: تزايد صارم', en: 'f′ ≥ 0 always: strictly increasing' } },
      line: { f: function (v) { return 2 * v + 1; }, d: function () { return 2; }, name: '2x + 1', note: { ar: 'f′ = 2 ثابتة: تزايد خطي', en: 'f′ = 2 constant: linear increase' } },
      const: { f: function () { return 1; }, d: function () { return 0; }, name: '1', note: { ar: 'f′ = 0 على كل الفترة: ثبات تام', en: 'f′ = 0 everywhere: constant' } }
    };

    var mF = api.metric({ label: { ar: 'قيمة f', en: 'value f' } });
    var mD = api.metric({ label: { ar: 'المشتقة f′', en: 'derivative f′' } });
    var mS = api.metric({ label: { ar: 'السلوك', en: 'behaviour' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'الدالة', en: 'Function' },
      value: 'cube',
      options: [
        { value: 'cube', label: { ar: 'x³', en: 'x³' } },
        { value: 'line', label: { ar: '2x + 1', en: '2x + 1' } },
        { value: 'const', label: { ar: 'ثابت', en: 'constant' } }
      ],
      onchange: function (v) { which = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -2, max: 2, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var fn = FNS[which];
      var P = api.plot({ xlo: -2, xhi: 2, ylo: -3.4, yhi: 4.2, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      P.curve(fn.f, { color: api.C.teal, width: 2.6 });
      P.curve(fn.d, { color: 'rgba(247,178,63,.85)', width: 1.6, dash: [6, 3] });
      var y0 = fn.f(x), m = fn.d(x);
      P.line(x - 0.5, y0 - 0.5 * m, x + 0.5, y0 + 0.5 * m, { color: 'rgba(247,178,63,.95)', width: 1.7 });
      P.dot(x, y0, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      if (which === 'cube') P.dot(0, 0, { color: api.C.red, r: 4.4 });
      P.text(api.pick(fn.note), P.gx0 + 8, P.gy1 + 14, { color: api.C.muted });
      P.legend([
        { c: api.C.teal, t: 'f = ' + fn.name },
        { c: api.C.amber, t: "f′" }
      ], { pos: 'bl' });

      mF.set(y0.toFixed(3));
      mD.set(m.toFixed(3));
      mS.set(m > 0 ? api.t('متزايدة', 'increasing') : m < 0 ? api.t('متناقصة', 'decreasing') : api.t('ميل صفر', 'zero slope'));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> f′ > 0 على فترة تعني تزايدًا صارمًا عليها. صفر منعزل في المشتقة (مثل x³ عند 0) لا يوقف التزايد؛ الثبات يحتاج f′ = 0 على فترة كاملة.',
      '<b>Takeaway:</b> f′ > 0 on an interval means strictly increasing there. An isolated zero of the derivative (x³ at 0) does not stop the increase; being constant needs f′ = 0 over a whole interval.'));
  }
});
