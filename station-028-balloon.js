// ==========================================================================
// المحطة ٢٨ — البالون: معدل الحجم يحدد معدل نصف القطر
// V = (4/3)πr³ ⟹ dV/dt = 4πr²·dr/dt ⟹ dr/dt = (dV/dt)/(4πr²).
// ==========================================================================
LAB.define({
  id: 'balloon', num: 28, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'البالون: معدل الحجم ومعدل نصف القطر', en: 'The balloon: volume rate versus radius rate' },
  subtitle: { ar: 'السرعات المرتبطة', en: 'Related rates' },
  card: {
    ar: 'لو بتنفخ البالون بمعدل ثابت، الحجم بيكبر بنفس المعدل دايمًا، لكن نصف القطر بيبطّأ كل ما البالون كبر — لأن السطح اللي بيستقبل الهوا بيكبر.',
    en: 'Inflate a balloon at a steady rate and its volume grows steadily, but the radius slows down as the balloon grows, because the surface receiving the air keeps expanding.'
  },
  fact: {
    ar: 'V = (4/3)πr³، وبالاشتقاق بالنسبة للزمن: dV/dt = 4πr²·(dr/dt). لو كان dV/dt = 100 سم³/ث ثابتًا، فإن dr/dt = 100/(4πr²)، أي يتناسب عكسيًا مع مربع نصف القطر: عند r = 2 سم يكون 1.99 سم/ث، وعند r = 10 سم يصبح 0.08 سم/ث. هذا مثال على أن العلاقة الخطية في المتغير لا تعني خطية في معدله — سلسلة القاعدة هنا هي 4πr².',
    en: 'V = (4/3)πr³ differentiates in time to dV/dt = 4πr²·(dr/dt). With a steady dV/dt = 100 cm³/s, dr/dt = 100/(4πr²), inversely proportional to the square of the radius: 1.99 cm/s at r = 2 cm and 0.08 cm/s at r = 10 cm. A linear-looking relation in the variable says nothing about its rate; the chain factor here is 4πr².'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر r من 2 لـ 10 وشوف dr/dt بينزل من حوالي 2 سم/ث لـ 0.08 سم/ث. نفس الهوا، سطح أكبر.',
    en: '<b>Try this:</b> raise r from 2 to 10 and watch dr/dt fall from about 2 cm/s to 0.08 cm/s. Same airflow, bigger surface.'
  },
  source: { label: 'Related rates — sphere volume', url: 'https://en.wikipedia.org/wiki/Related_rates' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var r = 3, dVdt = 100;                     // نصف القطر (سم) ومعدل الحجم (سم³/ث)

    var mR = api.metric({ label: { ar: 'نصف القطر r', en: 'radius r' }, unit: { ar: 'سم', en: 'cm' } });
    var mV = api.metric({ label: { ar: 'الحجم V', en: 'volume V' }, unit: { ar: 'سم³', en: 'cm³' } });
    var mA = api.metric({ label: { ar: 'مساحة السطح 4πr²', en: 'surface 4πr²' }, unit: { ar: 'سم²', en: 'cm²' } });
    var mD = api.metric({ label: { ar: 'dr/dt', en: 'dr/dt' }, unit: { ar: 'سم/ث', en: 'cm/s' } });

    api.ui.slider(api.panel, {
      label: { ar: 'نصف القطر r', en: 'radius r' },
      min: 1, max: 10, step: 0.05, value: r,
      format: function (v) { return v.toFixed(2) + ' cm'; },
      oninput: function (v) { r = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'معدل الهواء dV/dt', en: 'airflow dV/dt' },
      min: 10, max: 300, step: 5, value: dVdt,
      format: function (v) { return v.toFixed(0) + ' cm³/s'; },
      oninput: function (v) { dVdt = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, ctx = st.ctx;
      ctx.clearRect(0, 0, W, H);
      var bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#050a14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // يسار: البالون نفسه بحجم متناسب مع r.
      var cx = W * 0.26, cy = H * 0.52;
      var R = Math.min(W * 0.19, H * 0.38) * (r / 10) + 8;
      var grad = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
      grad.addColorStop(0, 'rgba(55,214,194,.55)');
      grad.addColorStop(1, 'rgba(55,214,194,.08)');
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = grad; ctx.fill();
      ctx.strokeStyle = api.C.teal; ctx.lineWidth = 2; ctx.stroke();
      // خط نصف القطر
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * 0.72, cy - R * 0.69); ctx.strokeStyle = 'rgba(247,178,63,.9)'; ctx.stroke();
      LAB.ctext(ctx, 'r = ' + r.toFixed(2) + ' cm', cx - R - 4, cy + R + 16, { color: api.C.amber, font: '700 11px system-ui,sans-serif', dir: 'ltr', align: 'center' });

      // يمين: منحنى dr/dt مقابل r (يُحسب من نفس الصيغة).
      var pw = W * 0.52, px = W * 0.44;
      var P = api.plot({
        xlo: 1, xhi: 10, ylo: 0, yhi: Math.max(0.5, dVdt / (4 * Math.PI * 1)),
        view: { x: px, y: H * 0.1, w: pw, h: H * 0.8 },
        pad: { l: 46, r: 14, t: 16, b: 28 }
      });
      P.frame({ xlab: api.t('r (سم)', 'r (cm)'), ylab: 'dr/dt' });
      P.curve(function (v) { return dVdt / (4 * Math.PI * v * v); }, { from: 1, to: 10, color: api.C.violet, width: 2.2, samples: 200 });
      var cur = dVdt / (4 * Math.PI * r * r);
      P.vline(r, { color: 'rgba(247,178,63,.35)', dash: [3, 3] });
      P.dot(r, cur, { color: api.C.amber, r: 4.8, halo: 'rgba(247,178,63,.2)' });

      mR.set(r.toFixed(2));
      mV.set((4 / 3 * Math.PI * r * r * r).toFixed(1));
      mA.set((4 * Math.PI * r * r).toFixed(1));
      mD.set(cur.toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> dV/dt = 4πr²·(dr/dt): العامل 4πr² هو حلقة السلسلة. مع ثبات معدل الهواء، كل زيادة في r تبطّئ نمو نصف القطر.',
      '<b>Takeaway:</b> dV/dt = 4πr²·(dr/dt): the factor 4πr² is the chain link. With steady airflow, every increase in r slows the growth of the radius.'));
  }
});
