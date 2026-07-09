# Agathiya Foundation - Three-Tier Modular Reorganization

This project is organized into a clean three-tier modular architecture:
1. **`backend/`**: Express.js REST API server connected to PostgreSQL via the Prisma ORM.
2. **`frontend/`**: Main donor-facing website built with Next.js (running on port `3000`).
3. **`admin/`**: Super Admin CMS & Donations Analytics dashboard built with React + Vite (running on port `3001`).

---

## 🚀 How to Run the Applications

Open separate terminals in the project root directory and run the following commands:

### 1. Start the Express API Server (localhost:5000)
```bash
cd backend
npm start
```
* **Database URL**: Configured via the `DATABASE_URL` environment variable inside `backend/.env` (connected to `postgresql://postgres:SAGO0713@localhost:5432/Agathiya`).
* **Health Check**: Visit `http://localhost:5000/health`.

### 2. Start the Donor-Facing Website (localhost:3000)
```bash
cd frontend
npm run dev
```
* **Website Link**: Visit `http://localhost:3000`.

### 3. Start the Super Admin Portal Dashboard (localhost:3001)
```bash
cd admin
npm run dev
```
* **Portal Link**: Visit `http://localhost:3001`.
* **Super Admin Password Credentials**:
  * **Username**: `SUPERADMIN`
  * **Password**: `1234567`
