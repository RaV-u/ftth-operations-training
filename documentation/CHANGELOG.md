# Changes Log

## 2.1.4-rc · Workbench acceptance and private source links

- Build a commit-bound Offline ZIP with SHA-256 and a per-file manifest. Generate the screen registry, unresolved controls and visual-review exports from the same commit.
- Run separate HTTP, cached offline and direct-file acceptance jobs. Windows jobs use Microsoft Edge Stable and publish JSON, HTML, logs and screenshots for synthetic data.
- Search attached local sources by file, screen or control. Bind PDFs, images and recordings to an exact control, and preview those links from the Screen Registry. Existing screen-level links stay readable.
- Serve an updated offline cache for the revised Source Library and enable it on secure localhost. The offline test shuts down the HTTP origin and then reloads the cached site.
- Added targeted visual checks for Day 05 BSS, Day 06 Change Speed, Day 10 installation, Day 12 updates, Day 14 special cases and Day 15 concession. Kept unresolved original destinations open when the screenshots show only a rule or label.

## 2.1.3-rc · RC4 validation candidate

- Fixed the keyboard skip link so it focuses the current workspace and preserves the current route.
- Corrected Playwright navigation waits, selector scope and the coverage label expectation. Added browser acceptance checks for TTS, all 25 scenarios, in-app links and local source bindings.
- Added private screen-specific source file bindings to the existing Source Library. PDF page and video time are optional. The browser saves the linked files locally when supported, with a session fallback.
- Added visual review samples across the 17 recordings and targeted checks for BSS, OM, CST360 and TTS. Confirmed two original transitions from the P0 queue.
- Visually reviewed all 40 pages of the original Day 05 CST360 PDF. Recorded each page and corrected the evidence status of Order ID, since the source identifies a separate row icon as the trigger for historical BSS details.
- The release remains a candidate. Edge file access is required for acceptance and GitHub Pages promotion.

## 2.1.2-rc · TTS exercise from Day 08

- Implemented the TTS Quick Search sequence documented in the Day 08 recording. Added the six recorded search keys, a linked Ticket Title and Item Logs in the ticket details. Retained lookup by a familiar demo ID and support for earlier saved tickets.
- Added the synthetic customer «مينا ميخائيل» and ticket `TT-009`. Older saved workspaces obtain the example on opening and retain existing drafts, customer selections and training attempts.
- Added page and timing evidence for both TTS PDFs in the Day 08 recording. Marked Search, Ticket Title and Item Logs as three documented transitions. Update, Reset, Add Log Entry and Supporter Group retain a label-observed status for the original source.
- Kept the Workbench stylesheet and 25 scenario definitions. Updated the local event and browser tests to cover the revised labels and results.

## 2.1.1-rc · Coverage reconciliation

- Unified the coverage figures across the reports and dashboard. The figures track native decode, candidate images, OCR, documented visual review and visible panels.
- Added a page and timestamp ledger for the 40 pages of the Day 05 CST360 recording and selected Day 05–09 source pages. Updated the status of the FBB Usage closing slide in the recording.
- Reviewed evidence status for every registry row. Added original-context and priority fields, three newly registered controls and five confirmations of original destinations.
- Implemented CST360 search keys for Customer number, Username, WAN IP and ONT serial. Added a direct Check availability entry and a working Customer 360 Check Details panel.
- Route changes that select another demo customer now clear transient customer-specific forms through the same app method. Existing saved records and completed training stay available.
- Added full event-based rehearsal and reload checks for all 25 training scenarios. Kept the scenario definitions and stylesheet byte-for-byte.

## 2.1.0-rc · Deep Source Audit

- Same repository, HTML/CSS design, navigation model and saved-data key as Workbench V2. Reviewed dependency between mock Fixed Voice and FBB orders without rewriting user records. Older linked orders still resolve using their stored reference text.
- Added Screen Registry and Source Coverage Dashboard. Registry entries show the simulator action and its destination, with a separate field for original-screen evidence. Hidden or ambiguous destinations retain an explicit status.
- Added customer-specific OM, TT, SR, TTS and BSS Order tabs, Port speed in CST360, and HDM device and WLAN queries using mock records.
- Added CST360 ONT Serial Comparison with read guards and a prefilled TTS route. Existing CST360 and TTS commands still work individually.
- Added Outage Check and the mock FTTH Global IR form. Global classification requires the recorded conditions, and repeat saves for an open record on the same path reuse the reference.
- Added a separate ADF code lookup. The original Other Systems summary is still accessible.
- Added 12 source-linked scenarios and kept the original 13 IDs, questions and saved attempts.
- Added event-driven tests, release evidence summary, and lists of source and browser gaps.
- Started audit from Git main commit `bb8923407c88bc717db3514015b4970a624019cd`. Browser acceptance and promotion are tracked separately.

## 2.0.1 · Published baseline

- Workbench V2 with the original training workflows and 13 scenarios.
- Corrected customer name rendering and documented the initial source coverage.
