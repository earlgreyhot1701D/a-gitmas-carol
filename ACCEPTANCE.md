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

Approved follow-up dialogue: for a complete search with zero matching files, assert the exact Ghost of Commits Yet to Come line “No TODOs. No STUBs. Either remarkable discipline or excellent concealment.” Keep the total at zero. Assert partial and unavailable search results use the existing incomplete-state line instead; positive-result dialogue and Christmas Morning remain unchanged.

Assemble report and deterministic copy. Verify exclusions across report, Christmas Morning and export. Test zero, one, many and unknown for each ghost. Repeated inputs match. Christmas Morning links only to a verified match. Preserve the eligible repository search allowlist independently from activity-date classifications. Test that reportYear later than the UTC snapshot year is rejected, while valid year-end clamping still works. Use only the approved opening template with UTC-generated ordinal day and month words and preserve the exact ISO asOf exclusively in metadata. Record authenticated GitHub code-search integration as a required T8 check before any live operation; Block 4 tests must use mocks only.

## T5 | Local report | P4

Render locally with actual Fusion implementation. Use the complete fixture consistently for 320 x 568, 390 x 844, 1024 x 768, 1366 x 768, 1440 x 900 and 1920 x 1080 screenshots. Capture viewport-only and full-page images, then capture empty and partial states separately. Verify browser element measurements show masthead, introduction, all three illustrations, full ghost names, dialogue, accurate counts and at least two complete result rows per populated column in the 1366 x 768 and 1440 x 900 first viewports when sufficient fixture records exist.

Test hostile literal names, invalid links, capped rows, empty, partial and unavailable sections as separate QA fixtures. Keep presentation fixtures clean and realistic. Verify no horizontal overflow, clipped content or whole-page scaling at 320, 390, 1024, 1366, 1440 and 1920 px; support 200 percent text zoom and reduced motion. Verify mobile summary links, keyboard navigation, visible focus, 4.5:1 normal-text contrast, long repository names, relative and absolute dates, TODO/STUB labels, irregular plurals, and natural zero/one/many strings.

Preserve exact snapshot metadata only inside the expandable methodology; never place ISO timestamps in the main opening. Preserve the existing Christmas Morning story and safe, first-verified-file action. Block 8.4 changes its heading, reflection and visible CTA label without changing selection or action eligibility. Record screenshot evidence. Do not change classification, export behavior, analytics or live API calls.

Mobile clipping is a release-blocking rendering defect. Capture 320 x 568 and 390 x 844 through explicit CDP/Playwright viewport emulation and verify the masthead, introduction, all summary links and full ghost headings are within the element and viewport bounds. Direct window-size screenshots may not establish mobile acceptance. In partial reports, show one shared notice above the results and remove repeated incomplete dialogue. Use “None found so far” for partial confirmed zero and retain “Count unavailable” or unknown for unavailable data.

Apply the Christmas Edition typography: Cinzel for masthead, Fraunces for ghost headings, Cormorant Garamond Italic for dialogue and closing sentiment, Source Sans 3 for username/year, repository names, counts and metadata, and IBM Plex Mono for file paths and markers. Verify licensed local WOFF2/TTF assets, shared web/canvas tokens, engraved masthead stars, gold username/year, restrained gold dividers and full-size/560px feed export comparisons.

## T6 | Export | P5

For the approved zero-marker dialogue, verify the complete zero-result line wraps within the Yet to Come PNG column, does not overlap its zero count or example rows, and remains fully visible. Partial and unavailable export fixtures must not show the complete zero-result line. Preserve 1600 × 900 output and existing Christmas Morning copy.

Build local save and preview. Verify actual PNG 1600 × 900, long login, long paths, absent art, no clipping or source text. Compare counts with report. Confirm gitmas.lol appears on each personalized share image and gitmas.clewlabs.org is retained only as the documented fallback. Render the export at 1600 × 900 with Cinzel 72px weight 540 and 2px spacing for the masthead, Fraunces 28px weight 530 for ghost headings, Cormorant Garamond Italic 28px weight 550 for dialogue/closing, Source Sans 3 export sizes for username/year, repository names, counts and metadata, and IBM Plex Mono 18px for paths. Inspect the actual PNG full size and at 560px feed width against ChristmasEdition.png. Milestone A.

For the approved attribution change, verify `clewlabs.org` is drawn in antique gold at bottom left for both sample and live exports, with the original count, site attribution and closing retained. Verify no overlap or clipping in the actual PNG; keep visual verification open until performed.

## T7 | Homepage | P1 P6 P7

Implement approved form and sample. Test keyboard submission, pasted @, invalid login, public/sample.json dated 2026-12-15T00:00:00Z with no GitHub or live report calls and return to form. Add Vercel Web Analytics with no custom events or personalized payloads. Never fake progress. Run T7 in SHARING.md.

## T8 | Hosted adapter | P1 P6

Implement bounded server endpoint. Test two simultaneous accounts with no leakage, unknown user, no repos, throttling, timeout, retry and partial report. Inspect browser and logs for secrets. Simulate bursts and duplicate submissions, exhausted search quota, partial pagination and independent concurrent instances. Mock POST JSON and rejection responses 405, 415 and 400. Verify no store headers even on errors. Assert at most 5 pages of 100 repos, 2 searches of 100 and 1 account lookup, 8 total. Advance fake clock to 12 seconds and assert cancellation and no automatic retry. Verify partial when only one marker search succeeds, unavailable when both fail, complete for two successful exhaustive searches. Build the two code-search queries from the marker, canonical user qualifier and `in:file`; do not use unsupported `is:public`. Add realistic authenticated text-match fixtures where `archived` is absent, and join only against that request's eligible listing using positive numeric ID plus full name and canonical owner. Fill only a missing archive field from a verified listing with `archived === false`; reject mismatches and contradictions and mark otherwise eligible unverifiable hits partial. Assert public/owner/fork/path/allowlist gates run before reading fragments; lookup records and internal `searchAllowlist` must be absent from serialized API responses. Keep `searchAllowlist` available in the internal T4 report model. Keep credentials server-side. Verify authenticated code-search integration and correct text-match response header before any live operation. User initiated retry starts a new budget.

## T9 | Release QA | P1 P2 P3 P4 P5 P6 P7 P8

Prompt 22 release acceptance: preserve existing About privacy, AI and sharing disclosures; add the approved username/infrastructure-logging and limited homepage-analytics disclosures to the shared About source, generated homepage and report, and describe them in the README. Verify the dialog remains labeled, keyboard accessible and scrollable without layout changes. Test generated partial parity and the new disclosure wording. Record the independently reported security review and accepted limitations without treating unobserved behavior as verified; verify final hosted metadata, assets, sample, bounded live API response, titles, analytics exclusions, export attribution and snowfall controls. Block 9 may close after the required checks pass and Shara's accepted limitations are recorded; Block 10 remains planned.

Run regression checks. Verify 320, 390 and 1440 px, zoom, keyboard, reduced motion, contrast, sample during outage and download. Verify Web Analytics uses only the Hobby allowance and sends no usernames, repository names, code fragments or report data. Record evidence and confirm gitmas.lol as the production target, with gitmas.clewlabs.org documented as fallback, before release. Run T9 in SHARING.md. Milestone B.

For the approved release corrections, build with `https://www.gitmas.lol` and verify canonical, Open Graph, Twitter image, robots and sitemap URLs use that origin; do not hardcode a build-time override. Verify sample and fictional fixture titles are `Sample Report | A Gitmas Carol`, and live report and parent-tab titles are `Report | A Gitmas Carol` without personalized details. Production metadata remains pending until the owner verifies `SITE_ORIGIN` and authorizes a later deployment.

For local release QA, verify `.gitignore` and `.vercelignore` exclude `.env*`, `*.pem`, `*.key`, `.vercel/`, `assets/art/`, `press/`, `references/`, `test-results/`, `playwright-report/`, `test/screenshots/`, `node_modules/` and `carol.json`. Check tracked paths for credential-like filenames without opening credential files. Exercise sample navigation after a mocked `/api/carol` failure. Build metadata in an isolated temporary directory; do not deploy.

For the approved quality pass, verify the pinned development tools with `npm run lint`, `npm run format:check` and `node --test`; keep all tools in `devDependencies`. Test the import-safe local server, homepage route, TTF/ICO/Web Manifest MIME types and directory traversal rejection. With `node_modules/` absent, verify `/`, `/report.html?fixture=sample` and `/export.html?fixture=sample` return HTTP 200.

Release catchup checklist — each item remains open until verified for production:
- [x] Hosted API response header verification: production 200, 400, 405 and 415 responses had JSON content type, `Cache-Control: no-store` and `X-Robots-Tag: noindex`.
- [x] Manifest correction verification: production homepage has the credentialed link; the JSON manifest and its 192px and 512px PNG icons resolve publicly with matching dimensions.
- [ ] Production analytics confirmation: script and view request observed; Shara reports dashboard activity. Actual payload contents and plan activity require independent verification.
- [ ] Final production privacy and security checks: public-only filtering is covered by offline tests and source review, but deployed credential scope, provider logs and full analytics payloads were not inspected.

Discovery analytics approval: accept direct visits and a fixed set of trusted HTTPS referring origins only, trimming a trusted referrer to its bare origin plus `/` before the provider script loads. Send nothing if the trim fails. Drop unlisted hosts, custom events, dirty homepage URLs, report/export/embed visits and any event when provider attribution storage exists or cannot be read. Exercise the actual currently served provider script in a synthetic intercepted environment, including stored IDs and full paths; hosted payload privacy remains open until independently verified. UTM attribution requires independently verified safe values and Hobby support.

- [x] Direct homepage payload privacy on the Vercel preview: PASS, owner-reported. Shara observed `o` as the clean preview homepage URL, `r` as an empty string, and `sv` as `0.1.3`, with no other fields.
- [ ] Verify external referrer attribution on the hosted preview for the remaining origins. Existing offline tests individually cover six of the 12 trusted origins and trim sensitive trusted referrer paths and queries; the other six origins are not individually tested. Shara accepts this limitation for release.

Independent browser QA, owner-reported: 116/116 tests passed; no launch blockers identified; Clew Labs PNG attribution and direct analytics payload verified; a full GitHub referral path was suppressed. Shara approves the Clew Labs attribution. Shara subsequently reported physical-device reduced-motion and actual social-platform preview checks passed. Full referring paths are intentionally excluded; the live transmitted referral body was not captured.

Prompt 13 local implementation — Shara approved the visual polish on 20 December 2026. Block 9 remains in progress pending four hosted release checks:
- [x] Pre-change baseline: `npm run lint` passed and `node --test` passed 111/111; `npm run format:check` reported 47 existing formatting warnings before Prompt 13 edits.
- [x] Confirm desktop report-header gaps of 16px/24px/24px and mobile gaps of 12px/18px/18px, without changing type or hiding first-screen results; Chromium measurements matched the targets.
- [x] Verify quiet layered snowfall on homepage/report only, mobile density reduction, pause/resume, hidden-document pause, reduced-motion behavior, pointer transparency, accessibility, and no duplicate animation loop. The native button toggled from “Pause snow” to “Resume snow”; reduced-motion and visibility behavior passed the controller checks.
- [x] At 320, 390, 1024, 1366, 1440 and 1920 CSS px plus a 200%-zoom-equivalent viewport, verify no overflow, obscured content, first-screen regression, keyboard/click interference or console errors; capture settled screenshots and provide a local preview. The native control is keyboard-focusable with visible focus; trusted Enter/Space activation was not independently exercised.
- [x] Verify export page and generated/downloaded 1600 × 900 PNG remain snowfall-free; run regressions, lint, targeted formatting and Avanti validation. `node --test` passed 114/114, lint passed with zero warnings, targeted Prettier passed, and `npx prettier --check --end-of-line auto .` passed. The default format check reports 46 Windows line-ending warnings; do not normalize unrelated files. Preserve the four hosted checks as open.

Screenshots: `test-results/prompt13/homepage-desktop-1440x900.png`, `report-desktop-1440x900.png`, `report-mobile-320x568.png`, `report-mobile-390x844.png`, and `report-zoom-equivalent-640x384.png`. The preview at `http://127.0.0.1:4173/report.html?fixture=sample` was stopped after approval. Trusted Enter/Space activation was not independently exercised.

Prompt 14 Victorian Specter favicon — keep Block 9 in progress:
- [x] Verify all seven replacement assets: `favicon.ico` is a valid 32×32 24-bit DIB frame; all six PNGs have valid chunk CRCs and match 16, 32, 48, 180, 192 and 512 square dimensions.
- [x] Preserve filenames and metadata; confirm manifest/HTML references and that `scripts/share.mjs` does not generate icon assets.
- [x] Run targeted favicon/reference regressions (7/7), lint (zero errors/warnings) and Avanti validation (9 done, 1 in progress, 1 planned).
- [x] Commit favicon assets, push `ui/winter-polish`, open PR [#3](https://github.com/earlgreyhot1701D/a-gitmas-carol/pull/3) against `main`, and verify GitHub Actions `test` passed. After Shara approved merge, `main` received the merged changes; GitHub Actions passed on the merge commit and Vercel automatically deployed. No manual deploy.

Prompt 16 snowfall visibility — keep Block 9 in progress:
- [x] Apply exactly the three approved particle layers and increase computed density by approximately 15%, retaining the existing mobile ratio, caps, ivory tone and edge weighting. At the targeted 390×844 mobile and 1440×900 desktop viewports, controller tests observe 10 and 56 particles respectively.
- [x] Preserve pause/resume, reduced motion, hidden-document pause, accessibility, single-loop behavior, performance limits and the export exclusion; no animation-architecture change.
- [x] Run targeted snowfall tests (2/2), lint (zero errors/warnings) and Prettier with automatic line-ending handling; update decision/status/Avanti evidence.
- [x] Commit `e9ace3b`, push `ui/snow-visibility`, and open [PR #4](https://github.com/earlgreyhot1701D/a-gitmas-carol/pull/4) against `main`. GitHub Actions `test` and Vercel preview checks passed. Preview: https://a-gitmas-carol-git-ui-snow-vi-e7463c-earlgreyhot1701ds-projects.vercel.app. Direct requests redirect to Vercel login, so visual review remains access-gated. Do not merge or manually deploy.

Prompt 16A snowfall distribution and density — keep Block 9 in progress:
- [x] Verify `randomX()` uses edge weighting for values below 0.20 and uniform viewport distribution at/above 0.20; deterministic inputs 0.199 and 0.20 confirm edge and viewport positions.
- [x] Increase the current rounded/capped Prompt 16 particle count by a further 10%, preserving mobile reduction, existing caps, layer appearance, architecture and safeguards. Controller tests observe 11 mobile and 62 desktop particles at 390×844 and 1440×900.
- [x] Run targeted distribution/density/controller regressions (2/2), lint (zero errors/warnings) and targeted Prettier with `--end-of-line auto`; Avanti precheck passed.
- [x] Commit `f875dc5` and push to the existing PR; GitHub Actions `test` and Vercel preview checks passed. Updated preview: https://a-gitmas-carol-git-ui-snow-vi-e7463c-earlgreyhot1701ds-projects.vercel.app. Direct requests redirect to Vercel login; no visual inspection was performed.
- [ ] Stop for Shara's visual approval. No merge or production deployment.

Prompt 17 — Block 9 remains in progress:
- [x] Check viewport-scaled counts, flake diameters, mobile brightness, soft foreground and preservation of existing positions on resize in the controller test; coordinated wind uses time-based movement.
- [x] Check pause/resume, visibility, reduced motion, accessibility and export exclusion regressions; a 16ms frame renders without the former throttle.
- [x] Apply mobile-only navigation clearance, artwork scaling and headline wrapping styles; desktop rules remain unchanged. Actual 320px/390px layout and first-screen usability remain unverified.
- [x] `node --test test/snowfall.test.js test/t7.test.js test/t8.4.test.js` PASS 16/16; lint and targeted Prettier with `--end-of-line auto` PASS; Avanti validation PASS.
- [x] Commit `c36a430`, push and open PR #5; GitHub Actions and Vercel checks passed. Automatic preview: https://a-gitmas-carol-git-ui-final-w-2335ee-earlgreyhot1701ds-projects.vercel.app. No browser automation, local server or production deployment.
- [x] Shara approved the Prompt 17 visual refinements on 21 December 2026. Battery performance was not independently tested.
- [ ] Complete the remaining hosted analytics and privacy/security acceptance checks; keep Block 9 open.

## T10 | Manual entry review | P5

Independent after T6. Review ENTRY.md and actual card with Shara. Flag missing checks. Never post, automate participation or mark entry submitted on her behalf.


T8 correction. Exercise actual form submission and sample export URL, monitor duplicate submissions and verify separate data for concurrent users. Treat live verification as pending. For code-search results omitting `repository.archived`, use only a request-local positive-ID/full-name join to the eligible, same-canonical-owner public listing; any mismatch, contradiction or otherwise eligible unverifiable hit is rejected, with partial status where verification is incomplete. Test fragment access is blocked until every visibility, owner, fork, path and allowlist gate passes.
Before trusted preview, verify both Git and Vercel ignore rules exclude environment files, credential files, artwork masters, press and private references, and local test artifacts. Verify the hosted `api/carol.js` dependency closure includes `src/reading.js` and `src/readings.json` with all 24 deterministic stories. Keep AI disabled and the provider adapter disconnected.

Block 8 About refinement (P7, P9): keep About collapsed by default and synchronize the approved copy from `partials/about.html` into homepage and report. Preserve the existing legal copyright line and synthetic fixtures. Verify the author WebP is the cropped original illustration without the screenshot surround, has meaningful alt text and a 1px antique-gold circular border, and renders at 80px desktop / 64px mobile. Check responsive layout, keyboard access, exact privacy copy and no donation links; capture expanded desktop/mobile screenshots. Audit analytics against current Vercel vanilla-HTML instructions without installing packages or changing the integration; record likely causes and leave hosted verification pending.

P9 future checks. Cover sparse, empty, active, partial and unknown data, adversarial names, invented claims, malformed choices and hopeful closings. Confirm one curated voice, disclosure, zero sample and export calls, maximum one inference attempt, timeout fallback, kill switch and atomic hard cap under concurrent traffic. No paid calls until cap proof.
Release decision: retain all 24 deterministic stories and keep AI disabled. Provider selection, provider terms/privacy and competition review, spending ceiling and kill switch, AI disclosure, and provider-specific verification are deferred future work, not prerequisites for this AI-off release. They remain mandatory before any future provider activation; do not weaken or remove those safeguards.


P9 offline. Confirm 75 to 110 words for all combinations and singular, zero, many, partial and unavailable reports. No blame, invented experiences or unknown counts presented as zero. Test bad output, wrong slot, timeout, disabled selector, no secrets, zero repeated calls and a single closing. Confirm matching report and PNG copy. Before provider activation require reviewed terms, confirmed zero overage enforcement and matching disclosure before submission.
P9.1 Check all eligible combinations, incomplete and Between only data, singulars, equivalent sums, sample parity, timeout, exhausted quota, malformed and hostile responses. Prove zero default traffic and no visitor strings on the wire.
P9.2 Exercise both response forms through the adapter. Reject oversized, repeated, nested, unknown, misordered, missing and additional IDs. Time live requests separately from offline replay.
Check a sole message content response and reject multiple choices, invalid primary responses and the observed misplaced joke.

## Block 8.6 Navigation and sharing (P4/P5/P7; T5/T6/T7/T9)

Implement compact About navigation at the upper right of the homepage and report; the report also has an upper-left “← Home” link. Returning Home clears the current in-memory report and uses the clean `/` URL without a username or previous report.

Replace the footer disclosure with one native About dialog sourced from `partials/about.html`, shared identically by both pages. Verify the approved copy, portrait, privacy disclosure, Clew Labs link and no donations. Test closed-by-default behavior, accessible title, explicit close, Escape, focus containment and return to the opener. Verify that long content scrolls within the viewport on mobile.

Add the same prominent “Share my Carol ↗” button beneath username/year and in Christmas Morning. Both open one “Share your Carol” dialog. The responsive preview must use the existing export renderer and current report model, with no second GitHub request or duplicated drawing implementation. Provide Download PNG, supported native file Share, Copy caption and Copy Gitmas link, plus the exact privacy reminder from PRD.md. Copy Gitmas link must copy only `https://gitmas.lol`. Use the approved caption for real reports; sample preview and caption must explicitly identify fictional sample data. Clipboard failures are visible; native-share cancellation is silent. Do not post automatically or add a new dependency, storage surface or tracking event.

Christmas Morning action order: solid-gold Share my Carol; outlined Revisit a project only for the existing verified safe link; understated Try another username. Preserve empty/unavailable alternatives, story disclosure, sample identity and blessing. Verify the export remains exactly 1600 × 900 and contains none of the new UI controls.

For the approved sample-caption correction, assert the exact sample caption in PRD.md and the unchanged live caption. Preserve the sample label and fictional-data reminder in the sharing dialog, and the dated sample identification in the exported PNG; do not add the dialog caption or controls to the image.

Run local browser QA with all external requests blocked for complete, sample, empty, partial and unavailable reports. At 320×568, 390×844, 1024×768, 1366×768, 1440×900, 1920×1080 and a 200%-zoom-equivalent CSS viewport, verify first-viewport content, no horizontal overflow, clipped dialog or focus loss, and keyboard accessibility. Mock supported/unsupported `navigator.canShare` and `navigator.share`, `AbortError`, clipboard success/failure, and PNG download; never transmit or publish a report. Capture desktop home navigation, desktop and mobile report first viewports, desktop/mobile share dialogs, mobile About dialog, Christmas Morning actions and actual PNG. Run `node --test` and Avanti validation; leave Block 8 in progress pending independent acceptance.

T8.3. Build twice in isolation. Verify metadata, viewport, UTF8, layout, assets, About, sitemap and robots. Test analytics scope and disabled inference with synthetic settings. Review the public file inventory. Live analytics payloads, hosting logs and domain remain T9 checks.
T8.3 short phones. At 320 by 568 CSS pixels the username field and submit control must be fully visible without horizontal scrolling.
T8 repository preparation. Verify the approved GitHub description is exactly 350 ASCII bytes, with no BOM or trailing newline, in both `.github/description.txt` and remote metadata. Verify the authenticated owner login, public visibility and absence of refs before adding an HTTPS origin locally only if one is absent. Check relative links, license scope, clean sample startup, offline tests and ignored secrets. Existing remotes must not be modified. No pushes without explicit review.

T8.4 Experience and Clarity. Keep the current homepage headline and CTA; retain only the approved P1 introductory copy. The form helper reads exactly “Public individual accounts only. See About for privacy and AI details.” Keep the AI state and data-handling disclosure in About. Keep the Christmas Edition art, font families, layout and existing report dialogue. Add the three exact supporting lines in P4 and separate accessible information buttons beside the three headings and Between Ghosts. Each tooltip must explain the UTC snapshot/ranges or capped default-branch search accurately, and use the exact approved copy plus P4 accuracy notes. Verify pointer hover, keyboard focus, Enter, Space, Escape, touch click and outside dismissal; assert `aria-label`, `aria-describedby`, `aria-controls`, `aria-expanded` and `role=tooltip`. Position from the actually available `document.documentElement.clientWidth`, not `window.innerWidth`/`100vw`; keep every tooltip inside that width with at least 8 CSS pixels of clearance on each side. Do not add information controls to the PNG export.

Investigate the prior touch probe with request interception that allows only the loopback preview origin and blocks every external request. Await local font readiness and image decoding before sampling positions; before each synthetic touch, assert `elementFromPoint` is the intended tooltip trigger/surface or a deliberately selected blank dismissal target and confirm its position is stable. Track anchor activations and attempted external requests. Verify opening/tapping the tooltip, outside dismissal on blank content, and scrolling with the tooltip open never activates repository links. If a probe's hit target differs from the intended element, record it as an automation-coordinate error; make an application change only for a reproduced interaction defect. Set the report's closing heading, reflection and verified-action label to the exact P4 copy, preserving story disclosure, safe-link validation and empty/unavailable alternatives. Test complete, empty, partial and unavailable fixtures. Verify the six required widths (320, 390, 1024, 1366, 1440 and 1920), first-viewport usability, alignment, typography and no overflow; capture settled desktop/mobile images including an open tooltip. Run `node --test` and Avanti validation. No classification/backend/AI changes, credential access, live calls, deployment, commit, push or Block 9.

## Block 8.5

Verify all 24 local readings against the P9 length and voice rules. Exercise priority boundaries, Between alone, mixed activity, unknown counts, search gaps and unavailable results. Require stable selection, sample and fixture parity, exact excerpt reuse, a single closing blessing and no provider traffic. Review the rendered report and downloaded image before acceptance.
