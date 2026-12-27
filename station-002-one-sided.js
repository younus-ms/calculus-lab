// ==========================================================================
// المحطة ٢ — النهايات من ناحية واحدة والقفزة
// f(x) = 1 + x² لـ x < 1، و f(x) = 4 − x لـ x ≥ 1: نهايتان مختلفتان عند 1.
// ==========================================================================
LAB.define({
  id: 'one-sided', num: 2, category: 'limits', icon: LAB.ICON.curve,
  title: { ar: 'النهاية من ناحية واحدة: القفزة', en: 'One-sided limits: the jump' },
  subtitle: { ar: 'النهايات', en: 'Limits' },
  card: {
    ar: 'لو الاقتراب من اليسار بيعطي رقم والاقتراب من اليمين بيعطي رقم تاني، فالنهاية عند النقطة مش موجودة. الرسم بيوريك القفزة بعينها.',
    en: 'If approaching from the left gives one number and from the right another, the limit at that point does not exist. The drawing shows you the jump itself.'
  },
  fact: {
    ar: 'نكتب lim x→a⁻ f(x) للنهاية من اليسار (x < a) و lim x→a⁺ f(x) من اليمين (x > a). النهاية الثنائية توجد فقط إذا تساوت الاثنتان. هنا عند a = 1: من اليسار 1 + 1² = 2، ومن اليمين 4 − 1 = 3، فالقفزة 1 والنهاية غير موجودة. وهذا هو تعريف الاتصال: النهايتان موجودتان ومتساويتان وتساويان قيمة الدالة.',
    en: 'We write lim x→a⁻ f(x) for the left limit (x < a) and lim x→a⁺ f(x) for the right one (x > a). The two-sided limit exists only when they agree. At a = 1 here the left limit is 1 + 1² = 2 and the right limit is 4 − 1 = 3, so the jump is 1 and the limit does not exist. That is the definition of continuity: both one-sided limits exist, are equal, and equal the function value.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك x من 0.9 لـ 1.1 وشوف النقطة بتنط. القفزة = 1 بالضبط، وهي الفرق بين النهايتين.',
    en: '<b>Try this:</b> slide x from 0.9 to 1.1 and watch the point jump. The jump is exactly 1, the gap between the two limits.'
  },
  source: { label: 'One-sided limit — left and right limits', url: 'https://en.wikipedia.org/wiki/One-sided_limit' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52, onDraw: function () { draw(); } });
    var a = 1;                              // نقطة الفحص
    var x = 0.5;
    // القطعتان: يسار a ثم يمين a.
    function left(v) { return 1 + v * v; }
    function right(v) { return 4 - v; }
    function f(v) { return v < a ? left(v) : right(v); }
    var Lm = left(a), Lp = right(a);         // 2 و 3

    var mX = api.metric({ label: { ar: 'الموضع x', en: 'Position x' } });
    var mS = api.metric({ label: { ar: 'الناحية', en: 'Side' } });
    var mV = api.metric({ label: { ar: 'f(x)', en: 'f(x)' } });
    var mJ = api.metric({ label: { ar: 'القفزة عند 1', en: 'jump at 1' } });

    api.ui.slider(api.panel, {
      label: { ar: 'حرّك x عبر النقطة 1', en: 'Move x across 1' },
      min: 0, max: 2, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.2, xhi: 2.2, ylo: 0, yhi: 4.6, pad: { l: 40, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      P.curve(left, { from: -0.2, to: a, color: api.C.teal, width: 2.4, samples: 200 });
      P.curve(right, { from: a, to: 2.2, color: api.C.violet, width: 2.4, samples: 200 });

      // عند a: دائرة مفتوحة للنهاية اليسرى ونقطة ممتلئة للقيمة الفعلية.
      P.ctx.save();
      P.ctx.fillStyle = '#050a14';
      P.ctx.beginPath(); P.ctx.arc(P.X(a), P.Y(Lm), 5, 0, Math.PI * 2); P.ctx.fill();
      P.ctx.strokeStyle = api.C.teal; P.ctx.lineWidth = 2;
      P.ctx.beginPath(); P.ctx.arc(P.X(a), P.Y(Lm), 5, 0, Math.PI * 2); P.ctx.stroke();
      P.ctx.restore();
      P.dot(a, Lp, { color: api.C.violet, r: 4.5 });
      P.vline(a, { color: 'rgba(239,100,114,.45)', dash: [4, 4] });
      P.text(api.t('قفزة', 'jump'), P.X(a) + 8, (P.Y(Lm) + P.Y(Lp)) / 2, { color: api.C.red });

      P.label(api.n(Lm.toFixed(2)), a, Lm, { dx: -30, dy: 4, color: api.C.teal });
      P.label(api.n(Lp.toFixed(2)), a, Lp, { dx: 10, dy: -6, color: api.C.violet });

      var yv = f(x);
      P.dot(x, yv, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      P.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });

      mX.set(x.toFixed(2));
      mS.set(x < a ? api.t('يسار', 'left') : api.t('يمين', 'right'));
      mV.set(yv.toFixed(3));
      mJ.set((Lp - Lm).toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> النهاية من اليسار 2 ومن اليمين 3، فهما غير متساويتين والنهاية الثنائية غير موجودة. القفزة هي الفرق بينهما.',
      '<b>Takeaway:</b> The left limit is 2 and the right limit is 3. They disagree, so the two-sided limit does not exist, and the jump is the difference between them.'));
  }
});
