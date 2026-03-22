const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findNgoByEmail, createNgo } = require('../queries/ngoQueries');
const { findInfluencerByEmail, createInfluencer } = require('../queries/influencerQueries');

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role, ...otherData } = req.body;

    if (!role) {
      return res.status(400).json({ success: false, message: 'Role is required' });
    }

    if (role === 'ngo') {
      const existing = await findNgoByEmail(email);
      if (existing) return res.status(409).json({ success: false, message: 'Email already registered' });
      
      const passwordHash = await bcrypt.hash(password, 10);
      const newId = await createNgo({ name, passwordHash, email, ...otherData });
      
      const token = jwt.sign({ id: newId, role: 'ngo', name }, process.env.JWT_SECRET, { expiresIn: '7d' });
      return res.status(201).json({ 
        token, 
        user: { id: newId, email, name, role: 'ngo' } 
      });
    } else if (role === 'influencer') {
      const existing = await findInfluencerByEmail(email);
      if (existing) return res.status(409).json({ success: false, message: 'Email already registered' });
      
      const passwordHash = await bcrypt.hash(password, 10);
      const newId = await createInfluencer({ name, passwordHash, email, ...otherData });
      
      const token = jwt.sign({ id: newId, role: 'influencer', name }, process.env.JWT_SECRET, { expiresIn: '7d' });
      return res.status(201).json({ 
        token, 
        user: { id: newId, email, name, role: 'influencer' } 
      });
    } else {
      return res.status(400).json({ success: false, message: 'Invalid role' });
    }
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Try finding in NGO first
    let user = await findNgoByEmail(email);
    let role = 'ngo';

    if (!user) {
      user = await findInfluencerByEmail(email);
      role = 'influencer';
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const passwordMatch = await bcrypt.compare(password, user.Password);
    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const id = role === 'ngo' ? user.NGO_ID : user.INFLUENCER_ID;
    const token = jwt.sign(
      { id, role, name: user.Name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ 
      token, 
      user: { id, email: user.Email, name: user.Name, role } 
    });
  } catch (err) {
    next(err);
  }
};
