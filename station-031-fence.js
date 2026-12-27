// ==========================================================================
// المحطة ٣١ — التحسين: أطول مساحة بسياج ثابت
// سياج بطول 20 م على ثلاثة أضلاع (الرابع نهر): A = x(20 − 2x)، والقمة عند x = 5.
// ==========================================================================
LAB.define({
  id: 'fence', num: 31, category: 'apps', icon: LAB.ICON.area,
  title: { ar: 'التحسين: أطول مساحة بسياج ثابت', en: 'Optimisation: the largest area for a fixed fence' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'عندك 20 متر سياج وعايز أكبر مساحة. لو خليت العرض صغير جدًا المساحة صغيرة، ولو كبّرته يقل الطول. فيه عرض واحد بيعطي أقصى مساحة، والمشتقة هي اللي بتلاقيه.',
    en: 'You have 20 metres of fence and want the largest area. Too narrow and the area is small; too wide and the length shrinks. One width gives the maximum, and the derivative finds it.'
  },
  fact: {
    ar: 'لو عرض المستطيل x، فالطول 20 − 2x (ضلعان للعرض وضلع للطول، والرابع نهر). المساحة A(x) = x(20 − 2x) = 20x − 2x²، ومشتقتها A′ = 20 − 4x. تنعدم عند x = 5، وهي قيمة عظمى لأن A″ = −4 < 0. عندها الطول 10 والمساحة 50 م². النتيجة العامة: بالسياج الثلاثي، العرض الأمثل هو سُدس الطول الكلي، والمساحة العظمى L²/8.',
    en: 'With width x the length is 20 − 2x (two widths and one length, the fourth side being the river). The area is A(x) = x(20 − 2x) = 20x − 2x², whose derivative is A′ = 20 − 4x. It vanishes at x = 5, a maximum because A″ = −4 < 0. There the length is 10 and the area is 50 m². In general, for a three-sided fence the best width is one sixth of the total length and the maximum area is L²/8.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> x = 2 يعطي مساحة 32، و x = 5 يعطي 50، و x = 9 يعطي 18. القمة في النص بالضبط، والمشتقة بتصفّر عندها.',
    en: '<b>Try this:</b> x = 2 gives an area of 32, x = 5 gives 50, x = 9 gives 18. The peak sits in the middle, and the derivative is zero there.'
  },
  source: { label: 'Optimisation — maximum area', url: 'https://en.wikipedia.org/wiki/Mathematical_optimization' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66, onDraw: function () { draw(); } });
    var L = 20, x = 3;
    function len(v) { return L - 2 * v; }
    function area(v) { return v * len(v); }

    var mX = api.metric({ label: { ar: 'العرض x', en: 'width x' }, unit: { ar: 'م', en: 'm' } });
    var mY = api.metric({ label: { ar: 'الطول', en: 'length' }, unit: { ar: 'م', en: 'm' } });
    var mA = api.metric({ label: { ar: 'المساحة', en: 'area' }, unit: { ar: 'م²', en: 'm²' } });
    var mD = api.metric({ label: { ar: 'المشتقة A′', en: 'derivative A′' } });

    api.ui.slider(api.panel, {
      label: { ar: 'عرض المستطيل x', en: 'rectangle width x' },
      min: 0.2, max: 9.8, step: 0.05, value: x,
      format: function (v) { return v.toFixed(2) + ' m'; },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h;
      // اللوحة العلوية: المستطيل كما هو بالمقياس، والنهر فوقه.
      var topH = H * 0.46;
      var P1 = api.plot({ xlo: -1, xhi: 21, ylo: -1, yhi: 11, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 30, r: 16, t: 14, b: 22 } });
      P1.ctx.fillStyle = '#04070d'; P1.ctx.fillRect(0, 0, W, topH);
      // النهر: شريط أزرق أعلى المستطيل
      var yTop = len(x);
      P1.rect(0, yTop, yTop, yTop + 1.2, { fill: 'rgba(74,168,224,.25)', stroke: null });
      P1.text(api.t('النهر (الضلع الرابع مجاني)', 'river (fourth side is free)'), P1.X(10), P1.Y(yTop + 0.7), { align: 'center', color: api.C.blue });
      // المستطيل: عرض x وطول len(x)
      P1.rect(0, x, 0, yTop, { fill: 'rgba(55,214,194,.14)', stroke: api.C.teal, width: 2 });
      P1.text('x = ' + api.n(x.toFixed(2)), P1.X(x / 2), P1.Y(-0.4), { align: 'center', color: api.C.teal, dir: 'ltr' });
      P1.text('y = ' + api.n(yTop.toFixed(2)), P1.X(x) + 6, P1.Y(yTop / 2), { color: api.C.amber, dir: 'ltr' });

      // اللوحة السفلية: منحنى المساحة مع نقطة الحالة والقمة.
      var P2 = api.plot({ xlo: 0, xhi: 10, ylo: 0, yhi: 55, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 30, r: 16, t: 14, b: 24 } });
      P2.frame({ xlab: 'x (م)', ylab: api.t('المساحة', 'area') });
      P2.curve(area, { color: api.C.violet, width: 2.2, samples: 200 });
      P2.vline(5, { color: 'rgba(91,217,122,.6)', dash: [4, 4] });
      P2.dot(5, area(5), { color: api.C.green, r: 4.6 });
      P2.text(api.t('القمة: ', 'peak: ') + api.n('x = 5, A = 50'), P2.X(5) + 8, P2.Y(50) + 4, { color: api.C.green, dir: 'ltr' });
      P2.dot(x, area(x), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      P2.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });

      mX.set(x.toFixed(2));
      mY.set(yTop.toFixed(2));
      mA.set(area(x).toFixed(2));
      mD.set((L - 4 * x).toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> A′ = 20 − 4x تنعدم عند x = 5، وهي قمة لأن A″ سالبة. العرض الأمثل سُدس طول السياج، والمساحة العظمى 50 م².',
      '<b>Takeaway:</b> A′ = 20 − 4x vanishes at x = 5, a maximum because A″ is negative. The best width is a sixth of the fence length and the largest area is 50 m².'));
  }
});
