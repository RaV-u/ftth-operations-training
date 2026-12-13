# FTTH Workbench V2

محاكي دعم فني مستقل للتدريب على سجلات وخطوات FTTH وFixed Voice وFBB. الواجهة تجمع الشرح العربي مع أسماء الأدوات والحقول الإنجليزية. كل الحسابات والأرقام والنتائج تجريبية.

## التشغيل

- على الويب افتح [FTTH Workbench](https://rav-u.github.io/ftth-operations-training/).
- للتشغيل Offline فكّ ZIP وافتح `index.html` في Edge أو Chrome. الملفات المحلية تبقى جنب `index.html`.
- ابدأ بـ `Training Mode` أو ابحث عن `DSL-003` لتجربة تشخيص FTTH، و`DSL-004` لتمرين الدفع بمرجع `PAY-004`. جرّب `ORD-001` و`ORD-002` لمتابعة أوامر العميل المرتبطة.
- لإضافة ملف مرجع من جهازك افتح `Source Library → افتح نسخة ملف عندك`. افتح تفاصيل المرجع لاختيار PDF أو صورة أو تسجيل. ملفات MKV تُفتح بمشغّل يدعمها. الرفع في الخانة محلي والملفات بتتفصل عند إعادة تحميل الصفحة.
- السجلات والمحاولات تتخزن في المتصفح. `My Workbench → Reset Demo Data` يرجع البيانات الابتدائية.

## التوثيق

- [Architecture](documentation/ARCHITECTURE.md)
- [Source Inventory](documentation/SOURCE-INVENTORY.md)
- [Screen-by-Screen Audit](documentation/SCREEN-AUDIT.md)
- [Workflow Maps](documentation/WORKFLOWS.md)
- [Conflict Register](documentation/CONFLICTS.md)
- [QA report](documentation/QA.md)

الإصدار V2 مشروع منفصل عن أرشيف V1. ملفات المصدر المرفقة للمذاكرة تُفتح محليًا بتصريح المستخدم. تصميم الواجهة والبيانات الموجودة في هذا المستودع مستقلان عن واجهات الشركة وسجلاتها.

## التطوير

التطبيق عبارة عن ملفات HTML وCSS وJavaScript. مفيش خطوة build. عدّل `data/sources.js` للمراجع أو `data/cases.js` للتمارين. لاختبارات المتصفح ثبّت Playwright في بيئة التطوير وشغّل `node tests/qa.cjs`. استخدم `FTTH_CHROMIUM` لتعيين مسار متصفح مثبت أو `FTTH_URL` لاختبار نشر قائم.
