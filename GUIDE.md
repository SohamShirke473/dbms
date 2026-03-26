# Project Setup & Database Connection Guide

A full-stack boilerplate guide focused on setting up the database connection and managing the application environment.

## Prerequisites

- Node.js (v18+)
- Docker & Docker Compose
- Relational Database (e.g., MySQL, Postgres)

---

## Database Connection Setup

This project requires a working database connection. You can either use the provided Docker configuration for a containerized database or connect to a local/remote database instance.

### Option 1: Docker Database (Recommended)

The easiest way to get the database running is to use Docker Compose, which spins up the configured database container and exposes it to your backend.

```bash
# Start the database container in the background
docker-compose up -d
```

### Option 2: Manual Database Setup

If you prefer running the database locally without Docker:
1. Ensure your database server is installed and running.
2. Create the target database:
   ```sql
   CREATE DATABASE your_database_name;
   ```
3. Initialize the schema (Example for MySQL):
   ```bash
   mysql -u root -p your_database_name < database/init.sql
   ```

---

## Environment Configuration

To establish the connection, your backend needs the standard database credentials. Create a `.env` file in the `backend/` directory with the following variables:

```env
# Database Connection Variables
DB_HOST=localhost        # Use 'localhost' for local/Docker setup, or your cloud DB endpoint
DB_USER=root             # Database username
DB_PASS=rootpassword     # Database password
DB_NAME=your_database    # Target database name
DB_PORT=3306             # Database port (e.g., 3306 for MySQL, 5432 for Postgres)

# Application Variables
PORT=8000                # Backend API port
JWT_SECRET=supersecret   # Token signing key
```

---

## Starting the Application

Once the database is running and the `.env` is configured, start the application services:

### 1. Backend API

```bash
cd backend
npm install
npm run dev
```

### 2. Frontend Client

```bash
cd frontend
npm install
npm run dev
```

---

## Troubleshooting Database Issues

| Issue | Cause / Solution |
|-------|------------------|
| `Connection Refused` | The database container is not running (run `docker-compose up -d`), or the `DB_HOST`/`DB_PORT` mismatch. |
| `Access Denied for user` | Incorrect `DB_USER` or `DB_PASS` in your `.env` file. Double-check credentials. |
| `Unknown database` | The specified `DB_NAME` does not exist. Ensure you created the database or initialized the schema. |
| Port already in use | The database's default port might be occupied by a local installation. Stop local services or adjust `docker-compose.yml`. |

---

## Project Structure Overview

```text
dbms/
├── backend/           # API server containing DB connection layer
├── frontend/          # Client application
├── database/          # Database schema and initialization scripts
└── docker-compose.yml # Dockerized database service configuration
```
