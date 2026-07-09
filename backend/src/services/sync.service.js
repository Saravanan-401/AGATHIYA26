const prisma = require('../config/db');

async function syncUser(userData) {
  const exists = await prisma.user.findFirst({
    where: { email: userData.email.toLowerCase() }
  });

  if (!exists) {
    return await prisma.user.create({
      data: {
        name: userData.name,
        email: userData.email.toLowerCase(),
        password: userData.password || 'password123',
        phone: userData.phone || ''
      }
    });
  }
  return exists;
}

async function syncDonation(donData) {
  const exists = await prisma.donation.findUnique({
    where: { payment_id: donData.payment_id }
  });

  if (!exists) {
    const newDonation = await prisma.donation.create({
      data: {
        payment_id: donData.payment_id,
        order_id: donData.order_id,
        amount: Number(donData.amount),
        campaignTitle: donData.campaignTitle,
        campaignId: donData.campaignId,
        email: donData.email,
        donorName: donData.donorName,
        source: donData.source || 'Website' // Capture specific tracking source if sent
      }
    });

    // Auto-increment related Beneficiary Impact statistics in the database in real time
    const amount = Number(donData.amount);
    const title = (donData.campaignTitle || '').toLowerCase();
    
    let stats = await prisma.beneficiaryAnalytics.findFirst();
    if (!stats) {
      stats = await prisma.beneficiaryAnalytics.create({ data: {} });
    }

    const updateData = {
      beneficiariesHelped: { increment: Math.max(1, Math.round(amount / 200)) },
      familiesSupported: { increment: Math.max(1, Math.round(amount / 500)) }
    };

    if (title.includes('feed') || title.includes('food') || title.includes('hungry') || title.includes('meal')) {
      updateData.mealsServed = { increment: Math.round(amount / 10) }; // 1 meal = ₹10
    } else if (title.includes('education') || title.includes('sponsor') || title.includes('school') || title.includes('child')) {
      updateData.childrenEducated = { increment: Math.max(1, Math.round(amount / 1000)) };
      updateData.scholarshipsGiven = { increment: Math.max(1, Math.round(amount / 2000)) };
    } else if (title.includes('medical') || title.includes('aid') || title.includes('elder') || title.includes('hospital')) {
      updateData.patientsTreated = { increment: Math.max(1, Math.round(amount / 300)) };
    } else if (title.includes('environment') || title.includes('tree') || title.includes('plant')) {
      updateData.treesPlanted = { increment: Math.round(amount / 50) }; // 1 tree = ₹50
    } else if (title.includes('animal') || title.includes('stray') || title.includes('rescue')) {
      updateData.animalsRescued = { increment: Math.max(1, Math.round(amount / 400)) };
    } else {
      updateData.projectsSupported = { increment: 1 };
    }

    await prisma.beneficiaryAnalytics.update({
      where: { id: stats.id },
      data: updateData
    });

    return newDonation;
  }
  
  return exists;
}

module.exports = {
  syncUser,
  syncDonation
};
