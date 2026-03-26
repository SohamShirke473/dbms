# Complete Lecture Guide: NGO Platform Full-Stack Development

## Table of Contents
1. [Project Architecture Overview](#1-project-architecture-overview)
2. [Database Setup (MySQL 8.0)](#2-database-setup-mysql-80)
3. [Backend Configuration & MySQL Connection](#3-backend-configuration--mysql-connection)
4. [Backend API Routes & Controllers](#4-backend-api-routes--controllers)
5. [Frontend-Backend Integration](#5-frontend-backend-integration)
6. [Running the Complete Application](#6-running-the-complete-application)

---

## 1. Project Architecture Overview

### Technology Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18 + TypeScript + Vite |
| **Backend** | Node.js + Express.js |
| **Database** | MySQL 8.0 |
| **Authentication** | JWT (JSON Web Tokens) |
| **Password Hashing** | bcryptjs |

### Project Structure

```
dbms/
├── backend/                    # Express.js API Server
│   ├── config/
│   │   └── db.js              # MySQL Connection Pool
│   ├── controllers/           # Business Logic
│   │   ├── ngoController.js
│   │   ├── influencerController.js
│   │   ├── campaignController.js
│   │   ├── collaborationController.js
│   │   ├── contentController.js
│   │   └── reportController.js
│   ├── routes/                # API Endpoints
│   │   ├── ngo.js
│   │   ├── influencer.js
│   │   ├── campaign.js
│   │   ├── collaboration.js
│   │   ├── content.js
│   │   └── report.js
│   ├── queries/               # SQL Queries
│   │   ├── ngoQueries.js
│   │   ├── campaignQueries.js
│   │   └── ...
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── app.js                 # Main Express App
│   ├── package.json
│   └── .env                   # Environment Variables
│
├── frontend/                  # React + TypeScript Client
│   ├── src/
│   │   ├── lib/
│   │   │   └── api.ts         # API Client (Axios-like)
│   │   ├── store/
│   │   │   └── auth.ts         # Zustand Auth Store
│   │   ├── pages/              # React Pages
│   │   ├── components/        # Reusable Components
│   │   └── App.tsx            # Main App Component
│   ├── package.json
│   └── vite.config.ts
│
├── database/
│   ├── init.sql               # Database Schema
│   └── Dockerfile
│
└── docker-compose.yml         # Docker MySQL Service
```

### Data Flow

```
┌─────────────┐      HTTP + JWT      ┌─────────────┐      SQL Queries      ┌─────────────┐
│   Frontend  │  ←──────────────────→│   Backend   │  ←───────────────────→│   MySQL DB  │
│   (React)   │                      │  (Express)  │                       │   (Port     │
│             │                      │             │                       │   3306)     │
└─────────────┘                      └─────────────┘                       └─────────────┘
```

---

## 2. Database Setup (MySQL 8.0)

### Option A: Using Docker (Recommended)

The easiest way to set up MySQL is using Docker Compose.

**File: `docker-compose.yml`**
```yaml
version: '3.8'

services:
  db:
    image: mysql:8.0
    container_name: ngodb_container
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: ngodb
    ports:
      - "3306:3306"
    volumes:
      - ./database/init.sql:/docker-entrypoint-initdb.d/init.sql
      - mysql_data:/var/lib/mysql

volumes:
  mysql_data:
```

**Start MySQL Container:**
```bash
docker-compose up -d
```

This will:
- Pull MySQL 8.0 image
- Create container `ngodb_container`
- Create database `ngodb`
- Run `init.sql` to create tables
- Expose port 3306

**Verify MySQL is Running:**
```bash
docker ps
```

### Option B: Local MySQL Installation

1. Install MySQL 8.0 from https://dev.mysql.com/downloads/mysql/
2. Start MySQL service
3. Create database:
   ```sql
   CREATE DATABASE ngodb;
   ```
4. Run initialization script:
   ```bash
   mysql -u root -p ngodb < database/init.sql
   ```

### Database Schema

**File: `database/init.sql`**

The database consists of 6 tables:

1. **NGO** - Non-governmental organizations
   ```sql
   CREATE TABLE NGO (
     NGO_ID INT PRIMARY KEY AUTO_INCREMENT,
     Name VARCHAR(225) NOT NULL,
     Password VARCHAR(225) NOT NULL,
     Email VARCHAR(225) UNIQUE NOT NULL,
     Mission TEXT,
     Cause_Area VARCHAR(225),
     Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

2. **INFLUENCER** - Content creators
   ```sql
   CREATE TABLE INFLUENCER (
     INFLUENCER_ID INT PRIMARY KEY AUTO_INCREMENT,
     Name VARCHAR(225) NOT NULL,
     Password VARCHAR(225) NOT NULL,
     Email VARCHAR(225) UNIQUE NOT NULL,
     Niche VARCHAR(225),
     Follower_Count INT DEFAULT 0,
     Engagement_Rate DECIMAL(5,2) DEFAULT 0.00,
     Platform_Type ENUM('Instagram','Twitter','YouTube','LinkedIn'),
     Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

3. **CAMPAIGN** - Marketing campaigns by NGOs
   ```sql
   CREATE TABLE CAMPAIGN (
     Campaign_ID INT PRIMARY KEY AUTO_INCREMENT,
     NGO_ID INT NOT NULL,
     Title VARCHAR(225) NOT NULL,
     Description TEXT,
     Objective VARCHAR(500),
     Start_Date DATE NOT NULL,
     End_Date DATE NOT NULL,
     Budget DECIMAL(10,2) NOT NULL,
     Status ENUM('draft','active','completed','cancelled') DEFAULT 'draft',
     Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     FOREIGN KEY (NGO_ID) REFERENCES NGO(NGO_ID) ON DELETE CASCADE
   );
   ```

4. **COLLABORATION** - Links between campaigns and influencers
   ```sql
   CREATE TABLE COLLABORATION (
     Collaboration_ID INT PRIMARY KEY AUTO_INCREMENT,
     Campaign_ID INT NOT NULL,
     Influencer_ID INT NULL,
     NGO_ID INT NOT NULL,
     Role VARCHAR(100),
     Compensation_Type ENUM('paid','volunteer') DEFAULT 'volunteer',
     Status ENUM('pending','accepted','rejected','completed') DEFAULT 'pending',
     Joined_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     FOREIGN KEY (Campaign_ID) REFERENCES CAMPAIGN(Campaign_ID) ON DELETE CASCADE,
     FOREIGN KEY (Influencer_ID) REFERENCES INFLUENCER(INFLUENCER_ID) ON DELETE CASCADE
   );
   ```

5. **CONTENT** - Submitted content by influencers
   ```sql
   CREATE TABLE CONTENT (
     Content_ID INT PRIMARY KEY AUTO_INCREMENT,
     Collaboration_ID INT NOT NULL,
     Content_Type ENUM('image','video','story','reel','blog','tweet') DEFAULT 'image',
     Content_URL VARCHAR(500),
     Approval_Status ENUM('pending','accepted','rejected') DEFAULT 'pending',
     Submitted_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     Approved_At TIMESTAMP,
     FOREIGN KEY (Collaboration_ID) REFERENCES COLLABORATION(Collaboration_ID) ON DELETE CASCADE
   );
   ```

6. **IMPACT_REPORT** - Campaign analytics
   ```sql
   CREATE TABLE IMPACT_REPORT (
     Report_ID INT PRIMARY KEY AUTO_INCREMENT,
     Campaign_ID INT NOT NULL,
     Reach INT DEFAULT 0,
     Clicks INT DEFAULT 0,
     Donations DECIMAL(10,2) DEFAULT 0.00,
     Awareness_Score DECIMAL(5,2) DEFAULT 0.00,
     Generated_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     FOREIGN KEY (Campaign_ID) REFERENCES CAMPAIGN(Campaign_ID) ON DELETE CASCADE
   );
   ```

---

## 3. Backend Configuration & MySQL Connection

### Environment Variables

**File: `backend/.env`**
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=rootpassword
DB_NAME=ngodb
JWT_SECRET=supersecretkeychangethis
PORT=8000
```

| Variable | Description |
|----------|-------------|
| `DB_HOST` | MySQL server address (use `localhost` for Docker) |
| `DB_USER` | MySQL username |
| `DB_PASS` | MySQL password |
| `DB_NAME` | Database name |
| `JWT_SECRET` | Secret key for JWT token signing |
| `PORT` | Backend server port |

### MySQL Connection Pool

**File: `backend/config/db.js`**

```javascript
const mysql = require('mysql2');
require('dotenv').config();

// Create connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,  // Max concurrent connections
  queueLimit: 0        // Unlimited queued requests
});

// Use promise-based API for async/await
const promisePool = pool.promise();

module.exports = promisePool;
```

**Key Concepts:**
- **Connection Pool**: Reuses database connections instead of creating new ones for each request
- **Promise-based API**: Allows using `async/await` syntax
- **Environment Variables**: Keep sensitive data out of source code

### Main Express Application

**File: `backend/app.js`**

```javascript
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({ origin: '*' }));  // Enable CORS for frontend
app.use(express.json());          // Parse JSON request bodies

// Health check route
app.get('/', (req, res) => {
  res.send('NGO Platform API is running...');
});

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/ngo', require('./routes/ngo'));
app.use('/api/influencer', require('./routes/influencer'));
app.use('/api/campaigns', require('./routes/campaign'));
app.use('/api/collaborations', require('./routes/collaboration'));
app.use('/api/content', require('./routes/content'));
app.use('/api/reports', require('./routes/report'));

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({ 
    success: false, 
    message: `Route ${req.originalUrl} not found` 
  });
});

// Global error handler
app.use(require('./middleware/errorHandler'));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

### Backend Dependencies

**File: `backend/package.json`**

```json
{
  "dependencies": {
    "express": "^5.2.1",        // Web framework
    "mysql2": "^3.20.0",        // MySQL driver
    "bcryptjs": "^3.0.3",       // Password hashing
    "jsonwebtoken": "^9.0.3",   // JWT authentication
    "cors": "^2.8.6",           // Cross-origin resource sharing
    "dotenv": "^17.3.1"         // Environment variables
  }
}
```

### Install Backend Dependencies

```bash
cd backend
npm install
```

---

## 4. Backend API Routes & Controllers

### Route Structure

Each route file follows the pattern:
1. Define routes in `routes/*.js`
2. Implement logic in `controllers/*Controller.js`
3. Execute SQL in `queries/*Queries.js`

### Example: NGO Registration & Login

#### Routes: `backend/routes/ngo.js`

```javascript
const express = require('express');
const router = express.Router();
const ngoController = require('../controllers/ngoController');

router.post('/register', ngoController.register);
router.post('/login', ngoController.login);

module.exports = router;
```

#### Controller: `backend/controllers/ngoController.js`

```javascript
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findNgoByEmail, createNgo } = require('../queries/ngoQueries');

// POST /api/ngo/register
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, mission, causeArea } = req.body;

    // Check if email already exists
    const existing = await findNgoByEmail(email);
    if (existing) {
      return res.status(409).json({ 
        success: false, 
        message: 'Email already registered' 
      });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create NGO record
    const newId = await createNgo({ 
      name, 
      passwordHash, 
      email, 
      mission, 
      causeArea 
    });

    res.status(201).json({ success: true, ngoId: newId });
  } catch (err) {
    next(err);
  }
};

// POST /api/ngo/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find NGO by email
    const ngo = await findNgoByEmail(email);
    if (!ngo) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }

    // Verify password
    const passwordMatch = await bcrypt.compare(password, ngo.Password);
    if (!passwordMatch) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }

    // Generate JWT token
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
```

#### Queries: `backend/queries/ngoQueries.js`

```javascript
const db = require('../config/db');

// Find NGO by email
const findNgoByEmail = async (email) => {
  const [rows] = await db.query(
    'SELECT * FROM NGO WHERE Email = ?',
    [email]
  );
  return rows[0] || null;
};

// Create new NGO
const createNgo = async ({ name, passwordHash, email, mission, causeArea }) => {
  const [result] = await db.query(
    `INSERT INTO NGO (Name, Password, Email, Mission, Cause_Area)
     VALUES (?, ?, ?, ?, ?)`,
    [name, passwordHash, email, mission, causeArea]
  );
  return result.insertId;
};

module.exports = { findNgoByEmail, createNgo };
```

### Authentication Middleware

**File: `backend/middleware/authMiddleware.js`**

```javascript
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  // Get token from header
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ 
      message: 'No token, authorization denied' 
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

module.exports = auth;
```

### Complete API Endpoints

| Endpoint | Method | Description | Auth Required |
|----------|--------|-------------|---------------|
| `/api/ngo/register` | POST | Register new NGO | No |
| `/api/ngo/login` | POST | Login NGO | No |
| `/api/influencer/register` | POST | Register new Influencer | No |
| `/api/influencer/login` | POST | Login Influencer | No |
| `/api/influencer/` | GET | Get all influencers | No |
| `/api/campaigns` | GET | Get all active campaigns | No |
| `/api/campaigns/search` | GET | Search campaigns | No |
| `/api/campaigns/:id` | GET | Get campaign by ID | No |
| `/api/campaigns` | POST | Create campaign | Yes (NGO) |
| `/api/campaigns/:id/status` | PUT | Update campaign status | Yes (NGO) |
| `/api/campaigns/:id` | DELETE | Delete campaign | Yes (NGO) |
| `/api/campaigns/my/campaigns` | GET | Get NGO's campaigns | Yes (NGO) |
| `/api/collaborations/campaign/:campaignId` | GET | Get campaign collaborations | Yes (NGO) |
| `/api/collaborations/my` | GET | Get influencer's collaborations | Yes (Influencer) |
| `/api/collaborations` | POST | Apply for campaign | Yes (Influencer) |
| `/api/collaborations/:id/status` | PUT | Update collaboration status | Yes (NGO) |
| `/api/content` | POST | Submit content | Yes (Influencer) |
| `/api/content/pending/:campaignId` | GET | Get pending content | Yes (NGO) |
| `/api/content/:id/status` | PUT | Update content status | Yes (NGO) |
| `/api/content/collaboration/:collaborationId` | GET | Get collaboration content | Yes |
| `/api/reports/:campaignId` | GET | Get campaign report | Yes |
| `/api/reports/platform/stats` | GET | Platform statistics | No |
| `/api/reports/platform/top-influencers` | GET | Top influencers | No |
| `/api/reports` | POST | Create campaign report | Yes (NGO) |

---

## 5. Frontend-Backend Integration

### Frontend API Client

**File: `frontend/src/lib/api.ts`**

The frontend communicates with the backend using the Fetch API with JWT authentication.

```typescript
import { useAuthStore } from "@/store/auth"

const API_BASE = "http://localhost:8000/api"

// Generic request function
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = useAuthStore.getState().token
  
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  }

  // Add JWT token if available
  if (token) {
    (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  })

  // Handle errors
  if (!response.ok) {
    if (response.status === 401) {
      useAuthStore.getState().logout()
      throw new Error("Unauthorized")
    }
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Request failed`)
  }

  return response.json()
}

// Authentication API
export const authApi = {
  async ngoRegister(data: {
    name: string
    email: string
    password: string
    mission: string
    causeArea: string
  }) {
    return request("/ngo/register", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  async ngoLogin(email: string, password: string) {
    return request<{ token: string; name: string }>("/ngo/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  },

  async influencerRegister(data: {
    name: string
    email: string
    password: string
    niche: string
    platformType: string
  }) {
    return request("/influencer/register", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  async influencerLogin(email: string, password: string) {
    return request<{ token: string; name: string }>("/influencer/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  },
}

// Campaign API
export interface Campaign {
  id: number
  title: string
  description: string
  objective: string
  startDate: string
  endDate: string
  budget: number
  status: string
  ngoId: number
}

export const campaignApi = {
  async getAll(): Promise<Campaign[]> {
    return request("/campaigns")
  },

  async create(data: {
    title: string
    description: string
    objective: string
    startDate: string
    endDate: string
    budget: number
  }): Promise<Campaign> {
    return request("/campaigns", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  async update(id: number, data: Partial<Campaign>): Promise<Campaign> {
    return request(`/campaigns/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  },

  async delete(id: number): Promise<void> {
    return request(`/campaigns/${id}`, {
      method: "DELETE",
    })
  },
}

// Collaboration API
export const collaborationApi = {
  async apply(data: {
    campaignId: number
    role: string
    compensationType: "paid" | "volunteer"
  }) {
    return request("/collaborations", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  async updateStatus(id: number, status: "accepted" | "rejected") {
    return request(`/collaborations/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    })
  },
}

// Content API
export const contentApi = {
  async submit(data: {
    collaborationId: number
    contentType: string
    contentUrl: string
  }) {
    return request("/content", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  async updateStatus(id: number, status: "approved" | "rejected") {
    return request(`/content/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    })
  },
}

// Report API
export const reportApi = {
  async getByCampaign(campaignId: number) {
    return request(`/reports/campaign/${campaignId}`)
  },

  async create(data: {
    campaignId: number
    reach: number
    clicks: number
    donations: number
    awarenessScore: number
  }) {
    return request("/reports", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },
}
```

### Authentication Store (Zustand)

**File: `frontend/src/store/auth.ts`**

```typescript
import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface User {
  id: number
  name: string
  email: string
  type: "ngo" | "influencer"
}

interface AuthState {
  token: string | null
  user: User | null
  isAuthenticated: boolean
  setAuth: (token: string, user: User) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      setAuth: (token, user) =>
        set({ token, user, isAuthenticated: true }),
      logout: () =>
        set({ token: null, user: null, isAuthenticated: false }),
    }),
    {
      name: "auth-storage",  // localStorage key
    }
  )
)
```

### Usage Example: NGO Login Page

**File: `frontend/src/pages/auth/ngo-login.tsx`**

```typescript
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { authApi } from "@/lib/api"
import { useAuthStore } from "@/store/auth"

export function NGOLogin() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await authApi.ngoLogin(email, password)
      setAuth(response.token, {
        id: 0,
        email,
        name: response.name,
        type: "ngo",
      })
      navigate("/ngo/dashboard")
    } catch (error) {
      alert("Login failed!")
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  )
}
```

### Frontend Dependencies

**File: `frontend/package.json`**

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^7.1.1",
    "zustand": "^5.0.3",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.7.0",
    "class-variance-authority": "^0.7.1",
    "lucide-react": "^0.474.0",
    "@radix-ui/react-slot": "^1.1.1",
    "@radix-ui/react-label": "^2.1.1",
    "@radix-ui/react-select": "^2.1.4",
    "@radix-ui/react-dialog": "^1.1.4",
    "@radix-ui/react-tabs": "^1.1.2",
    "@radix-ui/react-toast": "^1.2.4",
    "date-fns": "^4.1.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.18",
    "@types/react-dom": "^18.3.5",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "^5.7.3",
    "vite": "^6.0.7",
    "tailwindcss": "^3.4.17",
    "postcss": "^8.5.1",
    "autoprefixer": "^10.4.20"
  }
}
```

### Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## 6. Running the Complete Application

### Step-by-Step Instructions

#### Step 1: Start MySQL Database

```bash
# Using Docker (recommended)
docker-compose up -d

# Verify container is running
docker ps

# Check logs if needed
docker logs ngodb_container
```

#### Step 2: Start Backend

```bash
cd backend
npm run dev
```

Expected output:
```
Server running on port 8000
```

#### Step 3: Start Frontend

```bash
cd frontend
npm run dev
```

Expected output:
```
  VITE v6.0.7  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.1.x:5173/
```

#### Step 4: Verify Application

1. Open browser to `http://localhost:5173/`
2. Backend API health check: `http://localhost:8000/`
3. You should see: "NGO Platform API is running..."

---

### Troubleshooting Common Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| `Connection Refused` | Database not running | Run `docker-compose up -d` |
| `Access Denied` | Wrong credentials | Check `.env` file |
| `Unknown database 'ngodb'` | Database not created | Run `init.sql` or restart container |
| `Port 3306 already in use` | Local MySQL conflict | Stop local MySQL or change port in docker-compose.yml |
| `Port 8000 already in use` | Backend already running | Kill existing process or change PORT in `.env` |
| `CORS Error` | Frontend can't reach backend | Check backend CORS configuration |
| `401 Unauthorized` | Invalid/missing JWT | Check login and token storage |

### Verify Database Connection

Test MySQL connection from backend:
```bash
cd backend
node -e "require('dotenv').config(); const mysql = require('mysql2'); mysql.createConnection({host:process.env.DB_HOST, user:process.env.DB_USER, password:process.env.DB_PASS}).connect(err => { if(err) console.error(err); else console.log('Connected!'); process.exit(); })"
```

### API Testing with curl

```bash
# Health check
curl http://localhost:8000/

# Register NGO
curl -X POST http://localhost:8000/api/ngo/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test NGO","email":"test@ngo.org","password":"password123","mission":"Help people","causeArea":"Education"}'

# Login NGO
curl -X POST http://localhost:8000/api/ngo/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@ngo.org","password":"password123"}'

# Get all campaigns
curl http://localhost:8000/api/campaigns
```

---

## Summary

This lecture covered:

1. **Project Architecture** - Full-stack MERN-style app with React frontend and Express backend
2. **Database Setup** - MySQL 8.0 with Docker or local installation
3. **Backend Connection** - Connection pool using mysql2 driver
4. **API Development** - RESTful routes with controllers and queries
5. **Frontend Integration** - Fetch API with JWT authentication
6. **Running the App** - Step-by-step instructions for development

The key connection point between frontend and backend is:
- **Backend**: Runs on port 8000, connects to MySQL on port 3306
- **Frontend**: Runs on port 5173, makes HTTP requests to backend API
- **Auth**: JWT tokens are sent in `Authorization: Bearer <token>` header

All source code is in the `/Users/admin/Developer/dbms` directory for hands-on learning.
