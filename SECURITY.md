# Security

Report suspected vulnerabilities through the repository’s **Security** tab if private reporting is enabled. Otherwise use the maintainer contact options at [Clew Labs](https://clewlabs.org/) to request a private channel. Never post exploit details, credentials or personal reports in public issues.

Include a minimal reproduction using synthetic data, affected version or commit, and possible impact. Omit tokens, request headers and private repository details. Revoke exposed credentials immediately.

## Operating boundaries

* Keep credentials in server settings or an ignored local environment file. The sample preview needs none.
* Use only trusted deployments for live API access. Never share production credentials with pull requests.
* Keep public data checks intact even with authenticated GitHub access. A partial search must never be presented as proof of absence.
* AI selection stays disabled pending release clearance. Server flags alone cannot activate it.
