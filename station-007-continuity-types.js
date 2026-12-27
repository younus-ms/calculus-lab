// ==========================================================================
// المحطة ٧ — أنواع عدم الاتصال الثلاثة
// قابلة للإزالة (ثقب)، قفزة، ولانهائية: كل نوع يُرسم من دالته الخاصة.
// ==========================================================================
LAB.define({
  id: 'continuity-types', num: 7, category: 'limits', icon: LAB.ICON.curve,
  title: { ar: 'أنواع عدم الاتصال الثلاثة', en: 'Three ways to break continuity' },
  subtitle: { ar: 'الاتصال', en: 'Continuity' },
  card: {
    ar: 'نقطة الانقطاع مش نوع واحد: ممكن تكون ثقب صغير يتسدّ، أو قفزة لا تُسدّ، أو المنحنى يهرب إلى ما لا نهاية.',
    en: 'A break in a curve is not one thing: it can be a hole that could be filled, a jump that cannot, or the curve escaping to infinity.'
  },
  fact: {
    ar: 'الدالة متصلة عند a إذا كان lim x→a f(x) = f(a)، أي أن النهاية موجودة وتساوي القيمة. الانقطاع القابل للإزالة: النهاية موجودة لكن f(a) غير معرّفة أو مختلفة، فيكفي تعريف قيمة واحدة لإصلاحه مثل (x²−4)/(x−2) عند 2. انقطاع القفزة: النهايتان من الجهتين موجودتان ومختلفتان، ولا يمكن إصلاحه بقيمة واحدة. الانقطاع اللانهائي: f تكبر بلا حد قرب النقطة، مثل 1/(x−1)² عند 1.',
    en: 'f is continuous at a when lim x→a f(x) = f(a): the limit exists and equals the value. A removable break has a limit but no matching value, so one definition repairs it, as with (x²−4)/(x−2) at 2. A jump has both one-sided limits but they differ, and no single value repairs it. An infinite break has f growing without bound near the point, as with 1/(x−1)² at 1.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> بدّل بين الأنواع الثلاثة وحرّك x ناحية النقطة. في الأول النهايتان متساويتان، في الثاني مختلفتان، في الثالث لا وجود لنهاية.',
    en: '<b>Try this:</b> switch between the three types and move x toward the point. In the first both one-sided limits agree, in the second they differ, in the third there is no finite limit at all.'
  },
  source: { label: 'Classification of discontinuities', url: 'https://en.wikipedia.org/wiki/Classification_of_discontinuities' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52, onDraw: function () { draw(); } });
    var kind = 'removable';
    var x = 1.4;

    // كل نوع: الدالة، نقطة الفحص، والنهايتان من الجهتين.
    var KINDS = {
      removable: {
        f: function (v) { return (v * v - 4) / (v - 2); },
        a: 2, lo: 1.2, hi: 2.8, ylo: 2, yhi: 6, name: '(x²−4)/(x−2)'
      },
      jump: {
        f: function (v) { return v < 1 ? v : v + 0.8; },
        a: 1, lo: 0.2, hi: 1.8, ylo: 0, yhi: 2.6, name: 'x لـ x<1، x+0.8 لـ x≥1'
      },
      infinite: {
        f: function (v) { return 1 / ((v - 1) * (v - 1)); },
        a: 1, lo: 0, hi: 2, ylo: 0, yhi: 8, name: '1/(x−1)²'
      }
    };

    var mK = api.metric({ label: { ar: 'النوع', en: 'type' } });
    var mL = api.metric({ label: { ar: 'النهاية من اليسار', en: 'left limit' } });
    var mR = api.metric({ label: { ar: 'النهاية من اليمين', en: 'right limit' } });
    var mV = api.metric({ label: { ar: 'f عند النقطة', en: 'f at the point' } });

    api.ui.segmented(api.panel, {
      label: { ar: 'نوع الانقطاع', en: 'Break type' },
      value: 'removable',
      options: [
        { value: 'removable', label: { ar: 'قابل للإزالة', en: 'removable' } },
        { value: 'jump', label: { ar: 'قفزة', en: 'jump' } },
        { value: 'infinite', label: { ar: 'لانهائي', en: 'infinite' } }
      ],
      onchange: function (v) { kind = v; x = KINDS[v].lo + (KINDS[v].hi - KINDS[v].lo) * 0.7; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: 0, max: 1, step: 0.002, value: 0.7,
      format: function (v) { return v.toFixed(3); },
      oninput: function (v) { x = v; draw(); }
    });

    function draw() {
      var K = KINDS[kind];
      // نطاق الشريط: 0..1 يُترجم إلى مجال الدالة نفسها (مشترك بين الأنواع).
      var xx = K.lo + (K.hi - K.lo) * x;
      var P = api.plot({ xlo: K.lo, xhi: K.hi, ylo: K.ylo, yhi: K.yhi, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'x', ylab: 'f(x)' });
      // الدالة تُرسم على قطع لتفادي الخطوط الوهمية عند الانقطاع.
      if (kind === 'jump') {
        P.curve(K.f, { from: K.lo, to: K.a - 1e-6, color: api.C.teal, width: 2.4 });
        P.curve(K.f, { from: K.a, to: K.hi, color: api.C.violet, width: 2.4 });
      } else if (kind === 'infinite') {
        P.curve(K.f, { from: K.lo, to: K.a - 0.02, color: api.C.teal, width: 2.4 });
        P.curve(K.f, { from: K.a + 0.02, to: K.hi, color: api.C.teal, width: 2.4 });
      } else {
        P.curve(K.f, { color: api.C.teal, width: 2.4 });
      }
      P.vline(K.a, { color: 'rgba(239,100,114,.4)', dash: [4, 4] });

      // علامات النقطة: دائرة مفتوحة إن لم تكن القيمة موجودة.
      if (kind === 'removable') {
        P.ctx.save();
        P.ctx.fillStyle = '#050a14';
        P.ctx.beginPath(); P.ctx.arc(P.X(K.a), P.Y(4), 5, 0, Math.PI * 2); P.ctx.fill();
        P.ctx.strokeStyle = api.C.red; P.ctx.lineWidth = 2;
        P.ctx.beginPath(); P.ctx.arc(P.X(K.a), P.Y(4), 5, 0, Math.PI * 2); P.ctx.stroke();
        P.ctx.restore();
        P.text(api.t('ثقب عند (2, 4)', 'hole at (2, 4)'), P.X(K.a) + 9, P.Y(4) - 10, { color: api.C.red });
      } else if (kind === 'jump') {
        P.ctx.save();
        P.ctx.fillStyle = '#050a14';
        P.ctx.beginPath(); P.ctx.arc(P.X(K.a), P.Y(1), 4.6, 0, Math.PI * 2); P.ctx.fill();
        P.ctx.strokeStyle = api.C.teal; P.ctx.lineWidth = 1.8;
        P.ctx.beginPath(); P.ctx.arc(P.X(K.a), P.Y(1), 4.6, 0, Math.PI * 2); P.ctx.stroke();
        P.ctx.restore();
        P.dot(K.a, 1.8, { color: api.C.violet, r: 4.4 });
        P.text(api.t('قفزة 0.8', 'jump of 0.8'), P.X(K.a) + 9, P.Y(1.4), { color: api.C.red });
      } else {
        P.text(api.t('المنحنى يهرب إلى +∞', 'the curve escapes to +∞'), P.X(K.a) + 9, P.gy1 + 14, { color: api.C.red });
      }

      var yv = K.f(xx);
      if (isFinite(yv) && yv <= K.yhi) {
        P.dot(xx, yv, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
        P.vline(xx, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      }

      // النهايتان: تُحسب من جهتي النقطة بقيمة صغيرة جدًا بدل الاشتقاق الرمزي.
      var hstep = (K.hi - K.lo) * 1e-6;
      var lm = K.f(K.a - hstep), lp = K.f(K.a + hstep);
      var at = K.f(K.a);
      mK.set(kind === 'removable' ? api.t('قابل للإزالة', 'removable')
        : kind === 'jump' ? api.t('قفزة', 'jump') : api.t('لانهائي', 'infinite'));
      mL.set(isFinite(lm) ? lm.toFixed(3) : '∞');
      mR.set(isFinite(lp) ? lp.toFixed(3) : '∞');
      mV.set(isFinite(at) ? at.toFixed(3) : '—');
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الاتصال = النهاية موجودة وتساوي القيمة. الثقب والقفزة واللانهاية أنواع مختلفة من الفشل، وكل نوع له إصلاح مختلف أو لا إصلاح.',
      '<b>Takeaway:</b> Continuity means the limit exists and equals the value. A hole, a jump and an escape are different failures, each with its own repair, or none.'));
  }
});
