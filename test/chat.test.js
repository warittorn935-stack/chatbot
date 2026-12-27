const test = require('node:test');
const assert = require('node:assert/strict');
const chat = require('../api/chat');

async function invoke(method, body) {
  const result = { headers: {} };
  const res = {
    setHeader: (key, value) => { result.headers[key] = value; },
    status: code => { result.code = code; return res; },
    json: data => { result.data = data; }
  };
  await chat({ method, body }, res);
  return result;
}
test('rejects unsupported methods and invalid messages', async () => {
  assert.equal((await invoke('GET')).code, 405);
  assert.equal((await invoke('POST', { message: '' })).code, 400);
  assert.equal((await invoke('POST', { message: 'x'.repeat(2001) })).code, 400);
  assert.equal((await invoke('POST', '{')).code, 400);
});
test('reports missing key', async () => {
  const previous = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  try { assert.equal((await invoke('POST', { message: 'สวัสดี' })).code, 503); }
  finally { if (previous !== undefined) process.env.GEMINI_API_KEY = previous; }
});
test('handles quota and successful responses without contacting Google', async () => {
  const previousKey = process.env.GEMINI_API_KEY;
  const previousFetch = global.fetch;
  process.env.GEMINI_API_KEY = 'test-key';
  try {
    global.fetch = async () => ({ status: 429, ok: false });
    const quota = await invoke('POST', { message: 'สวัสดี' });
    assert.equal(quota.code, 429);
    assert.equal(quota.headers['Retry-After'], '60');
    global.fetch = async (url, options) => {
      assert.equal(options.headers['x-goog-api-key'], 'test-key');
      assert.ok(JSON.parse(options.body).systemInstruction.parts[0].text.includes('037-212220'));
      return { status: 200, ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: 'สวัสดีครับ' }] } }] }) };
    };
    const success = await invoke('POST', { message: 'สวัสดี' });
    assert.equal(success.code, 200);
    assert.equal(success.data.answer, 'สวัสดีครับ');
  } finally {
    global.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previousKey;
  }
});
