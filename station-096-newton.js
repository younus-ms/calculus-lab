// ==========================================================================
// المحطة ٩٦ — طريقة نيوتن للجذور
// xₖ₊₁ = xₖ − f(xₖ)/f′(xₖ): مماس عند النقطة يقطع المحور، والقطع هو التقدير الجديد.
// ==========================================================================
LAB.define({
  id: 'newton', num: 96, category: 'apps', icon: LAB.ICON.tangent,
  title: { ar: 'طريقة نيوتن: المماس بيدوّر على الجذر', en: 'Newton’s method: the tangent hunts the root' },
  subtitle: { ar: 'تطبيقات التفاضل', en: 'Applications of the derivative' },
  card: {
    ar: 'ارسم مماسًا عند تقديرك، خد مكان ما يقطع المحور كتقدير جديد، وكرر. الأرقام الصح بتتضاعف كل خطوة.',
    en: 'Draw the tangent at your guess, take where it crosses the axis as the next guess, and repeat. Correct digits roughly double each step.'
  },
  fact: {
    ar: 'طريقة نيوتن تحل f(x) = 0 بالتكرار xₖ₊₁ = xₖ − f(xₖ)/f′(xₖ). الفكرة هندسية: مماس المنحنى عند xₖ يقطع المحور الأفقي في النقطة التي نأخذها كتقدير تالٍ. قرب الجذر يكون التقارب تربيعيًا: عدد الأرقام الصحيحة يتضاعف تقريبًا في كل خطوة. لكن الطريقة هشّة: إذا كان f′(xₖ) قريبًا من الصفر يهرب التقدير بعيدًا، وإذا كان الجذر متعددًا ينخفض التقارب إلى خطي. مثالنا f(x) = x³ − 2x − 5 له جذر واحد حقيقي عند x ≈ 2.09455148، والبداية من 3 توصل له في أربع خطوات.',
    en: 'Newton’s method solves f(x) = 0 by iterating xₖ₊₁ = xₖ − f(xₖ)/f′(xₖ). The idea is geometric: the tangent at xₖ meets the horizontal axis where we place the next guess. Near the root the convergence is quadratic, so the number of correct digits roughly doubles each step. The method is fragile though: if f′(xₖ) is near zero the guess flies away, and at a repeated root convergence drops to linear. Our example f(x) = x³ − 2x − 5 has one real root at x ≈ 2.09455148, and starting from 3 reaches it in four steps.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ابدأ من 0.9 (قريب من مكان f′ = 0) وشوف التقدير بيهرب. ابدأ من 3: أربع خطوات وتوصل.',
    en: '<b>Try this:</b> start at 0.9, near where f′ = 0, and watch the guess escape. Start at 3 and four steps land on it.'
  },
  source: { label: 'Newton’s method', url: 'https://en.wikipedia.org/wiki/Newton%27s_method' },

  init: function (api) {
    var st = api.stage({ ratio: 0.60, onDraw: function () { draw(); } });
    var x0 = 3, n = 3;
    function f(x) { return x * x * x - 2 * x - 5; }
    function df(x) { return 3 * x * x - 2; }
    var ROOT = 2.0945514815423265;

    // نولّد سلسلة التقديرات مرة واحدة لكل تغيير، مع حدّ أقصى حتى لا تخرج عن اللوحة.
    function iter(start, count) {
      var xs = [start], x = start;
      for (var i = 0; i < count; i++) {
        var d = df(x);
        if (Math.abs(d) < 1e-9) break;
        x = x - f(x) / d;
        if (!isFinite(x) || Math.abs(x) > 40) break;
        xs.push(x);
      }
      return xs;
    }

    var mX = api.metric({ label: { ar: 'التقدير xₙ', en: 'the estimate xₙ' } });
    var mF = api.metric({ label: { ar: 'f(xₙ)', en: 'f(xₙ)' } });
    var mE = api.metric({ label: { ar: 'الخطأ عن الجذر', en: 'error from the root' } });
    var mR = api.metric({ label: { ar: 'الجذر', en: 'the root' } });

    api.ui.slider(api.panel, {
      label: { ar: 'البداية x₀', en: 'start x₀' },
      min: -1.5, max: 3.5, step: 0.05, value: x0,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x0 = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الخطوات n', en: 'number of steps n' },
      min: 0, max: 6, step: 1, value: n,
      format: function (v) { return String(Math.round(v)); },
      oninput: function (v) { n = Math.round(v); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: -1.8, xhi: 3.8, ylo: -12, yhi: 18, pad: { l: 46, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'y' });
      P.curve(f, { from: -1.8, to: 3.8, color: api.C.teal, width: 2.4, samples: 320 });
      var xs = iter(x0, n);
      // مماس كل خطوة: من (xₖ, f(xₖ)) إلى القطع (xₖ₊₁, 0)
      for (var i = 0; i < xs.length; i++) {
        var xk = xs[i];
        P.vline(xk, { color: 'rgba(147,166,192,.28)', dash: [3, 3] });
        if (i + 1 < xs.length) {
          P.line(xk, f(xk), xs[i + 1], 0, { color: 'rgba(247,178,63,.75)', width: 1.4 });
        }
        P.dot(xk, 0, { color: api.C.amber, r: 3.2 });
        P.dot(xk, f(xk), { color: api.C.amber, r: 4 });
      }
      P.dot(ROOT, 0, { color: api.C.red, r: 5, halo: 'rgba(239,100,114,.18)' });
      P.legend([
        { c: api.C.teal, t: api.t('f(x)', 'f(x)') },
        { c: api.C.amber, t: api.t('المماسات', 'the tangents'), v: 'n = ' + n },
        { c: api.C.red, t: api.t('الجذر', 'the root'), v: ROOT.toFixed(6) }
      ], { pos: 'tr' });

      var last = xs[xs.length - 1];
      mX.set(last.toFixed(9));
      mF.set(f(last).toExponential(2));
      mE.set(Math.abs(last - ROOT).toExponential(2));
      mR.set(ROOT.toFixed(9));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل خطوة بتستبدل المنحنى بمماسه. قرب الجذر بتتضاعف الأرقام الصح، وقرب f′ = 0 بتفشل الطريقة.',
      '<b>Takeaway:</b> Each step replaces the curve with its tangent. Near the root the correct digits double; near f′ = 0 the method fails.'));
  }
});
