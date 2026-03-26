# NGO-Influencer Collaboration Platform - Setup Guide

A full-stack platform connecting NGOs with social media influencers for campaign collaborations.

## Prerequisites

- Node.js (v18+)
- Docker & Docker Compose
- MySQL (or use Docker)

---

## Project Structure

```
dbms/
├── backend/           # Express.js API server
├── frontend/          # React + TypeScript + Vite
├── database/          # MySQL initialization scripts
├── docker-compose.yml # Docker services configuration
└── openapi.yaml       # OpenAPI specification
```

---

## Quick Start (Recommended)

### Option 1: With Docker (Easiest)

1. **Start the database:**
   ```bash
   docker-compose up -d
   ```

2. **Start the backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **Start the frontend (new terminal):**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the app:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000/api

---

## Manual Setup (Without Docker)

### 1. Database Setup

1. Install MySQL locally
2. Create the database:
   ```bash
   mysql -u root -p -e "CREATE DATABASE ngodb;"
   ```
3. Import the schema:
   ```bash
   mysql -u root -p ngodb < database/init.sql
   ```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=ngodb
JWT_SECRET=your_secret_key
PORT=8000
```

Start the server:
```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## API Endpoints

| Feature | Endpoint | Method | Auth |
|---------|----------|--------|------|
| **NGO Registration** | `/api/ngo/register` | POST | No |
| **NGO Login** | `/api/ngo/login` | POST | No |
| **Influencer Registration** | `/api/influencer/register` | POST | No |
| **Influencer Login** | `/api/influencer/login` | POST | No |
| **Get All Campaigns** | `/api/campaigns` | GET | No |
| **Search Campaigns** | `/api/campaigns/search` | GET | No |
| **Create Campaign** | `/api/campaigns` | POST | NGO |
| **Get My Campaigns** | `/api/campaigns/my/campaigns` | GET | NGO |
| **Apply to Campaign** | `/api/collaborations` | POST | Influencer |
| **Get My Collaborations** | `/api/collaborations/my` | GET | Influencer |
| **Submit Content** | `/api/content` | POST | Influencer |
| **Get Platform Stats** | `/api/reports/platform/stats` | GET | No |

---

## User Roles

### NGO
- Register/Login
- Create & manage campaigns
- Review collaboration requests
- Approve/reject content
- View campaign reports

### Influencer
- Register/Login
- Browse & search campaigns
- Apply to campaigns
- Submit content
- Track own collaborations

---

## Environment Variables

### Backend (.env)
```env
DB_HOST=localhost        # Database host
DB_USER=root            # Database username
DB_PASS=rootpassword    # Database password
DB_NAME=ngodb           # Database name
JWT_SECRET=supersecret  # JWT signing key
PORT=8000               # Server port
```

---

## Common Issues

| Issue | Solution |
|-------|----------|
| MySQL connection refused | Ensure MySQL is running or start Docker |
| Port 8000 in use | Change PORT in `.env` |
| JWT errors | Check JWT_SECRET matches |
| Database not found | Run `docker-compose up -d` first |

---

## Tech Stack

- **Backend:** Node.js, Express.js, MySQL, JWT
- **Frontend:** React, TypeScript, Vite, shadcn/ui
- **Database:** MySQL 8.0
- **Container:** Docker & Docker Compose
