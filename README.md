# مختبر التفاضل والتكامل — Calculus Lab

**مئة محطة تفاعلية في التفاضل والتكامل، في ملف HTML واحد يعمل بدون إنترنت.**
**One hundred interactive calculus stations in a single offline HTML file.**


<p align="center"><img src="docs/preview.png" alt="مختبر التفاضل والتكامل — صفحة المحطات / the stations index" width="900"></p>
<p align="center"><img src="docs/preview-station.png" alt="محطة نموذجية: مجموع ريمان / a station: a Riemann sum" width="900"></p>

- عربي وإنجليزي، مع حفظ اللغة الافتراضية على جهاز المستخدم (زر عربي / EN في الشارع العلوي، و `?lang=ar` أو `?lang=en` في العنوان لتثبيت اللغة).
- كل قيمة على الشاشة **محسوبة من الدالة نفسها** وقت العرض: لا صور محفوظة، ولا أرقام مكتوبة يدويًا. تغيير أي منزلق يعيد حساب المنحنى والأرقام.
- الرسم هو المحرّك: تحرّك نقطة فيتحوّل القاطع إلى مماس، تزيد عدد المستطيلات فتصير المساحة تكاملًا، تصغّر h فيستقر خارج القسمة على المشتقة.

## How to run / طريقة التشغيل

1. حمّل `Calculus-Lab.html` وافتحه بالدبل كليك في أي متصفح حديث (Chrome، Edge، Safari، Firefox).
2. لا يحتاج سيرفر، ولا إنترنت، ولا أي ملف مساعد. ملف واحد فقط.

## Structure / التركيب

```
Calculus-Lab.html      الملف النهائي (يُبنى آليًا)
core.js                المحرّك: التسجيل، اللغة، التنقّل، المنزلقات، لوحة الرسم، وأداة رسم الدوال
styles.css             التنسيقات
template.html          القالب (العناصر النائبة تُستبدل وقت البناء)
build.mjs              node build.mjs  →  Calculus-Lab.html
station-NNN-*.js       محطة واحدة لكل ملف (100 ملف)
docs/CODE-GUIDE.ar.md  شرح الكود بالعربي
docs/CODE-GUIDE.en.md  the same guide in English
SOURCES.md             مصدر كل محطة (كتاب/نظرية) وما تم تبسيطه
```

## Stations / المحطات

الدفعة ١ — النهايات والاتصال وتعريف المشتقة:

| # | المحطة | Station |
|---|--------|---------|
| 1 | النهاية: الاقتراب من ثقب | A limit: walking up to a hole |
| 2 | النهاية من ناحية واحدة: القفزة | One-sided limits: the jump |
| 3 | اللانهاية: الخط المقارب الأفقي | At infinity: the horizontal asymptote |
| 4 | sin x / x: نهاية محصورة | sin x / x: a squeezed limit |
| 5 | العدد e: نهاية (1 + 1/n)ⁿ | The number e: the limit of (1 + 1/n)ⁿ |
| 6 | تعريف ε–δ: كم أقترب؟ | The ε–δ definition: how close? |
| 7 | أنواع عدم الاتصال الثلاثة | Three ways to break continuity |
| 8 | القيمة الوسيطة: لا بد من العبور | The intermediate value: it must cross |
| 9 | خارج الفرق: القاطع يصبح مماسًا | The difference quotient becomes the tangent |
| 10 | قرّب الزوم حتى يستقيم المنحنى | Zoom in until the curve looks straight |


الدفعة ٢ — المشتقة كدالة وقواعد الاشتقاق:

| # | المحطة | Station |
|---|--------|---------|
| 11 | المشتقة دالة: منحنى من ميل منحنى | The derivative as a function |
| 12 | متوسط مقابل لحظي: سرعة من موضع | Average versus instantaneous speed |
| 13 | قاعدة القوة: n xⁿ⁻¹ | The power rule: n xⁿ⁻¹ |
| 14 | المشتقة خطية: الجمع والثابت | Linearity: sums and constant multiples |
| 15 | قاعدة الضرب: (uv)′ = u′v + uv′ | The product rule |
| 16 | قاعدة الضرب هندسيًا: مستطيل بيتكبر | The product rule as a growing rectangle |
| 17 | قاعدة القسمة: (u′v − uv′)/v² | The quotient rule |
| 18 | الأسّ السالب والجذر | Negative and fractional powers |
| 19 | المشتقات العليا: موضع، سرعة، تسارع | Higher derivatives: position, velocity, acceleration |
| 20 | قابلية الاشتقاق: الزاوية الحادة | Differentiability: the sharp corner |


الدفعة ٣ — قاعدة السلسلة، الاشتقاق الضمني، والسرعات المرتبطة:

| # | المحطة | Station |
|---|--------|---------|
| 21 | قاعدة السلسلة: دالة داخل دالة | The chain rule: a function inside a function |
| 22 | قاعدة السلسلة كتروس | The chain rule as gears |
| 23 | سلسلة من ثلاث حلقات | A chain with three links |
| 24 | الاشتقاق الضمني: الدائرة | Implicit differentiation: the circle |
| 25 | الاشتقاق الضمني: القطع الناقص | Implicit differentiation: the ellipse |
| 26 | أين يكون المماس رأسيًا؟ | Where is the tangent vertical? |
| 27 | السلّم المنزلق: سرعتان مرتبطتان | The sliding ladder: two linked speeds |
| 28 | البالون: معدل الحجم ومعدل نصف القطر | The balloon: volume rate versus radius rate |
| 29 | الظل المتحرك: معدل طرف الظل | The moving shadow: rate of the shadow tip |
| 30 | زاوية الصعود: معدل تغيّر الزاوية | Angle of elevation: the rate of a rate |


الدفعة ٤ — نظرية القيمة المتوسطة والتحسين:

| # | المحطة | Station |
|---|--------|---------|
| 31 | التحسين: أطول مساحة بسياج ثابت | The largest area for a fixed fence |
| 32 | التحسين: صندوق من لوح كرتون | A box from a sheet |
| 33 | التحسين: أسطوانة بأقل سطح | The cheapest can |
| 34 | التحسين: أقرب نقطة على منحنى | The closest point on a curve |
| 35 | إشارة المشتقة: صعود وهبوط | The sign of the derivative |
| 36 | التقعر والمشتقة الثانية | Concavity and the second derivative |
| 37 | رسم منحنى كامل من مشتقتيه | Sketching from both derivatives |
| 38 | الخطوط المقاربة: رأسية ومائلة | Asymptotes: vertical and oblique |
| 39 | العظمى والصغرى على فترة مغلقة | Absolute extremes on a closed interval |
| 40 | من المشتقة إلى الدالة | From the derivative back to the function |

الدفعة ٥ — القيمة المتوسطة، لوبيتال، وتايلور:

| # | المحطة | Station |
|---|--------|---------|
| 41 | القيمة المتوسطة: مماس موازٍ للقاطع | A tangent parallel to the secant |
| 42 | نظرية رول: نفس الارتفاع | Same height, flat tangent |
| 43 | رحلة بسيارة: المتوسط يقرأه العداد | The average is on the speedometer |
| 44 | إشارة المشتقة والتزايد | The sign of the derivative and monotonicity |
| 45 | لوبيتال في حالة 0/0 | L'Hôpital for 0/0 |
| 46 | لوبيتال في حالة ∞/∞ | L'Hôpital for ∞/∞ |
| 47 | عندما تفشل قاعدة لوبيتال | When L'Hôpital gives up |
| 48 | ترتيب سرعات النمو | The order of growth |
| 49 | متسلسلة تايلور لـ eˣ | The Taylor series of eˣ |
| 50 | متسلسلة تايلور لـ sin x | The Taylor series of sin x |


الدفعة ٦ — التفاضل متعدد المتغيرات:

| # | المحطة | Station |
|---|--------|---------|
| 53 | حدّ خطأ تايلور | The Taylor error bound |
| 54 | التقريب الخطي: المماس كأداة حساب | Linear approximation |
| 55 | المشتقات الجزئية: خريطة سطح | Partial derivatives: a map of a surface |
| 56 | المشتقة الجزئية كقطعة في السطح | A partial derivative is a slice |
| 57 | المشتقات المختلطة: الترتيب لا يهم | Mixed partials: order does not matter |
| 58 | التدرّج: اتجاه أقصى صعود | The gradient: the steepest way up |
| 59 | المشتقة الاتجاهية | The directional derivative |
| 60 | الانحدار التدريجي: نزول بخطوات | Gradient descent |


الدفعة ٧ — التكامل:

| # | المحطة | Station |
|---|--------|---------|
| 61 | مجموع ريمان: مستطيلات تحت المنحنى | Riemann sums |
| 62 | المجموع كحدّ: التقارب | The sum as a limit |
| 63 | النظرية الأساسية ١: المساحة كمشتقة | The fundamental theorem, part 1 |
| 64 | النظرية الأساسية ٢: المساحة بطرح قيمتين | The fundamental theorem, part 2 |
| 65 | التعويض: تغيير المتغيّر | Substitution |
| 66 | التكامل بالأجزاء: المستطيل ينقسم | Integration by parts |
| 67 | المساحة بين منحنيين | Area between two curves |
| 68 | التكامل المعتّل: مساحة بلا نهاية | Improper integrals |
| 69 | التكامل العددي: شبه المنحرف وسمبسون | Numerical integration |
| 70 | حجم الدوران: أقراص مكدّسة | Volume of revolution |


الدفعة ٨ — المعادلات والمتسلسلات:

| # | المحطة | Station |
|---|--------|---------|
| 71 | معادلة قابلة للفصل: النمو الأُسّي | A separable equation |
| 72 | طريقة أويلر: حلّ بخطوات | Euler's method |
| 73 | المعادلة اللوجستية: النمو المحدود | The logistic equation |
| 74 | طول القوس | Arc length |
| 75 | طريقة الحلقات: الدوران بين منحنيين | The washer method |
| 76 | طريقة القشور: لفّ حول المحور y | The shell method |
| 77 | الإحداثيات القطبية: مساحة القطاع | Polar area |
| 78 | المتتابعة (1 + 1/n)ⁿ نحو e | A sequence closing on e |
| 79 | المتسلسلة الهندسية | The geometric series |
| 80 | المتسلسلة المتبادلة نحو ln 2 | The alternating series |


الدفعة ٩ — المتسلسلات وتطبيقات التكامل:

| # | المحطة | Station |
|---|--------|---------|
| 81 | متسلسلة القوى: نصف قطر التقارب | Radius of convergence |
| 82 | اختبار النسبة | The ratio test |
| 83 | متسلسلة p واختبار التكامل | The p-series and the integral test |
| 84 | اختبار المقارنة | The comparison test |
| 85 | التقارب الشرطي | Conditional convergence |
| 86 | متسلسلة ذات الحدّين | The binomial series |
| 87 | قانون نيوتن للتبريد | Newton's law of cooling |
| 88 | عمر النصف | Half-life |
| 89 | تفريغ الخزان | Draining a tank |
| 90 | الشغل: رفع الماء | Work: lifting water |

الدفعة ١٠ — المتسلسلات وتطبيقاتها، والختام:

| # | المحطة | Station |
|---|--------|---------|
| 91 | المتسلسلة التلسكوبية | The telescoping series |
| 92 | متسلسلة eˣ | The series for eˣ |
| 93 | متسلسلة cos x | The series for cos x |
| 94 | متسلسلة ln(1 + x) | The series for ln(1 + x) |
| 95 | معادلة خطية من الرتبة الأولى | A first-order linear ODE |
| 96 | طريقة نيوتن للجذور | Newton's method |
| 97 | مركز الكتلة | Centre of mass |
| 98 | كثافة الاحتمال والقيمة المتوقعة | Probability density and expected value |
| 99 | الكسور الجزئية | Partial fractions |
| 100 | الختام: ابنِ الدالة بنفسك | Build the function yourself |

## Notes on accuracy / ملاحظات الدقة

- كل المحطات دقيقة حسابيًا (الحساب من الصيغة)، والرسم محسوب لا مرسوم يدويًا.
- ما يُبسَّط هو **العرض** فقط: مدى الرسم، عدد النقاط، وأحيانًا خطوات العدّ — وكل حالة مذكورة في `SOURCES.md` عند المحطة نفسها.
- المحطات التي تعتمد على محاكاة عدديّة (مثل طريقة أويلر والتكامل العددي) مكتوبة صراحة كطرق تقريبية، والخطأ معروض على الشاشة.

## License / الترخيص

أداة تدريس شخصية. الاستخدام والنسخ لأغراض تعليمية.

---

## التشغيل على لينكس · Running on Linux

```bash
./run.sh        # يقدّم الملف على http://localhost:8000 ويطبع الرابط
```
أو افتح `Calculus-Lab.html` بالنقر المزدوج: نفس الملف يعمل بدون سيرفر وبدون إنترنت.
الخطوات على ويندوز فوق زي ما هي؛ لينكس محتاج بس `python3` (موجود في أي توزيعة).

![تشغيل المعمل على لينكس · the lab running on Linux](screenshot-linux.png)

### ما تم التحقق منه · What was verified

- بُني الملف واتفتح في Chrome (headless) على لينكس في ٢٧ ديسمبر ٢٠٢٦: الصفحة اترسمت، ومفيش أخطاء JavaScript في الـ console.
- `run.sh` اتجرّب على لينكس وقدّم الصفحة برد 200.
- الصورة أعلاه لقطة من التشغيل الفعلي، مش رسم توضيحي.
- لم يُجرَّب على ويندوز في الجولة دي؛ خطوات ويندوز فوق متوثّقة من قبل.

Verified on Linux on 27 December 2026: the file was built and opened in headless Chrome with no JavaScript
console errors, `run.sh` served the page over HTTP (200), and the screenshot above comes from that run. It was
not re-tested on Windows in this pass; the Windows steps above are the earlier documented ones.
