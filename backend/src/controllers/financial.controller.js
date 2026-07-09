const financialService = require('../services/financial.service');

async function getStats(req, res, next) {
  try {
    const stats = await financialService.getFinancialStats();
    res.json(stats);
  } catch (error) {
    next(error);
  }
}

async function updateStats(req, res, next) {
  try {
    const updated = await financialService.updateFinancialStats(req.body);
    res.json({ success: true, stats: updated });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getStats,
  updateStats
};
