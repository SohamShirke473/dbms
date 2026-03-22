const db = require('../config/db');

const findInfluencerByEmail = async (email) => {
  const [rows] = await db.query(
    'SELECT * FROM INFLUENCER WHERE Email = ?',
    [email]
  );
  return rows[0] || null;
};

const createInfluencer = async ({ name, passwordHash, email, niche, platformType }) => {
  const [result] = await db.query(
    `INSERT INTO INFLUENCER (Name, Password, Email, Niche, Platform_Type)
     VALUES (?, ?, ?, ?, ?)`,
    [name, passwordHash, email, niche, platformType]
  );
  return result.insertId;
};

const getAllInfluencers = async () => {
    const [rows] = await db.query(
        'SELECT INFLUENCER_ID, Name, Email, Niche, Follower_Count, Engagement_Rate, Platform_Type, Created_At FROM INFLUENCER ORDER BY Created_At DESC'
    );
    return rows;
}

module.exports = { findInfluencerByEmail, createInfluencer, getAllInfluencers };
