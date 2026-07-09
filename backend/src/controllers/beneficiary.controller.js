const beneficiaryService = require('../services/beneficiary.service');

async function getStats(req, res, next) {
  try {
    const stats = await beneficiaryService.getBeneficiaryStats();
    res.json(stats);
  } catch (error) {
    next(error);
  }
}

async function updateStats(req, res, next) {
  try {
    const updated = await beneficiaryService.updateBeneficiaryStats(req.body);
    res.json({ success: true, stats: updated });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getStats,
  updateStats
};
