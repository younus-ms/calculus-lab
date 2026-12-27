// ==========================================================================
// المحطة ٥٧ — المشتقات المختلطة: الترتيب لا يهم
// f = x³y² − 2xy³: نشتق في x ثم y، وفي y ثم x، والنتيجة واحدة (نظرية شفارتز).
// ==========================================================================
LAB.define({
  id: 'mixed-partials', num: 57, category: 'multivar', icon: LAB.ICON.surface,
  title: { ar: 'المشتقات المختلطة: الترتيب لا يهم', en: 'Mixed partials: order does not matter' },
  subtitle: { ar: 'التفاضل متعدد المتغيرات', en: 'Multivariable' },
  card: {
    ar: 'لو اشتققت في x الأول ثم في y، أو العكس، بتوصل لنفس النتيجة — بشرط أن تكون المشتقتان متصلتين. الرسم بيحسب الاتنين عدديًا ويقارن.',
    en: 'Differentiate in x then y, or y then x, and you land on the same value, provided both are continuous. The drawing computes both numerically and compares.'
  },
  fact: {
    ar: 'نظرية شفارتز (Clairaut): إذا كانت المشتقات الجزئية الثانية متصلة فإن f_xy = f_yx. هنا f = x³y² − 2xy³، فـ f_x = 3x²y² − 2y³ و f_y = 2x³y − 6xy²، والاثنان يعطيان 6x²y − 6y². القيم على الشاشة تُحسب بفروق عددية، والفرق بينهما في حدود دقة الحساب (10⁻⁹) لا الصفر التام — وهذا متوقع في الحساب العددي. النظرية تفشل عند عدم الاتصال، وهذه حالات نادرة تُبنى خصيصًا.',
    en: 'Schwarz (Clairaut) theorem: if the second partials are continuous then f_xy = f_yx. Here f = x³y² − 2xy³, so f_x = 3x²y² − 2y³ and f_y = 2x³y − 6xy², and both mixed partials equal 6x²y − 6y². The values on screen are computed with finite differences, so their difference sits at round-off level (10⁻⁹) rather than exact zero, as expected numerically. The theorem fails when continuity fails, a case that has to be built deliberately.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك x و y: القيمتان بتتغيّرا مع بعض وبتفضلوا متساويين. عند (1, 1): 6·1·1 − 6·1 = 0.',
    en: '<b>Try this:</b> move x and y: both values change together and stay equal. At (1, 1) the value is 6·1·1 − 6·1 = 0.'
  },
  source: { label: 'Symmetry of second derivatives', url: 'https://en.wikipedia.org/wiki/Symmetry_of_second_derivatives' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var x = 1.2, y = 0.8;
    function f(v, w) { return v * v * v * w * w - 2 * v * w * w * w; }
    function fx(v, w) { return 3 * v * v * w * w - 2 * w * w * w; }
    function fy(v, w) { return 2 * v * v * v * w - 6 * v * w * w; }
    var h = 1e-5;
    // المشتقة المختلطة عدديًا في الترتيبين.
    function fxy(v, w) { return (fx(v, w + h) - fx(v, w - h)) / (2 * h); }
    function fyx(v, w) { return (fy(v + h, w) - fy(v - h, w)) / (2 * h); }
    // القيمة التحليلية للمقارنة.
    function exact(v, w) { return 6 * v * v * w - 6 * w * w; }

    var mA = api.metric({ label: { ar: 'f_xy (عدديًا)', en: 'f_xy (numeric)' } });
    var mB = api.metric({ label: { ar: 'f_yx (عدديًا)', en: 'f_yx (numeric)' } });
    var mC = api.metric({ label: { ar: 'القيمة التحليلية', en: 'exact value' } });
    var mD = api.metric({ label: { ar: 'الفرق', en: 'difference' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الإحداثي x', en: 'coordinate x' },
      min: -1.6, max: 1.6, step: 0.02, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الإحداثي y', en: 'coordinate y' },
      min: -1.6, max: 1.6, step: 0.02, value: y,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { y = v; draw(); }
    });

    function draw() {
      var W = st.w, H = st.h;
      var ctx = st.ctx;
      ctx.clearRect(0, 0, W, H);
      var bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#050a14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      var a = fxy(x, y), b = fyx(x, y), ex = exact(x, y);
      var m = Math.max(Math.abs(a), Math.abs(b), Math.abs(ex), 1e-6);
      // شريطان أفقيان: كل مشتقة مختلطة بطول يتناسب مع قيمتها.
      var cx = W * 0.5, mid = H * 0.5, halfW = W * 0.36;
      function bar(yPos, val, color, label) {
        var len = (val / m) * halfW;
        ctx.save();
        ctx.fillStyle = color;
        ctx.fillRect(cx, yPos - 11, len, 22);
        ctx.strokeStyle = 'rgba(234,241,250,.35)'; ctx.lineWidth = 1;
        ctx.strokeRect(cx, yPos - 11, len, 22);
        ctx.restore();
        LAB.ctext(ctx, label, cx - 8, yPos + 4, { align: 'right', color: api.C.muted });
        LAB.ctext(ctx, val.toFixed(4), cx + len + 8, yPos + 4, { align: 'left', color: color, dir: 'ltr', font: '700 11px system-ui,sans-serif' });
      }
      // محور صفر
      ctx.save(); ctx.strokeStyle = 'rgba(140,175,215,.5)'; ctx.beginPath(); ctx.moveTo(cx, H * 0.18); ctx.lineTo(cx, H * 0.86); ctx.stroke(); ctx.restore();
      bar(mid - 46, a, api.C.teal, 'f_xy');
      bar(mid + 46, b, api.C.violet, 'f_yx');
      LAB.ctext(ctx, api.t('اشتق في x ثم y', 'differentiate x then y'), cx, mid - 76, { align: 'center', color: api.C.teal });
      LAB.ctext(ctx, api.t('اشتق في y ثم x', 'differentiate y then x'), cx, mid + 84, { align: 'center', color: api.C.violet });
      LAB.ctext(ctx, api.t('الترتيب لا يغيّر النتيجة', 'the order does not change the result'), W * 0.5, H * 0.94, { align: 'center', color: api.C.green });

      mA.set(a.toFixed(5));
      mB.set(b.toFixed(5));
      mC.set(ex.toFixed(5));
      mD.set(Math.abs(a - b).toExponential(1));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> f_xy = f_yx ما دامت المشتقتان متصلتين. الفرق المعروض على الشاشة خطأ تقريب عددي، لا اختلافًا رياضيًا.',
      '<b>Takeaway:</b> f_xy = f_yx as long as both are continuous. The gap on screen is numerical round-off, not a mathematical difference.'));
  }
});
