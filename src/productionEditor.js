'use strict';

// A deploy flag is a kill switch, never evidence of a spending ceiling.
// A reviewed release must replace this lock with verified provider clearance.
const clearedForRelease = false;

function productionEditor(env) {
  if (!clearedForRelease || env.GITMAS_AI !== '1' || env.GITMAS_LIVE !== '1') return null;
  const { cloudflareEditor } = require('./cloudflareEditor');
  const editor = cloudflareEditor({
    accountId: env.CLOUDFLARE_ACCOUNT_ID,
    token: env.CLOUDFLARE_API_TOKEN,
    enabled: true,
    zeroCostVerified: clearedForRelease
  });
  return editor.enabled ? editor : null;
}

module.exports = { productionEditor };
