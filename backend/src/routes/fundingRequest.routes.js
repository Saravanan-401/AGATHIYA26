const express = require('express');
const router = express.Router();
const fundingRequestController = require('../controllers/fundingRequest.controller');

router.post('/', fundingRequestController.createRequest);
router.get('/', fundingRequestController.getRequests);

module.exports = router;
