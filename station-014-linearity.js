// ==========================================================================
// المحطة ١٤ — الجمع والضرب في ثابت: المشتقة خطية
// f = a·sin x + b·x² ⟹ f′ = a·cos x + 2b·x. كل معامل يُحرّك منحناه.
// ==========================================================================
LAB.define({
  id: 'linearity', num: 14, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'المشتقة خطية: الجمع والثابت', en: 'Linearity: sums and constant multiples' },
  subtitle: { ar: 'قواعد الاشتقاق', en: 'Rules' },
  card: {
    ar: 'مشتقة مجموع = مجموع المشتقتين، ومشتقة ثابت في دالة = الثابت في المشتقة. تغيير a أو b بيغيّر المنحنى والميل بنفس النسبة.',
    en: 'The derivative of a sum is the sum of the derivatives, and a constant multiple passes through. Changing a or b changes the curve and its slope by the same factor.'
  },
  fact: {
    ar: 'الخطية: (a·f + b·g)′ = a·f′ + b·g′. هنا f(x) = a sin x + b x²، فـ f′(x) = a cos x + 2b x. المعنى الهندسي: جمع الدوال يجمع ارتفاعاتها، وجمع المشتقات يجمع ميولها؛ وضرب الدالة في a يضرب الميل في a لأن الميل نسبة، والنسبة تتضاعف مع تضاعف الارتفاع. القاعدتان معًا تسمحان باشتقاق أي كثيرة حدود حدًّا حدًّا.',
    en: 'Linearity: (a·f + b·g)′ = a·f′ + b·g′. Here f(x) = a sin x + b x², so f′(x) = a cos x + 2b x. The geometry: adding functions adds their heights, so adding derivatives adds their slopes; multiplying a function by a multiplies the slope by a, because a slope is a ratio and the ratio scales with the height. Together these rules differentiate any polynomial term by term.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اجعل a = 0: يبقى الحدّ التربيعي فقط وميله 2b x. اجعل b = 0: يبقى الجيب وميله a cos x.',
    en: '<b>Try this:</b> set a = 0 and only the quadratic term remains, with slope 2b x. Set b = 0 and only the sine remains, with slope a cos x.'
  },
  source: { label: 'Linearity of differentiation', url: 'https://en.wikipedia.org/wiki/Linearity_of_differentiation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var a = 1, b = 0.5, x = 0.8;
    function f(v) { return a * Math.sin(v) + b * v * v; }
    function d(v) { return a * Math.cos(v) + 2 * b * v; }
    function numeric(v) { var e = 1e-6; return (f(v + e) - f(v - e)) / (2 * e); }

    var mA = api.metric({ label: { ar: 'المعامل a', en: 'coefficient a' } });
    var mB = api.metric({ label: { ar: 'المعامل b', en: 'coefficient b' } });
    var mR = api.metric({ label: { ar: 'a·cos x + 2b·x', en: 'a·cos x + 2b·x' } });
    var mS = api.metric({ label: { ar: 'الميل العددي', en: 'measured slope' } });

    api.ui.slider(api.panel, {
      label: { ar: 'a (معامل الجيب)', en: 'a (sine coefficient)' },
      min: -2, max: 2, step: 0.05, value: a,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { a = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'b (معامل التربيع)', en: 'b (quadratic coefficient)' },
      min: -1, max: 1, step: 0.05, value: b,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { b = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -3, max: 3, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var lo = -3, hi = 3, ymin = Infinity, ymax = -Infinity;
      for (var i = 0; i <= 240; i++) {
        var v = lo + (hi - lo) * i / 240;
        ymin = Math.min(ymin, f(v), d(v)); ymax = Math.max(ymax, f(v), d(v));
      }
      var pad = (ymax - ymin) * 0.14 || 1;
      var P = api.plot({ xlo: lo, xhi: hi, ylo: ymin - pad, yhi: ymax + pad, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(f, { color: api.C.teal, width: 2.5 });
      P.curve(d, { color: api.C.amber, width: 1.9 });
      // الحدّان منفصلين: يوضحان من أين جاء كل جزء من الميل.
      P.curve(function (v) { return a * Math.sin(v); }, { color: 'rgba(55,214,194,.35)', width: 1.3, dash: [4, 4] });
      P.curve(function (v) { return b * v * v; }, { color: 'rgba(74,168,224,.4)', width: 1.3, dash: [4, 4] });
      var y0 = f(x), m = d(x);
      P.dot(x, y0, { color: api.C.teal, r: 5 });
      P.dot(x, m, { color: api.C.amber, r: 4 });
      P.line(x, y0, x, m, { color: 'rgba(154,140,248,.45)', width: 1, dash: [3, 3] });
      P.legend([
        { c: api.C.teal, t: 'f = a·sin x + b·x²' },
        { c: api.C.amber, t: 'f′ = a·cos x + 2b·x' }
      ]);
      mA.set(a.toFixed(2));
      mB.set(b.toFixed(2));
      mR.set(m.toFixed(4));
      mS.set(numeric(x).toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المشتقة تحترم الجمع والثابت: اشتق كل حدّ على حدة واضرب في معامله. الميل الناتج يطابق الميل العددي في كل إطار.',
      '<b>Takeaway:</b> Differentiation respects sums and constants: differentiate each term and keep its coefficient. The resulting slope matches the measured slope at every frame.'));
  }
});
