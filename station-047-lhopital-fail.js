// ==========================================================================
// المحطة ٤٧ — عندما تفشل قاعدة لوبيتال
// (x + sin x)/x → 1، لكن نسبة المشتقتين (1 + cos x) تتذبذب ولا نهاية لها.
// ==========================================================================
LAB.define({
  id: 'lhopital-fail', num: 47, category: 'apps', icon: LAB.ICON.curve,
  title: { ar: 'عندما تفشل قاعدة لوبيتال', en: 'When L\u2019Hôpital gives up' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'القاعدة مش سحر: لو نسبة المشتقتين مش ليها نهاية، القاعدة ما بتقولش إن النهاية الأصلية مش موجودة — بس إنها مش هتساعدك هنا.',
    en: 'The rule is not magic: if the derivative ratio has no limit, that says nothing about the original limit. It only means the rule cannot help here.'
  },
  fact: {
    ar: 'النسبة (x + sin x)/x = 1 + sin x / x، وبما أن sin x / x → 0 فالنهاية 1. لكن نسبة المشتقتين (1 + cos x)/1 تتذبذب بين 0 و2 ولا تقترب من أي رقم. الاستنتاج الصحيح: القاعدة تعطي نتيجة فقط إذا وُجدت نهاية نسبة المشتقتين؛ وفشلها في الوجود لا يعني فشل النهاية الأصلية. لذلك تُصاغ دائمًا بالشكل «إذا وُجدت نهاية f′/g′ فهي تساوي نهاية f/g» — الشرط على الثانية لا على الأولى.',
    en: 'The ratio (x + sin x)/x equals 1 + sin x / x, and since sin x / x → 0 the limit is 1. But the derivative ratio (1 + cos x)/1 oscillates between 0 and 2 and approaches nothing. The correct reading: the rule applies only when the derivative ratio has a limit; the failure of that limit says nothing about the original. That is why the theorem is always stated as “if the limit of f′/g′ exists, it equals the limit of f/g” — the condition sits on the second ratio.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر x: النسبة الأصلية بتستقر عند 1، بينما نسبة المشتقتين بتفضل تتنطط بين 0 و2 بلا استقرار.',
    en: '<b>Try this:</b> push x: the original ratio settles at 1 while the derivative ratio keeps bouncing between 0 and 2.'
  },
  source: { label: "L'Hôpital's rule — when it does not apply", url: 'https://en.wikipedia.org/wiki/L%27H%C3%B4pital%27s_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var x = 6;
    function f(v) { return (v + Math.sin(v)) / v; }
    function d(v) { return 1 + Math.cos(v); }

    var mF = api.metric({ label: { ar: 'النسبة الأصلية', en: 'original ratio' } });
    var mD = api.metric({ label: { ar: 'نسبة المشتقتين', en: 'derivative ratio' } });
    var mS = api.metric({ label: { ar: 'حالة نسبة المشتقتين', en: 'derivative ratio state' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: 1, max: 60, step: 0.1, value: x,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: 0, xhi: 60, ylo: 0, yhi: 2.1, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(f, { from: 1, to: 60, color: api.C.teal, width: 2.4, samples: 700 });
      P.curve(d, { from: 1, to: 60, color: api.C.amber, width: 1.5, samples: 900 });
      P.hline(1, { color: 'rgba(91,217,122,.6)', dash: [4, 4], width: 1.2 });
      P.vline(x, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.dot(x, f(x), { color: api.C.teal, r: 5 });
      P.dot(x, d(x), { color: api.C.amber, r: 4 });
      P.legend([
        { c: api.C.teal, t: '(x + sin x)/x', v: f(x).toFixed(4) },
        { c: api.C.amber, t: '1 + cos x', v: d(x).toFixed(4) }
      ]);
      mF.set(f(x).toFixed(5));
      mD.set(d(x).toFixed(4));
      mS.set(api.t('تذبذب بلا نهاية', 'oscillates, no limit'));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> فشل نسبة المشتقتين لا يعني فشل النهاية. النسبة الأصلية هنا تقترب من 1 بثبات، وقاعدة لوبيتال لا تصلح لهذه الحالة.',
      '<b>Takeaway:</b> A failed derivative ratio does not mean a failed limit. The original ratio here approaches 1 steadily, and L\u2019Hôpital simply does not apply.'));
  }
});
