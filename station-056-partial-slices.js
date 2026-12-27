// ==========================================================================
// المحطة ٥٦ — المشتقة الجزئية كقطعة في السطح
// f = x² + xy + y²: نثبّت y فنرى منحنى في x، ونثبّت x فنرى منحنى في y.
// ==========================================================================
LAB.define({
  id: 'partial-slices', num: 56, category: 'multivar', icon: LAB.ICON.surface,
  title: { ar: 'المشتقة الجزئية كقطعة في السطح', en: 'A partial derivative is a slice' },
  subtitle: { ar: 'التفاضل متعدد المتغيرات', en: 'Multivariable' },
  card: {
    ar: 'المشتقة الجزئية مش تجريد: لو قطعت السطح بمستوى ثابت y، بتحصل على منحنى عادي في x، وميله هو ∂f/∂x.',
    en: 'A partial derivative is not an abstraction: slice the surface with a plane of constant y and you get an ordinary curve in x whose slope is ∂f/∂x.'
  },
  fact: {
    ar: 'لـ f(x, y) = x² + xy + y²: تثبيت y يعطي دالة في x فقط، مشتقتها 2x + y = ∂f/∂x. وتثبيت x يعطي دالة في y، مشتقتها x + 2y = ∂f/∂y. الرسم يعرض القطعتين جنبًا إلى جنب مع المماس عند النقطة المشتركة. لاحظ أن الميلين مختلفان عمومًا: السطح يميل بمقدارين مختلفين في الاتجاهين، ولهذا لا يوجد «ميل» واحد بلا تحديد اتجاه.',
    en: 'For f(x, y) = x² + xy + y², fixing y leaves a function of x alone whose derivative is 2x + y = ∂f/∂x; fixing x leaves a function of y whose derivative is x + 2y = ∂f/∂y. The drawing shows both slices side by side with their tangents at the shared point. The two slopes generally differ: the surface tilts by different amounts along the two axes, which is why “the slope” is meaningless until a direction is named.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند (1, 2): ∂f/∂x = 4 و ∂f/∂y = 5. حرّك y: ميل قطعة x بيتغيّر، وميل قطعة y بيتغيّر كمان.',
    en: '<b>Try this:</b> at (1, 2) the partials are 4 and 5. Move y: the x-slice slope changes, and so does the y-slice slope.'
  },
  source: { label: 'Partial derivative — slices', url: 'https://en.wikipedia.org/wiki/Partial_derivative' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var x0 = 1, y0 = 2;
    function f(v, w) { return v * v + v * w + w * w; }
    function fx(v, w) { return 2 * v + w; }
    function fy(v, w) { return v + 2 * w; }

    var mF = api.metric({ label: { ar: 'f عند النقطة', en: 'f at the point' } });
    var mX = api.metric({ label: { ar: '∂f/∂x (قطعة y ثابتة)', en: '∂f/∂x (y fixed)' } });
    var mY = api.metric({ label: { ar: '∂f/∂y (قطعة x ثابتة)', en: '∂f/∂y (x fixed)' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الإحداثي x', en: 'coordinate x' },
      min: -2, max: 2, step: 0.02, value: x0,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x0 = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الإحداثي y', en: 'coordinate y' },
      min: -2, max: 2, step: 0.02, value: y0,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { y0 = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, half = W * 0.5;
      // القطعة الأولى: y ثابتة، المنحنى في x.
      var P1 = api.plot({ xlo: -2.2, xhi: 2.2, ylo: -2, yhi: 14, view: { x: 0, y: 0, w: half - 4, h: H }, pad: { l: 42, r: 12, t: 18, b: 28 } });
      P1.ctx.fillStyle = '#04070d'; P1.ctx.fillRect(0, 0, half, H);
      P1.frame({ xlab: 'x', ylab: 'f(x, y₀)' });
      P1.curve(function (v) { return f(v, y0); }, { color: api.C.teal, width: 2.4 });
      var m1 = fx(x0, y0), y1 = f(x0, y0);
      P1.line(x0 - 0.7, y1 - 0.7 * m1, x0 + 0.7, y1 + 0.7 * m1, { color: 'rgba(247,178,63,.95)', width: 1.8 });
      P1.dot(x0, y1, { color: api.C.amber, r: 5 });
      P1.text(api.t('y ثابتة عند ', 'y fixed at ') + api.n(y0.toFixed(2)), P1.gx0 + 6, P1.gy0 - 8, { color: api.C.muted });

      // القطعة الثانية: x ثابتة، المنحنى في y.
      var P2 = api.plot({ xlo: -2.2, xhi: 2.2, ylo: -2, yhi: 14, view: { x: half + 4, y: 0, w: half - 4, h: H }, pad: { l: 42, r: 12, t: 18, b: 28 } });
      P2.ctx.fillStyle = '#04070d'; P2.ctx.fillRect(half + 4, 0, half - 4, H);
      P2.frame({ xlab: 'y', ylab: 'f(x₀, y)' });
      P2.curve(function (w) { return f(x0, w); }, { color: api.C.violet, width: 2.4 });
      var m2 = fy(x0, y0), y2 = f(x0, y0);
      P2.line(y0 - 0.7, y2 - 0.7 * m2, y0 + 0.7, y2 + 0.7 * m2, { color: 'rgba(247,178,63,.95)', width: 1.8 });
      P2.dot(y0, y2, { color: api.C.amber, r: 5 });
      P2.text(api.t('x ثابتة عند ', 'x fixed at ') + api.n(x0.toFixed(2)), P2.gx0 + 6, P2.gy0 - 8, { color: api.C.muted });

      mF.set(f(x0, y0).toFixed(3));
      mX.set(m1.toFixed(3));
      mY.set(m2.toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل مشتقة جزئية ميل منحنى عادي ناتج عن تثبيت المتغير الآخر. لا يوجد ميل واحد للسطح قبل تحديد الاتجاه.',
      '<b>Takeaway:</b> Each partial derivative is the slope of an ordinary curve obtained by freezing the other variable. A surface has no single slope until a direction is named.'));
  }
});
