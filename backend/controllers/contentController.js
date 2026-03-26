const queries = require('../queries/contentQueries');

exports.submit = async (req, res, next) => {
    try {
        const { collaborationId, contentType, contentUrl } = req.body;

        if (!collaborationId || !contentType || !contentUrl) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        const newId = await queries.submitContent({
            collaborationId, contentType, contentUrl
        });

        res.status(201).json({ success: true, contentId: newId });
    } catch (err) {
        next(err);
    }
}

exports.getByNgo = async (req, res, next) => {
    try {
        const ngoId = req.user.id;
        const content = await queries.getContentByNgo(ngoId);
        res.json({ success: true, data: content });
    } catch(err) {
        next(err);
    }
}

exports.getPendingByCampaign = async (req, res, next) => {
    try {
        const pendingContent = await queries.getPendingContentByCampaign(req.params.campaignId);
        res.json({ success: true, data: pendingContent });
    } catch(err) {
        next(err);
    }
}

exports.updateStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const validStatuses = ['pending', 'accepted', 'rejected'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ success: false, message: 'Invalid status value' });
        }

        const affected = await queries.updateContentStatus(req.params.id, status);
        if (affected === 0) {
            return res.status(404).json({ success: false, message: 'Content not found' });
        }
        res.json({ success: true, message: 'Content status updated' });
    } catch(err) {
        next(err);
    }
}

exports.getByCollaboration = async (req, res, next) => {
    try {
        const content = await queries.getContentByCollaboration(req.params.collaborationId);
        res.json({ success: true, data: content });
    } catch(err) {
        next(err);
    }
}
