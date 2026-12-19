const express = require('express');
const router = express.Router();
const { submitFeedback, getFeedbackByInterview, getAllFeedback } = require('../controllers/feedbackController');
const { validateFeedback } = require('../validators/interviewValidator');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.get('/', protect, authorizeRoles('HR', 'HiringManager', 'Management', 'Admin', 'Interviewer'), getAllFeedback);
router.post('/', protect, authorizeRoles('Interviewer', 'HR', 'HiringManager', 'Admin'), validateFeedback, submitFeedback);
router.get('/:interviewId', protect, getFeedbackByInterview);

module.exports = router;