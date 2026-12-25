import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { handlePangGPT } from './panggpt.js';
import limits from '../src/panggpt-limits.json' with { type: 'json' };
import portfolio from '../src/i18n/locales/en.json' with { type: 'json' };

const originalFetch = globalThis.fetch;
const originalEnv = { ...process.env };
process.env.OPENROUTER_API_KEY = 'test-key';
process.env.GEMINI_CHATBOT_API = '';
process.env.CHATBOT_MODEL_API = '';
process.env.CHATBOT_MODEL_A = 'test-primary';
process.env.CHATBOT_MODEL_B = 'test-fallback';

after(() => {
  globalThis.fetch = originalFetch;
  process.env = originalEnv;
});

async function request(body, ip) {
  const response = {
    setHeader() {},
    status(code) { this.code = code; return this; },
    json(value) { this.body = value; },
  };
  await handlePangGPT({ method: 'POST', headers: {}, body }, response, ip);
  return response;
}

test('first message and follow-up reach the model within the input budget', async () => {
  const requests = [];
  globalThis.fetch = async (_url, options) => {
    const body = JSON.parse(options.body);
    requests.push(body);
    return Response.json({ choices: [{ message: { content: 'Hello from PangGPT!' } }] });
  };

  const first = await request({ message: 'Hello', history: [] }, '198.51.100.1');
  assert.equal(first.code, 200);
  assert.equal(first.body.reply, 'Hello from PangGPT!');
  assert.deepEqual(requests[0].messages.slice(1), [{ role: 'user', content: 'Hello' }]);
  assert.match(requests[0].messages[0].content, /Australian Centre of Education \(ACE\)/);
  assert.match(requests[0].messages[0].content, /Japanese IT Pathway Program/);
  assert.doesNotMatch(requests[0].messages[0].content, /\. undefined/);
  for (const group of Object.values(portfolio.projects.groups)) {
    for (const project of group.items) {
      if ('stack' in project && project.stack) {
        assert.ok(requests[0].messages[0].content.includes(`${project.title} selected tools:`));
      }
    }
  }

  const history = [{ user: 'Hello', assistant: first.body.reply }];
  const followUp = await request({ message: 'Tell me about your projects', history }, '198.51.100.2');
  assert.equal(followUp.code, 200);
  assert.deepEqual(requests[1].messages.slice(1), [
    { role: 'user', content: 'Hello' },
    { role: 'assistant', content: 'Hello from PangGPT!' },
    { role: 'user', content: 'Tell me about your projects' },
  ]);

  const longest = await request({ message: '界'.repeat(limits.maxMessageLength), history }, '198.51.100.3');
  assert.equal(longest.code, 200);
  for (const body of requests) {
    assert.ok(body.messages.reduce((bytes, message) => bytes + Buffer.byteLength(message.content), 0) <= 12000);
  }
});

test('provider failure falls back without changing the first message', async () => {
  const requests = [];
  globalThis.fetch = async (_url, options) => {
    const body = JSON.parse(options.body);
    requests.push(body);
    return body.model === 'test-primary'
      ? new Response(null, { status: 503 })
      : Response.json({ choices: [{ message: { content: 'Fallback reply' } }] });
  };

  const result = await request({ message: 'Hello', history: [] }, '198.51.100.4');
  assert.equal(result.code, 200);
  assert.equal(result.body.reply, 'Fallback reply');
  assert.deepEqual(requests.map(body => body.model), ['test-primary', 'test-fallback']);
  assert.deepEqual(requests[0].messages, requests[1].messages);
});
