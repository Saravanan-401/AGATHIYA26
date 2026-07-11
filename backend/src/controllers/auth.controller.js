const authService = require('../services/auth.service');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const prisma = require('../config/db');
const mailer = require('../utils/mailer');

const JWT_SECRET = process.env.JWT_SECRET || 'agathiya_super_secret_jwt_key_12345';

// Helper to generate 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

async function signup(req, res, next) {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const lowerEmail = email.trim().toLowerCase();
    
    // Check if user exists
    let user = await authService.findUserByEmail(lowerEmail);
    if (user && user.isEmailVerified) {
      return res.status(400).json({ error: 'Email already registered and verified' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // If user exists but not verified, update them. Else create.
    if (user) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { name, password: hashedPassword, phone }
      });
    } else {
      user = await authService.createUser({ name, email: lowerEmail, password: hashedPassword, phone });
    }

    // Generate OTP
    const otp = generateOTP();
    
    // Save OTP
    await prisma.otpVerification.create({
      data: {
        email: lowerEmail,
        otp,
        purpose: 'REGISTER',
        expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 mins
      }
    });

    // Send email
    await mailer.sendOtpEmail(lowerEmail, otp, 'REGISTER');

    res.status(200).json({
      success: true,
      message: 'OTP sent to email. Please verify.'
    });
  } catch (error) {
    next(error);
  }
}

async function verifyRegisterOtp(req, res, next) {
  try {
    const { email, otp } = req.body;
    const lowerEmail = email.trim().toLowerCase();
    const cleanOtp = otp.trim();

    const otpRecord = await prisma.otpVerification.findFirst({
      where: {
        email: lowerEmail,
        otp: cleanOtp,
        purpose: 'REGISTER',
        expiresAt: { gt: new Date() } // not expired
      },
      orderBy: { createdAt: 'desc' }
    });

    if (!otpRecord) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    // Mark user verified
    const user = await prisma.user.update({
      where: { email: lowerEmail },
      data: { isEmailVerified: true }
    });

    // Delete used OTPs
    await prisma.otpVerification.deleteMany({ where: { email: lowerEmail, purpose: 'REGISTER' } });

    // Generate JWT token
    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone
      }
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await authService.findUserByEmail(email);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    
    // Check password (fallback for plain text passwords from seed)
    const isMatch = await bcrypt.compare(password, user.password).catch(() => false);
    const isPlainMatch = user.password === password;

    if (!isMatch && !isPlainMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    if (!user.isEmailVerified) {
      return res.status(403).json({ error: 'Please verify your email first', notVerified: true });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone
      }
    });
  } catch (error) {
    next(error);
  }
}

async function forgotPassword(req, res, next) {
  try {
    const { email } = req.body;
    const lowerEmail = email.toLowerCase();

    const user = await authService.findUserByEmail(lowerEmail);
    if (!user) {
      // Return 200 anyway for security (don't reveal registered emails)
      return res.status(200).json({ success: true, message: 'If registered, an OTP will be sent.' });
    }

    const otp = generateOTP();
    
    await prisma.otpVerification.create({
      data: {
        email: lowerEmail,
        otp,
        purpose: 'RESET_PASSWORD',
        expiresAt: new Date(Date.now() + 10 * 60 * 1000)
      }
    });

    await mailer.sendOtpEmail(lowerEmail, otp, 'RESET_PASSWORD');

    res.status(200).json({ success: true, message: 'OTP sent to email.' });
  } catch (error) {
    next(error);
  }
}

async function resetPassword(req, res, next) {
  try {
    const { email, otp, newPassword } = req.body;
    const lowerEmail = email.trim().toLowerCase();
    const cleanOtp = otp.trim();

    const otpRecord = await prisma.otpVerification.findFirst({
      where: {
        email: lowerEmail,
        otp: cleanOtp,
        purpose: 'RESET_PASSWORD',
        expiresAt: { gt: new Date() }
      },
      orderBy: { createdAt: 'desc' }
    });

    if (!otpRecord) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { email: lowerEmail },
      data: { password: hashedPassword }
    });

    await prisma.otpVerification.deleteMany({ where: { email: lowerEmail, purpose: 'RESET_PASSWORD' } });

    res.json({ success: true, message: 'Password reset successfully' });
  } catch (error) {
    next(error);
  }
}

async function adminLogin(req, res, next) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    if (username === 'SUPERADMIN' && password === '1234567') {
      const token = jwt.sign({ role: 'admin', username }, JWT_SECRET, { expiresIn: '24h' });
      res.json({
        success: true,
        token,
        admin: { username }
      });
    } else {
      res.status(401).json({ error: 'Invalid admin credentials' });
    }
  } catch (error) {
    next(error);
  }
}

module.exports = {
  signup,
  verifyRegisterOtp,
  login,
  forgotPassword,
  resetPassword,
  adminLogin
};
