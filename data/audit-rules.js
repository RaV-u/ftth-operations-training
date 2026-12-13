"use strict";

window.FtthAuditRules = (() => {
  const adfCodes = {
    "Status Code": {
      "10": ["Reception", "ADF-STATUS"], "81": ["Missing technical & commercial data", "ADF-STATUS"],
      "85": ["Missing technical & commercial data", "ADF-STATUS"], "99": ["Major Fault", "ADF-STATUS"],
      "632": ["SLS-FTTH Team · Physical Cases", "ADF-STATUS"], "633": ["FTTH-Visit Scheduled", "ADF-STATUS"],
      "651": ["Regions · Physical Cases", "ADF-STATUS"], "654": ["Regions · Physical Cases", "ADF-STATUS"],
      "656": ["Regions · Physical Cases Re-open", "ADF-STATUS"], "659": ["Centralized Team", "ADF-STATUS"],
      "681": ["FTTH Technical Data", "ADF-STATUS"], "682": ["Regions · WCAP", "ADF-STATUS"],
      "683": ["FTTH-Support", "ADF-STATUS"], "684": ["Regions · WCAP Reopen", "ADF-STATUS"],
      "685": ["SLS-FTTH Team · WCAP", "ADF-STATUS"], "699": ["Major Fault", "ADF-STATUS"]
    },
    "Close Code": Object.fromEntries(Object.entries({
      "28": "Customer refuse visit -Refused entry", "44": "Wrong Card & Port", "48": "Port Damage",
      "49": "ONT Configured on new location", "76": "Path not found", "78": "ONT physical damaged",
      "79": "Configuration problem", "80": "Due Bill", "88": "No Problem", "90": "fiber cut",
      "91": "change fiber cable", "92": "change connector", "93": "Box Damage customer side",
      "94": "major fault", "95": "customer postponed visit", "96": "customer unreachable",
      "97": "Down from Box", "98": "High attenuation from Box", "99": "Fiber Cable installed"
    }).map(([code, meaning]) => [code, [meaning, "ADF-CLOSE"]]))
  };

  function adf(type, value) {
    const entry = Object.hasOwn(adfCodes, type) && Object.hasOwn(adfCodes[type], value) && adfCodes[type][value];
    return entry ? { meaning: entry[0], evidence: entry[1] } : null;
  }

  function serial(customer, mode) {
    if (customer.tech !== "FTTH") return null;
    return mode === "online" && customer.id === "LAB-003" ? "LAB-ONT-099" : customer.serial;
  }

  function outage({ irStatus, otherLine, affected }) {
    if (irStatus === "Matching record") return "existing";
    if (irStatus !== "No matching record" || otherLine === "Unknown") return "review";
    if (otherLine === "Yes") return "individual";
    if (affected === "" || !Number.isInteger(Number(affected)) || Number(affected) < 1) return "review";
    return Number(affected) >= 3 ? "global" : "individual";
  }

  function dependentOrder(orders, updated) {
    if (updated.service !== "Fixed Voice" || updated.status !== "Completed") return null;
    const waiting = orders.filter(o => o.customer === updated.customer && o.activity === "Awaiting FV");
    const linked = waiting.find(o => o.parentOrderId === updated.id);
    if (linked) return linked;
    // Older stored orders have the reference in the original status note.
    const legacy = waiting.filter(o => !o.parentOrderId && o.notes.some(note => note.match(/ORD-\d+/g)?.includes(updated.id)));
    return legacy.length === 1 ? legacy[0] : null;
  }

  return { adfCodes, adf, serial, outage, dependentOrder };
})();
