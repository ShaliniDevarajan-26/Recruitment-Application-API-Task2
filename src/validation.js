function validateApplication(body = {}) {
  const errors = [];

  if (
    typeof body.applicantName !== "string" ||
    body.applicantName.trim().length < 2
  ) {
    errors.push("applicantName must be at least 2 characters");
  }

  if (
    typeof body.email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
  ) {
    errors.push("email must be valid");
  }

  if (
    typeof body.jobId !== "string" ||
    body.jobId.trim().length === 0
  ) {
    errors.push("jobId is required");
  }

  if (body.resumeUrl != null && typeof body.resumeUrl !== "string") {
    errors.push("resumeUrl must be a string");
  }

  if (body.coverLetter != null && typeof body.coverLetter !== "string") {
    errors.push("coverLetter must be a string");
  }

  return errors;
}

module.exports = { validateApplication };