// ==========================================================================
// المحطة ٣٠ — زاوية الصعود: معدل تغيّر الزاوية
// صاروخ على ارتفاع h ومسافة أفقية D: θ = atan(h/D) ⟹ dθ/dt = D/(D² + h²)·dh/dt.
// ==========================================================================
LAB.define({
  id: 'rocket-angle', num: 30, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'زاوية الصعود: معدل تغيّر الزاوية', en: 'Angle of elevation: the rate of a rate' },
  subtitle: { ar: 'السرعات المرتبطة', en: 'Related rates' },
  card: {
    ar: 'صاورخ بيطلع بسرعة ثابتة، لكن الزاوية اللي بتشوفه بيها بتزيد بسرعة ثم بتبطّأ. المشتقة بتقول لك إمتى أسرع لحظة.',
    en: 'A rocket climbs at a steady speed, yet the angle you see it at speeds up and then slows down. The derivative says when it changes fastest.'
  },
  fact: {
    ar: 'θ = arctan(h/D)، باشتقاقها بالنسبة للزمن: dθ/dt = [D/(D² + h²)]·(dh/dt). أعلى معدل للزاوية عند h = 0 (لأن D/(D²+h²) أعظم ما يكون عند الصفر)، ثم يتناقص كلما ارتفع الصاروخ. مثال D = 500 م و dh/dt = 200 م/ث: عند الأرض dθ/dt = 0.4 راديان/ث = 22.9°/ث، وعند h = 500 م يصبح 0.2 راديان/ث = 11.5°/ث. الزاوية تقترب من 90° لكن معدل اقترابها يذهب إلى صفر.',
    en: 'θ = arctan(h/D) differentiates in time to dθ/dt = [D/(D² + h²)]·(dh/dt). The angle changes fastest at h = 0, because D/(D² + h²) peaks there, and the rate falls as the rocket climbs. With D = 500 m and dh/dt = 200 m/s, dθ/dt is 0.4 rad/s = 22.9°/s at the ground and 0.2 rad/s = 11.5°/s at h = 500 m. The angle approaches 90° while its rate approaches zero.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك h من 0 لـ 2000 وشوف الزاوية بتقرب من 90° بينما معدل تغيّرها بيقرب من الصفر — الزاوية بتثبت مش بتكمل بسرعة.',
    en: '<b>Try this:</b> sweep h from 0 to 2000 and watch the angle approach 90° while its rate approaches zero: the angle settles instead of speeding up.'
  },
  source: { label: 'Related rates — angle of elevation', url: 'https://en.wikipedia.org/wiki/Related_rates' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var D = 500, h = 600, dh = 200;            // المسافة الأفقية، الارتفاع، سرعة الصعود

    var mH = api.metric({ label: { ar: 'الارتفاع h', en: 'height h' }, unit: { ar: 'م', en: 'm' } });
    var mTh = api.metric({ label: { ar: 'الزاوية θ', en: 'angle θ' }, unit: { ar: '°', en: '°' } });
    var mR = api.metric({ label: { ar: 'dθ/dt', en: 'dθ/dt' }, unit: { ar: '°/ث', en: '°/s' } });
    var mF = api.metric({ label: { ar: 'العامل D/(D²+h²)', en: 'factor D/(D²+h²)' } });

    api.ui.slider(api.panel, {
      label: { ar: 'ارتفاع الصاروخ h', en: 'rocket height h' },
      min: 0, max: 2000, step: 5, value: h,
      format: function (v) { return v.toFixed(0) + ' m'; },
      oninput: function (v) { h = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'سرعة الصعود dh/dt', en: 'climb rate dh/dt' },
      min: 50, max: 500, step: 10, value: dh,
      format: function (v) { return v.toFixed(0) + ' m/s'; },
      oninput: function (v) { dh = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -80, xhi: 900, ylo: -60, yhi: 2100, pad: { l: 46, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: api.t('الأرض (م)', 'ground (m)'), ylab: api.t('الارتفاع (م)', 'height (m)') });
      P.line(0, 0, 860, 0, { color: 'rgba(147,166,192,.5)', width: 1.6 });
      // المراقب والصاروخ
      P.dot(0, 0, { color: api.C.amber, r: 5 });
      P.text(api.t('المراقب', 'observer'), P.X(0) + 8, P.Y(0) + 14, { color: api.C.amber });
      P.line(D, 0, D, h, { color: api.C.violet, width: 2, dash: [4, 4] });
      P.dot(D, h, { color: api.C.violet, r: 6, halo: 'rgba(154,140,248,.25)' });
      // خط النظر والزاوية
      P.line(0, 0, D, h, { color: 'rgba(55,214,194,.9)', width: 1.8 });
      var th = Math.atan2(h, D);
      // قوس الزاوية عند المراقب
      var ctx = st.ctx;
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,.9)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(P.X(0), P.Y(0), 52, -th, 0); ctx.stroke();
      ctx.restore();
      P.text('θ = ' + (th * 180 / Math.PI).toFixed(1) + '°', P.X(D * 0.16), P.Y(h * 0.1), { color: api.C.amber, font: '700 11px system-ui,sans-serif', dir: 'ltr' });
      P.text('D = ' + api.n(D) + ' m', P.X(D * 0.5), P.Y(0) - 8, { align: 'center', color: api.C.muted });
      P.text('h = ' + api.n(h.toFixed(0)) + ' m', P.X(D) + 8, P.Y(h * 0.5), { color: api.C.violet });

      var rate = (D / (D * D + h * h)) * dh;          // راديان/ث
      mH.set(h.toFixed(0));
      mTh.set((th * 180 / Math.PI).toFixed(1));
      mR.set((rate * 180 / Math.PI).toFixed(2));
      mF.set((D / (D * D + h * h)).toExponential(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> dθ/dt = D/(D² + h²)·(dh/dt): الزاوية تزيد أسرع ما يمكن عند الأرض، ثم يتباطأ معدلها إلى الصفر بينما تقترب الزاوية من 90°.',
      '<b>Takeaway:</b> dθ/dt = D/(D² + h²)·(dh/dt): the angle changes fastest at the ground, then its rate fades to zero while the angle itself settles toward 90°.'));
  }
});
