// ==========================================================================
// المحطة ٣٢ — التحسين: صندوق من لوح كرتون
// من مربع 12×12 نقصّ مربعًا x من كل ركن: V = x(12 − 2x)²، والقمة عند x = 2.
// ==========================================================================
LAB.define({
  id: 'open-box', num: 32, category: 'apps', icon: LAB.ICON.area,
  title: { ar: 'التحسين: صندوق من لوح كرتون', en: 'Optimisation: a box from a sheet' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'من لوح 12×12، قصّ مربع من كل ركن واطوِ الأضلاع. قصّ صغير = صندوق ضحل، وقصّ كبير = قاعدة صغيرة. فيه قصّة واحدة بتعطي أكبر حجم.',
    en: 'From a 12×12 sheet, cut a square from each corner and fold up the sides. A small cut gives a shallow box, a large cut a small base. One cut size maximises the volume.'
  },
  fact: {
    ar: 'إذا قصصنا مربعًا ضلعه x من كل ركن، تصبح القاعدة (12 − 2x)×(12 − 2x) والارتفاع x، فالحجم V(x) = x(12 − 2x)² = 144x − 48x² + 4x³. المشتقة V′ = 144 − 96x + 12x² = 12(x² − 8x + 12) = 12(x − 2)(x − 6). الجذر المقبول x = 2 (لأن x = 6 يعطي قاعدة صفر)، والحجم 128 سم³. الطرفان x = 0 و x = 6 يعطيان حجم صفر، فالقمة داخلية بالضرورة.',
    en: 'Cutting a square of side x from each corner leaves a base of (12 − 2x)×(12 − 2x) and a height of x, so V(x) = x(12 − 2x)² = 144x − 48x² + 4x³. The derivative V′ = 144 − 96x + 12x² = 12(x − 2)(x − 6) has roots 2 and 6. Only x = 2 is usable (x = 6 collapses the base), giving 128 cm³. Both ends x = 0 and x = 6 give zero volume, so the maximum must be interior.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> x = 1 يعطي 100، و x = 2 يعطي 128، و x = 4 يعطي 64. القمة عند 2، والمشتقة بتصفّر هناك وتتغيّر من + إلى −.',
    en: '<b>Try this:</b> x = 1 gives 100, x = 2 gives 128, x = 4 gives 64. The peak is at 2, where the derivative vanishes and changes from + to −.'
  },
  source: { label: 'Optimisation — open box from a sheet', url: 'https://en.wikipedia.org/wiki/Mathematical_optimization' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66, onDraw: function () { draw(); } });
    var S = 12, x = 1.2;
    function vol(v) { return v * Math.pow(S - 2 * v, 2); }

    var mX = api.metric({ label: { ar: 'القصّة x', en: 'cut x' }, unit: { ar: 'سم', en: 'cm' } });
    var mB = api.metric({ label: { ar: 'ضلع القاعدة', en: 'base side' }, unit: { ar: 'سم', en: 'cm' } });
    var mV = api.metric({ label: { ar: 'الحجم', en: 'volume' }, unit: { ar: 'سم³', en: 'cm³' } });
    var mD = api.metric({ label: { ar: 'المشتقة V′', en: 'derivative V′' } });

    api.ui.slider(api.panel, {
      label: { ar: 'ضلع المربع المقصوص x', en: 'corner square x' },
      min: 0.1, max: 5.9, step: 0.02, value: x,
      format: function (v) { return v.toFixed(2) + ' cm'; },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, topH = H * 0.48;
      // اللوحة العلوية: اللوح ومربعات الأركان
      var P1 = api.plot({ xlo: -1, xhi: S + 1, ylo: -1, yhi: S + 1, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 34, r: 16, t: 12, b: 22 } });
      P1.ctx.fillStyle = '#04070d'; P1.ctx.fillRect(0, 0, W, topH);
      P1.rect(0, S, 0, S, { fill: 'rgba(55,214,194,.10)', stroke: api.C.teal, width: 2 });
      // الأركان المقصوصة
      [[0, 0], [S - x, 0], [0, S - x], [S - x, S - x]].forEach(function (c) {
        P1.rect(c[0], c[0] + x, c[1], c[1] + x, { fill: 'rgba(239,100,114,.28)', stroke: api.C.red });
      });
      P1.text('x', P1.X(x / 2), P1.Y(-0.35), { align: 'center', color: api.C.red, dir: 'ltr' });
      P1.text(api.t('القاعدة بعد الطي: ', 'base after folding: ') + api.n((S - 2 * x).toFixed(1)) + ' × ' + api.n((S - 2 * x).toFixed(1)),
        P1.X(S / 2), P1.Y(S / 2), { align: 'center', color: api.C.muted });

      // اللوحة السفلية: منحنى الحجم
      var P2 = api.plot({ xlo: 0, xhi: 6, ylo: 0, yhi: 140, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 34, r: 16, t: 12, b: 24 } });
      P2.frame({ xlab: 'x (سم)', ylab: api.t('الحجم', 'volume') });
      P2.curve(vol, { color: api.C.violet, width: 2.2, samples: 200 });
      P2.dot(2, vol(2), { color: api.C.green, r: 4.6 });
      P2.vline(2, { color: 'rgba(91,217,122,.55)', dash: [4, 4] });
      P2.text(api.t('القمة: ', 'peak: ') + api.n('x = 2, V = 128'), P2.X(2) + 8, P2.Y(128) + 6, { color: api.C.green, dir: 'ltr' });
      P2.dot(x, vol(x), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });

      mX.set(x.toFixed(2));
      mB.set((S - 2 * x).toFixed(2));
      mV.set(vol(x).toFixed(1));
      mD.set((144 - 96 * x + 12 * x * x).toFixed(1));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> V′ = 12(x − 2)(x − 6): الجذر المقبول x = 2، والحجم 128 سم³. الطرفان يعطيان صفرًا، فالقمة داخلية حيث تنعدم المشتقة.',
      '<b>Takeaway:</b> V′ = 12(x − 2)(x − 6): the usable root is x = 2 with volume 128 cm³. Both ends give zero, so the maximum sits inside where the derivative vanishes.'));
  }
});
