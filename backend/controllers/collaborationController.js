const queries = require('../queries/collaborationQueries');

exports.getByCampaign = async (req, res, next) => {
    try {
        const campaignId = req.params.campaignId;
        const collaborations = await queries.getCollaborationsByCampaign(campaignId);
        res.json({ success: true, data: collaborations });
    } catch(err) {
        next(err);
    }
}

exports.getByNgo = async (req, res, next) => {
    try {
        const ngoId = req.user.id;
        const collaborations = await queries.getCollaborationsByNgo(ngoId);
        res.json({ success: true, data: collaborations });
    } catch(err) {
        next(err);
    }
}

exports.getMyCollaborations = async (req, res, next) => {
    try {
        const influencerId = req.user.id;
        const collaborations = await queries.getCollaborationsByInfluencer(influencerId);
        res.json({ success: true, data: collaborations });
    } catch (err) {
        next(err);
    }
}

exports.apply = async (req, res, next) => {
    try {
        const influencerId = req.user.id;
        const { campaignId, role, compensationType } = req.body;

        if (!campaignId || !role) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        const campaignQueries = require('../queries/campaignQueries');
        const campaign = await campaignQueries.getCampaignById(campaignId);
        if (!campaign) {
            return res.status(404).json({ success: false, message: 'Campaign not found' });
        }

        const ngoId = campaign.NGO_ID;

        const newId = await queries.createCollaboration({
            campaignId, influencerId, ngoId, role, compensationType
        });

        res.status(201).json({ success: true, collaborationId: newId });
    } catch (err) {
        next(err);
    }
}

exports.updateStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const validStatuses = ['pending', 'accepted', 'rejected', 'completed'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ success: false, message: 'Invalid status value' });
        }

        const affected = await queries.updateCollaborationStatus(req.params.id, status);
        if (affected === 0) {
            return res.status(404).json({ success: false, message: 'Collaboration not found' });
        }
        res.json({ success: true, message: 'Status updated' });
    } catch (err) {
        next(err);
    }
}
