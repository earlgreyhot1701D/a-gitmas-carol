# Product contract

P1. Tell a developer the story of public repository activity in 2026. A accepts a GitHub login locally, default earlgreyhot1701D. B offers a labeled username field, Enter or Summon the ghosts, and View sample report without login. Trim spaces and one leading @. Validate on both sides. No visitor credentials. Accept individual accounts. Explain unsupported account types. Keep the approved homepage headline and calls to action. Introductory copy: “Rediscover the projects you left behind, celebrate what you're building, and uncover the promises still hiding in your code.” The form helper says “Public individual accounts only. See About for privacy and AI details.” Keep AI state and data-handling disclosures in About, not the helper.

P2. Capture one UTC instant per report. Use one internal reportYear setting, initially 2026. All year references in product behavior use this setting. Clamp to the final UTC instant of that edition after December. The edition year must not be later than the UTC year of the resulting snapshot. Never roll over automatically. Keep campaign dates fixed. Keep only public repositories owned by that account. Exclude forks and archived repositories before classification and code matching. Do not expose them in examples, links, exports or Christmas Morning. Reconcile examined totals using aggregate exclusions only, fork first if both flags apply. Classify by last push, never imply personal authorship. Count every examined repo once. Exclude missing, future and outside the edition year timestamps with reasons. Use elapsed complete UTC days. Present 0 through 30, Between 31 through 60, Past 61 or more. Newest first, ties by full name. Later pushes can obscure 2026 history. This is a snapshot, not historical reconstruction.

P3. Yet to Come overlaps those categories. Search TODO and STUB on default branches for the public account. Intersect matches with the public owned repository allowlist after removing forks and archives. Before reading match fragments, require explicit public visibility, canonical owner, non-fork status, a supported path and allowlist membership. Require positive numeric repository ID and full-name joins to the same request's eligible repository listing. A search result may omit `archived`; only then may a matching verified listing with `archived === false` supply that fact. Reject ID/name/owner mismatches and contradictions; mark otherwise eligible unverifiable hits partial. Do not rely on the unsupported `is:public` code-search qualifier. Do not apply the last push date restriction to this independent search. Count distinct matching files, never add this number to repo totals. Use the conservative fragment rules in ARCHITECTURE.md. Describe results as likely marker files. Explain heuristic limitations. Deduplicate by repo and path. Provide safe links. Never claim a complete task count or date the comments to 2026. Show partial or unavailable explicitly.

P4. Present the approved opening exactly as `"On the {ordinal day} of {month}, three spirits came calling."` followed by `"Being an account of the repositories of {username}, in the year {reportYear}."`, with ordinal day and month words generated from the UTC snapshot. Preserve the exact UTC snapshot only in report metadata. Include three illustrated ghosts with deterministic lines, up to ten rows per ghost, totals independent of displayed rows, Between count, exclusions and How the ghosts decide. Indicate truncation. Preserve the existing first-viewport content while refining the report header spacing: desktop gaps are 16px from username/year to Share, 24px from Share to the opening, and 24px from the opening to the gold divider; mobile gaps are 12px, 18px and 18px respectively.

Use `Sample Report | A Gitmas Carol` as the browser title for sample and other fictional fixture reports, and `Report | A Gitmas Carol` for live reports, including the parent tab when a live report is embedded. Never include a username or report data in titles.

Keep the existing dynamic ghost dialogue and add these distinct, permanent supporting lines beneath the headings:
* Ghost of Commits Past: “The projects you meant to return to.”
* Ghost of Commits Present: “The work keeping your keyboard warm.”
* Ghost of Commits Yet to Come: “The promises you left in your code.”

When a completed TODO/STUB search finds zero files, Ghost of Commits Yet to Come says: “No TODOs. No STUBs. Either remarkable discipline or excellent concealment.” Keep the displayed count at zero. Do not use this line for partial or unavailable searches, and do not change positive-result dialogue or Christmas Morning.

Place a subtle brass-outlined information button beside each ghost heading and the Between Ghosts label. Buttons need accessible names, tooltip relationships, keyboard focus, Enter/Space activation, Escape and outside dismissal. Tooltips must remain within the actually available viewport area, excluding scrollbars, with at least 8 CSS pixels of clearance on both sides. They use the existing dark-glass, ivory and brass palette and never appear in the PNG export. Use these exact explanations, with the accuracy notes shown:
* Past: “Repositories whose last push was more than 60 days ago, within this year's ledger. Perhaps one deserves another look. Ages use elapsed UTC days from the report's snapshot.”
* Present: “Repositories updated within the past 30 days. A glimpse at what's holding your attention. Ages use elapsed UTC days from the report's snapshot.”
* Yet to Come: “Files containing TODO or STUB comments in eligible public repositories. A starting point for deciding what comes next. Search is limited to default branches and 100 results per marker; conservative matching and indexing can miss results.”
* Between Ghosts: “Repositories last updated 31 to 60 days ago. Still resting. Too early to haunt you. The category uses elapsed UTC days since the latest push at the report snapshot.”

Christmas Morning keeps the existing report story and disclosure. Its heading is “Christmas Morning”; add the exact reflection “The best part of a second chance is that you get to choose what happens next.” The verified action is labeled “Revisit a project” and continues to use the first existing verified file, sorted by repo then path, through the existing safe-link validation. If no verified action exists, preserve the existing empty/unavailable alternative and do not invent a repository or personal fact. Never imply a failure means zero.

P5. Save image downloads a dedicated 1600 × 900 PNG locally. Show username, year, three ghosts, dialogue, counts, Between and up to three concise examples each. Default to names and counts only for files, omit source snippets. Include gitmas.lol on personalized share images and understated antique-gold clewlabs.org at the bottom left of both sample and live exports; retain gitmas.clewlabs.org as the future fallback. Preserve the Between count and Christmas Morning closing without overlap or clipping. Preview before sharing. No automated social actions.

Block 8.6 sharing. Place a prominent “Share my Carol ↗” action beneath the report username/year and before the ghost panels, plus the same action in Christmas Morning. Both open one accessible dialog titled “Share your Carol” with a responsive preview produced by the existing export renderer, Download PNG, native Share when file sharing is supported, Copy caption and Copy Gitmas link. Do not fetch GitHub data again, duplicate rendering code, add tracking, persist new data, or post automatically. Copy Gitmas link copies only `https://gitmas.lol`. For live reports show “Your card includes public repository details. Review it before sharing.” Every non-live fixture route is a fictional sample: identify it as such in the share dialog, caption, image and download filename, use “This sample card contains fictional repository details, not your GitHub activity.” as its reminder, and do not use first-person real-report copy.

Use this approved caption for real reports, exactly:

> Three ghosts inspected my GitHub repositories.<br>
> Apparently, I have unfinished business. 🎄👻
>
> Summon yours at https://gitmas.lol
>
> #AGitmasCarol

For sample reports, visibly identify fictional sample data in the preview and use sample-specific copy that does not imply the results belong to the visitor. Use truthful attribution only after Fusion work.

Use this approved sample-sharing caption exactly:

> A little Christmas preview of what your GitHub<br>
> ghosts might have to say. 🎄👻<br>
> <br>
> Summon yours at https://gitmas.lol<br>
> <br>
> #AGitmasCarol

P6. B accepts POST /api/carol with a JSON username. B serves a reviewed synthetic sample labeled “Sample report · 15 December 2026 UTC” from public/sample.json without a live API call. No real account attribution. Only the explicit sample action opens this fixture. A real submission must display its own report or a recoverable error. Support retry, another username and sample from recoverable failures. Preserve successful sections. No persistent visitor report store or personalized analytics. Add Vercel Web Analytics in Block 7 and verify in Block 9 using its Hobby allowance without usernames, repository names, code fragments or report payloads. Verify provider logs before privacy promises.

Approved discovery expansion is limited to direct visits and explicitly trusted external HTTPS origins. Trim any path or query from a trusted referrer before the provider script loads. Unlisted origins remain excluded; never send a pageview if provider attribution storage is present or unreadable. Reject custom events and recheck privacy gates for every pageview. Hosted payload verification remains open.

Approved Prompt 13 snowfall: create a quiet Victorian winter evening using small ivory particles with varied opacity, size, speed and gentle horizontal drift. Use two or three depth layers, sparse central reading areas, reduced mobile density, no layout shift, and no distracting brightness or effects. Keep it pointer-transparent and `aria-hidden`; provide an accessible pause/resume control, pause while the document is hidden, and disable animation for reduced-motion preferences. Do not animate `export.html` or downloadable artwork. Use native browser capabilities only; do not add dependencies, network requests or tracking.

Prompt 16 visibility refinement: make the existing snowfall immediately recognizable while retaining the sophisticated Victorian atmosphere, ivory color and edge weighting. Apply the approved three-layer radius/speed/opacity/drift values and raise particle density by approximately 15% while preserving the existing mobile-to-desktop density ratio, caps and all accessibility/performance safeguards. Do not change the animation architecture or add symbols, libraries, layout, typography, artwork or favicon changes.

Prompt 16A distribution refinement: retain the existing snowfall layers and spread the scene beyond the edges by using edge weighting for 20% of particles and uniform viewport distribution for 80%. Increase the current Prompt 16 particle count by a further 10%, preserving the existing proportionally reduced mobile density, caps and safeguards. No visual or technical changes outside snowfall distribution and count.

Prompt 17 supersedes prior snowfall density and appearance values: target 120–150 desktop and 35–45 mobile particles, scaled to viewport, with three depth layers, 1–4 CSS pixel diameters, slightly brighter mobile flakes, coordinated wind and occasional softly focused foreground flakes. Use time-based animation on each animation frame; retain particles across viewport resizes and preserve motion, visibility, accessibility and export safeguards. On mobile, separate the homepage divider from navigation, modestly enlarge hero artwork where space allows, and improve headline wrapping without overflow or changing desktop layout.

Deferred: commit messages, authentication, private repos, database, social integrations. Never write to GitHub.


P7 and P8. SHARING.md defines the About links and public sharing behavior. The canonical production origin is https://www.gitmas.lol with https://gitmas.clewlabs.org reserved as a fallback. Preserve the approved apex-domain sharing link and caption copy.

P7 About. Open About from a restrained “About ⓘ” button into an accessible dark-glass dialog. Use one shared source, `partials/about.html`, for identical content on the homepage and report; do not retain a redundant footer disclosure. Use native dialog behavior where supported, explicit close controls, Escape, contained keyboard focus, and focus return. Preserve the approved copy:

> I keep telling my repositories I'll come back. This Christmas, three ghosts came to check.
>
> Inspired by Charles Dickens, A Gitmas Carol is a Christmas gift for developers, an opportunity to rediscover old projects, celebrate recent work and revisit unfinished ideas.
>
> **Your privacy**
> - No GitHub sign in required.
> - Only public repositories are examined.
> - Your story is selected from 24 handcrafted readings.
> - No AI service processes your report.
> - Vercel Web Analytics helps us understand homepage traffic.
> - You decide whether to share your results.
>
> A Gitmas Carol uses your GitHub username to retrieve public information from GitHub. Our application does not intentionally write your username or report contents to application logs. Our hosting provider, Vercel, may record your GitHub username in infrastructure request metadata when communicating with GitHub.
>
> We use limited homepage analytics to understand how visitors discover the site. Report and export pages are excluded from analytics. Selected referring websites may be recorded by origin without their full page paths.
>
> The ghosts have excellent manners.
>
> **L. Cordero**<br>
> Creator of A Gitmas Carol<br>
> Clew Labs (https://clewlabs.org)

Use the approved original at `public/art/author.webp` as an 80px desktop / 64px mobile circular portrait with a thin antique-gold border. Crop away the screenshot's white surround and navy frame while preserving the original illustration. Do not change legal copyright attribution or synthetic fixtures. Do not add donation links.

Block 8.6 navigation and actions. Put “About ⓘ” at the upper right on the homepage and report; the report also has “← Home” at upper left. Home navigates to `/` without a submitted username or prior report. In Christmas Morning, order actions as solid-gold Share my Carol, outlined Revisit a project when its existing verified safe action is available, then a text-only Try another username link. Preserve existing empty/unavailable alternatives, story disclosure and closing blessing.

## P9. A Christmas gift for developers

Give developers a moment of recognition and a laugh. The three ghosts tell a story about public repositories. The amount of visible activity says nothing about a person's worth or the rest of their year. No registration, payment, subscription or email required. Keep Clew Labs in About. Omit donation links from the app and DEV article.

Retain the Christmas Edition design, existing opening, three ghosts and action. The homepage supporting line is “Rediscover the projects you left behind, celebrate what you're building, and uncover the promises still hiding in your code.” Add “A Christmas gift for the people who make things. With love, from Clew Labs.” Keep the headline, calls to action, form and sample easy to find on phones.

### Christmas Morning

One curated voice. No tone picker. Aim for 75 to 110 words of warm Victorian wit, an affectionate roast and a hopeful ending. Let the spirits be ridiculous. Never shame a person or treat an unfinished marker as a broken promise. Stay gentle for sparse or missing activity. Preserve “God bless us, every commit.” exactly once and keep the verified action separate.

The existing deterministic model owns all facts, counts, links, date boundaries and unknown states. Never infer identity, gender, motives, effort, ability, employment, accomplishments, authorship, purchases or personal experiences. Even plausible inventions fail acceptance. No claim of completing or abandoning a project. Distinct matching files are not task counts. Preserve lower bounds and missing data.

### Optional AI direction

Use a server prompt to choose a sequence of reviewed passages by ID. The server provides only eligible IDs, edition year, public aggregate counts and coverage states. Keep names, login, source, paths, comments, commits, personal data and credentials out of the prompt. The model never writes display text or determines facts. Bind verified numbers and optional eligible repository display names locally as plain text. Reject every unrecognized, incompatible, repeated or missing choice. Require a hopeful ending. Never interpolate untrusted content as instructions. If no safe sequence is available, use the existing deterministic story. Keep the report and export usable regardless of AI availability.

Before submission disclose the use of AI, the provider and the data sent when enabled. Identify AI assisted passages truthfully. Preview a short approved excerpt in the share image from the same story. Saving again, viewing samples and rerendering must incur zero calls.

### Future provider activation safeguards (deferred)

$5 USD total across this entire gift campaign for AI inference, including testing, concurrent instances and retries. No monthly reset or automatic top up. Default off. At most one bounded attempt per successful report, no automatic retries. Require a verified enforceable spending ceiling covering worst case outstanding charges before any paid call. A local counter, alert or prompt cannot enforce this. No paid call if price, quota, budget state or enforcement is uncertain. Use a server kill switch. On refusal, failure, timeout, invalid output or exhaustion use deterministic copy without delaying core results. Do not add paid infrastructure.

Provider selection, privacy terms, competition review and cost enforcement are deferred future work. Every safeguard above remains mandatory before any future provider activation. They are not release gates while AI selection remains disabled. No inference or paid traffic is authorized by this decision.


P9 implementation note. The gift is fully readable with local selection. The model can only select passages after provider clearance. The existing article title is editorial. Public activity alone cannot prove technical debt, promises or personal accomplishments.
Release decision, 20 December 2026: retain all 24 reviewed deterministic stories. AI selection stays disabled for this release; preserve the dormant adapter and release lock.
## P9.1 Christmas Morning
One voice. The spirits may tease the code, never the developer. Choose scenes from public totals only. Keep counts, claims and display text local. Distinct matching files are possible markers, never obligations. No prose generation. Keep the same quotation in report and export.

## Block 8.5 Christmas Morning

For this release the local reading replaces the numeric recap and four slot assembly for ordinary reports. Reviewed stories run 75 to 110 words. The middle paragraph supplies the export quote. The closing blessing remains separate. Keep the provider locked. Existing valid provider ID tests exercise the dormant path only.

Apply the first matching rule using full totals. Unavailable coverage selects The Broken Telegraph. Other incomplete coverage or unknown totals select The Unfinished Chapter. All four counts at zero select The Empty Ledger. At least eight possible marker files select The List. At least five Past repositories and at least twice the combined Present and Between count select The Forgotten Workshop. The symmetric Present rule selects The Overworked Spirit. Any remaining mix of Past and Present selects The Returning Visitor. Otherwise use The Quiet Christmas. These titles describe fictional scenes. They do not establish user intent, hours worked or actual project history.

Choose one of three scenes deterministically from the year, family and totals. No identity or repository text enters the selection. The same input yields the same reading. No inference call is needed.
