# Canonical and report-title corrections

Independent browser QA is complete. Verdict: READY WITH MINOR LIMITATIONS. Shara approves the Clew Labs export attribution. Continue on PR #6 and preserve uncommitted tracker evidence.

Align canonical URLs with the actual production destination `https://www.gitmas.lol`. Inspect `SITE_ORIGIN`, sharing build configuration, metadata and sitemap first. If a Vercel environment variable change is required, report the exact manual action; do not hardcode a workaround or modify environment settings.

Replace the sample browser title with `Sample Report | A Gitmas Carol`. Give live reports appropriate titles without exposing usernames or report details.

Preserve current analytics privacy filtering; do not expand collection. Document that full referring paths are intentionally excluded and GitHub attribution remains limited. Do not claim successful external attribution.

Record independent QA accurately: 116/116 tests passed, no launch blockers, Clew Labs PNG attribution and direct analytics payload verified, and the full GitHub referral path suppressed. Reduced-motion device verification and actual social-platform preview remain outstanding. Retain manual PNG and native sharing evidence.

Run applicable regressions, lint and formatting; validate Avanti. Commit and push to PR #6; mark it ready for review when checks pass. Do not merge or manually deploy. No new features, redesign, unrelated cleanup, local servers or persistent background tasks.
