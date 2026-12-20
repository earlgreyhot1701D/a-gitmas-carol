'use strict';

// For explicit server injection only after independent release review.
function cloudflareEditor({
  accountId,
  token,
  enabled = false,
  zeroCostVerified = false,
  request = globalThis.fetch
} = {}) {
  const ready =
    enabled === true &&
    zeroCostVerified === true &&
    typeof accountId === 'string' &&
    /^[0-9a-f]{32}$/i.test(accountId) &&
    typeof token === 'string' &&
    !!token.trim();
  return {
    enabled: ready,
    zeroCostVerified,
    async choose(input, signal) {
      if (!ready || signal?.aborted) return null;
      const url =
        'https://api.cloudflare.com/client/v4/accounts/' +
        accountId +
        '/ai/run/@cf/meta/llama-3.3-70b-instruct-fp8-fast';
      const response = await request(url, {
        method: 'POST',
        redirect: 'error',
        cache: 'no-store',
        signal,
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: input.instruction },
            {
              role: 'user',
              content: JSON.stringify({
                year: input.year,
                counts: input.counts,
                coverage: input.coverage,
                slots: input.slots
              })
            }
          ],
          max_tokens: 80,
          temperature: 0
        })
      });
      if (!response.ok) return null;
      const data = await response.json();
      if (data?.success !== true || !data.result) return null;
      if (Object.hasOwn(data.result, 'response')) return data.result.response;
      const { choices } = data.result;
      return Array.isArray(choices) && choices.length === 1 ? choices[0]?.message?.content : null;
    }
  };
}
module.exports = { cloudflareEditor };
