// سكربت البناء: يقرأ القالب والأنماط والمحرّك وملفات المحطات المئة،
// ويدمجها في ملف HTML واحد مستقل تمامًا (بدون مكتبات ولا شبكة):
//   node build.mjs  →  Calculus-Lab.html
// السبب: المختبر لازم يفتح بالدبل كليك من فلاشة، بدون سيرفر وبدون إنترنت.
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

// جمع المحطات: كل ملف بالشكل station-NNN-*.js محطة واحدة، والترتيب أبجدي
// حتى تبقى الأرقام (001..100) متسلسلة كما تظهر في شريط التنقّل.
const stationFiles = fs.readdirSync(root)
  .filter(f => /^station-\d+.*\.js$/.test(f))
  .sort();

const stations = stationFiles.map(f => `/* ---- ${f} ---- */\n` + read(f)).join('\n\n');

// الدمج: استبدال العناصر النائبة الثلاثة داخل القالب بمحتوى CSS وJS.
// استخدام دالة بدل نص الاستبدال يمنع تفسير رموز مثل $& داخل الكود.
let html = read('template.html');
html = html.replace('/*{{STYLES}}*/', () => read('styles.css'))
           .replace('/*{{CORE}}*/', () => read('core.js'))
           .replace('/*{{STATIONS}}*/', () => stations);

fs.writeFileSync(path.join(root, 'Calculus-Lab.html'), html);
console.log('stations:', stationFiles.length, '| built:', (Buffer.byteLength(html) / 1024).toFixed(1) + ' KB');
