# نَبْتَة | Nabta — Plant Journal

موقع **نَبْتَة** هو دليل تفاعلي للعناية بالنباتات المنزلية باللغة العربية، مصمّم في Figma ومطوّر وفق جميع المتطلبات التقنية لمشروع تصميم الويب.

- **تصميم Figma:** [رابط الملف على Figma](https://www.figma.com/community/file/1713292102164795475?fuid=1712833300817711124)

## هيكلة المشروع

```text
├── index.html                  # الصفحة الرئيسية + WowSlider + النباتات المختارة + بانر دليل العناية
├── html/
│   ├── plants.html             # مكتبة النباتات + تصفية تفاعلية
│   ├── care-guide.html         # دليل العناية + جدول الضوء والري + فيديو + أسئلة شائعة
│   ├── contact.html            # صفحة تواصل معنا + أيقونات Font Awesome + Toast
│   ├── login.html              # تسجيل الدخول + التحقق من المدخلات (Validation)
│   ├── signup.html             # إنشاء حساب + التحقق من المدخلات (Validation)
│   └── modals/                 # نوافذ منبثقة تُجلب ديناميكياً عبر Ajax
├── css/
│   ├── vendor/                 # Bootstrap 5 RTL, Font Awesome 6, Toastr
│   ├── webfonts/               # خطوط Font Awesome محلياً
│   ├── wowslider.css           # تنسيقات شريط الصور WowSlider
│   └── style.css               # التنسيقات الرئيسية (CSS Grid / Flexbox / Media Queries)
├── js/
│   ├── vendor/                 # jQuery 3.7.1, Bootstrap Bundle, Toastr
│   ├── wowslider.js            # محرك شريط الصور WowSlider
│   └── main.js                 # الأكواد التفاعلية (Ajax Modals, Validation, Toastr, Filter)
├── images/                     # الصور الفوتوغرافية للنباتات
└── videos/                     # فيديو تعريفي للعناية بالنباتات
```

## المتطلبات التقنية المنفّذة

- **التخطيط الدلالي (HTML5 Semantic):** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- **عناصر HTML الأساسية:** `<h1>`–`<h6>`, `<p>`, `<ul>`, `<ol>`, `<table>`, `<video>`
- **6 صفحات مترابطة** مع أيقونات **Font Awesome** في صفحة التواصل والتنقل
- **نماذج الحساب والتحقق (Validation):** تسجيل الدخول، إنشاء حساب، ونموذج التواصل باستخدام jQuery
- **شريط عرض الصور:** مكتبة **WowSlider** في الواجهة الرئيسية مع تزامن النصوص والعداد (`01 / 02`)
- **توزيع المحتوى والتجاوب:** **CSS Grid** و **Flexbox** و **Media Queries** متوافقة مع سطح المكتب والهاتف
- **الإشعارات التفاعلية:** مكتبة **Toastr** بتنسيق مخصص
- **النوافذ المنبثقة (Modal + Ajax):** نوافذ Bootstrap تُستدعى محتوياتها ديناميكياً عبر `$.ajax()`
- **Bootstrap 5 RTL & jQuery 3.7.1**
