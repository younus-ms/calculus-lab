// ==========================================================================
// المحطة ٦٥ — التعويض: تغيير المتغيّر يعيد التكامل لصورة نعرفها
// ∫ 2x·cos(x²) dx  بالتعويض u = x²، du = 2x dx  →  ∫ cos u du = sin u.
// اللوحتان ترسمان نفس المساحة بمتغيّرين مختلفين.
// ==========================================================================
LAB.define({
  id: 'substitution', num: 65, category: 'integral', icon: LAB.ICON.curve,
  title: { ar: 'التعويض: تغيير المتغيّر', en: 'Substitution: change the variable' },
  subtitle: { ar: 'التكامل', en: 'Integration' },
  card: {
    ar: 'لو جوه التكامل دالة وجوزها مشتقتها، غيّر المتغيّر: المساحة نفسها بتتكتب بشكل أبسط وتتحلّ في خطوة.',
    en: 'When a function sits inside an integral next to its own derivative, change the variable: the same area takes a simpler form.'
  },
  fact: {
    ar: 'قاعدة السلسلة للتفاضل مقلوبةً تعطي التكامل بالتعويض: إذا u = g(x) فإن du = g′(x) dx و ∫ f(g(x))g′(x) dx = ∫ f(u) du. هنا g(x) = x²، g′(x) = 2x، والدالة f(u) = cos u، فالتكامل يصبح ∫ cos u du = sin u. المساحة لا تتغيّر بالتعويض — اللي بيتغيّر هو شكلها وحدودها: من 0 إلى 1.6 في x تصبح من 0 إلى 2.56 في u.',
    en: 'The chain rule read backwards gives integration by substitution: if u = g(x) then du = g′(x) dx and ∫ f(g(x))g′(x) dx = ∫ f(u) du. Here g(x) = x², g′(x) = 2x and f(u) = cos u, so the integral becomes ∫ cos u du = sin u. The area does not change under substitution; what changes is its shape and limits: from 0 to 1.6 in x becomes 0 to 2.56 in u.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك الطرف الأعلى: اللوحتان بتكبروا مع بعض، والأرقام في البطاقتين بتفضل متساوية. المساحة واحدة، الشكل مختلف.',
    en: '<b>Try this:</b> move the upper limit: both panels grow together and the two area figures stay equal. One area, two shapes.'
  },
  source: { label: 'Integration by substitution', url: 'https://en.wikipedia.org/wiki/Integration_by_substitution' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var x1 = 1.6, XM = 1.75;
    function f(x) { return 2 * x * Math.cos(x * x); }
    function g(u) { return Math.cos(u); }
    function sinInt(lo, hi) {
      var n = 800, s = 0, h = (hi - lo) / n;
      for (var i = 0; i < n; i++) s += f(lo + (i + 0.5) * h) * h;
      return s;
    }

    var mX = api.metric({ label: { ar: 'المساحة في x', en: 'area in x' } });
    var mU = api.metric({ label: { ar: 'المساحة في u', en: 'area in u' } });
    var mG = api.metric({ label: { ar: 'الفرق', en: 'difference' } });
    var mL = api.metric({ label: { ar: 'حدود u', en: 'u limits' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الطرف الأعلى x', en: 'upper limit x' },
      min: 0.2, max: XM, step: 0.01, value: x1,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x1 = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, half = W / 2;
      var u1 = x1 * x1;

      var P1 = api.plot({ xlo: 0, xhi: 1.9, ylo: -2.2, yhi: 2.2, view: { x: 0, y: 0, w: half, h: H }, pad: { l: 40, r: 12, t: 16, b: 28 } });
      P1.frame({ xlab: 'x', ylab: 'y' });
      P1.area(f, 0, x1, { fill: 'rgba(74,168,224,.24)', stroke: 'rgba(74,168,224,.6)' });
      P1.curve(f, { from: 0, to: XM, color: api.C.amber, width: 2.2 });
      P1.vline(x1, { color: 'rgba(147,166,192,.55)', dash: [3, 3] });

      var P2 = api.plot({ xlo: 0, xhi: 3.0, ylo: -1.15, yhi: 1.15, view: { x: half + 6, y: 0, w: W - half - 6, h: H }, pad: { l: 40, r: 12, t: 16, b: 28 } });
      P2.frame({ xlab: 'u', ylab: 'y' });
      P2.area(g, 0, u1, { fill: 'rgba(55,214,194,.24)', stroke: 'rgba(55,214,194,.6)' });
      P2.curve(g, { from: 0, to: 3, color: api.C.teal, width: 2.2 });
      P2.vline(u1, { color: 'rgba(147,166,192,.55)', dash: [3, 3] });

      P1.text(api.t('في متغيّر x', 'in x'), P1.gx0 + 8, P1.gy0 - 8, { align: 'left' });
      P1.text('2x·cos(x²)', P1.gx1 - 8, P1.gy1 + 14, { align: 'right', dir: 'ltr', color: api.C.amber });
      P2.text(api.t('في متغيّر u = x²', 'in u = x²'), P2.gx0 + 8, P2.gy0 - 8, { align: 'left' });
      P2.text('cos u', P2.gx1 - 8, P2.gy1 + 14, { align: 'right', dir: 'ltr', color: api.C.teal });

      var ax = sinInt(0, x1), au = Math.sin(u1) - Math.sin(0);
      mX.set(ax.toFixed(4));
      mU.set(au.toFixed(4));
      mG.set((ax - au).toFixed(6));
      mL.set('0 → ' + u1.toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التعويض بيلفّ التكامل الصعب على متغيّر جديد بحدود جديدة، والمساحة بتفضل هي هي.',
      '<b>Takeaway:</b> Substitution rewraps a hard integral in a new variable with new limits, and the area stays the same.'));
  }
});
