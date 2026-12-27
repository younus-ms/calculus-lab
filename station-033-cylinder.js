// ==========================================================================
// المحطة ٣٣ — التحسين: أسطوانة بأقل سطح لحجم ثابت
// V = πr²h ثابت ⟹ S = 2πr² + 2V/r، وأقل سطح عند r = (V/2π)^(1/3)، h = 2r.
// ==========================================================================
LAB.define({
  id: 'cylinder', num: 33, category: 'apps', icon: LAB.ICON.area,
  title: { ar: 'التحسين: أسطوانة بأقل سطح', en: 'Optimisation: the cheapest can' },
  subtitle: { ar: 'تطبيقات المشتقة', en: 'Applications' },
  card: {
    ar: 'علبة بحجم ثابت: لو بقيت قصيرة وواسعة تستهلك معدن في القاعدتين، ولو طويلة وضيقة تستهلكه في الجنب. فيه نسبة واحدة بتقلل المعدن لأقل قيمة.',
    en: 'A can of fixed volume: short and wide burns metal in the two lids, tall and thin burns it in the side. One proportion uses the least metal.'
  },
  fact: {
    ar: 'بحجم ثابت V = πr²h يكون الارتفاع h = V/(πr²)، والسطح S = 2πr² + 2πrh = 2πr² + 2V/r. المشتقة S′ = 4πr − 2V/r² تنعدم عند r³ = V/(2π)، أي r = (V/2π)^(1/3). عندها h = 2r بالضبط: الارتفاع يساوي القطر. لـ V = 1000 سم³ نحصل على r ≈ 5.42 سم و h ≈ 10.84 سم، وأقل سطح ≈ 553 سم². هذه هي النسبة التي تستخدمها العلب المعدنية فعليًا.',
    en: 'With fixed volume V = πr²h the height is h = V/(πr²) and the surface is S = 2πr² + 2πrh = 2πr² + 2V/r. Its derivative S′ = 4πr − 2V/r² vanishes at r³ = V/(2π), so r = (V/2π)^(1/3), and there h = 2r exactly: height equals diameter. For V = 1000 cm³ that gives r ≈ 5.42 cm, h ≈ 10.84 cm and a minimum surface of about 553 cm². Real tin cans use close to this proportion.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند r = 3 الحجم نفسه لكن السطح 723 سم²؛ عند r = 5.42 ينزل لـ 553 سم². النسبة h = 2r هي الأرخص.',
    en: '<b>Try this:</b> at r = 3 the same volume costs 723 cm² of metal; at r = 5.42 it drops to 553 cm². The proportion h = 2r is the cheapest.'
  },
  source: { label: 'Optimisation — cylinder surface', url: 'https://en.wikipedia.org/wiki/Optimization_problem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66, onDraw: function () { draw(); } });
    var V = 1000, r = 3.4;
    function height(v) { return V / (Math.PI * v * v); }
    function surf(v) { return 2 * Math.PI * v * v + 2 * V / v; }
    var rBest = Math.pow(V / (2 * Math.PI), 1 / 3);

    var mR = api.metric({ label: { ar: 'نصف القطر r', en: 'radius r' }, unit: { ar: 'سم', en: 'cm' } });
    var mH = api.metric({ label: { ar: 'الارتفاع h', en: 'height h' }, unit: { ar: 'سم', en: 'cm' } });
    var mS = api.metric({ label: { ar: 'السطح S', en: 'surface S' }, unit: { ar: 'سم²', en: 'cm²' } });
    var mD = api.metric({ label: { ar: 'المشتقة S′', en: 'derivative S′' } });

    api.ui.slider(api.panel, {
      label: { ar: 'نصف القطر r', en: 'radius r' },
      min: 1.5, max: 12, step: 0.02, value: r,
      format: function (v) { return v.toFixed(2) + ' cm'; },
      oninput: function (v) { r = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h, topH = H * 0.5;
      var h = height(r);
      // اللوحة العلوية: الأسطوانة بمقياس ثابت (حتى 26 سم ارتفاعًا).
      var P1 = api.plot({ xlo: -14, xhi: 14, ylo: -2, yhi: 26, view: { x: 0, y: 0, w: W, h: topH }, pad: { l: 30, r: 16, t: 12, b: 18 } });
      P1.ctx.fillStyle = '#04070d'; P1.ctx.fillRect(0, 0, W, topH);
      var cx = 0;
      P1.rect(cx - r, cx + r, 0, h, { fill: 'rgba(55,214,194,.12)', stroke: api.C.teal, width: 2 });
      // القاعدتان (بيضاويتان مبسّطتان)
      var ctx = st.ctx;
      ctx.save();
      ctx.strokeStyle = api.C.teal; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(P1.X(cx), P1.Y(h), Math.abs(P1.X(r) - P1.X(0)), 6, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(P1.X(cx), P1.Y(0), Math.abs(P1.X(r) - P1.X(0)), 6, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      P1.line(cx - r, h / 2, cx + r, h / 2, { color: 'rgba(247,178,63,.8)', width: 1.4 });
      P1.text('2r = ' + api.n((2 * r).toFixed(2)), P1.X(0), P1.Y(h / 2) - 5, { align: 'center', color: api.C.amber, dir: 'ltr' });
      P1.text('h = ' + api.n(h.toFixed(2)), P1.X(r) + 8, P1.Y(h / 2) + 12, { color: api.C.violet, dir: 'ltr' });

      // اللوحة السفلية: منحنى السطح
      var P2 = api.plot({ xlo: 1.5, xhi: 12, ylo: 0, yhi: 1200, view: { x: 0, y: topH + 4, w: W, h: H - topH - 4 }, pad: { l: 34, r: 16, t: 12, b: 24 } });
      P2.frame({ xlab: 'r (سم)', ylab: api.t('السطح', 'surface') });
      P2.curve(surf, { color: api.C.violet, width: 2.2, samples: 240 });
      P2.vline(rBest, { color: 'rgba(91,217,122,.6)', dash: [4, 4] });
      P2.dot(rBest, surf(rBest), { color: api.C.green, r: 4.6 });
      P2.text(api.t('الأقل: ', 'minimum: ') + api.n('r = ' + rBest.toFixed(2)), P2.X(rBest) + 8, P2.Y(surf(rBest)) + 18, { color: api.C.green, dir: 'ltr' });
      P2.dot(r, surf(r), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });

      mR.set(r.toFixed(2));
      mH.set(h.toFixed(2));
      mS.set(surf(r).toFixed(1));
      mD.set((4 * Math.PI * r - 2 * V / (r * r)).toFixed(1));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> S′ = 4πr − 2V/r² تنعدم عند r = (V/2π)^(1/3)، وهناك h = 2r. أقل معدن لأي حجم ثابت يتحقق عندما يساوي الارتفاع القطر.',
      '<b>Takeaway:</b> S′ = 4πr − 2V/r² vanishes at r = (V/2π)^(1/3), where h = 2r. The least metal for a fixed volume comes when height equals diameter.'));
  }
});
