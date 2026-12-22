# Trim trusted referrers

Shara asked for the external referral behavior to be fixed. A visit from a trusted site must be counted even when the browser supplies a full path.

Trim the referrer to its bare origin before the Vercel script loads. Send no paths, usernames or queries. Keep unlisted hosts, report, export, embed and stored attribution exclusions. Send nothing if the trim fails. Do not refactor other code, add dependencies, merge or deploy to production.
