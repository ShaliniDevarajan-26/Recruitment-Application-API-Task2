# Task 02 — Build Application API

## Source and input workflow
- Task brief and submission checklist supplied by the learner were used as requirements.
- The brief names `practice-data.csv` as the supplied project input, but that original dataset was not included with the two uploaded PDFs.
- Therefore `input/practice-data.csv` in this ZIP is **clearly labeled synthetic substitute data**, not the original supplied dataset. Replace it with the official downloaded practice data when available.
- Workflow: source CSV (synthetic placeholder currently) → load/map sample application records → JSON store → REST API endpoints → validation tests and demonstration requests.

## Assumptions
- Recruitment portal is simulated and not a real client engagement.
- Applicant name, email, jobId, status and resume URL are demonstration fields.
- Synthetic records and example emails are used; no real personal data or credentials are included.
- `jobId` is stored as a reference string and is not checked against a separate job database.
- Local JSON file is used as a simple demo store.

## Decisions
- Node.js + Express used to build a small REST API.
- `POST /api/applications` creates a record; initial status is `Applied`.
- `GET /api/applications` lists records and supports `jobId`/`status` filters.
- `PATCH /api/applications/:id/status` changes status.
- Allowed statuses: Applied, Under Review, Shortlisted, Rejected, Selected.
- Required fields: applicantName, email, jobId. Email format and optional field types are validated.

## Limitations
- No authentication, authorization, or recruiter-role enforcement.
- JSON file storage is for local demonstration only and is not production-safe for concurrent requests.
- No resume upload, email notifications, pagination, or job existence check.
- Resume is represented by a URL; file storage is not implemented.
- Original practice-data.csv is still needed to replace the synthetic placeholder.

## Setup / reproduce
1. Install Node.js 18+.
2. Open this repository folder in VS Code terminal.
3. Run `npm install`.
4. Run `npm test` and save the output as validation evidence.
5. Run `npm start`.
6. Open `http://localhost:3000` or send requests with Postman/curl.
7. See `Task_Deliverables/demo-requests.json` for example endpoints and payloads.
