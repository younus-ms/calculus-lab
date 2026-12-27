// ==========================================================================
// المحطة ٧٣ — المعادلة اللوجستية: النمو المحدود
// y′ = r y (1 − y/K). النمو أُسّي في البداية ثم يبطئ عند الاقتراب من K.
// الحل العددي (RK4) يُرسم مع حقل الميل، ونقطتا الاتزان 0 و K.
// ==========================================================================
LAB.define({
  id: 'logistic', num: 73, category: 'series', icon: LAB.ICON.curve,
  title: { ar: 'المعادلة اللوجستية: النمو المحدود', en: 'The logistic equation: growth with a ceiling' },
  subtitle: { ar: 'المعادلات التفاضلية', en: 'Differential equations' },
  card: {
    ar: 'النمو الأُسّي ما بيكملش للأبد. أول ما تقرب من سقف K، المعدل بيقل، والمنحنى بيرضى على شكل حرف S.',
    en: 'Exponential growth cannot last. As the amount nears the ceiling K the rate falls, and the curve settles into an S shape.'
  },
  fact: {
    ar: 'في المعادلة اللوجستية y′ = r y (1 − y/K) يكون المعدل أُسّيًا تقريبًا عند y صغيرة، ويؤول إلى صفر عند y = K. نقطتا الاتزان هما y = 0 (غير مستقر) و y = K (مستقر)، وأي قيمة ابتدائية بينهما تتزايد نحو K. الحل التحليلي هو y = K/(1 + ((K − y₀)/y₀)e^{−rt})، وهو منحنى على شكل S: نمو شبه أُسّي في الأول، ثم انعطاف، ثم استقرار. أهم أثر عملي أن أقصى معدل نمو يحدث عند K/2، لا عند البداية.',
    en: 'In the logistic equation y′ = r y (1 − y/K) the rate is nearly exponential while y is small and falls to zero at y = K. The equilibria are y = 0 (unstable) and y = K (stable), and any starting value between them grows toward K. The closed form is y = K/(1 + ((K − y₀)/y₀)e^{−rt}), an S-shaped curve: near-exponential first, then an inflection, then levelling off. The practical consequence: the fastest growth happens at K/2, not at the start.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك y₀ قرب K: النمو بيبقى بطيء من الأول. حرّك K: السقف بيتغيّر والمنحنى بيتشدّ أو بيتمدّد.',
    en: '<b>Try this:</b> move y₀ close to K and growth starts slow. Move K and the ceiling changes, stretching or squeezing the curve.'
  },
  source: { label: 'Logistic function', url: 'https://en.wikipedia.org/wiki/Logistic_function' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var r = 1.1, K = 8, y0 = 0.8, t = 2.2, TMAX = 8;
    function f(y) { return r * y * (1 - y / K); }
    // حل RK4 لسلسلة زمنية — يُستخدم للرسم فقط
    function series(yy) {
      var out = [[0, yy]], hh = TMAX / 400;
      for (var i = 0; i < 400; i++) {
        var tn = i * hh;
        var k1 = f(yy), k2 = f(yy + hh * k1 / 2), k3 = f(yy + hh * k2 / 2), k4 = f(yy + hh * k3);
        yy = yy + hh * (k1 + 2 * k2 + 2 * k3 + k4) / 6;
        out.push([tn + hh, yy]);
      }
      return out;
    }

    var mY = api.metric({ label: { ar: 'القيمة y(t)', en: 'the value y(t)' } });
    var mR = api.metric({ label: { ar: 'المعدل y′', en: 'the rate y′' } });
    var mK = api.metric({ label: { ar: 'سقف النمو K', en: 'the ceiling K' } });

    api.ui.slider(api.panel, {
      label: { ar: 'سرعة النمو r', en: 'growth rate r' },
      min: 0.2, max: 2, step: 0.05, value: r,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { r = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'السقف K', en: 'ceiling K' },
      min: 2, max: 12, step: 0.2, value: K,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { K = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'القيمة الابتدائية y₀', en: 'starting value y₀' },
      min: 0.05, max: 12, step: 0.05, value: y0,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { y0 = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الزمن t', en: 'time t' },
      min: 0, max: TMAX, step: 0.05, value: t,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { t = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -0.1, xhi: TMAX + 0.2, ylo: -0.6, yhi: Math.max(12, K) + 0.6, pad: { l: 42, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 't', ylab: 'y' });
      // حقل الميل
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,.40)'; ctx.lineWidth = 1;
      var ymax = Math.max(12, K);
      for (var i = 0; i <= 16; i++) {
        for (var j = 0; j <= 12; j++) {
          var tx = TMAX * i / 16, yy = ymax * j / 12;
          var m = f(yy);
          var ang = Math.atan2(-m * (P.Y(1) - P.Y(0)), (P.X(1) - P.X(0)));
          var cx = P.X(tx), cy = P.Y(yy), L = 6;
          ctx.beginPath();
          ctx.moveTo(cx - L * Math.cos(ang), cy - L * Math.sin(ang));
          ctx.lineTo(cx + L * Math.cos(ang), cy + L * Math.sin(ang));
          ctx.stroke();
        }
      }
      ctx.restore();

      // خط السقف K
      P.hline(K, { color: 'rgba(239,100,114,.55)', dash: [6, 4] });
      P.text(api.t('السقف K', 'ceiling K'), P.gx1 - 8, P.Y(K) - 6, { align: 'right', color: api.C.red });

      // الحل الحالي (محسوب عدديًا)
      var cur = series(Math.max(0.01, Math.min(y0, ymax)));
      ctx.save();
      ctx.beginPath();
      cur.forEach(function (p, i) { if (i === 0) ctx.moveTo(P.X(p[0]), P.Y(Math.min(p[1], ymax))); else ctx.lineTo(P.X(p[0]), P.Y(Math.min(p[1], ymax))); });
      ctx.strokeStyle = api.C.amber; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.restore();

      // قيمة عند t
      var idx = Math.round(t / TMAX * 400), yt = cur[Math.max(0, Math.min(400, idx))][1];
      P.vline(t, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.dot(t, yt, { color: api.C.ink, r: 5, halo: 'rgba(240,244,250,.15)' });
      P.label(yt.toFixed(2), t, yt, { dx: 8, dy: -8, dir: 'ltr', align: 'left', color: api.C.ink });

      P.legend([
        { c: api.C.amber, t: api.t('الحل', 'the solution') },
        { c: api.C.red, t: api.t('السقف', 'the ceiling'), v: K.toFixed(1) }
      ], { pos: 'bl' });

      mY.set(yt.toFixed(4));
      mR.set(f(yt).toFixed(4));
      mK.set(K.toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> اللوجستية = نمو أُسّي + سقف. أسرع نمو عند نصف السقف، والمنحنى بيستقر عند K.',
      '<b>Takeaway:</b> Logistic growth is exponential growth plus a ceiling. Fastest growth is at half the ceiling, and the curve settles at K.'));
  }
});
