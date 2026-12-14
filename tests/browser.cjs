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
  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  assert.equal(await page.evaluate(() => navigator.onLine), false);
  console.log("PASS service worker served the cached HTTP document with the browser offline");
}

module.exports = { launch, confirmBrowser, prepare };
