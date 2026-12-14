"use strict";

const assert = require("node:assert/strict");
const { chromium } = require("playwright");

async function launch() {
  const edge = process.env.FTTH_BROWSER === "edge";
  if (edge && process.env.FTTH_CHROMIUM) throw new Error("Edge QA requires the installed Microsoft Edge stable channel");
  return chromium.launch(edge ? { channel: "msedge", chromiumSandbox: true } :
    { executablePath: process.env.FTTH_CHROMIUM || undefined });
}

async function confirmBrowser(page, browser) {
  const isEdge = process.env.FTTH_BROWSER === "edge";
  const identity = await page.evaluate(() => ({ agent: navigator.userAgent, platform: navigator.platform }));
  if (isEdge) {
    assert.match(identity.agent, /\bEdg\/\d+/u, "Microsoft Edge user agent missing");
    assert.match(identity.platform, /^Win/u, "Edge acceptance must run on Windows");
  }
  console.log("BROWSER " + JSON.stringify({ ...identity, version: browser.version(), edge: isEdge }));
}

async function prepare(page, context, url) {
  if (process.env.FTTH_MODE !== "offline") return;
  await page.goto(url);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), null, { timeout: 15000 });
  assert(process.send, "Offline QA must use the acceptance runner");
  await new Promise((resolve, reject) => {
    process.once("message", message => message === "origin-stopped" ? resolve() : reject(new Error("Could not stop the origin server")));
    process.send("stop-origin");
  });
  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  assert(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)));
  console.log("PASS service worker served the cached HTTP document after the origin server stopped");
}

module.exports = { launch, confirmBrowser, prepare };
