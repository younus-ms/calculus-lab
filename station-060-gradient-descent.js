// ==========================================================================
// المحطة ٦٠ — الانحدار التدريجي: نزول بخطوات عكس التدرّج
// f = x² + 2y²: الخطوة p ← p − η∇f. حجم الخطوة يحدد الاستقرار والسرعة.
// ==========================================================================
LAB.define({
  id: 'gradient-descent', num: 60, category: 'multivar', icon: LAB.ICON.surface,
  title: { ar: 'الانحدار التدريجي: نزول بخطوات', en: 'Gradient descent: walking downhill' },
  subtitle: { ar: 'التفاضل متعدد المتغيرات', en: 'Multivariable' },
  card: {
    ar: 'أشهر خوارزمية تحسين: خد خطوة صغيرة عكس التدرّج، وكرّر. الخطوة الكبيرة بتتذبذب، والصغيرة بتوصل ببطء — والرسم بيوريك الفرق.',
    en: 'The most used optimisation algorithm: step against the gradient, repeat. A large step oscillates, a small one crawls, and the drawing shows the difference.'
  },
  fact: {
    ar: 'الانحدار التدريجي: p_{k+1} = p_k − η·∇f(p_k). لـ f = x² + 2y² يكون ∇f = (2x, 4y)، والتحديث x ← x(1 − 2η)، y ← y(1 − 4η). التقارب مضمون عندما 0 < η < 2/λ حيث λ أكبر قيمة ذاتية لمصفوفة المشتقات الثانية (هنا 4)، أي η < 0.5. عند η قريب من 0.5 يحدث تذبذب، وفوقه يتباعد. هذه هي الفكرة نفسها في تدريب الشبكات العصبية، لكن بملايين الأبعاد ودوال غير محدبة.',
    en: 'Gradient descent is p_{k+1} = p_k − η·∇f(p_k). For f = x² + 2y² the gradient is (2x, 4y) and the update is x ← x(1 − 2η), y ← y(1 − 4η). Convergence holds for 0 < η < 2/λ, where λ is the largest eigenvalue of the Hessian (here 4), so η < 0.5. Near 0.5 the path oscillates and above it diverges. The same idea trains neural networks, with millions of dimensions and non-convex functions.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> η = 0.1: نزول ناعم. η = 0.45: تذبذب واضح. η = 0.55: الخوارزمية بتتباعد — الرسم بيطير.',
    en: '<b>Try this:</b> η = 0.1 descends smoothly, η = 0.45 oscillates, and η = 0.55 diverges: the path flies away.'
  },
  source: { label: 'Gradient descent', url: 'https://en.wikipedia.org/wiki/Gradient_descent' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var eta = 0.1;
    var p = { x: -1.9, y: 1.5 }, path = [{ x: -1.9, y: 1.5 }], steps = 0;
    var running = true;
    function f(v, w) { return v * v + 2 * w * w; }
    function grad(v, w) { return [2 * v, 4 * w]; }

    var mF = api.metric({ label: { ar: 'قيمة f', en: 'value f' } });
    var mG = api.metric({ label: { ar: 'طول التدرّج', en: 'gradient length' } });
    var mS = api.metric({ label: { ar: 'عدد الخطوات', en: 'steps' } });
    var mE = api.metric({ label: { ar: 'حجم الخطوة η', en: 'step size η' } });

    api.ui.slider(api.panel, {
      label: { ar: 'حجم الخطوة η', en: 'step size η' },
      min: 0.02, max: 0.6, step: 0.01, value: eta,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { eta = v; draw(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'إعادة من البداية', en: 'Reset' },
      onclick: function () { p = { x: -1.9, y: 1.5 }; path = [{ x: p.x, y: p.y }]; steps = 0; draw(); }
    });
    api.ui.toggle(api.panel, {
      label: { ar: 'الحركة', en: 'Motion' },
      value: true,
      onLabel: { ar: 'شغّال', en: 'running' },
      offLabel: { ar: 'متوقف', en: 'paused' },
      onchange: function (v) { running = v; }
    });

    function stepOnce() {
      var g = grad(p.x, p.y);
      p = { x: p.x - eta * g[0], y: p.y - eta * g[1] };
      steps++;
      if (Math.abs(p.x) < 6 && Math.abs(p.y) < 6) path.push({ x: p.x, y: p.y });
      if (path.length > 260) path.shift();
    }

    function draw() {
      var P = api.plot({ xlo: -2.6, xhi: 2.6, ylo: -2.6, yhi: 2.6, pad: { l: 40, r: 16, t: 18, b: 30 } });
      var ctx = P.ctx;
      // خلفية كنتورية: دوائر بيضاوية بقيم مختارة.
      [0.3, 0.8, 1.5, 2.5, 4, 6].forEach(function (lv) {
        var pts = [];
        for (var a = 0; a <= 360; a += 3) {
          var t = a * Math.PI / 180;
          var k = Math.cos(t) * Math.cos(t) + 2 * Math.sin(t) * Math.sin(t);
          var r = Math.sqrt(lv / k);
          if (r <= 2.6) pts.push([r * Math.cos(t), r * Math.sin(t)]);
        }
        if (pts.length < 5) return;
        ctx.save(); ctx.beginPath();
        pts.forEach(function (q, i) { if (i === 0) ctx.moveTo(P.X(q[0]), P.Y(q[1])); else ctx.lineTo(P.X(q[0]), P.Y(q[1])); });
        ctx.closePath(); ctx.strokeStyle = 'rgba(147,166,192,.25)'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      });
      P.frame({ xlab: 'x', ylab: 'y' });
      // المسار
      if (path.length > 1) {
        ctx.save(); ctx.beginPath(); ctx.strokeStyle = 'rgba(247,178,63,.85)'; ctx.lineWidth = 1.6;
        path.forEach(function (q, i) { if (i === 0) ctx.moveTo(P.X(q.x), P.Y(q.y)); else ctx.lineTo(P.X(q.x), P.Y(q.y)); });
        ctx.stroke(); ctx.restore();
      }
      path.slice(-12).forEach(function (q, i) {
        P.dot(q.x, q.y, { color: 'rgba(247,178,63,' + (0.25 + i / 24) + ')', r: 2.2 });
      });
      P.dot(p.x, p.y, { color: api.C.red, r: 5, halo: 'rgba(239,100,114,.2)' });
      P.dot(0, 0, { color: api.C.green, r: 4 });
      var g = grad(p.x, p.y);
      P.arrow(p.x, p.y, p.x - g[0] * 0.12, p.y - g[1] * 0.12, { color: api.C.teal, width: 1.6 });
      P.text(api.t('النزول عكس التدرّج', 'descending against the gradient'), P.gx0 + 8, P.gy1 + 14, { color: api.C.teal });

      mF.set(f(p.x, p.y).toFixed(4));
      mG.set(Math.hypot(g[0], g[1]).toFixed(4));
      mS.set(String(steps));
      mE.set(eta.toFixed(2));
    }

    // خطوة كل 0.08 ثانية حتى تبقى الحركة مقروءة.
    var acc = 0;
    api.anim(function (dt) {
      if (running) {
        acc += dt;
        if (acc > 0.08) { acc = 0; stepOnce(); }
      }
      draw();
    });
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الانحدار التدريجي يمشي عكس التدرّج بخطوة η. صغيرة جدًا تبطئ، وكبيرة جدًا تتذبذب ثم تتباعد — والتقارب مضمون تحت 2/λ.',
      '<b>Takeaway:</b> Gradient descent walks against the gradient with step η. Too small crawls, too large oscillates then diverges; convergence is guaranteed below 2/λ.'));
  }
});
