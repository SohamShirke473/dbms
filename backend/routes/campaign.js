const express = require('express');
const router = express.Router();
const { verifyToken, isNGO } = require('../middleware/auth');
const campaignController = require('../controllers/campaignController');

// Public
router.get('/', campaignController.getAllActive);
router.get('/search', campaignController.search);
router.get('/:id', campaignController.getById);

// NGO only
router.post('/', verifyToken, isNGO, campaignController.create);
router.put('/:id/status', verifyToken, isNGO, campaignController.updateStatus);
router.delete('/:id', verifyToken, isNGO, campaignController.remove);
router.get('/my/campaigns', verifyToken, isNGO, campaignController.getMyNgoCampaigns);

module.exports = router;
