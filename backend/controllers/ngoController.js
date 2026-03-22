const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findNgoByEmail, createNgo } = require('../queries/ngoQueries');

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, mission, causeArea } = req.body;

    const existing = await findNgoByEmail(email);
    if (existing) {
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newId = await createNgo({ name, passwordHash, email, mission, causeArea });

    res.status(201).json({ success: true, ngoId: newId });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const ngo = await findNgoByEmail(email);
    if (!ngo) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const passwordMatch = await bcrypt.compare(password, ngo.Password);
    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: ngo.NGO_ID, role: 'ngo', name: ngo.Name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ success: true, token, name: ngo.Name });
  } catch (err) {
    next(err);
  }
};
