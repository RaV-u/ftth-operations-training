"use strict";

window.FtthViews = (() => {
  const S = window.FtthStore;
  const sources = window.FtthSources;
  const model = window.FtthModel;
  const cases = window.FtthCases;
  const registry = window.FtthRegistry;
  const rules = window.FtthAuditRules;
  const text = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const nav = [
    ["Workspace", [["home", "Overview", "⌂"], ["customers", "Customer Lookup", "⌕"], ["customer", "Customer 360", "◉"], ["workbench", "My Workbench", "▦"]]],
    ["Systems", [["cst", "CST360", "⌁"], ["bss", "BSS", "▤"], ["tts", "TTS", "▧"], ["om", "OM Tool", "▱"], ["assia", "ASSIA", "∿"], ["hdm", "HDM", "▣"]]],
    ["Operations", [["subscription", "New Subscription", "+"], ["requests", "Customer Requests", "↔"], ["billing", "Billing & Payments", "▥"], ["physical", "Physical Cases", "△"], ["logical", "Logical Cases", "◇"], ["other", "Other Systems", "⊞"]]],
    ["Study", [["training", "Training Mode", "▶"], ["wiki", "Wiki Guide", "▤"], ["sources", "Source Library", "□"], ["conflicts", "Source Conflicts", "≋"], ["registry", "Screen Registry", "▤"], ["coverage", "Source Coverage Dashboard", "◫"]]]
  ];
  const labels = Object.fromEntries(nav.flatMap(([, items]) => items.map(([id, title]) => [id, title])).concat([["sr", "Service Request"], ["search", "Search Results"], ["case", "Training Mode"], ["adf", "ADF Status / Close Codes"], ["serial", "ONT Serial Comparison"], ["outage", "Outage Check"]]));
  const descriptions = {
    customer: "راجع تفاصيل الخدمة والباقة والبورت للعميل التجريبي.",
    cst: "اختبر Port Actions واقرأ نتائج NST وSession Logs على السجل المحدد.",
    bss: "ابحث عن مشترك، افتح ملفه، وراجع الطلبات والتذاكر والفواتير.",
    tts: "ابحث عن تذكرة تجريبية وحدّث حالة السجل أو الفريق أو التعليقات.",
    om: "ابحث برقم الأوردر أو رقم الخدمة، وراجع المرحلة وحالة الطلب.",
    assia: "قارن حالة الوصلة والقراءة البصرية أو DSL وشغّل فحصًا تجريبيًا.",
    hdm: "راجع حالة CPE وتدرّب على تغيير إعدادات الجهاز بعد التحقق.",
    workbench: "ادخل إلى سجلات الطلبات والتذاكر ومسارات المتابعة من مكان واحد.",
    subscription: "افحص توفر الخدمة، ثم أنشئ طلب تسجيل أو Migration وتابعه في OM.",
    requests: "اختَر نوع الخدمة وشوف الحقول ومسار المراجعة الخاص بالطلب.",
    billing: "راجع الفاتورة وابحث عن العملية برقمها وقناة الدفع قبل توثيق المشكلة.",
    physical: "استخدم حالة LOS وPON والـLogs للتدريب على تحديد فرع المشكلة.",
    logical: "ابدأ بالـLogical Verification، ثم صنّف المشكلة واختَر الأداة المناسبة.",
    other: "تدرّب على الشاشات الموثقة، وراجع المراجع المتاحة لبقية الأدوات."
  };
  const show = (name, body, extra = "") => `<section class="surface ${extra}"><h2>${name}</h2>${body}</section>`;
  const p = value => `<p class="muted" dir="auto">${text(value)}</p>`;
  const badge = (value, style = "") => `<span class="badge ${style}">${text(value)}</span>`;
  const tone = status => ["Active", "Open", "Completed", "Posted", "Available", "Up"].includes(status) ? "good"
    : ["Closed", "Draft"].includes(status) ? "" : "warn";
  const quiet = (title, route) => `<a class="button secondary" href="#${route}">${text(title)}</a>`;
  const jump = (title, route) => `<a class="button primary" href="#${route}">${text(title)}</a>`;
  const submit = (title, style = "primary") => `<button class="button ${style}" type="submit">${text(title)}</button>`;
  const action = (title, attrs, style = "secondary") => `<button class="button ${style}" type="button" ${attrs}>${text(title)}</button>`;
  const field = (label, name, inner) => `<label class="field"><span>${text(label)}</span>${inner}</label>`;
  const input = (label, name, value = "", options = "") => field(label, name, `<input name="${name}" value="${text(value)}" ${options}>`);
  const select = (label, name, values, selected = "") => field(label, name, `<select name="${name}">${values.map(value => `<option${value === selected ? " selected" : ""}>${text(value)}</option>`).join("")}</select>`);
  const textarea = (label, name, required = false, maxLength = 400) => field(label, name, `<textarea name="${name}" maxlength="${maxLength}"${required ? " required" : ""}></textarea>`);
  const fields = (...body) => `<div class="form-grid">${body.join("")}</div>`;
  const actions = (...content) => `<div class="actions">${content.join("")}</div>`;
  const ref = id => sources[id] ? `<button type="button" class="source-link" data-source="${id}">↗ ${text(sources[id].title)}</button>` : "";
  const form = (name, body) => `<form data-form="${name}">${body}</form>`;
  const note = (message, variant = "") => `<p class="notice ${variant}" dir="auto">${text(message)}</p>`;
  const anchor = (label, route) => `<a class="text-link" href="#${route}">${text(label)}</a>`;
  const create = (label, name) => action(label, `data-dialog="${name}"`, "primary");
  const stack = (...body) => `<div class="stack">${body.join("")}</div>`;
  const split = (...body) => `<div class="split">${body.join("")}</div>`;
  const table = (headers, rows) => rows.length ? `<div class="table-wrap"><table><thead><tr>${headers.map(h => `<th scope="col">${text(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(value => `<td>${value}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : p("مفيش سجلات مطابقة.");
  const facts = entries => `<dl class="facts">${entries.map(([label, value]) => `<div><dt>${text(label)}</dt><dd dir="auto">${text(value ?? "—")}</dd></div>`).join("")}</dl>`;
  const tiles = entries => `<div class="tiles">${entries.map(([title, summary, route, symbol]) => `<a class="tile" href="#${route}"><span class="tile-icon" aria-hidden="true">${symbol || "↗"}</span><span><b>${text(title)}</b><small dir="auto">${text(summary)}</small></span><span class="tile-arrow" aria-hidden="true">↗</span></a>`).join("")}</div>`;
  const result = (ctx, defaultText) => ctx.result ? `<div aria-live="polite" class="result"><h3>${text(ctx.result.title)}</h3>${ctx.result.items ? facts(ctx.result.items) : ""}${ctx.result.message ? p(ctx.result.message) : ""}${ref(ctx.result.source)}${ctx.result.link ? actions(quiet(ctx.result.link[0], ctx.result.link[1])) : ""}</div>` : p(defaultText);
  const matches = (value, query) => String(value).toLowerCase().includes(query.toLowerCase().trim());
  const caseCount = () => Object.values(S.data.training).filter(item => item.complete).length;
  const progress = (completed, total) => `<progress aria-label="حالات مكتملة" value="${completed}" max="${total}"></progress>`;

  function navigation(route) {
    const related = { case: "training", sr: "bss", adf: "other", serial: "cst", outage: "physical" };
    const actual = related[route] || route;
    return nav.map(([heading, entries]) => `<div class="nav-group"><p>${heading}</p>${entries.map(([id, label, symbol]) =>
      `<a href="#${id}"${actual === id ? ' aria-current="page"' : ""}><span aria-hidden="true">${symbol}</span>${label}</a>`
    ).join("")}</div>`).join("");
  }

  function activity() {
    const rows = S.data.activity.slice(0, 6).map(item => [
      text(item.title), text(item.customer), text(item.details),
      text(new Date(item.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }))
    ]);
    return show("Recent Activities", table(["Action", "Customer", "Result", "Time"], rows));
  }

  function home() {
    const waiting = cases.find(item => S.data.training[item.id] && !S.data.training[item.id].complete);
    const c = S.active();
    return `<section class="hero">
      <div class="hero-copy"><div class="hero-label"><span class="signal"></span> FTTH OPERATIONS LAB</div>
      <h1>تمارين الدعم الفني</h1><p dir="rtl">افتح سجل عميل، افحص حالة الخط، وجرّب خطوات المتابعة في الأدوات.</p>
      ${actions(jump(waiting ? "كمّل التدريب" : "ابدأ التدريب", waiting ? "case/" + waiting.id : "training"), quiet("Customer Lookup", "customers"))}</div>
      <div class="hero-diagram" aria-hidden="true"><i></i><i></i><i></i><b></b><b></b><b></b></div>
      </section>
      <div class="metrics">
        <a href="#training"><span>Training Progress</span><strong>${caseCount()} <small>/ ${cases.length}</small></strong>${progress(caseCount(), cases.length)}<span dir="rtl">حالات مكتملة</span></a>
        <a href="#customers"><span>Customer Records</span><strong>${S.data.customers.length}</strong><span dir="rtl">سجلات تجريبية</span></a>
        <a href="#tts"><span>Open Tickets</span><strong>${S.data.tt.filter(t => t.status !== "Closed").length}</strong><span dir="rtl">تذاكر قيد المتابعة</span></a>
        <a href="#om"><span>Orders in Progress</span><strong>${S.data.orders.filter(o => !["Completed", "Cancelled"].includes(o.status)).length}</strong><span dir="rtl">طلبات مفتوحة</span></a>
      </div>
      ${split(stack(show("System Shortcuts", tiles([
        ["Customer 360", "البيانات والخدمة", "customer", "◉"], ["CST360", "Port Actions · NST", "cst", "⌁"],
        ["BSS", "Service Request · Billing", "bss", "▤"], ["TTS", "Ticket Search · Updates", "tts", "▧"],
        ["OM Tool", "Order Query", "om", "▱"], ["ASSIA", "Line Diagnostics", "assia", "∿"]
      ])), activity()), stack(show("Active Customer", facts([["Customer", c.name], ["Service Number", c.number], ["Technology", c.tech], ["Service Status", c.status]]) + actions(quiet("Open Customer 360", "customer"))),
      show("Study by Session", p("ارجع ليوم التدريب والمرجع المرتبط بكل تمرين.") + actions(quiet("Wiki Guide", "wiki"), quiet("Source Library", "sources"), quiet("Source Conflicts", "conflicts")))))}
    `;
  }

  function customerRows(items) {
    return table(["Customer", "Service Number", "Technology", "Segment", "Status"], items.map(item => [
      `<button class="text-link" data-select-customer="${item.id}" type="button">${text(item.name)} <small>${item.id}</small></button>`,
      text(item.number), text(item.tech), text(item.segment), badge(item.status, tone(item.status))
    ]));
  }

  function customers(ctx) {
    const query = ctx.customerQuery || "";
    const items = S.data.customers.filter(c => matches([c.id, c.name, c.number, c.account, c.serial].join(" "), query));
    return show("Subscriber Search", form("customers", fields(input("Customer ID / Service / Account / ONT Serial", "query", query, 'maxlength="32" autocomplete="off"')) + actions(submit("Search"), create("Mock Customer", "new-customer"))) + customerRows(items));
  }

  function customerProfile(ctx) {
    const c = S.active();
    const group = ctx.customerTab || "Overview";
    const tabs = ["Overview", "Subscriber Information", "Account Information", "Port Status", "Consumption", "Top Applications", ...Object.keys(model.customerRecordTabs)];
    const sections = {
      Overview: [["Main Plan", c.plan], ["Configured Speed", c.configured + " Mbps"], ["Attainable Speed", c.attainable + " Mbps"], ["Operational Speed", c.speed + " Mbps"], ["Remaining Quota", c.quota + " GB"], ["Renewal Date", c.renewal]],
      "Subscriber Information": [["Customer ID", c.id], ["Customer Name", c.name], ["Service Number", c.number], ["Customer Segment", c.segment], ["Service", c.service], ["Technology", c.tech]],
      "Account Information": [["Account Number", c.account], ["Service Status", c.status], ["Rate Plan", c.plan], ["Renewal Date", c.renewal]],
      "Port Status": [["LOS", c.los], ["PON", c.pon], ["RX", c.rx === null ? "Unavailable" : c.rx + " dBm"], ["Last Log", c.log], ["Operational Speed", c.speed + " Mbps"]],
      Consumption: [["Remaining Quota", c.quota + " GB"], ["Cycle", "Training cycle"], ["Renewal Date", c.renewal]],
      "Top Applications": [["Streaming", c.quota > 0 ? "52% · mock" : "—"], ["Web", c.quota > 0 ? "31% · mock" : "—"], ["Other", c.quota > 0 ? "17% · mock" : "—"]]
    };
    let body = sections[group] ? facts(sections[group]) : "";
    if (["OM", "BSS Order"].includes(group)) {
      body = table(["Order ID", "Service", "Current Activity", "Status"], S.data.orders.filter(item => item.customer === c.id).map(item =>
        [`<button class="text-link" type="button" data-order="${text(item.id)}">${text(item.id)}</button>`,
          text(item.service), text(item.activity), badge(item.status, tone(item.status))]));
    }
    if (group === "SR") {
      body = table(["SR", "Sub Type", "Status"], S.data.sr.filter(item => item.customer === c.id).map(item =>
        [`<button class="text-link" type="button" data-sr-id="${text(item.id)}">${text(item.id)}</button>`,
          text(item.sub), badge(item.status, tone(item.status))]));
    }
    if (group === "TT" || group === "TTS") {
      const technical = model.ticketProblems.slice(0, 6);
      body = table(["Ticket Number", "Problem", "Status"], S.data.tt.filter(item => item.customer === c.id && (group === "TT" || technical.includes(item.type))).map(item =>
        [`<button type="button" class="text-link" data-ticket="${text(item.id)}">${text(item.id)}</button>`,
          text(item.type), badge(item.status, tone(item.status))]));
    }
    if (group === "Consumption") body += actions(action("Check Details", "data-usage-details"));
    const source = model.customerRecordTabs[group] || (group === "Consumption" ? "usage" : "cst");
    return split(show(text(c.name), `<div class="label-row">${badge(c.status, tone(c.status))}${badge(c.tech)}${badge(c.service)}</div>${tabBar(tabs, group, "customer-tab")}${body}${ref(source)}`,
      "profile-surface"), stack(show("Actions", actions(quiet("CST360", "cst"), quiet("BSS", "bss"), quiet("ASSIA", "assia"), quiet("HDM", "hdm"), quiet("OM Tool", "om"))),
      show("Customer Records", actions(quiet("Service Request", "sr"), quiet("Trouble Ticket", "tts"), quiet("Billing", "billing")))));
  }

  function tabBar(values, current, attribute) {
    return `<div class="tabs" role="group" aria-label="خيارات العرض">${values.map(value => `<button type="button" data-${attribute}="${text(value)}" aria-pressed="${value === current}">${text(value)}</button>`).join("")}</div>`;
  }

  function cst(ctx) {
    const groups = { "Port Actions": "port", NST: "nst", "Super Agent": "super", "Advanced Search": "advanced", Logs: "logs" };
    const current = ctx.cstTab || "Port Actions";
    const c = S.active();
    const filtered = model.toolActions[groups[current]].filter(command => {
      if (["Get serial on port", "Get port Attenuation", "Get port speed", "Restart ONT"].includes(command)) return c.tech === "FTTH";
      if (command === "Restart Port") return c.tech !== "FTTH";
      return true;
    });
    const controls = current === "Advanced Search"
      ? form("cst-search", fields(select("Search by", "mode", model.cstSearchModes, ctx.cstSearchMode),
        input("Service Number / Account Number / ONT Serial", "key", ctx.cstSearchKey ?? c.number, 'maxlength="48" required')) + actions(submit("Search"))) +
        actions(action("Check availability", 'data-cst-action="Check Availability"'))
      : actions(...filtered.map(command => action(command, `data-cst-action="${text(command)}"`)));
    return split(show("CST360 Actions", tabBar(Object.keys(groups), current, "cst-tab") + controls + (current === "Port Actions" && c.tech === "FTTH" ? actions(quiet("Compare ONT Serial", "serial")) : "") + ref(current === "NST" || current === "Logs" ? "nstEvidence" : current === "Advanced Search" ? "cstAdvanced" : "cst")),
      show("Result", result(ctx, "اختَر إجراء عشان تشوف نتيجته على الخط التجريبي.")));
  }

  function bss(ctx) {
    const query = ctx.customerQuery || "";
    return stack(show("BSS · Subscriber Search", form("customers", fields(input("Customer ID / Service Number", "query", query, 'maxlength="32"')) + actions(submit("Search"))) +
      (query ? customerRows(S.data.customers.filter(c => matches([c.id, c.number, c.account, c.name].join(" "), query))) : ""), "profile-surface"), show("BSS Sitemap",
      tiles([["Customer Information", "Subscriber & Account", "customer"], ["Service Request", "Create / follow up SR", "sr"],
        ["Trouble Ticket", "Search / update ticket", "tts"], ["Billing", "Payments & account", "billing"],
        ["Products & Offers", "Plans and service changes", "requests"], ["Integrated Operations (New)", "Order Management", "om"]]) + ref("bss")));
  }

  function workbench() {
    const rows = model.paths.map(([a, b, c, d, e, route, id]) => `<div class="map-row"><ol>${[a,b,c,d,e].map(step => `<li>${text(step)}</li>`).join("")}</ol>${actions(quiet("Open workflow", route), ref(id))}</div>`).join("");
    return stack(show("My Workbench", tiles([
      ["Service Request", "Basic / Additional Information", "sr"], ["Trouble Ticket", "Ticket Details", "tts"],
      ["Integrated Operations", "Order Management", "om"], ["Accounts Receivable", "Payments and balance", "billing"],
      ["Debt Collection", "راجع حالة الفاتورة والدفع", "billing"]
    ])), show("Workflow Maps", rows));
  }

  function sr(ctx) {
    const c = S.active();
    const draft = ctx.srDraft || {};
    const lob = draft.lob || c.service;
    const types = model.srTypes[lob];
    const type = Object.keys(types).includes(draft.type) ? draft.type : Object.keys(types)[0];
    const category = Object.keys(types[type]).includes(draft.category) ? draft.category : Object.keys(types[type])[0];
    const subTypes = types[type][category];
    const sub = Object.keys(subTypes).includes(draft.sub) ? draft.sub : Object.keys(subTypes)[0];
    const motive = subTypes[sub].includes(draft.motive) ? draft.motive : subTypes[sub][0];
    const choices = fields(select("Line of Business", "lob", Object.keys(model.srTypes), lob), select("Type", "type", Object.keys(types), type),
      select("Category", "category", Object.keys(types[type]), category), select("Sub Type", "sub", Object.keys(subTypes), sub), select("Motive", "motive", subTypes[sub], motive));
    const status = ctx.srStage || "Basic Information";
    const detail = status === "Additional Information"
      ? `<button class="text-link" data-sr-back type="button">← Basic Information</button><h3>Additional Information</h3>${choices}${field("Service Content", "notes", `<textarea name="notes" maxlength="400" required>${text(draft.notes)}</textarea>`)}${actions(submit("Save mock SR"))}`
      : `<h3>Basic Information</h3>${choices}${actions(submit("Continue to Additional Information"))}`;
    const records = S.data.sr.filter(item => item.customer === c.id).map(item => [
      `<button type="button" class="text-link" data-sr-id="${item.id}">${item.id}</button>`,
      text(item.sub), text(item.motive), badge(item.status, tone(item.status))
    ]);
    return split(show("Create Service Request", p(c.id + " · " + c.number) + form("sr", detail) + ref("tree")), show("SR Register", table(["SR", "Sub Type", "Motive", "Status"], records)));
  }

  function tts(ctx) {
    const query = ctx.ticketQuery || "";
    const filter = ctx.ticketFilter || "All";
    const current = ctx.ticketTab || "Quick Search";
    const mode = ctx.ticketMode || model.ticketSearchModes[0];
    const customers = new Map(S.data.customers.map(customer => [customer.id, customer]));
    const tickets = S.data.tt.filter(item => {
      const customer = customers.get(item.customer);
      const searchKeys = {
        "Ticket Number": item.id,
        "DSL Phone": customer?.number,
        "Account Number": customer?.account,
        "User Name": customer?.name,
        "Domain Name": "LAB.INVALID",
        "FCC ID": item.fccId
      };
      const value = searchKeys[mode] ?? (mode === model.ticketSearchModes[0]
        ? [item.customer, item.type, item.title, ...Object.values(searchKeys)].join(" ") : "");
      return matches(value, query) && (filter === "All" || filter === item.status);
    });
    const search = form("tts-search", fields(select("Search by", "mode", model.ticketSearchModes, mode),
      input("Ticket Number / Customer / Service Number", "query", query, 'maxlength="48"'),
      current === "Advanced Search" ? select("Ticket Status", "status", ["All", ...model.ticketStates], filter) : "") + actions(submit("Search"), create("New mock ticket", "new-ticket")));
    const rows = tickets.map(t => {
      const customer = customers.get(t.customer);
      const open = label => `<button class="text-link" type="button" data-ticket="${text(t.id)}">${text(label)}</button>`;
      return [open(t.id), open(t.title || t.type), text(customer?.tech), text(t.type), badge(t.status, tone(t.status)),
        text(customer?.name || t.customer), text(customer?.account), text(t.team)];
    });
    return show("Trouble Tickets", tabBar(["Quick Search", "Advanced Search"], current, "ticket-tab") + search +
      table(["ID", "Ticket Title", "Platform", "Problem", "Status", "User Name", "Account Number", "Assignment"], rows) +
      p("مثال للتدريب · مينا ميخائيل · DSL-009 · ACC-009 · TT-009 · FCC-009") + ref("ttsSearchEvidence"));
  }

  function om(ctx) {
    const query = ctx.orderQuery || "";
    const service = ctx.orderService || "All";
    const rows = S.data.orders.filter(item => matches([item.id,item.customer,S.data.customers.find(c => c.id === item.customer)?.number].join(" "), query) && (service === "All" || service === item.service)).map(item => [
      `<button class="text-link" type="button" data-order="${item.id}">${item.id}</button>`,
      text(item.type), text(item.service), text(item.activity), badge(item.status, tone(item.status)), text(item.timeout)
    ]);
    return show("Order Query", form("orders-search", fields(input("Order ID / Service Number", "query", query, 'maxlength="32"'),
      select("Subscriber Type", "service", ["All", "FBB", "Fixed Voice", "Convergent"], service)) + actions(submit("Search"), quiet("New Subscription", "subscription"))) +
      table(["Order ID", "Order Type", "Service", "Current Activity", "Order Status", "Timeout"], rows) + ref("orders"));
  }

  function assia(ctx) {
    const c = S.active();
    const gp = c.tech === "FTTH";
    return split(show(gp ? "GPON Diagnostics" : "DSL Diagnostics", facts([["Access Technology", c.tech], ["Line Status", c.speed || c.service === "Fixed Voice" ? "Up" : "Check service"],
      ["Operational Speed", c.speed + " Mbps"], [gp ? "RX optical power" : "DSL Attenuation", gp ? (c.rx === null ? "Unavailable" : c.rx + " dBm") : "18 dB · mock"]]) +
      actions(action("Run Real Time Diagnostic", 'data-assia="real"', "primary"), action("Clear View", 'data-assia="clear"')) + ref("attenuation")),
      show("Technical Results", result(ctx, "شغّل الفحص التجريبي عشان تظهر النتيجة.")));
  }

  function hdm(ctx) {
    const c = S.active();
    return split(show("CPE Information", facts([["CPE Type", c.tech === "FTTH" ? "GPON ONT" : "DSL CPE"], ["Device Status", c.status === "Active" ? "Reachable" : "Needs review"],
      ["SSID", c.ssid], ["Line Code", c.lineCode], ["Verification", c.verified ? "Verified (demo)" : "Pending"]]) +
      actions(action(c.verified ? "Clear Verification" : "Confirm mock verification", 'data-hdm="verify"'),
        action("Reset CPE", 'data-hdm="reset"'), action("Get device basic info", 'data-hdm="basic"'),
        action("Get number of connected devices", 'data-hdm="count"'), action("Get WLAN list", 'data-hdm="wlan"')) + ref("hdm")),
    show("Supported Actions", form("hdm", fields(select("Action", "operation", ["Wi-Fi Configuration", "Password Change", ...(c.tech === "FTTH" ? [] : ["Change Line Code"])], ctx.hdmOperation),
      ctx.hdmOperation === "Change Line Code" ? select("Line Code", "value", ["Auto", "VDSL", "ADSL"], c.lineCode) :
        ctx.hdmOperation === "Password Change" ? input("New demo password", "value", "", 'type="password" minlength="8" maxlength="32" autocomplete="new-password" required') :
          input("SSID", "value", c.ssid, 'required maxlength="28"')) + actions(submit("Apply mock action"))) + result(ctx, "إجراءات الجهاز بتغيّر سجل اللاب بعد الـVerification.")));
  }

  function subscription(ctx) {
    const c = S.active();
    const available = ctx.availability;
    let register = "";
    if (available?.ok && available.customer === c.id) {
      register = show("New Registration", form("register", fields(select("Order Type", "type", ["New Registration", "Migration"]), select("Rate Plan", "plan", available.service === "Fixed Voice" ? ["Voice Only"] : ["Home 30", "Home 70", "Home 100"])) +
        actions(submit("Create mock order"))) + ref("installation"));
    }
    return split(stack(show("Check Availability", form("availability", fields(select("Service", "service", ["FBB", "Fixed Voice", "Convergent"], available?.service || c.service),
      select("Access Technology", "tech", ["FTTH", "VDSL", "MSAN/TDM"], available?.tech || c.tech),
      select("Coverage (lab)", "coverage", ["Available", "Survey Required", "No Free Port"], available?.coverage)) + actions(submit("Check Availability"))) + ref("signup")), register),
      show("Availability Result", result(ctx, "حدد نوع الخدمة والتقنية ومعطيات التغطية التجريبية.") + actions(quiet("Order Follow-up", "om"))));
  }

  function requests(ctx) {
    const c = S.active();
    const service = ctx.requestService || c.service;
    const types = model.requestTypes[service];
    const request = types.includes(ctx.requestType) ? ctx.requestType : types[0];
    const values = ctx.requestValues?.type === request ? ctx.requestValues : {};
    const detail = fields(...(model.requestFields[request] || []).map(([label, key, options]) => select(label, key, options, values[key])));
    return split(show("Request Classification", form("request", fields(select("Service", "service", Object.keys(model.requestTypes), service),
      select("Request Type", "type", types, request)) + detail + actions(submit("Review request"))) + ref("speed")),
      show("Request Review", result(ctx, "الطلب التجريبي بيعرض الفرع المناسب أو نقطة المراجعة المطلوبة.")));
  }

  function billing(ctx) {
    const c = S.active();
    return split(stack(show("Payment Query", form("payment", fields(input("Payment Reference", "reference", ctx.paymentReference || "", 'placeholder="PAY-004" required maxlength="20"'),
      select("Channel", "channel", ["Electronic", "Cash"], ctx.paymentChannel)) + actions(submit("Search payment"))) + ref("billing")),
      show("Payment Records", table(["Reference", "Channel", "Amount", "Status"], S.data.payments.filter(item => item.customer === c.id).map(item => [text(item.id), text(item.channel), text(item.amount + " EGP"), badge(item.status, tone(item.status))])))),
    stack(show("Billing Details", facts([["Account Number", c.account], ["Service Status", c.status], ["Remaining Quota", c.quota + " GB"]]) +
      actions(action("Extra Quota", 'data-billing="quota"'), action("Salfny", 'data-billing="salfny"'), action("Cash Payment", 'data-billing="cash"'))),
      show("Result", result(ctx, "ابحث عن عملية دفع أو اختَر موضوعًا للتدريب.") +
        (ctx.payment?.status === "Not posted" ? actions(action("Record Payment Not Clear", 'data-payment-sr', "primary")) : ""))));
  }

  function physical(ctx) {
    const c = S.active();
    const f = ctx.physicalForm || {};
    return split(show("Observed Conditions", form("physical", fields(select("LOS", "los", ["Off", "Red / On", "Flapping"], f.los || c.los),
      select("PON", "pon", ["Stable", "Blinking", "Off"], f.pon || c.pon), select("CST360 / IR Outage", "outage", ["Unknown", "No", "Yes"], f.outage),
      select("Migration order", "migration", ["No", "Yes"], f.migration),
      f.migration === "Yes" ? select("Logs after Effective Date", "effective", ["Unknown", "No", "Yes"], f.effective) : "",
      select("Last Log", "log", ["Accepted", "Reject: Wrong NAS Port ID", "Reject: Wrong Credentials", "No recent logs"], f.log || c.log),
      input("RX optical power (dBm)", "rx", f.rx ?? c.rx ?? "", 'type="number" min="-60" max="0" step="0.01"')) + actions(submit("Evaluate physical case"))) + ref("wcap")),
      show("Case Route", result(ctx, "أكّد حالة الـOutage واللمبات عشان تقيّم الفرع.") + actions(quiet("Open Outage Check", "outage"))));
  }

  function logical(ctx) {
    const f = ctx.logicalForm || {};
    return split(show("Logical Verification", form("logical", fields(select("Symptom", "symptom", ["Browsing All Sites", "Logical Instability", "Slowness", "Unable to Obtain IP", "Wireless", "Gaming / IoT"], f.symptom),
      select("Service / Pool / Logs verified?", "verified", ["No", "Yes"], f.verified),
      select("Ethernet test", "ethernet", ["Not tested", "Works", "Fails"], f.ethernet),
      select("ASSIA / Clear View", "clear", ["Normal", "Degraded", "Dispatch recommended", "Unavailable"], f.clear),
      select("Last Log", "log", ["Accepted", "Reject: Wrong NAS Port ID", "Repeated sessions", "No recent logs"], f.log)) +
      actions(submit("Evaluate logical case"))) + ref("logical9")), show("Case Route", result(ctx, "ابدأ بالـVerification، ثم سجّل نتيجة الاختبارات.")));
  }

  function other(ctx) {
    const c = S.active();
    return split(stack(show("IPTV", form("iptv", fields(select("Technology", "tech", ["FTTH", "VDSL", "SVDSL", "ADSL"], ctx.iptv?.tech || c.tech),
      input("Eligibility speed (Mbps)", "speed", ctx.iptv?.speed ?? c.attainable, 'type="number" min="0" max="1000" required'),
      select("Number of TVs", "sets", ["1", "2", "3"], ctx.iptv?.sets)) + actions(submit("Check IPTV scenario"))) + ref("iptv")),
      show("FTTH Tools", actions(action("ADF Status / Close Codes", 'data-other="adf"'), quiet("ADF Code Lookup", "adf"), action("UNMS Voice Only", 'data-other="voice"'), quiet("Outage Check", "outage")))),
      stack(show("Result", result(ctx, "جرّب IPTV أو افتح مسار ADF وUNMS.")), show("Study References",
        `<div class="link-stack">${ref("life")}${ref("system")}${ref("outage")}${ref("gaming")}${ref("concession")}</div>` + p("VAS وBranches وIVR متاحة كموضوعات في جرد Day 05. تفاصيل الشاشات الكاملة تحتاج المصدر الأصلي."))));
  }

  function serial(ctx) {
    const c = S.active();
    const readings = ctx.serialReadings?.customer === c.id ? ctx.serialReadings : {};
    return split(show("CST360 · Port Actions", p(c.id + " · " + c.tech) +
      (c.tech === "FTTH" ? actions(
        action("Get all online values", 'data-serial-read="online"'),
        action("Get serial on port", 'data-serial-read="port"'),
        action("Compare ONT Serial", 'data-serial-compare', "primary")
      ) + facts([["Get all online values", readings.online], ["Get serial on port", readings.port]]) :
        note("شاشة المقارنة متاحة على سجل FTTH. اختَر عميل FTTH من Customer Lookup.")) + ref("system")),
      show("Result", result(ctx, "اقرأ قيمة الـSerial من الإجراءين لنفس العميل.")));
  }

  function adf(ctx) {
    const type = ctx.adfType || "Status Code";
    return split(show("Code Lookup", form("adf", fields(select("Code Type", "type", Object.keys(rules.adfCodes), type),
      select("Code", "code", Object.keys(rules.adfCodes[type]), ctx.adfCode || (type === "Status Code" ? "633" : "95"))) +
      actions(submit("Look up code"), quiet("Open Trouble Tickets", "tts"))) + ref(type === "Status Code" ? "adfStatus" : "adfClose")),
      show("Result", result(ctx, "حدد نوع الكود وبعدين اختَر الرقم من الجدول الخاص به.")));
  }

  function outage(ctx) {
    const values = ctx.outageValues || {};
    const isAllowed = ctx.outageMode === "global" && values.customer === S.active().id;
    const inputForm = form("outage", fields(
      select("CST360 / IR", "irStatus", ["Not checked", "Matching record", "No matching record"], values.irStatus),
      select("Other line working on same path", "otherLine", ["Unknown", "Yes", "No"], values.otherLine),
      input("No. affected customer", "affected", values.affected, 'type="number" min="1" max="128" step="1"')
    ) + actions(submit("Evaluate Outage")));
    const recordForm = isAllowed ? form("ir", fields(
      input("Host Name", "host", "LAB-OLT-01", 'required maxlength="32"'),
      input("OLT port", "port", "0/1/2", 'required maxlength="16"'),
      select("Problem Type", "problem", ["Port Down"]), input("No. affected customer", "affected", values.affected, "readonly")
    ) + actions(submit("Create mock IR record")) + ref("outageRecord")) : "";
    const rows = S.data.ir.filter(item => item.customer === S.active().id).map(item =>
      [text(item.id), text(item.host), text(item.port), text(item.affected), badge(item.status)]);
    return split(stack(show("How To Detect Global", inputForm + ref("outageDecision")),
      ...(recordForm ? [show("FTTH Global Add new record", recordForm)] : [])),
      stack(show("Case Route", result(ctx, "طابق بيانات الخط والبورت قبل اختيار المسار.")),
        show("IR Records", table(["IR", "Host Name", "OLT port", "Affected", "Status"], rows))));
  }

  function screenRegistry(ctx) {
    const filter = ctx.registryFilter || {};
    const systems = ["All", ...new Set(registry.map(screen => screen.system))];
    const entries = registry.filter(screen => !filter.system || filter.system === "All" || filter.system === screen.system);
    const local = window.FtthLocalSources?.entries() || [];
    const rows = entries.flatMap(screen => {
      const controls = screen.controls.length ? screen.controls : [{label: "—", type: "Reference", originalStatus: "Reference row", priority: "N/A"}];
      return controls.filter(control =>
        (!filter.target || filter.target === "All" || (filter.target === "Mapped in Workbench") === Boolean(control.destination)) &&
        (!filter.original || filter.original === "All" || filter.original === control.originalStatus) &&
        (!filter.priority || filter.priority === "All" || filter.priority === control.priority) &&
        matches([control.auditId, screen.id, screen.system, screen.title, control.label, control.options?.join(" ")].join(" "), filter.query || "")
      ).map(control => {
        const source = sources[control.source || screen.source];
        const target = registry.find(candidate => candidate.id === control.destination);
        return [text(control.auditId || screen.id), anchor(screen.title, screen.route), text(screen.system),
          text(control.label), text(control.type),
          text([control.condition, control.options?.join(" · ")].filter(Boolean).join(" | ")),
          target ? anchor(target.title, target.route) : badge("Unresolved", "warn"),
          badge(control.originalStatus, control.originalStatus === "Confirmed" ? "good" : "") +
            (control.sourceDestination ? `<br>${text(control.sourceDestination)}<br><small>${text(control.originalContext)}</small>` : ""),
          badge(control.priority), ref(control.source || screen.source) + `<br><small>${text(source?.pages || "—")}</small>` +
            local.filter(link => link.control === control.auditId && link.control)
              .map(link => action(link.name, `data-local-asset="${text(link.id)}"`)).join("")];
      });
    });
    return show("Screen Registry", p("عمود Workbench بيعرض الوجهة داخل المحاكي. وجهة النظام الأصلي تحتاج دليل مستقل على الانتقال نفسه.") +
      form("registry", fields(select("System", "system", systems, filter.system),
        select("Destination", "target", ["All", "Mapped in Workbench", "Unresolved"], filter.target),
        select("Original evidence", "original", ["All", "Confirmed", "Control observed", "Indexed reference", "Unverified", "Workbench-only", "Reference row"], filter.original),
        select("Audit priority", "priority", ["All", "P0", "P1", "P2", "N/A", "Verified"], filter.priority),
        input("Search screens and controls", "query", filter.query, 'maxlength="80"')) + actions(submit("Filter registry"))) +
      table(["ID", "Screen", "System", "Control", "Type", "Workbench Condition / Options", "Workbench Destination", "Original Destination Evidence", "Priority", "Source / Page"], rows));
  }

  function sourceCoverage() {
    const audit = window.FtthCoverage;
    const { totals, priorities, visualByVideo } = window.FtthAuditSummary;
    const reviews = window.FtthVisualReview;
    const duration = seconds => [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, Math.floor(seconds) % 60]
      .map(part => String(part).padStart(2, "0")).join(":");
    const format = value => new Intl.NumberFormat("en-US").format(value);
    return stack(show("Audit Summary", facts([
      ["Historically indexed PDFs", format(audit.pdf.indexed)],
      ["Known indexed pages (lower bound)", format(audit.pdf.knownPages)],
      ["PDFs without confirmed page totals", format(audit.pdf.unknownPageTotals)],
      ["Original PDFs accessed in this audit", format(audit.pdf.accessed)],
      ["Original PDF pages reviewed", format(audit.pdf.reviewedPages)],
      ["Original PDFs fully reviewed", format(audit.pdf.completed)],
      ["Screen recordings decoded", format(audit.videos.length)],
      ["Recording duration", duration(totals.duration)],
      ["Extracted Frames · native decode", format(totals.extractedFrames)],
      ["Candidate Screenshots", format(totals.candidates)],
      ["OCR Processed", format(totals.ocr)],
      ["Visually Reviewed · recording frames logged", format(totals.visual)],
      ["Confirmed Screens · distinct source panels", format(totals.confirmedScreens)],
      ["Registered Workbench screens", format(registry.length)],
      ["Control inventory", format(totals.controls)],
      ["Mapped Workbench controls", format(totals.mapped)],
      ["Workbench controls without a simulator destination", format(totals.controls - totals.mapped)],
      ["Original destination rows confirmed", format(totals.confirmedRows)],
      ["Original transitions confirmed", format(totals.uniqueTransitions)],
      ["Rows awaiting original evidence", format(totals.awaitingEvidence)],
      ["Workbench-only controls", format(totals.simulatorOnly)],
      ["Open Source Conflicts", format(totals.openConflicts)]
    ]) + note("فك كل الإطارات وتحديد لقطات الاختلاف مرحلة تحليل آلي. عدد الشاشات المؤكدة منفصل عن لقطات التغيير المرشحة، وصفحات PDF تُحسب عند مراجعة الأصل.") +
      actions(quiet("Screen Registry", "registry"), quiet("Source Conflicts", "conflicts"))),
      show("Original destination review queue", table(["Priority", "Rows"], priorities.map(row => row.map(text)))),
      show("Recording Coverage", table(["Recording", "Duration", "Extracted Frames", "PTS indexed", "Candidate Screenshots", "OCR Processed", "Visually Reviewed", "Review status"],
        audit.videos.map(v => [text(v.name), text(duration(v.duration)), text(format(v.frames)), text(format(v.timed)),
          text(format(v.candidates)), text(format(v.ocr)), text(format(visualByVideo[v.name] || 0)), badge(v.status)]))),
      show("CST360 · recording page review", table(["Page", "PTS (seconds)", "What was reviewed"],
        reviews.filter(doc => doc.pdf === "09-CST360.pdf").flatMap(doc => doc.review.map(row => [text(row.page), text(row.seconds), text(row.topic)])))),
      show("Priority documents · recording evidence", table(["Document", "Recording", "Pages observed", "Viewer page count"],
        reviews.filter(doc => doc.pdf !== "09-CST360.pdf" && !doc.pdf.startsWith("Recording sample")).map(doc => [text(doc.pdf), text(doc.recording),
          text(doc.review.map(row => row.page).filter(Boolean).join(", ") || "—"), text(doc.pagesTotal || "—")]))),
      show("Drive / SharePoint Sessions", table(["Day", "SharePoint recordings", "Drive recordings", "Content verification"],
        audit.sessions.map(row => row.map(text)))),
      show("Original PDF verification", table(["PDF", "Reported page count", "Pages visually checked", "Access / review"], audit.originals.map(row => row.map(text)))));
  }

  function training(ctx) {
    const type = ctx.trainingFilter || "All cases";
    const types = ["All cases", ...new Set(cases.map(item => item.type))];
    const cards = cases.filter(item => type === "All cases" || item.type === type).map(item => {
      const state = S.data.training[item.id];
      return `<article class="case-card"><div class="label-row">${badge(item.type)}${badge(state?.complete ? "Completed" : state ? "In Progress" : item.level, state?.complete ? "good" : "")}</div>
        <h3>${text(item.title)}</h3><p dir="rtl">${text(item.brief)}</p><div class="case-footer"><span>${item.steps.length} خطوات</span>
        ${quiet(state?.complete ? "Review results" : state ? "Continue" : "Start scenario", "case/" + item.id)}</div></article>`;
    });
    return `<section class="study-header"><div><h2>Training Mode</h2><p dir="rtl">اختَر خطوات التعامل مع الحالة. التقييم وتفسير كل اختيار بيظهروا بعد آخر خطوة.</p></div>
      <div><strong>${caseCount()} / ${cases.length}</strong>${progress(caseCount(), cases.length)}</div></section>
      ${tabBar(types, type, "train-filter")}<div class="case-grid">${cards.join("")}</div>`;
  }

  function choicesFor(item, index) {
    const options = item.steps[index][1];
    const correctSlot = (Array.from(item.id).reduce((sum, char) => sum + char.charCodeAt(0), 0) + index) % options.length;
    const ordered = options.slice(1).map((_, offset) => offset + 1);
    ordered.splice(correctSlot, 0, 0);
    return ordered.map(position => [position, options[position][0]]);
  }

  function lesson(ctx) {
    const item = cases.find(scenario => scenario.id === ctx.arg);
    if (!item) return note("الحالة المطلوبة غير متاحة.");
    const state = S.data.training[item.id] || { answers: [] };
    const c = S.data.customers.find(customer => customer.id === item.customer);
    const current = state.answers.length;
    if (state.complete) {
      const score = state.answers.filter((answer, index) => item.steps[index][1][answer][1]).length;
      const reviews = item.steps.map(([question, options, explanation, route, source], index) => {
        const answer = options[state.answers[index]];
        return `<div class="review-row"><div class="label-row">${badge(answer[1] ? "Correct" : "Needs review", answer[1] ? "good" : "warn")}<strong dir="auto">${text(question)}</strong></div>
          ${facts([["Your choice", answer[0]], ["Suggested route", options.find(option => option[1])[0]]])}
          ${p(explanation)}${actions(ref(source), quiet(labels[route], route))}</div>`;
      });
      return split(show("Training Review · " + text(item.title), `<p class="score">${score} / ${item.steps.length}</p>${reviews.join("")}`),
        show("Next action", actions(quiet("Training Mode", "training"), action("Retry scenario", `data-retry="${item.id}"`))));
    }
    const [question, , , route] = item.steps[current];
    return split(show(text(item.title), `<div class="label-row">${badge(item.type)}${badge("Step " + (current + 1) + " / " + item.steps.length)}</div>${note(item.brief)}
      ${form("answer", `<fieldset><legend dir="auto">${text(question)}</legend>
        ${choicesFor(item, current).map(([index, label]) => `<label class="choice"><input type="radio" name="answer" value="${index}" required><span dir="auto">${text(label)}</span></label>`).join("")}
        </fieldset>${actions(submit(current + 1 === item.steps.length ? "Finish scenario" : "Next step"))}`) }`),
      stack(show("Scenario Customer", facts([["Customer", c.name], ["Service Number", c.number], ["Technology", c.tech]]) +
        actions(quiet("افتح الأداة · " + labels[route], route), quiet("كل الحالات", "training"))),
      show("Progress", progress(current, item.steps.length) + p("اختياراتك بتتحفظ على الجهاز عشان ترجع تكمل."))));
  }

  function wiki(ctx) {
    const index = window.FtthWiki;
    const tab = ctx.wikiTab || "Landline";
    const query = ctx.wikiQuery || "";
    const selected = index[tab];
    const groups = selected.groups.map(([label, entries]) => [label, entries.filter(([name]) => matches(label + " " + name, query))]).filter(([,entries]) => entries.length);
    return stack(show("Wiki Search", tabBar(Object.keys(index), tab, "wiki-tab") +
      form("wiki", fields(input("Search Wiki", "query", query, 'maxlength="80"')) + actions(submit("Search"))) + ref(selected.source)),
      groups.length ? `<div class="case-grid">${groups.map(([label, entries]) => show(text(label), `<ul class="wiki-list">${entries.map(([name, target, source]) =>
        `<li>${target ? anchor(name, target) : `<button class="text-link" data-wiki-label="${text(name)}" data-wiki-source="${source || selected.source}" type="button">${text(name)}</button>`}${target ? '<small>Open in lab</small>' : '<small>Reference</small>'}</li>`
      ).join("")}</ul>`)).join("")}</div>` : note("مفيش موضوعات مطابقة في التبويب ده."));
  }

  function library(ctx) {
    const day = ctx.sourceDay || "All days";
    const query = ctx.sourceQuery || "";
    const items = Object.entries(sources).filter(([, item]) => (day === "All days" || item.day === day) &&
      matches([item.title, item.pdf, item.video, item.note].join(" "), query));
    const rows = items.map(([id, item]) => [text(item.day), ref(id), text(item.pages || "—"), text(item.confidence)]);
    const linked = window.FtthLocalSources?.entries() || [];
    const localMatches = linked.filter(item => {
      const screen = registry.find(entry => entry.id === item.screen);
      const control = screen?.controls.find(entry => entry.auditId === item.control);
      return matches([item.name, item.screen, screen?.title, item.control, control?.label].join(" "), query);
    });
    const filenames = [...new Set([...(ctx.localFiles?.keys() || []), ...linked.map(item => item.name)])];
    const screenOptions = registry.map(screen =>
      `<optgroup label="${text(screen.title)}"><option value="${text(screen.id)}">${text(screen.id + " · " + screen.title)}</option>` +
      screen.controls.filter(control => control.auditId).map(control =>
        `<option value="${text(control.auditId)}">${text(control.auditId + " · " + control.label)}</option>`
      ).join("") + "</optgroup>").join("");
    const linkForm = filenames.length ? form("local-source",
      fields(select("File", "file", filenames), '<label class="field"><span>Screen / Control</span><select name="screen">' + screenOptions + '</select></label>',
        input("PDF Page", "pdfPage", "", 'type="number" min="1" step="1"'),
        input("Video Timestamp (seconds)", "timestamp", "", 'type="number" min="0" step="0.001"')) +
      actions(submit("Link to screen"))) : "";
    return stack(show("Source Library", form("sources", fields(select("Day", "day", ["All days", ...window.FtthCatalog.map(item => item[0]), "Guide"], day),
      input("Search PDF / Recording / Topic", "query", query, 'maxlength="100"')) + actions(submit("Search"))) +
      `<details${ctx.sourcePickerOpen ? " open" : ""}><summary>افتح نسخة ملف عندك</summary><p dir="rtl">اختَر PDF أو صورة أو تسجيلًا من جهازك وافتحه أو اربطه بشاشة أو اختيار. الربط والملف بيتحفظوا محليًا في نفس المتصفح إذا كان التخزين متاح.</p>
      <label class="field"><span>Local files</span><input type="file" id="source-files" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.mkv,.mp4,.webm"></label><p id="local-file-count" class="muted">${ctx.localFiles?.size || 0} ملف محلي</p>
      ${actions(...[...(ctx.localFiles?.keys() || [])].map(name => action(name, `data-asset="${text(name)}"`)))}
      ${linkForm}</details>` +
      table(["Day", "Reference", "PDF Page", "Review Status"], rows)),
      localBindings(localMatches),
      show("Session Index", `<div class="session-grid">${window.FtthCatalog.map(([id, label]) => `<button class="tile" type="button" data-source-day="${id}"><span class="tile-icon">${id}</span><span><b>${text(label)}</b><small>Day ${id}</small></span></button>`).join("")}</div>`));
  }

  function localBindings(entries, route) {
    const rows = entries.flatMap(item => {
      const screen = registry.find(entry => entry.id === item.screen);
      if (!screen || (route && screen.route !== route)) return [];
      const control = screen.controls.find(entry => entry.auditId === item.control);
      const location = item.pdfPage ? "PDF · " + item.pdfPage : item.seconds === undefined ? "—" : item.seconds + " s";
      return [[route ? text(screen.title) : anchor(screen.title, screen.route),
        text(control ? control.auditId + " · " + control.label : "—"),
        action(item.name, `data-local-asset="${text(item.id)}"`), text(location), text(item.saved ? "محفوظ محليًا" : "الجلسة الحالية"),
        action("Unlink", `data-unlink-local="${text(item.id)}"`)]];
    });
    return rows.length ? show("Local Sources", table(["Screen", "Control", "File", "Position", "Storage", "Action"], rows)) : "";
  }

  function conflicts() {
    return show("Source Conflicts", `<div class="conflict-grid">${window.FtthConflicts.map(item => `<article class="conflict-card"><div class="label-row">${badge(item.id)}${badge(item.result,"warn")}</div>
      <h3 dir="auto">${text(item.title)}</h3>${facts([["Source A", item.a], ["Source B", item.b]])}${p(item.effect)}${ref(item.source)}</article>`).join("")}</div>`);
  }

  function search(ctx) {
    const query = ctx.arg || ctx.globalQuery || "";
    if (!query) return show("Search Results", p("استخدم خانة البحث فوق برقم عميل، تذكرة أو أوردر."));
    const customers = S.data.customers.filter(c => matches([c.name, c.id, c.number, c.account, c.serial].join(" "), query));
    const tickets = S.data.tt.filter(t => matches(t.id, query));
    const orders = S.data.orders.filter(o => matches(o.id, query));
    return stack(show("Customer Lookup", customerRows(customers)),
      show("Trouble Tickets", table(["Ticket", "Status"], tickets.map(item => [`<button class="text-link" data-ticket="${item.id}" type="button">${item.id}</button>`, badge(item.status, tone(item.status))]))),
      show("Orders", table(["Order", "Status"], orders.map(item => [`<button class="text-link" data-order="${item.id}" type="button">${item.id}</button>`, badge(item.status, tone(item.status))]))));
  }

  const pages = { home, customers, customer: customerProfile, cst, bss, workbench, sr, tts, om, assia, hdm,
    subscription, requests, billing, physical, logical, other, adf, serial, outage, training, case: lesson, wiki, sources: library, registry: screenRegistry, coverage: sourceCoverage, conflicts, search };

  function page(route, ctx) {
    return (route === "home" ? "" : `<header class="page-heading"><div><h1>${text(labels[route])}</h1>${descriptions[route] ? p(descriptions[route]) : ""}</div>${route === "workbench" ? action("Reset Demo Data", 'data-dialog="reset"') : ""}</header>`)
      + pages[route](ctx) + (route === "sources" ? "" : localBindings(window.FtthLocalSources?.entries() || [], route));
  }

  return { labels, pages, navigation, page, text, badge, tone, p, fields, form, select, input, textarea, actions, action, submit, facts, ref, note, quiet, jump, table, customerRows };
})();
