const axios = require('axios');

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

function getModel() {
  return process.env.OPENROUTER_MODEL || 'meta-llama/llama-3.1-8b-instruct:free';
}

/**
 * @param {Array<{role: string, content: string}>} messages
 */
async function openRouterChat(messages, { temperature = 0.7, maxTokens = 1200 } = {}) {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) {
    const err = new Error('AI is not configured');
    err.status = 503;
    throw err;
  }

  const { data } = await axios.post(
    OPENROUTER_URL,
    {
      model: getModel(),
      messages,
      temperature,
      max_tokens: maxTokens,
    },
    {
      headers: {
        Authorization: `Bearer ${key}`,
        'HTTP-Referer': process.env.APP_PUBLIC_URL || 'http://localhost:5173',
        'X-Title': 'Naija Heritage',
      },
      timeout: 60_000,
    }
  );

  const text = data?.choices?.[0]?.message?.content;
  if (!text) {
    const err = new Error('Empty AI response');
    err.status = 502;
    throw err;
  }
  return text.trim();
}

module.exports = { openRouterChat, getModel };
