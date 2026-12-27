// ==========================================================================
// المحطة ٢٧ — السرعات المرتبطة: السلّم المنزلق
// x² + y² = L² ⟹ 2x·x′ + 2y·y′ = 0 ⟹ x′ = −(y/x)·y′.
// ==========================================================================
LAB.define({
  id: 'ladder', num: 27, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'السلّم المنزلق: سرعتان مرتبطتان', en: 'The sliding ladder: two linked speeds' },
  subtitle: { ar: 'السرعات المرتبطة', en: 'Related rates' },
  card: {
    ar: 'سلّم بيتزحلق على حيطة: قاعدته بتتحرك وأعلىه بينزل. الاتنين مرتبطين بمعادلة واحدة، فتغيير واحد بيحدد التاني.',
    en: 'A ladder slides down a wall: its foot moves out while its top slides down. The two are tied by one equation, so one rate fixes the other.'
  },
  fact: {
    ar: 'طول السلّم ثابت L = 5 م، فـ x² + y² = 25. باشتقاق الطرفين بالنسبة للزمن t: 2x·(dx/dt) + 2y·(dy/dt) = 0، أي dx/dt = −(y/x)·(dy/dt). لو نزل أعلى السلّم بمعدل 0.4 م/ث، فسرعة القاعدة = 0.4·y/x. لاحظ أن السرعة تنفجر عندما تقترب القاعدة من الحائط (y/x يكبر): نفس النزول الثابت يعني انزلاقًا أسرع وأسرع أفقيًا.',
    en: 'The ladder has a fixed length L = 5 m, so x² + y² = 25. Differentiating with respect to time gives 2x·(dx/dt) + 2y·(dy/dt) = 0, so dx/dt = −(y/x)·(dy/dt). If the top descends at 0.4 m/s the foot moves at 0.4·y/x. That speed blows up as the foot nears the wall (y/x grows): the same steady descent means a faster and faster horizontal slide.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند x = 3: y = 4، فسرعة القاعدة 0.53 م/ث. عند x = 4.9: y ≈ 1، والسرعة تنزل لأقل من 0.1 — والعكس عند الاقتراب من الحائط.',
    en: '<b>Try this:</b> at x = 3, y = 4 so the foot moves at 0.53 m/s. At x = 4.9, y ≈ 1 and the speed drops below 0.1; near the wall it does the opposite and explodes.'
  },
  source: { label: 'Related rates — sliding ladder', url: 'https://en.wikipedia.org/wiki/Related_rates' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    var L = 5, x = 3, dydt = -0.4;             // طول السلّم، موضع القاعدة، معدل نزول القمة

    var mX = api.metric({ label: { ar: 'القاعدة x', en: 'foot x' }, unit: { ar: 'م', en: 'm' } });
    var mY = api.metric({ label: { ar: 'القمة y', en: 'top y' }, unit: { ar: 'م', en: 'm' } });
    var mD = api.metric({ label: { ar: 'سرعة القاعدة dx/dt', en: 'foot speed dx/dt' }, unit: { ar: 'م/ث', en: 'm/s' } });
    var mT = api.metric({ label: { ar: 'نزول القمة dy/dt', en: 'top dy/dt' }, unit: { ar: 'م/ث', en: 'm/s' } });

    api.ui.slider(api.panel, {
      label: { ar: 'موضع قاعدة السلّم x', en: 'ladder foot x' },
      min: 0.3, max: 4.95, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2) + ' m'; },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var y = Math.sqrt(Math.max(0, L * L - x * x));
      var P = api.plot({ xlo: -0.6, xhi: 5.6, ylo: -0.6, yhi: 5.6, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: api.t('الأرض (م)', 'ground (m)'), ylab: api.t('الحائط (م)', 'wall (m)') });
      // الحائط والأرض
      P.line(0, 0, 0, 5.5, { color: 'rgba(147,166,192,.6)', width: 2 });
      P.line(0, 0, 5.4, 0, { color: 'rgba(147,166,192,.6)', width: 2 });
      // السلّم
      P.line(0, y, x, 0, { color: api.C.teal, width: 3 });
      P.text('L = ' + api.n(L.toFixed(1)) + ' m', P.X(x * 0.45) + 8, P.Y(y * 0.55) - 4, { color: api.C.teal });
      // الضلعان ومربعاهما: معادلة فيثاغورس على الرسم
      P.line(0, y, x, y, { color: 'rgba(247,178,63,.5)', width: 1, dash: [4, 4] });
      P.line(x, 0, x, y, { color: 'rgba(247,178,63,.5)', width: 1, dash: [4, 4] });
      P.dot(0, y, { color: api.C.amber, r: 4.6 });
      P.dot(x, 0, { color: api.C.amber, r: 4.6 });
      // سهم اتجاه الحركة
      P.arrow(x, 0.18, Math.min(5.3, x + 0.7), 0.18, { color: api.C.red });
      P.arrow(0.18, y, 0.18, Math.max(0.05, y - 0.7), { color: api.C.violet });
      var dxdt = -(y / x) * dydt;
      mX.set(x.toFixed(2));
      mY.set(y.toFixed(2));
      mD.set(dxdt.toFixed(3));
      mT.set(dydt.toFixed(2));
      P.text(api.t('x² + y² = L²  ⟹  2x·x′ + 2y·y′ = 0', 'x² + y² = L²  ⟹  2x·x′ + 2y·y′ = 0'),
        P.gx1 - 6, P.gy1 + 12, { align: 'right', color: api.C.muted, font: '600 10.5px system-ui,sans-serif' });
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> معادلة واحدة تربط المتغيرين، واشتقاقها بالنسبة للزمن يربط السرعتين. سرعة القاعدة تكبر كلما اقتربت من الحائط رغم ثبات نزول القمة.',
      '<b>Takeaway:</b> One equation ties the two positions, and differentiating it in time ties the two speeds. The foot speeds up as it nears the wall even though the top descends steadily.'));
  }
});
