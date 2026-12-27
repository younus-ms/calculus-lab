// ==========================================================================
// المحطة ٨٩ — تفريغ الخزان (تورشيللي)
// dh/dt = −k√h، فالحل h = (√h₀ − kt/2)²، والخزان يفرغ عند t = 2√h₀ / k.
// ==========================================================================
LAB.define({
  id: 'tank', num: 89, category: 'series', icon: LAB.ICON.surface,
  title: { ar: 'تفريغ الخزان: معادلة غير خطية', en: 'Draining a tank: a nonlinear equation' },
  subtitle: { ar: 'تطبيقات المعادلات', en: 'Applications of ODEs' },
  card: {
    ar: 'سرعة خروج الماء بتعتمد على جذر الارتفاع لا على الارتفاع نفسه. النتيجة أن الخزان بيفضى في زمن محدد بدقة.',
    en: 'Water leaves at a speed set by the square root of the depth, not the depth itself. The tank still empties in a precisely finite time.'
  },
  fact: {
    ar: 'قانون تورشيللي: سرعة الخروج من ثقب تساوي √(2gh)، وبما أن الحجم المفقود يتناسب مع السرعة نحصل على dh/dt = −k√h حيث k ثابت يعتمد على مساحة الثقب ومساحة الخزان. المعادلة قابلة للفصل: dh/√h = −k dt، ومنها 2√h = 2√h₀ − kt، أي h = (√h₀ − kt/2)². لاحظ الخاصيتين: الزمن حتى الفراغ كامل ومنتهٍ (t = 2√h₀/k) رغم أن المعدل يؤول إلى صفر، والمعدل نفسه لا يتناسب مع h بل مع √h — ولهذا لا تنطبق هنا صيغة التناقص الأُسّي.',
    en: 'Torricelli’s law: the outflow speed through a hole is √(2gh), and since the lost volume scales with that speed we get dh/dt = −k√h, where k depends on the hole and tank areas. The equation separates: dh/√h = −k dt, so 2√h = 2√h₀ − kt, that is h = (√h₀ − kt/2)². Two features matter: the tank empties in a finite time t = 2√h₀/k even though the rate falls to zero, and the rate goes with √h rather than h, so exponential decay does not apply here.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر k: الخزان بيفضى أسرع. لاحظ أن المنحنى بينزل بخط مستقيم في √h لا في h — وده سبب وصوله للصفر في زمن محدد.',
    en: '<b>Try this:</b> raise k and the tank empties sooner. Note that the square root of the depth falls linearly, which is why the depth reaches zero in finite time.'
  },
  source: { label: 'Torricelli’s law', url: 'https://en.wikipedia.org/wiki/Torricelli%27s_law' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var h0 = 4, k = 0.9, t = 1.6, TMAX = 8;
    function h(tt) {
      var v = Math.sqrt(h0) - k * tt / 2;
      return v > 0 ? v * v : 0;
    }
    var tEmpty = 2 * Math.sqrt(h0) / k;

    var mH = api.metric({ label: { ar: 'الارتفاع الحالي', en: 'current depth' }, unit: { ar: 'م', en: 'm' } });
    var mR = api.metric({ label: { ar: 'سرعة النزول', en: 'rate of fall' } });
    var mE = api.metric({ label: { ar: 'زمن الفراغ', en: 'time to empty' }, unit: { ar: 'ث', en: 's' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الارتفاع الابتدائي h₀', en: 'starting depth h₀' },
      min: 1, max: 8, step: 0.1, value: h0,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { h0 = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'ثابت الثقب k', en: 'hole constant k' },
      min: 0.2, max: 2, step: 0.05, value: k,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { k = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الزمن t', en: 'time t' },
      min: 0, max: TMAX, step: 0.05, value: t,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { t = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, leftW = Math.min(180, W * 0.26);
      // يسار: مقطع الخزان
      var PT = api.plot({ xlo: -0.2, xhi: 1.2, ylo: -0.3, yhi: 8.6, view: { x: 0, y: 0, w: leftW, h: H }, pad: { l: 8, r: 8, t: 14, b: 26 } });
      var ctx = PT.ctx;
      PT.frame({});
      var cur = h(t);
      // جدران الخزان
      PT.line(0, 0, 0, 8.2, { color: 'rgba(147,166,192,.8)', width: 2 });
      PT.line(1, 0, 1, 8.2, { color: 'rgba(147,166,192,.8)', width: 2 });
      PT.line(0, 0, 1, 0, { color: 'rgba(147,166,192,.8)', width: 2 });
      // الماء
      ctx.save();
      ctx.fillStyle = 'rgba(74,168,224,.45)';
      ctx.fillRect(PT.X(0), PT.Y(cur), Math.abs(PT.X(1) - PT.X(0)), Math.abs(PT.Y(0) - PT.Y(cur)));
      ctx.restore();
      PT.text(api.t('الخزان', 'tank'), PT.gx0 + 4, PT.gy1 + 10, { align: 'left' });

      // يمين: الارتفاع مع الزمن
      var P = api.plot({ xlo: -0.3, xhi: TMAX + 0.6, ylo: -0.3, yhi: 8.6, view: { x: leftW + 8, y: 0, w: W - leftW - 8, h: H }, pad: { l: 40, r: 14, t: 14, b: 26 } });
      P.frame({ xlab: 't', ylab: 'h', yfmt: function (v) { return v.toFixed(0); } });
      P.curve(h, { from: 0, to: Math.min(TMAX, tEmpty), color: api.C.amber, width: 2.5, samples: 300 });
      if (tEmpty < TMAX) P.vline(tEmpty, { color: 'rgba(239,100,114,.6)', dash: [5, 4] });
      P.vline(t, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.dot(t, cur, { color: api.C.ink, r: 5, halo: 'rgba(240,244,250,.15)' });
      P.legend([
        { c: api.C.amber, t: api.t('الارتفاع', 'the depth') },
        { c: api.C.red, t: api.t('الفراغ', 'empty'), v: tEmpty.toFixed(2) + 's' }
      ], { pos: 'tr' });

      mH.set(cur.toFixed(3));
      mR.set(cur > 0 ? (-k * Math.sqrt(cur)).toFixed(3) : '0.000');
      mE.set(tEmpty.toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المعدل مع √h بيعطي منحنى بيوصل للصفر في زمن منتهٍ، بخلاف التناقص الأُسّي اللي ما بيوصلش أبدًا.',
      '<b>Takeaway:</b> A rate driven by √h reaches zero in finite time, unlike exponential decay, which never does.'));
  }
});
