// ==========================================================================
// المحطة ٩٨ — كثافة الاحتمال والقيمة المتوقعة
// f(x) = λe^(−λx) على [0, ∞)، المساحة الكلية 1، و E[X] = ∫x·f dx = 1/λ.
// ==========================================================================
LAB.define({
  id: 'probability', num: 98, category: 'integral', icon: LAB.ICON.area,
  title: { ar: 'كثافة الاحتمال: المساحة هي الاحتمال', en: 'Probability density: the area is the probability' },
  subtitle: { ar: 'تطبيقات التكامل', en: 'Applications of integration' },
  card: {
    ar: 'في التوزيعات المتصلة الاحتمال مش ارتفاع، بل مساحة تحت المنحنى. والقيمة المتوقعة متوسط موزون بالمساحة.',
    en: 'For a continuous distribution the probability is not the height, it is the area under the curve. The expected value is an area-weighted average.'
  },
  fact: {
    ar: 'دالة الكثافة f(x) = λe^(−λx) لـ x ≥ 0 تصف زمن انتظار: المساحة تحت المنحنى من a إلى b هي احتمال أن تقع القيمة بينهما، والمساحة الكلية ∫₀^∞ f dx = 1 لأن شيئًا واحدًا لا بد أن يحدث. القيمة المتوقعة E[X] = ∫₀^∞ x·f(x) dx = 1/λ، وهي متوسط موزون بالمساحة تمامًا كمركز الكتلة في المحطة السابقة: نفس التكامل بتفسير مختلف. لاحظ أن الارتفاع عند الصفر يساوي λ، وهو ليس احتمالًا؛ احتمال أن تساوي القيمة صفرًا بالضبط يساوي صفرًا.',
    en: 'The density f(x) = λe^(−λx) for x ≥ 0 describes a waiting time: the area under the curve from a to b is the probability the value falls between them, and the total area ∫₀^∞ f dx = 1 because something must happen. The expected value is E[X] = ∫₀^∞ x·f(x) dx = 1/λ, an area-weighted average exactly like the centre of mass in the previous station: the same integral with a different reading. Note that the height at zero equals λ, which is not a probability; the probability of landing exactly on zero is itself zero.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر λ: المنحنى بيبقى حاد والقيمة المتوقعة بتقرب من الصفر. المساحة الكلية دايمًا 1.',
    en: '<b>Try this:</b> raise λ and the curve gets sharp while the expected value drops toward zero. The total area is always 1.'
  },
  source: { label: 'Probability density function', url: 'https://en.wikipedia.org/wiki/Probability_density_function' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var lam = 0.6, b = 2.5;
    function f(x) { return lam * Math.exp(-lam * x); }
    function F(x) { return 1 - Math.exp(-lam * x); }

    var mE = api.metric({ label: { ar: 'القيمة المتوقعة 1/λ', en: 'the expected value 1/λ' } });
    var mP = api.metric({ label: { ar: 'P(X < b)', en: 'P(X < b)' } });
    var mQ = api.metric({ label: { ar: 'P(X > b)', en: 'P(X > b)' } });
    var mH = api.metric({ label: { ar: 'الارتفاع عند 0 = λ', en: 'the height at 0 = λ' } });

    api.ui.slider(api.panel, {
      label: { ar: 'المعامل λ', en: 'the rate λ' },
      min: 0.2, max: 2, step: 0.05, value: lam,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { lam = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الحد b', en: 'the cut-off b' },
      min: 0, max: 6, step: 0.05, value: b,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { b = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.2, xhi: 6.2, ylo: -0.1, yhi: 2.1, pad: { l: 42, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      // المساحة من 0 إلى b = الاحتمال
      P.area(f, 0, Math.max(b, 0.001), { fill: 'rgba(55,214,194,.26)' });
      P.area(f, Math.max(b, 0.001), 6.2, { fill: 'rgba(239,100,114,.14)' });
      P.curve(f, { from: 0, to: 6.2, color: api.C.teal, width: 2.4, samples: 300 });
      var mu = 1 / lam;
      if (mu <= 6.2) {
        P.vline(mu, { color: api.C.violet, dash: [5, 4], width: 1.4 });
        P.text('E[X] = ' + mu.toFixed(2), P.X(mu) + 6, P.gy1 + 14, { align: 'left', dir: 'ltr', color: api.C.violet });
      }
      P.vline(b, { color: 'rgba(147,166,192,.45)', dash: [3, 3] });
      P.text('b = ' + b.toFixed(2), P.X(b) - 4, P.gy0 - 8, { align: 'right', dir: 'ltr', color: api.C.muted });
      P.legend([
        { c: api.C.teal, t: api.t('P(X < b)', 'P(X < b)'), v: F(b).toFixed(3) },
        { c: api.C.red, t: api.t('P(X > b)', 'P(X > b)'), v: (1 - F(b)).toFixed(3) },
        { c: api.C.violet, t: api.t('المتوسط', 'the mean'), v: mu.toFixed(2) }
      ], { pos: 'tr' });

      mE.set(mu.toFixed(4));
      mP.set(F(b).toFixed(4));
      mQ.set((1 - F(b)).toFixed(4));
      mH.set(lam.toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الاحتمال = مساحة، والكل = 1. القيمة المتوقعة نفس تكامل مركز الكتلة بتفسير احتمالي.',
      '<b>Takeaway:</b> Probability is area, and the whole area is 1. The expected value is the centroid integral read as an average.'));
  }
});
