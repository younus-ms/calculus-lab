// ==========================================================================
// المحطة ٤٣ — رحلة بسيارة: متوسط السرعة = سرعة العداد في لحظة
// s(t) = 100t − 5t² على [0, 10]: متوسط 50 كم/س، والعداد يقرأ 50 عند t = 5.
// ==========================================================================
LAB.define({
  id: 'mvt-trip', num: 43, category: 'apps', icon: LAB.ICON.tangent,
  title: { ar: 'رحلة بسيارة: المتوسط يقرأه العداد', en: 'A car trip: the average is on the speedometer' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'قطعت 500 كم في 10 ساعات، فمتوسطك 50 كم/س. نظرية القيمة المتوسطة بتقول إن عداد السرعة قرأ 50 في لحظة ما — ولو كنت ماشي بسرعة ثابتة يبقى طول الطريق.',
    en: 'Cover 500 km in 10 hours and your average is 50 km/h. The mean value theorem says the speedometer read exactly 50 at some instant, and if you drove at a constant speed it read it all the way.'
  },
  fact: {
    ar: 'لو كان s(t) هو الموضع، فالمتوسط على [a, b] هو (s(b) − s(a))/(b − a)، والنظرية تضمن لحظة c تكون فيها السرعة اللحظية s′(c) مساوية له. هنا s(t) = 100t − 5t² (تسارع ثم تباطؤ)، فالمتوسط على [0, 10] = 50 كم/س، والسرعة 100 − 10t تساوي 50 عند t = 5. هذا أساس رادارات السرعة: لو تجاوزت المتوسط المسموح على مسافة معينة، فأنت تجاوزت السرعة في لحظة ما حتمًا.',
    en: 'If s(t) is position, the average over [a, b] is (s(b) − s(a))/(b − a), and the theorem guarantees an instant c where the instantaneous speed s′(c) equals it. Here s(t) = 100t − 5t² (speeding up then slowing down), the average over [0, 10] is 50 km/h, and 100 − 10t equals 50 at t = 5. This is the basis of average-speed cameras: exceed the allowed average over a stretch and you must have exceeded the limit at some instant.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك t: عند 5 المماس موازٍ للوتر تمامًا، والعداد يقرأ 50. قبلها أسرع، وبعدها أبطأ.',
    en: '<b>Try this:</b> move t: at 5 the tangent is exactly parallel to the chord and the speedometer reads 50. Before it you are faster, after it slower.'
  },
  source: { label: 'Mean value theorem — average speed', url: 'https://en.wikipedia.org/wiki/Mean_value_theorem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var t = 2, T = 10;
    function s(v) { return 100 * v - 5 * v * v; }
    function v(v) { return 100 - 10 * v; }
    var avg = (s(T) - s(0)) / T;

    var mT = api.metric({ label: { ar: 'الزمن t', en: 'time t' }, unit: { ar: 'س', en: 'h' } });
    var mAvg = api.metric({ label: { ar: 'المتوسط', en: 'average' }, unit: { ar: 'كم/س', en: 'km/h' } });
    var mNow = api.metric({ label: { ar: 'قراءة العداد', en: 'speedometer' }, unit: { ar: 'كم/س', en: 'km/h' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الزمن t', en: 'time t' },
      min: 0, max: T, step: 0.02, value: t,
      format: function (v) { return v.toFixed(2) + ' h'; },
      oninput: function (val) { t = val; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: 0, xhi: T + 0.4, ylo: 0, yhi: 560, pad: { l: 48, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: api.t('t (ساعات)', 't (hours)'), ylab: api.t('s (كم)', 's (km)') });
      P.curve(s, { color: api.C.teal, width: 2.6 });
      // الوتر: متوسط السرعة
      P.line(0, 0, T, s(T), { color: api.C.red, width: 1.8, dash: [5, 4] });
      // المماس عند t: السرعة اللحظية
      var y0 = s(t), m = v(t);
      P.line(Math.max(0, t - 2), y0 - Math.min(t, 2) * m, Math.min(T, t + 2), y0 + Math.min(T - t, 2) * m, { color: 'rgba(247,178,63,.95)', width: 1.8 });
      P.dot(t, y0, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      P.dot(5, s(5), { color: api.C.green, r: 4.6 });
      P.vline(5, { color: 'rgba(91,217,122,.5)', dash: [4, 4] });
      P.text(api.t('العداد يقرأ 50', 'speedometer reads 50'), P.X(5) + 6, P.Y(s(5)) - 8, { color: api.C.green });
      P.legend([
        { c: api.C.red, t: api.t('الوتر: متوسط', 'chord: average'), v: avg.toFixed(1) },
        { c: api.C.amber, t: api.t('المماس: لحظي', 'tangent: instantaneous'), v: m.toFixed(1) }
      ], { pos: 'tl' });

      mT.set(t.toFixed(2));
      mAvg.set(avg.toFixed(1));
      mNow.set(m.toFixed(1));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المتوسط على الرحلة يساوي السرعة اللحظية في لحظة واحدة على الأقل. عداد السرعة لا يستطيع أن يكذب على المتوسط.',
      '<b>Takeaway:</b> The average over a trip equals the instantaneous speed at least once. A speedometer cannot disagree with the average.'));
  }
});
