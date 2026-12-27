// ==========================================================================
// المحطة ١١ — المشتقة كدالة: منحنى جديد من ميل المنحنى
// نرسم f، ونرسم معها f′: ارتفاع f′ عند أي x هو ميل المماس على f عند نفس x.
// ==========================================================================
LAB.define({
  id: 'derivative-curve', num: 11, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'المشتقة دالة: منحنى من ميل منحنى', en: 'The derivative as a function' },
  subtitle: { ar: 'المشتقة', en: 'Derivatives' },
  card: {
    ar: 'لو حسبت ميل المماس عند كل نقطة ورسمت الميل كارتفاع، تطلع دالة جديدة: المشتقة. الرسم بيوريك الدالتين مع بعض.',
    en: 'Compute the tangent slope at every point and plot that slope as a height, and a new function appears: the derivative. The drawing shows both at once.'
  },
  fact: {
    ar: 'المشتقة دالة f′ معرّفة عند كل نقطة يمكن رسم مماس فيها، وقيمتها هي ميل المماس. للدالة f(x) = x²/4 تكون f′(x) = x/2، فالميل صفر عند القمة ويزيد بانتظام. عند نقاط f′ = 0 يستدير المنحنى أفقيًا، وحيث تكون f′ سالبة يكون f نازلًا. هذا التحويل — من الدالة إلى ميلها — هو العملية الأساسية في التفاضل.',
    en: 'The derivative is a function f′ defined wherever a tangent exists, whose value is that tangent slope. For f(x) = x²/4 we get f′(x) = x/2: zero at the vertex and rising steadily. Where f′ = 0 the curve turns horizontal, and where f′ is negative the curve falls. This map from a function to its slope is the basic operation of differentiation.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك x على القمة عند 0: المماس أفقي والمشتقة صفر. حرّكه يمينًا: الميل يزيد بنفس معدل انحدار المنحنى.',
    en: '<b>Try this:</b> put x at the vertex 0: the tangent is flat and the derivative is zero. Move right and the slope grows at the same steady rate as the curve.'
  },
  source: { label: 'Derivative as a function', url: 'https://en.wikipedia.org/wiki/Derivative' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var which = 'sq', x = 1.4;
    // كل دالة مع مشتقتها التحليلية (لا فرق عددي هنا).
    var FNS = {
      sq: { f: function (v) { return v * v / 4; }, d: function (v) { return v / 2; }, name: 'x²/4' },
      cube: { f: function (v) { return v * v * v / 3; }, d: function (v) { return v * v; }, name: 'x³/3' },
      sin: { f: Math.sin, d: Math.cos, name: 'sin x' }
    };
    var mF = api.metric({ label: { ar: 'قيمة f عند x', en: 'value f at x' } });
    var mD = api.metric({ label: { ar: 'ميل المماس', en: 'tangent slope' } });
    var mZ = api.metric({ label: { ar: 'أول جذر لـ f′', en: 'first zero of f′' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'الدالة', en: 'Function' },
      value: 'sq',
      options: [
        { value: 'sq', label: { ar: 'x²/4', en: 'x²/4' } },
        { value: 'cube', label: { ar: 'x³/3', en: 'x³/3' } },
        { value: 'sin', label: { ar: 'sin x', en: 'sin x' } }
      ],
      onchange: function (v) { which = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -3, max: 3, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var fn = FNS[which];
      // نطاق رأسي يغطي الدالة ومشتقتها معًا.
      var lo = Infinity, hi = -Infinity;
      for (var i = 0; i <= 200; i++) {
        var v = -3 + 6 * i / 200;
        lo = Math.min(lo, fn.f(v), fn.d(v)); hi = Math.max(hi, fn.f(v), fn.d(v));
      }
      var pad = (hi - lo) * 0.16 || 1;
      var P = api.plot({ xlo: -3, xhi: 3, ylo: lo - pad, yhi: hi + pad, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(fn.f, { color: api.C.teal, width: 2.5 });
      P.curve(fn.d, { color: api.C.amber, width: 2.2 });
      // المماس عند x: خط بميل f′(x) يلمس f.
      var slope = fn.d(x), y0 = fn.f(x);
      P.curve(function (v) { return y0 + slope * (v - x); }, { color: 'rgba(247,178,63,.55)', width: 1.3, dash: [5, 4] });
      // الرابط الرأسي: النقطة على f والنقطة على f′ بنفس x.
      P.vline(x, { color: 'rgba(154,140,248,.4)', dash: [3, 3] });
      P.dot(x, y0, { color: api.C.teal, r: 5 });
      P.dot(x, slope, { color: api.C.amber, r: 5 });
      P.line(x, y0, x, slope, { color: 'rgba(154,140,248,.6)', width: 1 });
      P.legend([
        { c: api.C.teal, t: 'f = ' + fn.name },
        { c: api.C.amber, t: api.t('f′ (ارتفاعها = الميل)', 'f′ (height = slope)') }
      ]);
      // أصفار المشتقة: بحث ثنائي على شبكة دقيقة (نقاط الانقلاب الأفقي).
      var zeros = [];
      for (var k = -300; k < 300; k++) {
        var a1 = k / 100, b1 = (k + 1) / 100;
        if (fn.d(a1) === 0) zeros.push(a1);
        else if (fn.d(a1) * fn.d(b1) < 0) {
          var lo2 = a1, hi2 = b1;
          for (var j = 0; j < 40; j++) {
            var mid = (lo2 + hi2) / 2;
            if (fn.d(lo2) * fn.d(mid) <= 0) hi2 = mid; else lo2 = mid;
          }
          zeros.push((lo2 + hi2) / 2);
        }
      }
      zeros.slice(0, 4).forEach(function (z) { P.dot(z, fn.d(z), { color: api.C.red, r: 3.4 }); });
      mF.set(y0.toFixed(4));
      mD.set(slope.toFixed(4));
      mZ.set(zeros.length ? zeros[0].toFixed(2) : '—');
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المشتقة منحنى مستقل: ارتفاعه عند أي x هو ميل المماس على المنحنى الأصلي، وأصفاره هي نقاط الانقلاب الأفقي.',
      '<b>Takeaway:</b> The derivative is a curve of its own: its height at any x is the tangent slope of the original, and its zeros are the turning points.'));
  }
});
