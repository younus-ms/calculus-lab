// ==========================================================================
// المحطة ٢٢ — قاعدة السلسلة كتروس: المعدلات بتتضاعف
// ترس داخل ترس: الدوران ينتقل بنسبة نصفي القطر، ومعدل الخرج = معدل الدخل × النسبة.
// ==========================================================================
LAB.define({
  id: 'chain-gears', num: 22, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'قاعدة السلسلة كتروس', en: 'The chain rule as gears' },
  subtitle: { ar: 'قواعد الاشتقاق', en: 'Rules' },
  card: {
    ar: 'لما تروس تتعشق، سرعة الترس الثاني = سرعة الأول × نسبة نصفَي القطر. وقاعدة السلسلة نفس الشيء: معدلات بتتضاعف عبر السلسلة.',
    en: 'When gears mesh, the second gear turns at the first gear\u2019s rate times the ratio of the radii. The chain rule is the same idea: rates multiply along the chain.'
  },
  fact: {
    ar: 'لترسين متعاشقين نصفا قطريهما r₁ و r₂: ω₂ = ω₁·(r₁/r₂)، لأن السرعة الخطية عند نقطة التلامس واحدة. لو أضفنا ترسًا ثالثًا صار ω₃ = ω₁·(r₁/r₂)·(r₂/r₃). وقاعدة السلسلة هي نفس الصيغة: dy/dx = (dy/du)·(du/dx) — كل حلقة تضرب في معدلها، فالمعدل الكلي حاصل ضرب الحلقات كلها، لا مجموعها.',
    en: 'For two meshed gears with radii r₁ and r₂, ω₂ = ω₁·(r₁/r₂), because the linear speed at the contact point is shared. Add a third gear and ω₃ = ω₁·(r₁/r₂)·(r₂/r₃). The chain rule has the same shape: dy/dx = (dy/du)·(du/dx). Each link multiplies in its own rate, so the overall rate is the product of the links, never the sum.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اجعل r₁ = r₂: النسبة 1 والترسان بيلفّوا بنفس السرعة. صغّر r₂: الترس الثاني يلف أسرع، زي ما الدالة الداخلية «الضيقة» بتضخّم التغيير.',
    en: '<b>Try this:</b> set r₁ = r₂ and the ratio is 1, so both turn together. Shrink r₂ and the second gear spins faster, the way a compressed inner function amplifies a change.'
  },
  source: { label: 'Chain rule — composition of rates', url: 'https://en.wikipedia.org/wiki/Chain_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52, onDraw: function () { draw(); } });
    var r1 = 1.0, r2 = 0.6, w1 = 1.0;          // أنصاف الأقطار ومعدل الدخل (لفة/ث)
    var ang = 0;                                // زاوية الدوران المتحركة

    var mW1 = api.metric({ label: { ar: 'معدل الدخل ω₁', en: 'input rate ω₁' } });
    var mRatio = api.metric({ label: { ar: 'النسبة r₁/r₂', en: 'ratio r₁/r₂' } });
    var mW2 = api.metric({ label: { ar: 'معدل الخرج ω₂', en: 'output rate ω₂' } });

    api.ui.slider(api.panel, {
      label: { ar: 'نصف قطر الترس الأول r₁', en: 'first radius r₁' },
      min: 0.3, max: 1.2, step: 0.02, value: r1,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { r1 = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'نصف قطر الترس الثاني r₂', en: 'second radius r₂' },
      min: 0.3, max: 1.2, step: 0.02, value: r2,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { r2 = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'معدل الدخل ω₁', en: 'input rate ω₁' },
      min: -2, max: 2, step: 0.05, value: w1,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { w1 = v; draw(); }
    });

    // رسم ترسين متعاشقين بعلامة على كل ترس تُظهر الدوران.
    function gear(cx, cy, r, phase, color, label, teeth) {
      var ctx = st.ctx;
      ctx.save();
      ctx.strokeStyle = color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 0.35;
      for (var i = 0; i < teeth; i++) {
        var a = phase + i * Math.PI * 2 / teeth;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        ctx.lineTo(cx + Math.cos(a) * (r + 6), cy + Math.sin(a) * (r + 6));
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      // خط الشعاع: يوضح زاوية الدوران
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(phase) * r * 0.92, cy + Math.sin(phase) * r * 0.92);
      ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      LAB.ctext(ctx, label, cx, cy + r + 18, { align: 'center', color: color, font: '700 11px system-ui,sans-serif' });
    }

    function draw() {
      var ctx = st.ctx, W = st.w, H = st.h;
      ctx.clearRect(0, 0, W, H);
      var bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#050a14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      // مقياس البكسل: أكبر ترس يملأ نصف الارتفاع تقريبًا
      var scale = Math.min(W * 0.18, H * 0.34) / Math.max(r1, r2);
      var R1 = r1 * scale, R2 = r2 * scale;
      var cy = H * 0.46;
      var cx1 = W * 0.5 - R2;                   // الترسان متعاشقان: المسافة = مجموع نصفي القطر
      var cx2 = cx1 + R1 + R2;
      var w2 = w1 * (r1 / r2);
      gear(cx1, cy, R1, ang, api.C.teal, 'ω₁', 14);
      gear(cx2, cy, R2, -ang * (r1 / r2), api.C.amber, 'ω₂', 10);
      // خط التلامس
      ctx.save();
      ctx.strokeStyle = 'rgba(239,100,114,.7)'; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(cx1 + R1, cy - Math.max(R1, R2) - 10); ctx.lineTo(cx1 + R1, cy + Math.max(R1, R2) + 10); ctx.stroke();
      ctx.restore();
      LAB.ctext(ctx, api.t('نقطة التلامس: نفس السرعة الخطية', 'contact point: same linear speed'),
        cx1 + R1, cy - Math.max(R1, R2) - 16, { align: 'center', color: api.C.red });

      mW1.set(w1.toFixed(2));
      mRatio.set((r1 / r2).toFixed(3));
      mW2.set(w2.toFixed(3));
    }

    // حركة مستمرة: الزاوية تزيد بمعدل الدخل — تُظهر النسبة عمليًا.
    api.anim(function (dt) { ang += dt * w1; draw(); });
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ω₂ = ω₁·(r₁/r₂)، ومع كل ترس إضافي تُضرب النسبة. قاعدة السلسلة تقول نفس الشيء للمشتقات: المعدلات تتضاعف عبر الحلقات.',
      '<b>Takeaway:</b> ω₂ = ω₁·(r₁/r₂), and each extra gear multiplies in its ratio. The chain rule says the same for derivatives: rates multiply along the links.'));
  }
});
