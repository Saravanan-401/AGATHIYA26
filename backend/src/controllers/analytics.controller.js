const analyticsService = require('../services/analytics.service');

async function getAnalytics(req, res, next) {
  try {
    const data = await analyticsService.getAnalyticsData();
    res.json(data);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAnalytics
};
