# Campus Facility Complaint Management System

Anuj Gupta · 2500320100242 · CSE12 MT2

Students can report a facility issue, search by roll number, combine category and status filters, and follow each complaint from Pending through In Progress to Resolved. Open a row to view all fields, change status or confirm deletion.

## Run locally

Use Node.js 24, npm and a running MongoDB server. From the repository root run

```sh
npm ci --prefix backend
npm ci --prefix frontend
npm run build --prefix frontend
npm start --prefix backend
```

Open http://127.0.0.1:5000. Express serves both the built React app and the API. For live frontend editing run `npm run dev --prefix frontend` in a second terminal. Vite proxies /api to port 5000.

The default MongoDB server is 127.0.0.1:27017. For a hosted server copy backend/.env.example to backend/.env and set MONGODB_URI privately. Mongoose writes to CampusComplaintDB.complaints. Never commit credentials.

## Verify

Run `npm test --prefix backend`. The test downloads a temporary MongoDB server on first use and exercises validation, creation, search, filters, details, updates, counts, deletion and missing IDs. It ignores your application database. To use an existing MongoDB binary set MONGOMS_SYSTEM_BINARY to its absolute path.

| Route | Behavior |
|---|---|
| POST /api/complaints | Submit studentName, rollNumber, email, category, location and description as JSON. Status starts as Pending. |
| GET /api/complaints | Newest first. Optional rollNumber, category and status query parameters. |
| GET /api/complaints/:id | Full record with timestamps |
| PUT /api/complaints/:id | Update one or more fields, including status |
| DELETE /api/complaints/:id | Remove a record |
| GET /api/dashboard | total, pending, inProgress and resolved counts |

## Render

Create a free Render Blueprint from this repository using render.yaml. Provide MONGODB_URI as a secret for a hosted MongoDB database with read/write access to CampusComplaintDB. Permit the Render service's outbound addresses in the database network settings. Verify /api/dashboard and submit a fictional test record, refresh, change status and delete it.

This classroom demo has no sign-in. Anyone with access can view, edit and delete records. Use fictional data only. Add authentication and role checks before accepting real student information.

## Scope

Developed with AI assistance. Sections 1–6 of the exam define the complaint system implemented here. The final page also mentions events and registration without specifying those modules.
