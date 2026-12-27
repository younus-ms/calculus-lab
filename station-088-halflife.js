// ==========================================================================
// المحطة ٨٨ — عمر النصف والتحلّل الإشعاعي
// N(t) = N₀·2^(−t/T). كل فترة T ينزل المتبقي للنصف، وهذا هو معنى الأُسّ السالب.
// ==========================================================================
LAB.define({
  id: 'halflife', num: 88, category: 'series', icon: LAB.ICON.curve,
  title: { ar: 'عمر النصف: نصف كل فترة', en: 'Half-life: halving on a fixed clock' },
  subtitle: { ar: 'تطبيقات المعادلات', en: 'Applications of ODEs' },
  card: {
    ar: 'عمر النصف هو الزمن اللي بتنزل فيه الكمية للنص. الرسم بيوريك كل نصف على حدة: نصف، ربع، ثمن…',
    en: 'Half-life is the time for the amount to fall by half. The drawing marks each halving: a half, a quarter, an eighth.'
  },
  fact: {
    ar: 'التحلّل الإشعاعي يتبع N′ = −λN، وحلّه N = N₀e^{−λt}. عمر النصف T مرتبط بثابت التحلّل بالعلاقة T = ln 2 / λ، ومنه N = N₀·2^(−t/T). الخاصية الأساسية أن عمر النصف لا يعتمد على الكمية الابتدائية: بعد أي عدد من أنصاف الأعمار يبقى نفس الكسر. بعد 10 أنصاف أعمار يبقى 1/1024 ≈ 0.1% فقط. هذا هو أساس التأريخ بالكربون-14 (عمر نصفه 5730 سنة) وباليورانيوم في تأريخ الصخور.',
    en: 'Radioactive decay follows N′ = −λN with solution N = N₀e^{−λt}. The half-life T is tied to the decay constant by T = ln 2 / λ, giving N = N₀·2^(−t/T). The key property is that the half-life does not depend on the starting amount: after any number of half-lives the same fraction remains. After 10 half-lives only 1/1024 ≈ 0.1% is left. That is the basis of carbon-14 dating (half-life 5730 years) and of uranium dating of rocks.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك t: كل ما تعدّي خط متقطّع، الكمية بتنزل للنص بالظبط. جرّب عمر نصف صغير: كل حاجة بتسرع.',
    en: '<b>Try this:</b> move t: each dashed line halves what is left. Try a short half-life and everything speeds up.'
  },
  source: { label: 'Half-life', url: 'https://en.wikipedia.org/wiki/Half-life' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var T = 3, N0 = 100, t = 4, TMAX = 24;
    function N(tt) { return N0 * Math.pow(0.5, tt / T); }

    var mN = api.metric({ label: { ar: 'الكمية المتبقية', en: 'amount left' } });
    var mP = api.metric({ label: { ar: 'النسبة المتبقية', en: 'fraction left' }, unit: { ar: '%', en: '%' } });
    var mH = api.metric({ label: { ar: 'عدد أنصاف الأعمار', en: 'half-lives elapsed' } });

    api.ui.slider(api.panel, {
      label: { ar: 'عمر النصف T', en: 'half-life T' },
      min: 0.5, max: 8, step: 0.1, value: T,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { T = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الكمية الابتدائية N₀', en: 'starting amount N₀' },
      min: 20, max: 200, step: 5, value: N0,
      format: function (v) { return v.toFixed(0); },
      oninput: function (v) { N0 = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الزمن t', en: 'time t' },
      min: 0, max: TMAX, step: 0.1, value: t,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { t = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.5, xhi: TMAX + 1, ylo: 0, yhi: N0 * 1.12, pad: { l: 44, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 't', ylab: 'N', yfmt: function (v) { return v.toFixed(0); } });
      // خطوط أنصاف الأعمار
      for (var i = 1; i * T <= TMAX; i++) {
        P.vline(i * T, { color: 'rgba(147,166,192,.28)', dash: [3, 4] });
        P.dot(i * T, N(i * T), { color: api.C.teal, r: 3.6 });
        P.label((N0 * Math.pow(0.5, i)).toFixed(0), i * T, N(i * T), { dx: 0, dy: -9, dir: 'ltr', align: 'center', color: api.C.muted });
      }
      P.curve(N, { from: 0, to: TMAX, color: api.C.amber, width: 2.5, samples: 300 });
      P.vline(t, { color: 'rgba(240,244,250,.28)', dash: [2, 3] });
      P.dot(t, N(t), { color: api.C.ink, r: 5, halo: 'rgba(240,244,250,.15)' });

      P.legend([
        { c: api.C.amber, t: api.t('الكمية', 'the amount') },
        { c: api.C.teal, t: api.t('أنصاف الأعمار', 'half-lives'), v: 'T = ' + T.toFixed(1) }
      ], { pos: 'tr' });

      mN.set(N(t).toFixed(2));
      mP.set((100 * N(t) / N0).toFixed(2));
      mH.set((t / T).toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> عمر النصف ثابت لا يعتمد على الكمية. كل فترة T تنزل النسبة للنص، فالمتبقي 2^(−t/T).',
      '<b>Takeaway:</b> The half-life is fixed and independent of the amount. Every T the fraction halves, leaving 2^(−t/T).'));
  }
});
