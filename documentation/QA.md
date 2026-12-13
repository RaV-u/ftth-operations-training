# QA Report

## نتيجة التحقق

| الاختبار | النتيجة |
|---|---|
| GitHub Pages | الموقع المنشور فتح في Edge وظهرت صفحة Workbench والتنقل |
| Customer Lookup → Customer 360 | البحث بـDSL-003 فتح بروفايل العميل الصحيح |
| CST360 → Port Actions / NST | ظهر ‎−25 dBm، وAAA أعاد No active IP لنفس الخط |
| Wiki Guide | فلترة FTTH والبحث عن Concession فتحا صفحة مرجع للوجهة غير الموثقة |
| TTS | إنشاء تذكرة تجريبية وفتح تفاصيلها. تغيير الحالة إلى Closed ظهر في الجدول |
| BSS / SR | تغيير Line of Business إلى Fixed Voice غيّر تصنيف Type. نموذج Additional Information حفظ حالة Draft |
| OM Tool | تعيين ORD-001 إلى Completed حرّك أوردر FBB المرتبط إلى Network Activation |
| Training Mode | استكمل التمرين من الخطوة الثانية بعد إعادة التحميل. إجابتان صحيحتان وواحدة خاطئة أعطت 2/3 مع تفسير الخطأ |
| Source Library | فلتر Day 12 وفتح WCAP عرض توقيت 01:20 |
| قوالب التطبيق والبيانات | اختبار Node مرّ على 23 قالب صفحة و13 مجموعة تمرين وكل مراجع أسئلة التدريب. اختبر حفظ البيانات، عرض الاسم كنص، وإعادة الضبط |
| خصائص النشر | ملفات HTML وCSS وJS مستقلة وروابطها محلية. يحتوي إصدار HTTPS على Service Worker |

## حدود التحقق

اختبار Chromium الآلي في `tests/qa.cjs` لم يبدأ في بيئة التنفيذ. لم يتوفر ملف تشغيل Chromium هناك، وفشل تنزيله. شُغّلت المسارات الموضحة أعلاه يدويًا عبر Edge على GitHub Pages. انتهت مهلة إجراء اختبار الدفع وHDM عبر Edge قبل تسجيل نتيجة مؤكدة. لم تُختبر كل الاختيارات في كل موديول أو فتح PDF أصلي في وضع Offline أو إعادة فتح النسخة المستخرجة من ZIP داخل متصفح في هذه الجولة. اختبار Node يثبت توليد القوالب وسلوك البيانات ويُشغّل بـ`node tests/data.cjs`.

تغطية مراجعة المادة نفسها موضحة في Source Inventory وScreen-by-Screen Audit.

## 2.1.0-rc — Deep Source Audit

| Check | Result |
|---|---|
| JavaScript syntax and data integrity | Passed on the source files and 28 page templates |
| Scenario catalog | Passed with 25 scenario definitions. All question routes and reference keys resolve |
| Source Coverage and Screen Registry | Passed registry routing, filtering and playback metadata consistency tests |
| Prior workflows | Customer Lookup, CST360/NST query, BSS/SR, TTS, OM, HDM including mock WLAN queries, billing, subscription, physical, logical, requests and IPTV key routes passed event-driven checks |
| New workflows | ADF 99 changes with Code Type. ONT match and mismatch, TTS prefill, Outage existing/individual/global, duplicate IR guard and linked order isolation passed |
| Persistence | New application instance resumed the in-progress case from storage and verified its score and restart. IR data persisted and existing storage missing the IR field remains compatible |
| Style parity | `assets/workbench.css` is byte-identical to the published baseline |
| Browser QA | Pending for this release. Edge disconnected during original-PDF checks. Current public baseline has its own Edge smoke-test evidence in the V2 section above |
| QA limits | The headless browsers were unavailable to local Playwright. Native rendering, every control in every state, PDF files in Edge and browser caching are not covered by the event harness |

Reproduce with `node tests/data.cjs` and `node tests/workflows.cjs`. The broader browser suite is `node tests/qa.cjs` and requires a browser installation.


Edge acceptance covers opening the refreshed app and the Offline ZIP, navigating all visible groups, comparing linked records for separate demo customers, switching ADF tables, creating a mock IR record, completing and resuming training across reload, and verifying that the correct GitHub Pages release is served after promotion.
