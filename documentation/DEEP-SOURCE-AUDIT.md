# FTTH Workbench V2 — Deep Source Audit

## Status

RC4 continues `deep-source-audit-v2` from RC3 commit `e42dd9e01fd28819e414672d3594fc4f7004c41e`. The extracted RC3 copies are byte-identical. The RC4 browser results below apply to the Chromium tests that actually ran. The Microsoft Edge acceptance gate remains open.

## Coverage method

1. Decoded every frame emitted by the video track of each of the 17 attached recordings, without periodic frame sampling for the detection pass. Matched frame numbers to the real presentation timestamps reported by FFmpeg and reconciled their counts per recording.
2. Measured image differences between consecutive frames and against the last saved state. Extracted timestamped candidates after visible changes or prolonged screen activity. Included the first and last frames and periodic anchors in otherwise unchanged stretches.
3. Extracted high-resolution images for OCR. Kept OCR as a lead for locating pages and labels. Verified selected slides visually against their viewer page numbers and the V1 evidence. The offline evidence timeline has a separate OCR state per candidate.
4. Opened the official Universal-FTTH site in Edge and checked the live folders named Day 01 to Day 15. The Day 05 folder listed 12 PDF files. Visually reviewed all 40 pages of `09-CST360.pdf` in the original SharePoint viewer. The viewer required a download request for the original bytes. Read-only text retrieval through the connector also failed for CST360, BSS Tool and FBB New Account.
5. Used the retained G-710 and Drive inventory from the baseline to track the meetings. The historical SharePoint list contains 30 meeting file entries, including repeated versions. The Day 15 player opened in the baseline. Full meeting playback, identity of duplicate copies, and the current complete Drive inventory remain unverified.

The capture detector can miss a very short or small overlay, and can flag scrolling, cursor movement and animation. An extracted image with OCR is a candidate, even when a label looks readable. Original PDF page counts and human-reviewed pages are counted separately. No raw source screens or extracted text were added to the public repository.

## Rechecked evidence

RC5 adds 22 unique visually reviewed frames. It records timecodes for BSS sign-in and offering views, Change Speed timing and port evidence, an Order Query delivery-method example, third-level follow-up definitions, Day 14 cancellation and compound examples, and Day 15 eligibility and allowance examples. The original destination queue stays at 216 because these views do not prove the exact unresolved Workbench control transitions.

The Day 05–15 folder index was reopened. The original Day 06 Change Speed PDF was available in the viewer with 19 pages. Pages 1–2 were visually checked as the cover and contents. The title sections are Normal Customer, Corporate Customer, Change Port, Change From Branch, Important Notes and SR. Pages 8, 10 and 17 are logged separately as recording evidence. The viewer offered a download request and did not expose the original PDF bytes.

| Recording | Video time | PDF and page | Verified finding | Workbench impact |
|---|---:|---|---|---|
| `11(1).mkv` | 01:14 | `04-Outage.pdf` p. 1/22 | File title and page count in recording | Separate coverage entry |
| `11(1).mkv` | 01:37 | `04-Outage.pdf` p. 14/22 | When no record appears, the lecture checks ASSIA before ruling out a global issue | Unchecked outcome remains a review state |
| `11(1).mkv` | 01:41 | `04-Outage.pdf` p. 16/22 | An In Service line on the port points to individual. The recorded example distinguishes two affected lines and three or more | Individual and Global test cases |
| `11(1).mkv` | 01:45 | `04-Outage.pdf` p. 17/22 | The IR form shows Host Name and port context | Mock IR form, saved locally |
| `11(1).mkv` | 04:19–04:21 | `12-ADF.pdf` p. 11/24 | Status Code table identifies 633 as FTTH-Visit Scheduled and 99 as Major Fault | Independent Status Code lookup |
| `11(1).mkv` | 04:27 | `12-ADF.pdf` p. 14/24 | Close Code 95 is customer postponed visit. Close Code 99 is Fiber Cable installed | Separate Close Code lookup |
| `11(1).mkv` | 04:32 | `12-ADF.pdf` p. 15/24 | Not in Scope and diversion errors have distinct escalation guidance | Listed as a remaining ADF error branch |
| `11(1).mkv` | 04:40 | `12-ADF.pdf` p. 18/24 | Examples discuss missing FTTH data and handling of Status Code 633 | Evidence note for the next audit of ADF follow-up |
| `14(1).mkv` | 00:17 | `02-System Handling.pdf` p. 11/15 | E-Matrix missing profile is a distinct path | Kept separate from Duplicated ONT |
| `14(1).mkv` | 00:19 | `02-System Handling.pdf` p. 12/15 | Port actions shows the two serial panels side by side | Simulated comparison using data from the same line |
| `14(1).mkv` | 00:20 | `02-System Handling.pdf` p. 13/15 | Source shows Duplicated ONT ID, WCAP, Open and FTTH Field Support in TTS | Prefilled mock ticket route |
| `14(1).mkv` | 00:22 | `02-System Handling.pdf` p. 14/15 | Duplicated ONT ID appears under System Handling in WIki | Reference for the Study registry |
| `14(1).mkv` | 00:49 and 00:51 | `03-Cancellation & Concession.pdf` pp. 9, 11/13 | Order stages and Call Back To CRM checkpoint appear | Preserved the existing Cancellation checkpoint |
| `14(1).mkv` | 02:14 and 02:19 | `08-IPTV Add-ons.pdf` pp. 4, 7/22 | VDSL example uses 28 Mbps eligibility, discusses extra qualification below it, and excludes ADSL | Eligibility check and a VDSL scenario |
| `Day_5.mkv` | 05:13.188 | `09-CST360.pdf` p. 24/40 | OM Tab shows a customer order list and the next section shows Billing Tab | Active-customer OM tab |
| `Day_5.mkv` | 05:23.321 | `09-CST360.pdf` p. 27/40 | TT Tab and SR Tab show BSS tickets and service requests | Active-customer TT and SR tabs |
| `Day_5.mkv` | 05:31.754 and 05:36.254 | `09-CST360.pdf` pp. 29–30/40 | Technical TTS and BSS Order views are shown, with BSS order details opened from a row | TTS and BSS Order tabs with record detail links |
| `Day_5.mkv` | 05:56.088 | `09-CST360.pdf` p. 35/40 | HDM control names for device information and WLAN are readable | Query device, device count and WLAN in the mock |
| `Day_5.mkv` | 05:59.188 | `09-CST360.pdf` p. 36/40 | NST screen has AAA, LDAP Profile and Session logs | NST registry with page and timestamp |
| Universal-FTTH live viewer | — | `09-CST360.pdf` pp. 1–40 | Original pages visually reviewed and recorded in [the page ledger](CST360-ORIGINAL-REVIEW.md) | Tracked independently of the Day 05 PDF recording |

## Screen and control register

- The register covers core Workbench routes for the 15 requested systems, including NST, ADF and IPTV under their relevant entries.
- Each registered control can carry a label, type, condition, choices, simulator destination and source. Original destinations require evidence of the resulting panel. The registry reports unverified targets explicitly.
- **Mapped Workbench controls** counts actions whose destinations are navigable in the simulator. **Original transitions confirmed** deduplicates original navigation evidence by source, control and destination.
- The offline registry includes the source pagination and video timestamp where known. The candidate timeline includes milliseconds and the decoded frame number.

## Reconciliation for this release candidate

The previous Source Inventory tracked the 2 fps scan. The Deep Source Audit tracked the later native-frame scan. This candidate generates the same coverage block for both documents and uses the same totals in the dashboard. Visually Reviewed counts only source frames with a dated entry in the current review ledger. Confirmed Screens counts the distinct named panels visible in those frames. Earlier direct observations remain in the evidence table above.

The prior TSV had 253 data rows, comprising 252 controls and one reference. Its 242 rows without an original destination included the reference row. All prior entries were reevaluated for evidence status. The inventory currently includes 259 controls plus one reference. The current totals below include the Day 08 TTS additions.

| Priority | Controls | Research scope |
|---|---:|---|
| P0 | 74 | Decisions that affect routing or recorded state, including ticket, payment, customer lookup, verification and escalation |
| P1 | 70 | Panels, actions and controls with a lower impact on routing |
| P2 | 72 | Remaining inputs and Wiki menu references |
| N/A | 23 | Training-only interactions with no original destination asserted |

Labels shown in a source without their resulting state stay at **Control observed**. Day 08 shows Update, Reset, Add Log Entry and Supporter Group without confirming their resulting states. Pages 4–7 of the TTS Part 1 recording separately document the Search results, opening the Ticket Title, and viewing Item Logs. The context of a confirmed control describes the cited example. Eligibility across profiles and technologies requires additional evidence.

The original CST360 page 30 identifies a separate row icon as the trigger for Historical BSS order details. This evidence documents the original row action. The simulator's Order ID control is again in the research queue because its label and OM context require separate proof.

## Priority source review

| Priority | Visual evidence from the recordings | Remaining evidence |
|---|---|---|
| Day 05 CST360 | All 40 pages visible in `Day_5.mkv`. All 40 pages also visually reviewed in the original viewer and logged separately | Short-lived controls, exact conditions, and outcomes absent from both the recording and the PDF |
| Day 05 other PDFs | Selected pages for New Account, Rate Plans, BSS Tool, System Tools, Corporate Deals, My-WE, VAS, Branches & IVR, customer type and verification | Remaining pages and resulting panels |
| Day 06 Customer Requests | Change Speed, Change Phone Number, location/ownership, cancellation and usage samples. At `00:04:14.554`, the `12-FBB-Usage.pdf` viewer shows 20/20 with a closing slide | Original PDFs and remaining request branches, including the open location and retention conflicts |
| Day 07 Billing | Selected payment channel, billing and Payment not clear pages. Blank/loading candidates were excluded | Remaining original pages and full channel transitions |
| Day 08 Tools | TTS Part 1 and Part 2 footage, including Quick Search, Ticket Title, Item Logs, status diagrams, supporter-group and closing-reason examples. ASSIA Overview/Clear view, HDM infographic and selected pages from the separate 41-page `17-CST360.pdf` | Original result states for TTS assignment, closing and reset. Full HDM/ASSIA coverage and comparison of the two CST360 documents |
| Day 09 Logical | Logical Verification, ping tests, slowness streaming exception and unsupported cases examples | Remaining pages and step-by-step outcomes |

## Remaining release conditions

The RC4 Playwright tests used Chromium over `file://`. They covered the 18 original QA groups, all 25 scenarios, the extended TTS checks and private local PDF/image/WebM bindings. Edge listed the user's open RC3 `file://` tab and blocked its inspection on URL protocol policy. The extracted app responded to HTTP in the executor. The connected Edge browser on the user's device reported `ERR_CONNECTION_REFUSED` for its localhost, and the executor's official Edge binary aborted at startup with a Unix socket permission error. Both Edge application tests remain open. The live release stays on the previously published baseline.

<!-- source-audit:begin -->

## Current source coverage

| Measure | Count | Definition |
|---|---:|---|
| Screen recordings decoded | 17 | Attached screen recordings. The live training sessions have a separate inventory. |
| Extracted Frames | 253,367 | Native source video frames decoded and matched to PTS. Individual images were saved for candidates. |
| Candidate Screenshots | 5,285 | Images selected from change detection and timing anchors. |
| OCR Processed | 5,285 | Candidate images processed by OCR. |
| Visually Reviewed | 233 | Unique source frames logged after visual inspection, including manually sought frames. Historical observations remain in the report. |
| Confirmed Screens | 130 | Distinct source screens or panels named in the current visual-review ledger. |
| Registered Workbench screens | 37 | Simulator registry groups. |
| Registry controls | 259 | Rows with a control label. |
| Registry reference rows | 1 | Reference-only rows with no control. |
| Workbench destination mapped | 228 | Control rows with a simulator destination. |
| Confirmed original-destination rows | 20 | Control rows with direct evidence of an original destination. |
| Unique original transitions | 18 | Duplicate representations of the same action and destination removed. |
| Rows awaiting original evidence | 216 | Original research queue. See the P0–P2 classification. |
| Workbench-only controls | 23 | Local training interactions with no asserted original destination. |
| Historically indexed PDFs | 154 | Historical inventory count. |
| Known indexed PDF pages | 442 | Lower bound. Page totals for 131 PDFs remain unverified. |
| Original PDF pages visually reviewed | 42 | Read in the original PDF viewer. The recording review has its own counter. |
| Original PDFs fully reviewed | 1 | Completed page-by-page review in the original PDF. |
| Open source conflicts | 3 | Unresolved contradictions that may affect the training path. |

Total recording duration: 02:20:46.560.

| Recording | Duration | Extracted Frames | Candidate Screenshots | OCR Processed | Visually Reviewed |
|---|---:|---:|---:|---:|---:|
| `10(1).mkv` | 00:16:06.700 | 28,999 | 495 | 495 | 7 |
| `11(1).mkv` | 00:04:58.166 | 8,942 | 216 | 216 | 4 |
| `12(1).mkv` | 00:04:05.633 | 7,366 | 190 | 190 | 3 |
| `13(1).mkv` | 00:04:02.033 | 7,259 | 220 | 220 | 3 |
| `14(1).mkv` | 00:05:56.700 | 10,699 | 309 | 309 | 8 |
| `2026-12-05 22-56-27(1).mkv` | 00:18:44.566 | 33,735 | 546 | 546 | 12 |
| `2026-12-05 23-21-46(1).mkv` | 00:15:42.966 | 28,287 | 429 | 429 | 50 |
| `2026-12-13 10-37-32.mkv` | 00:06:35.766 | 11,873 | 323 | 323 | 8 |
| `2026-12-13 10-58-02.mkv` | 00:00:00.166 | 3 | 2 | 2 | 3 |
| `2026-12-13 10-58-07.mkv` | 00:04:24.700 | 7,939 | 217 | 217 | 2 |
| `2026-12-13 15-22-32.mkv` | 00:08:26.966 | 15,209 | 368 | 368 | 4 |
| `Bss Tree.mkv` | 00:01:58.166 | 3,543 | 89 | 89 | 6 |
| `Day_3.mkv` | 00:06:02.433 | 10,870 | 246 | 246 | 13 |
| `Day_4.mkv` | 00:12:01.766 | 21,653 | 427 | 427 | 21 |
| `Day_5.mkv` | 00:18:53.500 | 34,004 | 657 | 657 | 60 |
| `Day_6.mkv` | 00:06:44.033 | 12,119 | 298 | 298 | 18 |
| `Day_9.mkv` | 00:06:02.300 | 10,867 | 253 | 253 | 11 |

<!-- source-audit:end -->
