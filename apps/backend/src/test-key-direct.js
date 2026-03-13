const { GoogleGenerativeAI } = require("@google/generative-ai");
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function main() {
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY);
  console.log("API Key present:", !!process.env.GOOGLE_GENERATIVE_AI_API_KEY);
  console.log("API Key length:", process.env.GOOGLE_GENERATIVE_AI_API_KEY?.length);
  console.log("API Key peek:", process.env.GOOGLE_GENERATIVE_AI_API_KEY?.slice(0, 10));
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  console.log("Testing with gemini-2.5-flash...");
  try {
    const result = await model.generateContent("Say hello");
    console.log("SUCCESS:", result.response.text());
  } catch (e) {
    console.log("FAILED:", e.message);
  }
}

main();
