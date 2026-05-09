const { openRouterChat } = require('../config/openrouter');
const { heritageSystemPrompt, wordGenerationPrompt } = require('../utils/aiPrompts');
const AiCache = require('../models/AiCache');
const Lesson = require('../models/Lesson');

async function heritageAsk(req, res) {
  const { message } = req.body;
  const sys = heritageSystemPrompt();
  const reply = await openRouterChat([
    { role: 'system', content: sys },
    { role: 'user', content: message },
  ]);
  return res.json({ success: true, reply });
}

async function generateWords(req, res) {
  const tribe = req.body.tribe;
  const level = req.body.level;
  const count = Number(req.body.count || 8);

  const cacheKey = `words:${tribe}:${level}:${count}`;
  const cached = await AiCache.findOne({ key: cacheKey }).lean();
  if (cached) {
    return res.json({ success: true, cached: true, items: cached.payload.items });
  }

  const userPrompt = `${wordGenerationPrompt({ tribe, level })}
Return EXACTLY ${count} items in the JSON "items" array.`;

  const raw = await openRouterChat(
    [
      { role: 'system', content: 'You output strict JSON only. No markdown fences.' },
      { role: 'user', content: userPrompt },
    ],
    { temperature: 0.6, maxTokens: 1800 }
  );

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    const err = new Error('AI returned invalid JSON');
    err.status = 502;
    throw err;
  }

  const items = Array.isArray(parsed.items) ? parsed.items : [];
  const normalized = items.slice(0, count).map((it) => ({
    word: String(it.word || it.sentence || it.proverb || '').trim(),
    pronunciation: String(it.pronunciation || '').trim(),
    meaning: String(it.meaning || '').trim(),
    example: String(it.example || '').trim(),
  }));

  await AiCache.create({ key: cacheKey, payload: { items: normalized } });

  const existing = await Lesson.findOne({ tribe, level, source: 'ai', cacheKey });
  if (!existing) {
    await Lesson.create({
      tribe,
      level,
      orderIndex: 0,
      title: `${tribe} — ${level} (AI)`,
      items: normalized,
      source: 'ai',
      cacheKey,
    });
  }

  return res.json({ success: true, cached: false, items: normalized });
}

module.exports = { heritageAsk, generateWords };
