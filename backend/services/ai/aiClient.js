const aiConfig = require('../../config/aiConfig');

let OpenAIClient = null;
const getOpenAIClient = () => {
  if (!aiConfig.isOpenAIEnabled()) return null;
  if (!OpenAIClient) {
    const OpenAI = require('openai');
    OpenAIClient = new OpenAI({ apiKey: aiConfig.apiKey });
  }
  return OpenAIClient;
};

/**
 * Calls OpenAI Chat Completions requesting a strict JSON object.
 * Returns null if OpenAI is not configured or if the API call fails,
 * allowing callers to fall back to explicitly labelled development mock mode.
 */
const callOpenAIJSON = async ({ systemPrompt, userPrompt, temperature = 0.2, maxTokens = 800 }) => {
  const client = getOpenAIClient();
  if (!client) return null;

  try {
    const response = await client.chat.completions.create({
      model: aiConfig.model,
      temperature,
      max_tokens: maxTokens,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ]
    });

    const content = response?.choices?.[0]?.message?.content;
    if (!content) return null;
    return JSON.parse(content);
  } catch (error) {
    console.warn(`[AI Fallback] OpenAI call failed (${error.message}). Switching to development mock mode.`);
    return null;
  }
};

module.exports = { callOpenAIJSON };
