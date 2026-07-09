const express = require('express');
const router = express.Router();
const volunteerController = require('../controllers/volunteer.controller');

router.get('/', volunteerController.getStats);
router.post('/', volunteerController.updateStats);
router.post('/register', volunteerController.register);
router.get('/list', volunteerController.list);

module.exports = router;
