# FTTH Workbench V2

محاكي دعم فني مستقل للتدريب على سجلات وخطوات FTTH وFixed Voice وFBB. الواجهة تجمع الشرح العربي مع أسماء الأدوات والحقول الإنجليزية. كل الحسابات والأرقام والنتائج تجريبية.

## التشغيل

- على الويب افتح [FTTH Workbench](https://rav-u.github.io/ftth-operations-training/).
- للتشغيل Offline فكّ ZIP وافتح `index.html` في Edge أو Chrome. الملفات المحلية تبقى جنب `index.html`.
- ابدأ بـ `Training Mode` أو ابحث عن `DSL-003` لتجربة تشخيص FTTH، و`DSL-004` لتمرين الدفع بمرجع `PAY-004`. جرّب `ORD-001` و`ORD-002` لمتابعة أوامر العميل المرتبطة.
- في TTS جرّب سجل «مينا ميخائيل». ابحث باستخدام `TT-009` أو `DSL-009` أو `ACC-009`، ثم افتح `Ticket Title` و`Item Logs` وسجّل تحديثًا تدريبيًا.
- لإضافة ملف مرجع من جهازك افتح `Source Library → افتح نسخة ملف عندك`. اختَر ملف PDF أو صورة أو تسجيلًا. حدّد الشاشة والصفحة أو التوقيت عند الحاجة واضغط `Link to screen`. افتح الملف من `Local Sources` في الشاشة. ملفات MKV يمكن تنزيلها وفتحها بمشغّل يدعمها.
- ملفات الروابط بتتحفظ في تخزين نفس المتصفح إذا كان متاحًا. عند فتح النسخة بـ `file://` التخزين مرتبط بسياق المتصفح ومسار الملف. يظهر في Source Library إذا كان الربط للجلسة فقط.
- افتح `Screen Registry` لمراجعة الاختيارات وشروطها ووجهاتها. افتح `Source Coverage Dashboard` لمتابعة التغطية والمواد التي تحتاج مراجعة.
- السجلات والمحاولات تتخزن في المتصفح. `My Workbench → Reset Demo Data` يرجع البيانات الابتدائية.

## التوثيق

- [Architecture](documentation/ARCHITECTURE.md)
- [Source Inventory](documentation/SOURCE-INVENTORY.md)
- [Screen-by-Screen Audit](documentation/SCREEN-AUDIT.md)
- [Workflow Maps](documentation/WORKFLOWS.md)
- [Conflict Register](documentation/CONFLICTS.md)
- [QA report](documentation/QA.md)
- [Deep Source Audit](documentation/DEEP-SOURCE-AUDIT.md)
- [Remaining gaps](documentation/REMAINING-GAPS.md)
- [Changes Log](documentation/CHANGELOG.md)

الإصدار V2 مشروع منفصل عن أرشيف V1. ملفات المصدر المرفقة للمذاكرة تُفتح محليًا بتصريح المستخدم. تصميم الواجهة والبيانات الموجودة في هذا المستودع مستقلان عن واجهات الشركة وسجلاتها.

## التطوير

التطبيق عبارة عن ملفات HTML وCSS وJavaScript. مفيش خطوة build. عدّل `data/sources.js` للمراجع أو `data/cases.js` للتمارين. لاختبارات المتصفح ثبّت Playwright في بيئة التطوير وشغّل `node tests/qa.cjs`. استخدم `FTTH_CHROMIUM` لتعيين مسار متصفح مثبت أو `FTTH_URL` لاختبار نشر قائم.

شغّل `node tests/release-qa.cjs` لتجربة البحث في TTS، اختبارات الروابط، السيناريوهات الـ25، وحفظ ملفات المراجع محليًا بعد إعادة التحميل. تأكد من هوية المتصفح الذي شغّل الاختبار قبل استخدام نتيجته لاعتماد Edge.

لتشغيل التحقق المحلي السريع استخدم `node tests/data.cjs` و`node tests/workflows.cjs`. الاختبار الثاني يمرر أحداث النماذج والأزرار إلى الكود الفعلي ويعيد تحميل حالة التدريب.

استخدم `node scripts/source-audit.cjs --check` للتحقق من تطابق أرقام التقريرين. الأمر `node scripts/source-audit.cjs --exports=../audit-exports` يحدث الجداول ويصدر سجل الشاشات، وقائمة الاختيارات غير المحسومة مرتبة بالأولوية، وسجل المراجعة البصرية بصيغة TSV.
