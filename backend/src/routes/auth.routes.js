const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

router.post('/signup', authController.signup); // Acts as register
router.post('/verify-register-otp', authController.verifyRegisterOtp);
router.post('/login', authController.login);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);
router.post('/admin/login', authController.adminLogin);

module.exports = router;
