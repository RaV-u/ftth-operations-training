"use strict";

const assert = require("node:assert/strict");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch, confirmBrowser, prepare } = require("./browser.cjs");

function demoPdf() {
  const stream = "BT /F1 24 Tf 32 75 Td (Demo source) Tj ET";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 240 180] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
  ];
  let body = "%PDF-1.4\n";
  const offsets = objects.map((object, index) => {
    const offset = Buffer.byteLength(body);
    body += `${index + 1} 0 obj\n${object}\nendobj\n`;
    return String(offset).padStart(10, "0") + " 00000 n \n";
  });
  const xref = Buffer.byteLength(body);
  return Buffer.from(body + "xref\n0 6\n0000000000 65535 f \n" + offsets.join("") +
    `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
}

async function run() {
  const base = new URL(process.env.FTTH_URL || pathToFileURL(resolve(__dirname, "../index.html")));
  const browser = await launch();
  try {
    const context = await browser.newContext({ offline: base.protocol === "file:", viewport: { width: 1400, height: 980 } });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    page.setDefaultNavigationTimeout(30000);
    await confirmBrowser(page, browser);
    await prepare(page, context, base.href);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const workspace = page.locator("#workspace");
    const dialog = page.locator("#dialog");
    const button = (name, region = workspace) => region.getByRole("button", { name, exact: true });
    const visible = locator => locator.waitFor({ state: "visible" });
    const open = async route => {
      const url = new URL(base);
      url.hash = route;
      await page.goto(url.href, { waitUntil: "domcontentloaded" });
      await visible(workspace.locator("h1"));
    };

    await open("tts");
    const mode = workspace.locator('select[name="mode"]');
    const search = async (key, value) => {
      await mode.selectOption(key);
      await workspace.locator('input[name="query"]').fill(value);
      await button("Search").click();
    };
    const examples = [
      ["Ticket Number", "TT-009"], ["DSL Phone", "DSL-009"], ["Account Number", "ACC-009"],
      ["User Name", "مينا ميخائيل"], ["Domain Name", "LAB.INVALID"], ["FCC ID", "FCC-009"]
    ];
    const title = () => button("Logical Instability · FTTH", workspace.locator("tbody"));
    for (const [key, value] of examples) {
      await search(key, value);
      await visible(title());
      if (key !== "Domain Name") assert.equal(await workspace.locator("tbody tr").count(), 1, key);
    }
    await search("DSL Phone", "ACC-009");
    await visible(workspace.getByText("مفيش سجلات مطابقة.", { exact: true }));
    assert.equal(await title().count(), 0);
    await button("Advanced Search").click();
    await workspace.locator('select[name="status"]').selectOption("Closed");
    await search("Ticket Number", "TT-009");
    await visible(workspace.getByText("مفيش سجلات مطابقة.", { exact: true }));
    await button("Quick Search").click();
    assert.equal(await workspace.locator('select[name="status"]').count(), 0);
    await visible(title());
    await search("Ticket Number", "TT-009");
    await title().click();
    await visible(dialog.getByRole("heading", { name: "Ticket Details · TT-009", exact: true }));
    const status = dialog.locator('select[name="status"]');
    const team = dialog.locator('select[name="team"]');
    const entry = dialog.locator('textarea[name="note"]');
    const logs = dialog.getByText("Item Logs", { exact: true });
    await logs.click();
    await visible(dialog.getByText(/سجل تجريبي/));
    assert.equal(await status.inputValue(), "Waiting for customer");
    const initialTeam = await team.inputValue();
    const alternateTeam = initialTeam === "Billing" ? "NOC" : "Billing";
    await status.selectOption("Closed");
    await team.selectOption(alternateTeam);
    await entry.fill("Discard this draft");
    await button("Reset", dialog).click();
    assert.equal(await status.inputValue(), "Waiting for customer");
    assert.equal(await team.inputValue(), initialTeam);
    assert.equal(await entry.inputValue(), "");
    await status.selectOption("Waiting for response");
    await team.selectOption(alternateTeam);
    const savedEntry = "RC4 QA · synthetic log";
    await entry.fill(savedEntry);
    await button("Update", dialog).click();
    await dialog.waitFor({ state: "hidden" });
    await page.reload();
    await search("FCC ID", "FCC-009");
    assert.equal(await workspace.locator("tbody tr").count(), 1);
    await title().click();
    assert.equal(await status.inputValue(), "Waiting for response");
    assert.equal(await team.inputValue(), alternateTeam);
    await logs.click();
    await visible(dialog.getByText(savedEntry, { exact: true }));
    assert.equal(await dialog.getByText(savedEntry, { exact: true }).count(), 1);
    assert.equal(await page.evaluate(() => window.FtthStore.data.tt.filter(ticket => ticket.id === "TT-009").length), 1);
    assert.equal(await dialog.getByText("Discard this draft", { exact: true }).count(), 0);
    await button("Close dialog", dialog).click();
    console.log("PASS TTS six search keys, mismatch, Advanced and Quick tabs, Ticket Title, Item Logs, Status, Supporter Group, Update, Reset and reload without duplicates");

    const skip = page.locator('a.skip[href="#workspace"]');
    await skip.focus();
    await page.waitForFunction(() => document.activeElement?.classList.contains("skip"));
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => document.activeElement?.id === "workspace");
    assert.equal(new URL(page.url()).hash, "#tts");
    console.log("PASS keyboard skip link focuses the current workspace");

    await open("training");
    const cases = await page.evaluate(() => window.FtthCases.map(item => ({
      id: item.id,
      answers: item.steps.map(step => step[1].findIndex(option => option[1]))
    })));
    assert.equal(cases.length, 25);
    assert.equal(await workspace.locator('.case-card a[href^="#case/"]').count(), 25);
    let scenarioToolLinks = 0;
    for (const item of cases) {
      await open("training");
      await workspace.locator(`a[href="#case/${item.id}"]`).click();
      for (const [index, answer] of item.answers.entries()) {
        const step = workspace.getByText(`Step ${index + 1} / ${item.answers.length}`, { exact: true });
        await visible(step);
        const toolLink = workspace.getByRole("link", { name: /^افتح الأداة/ });
        const toolHash = await toolLink.getAttribute("href");
        await toolLink.click();
        await page.waitForURL(url => url.hash === toolHash);
        await page.goBack();
        await page.waitForURL(url => url.hash === "#case/" + item.id);
        await visible(step);
        scenarioToolLinks++;
        await workspace.locator(`input[name="answer"][value="${answer}"]`).check();
        await button(index + 1 === item.answers.length ? "Finish scenario" : "Next step").click();
        if (index === 0) await page.reload();
      }
      await visible(workspace.getByText(`${item.answers.length} / ${item.answers.length}`, { exact: true }));
      console.log("PASS scenario " + item.id);
    }
    await open("training");
    await page.reload({ waitUntil: "domcontentloaded" });
    await visible(workspace.getByRole("link", { name: "Review results", exact: true }).first());
    assert.equal(await workspace.getByText("Completed", { exact: true }).count(), 25);
    assert.equal(await workspace.getByRole("link", { name: "Review results", exact: true }).count(), 25);
    if (process.env.FTTH_TRAINING_SCREENSHOT) await page.screenshot({ path: process.env.FTTH_TRAINING_SCREENSHOT });
    console.log("PASS all 25 scenario results saved after Refresh");
    console.log(`PASS ${scenarioToolLinks} tool links and Back navigation across all scenario steps`);

    await open("sources");
    await workspace.locator("summary").click();
    const sampleVideo = "GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAJFEU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHWTbuMU6uEElTDZ1OsggEjTbuMU6uEHFO7a1OsggIv7AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmsCrXsYMPQkBNgIxMYXZmNjEuNy4xMDNXQYxMYXZmNjEuNy4xMDNEiYhAn0AAAAAAABZUrmvIrgEAAAAAAAA/14EBc8WIpvEajwUgq2GcgQAitZyDdW5kiIEAhoVWX1ZQOIOBASPjg4QdzWUA4JCwgRC6gRCagQJVsIRVuYEBElTDZ/tzc59jwIBnyJlFo4dFTkNPREVSRIeMTGF2ZjYxLjcuMTAzc3PWY8CLY8WIpvEajwUgq2FnyKFFo4dFTkNPREVSRIeUTGF2YzYxLjE5LjEwMSBsaWJ2cHhnyKFFo4hEVVJBVElPTkSHkzAwOjAwOjAyLjAwMDAwMDAwMAAfQ7Z1QIbngQCjvIEAAIDwAgCdASoQABAAAEcIhYWIhYSIAgICdaoD+AP6Ag1NGAD+/sDr//EgPqx1/8SF/+lvdZOh//SkAKOVgQH0ALEBAAMQbAAYABhYL/QACAAAo5WBA+gAsQEAAxBsABgAGFgv9AAIAACjlYEF3ACxAQADEGwAGAAYWC/0AAgAABxTu2uRu4+zgQC3iveBAfGCAaPwgQM=";
    await workspace.locator("#source-files").setInputFiles([
      { name: "demo.pdf", mimeType: "application/pdf", buffer: demoPdf() },
      { name: "demo.png", mimeType: "image/png", buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aZ1EAAAAASUVORK5CYII=", "base64") },
      { name: "demo.webm", mimeType: "video/webm", buffer: Buffer.from(sampleVideo, "base64") }
    ]);
    const linkForm = workspace.locator('[data-form="local-source"]');
    const itemLogsControl = await page.evaluate(() => window.FtthRegistry
      .find(screen => screen.id === "TTS-02").controls.find(control => control.label === "Item Logs").auditId);
    for (const file of ["demo.pdf", "demo.png", "demo.webm"]) {
      await linkForm.locator('[name="file"]').selectOption(file);
      await linkForm.locator('[name="screen"]').selectOption(file.endsWith(".pdf") ? itemLogsControl : "TTS-02");
      if (file.endsWith(".pdf")) await linkForm.locator('[name="pdfPage"]').fill("1");
      if (file.endsWith(".webm")) await linkForm.locator('[name="timestamp"]').fill("0.5");
      await button("Link to screen", linkForm).click();
      await visible(workspace.locator("tbody").getByRole("button", { name: file, exact: true }));
    }
    const referenceSearch = workspace.locator('[data-form="sources"]');
    await referenceSearch.locator('[name="query"]').fill(itemLogsControl);
    await button("Search", referenceSearch).click();
    await visible(workspace.locator("tbody").getByRole("button", { name: "demo.pdf", exact: true }));
    assert.equal(await workspace.locator("tbody").getByRole("button", { name: "demo.png", exact: true }).count(), 0);
    await open("registry");
    const controlFilter = workspace.locator('[data-form="registry"]');
    await controlFilter.locator('[name="query"]').fill(itemLogsControl);
    await button("Filter registry", controlFilter).click();
    await button("demo.pdf").click();
    await visible(dialog.locator('iframe[title="Local PDF"]'));
    await button("Close dialog", dialog).click();
    await open("tts");
    await page.reload();
    await visible(workspace.getByRole("heading", { name: "Local Sources", exact: true }));
    assert.equal(await workspace.getByText("محفوظ محليًا", { exact: true }).count(), 3);
    await button("demo.pdf").click();
    const pdf = dialog.locator('iframe[title="Local PDF"]');
    await visible(pdf);
    assert.match(await pdf.getAttribute("src"), /^blob:.*#page=1$/);
    await button("Close dialog", dialog).click();
    await button("demo.png").click();
    await page.waitForFunction(() => document.querySelector("#dialog img")?.naturalWidth === 1);
    await button("Close dialog", dialog).click();
    await button("demo.webm").click();
    await page.waitForFunction(() => document.querySelector("#dialog video")?.readyState >= 1);
    assert.match(await dialog.locator("video").getAttribute("src"), /^blob:.*#t=0.5$/);
    await button("Close dialog", dialog).click();
    const imageRow = workspace.locator("tbody tr").filter({ hasText: "demo.png" });
    await button("Unlink", imageRow).click();
    await imageRow.waitFor({ state: "detached" });
    await page.reload();
    await visible(button("demo.pdf"));
    assert.equal(await imageRow.count(), 0);
    console.log("PASS private source search, screen and control links, registry preview, file-backed reload and unlink");

    const routes = await page.evaluate(() => Object.keys(window.FtthViews.labels));
    const found = new Set();
    let traversed = 0;
    for (const route of routes) {
      const source = route === "case" ? "case/" + cases[0].id : route;
      await open(source);
      const hrefs = await workspace.locator('a[href^="#"]:visible').evaluateAll(links => [...new Set(links.map(link => link.getAttribute("href")))]);
      for (const href of hrefs) {
        const destination = href.slice(1).split("/")[0];
        assert(routes.includes(destination), source + " links to unknown " + href);
        const pair = source + " → " + href;
        if (found.has(pair)) continue;
        found.add(pair);
        await open(source);
        await workspace.locator(`a[href="${href}"]:visible`).first().click();
        await page.waitForURL(url => url.hash === href);
        await visible(workspace.locator("h1"));
        traversed++;
      }
    }
    assert.deepEqual(errors, []);
    console.log(`PASS ${routes.length} page routes and ${traversed} rendered internal source/destination link pairs`);
    console.log("PASS browser context: " + base.protocol + " · " + browser.version());
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
