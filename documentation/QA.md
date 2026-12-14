# QA Report

## 2.1.4-rc · GitHub Actions acceptance

The [branch acceptance runs](https://github.com/RaV-u/ftth-operations-training/actions/workflows/acceptance.yml?query=branch%3Adeep-source-audit-v2) contain the commit-specific results. The Windows jobs install and identify Microsoft Edge Stable, verify the build ZIP and its manifest, and exercise HTTP, cached offline, and direct-file contexts independently. The Chromium jobs exercise the same three modes.

Each browser job publishes JSON, HTML, logs and synthetic screenshots. The accepted ZIP artifact is generated when all configured jobs pass. These tests exercise the training simulator and exclude private source files and production accounts. Automated route traversal covers rendered internal links and the 25 training scenarios. Functional assertions target documented paths, representative dropdown states and synthetic forms. Original workflow evidence and untested option combinations remain recorded separately.

## 2.1.3-rc · 14 December 2026

| Surface | Result |
|---|---|
| Playwright using Chromium 158.0.8127.0 | Full `tests/qa.cjs` executed with 18 groups. Supplementary release checks exercised the six TTS keys, mismatched key/value, Ticket Title, Item Logs, status and log updates, Reset, reload and duplicate prevention. |
| Playwright using Chromium and `file://` | All 25 scenarios scored and saved after reload. Checked 28 page routes, 98 rendered internal links, 53 scenario tool links with Back, the fixed skip link and persistent local PDF, image and WebM binding. |
| Microsoft Edge native binary in the executor | Version 159.0.4402.55 installed and identified. Process launch failed before the test page because the executor denied the browser's required Unix socket. |
| Microsoft Edge on the user's computer, `file://` | Located the extracted RC3 tab. The browser integration denied inspection of the file protocol before any app assertions. |
| Microsoft Edge on the user's computer, HTTP localhost | The executor served the extracted ZIP content and returned HTTP 200 locally. The connected Edge was on the user's computer, where `127.0.0.1:8000` returned `ERR_CONNECTION_REFUSED`. No app assertions ran in Edge. |
| Publication | RC4 packaged for review. GitHub Pages remains on the last published release. |

The previous RC3 test script initially failed because it expected an HTTP-style fragment path in file mode. After correcting that, the suite exposed selector scope, timing and a renamed coverage label. Those harness corrections allowed the existing 18 groups to complete with RC3 application code. The additional traversal found the skip-link hash collision. RC4 fixes it and checks that keyboard activation preserves the current route.

## 2.1.2-rc · 14 December 2026

| Environment | Test | Outcome |
|---|---|---|
| Branch candidate, Node event harness | TTS search and details | All six recorded search modes resolve the named demo example. A mismatched search key returned no ticket. Ticket details showed the title, Add Log Entry and Item Logs. |
| Branch candidate, Node event harness | TTS updates | Changed TT-009 from Waiting for customer to Waiting for response. Reloaded the app with the same storage and verified the new status and log. |
| Branch candidate, Node data check | Saved workspaces | Opened a simulated older state. Added the demo customer and ticket once, retained the saved WCAP answer, and checked reload without duplicates. |
| Branch candidate, Node event harness | Regression | All 25 scenario replays passed, with persisted answers and final scores. Both source reports match the generated coverage. |
| Edge | Candidate rendering | Edge connected again. The browser could not reach the local server for the branch candidate. The published build has its separate Edge results below. |
| Offline ZIP | Archive and app tests | The release archive passed integrity and extraction. The extracted app passed Node data and event tests. Direct opening of the extracted index in Edge is still pending. |

## 2.1.1-rc · 13 December 2026

| Environment | Test | Outcome |
|---|---|---|
| Connected Microsoft Edge, published site | Customer Lookup with DSL-003, Customer 360, CST360 Port Actions, NST | Correct Customer 360 record, −25 dBm and No active IP |
| Connected Microsoft Edge, published site | BSS / SR Fixed Voice and FBB, TTS TT-001, OM ORD-001 | Filtered SR types, demo draft persisted after refresh, TTS and order details opened |
| Connected Microsoft Edge, published site | ASSIA, HDM, Billing | Diagnostic returned ONT degraded, HDM demo verification gate worked, PAY-004 details and payment action opened |
| Connected Microsoft Edge, published site | Physical and Logical Cases | Migration revealed effective-date control, Unknown triggered Check Outage, Wireless returned Wireless checks, Back restored the Physical page |
| Connected Microsoft Edge, published site | Training Mode and refresh | Deployment listed 13 scenarios. WCAP resumed at step 2 and completed with 2/2 |
| Connected Microsoft Edge | GitHub and Pages origins | Opened the candidate branch on GitHub and read it. Opened and interacted with the Pages app. Site access on these two origins worked |
| Connected Microsoft Edge | Source sessions | The existing Drive folder tab was visible. Direct SharePoint verification timed out. Reconnection reported no originating browser, leaving file content and site-access settings unverified |
| Branch candidate, Node event harness | 25 training scenarios | Submitted all questions through the app handlers. Reloaded every step from storage, confirmed scoring and completion, and verified all 25 saved states together |
| Branch candidate, Node event harness | Workflows and data | Passed base-route rendering, registry targets, CST360 search key modes, usage details, and scenarios for BSS, TTS, OM, HDM, billing, physical/logical, requests and IPTV |
| Offline archives | Decompression and local application checks | Previous and refreshed bundles passed extraction and integrity. Data and workflow tests passed from the extracted copies |
| Offline archives | Edge double-click launch of extracted `index.html` | Pending. No browser-side copy of the extracted release was available for a direct launch |

The browser results cover the published 13-scenario build and the interactions listed above. Browser coverage of the candidate, all control states, 25 scenarios in Edge, and offline rendering remains pending. The local browser suite also requires Chromium to be installed. Workbench test writes use only synthetic training data in browser storage.

Final promotion and live deployment verification remain pending.

## نتيجة التحقق

| الاختبار | النتيجة |
|---|---|
| GitHub Pages | الموقع المنشور فتح في Edge وظهرت صفحة Workbench والتنقل |
| Customer Lookup → Customer 360 | البحث بـDSL-003 فتح بروفايل العميل الصحيح |
| CST360 → Port Actions / NST | ظهر ‎−25 dBm، وAAA أعاد No active IP لنفس الخط |
| Wiki Guide | فلترة FTTH والبحث عن Concession فتحا صفحة مرجع للوجهة غير الموثقة |
| TTS | إنشاء تذكرة تجريبية وفتح تفاصيلها. تغيير الحالة إلى Closed ظهر في الجدول |
| BSS / SR | تغيير Line of Business إلى Fixed Voice غيّر تصنيف Type. نموذج Additional Information حفظ حالة Draft |
| OM Tool | تعيين ORD-001 إلى Completed حرّك أوردر FBB المرتبط إلى Network Activation |
| Training Mode | استكمل التمرين من الخطوة الثانية بعد إعادة التحميل. إجابتان صحيحتان وواحدة خاطئة أعطت 2/3 مع تفسير الخطأ |
| Source Library | فلتر Day 12 وفتح WCAP عرض توقيت 01:20 |
| قوالب التطبيق والبيانات | اختبار Node مرّ على 23 قالب صفحة و13 مجموعة تمرين وكل مراجع أسئلة التدريب. اختبر حفظ البيانات، عرض الاسم كنص، وإعادة الضبط |
| خصائص النشر | ملفات HTML وCSS وJS مستقلة وروابطها محلية. يحتوي إصدار HTTPS على Service Worker |

## حدود التحقق

اختبار Chromium الآلي في `tests/qa.cjs` لم يبدأ في بيئة التنفيذ. لم يتوفر ملف تشغيل Chromium هناك، وفشل تنزيله. شُغّلت المسارات الموضحة أعلاه يدويًا عبر Edge على GitHub Pages. انتهت مهلة إجراء اختبار الدفع وHDM عبر Edge قبل تسجيل نتيجة مؤكدة. لم تُختبر كل الاختيارات في كل موديول أو فتح PDF أصلي في وضع Offline أو إعادة فتح النسخة المستخرجة من ZIP داخل متصفح في هذه الجولة. اختبار Node يثبت توليد القوالب وسلوك البيانات ويُشغّل بـ`node tests/data.cjs`.

تغطية مراجعة المادة نفسها موضحة في Source Inventory وScreen-by-Screen Audit.

## 2.1.0-rc — Deep Source Audit

| Check | Result |
|---|---|
| JavaScript syntax and data integrity | Passed on the source files and 28 page templates |
| Scenario catalog | Passed with 25 scenario definitions. All question routes and reference keys resolve |
| Source Coverage and Screen Registry | Passed registry routing, filtering and playback metadata consistency tests |
| Prior workflows | Customer Lookup, CST360/NST query, BSS/SR, TTS, OM, HDM including mock WLAN queries, billing, subscription, physical, logical, requests and IPTV key routes passed event-driven checks |
| New workflows | ADF 99 changes with Code Type. ONT match and mismatch, TTS prefill, Outage existing/individual/global, duplicate IR guard and linked order isolation passed |
| Persistence | New application instance resumed the in-progress case from storage and verified its score and restart. IR data persisted and existing storage missing the IR field remains compatible |
| Style parity | `assets/workbench.css` is byte-identical to the published baseline |
| Browser QA | Pending for this release. Edge disconnected during original-PDF checks. Current public baseline has its own Edge smoke-test evidence in the V2 section above |
| QA limits | The headless browsers were unavailable to local Playwright. Native rendering, every control in every state, PDF files in Edge and browser caching are not covered by the event harness |

Reproduce with `node tests/data.cjs` and `node tests/workflows.cjs`. The broader browser suite is `node tests/qa.cjs` and requires a browser installation.


Edge acceptance covers opening the refreshed app and the Offline ZIP, navigating all visible groups, comparing linked records for separate demo customers, switching ADF tables, creating a mock IR record, completing and resuming training across reload, and verifying that the correct GitHub Pages release is served after promotion.
