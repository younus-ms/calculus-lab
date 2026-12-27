// ==========================================================================
// المحطة ٨ — نظرية القيمة الوسيطة (IVT)
// الدالة المستمرة على [0,2] تأخذ كل قيمة بين طرفيها؛ ومع القفزة تسقط النظرية.
// ==========================================================================
LAB.define({
  id: 'ivt', num: 8, category: 'limits', icon: LAB.ICON.curve,
  title: { ar: 'القيمة الوسيطة: لا بد من العبور', en: 'The intermediate value: it must cross' },
  subtitle: { ar: 'الاتصال', en: 'Continuity' },
  card: {
    ar: 'لو بدأت فوق مستوى ووقفت تحته بدون ما تنزل، لازم تكون عديت المستوى في لحظة ما. الرسم بيوريك النقطة اللي بيحصل فيها العبور — أو بيختفي لما نكسر الاتصال.',
    en: 'If you start above a level and end below it, you crossed it at some moment. The drawing shows the crossing point, and shows it vanish once continuity is broken.'
  },
  fact: {
    ar: 'نظرية القيمة الوسيطة: إذا كانت f متصلة على [a, b] وكان c بين f(a) و f(b)، ف يوجد x₀ في [a, b] بحيث f(x₀) = c. الإثبات هو الانقسام المتكرر (bisection): نقسم المجال ونحتفظ بالنصف الذي تتغيّر عنده الإشارة. النظرية لا تقول إن x₀ وحيد، ولا تعطي صيغة له — مجرد وجود. وبدون الاتصال تسقط: هنا النسخة المكسورة تقفز فوق المستوى ولا تعبره أبدًا.',
    en: 'The intermediate value theorem: if f is continuous on [a, b] and c lies between f(a) and f(b), then some x₀ in [a, b] has f(x₀) = c. The proof is repeated bisection: halve the interval and keep the half where the sign changes. The theorem does not claim x₀ is unique and gives no formula for it, only existence. Without continuity it fails: the broken version here jumps over the level and never crosses it.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك c بين 1 و5 وشوف نقطة العبور بتتحرك. بعدين بدّل إلى النسخة المكسورة وضع c = 1.5: مفيش عبور.',
    en: '<b>Try this:</b> sweep c between 1 and 5 and watch the crossing move. Then switch to the broken version and set c = 1.5: there is no crossing.'
  },
  source: { label: 'Intermediate value theorem', url: 'https://en.wikipedia.org/wiki/Intermediate_value_theorem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52, onDraw: function () { draw(); } });
    var broken = false;
    var c = 3;
    var A = 0, B = 2;
    function base(v) { return v * v * v - 2 * v + 1; }          // f(0)=1، f(2)=5
    function f(v) { return broken && v >= 1 ? base(v) + 2.5 : base(v); }

    var mC = api.metric({ label: { ar: 'المستوى c', en: 'level c' } });
    var mX = api.metric({ label: { ar: 'نقطة العبور x₀', en: 'crossing x₀' } });
    var mV = api.metric({ label: { ar: 'f(x₀) − c', en: 'f(x₀) − c' } });

    api.ui.toggle(api.panel, {
      label: { ar: 'الاتصال', en: 'Continuity' },
      value: false,
      onLabel: { ar: 'مكسور (قفزة)', en: 'broken (jump)' },
      offLabel: { ar: 'مستمر', en: 'continuous' },
      onchange: function (v) { broken = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'المستوى c', en: 'Level c' },
      min: 0.4, max: 5.6, step: 0.01, value: c,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { c = v; draw(); }
    });

    // الانقسام المتكرر: يبحث عن جذر f(x) − c في [a, b] بشرط تغيّر الإشارة.
    function bisect(a, b) {
      var fa = f(a) - c, fb = f(b) - c;
      if (fa === 0) return a;
      if (fb === 0) return b;
      if (fa * fb > 0) return null;
      for (var i = 0; i < 60; i++) {
        var m = (a + b) / 2, fm = f(m) - c;
        if (fa * fm <= 0) { b = m; fb = fm; } else { a = m; fa = fm; }
      }
      return (a + b) / 2;
    }
    // نبحث في الفرعين حول القفزة عند 1 إن كانت الدالة مكسورة.
    function crossing() {
      var r = bisect(A, broken ? 1 - 1e-9 : B);
      if (r == null && broken) r = bisect(1, B);
      return r;
    }

    function draw() {
      var P = api.plot({ xlo: -0.1, xhi: 2.1, ylo: 0, yhi: 8, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      // خط المستوى c: هو «الحائط» الذي يجب أن يُعبر.
      P.hline(c, { color: api.C.red, dash: [5, 4], width: 1.5 });
      P.text('c = ' + api.n(c.toFixed(2)), P.gx1 - 4, P.Y(c) - 6, { align: 'right', color: api.C.red });
      if (broken) {
        P.curve(f, { from: A, to: 1 - 1e-6, color: api.C.teal, width: 2.5 });
        P.curve(f, { from: 1, to: B, color: api.C.violet, width: 2.5 });
        P.vline(1, { color: 'rgba(239,100,114,.35)', dash: [4, 4] });
        P.text(api.t('قفزة عند 1', 'jump at 1'), P.X(1) + 6, P.gy1 + 14, { color: api.C.red });
      } else {
        P.curve(f, { from: A, to: B, color: api.C.teal, width: 2.5 });
      }
      // طرفا المجال: f(0) و f(2)
      P.dot(A, f(A), { color: api.C.muted, r: 3.4 });
      P.dot(B, f(B), { color: api.C.muted, r: 3.4 });
      P.label(api.n(f(A).toFixed(2)), A, f(A), { dx: 6, dy: -8, color: api.C.muted });
      P.label(api.n(f(B).toFixed(2)), B, f(B), { dx: -22, dy: -8, color: api.C.muted });

      var x0 = crossing();
      if (x0 != null) {
        P.vline(x0, { color: 'rgba(247,178,63,.45)', dash: [3, 3] });
        P.dot(x0, c, { color: api.C.amber, r: 5.4, halo: 'rgba(247,178,63,.2)' });
        P.text(api.t('عبور', 'crossing'), P.X(x0) + 8, P.Y(c) + 16, { color: api.C.amber });
        mX.set(x0.toFixed(5));
        mV.set((f(x0) - c).toExponential(1));
      } else {
        mX.set(api.t('لا يوجد', 'none'));
        mV.set('—');
        P.text(api.t('القفزة تعدّت المستوى: لا عبور', 'the jump skipped the level: no crossing'),
          P.gx0 + 8, P.gy0 - 10, { color: api.C.red });
      }
      mC.set(c.toFixed(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الاتصال يضمن أن المستوى الوسيط لا يمكن تجاوزه بلا عبور. اكسر الاتصال بقفزة، وتختفي النقطة — وتختفي معها النظرية.',
      '<b>Takeaway:</b> Continuity guarantees an intermediate level cannot be passed without a crossing. Break it with a jump and the point disappears, and the theorem with it.'));
  }
});
