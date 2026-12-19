const Interview = require('../models/Interview');
const Application = require('../models/Application');
const Feedback = require('../models/Feedback');
const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const { generateInterviewQuestionsAI } = require('../services/ai/interviewQuestionService');
const { summarizeFeedbackAI } = require('../services/ai/feedbackSummaryService');
const { generateOfferLetterText } = require('../services/pdfService');
const { sendEmail } = require('../services/emailService');
const { createNotification } = require('../services/notificationService');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/apiResponse');

const scheduleInterview = asyncHandler(async (req, res) => {
  const {
    applicationId,
    stage,
    scheduledDate,
    durationMinutes,
    meetingLink,
    location,
    interviewerId,
    interviewerName,
    passThreshold
  } = req.body;

  const application = await Application.findById(applicationId).populate('vacancyId');
  if (!application) return ApiResponse.error(res, 'Application not found', 404);

  let resolvedInterviewerName = interviewerName || '';
  let resolvedInterviewerEmail = '';
  if (interviewerId) {
    const interviewer = await User.findById(interviewerId).select('name email');
    if (interviewer) {
      resolvedInterviewerName = resolvedInterviewerName || interviewer.name;
      resolvedInterviewerEmail = interviewer.email;
    }
  }

  const questionPack = await generateInterviewQuestionsAI(application.vacancyId, application);

  const interview = await Interview.create({
    applicationId,
    stage: stage || 'Technical Interview',
    scheduledDate,
    durationMinutes: Number(durationMinutes) || 45,
    meetingLink: meetingLink || '',
    location: location || 'Online Video Call',
    interviewerId: interviewerId || null,
    interviewerName: resolvedInterviewerName,
    passThreshold: Number(passThreshold) || 60,
    generatedQuestions: questionPack.questions,
    aiMode: questionPack.aiMode,
    isMock: questionPack.isMock
  });

  await createNotification({
    userId: application.candidateId || null,
    recipientEmail: application.candidateEmail,
    title: `Interview Scheduled: ${application.vacancyId.title}`,
    message: `Your ${interview.stage} is scheduled for ${new Date(scheduledDate).toLocaleString()}.`,
    type: 'INFO',
    relatedEntityType: 'Interview',
    relatedEntityId: interview._id.toString()
  });

  if (interviewerId) {
    await createNotification({
      userId: interviewerId,
      recipientEmail: resolvedInterviewerEmail,
      title: `Assigned Interview: ${application.candidateName}`,
      message: `You are assigned to ${interview.stage} for ${application.vacancyId.title} on ${new Date(scheduledDate).toLocaleString()}.`,
      type: 'INFO',
      relatedEntityType: 'Interview',
      relatedEntityId: interview._id.toString()
    });
  }

  await sendEmail({
    to: application.candidateEmail,
    subject: `Surge Global — Interview Scheduled: ${application.vacancyId.title}`,
    text: `Dear ${application.candidateName},\n\nYour ${interview.stage} is scheduled on ${new Date(scheduledDate).toLocaleString()}.\nLocation/Link: ${interview.meetingLink || interview.location}`
  });

  await AuditLog.create({
    action: 'SCHEDULE_INTERVIEW',
    entityType: 'Interview',
    entityId: interview._id.toString(),
    performedBy: req.user?.email || req.user?.id || 'System',
    userRole: req.user?.role || '',
    ipAddress: req.ip,
    details: { applicationId, stage: interview.stage }
  });

  return ApiResponse.success(res, interview, 'Interview scheduled with AI question pack', 201);
});

const getInterviews = asyncHandler(async (req, res) => {
  let query = {};

  if (req.user.role === 'Candidate') {
    const myApps = await Application.find({
      $or: [{ candidateId: req.user.id }, { candidateEmail: String(req.user.email).toLowerCase() }]
    }).select('_id');
    query.applicationId = { $in: myApps.map((a) => a._id) };
  } else if (req.user.role === 'Interviewer') {
    query.$or = [{ interviewerId: req.user.id }, { interviewerName: new RegExp(`^${req.user.name}$`, 'i') }];
  }

  if (req.query.status) query.status = req.query.status;

  const interviews = await Interview.find(query)
    .populate({ path: 'applicationId', populate: { path: 'vacancyId', select: 'title department requiredSkills' } })
    .populate('interviewerId', 'name email')
    .sort({ scheduledDate: 1 });
  return ApiResponse.success(res, interviews);
});

const getInterviewById = asyncHandler(async (req, res) => {
  const interview = await Interview.findById(req.params.id)
    .populate({ path: 'applicationId', populate: { path: 'vacancyId' } })
    .populate('interviewerId', 'name email');
  if (!interview) return ApiResponse.error(res, 'Interview not found', 404);

  if (req.user.role === 'Candidate') {
    const app = interview.applicationId;
    const owns =
      app &&
      ((app.candidateId && app.candidateId.toString() === req.user.id) ||
        app.candidateEmail === String(req.user.email).toLowerCase());
    if (!owns) return ApiResponse.error(res, 'Not authorized to view this interview', 403);
  }

  const feedbacks = await Feedback.find({ interviewId: interview._id }).sort({ createdAt: -1 });
  return ApiResponse.success(res, { interview, feedbacks });
});

const updateInterview = asyncHandler(async (req, res) => {
  const allowed = ['stage', 'scheduledDate', 'durationMinutes', 'meetingLink', 'location', 'interviewerId', 'interviewerName', 'passThreshold', 'status'];
  const updates = {};
  allowed.forEach((k) => {
    if (req.body[k] !== undefined) updates[k] = req.body[k];
  });

  const interview = await Interview.findByIdAndUpdate(req.params.id, updates, { new: true });
  if (!interview) return ApiResponse.error(res, 'Interview not found', 404);
  return ApiResponse.success(res, interview, 'Interview updated');
});

const regenerateQuestions = asyncHandler(async (req, res) => {
  const interview = await Interview.findById(req.params.id).populate({
    path: 'applicationId',
    populate: { path: 'vacancyId' }
  });
  if (!interview) return ApiResponse.error(res, 'Interview not found', 404);

  const pack = await generateInterviewQuestionsAI(interview.applicationId?.vacancyId, interview.applicationId);
  interview.generatedQuestions = pack.questions;
  interview.aiMode = pack.aiMode;
  interview.isMock = pack.isMock;
  await interview.save();

  return ApiResponse.success(res, interview, 'Interview question pack refreshed');
});

const submitInterviewScore = asyncHandler(async (req, res) => {
  const { score, feedbackNotes } = req.body;
  const interview = await Interview.findById(req.params.id);
  if (!interview) return ApiResponse.error(res, 'Interview not found', 404);

  const numericScore = Number(score) || 0;
  const result = await summarizeFeedbackAI(
    [
      {
        interviewerName: req.user?.name || interview.interviewerName || 'Interviewer',
        technicalScore: numericScore,
        communicationScore: numericScore,
        cultureFitScore: numericScore,
        notes: feedbackNotes || ''
      }
    ],
    interview.passThreshold
  );

  interview.score = numericScore;
  interview.passed = numericScore >= interview.passThreshold;
  interview.feedbackNotes = feedbackNotes || '';
  interview.aiSummary = result.summary;
  interview.aiMode = result.aiMode;
  interview.isMock = result.isMock;
  interview.status = 'Completed';
  await interview.save();

  return ApiResponse.success(res, interview, 'Interview score and summary recorded');
});

const makeFinalDecision = asyncHandler(async (req, res) => {
  const { finalDecision } = req.body;
  const interview = await Interview.findById(req.params.id).populate({
    path: 'applicationId',
    populate: { path: 'vacancyId' }
  });
  if (!interview) return ApiResponse.error(res, 'Interview not found', 404);

  interview.finalDecision = finalDecision;
  interview.decidedBy = req.user?.id || null;
  interview.decidedAt = new Date();
  if (interview.status === 'Scheduled') interview.status = 'Completed';

  if (finalDecision === 'Hired') {
    interview.offerLetterText = generateOfferLetterText({
      candidateName: interview.applicationId.candidateName,
      jobTitle: interview.applicationId.vacancyId.title,
      department: interview.applicationId.vacancyId.department
    });
    await Application.findByIdAndUpdate(interview.applicationId._id, {
      status: 'Hired',
      finalDecision: 'Hired',
      offerLetterText: interview.offerLetterText,
      hiredAt: new Date()
    });
  } else if (finalDecision === 'Rejected') {
    await Application.findByIdAndUpdate(interview.applicationId._id, {
      status: 'Rejected',
      finalDecision: 'Rejected'
    });
  }

  await interview.save();

  await createNotification({
    userId: interview.applicationId.candidateId || null,
    recipientEmail: interview.applicationId.candidateEmail,
    title: `Final Hiring Decision: ${finalDecision}`,
    message:
      finalDecision === 'Hired'
        ? `Congratulations! You have been selected for ${interview.applicationId.vacancyId.title}. Your offer letter is ready.`
        : `Thank you for interviewing for ${interview.applicationId.vacancyId.title}. Decision: ${finalDecision}.`,
    type: 'DECISION',
    relatedEntityType: 'Interview',
    relatedEntityId: interview._id.toString()
  });

  await sendEmail({
    to: interview.applicationId.candidateEmail,
    subject: `Surge Global — Final Decision: ${interview.applicationId.vacancyId.title}`,
    text:
      finalDecision === 'Hired'
        ? interview.offerLetterText
        : `Dear ${interview.applicationId.candidateName},\n\nThank you for interviewing for ${interview.applicationId.vacancyId.title}. At this time we will not be moving forward.`
  });

  await AuditLog.create({
    action: 'FINAL_HIRING_DECISION',
    entityType: 'Interview',
    entityId: interview._id.toString(),
    performedBy: req.user?.email || req.user?.id || 'System',
    userRole: req.user?.role || '',
    ipAddress: req.ip,
    details: { finalDecision, applicationId: interview.applicationId._id.toString() }
  });

  return ApiResponse.success(res, interview, `Final decision recorded: ${finalDecision}`);
});

module.exports = {
  scheduleInterview,
  getInterviews,
  getInterviewById,
  updateInterview,
  regenerateQuestions,
  submitInterviewScore,
  makeFinalDecision
};