// ==========================================================================
// المحطة ٩ — خارج الفرق: القاطع يصبح مماسًا
// نحرّك h من 1 إلى 0.001 ونقارن ميل القاطع بالمشتقة الحقيقية.
// ==========================================================================
LAB.define({
  id: 'difference-quotient', num: 9, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'خارج الفرق: القاطع يصبح مماسًا', en: 'The difference quotient becomes the tangent' },
  subtitle: { ar: 'تعريف المشتقة', en: 'Definition of the derivative' },
  card: {
    ar: 'المشتقة مش عملية سحرية: هي ميل القاطع بين نقطتين، ولما المسافة h تقرب من الصفر يبقى ميل المماس.',
    en: 'A derivative is no magic: it is the slope between two points, and as the gap h shrinks to zero that slope becomes the tangent slope.'
  },
  fact: {
    ar: 'التعريف: f′(x) = lim h→0 [f(x+h) − f(x)] / h. لـ x² عند x = 3: الخارج = (2·3·h + h²)/h = 6 + h، فالنهاية 6. الخطأ يتناسب مع h، فكل تصغير لعشرة أضعاف يقسم الخطأ على عشرة، وهذا ما تراه في الجدول على الرسم. من هنا تأتي كل قواعد الاشتقاق: القوة، الضرب، القسمة، والسلسلة — كلها نتائج لهذا الخارج.',
    en: 'The definition: f′(x) = lim h→0 [f(x+h) − f(x)] / h. For x² at x = 3 the quotient is (2·3·h + h²)/h = 6 + h, so the limit is 6. The error is proportional to h, so shrinking h tenfold divides the error by ten, which is exactly what the table on the drawing shows. Every differentiation rule follows from this quotient.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> على x² عند x = 3: h = 0.1 يعطي 6.1، و h = 0.001 يعطي 6.001. الخطأ هو h نفسه.',
    en: '<b>Try this:</b> on x² at x = 3: h = 0.1 gives 6.1 and h = 0.001 gives 6.001. The error is h itself.'
  },
  source: { label: 'Derivative — difference quotient', url: 'https://en.wikipedia.org/wiki/Derivative' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52, onDraw: function () { draw(); } });
    var which = 'sq', x = 1.6, k = 0.7;      // k هو أسّ h: h = 10^−k
    var FNS = {
      sq: { f: function (v) { return v * v; }, d: function (v) { return 2 * v; }, lo: -3, hi: 3, name: 'x²' },
      sin: { f: Math.sin, d: Math.cos, lo: -3.2, hi: 3.2, name: 'sin x' },
      exp: { f: Math.exp, d: Math.exp, lo: -2, hi: 2, name: 'eˣ' }
    };
    function hVal() { return Math.pow(10, -k); }

    var mH = api.metric({ label: { ar: 'الفجوة h', en: 'gap h' } });
    var mS = api.metric({ label: { ar: 'ميل القاطع', en: 'secant slope' } });
    var mD = api.metric({ label: { ar: 'المشتقة f′(x)', en: 'true slope f′(x)' } });
    var mE = api.metric({ label: { ar: 'الخطأ', en: 'error' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'الدالة', en: 'Function' },
      value: 'sq',
      options: [
        { value: 'sq', label: { ar: 'x²', en: 'x²' } },
        { value: 'sin', label: { ar: 'sin x', en: 'sin x' } },
        { value: 'exp', label: { ar: 'eˣ', en: 'eˣ' } }
      ],
      onchange: function (v) { which = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: -3, max: 3, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });
    // شريط h لوغاريتمي: 1 عند اليسار و0.001 عند اليمين.
    api.ui.slider(api.panel, {
      label: { ar: 'الفجوة h (لوغاريتمي)', en: 'Gap h (log scale)' },
      min: 0, max: 3, step: 0.01, value: k,
      format: function (v) { return Math.pow(10, -v).toPrecision(3); },
      oninput: function (v) { k = v; draw(); }
    });

    function draw() {
      var fn = FNS[which];
      var h = hVal();
      var xc = Math.max(fn.lo, Math.min(fn.hi - h, x));
      var yc = fn.f(xc), x2 = xc + h, y2 = fn.f(x2);
      var sec = (y2 - yc) / h, tru = fn.d(xc);
      var P = api.plot({ xlo: fn.lo, xhi: fn.hi, ylo: null, yhi: null, pad: { l: 44, r: 16, t: 18, b: 30 } });
      // نطاق رأسي يُحسب من الدالة نفسها (لا قيم محفوظة).
      var ymin = Infinity, ymax = -Infinity;
      for (var i = 0; i <= 200; i++) {
        var v = fn.lo + (fn.hi - fn.lo) * i / 200, yv = fn.f(v);
        if (yv < ymin) ymin = yv; if (yv > ymax) ymax = yv;
      }
      var pad2 = (ymax - ymin) * 0.15 || 1;
      P = api.plot({ xlo: fn.lo, xhi: fn.hi, ylo: ymin - pad2, yhi: ymax + pad2, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      P.curve(fn.f, { color: api.C.teal, width: 2.3 });
      // المماس الحقيقي (ميل المشتقة) والقاطع (ميل خارج الفرق).
      var tan = function (v) { return yc + tru * (v - xc); };
      var secL = function (v) { return yc + sec * (v - xc); };
      P.curve(tan, { color: 'rgba(247,178,63,.95)', width: 1.7 });
      P.curve(secL, { color: 'rgba(239,100,114,.9)', width: 1.5, dash: [5, 4] });
      P.dot(xc, yc, { color: api.C.teal, r: 4.6 });
      P.dot(x2, y2, { color: api.C.red, r: 4.2 });
      P.line(x2, yc, x2, y2, { color: 'rgba(239,100,114,.5)', width: 1 });
      P.text('h', (P.X(x2) + P.X(xc)) / 2, P.Y(yc) + 13, { align: 'center', color: api.C.red });
      P.legend([
        { c: api.C.amber, t: api.t('مماس: ميل ', 'tangent: slope ') + api.n(tru.toFixed(3)) },
        { c: api.C.red, t: api.t('قاطع: ميل ', 'secant: slope ') + api.n(sec.toFixed(3)) }
      ]);

      // جدول: ثلاث قيم لـ h وميل القاطع عندها — دليل التقارب.
      var hs = [0.1, 0.01, 0.001];
      var bw = 158, bh = 62, bx = P.gx1 - bw - 10, by = P.gy1 + 8;
      P.box(bx, by, bw, bh);
      P.text(api.t('h', 'h'), bx + 8, by + 14, { color: api.C.faint, font: '600 9.5px system-ui,sans-serif' });
      P.text(api.t('ميل القاطع', 'secant slope'), bx + 56, by + 14, { color: api.C.faint, font: '600 9.5px system-ui,sans-serif' });
      for (var j = 0; j < hs.length; j++) {
        var q = (fn.f(xc + hs[j]) - yc) / hs[j];
        P.text(api.n(hs[j].toFixed(3)), bx + 8, by + 28 + j * 12, { color: api.C.muted, font: '600 9.5px system-ui,sans-serif' });
        P.text(api.n(q.toFixed(5)), bx + 56, by + 28 + j * 12, { color: api.C.muted, font: '600 9.5px system-ui,sans-serif' });
      }

      mH.set(h.toPrecision(3));
      mS.set(sec.toFixed(6));
      mD.set(tru.toFixed(6));
      mE.set(Math.abs(sec - tru).toExponential(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المشتقة هي نهاية ميل القاطع. صغّر h والميلين يتلاقوا؛ الخطأ المتبقي هو نفسه من رتبة h.',
      '<b>Takeaway:</b> The derivative is the limit of the secant slope. Shrink h and the two slopes meet; what remains of the error is of order h.'));
  }
});
