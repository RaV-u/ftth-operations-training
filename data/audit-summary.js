"use strict";

window.FtthAuditSummary = (() => {
  const coverage = window.FtthCoverage;
  const reviewed = window.FtthVisualReview;
  const registry = window.FtthRegistry;
  const reviewedFrames = new Map();
  for (const doc of reviewed) {
    if (!reviewedFrames.has(doc.recording)) reviewedFrames.set(doc.recording, new Set());
    for (const row of doc.review) reviewedFrames.get(doc.recording).add(row.frame);
  }
  const visualByVideo = Object.fromEntries([...reviewedFrames].map(([name, frames]) => [name, frames.size]));
  const screens = new Set(reviewed.flatMap(doc => doc.review.flatMap(row => row.screens)));
  const controls = registry.flatMap(screen => screen.controls);
  const confirmed = controls.filter(control => control.originalStatus === "Confirmed");
  const totals = {
    recordings: coverage.videos.length,
    duration: coverage.videos.reduce((total, item) => total + item.duration, 0),
    extractedFrames: coverage.videos.reduce((total, item) => total + item.frames, 0),
    candidates: coverage.videos.reduce((total, item) => total + item.candidates, 0),
    ocr: coverage.videos.reduce((total, item) => total + item.ocr, 0),
    visual: Object.values(visualByVideo).reduce((total, count) => total + count, 0),
    confirmedScreens: screens.size,
    controls: controls.length,
    referenceRows: registry.filter(screen => screen.controls.length === 0).length,
    mapped: controls.filter(item => item.destination).length,
    confirmedRows: confirmed.length,
    awaitingEvidence: controls.filter(item => ["P0", "P1", "P2"].includes(item.priority)).length,
    simulatorOnly: controls.filter(item => item.originalStatus === "Workbench-only").length,
    uniqueTransitions: new Set(confirmed.map(item => [item.source, item.label, item.sourceDestination].join("|"))).size,
    openConflicts: window.FtthConflicts.filter(item => item.id.startsWith("R")).length
  };
  const priorities = ["P0", "P1", "P2", "N/A"].map(priority =>
    [priority, controls.filter(control => control.priority === priority).length]);
  return { totals, priorities, visualByVideo };
})();
