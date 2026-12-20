# Contributing to A Gitmas Carol

Try the sample first. If you spot a problem, include the fixture, screen size, expected behavior and what happened. Use fictional examples. Keep personal reports, credentials and screenshots containing account data out of public issues.

## Local checks

Use Node.js 24. No package install is needed.

```sh
node --test
node scripts/local-server.mjs
```

Open [the local preview](http://127.0.0.1:4173/) and choose **View sample report**. Stop the server with Ctrl+C.

## Pull requests

1. Use a feature branch and keep each change focused.
2. Read [the product requirements](PRD.md) and [acceptance checks](ACCEPTANCE.md). Explain the user impact and record any behavior change in the relevant specification.
3. Add a failing fixture or reproducible visual check. Verify the fix and run the offline suite.
4. Check small screens, keyboard focus, missing data and export legibility when relevant. Include results and remaining limitations.
5. Keep live calls and credentials out of tests. Maintainers handle trusted previews and release approval.

The spirits can tease the code. They never judge the developer.
