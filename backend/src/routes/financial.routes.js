const express = require('express');
const router = express.Router();
const financialController = require('../controllers/financial.controller');

router.get('/', financialController.getStats);
router.post('/', financialController.updateStats);

module.exports = router;
