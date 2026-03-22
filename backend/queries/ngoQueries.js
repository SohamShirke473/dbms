const db = require('../config/db');

const findNgoByEmail = async (email) => {
  const [rows] = await db.query(
    'SELECT * FROM NGO WHERE Email = ?',
    [email]
  );
  return rows[0] || null;
};

const createNgo = async ({ name, passwordHash, email, mission, causeArea }) => {
  const [result] = await db.query(
    `INSERT INTO NGO (Name, Password, Email, Mission, Cause_Area)
     VALUES (?, ?, ?, ?, ?)`,
    [name, passwordHash, email, mission, causeArea]
  );
  return result.insertId;
};

module.exports = { findNgoByEmail, createNgo };
