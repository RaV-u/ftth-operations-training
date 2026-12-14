"use strict";

window.FtthSources = {
  tree: { title: "BSS Tree Guide", day: "Guide", pdf: "BSS Tree Guide.pdf", video: "Bss Tree.mkv", pages: "1–49 (جرد V1)", confidence: "مرجع V1", note: "دليل للتنقل ونماذج BSS. افتح نفس العميل وانتقل من السجل إلى الطلب أو التذكرة." },
  basics: { title: "Network Fundamentals", day: "02", confidence: "فهرس + شرح تدريبي", note: "الـONT يستقبل الألياف. مؤشرات LOS وPON ونتيجة الاختبار السلكي تساعدك تفرق بين عطل وصلة ومشكلة استخدام." },
  fvAvailability: { title: "Fixed Voice · Availability & Registration", day: "03", pdf: "03-Check Availability.pdf", video: "Day_3.mkv", confidence: "مرجع V1", note: "فرّق بين التغطية وطلب التسجيل. طلب جديد يمر على مراجعة الجاهزية قبل متابعة التركيب." },
  fvSetup: { title: "Fixed Voice · Installation Follow Up", day: "04", pdf: "03-FV Installation Follow up.pdf", video: "Day_4.mkv", confidence: "مرجع V1", note: "ابدأ بحالة الأوردر والمرحلة الحالية. اقرأ نوع التوصيل قبل مقارنة مواعيد التركيب أو تعديل الطلب." },
  orders: { title: "OM Tool", day: "04", pdf: "05-FV-OM Tool.pdf", video: "Day_4.mkv", confidence: "مرجع V1", note: "البحث عن الأوردر يعرض المرحلة الحالية وحالة الطلب والتعليقات. قرار المتابعة يتغير حسب الـActivity." },
  signup: { title: "FBB · New Account", day: "05", pdf: "03-FBB-New Account.pdf", video: "Day_5.mkv", confidence: "مرجع V1", note: "راجع الاستحقاقات على الخط، وتوفر الخدمة، والتقنية والسرعة المؤهلة قبل اختيار باقة أو تسجيل طلب." },
  cst: { title: "CST360 · Fast Info & Actions", day: "05", pdf: "09-CST360.pdf", video: "Day_5.mkv", confidence: "مرجع V1", note: "CST360 يعرض حالة الخدمة والسرعات والاستهلاك. Port Actions يختلف حسب التقنية. NST يوضح الـAAA والـLDAP والـLogs." },
  bss: { title: "FBB · BSS Tool", day: "05", pdf: "10-FBB-BSS Tool.pdf", video: "Day_5.mkv", confidence: "مرجع V1", note: "BSS يجمع الخدمة وطلبات الخدمة والفواتير. ابدأ بالسجل الذي يخص رقم الخدمة واترك اختيار نوع الطلب حتى تعرف مسار المشكلة." },
  speed: { title: "FBB · Change Speed", day: "06", pdf: "04-FBB-Change Speed.pdf", video: "Day_6.mkv", confidence: "مرجع V1", note: "راجع دعم Port وCard، وقارن الباقتين، وحدد موقع الطلب من Due Date. استعمل تغيير العرض عندما ينطبق سيناريو الشريحة." },
  location: { title: "Change Location and Ownership", day: "06", pdf: "08-Change Location and Ownership.pdf", video: "Day_6.mkv", confidence: "تعارض في المرجع", note: "فرّق بين نقل عنوان الخط ونقل ملكيته. نقل بين المحافظات يحتاج مرجعًا معتمدًا يحسم النصين المتعارضين." },
  retention: { title: "Cancellation & Retention", day: "06", pdf: "15-Cancellation.pdf", video: "Day_6.mkv", confidence: "تعارض في المرجع", note: "اقرأ مرحلة الإلغاء أولًا. قنوات توفر Retention Offer لها صياغات متعارضة في المادة المتاحة." },
  usage: { title: "FBB Usage", day: "06", pdf: "12-FBB-Usage.pdf", video: "Day_6.mkv", seconds: 254.554, pages: "20", confidence: "معاينة لقطة مباشرة", note: "العداد 20/20 ظاهر مع سلايد THANK YOU في التسجيل. مراجعة الـPDF الأصلي كاملة ما زالت مطلوبة." },
  billing: { title: "Banking Actions & Rules", day: "07", video: "2026-12-05 22-56-27(1).mkv", confidence: "تغطية جزئية", note: "حدد قناة الدفع والمرجع، ثم راجع ظهور العملية في الحساب قبل فتح Payment Not Clear." },
  tickets: { title: "TTS Tool & Case Detection", day: "08", video: "2026-12-05 23-21-46(1).mkv", confidence: "تغطية جزئية", note: "استخدم Ticket Number للعثور على التذكرة، واقرأ الحالة والتحديثات قبل إنشاء سجل جديد أو تعديله." },
  ttsSearchEvidence: { title: "TTS · Search on TTS", day: "08", pdf: "07-TTS tool part 1.pdf", video: "2026-12-05 23-21-46(1).mkv", seconds: 109.254, pages: "4–5", confidence: "معاينة لقطتين", note: "Quick Search يظهر أنواع البحث الستة. بعد اختيار المفتاح وإدخاله ثم Search تظهر النتائج." },
  ttsTitleEvidence: { title: "TTS · Ticket Title", day: "08", pdf: "07-TTS tool part 1.pdf", video: "2026-12-05 23-21-46(1).mkv", seconds: 114.954, pages: "5–6", confidence: "معاينة لقطتين", note: "صفحة النتائج تسمي عمود Ticket Title وتوضح الضغط على اسم الشكوى لفتح تفاصيلها." },
  ttsLogEvidence: { title: "TTS · Item Logs", day: "08", pdf: "07-TTS tool part 1.pdf", video: "2026-12-05 23-21-46(1).mkv", seconds: 125.154, pages: "6–7", confidence: "معاينة لقطتين", note: "Item Logs داخل تفاصيل التذكرة يعرض التحديثات. لاحظ أمثلة Group Of وTicket Info في الصفحة التالية." },
  ttsStatusEvidence: { title: "TTS · Ticket Status", day: "08", pdf: "07-TTS tool part 1.pdf", video: "2026-12-05 23-21-46(1).mkv", seconds: 202.754, pages: "19", confidence: "معاينة لقطة مباشرة", note: "تظهر حالات Open وWaiting for response وWaiting for research وWaiting for customer وWaiting for IT وClosed." },
  ttsUpdateEvidence: { title: "TTS · Updating Tickets", day: "08", pdf: "07-TTS tool part 1.pdf", video: "2026-12-05 23-21-46(1).mkv", seconds: 144.354, pages: "8", confidence: "معاينة لقطة مباشرة", note: "التذكرة المفتوحة تعرض Add Log Entry وزر Update. الحالة الناتجة بعد الضغط تحتاج لقطة لاحقة." },
  ttsAssignEvidence: { title: "TTS · Supporter Group", day: "08", pdf: "07-TTS tool part 1.pdf", video: "2026-12-05 23-21-46(1).mkv", seconds: 152.854, pages: "9", confidence: "معاينة لقطة مباشرة", note: "تظهر قائمة Supporter Group وحقل Ticket Manager. قائمة فرق المحاكي تجريبية." },
  assiaClearEvidence: { title: "ASSIA · Clear view", day: "08", pdf: "11-ASSIA.pdf", video: "2026-12-05 23-21-46(1).mkv", seconds: 410.721, pages: "20", confidence: "معاينة لقطة مباشرة", note: "تظهر Clear view وLine Details في المثال. شرط ووجهة الانتقال من واجهة GPON يظلان قيد المراجعة." },
  hdm: { title: "HDM · CPE and Wireless", day: "08", confidence: "تمرين مستند إلى ملاحظات التدريب", note: "تدرّب على التحقق قبل تغيير الإعدادات، ثم ميّز بين No WLAN Detected وUnable to Connect to Wireless." },
  logical9: { title: "Logical Instability & Slowness", day: "09", video: "Day_9.mkv", confidence: "تغطية جزئية", note: "ابدأ بالـLogical Verification وافحص الـLogs. فرّق بين سرعة التشغيل والسرعة المتاحة للعميل بعد حالة الباقة." },
  installation: { title: "Follow New Subscription", day: "10", pdf: "09-Follow New Subscription.pdf", video: "10(1).mkv", seconds: 27, pages: "4", confidence: "سلايد محددة في ملاحظات V1", note: "راجع FV وFBB في OM. في مثال التعاقد الجديد ينتظر FBB اكتمال FV، وتتبع Survey وHome Visit حسب المرحلة." },
  cstOrders: { title: "CST360 · OM Tab / Billing Tab", day: "05", pdf: "09-CST360.pdf", video: "Day_5.mkv", seconds: 313, pages: "24", confidence: "معاينة لقطة مباشرة", note: "تظهر شاشة قائمة أوامر العميل وتبويب الفوترة. في التمرين تظهر الأوامر الخاصة بالعميل المحدد فقط." },
  cstRequests: { title: "CST360 · TT Tab / SR Tab", day: "05", pdf: "09-CST360.pdf", video: "Day_5.mkv", seconds: 323, pages: "27", confidence: "معاينة لقطة مباشرة", note: "التبويبان يعرضان تذاكر BSS وطلبات الخدمة المرتبطة بصاحب الخط." },
  cstHistory: { title: "CST360 · TTS Tab / BSS Order Tab", day: "05", pdf: "09-CST360.pdf", video: "Day_5.mkv", seconds: 332, pages: "29–30", confidence: "معاينة لقطتين مباشرتين", note: "TTS Tab لعرض الشكاوى الفنية، وBSS Order Tab يعرض سجل الأوامر. السلايد التالية تعرض فتح تفاصيل الأوردر من الصف." },
  cstHistoryDetails: { title: "CST360 · Historical BSS order details", day: "05", pdf: "09-CST360.pdf", video: "Day_5.mkv", seconds: 336, pages: "30", confidence: "معاينة لقطة مباشرة", note: "السلايد تعرض صف الطلب وزر التفاصيل بجانبه ثم قائمة Historical BSS order details أسفل الشاشة." },
  hdmView: { title: "CST360 · HDM device and WLAN actions", day: "05", pdf: "09-CST360.pdf", video: "Day_5.mkv", seconds: 356, pages: "35", confidence: "معاينة لقطة مباشرة", note: "قائمة HDM في التسجيل تتضمن Get device basic info وGet number of connected devices وGet WLAN list." },
  cstDefinition: {"title": "CST360 · Definition", "day": "05", "pdf": "09-CST360.pdf", "video": "Day_5.mkv", "seconds": 248.754, "pages": "3", "confidence": "معاينة لقطة مباشرة", "note": "يعرض المثال وسيلة البحث عن المشترك، واختيار نوع الـProfile، وموضع Advanced Search بعد تسجيل الدخول."},
  cstUsageDetails: {"title": "CST360 · Check Details", "day": "05", "pdf": "09-CST360.pdf", "video": "Day_5.mkv", "seconds": 255.054, "pages": "5", "confidence": "معاينة لقطة مباشرة", "note": "السلايد تشير إلى زر Check Details وتعرض نتيجة Usage details. القيم في المحاكي تخص السجل التجريبي."},
  cstFastInfo: {"title": "CST360 · Fast Info Tab", "day": "05", "pdf": "09-CST360.pdf", "video": "Day_5.mkv", "seconds": 307.654, "pages": "22", "confidence": "معاينة لقطة مباشرة", "note": "Fast Info Tab تعرض Subscriber Information وSubscription Information. معلومات الحساب الخاصة لا تُنسخ إلى المحاكي."},
  cstSuperAgent: {"title": "CST360 · Super Agent", "day": "05", "pdf": "09-CST360.pdf", "video": "Day_5.mkv", "seconds": 341.054, "pages": "31", "confidence": "معاينة لقطة مباشرة", "note": "السلايد تعرض Super Agent panel وتبين أسماء إجراءات مثل Get suspension history."},
  cstPortList: {"title": "CST360 · Port Actions", "day": "05", "pdf": "09-CST360.pdf", "video": "Day_5.mkv", "seconds": 348.721, "pages": "33", "confidence": "معاينة لقطة مباشرة", "note": "تظهر أسماء Get online service وGet mac address وGet customer IP وRestart port. الشريحة تعرض قائمة الإجراءات فقط لهذه الأزرار."},
  cstAdvanced: {"title": "CST360 · Advanced Search", "day": "05", "pdf": "09-CST360.pdf", "video": "Day_5.mkv", "seconds": 362.721, "pages": "37", "confidence": "معاينة لقطة مباشرة", "note": "القائمة تظهر Customer number وUsername وWAN IP وONT serial وSubscriber database logs. شكل نتائج البحث يختلف حسب الإجراء."},
  cstAvailability: {"title": "CST360 · Check availability", "day": "05", "pdf": "09-CST360.pdf", "video": "Day_5.mkv", "seconds": 369.121, "pages": "39", "confidence": "معاينة لقطة مباشرة", "note": "الصورة تظهر زر Check availability داخل Advanced Search ثم لوحة النتائج، بما فيها نوع البورت والسرعة المتوقعة."},
  nstEvidence: { title: "NST · Query AAA Session", day: "11", pdf: "09-CST360.pdf", video: "Day_5.mkv", seconds: 359, pages: "36", confidence: "معاينة لقطة مباشرة", note: "افحص وجود جلسة واحصل على WAN IP من AAA. أماكن خيارات LDAP Profile وSession Logs الأصلية تحتاج مطابقة واجهة أخرى." },
  outageDecision: { title: "Outage · How To Detect Global", day: "11", pdf: "04-Outage.pdf", video: "11(1).mkv", seconds: 101, pages: "16", confidence: "معاينة لقطة مباشرة", note: "وجود خط In Service على نفس البورت يوجه للمسار الفردي. عند عدم وجود خط يعمل، مثال خطين متأثرين فردي، وثلاثة فأكثر جماعي. تُراجع المطابقة قبل إضافة IR Record." },
  outageRecord: { title: "Outage · FTTH Global Add new record", day: "11", pdf: "04-Outage.pdf", video: "11(1).mkv", seconds: 105, pages: "17", confidence: "معاينة لقطة مباشرة", note: "يظهر نموذج إضافة IR Record. المحاكي يستخدم Host Name وOLT port وعدد الخطوط كبيانات تجريبية محلية." },
  adfStatus: { title: "ADF · Status Code", day: "11", pdf: "12-ADF.pdf", video: "11(1).mkv", seconds: 259, pages: "11", confidence: "معاينة لقطة مباشرة", note: "Status Code يشرح مرحلة تذكرة ADF. مثال الكود 633 هو FTTH-Visit Scheduled." },
  adfClose: { title: "ADF · Close Code", day: "11", pdf: "12-ADF.pdf", video: "11(1).mkv", seconds: 267, pages: "14", confidence: "معاينة لقطة مباشرة", note: "Close Code يوضح نتيجة إغلاق تذكرة ADF. الكود 95 يشير إلى Customer postponed visit." },
  duplicatedOnt: { title: "Duplicated ONT ID · TTS Action", day: "14", pdf: "02-System Handling.pdf", video: "14(1).mkv", seconds: 20, pages: "13", confidence: "معاينة لقطة مباشرة", note: "تختلف قيمة Serial بين قراءتي CST360 في المثال. في TTS يظهر العنوان Duplicated ONT ID والمشكلة WCAP والحالة Open والفريق FTTH Field Support." },
  outage: { title: "Outage · CST360 and IR", day: "11", pdf: "04-Outage.pdf", video: "11(1).mkv", seconds: 101, pages: "16", confidence: "سلايد محددة في ملاحظات V1", note: "طابق Hostname والبورت بين الأدوات. وجود خطوط أخرى متأثرة أو خط ما زال يعمل يغيّر قرار Individual / Global." },
  voice: { title: "Voice Cases · UNMS", day: "11", pdf: "06-Voice cases.pdf", video: "11(1).mkv", pages: "3 (جرد V1)", confidence: "مرجع V1", note: "في عطل Voice Only مع Data شغالة، راجع الفواتير وبورت الهاتف قبل مسار صوت FTTH." },
  adf: { title: "ADF · Codes & Follow-up", day: "11", pdf: "12-ADF.pdf", video: "11(1).mkv", seconds: 260, pages: "11–12", confidence: "سلايد محددة في ملاحظات V1", note: "Status Code يصف مرحلة التذكرة وClose Code يصف نتيجة الغلق. الرقم الواحد ممكن يكون له معنى مختلف بين الجدولين." },
  down: { title: "Data and Voice Down", day: "12", pdf: "02-Data and Voice Down.pdf", video: "12(1).mkv", seconds: 12, pages: "6", confidence: "سلايد محددة في ملاحظات V1", note: "لو LOS أحمر وPON مطفّية، راجع الفاتورة والـOutage ونوع الموقع قبل مسار العطل الفردي." },
  attenuation: { title: "High Attenuation", day: "12", pdf: "05-High Attenuation.pdf", video: "12(1).mkv", seconds: 49, pages: "6–7", confidence: "سلايد محددة في ملاحظات V1", note: "راجع Clear View وحالة الجهاز. لو ASSIA غير مدعومة، افحص RX من CST360. مثال ‎−25 dBm خارج المدى في السلايد." },
  wcap: { title: "WCAP / PON Flapping", day: "12", pdf: "07-WCAP.pdf", video: "12(1).mkv", seconds: 80, pages: "4", confidence: "سلايد محددة في ملاحظات V1", note: "LOS Off وPON Blinking يفتحوا الفحص. الـMigration وحالة الـLogs يفرقوا بين WCAP وHigh Attenuation." },
  browsing: { title: "Browsing Cases", day: "13", pdf: "02-Browsing Cases.pdf", video: "13(1).mkv", seconds: 12, pages: "5–8", confidence: "سلايد محددة في ملاحظات V1", note: "حدّد All Sites أو مواقع بعينها، وافحص الاتصال والسجل. Reject: Wrong NAS Port ID مسار منفصل حسب حالة PON والـMigration." },
  slow: { title: "Slowness", day: "13", pdf: "08-Speed.pdf", video: "13(1).mkv", seconds: 51, pages: "8", confidence: "سلايد محددة في ملاحظات V1", note: "فرّق بين نفاد الكوتة وبطء الخدمة. افحص سرعة الخط والاختبار السلكي قبل اختيار مسار التصعيد." },
  ip: { title: "Unable to Obtain IP", day: "13", pdf: "09-Unable to obtain.pdf", video: "13(1).mkv", seconds: 89, pages: "6–8", confidence: "سلايد محددة في ملاحظات V1", note: "ابدأ بـAAA وSession Logs. تحديث Missing Configuration له مسار يختلف عن طلب ضبط LDAP أو مشكلة GPON عامة." },
  gaming: { title: "Unsupported Cases, Gaming & IoT", day: "13", pdf: "15-Unsupported Cases, Gaming Process & IOT.pdf", video: "13(1).mkv", seconds: 176, pages: "13", confidence: "سلايد محددة في ملاحظات V1", note: "افصل سوء أداء الخدمة نفسها عن مشكلة Gaming / IoT فقط. راجع تاريخ نتيجة Clear View قبل الاعتماد عليها." },
  system: { title: "System Handling", day: "14", pdf: "02-System Handling.pdf", video: "14(1).mkv", seconds: 19, pages: "12–13", confidence: "سلايد محددة في ملاحظات V1", note: "قارن الـONT Serial الظاهر في Get all online values بالـSerial المسجل على البورت." },
  cancel: { title: "Cancellation & Concession", day: "14", pdf: "03-Cancellation & Concession.pdf", video: "14(1).mkv", seconds: 51, pages: "11", confidence: "سلايد محددة في ملاحظات V1", note: "السلايد تربط تسليم رقم الإلغاء بالوصول إلى Call Back to CRM. راجع PONR قبل أي تعديل في الأوردر." },
  life: { title: "WE Life", day: "14", pdf: "05-WE Life.pdf", video: "14(1).mkv", seconds: 92, pages: "9", confidence: "سلايد محددة في ملاحظات V1", note: "راجع Postpaid وشروط ATP & Deposit. حالة العميل الحالي تؤثر في مسار التأمين في مثال السلايد." },
  iptv: { title: "IPTV · Eligibility & Add-ons", day: "14", pdf: "08-IPTV Add-ons.pdf", video: "14(1).mkv", seconds: 134, pages: "4، 7", confidence: "سلايد محددة في ملاحظات V1", note: "التقنية والسرعة المؤهلة تحدد مسار IPTV. كل شاشة تستخدم STB. فرّق بين حد الأهلية والاستثناء الوارد في السلايد." },
  wikiLandline: { title: "Wiki · Landline", day: "Guide", pdf: "landline.pdf", video: "2026-12-13 15-22-32.mkv", seconds: 31, pages: "19، 38، 44، 72", confidence: "لقطات قوائم معاينة", note: "القوائم الظاهرة تشمل New Subscription process وRequests وBilling وTools. عناصر القائمة التي لم تظهر صفحاتها مدرجة للمراجعة." },
  wikiSales: { title: "Wiki · Non-Technical", day: "Guide", pdf: "Non-Technical.pdf", video: "2026-12-13 15-22-32.mkv", seconds: 259, pages: "29، 37", confidence: "لقطات قوائم معاينة", note: "ظهر فرع Billing وعناصر Requests ومنها Concession وCancellation وChange Data." },
  wikiTech: { title: "Wiki · Technical", day: "Guide", pdf: "Technical.pdf", video: "2026-12-13 15-22-32.mkv", seconds: 354, pages: "15، 26", confidence: "لقطات قوائم معاينة", note: "ظهر تنظيم Technical حسب Physical Cases وLogical Cases وSystem Handling وVisits وOutages وأقسام الأدوات." },
  wikiFtth: { title: "Wiki FTTH Simulator", day: "Guide", pdf: "WIKI FTTH Simulator.pdf", video: "2026-12-13 15-22-32.mkv", seconds: 489, pages: "3، 29، 31", confidence: "لقطات قوائم معاينة", note: "تظهر تبويبات Technical وNon Technical وInstallation وWIKI Guide. قائمة Requests الظاهرة فيها Concession وChange phone number وCancellation Request وForced Cancellation." },
  concession: { title: "Tech-Concession", day: "15", confidence: "فهرس وتغطية أولية", note: "مسار مفهرس للمراجعة. خطوات التشغيل التي لم تظهر بوضوح تحتاج الرجوع للتسجيل الأصلي." }
};

window.FtthConflicts = [
  { id: "R1", title: "Change Location بين المحافظات", source: "location", a: "موضع يفيد بأن النقل بين محافظتين غير متاح.", b: "موضع لاحق يفيد بأن النقل بين محافظتين متاح.", result: "غير محسوم", effect: "المحاكي يوقف تقديم نتيجة أهلية للنقل بين المحافظات." },
  { id: "R2", title: "قنوات Retention Offer", source: "retention", a: "موضع يستبعد القناة الهاتفية والرقمية من الإتاحة الحالية.", b: "موضع يصف مسارًا لعملاء WE App / E-Care Account Only.", result: "غير محسوم", effect: "المحاكي لا يَعِد بعرض Retention لأي قناة." },
  { id: "R3", title: "الحد الأعلى لـ RX", source: "attenuation", a: "ملخص السلايد يعرض ‎−11.1 dBm.", b: "مفتاح سؤال يعرض ‎−11.01 dBm.", result: "اختلاف صياغة", effect: "التدريب يستخدم قراءة ‎−25 dBm الواضحة ويترك الحالات الحدّية للمراجعة." },
  { id: "G1", title: "FBB Usage · Page 20", source: "usage", a: "ظهر 20/20 مع سلايد THANK YOU عند 04:14.554 في التسجيل.", b: "V1 أكد ظهور 19 صفحة من التسجيل.", result: "غُطيت في التسجيل", effect: "اللقطة تثبت ظهور الصفحة الأخيرة. مراجعتها في PDF الأصلي ما زالت مطلوبة." }
];

window.FtthCatalog = [
  ["01", "Induction / Soft Skills"], ["02", "Network Fundamentals"], ["03", "Fixed Voice Part 1"],
  ["04", "Fixed Voice Part 2"], ["05", "New Subscription"], ["06", "Customer Requests"],
  ["07", "Billing"], ["08", "Tools"], ["09", "Logical Instability & Slowness"],
  ["10", "FTTH Installation"], ["11", "FTTH Tools"], ["12", "FTTH Physical Cases"],
  ["13", "FTTH Logical Cases"], ["14", "FTTH Requests"], ["15", "Tech-Concession"]
];


window.FtthWiki = {
  Landline: { source: "wikiLandline", groups: [
    ["New Subscription process", [["New Registration", "subscription"], ["Required Papers"], ["Subscription methods"], ["Check Availability", "subscription"], ["FV Form"], ["Contracting Notification"]]],
    ["Requests", [["Change Line Category"], ["Change Offering", "requests"], ["Modify Mobile Number", "requests"], ["Cancellation", "requests"], ["Barring"], ["Suspension"], ["Change Phone Number", "requests"], ["Change Location", "requests"], ["Change Ownership", "requests"], ["Usage Details", "customer"]]],
    ["Billing", [["Payment Methods", "billing"], ["Cash Payment Max Limit", "billing"], ["Detailed Bills", "billing"], ["Billing Adjustment"]]],
    ["Tools", [["OSS (One stop shop)"], ["OM System", "om"], ["BSS", "bss"], ["ADF", "other"]]]
  ] },
  "Non-Technical": { source: "wikiSales", groups: [
    ["Billing", [["Payment Methods", "billing"], ["Payment Follow up", "billing"], ["Billing Inquiry", "billing"]]],
    ["Requests", [["Concession", "", "concession"], ["Change speed Request", "requests"], ["Cancellation", "requests"], ["Change phone number (CRM)", "requests"], ["Change Data", "requests"], ["Suspension"], ["Reactivation"]]]
  ] },
  Technical: { source: "wikiTech", groups: [
    ["Cases", [["Physical Cases", "physical"], ["Logical Cases", "logical"], ["System Handling", "", "system"], ["Visits"], ["Outages", "", "outage"], ["Unsupported Services", "", "gaming"]]],
    ["Business Process", [["General Information"], ["System Process"], ["Follow up & Call back Process"], ["General Process"], ["Troubleshooting Process", "logical"], ["Verification Rules"], ["Gaming Process for FL & Digital Teams", "", "gaming"]]],
    ["Service/Products", [["WiFi Calling Service"], ["WE Services"], ["VAS"], ["Family Service"]]]
  ] },
  FTTH: { source: "wikiFtth", groups: [
    ["Technical", [["Physical Cases", "physical"], ["Logical Cases", "logical"]]],
    ["Non Technical · Sales New", [["New Subscription", "subscription"], ["ONT Required Papers"], ["ONT Delivery"]]],
    ["Non Technical · Requests", [["Concession", "", "concession"], ["Change phone number", "requests"], ["Cancellation Request", "requests"], ["Forced Cancellation"]]],
    ["Installation", [["Order Follow-up", "om", "installation"]]],
    ["WIKI Guide", [["WIKI FTTH Simulator", "", "wikiFtth"]]]
  ] }
};
