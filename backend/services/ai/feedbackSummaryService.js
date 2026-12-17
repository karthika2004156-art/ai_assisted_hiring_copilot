const aiConfig = require('../../config/aiConfig');
const { callOpenAIJSON } = require('./aiClient');

const summarizeFeedback = (feedbackList, passThreshold = 60) => {
  if (!feedbackList || feedbackList.length === 0) {
    return {
      averageScore: 0,
      passed: false,
      summary: 'No feedback submitted yet.',
      aiMode: 'development-mock',
      isMock: true
    };
  }

  const avg = Math.round(
    feedbackList.reduce((acc, f) => acc + (f.technicalScore + f.communicationScore + f.cultureFitScore) / 3, 0) /
      feedbackList.length
  );

  const passed = avg >= passThreshold;
  const combinedNotes = feedbackList.map((f) => `${f.interviewerName}: ${f.notes || f.strengths || 'Evaluated'}`).join(' | ');
  const summary = `[Development Mock Summary] Overall Score: ${avg}/100 (Threshold: ${passThreshold}) -> ${
    passed ? 'RECOMMENDED FOR NEXT STAGE (HUMAN APPROVAL REQUIRED)' : 'BELOW THRESHOLD (HUMAN REVIEW REQUIRED)'
  }. Notes: ${combinedNotes}`;

  return { averageScore: avg, passed, summary, aiMode: 'development-mock', isMock: true };
};

const summarizeFeedbackAI = async (feedbackList, passThreshold = 60) => {
  const base = summarizeFeedback(feedbackList, passThreshold);
  if (!feedbackList || feedbackList.length === 0 || !aiConfig.isOpenAIEnabled()) {
    return base;
  }

  const systemPrompt = [
    'You are an executive HR summarisation assistant.',
    'Synthesize interviewer feedback objectively into a balanced summary highlighting strengths, concerns, and alignment with the score threshold.',
    'Never make a final hiring decision; state clearly that human decision is required.',
    'Return ONLY JSON with key: summary (string).'
  ].join(' ');

  const userPrompt = JSON.stringify({
    averageScore: base.averageScore,
    passThreshold,
    feedbackEntries: feedbackList.map((f) => ({
      interviewerName: f.interviewerName,
      technicalScore: f.technicalScore,
      communicationScore: f.communicationScore,
      cultureFitScore: f.cultureFitScore,
      recommendation: f.recommendation,
      strengths: f.strengths,
      concerns: f.concerns,
      notes: f.notes
    }))
  });

  const aiResult = await callOpenAIJSON({ systemPrompt, userPrompt });
  if (!aiResult || !aiResult.summary) {
    return base;
  }

  return {
    averageScore: base.averageScore,
    passed: base.passed,
    summary: `[OpenAI ${aiConfig.model}] ${aiResult.summary}`,
    aiMode: 'openai',
    isMock: false
  };
};

module.exports = { summarizeFeedback, summarizeFeedbackAI };