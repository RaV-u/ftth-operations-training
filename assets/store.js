"use strict";

window.FtthStore = (() => {
  const key = "ftth-workbench-v2";
  const sample = [
    ["FTTH", "Consumer", "Active", "Home 100", 100, 180, 98, 110, "Off", "Stable", -17.4, "Accepted"],
    ["FTTH", "Consumer", "Active", "Home 70", 70, 142, 68, 64, "Off", "Stable", -19.3, "Repeated sessions"],
    ["FTTH", "Consumer", "Active", "Home 100", 100, 110, 0, 90, "Off", "Blinking", -25, "Reject: Wrong NAS Port ID"],
    ["VDSL", "Consumer", "Suspended", "Home 30", 30, 55, 27, 24, "—", "—", null, "No recent logs"],
    ["FTTH", "Consumer", "Pending", "Home 70", 70, 0, 0, 0, "Off", "Off", null, "No recent logs"],
    ["VDSL", "Commercial", "Active", "Business 70", 70, 84, 64, 80, "—", "—", null, "Accepted"],
    ["FTTH", "Consumer", "Active", "Voice Only", 0, 130, 0, 0, "Off", "Stable", -19.7, "No data product"],
    ["VDSL", "Consumer", "Active", "Home 30", 30, 48, 27, 42, "—", "—", null, "Accepted"],
    ["FTTH", "Consumer", "Active", "Home 70", 70, 135, 68, 92, "Off", "Stable", -18.9, "Repeated sessions"]
  ];

  function customer(index, values, name) {
    const [tech, segment, status, plan, configured, attainable, speed, quota, los, pon, rx, log] = values;
    const suffix = String(index).padStart(3, "0");
    const service = plan === "Voice Only" ? "Fixed Voice" : "FBB";
    return {
      id: "LAB-" + suffix, number: "DSL-" + suffix, account: "ACC-" + suffix, name,
      tech, segment, status, plan, service, configured, attainable, speed, quota, los, pon, rx, log,
      serial: "LAB-ONT-" + suffix, ssid: "FTTH-Lab-" + suffix, lineCode: "Auto", verified: false,
      renewal: "اليوم 28 من دورة التدريب", restarts: 0, passwordChanges: 0, created: false
    };
  }

  function seed() {
    return {
      version: 2, active: "LAB-001", next: 20,
      customers: sample.map((values, index) => customer(index + 1, values, index === 8 ? "مينا ميخائيل" : "عميل تدريبي " + (index + 1))),
      sr: [],
      tt: [
        { id: "TT-001", customer: "LAB-002", type: "Logical Instability", team: "NOC", status: "Open", notes: ["تذكرة سابقة للتدريب."] },
        { id: "TT-009", customer: "LAB-009", title: "Logical Instability · FTTH", type: "Logical Instability", team: "NOC",
          status: "Waiting for customer", fccId: "FCC-009", notes: ["سجل تجريبي. العميل أفاد إن الإنترنت بيفصل ويرجع."] }
      ],
      orders: [
        { id: "ORD-001", customer: "LAB-005", type: "New Registration", service: "Fixed Voice", activity: "Survey", status: "In Progress", error: "—", timeout: "Yes", notes: ["Survey قيد المتابعة."] },
        { id: "ORD-002", parentOrderId: "ORD-001", customer: "LAB-005", type: "New Registration", service: "FBB", activity: "Awaiting FV", status: "Pending", error: "—", timeout: "No", notes: ["مرتبط بالطلب ORD-001."] },
        { id: "ORD-003", customer: "LAB-006", type: "Cancellation", service: "FBB", activity: "WO Cancel Request", status: "In Progress", error: "—", timeout: "No", notes: ["طلب إلغاء تجريبي."] }
      ],
      payments: [
        { id: "PAY-001", customer: "LAB-001", channel: "Cash", status: "Posted", amount: 400 },
        { id: "PAY-004", customer: "LAB-004", channel: "Electronic", status: "Not posted", amount: 250 }
      ],
      ir: [], activity: [], training: {}
    };
  }

  let storageAvailable = true;
  let data = seed();
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null");
    if (raw?.version === 2 && raw.customers?.length && raw.training && Array.isArray(raw.activity)) {
      const demoCustomer = data.customers.find(item => item.id === "LAB-009");
      const demoTicket = data.tt.find(item => item.id === "TT-009");
      if (!raw.customers.some(item => item.id === demoCustomer.id)) raw.customers.push(demoCustomer);
      if (!Array.isArray(raw.tt)) raw.tt = [];
      if (!raw.tt.some(item => item.id === demoTicket.id)) raw.tt.push(demoTicket);
      data = { ...raw, ir: Array.isArray(raw.ir) ? raw.ir : [] };
    }
  } catch (error) {
    storageAvailable = error.name === "SyntaxError";
  }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      storageAvailable = true;
    } catch {
      storageAvailable = false;
    }
  }

  function record(title, details, customerId) {
    data.activity.unshift({ title, details, customer: customerId || data.active, at: new Date().toISOString() });
    data.activity = data.activity.slice(0, 80);
    save();
  }

  function id(prefix) {
    return prefix + "-" + String(data.next++).padStart(3, "0");
  }

  function active() {
    return data.customers.find(item => item.id === data.active) || data.customers[0];
  }

  function select(customerId) {
    if (!data.customers.some(item => item.id === customerId)) return false;
    data.active = customerId;
    save();
    return true;
  }

  function createCustomer({ name, tech, segment, service }) {
    const values = [...sample[0]];
    values[0] = tech;
    values[1] = segment;
    if (tech !== "FTTH") {
      values[8] = "—";
      values[9] = "—";
      values[10] = null;
    }
    if (service === "Fixed Voice") {
      values[3] = "Voice Only";
      values[4] = values[6] = values[7] = 0;
    }
    const item = customer(data.next++, values, name);
    item.created = true;
    data.customers.push(item);
    data.active = item.id;
    record("Mock Customer", item.id, item.id);
    return item;
  }

  function reset() {
    data = seed();
    save();
  }

  return { get data() { return data; }, get storageAvailable() { return storageAvailable; }, save, active, select, createCustomer, id, record, reset };
})();

window.FtthModel = {
  cstSearchModes: ["Service Number / Account / ONT Serial", "Customer number", "Username", "WAN IP", "ONT serial"],
  customerRecordTabs: { OM: "cstOrders", TT: "cstRequests", SR: "cstRequests", TTS: "cstHistory", "BSS Order": "cstHistory" },
  ticketSearchModes: ["All demo fields", "Ticket Number", "DSL Phone", "Account Number", "User Name", "Domain Name", "FCC ID"],
  ticketStates: ["Open", "In Progress", "Waiting for response", "Waiting for research", "Waiting for customer", "Waiting for IT", "Automation In Progress", "Closed"],
  ticketTeams: ["NOC", "FO-Fiber", "FTTH Field Support", "Back Office", "Billing", "UNMS"],
  ticketProblems: ["Logical Instability", "Slowness", "Browsing All Sites", "WCAP", "High Attenuation",
    "Data & Voice Down", "Payment Not Clear", "Installation Delay"],
  orderActivities: ["Survey", "Home Visit", "Awaiting FV", "Network Activation", "IM Update",
    "WO Cancel Request", "Call Back to CRM", "Completed"],
  orderStates: ["Pending", "In Progress", "Abnormal", "Completed", "Cancelled"],
  requestFields: {
    "Change Speed": [
      ["Requested speed", "speed", ["30 Mbps", "70 Mbps", "100 Mbps", "200 Mbps"]],
      ["Due Date", "due", ["Before Due Date", "On Due Date", "After Due Date"]],
      ["Port / Card", "port", ["Supports requested speed", "Port Only", "Port + Card"]]
    ],
    "Change Location": [["Move type", "region", ["Same Governorate", "Between Governorates"]]],
    "Change Ownership": [["Consent / documents", "documents", ["Pending review", "Present in scenario"]]],
    Cancellation: [["Order Activity", "activity", ["WO Cancel Request", "Call Back to CRM"]], ["Purpose", "purpose", ["Change ISP", "Stop Service"]]],
    "Change Package": [["Offer type", "offer", ["Primary Offering", "Supplementary Offering"]]],
    "Change Data": [["Field", "field", ["Mailing address", "Contact details"]]],
    "Change Phone Number": [["Verification", "verification", ["Pending", "Verified in scenario"]]],
    "Modify Mobile Number": [["Verification", "verification", ["Pending", "Verified in scenario"]]],
    "Convergent Operations": [["Current products", "products", ["Fixed Voice Only", "Standalone FV + FBB"]]],
    Migration: [["Current products", "products", ["Fixed Voice Only", "Standalone FV + FBB"]]]
  },
  srTypes: {
    FBB: {
      "FBB Tech Problem": {
        "Physical Cases": { "Physical Instability": ["Follow Up"], "Data & Voice Down": ["Follow Up"], "High Attenuation": ["Follow Up"], WCAP: ["Follow Up"] },
        "Logical Cases": { Browsing: ["All Sites", "Restart Port"], "Logical Instability": ["Follow Up"], Slowness: ["Follow Up"], "Unable to Obtain IP": ["Follow Up"], Wireless: ["Follow Up"] }
      },
      "FBB Non-Tech Inquiry": { Billing: { "Payment Not Clear": ["Follow Up"] }, Requests: { "Change Speed": ["Follow Up"], Cancellation: ["Follow Up"] } }
    },
    "Fixed Voice": {
      "Fixed Voice SR Request": { Requests: { "Change Package": ["Follow Up"], "Modify Mobile Number": ["Follow Up"] } },
      "Fixed Voice SR Inquiry": { Installation: { "Installation Follow Up": ["Follow Up"] } }
    },
    Convergent: {
      "Convergent Operations": { Requests: { Migration: ["Follow Up"], Cancellation: ["Follow Up"] } }
    }
  },
  toolActions: {
    port: ["Get Online Service", "Get all online values", "Get serial on port", "Get port Attenuation", "Get port speed", "Get MAC Address", "Get Customer IP", "Get Logs", "Restart ONT", "Restart Port"],
    nst: ["Query AAA Session", "LDAP Profile", "Session Logs"],
    super: ["Get Suspension History", "Consumption Details", "Check Availability"],
    advanced: ["Advanced Search"],
    logs: ["Session Logs"]
  },
  requestTypes: {
    FBB: ["Change Speed", "Change Data", "Change Phone Number", "Change Location", "Change Ownership", "Usage", "Cancellation"],
    "Fixed Voice": ["Change Package", "Change Data", "Modify Mobile Number", "Usage", "Cancellation"],
    Convergent: ["Convergent Operations", "Migration", "Cancellation"]
  },
  paths: [
    ["Customer Lookup", "Customer 360", "CST360 → Port Actions / NST", "Result", "Service Request", "cst", "cst"],
    ["BSS", "Service Request", "Physical Cases", "Physical Instability → Follow Up", "Basic / Additional Information", "sr", "tree"],
    ["My Workbench", "Integrated Operations", "Order Query", "Order Details", "Current Activity / Status", "om", "orders"],
    ["Billing", "Payment Query", "Select channel and reference", "Payment Not Clear", "SR Register", "billing", "billing"],
    ["Logical Verification", "Session Logs", "ASSIA / Clear View", "Logical Cases", "TTS", "logical", "logical9"],
    ["Check Availability", "Service / Technology", "New Registration", "Mock Order", "Order Follow-up", "subscription", "installation"]
  ]
};
