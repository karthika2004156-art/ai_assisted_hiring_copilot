const Feedback = require('../models/Feedback');
const Interview = require('../models/Interview');
const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const { summarizeFeedbackAI } = require('../services/ai/feedbackSummaryService');
const { createNotification } = require('../services/notificationService');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/apiResponse');

const submitFeedback = asyncHandler(async (req, res) => {
  const {
    interviewId,
    interviewerName,
    technicalScore,
    communicationScore,
    cultureFitScore,
    recommendation,
    strengths,
    concerns,
    notes
  } = req.body;

  const interview = await Interview.findById(interviewId).populate({
    path: 'applicationId',
    populate: { path: 'vacancyId', select: 'title' }
  });
  if (!interview) return ApiResponse.error(res, 'Interview not found', 404);

  const feedback = await Feedback.create({
    interviewId,
    applicationId: interview.applicationId._id,
    interviewerId: req.user?.id || null,
    interviewerName: interviewerName || req.user?.name || 'Interviewer',
    technicalScore: Number(technicalScore),
    communicationScore: Number(communicationScore),
    cultureFitScore: Number(cultureFitScore),
    recommendation: recommendation || 'Hire',
    strengths: strengths || '',
    concerns: concerns || '',
    notes: notes || ''
  });

  const allFeedback = await Feedback.find({ interviewId });
  const { averageScore, passed, summary, aiMode, isMock } = await summarizeFeedbackAI(allFeedback, interview.passThreshold);

  interview.score = averageScore;
  interview.passed = passed;
  interview.aiSummary = summary;
  interview.aiMode = aiMode;
  interview.isMock = isMock;
  interview.status = 'Completed';
  await interview.save();

  const reviewers = await User.find({ role: { $in: ['HR', 'HiringManager'] }, isActive: true }).select('_id email');
  await Promise.all(
    reviewers.map((u) =>
      createNotification({
        userId: u._id,
        recipientEmail: u.email,
        title: 'Interview Feedback Submitted',
        message: `Feedback submitted for ${interview.applicationId.candidateName} (${interview.applicationId.vacancyId?.title || 'Role'}) — Avg Score: ${averageScore}/100.`,
        type: 'INFO',
        relatedEntityType: 'Interview',
        relatedEntityId: interview._id.toString()
      })
    )
  );

  await AuditLog.create({
    action: 'SUBMIT_FEEDBACK',
    entityType: 'Feedback',
    entityId: feedback._id.toString(),
    performedBy: req.user?.email || feedback.interviewerName,
    userRole: req.user?.role || 'Interviewer',
    ipAddress: req.ip,
    details: { interviewId, averageScore, passed }
  });

  return ApiResponse.success(res, { feedback, interviewSummary: summary, averageScore, passed, aiMode, isMock }, 'Feedback submitted & summarized', 201);
});

const getFeedbackByInterview = asyncHandler(async (req, res) => {
  const list = await Feedback.find({ interviewId: req.params.interviewId }).sort({ createdAt: -1 });
  return ApiResponse.success(res, list);
});

const getAllFeedback = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.user.role === 'Interviewer') {
    filter.$or = [{ interviewerId: req.user.id }, { interviewerName: new RegExp(`^${req.user.name}$`, 'i') }];
  }
  const list = await Feedback.find(filter)
    .populate({ path: 'interviewId', select: 'stage scheduledDate score passed finalDecision' })
    .populate({ path: 'applicationId', select: 'candidateName candidateEmail status', populate: { path: 'vacancyId', select: 'title department' } })
    .sort({ createdAt: -1 });
  return ApiResponse.success(res, list);
});

module.exports = { submitFeedback, getFeedbackByInterview, getAllFeedback };