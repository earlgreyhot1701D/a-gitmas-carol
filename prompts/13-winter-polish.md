# Prompt 13: Atmospheric snowfall and report header refinement

Shara approves bringing previously deferred snowfall into
scope and correcting the cramped report header.

Read AGENTS.md and relevant project specifications.
Follow the established project workflow.

Create branch ui/winter-polish from current main.

Preserve all existing functionality, artwork, typography,
storytelling, GitHub integration and privacy protections.

TASK 1: REPORT HEADER SPACING

Inspect public/report.css.

The current .share-report has zero bottom margin and
.opening-line has zero margin.

Improve the vertical rhythm of the report header.

Desktop targets:
16px between username and share button.
24px between share button and opening sentence.
24px between opening sentence and gold divider.

Mobile targets:
12px, 18px and 18px respectively.

Adjust responsively where necessary to preserve existing
first screen content visibility.

Do not enlarge typography or redesign the header.

TASK 2: ATMOSPHERIC SNOWFALL

Add subtle continuous snowfall to the homepage and report.

Creative direction:
A quiet Victorian winter evening.
Elegant, cinematic, restrained and atmospheric.
Preserve the existing warm brass and candlelit identity.

Use small ivory particles with varied opacity, size,
falling speed and gentle horizontal drift.

Create subtle depth using two or three particle layers.
Keep snowfall sparse in central reading areas.
Avoid oversized snowflakes, emoji, glitter, flashing,
excessive brightness or cartoon effects.

Technical requirements:

Use lightweight canvas or performant CSS animation.
Avoid layout shifts and unnecessary DOM elements.
Use pointer-events: none and aria-hidden.
Respect prefers-reduced-motion.
Provide an accessible, visually understated pause and
resume control.
Pause when the document is hidden.
Reduce particle density on mobile.
Avoid unnecessary CPU and battery use.
Preserve all click targets, scrolling and keyboard access.
Do not animate exported images or downloadable artwork.
Do not apply snowfall to export.html.
Do not alter analytics or collect additional data.

Preserve the existing static sharing build pipeline.
Update source partials where applicable.

TASK 3: VERIFICATION

Run all existing tests. Baseline 111 passing.
Add relevant regression tests.
Run lint and formatting checks.

Verify at widths:
320, 390, 1024, 1366, 1440 and 1920.

Confirm:
No horizontal overflow.
No obscured content.
No regression in first screen visibility.
No interference with sharing or image downloads.
Reduced motion and pause controls work.
No duplicate animation loops or console errors.

Capture screenshots and provide a local browser preview
for Shara to evaluate the actual animation.

Update applicable specifications, ACCEPTANCE.md,
DECISIONS.md, STATUS.md and Avanti per AGENTS.md.
Archive this prompt.

Do not change the favicon yet.
Do not change environment variables.
Do not deploy or merge.
Do not close Block 9.

Stop for visual approval after implementation and QA.
Keep reporting concise.
