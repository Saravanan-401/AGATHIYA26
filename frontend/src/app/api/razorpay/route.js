import { NextResponse } from 'next/server';
import { razorpayInstance } from '@/lib/razorpay';

export async function POST(request) {
  let amount = 500;
  let campaignId = 'unknown';
  let currency = 'INR';

  try {
    const body = await request.json();
    if (body) {
      amount = body.amount;
      campaignId = body.campaignId || 'unknown';
      currency = body.currency || 'INR';
    }

    if (!amount || isNaN(amount) || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount provided' },
        { status: 400 }
      );
    }

    // Razorpay amounts are in the smallest currency unit (paise for INR, cents for USD)
    // 1 Rupee = 100 Paise
    const amountInSubunits = Math.round(amount * 100);

    const options = {
      amount: amountInSubunits,
      currency: currency,
      receipt: `receipt_camp_${campaignId}_${Date.now()}`,
      notes: {
        campaignId,
        platform: 'Agathiya Foundation',
      },
    };

    const order = await razorpayInstance.orders.create(options);

    return NextResponse.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      isMock: false
    });
  } catch (error) {
    console.warn('Razorpay SDK error (falling back to mock order simulation):', error.message || error);
    return NextResponse.json({
      id: `order_mock_${Math.random().toString(36).substring(2, 15)}`,
      amount: Math.round(amount * 100),
      currency: currency,
      receipt: `receipt_mock_${Date.now()}`,
      isMock: true
    });
  }
}
