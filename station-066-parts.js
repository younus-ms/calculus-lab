// ==========================================================================
// المحطة ٦٦ — التكامل بالأجزاء: الهندسة وراء الصيغة
// المستطيل a·f(a) ينقسم إلى منطقتين: ∫₀^a f(x) dx  و  ∫ f⁻¹(y) dy.
// مجموعهما هو المستطيل نفسه — وهذه هي صيغة الأجزاء ∫u dv = uv − ∫v du.
// ==========================================================================
LAB.define({
  id: 'parts', num: 66, category: 'integral', icon: LAB.ICON.area,
  title: { ar: 'التكامل بالأجزاء: المستطيل ينقسم', en: 'Integration by parts: a rectangle splits' },
  subtitle: { ar: 'التكامل', en: 'Integration' },
  card: {
    ar: 'مساحة تحت المنحنى + مساحة تحت منحناه العكسي = مساحة المستطيل. الصيغة الشهيرة ماهي إلا هذه الصورة.',
    en: 'The area under a curve plus the area under its inverse fills a rectangle. That picture is the famous formula.'
  },
  fact: {
    ar: 'خُذ دالة متزايدة f ومعكوسها f⁻¹. المستطيل الذي عرضه a وارتفاعه f(a) ينقسم بخط المنحنى إلى منطقتين: ∫₀^a f(x) dx و ∫ f⁻¹(y) dy من 0 إلى f(a). مجموعهما يساوي a·f(a)، أي ∫u dv = uv − ∫v du بصيغة أخرى. هنا f(x) = eˣ ومعكوسها ln y: ∫₀^a eˣ dx = eᵃ − 1، و ∫₁^{eᵃ} ln y dy = a·eᵃ − eᵃ + 1، ومجموعهما a·eᵃ بالضبط.',
    en: 'Take an increasing f with inverse f⁻¹. The rectangle of width a and height f(a) is cut by the curve into two regions: ∫₀^a f(x) dx and ∫ f⁻¹(y) dy from 0 to f(a). Their sum is a·f(a), which is ∫u dv = uv − ∫v du in another dress. Here f(x) = eˣ with inverse ln y: ∫₀^a eˣ dx = eᵃ − 1 and ∫₁^{eᵃ} ln y dy = a·eᵃ − eᵃ + 1, summing exactly to a·eᵃ.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك a: المنطقة الرأسية والمنطقة الأفقية بتتبادلا المساحة بينهم، والمستطيل بيفضل ممتلئ تمامًا.',
    en: '<b>Try this:</b> move a: the vertical and horizontal regions trade area, and the rectangle stays exactly full.'
  },
  source: { label: 'Integration by parts', url: 'https://en.wikipedia.org/wiki/Integration_by_parts' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var a = 1.1;
    function f(x) { return Math.exp(x); }

    var mV = api.metric({ label: { ar: 'المساحة الرأسية ∫f', en: 'vertical area ∫f' } });
    var mH = api.metric({ label: { ar: 'المساحة الأفقية ∫f⁻¹', en: 'horizontal area ∫f⁻¹' } });
    var mR = api.metric({ label: { ar: 'المستطيل a·f(a)', en: 'the rectangle a·f(a)' } });

    api.ui.slider(api.panel, {
      label: { ar: 'العرض a', en: 'width a' },
      min: 0.2, max: 1.5, step: 0.01, value: a,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { a = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.1, xhi: 1.75, ylo: -0.3, yhi: 4.9, pad: { l: 44, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'x', ylab: 'y' });
      var fa = f(a);

      // المنطقة الرأسية: تحت eˣ من 0 إلى a
      P.area(f, 0, a, { fill: 'rgba(74,168,224,.28)', stroke: 'rgba(74,168,224,.7)' });

      // المنطقة الأفقية: بين المحور الصادي والمنحنى، من y = 1 إلى y = f(a)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(P.X(0), P.Y(1));
      for (var i = 0; i <= 120; i++) {
        var y = 1 + (fa - 1) * i / 120;
        ctx.lineTo(P.X(Math.log(y)), P.Y(y));
      }
      ctx.lineTo(P.X(0), P.Y(fa));
      ctx.closePath();
      ctx.fillStyle = 'rgba(55,214,194,.26)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(55,214,194,.7)'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.restore();

      P.curve(f, { from: -0.05, to: 1.6, color: api.C.amber, width: 2.4 });
      // حدود المستطيل
      P.rect(0, a, 0, fa, { stroke: 'rgba(147,166,192,.75)', width: 1.3 });
      P.dot(a, fa, { color: api.C.ink, r: 4 });
      P.vline(a, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.hline(fa, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });

      P.legend([
        { c: '#4aa8e0', t: api.t('المساحة الرأسية', 'vertical area'), v: (fa - 1).toFixed(3) },
        { c: api.C.teal, t: api.t('المساحة الأفقية', 'horizontal area'), v: (a * fa - fa + 1).toFixed(3) },
        { c: api.C.amber, t: api.t('الدالة', 'the curve'), v: 'e^x' }
      ], { pos: 'tl' });

      mV.set((fa - 1).toFixed(4));
      mH.set((a * fa - fa + 1).toFixed(4));
      mR.set((a * fa).toFixed(4));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الأجزاء مش قاعدة تحفيظ: هي تقسيم مستطيل إلى منطقتين. اختيار u و dv هو اختيار شكل التقسيم.',
      '<b>Takeaway:</b> Parts is not a rule to memorise: it is a rectangle cut in two. Choosing u and dv is choosing how to cut it.'));
  }
});
