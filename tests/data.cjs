"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const files = new Map();
const localStorage = {
  getItem: key => files.get(key) || null,
  setItem: (key, value) => files.set(key, value)
};
const makeContext = () => {
  const context = vm.createContext({ window: {}, localStorage });
  for (const file of ["data/sources.js","data/cases.js","assets/store.js","data/registry.js","data/audit-rules.js","data/coverage.js","data/visual-review.js","data/audit-summary.js","assets/views.js"]) {
    vm.runInContext(fs.readFileSync(path.resolve(__dirname,"..",file),"utf8"),context,{filename:file});
  }
  return context.window;
};
const { FtthStore: store, FtthViews: views, FtthSources: sources, FtthCases: cases, FtthConflicts: conflicts, FtthWiki: wiki } = makeContext();
assert.equal(new Set(cases.map(item => item.id)).size, cases.length);
for (const item of cases) {
  assert(store.data.customers.some(customer => customer.id === item.customer), item.id);
  assert(item.steps.length >= 2);
  for (const [, options, , route, source] of item.steps) {
    assert.equal(options.filter(([,correct]) => correct).length,1);
    assert(views.pages[route],route);
    assert(sources[source],source);
  }
}
for (const item of conflicts) assert(sources[item.source], item.id);
for (const entry of Object.values(wiki)) {
  assert(sources[entry.source]);
  for (const [, items] of entry.groups) for (const [, route, source] of items) {
    if (route) assert(views.pages[route], route);
    if (source) assert(sources[source], source);
  }
}
for (const route of Object.keys(views.labels)) {
  const html = views.page(route, { arg: cases[0].id });
  assert(html.includes("<h1>") && !html.includes("undefined"), route);
}
store.createCustomer({name:"<mock & escaped>",tech:"FTTH",segment:"Consumer",service:"FBB"});
assert(views.page("customer",{}).includes("&lt;mock &amp; escaped&gt;"));
assert.equal(makeContext().FtthStore.active().name,"<mock & escaped>");
assert.equal(store.select("DOES-NOT-EXIST"),false);
store.reset();
assert.equal(makeContext().FtthStore.data.customers.length,9);
assert.equal(makeContext().FtthStore.data.training.constructor.name,"Object");
const older = JSON.parse(files.get("ftth-workbench-v2"));
older.customers = older.customers.filter(item => item.id !== "LAB-009");
older.tt = older.tt.filter(item => item.id !== "TT-009");
older.training.wcap = { answers: [0], complete: false };
files.set("ftth-workbench-v2", JSON.stringify(older));
const migrated = makeContext().FtthStore;
assert.equal(migrated.data.customers.filter(item => item.id === "LAB-009").length, 1);
assert.equal(migrated.data.tt.filter(item => item.id === "TT-009").length, 1);
assert.equal(migrated.data.training.wcap.answers[0], 0);
migrated.save();
assert.equal(makeContext().FtthStore.data.customers.filter(item => item.id === "LAB-009").length, 1);
console.log(`PASS: ${Object.keys(views.labels).length} page templates; ${cases.length} case data sets; reference integrity; escaped display; persistence and reset`);
