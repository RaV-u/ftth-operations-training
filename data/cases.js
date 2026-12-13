"use strict";

window.FtthCases = [
  {
    id: "instability", title: "Logical Instability", type: "Logical", customer: "LAB-002", level: "متوسط",
    brief: "العميل بيقول إن الإنترنت بيفصل ويرجع. الـPON ثابتة وLOS مطفّية أثناء المكالمة.",
    steps: [
      ["تبدأ بإيه؟", [["Logical Verification", true], ["فتح ADF فورًا"], ["تغيير الباقة"]], "تحقق من حالة الخدمة والباقة والـPool قبل خطوات التشخيص.", "cst", "logical9"],
      ["تراجع إيه عشان تعرف تكرار الفصل؟", [["Session Logs وClear View", true], ["Renewal Date فقط"], ["سجل الدفع فقط"]], "توقيت الـLogs ونتيجة Clear View بيساعدوك تميّز الانقطاع المنطقي من عدم استقرار الوصلة.", "assia", "logical9"],
      ["العطل لسه قائم بعد الخطوات، والفحص أكد إنه Logical. تروح لفين؟", [["NOC", true], ["FO-Fiber"], ["Billing"]], "التصعيد للـNOC في حالة Logical Instability المستمرة وفق مسار التدريب.", "tts", "logical9"]
    ]
  },
  {
    id: "all-sites", title: "Browsing All Sites", type: "Logical", customer: "LAB-002", level: "متوسط",
    brief: "الخط متصل لكن كل المواقع مش بتفتح. الجهاز داخل على شبكة العميل وPON ثابتة.",
    steps: [
      ["تحدد نطاق العطل إزاي؟", [["تجربة أكثر من موقع واتصال سلكي", true], ["تغيير رقم الخط"], ["إغلاق الحالة دون اختبار"]], "الاختبار يثبت إن الحالة All Sites ويقلل احتمال مشكلة Wireless أو Access Point.", "logical", "browsing"],
      ["لو Reject: Wrong NAS Port ID ظاهر، قبل التصعيد تراجع إيه؟", [["PON والـMigration ثم مسار Update NAS Port ID", true], ["الصلاحيات المالية"], ["نوع STB"]], "الـPON غير الثابتة تفتح فرع WCAP. عند الثبات راجع حالة الـMigration وإتاحة المسار المناسب.", "cst", "browsing"],
      ["لو التصفح اشتغل بعد الإجراء، تعمل إيه؟", [["تسجّل نتيجة الفحص في SR", true], ["تفتح تذكرة Field Support تلقائيًا"], ["تنشئ Cancellation"]], "سجّل الإجراء والنتيجة في SR إذا اختفى العطل وفق المثال.", "sr", "browsing"]
    ]
  },
  {
    id: "physical-instability", title: "Physical Instability", type: "Physical", customer: "LAB-003", level: "متوسط",
    brief: "العميل لاحظ إن LOS بتنور وتطفي، وقراءة اللحظة مستقرة. محتاج توثّق Follow Up.",
    steps: [
      ["تسأل عن إيه قبل تحديد المشكلة؟", [["تغير LOS وPON وحالة الخدمة", true], ["اسم الـSSID فقط"], ["تاريخ تجديد الباقة فقط"]], "التغيّر مع الوقت مهم حتى لو قراءة القياس وقت المكالمة طبيعية.", "physical", "attenuation"],
      ["تبدأ نموذج التوثيق منين؟", [["BSS → Service Request", true], ["Payment Query"], ["OM → Cancellation"]], "افتح نموذج Service Request المرتبط بالعميل.", "bss", "tree"],
      ["تختار أي تصنيف في نموذج المحاكي؟", [["FBB Tech Problem → Physical Cases → Physical Instability → Follow Up", true], ["Logical Cases → Browsing"], ["Fixed Voice → Activation"]], "ده مسار Follow Up الموضح في دليل BSS Tree.", "sr", "tree"]
    ]
  },
  {
    id: "attenuation", title: "High Attenuation", type: "Physical", customer: "LAB-003", level: "متوسط",
    brief: "ASSIA مش متاحة في مثال التدريب، والـONT شغّال. قراءة RX من البورت ‎−25 dBm.",
    steps: [
      ["تطلع RX من أنهي إجراء؟", [["Get port Attenuation", true], ["Get Customer IP"], ["LDAP Profile"]], "CST360 يعرض RX في Get port Attenuation في الفرع ده.", "cst", "attenuation"],
      ["إيه دلالة ‎−25 dBm في المثال؟", [["قراءة خارج المدى وتدخل مسار High Attenuation", true], ["قراءة طبيعية تمامًا"], ["دليل على نفاد الكوتة"]], "ارجع للسلايد ص6–7. المقدار هنا بعيد عن منطقة الاختلاف بين الحدين المدوّنين.", "physical", "attenuation"]
    ]
  },
  {
    id: "wcap", title: "WCAP", type: "Physical", customer: "LAB-003", level: "متقدم",
    brief: "LOS مطفّية وPON بتومض باستمرار. الفاتورة متسددة، مفيش Outage أو Migration، وآخر Log هو Wrong NAS Port ID.",
    steps: [
      ["تفتح أنهي مسار للفحص؟", [["PON Flapping / WCAP", true], ["Wireless"], ["Payment Not Clear"]], "حالة اللمبات نقطة بداية. راجع الـLogs وحالة الـMigration قبل تحديد الإجراء النهائي.", "physical", "wcap"],
      ["تصنيف الفرع بعد مراجعة الـLogs؟", [["Escalate WCAP", true], ["High Attenuation في كل الحالات"], ["Change Package"]], "مع عدم وجود Migration وآخر Log من نوع Wrong NAS Port ID، شجرة التدريب تشير إلى WCAP.", "cst", "wcap"]
    ]
  },
  {
    id: "speed-change", title: "Change Speed", type: "Requests", customer: "LAB-001", level: "أساسي",
    brief: "عميل FBB عاوز يزوّد السرعة قبل التجديد. الخط شغّال والبورت عنده سعة كافية في الحالة التجريبية.",
    steps: [
      ["أول معلومة تقارنها بالسرعة المطلوبة؟", [["السرعة المؤهلة وقدرة Port / Card", true], ["اسم الموظف"], ["حالة آخر تذكرة مغلقة"]], "افحص قدرة البورت والكارت قبل تحديد إجراء تغيير الباقة.", "customer", "speed"],
      ["البورت والكارت بيشيلوا السرعة الجديدة. تكمل بإيه؟", [["مقارنة الباقة الحالية والجديدة وتوقيت Due Date", true], ["إنشاء عطل فيزيائي"], ["إلغاء الخدمة الحالية"]], "فرق السعر وتوقيت الطلب يفرقوا المسار قبل إجراء Change Offering.", "requests", "speed"]
    ]
  },
  {
    id: "move", title: "Change Location", type: "Requests", customer: "LAB-006", level: "متوسط",
    brief: "العميل عاوز ينقل الخط لمحافظة تانية. أثناء المراجعة لقيت صياغتين مختلفتين عن النقل بين المحافظات.",
    steps: [
      ["ده طلب إيه؟", [["Change Location", true], ["Change Ownership"], ["Change Phone Number"]], "تغيير العنوان وتغيير صاحب التعاقد عمليتان مختلفتان.", "requests", "location"],
      ["تأكد للعميل إن النقل بين المحافظات متاح؟", [["أوقف قرار الأهلية لحين الرجوع لمرجع معتمد", true], ["أؤكد إنه متاح في كل الحالات"], ["أؤكد إنه مرفوض في كل الحالات"]], "المادة المتاحة فيها تعارض. راجع Source Conflicts قبل إبلاغ العميل بسياسة محددة.", "conflicts", "location"]
    ]
  },
  {
    id: "payment", title: "Payment Not Clear", type: "Billing", customer: "LAB-004", level: "أساسي",
    brief: "العميل بيقول إنه دفع، بس الدفع مش ظاهر عنده. معاه رقم العملية التجريبي PAY-004.",
    steps: [
      ["تبدأ منين؟", [["Payment Query برقم المرجع والقناة", true], ["تفتح شكوى Physical"], ["تطلب إعادة الدفع فورًا"]], "رقم المرجع والقناة بيساعدوك تتأكد إن العملية تخص الحساب.", "billing", "billing"],
      ["العملية لسه غير ظاهرة والمرجع صحيح. تختار إيه في اللاب؟", [["تسجيل Payment Not Clear", true], ["Restart Port"], ["رفع سرعة العميل"]], "سجل مرجع العملية وحالتها في نموذج التدريب قبل المتابعة.", "billing", "billing"]
    ]
  },
  {
    id: "delay", title: "Installation Delay", type: "Orders", customer: "LAB-005", level: "متوسط",
    brief: "العميل عنده طلب تركيب جديد. عدى وقت المتابعة، ولسه عنده أوردر FV وأوردر FBB مرتبطين.",
    steps: [
      ["تفتح إيه عشان تحدد سبب التأخير؟", [["Order Query وتراجع Current Activity وOrder Status", true], ["Wireless Configuration"], ["Services Usage"]], "راجع الأوردرين والمرحلة الحالية والتعليق قبل تحديد إجراء المتابعة.", "om", "installation"],
      ["الـFV لسه في Survey في الحالة دي. إيه اللي يحصل لـFBB؟", [["أراجع تبعية FBB لأمر FV وأتابع المرحلة المفتوحة", true], ["أقفل FBB على إنه Completed"], ["أصدر Cancellation Number"]], "في حالة التركيب المعروضة ينتظر FBB اكتمال FV. تابع مصدر التأخير في المرحلة الصحيحة.", "om", "installation"]
    ]
  },
  {
    id: "cancel", title: "Cancellation", type: "Requests", customer: "LAB-006", level: "متوسط",
    brief: "العميل عايز ينتقل لمزود آخر. أوردر الإلغاء موجود ورقم الإلغاء لسه ما اتسلّمش.",
    steps: [
      ["الأوردر لسه قبل Call Back to CRM. الإجراء المناسب؟", [["تابع Order Status وPONR قبل إعطاء الرقم", true], ["سلّم رقم الإلغاء فورًا"], ["اعمل Restart ONT"]], "السلايد تربط تسليم الرقم بوصول طلب الإلغاء إلى Call Back to CRM في المثال.", "om", "cancel"],
      ["بعد الوصول للمرحلة المطلوبة، المعلومة اللي بتأكدها؟", [["راجع الـActivity وحالة طلب الإلغاء على OM", true], ["اقرأ سرعة الباقة فقط"], ["افتح SR Physical Cases"]], "تأكد من مرحلة طلب الإلغاء نفسه قبل إبلاغ العميل.", "requests", "cancel"]
    ]
  },
  {
    id: "voice-only", title: "FTTH Voice Only Down", type: "Fixed Voice", customer: "LAB-007", level: "أساسي",
    brief: "الإنترنت شغّال، لكن التليفون الأرضي على الـONT مفيهوش حرارة.",
    steps: [
      ["تحدد نطاق المشكلة إزاي؟", [["راجع الفواتير وتوصيل التليفون ببورت الـONT الصحيح", true], ["افترض إن الداتا واقعة كمان"], ["ابدأ بحساب استهلاك IPTV"]], "الخدمة الصوتية وحدها تحتاج تأكيد البورت وحالة الخط قبل التصعيد.", "other", "voice"],
      ["أنهي أداة متابعة في الحالة دي؟", [["UNMS", true], ["NST IPTV"], ["Payment Query"]], "UNMS مرتبط بمسار Voice Only في مرجع FTTH Tools.", "other", "voice"]
    ]
  },
  {
    id: "iptv", title: "IPTV · Two TVs", type: "IPTV", customer: "LAB-001", level: "أساسي",
    brief: "عميل FTTH سأل عن تشغيل IPTV على شاشتين.",
    steps: [
      ["تراجع إيه قبل تجهيز الباقة؟", [["Access Technology واشتراك العميل", true], ["تفتح تذكرة High Attenuation"], ["تعمل Change Ownership"]], "تعرف نوع التقنية والاشتراك قبل تحديد مسار IPTV.", "other", "iptv"],
      ["كام STB في مثال شاشتين؟", [["2 STB", true], ["1 STB لكل الشاشات"], ["0 STB"]], "حسب نموذج التثبيت، لكل شاشة جهاز STB.", "other", "iptv"]
    ]
  },
  {
    id: "wireless", title: "Unable to Connect to Wireless", type: "Tools", customer: "LAB-008", level: "أساسي",
    brief: "اسم شبكة الـWi-Fi ظاهر لكن الجهاز مش قادر يتصل. المتصل بيطلب تعديل بيانات الـWi-Fi.",
    steps: [
      ["إيه الوصف الأنسب؟", [["Unable to Connect to Wireless", true], ["No WLAN Detected"], ["Data & Voice Down"]], "اسم الشبكة ظاهر، فالمشكلة في الانضمام للشبكة.", "hdm", "hdm"],
      ["قبل تغيير الإعدادات تعمل إيه؟", [["تراجع التحقق المطلوب للطلب", true], ["تشارك أي كلمة مرور قديمة"], ["تعمل إلغاء للخط"]], "ابدأ بالـVerification. في اللاب استخدم بيانات CPE التجريبية واعمل تغييرات محلية.", "hdm", "hdm"]
    ]
  }
];
