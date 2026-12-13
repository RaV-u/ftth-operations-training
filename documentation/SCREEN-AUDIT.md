# Screen-by-Screen Audit

المصفوفة تربط شاشات V2 بالأدلة المتاحة، مع تمييز المسار التدريبي عن الواجهة الأصلية. التصنيف في Source Library يوضح هل الدليل فهرس أم ملاحظات V1 أم موضع سلايد أو لقطة معروفة. قراءة لقطات PDF من الفيديو لا تعادل الحصول على كل ملفات PDF الأصلية.

| Screen ID | Surface and controls | Parent → destination | Visibility and behavior | Reference / confidence |
|---|---|---|---|---|
| home | System shortcuts, quick search, activity | Workspace → systems or search results | عرض نشاط وسجلات اللاب الحالي | تصميم V2 |
| customers | Service / Account / ONT lookup | Workspace أو BSS → Customer 360 | مطابقة رقم أو اسم تجريبي وتحديد العميل | BSS Tree / FBB BSS Tool، مرجع V1 |
| customer | Subscriber, Account, Port, Consumption, Top Applications | Customer Lookup → CST360, ASSIA, BSS, HDM, OM | تفاصيل حسب العميل والخدمة | Day 05 CST360، مرجع V1 |
| cst | Port Actions / Super Agent / NST / Logs / Advanced Search | Customer 360 → tool result → SR إن اختاره المستخدم | ONT وRX على FTTH، Restart Port على خطوط DSL التجريبية | Day 05 CST360، Day 11 FTTH Tools |
| bss | Search, Subscriber, SR, TT, Billing, Products | BSS → Customer / SR / TTS / Billing / Requests | النتائج حسب مفتاح البحث | Day 05 FBB BSS Tool، مرجع V1 |
| sr | LOB, Type, Category, Sub Type, Motive, Basic / Additional Information | BSS → SR form → SR Register | القوائم تتفرع حسب LOB وType. الحفظ يتطلب وصفًا | BSS Tree، تسميات وفروع مرجعية مع حالات سجل تجريبية |
| tts | Quick / Advanced, ticket details, assignment, comment, closure | BSS أو global search → TT Details | البحث حسب الرقم والحالة؛ التحديث محلي | Day 08 TTS، تغطية جزئية |
| om | Query, Activity, Status, Timeout, Error, Comments | Workbench → Order Query → Details | إكمال FV ينقل FBB المنتظر في مثال اللاب | Day 04 OM، Day 10 Follow New Subscription ص4 / 00:27 |
| assia | DSL / GPON, Real Time Diagnostic, Clear View | Customer 360 → result | التقنية والـRX يأثروا على نتيجة السيناريو | Day 12 High Attenuation ص6–7 / 00:49 |
| hdm | CPE state, Verification, reset, SSID, password, line code | Customer 360 → result | التعديل بعد تحقق تجريبي؛ Line Code على DSL | Day 08، ملاحظات التدريب |
| billing | Payment Query, reference, channel, Payment Not Clear | Account → payment result → mock SR | القناة والمرجع والعميل لازم يطابقوا؛ يمنع تكرار SR مفتوحة بنفس الدفع | Day 07، تغطية جزئية |
| subscription | Coverage / Service / Technology, registration | New Subscription → availability → OM | التسجيل متاح مع نتيجة تغطية نجاح | Day 05 New Account وDay 10 |
| requests | اختيار نوع الخدمة، تغيير سرعة/باقة، بيانات، نقل، ملكية، استهلاك، إلغاء | Customer Requests → result → المرجع أو SR/OM | تصنيفات FBB وFV وConvergent مستقلة. تعارض النقل يعرض Conflicts | Day 06 Change Speed وDay 14 Cancellation ص11 / 00:51 |
| physical | LOS / PON / Outage / Migration / Logs / RX | Physical Cases → CST360 أو Billing أو ASSIA أو TTS | حقل Effective Date يظهر عند Migration. العطل العام يسبق فرع العطل الفردي | Day 11 Outage ص16 / 01:41، Day 12 WCAP ص4 / 01:20 |
| logical | Verification, symptoms, Ethernet, Clear View, logs | Logical Cases → review and tool | تحقق منطقي قبل إظهار نتيجة، وفرع مستقل لـWrong NAS Port ID | Day 09؛ Day 13 Browsing ص5–8 / 00:12 |
| other | IPTV, UNMS, ADF, study links | Other Systems → result or source | أهلية الحالة حسب التقنية والسرعة؛ VAS وWE Life وبعض الأدوات مراجع دراسية | Days 11–14، صفحات مثبتة في سجل المصادر |
| wiki | Landline / Non-Technical / Technical / FTTH, search | Wiki Guide → source panel or related V2 system | تشير للعناصر الظاهرة. الوجهة التشغيلية المجهولة معروضة كمرجع | `2026-12-13 15-22-32.mkv`، مواضع 00:31، 04:19، 05:54، 08:09 |
| training | Case filters, staged choices, review, retry | Training → step → review / linked modules | يختار العميل التجريبي، ويحفظ الرد قبل الخطوة التالية | 13 تمرينًا؛ لكل خطوة مرجع |
| sources | Day filter, topic search, detail, local PDF/image/video | Source Library → source record → local viewer | يظهر الملف في العارض بعد تحديده محليًا | Source Inventory |
| conflicts | Conflict details, Source A/B and references | Source Conflicts → source detail | التعارضات مفتوحة وتظهر طريقة التعامل معها | Conflict Register |

المستوى الحالي يوثق شاشات المحاكي وعلاقتها بالمصدر. أي اسم قائمة شوهد دون انتقال يظهر في Wiki كعنصر مرجعي مع حالة Destination Not Documented. أرقام الصفحات والتوقيتات المفصلة لكل اختيار لم تُحسم في كل التسجيلات.
