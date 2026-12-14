"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const base = path.join(__dirname, "..");
const sources = [...fs.readFileSync(path.join(base, "index.html"), "utf8").matchAll(/<script defer src="([^"]+)"/g)]
  .map(([, file]) => file);

function target() {
  const listeners = new Map();
  return {
    children: [], innerHTML: "", textContent: "", open: false, isConnected: true,
    addEventListener(name, handler) { listeners.set(name, handler); },
    dispatch(name, event = {}) { return listeners.get(name)?.(event); },
    focus() {}, setAttribute() {}, querySelector() { return target(); },
    classList: { remove() {}, toggle() { return false; } },
    showModal() { this.open = true; },
    close() { this.open = false; this.dispatch("close"); }
  };
}

function application(storage = new Map(), initialHash = "#home") {
  const elements = new Map();
  const document = target();
  const window = target();
  document.body = target();
  document.querySelector = name => {
    if (!elements.has(name)) elements.set(name, target());
    return elements.get(name);
  };
  document.activeElement = target();
  window.clearTimeout = () => {};
  window.setTimeout = () => 1;
  window.matchMedia = () => ({ matches: false });
  window.scrollTo = () => {};
  let hash = initialHash;
  const location = {
    get hash() { return hash; },
    set hash(value) { hash = value.startsWith("#") ? value : "#" + value; window.dispatch("hashchange"); },
    protocol: "file:"
  };
  const send = (type, element) => document.dispatch(type, { target: element, preventDefault() {} });
  const localStorage = { getItem: key => storage.get(key) || null, setItem: (key,value) => storage.set(key,value) };
  class FormData {
    constructor(form) { this.values = Object.entries(form.values || {}); }
    [Symbol.iterator]() { return this.values[Symbol.iterator](); }
  }
  const context = vm.createContext({ window, document, location, localStorage, FormData, navigator: {} });
  for (const file of sources) vm.runInContext(fs.readFileSync(path.join(base, file), "utf8"), context, { filename:file });
  const root = document.querySelector("#workspace");
  const dialog = document.querySelector("#dialog");
  return {
    window, storage, location,
    go(id) { location.hash = id; },
    root, dialog,
    click(key, value = "", other = {}) { send("click", { closest: () => ({ dataset:{ [key]:value, ...other } }) }); },
    submit(name, values) { send("submit", { dataset:{ form:name }, values }); },
    change(form, name, values) { send("change", { name, closest: () => ({ dataset:{ form }, values }) }); }
  };
}

const lab = application();
const S = lab.window.FtthStore;
const rules = lab.window.FtthAuditRules;
const registry = lab.window.FtthRegistry;
const check = (pattern, scope = lab.root) => assert.match(scope.innerHTML, pattern);
const seedControls = new Set();

for (const route of Object.keys(lab.window.FtthViews.labels)) {
  lab.go(route === "case" ? "case/instability" : route);
  check(/<h1>/);
  for (const [control] of lab.root.innerHTML.matchAll(/data-[a-z-]+=/g)) seedControls.add(control);
}
const ids = new Set(registry.map(screen => screen.id));
assert.equal(registry.length, ids.size);
for (const item of registry) {
  assert(Object.hasOwn(lab.window.FtthSources, item.source), item.source);
  assert(Object.hasOwn(lab.window.FtthViews.pages, item.route), item.route);
  for (const control of item.controls) if (control.destination) assert(ids.has(control.destination), control.destination);
}
assert.equal(lab.window.FtthCoverage.videos.length, 17);
assert(lab.window.FtthCoverage.videos.every(item => item.frames === item.timed));
lab.go("registry");
lab.submit("registry", {system:"ADF",target:"Mapped in Workbench",query:"Code Type"});
check(/Code Type/);
assert(!lab.root.innerHTML.includes("C360-02"));
lab.go("coverage");
check(/253,367/);
check(/Original PDF pages reviewed/);
lab.go("home");
lab.click("selectCustomer","LAB-003");
assert.equal(S.active().id, "LAB-003");
lab.click("customerTab", "OM");
check(/Order ID|مفيش سجلات مطابقة/);
lab.go("cst");
lab.click("cstAction", "Get port speed");
check(/100 Mbps/);
lab.click("cstAction", "Get port Attenuation");
check(/-25 dBm/);
lab.click("cstTab", "NST");
lab.click("cstAction", "Query AAA Session");
check(/No active IP/);
lab.click("cstTab", "Advanced Search");
lab.submit("cst-search", {key:"ACC-001"});
assert.equal(S.active().id, "LAB-001");
const cstTarget = S.data.customers.find(customer => customer.id === "LAB-003");
for (const [by, key, expected] of [
  ["Customer number", cstTarget.number, "LAB-003"],
  ["Username", "LAB-003@LAB.INVALID", "LAB-003"],
  ["WAN IP", "192.0.2.1", "LAB-001"],
  ["ONT serial", cstTarget.serial, "LAB-003"]
]) {
  lab.click("selectCustomer",expected === "LAB-001" ? "LAB-003" : "LAB-001");
  lab.go("cst");
  lab.click("cstTab", "Advanced Search");
  lab.submit("cst-search", {key, mode:by});
  assert.equal(S.active().id, expected, by);
}
lab.submit("cst-search", {key:"192.0.2.1", mode:"Username"});
assert.equal(S.active().id, "LAB-003");
check(/مفيش|No match/);
lab.click("selectCustomer","LAB-001");
lab.go("customer");
lab.click("customerTab", "Consumption");
lab.click("usageDetails");
check(/Usage details/i,lab.dialog);
lab.go("serial");
lab.click("serialCompare");
check(/Read both values/);
lab.click("serialRead","online");
lab.click("serialRead","port");
lab.click("serialCompare");
check(/Matching ONT Serial/);
lab.click("selectCustomer","LAB-003");
lab.go("serial");
lab.click("serialCompare");
check(/Read both values/);
lab.click("serialRead","online");
lab.click("serialRead","port");
lab.click("serialCompare");
check(/Duplicated ONT ID/);
lab.go("tts/duplicated-ont");
lab.click("dialog","new-ticket");
check(/Duplicated ONT ID/,lab.dialog);
check(/<option selected>FTTH Field Support/,lab.dialog);
lab.submit("new-ticket",{type:"WCAP",team:"FTTH Field Support",note:"Synthetic ONT test"});
assert.equal(S.data.tt[0].title,"Duplicated ONT ID");
lab.submit("ticket-update",{id:S.data.tt[0].id,status:"Closed",team:"FTTH Field Support",note:"Synthetic closure"});
assert.equal(S.data.tt[0].status,"Closed");
lab.go("tts");
for (const [mode, query] of [["Ticket Number","TT-009"],["DSL Phone","DSL-009"],["Account Number","ACC-009"],
  ["User Name","مينا ميخائيل"],["Domain Name","LAB.INVALID"],["FCC ID","FCC-009"]]) {
  lab.submit("tts-search", {query, mode});
  check(/data-ticket="TT-009"/);
  if (mode !== "Domain Name") assert(!lab.root.innerHTML.includes('data-ticket="TT-001"'), mode);
}
lab.submit("tts-search", {query:"ACC-009", mode:"DSL Phone"});
assert(!lab.root.innerHTML.includes('data-ticket="TT-009"'));
lab.click("ticket", "TT-009");
check(/Ticket Details · TT-009/,lab.dialog);
check(/<summary>Item Logs<\/summary>/,lab.dialog);
check(/Add Log Entry/,lab.dialog);
lab.submit("ticket-update", {id:"TT-009",status:"Waiting for response",team:"NOC",note:"QA demo log"});
const ticketAfterReload = application(lab.storage,"#tts");
ticketAfterReload.click("ticket","TT-009");
assert.match(ticketAfterReload.dialog.innerHTML,/QA demo log/);
assert.match(ticketAfterReload.dialog.innerHTML,/<option selected>Waiting for response/);
lab.go("adf");
lab.submit("adf",{type:"Status Code",code:"99"});
check(/Major Fault/);
lab.change("adf","type",{type:"Close Code",code:"99"});
lab.submit("adf",{type:"Close Code",code:"99"});
check(/Fiber Cable installed/);
assert.equal(rules.adf("Close Code","633"),null);
lab.go("outage");
lab.submit("outage",{irStatus:"No matching record",otherLine:"No",affected:"2"});
check(/Individual case/);
lab.submit("outage",{irStatus:"No matching record",otherLine:"Yes",affected:"4"});
check(/Individual case/);
lab.submit("outage",{irStatus:"No matching record",otherLine:"Unknown",affected:"4"});
check(/Check Outage/);
lab.submit("outage",{irStatus:"Matching record",otherLine:"Unknown",affected:""});
check(/Outage Follow-up/);
lab.submit("outage",{irStatus:"No matching record",otherLine:"No",affected:"3"});
check(/FTTH Global Add new record/);
lab.submit("ir",{host:"lab-olt-01",port:"0/1/2",problem:"Port Down"});
lab.submit("ir",{host:"LAB-OLT-01",port:"0/1/2",problem:"Port Down"});
assert.equal(S.data.ir.length,1);
assert.equal(S.data.ir[0].affected,3);
lab.click("selectCustomer","LAB-001");
lab.go("outage");
assert(!lab.root.innerHTML.includes("Create mock IR record"));
lab.go("bss");
lab.go("sr");
lab.change("sr", "lob",{lob:"Fixed Voice"});
check(/Fixed Voice SR Request/);
const draft={lob:"FBB",type:"FBB Tech Problem",category:"Physical Cases",sub:"WCAP",motive:"Follow Up"};
lab.submit("sr",draft);
lab.submit("sr",{...draft,notes:"Synthetic SR text"});
assert.equal(S.data.sr[0].status,"Draft");
lab.submit("sr-update",{id:S.data.sr[0].id,status:"Open"});
assert.equal(S.data.sr[0].status,"Open");
lab.go("om");
S.data.orders.unshift({id:"ORD-099",customer:"LAB-005",service:"FBB",activity:"Awaiting FV",status:"Pending",parentOrderId:"ORD-098",notes:[]});
lab.submit("order-update",{id:"ORD-001",status:"Completed",activity:"Survey",error:"",timeout:"No",note:"Done in lab"});
assert.equal(S.data.orders.find(o=>o.id==="ORD-002").activity,"Network Activation");
assert.equal(S.data.orders.find(o=>o.id==="ORD-099").activity,"Awaiting FV");
assert.equal(rules.dependentOrder([{activity:"Awaiting FV",customer:"LAB-050",notes:["مرتبط بالطلب ORD-050"]}],
  {id:"ORD-050",service:"Fixed Voice",status:"Completed",customer:"LAB-050"})?.activity,"Awaiting FV");
lab.go("subscription");
lab.submit("availability",{service:"FBB",tech:"FTTH",coverage:"Survey Required"});
assert(!lab.root.innerHTML.includes("Create mock order"));
lab.submit("availability",{service:"Convergent",tech:"FTTH",coverage:"Available"});
lab.submit("register",{type:"New Registration",plan:"Home 70"});
const latest = S.data.orders.slice(0,2);
assert.equal(latest[1].parentOrderId, latest[0].id);
lab.go("hdm");
lab.click("hdm","wlan");
check(/LAB-DEVICE-01/);
lab.click("hdm","count");
check(/2 · mock/);
lab.submit("hdm",{operation:"Wi-Fi Configuration",value:"LAB-Test"});
check(/Verification required/);
lab.click("hdm","verify");
lab.submit("hdm",{operation:"Wi-Fi Configuration",value:"LAB-Test"});
assert.equal(S.active().ssid,"LAB-Test");
lab.submit("hdm",{operation:"Password Change",value:"synthetic-secret-value"});
assert(!JSON.stringify(S.data).includes("synthetic-secret-value"));
lab.click("selectCustomer","LAB-004");
lab.go("billing");
lab.submit("payment",{reference:"PAY-004",channel:"Cash"});
check(/مفيش عملية مطابقة/);
lab.submit("payment",{reference:"PAY-004",channel:"Electronic"});
lab.click("paymentSr");
lab.click("paymentSr");
assert.equal(S.data.sr.filter(sr=>sr.payment==="PAY-004").length,1);
lab.go("physical");
lab.submit("physical",{outage:"Unknown"});
check(/Check Outage/);
lab.click("selectCustomer","LAB-003");
lab.go("physical");
lab.submit("physical",{outage:"No",los:"Off",pon:"Blinking",migration:"Yes",effective:"Unknown",log:"Accepted",rx:"-21"});
check(/Check Effective Date/);
lab.submit("physical",{outage:"No",los:"Off",pon:"Blinking",migration:"Yes",effective:"Yes",log:"Accepted",rx:"-21"});
check(/High Attenuation/);
lab.go("logical");
lab.submit("logical",{symptom:"Browsing All Sites",verified:"No",ethernet:"Not tested",clear:"Normal",log:"Accepted"});
check(/Logical Verification/);
lab.submit("logical",{symptom:"Wireless",verified:"Yes",ethernet:"Works",clear:"Normal",log:"Accepted"});
check(/Wireless checks/);
lab.go("requests");
lab.submit("request",{service:"FBB",type:"Change Speed",speed:"200 Mbps",due:"After Due Date",port:"Port + Card"});
check(/<option selected>200 Mbps</);
check(/<option selected>After Due Date</);
lab.submit("request",{service:"FBB",type:"Change Location",region:"Between Governorates"});
check(/Review required/);
lab.go("other");
lab.submit("iptv",{tech:"VDSL",speed:"25",sets:"2"});
check(/28 Mbps/);
lab.submit("iptv",{tech:"ADSL",speed:"25",sets:"2"});
check(/ADSL خارج نطاق/);
lab.go("case/outage-global");
lab.submit("answer",{answer:"0"});
const resumed = application(lab.storage,"#case/outage-global");
assert.deepEqual(Array.from(resumed.window.FtthStore.data.training["outage-global"].answers),[0]);
resumed.submit("answer",{answer:"1"});
assert(resumed.window.FtthStore.data.training["outage-global"].complete);
assert.match(resumed.root.innerHTML,/1 \/ 2/);
assert.equal(resumed.window.FtthStore.data.ir.length,1);
resumed.click("retry","outage-global");
assert(!resumed.window.FtthStore.data.training["outage-global"]);
const scenarioStorage = new Map();
const scenarioList = lab.window.FtthCases;
assert.equal(scenarioList.length, 25);
for (const item of scenarioList) {
  const route = "#case/" + item.id;
  let run = application(scenarioStorage, route);
  const solutions = Array.from(item.steps, step => step[1].findIndex(option => option[1]));
  for (const [index, selected] of solutions.entries()) {
    assert(selected >= 0, item.id);
    run.submit("answer", {answer:String(selected)});
    run = application(scenarioStorage, route);
    const saved = run.window.FtthStore.data.training[item.id];
    assert.deepEqual(Array.from(saved.answers), solutions.slice(0, index + 1), item.id);
    assert.equal(saved.complete, index === solutions.length - 1, item.id);
  }
  assert(run.root.innerHTML.includes(solutions.length + " / " + solutions.length), item.id);
}
const savedRuns = application(scenarioStorage, "#training").window.FtthStore.data.training;
assert.equal(Object.keys(savedRuns).length, 25);
assert(Object.values(savedRuns).every(state => state.complete));
console.log(`PASS: event-driven workflows, registry targets, 25 scenario replays, and persistence across reloads. ${seedControls.size} data-control types rendered on base routes.`);
