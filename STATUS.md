# Delivery tracker

| Block | Check | State | Evidence and remaining risk |
|---|---|---|---|
| 0 Precheck | T0 | done | Precheck accepted. Fusion Standard, Spec 1.2 and tracker vocabulary verified. Account settings remain T8 and T9. |
| 1 Art review | T1 | done | Owner approved public display of existing WebP artwork, icons and social preview. Source masters remain private; the MIT code-license boundary and bundled SIL Open Font License terms are unchanged. Static silhouette checks passed independently at 320 and 390 px; final third-party-rights and sweepstakes/entry clearance remain T9/T10 checks. |
| 2 Repositories | T2 | done | Native Node implementation; `node --test test\\t2.test.js` PASS 10/10 on Node v24.11.1. Public-owner filtering, deduplicated totals, year clamp, UTC age bands and sorting verified with fixtures. No live GitHub request; live availability/quota remain for T8. A full fifth page is explicitly partial. |
| 3 Search | T3 | done | Mocked T3 suite PASS 10/10; combined T2/T3 regression PASS 20/20. Two marker calls, 100-hit limits, allowlist intersection, conservative matching and partial/unavailable status verified. Live GitHub availability and quotas remain for T8. |
| 4 Story | T4 | done | Correction PASS; reportYear later than snapshot UTC year is rejected at classification and report assembly; valid 2026 year-end clamp remains. Victorian opening is deterministic and exact UTC snapshot remains in metadata. Full `node --test` regression PASS 33/33. |
| 5 Local report | T5 | done | Block 5 approved. Fresh Chromium captures at 320x568, 390x844, 1024x768, 1366x768, 1440x900 and 1920x1080 plus empty/partial 390x844; every measured viewport had no horizontal overflow. Visually inspected viewport and full-page PNGs in `test-results/block5-visual/`. Targeted `test/t5.test.js` PASS 10/10; full suite PASS 87/87. Exact opening remains in the model; rendered first sentence plus separate username/year follows the approved non-repetition refinement. |
| 6 Export | T6 | done | Block 6 approved. Christmas Edition export composition and row-divider correction are reconciled here; superseded pending-approval text is removed. |
| 7 Homepage | T7 | done | Homepage, synthetic sample route, About links and Vercel Analytics hook completed. Submitted usernames never enter report URLs or fixture identity; sample export uses public/sample.json; sample-only homepage return is present. 58/58 T2–T8 regressions pass. |
| 8 Hosted adapter | T8 | in_progress | Owner-approved local initial commit preparation. Exactly 105 eligible project files were staged and reviewed; no credentials or personal contact patterns were found in included files, and `.env`, source masters, `press/` and `references/` are excluded. Owner approval for public display of existing WebP artwork, icons and social preview is recorded; MIT code scope and font terms are preserved. `node --test` PASS 87/87; Avanti CLI PASS with 11 steps (8 done, 1 in progress, 2 planned). HTTPS `origin` is configured; no push or deployment. Hosted privacy, provider, spending, disclosure and release checks remain pending. |
| 9 Release QA | T9 | planned | Pending |
| 10 Manual entry review | T10 | planned | Pending |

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
- [ ] Confirm hosting configuration and inspect browser/provider logs.
- [ ] Verify browser and provider logs in trusted preview before public release.
- [ ] Obtain independent acceptance before Block 9.

### P9 future work, no new Avanti ID

- [x] Specify gift positioning, one voice, grounding and USD 5 total limit.
- [x] Audit the Christmas Morning passage sets for unsupported personal claims and implications of forgetting, promises or undivided attention; regression coverage rejects those claims across complete, partial, unavailable and empty data.
- [x] Implement the offline deterministic story and optional reviewed-ID-only selector with rejection of free prose/incompatible IDs and bounded timeout fallback; full offline suite PASS 78/78.
- [x] Reuse the selected excerpt in the report and export; the synthetic sample contains the same excerpt and closing without inference.
- [x] P9.1: add offline theme and scene selection, selector variation coverage, mocked Cloudflare adapter contract and tests; dry run matched all 15 package files, apply completed, full `node --test` PASS 82/82.
- [x] P9.2: accept Cloudflare native arrays and JSON-string arrays under the same exact four-slot validation; keep the 1500 ms cutoff and local fallback. Independent diagnostics recorded: 10 Cloudflare probes, about 41 Neurons. Revised-prompt replay of live replies accepted Llama synthetic at 4264 ms and 445 ms and personal aggregate at 424 ms. Granite synthetic was valid at 784 ms; personal aggregate was invalid at 4135 ms. Full `node --test` PASS 84/84.
- [x] Block 8.3 staging reconciliation: repeated build passed; Chromium 320x568, 390x844 and 1440x900 checked sample, home and export with no horizontal overflow; 320 submit bottom 438 and sample 556. Text inventory and disposable `.gitignore` checks passed. Offline analytics guard tests passed. No app or DEV donations found. Full `node --test` PASS 87/87.
- [ ] Select and approve a provider; activation remains disabled pending provider and privacy/competition review.
- [ ] Prove the enforceable USD 5 total spending ceiling, zero-overage protection and kill switch before any provider call.
- [ ] Verify user-facing disclosure accurately identifies the provider and data sent before any provider activation.
- [ ] Verify hosting configuration and provider logs; no hosting or live checks performed in this offline update.

### Block 9 Release QA

- [ ] Complete release review.
- [ ] Verify gitmas.lol deployment target and gitmas.clewlabs.org fallback without domain changes.
- [ ] Verify analytics sends no personalized report data or custom events.
- [ ] Record T9 evidence and outstanding risks.

### Block 10 Manual entry review

- [ ] Review manual entry with owner.
- [ ] Record T10 evidence and outstanding risks.
