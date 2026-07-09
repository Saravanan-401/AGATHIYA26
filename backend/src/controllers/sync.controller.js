const syncService = require('../services/sync.service');

async function syncData(req, res, next) {
  try {
    const { type, data } = req.body;
    if (!type || !data) {
      return res.status(400).json({ error: 'Missing type or data' });
    }

    let result;
    if (type === 'user') {
      result = await syncService.syncUser(data);
    } else if (type === 'donation') {
      result = await syncService.syncDonation(data);
    } else {
      return res.status(400).json({ error: 'Invalid sync type' });
    }

    res.json({ success: true, result });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  syncData
};
