# Validation Report — Task 02: Build Application API

**Evidence note:** The test cases below are implemented in `test/validation.test.js`. Run `npm test` locally to generate fresh test output. The expected results are documented here; do not treat the observed result as verified until the run log is captured on your machine.

| Case | Input / action | Expected result | Observed result | Evidence |
|---|---|---|---|---|
| VC-01 | Valid applicantName, email, jobId | Validation returns no errors; POST returns 201 and creates record | Pending local execution | `test/validation.test.js`, terminal output from `npm test` |
| VC-02 | Invalid email format | Validation error for email; POST returns 400 | Pending local execution | `test/validation.test.js`, terminal output from `npm test` |
| VC-03 | Blank applicant name and missing jobId | Both required-field errors; POST returns 400 | Pending local execution | `test/validation.test.js`, terminal output from `npm test` |
| VC-04 | Valid required fields, no optional resume/cover letter | Validation passes; record created with null/empty optional values | Pending local execution | `test/validation.test.js`, terminal output from `npm test` |

## How to produce observed evidence
1. Run `npm install`.
2. Run `npm test`.
3. Save or screenshot the complete terminal output.
4. Start the API using `npm start`.
5. Use Postman or the sample requests in `demo-requests.json` to demonstrate create/list/status routes.
6. Add real observed HTTP status codes and response screenshots to this report before submission.

No tests are marked passed here without captured execution evidence.
