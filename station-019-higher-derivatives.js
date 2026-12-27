// ==========================================================================
// المحطة ١٩ — المشتقات العليا: موضع، سرعة، تسارع
// s(t) = t³/3 − t² + 1 ⟹ v = t² − 2t ⟹ a = 2t − 2. ثلاث لوحات فوق بعض.
// ==========================================================================
LAB.define({
  id: 'higher-derivatives', num: 19, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'المشتقات العليا: موضع، سرعة، تسارع', en: 'Higher derivatives: position, velocity, acceleration' },
  subtitle: { ar: 'المشتقة', en: 'Derivatives' },
  card: {
    ar: 'الموضع مشتقته السرعة، والسرعة مشتقته التسارع. ثلاث دالات، كل واحدة مشتقة اللي قبلها — والرسم بيوريهم فوق بعض.',
    en: 'Position differentiates to velocity, velocity to acceleration. Three functions, each the derivative of the one above, drawn stacked so you can read them together.'
  },
  fact: {
    ar: 'لو s(t) هو الموضع، فـ s′(t) = v(t) السرعة و s″(t) = a(t) التسارع. هنا s(t) = t³/3 − t² + 1، فـ v = t² − 2t و a = 2t − 2. عندما v = 0 (عند t = 0 و t = 2) يتوقف الجسم لحظة ويغيّر اتجاهه، وعندما a = 0 (عند t = 1) تكون السرعة في أدنى قيمة لها. إشارة a تقول هل السرعة تزيد أم تنقص، لا هل الجسم يتحرك أم لا.',
    en: 'If s(t) is position, then s′(t) = v(t) is velocity and s″(t) = a(t) is acceleration. Here s(t) = t³/3 − t² + 1, so v = t² − 2t and a = 2t − 2. Where v = 0 (at t = 0 and t = 2) the body stops for an instant and reverses; where a = 0 (at t = 1) the velocity is at its minimum. The sign of a tells you whether velocity is rising or falling, not whether the body is moving.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك t على 0 و 1 و 2: عند 0 و2 السرعة صفر، وعند 1 التسارع صفر والسرعة في أدنى قيمة (−1).',
    en: '<b>Try this:</b> set t to 0, 1 and 2: at 0 and 2 the velocity is zero, and at 1 the acceleration is zero with velocity at its minimum of −1.'
  },
  source: { label: 'Second derivative — motion', url: 'https://en.wikipedia.org/wiki/Second_derivative' },

  init: function (api) {
    var st = api.stage({ ratio: 0.72, onDraw: function () { draw(); } });
    var t = 1.0;
    function s(v) { return v * v * v / 3 - v * v + 1; }
    function v(v) { return v * v - 2 * v; }
    function a(v) { return 2 * v - 2; }

    var mS = api.metric({ label: { ar: 'الموضع s', en: 'position s' } });
    var mV = api.metric({ label: { ar: 'السرعة v = s′', en: 'velocity v = s′' } });
    var mA = api.metric({ label: { ar: 'التسارع a = s″', en: 'acceleration a = s″' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الزمن t', en: 'Time t' },
      min: -0.5, max: 3.5, step: 0.01, value: t,
      format: function (v) { return v.toFixed(2) + ' s'; },
      oninput: function (v) { t = v; draw(); }
    });

    // لوحة واحدة لكل دالة، فوق بعض، بنفس محور الزمن.
    function panel(y0, h, fn, color, label, ylo, yhi) {
      var P = api.plot({ xlo: -0.5, xhi: 3.5, ylo: ylo, yhi: yhi, view: { x: 0, y: y0, w: st.w, h: h }, pad: { l: 44, r: 16, t: 14, b: 22 } });
      P.frame({ ylab: label });
      P.curve(fn, { color: color, width: 2.2 });
      P.vline(t, { color: 'rgba(247,178,63,.35)', dash: [3, 3] });
      P.dot(t, fn(t), { color: api.C.amber, r: 4.2 });
      P.hline(0, { color: 'rgba(140,175,215,.35)', width: 1 });
      return P;
    }

    function draw() {
      var H = st.h, gap = 6, hh = (H - gap * 2) / 3;
      panel(0, hh, s, api.C.teal, 's', -2.2, 2.4);
      panel(hh + gap, hh, v, api.C.violet, 'v = s′', -1.6, 3.2);
      panel((hh + gap) * 2, hh, a, api.C.red, 'a = s″', -3.2, 4.2);
      // تعليم النقاط المهمة: v = 0 و a = 0
      var P3 = api.plot({ xlo: -0.5, xhi: 3.5, ylo: -1.6, yhi: 3.2, view: { x: 0, y: hh + gap, w: st.w, h: hh }, pad: { l: 44, r: 16, t: 14, b: 22 } });
      [0, 2].forEach(function (z) { P3.dot(z, 0, { color: api.C.green, r: 3.4 }); });
      mS.set(s(t).toFixed(3));
      mV.set(v(t).toFixed(3));
      mA.set(a(t).toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل مشتقة طبقة جديدة: الموضع ← السرعة ← التسارع. أصفار السرعة هي لحظات تغيير الاتجاه، وأصفار التسارع هي لحظات أقصى سرعة أو أدناها.',
      '<b>Takeaway:</b> Each derivative adds a layer: position, then velocity, then acceleration. Zeros of velocity are the instants of reversal; zeros of acceleration are where velocity peaks or bottoms out.'));
  }
});
