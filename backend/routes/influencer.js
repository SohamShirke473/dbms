const express = require('express');
const router = express.Router();
const influencerController = require('../controllers/influencerController');

router.post('/register', influencerController.register);
router.post('/login', influencerController.login);
router.get('/', influencerController.getAll);

module.exports = router;
