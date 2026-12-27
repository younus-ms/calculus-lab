// ==========================================================================
// المحطة ٥ — العدد e كنهاية: (1 + 1/n)^n
// كل نقطة على الرسم محسوبة عند n صحيح؛ والخط الأحمر هو e نفسه.
// ==========================================================================
LAB.define({
  id: 'e-limit', num: 5, category: 'limits', icon: LAB.ICON.curve,
  title: { ar: 'العدد e: نهاية (1 + 1/n)ⁿ', en: 'The number e: the limit of (1 + 1/n)ⁿ' },
  subtitle: { ar: 'النهايات', en: 'Limits' },
  card: {
    ar: 'لو حسبت فائدة مركبة أكثر وأكثر في السنة، الرصيد ما بينفجرش — بيقف عند رقم واحد: e = 2.71828… الرسم بيوريك القيم وهي بتستقر.',
    en: 'Compound interest more and more often in a year and the balance does not explode. It settles on one number: e = 2.71828… The drawing shows the values settling.'
  },
  fact: {
    ar: 'الدالة aₙ = (1 + 1/n)ⁿ تزيد مع n ومحصورة، فتتقارب. النهاية هي e = 2.718281828459…، وقاعدة لوغاريتمها الطبيعي تساوي 1، ولذلك eˣ هي الدالة الوحيدة التي مشتقتها نفسها. الفرق e − aₙ يتناقص كـ e/(2n)، أي أن مضاعفة n تنصّف الخطأ تقريبًا — تقارب بطيء جدًا: تحتاج n ≈ 10⁷ لتحصل على ستة أرقام صحيحة.',
    en: 'The sequence aₙ = (1 + 1/n)ⁿ increases with n and is bounded, so it converges. Its limit is e = 2.718281828459…, whose natural logarithm is 1, which is why eˣ is the one function equal to its own derivative. The gap e − aₙ falls like e/(2n), so doubling n roughly halves the error: very slow convergence, needing n ≈ 10⁷ for six correct digits.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> n = 10 ثم 100 ثم 1000. الخطأ بينزل من 0.12 إلى 0.013 إلى 0.0014 — كل ضرب عشرة بيقسم الخطأ على عشرة.',
    en: '<b>Try this:</b> take n = 10, then 100, then 1000. The error drops from 0.12 to 0.013 to 0.0014; each factor of ten divides the error by ten.'
  },
  source: { label: 'e (mathematical constant) — limit definition', url: 'https://en.wikipedia.org/wiki/E_(mathematical_constant)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52, onDraw: function () { draw(); } });
    var n = 10;                                  // عدد فترات التركيب
    var E = Math.exp(1);                         // e من دالة الأسّ في JS
    function a(v) { return Math.pow(1 + 1 / v, v); }

    var mN = api.metric({ label: { ar: 'عدد الفترات n', en: 'periods n' } });
    var mA = api.metric({ label: { ar: 'قيمة (1+1/n)ⁿ', en: '(1+1/n)ⁿ' } });
    var mE = api.metric({ label: { ar: 'الخطأ e − aₙ', en: 'error e − aₙ' } });

    // شريط لوغاريتمي: الموضع 0..4 يعني n = 10^الموضع.
    api.ui.slider(api.panel, {
      label: { ar: 'n (مقياس لوغاريتمي)', en: 'n (log scale)' },
      min: 0, max: 4, step: 0.005, value: 1,
      format: function (v) { return String(Math.max(1, Math.round(Math.pow(10, v)))); },
      oninput: function (v) { n = Math.max(1, Math.round(Math.pow(10, v))); draw(); }
    });

    function draw() {
      var P = api.plot({ xlo: 0, xhi: 40, ylo: 1.7, yhi: 3.0, pad: { l: 44, r: 16, t: 18, b: 30 } });
      P.frame({ xlab: 'n', ylab: 'aₙ' });
      // خط e: القيمة التي لا تُتجاوز أبدًا.
      P.hline(E, { color: api.C.red, dash: [5, 4], width: 1.4 });
      P.text('e = ' + api.n(E.toFixed(6)), P.gx1 - 4, P.Y(E) - 6, { align: 'right', color: api.C.red });
      // النقاط المنفصلة aₙ لـ n = 1..40
      for (var k = 1; k <= 40; k++) {
        P.dot(k, a(k), { color: k <= n ? api.C.teal : 'rgba(55,214,194,.45)', r: 2.4 });
      }
      // النقطة الحالية: داخل الرسم إن كان n ≤ 40، وإلا تُعلَّم على الحافة.
      var xv = Math.min(40, n);
      P.dot(xv, a(n), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      if (n > 40) P.text(api.t('n أكبر من المدى المرسوم', 'n is beyond the drawn range'), P.gx0 + 8, P.gy0 - 8, { color: api.C.amber });

      mN.set(String(n));
      mA.set(a(n).toFixed(6));
      mE.set((E - a(n)).toExponential(2));
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> (1 + 1/n)ⁿ تزيد مع n لكنها لا تتجاوز e. التقارب حقيقي لكنه بطيء: الخطأ يتناسب مع 1/n.',
      '<b>Takeaway:</b> (1 + 1/n)ⁿ increases with n but never passes e. The convergence is real but slow: the error is proportional to 1/n.'));
  }
});
