const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment.controller');

// Create a Razorpay order
router.post('/order', paymentController.createOrder);

// Verify a Razorpay payment and save donation
router.post('/verify', paymentController.verifyPayment);

// Get all donations (for Admin)
router.get('/donations', paymentController.getAllDonations);

// Get user's own donations (for User Profile)
// Normally this would require auth middleware, but we'll accept an email query param for now or use the token if available.
router.get('/donations/me', paymentController.getUserDonations);

module.exports = router;
