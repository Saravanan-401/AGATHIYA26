const prisma = require('../config/db');

async function getBeneficiaryStats() {
  let stats = await prisma.beneficiaryAnalytics.findFirst();
  if (!stats) {
    stats = await prisma.beneficiaryAnalytics.create({
      data: {
        projectsSupported: 15,
        beneficiariesHelped: 12450,
        familiesSupported: 3200,
        childrenEducated: 450,
        patientsTreated: 820,
        mealsServed: 25000,
        treesPlanted: 1200,
        animalsRescued: 340,
        scholarshipsGiven: 180,
        womenEmpowered: 290
      }
    });
  }
  return stats;
}

async function updateBeneficiaryStats(data) {
  const stats = await getBeneficiaryStats();
  return await prisma.beneficiaryAnalytics.update({
    where: { id: stats.id },
    data: {
      projectsSupported: data.projectsSupported !== undefined ? Number(data.projectsSupported) : undefined,
      beneficiariesHelped: data.beneficiariesHelped !== undefined ? Number(data.beneficiariesHelped) : undefined,
      familiesSupported: data.familiesSupported !== undefined ? Number(data.familiesSupported) : undefined,
      childrenEducated: data.childrenEducated !== undefined ? Number(data.childrenEducated) : undefined,
      patientsTreated: data.patientsTreated !== undefined ? Number(data.patientsTreated) : undefined,
      mealsServed: data.mealsServed !== undefined ? Number(data.mealsServed) : undefined,
      treesPlanted: data.treesPlanted !== undefined ? Number(data.treesPlanted) : undefined,
      animalsRescued: data.animalsRescued !== undefined ? Number(data.animalsRescued) : undefined,
      scholarshipsGiven: data.scholarshipsGiven !== undefined ? Number(data.scholarshipsGiven) : undefined,
      womenEmpowered: data.womenEmpowered !== undefined ? Number(data.womenEmpowered) : undefined
    }
  });
}

module.exports = {
  getBeneficiaryStats,
  updateBeneficiaryStats
};
