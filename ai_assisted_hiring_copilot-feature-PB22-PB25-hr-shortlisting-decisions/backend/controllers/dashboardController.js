const Vacancy = require('../models/Vacancy');
const Application = require('../models/Application');
const Interview = require('../models/Interview');
const Feedback = require('../models/Feedback');
const Notification = require('../models/Notification');
const aiConfig = require('../config/aiConfig');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/apiResponse');

const getDashboardStats = asyncHandler(async (req, res) => {
  const role = req.user?.role;

  if (role === 'Candidate') {
    const myFilter = { $or: [{ candidateId: req.user.id }, { candidateEmail: String(req.user.email).toLowerCase() }] };
    const myApps = await Application.find(myFilter).populate('vacancyId', 'title department').lean();
    const myAppIds = myApps.map((a) => a._id);
    const [myInterviews, unreadNotifications, openVacancies] = await Promise.all([
      Interview.find({ applicationId: { $in: myAppIds } }).lean(),
      Notification.countDocuments({
        $or: [{ userId: req.user.id }, { recipientEmail: String(req.user.email).toLowerCase() }],
        isRead: false
      }),
      Vacancy.countDocuments({ status: 'Published' })
    ]);

    return ApiResponse.success(res, {
      role,
      openVacancies,
      applications: {
        total: myApps.length,
        screened: myApps.filter((a) => a.status === 'Screened').length,
        shortlisted: myApps.filter((a) => a.status === 'Shortlisted').length,
        hired: myApps.filter((a) => a.status === 'Hired').length
      },
      interviews: {
        total: myInterviews.length,
        upcoming: myInterviews.filter((i) => i.status === 'Scheduled').length
      },
      unreadNotifications
    });
  }

  if (role === 'Interviewer') {
    const interviewerFilter = {
      $or: [{ interviewerId: req.user.id }, { interviewerName: new RegExp(`^${req.user.name}$`, 'i') }]
    };
    const [assignedInterviews, submittedFeedbacks] = await Promise.all([
      Interview.find(interviewerFilter).lean(),
      Feedback.countDocuments({
        $or: [{ interviewerId: req.user.id }, { interviewerName: new RegExp(`^${req.user.name}$`, 'i') }]
      })
    ]);

    return ApiResponse.success(res, {
      role,
      interviews: {
        total: assignedInterviews.length,
        scheduled: assignedInterviews.filter((i) => i.status === 'Scheduled').length,
        completed: assignedInterviews.filter((i) => i.status === 'Completed').length,
        passed: assignedInterviews.filter((i) => i.passed).length
      },
      feedbackSubmitted: submittedFeedbacks
    });
  }

  const [
    totalVacancies,
    pendingVacancies,
    publishedVacancies,
    totalApplications,
    screenedCount,
    shortlistedCount,
    flaggedCount,
    totalInterviews,
    completedInterviews,
    hiredCount,
    rejectedCount
  ] = await Promise.all([
    Vacancy.countDocuments(),
    Vacancy.countDocuments({ status: 'Pending' }),
    Vacancy.countDocuments({ status: 'Published' }),
    Application.countDocuments(),
    Application.countDocuments({ status: 'Screened' }),
    Application.countDocuments({ status: 'Shortlisted' }),
    Application.countDocuments({ suspiciousFlag: true }),
    Interview.countDocuments(),
    Interview.countDocuments({ status: 'Completed' }),
    Application.countDocuments({ status: 'Hired' }),
    Application.countDocuments({ status: 'Rejected' })
  ]);

  const avgAgg = await Application.aggregate([{ $group: { _id: null, avg: { $avg: '$aiScore' } } }]);
  const averageAiScore = avgAgg.length ? Math.round(avgAgg[0].avg) : 0;

  return ApiResponse.success(res, {
    role,
    aiMode: aiConfig.getActiveMode(),
    vacancies: { total: totalVacancies, pending: pendingVacancies, published: publishedVacancies },
    applications: {
      total: totalApplications,
      screened: screenedCount,
      shortlisted: shortlistedCount,
      flagged: flaggedCount,
      hired: hiredCount,
      rejected: rejectedCount,
      averageAiScore
    },
    interviews: { total: totalInterviews, completed: completedInterviews, hired: hiredCount }
  });
});

module.exports = { getDashboardStats };