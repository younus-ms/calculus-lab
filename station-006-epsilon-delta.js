// ==========================================================================
// المحطة ٦ — تعريف ε–δ: كم يجب أن أقترب؟
// نختار ε (سماحية رأسية) ثم يُحسب أصغر δ (مسافة أفقية) تكفي: δ من الحلّ الدقيق
// للمتباينة |x² − a²| < ε، وليس من تخمين.
// ==========================================================================
LAB.define({
  id: 'epsilon-delta', num: 6, category: 'limits', icon: LAB.ICON.curve,
  title: { ar: 'تعريف ε–δ: كم أقترب؟', en: 'The ε–δ definition: how close?' },
  subtitle: { ar: 'النهايات', en: 'Limits' },
  card: {
    ar: 'النهاية مش «قريب» بالكلام: من أجل أي سماحية ε حوالين L، فيه مسافة δ حوالين a تضمن إن كل قيم f جوه السماحية. الرسم بيوريك المستطيل ده.',
    en: 'A limit is not loose talk about “close”: for any tolerance ε around L there is a distance δ around a that keeps every f value inside the tolerance. The drawing shows that rectangle.'
  },
  fact: {
    ar: 'التعريف: لكل ε > 0 يوجد δ > 0 بحيث 0 < |x − a| < δ يستلزم |f(x) − L| < ε. من أجل f(x) = x² عند a: نحلّ |x² − a²| < ε فنحصل على جذر(a² − ε) < x < جذر(a² + ε)، ومنه δ = أصغر المسافتين إلى a. لاحظ أن δ/ε ≈ 1/(2a) = 1/f′(a): كلما كان المنحنى أشدّ انحدارًا، احتجت δ أصغر لنفس السماحية — وهذا رابط مباشر بين التعريف والمشتقة.',
    en: 'The definition: for every ε > 0 there is δ > 0 such that 0 < |x − a| < δ implies |f(x) − L| < ε. For f(x) = x² at a, solving |x² − a²| < ε gives sqrt(a² − ε) < x < sqrt(a² + ε), so δ is the smaller distance to a. Note δ/ε ≈ 1/(2a) = 1/f′(a): the steeper the curve, the smaller the δ you need for the same tolerance, a direct link between the definition and the derivative.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اختر a = 3 وصغّر ε. δ بتصغر معاها، والنسبة δ/ε بتبقى حوالي 1/6 لأن ميل المنحنى عند 3 هو 6.',
    en: '<b>Try this:</b> pick a = 3 and shrink ε. δ shrinks with it, and the ratio δ/ε settles near 1/6, because the slope at 3 is 6.'
  },
  source: { label: '(ε, δ)-definition of limit', url: 'https://en.wikipedia.org/wiki/(%CE%B5,_%CE%B4)-definition_of_limit' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52, onDraw: function () { draw(); } });
    var a = 2;                                   // نقطة النهاية
    var eps = 0.6;                               // السماحية الرأسية
    function f(v) { return v * v; }
    function L() { return a * a; }
    // δ الدقيقة: أصغر مسافة أفقية تُخرج الدالة من شريط السماحية.
    function delta() {
      var lo = Math.sqrt(Math.max(0, L() - eps));
      var hi = Math.sqrt(L() + eps);
      return Math.min(a - lo, hi - a);
    }

    var mA = api.metric({ label: { ar: 'النقطة a', en: 'point a' } });
    var mE = api.metric({ label: { ar: 'السماحية ε', en: 'tolerance ε' } });
    var mD = api.metric({ label: { ar: 'المسافة المطلوبة δ', en: 'needed δ' } });
    var mR = api.metric({ label: { ar: 'δ/ε ≈ 1/f′(a)', en: 'δ/ε ≈ 1/f′(a)' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'النقطة a', en: 'Point a' },
      value: 2,
      options: [
        { value: 1, label: { ar: 'a = 1', en: 'a = 1' } },
        { value: 2, label: { ar: 'a = 2', en: 'a = 2' } },
        { value: 3, label: { ar: 'a = 3', en: 'a = 3' } }
      ],
      onchange: function (v) { a = Number(v); draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'السماحية ε', en: 'Tolerance ε' },
      min: 0.05, max: 2, step: 0.01, value: eps,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { eps = v; draw(); }
    });

    function draw() {
      var d = delta();
      var xlo = Math.max(-0.2, a - 1.6), xhi = a + 1.6;
      var ylo = Math.max(0, L() - 2.6), yhi = L() + 2.6;
      var P = api.plot({ xlo: xlo, xhi: xhi, ylo: ylo, yhi: yhi, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      // شريط السماحية الأفقي حول L
      P.ctx.save();
      P.ctx.fillStyle = 'rgba(239,100,114,.10)';
      P.ctx.fillRect(P.gx0, P.Y(L() + eps), P.gx1 - P.gx0, Math.abs(P.Y(L() - eps) - P.Y(L() + eps)));
      P.ctx.restore();
      P.hline(L() + eps, { color: 'rgba(239,100,114,.6)', dash: [4, 4], width: 1 });
      P.hline(L() - eps, { color: 'rgba(239,100,114,.6)', dash: [4, 4], width: 1 });
      P.text('L + ε', P.gx1 - 4, P.Y(L() + eps) - 4, { color: api.C.red, align: 'right' });
      P.text('L − ε', P.gx1 - 4, P.Y(L() - eps) + 12, { color: api.C.red, align: 'right' });
      // شريط δ الرأسي
      P.ctx.save();
      P.ctx.fillStyle = 'rgba(55,214,194,.10)';
      P.ctx.fillRect(P.X(a - d), P.gy1, Math.abs(P.X(a + d) - P.X(a - d)), P.gy0 - P.gy1);
      P.ctx.restore();
      P.vline(a - d, { color: 'rgba(55,214,194,.65)', dash: [4, 4], width: 1 });
      P.vline(a + d, { color: 'rgba(55,214,194,.65)', dash: [4, 4], width: 1 });
      P.curve(f, { color: api.C.teal, width: 2.4 });
      // نقاط الحدود: عندها يلمس المنحنى حافة السماحية بالضبط.
      P.dot(a - d, f(a - d), { color: api.C.amber, r: 3.6 });
      P.dot(a + d, f(a + d), { color: api.C.amber, r: 3.6 });
      P.dot(a, L(), { color: api.C.red, r: 4.4 });
      P.text(api.t('δ', 'δ'), P.X(a - d) - 10, P.gy0 - 6, { color: api.C.teal });
      P.text(api.t('δ', 'δ'), P.X(a + d) + 4, P.gy0 - 6, { color: api.C.teal });

      mA.set(String(a));
      mE.set(eps.toFixed(2));
      mD.set(d.toFixed(4));
      mR.set((d / eps).toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> لكل سماحية ε فيه مسافة δ تضمن البقاء جوه السماحية، و δ ≈ ε/|f′(a)|. المنحنى الأشدّ انحدارًا يحتاج مسافة أصغر.',
      '<b>Takeaway:</b> Every tolerance ε has a distance δ that keeps the curve inside it, and δ ≈ ε/|f′(a)|. A steeper curve needs a smaller distance.'));
  }
});
