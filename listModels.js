const axios = require("axios");

const API_KEY = process.env.GEMINI_API_KEY;

async function listModels() {
  const response = await axios.get(
    `https://generativelanguage.googleapis.com/v1/models?key=${API_KEY}`
  );

  console.log(response.data);
}

listModels();