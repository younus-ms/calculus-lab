// ==========================================================================
// المحطة ٩٥ — معادلة خطية من الرتبة الأولى: y′ = q − p·y
// الحل: y = q/p + (y₀ − q/p)·e^(−p t)، والتوازن عند y = q/p.
// ==========================================================================
LAB.define({
  id: 'linear-ode', num: 95, category: 'series', icon: LAB.ICON.curve,
  title: { ar: 'معادلة من الرتبة الأولى: عامل التكامل', en: 'A first-order linear ODE: the integrating factor' },
  subtitle: { ar: 'المعادلات التفاضلية', en: 'Differential equations' },
  card: {
    ar: 'لما المشتقة تتناسب مع الفرق بين القيمة والتوازن، الحل بيزحف للتوازن بأسّية. الميل بيقل كل ما تقرب.',
    en: 'When the rate is proportional to the gap from equilibrium, the solution slides toward it exponentially. The slope shrinks as you approach.'
  },
  fact: {
    ar: 'المعادلة y′ + p·y = q مع p و q ثابتين تُحل بعامل التكامل e^(p t): بضرب الطرفين فيه يصبح الطرف الأيسر (y·e^(p t))′، وبالتكامل نحصل على y = q/p + (y₀ − q/p)e^(−p t). الرقم q/p هو التوازن: عنده y′ = 0 فلا حركة. أي حل يبدأ فوقه ينزل نحوه، وأي حل يبدأ تحته يصعد إليه، وكلها تلتقي عنده عندما t ← ∞. معدل الاقتراب يحدده p وحده: كل فترة 1/p تقلّ المسافة إلى التوازن بمعامل e. لاحظ أن هذا هو نفس قانون التبريد، لكن مكتوبًا كمعادلة تفاضلية قبل حلها.',
    en: 'The equation y′ + p·y = q with constant p and q is solved by the integrating factor e^(p t): multiplying through turns the left side into (y·e^(p t))′, and integrating gives y = q/p + (y₀ − q/p)e^(−p t). The number q/p is the equilibrium: there y′ = 0 and nothing moves. Any solution starting above it falls toward it, any solution below rises, and all meet there as t → ∞. The rate of approach is set by p alone: every interval of length 1/p shrinks the distance to equilibrium by a factor of e. This is the cooling law again, written as a differential equation before solving it.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر p: الاقتراب أسرع لكن التوازن ثابت. كبّر q: التوازن نفسه بيطلع.',
    en: '<b>Try this:</b> raise p and the approach speeds up while the equilibrium stays put. Raise q and the equilibrium itself rises.'
  },
  source: { label: 'Linear differential equation', url: 'https://en.wikipedia.org/wiki/Linear_differential_equation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var p = 0.8, q = 2.4, y0 = 5.2, tt = 1.6;
    function sol(t) { return q / p + (y0 - q / p) * Math.exp(-p * t); }

    var mEq = api.metric({ label: { ar: 'التوازن q/p', en: 'the equilibrium q/p' } });
    var mY = api.metric({ label: { ar: 'y عند t', en: 'y at time t' } });
    var mS = api.metric({ label: { ar: 'الميل y′', en: 'the slope y′' } });
    var mT = api.metric({ label: { ar: 'زمن الوصول 1/p', en: 'time constant 1/p' } });

    api.ui.slider(api.panel, {
      label: { ar: 'معدل الاقتراب p', en: 'approach rate p' },
      min: 0.2, max: 2, step: 0.05, value: p,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { p = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'المصدر q', en: 'the source q' },
      min: 0, max: 5, step: 0.1, value: q,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { q = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'القيمة الابتدائية y₀', en: 'initial value y₀' },
      min: 0, max: 6, step: 0.1, value: y0,
      format: function (v) { return v.toFixed(1); },
      oninput: function (v) { y0 = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الزمن t', en: 'time t' },
      min: 0, max: 6, step: 0.05, value: tt,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { tt = v; draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: 0, xhi: 6, ylo: 0, yhi: 6.6, pad: { l: 42, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 't', ylab: 'y' });
      // حقل الاتجاهات: مقطع صغير ميله y′ = q − p·y في كل نقطة
      for (var gx = 0.3; gx <= 6; gx += 0.55) {
        for (var gy = 0.3; gy <= 6.4; gy += 0.55) {
          var m = q - p * gy, dx = 0.2, dy = m * 0.2;
          P.line(gx - dx, gy - dy, gx + dx, gy + dy, { color: 'rgba(120,160,200,.32)', width: 1.2 });
        }
      }
      var eq = q / p;
      if (eq <= 6.6) {
        P.hline(eq, { color: api.C.violet, dash: [6, 4], width: 1.6 });
        P.text('y = ' + eq.toFixed(2), P.gx0 + 8, P.Y(eq) - 6, { align: 'left', dir: 'ltr', color: api.C.violet });
      }
      P.curve(sol, { from: 0, to: 6, color: api.C.teal, width: 2.4, samples: 260 });
      P.vline(tt, { color: 'rgba(147,166,192,.35)', dash: [3, 3] });
      P.dot(tt, sol(tt), { color: api.C.teal, r: 4.5 });
      P.legend([
        { c: api.C.teal, t: api.t('الحل', 'the solution') },
        { c: 'rgba(120,160,200,.6)', t: api.t('حقل الاتجاهات', 'slope field') },
        { c: api.C.violet, t: api.t('التوازن', 'equilibrium'), v: eq.toFixed(2) }
      ], { pos: 'tr' });

      mEq.set(eq.toFixed(3));
      mY.set(sol(tt).toFixed(3));
      mS.set((q - p * sol(tt)).toFixed(3));
      mT.set((1 / p).toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الحل = التوازن + الباقي المتحلل بأسّية. عامل التكامل بيحوّل المعادلة لمشتقة حاصل ضرب.',
      '<b>Takeaway:</b> Solution = equilibrium + a remainder decaying exponentially. The integrating factor turns the equation into the derivative of a product.'));
  }
});
