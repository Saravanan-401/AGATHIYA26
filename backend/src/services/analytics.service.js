const prisma = require('../config/db');

async function getAnalyticsData() {
  const users = await prisma.user.findMany({
    orderBy: { registeredAt: 'desc' }
  });
  
  const donations = await prisma.donation.findMany({
    orderBy: { date: 'desc' }
  });

  const causesCount = await prisma.cause.count();
  const fundraisers = await prisma.fundraiser.findMany();
  const missions = await prisma.monthlyMission.findMany();

  const fundraisersCount = fundraisers.length;
  const missionsCount = missions.length;

  const totalFundraiserTarget = fundraisers.reduce((sum, f) => sum + f.target, 0);
  const totalFundraiserRaised = fundraisers.reduce((sum, f) => sum + f.raised, 0);

  const totalMissionTarget = missions.reduce((sum, m) => sum + m.target, 0);
  const totalMissionRaised = missions.reduce((sum, m) => sum + m.raised, 0);

  const totalTarget = totalFundraiserTarget + totalMissionTarget;
  const totalRaised = totalFundraiserRaised + totalMissionRaised;

  return {
    users,
    donations,
    causesCount,
    fundraisersCount,
    missionsCount,
    totalTarget,
    totalRaised
  };
}

module.exports = {
  getAnalyticsData
};
