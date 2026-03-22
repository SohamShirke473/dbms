const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findInfluencerByEmail, createInfluencer, getAllInfluencers } = require('../queries/influencerQueries');

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, niche, platformType } = req.body;

    const existing = await findInfluencerByEmail(email);
    if (existing) {
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newId = await createInfluencer({ name, passwordHash, email, niche, platformType });

    res.status(201).json({ success: true, influencerId: newId });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const influencer = await findInfluencerByEmail(email);
    if (!influencer) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const passwordMatch = await bcrypt.compare(password, influencer.Password);
    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: influencer.INFLUENCER_ID, role: 'influencer', name: influencer.Name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ success: true, token, name: influencer.Name });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
    try {
        const influencers = await getAllInfluencers();
        res.json({ success: true, data: influencers });
    } catch (err) {
        next(err);
    }
}
