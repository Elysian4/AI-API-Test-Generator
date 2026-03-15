const axios = require("axios");

const API_KEY = "AIzaSyB9ZTyuiMsjiN9REpbxh_BkRY3j3HA0Tc0";

async function listModels() {
  const response = await axios.get(
    `https://generativelanguage.googleapis.com/v1/models?key=${API_KEY}`
  );

  console.log(response.data);
}

listModels();