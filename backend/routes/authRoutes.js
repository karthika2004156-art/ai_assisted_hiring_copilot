const express = require('express');
const router = express.Router();
const {
  register,
  createStaffUser,
  login,
  getProfile,
  updateProfile,
  forgotPassword,
  resetPassword,
  getUsers
} = require('../controllers/authController');
const {
  validateRegister,
  validateLogin,
  validateForgotPassword,
  validateResetPassword
} = require('../validators/authValidator');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.post('/forgot-password', validateForgotPassword, forgotPassword);
router.post('/reset-password', validateResetPassword, resetPassword);

router.get('/profile', protect, getProfile);
router.get('/me', protect, getProfile);
router.put('/profile', protect, updateProfile);

router.get('/users', protect, authorizeRoles('Admin', 'Management', 'HR', 'HiringManager'), getUsers);
router.post('/users', protect, authorizeRoles('Admin', 'Management'), validateRegister, createStaffUser);

module.exports = router;