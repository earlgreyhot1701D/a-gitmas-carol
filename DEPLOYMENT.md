# Vercel Hobby | Selected

Use the project root. See STATUS.md for implementation evidence and pending approvals.

For hosted milestone B, use the Other preset, repository root as project root and public as output. Keep api/carol.js at repository root under api. Keep assets/art PNG masters, press and specs outside public. Use public/art WebP in the browser and public/social for the generic preview.

Set SITE_ORIGIN to the stable public HTTPS origin with no path. For production canonical metadata, the required value is `https://www.gitmas.lol`; verify the Vercel Production/Preview setting manually and change it only with owner authorization. The current variable applies to both environments. Build command on Vercel: node scripts/share.mjs "$SITE_ORIGIN"
Keep GITHUB_TOKEN in server environment only. Restrict preview credentials to trusted builds. Check account plan, GitHub quotas and abuse controls before opening live lookups. Keep a sample available when the API is unavailable.

Verify the homepage, API, error states, image download, About links, canonical, sitemap, robots and public social image on preview. Confirm production origin and eligibility for Hobby for this personal gift before production release. Keep entry posting manual.


Canonical production origin: https://www.gitmas.lol; https://gitmas.lol remains the approved sharing link. Future fallback: https://gitmas.clewlabs.org. No environment, domain or deployment change is authorized in this block.

Public repository earlgreyhot1701D/a-gitmas-carol. Use main for production. Feature branch, checks, pull request, trusted preview, explicit user approval, merge. Do not publish automatically. Start with the Vercel project URL. Add gitmas.lol only after deployment approval; use gitmas.clewlabs.org only as a future fallback with confirmed DNS access. Do not purchase anything. No paid add ons.

Verify the homepage Vercel Web Analytics hook in a trusted preview using the Hobby allowance. No custom tracking, personalized payloads or paid analytics services.


T8. A hosted request requires both GITMAS_LIVE=1 and server GITHUB_TOKEN. Leave disabled pending approved integration verification. The loopback server always uses offline mode. P9 stays off until provider, privacy, hard total cost ceiling and emergency shutdown have evidence.

8.3. Keep GITMAS_AI unset or 0. Server release clearance remains locked in src/productionEditor.js pending provider approval, account and pricing checks, license, privacy and spend enforcement. No Cloudflare credentials needed on preview. Disable GITMAS_AI and redeploy to stop selection after a future release. Revoke the dedicated token for immediate shutdown. Never expose secrets to untrusted previews. Confirm analytics payloads on a trusted hosted build before enabling public traffic.

Count direct visits and the explicitly enumerated trusted external HTTPS origins in `public/analytics.js` only. `public/analytics.js` trims a trusted referrer to its bare origin plus `/` before the provider script loads; the intended payload excludes paths and queries, but future provider behavior cannot be guaranteed. Unlisted origins are excluded. Query strings, fragments, report and export are excluded. Review screenshots privately before publishing any evidence. Never publish environment files, logs or test artifacts. For a future AI release, update disclosure and attribution together with the release lock.

Shara approved expanding discovery to safely supported HTTPS referring origins. The currently served Vercel script reads `document.referrer` separately from the `beforeSend` event and can include stored attribution data; do not assume URL redaction sanitizes the referrer. Load analytics only after the clean-page checks, the referrer trim, an exact check of the trimmed value and when the provider attribution storage is absent. Recheck those conditions before each pageview, reject custom events, and fail closed if storage cannot be read. Full referring paths are intentionally excluded; GitHub referral attribution is limited. The exact trusted-origin list limits coverage; arbitrary external hosts remain excluded because hostnames can themselves contain personal identifiers. This safeguard relies on the currently inspected provider script; independently verify the hosted payload and recheck when the provider changes. Vercel's published Hobby pricing does not include UTM parameters. Keep query-string visits excluded; do not enable paid features.

Prompt 22 independently reported security review: the reviewed GitHub token had public-data read access only, no observed private-repository, write, administrative, organization or additional account permissions, and expires 18 January 2027. Its exact correspondence with the deployed secret is unverified. The review reported a protected Vercel secret, no publicly exposed credential variables, approval for external PR deployments, authenticated previews, shared Production/Preview credential and GitHub API quota, and AI unset with application safeguards keeping AI off. Live reports require valid credentials; the sample remains independent.

For one independently reported successful `octocat` invocation, Vercel returned HTTP 200; the inspected entry had no application-generated log messages, credentials, authorization headers or request bodies, but infrastructure outbound GitHub API addresses contained the username. The inspected report had no repositories or files; failed-request logging was not inspected. A GitHub referral navigation returned HTTP 200; controlled replay with transmission blocked showed a sanitized origin, but the live transmitted body was not captured. Twelve trusted origins are supported, unlisted sources excluded, and future provider-script behavior cannot be guaranteed. Battery performance was not measured. Shara accepts these limitations for release.

Before a trusted preview, confirm `.gitignore` and `.vercelignore` both exclude `.env*`, `*.pem`, `*.key`, `.vercel/`, `assets/art/`, `press/`, `references/`, `test-results/`, `playwright-report/`, `test/screenshots/`, `node_modules/` and generated `carol.json`. The public WebP assets under `public/art/` remain included. The API function imports `src/report.js` and its story dependencies; keep `src/reading.js` and `src/readings.json` available so the full reviewed deterministic library is bundled with `api/carol.js`.

Preview command, from the linked repository root after trusted Preview settings are confirmed:

```powershell
vercel deploy --yes --target=preview
```

This explicitly targets a Preview deployment. The project must already be linked and retain the Other preset, root project directory, `public` output directory, build command `node scripts/share.mjs "$SITE_ORIGIN"`, and a Preview `SITE_ORIGIN` configured as the approved HTTPS origin without a path. This command is prepared only; it has not been run.
