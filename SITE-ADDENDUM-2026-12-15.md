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
