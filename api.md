# NGO Platform API Documentation

Base URL: `http://localhost:3000/api`

## NGO Endpoints (`/ngo`)
- `POST /register`: Register a new NGO.
- `POST /login`: Login for NGOs.

## Influencer Endpoints (`/influencer`)
- `POST /register`: Register a new Influencer.
- `POST /login`: Login for Influencers.
- `GET /`: Get all influencers.

## Campaign Endpoints (`/campaigns`)
- `GET /`: Get all active campaigns (Public).
- `GET /search`: Search for campaigns (Public).
- `GET /:id`: Get campaign by ID (Public).
- `POST /`: Create a new campaign (NGO only).
- `PUT /:id/status`: Update campaign status (NGO only).
- `DELETE /:id`: Remove a campaign (NGO only).
- `GET /my/campaigns`: Get campaigns for the logged-in NGO (NGO only).

## Collaboration Endpoints (`/collaborations`)
- `GET /campaign/:campaignId`: Get collaborations for a specific campaign (NGO only).
- `GET /my`: Get collaborations for the logged-in influencer (Influencer only).
- `POST /`: Apply for a campaign (Influencer only).
- `PUT /:id/status`: Update collaboration status - accept/reject (NGO only).

## Content Endpoints (`/content`)
- `POST /`: Submit content (Influencer only).
- `GET /pending/:campaignId`: Get pending content for a campaign (NGO only).
- `PUT /:id/status`: Update content status - approve/reject (NGO only).
- `GET /collaboration/:collaborationId`: Get content for a specific collaboration.

## Report Endpoints (`/reports`)
- `GET /:campaignId`: Get report for a specific campaign.
- `GET /platform/stats`: Get platform-wide statistics.
- `GET /platform/top-influencers`: Get top-performing influencers.
- `POST /`: Create a report for a completed campaign (NGO only).

---
*Note: Endpoints marked with (NGO only) or (Influencer only) require a valid JWT token in the `Authorization` header.*
