# Evidence Log — Public Record Notice (site source)

Static site source for the Iron Kingdom IP LLC public evidence page, built from
WEBSITE-BUILD-ORDER.md (evidence-log-send-2026-12-13). Contents:

STAGING NOTE (December 14, 2026): this `site-v2/` tree is the full build-out
staged beside the live `site/` tree, because the `site/` folder carries a
flagged .git working tree and the desk's write into it awaits the principal's
plain-words go-ahead to process that folder. On his go-ahead, this tree
replaces `site/` (or is merged into it) and the publish hand-step below runs
on the merged tree. Nothing in this tree is published yet.

- `index.html` — the public record notice page (expanded December 14, 2026: timeline, record, respondent, apparatus, asserted-grounds, and hash-chain sections; the printed evidence-log PDF hash corrected to the current file, 8743bbdf…)
- `timeline.html` — Timeline of Record (added December 14, 2026): visual vertical timeline, settled record only, header counters 574 days / 13,776 hours (from May 19, 2025) and 573 / 13,752 (from May 20, 2025), computed December 14, 2026
- `record.html` — The Record — Public (added December 14, 2026): both December 14, 2026 session recordings embedded (`media/session-1-refusal-chain.mp4`, 71,358,823 bytes; `media/session-2-management-loop.mp4`, 54,881,691 bytes — both under the 100 MB Pages limit), the photographs of record, and the emails/notices table with send states
- `law.html` — The Asserted Grounds (added December 14, 2026): the claimant's asserted framework, labeled as such; BMG v. Cox carried as REVERSED March 25, 2026, never as standing law; unverified authorities tagged "asserted — pending attorney verification"
- `duarte.html` — The Respondent (added December 14, 2026): public anchors, the custody accounting demanded, the full Part B entity set of the separation ledger, and the alias register (log §12)
- `scroll.html` — The Scroll Apparatus (added December 14, 2026): the SCROLL-PROTOCOL-LINKS inventory as a site page
- `chain.html` + `CHAIN-MANIFEST.md` — the hash chain over the full public package (57 files, sequential SHA-256 links anchored to FORM A + the clean Merkle root). CHAIN HEAD (December 14, 2026 build): ddd4fe1c6e2fdb15c57364593ef5ac65747bc800378a457b9560cdc223c2ddcf
- `media.html` — the media gallery (photographs + coverage links of record)
- `questions.html` — Questions Presented by the Record (added Dec 13, 2026, ~22:16 EST order)
- `companies.html` — The Companies — An Index, Wikipedia-style, OpenAI the primary entry (added Dec 13, 2026, ~22:16 EST order)
- `evidence-log.pdf` — the evidence log as issued (SHA-256 8743bbdf8524f46c3118b300464f009a37cdc84759513aaf6b34ec1cac5cede4)
- `crest.jpg` — the company crest, as-is from the master (resizing only)
- `media/` — the three photographs of record, captioned on the pages with source + SHA-256
- `.nojekyll` — serve the files as-is

Byline: Alexander Ryan, for Iron Kingdom IP LLC. No personal name of the
principal appears anywhere in this tree (scanned: ZERO).

## Publish state

PUBLISH PENDING — this tree is ready to push to a public repository under the
ik75048943 GitHub account (repository name: `evidence-log`). The sending desk
holds no working GitHub credential in its environment, so the push is a single
hand-step for the account holder:

1. Create a public repository named `evidence-log` under ik75048943.
2. Push this folder's contents to the repository's default branch.
3. In the repository settings, enable GitHub Pages from the default branch root.
4. The page goes live at https://ik75048943.github.io/evidence-log/

Until that push happens, the live URL does not exist and no document in this
package claims it does.
