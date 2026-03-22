const express = require('express');
const router = express.Router();
const { verifyToken, isNGO } = require('../middleware/auth');
const reportController = require('../controllers/reportController');

// Get report for a specific campaign
router.get('/:campaignId', reportController.getByCampaign);

// Get platform stats (could be public or admin-only, making it public for now)
router.get('/platform/stats', reportController.getPlatformStats);

// Get top influencers (public)
router.get('/platform/top-influencers', reportController.getTopInfluencers);

// NGO creates a report for a completed campaign
router.post('/', verifyToken, isNGO, reportController.create);

module.exports = router;
