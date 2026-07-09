const express = require('express');
const router = express.Router();
const beneficiaryController = require('../controllers/beneficiary.controller');

router.get('/', beneficiaryController.getStats);
router.post('/', beneficiaryController.updateStats);

module.exports = router;
