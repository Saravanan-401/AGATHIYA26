import Razorpay from 'razorpay';

const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;

if (!keyId || !keySecret) {
  console.warn(
    'WARNING: Razorpay credentials are not fully configured in your environment variables. Please update your .env.local file.'
  );
}

export const razorpayInstance = new Razorpay({
  key_id: keyId || 'rzp_test_placeholder_id',
  key_secret: keySecret || 'placeholder_secret',
});
