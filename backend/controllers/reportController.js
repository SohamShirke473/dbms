const queries = require('../queries/reportQueries');

exports.getByCampaign = async (req, res, next) => {
    try {
        const report = await queries.getReportByCampaign(req.params.campaignId);
        if (!report) {
            return res.status(404).json({ success: false, message: 'Report not found for this campaign' });
        }
        res.json({ success: true, data: report });
    } catch(err) {
        next(err);
    }
}

exports.getPlatformStats = async (req, res, next) => {
    try {
        const stats = await queries.getPlatformStats();
        res.json({ success: true, data: stats });
    } catch(err) {
        next(err);
    }
}

exports.getTopInfluencers = async (req, res, next) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const topInfluencers = await queries.getTopInfluencers(limit);
        res.json({ success: true, data: topInfluencers });
    } catch(err) {
        next(err);
    }
}

exports.create = async (req, res, next) => {
    try {
        const { campaignId, reach, clicks, donations, awarenessScore } = req.body;

        if (!campaignId) {
            return res.status(400).json({ success: false, message: 'Campaign ID is required' });
        }

        const newId = await queries.createReport({
            campaignId,
            reach: reach || 0,
            clicks: clicks || 0,
            donations: donations || 0,
            awarenessScore: awarenessScore || 0
        });

        res.status(201).json({ success: true, reportId: newId });
    } catch(err) {
        next(err);
    }
}
