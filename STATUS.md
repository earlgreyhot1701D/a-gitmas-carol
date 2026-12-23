# Delivery tracker

| Block | Check | State | Evidence and remaining risk |
|---|---|---|---|
| 0 Precheck | T0 | done | Precheck accepted. Fusion Standard, Spec 1.2 and tracker vocabulary verified. Remaining account/release checks are carried into T9. |
| 1 Art review | T1 | done | Owner approved public display of existing WebP artwork, icons and social preview. Source masters remain private; the MIT code-license boundary and bundled SIL Open Font License terms are unchanged. Static silhouette checks passed independently at 320 and 390 px; final third-party-rights and sweepstakes/entry clearance remain T9/T10 checks. |
| 2 Repositories | T2 | done | Native Node implementation; `node --test test\\t2.test.js` PASS 10/10 on Node v24.11.1. Public-owner filtering, deduplicated totals, year clamp, UTC age bands and sorting verified with fixtures. Product owner records independent acceptance of live GitHub integration at Block 8 closure. A full fifth page is explicitly partial. |
| 3 Search | T3 | done | Mocked T3 suite PASS 10/10; combined T2/T3 regression PASS 20/20. Two marker calls, 100-hit limits, allowlist intersection, conservative matching and partial/unavailable status verified. Product owner records independent acceptance of live GitHub integration at Block 8 closure. |
| 4 Story | T4 | done | Correction PASS; reportYear later than snapshot UTC year is rejected at classification and report assembly; valid 2026 year-end clamp remains. Victorian opening is deterministic and exact UTC snapshot remains in metadata. Full `node --test` regression PASS 33/33. |
| 5 Local report | T5 | done | Block 5 approved. Fresh Chromium captures at 320x568, 390x844, 1024x768, 1366x768, 1440x900 and 1920x1080 plus empty/partial 390x844; every measured viewport had no horizontal overflow. Visually inspected viewport and full-page PNGs in `test-results/block5-visual/`. Targeted `test/t5.test.js` PASS 10/10; full suite PASS 87/87. Exact opening remains in the model; rendered first sentence plus separate username/year follows the approved non-repetition refinement. |
| 6 Export | T6 | done | Block 6 approved. Christmas Edition export composition and row-divider correction are reconciled here; superseded pending-approval text is removed. |
| 7 Homepage | T7 | done | Homepage, synthetic sample route, About links and Vercel Analytics hook completed. Submitted usernames never enter report URLs or fixture identity; sample export uses public/sample.json; sample-only homepage return is present. 58/58 T2–T8 regressions pass. |
| 8 Hosted adapter | T8 | done | Closed under explicit owner approval with documented deferred verification. Owner-reported independent acceptance: live GitHub integration; navigation and sharing; editorial storytelling; About and privacy disclosure; analytics event delivery; inspected analytics payload limited to homepage URL, empty referrer and script version. The credentialed manifest link is applied in the shared head and generated homepage; generated-build regression passes. AI remains disabled and its adapter locked. `node --test` PASS 105/105. Independent local QA for Block 8.6 is owner-reported passed; responsive and mocked-sharing evidence remains recorded above. Four production checks remain unchecked under T9. No deployment, credentials, commit or push. |
| 9 Release QA | T9 | done | Prompt 22: production verification completed; Shara accepted the limitations recorded below. PR #6 merged as `ef172406ec53b74c33af8ad618c70d09e4c8c5ce`, GitHub Actions passed and Vercel automatically deployed it. Full regressions PASS 118/118. Earlier historical evidence: local QA passed: prior `node --test` 107/107; focused release/accessibility/sample/share checks 38/38; repeated isolated build; static asset/metadata checks; Git/Vercel exclusion and tracked-filename checks; README local links, LICENSE and deployment docs reviewed. Prompt 12 quality pass: `npm run lint` PASS (0 errors, 0 warnings), `npm run format:check` PASS, `node --test` PASS 111/111. The import-safe local server passes homepage, TTF/ICO/Web Manifest MIME and encoded traversal checks; with `node_modules/` moved aside, the homepage, sample report and sample export each returned HTTP 200 and startup logged `/`. `.gitignore` excludes `node_modules/`. Public repository was merged into `main`; Vercel preview deployments existed, while production deployment and custom-domain verification then remained outstanding. Commit `b19901b` was pushed to `quality/release-pass`; [PR #2](https://github.com/earlgreyhot1701D/a-gitmas-carol/pull/2) was open. Prompt 13 local evidence: `node --test` PASS 114/114, lint PASS (0 errors/warnings), targeted Prettier PASS, and full `npx prettier --check --end-of-line auto .` PASS; the default Windows check reports 46 line-ending warnings. Chromium confirmed header gaps 16/24/24px desktop and 12/18/18px mobile, no overflow/console errors/external requests at six widths and 640×384 zoom-equivalent, and snow pause/resume, visibility pause and reduced-motion behavior. Shara approved the visual polish on 20 December 2026; screenshots remain in `test-results/prompt13/`, and the local preview server was stopped. Trusted Enter/Space activation was not independently exercised. Four hosted/production catchup checks were then unchecked. No credential contents or external services were accessed in that earlier local QA. |
| 10 Manual entry review | T10 | planned | Pending |

### Follow-up: Future ghost zero-result dialogue (P4/P5; T4/T5/T6)

This approved, narrow post-release copy refinement does not reopen the completed release block or change Avanti step states.

- [x] Archive Prompt 22 and revise the product and acceptance requirements before implementation.
- [x] Add regression coverage for exact completed-zero dialogue, unchanged zero count, incomplete-state exclusion and wrapped, non-overlapping PNG layout; focused T4/T5/T6 tests PASS 33/33.
- [x] Implement the dialogue and fixture update only; leave positive-result, partial/unavailable, Christmas Morning and API behavior unchanged.
- [x] Run full offline regressions PASS 122/122, `npm run lint` PASS, targeted Prettier with `--end-of-line auto` PASS, Avanti PASS (10 done, 1 planned), and `git diff --check` PASS. No local server or browser automation; visual confirmation remains for the PR preview.
- [x] Commit `66e2c0e` and push the branch; open the PR against `main`. Vercel preview is ready at https://a-gitmas-carol-git-ui-future-d3a179-earlgreyhot1701ds-projects.vercel.app/report.html?fixture=empty. Visual review remains pending; do not merge or deploy.

Current production follow-up, 21 December 2026: production acceptance is recorded below. Earlier unchecked tasks and release-status statements are historical where superseded by this closeout; unverified observations remain limitations, not passes.

### Prompt 22 final release (Block 9; P6/P7; T7/T9)

- [x] Confirm PR #6 targets `main`, is mergeable and green, and its remote head is `b9f47ec`; fast-forward the clean feature checkout. Avanti precheck: 9 done, 1 in progress, 1 planned.
- [x] Record Shara's independently reported Claude security verdict SAFE WITH DOCUMENTED LIMITATIONS and accepted release limitations in `DEPLOYMENT.md`; neither the reviewed token's correspondence to the deployed secret nor failed-request logging was verified.
- [x] Preserve Shara's earlier reported device reduced-motion, social preview, PNG download, native sharing, analytics dashboard activity, visual approval and updated `SITE_ORIGIN` evidence.
- [x] Add the approved public privacy disclosure to About and README and regenerate the homepage. Focused About/build regressions PASS 8/8; shared-partial parity, dialog labeling and scrollable styling are checked. Production About was open and scrollable within a 403×720 viewport, with focus on the labeled close control.
- [x] Run `node --test` PASS 118/118, `npm run lint` PASS, targeted Prettier with `--end-of-line auto` PASS, `git diff --check` PASS and Avanti PASS (9 done, 1 in progress, 1 planned).
- [x] Push final PR #6 head `1a4efcc6ce0ddf84b2d7cbc2e7c949750cd1e9af`, confirm it targets `main`, is mergeable and all GitHub/Vercel checks pass, and perform a head-guarded merge. Merge commit `ef172406ec53b74c33af8ad618c70d09e4c8c5ce`; GitHub Actions [run 50974395808](https://github.com/earlgreyhot1701D/a-gitmas-carol/actions/runs/50974395808) passed.
- [x] Confirm the merge-commit Vercel status succeeded and production alias inspection identifies the same READY production deployment. No manual deployment.
- [x] Verify production homepage HTTP 200, apex 308 redirect to `https://www.gitmas.lol/`, canonical and Open Graph URLs, sitemap, public 1200×630 PNG, manifest, favicon and the public privacy wording. About opened in the production browser; its labeled close control received focus and its dialog fit and scrolled.
- [x] Open the production sample and verify title `Sample Report | A Gitmas Carol`. Submit one bounded public live report and observe rendering, with both parent and embedded titles `Report | A Gitmas Carol`. Production report and export HTML exclude the analytics script; deployed analytics, export and snowfall scripts match source after line-ending normalization. The export source includes `clewlabs.org`; the live report's snow control toggles pause and resume.
- [x] Verify production API GET returns 405 with JSON content type, `Cache-Control: no-store` and `X-Robots-Tag: noindex`; success-path headers are covered by prior production evidence and current source/tests rather than a second live lookup.
- [x] Shara accepts the limitations in `DEPLOYMENT.md`: provider metadata may include usernames; Production/Preview share GitHub quota; the independently reviewed token expires 18 January 2027, but its correspondence to the deployed secret is unverified. Live reports require valid credentials, while the sample is independent. Battery performance, failed-request logging, and future provider behavior are unverified. Only 12 trusted referral origins are supported, unlisted sources are excluded, and a GitHub referral returned HTTP 200 with sanitized contents seen in transmission-blocked replay; its actual live transmitted body was not captured.
- [x] Close Block 9 under Shara's acceptance; keep Block 10 planned. This evidence is recorded in a documentation-only follow-up PR; no further production test or deployment is implied.

### Canonical and report-title corrections (Block 9; P4/P7/P8; T5/T7/T9)

- [x] Preserve uncommitted hosted acceptance evidence and verify Avanti vocabulary and the active branch.
- [x] Inspect sharing build and public production metadata: canonical, social image URLs, robots and sitemap currently use `https://gitmas.lol`; production redirects to `https://www.gitmas.lol`. The sharing build derives these from `SITE_ORIGIN`, which exists in Vercel for Production and Preview; its current value was not retrieved.
- [x] Record Shara's independent browser QA: READY WITH MINOR LIMITATIONS; 116/116 tests passed; no launch blockers identified; Clew Labs PNG attribution and direct analytics payload verified; full GitHub referral path suppressed. Shara approves the attribution. Existing owner-reported PNG save and native sharing evidence is preserved.
- [x] Regenerate sharing artifacts for the canonical origin and add sample/live nonpersonal titles; focused regressions PASS 25/25, including the parent tab for live reports and a nonproduction build origin.
- [x] Run `node --test` PASS 117/117, `npm run lint` PASS, and targeted Prettier with `--end-of-line auto` PASS. The separately reported 116/116 result above is the independent review.
- [x] Validate Avanti: 9 done, 1 in progress and 1 planned; `git diff --check` passes.
- [x] Commit and push the corrections as `0cac2b2`; GitHub Actions and Vercel passed on that revision, and PR [#6](https://github.com/earlgreyhot1701D/a-gitmas-carol/pull/6) was marked ready for review.
- [x] Owner-reported: Shara updated the Vercel `SITE_ORIGIN` configuration. The stored value was not independently read, and production metadata must be rechecked after the next separately authorized production deployment.
- [x] Owner-reported manual verification by Shara, 21 December 2026: reduced motion passed on a physical device; social preview passed; PNG download and native sharing passed. These were not independently repeated.

### Discovery analytics and export attribution (Block 9; P5/P6; T6/T9)

- [x] Preserve uncommitted hosted acceptance evidence and create `feature/discovery-analytics`; Avanti precheck passed (9 done, 1 in progress, 1 planned).
- [x] Record Shara's manual confirmations: PNG saved, native sharing succeeded, and production analytics dashboard activity was observed. These are owner-reported, not independently verified here.
- [x] Inspect official Vercel documentation and the currently served script. Raw referrer is read separately from `beforeSend`, and stored attribution can enter the payload; UTM parameters are not included on Hobby.
- [x] Execute the production Vercel script in an isolated synthetic VM with its network transport intercepted: the request body included the full synthetic referrer path despite `beforeSend`, and a synthetic stored user ID was included. No analytics request was sent.
- [x] Implement the fail-closed subset: direct visits and 12 enumerated trusted HTTPS origins only, with exact origin-only referrers; reject paths, queries, flags, custom events and stored/unreadable provider attribution. Recheck gates on each pageview.
- [x] Execute the actual currently served Vercel script with the new loader and intercepted synthetic requests. Direct visits and four tested trusted origins sent only the synthetic homepage, origin and script version; paths, unlisted hosts and stored identifiers sent nothing, and later stored IDs/custom events sent no additional payload. No analytics event was transmitted.
- [x] Direct homepage analytics payload privacy: PASS, owner-reported. Shara inspected the Vercel preview in browser DevTools and observed only `o` (clean preview homepage), `r` (empty) and `sv` (0.1.3); no additional payload fields.
- [ ] Verify external referrer attribution in the hosted preview for the remaining trusted origins. GitHub navigation is confirmed below; no other origin has been checked with a real visit. Automated tests cover six of the 12 trusted origins and reject sensitive paths and queries; the other six origins are not individually covered.
- [ ] General discovery for unlisted websites, production payload privacy, deployed credential scope, provider logs and protection against provider-script changes remain open.
- [x] Earlier preview access attempt redirected this browser to Vercel login. The signed-in Vercel CLI's documented `curl` command can generate an automation bypass credential and was not run.
- [x] Add bottom-left `clewlabs.org` to the shared export renderer; synthetic sample/live canvas-call tests retain the Between count, site attribution and closing.
- [x] Run `node --test` PASS 116/116, `npm run lint` PASS, targeted Prettier with `--end-of-line auto` PASS, and Avanti PASS (9 done, 1 in progress, 1 planned). An initial lint equality warning was corrected and the checks rerun.
- [x] Inspect synthetic sample and live-model canvas exports in a server-free browser fixture using the existing renderer, locally embedded approved art/fonts and mocked fixture data. Both encoded as 1600×900 PNGs. The sample attribution bounds were x=56–141 and y=878–894, separate from the closing at x=662–938 and y=841–870; visual inspection found no clipping or overlap. Actual visitor reports were not used.
- [x] Commit and push the attribution, limited discovery and acceptance evidence; open draft PR [#6](https://github.com/earlgreyhot1701D/a-gitmas-carol/pull/6). Its Vercel preview completed at https://a-gitmas-carol-git-feature-di-a8e000-earlgreyhot1701ds-projects.vercel.app. General discovery and remaining hosted privacy checks remain outstanding; keep Block 9 open.

### Trim trusted referrers (Block 9; P6; T7/T9)

- [x] Confirm the gap: a real click from PR #6 supplied the full GitHub path and no analytics request was made.
- [x] Trim trusted referrers to their origin before the provider script loads; keep all other exclusions.
- [x] `node --test` PASS 117/117 and lint PASS.
- [x] Run the new code on the hosted preview after a real PR click, with sending blocked: the captured body had only the homepage, script version and `https://github.com/`.
- [x] Confirm a live request from a deployed build containing this change (`ee145c9`): a real click from PR #6 reached the hosted preview, and the first page load made a `/_vercel/insights/view` request that returned HTTP 200.
- [x] Verify origin sanitization through a controlled replay of the deployed code on that page with transmission blocked: the captured body held only the preview homepage, script version 0.1.3 and `https://github.com/`, with no username or path.
- [ ] Payload verification limitation: the request body actually transmitted by the live visit was not independently captured. The replay is supporting evidence, not a capture of that request.

## Task checklist

### Block 0

- [x] Review official docs, risks, limits and plan.
- [x] Reconcile to one active PRD and confirm tracker states.

### Block 1

- [x] Seven PNG and WebP pairs, cover and preview sizes checked.
- [x] Visual identity, transparent corners and absence of bundled fonts or external logos checked.
- [x] Static silhouette checks passed independently at 320 and 390 px on ink. Responsive page verification is deferred to T5.
- [x] Record generation source, intended uses and pending permissions in assets/README.md.
- [x] Owner approved public display of existing WebP artwork, icons and social preview; source masters remain private, MIT stays code-only and bundled font terms remain unchanged. Third-party-rights and sweepstakes/entry clearance remain assigned to T9/T10.

### Block 2 Repositories

- [x] Retrieve up to five 100-item pages; enforce public visibility and exact owner identity.
- [x] Exclude private, forked and archived repos before classification; reconcile unique examined repos and aggregate reasons.
- [x] Classify missing/future/prior-year timestamps and elapsed UTC day bands; apply year-end clamp and deterministic sorting.
- [x] Run focused T2 node:test coverage: 10/10 passed; live GitHub availability and quotas remain for T8.

### Block 3 Search

- [x] Filter and deduplicate marker files using approved conservative fragment rules.
- [x] Record T3 evidence: T3 10/10 PASS; combined T2/T3 20/20 PASS; live calls and live quota remain deferred to T8.

### Block 4 Story

- [x] Preserve eligible search allowlist independently from activity-date classification.
- [x] Build deterministic report model with accurate totals and capped display rows.
- [x] Implement separate deterministic narrative copy and verified Christmas Morning action.
- [x] Test complete, partial and unavailable states; unavailable must not imply zero.
- [x] Run all T2/T3/T4 fixture regressions: 32/32 passed; no live API requests.
- [x] Record authenticated search integration as a required T8 pre-live check.
- [x] Record T4 evidence; live authenticated integration remains an outstanding T8 risk.
- [x] Reject reportYear later than snapshot UTC year while preserving valid year-end clamping; use exact snapshot in metadata and deterministic Victorian opening; all regressions pass 33/33.

### Block 5 Local report

- [x] Implement compact masthead, hierarchy, full ghost names and first-viewport layout.
- [x] Replace timestamp placement and technical main-result warnings with approved methodology and shared partial notice.
- [x] Add clean complete, empty and partial presentation fixtures with accurate dates, names and singular/plural copy.
- [x] Add mobile ghost summary links and compact portrait layout.
- [x] Verify 320 x 568, 390 x 844, 1024 x 768, 1366 x 768, 1440 x 900 and 1920 x 1080 viewport/full-page screenshots.
- [x] Capture complete-fixture Chromium viewport/full-page PNGs at all six sizes and measure no horizontal overflow at each; visually inspect representative 320, 390, 1366 and 1440 images, plus empty and partial 390 x 844.
- [x] Run revised T5 and all prior regression checks; validate both trackers.
- [x] Record revised evidence and outstanding risks; Block 5 visual approval received.
- [x] Correct mobile clipping through exact CDP viewport emulation and visually inspect 320 x 568 and 390 x 844 PNGs.
- [x] Apply the shared partial-results notice and unknown-versus-confirmed-zero copy.
- [x] Bundle Cinzel, Fraunces, Cormorant Garamond, Source Sans 3 and IBM Plex Mono locally with verified OFL licenses.
- [x] Verify 683 x 384 zoom-equivalent layout, keyboard focus and final regression suite.
- [x] Align desktop heading areas and verify unavailable shared notice by targeted screenshot.
- [x] Apply the Christmas Edition masthead, ghost heading, dialogue, data, metadata and star ornament typography.
- [x] Compare exact mobile and desktop captures visually against the approved Christmas Edition reference.
- [x] Remove redundant username/year repetition from the displayed introduction.
- [x] Reduce desktop heading-to-dialogue spacing while preserving aligned columns.
- [x] Reconcile the superseded Block 5 conditional-approval and Block 6 pending-approval boxes with their existing approved records.

### Block 6 Export

- [x] Export a fixed 1600 x 900 PNG preview/download locally.
- [x] Include gitmas.lol on personalized share images; retain clewlabs fallback in specifications.
- [x] Record T6 evidence and outstanding risks.
- [x] Generate and inspect the 1600 x 900 Christmas Edition PNG and direct 560 x 315 feed resize.
- [x] Restore equal columns, contain sizing, gold dividers, row separators, UTC dates and split footer.
- [x] Reconcile the superseded Block 6 pending-visual-approval box with the existing approval record.

### Block 7 Homepage

- [x] Build homepage, sample and About.
- [x] Add Vercel Web Analytics with no custom personalized payloads.
- [x] Verify homepage and synthetic sample routes locally.
- [x] Remove submitted username substitution and report query parameters.
- [x] Make sample export load public/sample.json with synthetic identification.
- [x] Add sample-only homepage return and verify SHARING markers.
- [x] Record T7 evidence and close Block 7.

### Block 8 Hosted adapter

- [x] Apply approved repository-preparation package after all 10 manifest entries matched in dry run.
- [x] Run full offline regression suite: `node --test` PASS 87/87.
- [x] Initialize local Git `main` only; set local `user.name` and GitHub noreply email after verifying authenticated login and numeric user ID.
- [x] Verify `.env` is ignored with `git check-ignore` without reading it; no credential values were displayed.
- [x] Create empty public GitHub repository using the exact 350-byte ASCII description; verify public visibility, matching description and zero refs, then add HTTPS origin locally because none existed.
- [x] Record owner approval for public display of existing WebP artwork, icons and social preview; exclude source masters, press and personal references; preserve MIT code-license scope and font terms.
- [x] Stage exactly 105 reviewed files; verify no credentials, `.env`, personal contact details, private references or excluded assets are staged.
- [x] Run full offline suite: `node --test` PASS 87/87; Avanti CLI PASS with one active step and Block 8 still in progress.
- [x] Enforce canonical individual lookup, JSON errors, request budget and cancellation.
- [x] Connect submission, preserve memory only report through export and distinguish sample.
- [x] Authoritative checkout regression suite passed 67/67; browser opened the homepage, synthetic sample report and sample export.
- [x] Restarted local preview; verified homepage, sample report, sample export and `/sample.json` return 200; export canvas is 1600 x 900 and loads the dated sample without API resources.
- [x] Offline API response matrix verified: GET 405, text POST 415, malformed JSON 400, valid JSON POST 503; every response includes no-store/noindex headers.
- [x] Check concurrent instances, quota, partial pages, header, 12 second deadline and retry.
- [x] Remove unsupported `is:public`, join absent archive metadata only to the same request's verified positive-ID/full-name/canonical-owner listing, reject mismatches before fragment access, and mark unverifiable eligible hits partial.
- [x] Keep `searchAllowlist` in the internal T4 model but omit it from hosted JSON serialization; assert both it and repository lookup data are absent from the response.
- [x] Record owner-reported independent authenticated retest: 4 calls, 83 repositories examined, 7 TODO hits, 40 STUB hits and 5 unique verified files.
- [x] Run focused T3/T8 tests (24/24) and full offline regressions (72/72).
- [x] Run and record Avanti CLI validation for this correction; `node "$HOME\projects\avanti-clew\project-cli.js" check .` PASS, 11 steps, exactly one in progress.
- [x] Block 8.4: update PRD, DESIGN, ACCEPTANCE and DECISIONS with the approved scope and copy.
- [x] Block 8.4: update only the approved homepage supporting copy; retain headline and CTA.
- [x] Block 8.4: add ghost supporting lines and accessible viewport-safe tooltips with accurate UTC/search coverage.
- [x] Block 8.4: update Christmas Morning heading, reflection and safe-action label; preserve story and no-action states.
- [x] Block 8.4: test all four report fixtures, keyboard activation, Escape, touch activation/dismissal, contrast, typography, overflow and first-viewport layout at six widths.
- [x] Block 8.4: capture settled desktop/mobile screenshots, including an open tooltip; full `node --test` PASS 92/92.
- [x] Block 8.4: Avanti CLI PASS; preserve step 9 as `in_progress`.
- [x] Block 8.4 QA follow-up: position tooltips from clientWidth excluding scrollbars; retain at least 8px side clearance. Unit regression distinguishes innerWidth 320 from clientWidth 305; settled 320x568 browser probe confirmed the tooltip stays within 8px of both edges.
- [x] Block 8.4 QA follow-up: investigate touch probe with external requests blocked; assert intended hit targets, no repository-link activation on tooltip interactions/scroll. The earlier stale coordinate shifted from y=205 to y=287 while layout settled and hit the mobile #future summary link; after awaiting fonts/images and verifying the point, tooltip tap, blank dismissal and scroll recorded 0 link activations, 0 popups and 0 external request attempts.
- [x] Block 8.4 QA follow-up: remove AI status from form helper while keeping public-account eligibility and About disclosures. Exact helper text is covered by `test/t8.4.test.js`; About retains AI state and prompt-data disclosure.
- [x] Block 8.4 QA follow-up: `node --test` PASS 92/92; settled local Chrome touch QA at 320x568 PASS with external requests blocked, target checks, no link activation and at least 8px tooltip clearance; Avanti CLI PASS with 11 steps (8 done, Block 8 in progress, 2 planned). Temporary preview and debugger stopped; ports 4173 and 9222 confirmed closed.
- [x] About/privacy refinement: update P7 in PRD, DESIGN and ACCEPTANCE; record owner approval, alternatives and the audit-only analytics decision in DECISIONS.md before implementation.
- [x] About/privacy refinement: replace public author display with L. Cordero and use the exact approved copy and supplied cropped portrait; preserve LICENSE/NOTICE, omit donation links and make no synthetic-fixture edits.
- [x] About/privacy refinement: regenerate the homepage from `partials/about.html`; verify homepage/report parity, collapsed default state, public author details, and 80px desktop / 64px mobile portrait dimensions. The sharing build regression remains repeatable.
- [x] About/privacy refinement: verify 1440x900 desktop and 390x844 mobile, no horizontal overflow, keyboard focus plus Enter/Space disclosure control, and contrast (ivory 16.74:1, brass 10.36:1 on ink).
- [x] About/privacy refinement: capture and inspect expanded About screenshots at `test-results/about/about-desktop-1440-expanded.png` and `test-results/about/about-mobile-390-expanded.png`; external network requests were blocked and none were attempted.
- [x] Analytics audit only: compared `public/analytics.js` with Vercel's plain-HTML quickstart. No analytics code or dependency changed; confirm project enablement, actual hosted script path/request, route registration and logs during trusted preview.
- [x] About/privacy regression: update superseded public-copy assertions; `node --test` PASS 98/98. Preview server stopped; port 4173 is closed.

### Block 8.6 Navigation and sharing (P4/P5/P7; T5/T6/T7/T9)

- [x] Update PRD, DESIGN, ACCEPTANCE, SHARING and RISK with approved navigation, dialog, sharing and privacy behavior.
- [x] Record Block 8.6 decision, alternatives, approval and scoped files before implementation.
- [x] Add compact About/Home navigation and shared-source accessible About dialog; preserve approved content and remove footer disclosure.
- [x] Add shared 1600×900 renderer preview and sharing actions; support sample labeling, native file-share detection, clipboard feedback and safe cancellation.
- [x] Apply Christmas Morning action hierarchy while preserving the verified action and empty/unavailable states.
- [x] Add focused tests for navigation, dialog behavior, caption/link copy, API support/failure cases, sample parity and fixed PNG dimensions.
- [x] Apply the approved sample-caption correction only; exact sample/live copy, dialog disclosure and dated PNG sample identity are covered by focused tests.
- [x] Verify complete, sample, empty, partial and unavailable fixtures at six viewport sizes and 200%-zoom equivalent with external requests blocked.
- [x] Capture required settled screenshots and inspect actual PNG; verify no UI controls are rendered into the image.
- [x] Run `node --test` PASS 105/105; Avanti CLI check PASS (11 steps: 8 done, Block 8 in progress, 2 planned); screenshot inventory and 1600x900 export dimensions verified. Preview server stopped; no temporary browser/server processes remain.
- [x] Close Block 8 under owner-authorized acceptance with explicit deferred release checks; Block 9 is next actionable.

### Block 8 closure and release catchup

- [x] Apply and locally verify the exact credentialed manifest link in the shared head partial and generated homepage.
- [x] Record owner-reported independent acceptance and close Block 8 with the four release checks explicitly deferred.
- [x] Hosted API response headers: production 200, 400, 405 and 415 returned JSON, `Cache-Control: no-store` and `X-Robots-Tag: noindex`; two public live requests were made, one directly and one for the UI.
- [x] Manifest correction in production: credentialed link, valid JSON and public 192px/512px icons with matching dimensions verified.
- [ ] Production analytics confirmation: script and view request observed; Shara reports dashboard activity. Inspect actual request payloads and plan manually.
- [ ] Final production privacy and security checks: provider logs, deployed configuration/credential scope and complete analytics payloads remain unverified; no credential contents were accessed.

### Block 9 Release QA (T9)

- [x] Run regression suite and Avanti validation.
- [x] Verify accessibility, keyboard use, reduced motion, contrast and responsive acceptance; reuse current Block 8 evidence where applicable.
- [x] Verify the synthetic sample remains available when the API fails.
- [x] Verify PNG download and sharing behavior.
- [x] Simulate the production build in an isolated temporary directory.
- [x] Verify favicon, manifest, robots, sitemap and social metadata/assets.
- [x] Verify Git and Vercel exclusions and check tracked file names for credential exposure without reading credential files.
- [x] Review README, LICENSE and deployment documentation.
- [x] Review release risks, preserve all four deferred hosted checks as unchecked, and prepare launch-readiness findings.

### P9 future work, no new Avanti ID

- [x] Product owner accepted Block 8.5 visuals and chose all 24 deterministic stories for this release; AI remains disabled, with the dormant adapter and safeguards preserved.
- [x] Block 8.5 package dry run verified all 14 manifest files and their before-states; applied the approved package only.
- [x] Block 8.5 regressions: `node --test` PASS 95/95, including 24 reachable local readings and sample/fixture parity.
- [x] Block 8.5 rendered sample report on desktop 1440px and mobile 390px. All three story paragraphs match `sample.json`; excerpt and blessing match; paragraph gaps match CSS margins (17.84px desktop, 15.30px mobile); no horizontal overflow.
- [x] Block 8.5 share image verified at 1600x900: the sample excerpt is drawn at y=816 and “God bless us, every commit.” at y=862. Screenshots: `test-results/block8.5/sample-report-desktop-1440.png`, `test-results/block8.5/sample-report-mobile-390.png`, `test-results/block8.5/sample-share-image-1600x900.png`.
- [x] Block 8.5 visual run used synthetic local fixtures only; 0 external request attempts. Temporary preview and browser stopped; ports 4174 and 9224 are closed.
- [x] Specify gift positioning, one voice, grounding and USD 5 total limit.
- [x] Audit the Christmas Morning passage sets for unsupported personal claims and implications of forgetting, promises or undivided attention; regression coverage rejects those claims across complete, partial, unavailable and empty data.
- [x] Implement the offline deterministic story and optional reviewed-ID-only selector with rejection of free prose/incompatible IDs and bounded timeout fallback; full offline suite PASS 78/78.
- [x] Reuse the selected excerpt in the report and export; the synthetic sample contains the same excerpt and closing without inference.
- [x] P9.1: add offline theme and scene selection, selector variation coverage, mocked Cloudflare adapter contract and tests; dry run matched all 15 package files, apply completed, full `node --test` PASS 82/82.
- [x] P9.2: accept Cloudflare native arrays and JSON-string arrays under the same exact four-slot validation; keep the 1500 ms cutoff and local fallback. Independent diagnostics recorded: 10 Cloudflare probes, about 41 Neurons. Revised-prompt replay of live replies accepted Llama synthetic at 4264 ms and 445 ms and personal aggregate at 424 ms. Granite synthetic was valid at 784 ms; personal aggregate was invalid at 4135 ms. Full `node --test` PASS 84/84.
- [x] Block 8.3 staging reconciliation: repeated build passed; Chromium 320x568, 390x844 and 1440x900 checked sample, home and export with no horizontal overflow; 320 submit bottom 438 and sample 556. Text inventory and disposable `.gitignore` checks passed. Offline analytics guard tests passed. No app or DEV donations found. Full `node --test` PASS 87/87.
- [x] Block 8 hosted preflight: `.gitignore` and `.vercelignore` match environment/credential files, artwork masters, press/private references and local test artifacts; none of the checked paths are tracked. `public/art/` remains included.
- [x] Block 8 hosted preflight: traced `api/carol.js` through `src/report.js`, `src/story.js`, `src/morning.js` and `src/reading.js` to `src/readings.json`; all 24 deterministic stories are reachable and neither runtime file is excluded.
- [x] Block 8 hosted preflight: `node --test` PASS 95/95 with live and AI modes disabled; Vercel CLI help confirms the preview target command. No deployment was run.
- [x] Prepare exact trusted-preview command: `vercel deploy --yes --target=preview`; project settings and `SITE_ORIGIN` remain to be confirmed before execution.
- [ ] Trusted preview: verify linked Vercel project settings, final deployment file inventory and the deployed 24-story API dependency bundle.
- [ ] Trusted preview: exercise the hosted API and privacy boundaries; verify no-store/noindex headers, no internal lookup or `searchAllowlist` data in JSON, and no credentials, usernames, repository data or code fragments in browser/server logs.
- [ ] Trusted preview: verify Vercel Web Analytics is limited to the approved clean homepage visits and sends no personalized payloads or custom events; confirm Hobby allowance.
- [ ] Obtain final hosted acceptance before Block 9.
- [ ] Deferred future AI activation: select and approve a provider and complete provider/privacy/competition review; the AI-off release does not require this.
- [ ] Deferred future AI activation: prove the enforceable USD 5 campaign ceiling, zero-overage protection and emergency shutdown before any provider call.
- [ ] Deferred future AI activation: verify provider/data disclosure and provider-specific logs before activation. Preserve the existing release lock until all gates pass.

### Block 9 Release QA

- [ ] Complete release review.
- [ ] Verify gitmas.lol deployment target and gitmas.clewlabs.org fallback without domain changes.
- [ ] Verify analytics sends no personalized report data or custom events.
- [ ] Record T9 evidence and outstanding risks.

### Prompt 12 quality pass

- [x] Correct the local server's path guard, startup URL, MIME types and import behavior; cover homepage access and traversal rejection.
- [x] Add pinned development-only tooling, lockfile, flat lint/format configuration and CI checks without adding runtime dependencies.
- [x] Apply approved lint/readability corrections and remove only code confirmed unused by repository-wide search.
- [x] Update owning specifications, acceptance evidence, decision record, README and the preserved Prompt 12/addendum.
- [x] Run lint, format check, full regressions, Avanti validation and no-dependency sample-route checks; record actual results.
- [x] Review complete diff and status; commit, push and open the approved PR without merging or deploying.

### Prompt 13 approved implementation, visual acceptance and local QA (Block 9; P4/P9; T9)

- [x] Confirm clean `main`, create `ui/winter-polish`, read required project documents, and run pre-change checks: lint PASS, tests PASS 111/111; full formatting check reports 47 pre-existing warnings.
- [x] Record the approved requirements, affected scope, risks, implementation choice and acceptance checks before code; archive the approved Prompt 13.
- [x] Apply report-header spacing targets without enlarging typography or displacing first-screen report content; measured gaps match targets.
- [x] Implement restrained native snowfall on homepage and report only; verify mobile density, pause/resume, reduced motion, hidden-document pause, accessibility, no duplicate loops and no export effect.
- [x] Verify six viewport widths and 200%-zoom-equivalent layout, first-screen content, keyboard focus, no overflow/obstruction/console errors, and capture settled screenshots plus local preview. Trusted Enter/Space activation was not independently exercised.
- [x] Run regression tests, lint, targeted formatting and Avanti checks; preserve all four hosted checks and Block 9 as in progress. `--end-of-line auto` confirms the unchanged repository formatting passes.
- [x] Record Shara's visual approval for Prompt 13; keep T9 open for the four hosted release checks. No favicon artwork was changed.

### Prompt 14 Victorian Specter favicon (Block 9; T9)

- [x] Verify the seven replacement assets' file structure, PNG CRCs, dimensions and Victorian Specter appearance: ICO 32×32/24-bit DIB; PNGs 16, 32, 48, 180, 192 and 512 square.
- [x] Confirm all existing filenames, HTML/manifest metadata and references are preserved; the sharing build does not overwrite icon assets.
- [x] Run targeted favicon/reference regressions (7/7), `npm run lint` (0 errors/warnings) and Avanti validation (9 done, 1 in progress, 1 planned).
- [x] Commit the favicon assets and tracker evidence (`ce209df`), push `ui/winter-polish`, and open [PR #3](https://github.com/earlgreyhot1701D/a-gitmas-carol/pull/3) against `main`. After Shara approved, PR #3 was merged. Local `main` is clean at merge commit `b392e5c89f2e3cdb07b789b6bc8fb9d4930277f3`; GitHub Actions passed on that commit. Vercel automatically deployed; `https://gitmas.lol/` redirects to `https://www.gitmas.lol/` (HTTP 200), and all seven favicon asset hashes match the production files. No manual deployment. Four remaining hosted checks keep Block 9 in progress.

### Prompt 16 snowfall visibility refinement (Block 9; P9; T9)

- [x] Preserve the local documentation commit `0ac523d`; branch `ui/snow-visibility` from local `main`.
- [x] Apply Shara's exact layer values and approximately 15% density increase while preserving mobile proportion, architecture and safeguards. Targeted sample counts are 10 mobile / 56 desktop.
- [x] Run targeted snowfall regressions (2/2), lint (0 errors/warnings) and Prettier with `--end-of-line auto`; update Avanti and record evidence.
- [x] Commit `e9ace3b`, push `ui/snow-visibility`, and open [PR #4](https://github.com/earlgreyhot1701D/a-gitmas-carol/pull/4). GitHub Actions `test` passed; Vercel preview checks passed and deployment completed at https://a-gitmas-carol-git-ui-snow-vi-e7463c-earlgreyhot1701ds-projects.vercel.app. Direct requests redirect to Vercel login; visual review is access-gated. Block 9 remains open. No merge or manual deploy.

### Prompt 16A snowfall distribution and density (Block 9; P9; T9)

- [x] Preserve the current branch and open PR; make only the approved random-X threshold and additional density adjustment.
- [x] Add deterministic distribution-boundary and 390×844 / 1440×900 count regressions; preserve all existing snowfall safeguards. Tests observe 11 mobile / 62 desktop particles; pause/resume, hidden-document, reduced-motion and single-loop assertions still pass.
- [x] Run targeted snowfall tests (2/2), `npm run lint` (0 errors/warnings), targeted Prettier with `--end-of-line auto`, and Avanti precheck.
- [x] Commit `f875dc5` and push to the existing PR; GitHub Actions `test` and Vercel preview checks passed. Preview: https://a-gitmas-carol-git-ui-snow-vi-e7463c-earlgreyhot1701ds-projects.vercel.app. Direct access redirects to Vercel login; no visual inspection was performed.
- [ ] Stop for Shara's visual approval. Do not merge or deploy.

### Prompt 17 final winter refinement (Block 9; P1/P9; T7/T9)

- [x] Implement viewport-scaled snowfall, coordinated wind, soft foreground depth and resize continuity while preserving existing accessibility safeguards; controller tests observe 35/39 mobile and 135 desktop particles and rendering at 16ms.
- [x] Apply mobile-only homepage divider clearance, artwork scaling and headline wrap styles; desktop rules stay unchanged. Actual mobile layout, readability and first-screen action visibility remain unverified.
- [x] Targeted snowfall/homepage regressions PASS 16/16, lint PASS, targeted Prettier with `--end-of-line auto` PASS, Avanti PASS (9 done, 1 in progress, 1 planned).
- [x] Commit `c36a430`, push and open PR #5; GitHub Actions and Vercel checks passed. Automatic preview: https://a-gitmas-carol-git-ui-final-w-2335ee-earlgreyhot1701ds-projects.vercel.app.
- [x] Shara approved the Prompt 17 visual refinements on 21 December 2026. Battery performance was not independently tested.
- [ ] Keep Block 9 in progress; hosted analytics and privacy/security checks remain open.

### Production hosted acceptance — 21 December 2026

- [x] API: PASS for sampled 200, 400, 405 and 415 statuses and their JSON/no-store/noindex headers. Successful report omitted `searchAllowlist`; other error paths were not exercised.
- [x] Manifest: PASS for credentialed homepage link, valid application manifest, public start URL and 192×192/512×512 PNG icons with matching dimensions.
- [x] Social assets: PASS for Open Graph and Twitter metadata, canonical redirect, 1200×630 PNG, favicon, robots.txt and sitemap; URLs resolved without authentication. Actual third-party unfurl was not inspected.
- [x] Sample report and share dialog rendered in production; its 1600×900 PNG encoded successfully and the download control reported starting. The live UI rendered a populated report with a clean parent URL. Saving the file and native sharing were not independently verified.
- [x] Existing offline tests PASS 51/51 across repository/search privacy, hosted API, release, export and sharing checks. No credentials were retrieved or displayed.
- [ ] Analytics: UNVERIFIED. Production loaded the Vercel script and made a `/insights/view` request. Shara reports dashboard activity; request body and actual account plan were not independently inspected. A dashboard/network review must verify no personalized fields are transmitted.
- [ ] Privacy/security: UNVERIFIED overall. Source review and offline tests support public-only filtering; public-file scans found no token references, and the upload allowlist excludes private roots. Deployed credential scope, provider logs, and complete client traffic were not audited.
- [ ] Release verification: Shara reports a saved PNG and successful native sharing; those outcomes were not independently checked. Battery performance remains untested. Block 10 stays planned.

### Block 10 Manual entry review

- [ ] Review manual entry with owner.
- [ ] Record T10 evidence and outstanding risks.
