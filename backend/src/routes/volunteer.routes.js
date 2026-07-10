const express = require('express');
const router = express.Router();
const volunteerController = require('../controllers/volunteer.controller');

const { validateRegister } = require('../validations/volunteer.validation');

router.get('/', volunteerController.getStats);
router.post('/', volunteerController.updateStats);
router.post('/register', validateRegister, volunteerController.register);
router.get('/list', volunteerController.list);

module.exports = router;
