require("dotenv").config();
const fs = require("fs");
const XLSX = require("xlsx");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);


const collection = JSON.parse(
  fs.readFileSync("collection.json", "utf8")
);

// Extract APIs from Postman collection
function extractApis(collection) {
  const apis = [];

  collection.item.forEach((item) => {
    if (item.request) {
      apis.push({
        name: item.name,
        method: item.request.method,
        url: item.request.url.raw
      });
    }
  });

  return apis;
}

// Prompt for generating test cases using Gemini
async function generateTests(api) {

  const prompt = `
    You are a QA automation engineer.

    Generate API test cases for the following endpoint.

    API Name: ${api.name}
    Method: ${api.method}
    URL: ${api.url}

    Return ONLY valid JSON in this format:

    [
      {
        "TestCaseID": "TC001",
        "Type": "Positive",
        "Description": "Valid request",
        "Method": "GET",
        "Endpoint": "/get",
        "Steps": "Send GET request",
        "ExpectedResult": "Status code 200"
      }
    ]

    Rules:
    - Generate 5 Positive tests
    - Generate 5 Negative tests
    - Generate 3 Edge tests
    - Output ONLY JSON
    `;

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash"
  });

  const result = await model.generateContent(prompt);

  return result.response.text();
}
// console.log("Cleaned response:", cleaned);


// Save results to Excel
function saveToExcel(rows) {

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "API Test Cases");
  XLSX.writeFile(workbook, "generatedTests.xlsx");
}

// Main function
async function run() {

  const apis = extractApis(collection);

  let excelRows = [];

  for (const api of apis) {

  console.log("\n===============================");
  console.log(`API: ${api.name}`);
  console.log("===============================\n");

  const tests = await generateTests(api);

  console.log(tests);

  const cleaned = tests
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  let testCases;

  try {
    testCases = JSON.parse(cleaned);
  } catch (error) {
    console.log("Gemini returned invalid JSON. Skipping this API.");
    console.log("Raw response:\n", cleaned);
    continue;
  }

    for (const tc of testCases) { //cleaned response converted to array of test cases
      excelRows.push({
        API: api.name,
        TestCaseID: tc.TestCaseID,
        Type: tc.Type,
        Method: tc.Method,
        Endpoint: tc.Endpoint,
        Description: tc.Description,
        Steps: tc.Steps,
        ExpectedResult: tc.ExpectedResult
      });
    }
  }
  saveToExcel(excelRows);

  console.log("\nExcel file generated: generatedTests.xlsx");
}

run();