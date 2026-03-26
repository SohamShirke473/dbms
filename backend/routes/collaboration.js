const express = require('express');
const router = express.Router();
const { verifyToken, isNGO, isInfluencer } = require('../middleware/auth');
const collaborationController = require('../controllers/collaborationController');

// NGO fetching all their collaborations
router.get('/ngo', verifyToken, isNGO, collaborationController.getByNgo);

// NGO fetching collaborations for a specific campaign
router.get('/campaign/:campaignId', verifyToken, isNGO, collaborationController.getByCampaign);

// Influencer fetching their own collaborations
router.get('/my', verifyToken, isInfluencer, collaborationController.getMyCollaborations);

// Influencer applies for a campaign
router.post('/', verifyToken, isInfluencer, collaborationController.apply);

// NGO updates status (accept/reject)
router.put('/:id/status', verifyToken, isNGO, collaborationController.updateStatus);

module.exports = router;
