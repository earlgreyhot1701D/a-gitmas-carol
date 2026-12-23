# Prompt 22: Give the Ghost of Commits Yet to Come a personality

Read AGENTS.md, README.md, PRD.md, DECISIONS.md and STATUS.md first.

Save this prompt as prompts/22-future-ghost-empty-state.md.

## Objective

Developers who do not use TODO or STUB comments should still receive an entertaining visit from the third ghost.

The current completed search with zero results says:

"No marks found in the search."

Replace that dialogue with:

"No TODOs. No STUBs. Either remarkable discipline or excellent concealment."

## Requirements

1. Inspect the existing storytelling, report and export logic.
2. Change only the dialogue displayed when a completed search returns zero matching files.
3. Preserve the numerical count of zero.
4. Preserve existing behavior for positive results, partial searches, unavailable searches and API failures.
5. Ensure the new dialogue fits the desktop report, mobile report and exported PNG without clipping or overlapping.
6. Preserve the existing Christmas Morning storytelling logic.
7. Do not expand search markers, change API requests, introduce dependencies or enable AI.
8. Add or update regression tests for the new dialogue and confirm incomplete searches cannot receive it.

## Workflow

* Synchronize local main with origin/main, including the latest README commit.
* Preserve any unrelated local changes.
* Create branch ui/future-ghost-dialogue.
* Implement this approved change directly.
* Run the full regression suite, lint, targeted formatting and Avanti validation.
* Update the relevant documentation and trackers without reopening completed release blocks unnecessarily.
* Commit, push and open a PR for the automatic Vercel preview.
* Provide the preview URL and instructions for viewing the zero result scenario.

Do not merge or deploy to production.
Do not launch a persistent local server or browser automation.
Do not perform unrelated cleanup.

Keep the final report concise.
