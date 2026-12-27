// ==========================================================================
// المحطة ٨٧ — قانون نيوتن للتبريد
// T′ = −k(T − T_env)، فالحل T = T_env + (T₀ − T_env)e^{−kt}.
// الفرق عن المحيط يتناقص أُسّيًا، والحرارة تقترب من المحيط ولا تتجاوزه.
// ==========================================================================
LAB.define({
  id: 'cooling', num: 87, category: 'series', icon: LAB.ICON.curve,
  title: { ar: 'قانون نيوتن للتبريد', en: 'Newton’s law of cooling' },
  subtitle: { ar: 'تطبيقات المعادلات', en: 'Applications of ODEs' },
  card: {
    ar: 'سرعة التبريد بتعتمد على الفرق بين حرارة الجسم والمحيط. الفرق ده بيصغر أُسّيًا، فالجسم بيقرب من حرارة الغرفة.',
    en: 'The rate of cooling depends on the gap between the object and its surroundings. That gap decays exponentially, so the object drifts toward room temperature.'
  },
  fact: {
    ar: 'قانون نيوتن للتبريد: T′ = −k(T − T_env) مع k > 0. هذه معادلة قابلة للفصل، وحلّها T(t) = T_env + (T₀ − T_env)e^{−kt}. الفرق D = T − T_env يتناقص أُسّيًا بنفس معدل النمو الذي رأيناه في المحطة ٧١، لكن بإشارة سالبة. النتيجة العملية: زمن التبريد لنصف الفرق ثابت (ln 2 / k) مهما كان الفرق الابتدائي، ولهذا تُستخدم هذه المعادلة في الطب الشرعي لتقدير وقت الوفاة، وفي الهندسة لاختبار العزل.',
    en: 'Newton’s law of cooling: T′ = −k(T − T_env) with k > 0. It is separable and its solution is T(t) = T_env + (T₀ − T_env)e^{−kt}. The gap D = T − T_env decays exponentially at the same rate as the growth in station 71, with a negative sign. The practical consequence: the time to halve the gap is constant (ln 2 / k) whatever the starting gap, which is why the law is used in forensics to estimate time of death and in engineering to test insulation.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر حرارة المحيط: المنحنى بيقترب من مستوى مختلف. غيّر k: الاقتراب بيبقى أسرع أو أبطأ لكن الشكل واحد.',
    en: '<b>Try this:</b> change the surroundings and the curve heads for a different level. Change k and it approaches faster or slower, with the same shape.'
  },
  source: { label: 'Newton’s law of cooling', url: 'https://en.wikipedia.org/wiki/Newton%27s_law_of_cooling' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var k = 0.35, T0 = 90, Tenv = 22, t = 4, TMAX = 20;
    var mT = api.metric({ label: { ar: 'حرارة الجسم', en: 'object temperature' }, unit: { ar: '°', en: '°' } });
    var mD = api.metric({ label: { ar: 'الفرق عن المحيط', en: 'gap to surroundings' } });
    var mH = api.metric({ label: { ar: 'زمن نصف الفرق', en: 'half-gap time' } });

    api.ui.slider(api.panel, {
      label: { ar: 'ثابت التبريد k', en: 'cooling constant k' },
      min: 0.05, max: 0.9, step: 0.01, value: k,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { k = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الحرارة الابتدائية T₀', en: 'starting temperature T₀' },
      min: 30, max: 100, step: 1, value: T0,
      format: function (v) { return v.toFixed(0); },
      oninput: function (v) { T0 = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'حرارة المحيط', en: 'surrounding temperature' },
      min: 0, max: 40, step: 1, value: Tenv,
      format: function (v) { return v.toFixed(0); },
      oninput: function (v) { Tenv = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الزمن t', en: 'time t' },
      min: 0, max: TMAX, step: 0.1, value: t,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { t = v; draw(); }
    });

    function T(tt) { return Tenv + (T0 - Tenv) * Math.exp(-k * tt); }

    function draw() {
      var P = api.plot({ xlo: -0.5, xhi: TMAX + 1, ylo: 0, yhi: 105, pad: { l: 44, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 't', ylab: 'T', yfmt: function (v) { return v.toFixed(0); } });
      P.hline(Tenv, { color: 'rgba(147,166,192,.6)', width: 1.4, dash: [6, 4] });
      P.text(api.t('حرارة المحيط', 'surroundings'), P.gx1 - 8, P.Y(Tenv) - 6, { align: 'right', color: api.C.muted });
      P.curve(T, { from: 0, to: TMAX, color: api.C.amber, width: 2.5, samples: 300 });
      P.vline(t, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.dot(t, T(t), { color: api.C.ink, r: 5, halo: 'rgba(240,244,250,.15)' });
      P.label(T(t).toFixed(1), t, T(t), { dx: 8, dy: -8, dir: 'ltr', align: 'left', color: api.C.ink });

      var half = Tenv + (T0 - Tenv) / 2, th = Math.log(2) / k;
      if (th < TMAX) {
        P.hline(half, { color: 'rgba(55,214,194,.45)', width: 1, dash: [3, 3] });
        P.vline(th, { color: 'rgba(55,214,194,.45)', dash: [3, 3] });
        P.dot(th, half, { color: api.C.teal, r: 4 });
      }

      P.legend([
        { c: api.C.amber, t: api.t('حرارة الجسم', 'the object') },
        { c: api.C.teal, t: api.t('نصف الفرق', 'half the gap'), v: th.toFixed(2) }
      ], { pos: 'tr' });

      mT.set(T(t).toFixed(2));
      mD.set((T(t) - Tenv).toFixed(2));
      mH.set(th.toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الفرق عن المحيط هو اللي بيتبريد، وهو اللي بيتناقص أُسّيًا. زمن نصف الفرق ثابت مهما كانت البداية.',
      '<b>Takeaway:</b> The gap to the surroundings is what cools, and it decays exponentially. The half-gap time is fixed whatever the start.'));
  }
});
