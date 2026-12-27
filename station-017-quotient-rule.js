// ==========================================================================
// المحطة ١٧ — قاعدة القسمة: (u′v − uv′)/v²
// u = x²+1، v = x+1: البسط u′v − uv′ يُحسب ويُقارن بالميل العددي.
// ==========================================================================
LAB.define({
  id: 'quotient-rule', num: 17, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'قاعدة القسمة: (u′v − uv′)/v²', en: 'The quotient rule: (u′v − uv′)/v²' },
  subtitle: { ar: 'قواعد الاشتقاق', en: 'Rules' },
  card: {
    ar: 'في القسمة الترتيب مهم: مشتقة البسط في المقام ناقص البسط في مشتقة المقام، الكل على مربع المقام.',
    en: 'Order matters in a quotient: the derivative of the top times the bottom minus the top times the derivative of the bottom, all over the bottom squared.'
  },
  fact: {
    ar: 'قاعدة القسمة: (u/v)′ = (u′v − uv′)/v². مع u = x²+1 و v = x+1: u′ = 2x و v′ = 1، فالبسط 2x(x+1) − (x²+1) = x²+2x−1، والمشتقة (x²+2x−1)/(x+1)². إشارة الطرح هي ما يمنع الخطأ الشائع (u′/v′). القاعدة تُشتق من قاعدة الضرب بتطبيقها على u = f·v.',
    en: 'The quotient rule: (u/v)′ = (u′v − uv′)/v². With u = x²+1 and v = x+1, u′ = 2x and v′ = 1, so the numerator is 2x(x+1) − (x²+1) = x²+2x−1 and the derivative is (x²+2x−1)/(x+1)². The minus sign is what rules out the common mistake u′/v′. The rule follows from the product rule applied to u = f·v.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند x = 1: البسط 2، والمقام 4، فالمشتقة 0.5. قارنها بالميل العددي على الشاشة.',
    en: '<b>Try this:</b> at x = 1 the numerator is 2 and the denominator 4, so the derivative is 0.5. Compare it with the measured slope on screen.'
  },
  source: { label: 'Quotient rule', url: 'https://en.wikipedia.org/wiki/Quotient_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var x = 1.0;
    function u(v) { return v * v + 1; }
    function du(v) { return 2 * v; }
    function vv(v) { return v + 1; }
    function dv() { return 1; }
    function f(v) { return u(v) / vv(v); }
    function d(v) { return (du(v) * vv(v) - u(v) * dv()) / (vv(v) * vv(v)); }
    function numeric(v) { var e = 1e-6; return (f(v + e) - f(v - e)) / (2 * e); }

    var mU = api.metric({ label: { ar: 'البسط u′v − uv′', en: 'numerator u′v − uv′' } });
    var mV = api.metric({ label: { ar: 'المقام v²', en: 'denominator v²' } });
    var mR = api.metric({ label: { ar: 'القاعدة', en: 'the rule' } });
    var mS = api.metric({ label: { ar: 'الميل العددي', en: 'measured slope' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: 0, max: 3, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var ymin = Infinity, ymax = -Infinity;
      for (var i = 0; i <= 240; i++) {
        var t = 0 + 3 * i / 240;
        ymin = Math.min(ymin, f(t), d(t)); ymax = Math.max(ymax, f(t), d(t));
      }
      var pad = (ymax - ymin) * 0.16 || 1;
      var P = api.plot({ xlo: 0, xhi: 3, ylo: ymin - pad, yhi: ymax + pad, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(f, { color: api.C.teal, width: 2.5 });
      P.curve(d, { color: api.C.amber, width: 1.9 });
      // المقام (المائل) للتوضيح: حيث يقترب من الصفر تنفجر الدالة.
      P.curve(vv, { color: 'rgba(154,140,248,.35)', width: 1.2, dash: [4, 4] });
      var y0 = f(x), m = d(x);
      P.dot(x, y0, { color: api.C.teal, r: 5 });
      P.line(x - 0.5, y0 - 0.5 * m, x + 0.5, y0 + 0.5 * m, { color: 'rgba(247,178,63,.85)', width: 1.6 });
      P.legend([
        { c: api.C.teal, t: 'f = (x²+1)/(x+1)' },
        { c: api.C.amber, t: 'f′ (قاعدة القسمة)' },
        { c: 'rgba(154,140,248,.8)', t: 'v = x+1' }
      ]);
      mU.set((du(x) * vv(x) - u(x) * dv()).toFixed(3));
      mV.set((vv(x) * vv(x)).toFixed(3));
      mR.set(m.toFixed(4));
      mS.set(numeric(x).toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> القاعدة تعطي البسط والمقام على الشاشة، والميل الناتج يطابق الميل العددي. الطرح في البسط ليس تجميليًا: بدونه تنقلب الإشارة.',
      '<b>Takeaway:</b> The rule shows its numerator and denominator on screen, and the resulting slope matches the measured one. The subtraction is not decoration: drop it and the sign flips.'));
  }
});
