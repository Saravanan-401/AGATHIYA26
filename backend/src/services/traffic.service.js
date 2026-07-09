const prisma = require('../config/db');

async function getTrafficStats() {
  let stats = await prisma.trafficAnalytics.findFirst();
  if (!stats) {
    stats = await prisma.trafficAnalytics.create({
      data: {
        visitorsToday: 0,
        uniqueVisitors: 0,
        returningVisitors: 0,
        bounceRate: 35.4,
        sessionDuration: 180.0,
        organic: 0,
        googleAds: 0,
        facebook: 0,
        instagram: 0,
        whatsapp: 0,
        linkedin: 0,
        direct: 0,
        email: 0
      }
    });
  }
  return stats;
}

async function updateTrafficStats(data) {
  const stats = await getTrafficStats();
  return await prisma.trafficAnalytics.update({
    where: { id: stats.id },
    data: {
      visitorsToday: data.visitorsToday !== undefined ? Number(data.visitorsToday) : undefined,
      uniqueVisitors: data.uniqueVisitors !== undefined ? Number(data.uniqueVisitors) : undefined,
      returningVisitors: data.returningVisitors !== undefined ? Number(data.returningVisitors) : undefined,
      bounceRate: data.bounceRate !== undefined ? Number(data.bounceRate) : undefined,
      sessionDuration: data.sessionDuration !== undefined ? Number(data.sessionDuration) : undefined,
      organic: data.organic !== undefined ? Number(data.organic) : undefined,
      googleAds: data.googleAds !== undefined ? Number(data.googleAds) : undefined,
      facebook: data.facebook !== undefined ? Number(data.facebook) : undefined,
      instagram: data.instagram !== undefined ? Number(data.instagram) : undefined,
      whatsapp: data.whatsapp !== undefined ? Number(data.whatsapp) : undefined,
      linkedin: data.linkedin !== undefined ? Number(data.linkedin) : undefined,
      direct: data.direct !== undefined ? Number(data.direct) : undefined,
      email: data.email !== undefined ? Number(data.email) : undefined
    }
  });
}

async function trackVisit(payload) {
  const stats = await getTrafficStats();
  const source = (payload.source || 'direct').toLowerCase();
  
  const updateData = {
    visitorsToday: { increment: 1 }
  };

  if (payload.isNew) {
    updateData.uniqueVisitors = { increment: 1 };
  } else {
    updateData.returningVisitors = { increment: 1 };
  }

  // Map incoming source to db column
  if (source.includes('google') && source.includes('ad')) {
    updateData.googleAds = { increment: 1 };
  } else if (source.includes('facebook') || source === 'fb') {
    updateData.facebook = { increment: 1 };
  } else if (source.includes('instagram') || source === 'ig') {
    updateData.instagram = { increment: 1 };
  } else if (source.includes('whatsapp') || source === 'wa') {
    updateData.whatsapp = { increment: 1 };
  } else if (source.includes('linkedin')) {
    updateData.linkedin = { increment: 1 };
  } else if (source.includes('email') || source === 'newsletter') {
    updateData.email = { increment: 1 };
  } else if (source === 'organic' || source.includes('search') || source === 'google' || source === 'yahoo' || source === 'bing') {
    updateData.organic = { increment: 1 };
  } else {
    updateData.direct = { increment: 1 };
  }

  return await prisma.trafficAnalytics.update({
    where: { id: stats.id },
    data: updateData
  });
}

module.exports = {
  getTrafficStats,
  updateTrafficStats,
  trackVisit
};
