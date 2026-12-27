// ==========================================================================
// المحطة ٤٥ — لوبيتال في حالة 0/0
// sin x / x عند 0: النسبة غير معرّفة، ومشتقتا البسط والمقام تعطيان cos x / 1 → 1.
// ==========================================================================
LAB.define({
  id: 'lhopital-00', num: 45, category: 'apps', icon: LAB.ICON.curve,
  title: { ar: 'لوبيتال في حالة 0/0', en: 'L\u2019Hôpital for 0/0' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'لما البسط والمقام يقربوا من الصفر مع بعض، النسبة مش واضحة. قاعدة لوبيتال بتقول: خد نسبة المشتقتين، ولو ليها نهاية فهي نفس نهاية النسبة الأصلية.',
    en: 'When numerator and denominator both head to zero the ratio is unclear. L\u2019Hôpital says: take the ratio of the derivatives, and if that has a limit, it is the limit of the original ratio.'
  },
  fact: {
    ar: 'إذا كان البسط والمقام يقتربان من صفر (أو من ±∞) وكانت مشتقة المقام لا تنعدم قرب النقطة، فإن نهاية f/g تساوي نهاية f′/g′ — بشرط وجود النهاية الثانية. هنا sin x / x عند 0: النسبة 0/0، ونسبة المشتقتين cos x / 1 تقترب من 1. الرسم يوضح أن النسبة الأصلية تقترب من 1 من الجهتين، وأن نسبة المشتقتين تمر بالنقطة (0, 1) بلا ثقب. القاعدة لا تعمل في الاتجاه العكسي دائمًا: وجود نهاية الأصل لا يعني وجود نهاية نسبة المشتقتين.',
    en: 'If numerator and denominator both approach zero (or both ±∞) and the denominator\u2019s derivative does not vanish near the point, the limit of f/g equals the limit of f′/g′, provided that second limit exists. Here sin x / x at 0 is 0/0, and the derivative ratio cos x / 1 approaches 1. The drawing shows the original ratio closing in on 1 from both sides while the derivative ratio passes through (0, 1) with no hole. The rule is not reversible: the original limit can exist while the derivative ratio has no limit.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> صغّر x لـ 0.01: النسبة 0.99998، ونسبة المشتقتين cos x / 1 = 0.99995. الاتنين بيقربوا من 1.',
    en: '<b>Try this:</b> shrink x to 0.01: the ratio is 0.99998 and the derivative ratio cos x / 1 is 0.99995. Both close in on 1.'
  },
  source: { label: "L'Hôpital's rule", url: 'https://en.wikipedia.org/wiki/L%27H%C3%B4pital%27s_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var x = 0.5;
    function num(v) { return Math.sin(v); }
    function den(v) { return v; }
    function ratio(v) { return Math.abs(v) < 1e-9 ? 1 : Math.sin(v) / v; }
    function dRatio(v) { return Math.cos(v) / 1; }

    var mN = api.metric({ label: { ar: 'البسط sin x', en: 'numerator sin x' } });
    var mD = api.metric({ label: { ar: 'المقام x', en: 'denominator x' } });
    var mR = api.metric({ label: { ar: 'النسبة', en: 'the ratio' } });
    var mL = api.metric({ label: { ar: 'نسبة المشتقتين', en: 'derivative ratio' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -1.6, max: 1.6, step: 0.001, value: x,
      format: function (v) { return v.toFixed(3); },
      oninput: function (v) { x = Math.abs(v) < 1e-4 ? 1e-4 : v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -1.6, xhi: 1.6, ylo: 0, yhi: 1.35, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(ratio, { color: api.C.teal, width: 2.6 });
      P.curve(dRatio, { color: api.C.amber, width: 1.7, dash: [6, 3] });
      P.hline(1, { color: 'rgba(91,217,122,.6)', dash: [4, 4], width: 1.2 });
      P.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.dot(x, ratio(x), { color: api.C.teal, r: 5 });
      P.dot(x, dRatio(x), { color: api.C.amber, r: 4 });
      // الثقب عند 0 في النسبة الأصلية
      P.ctx.save();
      P.ctx.fillStyle = '#050a14';
      P.ctx.beginPath(); P.ctx.arc(P.X(0), P.Y(1), 4.4, 0, Math.PI * 2); P.ctx.fill();
      P.ctx.strokeStyle = api.C.teal; P.ctx.lineWidth = 1.8;
      P.ctx.beginPath(); P.ctx.arc(P.X(0), P.Y(1), 4.4, 0, Math.PI * 2); P.ctx.stroke();
      P.ctx.restore();
      P.legend([
        { c: api.C.teal, t: 'sin x / x', v: ratio(x).toFixed(5) },
        { c: api.C.amber, t: 'cos x / 1', v: dRatio(x).toFixed(5) }
      ]);

      mN.set(num(x).toFixed(5));
      mD.set(den(x).toFixed(5));
      mR.set(ratio(x).toFixed(6));
      mL.set(dRatio(x).toFixed(6));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> 0/0 لا يعني أن النهاية غير موجودة. نسبة المشتقتين تكشف النهاية 1، وهي نفس نهاية النسبة الأصلية.',
      '<b>Takeaway:</b> 0/0 does not mean the limit is missing. The derivative ratio reveals the limit 1, the same as the original ratio.'));
  }
});
