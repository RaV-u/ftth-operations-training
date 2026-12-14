"use strict";

window.FtthRegistry = (() => {
  const C = (label, type, destination, condition = "—", options = [], sourceDestination = null) =>
    ({ label, type, destination, condition, options, sourceDestination });
  const S = (id, system, title, route, source, controls) => ({ id, system, title, route, source, controls });
  const model = window.FtthModel;
  const evidence = window.FtthSources;
  const records = [
    S("C360-01", "Customer 360", "Subscriber Search", "customers", "cst", [
      C("Customer ID / Service / Account / ONT Serial", "Input", "C360-01"),
      C("Search", "Button", "C360-01", "تُفلتر السجلات التجريبية حسب القيمة المدخلة."),
      C("Mock Customer", "Button", "C360-03"), C("Customer row", "Button", "C360-02", "بعد تحديد عميل من النتائج.")
    ]),
    S("C360-02", "Customer 360", "Customer 360", "customer", "cst", [
      ...["Overview", "Subscriber Information", "Account Information", "Port Status", "Consumption", "Top Applications"]
        .map(label => C(label, "Tab", "C360-02")),
      ...Object.entries(model.customerRecordTabs).map(([label, source]) =>
        ({ ...C(label, "Tab", "C360-02", "سجلات تخص العميل النشط."), source })),
      C("Check Details", "Button", "C360-02", "داخل تبويب Consumption."),
      C("Order ID", "Button", "OM-02", "عند وجود سجل في OM أو BSS Order."),
      C("Ticket Number", "Button", "TTS-02", "عند وجود سجل في TT أو TTS."),
      C("SR ID", "Button", "BSS-04", "عند وجود سجل في SR."),
      C("CST360", "Link", "CST-01"), C("BSS", "Link", "BSS-01"), C("ASSIA", "Link", "ASSIA-01"),
      C("HDM", "Link", "HDM-01"), C("OM Tool", "Link", "OM-01"), C("Service Request", "Link", "BSS-02"), C("Trouble Ticket", "Link", "TTS-01"), C("Billing", "Link", "BILL-01")
    ]),
    S("C360-03", "Customer 360", "Create Mock Customer", "customers", "cst", [
      C("Demo Name", "Input", "C360-03", "بيانات تجريبية."),
      C("Technology", "Dropdown", "C360-03", "تقنية السجل التجريبي.", ["FTTH", "VDSL", "MSAN/TDM"]),
      C("Customer Segment", "Dropdown", "C360-03", "نوع السجل التجريبي.", ["Consumer", "Commercial"]),
      C("Service", "Dropdown", "C360-03", "الخدمة المختارة.", ["FBB", "Fixed Voice", "Convergent"]),
      C("Create mock customer", "Button", "C360-02", "بعد إدخال الاسم.")
    ]),
    S("CST-01", "CST360", "Port Actions", "cst", "cst", [
      C("Port Actions", "Tab", "CST-01"), C("NST", "Tab", "NST-01"), C("Super Agent", "Tab", "CST-03"),
      C("Advanced Search", "Tab", "CST-04"), C("Logs", "Tab", "NST-01"),
      ...model.toolActions.port.map(label => C(label, "Button", "CST-02",
        ["Get serial on port", "Get port Attenuation", "Get port speed", "Restart ONT"].includes(label) ? "FTTH" :
          label === "Restart Port" ? "خط DSL في المحاكي" : "بعد اختيار سجل عميل.")),
      C("Compare ONT Serial", "Link", "CST-05", "FTTH مع قراءتين لنفس الخط.")
    ]),
    S("CST-02", "CST360", "Result", "cst", "cst", [C("Create Service Request", "Link", "BSS-02", "بعد إعادة التشغيل التجريبية.")]),
    S("CST-03", "CST360", "Super Agent", "cst", "cst", model.toolActions.super.map(label => C(label, "Button", "CST-02"))),
    S("CST-04", "CST360", "Advanced Search", "cst", "cst", [
      C("Service Number / Account Number / ONT Serial", "Input", "CST-04"),
      C("Search by", "Dropdown", "CST-04", "يحدد المفتاح في المحاكي.", model.cstSearchModes),
      C("Search", "Button", "CST-02", "يتم تحديث العميل النشط عند وجود تطابق تام."),
      C("Check availability", "Button", "CST-02", "داخل Advanced Search.")
    ]),
    S("CST-05", "CST360", "ONT Serial Comparison", "serial", "system", [
      C("Get all online values", "Button", "CST-05", "FTTH. يسجل قراءة ONT الفعلية في الحالة التجريبية."),
      C("Get serial on port", "Button", "CST-05", "FTTH. يسجل قيمة البورت."),
      C("Compare ONT Serial", "Button", "CST-05", "بعد القراءتين لنفس العميل."),
      C("Open Trouble Tickets", "Link", "TTS-01", "إذا كانت القيم مختلفة.")
    ]),
    S("NST-01", "NST", "NST / Logs", "cst", "nstEvidence", model.toolActions.nst.map(label => C(label, "Button", "CST-02"))),
    S("BSS-01", "BSS", "BSS Sitemap", "bss", "bss", [
      C("Search", "Button", "BSS-01", "يبحث داخل السجلات التجريبية."), C("Customer Information", "Link", "C360-02"),
      C("Service Request", "Link", "BSS-02"), C("Trouble Ticket", "Link", "TTS-01"),
      C("Billing", "Link", "BILL-01"), C("Products & Offers", "Link", "REQ-01"), C("Integrated Operations (New)", "Link", "OM-01")
    ]),
    S("BSS-02", "BSS", "Basic Information", "sr", "tree", [
      C("Line of Business", "Dropdown", "BSS-02", "يعيد تحديد قوائم التصنيف.", Object.keys(model.srTypes)),
      C("Type", "Dropdown", "BSS-02", "حسب Line of Business.", [...new Set(Object.values(model.srTypes).flatMap(Object.keys))]),
      C("Category", "Dropdown", "BSS-02", "حسب Type."), C("Sub Type", "Dropdown", "BSS-02", "حسب Category."),
      C("Motive", "Dropdown", "BSS-02", "حسب Sub Type."), C("Continue to Additional Information", "Button", "BSS-03")
    ]),
    S("BSS-03", "BSS", "Additional Information / SR Register", "sr", "tree", [
      C("Basic Information", "Button", "BSS-02"), C("Service Content", "Input", "BSS-03"),
      C("Save mock SR", "Button", "BSS-03", "بعد وصف الإجراء."), C("SR ID", "Button", "BSS-04", "بعد إنشاء السجل المختار.")
    ]),
    S("BSS-04", "BSS", "Service Request Details", "sr", "tree", [
      C("SR Status", "Dropdown", "BSS-04", "داخل سجل موجود.", ["Draft", "Open", "Closed"]),
      C("Update SR", "Button", "BSS-03")
    ]),
    S("TTS-01", "TTS", "Trouble Tickets", "tts", "tickets", [
      C("Quick Search", "Tab", "TTS-01"), C("Advanced Search", "Tab", "TTS-01"),
      C("Ticket Status", "Dropdown", "TTS-01", "داخل Advanced Search.", ["All", ...model.ticketStates]),
      C("Search", "Button", "TTS-01"), C("Ticket Number", "Button", "TTS-02", "من النتائج."),
      C("New mock ticket", "Button", "TTS-03"),
      C("Search by", "Dropdown", "TTS-01", "قبل إدخال مفتاح البحث.", model.ticketSearchModes),
      C("Ticket Title", "Button", "TTS-02", "من نتيجة البحث.")
    ]),
    S("TTS-02", "TTS", "Ticket Details", "tts", "tickets", [
      C("Ticket Status", "Dropdown", "TTS-02", "على التذكرة المفتوحة.", model.ticketStates),
      C("Supporter Group", "Dropdown", "TTS-02", "داخل سجل التذكرة.", model.ticketTeams),
      C("Add Log Entry", "Input", "TTS-02"), C("Update", "Button", "TTS-01"),
      C("Item Logs", "Disclosure", "TTS-02", "داخل تفاصيل التذكرة."),
      C("Reset", "Button", "TTS-02", "يرجع القيم قبل الحفظ.")
    ]),
    S("TTS-03", "TTS", "Create Mock Trouble Ticket", "tts", "tickets", [
      C("Problem", "Dropdown", "TTS-03", "نوع التذكرة التجريبية.", model.ticketProblems), C("Assignment", "Dropdown", "TTS-03", "الفريق التجريبي.", model.ticketTeams),
      C("Description", "Input", "TTS-03"), C("Create mock ticket", "Button", "TTS-02", "بعد وصف الحالة.")
    ]),
    S("OM-01", "OM Tool", "Order Query", "om", "orders", [
      C("Order ID / Service Number", "Input", "OM-01"), C("Subscriber Type", "Dropdown", "OM-01", "مرشح في المحاكي.", ["All", "FBB", "Fixed Voice", "Convergent"]),
      C("Search", "Button", "OM-01"), C("Order ID", "Button", "OM-02", "بعد وجود تطابق."), C("New Subscription", "Link", "SUB-01")
    ]),
    S("OM-02", "OM Tool", "Order Details", "om", "installation", [
      C("Current Activity", "Dropdown", "OM-02", "داخل سجل الأوردر.", model.orderActivities), C("Order Status", "Dropdown", "OM-02", "داخل سجل الأوردر.", model.orderStates),
      C("Error Name", "Input", "OM-02"), C("Timeout Status", "Dropdown", "OM-02", "داخل سجل موجود.", ["No", "Yes"]),
      C("Add Comment", "Input", "OM-02"), C("Update order", "Button", "OM-01", "إكمال أمر FV يحرك FBB المرتبط بنفس الأمر.")
    ]),
    S("ASSIA-01", "ASSIA", "GPON Diagnostics / DSL Diagnostics", "assia", "attenuation", [
      C("Run Real Time Diagnostic", "Button", "ASSIA-01", "على سجل العميل المختار."),
      C("Clear View", "Button", "ASSIA-01"), C("Physical Cases", "Link", "PHY-01", "من نتيجة الفحص.")
    ]),
    S("HDM-01", "HDM", "CPE Information / Supported Actions", "hdm", "hdm", [
      C("Confirm mock verification", "Button", "HDM-01"), C("Clear Verification", "Button", "HDM-01"),
      C("Reset CPE", "Button", "HDM-01", "بعد التحقق التجريبي."),
      ...["Get device basic info", "Get number of connected devices", "Get WLAN list"].map(label =>
        ({...C(label, "Button", "HDM-01", "على سجل الجهاز التجريبي."), source: "hdmView"})),
      C("Action", "Dropdown", "HDM-01", "اختيار Change Line Code متاح في نموذج DSL.", ["Wi-Fi Configuration", "Password Change", "Change Line Code"]),
      C("Apply mock action", "Button", "HDM-01", "بعد التحقق واستكمال الحقل المطلوب.")
    ]),
    S("ADF-01", "ADF", "ADF Status / Close Codes", "adf", "adf", [
      C("Code Type", "Dropdown", "ADF-01", "تفسير الرقم يتغير حسب الجدول.", ["Status Code", "Close Code"]),
      C("Code", "Dropdown", "ADF-01", "يعرض الأكواد المؤكدة لهذا النوع."),
      C("Look up code", "Button", "ADF-01"), C("Open Trouble Tickets", "Link", "TTS-01")
    ]),
    S("BILL-01", "Billing", "Payment Query / Billing Details", "billing", "billing", [
      C("Payment Reference", "Input", "BILL-01"), C("Channel", "Dropdown", "BILL-01", "القناة لازم تطابق العملية.", ["Electronic", "Cash"]),
      C("Search payment", "Button", "BILL-01"), C("Record Payment Not Clear", "Button", "BSS-04", "عند عملية Not posted تخص العميل والقناة."),
      C("Extra Quota", "Button", "BILL-01"), C("Salfny", "Button", "BILL-01"), C("Cash Payment", "Button", "BILL-01")
    ]),
    S("PHY-01", "Physical Cases", "Observed Conditions", "physical", "wcap", [
      C("LOS", "Dropdown", "PHY-01", "مؤشر ONT.", ["Off", "Red / On", "Flapping"]),
      C("PON", "Dropdown", "PHY-01", "مؤشر ONT.", ["Stable", "Blinking", "Off"]),
      C("CST360 / IR Outage", "Dropdown", "PHY-01", "حالة التحقق من العطل الجماعي.", ["Unknown", "No", "Yes"]),
      C("Migration order", "Dropdown", "PHY-01", "يحدد ظهور حقل Effective Date.", ["No", "Yes"]),
      C("Logs after Effective Date", "Dropdown", "PHY-01", "عند Migration order = Yes.", ["Unknown", "No", "Yes"]),
      C("Last Log", "Dropdown", "PHY-01", "أحدث نتيجة متاحة.", ["Accepted", "Reject: Wrong NAS Port ID", "Reject: Wrong Credentials", "No recent logs"]), C("RX optical power (dBm)", "Input", "PHY-01"),
      C("Evaluate physical case", "Button", "PHY-02")
    ]),
    S("PHY-02", "Physical Cases", "Case Route", "physical", "down", [
      C("Open Outage Check", "Link", "PHY-03", "إذا لم يتأكد وضع العطل الجماعي."),
      C("Open CST360", "Link", "CST-01", "عطل جماعي أو الحاجة لمراجعة بيانات الخط."), C("Billing", "Link", "BILL-01", "التجربة على سجل بحالة Suspended."),
      C("Open BSS", "Link", "BSS-01", "عند الحاجة إلى Effective Date."), C("Open ASSIA", "Link", "ASSIA-01", "فرع High Attenuation."),
      C("Open Trouble Tickets", "Link", "TTS-01", "في نتيجة WCAP أو Data & Voice Down.")
    ]),
    S("PHY-03", "Physical Cases", "Outage Check", "outage", "outage", [
      C("CST360 / IR", "Dropdown", "PHY-03", "هل يوجد سجل معلن؟", ["Not checked", "Matching record", "No matching record"]),
      C("Other line working on same path", "Dropdown", "PHY-03", "للمقارنة بعد مطابقة المسار.", ["Unknown", "Yes", "No"]),
      C("Evaluate Outage", "Button", "PHY-03"),
      C("Create mock IR record", "Button", "PHY-03", "عند نتيجة Global outage بعد مطابقة البورت."),
      C("Open Physical Cases", "Link", "PHY-01", "عند ظهور نتيجة مسار فردي.")
    ]),
    S("LOG-01", "Logical Cases", "Logical Verification", "logical", "logical9", [
      C("Symptom", "Dropdown", "LOG-01", "نوع الشكوى.", ["Browsing All Sites", "Logical Instability", "Slowness", "Unable to Obtain IP", "Wireless", "Gaming / IoT"]),
      C("Service / Pool / Logs verified?", "Dropdown", "LOG-01", "يتراجع قبل التشخيص.", ["No", "Yes"]),
      C("Ethernet test", "Dropdown", "LOG-01", "فحص سلكي.", ["Not tested", "Works", "Fails"]),
      C("ASSIA / Clear View", "Dropdown", "LOG-01", "نتيجة الفحص.", ["Normal", "Degraded", "Dispatch recommended", "Unavailable"]),
      C("Last Log", "Dropdown", "LOG-01", "أحدث نتيجة متاحة.", ["Accepted", "Reject: Wrong NAS Port ID", "Repeated sessions", "No recent logs"]),
      C("Evaluate logical case", "Button", "LOG-02")
    ]),
    S("LOG-02", "Logical Cases", "Case Route", "logical", "browsing", [
      C("Open CST360", "Link", "CST-01", "قبل التحقق، أو لفحص نتائج الخدمة وNAS Port ID."),
      C("Open HDM", "Link", "HDM-01", "فرع Wireless."), C("Open Physical Cases", "Link", "PHY-01", "عند نتيجة Clear View ذات دلالة على الوصلة."),
      C("Open ASSIA", "Link", "ASSIA-01", "فرع Logical Instability أو Gaming / IoT."), C("Open Customer 360", "Link", "C360-02", "فرع Slowness.")
    ]),
    S("SUB-01", "New Subscription", "Check Availability", "subscription", "signup", [
      C("Service", "Dropdown", "SUB-01", "تصنيف الطلب.", ["FBB", "Fixed Voice", "Convergent"]),
      C("Access Technology", "Dropdown", "SUB-01", "تقنية الخط.", ["FTTH", "VDSL", "MSAN/TDM"]),
      C("Coverage (lab)", "Dropdown", "SUB-01", "حالة تغطية التدريب.", ["Available", "Survey Required", "No Free Port"]),
      C("Check Availability", "Button", "SUB-02", "تظهر شاشة التسجيل إذا ظهر Available وكانت الخدمة متوافقة."),
      C("Order Follow-up", "Link", "OM-01")
    ]),
    S("SUB-02", "New Subscription", "New Registration", "subscription", "installation", [
      C("Order Type", "Dropdown", "SUB-02", "عند تحقق التغطية.", ["New Registration", "Migration"]),
      C("Rate Plan", "Dropdown", "SUB-02", "قائمة حسب الخدمة المختارة."),
      C("Create mock order", "Button", "OM-01", "نتيجة تغطية متاحة لنفس العميل.")
    ]),
    S("REQ-01", "Customer Requests", "Request Classification", "requests", "speed", [
      C("Service", "Dropdown", "REQ-01", "يغير قائمة الطلبات.", Object.keys(model.requestTypes)),
      C("Request Type", "Dropdown", "REQ-01", "حسب الخدمة.", [...new Set(Object.values(model.requestTypes).flat())]),
      ...Object.entries(model.requestFields).flatMap(([request, fields]) =>
        fields.map(([label, , options]) => C(label, "Dropdown", "REQ-01", "عند " + request, options))),
      C("Review request", "Button", "REQ-02")
    ]),
    S("REQ-02", "Customer Requests", "Request Review", "requests", "cancel", [
      C("Source Conflicts", "Link", "CON-01", "عند طلب نقل بين المحافظات."),
      C("Order Query", "Link", "OM-01", "عند Cancellation أو Migration أو Convergent Operations."),
      C("Customer 360", "Link", "C360-02", "عند مراجعة السرعة أو الاستهلاك."),
      C("Create mock SR", "Link", "BSS-02", "بعد مراجعة قابلية الإجراء.")
    ]),
    S("IPTV-01", "IPTV", "IPTV", "other", "iptv", [
      C("Technology", "Dropdown", "IPTV-01", "اختيار تقنية لحساب أهلية التدريب.", ["FTTH", "VDSL", "SVDSL", "ADSL"]),
      C("Eligibility speed (Mbps)", "Input", "IPTV-01"), C("Number of TVs", "Dropdown", "IPTV-01", "كل جهاز تلفزيون يحتاج STB بحسب الشريحة.", ["1", "2", "3"]),
      C("Check IPTV scenario", "Button", "IPTV-01"), C("ADF Status / Close Codes", "Button", "IPTV-01", "يعرض ملخصًا مع رابط TTS."), C("ADF Code Lookup", "Link", "ADF-01")
    ]),
    S("CON-01", "Study", "Source Conflicts", "conflicts", "location", [])
  ];
  for (const [screen, definition] of Object.entries(window.FtthWiki)) {
    records.push(S("WIKI-" + records.length, "Wiki Guide", screen, "wiki", definition.source, definition.groups.flatMap(([group, items]) =>
      items.map(([label, route, source]) => ({
        ...C(label, "Menu option", route ? (records.find(screen => screen.route === route)?.id || null) : null, group),
        source: source || definition.source, referenceOnly: !route
      })))));
  }
  const confirmations = [
    ["CST-01", "Port Actions", "Port actions panel", "system", "مثال FTTH داخل CST360."],
    ["CST-01", "Get all online values", "Get all online values · Get line status", "system", "داخل Port Actions في مثال FTTH."],
    ["CST-01", "Get serial on port", "Get serial on port · Name / Value", "system", "داخل Port Actions في مثال FTTH."],
    ["CST-05", "Get all online values", "Get all online values · Get line status", "system", "داخل Port Actions في مثال FTTH."],
    ["CST-05", "Get serial on port", "Get serial on port · Name / Value", "system", "داخل Port Actions في مثال FTTH."],
    ["C360-02", "OM", "Customer Order List", "cstOrders", "من تبويبات سجل المشترك."],
    ["C360-02", "TT", "Trouble Ticket list", "cstRequests", "من تبويبات سجل المشترك."],
    ["C360-02", "SR", "Service Request list", "cstRequests", "من تبويبات سجل المشترك."],
    ["C360-02", "TTS", "TTS list", "cstHistory", "من تبويبات سجل المشترك."],
    ["C360-02", "BSS Order", "BSS Order list", "cstHistory", "من تبويبات سجل المشترك."],
    ["C360-02", "Check Details", "Usage details", "cstUsageDetails", "من قسم Consumption في بروفايل المشترك."],
    ["CST-01", "NST", "NST panel", "nstEvidence", "تبويب داخل CST360."],
    ["CST-01", "Super Agent", "Super Agent panel", "cstSuperAgent", "تبويب داخل CST360."],
    ["CST-01", "Advanced Search", "Advanced Search panel", "cstAdvanced", "خيار Advanced Search في CST360."],
    ["CST-04", "Check availability", "Check availability result", "cstAvailability", "داخل Advanced Search في مثال المصدر."],
    ["TTS-01", "Search", "Search Tickets · Result", "ttsSearchEvidence", "Quick Search بعد اختيار نوع البحث وكتابة المفتاح."],
    ["TTS-01", "Ticket Title", "View ticket", "ttsTitleEvidence", "عنوان تذكرة ظهر في نتيجة البحث."],
    ["TTS-02", "Item Logs", "Ticket update history", "ttsLogEvidence", "داخل View ticket بعد فتح التذكرة."],
    ["C360-01", "Search", "Customer 360 Overview", "cstProfileSearch", "البحث برقم الأرضي في المثال الموثق في ص3–4."],
    ["OM-01", "Search", "Order Query Results", "omSearchEvidence", "بعد اختيار نوع المشترك وتعبئة مفتاح البحث كما يظهر في ص4–5."]
  ];
  for (const [id, label, destination, source, originalContext] of confirmations) {
    const item = records.find(screen => screen.id === id)?.controls.find(control => control.label === label);
    if (item && evidence[source]) Object.assign(item, { source, sourceDestination: destination, originalContext });
  }
  const shown = {
    "C360-02": { "Port Status": "cstPortOverview", "Order ID": "cstHistoryDetails" },
    "CST-01": {
      "Get Online Service": "cstPortList", "Get MAC Address": "cstPortList",
      "Get Customer IP": "cstPortList", "Restart Port": "cstPortList"
    },
    "CST-03": { "Get Suspension History": "cstSuperAgent" },
    "CST-04": { Search: "cstAdvanced", "Search by": "cstAdvanced" },
    "NST-01": { "Query AAA Session": "nstEvidence", "LDAP Profile": "nstEvidence", "Session Logs": "nstEvidence" },
    "TTS-01": { "Quick Search": "ttsSearchEvidence", "Search by": "ttsSearchEvidence" },
    "TTS-02": { "Update": "ttsUpdateEvidence", "Add Log Entry": "ttsUpdateEvidence", "Reset": "ttsUpdateEvidence", "Supporter Group": "ttsAssignEvidence" },
    "ASSIA-01": { "Clear View": "assiaClearEvidence" },
    "OM-01": { "Subscriber Type": "omSearchEvidence" },
    "OM-02": { "Current Activity": "omActivitiesEvidence", "Order Status": "omActivitiesEvidence" },
    "HDM-01": {
      "Get device basic info": "hdmView", "Get number of connected devices": "hdmView", "Get WLAN list": "hdmView",
      "Reset CPE": "hdmView"
    }
  };
  const simulatorOnly = new Set([
    "C360-01|Mock Customer", "C360-03|Demo Name", "C360-03|Technology", "C360-03|Customer Segment",
    "C360-03|Service", "C360-03|Create mock customer", "CST-01|Compare ONT Serial", "CST-05|Compare ONT Serial",
    "BSS-03|Save mock SR", "TTS-01|New mock ticket", "TTS-03|Create mock ticket",
    "HDM-01|Confirm mock verification", "HDM-01|Clear Verification", "HDM-01|Apply mock action",
    "PHY-01|Evaluate physical case", "PHY-03|Evaluate Outage", "PHY-03|Create mock IR record",
    "LOG-01|Evaluate logical case", "SUB-01|Coverage (lab)", "SUB-02|Create mock order",
    "REQ-01|Review request", "REQ-02|Create mock SR", "IPTV-01|Check IPTV scenario"
  ]);
  const workflowAreas = new Set(["BSS", "TTS", "OM Tool", "Billing", "Customer Requests", "New Subscription", "Physical Cases", "Logical Cases"]);
  for (const screen of records) {
    for (const [index, control] of screen.controls.entries()) {
      const visible = shown[screen.id]?.[control.label];
      const mock = simulatorOnly.has(screen.id + "|" + control.label);
      const state = control.sourceDestination ? "Confirmed" : mock ? "Workbench-only" : visible ? "Control observed" : screen.system === "Wiki Guide" ? "Indexed reference" : "Unverified";
      const gate = workflowAreas.has(screen.system) && ["Button", "Dropdown"].includes(control.type) ||
        /Search|Restart|Verification|Payment|Escalat|Status|Assign/i.test(control.label) && control.type !== "Menu option";
      Object.assign(control, {
        auditId: screen.id + "-" + String(index + 1).padStart(2, "0"),
        originalStatus: state,
        priority: state === "Confirmed" ? "Verified" : mock ? "N/A" : gate ? "P0" :
          screen.system === "Wiki Guide" || control.type === "Input" ? "P2" : "P1",
        auditReason: state === "Confirmed" ? "The resulting original panel is visible in the cited material." :
          mock ? "This named interaction belongs to the training simulator." :
          state === "Control observed" ? "The source shows the label or input selection. Its follow-on panel or effect still needs evidence." :
          state === "Indexed reference" ? "Listed in the Wiki inventory. Original action and resulting view require visual verification." :
          "The original label, conditions and result need independent source evidence."
      });
      if (visible) control.source = visible;
    }
  }
  return records;
})();
