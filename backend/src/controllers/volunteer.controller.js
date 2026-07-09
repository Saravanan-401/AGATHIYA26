const volunteerService = require('../services/volunteer.service');

async function getStats(req, res, next) {
  try {
    const stats = await volunteerService.getVolunteerStats();
    res.json(stats);
  } catch (error) {
    next(error);
  }
}

async function updateStats(req, res, next) {
  try {
    const updated = await volunteerService.updateVolunteerStats(req.body);
    res.json({ success: true, stats: updated });
  } catch (error) {
    next(error);
  }
}

async function register(req, res, next) {
  try {
    const volunteer = await volunteerService.registerVolunteer(req.body);
    res.status(201).json({ success: true, volunteer });
  } catch (error) {
    next(error);
  }
}

async function list(req, res, next) {
  try {
    const list = await volunteerService.getVolunteersList();
    res.json(list);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getStats,
  updateStats,
  register,
  list
};
