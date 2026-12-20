const express = require('express');
const router = express.Router();
const { getHiringReport, exportHiringReport, getAuditLogs } = require('../controllers/reportController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.get('/hiring', protect, authorizeRoles('Management', 'HR', 'HiringManager', 'Admin'), getHiringReport);
router.get('/export', protect, authorizeRoles('Management', 'HR', 'HiringManager', 'Admin'), exportHiringReport);
router.get('/audit-logs', protect, authorizeRoles('Management', 'HR', 'Admin'), getAuditLogs);

module.exports = router;