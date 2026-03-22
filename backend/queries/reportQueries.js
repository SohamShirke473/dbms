const db = require('../config/db');

const getReportByCampaign = async (campaignId) => {
  const [rows] = await db.query(
    'SELECT * FROM IMPACT_REPORT WHERE Campaign_ID = ?',
    [campaignId]
  );
  return rows[0] || null;
};

const getPlatformStats = async () => {
  const [rows] = await db.query(
    `SELECT 
       COUNT(DISTINCT c.Campaign_ID) AS total_campaigns,
       COUNT(DISTINCT col.Collaboration_ID) AS total_collaborations,
       SUM(ir.Reach) AS total_reach,
       SUM(ir.Donations) AS total_donations,
       AVG(ir.Awareness_Score) AS avg_awareness_score
     FROM CAMPAIGN c
     LEFT JOIN COLLABORATION col ON c.Campaign_ID = col.Campaign_ID
     LEFT JOIN IMPACT_REPORT ir ON c.Campaign_ID = ir.Campaign_ID`
  );
  return rows[0];
};

const getTopInfluencers = async (limit = 10) => {
  const [rows] = await db.query(
    `SELECT 
       i.INFLUENCER_ID,
       i.Name,
       i.Niche,
       i.Platform_Type,
       i.Follower_Count,
       i.Engagement_Rate,
       COUNT(col.Collaboration_ID) AS total_collaborations
     FROM INFLUENCER i
     LEFT JOIN COLLABORATION col ON i.INFLUENCER_ID = col.Influencer_ID
     GROUP BY i.INFLUENCER_ID
     ORDER BY i.Engagement_Rate DESC
     LIMIT ?`,
    [limit]
  );
  return rows;
};

const createReport = async ({ campaignId, reach, clicks, donations, awarenessScore }) => {
  const [result] = await db.query(
    `INSERT INTO IMPACT_REPORT 
      (Campaign_ID, Reach, Clicks, Donations, Awareness_Score)
     VALUES (?, ?, ?, ?, ?)`,
    [campaignId, reach, clicks, donations, awarenessScore]
  );
  return result.insertId;
};

module.exports = {
  getReportByCampaign,
  getPlatformStats,
  getTopInfluencers,
  createReport
};
