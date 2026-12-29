# Task 02 — Build Application API

Recruitment portal simulation using Node.js and Express. This project demonstrates create/list/status endpoints, synthetic records, validation, documentation and a reproducible local setup.

## Run
```bash
npm install
npm test
npm start
```
API base URL: `http://localhost:3000`

## Endpoints
- `POST /api/applications` — create application (201 success; 400 validation failure)
- `GET /api/applications` — list all applications
- `GET /api/applications?jobId=JOB-SYN-101` — filter by job
- `GET /api/applications?status=Applied` — filter by status
- `PATCH /api/applications/:id/status` — update status
- `GET /api/applications/:id` — retrieve one record
- `GET /` — health check

## Included files
- `input/practice-data.csv` — synthetic placeholder data; original official CSV was not supplied with the brief/checklist PDFs
- `data/applications.json` — synthetic seed records used by API
- `test/validation.test.js` — four automated validation tests
- `Task_Deliverables/validation-report.md` — expected/observed/evidence table and steps to capture actual results
- `Task_Deliverables/assumptions-and-decisions.md` — source workflow, assumptions, decisions, limitations
- `Task_Deliverables/demo-requests.json` — sample requests

**Important before final submission:** replace the synthetic CSV with the original `practice-data.csv` from the task portal if available, run tests and API demos, then add readable screenshots or terminal logs as evidence. The report intentionally marks observed outcomes as pending until execution evidence is captured.
