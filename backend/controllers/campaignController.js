const queries = require('../queries/campaignQueries');

exports.getAllActive = async (req, res, next) => {
  try {
    const campaigns = await queries.getAllActiveCampaigns();
    res.json({ success: true, data: campaigns });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const campaign = await queries.getCampaignById(req.params.id);
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }
    res.json({ success: true, data: campaign });
  } catch (err) {
    next(err);
  }
};

exports.getMyNgoCampaigns = async (req, res, next) => {
  try {
    const ngoId = req.user.id;
    const campaigns = await queries.getCampaignsByNgo(ngoId);
    res.json({ success: true, data: campaigns });
  } catch(err) {
      next(err);
  }
}

exports.create = async (req, res, next) => {
  try {
    const { title, description, objective, startDate, endDate, budget } = req.body;
    const ngoId = req.user.id;

    if (!title || !startDate || !endDate || !budget) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const newId = await queries.createCampaign({
      ngoId, title, description, objective, startDate, endDate, budget
    });

    res.status(201).json({ success: true, campaignId: newId });
  } catch (err) {
    next(err);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['draft', 'active', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const affected = await queries.updateCampaignStatus(req.params.id, status);
    if (affected === 0) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }
    res.json({ success: true, message: 'Status updated' });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
      const affected = await queries.deleteCampaign(req.params.id);
      if (affected === 0) {
          return res.status(404).json({ success: false, message: 'Campaign not found' })
      }
      res.json({ success: true, message: 'Campaign deleted' })
  } catch(err) {
      next(err);
  }
}

exports.search = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ success: false, message: 'Search keyword required' });
    const results = await queries.searchCampaigns(q);
    res.json({ success: true, data: results });
  } catch (err) {
    next(err);
  }
};
