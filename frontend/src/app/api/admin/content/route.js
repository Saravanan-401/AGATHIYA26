import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { causes as defaultCauses } from '@/lib/causes-data';

// Helper to set CORS headers
function corsHeaders(response) {
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, x-amount');
  return response;
}

export async function OPTIONS() {
  const response = new NextResponse(null, { status: 204 });
  return corsHeaders(response);
}

export async function GET() {
  try {
    const contentPath = path.join(process.cwd(), 'src/lib/content.json');
    const analyticsPath = path.join(process.cwd(), 'src/lib/analytics.json');

    let contentData = { slides: [], monthlyMissions: [], fundraisers: [], causes: [] };
    let analyticsData = { users: [], donations: [] };

    try {
      const contentRaw = await fs.readFile(contentPath, 'utf-8');
      contentData = JSON.parse(contentRaw);
    } catch (e) {
      console.warn('Could not read content.json, using defaults');
    }

    try {
      const analyticsRaw = await fs.readFile(analyticsPath, 'utf-8');
      analyticsData = JSON.parse(analyticsRaw);
    } catch (e) {
      console.warn('Could not read analytics.json, using defaults');
    }

    // Populate default causes if content.json causes is empty
    if (!contentData.causes || contentData.causes.length === 0) {
      contentData.causes = defaultCauses;
    }

    const responseData = {
      ...contentData,
      analytics: analyticsData
    };

    const response = NextResponse.json(responseData);
    return corsHeaders(response);
  } catch (error) {
    console.error('Error fetching admin content:', error);
    const response = NextResponse.json({ error: error.message }, { status: 500 });
    return corsHeaders(response);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const contentPath = path.join(process.cwd(), 'src/lib/content.json');

    let contentData = { slides: [], monthlyMissions: [], fundraisers: [], causes: [] };
    try {
      const contentRaw = await fs.readFile(contentPath, 'utf-8');
      contentData = JSON.parse(contentRaw);
    } catch (e) {
      // ignore
    }

    // Update keys if provided in the body
    if (body.slides) contentData.slides = body.slides;
    if (body.monthlyMissions) contentData.monthlyMissions = body.monthlyMissions;
    if (body.fundraisers) contentData.fundraisers = body.fundraisers;
    if (body.causes) contentData.causes = body.causes;

    await fs.writeFile(contentPath, JSON.stringify(contentData, null, 2), 'utf-8');

    const response = NextResponse.json({ success: true, message: 'Content updated successfully' });
    return corsHeaders(response);
  } catch (error) {
    console.error('Error saving admin content:', error);
    const response = NextResponse.json({ error: error.message }, { status: 500 });
    return corsHeaders(response);
  }
}
