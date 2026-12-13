# FTTH Workbench V2 — Deep Source Audit

## Status

This audit continues the same Workbench repository from `bb8923407c88bc717db3514015b4970a624019cd`. It records evidence examined so far and separates those results from the work that requires the original files or a connected browser.

## Coverage method

1. Decoded every frame emitted by the video track of each of the 17 attached recordings, without periodic frame sampling for the detection pass. Matched frame numbers to the real presentation timestamps reported by FFmpeg and reconciled their counts per recording.
2. Measured image differences between consecutive frames and against the last saved state. Extracted timestamped candidates after visible changes or prolonged screen activity. Included the first and last frames and periodic anchors in otherwise unchanged stretches.
3. Extracted high-resolution images for OCR. Kept OCR as a lead for locating pages and labels. Verified selected slides visually against their viewer page numbers and the V1 evidence. The offline evidence timeline has a separate OCR state per candidate.
4. Opened the official Universal-FTTH site in Edge and checked the live folders named Day 01 to Day 15. The Day 05 folder listed 12 PDF files. Opened `09-CST360.pdf`, verified the 40-page counter and visually inspected page 1. The viewer offered **Ask to download this file**. Original PDF bytes were unavailable. Read-only text retrieval through the connector also failed for CST360, BSS Tool and FBB New Account.
5. Used the retained G-710 and Drive inventory from the baseline to track the meetings. The historical SharePoint list contains 30 meeting file entries, including repeated versions. The Day 15 player opened in the baseline. Full meeting playback, identity of duplicate copies, and the current complete Drive inventory remain unverified.

The capture detector can miss a very short or small overlay, and can flag scrolling, cursor movement and animation. An extracted image with OCR is a candidate, even when a label looks readable. Original PDF page counts and human-reviewed pages are counted separately. No raw source screens or extracted text were added to the public repository.

## Rechecked evidence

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
| Universal-FTTH live viewer | — | `09-CST360.pdf` p. 1/40 | Title slide verified in the original view-only PDF | Tracked independently of the Day 05 PDF recording |

## Screen and control register

- The register covers core Workbench routes for the 15 requested systems, including NST, ADF and IPTV under their relevant entries.
- Each registered control can carry a label, type, condition, choices, simulator destination and source. Original destinations require evidence of the resulting panel. The registry reports unverified targets explicitly.
- **Mapped Workbench controls** counts actions whose destinations are navigable in the simulator. **Original transitions confirmed** deduplicates original navigation evidence by source, control and destination.
- The offline registry includes the source pagination and video timestamp where known. The candidate timeline includes milliseconds and the decoded frame number.

## Remaining release conditions

The Node data checks and application event tests passed. The browser connection closed during Edge testing and recovery returned no connected originating browser. The separate browser fallback reached Microsoft sign-in for SharePoint. The updated site is a release candidate pending Edge acceptance. Current deployment is the verified baseline.
