// ==========================================================================
// المحطة ١٦ — قاعدة الضرب هندسيًا: مستطيل بيتكبر
// ضلعا المستطيل دالتان في x: u(x) و v(x). زيادة x تُضيف شريطين، ومعدل الزيادة u′v + uv′.
// ==========================================================================
LAB.define({
  id: 'product-geometric', num: 16, category: 'derivative', icon: LAB.ICON.tangent,
  title: { ar: 'قاعدة الضرب هندسيًا: مستطيل بيتكبر', en: 'The product rule, drawn as a growing rectangle' },
  subtitle: { ar: 'قواعد الاشتقاق', en: 'Rules' },
  card: {
    ar: 'المساحة = u × v. لما x يزيد شويّة، المستطيل بيكبر من جهتين: شريط على اليمين وشريط فوق. مجموع الشريطين هو قاعدة الضرب.',
    en: 'Area = u × v. When x grows a little the rectangle grows on two sides: a strip on the right and a strip on top. Those two strips are the product rule.'
  },
  fact: {
    ar: 'لو كان الضلعان u(x) و v(x)، فالمساحة A = u·v. زيادة Δx تضيف شريطًا رأسيًا مساحته v·Δu، وشريطًا أفقيًا مساحته u·Δv، ومربعًا صغيرًا في الركن مساحته Δu·Δv. بقسمة المساحة الكلية على Δx وأخذ النهاية: A′ = u′v + uv′ + (حدّ يذهب إلى صفر). هذا هو الإثبات الهندسي لقاعدة الضرب، ويوضح لماذا لا تصح (uv)′ = u′v′.',
    en: 'If the sides are u(x) and v(x), the area is A = u·v. An increase Δx adds a vertical strip of area v·Δu, a horizontal strip of area u·Δv, and a small corner square of area Δu·Δv. Dividing the total by Δx and taking the limit gives A′ = u′v + uv′, the geometric proof of the product rule, and it shows why (uv)′ = u′v′ is false.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر Δx: بيظهر مربع الركن. صغّره: المربع بيختفي قبل الشريطين، والشريطان هما الباقي.',
    en: '<b>Try this:</b> raise Δx and the corner square appears. Shrink it and the corner vanishes first, leaving the two strips.'
  },
  source: { label: 'Product rule — geometric proof', url: 'https://en.wikipedia.org/wiki/Product_rule' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var x = 1.0, dx = 0.35;
    // ضلعان بسيطان: u يزيد خطيًا، v يزيد تربيعيًا (كلاهما موجب في المدى).
    function u(v) { return 1 + v / 2; }
    function du() { return 0.5; }
    function w(v) { return 1 + v * v / 4; }
    function dw(v) { return v / 2; }

    var mA = api.metric({ label: { ar: 'المساحة u·v', en: 'area u·v' } });
    var mD = api.metric({ label: { ar: 'المعدل u′v + uv′', en: 'rate u′v + uv′' } });
    var mQ = api.metric({ label: { ar: 'ΔA / Δx', en: 'ΔA / Δx' } });

    api.ui.slider(api.panel, {
      label: { ar: 'الموضع x', en: 'Position x' },
      min: 0, max: 2.5, step: 0.01, value: x,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { x = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الزيادة Δx', en: 'Increment Δx' },
      min: 0.02, max: 0.8, step: 0.01, value: dx,
      format: function (v) { return v.toFixed(2); },
      oninput: function (v) { dx = v; draw(); }
    });

    function draw() {
      var u0 = u(x), v0 = w(x);
      var u1 = u(x + dx), v1 = w(x + dx);
      var maxU = Math.max(u1, u0) * 1.08, maxV = Math.max(v1, v0) * 1.12;
      var P = api.plot({ xlo: 0, xhi: maxU, ylo: 0, yhi: maxV, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'u (العرض)', ylab: 'v (الارتفاع)' });
      // المستطيل الأصلي
      P.rect(0, u0, 0, v0, { fill: 'rgba(55,214,194,.16)', stroke: api.C.teal });
      // شريط اليمين (نموّ العرض) وشريط فوق (نموّ الارتفاع) ومربع الركن
      P.rect(u0, u1, 0, v0, { fill: 'rgba(247,178,63,.28)', stroke: api.C.amber });
      P.rect(0, u0, v0, v1, { fill: 'rgba(154,140,248,.26)', stroke: api.C.violet });
      P.rect(u0, u1, v0, v1, { fill: 'rgba(239,100,114,.35)', stroke: api.C.red });
      P.text('u·v', P.X(u0 * 0.5), P.Y(v0 * 0.5), { align: 'center', color: api.C.teal, font: '700 13px system-ui,sans-serif' });
      P.legend([
        { c: api.C.teal, t: api.t('المساحة الأصلية u·v', 'original area u·v') },
        { c: api.C.amber, t: api.t('شريط v·Δu (نمو العرض)', 'strip v·Δu (width grows)') },
        { c: api.C.violet, t: api.t('شريط u·Δv (نمو الارتفاع)', 'strip u·Δv (height grows)') },
        { c: api.C.red, t: api.t('مربع الركن Δu·Δv', 'corner square Δu·Δv') }
      ], { pos: 'bl' });

      var rate = du() * v0 + u0 * dw(x);
      var dA = (u1 * v1 - u0 * v0) / dx;
      mA.set((u0 * v0).toFixed(3));
      mD.set(rate.toFixed(3));
      mQ.set(dA.toFixed(3));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> (uv)′ = u′v + uv′ هو مجموع شريطي النمو. مربع الركن Δu·Δv أصغر من الشريطين بمرتبة كاملة، فيذهب إلى صفر في النهاية.',
      '<b>Takeaway:</b> (uv)′ = u′v + uv′ is the sum of the two growth strips. The corner square Δu·Δv is an order smaller than the strips, so it vanishes in the limit.'));
  }
});
