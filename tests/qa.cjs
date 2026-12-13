"use strict";
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.FTTH_CHROMIUM || undefined, headless: true, args: ["--no-sandbox"] });
  const offline = !process.env.FTTH_URL;
  const url = process.env.FTTH_URL || pathToFileURL(resolve(__dirname, "../index.html")).href;
  const context = await browser.newContext({ viewport: { width: 1400, height: 980 } });
  const page = await context.newPage();
  const errors = [];
  const failures = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("requestfailed", request => failures.push(request.url()));
  const press = name => page.getByRole("button", { name, exact: true }).click();
  const nav = route => page.locator("#navigation").locator(`a[href="#${route}"]`).click();
  const visible = async locator => { await locator.waitFor({ state: "visible" }); };
  const heading = (name, region = page) => visible(region.getByRole("heading", { name, exact: true }));
  const set = (name, value, region = page) => region.locator(`select[name="${name}"]`).selectOption(value);
  const fill = (name, value, region = page) => region.locator(`[name="${name}"]`).fill(value);
  const modal = () => page.locator("#dialog");
  const closeModal = () => modal().getByRole("button", { name: "Close dialog", exact: true }).click();
  const open = async route => {
    await page.goto(url + "#" + route);
    await page.locator("#workspace").getByRole("heading", { level: 1 }).waitFor();
  };
  let checks = 0;
  const pass = label => { checks++; console.log("PASS " + label); };
  try {
    await open("home");
    await heading("تمارين الدعم الفني");
    const screenshot = process.env.FTTH_SCREENSHOT;
    if (screenshot) await page.screenshot({ path: screenshot, fullPage: true });
    const all = await page.locator("#navigation a").evaluateAll(nodes => nodes.map(node => [node.hash.slice(1), node.textContent.trim()]));
    for (const [route] of all) {
      await nav(route);
      await page.waitForURL("**/#" + route);
      await visible(page.locator("#workspace h1"));
      assert.equal(await page.locator("#navigation a[aria-current=page]").getAttribute("href"), "#" + route);
      assert.equal(await page.locator("body").evaluate(body => body.scrollWidth <= innerWidth), true, route + " overflows the page");
    }
    pass("All 20 sidebar routes and desktop layouts");
    await nav("customers");
    await fill("query", "DSL-003");
    await press("Search");
    assert.equal(await page.locator("tbody tr").count(), 1);
    await press("عميل تدريبي 3 LAB-003");
    await heading("Customer 360");
    await press("Port Status");
    await visible(page.getByText("-25 dBm", { exact: true }));
    pass("Customer lookup, selected profile and Port Status tab");

    await nav("cst");
    await press("Get port Attenuation");
    await visible(page.getByText("-25 dBm", { exact: true }));
    await press("NST");
    await press("Query AAA Session");
    await visible(page.getByText("No active IP", { exact: true }));
    await press("Advanced Search");
    await fill("key", "DSL-004");
    await press("Search");
    await visible(page.getByText("VDSL", { exact: true }));
    await press("Port Actions");
    assert.equal(await page.getByRole("button", { name: "Restart ONT", exact: true }).count(), 0);
    await press("Restart Port");
    await visible(page.getByText("Mock restart completed", { exact: true }));
    pass("CST actions, NST, Advanced Search, and technology-specific controls");

    await nav("hdm");
    await press("Apply mock action");
    await heading("Verification required");
    await press("Confirm mock verification");
    await fill("value", "FTTH-QA");
    await press("Apply mock action");
    await visible(page.getByText("FTTH-QA", { exact: true }).first());
    await set("operation", "Password Change");
    await fill("value", "DemoQA-1234");
    await press("Apply mock action");
    assert(!JSON.stringify(await page.evaluate(() => window.FtthStore.data)).includes("DemoQA-1234"));
    await set("operation", "Change Line Code");
    await set("value", "VDSL");
    await press("Apply mock action");
    await visible(page.getByText("VDSL", { exact: true }).first());
    pass("HDM verification, SSID and line code changes, and password omission");

    await nav("assia");
    await heading("DSL Diagnostics");
    await press("Run Real Time Diagnostic");
    await heading("Real Time Diagnostic");
    pass("ASSIA technology-dependent diagnostic result");

    await nav("billing");
    await fill("reference", "PAY-004");
    await press("Search payment");
    await heading("Payment Details");
    await press("Record Payment Not Clear");
    await visible(modal().getByText("Payment Not Clear", { exact: true }));
    await closeModal();
    await press("Record Payment Not Clear");
    assert.equal(await page.evaluate(() => window.FtthStore.data.sr.filter(item => item.payment === "PAY-004").length), 1);
    await closeModal();
    pass("Payment lookup and repeat-safe Payment Not Clear SR");

    await nav("bss");
    await page.locator('#workspace a[href="#sr"]').click();
    await set("lob", "Fixed Voice");
    assert.equal(await page.locator('select[name="type"]').inputValue(), "Fixed Voice SR Request");
    await set("lob", "FBB");
    await set("sub", "Physical Instability");
    await press("Continue to Additional Information");
    await fill("notes", "حالة تدريب QA");
    await press("Save mock SR");
    await page.locator('button[data-sr-id]').first().click();
    await set("status", "Closed", modal());
    await modal().getByRole("button", { name: "Update SR", exact: true }).click();
    await visible(page.getByText("Closed", { exact: true }));
    pass("Conditional SR categories, Basic / Additional Information, saving and status update");

    await nav("tts");
    await press("New mock ticket");
    await fill("note", "Test ticket", modal());
    await modal().getByRole("button", { name: "Create mock ticket", exact: true }).click();
    await set("status", "Closed", modal());
    await set("team", "Billing", modal());
    await fill("note", "Closed by QA", modal());
    await modal().getByRole("button", { name: "Update ticket", exact: true }).click();
    await press("Advanced Search");
    await set("status", "Closed");
    await press("Search");
    assert.equal(await page.locator("tbody tr").count(), 1);
    await page.locator("button[data-ticket]").click();
    await visible(modal().getByText("Closed by QA", { exact: true }));
    await closeModal();
    pass("TTS creation, assignment, closure, comments and Advanced Search");

    await nav("om");
    await press("ORD-001");
    await set("status", "Completed", modal());
    await modal().getByRole("button", { name: "Update order", exact: true }).click();
    await visible(page.getByText("Network Activation", { exact: true }));
    await nav("subscription");
    await set("coverage", "No Free Port");
    await press("Check Availability");
    assert.equal(await page.getByRole("button", { name: "Create mock order", exact: true }).count(), 0);
    await set("coverage", "Available");
    await press("Check Availability");
    await press("Create mock order");
    await heading("OM Tool");
    assert(await page.locator("tbody tr").count() > 3);
    pass("OM updates and dependent order, availability and new registration");

    await nav("requests");
    await set("type", "Change Location");
    await set("region", "Between Governorates");
    await press("Review request");
    await heading("Review required");
    await page.locator('#workspace a[href="#conflicts"]').click();
    await heading("Source Conflicts", page.locator(".page-heading"));
    await nav("physical");
    await set("outage", "No");
    await set("los", "Off");
    await set("pon", "Blinking");
    await set("migration", "Yes");
    await set("effective", "No");
    await press("Evaluate physical case");
    await heading("Check Billing");
    await nav("logical");
    await press("Evaluate logical case");
    await heading("Logical Verification", page.locator(".result"));
    await set("verified", "Yes");
    await set("symptom", "Unable to Obtain IP");
    await press("Evaluate logical case");
    await heading("Unable to Obtain IP");
    pass("Request conflict, physical conditional fields, logical verification and case routing");

    await nav("other");
    await set("tech", "ADSL");
    await press("Check IPTV scenario");
    await heading("IPTV Eligibility");
    await press("ADF Status / Close Codes");
    await visible(page.getByText("FTTH – Visit Scheduled", { exact: true }));
    await nav("wiki");
    await press("FTTH");
    await fill("query", "Concession");
    await press("Search");
    await press("Concession");
    await heading("Concession", modal());
    await closeModal();
    pass("Other Systems, Wiki taxonomy, filter and missing destination disclosure");

    await nav("training");
    const intro = page.locator(".case-card").filter({ has: page.getByRole("heading", { name: "Logical Instability", exact: true }) });
    await intro.getByRole("link", { name: "Start scenario", exact: true }).click();
    await page.getByRole("radio", { name: "Logical Verification", exact: true }).check();
    await press("Next step");
    await page.reload();
    await visible(page.getByText("Step 2 / 3", { exact: true }));
    await page.getByRole("radio", { name: "Renewal Date فقط", exact: true }).check();
    await press("Next step");
    await page.getByRole("radio", { name: "NOC", exact: true }).check();
    await press("Finish scenario");
    await visible(page.getByText("2 / 3", { exact: true }));
    await visible(page.getByText("Needs review", { exact: true }));
    await press("Retry scenario");
    await visible(page.getByText("Step 1 / 3", { exact: true }));
    pass("Scenario persistence, correct/incorrect scoring, feedback and retry");

    await nav("sources");
    await set("day", "12");
    await page.getByRole("button", { name: "Search", exact: true }).click();
    await press("↗ WCAP / PON Flapping");
    await visible(modal().getByText("1:20", { exact: true }));
    await closeModal();
    await page.locator("summary").click();
    await page.locator("#source-files").setInputFiles([
      { name: "07-WCAP.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\n% demo\n%%EOF") },
      { name: "QA.png", mimeType: "image/png", buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aZ1EAAAAASUVORK5CYII=", "base64") }
    ]);
    await press("↗ WCAP / PON Flapping");
    await modal().getByRole("button", { name: "07-WCAP.pdf", exact: true }).click();
    await visible(modal().locator('iframe[title="Local PDF"]'));
    assert.match(await modal().locator('iframe[title="Local PDF"]').getAttribute("src"), /^blob:.*#page=4$/);
    await closeModal();
    await press("↗ WCAP / PON Flapping");
    await modal().getByRole("button", { name: "QA.png", exact: true }).click();
    await visible(modal().locator('img[alt="صورة المصدر المحلية"]'));
    assert(await modal().locator("img").evaluate(img => img.complete && img.naturalWidth === 1));
    await closeModal();
    pass("Source filtering, timestamp, local PDF page anchor and local image loading");

    await nav("customers");
    await press("Mock Customer");
    await fill("name", "عميل QA", modal());
    await modal().getByRole("button", { name: "Create mock customer", exact: true }).click();
    await heading("عميل QA");
    const last = await page.evaluate(() => window.FtthStore.active().id);
    await fill("q", last);
    await page.locator("#lookup").getByRole("button").click();
    await heading("Search Results");
    await visible(page.getByRole("button", { name: "عميل QA " + last, exact: true }));
    await page.goBack();
    await heading("Customer 360");
    pass("Create Mock Customer, global search and browser history");

    await nav("workbench");
    await press("Reset Demo Data");
    await modal().getByRole("button", { name: "Reset Demo Data", exact: true }).click();
    await heading("تمارين الدعم الفني");
    assert.equal(await page.evaluate(() => window.FtthStore.data.customers.length), 8);
    assert.equal(await page.evaluate(() => window.FtthStore.data.sr.length), 0);
    pass("Reset restores demo records");
    await page.setViewportSize({ width: 390, height: 835 });
    await page.getByRole("button", { name: "القائمة", exact: true }).click();
    await nav("training");
    assert.equal(await page.locator("body").evaluate(body => body.scrollWidth <= innerWidth), true);
    assert.equal(await page.getByRole("button", { name: "القائمة", exact: true }).getAttribute("aria-expanded"), "false");
    pass("Mobile menu and responsive Training Mode");
    assert.deepEqual(errors, []);
    if (offline) assert.deepEqual(failures.filter(request => /^https?:/.test(request)), []);
    pass(offline ? "Offline file launch and zero JavaScript errors" : "Hosted launch and zero JavaScript errors");
    console.log(`${checks} QA groups passed`);
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
