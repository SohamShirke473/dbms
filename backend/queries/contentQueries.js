const db = require('../config/db');

const submitContent = async ({ collaborationId, contentType, contentUrl }) => {
  const [result] = await db.query(
    `INSERT INTO CONTENT (Collaboration_ID, Content_Type, Content_URL, Approval_Status)
     VALUES (?, ?, ?, 'pending')`,
    [collaborationId, contentType, contentUrl]
  );
  return result.insertId;
};

const getPendingContentByCampaign = async (campaignId) => {
  const [rows] = await db.query(
    `SELECT 
       c.Content_ID,
       c.Content_Type,
       c.Content_URL,
       c.Submitted_At,
       col.Role,
       i.Name AS influencer_name
     FROM CONTENT c
     INNER JOIN COLLABORATION col ON c.Collaboration_ID = col.Collaboration_ID
     INNER JOIN INFLUENCER i ON col.Influencer_ID = i.INFLUENCER_ID
     WHERE col.Campaign_ID = ? AND c.Approval_Status = 'pending'`,
    [campaignId]
  );
  return rows;
};

const updateContentStatus = async (contentId, status) => {
  const [result] = await db.query(
    'UPDATE CONTENT SET Approval_Status = ?, Approved_At = NOW() WHERE Content_ID = ?',
    [status, contentId]
  );
  return result.affectedRows;
};

const getContentByCollaboration = async (collaborationId) => {
    const [rows] = await db.query(
        'SELECT * FROM CONTENT WHERE Collaboration_ID = ? ORDER BY Submitted_At DESC',
        [collaborationId]
    )
    return rows;
}

const getContentByNgo = async (ngoId) => {
  const [rows] = await db.query(
    `SELECT 
       c.Content_ID,
       c.Content_Type,
       c.Content_URL,
       c.Approval_Status as Status,
       c.Submitted_At,
       col.Collaboration_ID,
       col.Role,
       cam.Campaign_ID,
       cam.Title AS campaign_title,
       i.INFLUENCER_ID,
       i.Name AS influencer_name
     FROM CONTENT c
     INNER JOIN COLLABORATION col ON c.Collaboration_ID = col.Collaboration_ID
     INNER JOIN CAMPAIGN cam ON col.Campaign_ID = cam.Campaign_ID
     INNER JOIN INFLUENCER i ON col.Influencer_ID = i.INFLUENCER_ID
     WHERE cam.NGO_ID = ?`,
    [ngoId]
  );
  return rows;
};

module.exports = {
  submitContent,
  getPendingContentByCampaign,
  getContentByNgo,
  updateContentStatus,
  getContentByCollaboration
};
