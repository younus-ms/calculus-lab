// ==========================================================================
// المحطة ١٠ — قرّب الزوم حتى يستقيم المنحنى
// كل تكبير يقلّل عرض النافذة؛ انحراف المنحنى عن وتره يتناقص فيبدو مستقيمًا،
// وميل الوتر يقترب من المشتقة. هذا هو المعنى الهندسي للتفاضل.
// ==========================================================================
LAB.define({
  id: 'zoom-straight', num: 10, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'قرّب الزوم حتى يستقيم المنحنى', en: 'Zoom in until the curve looks straight' },
  subtitle: { ar: 'تعريف المشتقة', en: 'Definition of the derivative' },
  card: {
    ar: 'كل منحنى ناعم يبان مستقيم لو قرّبت منه كفاية. الميل اللي بتشوفه عند التكبير هو المشتقة — وهذا سبب تسمية التفاضل «التقريب الخطي».',
    en: 'Every smooth curve looks straight when you zoom in far enough. The slope you see at high magnification is the derivative, which is why calculus calls it the linear approximation.'
  },
  fact: {
    ar: 'عند نقطة x₀، الفرق بين المنحنى ووتره على نافذة نصف عرضها w يتناقص كـ w²، وميل الوتر يقترب من f′(x₀) بخطأ من رتبة w. هنا نافذة الرسم نصف عرضها 1/m، والانحراف يُقاس كنسبة من ارتفاع النافذة: عنده 1000× يصبح الانحراف أقل من عٌشر بالمئة، وهذا «الاستقامة الموضعية» التي يقوم عليها التفاضل والتكامل كله.',
    en: 'At a point x₀ the gap between the curve and its chord over a window of half-width w shrinks like w², and the chord slope approaches f′(x₀) with error of order w. Here the drawn window has half-width 1/m and the deviation is measured as a share of the window height: at 1000× it falls below a tenth of a percent. That local straightness is what all of calculus is built on.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر الزوم على sin x عند x = 0.5. الميل بيثبت على 0.8776 = cos 0.5، والانحراف بينزل مع كل تكبير.',
    en: '<b>Try this:</b> zoom in on sin x at x = 0.5. The slope settles at 0.8776 = cos 0.5, and the deviation drops with every step of magnification.'
  },
  source: { label: 'Linear approximation — differentiability', url: 'https://en.wikipedia.org/wiki/Linear_approximation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52, onDraw: function () { draw(); } });
    var which = 'sin', x0 = 0.5, mk = 0;      // mk = أسّ التكبير: m = 10^mk
    var FNS = {
      sin: { f: Math.sin, d: Math.cos, name: 'sin x' },
      sq: { f: function (v) { return v * v; }, d: function (v) { return 2 * v; }, name: 'x²' },
      cub: { f: function (v) { return v * v * v; }, d: function (v) { return 3 * v * v; }, name: 'x³' }
    };
    function mag() { return Math.pow(10, mk); }

    var mM = api.metric({ label: { ar: 'التكبير m', en: 'magnification m' } });
    var mS = api.metric({ label: { ar: 'ميل الوتر', en: 'chord slope' } });
    var mD = api.metric({ label: { ar: 'المشتقة f′(x₀)', en: 'f′(x₀)' } });
    var mV = api.metric({ label: { ar: 'انحراف المنحنى', en: 'curve deviation' }, unit: { ar: '٪', en: '%' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'الدالة', en: 'Function' },
      value: 'sin',
      options: [
        { value: 'sin', label: { ar: 'sin x', en: 'sin x' } },
        { value: 'sq', label: { ar: 'x²', en: 'x²' } },
        { value: 'cub', label: { ar: 'x³', en: 'x³' } }
      ],
      onchange: function (v) { which = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x₀', en: 'Position x₀' },
      min: -1.5, max: 1.5, step: 0.01, value: x0,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x0 = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'التكبير (لوغاريتمي)', en: 'Magnification (log scale)' },
      min: 0, max: 4, step: 0.02, value: mk,
      format: function (v) { return '×' + Math.round(Math.pow(10, v)); },
      oninput: function (v) { mk = v; draw(); }
    });

    function draw() {
      var fn = FNS[which];
      var w = 1 / mag();                       // نصف عرض النافذة
      var xa = x0 - w, xb = x0 + w;
      var ya = fn.f(xa), yb = fn.f(xb);
      var chord = (yb - ya) / (xb - xa);
      // الانحراف: أقصى فرق بين المنحنى والوتر، كنسبة من ارتفاع النافذة.
      var ymin = Math.min(ya, yb), ymax = Math.max(ya, yb), dev = 0;
      for (var i = 0; i <= 60; i++) {
        var v = xa + (xb - xa) * i / 60;
        var line = ya + chord * (v - xa);
        dev = Math.max(dev, Math.abs(fn.f(v) - line));
      }
      var height = Math.max(1e-9, ymax - ymin);
      var devPct = (dev / height) * 100;
      var padY = Math.max(height * 0.6, 1e-6);
      var P = api.plot({ xlo: xa, xhi: xb, ylo: ymin - padY, yhi: ymax + padY, pad: { l: 46, r: 16, t: 18, b: 30 } });
      P.frame({
        xlab: 'x', ylab: 'f(x)',
        // الأرقام على المحاور تحتاج منازل أكثر كلما كبر التكبير.
        xfmt: function (v) { return v.toPrecision(3); },
        yfmt: function (v) { return v.toPrecision(3); }
      });
      P.curve(fn.f, { color: api.C.teal, width: 2.6, samples: 200 });
      // الوتر عبر النافذة، والمماس عند x₀: الفرق بينهما هو الانحراف نفسه.
      P.line(xa, ya, xb, yb, { color: api.C.red, width: 1.6, dash: [5, 4] });
      P.curve(function (v) { return fn.f(x0) + fn.d(x0) * (v - x0); }, { color: 'rgba(247,178,63,.9)', width: 1.5 });
      P.dot(x0, fn.f(x0), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      P.text(api.t('الوتر', 'chord'), P.gx0 + 6, P.gy1 + 12, { color: api.C.red });
      P.text(api.t('المماس', 'tangent'), P.gx0 + 6, P.gy1 + 26, { color: api.C.amber });

      mM.set('×' + Math.round(mag()));
      mS.set(chord.toPrecision(8));
      mD.set(fn.d(x0).toPrecision(8));
      mV.set(devPct < 0.01 ? devPct.toExponential(1) : devPct.toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التكبير يكشف أن المنحنى الناعم مستقيم موضعيًا، وميله هو المشتقة. التفاضل هو هذا التقريب الخطي، والتكامل يجمعه.',
      '<b>Takeaway:</b> Zooming reveals that a smooth curve is locally straight, and its slope is the derivative. Differentiation is that linear approximation.'));
  }
});
