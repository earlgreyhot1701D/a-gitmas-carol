# Risk register

| Risk | Likelihood | Impact | Control and proof |
|---|---|---|---|
| Token or private data exposed | Low | Critical | Server boundary, inspect responses and logs, T2 T8 |
| Misleading totals | High | High | Reconciliation, partial flags, T2 T3 |
| API limits or timeouts | High | High | Budgets, retry guidance, sample, T8 |
| Cross user data | Medium | Critical | Request isolation, T8 |
| Hostile names or links | Medium | High | Safe DOM and URLs, T5 |
| Art rights or sponsorship confusion | Medium | High | Provenance review and fallback, T1 T10 |
| Cropped output | Medium | High | Pixel dimensions and mobile QA, T6 T9 |
| Public repository details shared unintentionally | Medium | High | Show current rendered PNG before explicit download/share; keep native share user-initiated, add the approved privacy reminder, and test that no personalized URL is copied |
| Scope drift | Medium | High | IDs, approvals and review, T0 |
| Snowfall distracts from report content or wastes battery | Low | Medium | Keep particles sparse and pointer-transparent, reduce mobile density, stop the animation when hidden or paused, disable it for reduced-motion preferences, and verify responsive screenshots and one-loop behavior in T9 |

Critical unresolved risks block affected releases. Record remaining risk and owner in STATUS. Shara approves scope and entry. Copilot reports evidence.


Shared search quota: ten authenticated searches per minute gives a theoretical five complete two query reports per minute if nothing else uses that quota. Plan for partial reports and a static sample. Verify 429 and 403 handling without load testing GitHub. Check Hobby terms and actual usage limits before public release.


P9 release decision: retain all 24 deterministic stories and keep AI disabled with the production release lock closed. Provider retention, concurrent spend, service failure and disclosure are deferred future activation risks, not blockers while the AI adapter remains dormant. Before any future activation, require reviewed templates, local interpolation, minimal payloads, provider review, a verified hard total cap, emergency shutdown and deterministic fallback. No live AI is configured.


P9. Measure against the USD 5 campaign limit including all test traffic before future provider activation. No network inference is configured for this release. Never enable a paid or unverified account. Missing metadata, unavailable AI and partial search must preserve the visitor experience.
P9.1 A configuration flag cannot enforce a spending ceiling. Keep production disconnected; before any future activation verify provider terms/Free plan, model license, contest review, disclosure and privacy. Fail locally on errors and quota exhaustion.

8.3. Local tests cannot verify hosted logs, shared request limits or analytics payloads. Confirm these on trusted preview. A free account can change plans. Keep the independent release lock closed until costs are enforceable.

8.6. A report card contains public repository details, and a native share sheet may hand the PNG to another app. Keep the image visible for review, share only after explicit user action, label synthetic samples, never add personalized URLs or automatic posting, and preserve clear download/copy failure feedback.
