"use strict";

(() => {
  const S = window.FtthStore;
  const V = window.FtthViews;
  const M = window.FtthModel;
  const auditRules = window.FtthAuditRules;
  const cases = window.FtthCases;
  const sources = window.FtthSources;
  const localSources = window.FtthLocalSources;
  const root = document.querySelector("#workspace");
  const dialog = document.querySelector("#dialog");
  const toastBox = document.querySelector("#toast");
  const ctx = { localFiles: new Map() };
  let route = "home";
  let prevRoute = "";
  let toastTimer;
  let dialogOrigin;
  let previewUrl;
  const { ticketStates: options, ticketTeams: teams, ticketProblems, orderActivities: activities, orderStates } = M;
  const safeCaseId = id => cases.find(item => item.id === id);
  const active = () => S.active();
  const getFields = form => Object.fromEntries(new FormData(form));
  const choice = value => document.querySelector(value);

  function dateLabel(seconds) {
    if (seconds === undefined) return "—";
    const remainder = seconds % 60;
    const label = Number.isInteger(seconds) ? String(remainder) : remainder.toFixed(3);
    return Math.floor(seconds / 60) + ":" + label.padStart(Number.isInteger(seconds) ? 2 : 6, "0");
  }

  function toast(message) {
    window.clearTimeout(toastTimer);
    toastBox.textContent = message;
    toastBox.hidden = false;
    toastTimer = window.setTimeout(() => { toastBox.hidden = true; }, 3500);
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  function modal(title, body, paper = false) {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    if (!dialog.open) dialogOrigin = document.activeElement;
    dialog.classList.toggle("large", paper);
    dialog.setAttribute("aria-labelledby", "dialog-title");
    dialog.innerHTML = `<header class="dialog-header"><h2 id="dialog-title">${V.text(title)}</h2><button type="button" class="icon-button" aria-label="Close dialog" data-close>×</button></header><div class="dialog-body">${body}</div>`;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector("[data-close]").focus();
  }

  dialog.addEventListener("close", () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    if (dialogOrigin?.isConnected) dialogOrigin.focus();
  });

  function render(focus = false) {
    root.innerHTML = (!S.storageAvailable ? V.note("التخزين المحلي مش متاح في الجلسة دي. التغييرات هتفضل لحد ما تقفل الصفحة.", "warn") : "") + V.page(route, ctx);
    const navigation = choice("#navigation");
    if (prevRoute !== route || !navigation.children.length) {
      navigation.innerHTML = V.navigation(route);
      const selected = navigation.querySelector('[aria-current="page"]');
      if (selected && window.matchMedia("(min-width: 901px)").matches) {
        const sidebar = choice(".sidebar");
        const bounds = sidebar.getBoundingClientRect();
        const link = selected.getBoundingClientRect();
        if (link.bottom > bounds.bottom - 48) sidebar.scrollTop += link.bottom - bounds.bottom + 90;
        if (link.top < bounds.top + 75) sidebar.scrollTop -= bounds.top + 100 - link.top;
      }
    }
    choice("#breadcrumbs").innerHTML = `<a href="#home">Workspace</a><span aria-hidden="true">/</span><b>${V.text(V.labels[route])}</b>`;
    choice("#active-customer").innerHTML = `<span class="avatar" aria-hidden="true">FT</span><span><strong>${V.text(active().id)}</strong><small>${V.text(active().number)}</small></span>`;
    if (focus) {
      root.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    prevRoute = route;
  }

  function navigate() {
    const [next, arg] = location.hash.slice(1).split("/");
    route = Object.hasOwn(V.labels, next) && Object.hasOwn(V.pages, next) ? next : "home";
    try { ctx.arg = decodeURIComponent(arg || ""); } catch { ctx.arg = ""; }
    ctx.result = null;
    ctx.payment = null;
    if (route === "tts" && ctx.arg === "duplicated-ont") {
      ctx.ticketQuery = "";
      ctx.ticketFilter = "All";
      ctx.ticketMode = M.ticketSearchModes[0];
    }
    if (route === "case") {
      const item = safeCaseId(ctx.arg);
      if (item) activateCustomer(item.customer);
    }
    document.body.classList.remove("mobile-nav");
    choice("#menu").setAttribute("aria-expanded", "false");
    close();
    render(true);
  }

  function go(next) {
    if (location.hash === "#" + next) navigate();
    else location.hash = next;
  }

  function update(title, message, source, items, link) {
    ctx.result = { title, message, source, items, link };
    render();
    const region = root.querySelector(".result");
    if (region) {
      region.setAttribute("tabindex", "-1");
      region.focus({ preventScroll: true });
    }
  }

  function activateCustomer(customerId) {
    const changed = active().id !== customerId;
    if (!S.select(customerId)) return false;
    if (!changed) return true;
    ctx.srDraft = null;
    ctx.srStage = null;
    ctx.requestService = null;
    ctx.requestType = null;
    ctx.requestValues = null;
    ctx.physicalForm = null;
    ctx.availability = null;
    ctx.payment = null;
    ctx.hdmOperation = null;
    ctx.customerTab = null;
    ctx.serialReadings = null;
    ctx.outageMode = null;
    ctx.outageValues = null;
    return true;
  }

  function selectCustomer(customerId) {
    if (!activateCustomer(customerId)) return;
    S.record("Customer Lookup", "Customer selected", customerId);
    close();
    go("customer");
  }

  function demoIP(customer) {
    return customer.speed ? "192.0.2." + (1 + (Number(customer.id.split("-").at(-1)) - 1) % 253) : "";
  }

  function cstCommand(command) {
    const c = active();
    const ip = demoIP(c);
    const records = {
      "Get Online Service": [["Service Status", c.status], ["Online Service", c.status === "Active" ? "Not Blocked" : "Blocked / Pending"], ["Main Plan", c.plan]],
      "Get all online values": [["ONT Serial", auditRules.serial(c, "online") || c.serial], ["PON", c.pon], ["LOS", c.los], ["Port State", c.speed ? "Up" : "Check status"]],
      "Get serial on port": [["Registered Serial", auditRules.serial(c, "port") || c.serial]],
      "Get port speed": [["Configured Speed", c.configured + " Mbps"], ["Operational Speed", c.speed + " Mbps"], ["Attainable Speed", c.attainable + " Mbps"]],
      "Get port Attenuation": [["RX optical power", c.rx === null ? "Unavailable" : c.rx + " dBm"]],
      "Get MAC Address": [["MAC Address", "02:00:00:00:01:" + Number(c.id.split("-").at(-1)).toString(16).padStart(2, "0")]],
      "Get Customer IP": [["WAN IP", c.speed ? ip : "No active IP"]],
      "Get Logs": [["Last Log", c.log]],
      "Query AAA Session": [["WAN IP", c.speed ? ip : "No active IP"], ["BRAS IP", "198.51.100.1"], ["Session State", c.speed ? "Active" : "Unavailable"]],
      "LDAP Profile": [["Subscriber Profile", "TRAINING-" + c.service], ["Pool", "LAB Pool A"]],
      "Session Logs": [["Last session log", c.log], ["Subscriber", c.number]],
      "Get Suspension History": [["Current status", c.status], ["Latest note", c.status === "Suspended" ? "Billing review" : "No open suspension in lab"]],
      "Consumption Details": [["Remaining quota", c.quota + " GB"], ["Cycle", c.renewal]],
      "Check Availability": [["Service", c.service], ["Technology", c.tech], ["Lab coverage", c.status === "Pending" ? "Check Survey" : "Existing line"]]
    };
    if (command === "Restart ONT" || command === "Restart Port") {
      c.restarts++;
      S.record(command, "Mock restart #" + c.restarts);
      update(command, "تم تسجيل إعادة التشغيل في اللاب. راجع نتيجة الاتصال بعد الإجراء.", "cst",
        [["Result", "Mock restart completed"], ["Restart count", c.restarts], ["Last known log", c.log]], ["Create Service Request", "sr"]);
    } else if (records[command]) {
      S.record(command, "Mock query completed");
      const source = M.toolActions.nst.includes(command) ? "nstEvidence" :
        ["Get all online values", "Get serial on port", "Get port speed"].includes(command) ? "system" :
        command === "Check Availability" ? "cstAvailability" : "cst";
      update(command, "", source, records[command]);
    }
  }

  function viewAsset(file, source, name = file.name) {
    const type = localSources.typeFor(name);
    if (!type) return toast("نوع الملف ده مش مدعوم في Source Library.");
    const url = URL.createObjectURL(new Blob([file], { type }));
    const suffix = localSources.suffix(name);
    let display = "";
    if (suffix === "pdf") {
      const page = source?.pdfPage || source?.pages?.match(/^\d+/)?.[0] || "1";
      display = `<iframe class="document-frame" title="Local PDF" src="${url}#page=${page}"></iframe>`;
    } else if (["png", "jpg", "jpeg", "webp"].includes(suffix)) {
      display = `<img class="document-image" alt="صورة المصدر المحلية" src="${url}">`;
    } else {
      display = `<video controls preload="metadata" src="${url}#t=${source?.seconds || 0}"></video>`;
    }
    modal(name, display + V.actions(`<a class="button secondary" href="${url}" download="${V.text(name)}">Download local file</a>`) +
      (source?.seconds !== undefined ? V.p("موضع المراجعة " + dateLabel(source.seconds)) : ""), true);
    previewUrl = url;
    choice("#dialog video")?.addEventListener("error", () => {
      toast("المتصفح ما قدرش يعرض التسجيل. افتحه من Download local file باستخدام مشغل يدعم الصيغة.");
    }, { once: true });
  }

  function sourceModal(id) {
    const source = sources[id];
    if (!source) return;
    const normalize = value => value?.toLowerCase().replace(/[\s_-]+/g, "");
    const files = [...ctx.localFiles.entries()];
    const reverse = [source.pdf, source.video].map(name => files.find(([key]) => normalize(key) === normalize(name))).filter(Boolean);
    const visuals = files.filter(([name]) => /\.(jpg|png|jpeg|webp)$/i.test(name)).slice(0, 12);
    const listed = reverse.length ? reverse : files.slice(0, 12);
    const available = [...new Map([...listed, ...visuals]).keys()];
    const links = available.length ? V.actions(...available.map(name => V.action(name, `data-asset="${V.text(name)}" data-asset-source="${id}"`))) : "";
    modal("Source · " + source.title, V.facts([["Day", source.day], ["PDF", source.pdf], ["PDF Page", source.pages],
      ["Recording", source.video], ["Video Timestamp", dateLabel(source.seconds)], ["Review Status", source.confidence]]) +
      V.note(source.note) + links + V.actions(V.quiet("Source Library", "sources")));
  }

  function openTicket(id) {
    const item = S.data.tt.find(t => t.id === id);
    if (!item) return;
    modal("Ticket Details · " + id, V.facts([["Ticket Title", item.title || item.type], ["Customer", item.customer],
      ["Problem", item.type], ["Status", item.status], ["FCC ID", item.fccId]]) +
      V.form("ticket-update", `<input type="hidden" name="id" value="${V.text(id)}">` +
        V.fields(V.select("Ticket Status", "status", options, item.status), V.select("Supporter Group", "team", teams, item.team)) +
        V.textarea("Add Log Entry", "note", false, 2000) +
        V.actions(V.submit("Update"), '<button class="button secondary" type="reset">Reset</button>', V.ref("ttsUpdateEvidence"))) +
      `<details><summary>Item Logs</summary><ul class="comments">${item.notes.map(note => `<li dir="auto">${V.text(note)}</li>`).join("")}</ul>${V.ref("ttsLogEvidence")}</details>`);
  }

  function openOrder(id) {
    const item = S.data.orders.find(o => o.id === id);
    if (!item) return;
    modal("Order Details · " + id, V.facts([["Customer", item.customer], ["Order Type", item.type], ["Service", item.service]]) +
      V.form("order-update", `<input type="hidden" name="id" value="${id}">` + V.fields(V.select("Current Activity", "activity", activities, item.activity),
        V.select("Order Status", "status", orderStates, item.status), V.input("Error Name", "error", item.error === "—" ? "" : item.error, 'maxlength="60"'),
        V.select("Timeout Status", "timeout", ["No", "Yes"], item.timeout)) + V.textarea("Add Comment", "note") +
        V.actions(V.submit("Update order"), V.ref("orders"))) +
      `<h3>Comments</h3><ul class="comments">${item.notes.map(note => `<li dir="auto">${V.text(note)}</li>`).join("")}</ul>`);
  }

  function openSr(id) {
    const item = S.data.sr.find(x => x.id === id);
    if (!item) return;
    modal("Service Request · " + id, V.facts([["Customer", item.customer], ["Line of Business", item.lob], ["Type", item.type],
      ["Category", item.category], ["Sub Type", item.sub], ["Motive", item.motive], ["Service Content", item.notes]]) +
      V.form("sr-update", `<input type="hidden" name="id" value="${id}">` + V.select("SR Status", "status", ["Draft", "Open", "Closed"], item.status) +
      V.actions(V.submit("Update SR"), V.ref("tree"))));
  }

  function showDialog(name) {
    if (name === "reset") {
      modal("Reset Demo Data", V.note("هترجع السجلات للحالة الابتدائية، وهتتمسح محاولات التدريب والطلبات اللي عملتها على الجهاز.") +
        V.actions(V.action("Cancel", "data-close"), V.action("Reset Demo Data", "data-reset", "primary")));
    }
    if (name === "new-customer") {
      modal("Create Mock Customer", V.form("new-customer", V.fields(V.input("Demo Name", "name", "", 'required maxlength="32" placeholder="عميل تدريبي"'),
        V.select("Technology", "tech", ["FTTH", "VDSL", "MSAN/TDM"]), V.select("Customer Segment", "segment", ["Consumer", "Commercial"]),
        V.select("Service", "service", ["FBB", "Fixed Voice", "Convergent"])) + V.actions(V.submit("Create mock customer"))));
    }
    if (name === "new-ticket") {
      const duplicated = ctx.arg === "duplicated-ont" && active().tech === "FTTH";
      modal("Create Mock Trouble Ticket", V.p(active().id + " · " + active().number) + V.form("new-ticket",
        (duplicated ? V.facts([["Ticket Title", "Duplicated ONT ID"]]) + V.ref("duplicatedOnt") : "") + V.fields(V.select("Problem", "type", ticketProblems, duplicated ? "WCAP" : undefined),
          V.select("Assignment", "team", teams, duplicated ? "FTTH Field Support" : undefined)) + V.textarea("Description", "note", true) + V.actions(V.submit("Create mock ticket"))));
    }
  }

  function paymentSr() {
    if (ctx.payment?.status !== "Not posted") return;
    const payment = ctx.payment;
    const existing = S.data.sr.find(sr => sr.payment === payment.id && sr.status !== "Closed");
    if (existing) {
      openSr(existing.id);
      return;
    }
    const item = { id: S.id("SR"), customer: payment.customer, lob: "FBB", type: "FBB Non-Tech Inquiry", category: "Billing",
      sub: "Payment Not Clear", motive: "Follow Up", notes: payment.id + " · " + payment.channel, payment: payment.id, status: "Open" };
    S.data.sr.unshift(item);
    S.record("Payment Not Clear", item.id, item.customer);
    toast("تم تسجيل " + item.id);
    openSr(item.id);
  }

  function evaluatePhysical(values) {
    ctx.physicalForm = values;
    const { outage, los, pon, migration, log, effective, rx } = values;
    const records = [
      [outage === "Unknown", "Check Outage", "طابق البورت والـHostname في CST360 وIR قبل ما تختار مسار العطل.", "outage", ["Open CST360", "cst"]],
      [outage === "Yes", "Outage Follow-up", "راجع الـOutage الموجود وتابع تأثيره على الخط التجريبي قبل تصنيف عطل فردي.", "outage", ["Open CST360", "cst"]],
      [active().status === "Suspended", "Check Billing", "راجع حالة الحساب قبل متابعة تشخيص العطل.", "billing", ["Billing", "billing"]],
      [los === "Red / On" && pon === "Off", "Data & Voice Down", "راجع شروط مسار العطل الفردي ونوع الموقع.", "down", ["Open Trouble Tickets", "tts"]],
      [los === "Off" && pon === "Blinking" && migration === "Yes" && effective === "Unknown", "Check Effective Date", "قارن الـLogs بوقت الـEffective Date في BSS.", "wcap", ["Open BSS", "bss"]],
      [los === "Off" && pon === "Blinking" && (migration === "Yes" ? effective === "Yes" : ["Accepted", "Reject: Wrong Credentials"].includes(log)), "High Attenuation", "ده الفرع المشار إليه في شجرة PON Flapping للمعطيات المختارة.", "wcap", ["Open ASSIA", "assia"]],
      [los === "Off" && pon === "Blinking", "WCAP", "شجرة PON Flapping بتشير لـWCAP للـLogs وحالة الـMigration اللي اخترتها.", "wcap", ["Open Trouble Tickets", "tts"]],
      [los === "Flapping" || (rx !== "" && Number(rx) <= -25), "High Attenuation", "راجع Clear View وحالة الجهاز. الفرع يستخدم مثال قراءة واضحة خارج المدى.", "attenuation", ["Open ASSIA", "assia"]]
    ];
    const [, title, message, source, link] = records.find(first => first[0]) ||
      [true, "Review symptoms", "المعطيات دي محتاجة فحص إضافي. راجع Service Status وSession Logs.", "cst", ["Open CST360", "cst"]];
    update(title, message, source, null, link);
  }

  function evaluateLogical(values) {
    ctx.logicalForm = values;
    const { symptom, verified, ethernet, clear, log } = values;
    if (verified === "No") return update("Logical Verification", "راجع الخدمة والباقة والـPool والـLogs قبل اختيار التصعيد.", "logical9", null, ["Open CST360", "cst"]);
    if (clear === "Degraded" || clear === "Dispatch recommended") return update("Physical review", "راجع نتيجة Clear View أولًا. الإشارة على عطل في الوصلة تستدعي مراجعة Physical Cases.", "attenuation", null, ["Open Physical Cases", "physical"]);
    if (symptom === "Wireless" || (ethernet === "Works" && symptom === "Browsing All Sites")) return update("Wireless checks", "ابدأ بالتحقق من ظهور الشبكة وإمكانية الاتصال. الخطوات المحلية تعتمد على بيانات CPE.", "hdm", null, ["Open HDM", "hdm"]);
    if (log === "Reject: Wrong NAS Port ID") return update("Check NAS Port ID", "راجع حالة PON والـMigration قبل اختيار الإجراء المناسب.", "browsing", null, ["Open CST360", "cst"]);
    const topics = {
      "Browsing All Sites": ["Confirm all sites, line access and intermediate equipment.", "browsing", "cst"],
      "Logical Instability": ["راجع Session Logs في فترة الشكوى وتوقيت الانقطاعات.", "logical9", "assia"],
      Slowness: ["قارن سرعة الخط والكوتة ونتيجة الاختبار السلكي.", "slow", "customer"],
      "Unable to Obtain IP": ["راجع AAA Session والسجل والـPool قبل قرار إعادة التصعيد.", "ip", "cst"],
      "Gaming / IoT": ["افصل شكوى الخدمة العامة عن المشكلة الخاصة باللعبة أو الجهاز.", "gaming", "assia"]
    };
    const [message, source, next] = topics[symptom];
    update(symptom, message, source, null, ["Open " + V.labels[next], next]);
  }

  function reviewRequest(values) {
    const c = active();
    ctx.requestService = values.service;
    ctx.requestType = values.type;
    ctx.requestValues = values;
    const { type } = values;
    if (type === "Change Speed") {
      const fits = parseInt(values.speed, 10) <= c.attainable;
      const message = fits && values.port === "Supports requested speed"
        ? "راجع الباقة الجديدة وDue Date، ثم راجع Change Offering عند انطباق الشروط."
        : "السرعة المختارة أو حالة Port / Card تستدعي مراجعة الجاهزية قبل تغيير العرض.";
      return update(type, message, "speed", [["Requested speed", values.speed], ["Attainable Speed", c.attainable + " Mbps"], ["Due Date", values.due], ["Port / Card", values.port]], ["Customer 360", "customer"]);
    }
    if (type === "Change Location" && values.region === "Between Governorates") return update("Review required", sources.location.note, "location", null, ["Source Conflicts", "conflicts"]);
    if (type === "Cancellation") {
      const message = values.activity === "Call Back to CRM" ? "في المثال، راجع حالة الإلغاء والتحديث على الـOrder قبل تسليم الرقم." : "تابع حالة الأوردر قبل تسليم رقم الإلغاء. راجع PONR قبل تعديل الطلب.";
      return update(type, message, "cancel", Object.entries({ Activity: values.activity, Purpose: values.purpose }), ["Order Query", "om"]);
    }
    if (type === "Usage") return update("Usage", "راجع حالة التجديد والاستهلاك.", "usage", [["Remaining Quota", c.quota + " GB"], ["Renewal Date", c.renewal]], ["Customer 360", "customer"]);
    if (type === "Migration" || type === "Convergent Operations") return update(type, "راجع المنتجات الحالية وتبعية الأوامر قبل التسجيل.", "installation", [["Current products", values.products]], ["Order Query", "om"]);
    const source = type.startsWith("Change Location") || type === "Change Ownership" ? "location" : "bss";
    return update(type, "راجع بيانات الطلب وصلاحية التحقق قبل تسجيل متابعة تجريبية.", source, Object.entries(values).filter(([key]) => !["service", "type"].includes(key)), ["Create mock SR", "sr"]);
  }

  function evaluateOutage(values) {
    ctx.outageValues = { ...values, customer: active().id };
    const mode = auditRules.outage(values);
    ctx.outageMode = mode;
    const outcomes = {
      existing: ["Outage Follow-up", "راجع سجل IR الموجود لنفس البورت قبل فتح تذكرة فردية.", "outageDecision", ["Open Physical Cases", "physical"]],
      individual: ["Individual case", "المعطيات في المثال تشير للمسار الفردي. راجع حالة LOS وPON في Physical Cases.", "outageDecision", ["Open Physical Cases", "physical"]],
      global: ["Global outage", "المعطيات مطابقة لفرع العطل الجماعي في المثال. سجّل بيانات البورت في IR التجريبي.", "outageRecord"],
      review: ["Check Outage", "أكّد نتيجة البحث وحالة بقية الخطوط وعددها قبل تحديد الفرع.", "outageDecision"]
    };
    const [title, message, source, link] = outcomes[mode];
    update(title, message, source, null, link);
  }

  const forms = {
    registry(values) { ctx.registryFilter = values; render(); },
    adf({ type, code }) {
      const entry = auditRules.adf(type, code);
      if (!entry) return;
      ctx.adfType = type;
      ctx.adfCode = code;
      update(type + " " + code, "", type === "Status Code" ? "adfStatus" : "adfClose",
        [["Code Type", type], ["Code", code], ["Meaning", entry.meaning]], ["Open Trouble Tickets", "tts"]);
    },
    outage: evaluateOutage,
    ir({ host, port, problem }) {
      const activeId = active().id;
      if (ctx.outageMode !== "global" || ctx.outageValues?.customer !== activeId) return;
      const hostName = host.trim().toUpperCase();
      const portNumber = port.trim();
      if (!hostName || !portNumber) return toast("اكتب Host Name وOLT port من بيانات التدريب.");
      const exists = S.data.ir.find(item => item.host === hostName && item.port === portNumber && item.status === "Open");
      if (exists) return update("IR Record", "فيه سجل مفتوح لنفس البورت.", "outageRecord", [["IR", exists.id], ["Status", exists.status]]);
      const item = { id: S.id("IR"), customer: activeId, host: hostName, port: portNumber,
        problem, affected: Number(ctx.outageValues.affected), status: "Open" };
      S.data.ir.unshift(item);
      S.record("IR Record", item.id, activeId);
      update("IR Record", "تم تسجيل العطل التجريبي لنفس البورت.", "outageRecord", [["IR", item.id], ["Status", item.status]]);
    },
    wiki({ query }) { ctx.wikiQuery = query; render(); },
    customers({ query }) { ctx.customerQuery = query; render(); },
    sources({ query, day }) { ctx.sourceQuery = query; ctx.sourceDay = day; render(); },
    async "local-source"({ file: name, screen, pdfPage, timestamp }) {
      const target = window.FtthRegistry.find(item => item.id === screen || item.controls.some(control => control.auditId === screen));
      const file = ctx.localFiles.get(name) || localSources.entries().find(item => item.name === name)?.file;
      if (!target || !file) return;
      const type = localSources.typeFor(name);
      const page = Number(pdfPage);
      const seconds = Number(timestamp);
      const position = {};
      if (type === "application/pdf" && pdfPage && Number.isSafeInteger(page) && page > 0) position.pdfPage = page;
      if (type.startsWith("video/") && timestamp && Number.isFinite(seconds) && seconds >= 0) position.seconds = seconds;
      const control = target.controls.find(item => item.auditId === screen)?.auditId;
      const saved = await localSources.add(target.id, file, position, control);
      render();
      toast(saved ? "تم حفظ الملف وربطه بالشاشة على الجهاز." : "تم الربط للجلسة الحالية. التخزين المحلي غير متاح للملف.");
    },
    "cst-search"({ key, mode = M.cstSearchModes[0] }) {
      const normalized = key.trim().toUpperCase();
      ctx.cstSearchMode = mode;
      ctx.cstSearchKey = key;
      const item = normalized && S.data.customers.find(record => {
        const fields = {
          "Customer number": [record.number], Username: [record.id + "@LAB.INVALID"],
          "WAN IP": [demoIP(record)], "ONT serial": [record.serial]
        };
        return (fields[mode] || [record.number, record.account, record.serial, record.id]).includes(normalized);
      });
      if (!item) return update("Advanced Search", "مفيش سجل تجريبي مطابق لمفتاح البحث ده.", "cstAdvanced");
      activateCustomer(item.id);
      S.record("Advanced Search", "Customer selected");
      update("Advanced Search", "", "cstAdvanced", [["Customer ID", item.id], ["Service Number", item.number], ["Technology", item.tech]], ["Customer 360", "customer"]);
    },
    sr(values) {
      ctx.srDraft = values;
      if (ctx.srStage !== "Additional Information") { ctx.srStage = "Additional Information"; render(); return; }
      if (!values.notes.trim()) return toast("اكتب نتيجة أو وصفًا تجريبيًا.");
      const item = { ...values, id: S.id("SR"), customer: active().id, status: "Draft" };
      S.data.sr.unshift(item);
      S.record("Service Request", item.id + " · " + item.sub);
      ctx.srDraft = null;
      ctx.srStage = null;
      render();
      toast("تم حفظ " + item.id);
    },
    "sr-update"({ id, status }) {
      const item = S.data.sr.find(sr => sr.id === id);
      if (!item) return;
      item.status = status;
      S.record("SR Update", id + " · " + status, item.customer);
      close(); render(); toast("تم تحديث " + id);
    },
    "tts-search"({ query, status, mode }) {
      ctx.ticketQuery = query;
      ctx.ticketFilter = status || "All";
      ctx.ticketMode = mode || M.ticketSearchModes[0];
      render();
    },
    "new-ticket"({ type, note, team }) {
      if (!note.trim()) return toast("اكتب وصفًا تجريبيًا للتذكرة.");
      const duplicated = ctx.arg === "duplicated-ont" && type === "WCAP" && team === "FTTH Field Support";
      const item = { id: S.id("TT"), customer: active().id, title: duplicated ? "Duplicated ONT ID" : "", type, team, status: "Open", notes: [note.trim()] };
      S.data.tt.unshift(item);
      S.record("Trouble Ticket", item.id + " · " + type);
      ctx.ticketQuery = "";
      ctx.ticketFilter = "All";
      ctx.ticketMode = M.ticketSearchModes[0];
      render(); toast("تم إنشاء " + item.id);
      openTicket(item.id);
    },
    "ticket-update"({ id, status, team, note = "" }) {
      const item = S.data.tt.find(t => t.id === id);
      if (!item) return;
      if (note.length > 2000) return toast("اكتب تعليق لا يزيد عن 2000 حرف.");
      item.status = status;
      item.team = team;
      if (note.trim()) item.notes.push(note.trim());
      S.record("Ticket Update", id + " · " + status, item.customer);
      close(); render(); toast("تم تحديث " + id);
    },
    "orders-search"({ query, service }) {
      ctx.orderQuery = query;
      ctx.orderService = service;
      render();
    },
    "order-update"({ id, activity, status, error, timeout, note }) {
      const item = S.data.orders.find(o => o.id === id);
      if (!item) return;
      if (status === "Completed") activity = "Completed";
      if (activity === "Completed" && status !== "Completed") {
        return toast("اختَر Completed كحالة للأوردر أو حدّد مرحلة تانية.");
      }
      Object.assign(item, { activity, status, error: error.trim() || "—", timeout });
      if (note.trim()) item.notes.push(note.trim());
      const fbb = auditRules.dependentOrder(S.data.orders, item);
      if (fbb) {
        fbb.parentOrderId = item.id;
        fbb.activity = "Network Activation";
        fbb.status = "In Progress";
        fbb.notes.push("اكتمل أمر Fixed Voice المرتبط.");
      }
      S.record("Order Update", id + " · " + status, item.customer);
      close(); render(); toast("تم تحديث " + id);
    },
    "new-customer"(values) {
      if (!values.name.trim()) return toast("اكتب اسمًا للعملية التجريبية.");
      const item = S.createCustomer({ ...values, name: values.name.trim() });
      selectCustomer(item.id);
      toast("تم إنشاء " + item.id);
    },
    hdm({ operation, value }) {
      const c = active();
      if (!c.verified) return update("Verification required", "أكّد التحقق التجريبي قبل أي تغيير لإعدادات CPE.", "hdm");
      if (!value.trim()) return toast("اكتب قيمة تجريبية صالحة.");
      if (operation === "Wi-Fi Configuration") c.ssid = value.trim();
      if (operation === "Change Line Code") c.lineCode = value;
      if (operation === "Password Change") c.passwordChanges++;
      S.record(operation, "Mock action applied");
      const summary = operation === "Wi-Fi Configuration" ? ["SSID", c.ssid] : operation === "Change Line Code" ? ["Line Code", c.lineCode] : ["Password Change", "Applied in lab"];
      update(operation, "تم حفظ نتيجة التغيير التجريبي.", "hdm", [summary]);
    },
    availability(values) {
      const supported = !(values.tech === "MSAN/TDM" && values.service === "FBB");
      ctx.availability = { ...values, ok: supported && values.coverage === "Available", customer: active().id };
      const message = !supported ? "اختَر التقنية الملائمة لخدمة FBB في الحالة التدريبية." :
        values.coverage === "Available" ? "تقدر تبدأ New Registration في المحاكي." :
          values.coverage === "Survey Required" ? "سجّل حالة Survey لمراجعة الجاهزية قبل التسجيل." : "No Free Port. راجع متابعة المرحلة قبل فتح تسجيل.";
      update("Check Availability", message, "signup", [["Service", values.service], ["Technology", values.tech], ["Coverage", values.coverage]]);
    },
    register({ type, plan }) {
      const availability = ctx.availability;
      if (!availability?.ok || availability.customer !== active().id) return toast("ابدأ بتأكيد توفر الخدمة.");
      const create = (service, activity, status) => ({
        id: S.id("ORD"), customer: active().id, type, service, activity, status, timeout: "No", error: "—",
        notes: [availability.tech + " · " + plan + " · Mock order"]
      });
      const first = create(availability.service, "Survey", "In Progress");
      if (availability.service === "Convergent" && type === "New Registration") {
        first.service = "Fixed Voice";
        const dependent = create("FBB", "Awaiting FV", "Pending");
        dependent.parentOrderId = first.id;
        dependent.notes.push("مرتبط بالطلب " + first.id);
        S.data.orders.unshift(dependent);
      }
      S.data.orders.unshift(first);
      S.record("Mock Order", first.id);
      ctx.availability = null;
      ctx.orderQuery = "";
      ctx.orderService = "All";
      go("om");
      toast("تم إنشاء " + first.id);
    },
    request: reviewRequest,
    physical: evaluatePhysical,
    logical: evaluateLogical,
    payment({ reference, channel }) {
      ctx.paymentReference = reference.trim().toUpperCase();
      ctx.paymentChannel = channel;
      ctx.payment = S.data.payments.find(item => item.id === ctx.paymentReference && item.channel === channel && item.customer === active().id) || null;
      if (!ctx.payment) return update("Payment Query", "مفيش عملية مطابقة للرقم والقناة على حساب العميل المحدد.", "billing");
      const { id, status, amount } = ctx.payment;
      S.record("Payment Query", id + " · " + status);
      update("Payment Details", "", "billing", [["Payment Reference", id], ["Channel", channel], ["Status", status], ["Demo Amount", amount + " EGP"]]);
    },
    iptv(values) {
      ctx.iptv = values;
      const { tech, speed, sets } = values;
      const message = tech === "ADSL" ? "ADSL خارج نطاق IPTV في المثال المرجعي." :
        tech === "VDSL" && Number(speed) < 28 ? "أقل من أهلية VDSL المعتادة 28 Mbps في السلايد. راجع الفرع الخاص بتأثير السرعة." :
          "التقنية مناسبة في الحالة التدريبية. كل شاشة تحتاج STB.";
      update("IPTV Eligibility", message, "iptv", [["Technology", tech], ["Eligibility speed", speed + " Mbps"], ["STB count", tech === "ADSL" ? "—" : sets]]);
    },
    answer({ answer }) {
      const item = safeCaseId(ctx.arg);
      if (!item) return;
      const state = S.data.training[item.id] ||= { answers: [], complete: false };
      const selected = Number(answer);
      if (state.complete || !item.steps[state.answers.length][1][selected]) return;
      state.answers.push(selected);
      state.complete = state.answers.length === item.steps.length;
      if (state.complete) S.record("Training Mode", item.title + " · Completed", item.customer);
      else S.save();
      render(true);
    }
  };

  choice("#lookup").addEventListener("submit", event => {
    event.preventDefault();
    const query = getFields(event.target).q.trim();
    if (query) go("search/" + encodeURIComponent(query));
  });

  document.addEventListener("submit", event => {
    const name = event.target.dataset.form;
    if (!Object.hasOwn(forms, name)) return;
    event.preventDefault();
    forms[name](getFields(event.target));
  });

  document.addEventListener("change", event => {
    const field = event.target;
    const form = field.closest("form");
    const values = form?.dataset.form ? getFields(form) : {};
    if (field.id === "source-files") {
      const files = Array.from(field.files).filter(file => localSources.typeFor(file.name));
      for (const file of files) ctx.localFiles.set(file.name, file);
      ctx.sourcePickerOpen = true;
      toast(files.length ? "تم تجهيز " + files.length + " ملف محلي" : "اختَر PDF أو صورة أو تسجيل مدعوم.");
      render();
    }
    if (form?.dataset.form === "adf" && field.name === "type") {
      ctx.adfType = values.type;
      ctx.adfCode = null;
      ctx.result = null;
      render();
      root.querySelector('select[name="type"]')?.focus();
    }
    if (form?.dataset.form === "sr" && ["lob", "type", "category", "sub", "motive"].includes(field.name)) {
      ctx.srDraft = values; render(); root.querySelector(`select[name="${field.name}"]`)?.focus();
    }
    if (form?.dataset.form === "request" && ["service", "type"].includes(field.name)) {
      ctx.requestService = values.service;
      ctx.requestType = values.type;
      ctx.requestValues = null;
      ctx.result = null;
      render();
      root.querySelector(`select[name="${field.name}"]`)?.focus();
    }
    if (form?.dataset.form === "hdm" && field.name === "operation") {
      ctx.hdmOperation = values.operation;
      ctx.result = null;
      render();
      root.querySelector('select[name="operation"]')?.focus();
    }
    if (form?.dataset.form === "physical" && field.name === "migration") {
      ctx.physicalForm = values;
      ctx.result = null;
      render();
      root.querySelector('select[name="migration"]')?.focus();
    }
  });

  const buttons = {
    close,
    openCustomer() { go("customer"); },
    selectCustomer,
    customerTab(value) { ctx.customerTab = value; render(); },
    usageDetails() {
      const customer = active();
      modal("Usage details", V.facts([["Customer", customer.id], ["Remaining quota", customer.quota + " GB"],
        ["Renewal date", customer.renewal]]) + V.ref("cstUsageDetails"));
    },
    cstTab(value) { ctx.cstTab = value; ctx.result = null; render(); },
    cstAction: cstCommand,
    serialRead(value) {
      const customer = active();
      const reading = auditRules.serial(customer, value);
      if (!reading) return;
      if (ctx.serialReadings?.customer !== customer.id) ctx.serialReadings = { customer: customer.id };
      ctx.serialReadings[value] = reading;
      ctx.result = null;
      render();
    },
    serialCompare() {
      const customer = active();
      const state = ctx.serialReadings;
      if (!state?.online || !state.port || state.customer !== customer.id) {
        return update("Read both values", "اعمل القراءتين لنفس العميل قبل المقارنة.", "system");
      }
      const mismatch = state.online !== state.port;
      update(mismatch ? "Duplicated ONT ID" : "Matching ONT Serial",
        mismatch ? "راجع فرع WCAP وافتح نموذج التذكرة المعبّأ للتدريب." : "القراءتان متطابقتان في الحالة التجريبية.",
        mismatch ? "duplicatedOnt" : "system", [["Online Serial", state.online], ["Port Serial", state.port]],
        mismatch ? ["Open Trouble Tickets", "tts/duplicated-ont"] : null);
    },
    ticketTab(value) { ctx.ticketTab = value; ctx.ticketFilter = "All"; render(); },
    ticket: openTicket,
    order: openOrder,
    srId: openSr,
    srBack() {
      ctx.srDraft = getFields(root.querySelector('[data-form="sr"]'));
      ctx.srStage = "Basic Information";
      render();
    },
    dialog: showDialog,
    reset() {
      close();
      S.reset();
      const localFiles = ctx.localFiles;
      for (const key of Object.keys(ctx)) delete ctx[key];
      ctx.localFiles = localFiles;
      go("home");
      toast("رجعت السجلات التجريبية للحالة الابتدائية.");
    },
    source: sourceModal,
    wikiTab(value) { ctx.wikiTab = value; ctx.wikiQuery = ""; render(); },
    wikiLabel(value, target) {
      const id = target.dataset.wikiSource;
      const item = sources[id];
      modal(value, V.note("العنصر مفهرس للمراجعة. وجهته التشغيلية غير موثقة في اللقطات المتاحة للمحاكي.")
        + V.facts([["Recorded in", item.title], ["PDF Page", item.pages], ["Timestamp", dateLabel(item.seconds)]]) + V.actions(V.ref(id)));
    },
    sourceDay(value) {
      ctx.sourceDay = value;
      ctx.sourceQuery = "";
      render(true);
    },
    asset(value, target) {
      const file = ctx.localFiles.get(value);
      if (file) viewAsset(file, sources[target.dataset.assetSource]);
    },
    localAsset(id) {
      const record = localSources.get(id);
      if (record) viewAsset(record.file, record, record.name);
    },
    async unlinkLocal(id) {
      const removed = await localSources.unlink(id);
      render();
      toast(removed ? "تم إزالة الربط من الشاشة." : "تعذّر إزالة الربط.");
    },
    trainFilter(value) { ctx.trainingFilter = value; render(); },
    retry(value) {
      delete S.data.training[value];
      S.save();
      render(true);
    },
    assia(value) {
      const c = active();
      const state = c.rx !== null && c.rx <= -25 ? "ONT degraded" : c.speed || c.service === "Fixed Voice" ? "Link detected" : "Check device";
      const title = value === "real" ? "Real Time Diagnostic" : "Clear View";
      S.record(title, state);
      update(title, "النتيجة محسوبة من حالة الخط التجريبي.", "attenuation", [["Line result", state], ["Last Log", c.log], ["Technology", c.tech]], ["Physical Cases", "physical"]);
    },
    hdm(value) {
      const c = active();
      if (value === "verify") {
        c.verified = !c.verified;
        S.record("HDM Verification", c.verified ? "Verified (demo)" : "Verification cleared");
        return update("Verification", c.verified ? "تم تأكيد التحقق للتدريب." : "تم مسح التحقق التجريبي.", "hdm");
      }
      if (["basic", "count", "wlan"].includes(value)) {
        const reachable = c.status === "Active";
        const items = {
          basic: ["Get device basic info", [["CPE Type", c.tech === "FTTH" ? "GPON ONT" : "DSL CPE"], ["Device Status", reachable ? "Reachable" : "Needs review"], ["Serial", c.serial]]],
          count: ["Get number of connected devices", [["Connected devices", reachable ? "2 · mock" : "Unavailable"]]],
          wlan: ["Get WLAN list", [["SSID", reachable ? c.ssid : "Unavailable"], ["Connected mock devices", reachable ? "LAB-DEVICE-01, LAB-DEVICE-02" : "Unavailable"]]]
        };
        const [title, details] = items[value];
        return update(title, "نتيجة من سجل الجهاز التجريبي.", "hdmView", details);
      }
      if (!c.verified) return update("Verification required", "أكّد التحقق التجريبي قبل Reset CPE.", "hdm");
      c.restarts++;
      S.record("Reset CPE", "Mock reset #" + c.restarts);
      update("Reset CPE", "تم إجراء المحاكاة على سجل الجهاز.", "hdm", [["Restart count", c.restarts]]);
    },
    billing(value) {
      ctx.payment = null;
      const messages = {
        quota: ["Extra Quota", "راجع الكوتة الحالية ودورة التجديد في الحساب قبل اختيار المسار المناسب."],
        salfny: ["Salfny", "راجع حالة الحساب والأهلية في المرجع قبل إبلاغ العميل بإتاحة الخدمة."],
        cash: ["Cash Payment", "ابحث بقناة Cash ورقم المرجع على الحساب التجريبي."]
      };
      update(...messages[value], "billing");
    },
    paymentSr,
    other(value) {
      if (value === "voice") return update("UNMS Voice Only", "راجع حالة البيانات والفواتير وتوصيل التليفون على الـONT.", "voice", null, ["FTTH Voice Only Down", "case/voice-only"]);
      update("ADF", "اقرأ نوع الكود وسياقه قبل متابعة التذكرة.", "adf",
        [["Status Code 633", "FTTH – Visit Scheduled"], ["Close Code 95", "Customer postponed visit"]], ["Open Trouble Tickets", "tts"]);
    }
  };

  document.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.id === "menu") {
      const open = document.body.classList.toggle("mobile-nav");
      button.setAttribute("aria-expanded", String(open));
      return;
    }
    const entry = Object.entries(button.dataset).find(([name]) => Object.hasOwn(buttons, name));
    if (entry) buttons[entry[0]](entry[1], button);
  });

  dialog.addEventListener("click", event => {
    if (event.target === dialog) close();
  });

  window.addEventListener("hashchange", navigate);
  document.querySelector(".skip")?.addEventListener("click", event => {
    event.preventDefault();
    root.focus();
  });
  window.addEventListener("storage", event => {
    if (event.key === "ftth-workbench-v2" && event.newValue !== event.oldValue) {
      toast("السجلات اتحدّثت في تبويب تاني. اعمل تحديث للصفحة عشان تقرأ النسخة الجديدة.");
    }
  });
  navigate();
  localSources.ready.then(() => {
    if (localSources.entries().length) render();
  });
  if ("serviceWorker" in navigator && window.isSecureContext && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
