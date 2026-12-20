# Prompt 12 — Quality Pass

## Approved addendum

PROMPT 12 ADDENDUM: APPROVED QUALITY PASS

Shara approves implementation of Prompt 12 with the following
corrections and safeguards. These instructions supersede any
conflicting instructions in Prompt 12.

The independent review is complete. Proceed directly to
implementation after verifying the repository state and reading
the required project documentation. Do not repeat the planning
exercise unless you discover a material discrepancy.

1. REPOSITORY SAFETY

Confirm main is current and the working tree is clean.
Create and switch to quality/release-pass.
Preserve all existing functionality, visual design, assets,
accessibility, privacy protections and API request budgets.

2. CORRECT TEST BASELINE

The current documented baseline is 107 passing tests, not 87.
Run the baseline before editing.
All existing tests must continue to pass, plus new regression
tests. Do not weaken assertions to accommodate tooling.

3. ERROR HANDLING

Resolve the conflict between instructions 10 and 11.
Retain catch (error) wherever { cause: error } is required.
Remove catch bindings only where genuinely unused.
Preserve existing public error messages and status codes.
Never expose underlying error causes to visitors.

4. LOCAL SERVER

Correct the platform specific path separator.
Ensure importing the server for testing does not start an
HTTP listener unintentionally.
Test valid public paths and directory traversal rejection.
Preserve zero dependency sample operation.
Implement the requested MIME types and homepage startup URL.

5. UNUSED CODE

Search the entire repository before removing drawText,
imageSize or wrapText.
Remove wrapText if deleting drawText leaves it unused.
Do not remove any active functionality.

6. TOOLING

Verify all specified dependency versions exist and are
compatible with Node 24 before installation.
Do not silently substitute versions.
Keep all tooling in devDependencies.
Confirm the local sample still operates without node_modules.

7. FORMATTING

Inventory affected files before formatting.
Respect all exclusions in Prompt 12.
Preserve generated assets, fixtures, HTML, partials and
existing test expectations.
Review the complete Git diff for unintended changes.
Do not introduce unrelated refactoring.

8. DOCUMENTATION AND TRACKERS

Preserve historical evidence in STATUS.md.
Record the current release state accurately:

The repository is public and merged into main. Vercel preview
deployments exist. Production deployment and custom domain
verification remain outstanding.

Keep all four hosted acceptance checks open.
Preserve the existing Avanti schema and progress.
Do not mark Block 9 complete.
Follow AGENTS.md requirements for affected specifications,
acceptance records, decisions and tracker validation.

Save the original Prompt 12 and this approved addendum together
in prompts/12-quality-pass.md.

9. FINAL VERIFICATION

Run and report:

npm run lint
npm run format:check
node --test

Require zero lint errors, zero warnings, clean formatting
and all regression tests passing.

Verify homepage, sample report and sample export return
HTTP 200 without installed dependencies.

Validate Avanti using the existing project instructions.
Review git diff and git status.

10. DELIVERY

Commit the verified changes with this message:

chore: complete release quality pass and portable server fixes

Push quality/release-pass and open a pull request against main.
Wait for GitHub Actions and report the result.

Do not merge.
Do not deploy.
Do not modify Vercel, DNS, domain settings or credentials.
Do not begin Block 10.

If a material blocker arises, stop and report the exact issue.
Otherwise complete the approved scope without additional
confirmation.

CONSERVE TOKENS.
Keep progress messages brief.

## Original Prompt 12

RESUME PROMPT 12: QUALITY PASS
December 20, 2026
Dr. Kahlo review

The original Prompt 12 is supplied below. The previously approved
addendum remains authoritative wherever instructions conflict.

Shara authorizes implementation. The input blocker is resolved.

Continue on quality/release-pass. Retain the verified baseline
of 107/107 passing tests. Do not repeat completed prechecks
unless the repository has changed.

Save these instructions and the previously supplied addendum
together as prompts/12-quality-pass.md.

Read AGENTS.md, README.md, DECISIONS.md and STATUS.md.

Implement only the approved scope. No unrelated refactoring.
No new features. No visual redesign.

Development tooling is approved. The sample must continue
working without installed dependencies.

A. BUG FIXES

1. scripts/local-server.mjs

Replace the hardcoded Windows backslash in the publicRoot
path guard with sep imported from node:path.

Add test/local-server.test.js covering valid public/index.html
access and rejection of directory traversal.

Use path.join for Windows, macOS and Linux compatibility.
Prevent unintended server startup during test imports.

2. Add MIME types:

.ttf          font/ttf
.ico          image/x-icon
.webmanifest  application/manifest+json

3. Change startup logging to the homepage:

http://127.0.0.1:<port>/

B. DEVELOPMENT TOOLING

4. Create package.json with the following configuration:

{
  "private": true,
  "type": "commonjs",
  "engines": {
    "node": ">=24"
  },
  "scripts": {
    "test": "node --test",
    "lint": "eslint .",
    "format": "prettier --write .",
    "format:check": "prettier --check ."
  },
  "devDependencies": {
    "eslint": "10.17.0",
    "@eslint/js": "10.0.1",
    "globals": "17.15.0",
    "prettier": "3.10.3"
  }
}

Verify these exact versions against npm before installation.
Do not silently substitute unavailable versions.

Generate and commit package-lock.json.
Confirm node_modules/ remains in .gitignore.

5. Create eslint.config.mjs using flat configuration.

Apply js.configs.recommended to all applicable JavaScript.

src/, api/, test/:
sourceType commonjs
globals.node

scripts/*.mjs:
sourceType module
globals.node

public/*.js:
sourceType script
globals.browser

Additional rules:

no-var: error
prefer-const: error
eqeqeq: error
curly: ["error", "multi-line"]

Ignore node_modules/.

6. Create .prettierrc:

{
  "singleQuote": true,
  "printWidth": 100,
  "trailingComma": "none",
  "overrides": [
    {
      "files": "*.css",
      "options": {
        "singleQuote": false
      }
    }
  ]
}

Preserve double quotes in CSS because test/t5.test.js
asserts font-family: "Cinzel".

7. Create .prettierignore covering:

node_modules/
package-lock.json
*.md
public/*.html
partials/
public/fixtures/
public/sample.json
avanti.json
public/fonts/
public/art/
public/icons/
public/social/

HTML exclusions are required because test/t6.test.js
matches width="1600" height="900" on one line and
scripts/share.mjs builds from partials.

8. Inventory formatting scope, then run:

npx prettier --write .
npx eslint . --fix

Resolve remaining errors manually.
Run formatting again if necessary.

C. MANUAL LINT CORRECTIONS

9. api/carol.js

Remove unused catch binding at approximately line 138.
Use catch {} only where the error is genuinely unused.

10. src/fetchRepos.js and src/scanStubs.js

Remove unused catch bindings where appropriate.
Retain error bindings needed for error causes.

11. Preserve caught errors using { cause: error } in
new Error constructors at approximately:

src/fetchRepos.js:114
src/scanStubs.js:30
src/scanStubs.js:32

Preserve exact existing message strings.
Never expose internal causes to visitors.

12. public/export.js

Search the repository for drawText, imageSize and wrapText.
Remove confirmed unused code.
Remove wrapText if drawText was its only caller.

13. src/matches.js

Remove the unnecessary escaped forward slash inside
the regex character class.

Before:
const segments = path.toLowerCase().split(/[\\/\\\\]/);

After:
const segments = path.toLowerCase().split(/[/\\\\]/);

Preserve matching behavior.

14. src/matches.js

Change let remainder to const remainder if never reassigned.

15. Remove unused bindings:

test/hosted.test.js:12 unused name
test/hosted.test.js:51 unused _
test/t5.test.js:5 unused spawn
test/t5.test.js:6 unused buildStory

Preserve destructuring positions and test behavior.

16. test/morning.test.js

Add braces to the for-of body around line 41.

D. READABILITY

17. api/carol.js

Move the githubBudget require alongside the other requires.

18. Introduce named constants:

const MAX_BODY_BYTES = 16384;
const DEFAULT_TIMEOUT_MS = 12000;

Replace corresponding magic numbers.

Give both request size RangeErrors the same message:

Request body is too large.

19. Expand dense conditional statements into readable
blocks with braces, including user.type validation and
budget.retry response headers.

Preserve logic, response bodies and HTTP status codes.

E. DOCUMENTATION

20. README.md

Update Build and review with:

npm install
npm run lint
npm run format:check
node --test

Explain installation is for development tooling only.
Keep the sample installation free.

21. STATUS.md and avanti.json

Preserve historical evidence.

Record current release status:

The repository is public and merged into main.
Vercel preview deployments exist.
Production deployment and custom domain verification
remain outstanding.

Record quality pass results with actual test counts,
lint and formatting evidence.

Update only state and lastUpdated in avanti.json.
Preserve tracker schema and prior progress.

Keep Block 9 open and all four hosted checks outstanding.

22. ENTRY.md

Step 2 currently describes planned work.

Leave a clearly marked TODO for Shara to provide accurate
past tense wording about GitHub Copilot Fusion.

Do not invent implementation history or participation
evidence.

23. DECISIONS.md

Record approval for development tooling.

Reason: readability and style compliance.
Alternative considered: no tooling.
Approval: Shara, December 20, 2026.

Follow AGENTS.md documentation requirements.

F. CONTINUOUS INTEGRATION

24. .github/workflows/checks.yml

After setup-node add:

npm ci
npm run lint
npm run format:check

Retain:

node --test

Preserve pinned action SHAs, permissions and existing
security settings.

ACCEPTANCE CRITERIA

npm run lint: zero errors and zero warnings.
npm run format:check: clean.
node --test: all existing 107 tests plus new tests pass.

Without node_modules installed, verify:

node scripts/local-server.mjs

The following routes must return HTTP 200:

/
/report.html?fixture=sample
/export.html?fixture=sample

Validate Avanti.
Review the complete Git diff.
Preserve existing functionality and appearance.

DELIVERY

Follow the previously approved addendum.

Commit verified changes using:

chore: complete release quality pass and portable server fixes

Push quality/release-pass.
Open a pull request against main.
Wait for GitHub Actions results.

Do not merge.
Do not deploy.
Do not modify Vercel, DNS, domains or credentials.
Do not begin Block 10.

Report concise verification evidence, changed files,
commit SHA, PR link, CI results and remaining blockers.

Conserve tokens. Proceed with implementation.
