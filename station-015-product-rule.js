// ==========================================================================
// المحطة ١٥ — قاعدة الضرب: (uv)′ = u′v + uv′
// u = x²، v = sin x: نعرض القاعدة والميل العددي معًا عند أي x.
// ==========================================================================
LAB.define({
  id: 'product-rule', num: 15, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'قاعدة الضرب: (uv)′ = u′v + uv′', en: 'The product rule: (uv)′ = u′v + uv′' },
  subtitle: { ar: 'قواعد الاشتقاق', en: 'Rules' },
  card: {
    ar: 'مشتقة حاصل ضرب مش حاصل ضرب المشتقتين: كل عامل يتغيّر لوحده والتاني يفضل زي ما هو، والاتنين بيتجمعوا.',
    en: 'The derivative of a product is not the product of the derivatives: each factor changes while the other holds, and the two effects add.'
  },
  fact: {
    ar: 'قاعدة الضرب: (u·v)′ = u′·v + u·v′. مع u = x² و v = sin x: u′ = 2x و v′ = cos x، فالمشتقة 2x·sin x + x²·cos x. لو ضربنا المشتقتين مباشرة (2x·cos x) لكانت النتيجة خاطئة إلا في حالات خاصة، والرسم يوضح الفرق. القاعدة تأتي من مساحة مستطيل ضلعاه u و v: زيادة صغيرة في x تضيف شريطين لا شريطًا واحدًا.',
    en: 'The product rule: (u·v)′ = u′·v + u·v′. With u = x² and v = sin x, u′ = 2x and v′ = cos x, so the derivative is 2x·sin x + x²·cos x. Multiplying the two derivatives (2x·cos x) would be wrong except in special cases, and the drawing shows the gap. The rule comes from the area of a rectangle with sides u and v: a small increase in x adds two strips, not one.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند x = 1: القاعدة تعطي 2 sin 1 + cos 1 = 2.22، وضرب المشتقتين يعطي 1.08 — فرق واضح.',
    en: '<b>Try this:</b> at x = 1 the rule gives 2 sin 1 + cos 1 = 2.22 while multiplying the derivatives gives 1.08, a clear gap.'
  },
  source: { label: 'Product rule', url: 'https://en.wikipedia.org/wiki/Product_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var x = 1.0;
    function u(v) { return v * v; }
    function du(v) { return 2 * v; }
    function vv(v) { return Math.sin(v); }
    function dv(v) { return Math.cos(v); }
    function f(v) { return u(v) * vv(v); }
    function d(v) { return du(v) * vv(v) + u(v) * dv(v); }
    function numeric(v) { var e = 1e-6; return (f(v + e) - f(v - e)) / (2 * e); }

    var m1 = api.metric({ label: { ar: 'u′·v', en: 'u′·v' } });
    var m2 = api.metric({ label: { ar: 'u·v′', en: 'u·v′' } });
    var mR = api.metric({ label: { ar: 'المجموع (القاعدة)', en: 'sum (the rule)' } });
    var mS = api.metric({ label: { ar: 'الميل العددي', en: 'measured slope' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -2.5, max: 2.5, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var ymin = Infinity, ymax = -Infinity;
      for (var i = 0; i <= 240; i++) {
        var t = -2.5 + 5 * i / 240;
        ymin = Math.min(ymin, f(t), d(t)); ymax = Math.max(ymax, f(t), d(t));
      }
      var pad = (ymax - ymin) * 0.15 || 1;
      var P = api.plot({ xlo: -2.5, xhi: 2.5, ylo: ymin - pad, yhi: ymax + pad, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(f, { color: api.C.teal, width: 2.5 });
      P.curve(d, { color: api.C.amber, width: 1.9 });
      // العاملان على حدة: يُظهران أن الناتج تضخّم ثم تأرجح.
      P.curve(u, { color: 'rgba(154,140,248,.5)', width: 1.2, dash: [4, 4] });
      P.curve(vv, { color: 'rgba(91,217,122,.5)', width: 1.2, dash: [4, 4] });
      var y0 = f(x), m = d(x);
      P.dot(x, y0, { color: api.C.teal, r: 5 });
      P.dot(x, m, { color: api.C.amber, r: 4 });
      P.vline(x, { color: 'rgba(247,178,63,.28)', dash: [3, 3] });
      P.legend([
        { c: api.C.teal, t: 'u·v = x²·sin x' },
        { c: api.C.amber, t: 'u′v + uv′' },
        { c: 'rgba(154,140,248,.8)', t: 'u = x²' },
        { c: 'rgba(91,217,122,.8)', t: 'v = sin x' }
      ]);
      m1.set((du(x) * vv(x)).toFixed(4));
      m2.set((u(x) * dv(x)).toFixed(4));
      mR.set(m.toFixed(4));
      mS.set(numeric(x).toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> (uv)′ = u′v + uv′: تغيّر كل عامل مضروبًا في العامل الآخر، ثم الجمع. القاعدة تطابق الميل العددي دائمًا.',
      '<b>Takeaway:</b> (uv)′ = u′v + uv′: each factor changing, weighted by the other, then summed. The rule always matches the measured slope.'));
  }
});
