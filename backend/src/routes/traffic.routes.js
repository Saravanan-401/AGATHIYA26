const express = require('express');
const router = express.Router();
const trafficController = require('../controllers/traffic.controller');

router.get('/', trafficController.getStats);
router.post('/', trafficController.updateStats);
router.post('/track', trafficController.track);

module.exports = router;
