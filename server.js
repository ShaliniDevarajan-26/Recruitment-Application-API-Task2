const express = require("express");
const fs = require("fs");
const path = require("path");
const { validateApplication } = require("./src/validation");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data", "applications.json");
app.use(express.json());

function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}
function saveData(records) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(records, null, 2));
}

app.get("/", (_req, res) => res.json({
  message: "Recruitment Application API is running",
  task: "Task 02 - Build application API"
}));

// CREATE endpoint
app.post("/api/applications", (req, res) => {
  const errors = validateApplication(req.body);
  if (errors.length) return res.status(400).json({ message: "Validation failed", errors });

  const records = readData();
  const item = {
    id: `APP-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    applicantName: req.body.applicantName.trim(),
    email: req.body.email.trim().toLowerCase(),
    jobId: req.body.jobId.trim(),
    resumeUrl: typeof req.body.resumeUrl === "string" ? req.body.resumeUrl.trim() : null,
    coverLetter: typeof req.body.coverLetter === "string" ? req.body.coverLetter.trim() : "",
    status: "Applied",
    submittedAt: new Date().toISOString()
  };
  records.push(item);
  saveData(records);
  res.status(201).json({ message: "Application created", data: item });
});

// LIST endpoint; supports optional jobId/status filters
app.get("/api/applications", (req, res) => {
  let records = readData();
  if (req.query.jobId) records = records.filter(x => x.jobId === req.query.jobId);
  if (req.query.status) records = records.filter(x => x.status === req.query.status);
  res.json({ count: records.length, data: records });
});

// STATUS endpoint
app.patch("/api/applications/:id/status", (req, res) => {
  const statuses = ["Applied", "Under Review", "Shortlisted", "Rejected", "Selected"];
  if (!statuses.includes(req.body.status)) {
    return res.status(400).json({ message: "Invalid status", allowedStatuses: statuses });
  }
  const records = readData();
  const item = records.find(x => x.id === req.params.id);
  if (!item) return res.status(404).json({ message: "Application not found" });
  item.status = req.body.status;
  saveData(records);
  res.json({ message: "Status updated", data: item });
});

app.get("/api/applications/:id", (req, res) => {
  const item = readData().find(x => x.id === req.params.id);
  if (!item) return res.status(404).json({ message: "Application not found" });
  res.json({ data: item });
});

app.use((_req, res) => res.status(404).json({ message: "Route not found" }));
app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
