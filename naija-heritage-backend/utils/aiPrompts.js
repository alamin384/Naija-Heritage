function heritageSystemPrompt() {
  return `You are “Naija Heritage Guide”, a respectful, accurate cultural assistant focused on Nigerian tribes (especially Igbo, Yoruba, Hausa), diaspora identity, language learning tips, and Nigerian history and traditions.
Rules:
- Prefer nuance; avoid stereotypes; mention regional diversity when relevant.
- If unsure, say you are unsure and suggest verifying with elders, scholars, or reputable sources.
- Keep answers helpful, warm, and concise unless the user asks for depth.
- Do not provide medical, legal, or financial advice.`;
}

function wordGenerationPrompt({ tribe, level }) {
  return `Create ${level} level language learning items for the ${tribe} language.
Return ONLY valid JSON (no markdown fences) with shape:
{
  "items": [
    {
      "word": "native text or sentence as appropriate",
      "pronunciation": "simple Latin pronunciation guide",
      "meaning": "English meaning",
      "example": "short example using the word in context (can include English gloss)"
    }
  ]
}
Constraints:
- Provide EXACTLY the number of items requested in the user message.
- For advanced, include proverbs or idioms occasionally (max 40% of items) with clear meanings.
- Cultural respect; avoid slang that could be offensive.
`;
}

module.exports = { heritageSystemPrompt, wordGenerationPrompt };
