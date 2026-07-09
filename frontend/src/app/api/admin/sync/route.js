import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

// Helper to set CORS headers
function corsHeaders(response) {
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type');
  return response;
}

export async function OPTIONS() {
  const response = new NextResponse(null, { status: 204 });
  return corsHeaders(response);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { type, data } = body;

    if (!type || !data) {
      const response = NextResponse.json({ error: 'Missing type or data' }, { status: 400 });
      return corsHeaders(response);
    }

    const analyticsPath = path.join(process.cwd(), 'src/lib/analytics.json');
    let analyticsData = { users: [], donations: [] };

    try {
      const analyticsRaw = await fs.readFile(analyticsPath, 'utf-8');
      analyticsData = JSON.parse(analyticsRaw);
    } catch (e) {
      console.warn('analytics.json not found, initializing fresh database');
    }

    if (type === 'user') {
      // Avoid duplicate emails
      const exists = analyticsData.users.some(u => u.email === data.email);
      if (!exists) {
        analyticsData.users.push({
          name: data.name,
          email: data.email,
          phone: data.phone || '',
          registeredAt: new Date().toISOString()
        });
      }
    } else if (type === 'donation') {
      // Avoid duplicate transactions
      const exists = analyticsData.donations.some(d => d.payment_id === data.payment_id);
      if (!exists) {
        analyticsData.donations.push({
          payment_id: data.payment_id,
          order_id: data.order_id,
          amount: Number(data.amount),
          campaignTitle: data.campaignTitle,
          campaignId: data.campaignId,
          email: data.email || 'anonymous@example.com',
          donorName: data.donorName || 'Anonymous Donor',
          date: new Date().toISOString()
        });
      }
    }

    await fs.writeFile(analyticsPath, JSON.stringify(analyticsData, null, 2), 'utf-8');

    const response = NextResponse.json({ success: true, message: 'Analytics synced successfully' });
    return corsHeaders(response);
  } catch (error) {
    console.error('Error syncing analytics:', error);
    const response = NextResponse.json({ error: error.message }, { status: 500 });
    return corsHeaders(response);
  }
}
