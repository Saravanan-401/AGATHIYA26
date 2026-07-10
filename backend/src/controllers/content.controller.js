const contentService = require('../services/content.service');

async function getContent(req, res, next) {
  try {
    const data = await contentService.getFullContent();
    res.json(data);
  } catch (error) {
    next(error);
  }
}

async function updateContent(req, res, next) {
  try {
    const result = await contentService.updateFullContent(req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function getContentVersion(req, res, next) {
  try {
    const version = contentService.getContentVersion();
    res.json({ version });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getContent,
  updateContent,
  getContentVersion
};
