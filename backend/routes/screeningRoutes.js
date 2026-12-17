const express = require('express');
const router = express.Router();
const {
  rescreenApplication,
  getRankedCandidatesByVacancy,
  batchScreenVacancy
} = require('../controllers/screeningController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.post('/rescreen/:applicationId', protect, authorizeRoles('HR', 'HiringManager', 'Admin'), rescreenApplication);
router.get('/vacancy/:vacancyId', protect, authorizeRoles('HR', 'HiringManager', 'Management', 'Admin'), getRankedCandidatesByVacancy);
router.post('/batch/:vacancyId', protect, authorizeRoles('HR', 'Admin'), batchScreenVacancy);

module.exports = router;