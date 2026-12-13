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

window.FtthCases.push(
  {
    id: "outage-global", title: "How To Detect Global", type: "Physical", customer: "LAB-003", level: "متقدم",
    brief: "البحث في CST360 وIR مظهرش سجل مطابق. تحققت من نفس البورت، وفيه 3 خطوط Out of Service ومفيش خط In Service.",
    steps: [
      ["إيه القرار في المثال؟", [["Global outage", true], ["Individual case"], ["Payment Not Clear"]], "في الشريحة، ثلاثة خطوط أو أكثر على البورت وكلها خارج الخدمة تتبع المسار الجماعي.", "outage", "outageDecision"],
      ["إيه اللي تستخدمه في IR Record؟", [["Host Name وOLT port بعد مطابقتهم", true], ["رقم الدفع وقناة التحصيل"], ["اسم شبكة Wi-Fi"]], "بيانات العطل الجماعي مرتبطة بالبورت. نموذج التدريب يحفظ سجلًا تجريبيًا واحدًا لكل بورت مفتوح.", "outage", "outageRecord"]
    ]
  },
  {
    id: "outage-individual", title: "Outage · Individual case", type: "Physical", customer: "LAB-003", level: "متوسط",
    brief: "مفيش IR مطابق، وفيه خط In Service على نفس البورت اللي عليه العميل.",
    steps: [
      ["إيه المسار الأول اللي تفحصه؟", [["Individual case", true], ["Global outage تلقائيًا"], ["Change Speed"]], "وجود خط شغّال على المسار نفسه يوجّه لفحص الحالة الفردية في الشريحة.", "outage", "outageDecision"],
      ["بعدها تراجع إيه؟", [["LOS وPON على خط العميل", true], ["عرض IPTV للخط اللي شغّال"], ["كود غلق ADF في تذكرة مختلفة"]], "ارجع للحالة الفيزيائية على نفس عميل الشكوى.", "physical", "down"]
    ]
  },
  {
    id: "duplicated-ont", title: "Duplicated ONT ID", type: "Tools", customer: "LAB-003", level: "متقدم",
    brief: "القيمة الظاهرة في Get all online values مختلفة عن Get serial on port لنفس الخط التجريبي.",
    steps: [
      ["تحدد الاختلاف بإيه؟", [["قارن قيمة Serial في الإجراءين لنفس العميل", true], ["قارن اسم شبكة Wi-Fi برقم الهاتف"], ["راجع رقم الدفع فقط"]], "الشريحة تعرض الإجراءين جنب بعض داخل Port actions.", "serial", "system"],
      ["إعداد التذكرة الوارد في المثال؟", [["Duplicated ONT ID · WCAP · Open · FTTH Field Support", true], ["Installation Delay · Closed · Billing"], ["Logical Instability · Closed · NOC"]], "صفحة TTS Action في المصدر توضح العنوان والمشكلة والحالة والفريق.", "tts", "duplicatedOnt"]
    ]
  },
  {
    id: "adf-visit", title: "ADF · Status Code and Close Code", type: "Tools", customer: "LAB-003", level: "متوسط",
    brief: "في لقطة ADF الأولى شفت 633 داخل Status Code. في تذكرة أخرى ظهر 95 داخل Close Code.",
    steps: [
      ["إيه معنى 633 في Status Code؟", [["FTTH-Visit Scheduled", true], ["Customer postponed visit"], ["Network Activation"]], "راجع جدول Status Code الذي يعرض مرحلة التذكرة.", "adf", "adfStatus"],
      ["إيه معنى 95 في Close Code؟", [["Customer postponed visit", true], ["FTTH-Visit Scheduled"], ["Missing technical & commercial data"]], "Close Code يصف نتيجة الغلق. لازم تعرف نوع العمود قبل تفسير الرقم.", "adf", "adfClose"]
    ]
  },
  {
    id: "nst-session", title: "NST · Read AAA and Session Logs", type: "Tools", customer: "LAB-002", level: "أساسي",
    brief: "العميل بيبلغ عن فصل متكرر. محتاج تعرف وضع الجلسة وتوقيتها قبل أي إعادة تشغيل.",
    steps: [
      ["أنهي إجراء يعرض بيانات الجلسة وWAN IP؟", [["Query AAA Session", true], ["Get serial on port"], ["Billing Inquiry"]], "استخدم نتيجة AAA عند مقارنة حالة الجلسة.", "cst", "nstEvidence"],
      ["أنهي جزء يفيد في مقارنة مواعيد الفصل؟", [["Session Logs", true], ["Configure SSID"], ["STB count"]], "راجع مواعيد الاتصال والانقطاع في Session Logs.", "cst", "logical9"]
    ]
  },
  {
    id: "registration-eligibility", title: "New Subscription · Availability", type: "Orders", customer: "LAB-005", level: "أساسي",
    brief: "متقدم جديد اشتراطه خط FBB. نتيجة Coverage في اللاب ظهرت Survey Required.",
    steps: [
      ["هل تفتح New Registration فورًا في الحالة التدريبية؟", [["أراجع نتيجة Survey والجاهزية قبل التسجيل", true], ["أعمل Restart للـONT"], ["أسجل Order Completed"]], "الشاشة تفصل Check Availability عن New Registration وتطلب نتيجة جاهزية للتسجيل.", "subscription", "signup"],
      ["لما الأوردر يتسجل، تتابعه منين؟", [["OM Tool → Order Query", true], ["HDM → Change Line Code"], ["Source Conflicts"]], "من OM شوف Current Activity وحالة الطلب.", "om", "installation"]
    ]
  },
  {
    id: "data-voice-down", title: "Data & Voice Down · LOS Red", type: "Physical", customer: "LAB-003", level: "متوسط",
    brief: "الإنترنت والصوت متوقفين في نفس الوقت، وLOS أحمر وPON مطفّية.",
    steps: [
      ["إيه أول فرع لازم تستبعده مع مراجعة الفاتورة؟", [["Outage على نفس المسار", true], ["Change Package"], ["Unable to Connect to Wireless فقط"]], "راجع وجود عطل معروف على مسار الخط قبل تصعيد حالة فردية.", "outage", "down"],
      ["لو Outage غير موجود والفاتورة مسددة، تفتح إيه؟", [["Physical Cases → Data & Voice Down", true], ["IPTV Details فقط"], ["Payment Not Clear"]], "جمع الشكويين مع المؤشرات دي يوجّه إلى مسار الحالة الفيزيائية.", "physical", "down"]
    ]
  },
  {
    id: "slowness-throughput", title: "Slowness · Compare throughput", type: "Logical", customer: "LAB-001", level: "متوسط",
    brief: "العميل بيشتكي من بطء. معاك معلومات السرعة والباقة، والنتيجة الأولى اتعملت على Wi-Fi.",
    steps: [
      ["إيه المقارنة المناسبة قبل اعتبارها مشكلة سرعة على الخط؟", [["سرعة تشغيل الخط والباقة والكوتة", true], ["كود ADF ورقم الإلغاء"], ["اسم العميل واسم الفني"]], "تأكد إن سرعة الاشتراك والكوتة مناسبة قبل مقارنة نتيجة الاختبار.", "customer", "slow"],
      ["إيه الاختبار اللي يساعد يفصل بطء الـWi-Fi عن بطء الخط؟", [["اختبار Ethernet", true], ["تبديل رقم الخط"], ["إغلاق تذكرة Voice"]], "الاتصال السلكي يساعد توحّد ظروف القياس.", "logical", "slow"]
    ]
  },
  {
    id: "unable-obtain-ip", title: "Unable to Obtain IP · Session state", type: "Logical", customer: "LAB-003", level: "متوسط",
    brief: "بعد التحقق من الخدمة، العميل مش قادر يحصل على IP. محتاج تعرف هل فيه جلسة أم لا.",
    steps: [
      ["تبدأ بمراجعة إيه؟", [["AAA Session وSession Logs", true], ["Current Activity لأمر إلغاء"], ["FTTH-Visit Scheduled"]], "ابدأ بقراءة حالة الجلسة والـLogs لمعرفة نقطة توقف الاتصال.", "cst", "ip"],
      ["هل كل رسائل الـLogs لها نفس الإجراء؟", [["أميّز Missing Configuration عن LDAP وعن العطل العام", true], ["كلها تروح نفس الفرع بدون فحص"], ["أغير كلمات مرور العميل في كل الحالات"]], "السلايدات تفصل بين رسائل الإعداد وLDAP وحالة البنية.", "logical", "ip"]
    ]
  },
  {
    id: "gaming-service-scope", title: "Gaming / IoT · Define scope", type: "Logical", customer: "LAB-002", level: "متوسط",
    brief: "جهاز واحد أو لعبة واحدة فيها مشكلة متقطعة. التصفح العام شغّال في وقت الاختبار.",
    steps: [
      ["إيه السؤال التشخيصي الأول؟", [["هل المشكلة في الاتصال كله أم الجهاز أو اللعبة فقط؟", true], ["هل العميل عنده أوردر إلغاء؟"], ["هل عنده STB إضافي؟"]], "المصدر يفصل أثر مشكلة الخدمة العامة عن حالة Gaming / IoT.", "logical", "gaming"],
      ["لو هتعتمد على Clear View، تراجع إيه؟", [["تاريخ ووقت نتيجة الفحص", true], ["أول فاتورة في الملف"], ["كود غلق تذكرة لعميل آخر"]], "توقيت النتيجة لازم يناسب وقت الشكوى قبل الاستناد إليها.", "assia", "gaming"]
    ]
  },
  {
    id: "iptv-vdsl", title: "IPTV · VDSL eligibility", type: "IPTV", customer: "LAB-008", level: "متوسط",
    brief: "حالة التدريب VDSL والسرعة المؤهلة 25 Mbps. العميل بيسأل عن IPTV.",
    steps: [
      ["إيه التصنيف الظاهر في صفحة IPTV وفق المرجع؟", [["أقل من حد VDSL المعتاد 28 Mbps وتُراجع حالة تأثير الأداء", true], ["نفس حالة FTTH المؤهلة بلا مراجعة"], ["ADSL Technology"]], "المرجع يذكر 28 Mbps كحد معتاد على VDSL ويبيّن فرع توضيح تأثير السرعة.", "other", "iptv"],
      ["عميل آخر على ADSL. هل يظهر نفس فرع VDSL؟", [["ADSL خارج نطاق المثال", true], ["أي سرعة ADSL مؤهلة"], ["أغير رقم حساب الدفع"]], "التقنية نفسها شرط قبل النظر في سرعة VDSL.", "other", "iptv"]
    ]
  },
  {
    id: "tts-existing", title: "TTS · Existing ticket", type: "Tools", customer: "LAB-002", level: "أساسي",
    brief: "عميل عنده رقم تذكرة TT-001 وعاوز يعرف آخر تحديث على المشكلة.",
    steps: [
      ["أول إجراء داخل TTS؟", [["Search بـTicket Number", true], ["إنشاء تذكرة جديدة فورًا"], ["إعادة تشغيل خط مختلف"]], "ابدأ بالبحث عن التذكرة القائمة بالرقم.", "tts", "tickets"],
      ["قبل التحديث أو التوجيه، تراجع إيه؟", [["Status وAssignment والتعليقات", true], ["اسم شبكة Wi-Fi فقط"], ["Customer Segment دون فتح التذكرة"]], "حالة التذكرة وسجلها يساعدوك تختار المتابعة المناسبة.", "tts", "tickets"]
    ]
  }
);
