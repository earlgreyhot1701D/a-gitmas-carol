# A Gitmas Carol

> The silver spoon was missing. Past proposed a binary search.

Three ghosts arrive on Christmas morning to audit your year on GitHub. One brings a ledger. One brings the tea. The third has been reading your `TODO` comments.

![A Gitmas Carol, with three Victorian spirits and a glowing branch lantern](public/social/GitmasSocial.png)

**A Christmas gift for developers from [L. Cordero at Clew Labs](https://clewlabs.org/).** Inspired by Charles Dickens and built with GitHub Copilot Fusion.

## Open the sample

Use Node.js 24 from the project root. No dependency installation, GitHub account or API key is needed for the sample.

```sh
node scripts/local-server.mjs
```

Open [the homepage](http://127.0.0.1:4173/), choose **View sample report**, then **Share sample** to preview and download a 1600 × 900 PNG. The sample uses fictional data dated December 15, 2026. Stop the server with Ctrl+C.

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

## Build and review

```sh
npm install
npm run lint
npm run format:check
node --test
```

The installation is only for development tooling; the local sample runs with Node.js built-ins and does not require `node_modules/`.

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
