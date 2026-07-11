process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

/**
 * Sends an OTP email using Brevo REST API
 * @param {string} to - Recipient email
 * @param {string} otp - 6-digit OTP
 * @param {string} purpose - 'REGISTER' or 'RESET_PASSWORD'
 */
const sendOtpEmail = async (to, otp, purpose) => {
  if (!process.env.BREVO_SMTP_KEY || !process.env.BREVO_SENDER_EMAIL) {
    console.error('Brevo API key or sender email is missing in .env');
    return false;
  }

  let subject = 'Agathiya Foundation - Verification Code';
  let text = `Your verification code is ${otp}. It will expire in 10 minutes.`;
  
  if (purpose === 'REGISTER') {
    subject = 'Verify Your Email - Agathiya Foundation';
    text = `Welcome to Agathiya Foundation! Your email verification code is: ${otp}\n\nThis code is valid for 10 minutes. Please do not share it with anyone.`;
  } else if (purpose === 'RESET_PASSWORD') {
    subject = 'Password Reset Code - Agathiya Foundation';
    text = `You requested a password reset. Your verification code is: ${otp}\n\nThis code is valid for 10 minutes. If you did not request this, please ignore this email.`;
  }

  const payload = {
    sender: { email: process.env.BREVO_SENDER_EMAIL, name: 'Agathiya Foundation' },
    to: [{ email: to }],
    subject: subject,
    textContent: text
  };

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': process.env.BREVO_SMTP_KEY,
        'content-type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error(`Brevo API Error: ${response.status} - ${errorData}`);
      return false;
    }

    const data = await response.json();
    console.log(`OTP Email sent to ${to}: ${data.messageId}`);
    return true;
  } catch (error) {
    console.error(`Error sending email to ${to}:`, error);
    return false;
  }
};

module.exports = {
  sendOtpEmail
};
