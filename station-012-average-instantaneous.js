// ==========================================================================
// المحطة ١٢ — متوسط مقابل لحظي: سرعة من موضع
// s(t) = t² (متر/ثانية): السرعة المتوسطة على [t, t+h] تقترب من اللحظية 2t.
// ==========================================================================
LAB.define({
  id: 'average-instantaneous', num: 12, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'متوسط مقابل لحظي: سرعة من موضع', en: 'Average versus instantaneous speed' },
  subtitle: { ar: 'المشتقة', en: 'Derivatives' },
  card: {
    ar: 'لو قطعت 9 متر في 3 ثوان، متوسط سرعتك 3 م/ث. لكن عداد السرعة بيقرأ لحظة بلحظة. تصغير الفترة h هو اللي بيحوّل المتوسط إلى لحظي.',
    en: 'Cover 9 metres in 3 seconds and your average speed is 3 m/s, but a speedometer reads instant by instant. Shrinking the interval h turns the average into the instantaneous value.'
  },
  fact: {
    ar: 'السرعة المتوسطة على [t, t+h] هي (s(t+h) − s(t))/h، وهي ميل القاطع. عندما h → 0 يصبح هذا خارج الفرق، ونهايته هي السرعة اللحظية s′(t). لـ s(t) = t² نحصل على (2th + h²)/h = 2t + h، فالنهاية 2t. وبنفس المنطق التسارع هو مشتقة السرعة، أي المشتقة الثانية للموضع.',
    en: 'The average speed on [t, t+h] is (s(t+h) − s(t))/h, the secant slope. As h → 0 this becomes the difference quotient and its limit is the instantaneous speed s′(t). For s(t) = t² we get (2th + h²)/h = 2t + h, whose limit is 2t. By the same logic acceleration is the derivative of speed, the second derivative of position.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند t = 3: h = 1 يعطي متوسط 7 م/ث، و h = 0.01 يعطي 6.01، والسرعة اللحظية 6 م/ث بالضبط.',
    en: '<b>Try this:</b> at t = 3: h = 1 gives an average of 7 m/s, h = 0.01 gives 6.01, and the instantaneous speed is exactly 6 m/s.'
  },
  source: { label: 'Derivative — instantaneous rate of change', url: 'https://en.wikipedia.org/wiki/Derivative' },

  init: function (api) {
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    var t = 2, k = 0.7;                       // k = أسّ h
    function s(v) { return v * v; }            // الموضع بالأمتار
    function v(v) { return 2 * v; }            // السرعة اللحظية
    function hVal() { return Math.pow(10, -k); }

    var mT = api.metric({ label: { ar: 'الزمن t', en: 'time t' }, unit: { ar: 'ث', en: 's' } });
    var mA = api.metric({ label: { ar: 'السرعة المتوسطة', en: 'average speed' }, unit: { ar: 'م/ث', en: 'm/s' } });
    var mV = api.metric({ label: { ar: 'السرعة اللحظية', en: 'instantaneous' }, unit: { ar: 'م/ث', en: 'm/s' } });
    var mE = api.metric({ label: { ar: 'الفرق', en: 'gap' }, unit: { ar: 'م/ث', en: 'm/s' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الزمن t', en: 'Time t' },
      min: 0, max: 4, step: 0.01, value: t,
      format: function (v) { return v.toFixed(2) + ' s'; },
      oninput: function (v) { t = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'طول الفترة h', en: 'Interval h' },
      min: 0, max: 2, step: 0.01, value: k,
      format: function (v) { return Math.pow(10, -v).toFixed(3) + ' s'; },
      oninput: function (v) { k = v; draw(); }
    });

    function draw() {
      var h = hVal();
      var t2 = Math.min(4, t + h);
      var avg = (s(t2) - s(t)) / ((t2 - t) || 1e-9);
      var P = api.plot({ xlo: 0, xhi: 4.2, ylo: 0, yhi: 18, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: api.t('t (ث)', 't (s)'), ylab: api.t('s (م)', 's (m)') });
      P.curve(s, { color: api.C.teal, width: 2.5 });
      var y0 = s(t), slope = v(t);
      P.line(t, y0, t2, s(t2), { color: api.C.red, width: 1.7, dash: [5, 4] });
      P.curve(function (q) { return y0 + slope * (q - t); }, { color: 'rgba(247,178,63,.9)', width: 1.6 });
      P.vline(t, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.vline(t2, { color: 'rgba(239,100,114,.3)', dash: [3, 3] });
      P.dot(t, y0, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      P.dot(t2, s(t2), { color: api.C.red, r: 4 });
      P.legend([
        { c: api.C.red, t: api.t('القاطع: متوسط ', 'secant: average ') + api.n(avg.toFixed(3)) },
        { c: api.C.amber, t: api.t('المماس: لحظي ', 'tangent: instantaneous ') + api.n(slope.toFixed(3)) }
      ]);
      mT.set(t.toFixed(2));
      mA.set(avg.toFixed(3));
      mV.set(slope.toFixed(3));
      mE.set(Math.abs(avg - slope).toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> السرعة اللحظية هي نهاية السرعة المتوسطة على فترة تقصر إلى صفر. عداد السيارة يحسب هذا الحدّ عدديًا كل لحظة.',
      '<b>Takeaway:</b> Instantaneous speed is the limit of the average speed over a shrinking interval. A speedometer computes that limit numerically, moment by moment.'));
  }
});
