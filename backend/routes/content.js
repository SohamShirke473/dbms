const express = require('express');
const router = express.Router();
const { verifyToken, isNGO, isInfluencer } = require('../middleware/auth');
const contentController = require('../controllers/contentController');

// Influencer submits content
router.post('/', verifyToken, isInfluencer, contentController.submit);

// NGO gets pending content for a campaign
router.get('/pending/:campaignId', verifyToken, isNGO, contentController.getPendingByCampaign);

// NGO updates content status (approve/reject)
router.put('/:id/status', verifyToken, isNGO, contentController.updateStatus);

// Get content for a specific collaboration
router.get('/collaboration/:collaborationId', verifyToken, contentController.getByCollaboration);

module.exports = router;
