const express = require('express');
const router = express.Router();
const ngoController = require('../controllers/ngoController');

router.post('/register', ngoController.register);
router.post('/login', ngoController.login);

module.exports = router;
