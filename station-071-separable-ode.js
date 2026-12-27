// ==========================================================================
// المحطة ٧١ — المعادلات القابلة للفصل: y′ = k y
// الحل: y = y₀ e^{kt}. حقل الميل يوضّح أن الميل عند كل نقطة يتناسب مع y،
// ولهذا كل الحلول تتضاعف في نفس المدة: زمن التضاعف ln 2 / k.
// ==========================================================================
LAB.define({
  id: 'separable', num: 71, category: 'series', icon: LAB.ICON.curve,
  title: { ar: 'معادلة قابلة للفصل: النمو الأُسّي', en: 'A separable equation: exponential growth' },
  subtitle: { ar: 'المعادلات التفاضلية', en: 'Differential equations' },
  card: {
    ar: 'y′ = k y معناها: معدل النمو بيتناسب مع الكمية نفسها. الحل دايمًا دالة أُسّية، وكل الحلول بتتضاعف في نفس المدة.',
    en: 'y′ = k y says the rate of growth is proportional to the amount itself. The solution is always exponential, and every solution doubles in the same time.'
  },
  fact: {
    ar: 'المعادلة y′ = k y قابلة للفصل: dy/y = k dt، وبالتكامل ln|y| = kt + C، أي y = y₀ e^{kt} حيث y₀ = y(0). الخاصية المميزة أن النسبة y′/y ثابتة، ولهذا فإن زمن التضاعف ثابت أيضًا: t = ln 2 / k مهما كانت الكمية الابتدائية. حقل الميل في الرسم يُظهر ذلك هندسيًا: الميل عند كل نقطة يساوي k مضروبًا في ارتفاعها، فالمنحنيات تتشابه كلها بعد تحجيم المحور الرأسي.',
    en: 'The equation y′ = k y separates: dy/y = k dt, and integrating gives ln|y| = kt + C, that is y = y₀ e^{kt} with y₀ = y(0). The defining property is that y′/y is constant, which is why the doubling time is constant too: t = ln 2 / k, whatever the starting amount. The slope field shows this geometrically: the slope at each point is k times its height, so all solutions are the same curve once the vertical axis is rescaled.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر y₀: المنحنى بيطلع وينزل، لكن زمن التضاعف ما بيتغيّرش. غيّر k: الزمن بيتغيّر معاكسًا.',
    en: '<b>Try this:</b> change y₀ and the curve moves up or down without changing the doubling time. Change k and that time moves inversely.'
  },
  source: { label: 'Separable differential equation', url: 'https://en.wikipedia.org/wiki/Separation_of_variables' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var k = 0.5, y0 = 1, t = 1.4, TMAX = 4;
    var mY = api.metric({ label: { ar: 'القيمة y(t)', en: 'the value y(t)' } });
    var mR = api.metric({ label: { ar: 'معدل النمو y′', en: 'growth rate y′' } });
    var mD = api.metric({ label: { ar: 'زمن التضاعف', en: 'doubling time' } });

    api.ui.slider(api.panel, {
      label: { ar: 'ثابت النمو k', en: 'growth constant k' },
      min: -0.6, max: 0.9, step: 0.02, value: k,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { k = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'القيمة الابتدائية y₀', en: 'starting value y₀' },
      min: 0.2, max: 3, step: 0.05, value: y0,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { y0 = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الزمن t', en: 'time t' },
      min: 0, max: TMAX, step: 0.02, value: t,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { t = v; draw(); }
    });

    function sol(tt, yy) { return yy * Math.exp(k * tt); }

    function draw() {
      var P = api.plot({ xlo: -0.05, xhi: 4.1, ylo: -0.4, yhi: 8.4, pad: { l: 42, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      P.frame({ xlab: 't', ylab: 'y' });
      // حقل الميل
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,.45)'; ctx.lineWidth = 1;
      for (var i = 0; i <= 16; i++) {
        for (var j = 0; j <= 12; j++) {
          var tx = 4 * i / 16, yy = 8.4 * j / 12;
          var m = k * yy;
          var ang = Math.atan2(m * (P.Y(1) - P.Y(0)) * -1, (P.X(1) - P.X(0)));
          var cx = P.X(tx), cy = P.Y(yy), L = 6;
          ctx.beginPath();
          ctx.moveTo(cx - L * Math.cos(ang), cy - L * Math.sin(ang));
          ctx.lineTo(cx + L * Math.cos(ang), cy + L * Math.sin(ang));
          ctx.stroke();
        }
      }
      ctx.restore();
      // عدة حلول ابتدائية
      [0.4, 1, 2.2, 4].forEach(function (y) {
        P.curve(function (tt) { return sol(tt, y); }, { from: 0, to: TMAX, color: 'rgba(55,214,194,.45)', width: 1.5, samples: 160 });
      });
      // الحل الحالي
      P.curve(function (tt) { return sol(tt, y0); }, { from: 0, to: TMAX, color: api.C.amber, width: 2.5, samples: 200 });
      P.vline(t, { color: 'rgba(147,166,192,.4)', dash: [3, 3] });
      P.dot(t, sol(t, y0), { color: api.C.ink, r: 5, halo: 'rgba(240,244,250,.15)' });
      P.label(sol(t, y0).toFixed(2), t, sol(t, y0), { dx: 8, dy: -8, dir: 'ltr', align: 'left', color: api.C.ink });
      P.legend([
        { c: api.C.amber, t: api.t('الحل الحالي', 'this solution'), v: 'y₀ = ' + y0.toFixed(2) },
        { c: api.C.teal, t: api.t('حلول أخرى', 'other solutions') }
      ], { pos: 'tl' });

      mY.set(sol(t, y0).toFixed(4));
      mR.set((k * sol(t, y0)).toFixed(4));
      mD.set(k > 0 ? (Math.log(2) / k).toFixed(3) : '—');
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التناسب بين المعدل والكمية بيعطي أُسًّا. ولأن النسبة ثابتة، زمن التضاعف ثابت ما دام k ثابتًا.',
      '<b>Takeaway:</b> A rate proportional to the amount gives an exponential. Since the ratio is constant, so is the doubling time while k stays fixed.'));
  }
});
