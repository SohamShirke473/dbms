const db = require('../config/db');

const getCollaborationsByCampaign = async (campaignId) => {
  const [rows] = await db.query(
    `SELECT 
       col.Collaboration_ID,
       col.Role,
       col.Compensation_Type,
       col.Status,
       col.Joined_At,
       i.INFLUENCER_ID,
       i.Name AS influencer_name,
       i.Email AS influencer_email,
       i.Niche,
       i.Follower_Count,
       i.Engagement_Rate,
       i.Platform_Type
     FROM COLLABORATION col
     INNER JOIN INFLUENCER i ON col.Influencer_ID = i.INFLUENCER_ID
     WHERE col.Campaign_ID = ?`,
    [campaignId]
  );
  return rows;
};

const getCollaborationsByInfluencer = async (influencerId) => {
  const [rows] = await db.query(
    `SELECT 
       col.Collaboration_ID,
       col.Status,
       col.Role,
       col.Compensation_Type,
       cam.Title AS campaign_title,
       cam.Start_Date,
       cam.End_Date,
       n.Name AS ngo_name
     FROM COLLABORATION col
     INNER JOIN CAMPAIGN cam ON col.Campaign_ID = cam.Campaign_ID
     INNER JOIN NGO n ON cam.NGO_ID = n.NGO_ID
     WHERE col.Influencer_ID = ?
     ORDER BY col.Joined_At DESC`,
    [influencerId]
  );
  return rows;
};

const createCollaboration = async ({ campaignId, influencerId, ngoId, role, compensationType }) => {
  const [result] = await db.query(
    `INSERT INTO COLLABORATION 
      (Campaign_ID, Influencer_ID, NGO_ID, Role, Compensation_Type, Status)
     VALUES (?, ?, ?, ?, ?, 'pending')`,
    [campaignId, influencerId, ngoId, role, compensationType]
  );
  return result.insertId;
};

const updateCollaborationStatus = async (collaborationId, status) => {
  const [result] = await db.query(
    'UPDATE COLLABORATION SET Status = ? WHERE Collaboration_ID = ?',
    [status, collaborationId]
  );
  return result.affectedRows;
};

const getCollaborationsByNgo = async (ngoId) => {
  const [rows] = await db.query(
    `SELECT 
       col.Collaboration_ID,
       col.Role,
       col.Compensation_Type,
       col.Status,
       col.Joined_At,
       col.Campaign_ID,
       cam.Title AS campaign_title,
       i.INFLUENCER_ID,
       i.Name AS influencer_name
     FROM COLLABORATION col
     INNER JOIN CAMPAIGN cam ON col.Campaign_ID = cam.Campaign_ID
     INNER JOIN INFLUENCER i ON col.Influencer_ID = i.INFLUENCER_ID
     WHERE cam.NGO_ID = ?`,
    [ngoId]
  );
  return rows;
};

module.exports = {
  getCollaborationsByCampaign,
  getCollaborationsByInfluencer,
  getCollaborationsByNgo,

  createCollaboration,
  updateCollaborationStatus
};
