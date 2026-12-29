const test = require("node:test");
const assert = require("node:assert/strict");
const { validateApplication } = require("../src/validation");

test("VC-01: valid payload passes", () => {
  const errors = validateApplication({
    applicantName: "Shalini Demo",
    email: "shalini.synthetic@example.com",
    jobId: "JOB-SYN-101",
    resumeUrl: "https://example.com/synthetic.pdf",
    coverLetter: "Synthetic test submission."
  });
  assert.deepEqual(errors, []);
});

test("VC-02: invalid email is rejected", () => {
  const errors = validateApplication({
    applicantName: "Shalini Demo",
    email: "invalid-email",
    jobId: "JOB-SYN-101"
  });
  assert.ok(errors.includes("email must be valid"));
});

test("VC-03: missing name and jobId are rejected", () => {
  const errors = validateApplication({ applicantName: " ", email: "demo@example.com", jobId: "" });
  assert.ok(errors.includes("applicantName must be at least 2 characters"));
  assert.ok(errors.includes("jobId is required"));
});

test("VC-04: optional resume and cover letter may be omitted", () => {
  const errors = validateApplication({
    applicantName: "Ravi Demo", email: "ravi@example.com", jobId: "JOB-SYN-102"
  });
  assert.deepEqual(errors, []);
});
