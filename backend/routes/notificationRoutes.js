const express = require('express');
const router = express.Router();
const { getNotifications, markAsRead, markAllAsRead, submitContactInquiry } = require('../controllers/notificationController');
const { protect } = require('../middleware/authMiddleware');

router.post('/contact', submitContactInquiry);
router.get('/', protect, getNotifications);
router.put('/read-all', protect, markAllAsRead);
router.put('/:id/read', protect, markAsRead);

module.exports = router;