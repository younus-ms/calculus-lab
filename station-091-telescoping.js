// ==========================================================================
// المحطة ٩١ — المتسلسلة التلسكوبية Σ 1/(n(n+1))
// 1/(n(n+1)) = 1/n − 1/(n+1)، فالمجموع الجزئي S_N = 1 − 1/(N+1) ← 1.
// ==========================================================================
LAB.define({
  id: 'telescoping', num: 91, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'المتسلسلة التلسكوبية: كل حد يمسح اللي قبله', en: 'The telescoping series: each term cancels the one before' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'لو كل حد اتكتب فرق حدّين، معظم الحدود بتتشطب ويفضل حدّين بس. المجموع بيطلع رقم بسيط.',
    en: 'Write each term as a difference of two, and almost everything cancels. The sum collapses to a simple number.'
  },
  fact: {
    ar: 'الكسر 1/(n(n+1)) يُكتب بالكسور الجزئية 1/n − 1/(n+1). فالمجموع الجزئي S_N = (1 − 1/2) + (1/2 − 1/3) + … + (1/N − 1/(N+1)) = 1 − 1/(N+1). كل حد أوسط يظهر مرتين بإشارتين فيُحذف، ولا يبقى إلا الطرفان: الأول والآخر. لذلك S_N ← 1 عندما N ← ∞، والمتسلسلة متقاربة ومجموعها 1 بالضبط. هذا أقوى من اختبارات التقارب: يعطينا القيمة نفسها لا مجرد حكم بالتقارب.',
    en: 'The fraction 1/(n(n+1)) splits by partial fractions into 1/n − 1/(n+1). So the partial sum S_N = (1 − 1/2) + (1/2 − 1/3) + … + (1/N − 1/(N+1)) = 1 − 1/(N+1). Every middle term appears twice with opposite signs and cancels, leaving only the first and the last. Hence S_N → 1 as N → ∞: the series converges and its sum is exactly 1. That is stronger than a convergence test, which only gives a verdict; here we get the value.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي N = 1: المجموع نص. N = 9: تسعة أعشار. الباقي دايمًا 1/(N+1) بالضبط.',
    en: '<b>Try this:</b> set N = 1 and the sum is one half. N = 9 gives nine tenths. The remainder is always exactly 1/(N+1).'
  },
  source: { label: 'Telescoping series', url: 'https://en.wikipedia.org/wiki/Telescoping_series' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var N = 8;
    function a(n) { return 1 / (n * (n + 1)); }
    function S(nn) { var s = 0; for (var i = 1; i <= nn; i++) s += a(i); return s; }

    var mA = api.metric({ label: { ar: 'الحد a_N', en: 'the term a_N' } });
    var mS = api.metric({ label: { ar: 'المجموع S_N', en: 'partial sum S_N' } });
    var mG = api.metric({ label: { ar: 'الباقي', en: 'the remainder' } });
    var mL = api.metric({ label: { ar: 'النهاية', en: 'the limit' } });

    api.ui.slider(api.panel, {
      label: { ar: 'عدد الحدود N', en: 'number of terms N' },
      min: 1, max: 40, step: 1, value: N,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { N = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: 0, xhi: 41, ylo: 0, yhi: 1.1, pad: { l: 46, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'n', ylab: 'S' });
      // أعمدة الحدود: أول حد 0.5 ثم تنكمش بسرعة
      for (var i = 1; i <= 40; i++) {
        var v = a(i);
        if (v < 0.0015) break;
        P.rect(i - 0.34, i + 0.34, 0, v, { fill: 'rgba(55,214,194,.20)', stroke: 'rgba(55,214,194,.70)' });
      }
      // المجاميع الجزئية كسلّم
      for (var k = 1; k <= 40; k++) {
        var s = S(k);
        P.line(k - 0.34, s, k + 0.34, s, { color: api.C.violet, width: 2 });
        if (k < 40) P.line(k + 0.34, s, k + 0.34, S(k + 1), { color: 'rgba(154,140,248,.45)', width: 1 });
      }
      P.hline(1, { color: api.C.amber, dash: [5, 4], width: 1.4 });
      P.vline(N, { color: 'rgba(147,166,192,.45)', dash: [3, 3] });
      P.dot(N, S(N), { color: api.C.violet, r: 4.5 });

      P.legend([
        { c: api.C.teal, t: api.t('الحدود', 'the terms') },
        { c: api.C.violet, t: api.t('المجاميع الجزئية', 'partial sums'), v: 'S = ' + S(N).toFixed(3) },
        { c: api.C.amber, t: api.t('النهاية', 'the limit'), v: '1' }
      ], { pos: 'tr' });

      mA.set(a(N).toFixed(4));
      mS.set(S(N).toFixed(6));
      mG.set((1 / (N + 1)).toFixed(6));
      mL.set('1');
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الحد يتحلل لفرق، فكل حاجة بتتشطب. الباقي بعد N حد هو 1/(N+1) بالظبط، والمجموع 1.',
      '<b>Takeaway:</b> Split each term into a difference and everything cancels. After N terms the remainder is exactly 1/(N+1), and the sum is 1.'));
  }
});
