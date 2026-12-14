"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");

const context = vm.createContext({ window: {}, localStorage: { getItem: () => null } });
for (const file of ["data/sources.js", "assets/store.js", "data/registry.js", "data/coverage.js", "data/visual-review.js", "data/audit-summary.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}
const { FtthRegistry: registry, FtthSources: sources, FtthCoverage: coverage, FtthVisualReview: reviews,
  FtthAuditSummary: {totals, priorities, visualByVideo} } = context.window;
const count = value => Number(value).toLocaleString("en-US");
const clock = seconds => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  const remainder = seconds % 60;
  return [String(hours).padStart(2, "0"), String(minutes).padStart(2, "0"), remainder.toFixed(3).padStart(6, "0")].join(":");
};
const data = [
  ["Screen recordings decoded", totals.recordings, "Attached screen recordings. The live training sessions have a separate inventory."],
  ["Extracted Frames", totals.extractedFrames, "Native source video frames decoded and matched to PTS. Individual images were saved for candidates."],
  ["Candidate Screenshots", totals.candidates, "Images selected from change detection and timing anchors."],
  ["OCR Processed", totals.ocr, "Candidate images processed by OCR."],
  ["Visually Reviewed", totals.visual, "Unique source frames logged after visual inspection, including manually sought frames. Historical observations remain in the report."],
  ["Confirmed Screens", totals.confirmedScreens, "Distinct source screens or panels named in the current visual-review ledger."],
  ["Registered Workbench screens", registry.length, "Simulator registry groups."],
  ["Registry controls", totals.controls, "Rows with a control label."],
  ["Registry reference rows", totals.referenceRows, "Reference-only rows with no control."],
  ["Workbench destination mapped", totals.mapped, "Control rows with a simulator destination."],
  ["Confirmed original-destination rows", totals.confirmedRows, "Control rows with direct evidence of an original destination."],
  ["Unique original transitions", totals.uniqueTransitions, "Duplicate representations of the same action and destination removed."],
  ["Rows awaiting original evidence", totals.awaitingEvidence, "Original research queue. See the P0–P2 classification."],
  ["Workbench-only controls", totals.simulatorOnly, "Local training interactions with no asserted original destination."],
  ["Historically indexed PDFs", coverage.pdf.indexed, "Historical inventory count."],
  ["Known indexed PDF pages", coverage.pdf.knownPages, "Lower bound. Page totals for " + coverage.pdf.unknownPageTotals + " PDFs remain unverified."],
  ["Original PDF pages visually reviewed", coverage.pdf.reviewedPages, "Read in the original PDF viewer. The recording review has its own counter."],
  ["Original PDFs fully reviewed", coverage.pdf.completed, "Completed page-by-page review in the original PDF."],
  ["Open source conflicts", totals.openConflicts, "Unresolved contradictions that may affect the training path."]
];
const section = [
  "<!-- source-audit:begin -->", "", "## Current source coverage", "",
  "| Measure | Count | Definition |", "|---|---:|---|",
  ...data.map(([name, value, definition]) => `| ${name} | ${count(value)} | ${definition} |`), "",
  "Total recording duration: " + clock(totals.duration) + ".", "",
  "| Recording | Duration | Extracted Frames | Candidate Screenshots | OCR Processed | Visually Reviewed |",
  "|---|---:|---:|---:|---:|---:|",
  ...coverage.videos.map(v => `| \`${v.name}\` | ${clock(v.duration)} | ${count(v.frames)} | ${count(v.candidates)} | ${count(v.ocr)} | ${count(visualByVideo[v.name] || 0)} |`),
  "", "<!-- source-audit:end -->"
].join("\n");
for (const file of ["documentation/SOURCE-INVENTORY.md", "documentation/DEEP-SOURCE-AUDIT.md"]) {
  const target = path.join(root, file);
  const current = fs.readFileSync(target, "utf8");
  const block = /<!-- source-audit:begin -->[\s\S]*?<!-- source-audit:end -->/;
  if (process.argv.includes("--check")) {
    assert.equal(current.match(block)?.[0], section, file + " coverage table drifted");
  } else {
    fs.writeFileSync(target, block.test(current) ? current.replace(block, section) : current.trimEnd() + "\n\n" + section + "\n");
  }
}

function escapeTSV(value) {
  return String(value ?? "").replace(/[\t\r\n]+/gu, " ");
}
function writeTSV(directory, name, headings, rows) {
  fs.writeFileSync(path.join(directory, name), "\uFEFF" + [headings, ...rows].map(row => row.map(escapeTSV).join("\t")).join("\n") + "\n");
}
const directory = process.argv.find(arg => arg.startsWith("--exports="))?.slice(10);
if (directory) {
  fs.mkdirSync(directory, {recursive:true});
  const byId = new Map(registry.map(screen => [screen.id, screen]));
  const rows = registry.flatMap(screen => (screen.controls.length ? screen.controls : [{
    auditId:screen.id, originalStatus:"Reference row", priority:"N/A", auditReason:"Screen reference without a control."
  }]).map(control => {
    const source = sources[control.source || screen.source];
    return [
      control.auditId, screen.system, screen.title, "#" + screen.route, control.label, control.type, control.condition,
      control.options?.join(" | "), byId.get(control.destination)?.title, control.sourceDestination,
      control.originalContext, control.originalStatus, control.priority, control.auditReason, source.pdf, source.pages, source.video, source.seconds
    ];
  }));
  const headings = ["ID","System","Screen","Route","Control","Type","Workbench condition","Options","Workbench destination","Original destination","Original context observed","Original status","Priority","Evidence gap","PDF","Page","Recording","PTS seconds"];
  const priorityColumn = headings.indexOf("Priority");
  writeTSV(directory, "Screen-Registry.tsv", headings, rows);
  writeTSV(directory, "Unresolved-Controls.tsv", headings,
    rows.filter(row => ["P0", "P1", "P2"].includes(row[priorityColumn]))
      .sort((a, b) => a[priorityColumn].localeCompare(b[priorityColumn]) || a[0].localeCompare(b[0])));
  writeTSV(directory, "Visual-Review.tsv", ["Document","Page","Recording","Frame","PTS seconds","Capture","Topic","Visible panels"],
    reviews.flatMap(doc => doc.review.map(row => [doc.pdf,row.page,doc.recording,row.frame,row.seconds,row.capture || "Indexed candidate",row.topic,row.screens.join(" | ")])));
}
console.log(JSON.stringify({totals, priorities}, null, 2));
