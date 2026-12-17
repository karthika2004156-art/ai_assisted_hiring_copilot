const ApiResponse = require('../utils/apiResponse');

const validateInterview = (req, res, next) => {
  const { applicationId, scheduledDate } = req.body;
  if (!applicationId || !scheduledDate) {
    return ApiResponse.error(res, 'applicationId and scheduledDate are required', 400);
  }
  if (Number.isNaN(new Date(scheduledDate).getTime())) {
    return ApiResponse.error(res, 'scheduledDate must be a valid date', 400);
  }
  next();
};

const validateFeedback = (req, res, next) => {
  const { interviewId, technicalScore, communicationScore, cultureFitScore } = req.body;
  if (!interviewId) {
    return ApiResponse.error(res, 'interviewId is required', 400);
  }
  const scores = [technicalScore, communicationScore, cultureFitScore].map(Number);
  if (scores.some((s) => Number.isNaN(s) || s < 0 || s > 100)) {
    return ApiResponse.error(res, 'technicalScore, communicationScore, and cultureFitScore must be numbers between 0 and 100', 400);
  }
  next();
};

const validateDecision = (req, res, next) => {
  const { finalDecision } = req.body;
  if (!['Hired', 'Rejected', 'Pending'].includes(finalDecision)) {
    return ApiResponse.error(res, 'finalDecision must be Hired, Rejected, or Pending', 400);
  }
  next();
};

module.exports = { validateInterview, validateFeedback, validateDecision };