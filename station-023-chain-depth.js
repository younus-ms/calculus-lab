// ==========================================================================
// المحطة ٢٣ — سلسلة من ثلاث حلقات
// ثلاث دوال مركّبة: (3x+1)^5، sin(cos x)، e^(x²). المشتقة = حاصل ضرب الحلقات.
// ==========================================================================
LAB.define({
  id: 'chain-depth', num: 23, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'سلسلة من ثلاث حلقات', en: 'A chain with three links' },
  subtitle: { ar: 'قواعد الاشتقاق', en: 'Rules' },
  card: {
    ar: 'لو دخلت دالة جوه دالة جوه دالة، المشتقة بتبقى حاصل ضرب مشتقة كل حلقة. الرسم بيفكّ السلسلة حلقة حلقة.',
    en: 'When a function sits inside a function inside a function, the derivative is the product of each link\u2019s derivative. The drawing unpacks the chain link by link.'
  },
  fact: {
    ar: 'لـ (3x+1)^5: الحلقات هي u = 3x+1 ثم u^5، فالمشتقة 5u⁴·3 = 15(3x+1)⁴. لـ sin(cos x): cos(cos x)·(−sin x). لـ e^(x²): e^(x²)·2x. القاعدة العامة: مشتقة f(g(h(x))) هي f′(g(h(x)))·g′(h(x))·h′(x) — عدد الحلقات يحدد عدد العوامل، والضرب دائمًا لا الجمع.',
    en: 'For (3x+1)^5 the links are u = 3x+1 then u^5, so the derivative is 5u⁴·3 = 15(3x+1)⁴. For sin(cos x) it is cos(cos x)·(−sin x). For e^(x²) it is e^(x²)·2x. In general the derivative of f(g(h(x))) is f′(g(h(x)))·g′(h(x))·h′(x): the number of links sets the number of factors, and they always multiply.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> على (3x+1)^5 عند x = 0: 15·1 = 15. زوّد x: العامل 15(3x+1)⁴ بيكبر بسرعة لأن الحلقة الداخلية بتضخّم الأثر.',
    en: '<b>Try this:</b> on (3x+1)^5 at x = 0 the derivative is 15·1 = 15. Raise x and the factor 15(3x+1)⁴ grows fast, because the inner link amplifies the effect.'
  },
  source: { label: 'Chain rule — repeated application', url: 'https://en.wikipedia.org/wiki/Chain_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var which = 'pow', x = 0.4;
    // لكل حالة: الدالة، مشتقتها، ووصف الحلقات.
    var FNS = {
      pow: {
        f: function (v) { return Math.pow(3 * v + 1, 5); },
        d: function (v) { return 15 * Math.pow(3 * v + 1, 4); },
        links: { ar: 'الداخل 3x+1 ثم القوة 5', en: 'inner 3x+1, then the fifth power' },
        formula: "5(3x+1)⁴ · 3"
      },
      sin: {
        f: function (v) { return Math.sin(Math.cos(v)); },
        d: function (v) { return Math.cos(Math.cos(v)) * (-Math.sin(v)); },
        links: { ar: 'الداخل cos x ثم sin', en: 'inner cos x, then sine' },
        formula: "cos(cos x) · (−sin x)"
      },
      exp: {
        f: function (v) { return Math.exp(v * v); },
        d: function (v) { return Math.exp(v * v) * 2 * v; },
        links: { ar: 'الداخل x² ثم e^u', en: 'inner x², then e^u' },
        formula: "e^(x²) · 2x"
      }
    };

    var mF = api.metric({ label: { ar: 'قيمة الدالة', en: 'function value' } });
    var mD = api.metric({ label: { ar: 'المشتقة (القاعدة)', en: 'derivative (rule)' } });
    var mN = api.metric({ label: { ar: 'الميل العددي', en: 'measured slope' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'الدالة المركّبة', en: 'Composite function' },
      value: 'pow',
      options: [
        { value: 'pow', label: { ar: '(3x+1)^5', en: '(3x+1)^5' } },
        { value: 'sin', label: { ar: 'sin(cos x)', en: 'sin(cos x)' } },
        { value: 'exp', label: { ar: 'e^(x²)', en: 'e^(x²)' } }
      ],
      onchange: function (v) { which = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -1.2, max: 1.2, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var fn = FNS[which];
      var ymin = Infinity, ymax = -Infinity;
      for (var i = 0; i <= 200; i++) {
        var v = -1.2 + 2.4 * i / 200;
        ymin = Math.min(ymin, fn.f(v)); ymax = Math.max(ymax, fn.f(v));
      }
      var pad = (ymax - ymin) * 0.18 || 1;
      var P = api.plot({ xlo: -1.2, xhi: 1.2, ylo: ymin - pad, yhi: ymax + pad, pad: { l: 48, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      P.curve(fn.f, { color: api.C.teal, width: 2.4, samples: 400 });
      var y0 = fn.f(x), m = fn.d(x);
      P.dot(x, y0, { color: api.C.amber, r: 5 });
      // المماس يُقصّ حتى يبقى داخل اللوحة.
      var dx = Math.min(0.5, (ymax - ymin) / Math.max(1e-6, Math.abs(m)) / 4);
      P.line(x - dx, y0 - dx * m, x + dx, y0 + dx * m, { color: 'rgba(247,178,63,.9)', width: 1.6 });
      P.text(api.pick(fn.links), P.gx0 + 8, P.gy0 - 10, { color: api.C.muted });
      P.text(fn.formula, P.gx1 - 6, P.gy1 + 12, { align: 'right', color: api.C.amber, font: '700 11px system-ui,sans-serif' });
      mF.set(y0.toFixed(4));
      mD.set(m.toFixed(4));
      mN.set(((fn.f(x + 1e-6) - fn.f(x - 1e-6)) / 2e-6).toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل حلقة تضيف عاملًا في الضرب. مشتقة المركّب ليست مشتقة الخارج وحدها ولا الداخل وحده، بل حاصل ضربهما معًا.',
      '<b>Takeaway:</b> Each link adds a factor. The derivative of a composite is neither the outer nor the inner derivative alone, but their product.'));
  }
});
