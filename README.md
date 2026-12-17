# TaskFlow — Smart Task Management
A single-workspace task manager for organizing deadlines and tracking progress. Built with MongoDB, Express, React and Node.js.

## Features
CRUD tasks, priorities, due dates, status dashboard, search, filters, validation and API error handling.

## Architecture
React UI → fetch API service → Express routes → controllers → Mongoose model → MongoDB. The server is the source of truth. PUT replaces editable task fields; DELETE returns 204.

## Setup (Windows PowerShell)
Install Node.js 22+ and MongoDB Community Server, or create a MongoDB Atlas database. Open this folder in VS Code.
Terminal 1:
```powershell
cd server
npm install
Copy-Item .env.example .env
npm run dev
```
Edit server/.env with your MongoDB URI if using Atlas. Never commit credentials.
Terminal 2 (from project root):
```powershell
cd client
npm install
npm run dev
```
Open http://localhost:5173. API health: http://localhost:5000/api/health.

## API
| Method | Path | Result |
|---|---|---|
| GET | /api/tasks | List tasks |
| POST | /api/tasks | Create (201) |
| PUT | /api/tasks/:id | Update (200) |
| DELETE | /api/tasks/:id | Delete (204) |

Example body: `{"title":"Prepare demo","priority":"High","status":"Pending","dueDate":"2026-12-20"}`

## Testing
Run `npm test` inside server after installation. Run `npm run build` inside client. See TESTING.md for integration checks. Test results are not yet recorded.

## Demo
After running locally, create a task, edit its status, search for it and refresh to demonstrate persistence. Capture your own screenshots and add them here before submission.

## AI development experience
This starter was generated with ChatGPT. Code0 usage has not been performed or verified. Complete the actual activities in CODE0.md and summarize your own verified experience here before submission.

## Known limitations
Single shared workspace without authentication or authorization. Intended for local demonstration, not public deployment. No pagination or automated database integration tests. Dependency installation and live database testing remain to be verified.
