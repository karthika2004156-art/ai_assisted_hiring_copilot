const apiKey = (process.env.OPENAI_API_KEY || '').trim();
const configuredProvider = (process.env.AI_MODEL_PROVIDER || 'rule-based-or-openai').trim();

const isOpenAIEnabled = () => {
  if (!apiKey) return false;
  if (configuredProvider.toLowerCase() === 'rule-based' || configuredProvider.toLowerCase() === 'mock') {
    return false;
  }
  return true;
};

module.exports = {
  provider: configuredProvider,
  apiKey,
  model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  isOpenAIEnabled,
  getActiveMode: () => (isOpenAIEnabled() ? 'openai' : 'development-mock'),
  scoringWeights: {
    requiredSkills: 0.70,
    preferredSkills: 0.20,
    experienceMatch: 0.10
  },
  shortlistThreshold: 70,
  interviewPassThreshold: 60
};