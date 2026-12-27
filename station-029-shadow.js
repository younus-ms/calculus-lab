// ==========================================================================
// المحطة ٢٩ — الظل المتحرك: معدل طرف الظل
// مصباح على ارتفاع H، شخص ارتفاعه h على مسافة x: طول الظل s = h·x/(H − h).
// ==========================================================================
LAB.define({
  id: 'shadow', num: 29, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'الظل المتحرك: معدل طرف الظل', en: 'The moving shadow: rate of the shadow tip' },
  subtitle: { ar: 'السرعات المرتبطة', en: 'Related rates' },
  card: {
    ar: 'لما تمشي بعيد عن مصباح، ظلك يطول. طرف الظل بيتحرك أسرع منك — والرسم بيحسب بكام بالضبط.',
    en: 'Walk away from a lamp and your shadow lengthens. The tip of the shadow moves faster than you do, and the drawing computes by how much.'
  },
  fact: {
    ar: 'بتشابه المثلثين: s/x = h/(H − h)، فطول الظل s = h·x/(H − h)، وطرف الظل على مسافة x + s من المصباح. باشتقاق بالنسبة للزمن: ds/dt = [h/(H − h)]·(dx/dt) — نسبة ثابتة لا تعتمد على x. بطرف الظل: d(x+s)/dt = [H/(H − h)]·(dx/dt). لشخص 1.8 م ومصباح 6 م: ظله يطول بنسبة 0.43 من سرعته، وطرفه يتحرك بنسبة 1.43 من سرعته، أي أسرع منه دائمًا.',
    en: 'Similar triangles give s/x = h/(H − h), so the shadow length is s = h·x/(H − h) and the tip sits at x + s from the lamp. Differentiating in time gives ds/dt = [h/(H − h)]·(dx/dt), a constant ratio independent of x. The tip moves at [H/(H − h)]·(dx/dt). For a 1.8 m person under a 6 m lamp the shadow grows at 0.43 of the walking speed and the tip moves at 1.43 of it: always faster than the walker.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> سرعة المشي 1.4 م/ث: طرف الظل بيتحرك 2 م/ث بالضبط، وظل الشخص بيطول بمعدل 0.6 م/ث — أرقام ثابتة لا تتغير مع المسافة.',
    en: '<b>Try this:</b> walk at 1.4 m/s and the shadow tip moves at exactly 2 m/s while the shadow grows at 0.6 m/s. Those numbers stay the same at every distance.'
  },
  source: { label: 'Related rates — similar triangles', url: 'https://en.wikipedia.org/wiki/Related_rates' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var H = 6, h = 1.8, x = 4, v = 1.4;        // ارتفاعات، مسافة، سرعة المشي

    var mX = api.metric({ label: { ar: 'المسافة x', en: 'distance x' }, unit: { ar: 'م', en: 'm' } });
    var mS = api.metric({ label: { ar: 'طول الظل s', en: 'shadow s' }, unit: { ar: 'م', en: 'm' } });
    var mDs = api.metric({ label: { ar: 'نمو الظل ds/dt', en: 'shadow rate ds/dt' }, unit: { ar: 'م/ث', en: 'm/s' } });
    var mTip = api.metric({ label: { ar: 'سرعة طرف الظل', en: 'tip speed' }, unit: { ar: 'م/ث', en: 'm/s' } });

    api.ui.slider(api.panel, {
      label: { ar: 'المسافة عن المصباح x', en: 'distance from the lamp x' },
      min: 0.5, max: 12, step: 0.05, value: x,
      format: function (v) { return v.toFixed(2) + ' m'; },
      oninput: function (v) { x = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'سرعة المشي dx/dt', en: 'walking speed dx/dt' },
      min: 0.2, max: 3, step: 0.05, value: v,
      format: function (v) { return v.toFixed(2) + ' m/s'; },
      oninput: function (val) { v = val; draw(); }
    });

    function draw() {
      var s = h * x / (H - h);
      var P = api.plot({ xlo: -0.5, xhi: 14, ylo: -0.4, yhi: 7, pad: { l: 40, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: api.t('الأرض (م)', 'ground (m)'), ylab: api.t('الارتفاع (م)', 'height (m)') });
      P.line(0, 0, 13.6, 0, { color: 'rgba(147,166,192,.5)', width: 1.6 });
      // المصباح: عمود + نقطة ضوء
      P.line(0, 0, 0, H, { color: 'rgba(147,166,192,.55)', width: 2 });
      P.dot(0, H, { color: api.C.amber, r: 5.4, halo: 'rgba(247,178,63,.28)' });
      // الشخص
      P.line(x, 0, x, h, { color: api.C.teal, width: 3 });
      P.dot(x, h, { color: api.C.teal, r: 4 });
      // شعاع الضوء من المصباح عبر رأس الشخص إلى طرف الظل
      P.line(0, H, x + s, 0, { color: 'rgba(247,178,63,.75)', width: 1.4, dash: [5, 4] });
      // الظل على الأرض
      P.line(x, 0, x + s, 0, { color: 'rgba(239,100,114,.95)', width: 4 });
      P.text(api.t('الظل', 'shadow'), P.X(x + s / 2), P.Y(0) - 8, { align: 'center', color: api.C.red });
      P.text('H = ' + api.n(H.toFixed(1)) + ' m', P.X(0) + 6, P.Y(H) + 4, { color: api.C.amber });
      P.text('h = ' + api.n(h.toFixed(1)) + ' m', P.X(x) + 6, P.Y(h * 0.6), { color: api.C.teal });
      // سهم اتجاه المشي
      P.arrow(x, -0.2, Math.min(13.4, x + 0.9), -0.2, { color: api.C.violet });

      var dsdt = (h / (H - h)) * v;
      var tip = (H / (H - h)) * v;
      mX.set(x.toFixed(2));
      mS.set(s.toFixed(2));
      mDs.set(dsdt.toFixed(3));
      mTip.set(tip.toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> s = h·x/(H − h): ظل الشخص يتناسب مع مسافته، ومعدل نموه ثابت لا يعتمد على المسافة. طرف الظل يتحرك أسرع من صاحبه دائمًا.',
      '<b>Takeaway:</b> s = h·x/(H − h): the shadow scales with distance, and its growth rate is constant. The tip always outruns the walker.'));
  }
});
