منصة سابر — النسخة القابلة للتثبيت (تعمل دون إنترنت)

الملفات في هذا المجلد ترفع كلها كما هي إلى GitHub Pages:
  index.html            التطبيق كاملًا (سابر التعليمي + سابر الذكي)
  config.js             ضع فيه رابط النشر من Google Apps Script
  saber-logo.js         الشعار المتحرك في شاشة الدخول والشريط العلوي
  sw.js                 يحفظ التطبيق في جهاز الطالب ليعمل دون إنترنت
  manifest.webmanifest  اسم التطبيق وأيقونته عند التثبيت
  icon-*.png و apple-touch-icon.png   أيقونات سابر

خطوات الرفع:
1) أنشئ حسابًا مجانيًّا في github.com إن لم يكن لديك حساب.
2) من علامة (+) أعلى الصفحة اختر New repository، وسمّه saber، واتركه Public، ثم Create repository.
3) اضغط "uploading an existing file"، واسحب ملفات هذا المجلد كلها (لا المجلد نفسه)، ثم Commit changes.
4) من Settings ثم Pages: اختر Deploy from a branch، والفرع main والمجلد / (root)، ثم Save.
5) بعد دقيقة تقريبًا يظهر رابطك: https://اسم-حسابك.github.io/saber/
6) افتح config.js في GitHub واضغط القلم، والصق رابط النشر من Apps Script بين علامتي التنصيص، ثم Commit changes.
7) في Apps Script الصق Code.gs الجديد، ثم «نشر» ← «إدارة عمليات النشر» ← القلم ← «إصدار جديد». الوصول: «أي شخص».

ملاحظة: أسماء الطلاب ليست في هذه الملفات؛ تأتي من ورقة «الطلاب» في جدولك، فلا تظهر للعامة.
