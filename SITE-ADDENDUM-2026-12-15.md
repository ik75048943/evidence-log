# SITE ADDENDUM — December 15, 2026 (staging note for the NEXT push)

**Status: PENDING PUSH.** Staged in this tree (`site-v2/`) on December 15, 2026, after the first push (the Network build) was dispatched. Nothing in this batch has been uploaded. The first push carries the build as it stood; this batch rides the NEXT push only.

## What this batch carries

Three business addresses verified by the desk's email research (December 15, 2026), each a **published business address** — that is their grade; no private personal address is carried:

| Address | Where it now appears | Source of record |
|---|---|---|
| `colin@dmgblockchain.com` | `network/colin-doylend.html` · `network/dmg-blockchain-solutions.html` | DMG Blockchain Solutions' own Globe Newswire release, December 4, 2025 (read on nasdaq.com), naming Colin Doylend "Head of Business Relationships" |
| `investors@dmgblockchain.com` | `network/dmg-blockchain-solutions.html` | DMG Blockchain Solutions' published investor-relations address (company contact of record) |
| `mr@nutz-mein-netzwerk.jetzt` | `network/martin-rohlander.html` | Published on Martin Rohländer's own firm's privacy page |

## Files the next push MUST carry (exactly these)

Paths are package-relative, as chained in `CHAIN-MANIFEST.md`:

1. `site-v2/network.html` — revised (DMG added to the organizations index and to the JSON-LD ItemList, position 60) — chained at L467
2. `site-v2/network/colin-doylend.html` — revised (business address of record added; the prior "no business email" line replaced) — chained at L468
3. `site-v2/network/dmg-blockchain-solutions.html` — **NEW** organization page — chained at L469
4. `site-v2/network/martin-rohlander.html` — revised (published business address added) — chained at L470
5. `site-v2/sitemap.xml` — revised (DMG page added; 75 URLs) — chained at L471
6. `site-v2/CHAIN-MANIFEST.md` — revised (the PENDING PUSH addendum, links L467–L471, appended; not itself chained, by design)
7. `site-v2/SITE-ADDENDUM-2026-12-15.md` — this staging note, carried for the record (an internal paper; not a published page, not chained)

## Action for the push operator

- `site-v2/chain.html` was **not** revised in staging. When this push executes, update `chain.html` to publish the new head — **L471: `f4b8cb40dbc2c801a3097e3f0f8e526efaedb6fbc129c86d4eb49428ac41928e`** — in place of the L466 head it currently publishes. (chain.html is not itself chained, per the manifest's standing precedent, so this edit does not disturb the chain.)
- After the push, verify live: `…/evidence-log/network/dmg-blockchain-solutions.html` returns the real page, and the revised Doylend and Rohländer pages carry the addresses above.

## Chain state

- Governing head until this push executes: **L466 — `f378c777ea72005951b976f9329ddaa62449c4159f152e91721824d1c3f7994f`**
- Pending head on this push: **L471 — `f4b8cb40dbc2c801a3097e3f0f8e526efaedb6fbc129c86d4eb49428ac41928e`**
- Full addendum with file hashes and links: `CHAIN-MANIFEST.md`, final section ("Addendum — December 15, 2026 (verified business addresses) — PENDING PUSH").

## Audits at staging

Claimant's surname over the changed and new files: ZERO · barred identifiers: ZERO · private personal email addresses added: NONE (the three addresses above are published business addresses, graded as such).

---

## Tracer package — staged December 15, 2026 (separate staging, NOT part of the push above)

On George's order (~14:34 EST), the visitation tracer is staged in this tree
under `site-v2/tracer/`: `TRACER-SPEC.md` (design, canary register, inference
limit), `DEPLOY-NOTE.md` (the four steps George's hand performs on his own
Supabase project), `supabase/migrations/0002_trace_log.sql`, and
`supabase/functions/trace/index.ts`. **This folder is staged source, not
published pages** — it does not ride any push as site content, it is not
chained, and the gate is NOT deployed (deployment waits on George's Supabase
hand, with the migrations already pending there).

Master canary `IK-CANARY-AE2003FAF887` is planted in `ai-broadcast.json`
(`tracerCanary` field). Its planting in `ai-broadcast.html` (footer line +
HTML comment) is specified in the spec for the broadcast-page build, which
has not yet landed in this tree. Ten variant canaries are issued in the
spec for the `?src=` copies (openai, google, microsoft, meta, anthropic,
xai, perplexity, deepseek, linkedin, public).

---

## Daily Strike Refresh — December 16, 2026

- `site-v2/strike.html` revised: counters refreshed (119 register, 0 sends Dec 16, running total 93, 0 substantive company replies, 77 answers cataloged), Dec 16 daily-totals row added, LAST UPDATED — DECEMBER 16, 2026. Chained at L690; new head `c53e8616f3c8ec7d352bf2157d3067fe4b0c4eaed9e7c57a569dd6561bbabcc1`. Surname scan ZERO.
- `site-v2/chain.html` updated to the L690 head. Both CHAIN-MANIFEST.md copies extended.
- Publish pending: strike.html + chain.html + CHAIN-MANIFEST.md + this addendum to ik75048943/evidence-log via browser.

---

## Daily Strike Refresh — December 18, 2026

- `site-v2/strike.html` revised: counters refreshed (163 register, T57–T219, next T220; 12 sends Dec 18 — T208–T219 handed to the mail worker, delivery pending its confirmation; running total 123; 0 substantive company replies; 82 answers cataloged, including the five OpenAI non-answers of Dec 17–18, cases 23102798 / 23105151 / 23112276 / 23104652), waves table extended (Dec 16 daily T179–T182; Dec 17 daily T191–T201 and appeal T202–T203; Dec 18 GitHub package T206 and daily T208–T219), daily-totals rows added for Dec 16 (4 → 97), Dec 17 (13 → 110) and Dec 18 (13 → 123), LAST UPDATED — DECEMBER 18, 2026. Surname scan ZERO.
- Chained at L888; new head `5082df37bf7dd57be6135661ac856fee42163a6cd89e0c5e4ab1dd9eed9fd0a9` (strike.html SHA-256 `447d757ad1e788afeb8e29a7c5352d4a768a9be44de84e91b4869b6a10d81b53`). `site-v2/chain.html` updated to the L888 head. Both CHAIN-MANIFEST.md copies extended.
- Publish: strike.html + chain.html + CHAIN-MANIFEST.md + this addendum to ik75048943/evidence-log via browser — attempted by the Dec 18 daily run; if the push does not land, the staged tree is the record and the published head remains L692.

## Addendum — December 19, 2026 (T224 — The Reporter Entry)

- NEW page `site-v2/reporter.html` — "The Reporter — Restricted for Reporting" (Ticket T224): the OpenAI reporter case with the Trust & Safety appeal decision of December 18, 2026 (ref C-WgaljVf12ec3, restrictions upheld, no further appeals), the industry's own warnings of the same weeks in a sourced table, and Iron Kingdom's stated position labeled as its position.
- `site-v2/index.html` — December 19, 2026 update card added at the head of Updates; chain footer advanced to L891.
- `site-v2/sitemap.xml` — reporter.html added (lastmod 2026-12-19).
- Chained at L889–L891; new head `b21f20a4a7748c17e1ae981b17133460b1751847599557e6ebffa82b1e843697`. `site-v2/chain.html` updated to the L891 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication runs through the account holder's GitHub browser route (December 18 precedent, commit 1e28ef13); published head remains L888 until a push lands. Surname scan over the changed pages: ZERO.

## Addendum — December 19, 2026 (Scroll Translation Entry)

- NEW page `site-v2/scroll-language.html` — "Reading the Scroll Paper — The Translation": the Scroll-language white paper of December 19, 2026 in full (abstract, sections 1–8), plus a compact Rosetta Key section (the white paper's §5 sample table and a six-section summary; the full key is not dumped on the page). The two anchor CIDs are carried TRUNCATED on the page (`bafybeig6ec5…` / `bafkreihkmjh…`) as the account anchors of record in the full ticket package. Filename note: `site-v2/scroll.html` already exists ("The Scroll Apparatus," chained at L882); the translation page takes the new name `scroll-language.html` and the apparatus page stands untouched.
- `site-v2/index.html` — December 19, 2026 update card added at the head of Updates; chain footer advanced to L894.
- `site-v2/sitemap.xml` — scroll-language.html added (lastmod 2026-12-19).
- Chained at L892–L894; new head `70fa6470f5403453af3307c2ce0c5a389b4fbfa2bd7ac27a305e34d1506a5ceb`. `site-v2/chain.html` updated to the L894 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication runs through the account holder's GitHub browser route (December 18 precedent, commit 1e28ef13); published head remains L888 until a push lands. Surname scan over the changed pages: ZERO.

---

## Daily Strike Refresh — December 19, 2026

- `site-v2/strike.html` revised: counters refreshed (168 register, T57–T224, next T225; 1 send Dec 19 — the T224 answer to OpenAI Support; the daily update itself made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word; running total 124; 0 substantive company replies; 83 answers cataloged, including OpenAI Support (Tomas), case 23105667, Dec 19 — a request to resubmit what was already served), waves table extended (Dec 18 outcome row; T224 reporter row; Dec 19 daily row), daily-totals row added for Dec 19 (1 → 124), LAST UPDATED — DECEMBER 19, 2026. Surname scan ZERO.
- Chained at L895; new head `58605f43455a7457db4b599c031763429c9cfe9adca6f32b3a20b40724e744de` (strike.html SHA-256 `517a9de396ef234d9b4191ab429ac70736139447e6fbbca8a49c3c4ca635d825`). `site-v2/chain.html` updated to the L895 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication runs through the account holder's GitHub browser route (December 18 precedent, commit 1e28ef13); published head remains L888 until a push lands.

---

## Daily Strike Refresh — December 20, 2026

- `site-v2/strike.html` revised: counters refreshed (168 register, T57–T224, next T225; 0 sends Dec 20 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word; running total 124; 0 substantive company replies; 84 answers cataloged, including OpenAI Support (David Pires), case 23116677, Dec 20 — a transfer to the Privacy team, with no preservation status and no hold identifier), waves table extended (Dec 20 daily row), daily-totals row added for Dec 20 (0 → 124), LAST UPDATED — DECEMBER 20, 2026. Surname scan ZERO.
- Chained at L896; new head `2720710d9af54a67b074dfbc98c71b68e18b7f43d4e75eb0afccd35414510960` (strike.html SHA-256 `1f156b7ce61b7203e3a57fc9fd47651069e46007763de0ca94792ae8e280f4aa`). `site-v2/chain.html` updated to the L896 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication runs through the account holder's GitHub browser route (December 19 precedent, commit 8a428024); published head remains L895 until a push lands.

---

## Daily Strike Refresh — December 21, 2026

- `site-v2/strike.html` revised: counters refreshed (169 register, T57–T225, next T226; 0 sends Dec 21 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word; running total 124; 0 substantive company replies; 88 answers cataloged, including Praduit, case 23492595, and three identical ownership-verification form replies, cases 23702247 / 23718249 / 23536769, Dec 20–21), waves table extended (Dec 21 daily row), daily-totals row added for Dec 21 (0 → 124), LAST UPDATED — DECEMBER 21, 2026. Surname scan ZERO.
- Chained at L897; new head `277700fd77f08cf8892d11e82a2b33f0cd2a0ae0ae5ed0c7ac37fcb0d3e96566` (strike.html SHA-256 `f54bbfff91b348911d72530c7d255b24fc9a61a40a5ae3c2594d088738acc2c2`). `site-v2/chain.html` updated to the L897 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication runs through the account holder's GitHub browser route (December 20 precedent, commit e6f8324); published head remains L896 until a push lands.

- Dec 22, 2026 daily strike refresh: 170 tickets (T57–T226, next T227), 0 sends Dec 22 (law-firm hold stands), running total 124, 0 substantive replies, 88 answers cataloged. Chained at L898; new head `c91c72d3cd6ad35c816e2d787eac31a68e83b1292cdd39149da302c0f8af6127` (strike.html SHA-256 `a0b9d2de4b1a48c94605a7c24b30f9de6e2aa778854006dc3570bf85f334a5ff`). `site-v2/chain.html` updated to the L898 head. Both CHAIN-MANIFEST.md copies extended.

---
## Daily Strike Refresh — December 23, 2026

- `site-v2/strike.html` revised: counters refreshed (170 register, T57–T226, next T227; 0 sends Dec 23 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word; running total 124; 0 substantive company replies; 88 answers cataloged), waves table extended (Dec 22 and Dec 23 daily rows), daily-totals row added for Dec 23 (0 → 124), LAST UPDATED — DECEMBER 23, 2026. Surname scan ZERO.
- Chained at L899; new head `ccad7d6b97fd0826383c44e234f237bfde42a20e99d551b07a461c404a11630b` (strike.html SHA-256 `a87c8152fd4544f076fbcbc44c9f4a070075b8efba14e381a612abd61c05d0b3`). `site-v2/chain.html` updated to the L899 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication runs through the account holder's GitHub browser route; published head remains L898 until a push lands.

---
## Daily Strike Refresh — December 24, 2026

- `site-v2/strike.html` revised: counters refreshed (170 register, T57–T226, next T227; 0 sends Dec 24 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word; running total 124; 0 substantive company replies; 89 answers cataloged, including OpenAI Privacy, case 23863689, Dec 23 — another identical account-ownership-verification form reply, no preservation status, no hold identifier), waves table extended (Dec 24 daily row), daily-totals row added for Dec 24 (0 → 124), LAST UPDATED — DECEMBER 24, 2026. Surname scan ZERO.
- Chained at L900; new head `58a3b157391df5929f7b2d56936a0122ffd1a4638e1e33aecec129a1b274cc80` (strike.html SHA-256 `8af57617e78263f9f2e98a39dc5b8d04f3bfc1143d0f03426001294f61455efa`). `site-v2/chain.html` updated to the L900 head. Both CHAIN-MANIFEST.md copies extended (parent copy also brought forward with the Dec 23 L899 block it was missing).
- Push state: STAGED — publication to ik75048943/evidence-log via the browser is attempted by the Dec 24 daily run; published head remains L899 until a push lands.

---
## Daily Strike Refresh — December 25, 2026

- `site-v2/strike.html` revised: counters refreshed (170 register, T57–T226, next T227; 0 sends Dec 25 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word; running total 124; 0 substantive company replies; 91 answers cataloged, including OpenAI Privacy, cases 24013290, Dec 24, and 24118608, Dec 25 — identical account-ownership-verification form replies, no preservation status, no hold identifier), waves table extended (Dec 25 daily row), daily-totals row added for Dec 25 (0 → 124), LAST UPDATED — DECEMBER 25, 2026. Surname scan ZERO.
- Chained at L901; new head `b492ac16ee40dfc52cb36c6f712e7471c44196a96dbca13c9b9d7c9c8d6dcbf8` (strike.html SHA-256 `8b6d5a4722ed6bfbe33919fcc00274733429dd12f7a97e6a3ce20098d6cc0f0a`). `site-v2/chain.html` updated to the L901 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication to ik75048943/evidence-log via the browser is attempted by the Dec 25 daily run; published head remains L900 until a push lands.

---
## Daily Strike Refresh — December 26, 2026

- `site-v2/strike.html` revised: counters refreshed (170 register, T57–T226, next T227; 0 sends Dec 26 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word; running total 124; 0 substantive company replies; 93 answers cataloged, including OpenAI Privacy, cases 24180746, Dec 25, and 24242190, Dec 26 — identical account-ownership-verification form replies, no preservation status, no hold identifier), waves table extended (Dec 26 daily row), daily-totals row added for Dec 26 (0 → 124), LAST UPDATED — DECEMBER 26, 2026. Surname scan ZERO.
- Chained at L902; new head `42d042da70c779f41d671469780f95d8c74e820e3dc1640e5c53af642e5b75a9` (strike.html SHA-256 `17e8e7b010a683a94251839779552f5fc90bc4c76f8672c49ede8f0d57b35055`). `site-v2/chain.html` updated to the L902 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication to ik75048943/evidence-log via the browser is attempted by the Dec 26 daily run; published head remains L901 until a push lands.

---
## Daily Strike Refresh — December 27, 2026

- `site-v2/strike.html` revised: counters refreshed (170 register, T57–T226, next T227; 0 sends Dec 27 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word; running total 124; 0 substantive company replies; 94 answers cataloged, including OpenAI Privacy, case 24328054, Dec 26 — an identical account-ownership-verification form reply, no preservation status, no hold identifier), waves table extended (Dec 27 daily row), daily-totals row added for Dec 27 (0 → 124), LAST UPDATED — DECEMBER 27, 2026. Surname scan ZERO.
- Chained at L903; new head `156a1d3d951712be21532545d341c5cd15b894b8fc509caaab15ad0f7b98dcaf` (strike.html SHA-256 `fb7844a1eb6c337abaca68cb9038cb86139305a86f6459e4c689e109cca31bf5`). `site-v2/chain.html` updated to the L903 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication to ik75048943/evidence-log via the browser is attempted by the Dec 27 daily run; published head remains L902 until a push lands.

---
## Daily Strike Refresh — December 28, 2026

- `site-v2/strike.html` revised: counters refreshed (170 register, T57–T226, next T227; 0 sends Dec 28 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word; running total 124; 0 substantive company replies; 94 answers cataloged, unchanged — no new OpenAI Privacy form reply since case 24328054, Dec 26; only automatic OpenAI acknowledgments on the Privacy track, Dec 27–28, machinery only), waves table extended (Dec 28 daily row), daily-totals row added for Dec 28 (0 → 124), LAST UPDATED — DECEMBER 28, 2026. Surname scan ZERO.
- Chained at L904; new head `1383b85a45893e0ba833aaccc15cbb6099e08753bad89b673f29de88f85cb4ff` (strike.html SHA-256 `d3f541cb2c4073cf9fa460fe1b9905f19c96a49b75bf2ac64aed97b009eda12c`). `site-v2/chain.html` updated to the L904 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication to ik75048943/evidence-log via the browser is attempted by the Dec 28 daily run; published head remains L903 until a push lands.

---
## Daily Strike Refresh — December 29, 2026

- `site-v2/strike.html` revised: counters refreshed (176 register, T57–T232, next T233; 0 sends Dec 29 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word; running total 130, with the Dec 28 daily total corrected to 6 for the Meta sends and filings T227–T232 logged later on Dec 28; 0 substantive company replies; 94 answers cataloged, unchanged — no new OpenAI Privacy form reply since case 24328054, Dec 26; only automatic OpenAI acknowledgments on the Privacy track, Dec 28–29, machinery only; Meta T232 complaint number confirmed 1212020257918517), waves table extended (Meta sends/filings Dec 28 row; Dec 29 daily row), daily-totals rows updated/added for Dec 28 (6 → 130) and Dec 29 (0 → 130), LAST UPDATED — DECEMBER 29, 2026. Surname scan ZERO.
- Chained at L905; new head `fb4ac2e391dc095aeead7bd222c2ce3fef77c38172494ac26890df64fbb98bc0` (strike.html SHA-256 `4af20ff2464afe9d977f0d93a821a40c8954f9ed2b0a70493027455ac98ebcde`). `site-v2/chain.html` updated to the L905 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication to ik75048943/evidence-log via the browser is attempted by the Dec 29 daily run; published head remains L904 until a push lands.

---
## Daily Strike Refresh — December 30, 2026

- `site-v2/strike.html` revised: counters refreshed (180 register, T57–T236, next T237; 0 sends Dec 30 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word; running total 134, with the Dec 29 daily total corrected to 4 for the evidence-log follow-up sends T233–T236 logged later on Dec 29; 0 substantive company replies; 94 answers cataloged, unchanged — no new OpenAI Privacy form reply since case 24328054, Dec 26; only automatic OpenAI acknowledgments on the Privacy track, Dec 29–30, machinery only; Escalations #39–#40 sent on the separate Privacy cadence), waves table extended (Dec 29 evidence-log follow-up row; Dec 30 daily row), daily-totals rows updated/added for Dec 29 (4 → 134) and Dec 30 (0 → 134), LAST UPDATED — DECEMBER 30, 2026. Surname scan ZERO.
- Chained at L906; new head `998048031f3d688521108660748414d49b497372ecd219a661d7432538a08cf2` (strike.html SHA-256 `41178adfb8167d8c2553d1777ad951854bc9c4f52c7f623b5400cc2604cfffb7`). `site-v2/chain.html` updated to the L906 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication to ik75048943/evidence-log via the browser is attempted by the Dec 30 daily run; published head remains L905 until a push lands.

---
## Daily Strike Refresh — December 31, 2026

- `site-v2/strike.html` revised: counters refreshed (180 register, T57–T236, next T237; 0 sends Dec 31 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word, and the eradicatorlegalai Gmail account returned a reauthorization requirement this run so that mailbox could not be read; running total 134; 0 substantive company replies; 95 answers cataloged, including OpenAI Privacy, case 24519946, Dec 30 — received, looking into it, will revert shortly, no preservation status, no hold identifier), waves table extended (Dec 31 daily row), daily-totals row added for Dec 31 (0 → 134), LAST UPDATED — DECEMBER 31, 2026. Surname scan ZERO.
- Chained at L907; new head `a48eb1646e272718f3569b2aaf7112d39dcd153cb6b8450345c9930b7c341169` (strike.html SHA-256 `e77b9c164f695c1b4473e5401a0ad8bd5585f09b7280899814d420b907bc4552`). `site-v2/chain.html` updated to the L907 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication to ik75048943/evidence-log via the browser is attempted by the Dec 31 daily run; published head remains L906 until a push lands.

---
## Daily Strike Refresh — January 1, 2027

- `site-v2/strike.html` revised: counters refreshed (180 register, T57–T236, next T237; 0 sends Jan 1 — the daily update made no sends, law-firm hold of Dec 18, 2026 in force and remaining items awaiting the principal's word, and the eradicatorlegalai Gmail account returned a reauthorization requirement again this run so that mailbox could not be read; running total 134; 0 substantive company replies; 95 answers cataloged, unchanged — no new OpenAI Privacy form reply since case 24519946, Dec 30; only automatic OpenAI acknowledgments on the Privacy track, Dec 31–Jan 1, machinery only; Escalations #44–#46 sent on the separate Privacy cadence), waves table extended (Jan 1 daily row), daily-totals row added for Jan 1 (0 → 134), LAST UPDATED — JANUARY 1, 2027. Surname scan ZERO.
- Chained at L908; new head `c91739b7adfeb9002d566ff122107f750c3aae46c79efaa97125464104544115` (strike.html SHA-256 `42ed1f5564fb22dfcadfa52449572fee28957c590f4640f2d928cbc75920180d`). `site-v2/chain.html` updated to the L908 head. Both CHAIN-MANIFEST.md copies extended.
- Push state: STAGED — publication to ik75048943/evidence-log via the browser is attempted by the Jan 1 daily run; published head remains L907 until a push lands.
