// ==========================================================================
// المحطة ٦٣ — النظرية الأساسية، الجزء الأول: مساحة متغيّرة
// A(x) = ∫₀ˣ f. الرسم العلوي: f والمساحة حتى x. السفلي: A(x) ومماسها.
// ميل مماس A عند x يساوي f(x) بالضبط — هذا هو A′ = f.
// ==========================================================================
LAB.define({
  id: 'ftc-part1', num: 63, category: 'integral', icon: LAB.ICON.area,
  title: { ar: 'النظرية الأساسية ١: المساحة كمشتقة', en: 'The fundamental theorem, part 1' },
  subtitle: { ar: 'التكامل', en: 'Integration' },
  card: {
    ar: 'لو حرّكت الطرف الأعلى للمساحة، المساحة بتزيد بمعدل هو ارتفاع الدالة نفسها. يعني المساحة لها مشتقة، وهي f.',
    en: 'Slide the right edge of the area and the area grows at a rate equal to the height of the curve. The area has a derivative, and it is f.'
  },
  fact: {
    ar: 'عرّف A(x) = ∫ₐˣ f(t) dt. عند زيادة x بمقدار h تزيد المساحة بشريط عرضه h وارتفاعه ≈ f(x)، فـ (A(x+h) − A(x))/h ≈ f(x)، وبأخذ النهاية نحصل على A′(x) = f(x). أي أن التكامل والتفاضل عمليتان عكسيتان: كل دالة متصلة لها دالة أصلية، وهي A. هنا f(x) = 0.6 + 0.5x، فالمساحة A(x) = 0.6x + 0.25x²، وميل مماسها عند أي x هو 0.6 + 0.5x.',
    en: 'Define A(x) = ∫ₐˣ f(t) dt. Raising x by h adds a strip of width h and height ≈ f(x), so (A(x+h) − A(x))/h ≈ f(x); taking the limit gives A′(x) = f(x). Integration and differentiation are inverse operations: every continuous function has an antiderivative, and it is A. Here f(x) = 0.6 + 0.5x, so A(x) = 0.6x + 0.25x² and the slope of its tangent at any x is 0.6 + 0.5x.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك x: ميل المماس في اللوحة السفلية بيتغيّر بنفس ارتفاع المنحنى في اللوحة العلوية. عند x = 0 الميل 0.6، وعند x = 3 بيبقى 2.1.',
    en: '<b>Try this:</b> move x: the tangent slope below changes exactly with the height above. At x = 0 the slope is 0.6; at x = 3 it is 2.1.'
  },
  source: { label: 'Fundamental theorem of calculus', url: 'https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus' },

  init: function (api) {
    var st = api.stage({ ratio: 0.86, onDraw: function () { draw(); } });
    var x = 1.6, XMAX = 3;
    function f(t) { return 0.6 + 0.5 * t; }
    function A(t) { return 0.6 * t + 0.25 * t * t; }

    var mA = api.metric({ label: { ar: 'المساحة A(x)', en: 'the area A(x)' } });
    var mF = api.metric({ label: { ar: 'ارتفاع الدالة f(x)', en: 'the height f(x)' } });
    var mD = api.metric({ label: { ar: 'ميل A المحسوب عدديًا', en: 'A′ measured numerically' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الطرف الأعلى x', en: 'the upper edge x' },
      min: 0, max: XMAX, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, topH = H * 0.46;

      var P1 = api.plot({ xlo: -0.1, xhi: 3.2, ylo: -0.25, yhi: 2.5, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 44, r: 16, t: 12, b: 24 } });
      P1.frame({ ylab: 'f' });
      P1.area(f, 0, Math.max(0.001, x), { fill: 'rgba(74,168,224,.22)', stroke: 'rgba(74,168,224,.65)' });
      P1.curve(f, { from: 0, to: XMAX, color: api.C.amber, width: 2.3 });
      P1.vline(x, { color: 'rgba(247,178,63,.45)', dash: [3, 3] });
      P1.dot(x, f(x), { color: api.C.amber, r: 4.5 });
      P1.label('f(x) = ' + f(x).toFixed(2), x, f(x), { dx: 8, dy: -8, color: api.C.amber, dir: 'ltr', align: 'left' });

      var P2 = api.plot({ xlo: -0.1, xhi: 3.2, ylo: -0.3, yhi: 4.4, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 44, r: 16, t: 12, b: 26 } });
      P2.frame({ xlab: 'x', ylab: 'A' });
      P2.curve(A, { from: 0, to: XMAX, color: api.C.teal, width: 2.4, samples: 240 });
      var y0 = A(x), m = f(x);
      var dx = 0.55, dy = m * dx;
      P2.line(Math.max(0, x - dx), A(Math.max(0, x - dx)), Math.min(XMAX, x + dx), A(Math.min(XMAX, x + dx)), { color: api.C.red, width: 1.8, dash: [6, 4] });
      P2.vline(x, { color: 'rgba(55,214,194,.30)', dash: [3, 3] });
      P2.dot(x, y0, { color: api.C.teal, r: 5, halo: 'rgba(55,214,194,.18)' });
      P2.text(api.t('ميل المماس = f(x)', 'tangent slope = f(x)'), P2.gx1 - 8, P2.gy1 + 16, { align: 'right', color: api.C.red });
      P2.legend([
        { c: api.C.teal, t: 'A(x)', v: y0.toFixed(3) },
        { c: api.C.red, t: api.t('المماس', 'tangent'), v: m.toFixed(3) }
      ], { pos: 'bl' });

      var h = 1e-4;
      var num = (A(Math.min(XMAX, x + h)) - A(Math.max(0, x - h))) / (Math.min(XMAX, x + h) - Math.max(0, x - h));
      mA.set(y0.toFixed(4));
      mF.set(m.toFixed(4));
      mD.set(num.toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ميل منحنى المساحة عند x هو ارتفاع f عند x. التفاضل بيقرأ معدل تغيّر المساحة، والتكامل بيجمع التغيّر.',
      '<b>Takeaway:</b> The slope of the area curve at x is the height f at x. Differentiation reads the rate at which area grows; integration accumulates it.'));
  }
});
