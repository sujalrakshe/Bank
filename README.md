# Jan Vikas Sahakari Bank - Cooperative Bank Website (demo)

React + Bootstrap 5 frontend, Express REST API, MySQL database. All rates and records are **demonstration data**.

## Setup
Requirements: Node.js 18+, MySQL 8+ (JSON column support).

1. **Database** - open `database.sql` in MySQL Workbench and run it (File > Run SQL Script). It creates `coop_bank` with seed data.
2. **Backend**
   ```
   cd backend
   npm install
   ```
   Edit `backend/.env` and set `DB_PASSWORD` (and `DB_USER` if not root). Then:
   ```
   npm start
   ```
   API runs at http://localhost:5000/api (health check: /api/health).
3. **Frontend** (new terminal)
   ```
   cd frontend
   npm install
   npm start
   ```
   Opens http://localhost:3000. Optional: set `REACT_APP_AWARENESS_VIDEO_URL` in `frontend/.env` to a direct mp4/webm URL.

## API
GET /api/accounts, /api/accounts/:id, /api/loans, /api/loans/:id, /api/branches,
/api/interest-rates, /api/interest-rates/deposits, /api/interest-rates/loans,
POST /api/enquiries, GET /api/enquiries, /api/enquiries/:id, POST /api/contact.

## Notes
- GET /api/enquiries exposes customer data and has no authentication. Add auth before any real deployment.
- Branch photos load from Unsplash URLs in `frontend/src/config.js`; swap in your own images in `src/assets` if preferred.
