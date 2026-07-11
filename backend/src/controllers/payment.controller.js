const Razorpay = require('razorpay');
const crypto = require('crypto');
const { PrismaClient } = require('../generated/client');
const prisma = new PrismaClient();

// Initialize Razorpay instance using backend env variables
let razorpayInstance = null;
try {
  if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
} catch (error) {
  console.error("Failed to initialize Razorpay:", error);
}

// Helper to calculate HMAC SHA256
const generateSignature = (orderId, paymentId) => {
  return crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
};

exports.createOrder = async (req, res, next) => {
  try {
    const { amount, currency = 'INR', campaignId, campaignTitle } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount is required' });
    }

    if (!razorpayInstance) {
      return res.status(500).json({ error: 'Razorpay is not configured on the server' });
    }

    const options = {
      amount: Math.round(amount * 100), // convert to smallest unit (paise)
      currency,
      receipt: `rcpt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      payment_capture: 1, // Auto capture
      notes: {
        campaignId,
        campaignTitle
      }
    };

    const order = await razorpayInstance.orders.create(options);
    
    // Return the order details AND the public key id to the frontend safely
    res.json({
      id: order.id,
      currency: order.currency,
      amount: order.amount,
      key_id: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    next(error);
  }
};

exports.verifyPayment = async (req, res, next) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      donationData
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: 'Missing required Razorpay parameters' });
    }

    if (!process.env.RAZORPAY_KEY_SECRET) {
      return res.status(500).json({ error: 'Server is missing Razorpay keys configuration' });
    }

    // Verify signature cryptographically
    const expectedSignature = generateSignature(razorpay_order_id, razorpay_payment_id);
    const isValid = expectedSignature === razorpay_signature;

    if (!isValid) {
      return res.status(400).json({ error: 'Invalid payment signature, payment not verified' });
    }

    // Payment is valid! Save the donation to the database.
    const { amount, email, name, campaignId, campaignTitle } = donationData || {};

    // Fetch exact payment method (UPI, Card, Netbanking) from Razorpay
    let paymentSource = 'Razorpay';
    try {
      if (razorpayInstance) {
        const paymentDetails = await razorpayInstance.payments.fetch(razorpay_payment_id);
        if (paymentDetails && paymentDetails.method) {
          const method = paymentDetails.method.toLowerCase();
          if (method === 'upi') paymentSource = 'UPI';
          else if (method === 'card') paymentSource = 'Card';
          else if (method === 'netbanking') paymentSource = 'Netbanking';
          else if (method === 'wallet') paymentSource = 'Wallet';
          else paymentSource = 'Razorpay';
        }
      }
    } catch (err) {
      console.error('Failed to fetch payment details from Razorpay for source mapping', err);
    }

    const donation = await prisma.donation.create({
      data: {
        payment_id: razorpay_payment_id,
        order_id: razorpay_order_id,
        amount: parseFloat(amount) || 0,
        email: email || 'anonymous@example.com',
        donorName: name || 'Anonymous Donor',
        campaignId: campaignId || 'general_fund',
        campaignTitle: campaignTitle || 'General Donation',
        source: paymentSource
      }
    });

    res.json({ success: true, message: 'Payment verified and saved', donationId: donation.id });
  } catch (error) {
    console.error('Error verifying Razorpay payment:', error);
    next(error);
  }
};

exports.getAllDonations = async (req, res, next) => {
  try {
    const donations = await prisma.donation.findMany({
      orderBy: { date: 'desc' }
    });
    res.json(donations);
  } catch (error) {
    next(error);
  }
};

exports.getUserDonations = async (req, res, next) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ error: 'Email query parameter is required' });
    }
    
    const donations = await prisma.donation.findMany({
      where: { email },
      orderBy: { date: 'desc' }
    });
    res.json(donations);
  } catch (error) {
    next(error);
  }
};
