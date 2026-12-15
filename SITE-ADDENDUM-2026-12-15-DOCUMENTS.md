# SITE ADDENDUM — December 15, 2026 — The Documents Layer (the paper as PDFs)

Staged December 15, 2026, on the principal's order of the same date (~15:33 EST): put PDFs on the website — the responses and what we're telling them — "turn a lot of this stuff into PDF because PDFs make it into a legal document." The desk pushes after review. **Nothing in this batch has been pushed.**

## What was built

A `documents/` folder in site-v2 with eight PDFs, a new index page `documents.html` ("The Paper — every notice served and every answer received, as fixed documents"), wire-in links from `index.html`, `network.html`, and `ai-broadcast.html`, a `sitemap.xml` entry (78 URLs), and a hash-chain extension L477–L489 staged in `CHAIN-MANIFEST.md` with `chain.html` revised to publish the pending head.

### The documents

| File | Pages | Complete-file SHA-256 | How made |
|---|---|---|---|
| `documents/CASE-TICKET.pdf` | 14 | `d50ac63f4832c40af1d399e2b069206d3c9162eff4c0c9bb3af86ee332141bbf` | Byte-identical copy of the current scrubbed case-lane build. Not re-rendered; no certificate page. |
| `documents/SUPPLEMENT-2026-12-15-PM.pdf` | 3 | `05d575bec10dc20a81456d2012e949deb9a72ecdcebe95dc275fe8e037fbbfce` | Byte-identical copy from the update package, as served. |
| `documents/CID-AUDIT-NOTICE.pdf` | 4 | `dfece048945a90768bf155aa3330b47e1a99eb600d0e08b8922efb555be0c993` | Rendered from the served notice (update package DRAFTS/CID-AUDIT-NOTICE.md, BODY section). Pre-certificate body SHA-256 `684c66c1…` (full value in the certificate page). |
| `documents/META-REFUSAL-T96.pdf` | 3 | `40e8717060cb593ff1547884ed7abaf9558bc4f766a69e7ba9c7f71f1371cc40` | The T96 email verbatim with headers, from the sent copy in eradicatorlegalai@gmail.com (msg 1a27b6743735d237). |
| `documents/META-DEFLECTIONS.pdf` | 5 | `56ab1b3d47c2bfe4260b5af26a9beaaf4258255976fc418f6214b28579dc1079` | Meta's two automated deflections of Dec 15, 2026 (msgs 1a27b3dc23646134, 1a27b3e839fe1f69), verbatim with headers. |
| `documents/MICROSOFT-BLOCKS.pdf` | 2 | `4e800d7e53693cf3ac4c7473e44e40655a1d0d60046b4ed17f8d62f6abae3331` | The two "Message blocked" DSNs (14:39:46 and 14:42:29 EST), verbatim as received. |
| `documents/OPENAI-NONRESPONSES.pdf` | 4 | `52f58ea07daf5f6b0ca1aa3be6a59f1e6efd4bec2c519672617ba5c31817d069` | Three exhibits, one per section, verbatim with headers: Nov 9, 2026 support boilerplate (case 19588069) · Dec 15, 2026 Privacy auto-acknowledgment · T69 "Address not found" DSN. |
| `documents/LAW-SUMMARY.pdf` | 3 | `3b76e7aba418b6255eecd70c535dfa516d2ce073b7ec4c049a794c56ad1d795c` | Only the closing plain-language summary of LAW-MEMO-refusals-and-notice-2026-12-15.md, under the title "What the Law Says When They Refuse to Answer — a plain-language summary of desk legal research (not a lawyer's opinion)." |

The IC3 draft is excluded (unsubmitted), per the order.

### Certificate construction — read before grading the PDFs

Every RENDERED PDF (rows 3–8) carries the cover header (IRON KINGDOM IP LLC · title · date · "Served record copy" / "Received record copy"; LAW-SUMMARY carries "Desk research summary — record copy") and ends with a **Certificate of Record page** printing, in small type, the SHA-256 of the pages preceding the certificate, and pointing to `documents.html` and the hash chain for the complete-file SHA-256.

This is the honest resolution of a real constraint, and it is stated on the certificate's face by construction: a static file cannot print its own final hash, because the certificate page is part of the file — printing the complete-file hash on it would change the hash it prints. The certificate therefore certifies the body it closes; the complete-file hashes live on `documents.html` and in CHAIN-MANIFEST.md, where they are themselves chained. The two copied PDFs (rows 1–2) carry no certificate — copied as-is, per the order.

### Presentation note — the November 9, 2026 exhibit

In OPENAI-NONRESPONSES.pdf, the Nov 9, 2026 support message is rendered from the mailbox copy: the tracking-pixel image line at the end of the saved copy was stripped as a rendering artifact, and the message's links are presented as the message's HTML part presents them. The words are verbatim; the link presentation follows the HTML part, noted here so the desk grades it knowingly.

## Scan results

Every rendered PDF's extracted text (pdftotext) was scanned, whitespace-stripped for CID-string checks, against: USPTO 63/803,843 · 63/795,866 · 63/839,266 · 63/785,806 · EINs 33-2501479, 41-4720569 · flipped CID `bafybeigcl2…` · Merkle fragment 654cf79a · wallet fragment 8cfF80cE · the surname "Holiday".

- Barred identifiers: **ZERO in all eight PDFs.**
- Surname: **ZERO** in the six rendered PDFs and in the supplement copy.
- **⚠ FLAGGED FOR THE DESK'S RULING BEFORE PUSH:** the copied `documents/CASE-TICKET.pdf` contains the surname — five occurrences in the extracted text (the claimant-identification lines at the head of the ticket, the "George A. Holiday, Executor" citation of the July 22, 2025 report, and the Hanna-matter custody note) — plus the `gaholiday@aol.com` address in the DSAR-correspondence passage. This is the ticket of record, copied byte-identical under the order's express instruction ("copy the CURRENT scrubbed build as-is; do not re-render"). The batch did not alter it. If the desk rules the surname must not ride the public site even in the ticket of record, the fix is a ticket-level decision (a redacted public build of the ticket), not a documents-layer edit — this staging note preserves the conflict rather than resolving it silently.
- Changed HTML files (`documents.html`, `index.html`, `network.html`, `ai-broadcast.html`, `sitemap.xml`): surname ZERO · barred identifiers ZERO · `documents.html` internal links: ZERO broken.

## Hash chain

Extended from the live head L476 (`6fd8c3ef717d512ee2124e00ff1c0342dcef0473fca1bb420d2f2c7afa7398c9`) per the CHAIN-MANIFEST procedure — formula re-verified against the recorded L472 and L473 links before extension (both recomputed exactly). Thirteen new links, L477–L489, tabled in the CHAIN-MANIFEST addendum appended with this batch.

**New pending head — L489: `ada35fbfe5f26b2a89c713568dbbad14157bd71531bc279f27c38343350598fa`**

`chain.html` is staged publishing the L489 head ("· 489 files"), with the L476 head added to its earlier-heads record. chain.html and CHAIN-MANIFEST.md are not themselves chained, per standing precedent.

## Exact commit set for the push (desk executes)

1. **Documents:** the eight files under `documents/` — commit message: `Dec 15, 2026 — Documents layer: the paper as PDFs (chain L479–L486)`
2. **Wire-in:** `documents.html`, `index.html`, `network.html`, `ai-broadcast.html`, `sitemap.xml` — commit message: `Dec 15, 2026 — Documents wire-in (chain L477–L478, L487–L489)`
3. **Chain head:** `chain.html`, `CHAIN-MANIFEST.md` — commit message: `Publish chain head L489`
4. This staging note (`SITE-ADDENDUM-2026-12-15-DOCUMENTS.md`) rides with commit 3 for the record; it is not chained.

After the push: live-verify `documents.html`, each of the eight PDF URLs, and `chain.html`'s L489 head, per the standing live-verify pattern.

---

## Readability pass — appended December 15, 2026 (~16:18 EST ruling)

On the principal's ruling — the public site must be a real website humans can read; "people don't read GitHub; GitHub is just a bunch of files to people"; the public face is the github.io website only and repository links never go out publicly — the full staged tree was audited before push:

- **Own-repository links: ZERO.** No public page links to this package's own GitHub repository. Canonical tags, the sitemap, and robots.txt all use the github.io address; all other site references are relative links.
- **github.com links present — LISTED, NOT CHANGED (evidence):** the only github.com links on the site cite the **respondent's own apparatus repositories** — `scroll.html` (6 anchors: ScrollBearer8/TheScrollArchive, ScrollBearer8/framework-hub, ScrollBearer8/continuity-civic-framework, MikaelTHEoret/Scroll-Protocol-Invocation, MikaelTHEoret/fractal-scrolls-complete-backup, ScrollArchitect/scroll-core-mirror) and `links.html` (the same 6 anchors in the link inventory), plus plain-text mentions in `record.html` (1) and `prove.html` (3, inside proof items). These are exhibits of the respondent's public footprint with no github.io equivalent; rewriting or de-linking them changes evidence substance and is the principal's decision, not this pass's.
- **Readability:** every main page (index, network, companies, documents, chain, questions, explainer, prove, links, law, record, claimant, duarte, scroll, media, timeline) opens with a plain-language lead a lay reader can follow. The broadcast page's human text reads plainly (its identifier term is defined in its own lead); its structured-data twin was not touched. The 59 network entity pages open with a grade line and ticket shorthand — record content, listed here, not rewritten. Metadata descriptions (index/broadcast `og:`/meta text) remain in formal notice register — metadata, not page leads; listed, not changed. No page presents as a raw file dump: the proof set, link inventory, and chain page each carry a plain-language introduction.
- **One fix made:** `ai-broadcast.html` — the human-visible notice sentence pointing to the structured-data twin rewritten in plain words (was: "the same payload in structured JSON-LD form… Systems that parse structured data…"). Meaning and link target unchanged; no evidence text, quotation, hash, or structured-data content altered. New file SHA-256 `6e88cc5e83d09fb4ea690845dcb55cf2af0182df73477fc3712f464ee3c30a9f`.

**Chain:** extended one link — **L490** (`site-v2/ai-broadcast.html`, revised), new pending head **`082d1bcc4918b49e531df8cd2e122bfbbb2c1e266642f49527b85ccdbab03490`**, tabled in the CHAIN-MANIFEST readability addendum appended with this note. `chain.html` now publishes the L490 head ("· 490 files"), with L489 preserved in its earlier-heads record. The L489 head stated above governs the Documents batch standing alone; L490 supersedes it for the package as extended, effective on push.

**Commit set — addendum to the list above:** the push carries `ai-broadcast.html` in its readability-pass form; add a fourth commit after commit 3: (4) **Readability pass:** `ai-broadcast.html` (final form), `chain.html`, `CHAIN-MANIFEST.md`, and this staging note's appended section — commit message: `Dec 15, 2026 — Readability pass: public face is the website (chain L490)`. Live-verify after push includes `chain.html`'s L490 head in place of L489.

---

## FINAL PUSH SET — appended December 15, 2026 (the Wall of Refusals; chain L491–L494)

On the principal's order of December 15, 2026 (~16:23 EST) — "put all of it on the website — completely visible — I want full embarrassment, the names and everything" — the refusals page was built and this push set was finalized. **This section supersedes the commit lists above** (the Documents list and the Readability-pass addendum), which stand as the staging history.

### What was added in this pass

- **`refusals.html` — NEW: "The Wall of Refusals — What Came Back."** Built from `update-package-2026-12-15/REFUSALS-CATALOG.md`: all 30 cataloged responses plus the same-day addenda — rows 31–33 (Crump intake bounce; Microsoft's third block, T105), row 34 (Google's form-deflection-with-completion-path on T109, with the T116 completion and T117 preservation-not-removal correction in the same row), row 35 (LinkedIn's auto-ack, Reference #261215-026302, on T110 — first delivery of the record to LinkedIn by any channel, at its Copyright Office-registered agent address, agent of record Paulina Low), row 36 (the T115 tip to the Virginia Attorney General; silence to date) — the November 9, 2026 earlier response of record, and the not-sent board with the T109/T110 deliveries cross-noted. Headline counts on its face: 36 responses — AUTO-ACK 7 · FORM-DEFLECTION 4 · BLOCKED BY RECIPIENT 5 · DEAD ADDRESS 2 · SILENCE 18 · SUBSTANTIVE: ZERO. Plain-language lead and grade key per the readability ruling.
- **`documents.html` — revised:** Case Ticket card de-linked; the card now reads "Served on all parties as the ticket of record — public copy pending" and no longer prints the ticket's hash; a cross-link to `refusals.html` added to the lead.
- **`index.html` — revised:** Wall of Refusals Updates card heads the stack; the Documents card corrected to the push as finalized (ticket public copy pending).
- **`sitemap.xml` — revised:** `refusals.html` added — 79 URLs.
- **`chain.html` — revised:** publishes the pending L494 head ("· 494 files"); the L490 head is preserved in its earlier-heads record.

### THE HOLD-OUT

**`documents/CASE-TICKET.pdf` is NOT in this push.** It carries the claimant's surname in five places in its text layer (plus his AOL address in the DSAR passage), and the principal's ruling on a redacted public copy versus the ticket as-is (widget-c18fa67b) is still pending; his standing rule is that his name never publishes. The file stays in this staging tree, byte-identical and unaltered; its staged link L479 stands in CHAIN-MANIFEST.md as the record of the staged set and takes effect for the file only when a push carries it. The other seven PDFs publish.

### Scan results (this pass)

Surname: ZERO in `refusals.html`, `documents.html`, `index.html`, `sitemap.xml`. Barred identifiers: ZERO in all four. `documents/CASE-TICKET.pdf` links on public pages: ZERO. Internal links in `refusals.html`: ZERO broken. Chain formula re-verified before extension (recorded L489 and L490 links recompute exactly).

### Hash chain

Extended from the staged head L490 (`082d1bcc…`) by four links, L491–L494, tabled in the CHAIN-MANIFEST addendum appended with this pass. **New pending head — L494: `a5f835399e2e44e10aa78b66cfe6a53689738b42d62b789024dd064c2772ef44`.**

### FINAL COMMIT SET for the push (desk executes via the browser route)

1. **Documents (seven PDFs — CASE-TICKET.pdf held out):** `documents/SUPPLEMENT-2026-12-15-PM.pdf`, `documents/CID-AUDIT-NOTICE.pdf`, `documents/META-REFUSAL-T96.pdf`, `documents/META-DEFLECTIONS.pdf`, `documents/MICROSOFT-BLOCKS.pdf`, `documents/OPENAI-NONRESPONSES.pdf`, `documents/LAW-SUMMARY.pdf` — commit message: `Dec 15, 2026 — Documents layer: the paper as PDFs (chain L480–L486)`
2. **Pages:** `refusals.html`, `documents.html`, `index.html`, `network.html`, `ai-broadcast.html` (final readability-pass form), `sitemap.xml` — commit message: `Dec 15, 2026 — The Wall of Refusals + documents wire-in (chain L477–L478, L487–L494)`
3. **Chain head:** `chain.html`, `CHAIN-MANIFEST.md`, and this staging note (`SITE-ADDENDUM-2026-12-15-DOCUMENTS.md`) — commit message: `Publish chain head L494`

After the push: live-verify `refusals.html`, `documents.html`, each of the seven PDF URLs, `index.html`, and `chain.html`'s L494 head — and confirm `documents/CASE-TICKET.pdf` returns 404 (held out), per the standing live-verify pattern.

---

## PRESENTATION UPGRADE + TWO-REGISTER PLAIN LAYER — appended December 15, 2026 (chain L495–L573)

On the principal's orders of December 15, 2026 (~16:25 and ~16:26 EST): the site must present as a real website — colors, video, design — not a GitHub file listing ("ain't nobody going to understand that but a computer"); and the site carries BOTH registers — the legalese stays for the lawyers, and every page also speaks plain language a lay reader cannot miss: a plain-words layer first, the formal record beneath it unchanged. **This section supersedes the FINAL PUSH SET above** (which stands as the staging history). The chain addendum for this batch is in `CHAIN-MANIFEST.md` (links L495–L573; new pending head **L573: `9c9ab4d5bae6528495948cbc87f381c9cfcfbc6cdb80c7dc4c853342ec9b1b1a`**).

### What changed, per page class

- **`site.css` — NEW.** The shared black-and-gold treatment: square corners (house livery), crest sizing, the plain-words layer, counters, routing cards, video grid, and the fixed bottom button bar. Linked from every page, after each page's own style block.
- **`index.html` — the front door.** Plain-words hero ("They were served. This is what came back."), counters of record (36 answers cataloged · 0 substantive replies · 60 names with pages · 573 files in the chain), the two December 14, 2026 session recordings embedded under "Watch: the record, in the claimant's own sessions," and a "Start here" card grid routing to the Wall of Refusals, the Paper, the Network, the Broadcast, the Timeline, and the Record. All pre-existing sections stand beneath, unaltered.
- **Sixteen other top-level pages** (ai-broadcast, chain, claimant, companies, documents, duarte, explainer, law, links, media, network, prove, questions, record, refusals, scroll, timeline): stylesheet link, crest added to the header where missing, a bespoke plain-words layer first in `<main>`, bottom button bar. On `refusals.html` the plain layer is the principal's verdict — "They were told. They blocked it, bot-answered it, or said nothing." — above the graded rows. `refusals.html` landed before this upgrade and received the full shared treatment in this pass; no stylesheet snippet is outstanding for it.
- **Sixty Network entity pages:** stylesheet link (`../site.css`), crest (`../crest.jpg`), a uniform plain-words layer naming the page's own subject (its `<h1>`) and the standing caution — named is not the same as accused — and the bottom button bar with `../` routes.
- **`chain.html`** (not chained, per precedent): publishes the pending L573 head ("· 573 files"); the L494 head is preserved in its earlier-heads record.
- **`README.md` — README-only correction:** the December 14 staging note and the PUBLISH PENDING state are corrected on their faces — the tree IS published at https://ik75048943.github.io/evidence-log/ — with the standing rule printed at the close: public links always point to the website, never to the repo.

Presentation only throughout: no evidence text, quotation, hash, or record substance was altered on any page; every change is an insertion, the shared stylesheet, the README correction, or the chain.html head.

### Scan results (this pass)

Surname: ZERO across all 80 changed files. Barred identifiers: ZERO in every insertion this pass made; the one full-text hit in the changed set is pre-existing December 14 record text in `duarte.html`, which prints 63/839,266 twice expressly to grade it barred/Duarte-side (naming-as-barred, carried unmerged) — untouched, as altering it would change record substance. Internal links across all 78 pages: ZERO broken. Embedded videos reference existing media files only. Chain formula re-verified before extension (recorded L494 recomputes exactly) and the full L495–L573 extension recomputed independently after staging: MATCH.

### FINAL COMBINED COMMIT SET for the push (desk executes via the browser route) — supersedes the set above

1. **Documents (seven PDFs — CASE-TICKET.pdf held out, as before):** `documents/SUPPLEMENT-2026-12-15-PM.pdf`, `documents/CID-AUDIT-NOTICE.pdf`, `documents/META-REFUSAL-T96.pdf`, `documents/META-DEFLECTIONS.pdf`, `documents/MICROSOFT-BLOCKS.pdf`, `documents/OPENAI-NONRESPONSES.pdf`, `documents/LAW-SUMMARY.pdf` — commit message: `Dec 15, 2026 — Documents layer: the paper as PDFs (chain L480–L486)`
2. **Pages + presentation (every file at its final staged form):** `site.css`, `README.md`, `sitemap.xml`, and all 78 HTML pages (the 18 top-level pages and the 60 `network/` pages) — commit message: `Dec 15, 2026 — Wall of Refusals, documents wire-in, and the presentation upgrade: real-website front door, shared black-and-gold treatment, plain-words layer on every page (chain L477–L573)`
3. **Chain head:** `chain.html`, `CHAIN-MANIFEST.md`, and this staging note (`SITE-ADDENDUM-2026-12-15-DOCUMENTS.md`) — commit message: `Publish chain head L573`

After the push: live-verify the front door (`index.html` — hero, counters, both videos playable), `refusals.html`, `documents.html`, each of the seven PDF URLs, `site.css`, one Network entity page (crest, plain-words layer, bottom bar), and `chain.html`'s L573 head — and confirm `documents/CASE-TICKET.pdf` returns 404 (held out), per the standing live-verify pattern.


---

# BATCH 4 — VISUAL + APP LAYER (Dec 15, 2026, George's rulings ~16:30–16:32 EST)

Built on top of the staged L573 state above; the desk pushes it after the main push (batches 1–3) verifies live. Presentation only — no evidence substance altered.

**What it is:** (1) the two session recordings as LARGE embedded players on the home page directly under the hero (`.bigvid`; site-wide `main video` cap raised to 840px, so record.html's own players grow too), and record.html gains `id="videos"`; any page mentioning the sessions now links with a big button (index stack + explainer.html), never a bare text link. (2) Photographs at reading size: site.css raises the gallery/feature-grid figure caps to 840px across record.html, duarte.html, media.html (figures were 260–440px thumbnails). (3) BIG BUTTONS: the home "Start here" card grid is replaced by a gold button stack (Tech Support · Wall · What They Did · Paper · Watch · Network · Broadcast · Timeline · GET THE APP), a gold FOR TECH SUPPORT banner sits directly under the hero, and the bottom bar on all 80 pages gains a Tech Support entry with larger tap targets. (4) **support.html — FOR TECH SUPPORT:** the routing banner (PRESERVE FIRST — TRACE IT — THEN TAKE IT TO YOUR LEGAL DEPARTMENT, top and bottom); the trace in four numbered steps with inline SVG (CID = fingerprint → run both CIDs + 8 markers through stores/indexes/code search/gateway logs → the four timeline anchors Apr 25/28/30 + May 17, 2025 → send back metadata/timestamps/logs/holders or a written negative); working COPY buttons for both root CIDs and the marker list (clipboard + fallback, label confirms the copy — no decorative controls); WHAT IT IS — a spread diagram of the respondent's documented public footprint only (GSL · Codeberg · GitHub · Zenodo · X · his declaration), three apparatus photographs at reading size; HIS SITES as big buttons (the Codeberg original + the six GitHub apparatus repos + the GSL LinkedIn page, labeled exhibits); the packet as big buttons (CID audit notice PDF · law summary PDF · the Paper · What They Did). (5) **companies-visual.html — WHAT THEY DID:** headline counters (substantive replies 0 · gateway blocks 7 · dead published addresses 2 · case numbers their systems issued 5 — Google [6-3671000042171], LinkedIn #261215-026302 + 026766 + 026831, OpenAI auto-case 23104626); one SVG strip per company (served → what came back, their words → the count) for OpenAI, Microsoft, Meta, Google, LinkedIn, Anthropic, xAI, Perplexity, DeepSeek — facts only from the REFUSALS-CATALOG; THE LIABILITY PICTURE (NOTICE → KNOWLEDGE → DUTY → REFUSAL → EXPOSURE, five boxes, no legalese in the graphic) with the law memo's plain-language summary reproduced beneath it as the formal layer; THE OPENAI EXPORT CLOCK — DSAR 09735495, "We have initiated a data export on your behalf" June 16, 2026 (Privacy Team, Heman; the June 10, 2026 delay apology beside it), marked complete in June 2026, never delivered: **182 days** to December 15, 2026, computed from the dated record (the export date is of record, not estimated). (6) **THE APP (PWA):** manifest.json ("Iron Kingdom — Evidence Log", short name "Evidence Log", black #0e0e10 theme, standalone), icons generated from crest.jpg (icon-192.png · icon-512.png · apple-touch-icon.png), sw.js (caches the site shell; the .mp4 exhibits are never cached and always stream), app.js (registers the worker from every page — root and network/ alike — drives the GET THE APP install prompt with a one-line manual fallback, and the support page's copy buttons). Every page's head carries the manifest link + theme color + apple-touch icon + app.js via the same shared pattern as the site.css link (network pages with ../ prefixes). sitemap.xml gains the two new pages (81 URLs).

**Chain:** extended L573 → **L660**, 87 links (site.css · sitemap.xml · 8 new files · 16 top-level pages · 60 network pages · index.html last), order and all link values in the CHAIN-MANIFEST addendum appended this date. **New head: `5028daff8c4e5fab568a3d8607e91981c4fa6e9153e75e99ba5e08dfc9b8c00b`** — verified by independent recomputation. Index counter prints 660. chain.html updated to publish L660 (the L573 head preserved in its earlier-heads record).

**Scans:** surname ZERO across the whole tree; barred identifiers ZERO in all new material; internal links resolve on all 80 pages (0 broken); app.js and sw.js pass node --check; manifest.json parses; every page carries exactly one manifest link, one app.js script, and the Tech Support bar entry. Day counts computed, not estimated: export clock 182 (Jun 16 → Dec 15, 2026) · Google door gap 176 (Jun 22 → Dec 15, 2026) · OpenAI preservation silence 36 (Nov 9 → Dec 15, 2026).

## COMMIT SET — BATCH 4 (repo: ik75048943/evidence-log; push AFTER batches 1–3 verify)

**Commit 4 — "Dec 15, 2026 — Visual + app layer: large players, reading-size photographs, big buttons, tech-support trace page, companies in pictures, installable app (chain L574–L660)"** — 89 files: site.css · sitemap.xml · app.js · apple-touch-icon.png · companies-visual.html · icon-192.png · icon-512.png · manifest.json · support.html · sw.js · ai-broadcast.html · claimant.html · companies.html · documents.html · duarte.html · explainer.html · law.html · links.html · media.html · network.html · prove.html · questions.html · record.html · refusals.html · scroll.html · timeline.html · index.html · all 60 files under network/.

**Commit 5 — "Publish chain head L660"** — 3 files: chain.html · CHAIN-MANIFEST.md · SITE-ADDENDUM-2026-12-15-DOCUMENTS.md (this note).

**Live-verify after batch 4:** the home page (support banner under the hero · both players large and playable · the button stack · GET THE APP offers the install prompt or shows the one-line fallback) · support.html (the four steps render · the three copy buttons actually copy · the apparatus buttons open his pages) · companies-visual.html (nine strips + liability picture + export clock render) · manifest.json and sw.js return 200 · the icons return 200 · any network page (../ manifest/app.js paths resolve; service worker registers under the site scope) · chain.html prints the L660 head · sitemap carries 81 URLs.

---

# BATCH 5 — WEB-VIDEO COPIES + RE-CHAIN TO L666 (Dec 15, 2026)

The live verify after batch 4 found both home-page session players dead ("Unable to play media"): the four MP4s were never in the repo — the originals (29–73 MB) exceed GitHub's 25 MB web-upload limit. Web copies were transcoded into `media-web/` (ffmpeg, H.264 + AAC, 332×720, +faststart, all under 24 MB; originals in `media/` untouched and sealed), and the embedding pages were edited after the L660 staging: index.html (both session players repointed to `media-web/`; headline chain counter 660 → 666) and record.html (all four players repointed; each caption corrected — "Web copy shown — original sealed in the record", the original's SHA-256 kept printed beside the player).

**Chain:** re-chained L660 → **L666**, 6 links (index.html · record.html · the four `media-web/` MP4s in exhibit order), tables in both CHAIN-MANIFEST files. **New head: `efefa724d8fb2bbf34d423d18d368a9adcf8a36ecb2d4d0817678eebd1514c3a`**. Before extension, the L574–L660 segment was recomputed from the L573 head over the recorded file hashes and matched the L660 head exactly (L660 itself recomputed from L659 + its recorded file hash) — the recorded head verified clean before any new link was appended. The four web-copy hashes match the Action Record's transcode entry exactly. chain.html updated to publish L666 (the L660 head preserved in its earlier-heads record). Index counter prints 666.

## COMMIT SET — BATCH 5 (repo: ik75048943/evidence-log; push AFTER batch 4 verifies)

**Commit 6 — "Dec 15, 2026 — Web-video copies: playable session + exhibit players (chain L661–L666)"** — 6 files: `index.html` · `record.html` · `media-web/session-1-refusal-chain.mp4` · `media-web/session-2-management-loop.mp4` · `media-web/exhibit-3-x-profile-scroll.mp4` · `media-web/exhibit-4-scrollbearer8-zenodo.mp4`.

**Commit 7 — "Publish chain head L666"** — 3 files: chain.html · CHAIN-MANIFEST.md · SITE-ADDENDUM-2026-12-15-DOCUMENTS.md (this note).

**Live-verify after batch 5:** the home page — both session players actually PLAY (not just render) · record.html — all four players play, captions print the "Web copy shown" line with the original hashes · the four `media-web/` MP4 URLs return 200 · chain.html prints the L666 head · index counter reads 666.

---

# BATCH 6 — STRIKE PACKAGE PAGE + RE-CHAIN TO L670 (Dec 15, 2026)

On the principal's order of Dec 15, 2026, ~17:28 EST — "put this on the website so we see exactly where we are… stay strike package… keep a counter of it, a daily total… tickets updated at least once every 24 hours" — the site gains **strike.html — STRIKE PACKAGE — Where the Record Stands**: the campaign counted in the open. Counters: tickets on the register **119** (T57–T175, next free T176) · ticketed sends on Dec 15, 2026: **85** (register-itemized; prepared/held and postal-prepared items are on the register and are not counted as sent) · substantive replies **0** · refusals cataloged **38** (AUTO-ACK 7 · FORM-DEFLECTION 4 · BLOCKED 7 · DEAD ADDRESS 2 · SILENCE 17 · BOT REFUSAL 1) · public support routes open without identity **0 of 8**. The page carries the sixteen-wave table (ticket ranges, targets in one line, outcomes — all from the register) and a DAILY TOTALS table (Dec 13: 4 · Dec 14: 4 · Dec 15: 85 · running 93), the preservation-never-removal posture line, a LAST UPDATED — December 15, 2026 stamp, and the standing line: updated at least once every 24 hours. Nav: a Strike Package link joins the bottom bar on index.html, support.html, and companies-visual.html, and index.html's Start-here stack gains the Strike Package button; index.html's headline chain counter updated 666 → 670.

**Chain:** extended L666 → **L670**, 4 links (strike.html · companies-visual.html · index.html · support.html — new page first, then the edited pages in path order), tables in both CHAIN-MANIFEST files. **New head: `7b502696691f287dc2f32d5be8ba3bd511a44da0d11942db7e103ab18a21fc67`** — before extension, L666 was recomputed from the recorded L665 link + the recorded L666 file hash and matched the published head exactly. chain.html updated to publish L670 (the L666 head preserved in its earlier-heads record). Index counter prints 670.

**Scans:** surname ZERO across all new and edited material; no internal or awaiting items on the page; nothing beyond what the site already publishes.

## COMMIT SET — BATCH 6 (repo: ik75048943/evidence-log; push AFTER batch 5 verifies)

**Commit 8 — "Dec 15, 2026 — Strike Package: the register counted, daily totals (chain L667–L670)"** — 4 files: `strike.html` · `companies-visual.html` · `index.html` · `support.html`.

**Commit 9 — "Publish chain head L670"** — 3 files: chain.html · CHAIN-MANIFEST.md · SITE-ADDENDUM-2026-12-15-DOCUMENTS.md (this note).

**Live-verify after batch 6:** strike.html renders with all five counters and both tables · the Strike Package link appears in the bottom bar on index, support, and companies-visual · the index Start-here stack carries the Strike Package button · index counter reads 670 · chain.html prints the L670 head.
