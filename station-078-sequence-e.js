// ==========================================================================
// المحطة ٧٨ — المتتابعات: aₙ = (1 + 1/n)ⁿ تقترب من e
// المتتابعة متزايدة ومحدودة من أعلى، ولهذا لها نهاية — وهي e ≈ 2.71828.
// ==========================================================================
LAB.define({
  id: 'sequence-e', num: 78, category: 'series', icon: LAB.ICON.sigma,
  title: { ar: 'المتتابعة: (1 + 1/n)ⁿ تقترب من e', en: 'A sequence: (1 + 1/n)ⁿ closes on e' },
  subtitle: { ar: 'المتسلسلات', en: 'Series' },
  card: {
    ar: 'كل ما n يكبر، (1 + 1/n)ⁿ بتقرب من رقم ثابت هو e. الرسم بيوريك النقاط وهي بتستقر على خط أفقي.',
    en: 'As n grows, (1 + 1/n)ⁿ approaches a fixed number, e. The plot shows the points settling onto a horizontal line.'
  },
  fact: {
    ar: 'المتتابعة aₙ = (1 + 1/n)ⁿ متزايدة دائمًا ومحدودة من أعلى، ولهذا تتقارب (نظرية المتتابعة الرتيبة المحدودة). نهايتها هي e ≈ 2.718281828، وهي أساس اللوغاريتم الطبيعي والدالة الأُسّية eˣ. في الرسم كل نقطة هي حدًّا من المتتابعة، والخط الأحمر هو النهاية. لاحظ أن التقارب بطيء جدًا: a₁ = 2 و a₁₀ ≈ 2.594 و a₁₀₀ ≈ 2.705، والخطأ يتناقص كـ 1/n تقريبًا. هذا مثال على أن «الاقتراب» لا يعني الوصول عند n صغيرة.',
    en: 'The sequence aₙ = (1 + 1/n)ⁿ is increasing and bounded above, so it converges (monotone convergence). Its limit is e ≈ 2.718281828, the base of the natural logarithm and of eˣ. In the plot each point is one term and the red line is the limit. Convergence is slow: a₁ = 2, a₁₀ ≈ 2.594 and a₁₀₀ ≈ 2.705, with the error falling roughly like 1/n. This is a case where approaching does not mean arriving at small n.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي n = 1 و 10 و 100: الفرق بين aₙ و e بيقرب من الصفر ببطء، لكنه ما بيعديه أبدًا.',
    en: '<b>Try this:</b> step n through 1, 10 and 100: the gap to e shrinks slowly and never crosses it.'
  },
  source: { label: 'e (mathematical constant)', url: 'https://en.wikipedia.org/wiki/E_(mathematical_constant)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var n = 8, NMAX = 400, E = Math.E;
    function a(nn) { return Math.pow(1 + 1 / nn, nn); }

    var mA = api.metric({ label: { ar: 'قيمة الحد aₙ', en: 'the term aₙ' } });
    var mL = api.metric({ label: { ar: 'النهاية e', en: 'the limit e' } });
    var mE = api.metric({ label: { ar: 'الفرق', en: 'gap' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الحد n', en: 'index n' },
      min: 1, max: NMAX, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -6, xhi: NMAX + 8, ylo: 1.85, yhi: 2.85, pad: { l: 44, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 'n', ylab: 'aₙ', yfmt: function (v) { return v.toFixed(2); } });
      P.hline(E, { color: 'rgba(239,100,114,.8)', width: 1.6, dash: [6, 4] });
      P.text('e = ' + E.toFixed(5), P.gx1 - 8, P.Y(E) - 6, { align: 'right', dir: 'ltr', color: api.C.red });

      ctx.save();
      ctx.fillStyle = 'rgba(55,214,194,.85)';
      for (var i = 1; i <= NMAX; i += 1) {
        if (i > 60 && i % 4) continue;
        ctx.beginPath(); ctx.arc(P.X(i), P.Y(a(i)), 1.9, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      P.vline(n, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.dot(n, a(n), { color: api.C.ink, r: 5, halo: 'rgba(240,244,250,.15)' });
      P.label(a(n).toFixed(5), n, a(n), { dx: 8, dy: -8, dir: 'ltr', align: 'left', color: api.C.ink });

      P.legend([
        { c: api.C.teal, t: api.t('حدود المتتابعة', 'the terms') },
        { c: api.C.red, t: api.t('النهاية', 'the limit'), v: '2.71828' }
      ], { pos: 'bl' });

      mA.set(a(n).toFixed(6));
      mL.set(E.toFixed(6));
      mE.set((E - a(n)).toFixed(6));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> متتابعة متزايدة ومحدودة من أعلى لا بد أن تتقارب. هنا النهاية هي e، والتقارب بطيء لكنه مضمون.',
      '<b>Takeaway:</b> An increasing sequence bounded above must converge. Here the limit is e: slow to arrive, but guaranteed.'));
  }
});
