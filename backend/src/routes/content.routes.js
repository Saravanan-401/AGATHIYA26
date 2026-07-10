const express = require('express');
const router = express.Router();
const contentController = require('../controllers/content.controller');

router.get('/version', contentController.getContentVersion);
router.get('/', contentController.getContent);
router.post('/', contentController.updateContent);

module.exports = router;
