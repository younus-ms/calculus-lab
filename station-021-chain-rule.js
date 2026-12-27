// ==========================================================================
// المحطة ٢١ — قاعدة السلسلة: دالة داخل دالة
// f(x) = sin(x²): المعدل الكلي = مشتقة الخارج × مشتقة الداخل = cos(x²)·2x.
// ==========================================================================
LAB.define({
  id: 'chain-rule', num: 21, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'قاعدة السلسلة: دالة داخل دالة', en: 'The chain rule: a function inside a function' },
  subtitle: { ar: 'قواعد الاشتقاق', en: 'Rules' },
  card: {
    ar: 'لما الدالة تبقى sin(x²)، التغيير بيدخل مرتين: x بيغيّر x²، و x² بيغيّر sin. المعدل الكلي = حاصل ضرب المعدلين.',
    en: 'In sin(x²) the change enters twice: x changes x², and x² changes the sine. The overall rate is the product of the two rates.'
  },
  fact: {
    ar: 'قاعدة السلسلة: (f(g(x)))′ = f′(g(x))·g′(x). هنا g(x) = x² و f(u) = sin u، فـ g′ = 2x و f′ = cos u، والمشتقة cos(x²)·2x. المعنى: تغيّر x بمقدار صغير يضرب في 2x ليصبح تغيّرًا في u، ثم يضرب في cos u ليصبح تغيّرًا في f. أي أن المشتقات تتضاعف عبر السلسلة، لا تتجمع.',
    en: 'The chain rule: (f(g(x)))′ = f′(g(x))·g′(x). Here g(x) = x² and f(u) = sin u, so g′ = 2x and f′ = cos u, giving cos(x²)·2x. The meaning: a small change in x is multiplied by 2x to become a change in u, then multiplied by cos u to become a change in f. Derivatives multiply along the chain, they do not add.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند x = 1: cos(1)·2 = 1.08. عند x = 0: الداخل واقف (2x = 0) فالمشتقة صفر رغم أن cos(0) = 1.',
    en: '<b>Try this:</b> at x = 1 the derivative is cos(1)·2 = 1.08. At x = 0 the inner function is stationary (2x = 0), so the derivative is zero even though cos(0) = 1.'
  },
  source: { label: 'Chain rule', url: 'https://en.wikipedia.org/wiki/Chain_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var x = 1.1;
    function g(v) { return v * v; }             // الداخل
    function f(v) { return Math.sin(g(v)); }    // الخارج
    function d(v) { return Math.cos(g(v)) * 2 * v; }
    function numeric(v) { var e = 1e-6; return (f(v + e) - f(v - e)) / (2 * e); }

    var mIn = api.metric({ label: { ar: 'الداخل u = x²', en: 'inner u = x²' } });
    var mR1 = api.metric({ label: { ar: 'معدل الداخل 2x', en: 'inner rate 2x' } });
    var mR2 = api.metric({ label: { ar: 'معدل الخارج cos u', en: 'outer rate cos u' } });
    var mP = api.metric({ label: { ar: 'حاصل الضرب', en: 'the product' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -2.4, max: 2.4, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -2.4, xhi: 2.4, ylo: -1.5, yhi: 1.5, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      // الدالة المركبة: تذبذب يزداد ترددًا مع كبر x — بصمة الداخل x².
      P.curve(f, { color: api.C.teal, width: 2.3, samples: 700 });
      var y0 = f(x), m = d(x);
      P.vline(x, { color: 'rgba(247,178,63,.35)', dash: [3, 3] });
      P.dot(x, y0, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      // المماس: ميله = حاصل ضرب المعدلين.
      var dx = Math.min(0.6, 1.4 / Math.max(1, Math.abs(m)));
      P.line(x - dx, y0 - dx * m, x + dx, y0 + dx * m, { color: 'rgba(247,178,63,.9)', width: 1.6 });
      P.legend([
        { c: api.C.teal, t: 'f = sin(x²)' },
        { c: api.C.amber, t: api.t('المماس: ', 'tangent: ') , v: m.toFixed(3) }
      ]);
      mIn.set(g(x).toFixed(4));
      mR1.set((2 * x).toFixed(4));
      mR2.set(Math.cos(g(x)).toFixed(4));
      mP.set((Math.cos(g(x)) * 2 * x).toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> (f(g))′ = f′(g)·g′: مشتقة الخارج عند الداخل × مشتقة الداخل. لو توقّف الداخل (g′ = 0) تتوقف الدالة كلها عن التغير.',
      '<b>Takeaway:</b> (f(g))′ = f′(g)·g′: the outer derivative at the inner value times the inner derivative. If the inner function stalls (g′ = 0) the whole composite stalls too.'));
  }
});
