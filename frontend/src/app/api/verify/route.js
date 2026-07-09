import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request) {
  try {
    const body = await request.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: 'Missing payment signature verification parameters' },
        { status: 400 }
      );
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      console.error('RAZORPAY_KEY_SECRET is not configured on the server.');
      return NextResponse.json(
        { error: 'Server is missing Razorpay keys configuration' },
        { status: 500 }
      );
    }

    // Verify signature logic:
    // signature = hmac_sha256(order_id + "|" + payment_id, key_secret)
    const text = `${razorpay_order_id}|${razorpay_payment_id}`;
    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(text)
      .digest('hex');

    const isValid = generatedSignature === razorpay_signature;

    if (isValid) {
      return NextResponse.json({
        signatureIsValid: true,
        message: 'Payment verified successfully',
      });
    } else {
      return NextResponse.json(
        {
          signatureIsValid: false,
          error: 'Verification failed. Payment signature is invalid / tampered.',
        },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Error verifying Razorpay payment:', error);
    return NextResponse.json(
      { error: 'An error occurred during verification' },
      { status: 500 }
    );
  }
}
