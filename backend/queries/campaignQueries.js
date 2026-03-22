const db = require('../config/db');

const getAllActiveCampaigns = async () => {
  const [rows] = await db.query(
    `SELECT 
       cam.Campaign_ID,
       cam.Title,
       cam.Description,
       cam.Objective,
       cam.Start_Date,
       cam.End_Date,
       cam.Budget,
       cam.Status,
       n.Name AS ngo_name,
       n.Cause_Area
     FROM CAMPAIGN cam
     INNER JOIN NGO n ON cam.NGO_ID = n.NGO_ID
     WHERE cam.Status = 'active'
     ORDER BY cam.Created_At DESC`
  );
  return rows;
};

const getCampaignById = async (campaignId) => {
  const [rows] = await db.query(
    `SELECT 
       cam.*,
       n.Name AS ngo_name,
       n.Mission,
       n.Cause_Area,
       n.Email AS ngo_email
     FROM CAMPAIGN cam
     INNER JOIN NGO n ON cam.NGO_ID = n.NGO_ID
     WHERE cam.Campaign_ID = ?`,
    [campaignId]
  );
  return rows[0] || null;
};

const getCampaignsByNgo = async (ngoId) => {
  const [rows] = await db.query(
    `SELECT 
       Campaign_ID,
       Title,
       Status,
       Start_Date,
       End_Date,
       Budget,
       Created_At
     FROM CAMPAIGN
     WHERE NGO_ID = ?
     ORDER BY Created_At DESC`,
    [ngoId]
  );
  return rows;
};

const createCampaign = async ({ ngoId, title, description, objective, startDate, endDate, budget }) => {
  const [result] = await db.query(
    `INSERT INTO CAMPAIGN 
      (NGO_ID, Title, Description, Objective, Start_Date, End_Date, Budget, Status)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'draft')`,
    [ngoId, title, description, objective, startDate, endDate, budget]
  );
  return result.insertId;
};

const updateCampaignStatus = async (campaignId, status) => {
  const [result] = await db.query(
    'UPDATE CAMPAIGN SET Status = ? WHERE Campaign_ID = ?',
    [status, campaignId]
  );
  return result.affectedRows;
};

const deleteCampaign = async (campaignId) => {
  const [result] = await db.query(
    'DELETE FROM CAMPAIGN WHERE Campaign_ID = ?',
    [campaignId]
  );
  return result.affectedRows;
};

const searchCampaigns = async (keyword) => {
  const [rows] = await db.query(
    `SELECT cam.*, n.Name AS ngo_name 
     FROM CAMPAIGN cam
     INNER JOIN NGO n ON cam.NGO_ID = n.NGO_ID
     WHERE (cam.Title LIKE ? OR cam.Description LIKE ?)
     AND cam.Status = 'active'`,
    [`%${keyword}%`, `%${keyword}%`]
  );
  return rows;
};

module.exports = {
  getAllActiveCampaigns,
  getCampaignById,
  getCampaignsByNgo,
  createCampaign,
  updateCampaignStatus,
  deleteCampaign,
  searchCampaigns
};
