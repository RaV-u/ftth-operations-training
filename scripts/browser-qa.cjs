"use strict";

const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { once } = require("node:events");
const { pathToFileURL } = require("node:url");

const root = path.resolve(process.argv[2] || ".");
const mode = process.argv[3] || "file";
const browser = process.argv[4] || "chromium";
const out = path.resolve(process.argv[5] || "build/browser-qa");
const contentTypes = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
const escape = value => String(value).replace(/[&<>"']/gu, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

async function serve() {
  const server = http.createServer((req, res) => {
    const route = new URL(req.url, "http://127.0.0.1").pathname;
    const file = path.resolve(root, "." + (route === "/" ? "/index.html" : route));
    const contentType = contentTypes[path.extname(file)];
    if (!file.startsWith(root + path.sep) || !contentType || !fs.existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    fs.createReadStream(file).pipe(res);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return server;
}

async function stopServer(server) {
  if (!server?.listening) return;
  await new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
    server.closeAllConnections();
  });
}

async function runSuite(name, env, server) {
  const child = spawn(process.execPath, [path.join(root, "tests", name + ".cjs")], {
    env, stdio: ["ignore", "pipe", "pipe", "ipc"]
  });
  child.on("message", async message => {
    if (message !== "stop-origin" || mode !== "offline") return;
    try {
      await stopServer(server);
      child.send("origin-stopped");
    } catch (error) {
      process.stderr.write(String(error) + "\n");
      child.send("origin-stop-failed");
    }
  });
  let log = "";
  for (const stream of [child.stdout, child.stderr]) {
    stream.setEncoding("utf8");
    stream.on("data", chunk => { log += chunk; process.stdout.write(chunk); });
  }
  const [status] = await once(child, "close");
  fs.writeFileSync(path.join(out, name + ".log"), log);
  const identity = log.split(/\r?\n/u).find(line => line.startsWith("BROWSER "));
  return { name, passed: status === 0, identity: identity ? JSON.parse(identity.slice(8)) : null,
    checks: log.split(/\r?\n/u).filter(line => line.startsWith("PASS ")), log: name + ".log" };
}

async function main() {
  assert(["http", "offline", "file"].includes(mode));
  assert(["edge", "chromium"].includes(browser));
  if (process.env.CI && browser === "edge") assert.equal(process.platform, "win32");
  fs.mkdirSync(out, { recursive: true });
  const manifest = path.join(root, "build-manifest.json");
  const report = { browser, mode, platform: process.platform, commit: fs.existsSync(manifest) ?
    JSON.parse(fs.readFileSync(manifest, "utf8")).commit : null, suites: [], passed: false };
  let server;
  try {
    const env = { ...process.env, FTTH_BROWSER: browser, FTTH_MODE: mode,
      NODE_PATH: [path.resolve(__dirname, "../node_modules"), process.env.NODE_PATH].filter(Boolean).join(path.delimiter),
      FTTH_SCREENSHOT: path.join(out, "home.png"), FTTH_TRAINING_SCREENSHOT: path.join(out, "training.png") };
    for (const suite of ["qa", "release-qa"]) {
      if (mode !== "file") server = await serve();
      const url = server ? `http://127.0.0.1:${server.address().port}/` : pathToFileURL(path.join(root, "index.html")).href;
      report.url ||= url;
      if (server) env.FTTH_URL = url;
      else delete env.FTTH_URL;
      report.suites.push({ ...await runSuite(suite, env, server), url });
      await stopServer(server);
      server = undefined;
    }
    report.passed = report.suites.every(suite => suite.passed);
  } catch (error) {
    report.error = error.message;
    console.error(error);
  } finally {
    await stopServer(server);
    fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(report, null, 2) + "\n");
    const sections = report.suites.map(suite => `<h2>${escape(suite.name)} — ${suite.passed ? "PASS" : "FAIL"}</h2>
<p><a href="${suite.log}">Raw log</a></p><ul>${suite.checks.map(check => "<li>" + escape(check) + "</li>").join("")}</ul>`);
    const screenshots = ["home.png", "training.png"].filter(name => fs.existsSync(path.join(out, name)));
    fs.writeFileSync(path.join(out, "report.html"), `<!doctype html><meta charset="utf-8"><title>FTTH Acceptance</title>
<h1>${browser} ${mode} — ${report.passed ? "PASS" : "FAIL"}</h1>
<p>Commit: ${escape(report.commit || "local working tree")}</p><p>URL: ${escape(report.url || "")}</p>
<p>${escape(report.error || "")}</p>${sections.join("\n")}
${screenshots.map(name => `<p><a href="${name}">${name}</a></p>`).join("")}`);
  }
  process.exitCode = report.passed ? 0 : 1;
}

main().catch(error => { console.error(error); process.exitCode = 1; });
