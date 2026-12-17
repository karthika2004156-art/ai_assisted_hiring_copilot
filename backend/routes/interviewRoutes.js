const express = require('express');
const router = express.Router();
const {
  scheduleInterview,
  getInterviews,
  getInterviewById,
  updateInterview,
  regenerateQuestions,
  submitInterviewScore,
  makeFinalDecision
} = require('../controllers/interviewController');
const { validateInterview, validateDecision } = require('../validators/interviewValidator');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.post('/', protect, authorizeRoles('HR', 'HiringManager', 'Admin'), validateInterview, scheduleInterview);
router.get('/', protect, getInterviews);
router.get('/:id', protect, getInterviewById);
router.put('/:id', protect, authorizeRoles('HR', 'HiringManager', 'Admin'), updateInterview);
router.post('/:id/questions', protect, authorizeRoles('HR', 'Interviewer', 'HiringManager', 'Admin'), regenerateQuestions);
router.put('/:id/feedback', protect, authorizeRoles('Interviewer', 'HR', 'HiringManager', 'Admin'), submitInterviewScore);
router.put('/:id/decision', protect, authorizeRoles('HiringManager', 'Management', 'Admin'), validateDecision, makeFinalDecision);

module.exports = router;