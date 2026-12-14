# Source Inventory

- `data/sources.js` يربط مواضع المراجعة بالمحاكي. `Source Library` تعرض كل حالة وتوفر البحث حسب اليوم أو الموضوع.
- مجلد تسجيلات SharePoint ضم 30 ملفًا عبر Days 01–15. فتحنا الفهرس واستطعنا فتح مشغّل Day 15. هذا العدد يشمل النسخ المتكررة وتسجيلات متعددة في نفس اليوم.
- Google Drive عرض نسخًا من تسجيلات الدورة. لم تُراجع جلسات الاجتماعات الطويلة كاملة.
- النسختان المرفوعتان من V1 متطابقتان. فُحص كود V1 وملاحظاته والجرد، واحتُفظ بالأرشيف الأصلي دون تعديل. جرد V1 التاريخي يضم 154 مدخلًا ويشمل مواد لم تظهر كاملة في التسجيلات.
- من تسجيلات الشاشة المرفقة تم تحديد تغيرات الإطار وتجهيز لقطات وقراءة مواضع مرجعية مرتبطة بالمحاكي. نتائج الفحص لا تعني مراجعة كل كلمة وكل انتقال يدويًا.
- يستخدم V2 توصيفات ومعرّفات المصادر فقط. يمكن فتح ملفات PDF والصور والتسجيلات التي يختارها المستخدم محليًا في Source Library.

## إصدارات القياس

شمل القياس الأولي V2.0 قراءات بمعدل إطارين في الثانية. نتج عنه 2,726 تغييرًا مرشحًا و3,216 لقطة مفهرسة و168 OCR. هذه أرقام القياس التاريخي. أعيد المسح لاحقًا لكل الإطارات الأصلية، والجدول أدناه يخص القياس الحالي نفسه المستخدم في تقرير Deep Source Audit ولوحة التغطية.

تُحسب مراجعة PDF في العارض الأصلي منفصلة عن مشاهدة الصفحة في تسجيل شاشة. الجرد التاريخي يحوي 154 PDF. يظل إجمالي 442 صفحة حدًا أدنى للملفات التي احتوى الجرد على أعداد صفحاتها، مع غياب عدد الصفحات عن 131 ملفًا.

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
