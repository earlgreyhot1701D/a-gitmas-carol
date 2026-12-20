# Verification matrix

Each check requires observed evidence. T10 can run after T6 independently of hosting.

## T0 | Precheck | P1 P2 P3

Read only. Verify current official GitHub REST search, auth, rate limits, pagination, supported Node, Fusion access, tracker states and hosting constraints. Cite sources, flag conflicts, propose budgets and file plan. No edits. Stop for approval.

## T1 | Art review | P4 P5

Review asset manifest, permissions and visual references. Verify silhouettes on ink at phone size. Owner approval covers public display of existing WebP artwork, icons and social preview only; source masters remain private. Preserve the MIT code-license boundary and bundled font licenses. Record any remaining rights or entry-clearance risks. No external fonts or logos.

## T2 | Repositories | P1 P2

Deliver local retrieval and classification using native Node fetch and node:test, with no runtime dependencies. Retrieval is read-only and calls only the public individual-account repositories endpoint; request no token or private access. Fetch sequential 100-item pages, at most five. Require `private === false` and exact owner identity, and exclude private, non-owned, forked and archived repos before classification/search allowlisting (fork takes precedence over archived). Count each unique examined repository once. Classification captures one UTC snapshot, supports a reportYear 2027 fixture only when the UTC snapshot is in 2027 or later, clamps a post-December 2026 snapshot to 2026-12-31T23:59:59.999Z, and reports missing, future and prior-year timestamps by distinct reason. Assert elapsed complete UTC day thresholds at Dec 15 2026 minus exactly 30, 31, 60 and 61 days; sort Past and Present newest-first with fullName tie-breaks. Test 101 repos across pages. Reconcile examined, eligible and aggregate exclusion totals, including overlapping flags, with no secrets or upstream error details in errors. Do not perform GitHub writes or private repo access.

## T3 | Search | P3

Ensure excluded repos never contribute file counts or links. Test repeated markers and both markers in one file count once, docs examples ignored, private files excluded and timeout never reads zero. Verify one safe link using controlled data. Accept // todo: fix in x.ts, # STUB in x.py and /* TODO */ in x.css. Reject a quoted marker, inline marker after code, TODOish, docs/x.ts and x.md. Assert at most two marker calls of 100 hits each and partial status for omitted pages or incomplete results.

## T4 | Story | P4

Assemble report and deterministic copy. Verify exclusions across report, Christmas Morning and export. Test zero, one, many and unknown for each ghost. Repeated inputs match. Christmas Morning links only to a verified match. Preserve the eligible repository search allowlist independently from activity-date classifications. Test that reportYear later than the UTC snapshot year is rejected, while valid year-end clamping still works. Use only the approved opening template with UTC-generated ordinal day and month words and preserve the exact ISO asOf exclusively in metadata. Record authenticated GitHub code-search integration as a required T8 check before any live operation; Block 4 tests must use mocks only.

## T5 | Local report | P4

Render locally with actual Fusion implementation. Use the complete fixture consistently for 320 x 568, 390 x 844, 1024 x 768, 1366 x 768, 1440 x 900 and 1920 x 1080 screenshots. Capture viewport-only and full-page images, then capture empty and partial states separately. Verify browser element measurements show masthead, introduction, all three illustrations, full ghost names, dialogue, accurate counts and at least two complete result rows per populated column in the 1366 x 768 and 1440 x 900 first viewports when sufficient fixture records exist.

Test hostile literal names, invalid links, capped rows, empty, partial and unavailable sections as separate QA fixtures. Keep presentation fixtures clean and realistic. Verify no horizontal overflow, clipped content or whole-page scaling at 320, 390, 1024, 1366, 1440 and 1920 px; support 200 percent text zoom and reduced motion. Verify mobile summary links, keyboard navigation, visible focus, 4.5:1 normal-text contrast, long repository names, relative and absolute dates, TODO/STUB labels, irregular plurals, and natural zero/one/many strings.

Preserve exact snapshot metadata only inside the expandable methodology; never place ISO timestamps in the main opening. Preserve the Christmas Morning conclusion and primary Return to the work action. Record screenshot evidence. Do not implement homepage, export, analytics or live API calls in this block.

Mobile clipping is a release-blocking rendering defect. Capture 320 x 568 and 390 x 844 through explicit CDP/Playwright viewport emulation and verify the masthead, introduction, all summary links and full ghost headings are within the element and viewport bounds. Direct window-size screenshots may not establish mobile acceptance. In partial reports, show one shared notice above the results and remove repeated incomplete dialogue. Use “None found so far” for partial confirmed zero and retain “Count unavailable” or unknown for unavailable data.

Apply the Christmas Edition typography: Cinzel for masthead, Fraunces for ghost headings, Cormorant Garamond Italic for dialogue and closing sentiment, Source Sans 3 for username/year, repository names, counts and metadata, and IBM Plex Mono for file paths and markers. Verify licensed local WOFF2/TTF assets, shared web/canvas tokens, engraved masthead stars, gold username/year, restrained gold dividers and full-size/560px feed export comparisons.

## T6 | Export | P5

Build local save and preview. Verify actual PNG 1600 × 900, long login, long paths, absent art, no clipping or source text. Compare counts with report. Confirm gitmas.lol appears on each personalized share image and gitmas.clewlabs.org is retained only as the documented fallback. Render the export at 1600 × 900 with Cinzel 72px weight 540 and 2px spacing for the masthead, Fraunces 28px weight 530 for ghost headings, Cormorant Garamond Italic 28px weight 550 for dialogue/closing, Source Sans 3 export sizes for username/year, repository names, counts and metadata, and IBM Plex Mono 18px for paths. Inspect the actual PNG full size and at 560px feed width against ChristmasEdition.png. Milestone A.

## T7 | Homepage | P1 P6 P7

Implement approved form and sample. Test keyboard submission, pasted @, invalid login, public/sample.json dated 2026-12-15T00:00:00Z with no GitHub or live report calls and return to form. Add Vercel Web Analytics with no custom events or personalized payloads. Never fake progress. Run T7 in SHARING.md.

## T8 | Hosted adapter | P1 P6

Implement bounded server endpoint. Test two simultaneous accounts with no leakage, unknown user, no repos, throttling, timeout, retry and partial report. Inspect browser and logs for secrets. Simulate bursts and duplicate submissions, exhausted search quota, partial pagination and independent concurrent instances. Mock POST JSON and rejection responses 405, 415 and 400. Verify no store headers even on errors. Assert at most 5 pages of 100 repos, 2 searches of 100 and 1 account lookup, 8 total. Advance fake clock to 12 seconds and assert cancellation and no automatic retry. Verify partial when only one marker search succeeds, unavailable when both fail, complete for two successful exhaustive searches. Build the two code-search queries from the marker, canonical user qualifier and `in:file`; do not use unsupported `is:public`. Add realistic authenticated text-match fixtures where `archived` is absent, and join only against that request's eligible listing using positive numeric ID plus full name and canonical owner. Fill only a missing archive field from a verified listing with `archived === false`; reject mismatches and contradictions and mark otherwise eligible unverifiable hits partial. Assert public/owner/fork/path/allowlist gates run before reading fragments; lookup records and internal `searchAllowlist` must be absent from serialized API responses. Keep `searchAllowlist` available in the internal T4 report model. Keep credentials server-side. Verify authenticated code-search integration and correct text-match response header before any live operation. User initiated retry starts a new budget.

## T9 | Release QA | P1 P2 P3 P4 P5 P6 P7 P8

Run regression checks. Verify 320, 390 and 1440 px, zoom, keyboard, reduced motion, contrast, sample during outage and download. Verify Web Analytics uses only the Hobby allowance and sends no usernames, repository names, code fragments or report data. Record evidence and confirm gitmas.lol as the production target, with gitmas.clewlabs.org documented as fallback, before release. Run T9 in SHARING.md. Milestone B.

## T10 | Manual entry review | P5

Independent after T6. Review ENTRY.md and actual card with Shara. Flag missing checks. Never post, automate participation or mark entry submitted on her behalf.


T8 correction. Exercise actual form submission and sample export URL, monitor duplicate submissions and verify separate data for concurrent users. Treat live verification as pending. For code-search results omitting `repository.archived`, use only a request-local positive-ID/full-name join to the eligible, same-canonical-owner public listing; any mismatch, contradiction or otherwise eligible unverifiable hit is rejected, with partial status where verification is incomplete. Test fragment access is blocked until every visibility, owner, fork, path and allowlist gate passes.

P9 future checks. Cover sparse, empty, active, partial and unknown data, adversarial names, invented claims, malformed choices and hopeful closings. Confirm one curated voice, disclosure, zero sample and export calls, maximum one inference attempt, timeout fallback, kill switch and atomic hard cap under concurrent traffic. No paid calls until cap proof.


P9 offline. Confirm 75 to 110 words for all combinations and singular, zero, many, partial and unavailable reports. No blame, invented experiences or unknown counts presented as zero. Test bad output, wrong slot, timeout, disabled selector, no secrets, zero repeated calls and a single closing. Confirm matching report and PNG copy. Before provider activation require reviewed terms, confirmed zero overage enforcement and matching disclosure before submission.
P9.1 Check all eligible combinations, incomplete and Between only data, singulars, equivalent sums, sample parity, timeout, exhausted quota, malformed and hostile responses. Prove zero default traffic and no visitor strings on the wire.
P9.2 Exercise both response forms through the adapter. Reject oversized, repeated, nested, unknown, misordered, missing and additional IDs. Time live requests separately from offline replay.
Check a sole message content response and reject multiple choices, invalid primary responses and the observed misplaced joke.

T8.3. Build twice in isolation. Verify metadata, viewport, UTF8, layout, assets, About, sitemap and robots. Test analytics scope and disabled inference with synthetic settings. Review the public file inventory. Live analytics payloads, hosting logs and domain remain T9 checks.
T8.3 short phones. At 320 by 568 CSS pixels the username field and submit control must be fully visible without horizontal scrolling.
T8 repository preparation. Verify the approved GitHub description is exactly 350 ASCII bytes, with no BOM or trailing newline, in both `.github/description.txt` and remote metadata. Verify the authenticated owner login, public visibility and absence of refs before adding an HTTPS origin locally only if one is absent. Check relative links, license scope, clean sample startup, offline tests and ignored secrets. Existing remotes must not be modified. No pushes without explicit review.
