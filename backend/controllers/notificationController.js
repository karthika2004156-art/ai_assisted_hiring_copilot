const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/apiResponse');

const buildUserScope = (user) => {
  const orConditions = [{ userId: user.id }];
  if (user.email) {
    orConditions.push({ recipientEmail: String(user.email).toLowerCase() });
  }
  return { $or: orConditions };
};

const getNotifications = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'Admin' && req.query.all === 'true' ? {} : buildUserScope(req.user);
  const items = await Notification.find(filter).sort({ createdAt: -1 }).limit(50);
  return ApiResponse.success(res, items);
});

const markAsRead = asyncHandler(async (req, res) => {
  const notif = await Notification.findById(req.params.id);
  if (!notif) return ApiResponse.error(res, 'Notification not found', 404);

  const owns =
    (notif.userId && notif.userId.toString() === req.user.id) ||
    (notif.recipientEmail && notif.recipientEmail.toLowerCase() === String(req.user.email).toLowerCase());
  if (!owns && req.user.role !== 'Admin') {
    return ApiResponse.error(res, 'Not authorized to update this notification', 403);
  }

  notif.isRead = true;
  await notif.save();
  return ApiResponse.success(res, notif, 'Marked as read');
});

const markAllAsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ ...buildUserScope(req.user), isRead: false }, { isRead: true });
  return ApiResponse.success(res, null, 'All notifications marked as read');
});

module.exports = { getNotifications, markAsRead, markAllAsRead };