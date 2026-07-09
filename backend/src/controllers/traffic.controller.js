const trafficService = require('../services/traffic.service');

async function getStats(req, res, next) {
  try {
    const stats = await trafficService.getTrafficStats();
    res.json(stats);
  } catch (error) {
    next(error);
  }
}

async function updateStats(req, res, next) {
  try {
    const updated = await trafficService.updateTrafficStats(req.body);
    res.json({ success: true, stats: updated });
  } catch (error) {
    next(error);
  }
}

async function track(req, res, next) {
  try {
    const updated = await trafficService.trackVisit(req.body);
    res.json({ success: true, stats: updated });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getStats,
  updateStats,
  track
};
