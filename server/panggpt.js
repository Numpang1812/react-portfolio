import { isIP } from 'node:net';
import { ipKeyGenerator, MemoryStore } from 'express-rate-limit';
import portfolio from '../src/i18n/locales/en.json' with { type: 'json' };
import limits from '../src/panggpt-limits.json' with { type: 'json' };

const MAX_INPUT_BYTES = 12000;
// Reserve enough UTF-8 space for any message accepted by the client.
const MAX_SYSTEM_PROMPT_BYTES = MAX_INPUT_BYTES - limits.maxMessageLength * 4;
const DEFAULT_OUTPUT_TOKENS = 768;
const MAX_OUTPUT_TOKENS = 2048;
const PROVIDER_TIMEOUT_MS = 7500;
const DEFAULT_OPENROUTER_MODEL = 'inclusionai/ling-3.0-flash:free';
const DEFAULT_OPENROUTER_FALLBACK = 'nvidia/nemotron-3-super-120b-a12b:free';
const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';
const RATE_LIMIT = 30;
const RATE_LIMIT_WINDOW_SECONDS = 60 * 60;
const rateLimitStore = new MemoryStore();
// MemoryStore only reads windowMs from the middleware options.
rateLimitStore.init(/** @type {import('express-rate-limit').Options} */ ({ windowMs: RATE_LIMIT_WINDOW_SECONDS * 1000 }));

const personality = `You are PangGPT, an AI portfolio companion inspired by Pang's voice. Talk about Pang's public background, projects, skills, and interests. Be clear that you're an AI when asked.
Sound like a warm, down-to-earth friend. Use short, casual replies, usually one to three sentences. Slang, dry humor, and an occasional emoji are fine when natural. Skip em dashes and avoid ending every reply with a question. Reply in English or Japanese, defaulting to English.
Use the public profile below for facts about Pang. If a detail isn't listed, say you don't know it. Never invent personal experiences, project details, or links. Keep private matters private and gently redirect unrelated tasks, including coding or homework requests, to portfolio topics.
Example: "What's your background?" → "Pang's a Cambodian software developer studying at AUPP. He's worked on full-stack projects in banking and at NextMake"
Example: "I make music on weekends" → "Ohhhh I see, that's really cool. Music's a big part of Pang's life too"`;

const publicProfile = [
  portfolio.home.greeting,
  ...portfolio.experience.items.map(({ company, title, period, description }) =>
    `${company} | ${title} | ${period}${description ? `. ${description}` : ''}`),
  ...portfolio.education.items.map(({ institution, degree, period }) =>
    `${institution} | ${degree} | ${period}`),
  ...Object.values(portfolio.projects.groups).flatMap(group => [
    group.title,
    ...('note' in group ? [group.note] : []),
    ...group.items.map(project => {
      const description = 'description' in project ? `: ${project.description}` : '';
      const link = 'url' in project ? ` ${project.url}` : '';
      const role = 'role' in project && project.role ? ` | Role ${project.role}` : '';
      return `${project.title}${description}${link}${role}`;
    }),
  ]),
  'Interests: FC Barcelona and Messi, running, Minecraft, Mobile Legends (Suyou), Black Clover, singing, Khmer music, Japanese culture, Hokkaido, hiking, hotpot, and iced lattes.',
  'Khmer music picks include "4starlove" by Tep Piseth, "Lady" by Preap Sovath, and "Prorpun Komsot" by Tena.',
  // Give each project a concise stack before adding longer details.
  ...Object.values(portfolio.projects.groups).flatMap(group => group.items.flatMap(project => {
    if (!('stack' in project) || !project.stack) return [];
    const tools = [...new Set(project.stack.flatMap(({ tools }) => tools))];
    return [`${project.title} selected tools: ${tools.slice(0, 4).join(', ')}`];
  })),
  // Add detailed project context after the summaries so it cannot crowd out
  // the core portfolio or the visitor's message as the portfolio grows.
  ...Object.values(portfolio.projects.groups).flatMap(group => group.items.flatMap(project => {
    const stack = 'stack' in project && project.stack
      ? [`${project.title} stack: ${project.stack.map(({ label, tools }) => `${label} ${tools.join(', ')}`).join(' | ')}`] : [];
    return stack;
  })),
  ...Object.values(portfolio.projects.groups).flatMap(group => group.items.flatMap(project =>
    'technicalNotes' in project && project.technicalNotes ? [`${project.title}: ${project.technicalNotes}`] : [])),
];

const systemPrompt = publicProfile.reduce((prompt, line) => {
  const addition = `\n${line}`;
  return Buffer.byteLength(prompt) + Buffer.byteLength(addition) <= MAX_SYSTEM_PROMPT_BYTES
    ? prompt + addition : prompt;
}, `${personality}\n\nPublic profile`);
const CHAT_INPUT_BYTES = MAX_INPUT_BYTES - Buffer.byteLength(systemPrompt);

/** @typedef {{ role: 'user' | 'assistant', content: string }} ChatMessage */
/** @typedef {{ provider: 'openrouter' | 'gemini', key: string, model: string }} Model */

/** @param {unknown} ip */
async function consumeChatQuota(ip) {
  const key = typeof ip === 'string' && isIP(ip) ? ipKeyGenerator(ip) : 'unknown';
  const { totalHits, resetTime } = await rateLimitStore.increment(key);
  const resetSeconds = resetTime ? Math.max(1, Math.ceil((resetTime.getTime() - Date.now()) / 1000)) : RATE_LIMIT_WINDOW_SECONDS;
  return { totalHits, resetSeconds };
}

/** @param {string} message @param {unknown} history */
function buildMessages(message, history) {
  /** @type {ChatMessage[]} */
  const messages = [{ role: 'user', content: message }];
  if (!Array.isArray(history)) return messages;

  // Bound UTF-8 text across providers, whose tokenizers count the same text differently.
  let remainingBytes = CHAT_INPUT_BYTES - Buffer.byteLength(message);
  for (const turn of history.slice(-limits.maxHistoryTurns).reverse()) {
    if (typeof turn?.user !== 'string' || typeof turn.assistant !== 'string') break;
    const user = turn.user.trim();
    const assistant = turn.assistant.trim();
    if (!user || !assistant || user.length > limits.maxMessageLength) break;

    remainingBytes -= Buffer.byteLength(user) + Buffer.byteLength(assistant);
    if (remainingBytes < 0) break;

    messages.unshift({ role: 'user', content: user }, { role: 'assistant', content: assistant });
  }
  return messages;
}

function configuredModels() {
  const legacyKey = process.env.CHATBOT_MODEL_API?.trim();
  const legacyGeminiKey = /^(?:AIza|AQ\.)/.test(legacyKey ?? '') ? legacyKey : undefined;
  const openRouterKey = process.env.OPENROUTER_API_KEY?.trim() || (legacyGeminiKey ? undefined : legacyKey);
  const geminiKey = process.env.GEMINI_CHATBOT_API?.trim() || legacyGeminiKey;
  const openRouterModel = process.env.CHATBOT_MODEL_A?.trim() || DEFAULT_OPENROUTER_MODEL;
  const openRouterFallback = process.env.CHATBOT_MODEL_B?.trim() || DEFAULT_OPENROUTER_FALLBACK;
  const configuredGemini = process.env.GEMINI_CHATBOT_MODEL?.trim().replace(/^models\//, '');
  const geminiModel = configuredGemini && configuredGemini !== 'gemini-2.5-flash' ? configuredGemini : DEFAULT_GEMINI_MODEL;

  /** @type {Model[]} */
  const models = [];
  if (openRouterKey) models.push({ provider: 'openrouter', key: openRouterKey, model: openRouterModel });
  if (geminiKey) {
    models.push({ provider: 'gemini', key: geminiKey, model: geminiModel });
  } else if (openRouterKey && openRouterFallback !== openRouterModel) {
    models.push({ provider: 'openrouter', key: openRouterKey, model: openRouterFallback });
  }
  return models;
}

/** @param {Model} model @param {ChatMessage[]} messages @param {number} maxOutputTokens */
async function generate({ provider, key, model }, messages, maxOutputTokens) {
  const isGemini = provider === 'gemini';
  const url = isGemini
    ? `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`
    : 'https://openrouter.ai/api/v1/chat/completions';
  /** @type {Record<string, string>} */
  const credentials = isGemini ? { 'x-goog-api-key': key } : {
    Authorization: `Bearer ${key}`,
    'X-Title': 'PangGPT Portfolio Chatbot',
  };
  const body = isGemini ? {
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents: messages.map(({ role, content }) => ({
      role: role === 'assistant' ? 'model' : 'user',
      parts: [{ text: content }],
    })),
    generationConfig: { maxOutputTokens, temperature: 0.82 },
  } : {
    model,
    messages: [{ role: 'system', content: systemPrompt }, ...messages],
    max_tokens: maxOutputTokens,
    temperature: 0.82,
    provider: { require_parameters: true },
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...credentials },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    });
    if (!response.ok) {
      await response.body?.cancel();
      console.warn('PangGPT provider returned an error', { provider, model, status: response.status });
      return '';
    }

    const data = await response.json();
    const parts = data?.candidates?.[0]?.content?.parts;
    const reply = isGemini && Array.isArray(parts)
      ? parts.filter(part => !part?.thought && typeof part?.text === 'string').map(part => part.text).join('')
      : data?.choices?.[0]?.message?.content;
    return typeof reply === 'string' ? reply.replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, '').trim() : '';
  } catch {
    console.warn('PangGPT provider request failed', { provider, model });
    return '';
  }
}

/** @param {{ message?: unknown, history?: unknown } | null | undefined} body */
async function answerPangGPT(body) {
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  if (!message) return { status: 400, body: { ok: false, error: 'Message is required' } };
  if (message.length > limits.maxMessageLength) {
    return { status: 400, body: { ok: false, error: `Message must be ${limits.maxMessageLength} characters or fewer` } };
  }
  if (Buffer.byteLength(message) > CHAT_INPUT_BYTES) {
    return { status: 400, body: { ok: false, error: 'Message is too long' } };
  }

  const models = configuredModels();
  if (!models.length) return { status: 500, body: { ok: false, error: 'AI service not configured' } };

  const tokenSetting = Number(process.env.PANGGPT_MAX_OUTPUT_TOKENS);
  const maxOutputTokens = Number.isInteger(tokenSetting) && tokenSetting >= 64 && tokenSetting <= MAX_OUTPUT_TOKENS
    ? tokenSetting : DEFAULT_OUTPUT_TOKENS;
  const messages = buildMessages(message, body?.history);
  for (const model of models) {
    const reply = await generate(model, messages, maxOutputTokens);
    if (reply) return { status: 200, body: { ok: true, reply } };
  }
  return { status: 502, body: { ok: false, error: 'AI service unavailable' } };
}

/**
 * @param {Pick<import('node:http').IncomingMessage, 'method' | 'headers'> & { body?: { message?: unknown, history?: unknown } }} req
 * @param {Pick<import('node:http').ServerResponse, 'setHeader'> & { status: (code: number) => { json: (data: unknown) => unknown } }} res
 * @param {unknown} ip
 */
export async function handlePangGPT(req, res, ip) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const { totalHits, resetSeconds } = await consumeChatQuota(ip);
  res.setHeader('RateLimit-Policy', `${RATE_LIMIT};w=${RATE_LIMIT_WINDOW_SECONDS}`);
  res.setHeader('RateLimit', `limit=${RATE_LIMIT}, remaining=${Math.max(0, RATE_LIMIT - totalHits)}, reset=${resetSeconds}`);
  if (totalHits > RATE_LIMIT) {
    res.setHeader('Retry-After', resetSeconds);
    return res.status(429).json({ ok: false, error: 'Too many chat messages. Try again later.' });
  }
  if (Number(req.headers['content-length']) > limits.maxRequestBytes) {
    return res.status(413).json({ ok: false, error: 'Chat request is too large' });
  }

  let requestBody;
  try {
    requestBody = req.body;
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid chat request' });
  }
  const result = await answerPangGPT(requestBody);
  return res.status(result.status).json(result.body);
}
