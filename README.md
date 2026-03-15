# AI API Test Case Generator

This project automatically generates API test cases using AI.

The system reads API specifications from a Postman collection,
sends the endpoint details to Google's Gemini AI model, and
generates Positive, Negative, and Edge test cases.

The generated test cases are exported into an Excel sheet
which can be used by QA engineers.

---

## Architecture

Postman Collection
        ↓
Node.js Script
        ↓
Gemini AI API
        ↓
Generate Test Cases
        ↓
Export to Excel

---

## Technologies Used

- Node.js
- Gemini AI API
- Postman Collections
- XLSX (Excel generation)

---

## Installation

Clone the repository
git clone https://github.com/yourusername/AI-API-Test-Generator



---

## Output

The tool generates an Excel file containing API test cases.

Example:

Example:

| API | TestCaseID | Type | Method | Endpoint | Description | Steps | ExpectedResult |
|-----|-----------|------|--------|----------|-------------|-------|---------------|
| Get data | TC001 | Positive | GET | /get | Valid request | Send GET request | Status code 200 |
| Get data | TC002 | Negative | GET | /get?invalid | Invalid parameter | Send request | Status code 400 |
| Post data | TC003 | Edge | POST | /post | Large payload test | Send POST with large body | API handles request |

---

## Future Improvements

- Generate Postman automation scripts
- Generate Playwright API tests
- Generate REST Assured tests
- Integrate Swagger/OpenAPI specifications