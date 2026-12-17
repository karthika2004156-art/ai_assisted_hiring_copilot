const Notification = require('../models/Notification');
const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const { sendEmail } = require('../services/emailService');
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

const submitContactInquiry = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !String(name).trim() || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || !String(message).trim()) {
    return ApiResponse.error(res, 'Valid name, email, and message are required', 400);
  }

  const hrTeam = await User.find({ role: { $in: ['HR', 'Admin'] }, isActive: true }).select('_id email');
  await Promise.all(
    hrTeam.map((member) =>
      Notification.create({
        userId: member._id,
        recipientEmail: member.email,
        title: `Talent Inquiry: ${subject || 'General Contact'}`,
        message: `From ${String(name).trim()} (${email}): ${String(message).trim()}`,
        type: 'INFO',
        relatedEntityType: 'Contact'
      })
    )
  );

  await sendEmail({
    to: email,
    subject: 'Surge Global Talent Team — Inquiry Received',
    text: `Dear ${String(name).trim()},\n\nThank you for contacting Surge Global Talent Acquisition. Our HR team has received your inquiry and will respond shortly.`
  });

  await AuditLog.create({
    action: 'CONTACT_INQUIRY',
    entityType: 'Notification',
    performedBy: email,
    userRole: 'Public',
    ipAddress: req.ip,
    details: { subject: subject || 'General Contact' }
  });

  return ApiResponse.success(res, { received: true }, 'Your inquiry has been delivered to our Talent Team.', 201);
});

module.exports = { getNotifications, markAsRead, markAllAsRead, submitContactInquiry };