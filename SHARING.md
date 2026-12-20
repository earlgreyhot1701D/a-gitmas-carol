# Sharing addendum to GitmasSpec 1.2

Merge these folders into the repo root alongside PRD.md. Only public is deployed. PNG masters in assets/art, WebP in public/art, DEV cover in press. Keep generated artwork attribution and rights review in Block 1. Created with ChatGPT image generation on 15 December 2026 from Gitmas concepts. Review before entering. Use hero on home, past, present and future on reports, error on outages. Book and holly are optional accents. Keep promotional links off entry cards.

P7 and T7. In the homepage shell place <!-- gitmas:head --><!-- /gitmas:head --> inside head, retaining charset and viewport but removing duplicate title or metadata. Put <!-- gitmas:about --><!-- /gitmas:about --> in the footer outside the report mount. During local development include the About partial and stylesheet directly. Verify keyboard access to the Clew Labs link and keep About available after generating a report.

P8 and T9. For root hosting run node scripts/share.mjs https://your-real-domain.example from the repo root using the actual HTTPS origin before publishing. Updates only marker interiors, robots and sitemap. Do not ship the example domain. Verify the HTML source, canonical, metadata, icon, manifest, social PNG, robots and sitemap all resolve publicly. Keep report data out of metadata, URLs and sitemap. Send Cache-Control: no-store and X-Robots-Tag: noindex on API responses. Crawling rules do not protect data. Review the live unfurl before announcing. No social posting automation.

Approved production domain: https://gitmas.lol. Approved future fallback: https://gitmas.clewlabs.org. Personalized share images include gitmas.lol; no domain configuration or deployment is authorized by this specification change.


P9. A later gift release may include one reviewed extract from the same story. No extra model calls. No change to attribution or disclosure obligations.
