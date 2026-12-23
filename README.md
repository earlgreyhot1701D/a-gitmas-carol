# A Gitmas Carol

[**Summon the ghosts**](https://www.gitmas.lol/) | [Try the fictional sample](https://www.gitmas.lol/report.html?fixture=sample) | [Architecture](#architecture)

Enter a public GitHub username to rediscover quiet projects, see recent work and find promises left in code. Take home a shareable 1600 x 900 illustrated card. No sign in required.

Three ghosts arrive on Christmas morning to audit your year on GitHub. One brings a ledger. One brings the tea. The third has been reading your `TODO` comments.

![A Gitmas Carol, with three Victorian spirits and a glowing branch lantern](public/social/GitmasSocial.png)

**A Christmas gift for developers from [L. Cordero at Clew Labs](https://clewlabs.org/).** Inspired by Charles Dickens and built with GitHub Copilot Fusion.

## Run the sample locally

Use Node.js 24 from the project root. No dependency installation, GitHub account or API key is needed for the sample.

```sh
node scripts/local-server.mjs
```

Open [the homepage](http://127.0.0.1:4173/), choose **View sample report**, then **Share sample** to preview and download a 1600 x 900 PNG. The sample uses fictional data dated December 15, 2026. Stop the server with Ctrl+C.

The local preview deliberately disables live lookups. A hosted installation with live lookups enabled accepts a public GitHub username. No visitor sign in is required.

## Privacy

A Gitmas Carol uses your GitHub username to retrieve public information from GitHub. Our application does not intentionally write your username or report contents to application logs. Our hosting provider, Vercel, may record your GitHub username in infrastructure request metadata when communicating with GitHub.

We use limited homepage analytics to understand how visitors discover the site. Report and export pages are excluded from analytics. Selected referring websites may be recorded by origin without their full page paths. No AI service processes your report, and you decide whether to share your results.

## Meet the ghosts

| Spirit | What appears in the ledger |
| --- | --- |
| Ghost of Commits Past | Eligible repositories last pushed at least 61 complete days ago |
| Ghost of Commits Present | Eligible repositories pushed within 0 to 30 complete days |
| Ghost of Commits Yet to Come | Distinct files with possible TODO or STUB comments |

**Between Ghosts** counts repositories last pushed 31 to 60 days ago. A file can appear under Yet to Come even if its repository also appears under another ghost.

The ledger uses public repositories owned by an individual account. It excludes forks and archived projects. Activity reflects the latest push timestamp in the 2026 edition, regardless of who pushed. Later changes can obscure earlier activity. This snapshot cannot measure effort, accomplishment or technical debt.

The lookup examines up to five pages of 100 repositories and up to 100 search results per marker. GitHub indexing and these limits can leave gaps. Partial totals are lower bounds. Unavailable counts stay unknown.

## Christmas Morning

The spirits assemble a short story from reviewed passages and verified counts. The same story supplies the quotation on your card. Saving the image happens in the browser. Nothing is posted automatically.

The optional Cloudflare Workers AI selector is disabled. If cleared for release, it can choose passage IDs from a fixed list using aggregate counts, year and coverage. It cannot write the text you see. Invalid replies and timeouts return the local story.

## Architecture

The sample and live lookup feed the same report renderer. The sample can run offline. Only the live path needs the server and a GitHub token.

```mermaid
flowchart TD
    Visitor["Enter a public username"] -->|POST /api/carol| API["Vercel function (api/carol.js)"]
    API -->|Validate account and fetch public repositories| GH["GitHub REST API"]
    GH -->|Profile and repository metadata| Filter["Check ownership and eligibility"]
    Filter --> Dates["Classify by last push"]
    Filter --> Allowed["Eligible repository list"]
    API -->|Search for TODO and STUB| GH
    GH -->|Search matches| Files["Filter and count distinct files"]
    Allowed --> Files
    Dates --> Model["Build report and select story passages"]
    Files --> Model
    Model -->|JSON in browser memory| Report["Report renderer"]
    Sample["Fictional sample (public/sample.json)"] --> Report
    Report -->|Choose Share| Canvas["Browser canvas at 1600 x 900"]
    Canvas --> Save["Download PNG or open native sharing"]
```

**Why the two filters?** A repository can belong to Past and still contain a promise for the future. The server classifies activity by repository and checks search matches against the eligible set separately. Two markers in the same file count once. A failed search leaves the count unknown.

**Where the data goes.** The browser submits the username in a POST body. The server keeps the GitHub token and returns a report model. The homepage passes the model to the report frame in memory so the username stays out of the report URL. The browser draws the card locally.

## How I built it

I built A Gitmas Carol with GitHub Copilot Fusion in the GitHub Copilot app, from the repository rules and story engine through the report, PNG exporter and regression tests. I directed the illustrations with ChatGPT. Claude also helped with referral privacy and release review.

One test case captures the design problem. A project last pushed 45 days ago lands **Between Ghosts**. It still counts toward the total, and a matching file can still appear under Yet to Come. See [the classifier](src/classify.js), [the search filter](src/scanStubs.js) and [the report model](src/report.js).

## Build and review

The production release passed 118 offline tests. To run the checks locally, use Node.js 24 and the commands below.

```sh
npm install
npm run lint
npm run format:check
node --test
```

The installation is only for development tooling. The local sample runs with Node.js built-ins and does not require `node_modules/`.

The offline suite covers repository classification, search, storytelling, report rendering, export, API behavior and the generated homepage. The sharing build rewrites files in `public/`. Run it in a disposable build directory following [deployment guidance](DEPLOYMENT.md).

| Location | Purpose |
| --- | --- |
| [src](src/) | GitHub retrieval, eligibility, report model and story selection |
| [api](api/) | Server endpoint for username submissions |
| [public](public/) | Homepage, sample, report, fonts and PNG export |
| [scripts](scripts/) | Local preview and sharing metadata |
| [test](test/) | Offline examples and regression checks |

Read the [product requirements](PRD.md), [architecture](ARCHITECTURE.md), [acceptance criteria](ACCEPTANCE.md) and [project status](STATUS.md). See [contributing](CONTRIBUTING.md) and [security](SECURITY.md) before opening an issue or pull request.

## License and credits

The original source code is available under the [MIT License](LICENSE). The illustrations, icons, editorial copy, promotional graphics and branding are outside that grant. The bundled fonts retain their individual licenses. See [notices](NOTICE.md) for details.

*God bless us, every commit.*
